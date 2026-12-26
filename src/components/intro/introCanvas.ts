import { createRng, makeGlowSprite } from '../circuitUtils';

// Exact AO Monogram SVG Path Data
const A_PATH = "M768 442L1165 1143A225 225 0 0 1 1027.5 1114C988.5 1091.5 944 1033 920 990L761 713L432 1262H275Z";
const O_PATH = "M903 615A384 384 0 1 1 870 1192C835 1157 770 1100 770 1045H602L680 910H845L890 990C914 1033 951 1088 1000 1122A247 247 0 1 0 972 737Z";

const clamp01 = (x: number, a: number, b: number) => Math.min(1, Math.max(0, (x - a) / (b - a)));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Detached geometry never enters the document or affects its layout.
function pathLength(d: string) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  return path.getTotalLength();
}

const pA = new Path2D(A_PATH);
const pO = new Path2D(O_PATH);
const outlines = [[pA, pathLength(A_PATH)], [pO, pathLength(O_PATH)]] as const;

type Node3D = { x: number; y: number; z: number; c: number; s: number };
type Trace = { p: number[][]; cum: number[]; L: number; d: number; ph: number; k: number };

export function playIntro(
  canvas: HTMLCanvasElement,
  montserrat: boolean,
  finish: () => void,
  onStarted: () => void,
  onError: (error: unknown) => void,
) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Canvas unavailable');

  const FONT = (montserrat ? 'Montserrat, ' : '') + 'Inter, Arial, sans-serif';
  const R = createRng(11);
  const S = 0.62;
  let W = 0, H = 0, CX = 0, CY = 0;
  let N = 0;
  let pixelScale = 1;
  let small = false;
  let background: CanvasGradient;
  let typeShade: CanvasGradient;

  // Work in design units, extending the background beyond the central lockup in portrait.
  function resize() {
    const viewport = window.visualViewport;
    const width = Math.max(canvas.clientWidth || viewport?.width || window.innerWidth, 1);
    const height = Math.max(canvas.clientHeight || viewport?.height || window.innerHeight, 1);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const pixelsWide = Math.round(width * dpr);
    const pixelsHigh = Math.round(height * dpr);
    if (W && canvas.width === pixelsWide && canvas.height === pixelsHigh) return;
    canvas.width = pixelsWide;
    canvas.height = pixelsHigh;
    small = width < 640;
    N = small ? 55 : 95;
    const scale = Math.min(width / (small ? 1120 : 1220), height / 1080);
    pixelScale = scale * dpr;
    W = width / scale;
    H = height / scale;
    CX = W / 2;
    CY = H / 2 - (H > 1250 ? 95 : 70);
    ctx.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);
    background = ctx.createRadialGradient(CX, H / 2, 0, CX, H / 2, Math.hypot(CX, H / 2));
    background.addColorStop(0, '#0E0E0E');
    background.addColorStop(1, '#09090B');

    // Soften the circuits behind the lettering without losing the mirrored paths.
    typeShade = ctx.createLinearGradient(0, CY + 265, 0, CY + 540);
    typeShade.addColorStop(0, 'rgba(9,9,11,0)');
    typeShade.addColorStop(0.24, 'rgba(9,9,11,0.78)');
    typeShade.addColorStop(0.78, 'rgba(9,9,11,0.88)');
    typeShade.addColorStop(1, 'rgba(9,9,11,0)');
  }
  resize();

  // Pure white & light silver-gray sprites
  const SP = [
    makeGlowSprite("rgba(255,255,255,1)"),
    makeGlowSprite("rgba(195,195,195,1)"),
  ];

  const nodes: Node3D[] = [];
  const bokeh: { x: number; y: number; r: number; a: number; vx: number; vy: number; c: string }[] = [];

  function spawnNode(n: Node3D, anyZ: boolean) {
    n.x = (R() * 2 - 1) * 1500;
    n.y = (R() * 2 - 1) * 900;
    n.z = anyZ ? 150 + R() * 1650 : 120 + R() * 80;
    n.c = R() < 0.6 ? 0 : 1;
    n.s = 0.6 + R() * 0.9;
  }

  for (let i = 0; i < 95; i++) {
    const n = { x: 0, y: 0, z: 0, s: 0, c: 0 };
    spawnNode(n, true);
    nodes.push(n);
  }

  for (let i = 0; i < 36; i++) {
    bokeh.push({
      x: R() * 1920,
      y: R() * 1080,
      r: 18 + R() * 52,
      a: 0.02 + R() * 0.05,
      vx: (R() - 0.5) * 14,
      vy: (R() - 0.5) * 10,
      c: R() < 0.5 ? "255,255,255" : "170,170,170",
    });
  }

  const PX = new Float32Array(95);
  const PY = new Float32Array(95);
  const PA = new Float32Array(95);
  const PK = new Float32Array(95);

  function drawPlexus(dt: number, t: number) {
    const sx = W / 1920;
    const sy = H / 1080;
    const v = t < 1.5
      ? 40 + 420 * easeInOut(clamp01(t, 0, 1.5))
      : lerp(460, 70, easeOut(clamp01(t, 1.5, 3.8)));
    const ca = Math.cos(0.03 * dt);
    const sa = Math.sin(0.03 * dt);

    for (let i = 0; i < N; i++) {
      const n = nodes[i];
      n.z += v * dt;
      const nx = n.x * ca - n.y * sa;
      n.y = n.x * sa + n.y * ca;
      n.x = nx;
      if (n.z > 1800) spawnNode(n, false);

      const k = 950 / n.z;
      PK[i] = k;
      PX[i] = CX + n.x * sx * k;
      PY[i] = CY + 30 + n.y * sy * k;
      PA[i] = clamp01(n.z, 120, 500) * (1 - 0.6 * clamp01(n.z, 1000, 1800));
    }

    ctx.lineCap = "round";
    // Connecting filaments
    for (let i = 0; i < N; i++) {
      const a = nodes[i];
      if (PA[i] < 0.02) continue;
      for (let j = i + 1; j < N; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dz = a.z - b.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > 520 * 520 || PA[j] < 0.02) continue;
        const dist = Math.sqrt(d2);
        const al = (1 - dist / 520) * 0.5 * Math.min(PA[i], PA[j]);
        if (al < 0.02) continue;
        ctx.strokeStyle = `rgba(220,220,220,${al})`;
        ctx.lineWidth = Math.min(2.4, Math.max(0.5, 0.8 * (PK[i] + PK[j]) * 0.5));
        ctx.beginPath();
        ctx.moveTo(PX[i], PY[i]);
        ctx.lineTo(PX[j], PY[j]);
        ctx.stroke();
      }
    }

    // Nodes + motion streaks during acceleration
    for (let i = 0; i < N; i++) {
      const n = nodes[i];
      if (PA[i] < 0.02) continue;
      const r = Math.min(30, 5 * PK[i] * n.s) * 2.2 + 6;
      if (v > 150) {
        const k2 = 950 / (n.z - v * 0.05);
        ctx.strokeStyle = `rgba(255,255,255,${PA[i] * 0.32})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(PX[i], PY[i]);
        ctx.lineTo(CX + n.x * sx * k2, CY + 30 + n.y * sy * k2);
        ctx.stroke();
      }
      ctx.globalAlpha = PA[i] * (PK[i] > 2.4 ? 0.45 : 0.95);
      ctx.drawImage(SP[n.c], PX[i] - r, PY[i] - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1;

    // Soft monochrome bokeh circles
    for (const b of bokeh) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.x < -90) b.x = 1920 + 90;
      if (b.x > 1920 + 90) b.x = -90;
      if (b.y < -90) b.y = 1080 + 90;
      if (b.y > 1080 + 90) b.y = -90;
      ctx.fillStyle = `rgba(${b.c},${b.a})`;
      ctx.strokeStyle = `rgba(${b.c},${b.a * 1.6})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(b.x * W / 1920, b.y * H / 1080, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  const traces: Trace[] = [];
  function buildCircuitTraces(isHorizontal: boolean) {
    for (let k = 0; k < 9; k++) {
      const loc: number[][] = [];
      let u = (isHorizontal ? 330 : 250) + R() * 40;
      let v = 18 + k * 17;
      loc.push([u, v]);
      const segs = 3 + ((R() * 2) | 0);
      for (let s = 0; s < segs; s++) {
        u += 70 + R() * 150;
        loc.push([u, v]);
        if (R() < 0.72) {
          const q = (20 + R() * 55) * (k % 2 ? 1 : 0.65);
          u += q;
          v += q;
          loc.push([u, v]);
        }
      }
      const delay = k * 0.035 + R() * 0.15;
      const phase = R();
      // Mirror across all 4 quadrants
      for (const sx of [1, -1]) {
        for (const sy of [1, -1]) {
          const pts = loc.map(([a, b]) => (isHorizontal ? [a * sx, b * sy] : [b * sx, a * sy]));
          const cum = [0];
          for (let i = 1; i < pts.length; i++) {
            cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
          }
          traces.push({ p: pts, cum, L: cum[cum.length - 1], d: delay, ph: phase, k });
        }
      }
    }
  }
  buildCircuitTraces(true);
  buildCircuitTraces(false);

  function pointAtLength(c: Trace, L: number) {
    for (let i = 1; i < c.p.length; i++) {
      if (c.cum[i] >= L) {
        const f = (L - c.cum[i - 1]) / (c.cum[i] - c.cum[i - 1]);
        return [lerp(c.p[i - 1][0], c.p[i][0], f), lerp(c.p[i - 1][1], c.p[i][1], f)];
      }
    }
    return c.p[c.p.length - 1];
  }

  function drawCircuits(t: number) {
    const startT = 1.7;
    if (t < startT) return;
    const burst = 1 + 1.3 * Math.exp(-(t - startT) * 1.4);
    const breathe = t > 4.8 ? 0.78 + 0.22 * Math.sin((t - 4.8) * 2.4) : 1;

    ctx.save();
    ctx.translate(CX, CY);
    ctx.lineJoin = "round";
    for (const c of traces) {
      const p = easeInOut(clamp01(t, startT + c.d, startT + c.d + 1.3));
      if (p <= 0) continue;
      const L = c.L * p;

      ctx.beginPath();
      ctx.moveTo(c.p[0][0], c.p[0][1]);
      for (let i = 1; i < c.p.length; i++) {
        if (c.cum[i] <= L) {
          ctx.lineTo(c.p[i][0], c.p[i][1]);
        } else {
          const end = pointAtLength(c, L);
          ctx.lineTo(end[0], end[1]);
          break;
        }
      }
      // Soft outer glow stroke
      ctx.strokeStyle = `rgba(255,255,255,${0.1 * burst * breathe})`;
      ctx.lineWidth = 7;
      ctx.stroke();

      // Crisp silver / white core line
      ctx.strokeStyle = c.k % 2
        ? `rgba(255,255,255,${Math.min(1, 0.5 * burst * breathe)})`
        : `rgba(185,185,185,${Math.min(1, 0.55 * burst * breathe)})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Circular terminal node at trace end
      if (p > 0.98) {
        const end = c.p[c.p.length - 1];
        ctx.beginPath();
        ctx.arc(end[0], end[1], 4.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Traveling white data pulse
      const q = ((t * 0.32 + c.ph) % 1) * c.L;
      if (q < L) {
        const pos = pointAtLength(c, q);
        ctx.globalAlpha = 0.88 * breathe;
        ctx.drawImage(SP[0], pos[0] - 14, pos[1] - 14, 28, 28);
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();
  }

  function drawLogo(t: number) {
    const breathe = t > 4.8 ? 0.5 + 0.5 * Math.sin((t - 4.8) * 2.4) : 0;
    const pop = 1 + (t > 1.5 ? 0.05 * (1 - easeOut(clamp01(t, 1.5, 2.4))) : 0) + 0.006 * breathe;

    ctx.save();
    ctx.translate(CX, CY);
    ctx.scale(S * pop, S * pop);
    ctx.translate(-899.5, -872.5);

    // Phase 1: Glowing crisp white/silver stroke-dashoffset trace (0.15s - 1.7s)
    const p1 = easeInOut(clamp01(t, 0.15, 1.7));
    const oa = t < 1.5 ? 1 : 1 - 0.8 * easeOut(clamp01(t, 1.5, 2.6));
    if (p1 > 0 && oa > 0) {
      ctx.save();
      ctx.globalAlpha = oa;
      ctx.lineWidth = 9;
      ctx.lineJoin = "miter";
      ctx.strokeStyle = "#e0e0e0";
      ctx.shadowColor = "rgba(255,255,255,0.92)";
      ctx.shadowBlur = Math.min(26, 26 * pixelScale);
      for (const [path, len] of outlines) {
        ctx.setLineDash([len, len + 20]);
        ctx.lineDashOffset = len * (1 - p1);
        ctx.stroke(path);
      }
      ctx.shadowBlur = 0;
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#ffffff";
      for (const [path, len] of outlines) {
        ctx.setLineDash([len, len + 20]);
        ctx.lineDashOffset = len * (1 - p1);
        ctx.stroke(path);
      }
      ctx.restore();
    }

    // Phase 2: Solid crisp white fill + ambient glow (1.5s - 1.95s)
    const fa = easeOut(clamp01(t, 1.5, 1.95));
    if (fa > 0) {
      ctx.save();
      ctx.globalAlpha = fa;
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = `rgba(255,255,255,${0.42 + 0.3 * breathe})`;
      ctx.shadowBlur = Math.min(32, (22 + 24 * breathe) * pixelScale) * fa;
      ctx.fill(pA);
      ctx.fill(pO);
      ctx.restore();

      // Phase 3: Sleek diagonal silver-white light sweep sheen (1.9s - 3.1s)
      if (t > 1.9 && t < 3.3) {
        const c = lerp(-250, 1800, easeInOut(clamp01(t, 1.9, 3.1)));
        for (const path of [pA, pO]) {
          ctx.save();
          ctx.clip(path);
          const sheen = ctx.createLinearGradient(c - 170, 442, c + 170, 1303);
          sheen.addColorStop(0, "rgba(255,255,255,0)");
          sheen.addColorStop(0.35, "rgba(160,160,160,0.35)");
          sheen.addColorStop(0.5, "rgba(255,255,255,1)");
          sheen.addColorStop(0.65, "rgba(160,160,160,0.35)");
          sheen.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = sheen;
          ctx.fillRect(0, 300, 1800, 1100);
          ctx.restore();
        }
      }
    }
    ctx.restore();
  }

  function drawTypography(t: number) {
    if (t < 3.2) return;
    const str = "AO NEXUS";
    const size = 104;
    ctx.save();
    ctx.font = `800 ${size}px ${FONT}`;
    ctx.textBaseline = "alphabetic";

    const p = easeOut(clamp01(t, 3.2, 4.5));
    const tracking = lerp(70, 26, p);
    const widths = [...str].map((ch) => (ch === " " ? size * 0.34 : ctx.measureText(ch).width));
    const totalWidth = widths.reduce((a, b) => a + b, 0) + tracking * (str.length - 1);
    let x = CX - totalWidth / 2;

    const breathe = t > 4.8 ? 0.5 + 0.5 * Math.sin((t - 4.8) * 2.4) : 0;

    // Kinetic letter-by-letter reveal
    [...str].forEach((ch, i) => {
      const cp = easeOut(clamp01(t, 3.2 + i * 0.06, 4.0 + i * 0.06));
      if (cp > 0 && ch !== " ") {
        ctx.globalAlpha = cp;
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = `rgba(255,255,255,${0.45 + 0.25 * breathe})`;
        ctx.shadowBlur = Math.min(20, (14 + 10 * breathe) * pixelScale) * cp;
        ctx.fillText(ch, x, CY + 390 + (1 - cp) * 20);
      }
      x += widths[i] + tracking;
    });

    // Clean silver-gray subtitle fade-in
    const sa = easeOut(clamp01(t, 4.2, 4.9));
    if (sa > 0) {
      ctx.globalAlpha = sa;
      ctx.shadowBlur = 0;
      ctx.font = `500 ${small ? 37 : 29}px ${FONT}`;
      ctx.fillStyle = "rgb(195,195,195)";
      ctx.textAlign = "center";
      if ("letterSpacing" in ctx) ctx.letterSpacing = small ? "2px" : "6px";
      ctx.fillText("[ Different skills  ·  One team  ·  One vision ]", CX + 3, CY + 465 + (1 - sa) * 8, W * 0.92);
    }
    ctx.restore();
  }

  function renderFrame(t: number, dt: number) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, W, H);

    drawPlexus(dt, t);
    drawCircuits(t);

    // Impact flash & crisp white circular shockwave at 1.6s
    if (t > 1.6) {
      const flash = Math.exp(-(t - 1.6) * 5);
      const ring = clamp01(t, 1.6, 2.8);
      ctx.save();
      if (flash > 0.01) {
        const fg = ctx.createRadialGradient(CX, CY, 0, CX, CY, 620);
        fg.addColorStop(0, `rgba(255,255,255,${0.35 * flash})`);
        fg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = fg;
        ctx.fillRect(0, 0, W, H);
      }
      if (ring < 1) {
        ctx.strokeStyle = `rgba(255,255,255,${0.65 * (1 - ring)})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(CX, CY, easeOut(ring) * 900, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (t > 3) {
      ctx.save();
      ctx.globalAlpha = easeOut(clamp01(t, 3, 3.8));
      ctx.fillStyle = typeShade;
      ctx.fillRect(0, CY + 265, W, 275);
      ctx.restore();
    }
    drawLogo(t);
    drawTypography(t);
  }

  let frame = 0;
  let previous = performance.now();
  const start = previous;
  let active = true;
  let started = false;
  let observer: ResizeObserver | undefined;

  function stop() {
    active = false;
    cancelAnimationFrame(frame);
    observer?.disconnect();
    window.removeEventListener('resize', syncViewport);
    window.visualViewport?.removeEventListener('resize', syncViewport);
  }

  function syncViewport() {
    try {
      resize();
      renderFrame((previous - start) / 1000, 0);
    } catch (error) {
      stop();
      onError(error);
    }
  }

  function animate(now: number) {
    if (!active) return;
    try {
      if (!started) {
        started = true;
        onStarted();
      }
      const elapsed = Math.max(0, (now - start) / 1000);
      if (elapsed >= 5.8) {
        stop();
        finish();
        return;
      }
      renderFrame(elapsed, Math.max(0, Math.min(0.05, (now - previous) / 1000)));
      previous = now;
      frame = requestAnimationFrame(animate);
    } catch (error) {
      stop();
      onError(error);
    }
  }

  renderFrame(0, 0);
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(syncViewport);
    observer.observe(canvas);
  }
  window.addEventListener('resize', syncViewport, { passive: true });
  window.visualViewport?.addEventListener('resize', syncViewport, { passive: true });
  frame = requestAnimationFrame(animate);
  return stop;
}

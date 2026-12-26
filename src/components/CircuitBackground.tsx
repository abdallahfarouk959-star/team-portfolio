import { useLayoutEffect, useRef } from 'react';
import { createRng, makeGlowSprite } from './circuitUtils';

type Point = { x: number; y: number; distance: number };
type Pulse = {
  path: Point[];
  distance: number;
  speed: number;
  left: number;
  top: number;
};

// All coordinates are backing-store pixels so sprite restoration is pixel-aligned.
function renderTraces(ctx: CanvasRenderingContext2D, scale: number, mobile: boolean) {
  const { width, height } = ctx.canvas;
  const random = createRng(11);
  const pulses: Pulse[] = [];
  const spacing = width * (mobile ? 0.019 : 0.013);
  const radius = (mobile ? 1.8 : 2.6) * scale;
  ctx.lineJoin = 'round';

  // Route parallel groups of three, staggering their turns and terminals.
  for (let i = 0; i < (mobile ? 6 : 9); i++) {
    const group = Math.floor(i / 3);
    const lane = i % 3;
    const x = spacing * (i + 0.8 + group * 0.6);
    const shift = Math.min(spacing * (mobile ? 1.25 : 1.8), height * 0.06);
    const offset = (lane - 1) * Math.min(spacing * 0.45, height * 0.012);
    const start = height * (lane === 0 ? -0.02 : 0.1 + random() * 0.12);
    const end = height * (lane === 2 ? 1.02 : 0.79 + random() * 0.18);
    const upper = height * (0.39 - group * 0.055) - offset;
    const lower = height * (0.56 + group * 0.065) + offset;
    const points = [
      [x, start + radius], [x, upper], [x + shift, upper + shift],
      [x + shift, lower], [x, lower + shift], [x, end - radius],
    ];

    for (const right of [false, true]) {
      const path: Point[] = [];
      ctx.beginPath();
      for (const [inset, y] of points) {
        const px = right ? width - inset : inset;
        const prev = path[path.length - 1];
        const distance = prev ? prev.distance + Math.hypot(px - prev.x, y - prev.y) : 0;
        path.push({ x: px, y, distance });
        if (prev) ctx.lineTo(px, y);
        else ctx.moveTo(px, y);
      }
      for (const y of [start, end]) {
        ctx.moveTo(path[0].x + radius, y);
        ctx.arc(path[0].x, y, radius, 0, Math.PI * 2);
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.045)';
      ctx.lineWidth = scale * (mobile ? 3 : 5);
      ctx.stroke();
      ctx.strokeStyle = mobile
        ? (i % 2 ? 'rgba(195,195,195,0.2)' : 'rgba(255,255,255,0.23)')
        : (i % 2 ? 'rgba(195,195,195,0.16)' : 'rgba(255,255,255,0.19)');
      ctx.lineWidth = scale;
      ctx.stroke();

      if (lane === 0) {
        pulses.push({
          path, distance: random() * path[path.length - 1].distance,
          speed: (right === (group % 2 === 0) ? 1 : -1) * (32 + random() * 24) * scale,
          left: 0, top: 0,
        });
      }
    }
  }
  return pulses;
}

export default function CircuitBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    const layer = document.createElement('canvas');
    const lines = layer.getContext('2d');
    if (!ctx || !lines) return;

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const sprite = makeGlowSprite('rgba(255,255,255,1)');
    let pulses: Pulse[] = [];
    let size = 0;
    let frame: number | undefined;
    let previous = 0;
    let mobile = false;

    function restore() {
      // Only copy the small patches covered by the previous sprites.
      for (const { left, top } of pulses) {
        ctx!.clearRect(left, top, size, size);
        ctx!.drawImage(layer, left, top, size, size, left, top, size, size);
      }
    }

    function animate(now: number) {
      const dt = Math.min(0.05, Math.max(0, (now - previous) / 1000));
      previous = now;
      restore();
      for (const pulse of pulses) {
        const { path, speed } = pulse;
        const length = path[path.length - 1].distance;
        const d = pulse.distance = (pulse.distance + speed * dt + length) % length;
        let i = 1;
        while (path[i].distance < d) i++;
        const a = path[i - 1], b = path[i];
        const t = (d - a.distance) / (b.distance - a.distance);
        pulse.left = Math.round(a.x + (b.x - a.x) * t - size / 2);
        pulse.top = Math.round(a.y + (b.y - a.y) * t - size / 2);
        ctx!.globalAlpha = (mobile ? 0.82 : 0.72) * Math.min(1, d / size, (length - d) / size);
        ctx!.drawImage(sprite, pulse.left, pulse.top, size, size);
      }
      ctx!.globalAlpha = 1;
      frame = requestAnimationFrame(animate);
    }

    function syncMotion() {
      if (frame !== undefined) {
        cancelAnimationFrame(frame);
        frame = undefined;
        restore();
      }
      if (!motion.matches && document.visibilityState !== 'hidden') {
        previous = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    function resize() {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(canvas.clientWidth * scale));
      const height = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (pulses.length && layer.width === width && layer.height === height) return;
      canvas.width = layer.width = width;
      canvas.height = layer.height = height;
      mobile = canvas.clientWidth < 640;
      size = Math.round((mobile ? 12 : 17) * scale);
      pulses = renderTraces(lines!, scale, mobile);
      ctx!.drawImage(layer, 0, 0);
    }

    resize();
    syncMotion();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    motion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncMotion);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true"
    className="circuit-background fixed inset-0 z-0 pointer-events-none h-full w-full" />;
}

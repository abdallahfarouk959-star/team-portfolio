import { useEffect, type ReactNode } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.ticker.lagSmoothing(0);

const options = {
  lerp: 0.1,
  smoothWheel: true,
  autoRaf: false,
  anchors: {
    // Match the h-16 / md:h-20 header even after a viewport change.
    get offset() {
      return window.matchMedia('(min-width: 48rem)').matches ? -80 : -64;
    },
  },
};

function ScrollSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const tick = (time: number) => lenis.raf(time * 1000);
    const unsubscribe = lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);

    // Lenis handles the movement. Suppress the browser's second jump to the hash.
    function onAnchor(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.defaultPrevented) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link?.hash || !document.getElementById(link.hash.slice(1))) return;
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    }

    let active = true;
    function refresh() {
      if (active) ScrollTrigger.refresh(true);
    }
    // Lazy images can finish after window.load. Coalesce a whole row into one refresh.
    let refreshFrame = 0;
    function onImageLoad(event: Event) {
      if (!(event.target instanceof HTMLImageElement) || event.target.loading !== 'lazy') return;
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(refresh);
    }
    document.addEventListener('load', onImageLoad, true);
    document.addEventListener('click', onAnchor);
    document.fonts.ready.then(refresh);
    if (document.readyState === 'complete') refresh();
    else window.addEventListener('load', refresh, { once: true });

    return () => {
      active = false;
      document.removeEventListener('load', onImageLoad, true);
      cancelAnimationFrame(refreshFrame);
      document.removeEventListener('click', onAnchor);
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(tick);
      unsubscribe();
    };
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={options}>
      <ScrollSync />
      {children}
    </ReactLenis>
  );
}

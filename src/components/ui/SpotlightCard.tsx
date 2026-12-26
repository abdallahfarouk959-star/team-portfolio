import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';

export default function SpotlightCard({ children }: { children: ReactNode }) {
  const card = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(pointer: coarse)').matches || !('IntersectionObserver' in window) || !card.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setActive(entry.isIntersecting && entry.intersectionRatio >= 0.35);
    }, { threshold: [0, 0.35, 1] });
    observer.observe(card.current);
    return () => observer.disconnect();
  }, []);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !light.current ||
        !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    light.current.style.transform = `translate3d(${event.clientX - rect.left}px, ${event.clientY - rect.top}px, 0)`;
    light.current.style.opacity = '1';
  }

  function hide() {
    if (light.current) light.current.style.opacity = '0';
  }

  return (
    <div ref={card} data-reveal className={`glass-card relative border transition-[transform,translate,border-color] duration-500 motion-reduce:transition-none p-5 sm:p-6 ${
      active ? '-translate-y-0.5 border-white/25' : 'border-[#27272A]'
    }`} onPointerMove={move}
      onPointerLeave={hide} onPointerCancel={hide}>
      <span ref={light} aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-48 size-96 bg-radial from-white/7 to-transparent to-70% opacity-0 transition-opacity duration-200 motion-reduce:hidden" />
      {children}
    </div>
  );
}

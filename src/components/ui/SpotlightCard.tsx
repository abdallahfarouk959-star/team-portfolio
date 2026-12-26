import { useRef, type PointerEvent, type ReactNode } from 'react';

export default function SpotlightCard({ children }: { children: ReactNode }) {
  const light = useRef<HTMLSpanElement>(null);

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
    <div data-reveal className="glass-card relative p-5 sm:p-6" onPointerMove={move}
      onPointerLeave={hide} onPointerCancel={hide}>
      <span ref={light} aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-48 size-96 bg-radial from-white/7 to-transparent to-70% opacity-0 transition-opacity duration-200 motion-reduce:hidden" />
      {children}
    </div>
  );
}

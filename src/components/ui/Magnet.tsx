import { useRef, type PointerEvent, type ReactNode } from 'react';

export default function Magnet({ children }: { children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !inner.current ||
        !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    inner.current.style.transform = `translate3d(${x * 8}px, ${y * 5}px, 0)`;
  }

  function reset() {
    if (inner.current) inner.current.style.transform = '';
  }

  return (
    <div onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
      <div ref={inner} className="transition-transform duration-150 ease-out motion-reduce:transform-none!">
        {children}
      </div>
    </div>
  );
}

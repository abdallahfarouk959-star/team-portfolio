import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useReveal(mode: 'hero' | 'scroll' = 'scroll') {
  const section = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', (context) => {
      const items = section.current!.querySelectorAll<HTMLElement>('[data-reveal]');
      const reveal = {
        y: 0, opacity: 1, ease: 'power2.out', clearProps: 'transform,opacity',
      };

      if (mode === 'hero') {
        gsap.fromTo(items, { y: 10, opacity: 0 }, {
          ...reveal, duration: 0.38, stagger: 0.045,
        });
        return;
      }

      // Batch only items entering together, so stacked mobile cards never wait for a row.
      gsap.set(items, { y: 14, opacity: 0 });
      context.add('show', (cards: Element[]) => {
        gsap.to(cards, { ...reveal, duration: 0.45, stagger: 0.055 });
      });
      ScrollTrigger.batch(Array.from(items), {
        start: 'top 94%',
        once: true,
        batchMax: 4,
        onEnter: context.show,
      });
    });
    return () => media.revert();
  }, { scope: section });

  return section;
}

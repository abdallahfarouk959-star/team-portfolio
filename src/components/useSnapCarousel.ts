import { useCallback, useEffect, useRef, useState } from 'react';

export function useSnapCarousel(count: number) {
  const track = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const element = track.current;
    if (!element) return;

    const slides = Array.from(element.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement,
    );
    const ratios = new Array(slides.length).fill(0);
    let observer: IntersectionObserver | undefined;

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const index = slides.indexOf(entry.target as HTMLElement);
          if (index >= 0) ratios[index] = entry.intersectionRatio;
        }
        const nextIndex = ratios.indexOf(Math.max(...ratios));
        if (nextIndex >= 0 && ratios[nextIndex] > 0) setActiveIndex(nextIndex);
      }, { root: element, threshold: [0, 0.25, 0.5, 0.75, 1] });
      slides.forEach(slide => observer?.observe(slide));
    } else {
      let frame = 0;
      const update = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const center = element.getBoundingClientRect().left + element.clientWidth / 2;
          const index = slides.reduce((closest, slide, slideIndex) => {
            const rect = slide.getBoundingClientRect();
            const distance = Math.abs(rect.left + rect.width / 2 - center);
            const currentRect = slides[closest].getBoundingClientRect();
            return distance < Math.abs(currentRect.left + currentRect.width / 2 - center)
              ? slideIndex
              : closest;
          }, 0);
          setActiveIndex(index);
        });
      };
      element.addEventListener('scroll', update, { passive: true });
      update();
      return () => {
        cancelAnimationFrame(frame);
        element.removeEventListener('scroll', update);
      };
    }

    return () => observer?.disconnect();
  }, [count]);

  const scrollToIndex = useCallback((index: number) => {
    const element = track.current;
    const slide = element?.children.item(Math.max(0, Math.min(index, count - 1)));
    if (!element || !(slide instanceof HTMLElement)) return;
    const rect = slide.getBoundingClientRect();
    const trackRect = element.getBoundingClientRect();
    const left = element.scrollLeft + rect.left - trackRect.left - (element.clientWidth - rect.width) / 2;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    element.scrollTo({ left, behavior });
  }, [count]);

  return { track, activeIndex, scrollToIndex, setActiveIndex };
}

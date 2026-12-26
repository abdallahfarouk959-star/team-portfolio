import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import teamPhoto from '../assets/team-photo.webp';
import { useReveal } from './useReveal';

export default function TeamPhoto() {
  const section = useReveal();
  const frame = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(frame.current, { y: 14 }, {
        y: -14,
        ease: 'none',
        scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
    return () => media.revert();
  }, { scope: section });

  return (
    <section
      ref={section}
      id="team-moment"
      className="scroll-mt-16 bg-transparent px-4 py-14 sm:scroll-mt-20 sm:px-6 sm:py-20 lg:py-24"
    >
      <div ref={frame} className="mx-auto max-w-4xl will-change-transform sm:max-w-5xl">
        <div
          data-reveal
          className="rounded-2xl border border-[#27272A] bg-[#0B0B0D] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.04] sm:rounded-3xl sm:p-4 md:p-5"
        >
          <figure className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] sm:rounded-2xl">
            <img
              src={teamPhoto}
              alt="The AO Nexus team together"
              loading="lazy"
              decoding="async"
              onLoad={() => ScrollTrigger.refresh(true)}
              className="mx-auto block h-auto max-h-[60svh] w-full object-contain sm:max-h-[64svh] lg:max-h-[68svh]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_rgba(9,9,11,0.55)]"
            />
          </figure>

          <blockquote className="px-2 pb-2 pt-4 text-center sm:px-4 sm:pb-3 sm:pt-6">
            <p className="text-balance text-base font-medium leading-snug tracking-tight text-[#FAFAFA] sm:text-xl md:text-2xl">
              "Different skills, one team, one vision — built together in Aswan."
            </p>
            <footer className="mt-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#A1A1AA] sm:text-xs sm:tracking-[0.18em]">
              AO NEXUS · BUILDING PRACTICAL SOFTWARE, SIDE BY SIDE
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

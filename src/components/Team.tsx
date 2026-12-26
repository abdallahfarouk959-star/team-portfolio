import { ChevronLeft, ChevronRight, Linkedin } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { team, type TeamMember } from '../data/team';
import { useReveal } from './useReveal';
import { useSnapCarousel } from './useSnapCarousel';

function TeamCard({
  member,
  index,
  active = true,
  reveal = false,
  className = '',
}: {
  member: TeamMember;
  index: number;
  active?: boolean;
  reveal?: boolean;
  className?: string;
}) {
  return (
    <article
      data-reveal={reveal ? '' : undefined}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${team.length}: ${member.name}`}
      className={`glass-card flex flex-col border transition-[transform,scale,opacity,border-color] duration-300 motion-reduce:transition-none ${
        active ? 'scale-100 border-white/25 opacity-100' : 'scale-[0.93] border-[#27272A] opacity-60'
      } ${className}`}
    >
      <div className="relative mb-5 aspect-[4/5] overflow-hidden rounded-lg">
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          decoding="async"
          onLoad={() => ScrollTrigger.refresh(true)}
          className="h-full w-full object-cover object-top"
          referrerPolicy="no-referrer"
        />
      </div>

      <h3 className="mb-1 text-lg font-bold text-foreground">{member.name}</h3>
      <p className="mb-5 min-h-10 text-xs font-mono uppercase leading-5 tracking-widest text-accent">
        {member.role}
      </p>

      <div className="mt-auto grid grid-cols-2 gap-2">
        <a
          href={member.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${member.name} on LinkedIn`}
          className="flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-[#27272A] bg-[#121215] px-1.5 text-xs font-medium text-[#FAFAFA] transition-[transform,scale,color,background-color] hover:bg-[#27272A] active:scale-[0.97] sm:text-sm"
        >
          <Linkedin aria-hidden="true" className="size-4 shrink-0" />
          <span>LinkedIn</span>
        </a>
        {member.portfolioUrl ? (
          <a
            href={member.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${member.name} portfolio`}
            className="flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-white/30 bg-white px-1.5 text-xs font-semibold text-[#09090B] transition-[transform,scale,color,background-color] hover:bg-[#E4E4E7] active:scale-[0.97] sm:text-sm"
          >
            Portfolio
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Portfolio coming soon"
            className="flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-[#27272A] bg-[#121215] px-1.5 text-xs font-medium text-[#A1A1AA] opacity-60 cursor-not-allowed sm:text-sm"
          >
            Portfolio
          </button>
        )}
      </div>
    </article>
  );
}

export default function Team() {
  const section = useReveal();
  const { track, activeIndex, scrollToIndex } = useSnapCarousel(team.length);

  function navigateTo(index: number) {
    scrollToIndex(index);
  }

  return (
    <section
      ref={section}
      id="team"
      className="scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24 md:scroll-mt-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="mb-12 text-center sm:mb-16 lg:mb-20">
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">Meet Our Team</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            A collective of strategic thinkers and high-performance engineers
            dedicated to technical excellence and business-driven outcomes.
          </p>
        </div>

        <div className="hidden grid-cols-2 gap-8 md:grid lg:grid-cols-4">
          {team.map((member, index) => (
            <TeamCard
              key={member.name}
              member={member}
              index={index}
              reveal
              className="h-full p-4"
            />
          ))}
        </div>

        <div
          ref={track}
          role="region"
          aria-label="Team members"
          aria-roledescription="carousel"
          data-lenis-prevent-horizontal
          className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[9vw] pb-2 [touch-action:pan-x_pan-y] md:hidden"
        >
          {team.map((member, index) => (
            <TeamCard
              key={member.name}
              member={member}
              index={index}
              active={activeIndex === index}
              className="w-[82vw] max-w-[320px] shrink-0 snap-center p-4"
            />
          ))}
        </div>

        <div className="mt-3 space-y-2 md:hidden">
          <div className="flex justify-center">
            {team.map((member, index) => (
              <button
                key={member.name}
                type="button"
                aria-label={`Go to ${member.name}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                onClick={() => navigateTo(index)}
                className="flex h-11 w-7 items-center justify-center transition-transform active:scale-[0.97]"
              >
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full transition-all ${
                    activeIndex === index ? 'w-4 bg-white' : 'bg-[#52525B]'
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous team member"
              onClick={() => navigateTo((activeIndex - 1 + team.length) % team.length)}
              className="flex size-11 items-center justify-center rounded-full border border-[#27272A] text-[#FAFAFA] transition-transform hover:bg-[#121215] active:scale-[0.97]"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <span className="min-w-[4.5rem] text-center font-mono text-xs tabular-nums text-[#A1A1AA]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(team.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label="Next team member"
              onClick={() => navigateTo((activeIndex + 1) % team.length)}
              className="flex size-11 items-center justify-center rounded-full border border-[#27272A] text-[#FAFAFA] transition-transform hover:bg-[#121215] active:scale-[0.97]"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Linkedin } from 'lucide-react';
import { team } from '../data/team';
import { useReveal } from './useReveal';

export default function Team() {
  const section = useReveal();

  return (
    <section ref={section} id="team" className="scroll-mt-16 py-20 px-4 sm:py-24 sm:px-6 md:scroll-mt-20 lg:py-32">
      <div className="max-w-7xl mx-auto">
        <div data-reveal className="mb-12 text-center sm:mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Team</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            A collective of strategic thinkers and high-performance engineers
            dedicated to technical excellence and business-driven outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {team.map((member) => (
            <div
              data-reveal
              key={member.name}
              className="h-full"
            >
              <div className="glass-card h-full flex flex-col p-4 hover:bg-elevated transition-all duration-500">
                <div className="aspect-[4/5] rounded-lg overflow-hidden mb-6 relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-1">
                  {member.name}
                </h3>
                <div className="text-xs font-mono text-accent uppercase tracking-widest mb-6">
                  {member.role}
                </div>

                <div className="mt-auto grid grid-cols-2 gap-2">
                  <a
                    href={member.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${member.name} on LinkedIn`}
                    className="min-h-[44px] whitespace-nowrap px-1.5 border border-[#27272A] rounded-md bg-[#121215] text-[#FAFAFA] flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium hover:bg-[#27272A] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  {member.portfolioUrl ? (
                    <a
                      href={member.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${member.name} portfolio`}
                      className="min-h-[44px] whitespace-nowrap px-1.5 border border-[#FAFAFA]/30 rounded-md bg-[#FAFAFA] text-[#09090B] flex items-center justify-center text-xs sm:text-sm font-semibold hover:bg-[#E4E4E7] transition-colors"
                    >
                      Portfolio
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      title="Portfolio coming soon"
                      className="min-h-[44px] whitespace-nowrap px-1.5 border border-[#27272A] rounded-md bg-[#121215] text-[#A1A1AA] opacity-60 flex items-center justify-center text-xs sm:text-sm font-medium cursor-not-allowed"
                    >
                      Portfolio
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

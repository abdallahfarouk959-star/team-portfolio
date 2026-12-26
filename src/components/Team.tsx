import { Linkedin } from 'lucide-react';
import { team } from '../data/team';
import { useReveal } from './useReveal';

export default function Team() {
  const section = useReveal();

  return (
    <section ref={section} id="team" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div data-reveal className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Team</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            A collective of strategic thinkers and high-performance engineers
            dedicated to technical excellence and business-driven outcomes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div
              data-reveal
              key={member.name}
              className="group"
            >
              <div className="glass-card p-4 hover:bg-elevated transition-all duration-500">
                <div className="aspect-square rounded-lg overflow-hidden mb-6 relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 motion-safe:group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-page/60 to-transparent team-social transition-opacity flex items-end justify-center pb-6 gap-4">
                    <a
                      href={member.social.linkedin}
                      aria-label={`View ${member.name} on LinkedIn`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="size-8 pointer-coarse:size-11 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-full bg-surface backdrop-blur-md flex items-center justify-center hover:bg-elevated transition-colors"
                    >
                      <Linkedin className="w-4 h-4 text-foreground" />
                    </a>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-1">
                  {member.name}
                </h3>
                <div className="text-xs font-mono text-accent uppercase tracking-widest mb-3">
                  {member.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

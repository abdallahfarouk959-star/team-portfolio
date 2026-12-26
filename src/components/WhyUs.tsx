import { useReveal } from './useReveal';
import SpotlightCard from './ui/SpotlightCard';
import { ShieldCheck, Zap, Clock } from 'lucide-react';

const features = [
  {
    title: "Precision-Engineered Clean Code",
    description: "We donâ€™t just write software; we architect it. Our codebases are modular, maintainable, and built to scale, ensuring your technical debt stays low while your performance stays high.",
    icon: ShieldCheck
  },
  {
    title: "True Agile Velocity",
    description: "Our process is built on transparency and rapid iteration. We work in disciplined sprints, providing consistent visibility and ensuring that the product we build today is ready for tomorrow.",
    icon: Zap
  },
  {
    title: "Commitment to Deadlines",
    description: "In tech, time-to-market is the ultimate competitive advantage. We leverage a rigorous CI/CD pipeline and proactive project management to ensure every milestone is met.",
    icon: Clock
  }
];

export default function WhyUs() {
  const section = useReveal();

  return (
    <section ref={section} id="why-us" className="scroll-mt-16 py-20 px-4 sm:py-24 sm:px-6 md:scroll-mt-20 lg:py-32">
      <div className="max-w-7xl mx-auto">
        <div data-reveal className="mb-12 max-w-2xl sm:mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Beyond Development.<br />
            <span className="text-accent">Engineering Excellence.</span>
          </h2>
          <p className="text-muted text-lg">
            We move beyond "we code" to "we solve." Our pillars of engineering excellence 
            ensure that every line of code serves a strategic business outcome.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-3 md:gap-8">
          {features.map((feature) => (
            <SpotlightCard key={feature.title}>
              <div className="w-12 h-12 rounded-lg bg-elevated flex items-center justify-center mb-6 text-accent">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-muted leading-relaxed text-sm">
                {feature.description}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

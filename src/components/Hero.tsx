import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useReveal } from './useReveal';
import Magnet from './ui/Magnet';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  const section = useReveal('hero');
  const visual = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(visual.current, { y: 12 }, {
        y: -12,
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    });
    return () => media.revert();
  }, { scope: section });

  return (
    <section ref={section} id="hero" className="relative min-h-[100svh] pt-28 pb-14 px-4 sm:pt-36 sm:pb-20 sm:px-6 lg:pt-40 lg:pb-20 overflow-hidden scroll-mt-16 md:scroll-mt-20">
      {/* Background decoration */}
      <div ref={visual} className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-muted/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div data-reveal className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line text-xs font-mono text-accent mb-6">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-status"></span>
              </span>
              SYSTEM STATUS: OPTIMIZED
            </div>
            
            <h1 data-reveal className="text-[clamp(2rem,9vw,3rem)] font-bold leading-[1.08] mb-6 gradient-text sm:text-5xl lg:text-7xl">
              Engineering the Architecture of Digital Scale.
            </h1>
            
            <p data-reveal className="text-lg md:text-xl text-muted mb-10 max-w-xl leading-relaxed">
              We transform complex business challenges into high-performance digital products. 
              From agile startups to enterprise ecosystems, we deliver custom full-stack solutions 
              built on clean code and future-proof logic.
            </p>
            
            <div data-reveal className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Magnet>
                <a href="#team-moment" className="min-h-12 whitespace-nowrap px-6 py-3 sm:px-8 sm:py-4 rounded-lg bg-accent text-accent-fg font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-[0.97] group">
                  Meet the Team
                  <ChevronRight className="w-4 h-4 motion-safe:group-hover:translate-x-1 transition-transform" />
                </a>
              </Magnet>
              <a href="#projects" className="min-h-12 px-6 py-3 sm:px-8 sm:py-4 rounded-lg bg-surface border border-line text-foreground font-bold flex items-center justify-center gap-2 hover:bg-elevated transition-all active:scale-[0.97]">
                View Projects
              </a>
            </div>
          </div>

          <div data-reveal className="relative hidden lg:block">
            <div className="glass-card p-1 bg-surface">
              <div className="bg-page rounded-lg overflow-hidden border border-line">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-surface">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-muted" />
                    <div className="w-3 h-3 rounded-full bg-muted/70" />
                    <div className="w-3 h-3 rounded-full bg-muted/40" />
                  </div>
                  <div className="text-[10px] font-mono text-muted ml-4">AO Nexus</div>
                </div>
                <div className="p-6 font-mono text-sm leading-relaxed">
                  <div className="text-muted">import</div> <span className="text-foreground">{"{ ScalableSystem }"}</span> <div className="text-muted inline">from</div> <span className="text-accent">"@ao-nexus/core"</span>;
                  <br /><br />
                  <span className="text-muted">// Initialize high-performance engine</span>
                  <br />
                  <span className="text-muted">const</span> <span className="text-foreground">engine</span> = <span className="text-muted">new</span> <span className="text-accent">ScalableSystem</span>({"{ "}
                  <br />
                  &nbsp;&nbsp;<span className="text-foreground">architecture</span>: <span className="text-accent">'microservices'</span>,
                  <br />
                  &nbsp;&nbsp;<span className="text-foreground">velocity</span>: <span className="text-accent">'agile'</span>,
                  <br />
                  &nbsp;&nbsp;<span className="text-foreground">cleanCode</span>: <span className="text-muted">true</span>
                  <br />
                  {"}"});
                  <br /><br />
                  <span className="text-foreground">engine</span>.<span className="text-muted">deploy</span>().<span className="text-muted">then</span>(() ={">"} {"{"}
                  <br />
                  &nbsp;&nbsp;<span className="text-foreground">console</span>.<span className="text-muted">log</span>(<span className="text-accent">'Scale achieved.'</span>);
                  <br />
                  {"}"});
                </div>
              </div>
            </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-6 -left-6 glass-card p-4 bg-surface/90 backdrop-blur-xl">
              <div className="text-2xl font-bold text-foreground">99.9%</div>
              <div className="text-[10px] font-mono text-muted uppercase tracking-widest">System Uptime</div>
            </div>
            <div className="absolute -top-6 -right-6 glass-card p-4 bg-surface/90 backdrop-blur-xl">
              <div className="text-2xl font-bold text-accent">150%</div>
              <div className="text-[10px] font-mono text-muted uppercase tracking-widest">Retention Growth</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

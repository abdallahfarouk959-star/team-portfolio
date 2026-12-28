import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Pause, Play } from 'lucide-react';

const skills = [
  'AI models', 'Web applications', 'Mobile apps', 'Web security', 'UI & UX design',
  'Machine learning', 'API development', 'Computer vision', 'Database design',
  'Front-end development', 'Back-end development', 'Graphic design', 'Video editing',
];

export default function SkillsStrip() {
  const [paused, setPaused] = useState(false);
  const strip = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle('visible', entry.isIntersecting);
    });
    observer.observe(strip.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills-strip" aria-label="What we do" ref={strip} data-paused={paused}>
      <div className="marquee">
        {[0, 1].map(copy => (
          <ul key={copy} aria-hidden={copy === 1}>
            {skills.map(skill => <li key={skill}>{skill}<ArrowDownRight strokeWidth={1.6} /></li>)}
          </ul>
        ))}
      </div>
      <button className="motion-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play services' : 'Pause services'}>
        {paused ? <Play size={18} /> : <Pause size={18} />}
      </button>
    </section>
  );
}

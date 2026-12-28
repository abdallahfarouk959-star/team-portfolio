import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowDownRight, Globe2 } from 'lucide-react';
import { team } from '../data/team';

const aswanTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', hour12: true,
});

function LocalTime() {
  const [time, setTime] = useState(() => aswanTime.format(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setTime(aswanTime.format(new Date())), 10000);
    return () => clearInterval(timer);
  }, []);
  return <span className="local-time"><Globe2 size={18} /> Aswan, Egypt <span>{time}</span></span>;
}

function printName(name: string) {
  const [first, last] = name.split(' ');
  const shared = team.filter(member => member.name.startsWith(first + ' ')).length > 1;
  return shared ? first + ' ' + last[0] + '.' : first;
}

// Offset the prints independently so their edges don't line up like a grid.
const tilts = [-12, -6, -9, -2, 4, 8, 5, 13];
const offsets = [39, 21, 10, 0, 3, 12, 21, 38];

export default function Hero({ onSelect }: { onSelect: (index: number) => void }) {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle('paused', !entry.isIntersecting);
    });
    observer.observe(hero.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" ref={hero}>
      <div className="stage">
        <div className="headline">
          <svg className="rays ink" viewBox="0 0 80 76" aria-hidden="true">
            <path pathLength="1" d="M65 33 Q56 13 54 6 M44 46 Q20 25 13 23 M32 68 Q13 63 5 65" />
          </svg>
          <h1 aria-label="AO Nexus">
            {Array.from('AO NEXUS', (char, i) => (
              <span key={i} aria-hidden="true" style={{ animationDelay: i * 42 + 'ms' }}>{char}</span>
            ))}
          </h1>
          <div className="note" aria-hidden="true">That’s us!
            <svg className="ink" viewBox="0 0 114 98">
              <path pathLength="1" d="M100 5 C122 49 63 51 67 26 C71 7 103 43 24 86 M45 87 L19 89 L27 64" />
            </svg>
          </div>
        </div>
        <div className="prints">
          {team.map((member, i) => (
            <button key={member.name} className="print-slot" onClick={() => onSelect(i)} aria-label={'Meet ' + member.name}
              style={{
                '--angle': tilts[i] + 'deg', '--offset': offsets[i] + '%',
                '--start': (3.5 - i) * 79 + '%', '--delay': Math.abs(i - 3.5) * 85 + 220 + 'ms',
                '--phase': i * -1.23 + 's', '--travel': (i % 2 ? 1 : -1) * (14 + Math.abs(i - 3.5) * 6) + '%',
              } as CSSProperties}>
              <span className="print-float">
                <span className="print">
                  <img src={member.portrait} alt="" width="360" height="420" draggable={false} />
                  <span>{printName(member.name)}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="hero-copy">
        <p>We’re eight people in Aswan, Egypt, building web apps, mobile apps and AI models together.</p>
        <a className="pill primary" href="#team">Meet the team <ArrowDown size={19} /></a>
      </div>
      <div className="wrap hero-foot"><LocalTime /><a href="#team">Scroll to explore <ArrowDownRight size={18} /></a></div>
    </section>
  );
}

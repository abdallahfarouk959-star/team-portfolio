import { useEffect, useRef, useState } from 'react';
import teamPhoto from '../assets/team-photo.webp';

const chapters = [
  {
    title: 'Design', note: 'From Aswan, Egypt',
    description: 'We’re eight teammates based in Aswan. For Dawai and ETQAN, we designed each screen around how people read Arabic, from the search box to the results.',
  },
  {
    title: 'Development', note: 'Building together',
    description: 'We build web and mobile apps, APIs and AI models. On Dawai, our developers connect a single search to medicine prices, alternatives and safety information.',
  },
  {
    title: 'Review & launch', note: 'All eight of us',
    description: 'We test on phones and desktops and review web security before launch. For ETQAN, we follow a student’s path from choosing a subject to reviewing an exam.',
  },
];

const last = chapters.length - 1;

export default function About() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const root = section.current!;
    const panel = stage.current!;
    let headerHeight = parseFloat(getComputedStyle(panel).top) || 0;
    let frame = 0;
    let visible = false;
    function update() {
      frame = 0;
      const bounds = root.getBoundingClientRect();
      const travel = root.clientHeight - panel.offsetHeight;
      if (travel <= 0) return;
      const step = Math.max(0, Math.min(last, (headerHeight - bounds.top) / travel * last));
      setCurrent(Math.round(step));
      // Hold the photograph at either side while the reader takes in the copy.
      const t = Math.min(1, Math.max(0, (step % 1 - .25) / .5));
      const eased = t * t * (3 - 2 * t);
      const side = Math.floor(step) % 2 ? 1 - eased : eased;
      panel.style.setProperty('--side', String(side));
      panel.style.setProperty('--turn', String(4 - 8 * side) + 'deg');
      panel.style.setProperty('--progress', String(step / last));
      panel.style.setProperty('--crossing', String(Math.min(side, 1 - side) * 2));
    }
    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(update);
    }
    function resize() {
      headerHeight = parseFloat(getComputedStyle(panel).top) || 0;
      schedule();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(root);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
    };
  }, []);

  function goTo(index: number) {
    const root = section.current!;
    const headerHeight = parseFloat(getComputedStyle(stage.current!).top);
    const distance = root.clientHeight - stage.current!.offsetHeight;
    window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top - headerHeight + distance * index / last });
  }

  return (
    <section className="story" id="why-us" ref={section} aria-label="About us">
      <div className="story-stage wrap" ref={stage} data-step={current}>
        <div className="story-top">
          <h2>About us.</h2>
          <div className="chapter-nav" aria-label="Our process">
            {chapters.map((chapter, i) => (
              <button key={chapter.title} onClick={() => goTo(i)} aria-label={chapter.title}
                aria-current={current === i ? 'step' : undefined}>0{i + 1}</button>
            ))}
          </div>
        </div>
        <div className="story-body">
          <figure id="team-moment">
            <img src={teamPhoto} loading="lazy" alt="The AO Nexus team together in Aswan" width="640" height="640" />
            <figcaption key={current}>{chapters[current].note}</figcaption>
          </figure>
          <div className="chapters" aria-live="polite">
            {chapters.map((chapter, i) => (
              <article key={chapter.title} className={i === current ? 'current' : ''}>
                <h3>{chapter.title}.</h3>
                <p>{chapter.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="story-progress" aria-hidden="true" />
      </div>
    </section>
  );
}

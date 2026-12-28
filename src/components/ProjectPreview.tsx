import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Expand, Pause, Play, X } from 'lucide-react';
import type { CaseStudy } from '../data/projects';

export default function ProjectPreview({ project }: { project: CaseStudy }) {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);

  function expand() {
    const photo = screen.current!;
    const viewport = photo.closest('.browser-window')!.getBoundingClientRect();
    const offset = viewport.top - photo.getBoundingClientRect().top;
    const fraction = offset / Math.max(1, photo.height - viewport.height);
    dialog.current!.showModal();
    setExpanded(true);
    const area = scrollArea.current!;
    area.scrollTop = fraction * (area.scrollHeight - area.clientHeight);
    area.focus({ preventScroll: true });
  }

  const preview = (
    <picture>
      <source media="(max-width: 600px)" srcSet={project.mobile} />
      <img ref={screen} src={project.cover} alt={project.title + ' homepage'} loading="lazy" />
    </picture>
  );

  return (
    <div className="browser" ref={frame} data-reveal>
      <div className="browser-bar">
        <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="address">{new URL(project.demo).hostname}</span>
        <button className="motion-toggle" onClick={() => setPaused(!paused)}
          aria-label={(paused ? 'Play ' : 'Pause ') + project.title + ' preview'}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
        <button onClick={expand} aria-label={'Expand ' + project.title + ' preview'}><Expand size={17} /></button>
      </div>
      <button className="browser-window" data-running={visible && !paused && !expanded}
        onClick={expand} aria-label={'Explore ' + project.title + ' preview'}>{preview}</button>
      <dialog ref={dialog} className="enlarged" aria-label={project.title + ' page preview'}
        onClose={() => setExpanded(false)} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="browser-bar">
          <strong>{project.title} preview</strong>
          <a href={project.demo} target="_blank" rel="noopener noreferrer">Live site <ArrowUpRight size={16} /></a>
          <button onClick={() => dialog.current?.close()} aria-label="Close preview"><X size={20} /></button>
        </div>
        <div className="scroll-area" ref={scrollArea} tabIndex={0} role="region" aria-label="Scroll through the page">
          <picture>
            <source media="(max-width: 600px)" srcSet={project.mobile} />
            <img src={project.cover} loading="lazy" alt={project.title + ' full homepage'} />
          </picture>
        </div>
      </dialog>
    </div>
  );
}

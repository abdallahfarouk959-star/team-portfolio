import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from 'lucide-react';
import { team } from '../data/team';
import { useSnapCarousel } from './useSnapCarousel';

type Selection = { onSelect: (index: number) => void };
const number = (i: number) => (i + 1).toString().padStart(2, '0');

function Controls({ index, onSelect }: Selection & { index: number }) {
  return (
    <div className="controls">
      <button className="round" aria-label="Previous team member" onClick={() => onSelect((index + team.length - 1) % team.length)}><ArrowLeft /></button>
      <span aria-live="polite">{number(index)} / {number(team.length - 1)}</span>
      <button className="round" aria-label="Next team member" onClick={() => onSelect((index + 1) % team.length)}><ArrowRight /></button>
    </div>
  );
}

export function Profile({ index, onSelect, onClose }: Selection & { index: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const member = team[index];
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  const move = (delta: number) => onSelect((index + team.length + delta) % team.length);
  return (
    <dialog ref={dialog} className="profile" aria-labelledby="member-name" onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') move(1);
        if (event.key === 'ArrowLeft') move(-1);
      }}>
      <div className="profile-inner">
        <button className="round close" aria-label="Close profile" onClick={onClose}><X /></button>
        <div className="profile-photo" onTouchStart={e => { start.current = e.touches[0].clientX; }}
          onTouchEnd={e => {
            const distance = start.current - e.changedTouches[0].clientX;
            if (Math.abs(distance) > 55) move(Math.sign(distance));
          }}>
          <img key={member.name} src={member.image} alt={member.name} />
        </div>
        <div className="profile-info">
          <div aria-live="polite">
            <h3 id="member-name">{member.name}</h3>
            <p>{member.role}</p>
            <div className="socials">
              <a className="pill" href={member.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
              {member.portfolioUrl && <a className="text-link" href={member.portfolioUrl} target="_blank" rel="noopener noreferrer">Portfolio <ArrowUpRight size={16} /></a>}
            </div>
          </div>
          <Controls index={index} onSelect={onSelect} />
        </div>
      </div>
    </dialog>
  );
}

export default function Team({ onSelect }: Selection) {
  const [preview, setPreview] = useState(0);
  const { track, activeIndex, scrollToIndex } = useSnapCarousel(team.length);
  return (
    <section id="team" className="section wrap">
      <h2 data-reveal>The team<span>.</span></h2>
      <div className="roster">
        <div className="preview" data-reveal>
          <div className="portrait-frame"><img key={preview} alt="" loading="lazy" src={team[preview].image} /></div>
          <span>{team[preview].name}</span>
        </div>
        <div className="member-list" ref={track} role="group" aria-label="Team members">
          {team.map((member, i) => (
            <button key={member.name} className="member" data-reveal data-active={i === preview} data-centered={i === activeIndex}
              onPointerEnter={() => setPreview(i)} onFocus={() => setPreview(i)} onClick={() => onSelect(i)}>
              <img src={member.portrait} loading="lazy" alt="" />
              <span className="ordinal">{number(i)}</span>
              <strong>{member.name}</strong>
              <span className="role">{member.role}</span>
              <Plus size={21} />
            </button>
          ))}
        </div>
        <Controls index={activeIndex} onSelect={scrollToIndex} />
      </div>
    </section>
  );
}

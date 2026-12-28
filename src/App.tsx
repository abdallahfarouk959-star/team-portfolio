import { useEffect, useState } from 'react';
import IntroOverlay from './components/IntroOverlay';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Team, { Profile } from './components/Team';
import CaseStudies from './components/CaseStudies';
import SkillsStrip from './components/SkillsStrip';
import About from './components/About';

export default function App() {
  const [member, setMember] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <IntroOverlay />
      <Navbar />
      <main>
        <Hero onSelect={setMember} />
        <Team onSelect={setMember} />
        <SkillsStrip />
        <CaseStudies />
        <About />
      </main>

      {member !== null && <Profile index={member} onSelect={setMember} onClose={() => setMember(null)} />}
    </>
  );
}

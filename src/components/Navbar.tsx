import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import mark from '../assets/logo/ao-mark.svg';

const links = [
  ['hero', 'Home'], ['team', 'Team'], ['projects', 'Projects'], ['why-us', 'About'],
];

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  function changeTheme() {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#fafafa' : '#111111');
    setDark(!dark);
    try { localStorage.setItem('ao-theme', theme); } catch { /* Storage is optional. */ }
  }

  return (
    <button className="theme-toggle" onClick={changeTheme} aria-label="Dark mode" aria-pressed={dark}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
      <Sun size={18} /><Moon size={17} />
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)!);
    const update = () => {
      nav.current?.classList.toggle('compact', window.scrollY > 28);
      const line = window.innerHeight * .35;
      const current = sections.filter(el => el.getBoundingClientRect().top <= line).pop();
      setActive(current?.id ?? 'hero');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia('(min-width: 760px)');
    const close = () => setOpen(false);
    const outside = (event: Event) => {
      if (!nav.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    };
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  return (
    <nav aria-label="Main" className="navbar" ref={nav} data-open={open}>
      <div className="wrap nav-inner">
        <a href="#hero" className="brand" aria-label="AO Nexus home" onClick={() => setOpen(false)}>
          <img src={mark} alt="" width="48" height="33" />Nexus
        </a>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="links"
          aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
        <div id="links" className="nav-links">
          {links.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}>
              <span>{label}</span>
            </a>
          ))}
        </div>
        <ThemeToggle />
      </div>
      <div className="progress" />
    </nav>
  );
}

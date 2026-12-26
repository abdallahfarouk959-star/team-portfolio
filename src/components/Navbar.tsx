import { useCallback, useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { Menu, X } from 'lucide-react';
import mark from '../assets/logo/ao-mark.svg';

const links = [
  ['#why-us', 'Strategy'],
  ['#team', 'Team'],
  ['#case-studies', 'Case Studies'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const toggle = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    // Unlock before the anchor click bubbles to Lenis on window.
    if (open) lenis?.start();
    setOpen(false);
  }, [lenis, open]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 48rem)');
    if (desktop.matches) {
      closeMenu();
      return;
    }
    lenis?.stop();
    const closeOnDesktop = () => {
      if (desktop.matches) closeMenu();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
        toggle.current?.focus();
      }
    };
    desktop.addEventListener('change', closeOnDesktop);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
      document.removeEventListener('keydown', onKeyDown);
      if (lenis?.isStopped) lenis.start();
    };
  }, [closeMenu, lenis, open]);

  return (
    <nav aria-label="Main" className="fixed inset-x-0 top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-6">
        <a href="#hero" onClick={closeMenu} className="flex items-center gap-3 font-semibold tracking-widest text-accent">
          <img src={mark} className="h-7 w-auto" alt="AO Nexus logo" />
          AO NEXUS
        </a>
        <button
          type="button"
          ref={toggle}
          className="rounded-lg p-3 transition-colors hover:bg-elevated md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-links"
          onClick={open ? closeMenu : () => setOpen(true)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div
          id="main-links"
          data-lenis-prevent={open ? true : undefined}
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-y border-line bg-surface p-5 md:static md:flex md:max-h-none md:flex-row md:items-center md:gap-5 md:overflow-visible md:border-0 md:bg-transparent md:p-0 lg:gap-8`}
        >
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={closeMenu}
              className="py-3 text-sm font-medium text-muted transition-colors hover:text-accent">
              {label}
            </a>
          ))}
          <a href="#contact" onClick={closeMenu}
            className="rounded-full bg-accent px-5 py-3 text-center text-sm font-bold text-accent-fg transition-opacity hover:opacity-90">
            Consult Our Engineers
          </a>
        </div>
      </div>
    </nav>
  );
}

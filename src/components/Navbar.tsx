import { useCallback, useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { Menu, X } from 'lucide-react';
import mark from '../assets/logo/ao-mark.svg';

const links = [
  ['#why-us', 'Strategy'],
  ['#team', 'Team'],
  ['#projects', 'Projects'],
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
    <nav aria-label="Main" className="fixed inset-x-0 top-0 z-50 border-b border-line bg-[#09090B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-5 md:h-20 md:px-6">
        <a href="#hero" onClick={closeMenu} className="flex min-h-11 items-center gap-2 whitespace-nowrap font-semibold tracking-widest text-accent transition-transform active:scale-[0.97] sm:gap-3">
          <img src={mark} className="h-7 w-auto" alt="AO Nexus logo" />
          AO NEXUS
        </a>
        <button
          type="button"
          ref={toggle}
          className="flex size-11 shrink-0 items-center justify-center rounded-lg transition-transform hover:bg-elevated active:scale-[0.97] md:hidden"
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
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-y border-line bg-[#09090B]/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:p-5 md:static md:flex md:max-h-none md:flex-row md:items-center md:gap-5 md:overflow-visible md:border-0 md:bg-transparent md:p-0 lg:gap-8`}
        >
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={closeMenu}
              className="flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted transition-colors hover:bg-elevated hover:text-accent active:scale-[0.99]">
              {label}
            </a>
          ))}
          <a href="#team-moment" onClick={closeMenu}
            className="flex min-h-11 whitespace-nowrap items-center justify-center rounded-full bg-accent px-4 py-3 text-center text-sm font-bold text-accent-fg transition-transform hover:opacity-90 active:scale-[0.97] md:px-5">
            Meet the Team
          </a>
        </div>
      </div>
    </nav>
  );
}

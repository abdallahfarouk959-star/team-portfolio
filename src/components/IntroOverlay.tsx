import { type ReactNode, useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';

const seenKey = 'ao_nexus_intro_seen_v2';
const reducedMotion = '(prefers-reduced-motion: reduce)';

function initialVisit() {
  try {
    if (sessionStorage.getItem(seenKey) === '1') return 'seen';
    return window.matchMedia(reducedMotion).matches ? 'reduced' : 'play';
  } catch (error) {
    console.warn('Unable to read the AO Nexus intro session state.', error);
    return 'play';
  }
}

export default function IntroOverlay({ children }: { children: ReactNode }) {
  const [visit, setVisit] = useState(initialVisit);

  const finish = useCallback(() => setVisit('seen'), []);

  const markSeen = useCallback(() => {
    try {
      sessionStorage.setItem(seenKey, '1');
    } catch (error) {
      console.warn('Unable to persist the AO Nexus intro session state.', error);
    }
  }, []);

  return visit === 'play' ? <Intro onFinish={finish} onStarted={markSeen} /> : children;
}

function Intro({ onFinish, onStarted }: { onFinish: () => void; onStarted: () => void }) {
  const lenis = useLenis();
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const skip = useRef<() => void>(() => {});
  const started = useRef(false);

  // ReactLenis creates its instance after mount. Lock native scrolling until then.
  useLayoutEffect(() => {
    if (lenis) {
      lenis.stop();
      return () => lenis.start();
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [lenis]);

  useLayoutEffect(() => {
    const overlay = dialog.current!;
    const preference = matchMedia(reducedMotion);
    let active = true;
    let stop: (() => void) | undefined;
    let exitTimer: number | undefined;
    let fontTimer: number | undefined;
    let fontLink: HTMLLinkElement | undefined;

    function fade(ms: number) {
      if (!active || exitTimer !== undefined) return;
      stop?.();
      stop = undefined;
      overlay.style.transition = `opacity ${ms}ms ease-out`;
      overlay.style.opacity = '0';
      exitTimer = window.setTimeout(onFinish, ms);
    }
    skip.current = () => fade(200);
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape' || !overlay.open) return;
      event.preventDefault();
      skip.current();
    }

    try {
      overlay.showModal();
    } catch (error) {
      console.error('Unable to open the AO Nexus intro dialog.', error);
      onFinish();
      return;
    }
    preference.addEventListener('change', onFinish);
    document.addEventListener('keydown', onKeyDown);

    // Defer side effects past the development-only setup/cleanup probe.
    queueMicrotask(async () => {
      if (!active || exitTimer !== undefined) return;
      if (preference.matches) return onFinish();

      const fonts = new Promise<boolean>((resolve) => {
        fontTimer = window.setTimeout(() => resolve(false), 250);
        fontLink = document.createElement('link');
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@500;800&display=swap';
        fontLink.onerror = () => resolve(false);
        fontLink.onload = async () => {
          try {
            const loaded = await Promise.all([
              document.fonts.load('500 29px Montserrat'),
              document.fonts.load('800 104px Montserrat'),
            ]);
            resolve(loaded.every(faces => faces.length > 0));
          } catch {
            resolve(false);
          }
        };
        document.head.appendChild(fontLink);
      });

      try {
        const [renderer, montserrat] = await Promise.all([import('./intro/introCanvas'), fonts]);
        if (active && exitTimer === undefined) {
          stop = renderer.playIntro(
            canvas.current!,
            montserrat,
            () => fade(600),
            () => {
              if (started.current) return;
              started.current = true;
              onStarted();
            },
            (error) => {
              console.error('AO Nexus intro playback failed.', error);
              onFinish();
            },
          );
        }
      } catch (error) {
        if (active) {
          console.error('Unable to load the AO Nexus intro renderer.', error);
          onFinish();
        }
      }
    });

    return () => {
      active = false;
      stop?.();
      clearTimeout(exitTimer);
      clearTimeout(fontTimer);
      preference.removeEventListener('change', onFinish);
      document.removeEventListener('keydown', onKeyDown);
      if (fontLink) {
        fontLink.onload = fontLink.onerror = null;
        fontLink.remove();
      }
      overlay.close();
    };
  }, [onFinish, onStarted]);

  return (
    <dialog ref={dialog} aria-label="AO Nexus introduction"
      onCancel={event => { event.preventDefault(); skip.current(); }}
      className="fixed inset-0 z-[9999] m-0 h-screen h-[100dvh] max-h-none w-full max-w-none overflow-hidden border-0 bg-page p-0 pb-[env(safe-area-inset-bottom)] backdrop:bg-transparent">
      <canvas ref={canvas} aria-hidden="true" className="block size-full" />
      <button type="button" aria-label="Skip intro" onClick={() => skip.current()}
        className="absolute right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] min-h-11 rounded-full px-5 text-sm text-muted transition-transform hover:text-accent active:scale-[0.97] focus-visible:outline-accent">
        Skip
      </button>
    </dialog>
  );
}

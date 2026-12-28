import { useLayoutEffect, useRef, useState } from 'react';
import { SkipForward } from 'lucide-react';

const reducedMotion = '(prefers-reduced-motion: reduce)';

export default function IntroOverlay() {
  const [visible, setVisible] = useState(() => !matchMedia(reducedMotion).matches);
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const skip = useRef(() => {});

  useLayoutEffect(() => {
    if (!visible) return;
    const overlay = dialog.current!;
    const preference = matchMedia(reducedMotion);
    let active = true;
    let stop: (() => void) | undefined;
    let timeout: number;

    function dismiss() {
      setVisible(false);
    }

    function fade(duration: number) {
      if (!active) return;
      active = false;
      stop?.();
      clearTimeout(timeout);
      overlay.style.transitionDuration = duration + 'ms';
      overlay.classList.add('leaving');
      timeout = window.setTimeout(dismiss, duration);
    }

    if (!overlay.showModal || preference.matches) return dismiss();
    overlay.showModal();
    skip.current = () => fade(180);
    preference.addEventListener('change', dismiss);

    // Keep the site usable if the animation chunk stalls on a slow connection.
    timeout = window.setTimeout(dismiss, 8000);
    import('./intro/introCanvas').then(({ playIntro }) => {
      if (!active) return;
      stop = playIntro(canvas.current!, () => fade(540), dismiss);
    }).catch(() => { if (active) dismiss(); });

    return () => {
      active = false;
      clearTimeout(timeout);
      stop?.();
      preference.removeEventListener('change', dismiss);
      overlay.close();
    };
  }, [visible]);

  if (!visible) return null;
  return (
    <dialog ref={dialog} aria-label="AO Nexus introduction" className="intro"
      onCancel={event => { event.preventDefault(); skip.current(); }}>
      <canvas ref={canvas} aria-hidden="true" />
      <button type="button" aria-label="Skip intro" onClick={() => skip.current()}>
        Skip <SkipForward size={15} aria-hidden="true" />
      </button>
    </dialog>
  );
}

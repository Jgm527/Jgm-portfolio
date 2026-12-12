import { gsap } from 'gsap';
import type { Effect } from '../types';

/** Hides the header on scroll down and brings it back on scroll up. */
export const headerAutoHide: Effect = (el, _opts, ctx) => {
  if (!ctx.desktop) return;

  let last = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;
    if (y < 80 || y < last) {
      gsap.to(el, { yPercent: 0, duration: 0.3, ease: 'power2.out' });
    } else {
      gsap.to(el, { yPercent: -100, duration: 0.3, ease: 'power2.out' });
    }
    last = y;
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
};

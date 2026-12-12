import { gsap } from 'gsap';
import { motionConfig } from '../../config/motion.config';
import { site } from '../../config/site';
import { readNumber } from '../utils';
import type { Effect } from '../types';

const settings = motionConfig.effects['hero-reveal'];

/**
 * Reveals the hero headline through its line masks, then the rest of the
 * hero (subline, meta row, CTA). Waits for the preloader when it is active.
 */
export const heroReveal: Effect = (el, opts) => {
  const lines = el.querySelectorAll<HTMLElement>('.hero__line-inner');
  if (lines.length === 0) return;

  const rest = opts.fxRest
    ? document.querySelectorAll<HTMLElement>(opts.fxRest)
    : null;
  const duration = readNumber(opts.fxDuration, settings.duration);
  const stagger = readNumber(opts.fxStagger, settings.stagger);
  const root = document.documentElement;
  const waitForPreloader =
    site.flags.preloader && root.classList.contains('preload-active');

  el.removeAttribute('data-fx-hide');

  const timeline = gsap.timeline({
    paused: waitForPreloader,
    delay: waitForPreloader ? 0 : 0.1,
  });
  timeline.from(lines, {
    yPercent: 130,
    duration,
    stagger,
    ease: 'power4.out',
  });
  if (rest && rest.length > 0) {
    timeline.from(
      rest,
      { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' },
      '-=0.5',
    );
  }

  const play = () => timeline.play();
  let fallback: ReturnType<typeof gsap.delayedCall> | null = null;
  if (waitForPreloader) {
    document.addEventListener('preloader:done', play, { once: true });
    // Safety net: never leave the headline hidden if the preloader fails.
    fallback = gsap.delayedCall(3.8, play);
  }

  return () => {
    document.removeEventListener('preloader:done', play);
    fallback?.kill();
    timeline.kill();
  };
};

import { gsap } from 'gsap';
import { motionConfig } from '../../config/motion.config';
import { readNumber } from '../utils';
import type { Effect } from '../types';

const settings = motionConfig.effects.parallax;

/** Moves the media inside its frame as the figure scrolls. Desktop only. */
export const parallax: Effect = (el, opts, ctx) => {
  if (!ctx.desktop) return;

  const media = el.querySelector<HTMLElement>('img, video');
  if (!media) return;

  const speed = readNumber(opts.fxSpeed, settings.speed);

  const tween = gsap.fromTo(
    media,
    { yPercent: -10 * speed },
    {
      yPercent: 10 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    },
  );

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
};

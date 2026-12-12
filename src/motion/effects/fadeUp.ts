import { gsap } from 'gsap';
import { motionConfig } from '../../config/motion.config';
import { readNumber } from '../utils';
import type { Effect } from '../types';

const settings = motionConfig.effects['fade-up'];

/** Fades elements up on scroll. Supports data-fx-children and data-fx-stagger. */
export const fadeUp: Effect = (el, opts) => {
  const children = opts.fxChildren
    ? el.querySelectorAll<HTMLElement>(opts.fxChildren)
    : null;
  const targets = children && children.length > 0 ? [...children] : el;
  const duration = readNumber(opts.fxDuration, settings.duration);
  const stagger = readNumber(opts.fxStagger, settings.stagger);
  const delay = readNumber(opts.fxDelay, 0);

  el.removeAttribute('data-fx-hide');

  const tween = gsap.from(targets, {
    y: 24,
    opacity: 0,
    duration,
    stagger,
    delay,
    ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 85%', once: true },
  });

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
};

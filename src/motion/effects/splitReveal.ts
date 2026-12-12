import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { motionConfig } from '../../config/motion.config';
import { readNumber } from '../utils';
import type { Effect } from '../types';

const settings = motionConfig.effects['split-reveal'];

/** Reveals headings line by line through masks when they enter the viewport. */
export const splitReveal: Effect = (el, opts) => {
  const duration = readNumber(opts.fxDuration, settings.duration);
  const stagger = readNumber(opts.fxStagger, settings.stagger);

  el.removeAttribute('data-fx-hide');

  const split = SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        yPercent: 130,
        duration,
        stagger,
        ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    },
  });

  return () => split.revert();
};

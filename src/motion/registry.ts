import type { Effect } from './types';
import { fadeUp } from './effects/fadeUp';
import { headerAutoHide } from './effects/headerAutoHide';
import { heroReveal } from './effects/heroReveal';
import { parallax } from './effects/parallax';
import { preloader } from './effects/preloader';
import { splitReveal } from './effects/splitReveal';
import { stretch } from './effects/stretch';
import { workFilter } from './effects/workFilter';
import { workHover } from './effects/workHover';

/**
 * Effect name -> implementation.
 * Each effect is one file in ./effects and is registered here in one line.
 */
export const registry: Record<string, Effect> = {
  preloader,
  'hero-reveal': heroReveal,
  'split-reveal': splitReveal,
  stretch,
  'fade-up': fadeUp,
  parallax,
  'work-hover': workHover,
  'work-filter': workFilter,
  'header-auto-hide': headerAutoHide,
};

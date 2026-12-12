/**
 * Motion configuration: which effects are enabled and their parameters.
 * Disabling an effect here leaves the content fully visible.
 */
export const motionConfig = {
  effects: {
    preloader: { enabled: true },
    'hero-reveal': { enabled: true, duration: 1, stagger: 0.08 },
    'split-reveal': { enabled: true, duration: 1, stagger: 0.08 },
    stretch: { enabled: true },
    'fade-up': { enabled: true, duration: 0.8, stagger: 0.08 },
    parallax: { enabled: true, speed: 1 },
    'work-hover': { enabled: true },
    'work-filter': { enabled: true },
    'header-auto-hide': { enabled: false },
  },
  lenis: { lerp: 0.1 },
  preloader: { minMs: 900, maxMs: 1500 },
} as const;

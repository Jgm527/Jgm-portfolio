import { gsap } from 'gsap';
import type { Effect } from '../types';

/**
 * Animates the width axis of the display font.
 * mode="scrub" (default): width grows from base to max while the hero scrolls.
 * mode="enter": width eases from min to base once the element enters.
 * Desktop only; touch and narrow screens keep the static base width.
 */
export const stretch: Effect = (el, opts, ctx) => {
  if (!ctx.desktop) return;

  const styles = getComputedStyle(el);
  const read = (name: string, fallback: number) =>
    Number.parseFloat(styles.getPropertyValue(name)) || fallback;
  const min = read('--wdth-min', 50);
  const base = read('--wdth-base', 100);
  const max = read('--wdth-max', 150);

  if (opts.fxMode === 'enter') {
    const enter = gsap.fromTo(
      el,
      { fontVariationSettings: `'wdth' ${min}` },
      {
        fontVariationSettings: `'wdth' ${base}`,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      },
    );
    return () => {
      enter.scrollTrigger?.kill();
      enter.kill();
    };
  }

  // The plan anchors the scrub to the hero section so the stretch starts as
  // soon as the page scrolls, not only when the headline reaches the top.
  const trigger = el.closest('section') ?? el;

  const scrub = gsap.fromTo(
    el,
    { fontVariationSettings: `'wdth' ${base}` },
    {
      fontVariationSettings: `'wdth' ${max}`,
      ease: 'none',
      scrollTrigger: {
        trigger,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
    },
  );

  return () => {
    scrub.scrollTrigger?.kill();
    scrub.kill();
  };
};

import { gsap } from 'gsap';
import { motionConfig } from '../../config/motion.config';
import type { Effect } from '../types';

const timing = motionConfig.preloader;

/**
 * First-visit preloader: the outlined name fills from the bottom like liquid
 * while the counter climbs. On completion the name morphs into the header
 * brand slot (same font, size and colour at the end) and the backdrop leaves,
 * so the handover is invisible. Emits "preloader:done" when it is out.
 */
export const preloader: Effect = (el) => {
  const root = document.documentElement;
  if (!root.classList.contains('preload-active')) return;

  const counter = el.querySelector<HTMLElement>('[data-preloader-counter]');
  const fill = el.querySelector<HTMLElement>('[data-preloader-fill]');
  const name = el.querySelector<HTMLElement>('[data-preloader-name]');
  const backdrop = el.querySelector<HTMLElement>('[data-preloader-bg]');
  const brand = document.querySelector<HTMLElement>('[data-header-brand]');

  const state = { value: 0 };
  const started = performance.now();
  let finished = false;

  const render = () => {
    const value = Math.min(100, Math.max(0, state.value));
    if (counter) {
      counter.textContent = `${String(Math.round(value)).padStart(3, '0')}%`;
    }
    if (fill) {
      fill.style.clipPath = `inset(${100 - value}% 0 0 0)`;
    }
  };

  const markSeen = () => {
    try {
      sessionStorage.setItem('preloader-seen', '1');
    } catch {
      /* storage can be blocked */
    }
  };

  const done = () => {
    root.classList.remove('preload-active');
    el.setAttribute('aria-hidden', 'true');
    document.dispatchEvent(new CustomEvent('preloader:done'));
  };

  const exit = () => {
    const timeline = gsap.timeline({ onComplete: done });
    const brandColor =
      getComputedStyle(root).getPropertyValue('--fg').trim() || '#f2efe9';

    if (counter) {
      timeline.to(counter, { opacity: 0, duration: 0.2 }, 0);
    }

    const nameRect = name?.getBoundingClientRect();
    const brandRect = brand?.getBoundingClientRect();

    if (name && nameRect && brand && brandRect && brandRect.height > 0) {
      // Hide the real brand while the flying name covers its exact slot.
      brand.style.visibility = 'hidden';

      timeline.to(
        name,
        {
          x: brandRect.left - nameRect.left,
          y: brandRect.top - nameRect.top,
          scale: brandRect.height / nameRect.height,
          transformOrigin: '0 0',
          duration: 0.65,
          ease: 'power4.inOut',
        },
        0.1,
      );
      if (fill) {
        timeline.to(
          fill,
          { color: brandColor, duration: 0.65, ease: 'power2.inOut' },
          0.1,
        );
      }

      // Slide only the backdrop: the name stays pinned over the brand.
      if (backdrop) {
        timeline.to(
          backdrop,
          { yPercent: -100, duration: 0.55, ease: 'power4.inOut' },
          0.75,
        );
      }

      // Swap in the same frame: identical text, font, size and position.
      timeline.call(
        () => {
          brand.style.visibility = '';
          name.style.visibility = 'hidden';
        },
        [],
        1.3,
      );
    } else {
      if (name) {
        timeline.to(name, { opacity: 0, duration: 0.3 }, 0.1);
      }
      timeline.to(
        backdrop ?? el,
        { yPercent: -100, duration: 0.5, ease: 'power4.inOut' },
        0.4,
      );
    }
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    markSeen();
    loadProgress.kill();
    cap.kill();
    gsap.to(state, {
      value: 100,
      duration: 0.4,
      ease: 'power2.out',
      onUpdate: render,
      onComplete: exit,
    });
  };

  const loadProgress = gsap.to(state, {
    value: 90,
    duration: Math.max(timing.maxMs / 1000 - 0.5, 0.2),
    ease: 'power1.out',
    onUpdate: render,
  });

  const fontsReady = document.fonts?.ready ?? Promise.resolve();
  fontsReady.then(() => {
    const elapsed = performance.now() - started;
    const wait = Math.max(timing.minMs - elapsed, 0) / 1000;
    gsap.delayedCall(wait, finish);
  });
  const cap = gsap.delayedCall(timing.maxMs / 1000, finish);

  return () => {
    loadProgress.kill();
    cap.kill();
  };
};

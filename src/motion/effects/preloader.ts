import { gsap } from 'gsap';
import { motionConfig } from '../../config/motion.config';
import type { Effect } from '../types';

const timing = motionConfig.preloader;

/**
 * Drives the first-visit preloader: a counter that follows loading progress,
 * capped between minMs and maxMs, then slides the overlay away and emits
 * "preloader:done".
 */
export const preloader: Effect = (el) => {
  const root = document.documentElement;
  if (!root.classList.contains('preload-active')) return;

  const counter = el.querySelector<HTMLElement>('[data-preloader-counter]');
  const state = { value: 0 };
  const started = performance.now();
  let finished = false;

  const render = () => {
    if (counter) {
      counter.textContent = String(Math.round(state.value)).padStart(3, '0');
    }
  };

  const markSeen = () => {
    try {
      sessionStorage.setItem('preloader-seen', '1');
    } catch {
      /* storage can be blocked */
    }
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    markSeen();
    gsap.to(state, {
      value: 100,
      duration: 0.4,
      ease: 'power2.out',
      onUpdate: render,
      onComplete: () => {
        gsap.to(el, {
          yPercent: -100,
          duration: 0.8,
          ease: 'power4.inOut',
          onComplete: () => {
            root.classList.remove('preload-active');
            el.setAttribute('aria-hidden', 'true');
            document.dispatchEvent(new CustomEvent('preloader:done'));
          },
        });
      },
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

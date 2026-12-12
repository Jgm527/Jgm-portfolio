import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import type Lenis from 'lenis';

import { motionConfig } from '../config/motion.config';
import { site } from '../config/site';
import { createLenis } from './lenis';
import { registry } from './registry';
import type { MotionContext } from './types';
import { splitNames } from './utils';

type EffectSettings = Record<string, { enabled?: boolean } | undefined>;

export function initMotion(): void {
  const root = document.documentElement;

  // The inline head script only adds fx-ready when motion is allowed.
  if (!root.classList.contains('fx-ready')) return;
  root.classList.add('fx-started');

  gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

  const mm = gsap.matchMedia();

  mm.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 768px) and (hover: hover) and (pointer: fine)',
    },
    (context) => {
      const conditions = context.conditions as
        | { motion?: boolean; desktop?: boolean }
        | undefined;

      if (!conditions?.motion) return;

      let lenis: Lenis | null = null;
      if (site.flags.smoothScroll) {
        lenis = createLenis(motionConfig.lenis);
      }

      const onMenuToggle = (event: Event) => {
        if (!lenis) return;
        const open = (event as CustomEvent<{ open: boolean }>).detail.open;
        if (open) lenis.stop();
        else lenis.start();
      };
      document.addEventListener('menu:toggle', onMenuToggle);

      const cleanups: Array<void | (() => void)> = [];
      const ctx: MotionContext = {
        desktop: Boolean(conditions.desktop),
        reducedMotion: false,
      };
      const settings = motionConfig.effects as EffectSettings;

      // Never leave content hidden when its effect is disabled or missing.
      document.querySelectorAll<HTMLElement>('[data-fx-hide]').forEach((el) => {
        const names = splitNames(el.dataset.fx);
        const willReveal = names.some(
          (name) =>
            settings[name]?.enabled !== false && Boolean(registry[name]),
        );
        if (!willReveal) el.removeAttribute('data-fx-hide');
      });

      // If the preloader effect is off, release anything waiting on it.
      if (
        root.classList.contains('preload-active') &&
        settings.preloader?.enabled === false
      ) {
        root.classList.remove('preload-active');
        document.dispatchEvent(new CustomEvent('preloader:done'));
      }

      document.querySelectorAll<HTMLElement>('[data-fx]').forEach((el) => {
        for (const name of splitNames(el.dataset.fx)) {
          if (settings[name]?.enabled === false) continue;
          const effect = registry[name];
          if (!effect) continue;
          cleanups.push(effect(el, el.dataset, ctx));
        }
      });

      return () => {
        document.removeEventListener('menu:toggle', onMenuToggle);
        for (const cleanup of cleanups) {
          if (typeof cleanup === 'function') cleanup();
        }
        lenis?.destroy();
        lenis = null;
      };
    },
  );
}

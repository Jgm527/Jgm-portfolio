import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface LenisOptions {
  lerp?: number;
}

/**
 * Creates Lenis and keeps it in sync with ScrollTrigger:
 * ScrollTrigger updates on every Lenis scroll and Lenis is driven by the
 * GSAP ticker so both share the same frame loop.
 */
export function createLenis(options: LenisOptions = {}): Lenis {
  const lenis = new Lenis({
    lerp: options.lerp ?? 0.1,
    autoRaf: false,
    anchors: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

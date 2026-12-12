import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Effect } from '../types';

/**
 * Filter chips for the work list: captures the visible row state with Flip,
 * toggles the hidden attribute and animates the remaining rows into place.
 * The list height is tweened at the same time so the next section slides
 * instead of jumping under the moving rows. Entering rows fade in staggered.
 */
export const workFilter: Effect = (el) => {
  el.removeAttribute('hidden');

  const buttons = [...el.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const rows = [...document.querySelectorAll<HTMLElement>('[data-work-row]')];
  const status = el.querySelector<HTMLElement>('[data-work-filter-status]');
  const list = rows[0]?.parentElement ?? null;
  if (buttons.length === 0 || rows.length === 0) return;

  let active = 'all';
  let transition: ReturnType<typeof gsap.timeline> | null = null;

  const apply = (key: string) => {
    if (key === active) return;
    active = key;

    buttons.forEach((button) => {
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.filter === key),
      );
    });

    const previousHidden = new Set(rows.filter((row) => row.hidden));
    const visibleRows = rows.filter((row) => !row.hidden);
    const state = Flip.getState(visibleRows);
    const fromHeight = list?.offsetHeight ?? 0;

    rows.forEach((row) => {
      const groups = (row.dataset.groups ?? '').split(/\s+/);
      row.hidden = key !== 'all' && !groups.includes(key);
    });

    const toHeight = list?.offsetHeight ?? 0;

    const previous = transition;
    if (previous) {
      previous.progress(1);
      previous.kill();
    }

    transition = gsap.timeline({
      onComplete: () => {
        transition = null;
        ScrollTrigger.refresh();
      },
    });

    if (list) {
      transition.fromTo(
        list,
        { height: fromHeight },
        {
          height: toHeight,
          duration: 0.6,
          ease: 'power3.inOut',
          clearProps: 'height',
        },
        0,
      );
    }

    transition.add(
      Flip.from(state, {
        duration: 0.6,
        ease: 'power3.inOut',
        absolute: true,
        stagger: 0.02,
      }),
      0,
    );

    const entering = rows
      .filter((row) => !row.hidden && previousHidden.has(row))
      .map((row) => row.querySelector<HTMLElement>('.work-row__link'))
      .filter((link): link is HTMLElement => Boolean(link));

    if (entering.length > 0) {
      gsap.fromTo(
        entering,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          overwrite: true,
        },
      );
    }

    const visible = rows.filter((row) => !row.hidden).length;
    if (status) {
      status.textContent = `${visible} ${visible === 1 ? 'entry' : 'entries'} shown`;
    }
  };

  const offs = buttons.map((button) => {
    const handler = () => apply(button.dataset.filter ?? 'all');
    button.addEventListener('click', handler);
    return () => button.removeEventListener('click', handler);
  });

  return () => {
    offs.forEach((off) => off());
    const current = transition;
    if (current) {
      current.progress(1);
      current.kill();
    }
  };
};

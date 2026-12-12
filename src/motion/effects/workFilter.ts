import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Effect } from '../types';

/**
 * Filter chips for the work list: captures the row state with Flip, toggles
 * the hidden attribute and animates the remaining rows into place.
 */
export const workFilter: Effect = (el) => {
  el.removeAttribute('hidden');

  const buttons = [...el.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const rows = [...document.querySelectorAll<HTMLElement>('[data-work-row]')];
  const status = el.querySelector<HTMLElement>('[data-work-filter-status]');
  if (buttons.length === 0 || rows.length === 0) return;

  const apply = (key: string) => {
    const state = Flip.getState(rows);
    rows.forEach((row) => {
      const groups = (row.dataset.groups ?? '').split(/\s+/);
      row.hidden = key !== 'all' && !groups.includes(key);
    });
    buttons.forEach((button) => {
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.filter === key),
      );
    });
    Flip.from(state, {
      duration: 0.6,
      ease: 'power3.inOut',
      absolute: true,
      onComplete: () => ScrollTrigger.refresh(),
    });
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

  return () => offs.forEach((off) => off());
};

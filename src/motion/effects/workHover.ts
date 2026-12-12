import { gsap } from 'gsap';
import type { Effect } from '../types';

/**
 * Desktop-only cursor follower for the work list: a single preview follows
 * the pointer, other rows dim and the hovered title shifts.
 */
export const workHover: Effect = (el, _opts, ctx) => {
  if (!ctx.desktop) return;

  const preview = document.querySelector<HTMLElement>('[data-work-preview]');
  const image = preview?.querySelector<HTMLImageElement>(
    '[data-work-preview-image]',
  );
  if (!preview || !image) return;

  const rows = [...el.querySelectorAll<HTMLElement>('[data-work-row]')];
  if (rows.length === 0) return;

  const xTo = gsap.quickTo(preview, 'x', { duration: 0.5, ease: 'power3' });
  const yTo = gsap.quickTo(preview, 'y', { duration: 0.5, ease: 'power3' });
  gsap.set(preview, { scale: 0.92, opacity: 0 });

  const onPointerMove = (event: PointerEvent) => {
    xTo(event.clientX + 24);
    yTo(event.clientY + 24);
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const show = (row: HTMLElement, x?: number, y?: number) => {
    const src = row.dataset.preview;
    if (!src) return;
    image.src = src;
    if (x !== undefined && y !== undefined) {
      gsap.set(preview, { x: x + 24, y: y + 24 });
    }
    gsap.to(preview, {
      opacity: 1,
      scale: 1,
      duration: 0.3,
      ease: 'power3.out',
    });
    rows.forEach((other) => {
      const link = other.querySelector<HTMLElement>('.work-row__link');
      if (link) {
        gsap.to(link, { opacity: other === row ? 1 : 0.35, duration: 0.3 });
      }
    });
    row.classList.add('is-active');
  };

  const hide = () => {
    gsap.to(preview, { opacity: 0, scale: 0.92, duration: 0.25 });
    rows.forEach((row) => {
      const link = row.querySelector<HTMLElement>('.work-row__link');
      if (link) gsap.to(link, { opacity: 1, duration: 0.3 });
      row.classList.remove('is-active');
    });
  };

  const offs: Array<() => void> = [];
  rows.forEach((row) => {
    const enter = () => show(row);
    const leave = () => hide();
    const focus = () => {
      const rect = row.getBoundingClientRect();
      show(row, rect.left + rect.width / 2, rect.top);
    };
    row.addEventListener('mouseenter', enter);
    row.addEventListener('mouseleave', leave);
    row.addEventListener('focusin', focus);
    row.addEventListener('focusout', leave);
    offs.push(() => {
      row.removeEventListener('mouseenter', enter);
      row.removeEventListener('mouseleave', leave);
      row.removeEventListener('focusin', focus);
      row.removeEventListener('focusout', leave);
    });
  });

  const onFilter = () => hide();
  document.addEventListener('work:filter', onFilter);

  return () => {
    document.removeEventListener('work:filter', onFilter);
    window.removeEventListener('pointermove', onPointerMove);
    offs.forEach((off) => off());
    gsap.killTweensOf(preview);
  };
};

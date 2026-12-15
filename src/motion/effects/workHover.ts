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

  // Warm the cache so swapping rows never shows a half-loaded image.
  rows.forEach((row) => {
    const src = row.dataset.preview;
    if (src) new Image().src = src;
  });

  let previewToken = 0;
  const setPreview = (src: string) => {
    if (image.getAttribute('src') === src) return;
    const token = ++previewToken;
    const next = new Image();
    next.src = src;
    const swap = () => {
      if (token === previewToken) image.src = src;
    };
    if (typeof next.decode === 'function') {
      next.decode().then(swap).catch(swap);
    } else {
      swap();
    }
  };

  let hideTween: gsap.core.Tween | null = null;
  let hideCall: gsap.core.Tween | null = null;

  const onPointerMove = (event: PointerEvent) => {
    xTo(event.clientX + 24);
    yTo(event.clientY + 24);
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const show = (row: HTMLElement, x?: number, y?: number) => {
    // Cancel any pending hide so the two tweens never fight over the same props.
    hideCall?.kill();
    hideCall = null;
    hideTween?.kill();
    hideTween = null;
    const src = row.dataset.preview;
    if (src) {
      setPreview(src);
      if (x !== undefined && y !== undefined) {
        gsap.set(preview, { x: x + 24, y: y + 24 });
      }
      gsap.to(preview, {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        ease: 'power3.out',
        overwrite: true,
      });
    }
    // The row state does not depend on a preview image: entries without a
    // cover still open their panel and swap the copy.
    rows.forEach((other) => {
      other.classList.toggle('is-active', other === row);
      const link = other.querySelector<HTMLElement>('.work-row__link');
      if (link) {
        gsap.to(link, {
          opacity: other === row ? 1 : 0.35,
          duration: 0.3,
          overwrite: true,
        });
      }
    });
  };

  const hideNow = () => {
    hideTween?.kill();
    hideTween = gsap.to(preview, {
      opacity: 0,
      scale: 0.92,
      duration: 0.25,
      overwrite: true,
    });
    rows.forEach((row) => {
      const link = row.querySelector<HTMLElement>('.work-row__link');
      if (link) gsap.to(link, { opacity: 1, duration: 0.3, overwrite: true });
      row.classList.remove('is-active');
    });
  };

  // Moving between rows fires mouseleave before mouseenter. Hiding instantly
  // would brighten the whole list for a frame (the flash), so wait a beat and
  // let the next row's show() cancel it.
  const hide = () => {
    hideCall?.kill();
    hideCall = gsap.delayedCall(0.09, hideNow);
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

  const onFilter = () => {
    hideCall?.kill();
    hideCall = null;
    hideNow();
  };
  document.addEventListener('work:filter', onFilter);

  return () => {
    document.removeEventListener('work:filter', onFilter);
    window.removeEventListener('pointermove', onPointerMove);
    offs.forEach((off) => off());
    hideCall?.kill();
    hideTween?.kill();
    gsap.killTweensOf(preview);
    rows.forEach((row) => {
      const link = row.querySelector<HTMLElement>('.work-row__link');
      if (!link) return;
      gsap.killTweensOf(link);
      gsap.set(link, { clearProps: 'opacity' });
    });
  };
};

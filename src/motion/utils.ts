export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isDesktopPointer(): boolean {
  return window.matchMedia(
    '(min-width: 768px) and (hover: hover) and (pointer: fine)',
  ).matches;
}

export function readNumber(
  value: string | undefined,
  fallback: number,
): number {
  const parsed = Number.parseFloat(value ?? '');
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function readBool(value: string | undefined, fallback = false): boolean {
  if (value === undefined) return fallback;
  return value === 'true' || value === '1' || value === '';
}

export function splitNames(value: string | undefined): string[] {
  return (value ?? '').split(/\s+/).filter(Boolean);
}

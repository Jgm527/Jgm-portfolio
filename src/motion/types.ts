export type Cleanup = void | (() => void);

export interface MotionContext {
  desktop: boolean;
  reducedMotion: boolean;
}

export type Effect = (
  el: HTMLElement,
  opts: DOMStringMap,
  ctx: MotionContext,
) => Cleanup;

import type { Effect } from './types';

/**
 * Effect name -> implementation.
 * Each effect is one file in ./effects and is registered here in one line.
 */
export const registry: Record<string, Effect> = {};

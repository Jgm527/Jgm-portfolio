#!/usr/bin/env node
/**
 * Generates public/favicon.svg from the shared logo paths.
 * Run: node scripts/generate-favicon.mjs
 */
import { writeFileSync } from 'node:fs';
import logo from '../src/assets/logo-paths.json' with { type: 'json' };

const scale = 52 / 632;
const x = (64 - 632 * scale) / 2 - 58 * scale;
const y = (64 - 334 * scale) / 2 - 68 * scale;
const paths = logo.paths.map((d) => `<path d="${d}"/>`).join('\n      ');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="#0d0d0d"/>
  <g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(5)})" fill="#7fd6ff">
      ${paths}
  </g>
</svg>
`;

writeFileSync('public/favicon.svg', svg);
console.log('public/favicon.svg written');

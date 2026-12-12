#!/usr/bin/env node
/**
 * Generates the default Open Graph image (1200x630) at public/og/default.png.
 * Run: node scripts/generate-og.mjs
 */
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0d0d0d"/>
  <g stroke="#c8ff3a" stroke-width="10" stroke-linecap="round">
    <line x1="90" y1="90" x2="90" y2="170"/>
    <line x1="50" y1="130" x2="130" y2="130"/>
    <line x1="62" y1="102" x2="118" y2="158"/>
    <line x1="118" y1="102" x2="62" y2="158"/>
  </g>
  <text x="160" y="148" font-family="Arial, Helvetica, sans-serif" font-size="32" letter-spacing="8" fill="#c8ff3a">PORTFOLIO</text>
  <text x="80" y="360" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="112" fill="#f2efe9">Javier Guisande</text>
  <text x="80" y="478" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="112" fill="#f2efe9">Moreira</text>
  <text x="80" y="570" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#a09b93">Developer · web, AI and automation · Vigo, Spain</text>
  <rect x="80" y="600" width="1040" height="2" fill="#ffffff" opacity="0.14"/>
</svg>`;

mkdirSync('public/og', { recursive: true });
await sharp(Buffer.from(svg)).png().toFile('public/og/default.png');
console.log('public/og/default.png written (1200x630)');

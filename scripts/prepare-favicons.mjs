#!/usr/bin/env node
/**
 * Builds the favicon set from the source PNGs in src/assets/favicons/.
 * The tab icon is an adaptive, background-free SVG; the app icons (PNG)
 * keep a dark square so they stay legible on any launcher.
 * Run: npm run generate:favicons
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import logo from '../src/assets/logo-paths.json' with { type: 'json' };

const MARK = { r: 242, g: 239, b: 233, alpha: 1 }; // --fg
const BG = '#0d0d0d';
const FILL = 0.92; // share of the canvas width the mark occupies
const LOGO_VIEWBOX = '58.25 68.75 632 332.75'; // exact ink bounds

const sources = {
  large: 'src/assets/favicons/android-chrome-512x512.png',
};

const targets = [
  { file: 'apple-touch-icon.png', size: 180, source: sources.large },
  { file: 'android-chrome-192x192.png', size: 192, source: sources.large },
  { file: 'android-chrome-512x512.png', size: 512, source: sources.large },
];

mkdirSync('public', { recursive: true });

// Adaptive SVG favicon: black mark on light browser UI, light mark on dark.
const svgPaths = logo.paths.map((d) => `<path d="${d}"/>`).join('\n  ');
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}">
  <style>
    path { fill: #0d0d0d; }
    @media (prefers-color-scheme: dark) { path { fill: #f2efe9; } }
  </style>
  ${svgPaths}
</svg>
`;
writeFileSync('public/favicon.svg', faviconSvg);
console.log('public/favicon.svg');

for (const target of targets) {
  const { size } = target;

  // 1. Trim the empty margin and recolour the mark, keeping its alpha.
  const trimmed = await sharp(target.source).trim().toBuffer();
  const meta = await sharp(trimmed).metadata();
  const coloured = await sharp({
    create: {
      width: meta.width,
      height: meta.height,
      channels: 4,
      background: MARK,
    },
  })
    .composite([{ input: trimmed, blend: 'dest-in' }])
    .png()
    .toBuffer();

  // 2. Scale it to fill most of the canvas.
  const width = Math.round(size * FILL);
  const height = Math.max(1, Math.round((meta.height / meta.width) * width));
  const mark = await sharp(coloured)
    .resize(width, height, { fit: 'fill' })
    .png()
    .toBuffer();

  // 3. Centre it on a dark rounded square.
  const left = Math.round((size - width) / 2);
  const top = Math.round((size - height) / 2);
  const background = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${Math.round(size * 0.18)}" fill="${BG}"/></svg>`,
  );
  const output = await sharp(background)
    .composite([{ input: mark, left, top }])
    .png()
    .toBuffer();

  writeFileSync(`public/${target.file}`, output);
  console.log(`public/${target.file}`);
}

// Web manifest.
const manifest = {
  name: 'Javier Guisande Moreira',
  short_name: 'Javier',
  icons: [
    { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
  ],
  theme_color: BG,
  background_color: BG,
  display: 'standalone',
};
writeFileSync(
  'public/site.webmanifest',
  `${JSON.stringify(manifest, null, 2)}\n`,
);
console.log('public/site.webmanifest');

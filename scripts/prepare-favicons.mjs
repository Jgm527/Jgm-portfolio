#!/usr/bin/env node
/**
 * Builds the favicon set from the source PNGs in src/assets/favicons/.
 * The tab icon is an adaptive SVG: the plate and the mark swap with the
 * colour scheme, so the icon stays visible on any browser UI. App icons
 * (PNG) keep a dark plate so they stay legible on any launcher.
 * Run: npm run generate:favicons
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import logo from '../src/assets/logo-paths.json' with { type: 'json' };

const MARK = { r: 242, g: 239, b: 233, alpha: 1 }; // --fg
const BG = '#0d0d0d';
const FILL = 0.92; // share of the canvas width the mark occupies

// Exact ink bounds (58.25 68.75 632 332.75) plus a small margin for the plate.
const MARGIN = 20;
const PLATE = {
  x: 58.25 - MARGIN,
  y: 68.75 - MARGIN,
  width: 632 + MARGIN * 2,
  height: 332.75 + MARGIN * 2,
};
const VIEWBOX = `${PLATE.x} ${PLATE.y} ${PLATE.width} ${PLATE.height}`;

const sources = {
  small16: 'src/assets/favicons/favicon-16x16.png',
  small32: 'src/assets/favicons/favicon-32x32.png',
  large: 'src/assets/favicons/android-chrome-512x512.png',
};

const targets = [
  { file: 'favicon-16x16.png', size: 16, source: sources.small16 },
  { file: 'favicon-32x32.png', size: 32, source: sources.small32 },
  { file: 'apple-touch-icon.png', size: 180, source: sources.large },
  { file: 'android-chrome-192x192.png', size: 192, source: sources.large },
  { file: 'android-chrome-512x512.png', size: 512, source: sources.large },
];

mkdirSync('public', { recursive: true });

// Adaptive SVG favicon: light scheme -> dark mark on a light plate;
// dark scheme -> light mark on a dark plate. Visible either way.
const svgPaths = logo.paths.map((d) => `<path d="${d}"/>`).join('\n  ');
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}">
  <style>
    rect { fill: #f2efe9; }
    path { fill: #0d0d0d; }
    @media (prefers-color-scheme: dark) {
      rect { fill: #0d0d0d; }
      path { fill: #f2efe9; }
    }
  </style>
  <rect x="${PLATE.x}" y="${PLATE.y}" width="${PLATE.width}" height="${PLATE.height}" rx="56"/>
  ${svgPaths}
</svg>
`;
writeFileSync('public/favicon.svg', faviconSvg);
console.log('public/favicon.svg');

const pngs = new Map();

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
  pngs.set(size, output);
  console.log(`public/${target.file}`);
}

// 4. Legacy favicon.ico wrapping the 32 px PNG.
const png32 = pngs.get(32);
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0);
entry.writeUInt8(32, 1);
entry.writeUInt8(0, 2);
entry.writeUInt8(0, 3);
entry.writeUInt16LE(1, 4);
entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(png32.length, 8);
entry.writeUInt32LE(6 + 16, 12);
writeFileSync('public/favicon.ico', Buffer.concat([header, entry, png32]));
console.log('public/favicon.ico');

// 5. Web manifest.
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

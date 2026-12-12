#!/usr/bin/env node
/**
 * WCAG contrast audit for every theme preset, in dark and light mode.
 * Parses src/styles/tokens.css, computes contrast ratios and fails
 * when a text/background pair drops below its AA threshold.
 *
 * Body text: 4.5:1 · Large text and UI: 3:1
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const tokensPath = fileURLToPath(
  new URL('../src/styles/tokens.css', import.meta.url),
);
const css = readFileSync(tokensPath, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

/** @param {string} block */
function parseVars(block) {
  /** @type {Record<string, string>} */
  const vars = {};
  for (const match of block.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    vars[match[1]] = match[2].trim();
  }
  return vars;
}

/** @type {Map<string, Record<string, string>>} */
const rules = new Map();
for (const match of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const selectors = match[1]
    .split(',')
    .map((selector) => selector.trim().replace(/\s+/g, ' '))
    .filter(Boolean);
  const vars = parseVars(match[2]);
  for (const selector of selectors) {
    rules.set(selector, { ...(rules.get(selector) ?? {}), ...vars });
  }
}

const rootVars = rules.get(':root');
if (!rootVars) throw new Error('No :root block found in tokens.css');

const get = (selector) => rules.get(selector) ?? {};

/**
 * @param {string} hex
 * @returns {[number, number, number]}
 */
function toRgb(hex) {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((char) => char + char)
          .join('')
      : clean;
  if (!/^[0-9a-f]{6}$/i.test(full))
    throw new Error(`Unsupported colour value: ${hex}`);
  return [0, 2, 4].map((index) => parseInt(full.slice(index, index + 2), 16));
}

/** @param {string} hex */
function luminance(hex) {
  const [r, g, b] = toRgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * @param {string} fg
 * @param {string} bg
 */
function contrast(fg, bg) {
  const [lighter, darker] = [luminance(fg), luminance(bg)].sort(
    (a, b) => b - a,
  );
  return (lighter + 0.05) / (darker + 0.05);
}

const pairs = [
  { fg: 'fg', bg: 'bg', min: 4.5, label: 'body text' },
  { fg: 'fg', bg: 'bg-elev', min: 4.5, label: 'body text on elevated' },
  { fg: 'fg-muted', bg: 'bg', min: 4.5, label: 'muted text' },
  { fg: 'fg-muted', bg: 'bg-elev', min: 4.5, label: 'muted text on elevated' },
  { fg: 'accent', bg: 'bg', min: 3, label: 'accent large text / UI' },
  { fg: 'accent', bg: 'bg-elev', min: 3, label: 'accent on elevated' },
  { fg: 'bg', bg: 'accent', min: 4.5, label: 'text on accent' },
];

let failures = 0;
for (const mode of ['dark', 'light']) {
  for (const theme of ['lime', 'ember', 'ice']) {
    const vars = {
      ...rootVars,
      ...(mode === 'light' ? get("[data-mode='light']") : {}),
      ...(theme !== 'lime' ? get(`[data-theme='${theme}']`) : {}),
      ...(mode === 'light' && theme !== 'lime'
        ? get(`[data-mode='light'][data-theme='${theme}']`)
        : {}),
    };
    console.log(`\nMode: ${mode} · theme: ${theme}`);
    for (const pair of pairs) {
      const fg = vars[pair.fg];
      const bg = vars[pair.bg];
      if (!fg || !bg)
        throw new Error(`Missing token --${pair.fg} or --${pair.bg}`);
      const ratio = contrast(fg, bg);
      const pass = ratio >= pair.min;
      if (!pass) failures += 1;
      console.log(
        `  ${pass ? 'PASS' : 'FAIL'}  ${pair.label.padEnd(28)} ${ratio.toFixed(2)}:1 (min ${pair.min})`,
      );
    }
  }
}

if (failures > 0) {
  console.error(`\n${failures} contrast pair(s) below AA.`);
  process.exit(1);
}
console.log('\nAll contrast pairs meet WCAG AA in dark and light mode.');

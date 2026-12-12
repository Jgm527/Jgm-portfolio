#!/usr/bin/env node
/**
 * Lists every TODO placeholder left in the source tree.
 * Usage: npm run check:todos [-- --strict]
 * With --strict it exits with code 1 when at least one TODO is found.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const strict = process.argv.includes('--strict');
const ignoredDirs = new Set(['node_modules', '.git', 'dist', '.astro']);
const textExtensions = new Set([
  '.ts',
  '.astro',
  '.md',
  '.mdx',
  '.css',
  '.mjs',
  '.js',
  '.json',
  '.yml',
  '.yaml',
]);

/** @param {string} dir @returns {string[]} */
function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') && entry.isDirectory()) continue;
    if (entry.isDirectory() && ignoredDirs.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (textExtensions.has(extname(entry.name))) files.push(full);
  }
  return files;
}

let count = 0;
for (const file of walk(join(root, 'src'))) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    if (!line.includes('TODO')) return;
    // Dev-only badges are UI, not missing content.
    if (line.includes('todo-badge')) return;
    count += 1;
    const snippet = line.trim().slice(0, 140);
    console.log(`${relative(root, file)}:${index + 1}  ${snippet}`);
  });
}

console.log(`\n${count} TODO${count === 1 ? '' : 's'} found.`);
if (strict && count > 0) process.exit(1);

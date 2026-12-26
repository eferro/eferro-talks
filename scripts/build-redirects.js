#!/usr/bin/env node
import { readFile, mkdir, writeFile, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRedirectFiles } from './build-redirects-core.js';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outRoot = join(repoRoot, 'dist');

const redirects = JSON.parse(await readFile(join(repoRoot, 'data', 'redirects.json'), 'utf8'));
const files = buildRedirectFiles(redirects);

await rm(outRoot, { recursive: true, force: true });
for (const file of files) {
  const fullPath = join(outRoot, file.path);
  await mkdir(dirname(fullPath), { recursive: true });
  await writeFile(fullPath, file.content, 'utf8');
}

console.log(`Built ${files.length} redirect pages under dist/`);

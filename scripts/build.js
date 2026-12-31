// Builds dist/: single classic scripts for <script> tags and CDNs, exposing window.RbDatepicker.
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const { name, version, license } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

export const OUTPUTS = [
  { outfile: 'dist/ad-bs-datepicker-js.js', minify: false },
  { outfile: 'dist/ad-bs-datepicker-js.min.js', minify: true },
];

export const bundle = ({ outfile, minify }, write) => build({
  absWorkingDir: root,
  entryPoints: ['src/index.js'],
  bundle: true,
  format: 'iife',
  globalName: 'RbDatepicker',
  target: 'es2022', // private class methods
  charset: 'utf8', // keep Devanagari readable
  banner: { js: `/*! ${name} v${version} | (c) Ramesh Bhandari | ${license} */` },
  outfile,
  minify,
  write,
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const output of OUTPUTS) await bundle(output, true);
  console.log(`Built ${OUTPUTS.map((o) => o.outfile).join(', ')}`);
}

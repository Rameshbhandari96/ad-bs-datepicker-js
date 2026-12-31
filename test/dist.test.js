import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { bundle, OUTPUTS } from '../scripts/build.js';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('dist files match the sources (run `npm run build` if this fails)', async () => {
  for (const output of OUTPUTS) {
    const { outputFiles } = await bundle(output, false);
    assert.equal(read(output.outfile), outputFiles[0].text, output.outfile);
  }
});

test('a plain <script> tag gets the public API', () => {
  const context = {};
  runInNewContext(read('dist/ad-bs-datepicker-js.min.js'), context);
  const api = context.RbDatepicker;
  assert.equal(typeof api.DatePicker, 'function');
  assert.equal(typeof api.DateRangePicker, 'function');
  assert.equal(api.bsToAd({ year: 2081, month: 1, day: 1 }), '2024-04-13');
});

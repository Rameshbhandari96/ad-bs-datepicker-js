import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adToBs, bsToAd, addDays, todayIso, daysInBsMonth, MIN_ISO, MAX_ISO, MIN_BS_YEAR, MAX_BS_YEAR } from '../src/core/converter.js';
import { addMonths, fromParts, yearBounds } from '../src/core/calendar.js';
import { buildMonth } from '../src/core/grid.js';
import { formatDate, parseDate, maskDate, formatTime, parseTime } from '../src/core/format.js';

test('known new year dates', () => {
  for (const [bsYear, ad] of [[2000, '1943-04-14'], [2072, '2015-04-14'], [2077, '2020-04-13'], [2080, '2023-04-14'], [2081, '2024-04-13']]) {
    assert.equal(bsToAd({ year: bsYear, month: 1, day: 1 }), ad);
    assert.deepEqual(adToBs(ad), { year: bsYear, month: 1, day: 1 });
  }
});

test('every supported day converts to BS and back, in order', () => {
  let iso = MIN_ISO;
  for (let year = MIN_BS_YEAR; year <= MAX_BS_YEAR; year++) {
    for (let month = 1; month <= 12; month++) {
      for (let day = 1; day <= daysInBsMonth(year, month); day++) {
        assert.equal(bsToAd({ year, month, day }), iso);
        assert.deepEqual(adToBs(iso), { year, month, day });
        iso = addDays(iso, 1);
      }
    }
  }
  assert.equal(iso, addDays(MAX_ISO, 1));
});

test('daylight saving does not shift the result', () => {
  const previous = process.env.TZ;
  process.env.TZ = 'Australia/Sydney';
  assert.equal(todayIso(new Date(2024, 0, 15)), '2024-01-15');
  assert.deepEqual(adToBs('2024-01-15'), { year: 2080, month: 10, day: 1 });
  if (previous === undefined) delete process.env.TZ;
  else process.env.TZ = previous;
});

test('out-of-range and impossible dates are rejected', () => {
  assert.throws(() => adToBs(addDays(MIN_ISO, -1)), RangeError);
  assert.throws(() => adToBs('2024-02-30'), RangeError);
  assert.throws(() => bsToAd({ year: 2080, month: 1, day: 33 }), RangeError);
  assert.equal(fromParts({ year: 2023, month: 2, day: 29 }, 'AD'), null);
  assert.equal(fromParts({ year: 2200, month: 1, day: 1 }, 'BS'), null);
});

test('month grid', () => {
  for (const mode of ['AD', 'BS']) {
    const [min, max] = yearBounds(mode);
    for (const year of [min, 2000 + (mode === 'BS' ? 80 : 24), max]) {
      for (let month = 1; month <= 12; month++) {
        const weeks = buildMonth(year, month, mode);
        assert.ok(weeks.every((w) => w.length === 7));
      }
    }
  }
  const baishakh = buildMonth(2080, 1, 'BS');
  assert.equal(baishakh[0][5].iso, '2023-04-14'); // a Friday
  assert.equal(baishakh[0][4], null);
});

test('addMonths clamps the day and the range', () => {
  assert.equal(addMonths('2024-01-31', 1, 'AD'), '2024-02-29');
  assert.equal(addMonths(MIN_ISO, -1, 'BS'), MIN_ISO);
  assert.equal(addMonths(MAX_ISO, 1, 'AD'), MAX_ISO);
});

test('date formatting, parsing and masking', () => {
  const parts = { year: 2080, month: 1, day: 5 };
  assert.equal(formatDate(parts, 'yyyy-MM-dd'), '2080-01-05');
  assert.equal(formatDate(parts, 'dd MMM yyyy', { mode: 'BS' }), '05 Baishakh 2080');
  assert.equal(formatDate(parts, 'yyyy/MM/dd', { mode: 'BS', devanagari: true }), '२०८०/०१/०५');
  assert.deepEqual(parseDate('05.01.2080', 'dd.MM.yyyy'), parts);
  assert.deepEqual(parseDate('२०८०-०१-०५', 'yyyy-MM-dd'), parts);
  assert.equal(parseDate('80-01-05', 'yyyy-MM-dd'), null);
  assert.equal(maskDate('20800105', 'yyyy-MM-dd'), '2080-01-05');
  assert.equal(maskDate('2080-0', 'yyyy-MM-dd'), '2080-0');
});

test('time formatting and parsing', () => {
  const time = { hour: 0, minute: 7, second: 9 };
  assert.equal(formatTime(time), '12:07 AM');
  assert.equal(formatTime(time, { format: '24', seconds: true }), '00:07:09');
  assert.deepEqual(parseTime('12:07:09 am'), time);
  assert.equal(parseTime('13:00 PM'), null);
  assert.equal(parseTime('24:00'), null);
});

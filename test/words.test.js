import test from 'node:test';
import assert from 'node:assert/strict';
import { numberToWords } from '../src/core/words.js';

const ne = { language: 'nepali' };
const money = { currency: true };

test('both numbering systems in both languages', () => {
  assert.equal(numberToWords(12500000), 'one crore twenty-five lakh');
  assert.equal(numberToWords(12500000, ne), 'एक करोड पच्चीस लाख');
  assert.equal(numberToWords(12500000, { system: 'international' }), 'twelve million five hundred thousand');
  assert.equal(numberToWords(12500000, { system: 'international', ...ne }), 'बाह्र मिलियन पाँच सय हजार');
});

test('small numbers, large units and input forms', () => {
  assert.equal(numberToWords(0, ne), 'शून्य');
  assert.equal(numberToWords(-105), 'minus one hundred five');
  assert.equal(numberToWords('१,२३,४५६'), 'one lakh twenty-three thousand four hundred fifty-six');
  assert.equal(numberToWords(101000000000n), 'one kharab one arab');
  assert.equal(numberToWords('1000000000000000000'), 'ten shankha');
  for (let n = 0; n < 100; n++) assert.ok(numberToWords(n, ne), `no Nepali word for ${n}`);
});

test('rupees and paisa', () => {
  assert.equal(numberToWords(1250.5, money), 'one thousand two hundred fifty rupees and fifty paisa');
  assert.equal(numberToWords('1250.50', { ...money, ...ne, only: true }), 'एक हजार दुई सय पचास रुपैयाँ पचास पैसा मात्र');
  assert.equal(numberToWords(1, money), 'one rupee');
  assert.equal(numberToWords(0.05, money), 'five paisa');
  assert.equal(numberToWords(0, money), 'zero rupees');
  assert.equal(numberToWords('1.005', money), 'one rupee and one paisa');
  assert.equal(numberToWords('99.999', money), 'one hundred rupees');
  assert.equal(numberToWords(-0.001, money), 'zero rupees');
});

test('invalid input is rejected', () => {
  for (const value of ['', 'abc', '1.2.3', NaN, Infinity, 1.5, 2 ** 60, '1'.repeat(20)]) {
    assert.throws(() => numberToWords(value), String(value));
  }
  assert.throws(() => numberToWords(1, { system: 'indian' }), TypeError);
});

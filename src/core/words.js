import { toAsciiDigits } from './format.js';

// Nepali has its own word for every number up to 99, so both languages use a full or composed list.
const NE = (
  'शून्य एक दुई तीन चार पाँच छ सात आठ नौ '
  + 'दश एघार बाह्र तेह्र चौध पन्ध्र सोह्र सत्र अठार उन्नाइस '
  + 'बीस एक्काइस बाइस तेइस चौबीस पच्चीस छब्बीस सत्ताइस अट्ठाइस उनन्तीस '
  + 'तीस एकतीस बत्तीस तेत्तीस चौँतीस पैँतीस छत्तीस सैँतीस अठतीस उनन्चालीस '
  + 'चालीस एकचालीस बयालीस त्रिचालीस चवालीस पैँतालीस छयालीस सतचालीस अठचालीस उनन्पचास '
  + 'पचास एकाउन्न बाउन्न त्रिपन्न चउन्न पचपन्न छपन्न सन्ताउन्न अन्ठाउन्न उनन्साठी '
  + 'साठी एकसट्ठी बयसट्ठी त्रिसट्ठी चौंसट्ठी पैंसट्ठी छयसट्ठी सतसट्ठी अठसट्ठी उनन्सत्तरी '
  + 'सत्तरी एकहत्तर बहत्तर त्रिहत्तर चौहत्तर पचहत्तर छयहत्तर सतहत्तर अठहत्तर उनासी '
  + 'असी एकासी बयासी त्रियासी चौरासी पचासी छयासी सतासी अठासी उनान्नब्बे '
  + 'नब्बे एकान्नब्बे बयानब्बे त्रियान्नब्बे चौरान्नब्बे पन्चानब्बे छयान्नब्बे सन्तान्नब्बे अन्ठान्नब्बे उनान्सय'
).split(' ');

const EN_SMALL = ('zero one two three four five six seven eight nine ten eleven twelve thirteen '
  + 'fourteen fifteen sixteen seventeen eighteen nineteen').split(' ');
const EN_TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');

const below100 = {
  english: (n) => (n < 20 ? EN_SMALL[n] : [EN_TENS[Math.floor(n / 10) - 2], n % 10 && EN_SMALL[n % 10]].filter(Boolean).join('-')),
  nepali: (n) => NE[n],
};

// [power of ten, English name, Nepali name], largest first.
const SCALES = {
  nepali: [
    [17, 'shankha', 'शंख'], [15, 'padma', 'पद्म'], [13, 'neel', 'नील'], [11, 'kharab', 'खर्ब'],
    [9, 'arab', 'अर्ब'], [7, 'crore', 'करोड'], [5, 'lakh', 'लाख'], [3, 'thousand', 'हजार'], [2, 'hundred', 'सय'],
  ],
  international: [
    [18, 'quintillion', 'क्विन्टिलियन'], [15, 'quadrillion', 'क्वाड्रिलियन'], [12, 'trillion', 'ट्रिलियन'],
    [9, 'billion', 'बिलियन'], [6, 'million', 'मिलियन'], [3, 'thousand', 'हजार'], [2, 'hundred', 'सय'],
  ],
};

const MAX_DIGITS = 19;

function spell(n, system, language) {
  if (n < 100n) return below100[language](Number(n));
  const words = [];
  let rest = n;
  for (const [power, english, nepali] of SCALES[system]) {
    const size = 10n ** BigInt(power);
    if (rest < size) continue;
    words.push(spell(rest / size, system, language), language === 'nepali' ? nepali : english);
    rest %= size;
  }
  if (rest) words.push(below100[language](Number(rest)));
  return words.join(' ');
}

/** Splits the input into sign, whole digits and fraction digits without losing precision. */
function read(value) {
  let text = value;
  if (typeof value === 'number') {
    if (!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER) {
      throw new RangeError('Pass numbers this large as a string or BigInt');
    }
    // Tiny numbers would print in exponent form.
    text = value && Math.abs(value) < 1e-6 ? value.toFixed(20) : String(value);
  }
  const match = /^(-?)(\d*)(?:\.(\d*))?$/.exec(toAsciiDigits(text).replace(/[,\s]/g, ''));
  if (!match || !(match[2] || match[3])) throw new TypeError(`Not a number: ${value}`);
  return { negative: match[1] === '-', whole: match[2] || '0', fraction: match[3] ?? '' };
}

function check(name, value, allowed) {
  if (!allowed.includes(value)) throw new TypeError(`${name} must be one of: ${allowed.join(', ')}`);
}

/**
 * Spells a number in words.
 * @param {number | string | bigint} value commas and Devanagari digits are accepted in strings
 * @param {object} [options]
 * @param {'nepali' | 'international'} [options.system] lakh/crore/arab, or million/billion
 * @param {'english' | 'nepali'} [options.language] language of the words
 * @param {boolean} [options.currency] rupees and paisa; rounds to two decimals
 * @param {boolean} [options.only] ends a currency amount with "only" / "मात्र", as on a cheque
 */
export function numberToWords(value, { system = 'nepali', language = 'english', currency = false, only = false } = {}) {
  check('system', system, Object.keys(SCALES));
  check('language', language, Object.keys(below100));
  const { negative, whole, fraction } = read(value);
  if (!currency && /[1-9]/.test(fraction)) throw new TypeError('Decimals need currency: true');

  // Work in paisa so that rounding can carry into the rupees.
  let amount = BigInt(whole);
  if (currency) {
    amount = amount * 100n + BigInt(fraction.padEnd(2, '0').slice(0, 2));
    if (fraction[2] >= '5') amount += 1n;
  }
  const rupees = currency ? amount / 100n : amount;
  const paisa = currency ? amount % 100n : 0n;
  if (String(rupees).length > MAX_DIGITS) throw new RangeError(`At most ${MAX_DIGITS} digits are supported`);

  const nepali = language === 'nepali';
  const say = (n) => spell(n, system, language);
  const words = [];
  if (negative && amount) words.push(nepali ? 'ऋण' : 'minus');

  if (!currency) return [...words, say(rupees)].join(' ');

  if (rupees || !paisa) words.push(say(rupees), nepali ? 'रुपैयाँ' : rupees === 1n ? 'rupee' : 'rupees');
  if (paisa) {
    if (rupees && !nepali) words.push('and');
    words.push(say(paisa), nepali ? 'पैसा' : 'paisa');
  }
  if (only) words.push(nepali ? 'मात्र' : 'only');
  return words.join(' ');
}

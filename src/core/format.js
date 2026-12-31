import { monthName } from './names.js';

export const FORMATS = ['yyyy-MM-dd', 'yyyy/MM/dd', 'dd.MM.yyyy', 'MM/dd/yyyy', 'yyyy MMM dd', 'dd MMM yyyy'];

export const pad = (n, size = 2) => String(n).padStart(size, '0');
export const toNepaliDigits = (text) => String(text).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);
export const toAsciiDigits = (text) => String(text).replace(/[०-९]/g, (d) => '०१२३४५६७८९'.indexOf(d));

/** Month-name formats are display only: they cannot be typed. */
export const isTypable = (pattern) => !pattern.includes('MMM');

export function formatDate({ year, month, day }, pattern, { mode = 'AD', devanagari = false } = {}) {
  const tokens = { yyyy: pad(year, 4), MMM: monthName(month, mode, devanagari), MM: pad(month), dd: pad(day) };
  const text = pattern.replace(/yyyy|MMM|MM|dd/g, (t) => tokens[t]);
  return devanagari ? toNepaliDigits(text) : text;
}

/** Character positions of each part, for typable patterns. */
export function segments(pattern) {
  return [...pattern.matchAll(/yyyy|MM|dd/g)].map((m) => ({
    key: { yyyy: 'year', MM: 'month', dd: 'day' }[m[0]],
    start: m.index,
    end: m.index + m[0].length,
  }));
}

/** Parses text into {year, month, day}. Does not check that the date exists. */
export function parseDate(text, pattern) {
  if (!isTypable(pattern)) return null;
  const order = segments(pattern);
  const numbers = toAsciiDigits(text).trim().split(/[^0-9]+/);
  if (numbers.length !== 3 || numbers.some((n) => !n)) return null;
  const parts = {};
  for (let i = 0; i < 3; i++) {
    const { key } = order[i];
    if (key === 'year' ? numbers[i].length !== 4 : numbers[i].length > 2) return null;
    parts[key] = Number(numbers[i]);
  }
  return parts;
}

/** Keeps digits only and inserts the pattern's separators while the user types. */
export function maskDate(text, pattern) {
  const digits = toAsciiDigits(text).replace(/\D/g, '');
  let out = '';
  let used = 0;
  for (const char of pattern) {
    if (used >= digits.length) break;
    out += /[yMd]/.test(char) ? digits[used++] : char;
  }
  return out;
}

export function formatTime({ hour, minute, second }, { format = '12', seconds = false } = {}) {
  const tail = `${pad(minute)}${seconds ? `:${pad(second)}` : ''}`;
  if (format === '24') return `${pad(hour)}:${tail}`;
  return `${pad(hour % 12 || 12)}:${tail} ${hour >= 12 ? 'PM' : 'AM'}`;
}

/** Returns {hour (0-23), minute, second} or null. */
export function parseTime(text) {
  const match = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?\s*([AP]M)?$/i.exec(toAsciiDigits(text).trim());
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const second = Number(match[3] ?? 0);
  const period = match[4]?.toUpperCase();
  if (period) {
    if (hour < 1 || hour > 12) return null;
    hour = (hour % 12) + (period === 'PM' ? 12 : 0);
  }
  return hour < 24 && minute < 60 && second < 60 ? { hour, minute, second } : null;
}

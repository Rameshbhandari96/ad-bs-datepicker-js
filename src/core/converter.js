import { BS_MONTH_DAYS } from './calendar-data.js';

const DAY = 86400000;
const ANCHOR = Date.UTC(2023, 3, 14); // = BS 2080-01-01
const ANCHOR_YEAR = 2080;
const sum = (list) => list.reduce((a, b) => a + b, 0);

const years = Object.keys(BS_MONTH_DAYS).map(Number);
export const MIN_BS_YEAR = Math.min(...years);
export const MAX_BS_YEAR = Math.max(...years);

export function daysInBsMonth(year, month) {
  const days = BS_MONTH_DAYS[year]?.[month - 1];
  if (!days) throw new RangeError(`No BS calendar data for ${year}-${month}`);
  return days;
}

export const daysInAdMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();

// Dates cross the API as 'yyyy-MM-dd' AD strings, computed in UTC so that
// timezones and daylight saving can never move a day.
export const toIso = (time) => new Date(time).toISOString().slice(0, 10);

export function fromIso(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  if (month < 1 || month > 12 || day < 1 || day > daysInAdMonth(year, month)) return null;
  return { year, month, day };
}

export const isoTime = (iso) => Date.parse(`${iso}T00:00:00Z`);
export const addDays = (iso, n) => toIso(isoTime(iso) + n * DAY);
export const weekday = (iso) => new Date(isoTime(iso)).getUTCDay();

export function bsToAd({ year, month, day }) {
  const length = daysInBsMonth(year, month);
  if (!Number.isInteger(day) || day < 1 || day > length) {
    throw new RangeError(`Invalid BS date ${year}-${month}-${day}`);
  }
  let n = day - 1 + sum(BS_MONTH_DAYS[year].slice(0, month - 1));
  for (let y = ANCHOR_YEAR; y < year; y++) n += sum(BS_MONTH_DAYS[y]);
  for (let y = year; y < ANCHOR_YEAR; y++) n -= sum(BS_MONTH_DAYS[y]);
  return toIso(ANCHOR + n * DAY);
}

export const MIN_ISO = bsToAd({ year: MIN_BS_YEAR, month: 1, day: 1 });
export const MAX_ISO = bsToAd({ year: MAX_BS_YEAR, month: 12, day: daysInBsMonth(MAX_BS_YEAR, 12) });
export const inRange = (iso) => iso >= MIN_ISO && iso <= MAX_ISO;

export function adToBs(iso) {
  if (!fromIso(iso) || !inRange(iso)) throw new RangeError(`AD date out of range: ${iso}`);
  let n = (isoTime(iso) - ANCHOR) / DAY;
  let year = ANCHOR_YEAR;
  while (n < 0) n += sum(BS_MONTH_DAYS[--year]);
  while (n >= sum(BS_MONTH_DAYS[year])) n -= sum(BS_MONTH_DAYS[year++]);
  let month = 0;
  while (n >= BS_MONTH_DAYS[year][month]) n -= BS_MONTH_DAYS[year][month++];
  return { year, month: month + 1, day: n + 1 };
}

/** Today's date as the user's clock shows it. */
export function todayIso(now = new Date()) {
  return toIso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

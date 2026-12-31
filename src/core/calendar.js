// Lets the UI treat AD and BS the same way: `parts` are {year, month, day} in the chosen mode.
import * as c from './converter.js';

const pad = (n) => String(n).padStart(2, '0');

export const toParts = (iso, mode) => (mode === 'BS' ? c.adToBs(iso) : c.fromIso(iso));

export const monthLength = (year, month, mode) =>
  mode === 'BS' ? c.daysInBsMonth(year, month) : c.daysInAdMonth(year, month);

/** Returns an AD ISO string, or null when the date does not exist or is out of range. */
export function fromParts({ year, month, day }, mode) {
  if (!(month >= 1 && month <= 12 && day >= 1)) return null;
  if (mode === 'BS') {
    if (year < c.MIN_BS_YEAR || year > c.MAX_BS_YEAR || day > c.daysInBsMonth(year, month)) return null;
    return c.bsToAd({ year, month, day });
  }
  const iso = `${year}-${pad(month)}-${pad(day)}`;
  return c.fromIso(iso) && c.inRange(iso) ? iso : null;
}

export const yearBounds = (mode) =>
  mode === 'BS'
    ? [c.MIN_BS_YEAR, c.MAX_BS_YEAR]
    : [c.fromIso(c.MIN_ISO).year, c.fromIso(c.MAX_ISO).year];

export function shiftMonth({ year, month }, by) {
  const index = year * 12 + month - 1 + by;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
}

/** Same day of another month, clamped to that month's length and to the supported range. */
export function addMonths(iso, by, mode) {
  const parts = toParts(iso, mode);
  const next = shiftMonth(parts, by);
  const [min, max] = yearBounds(mode);
  if (next.year < min) return c.MIN_ISO;
  if (next.year > max) return c.MAX_ISO;
  const day = Math.min(parts.day, monthLength(next.year, next.month, mode));
  return fromParts({ ...next, day }, mode) ?? (by < 0 ? c.MIN_ISO : c.MAX_ISO);
}

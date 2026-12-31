import { fromParts, monthLength } from './calendar.js';
import { adToBs, fromIso, inRange, weekday, toIso } from './converter.js';

/**
 * Weeks of 7 cells for a month. Blank cells are null. A day outside the supported
 * range has iso === null and is shown but cannot be picked.
 */
export function buildMonth(year, month, mode) {
  const length = monthLength(year, month, mode);
  const first = mode === 'BS' ? fromParts({ year, month, day: 1 }, 'BS') : toIso(Date.UTC(year, month - 1, 1));
  const cells = Array(weekday(first)).fill(null);

  for (let day = 1; day <= length; day++) {
    const iso = fromParts({ year, month, day }, mode);
    const other = iso && inRange(iso) ? (mode === 'BS' ? fromIso(iso) : adToBs(iso)) : null;
    cells.push({ iso, day, altDay: other?.day ?? null });
  }
  while (cells.length % 7) cells.push(null);

  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}

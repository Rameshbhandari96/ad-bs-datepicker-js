import { h, button } from './dom.js';
import { addMonths, fromParts, monthLength, shiftMonth, toParts, yearBounds } from '../core/calendar.js';
import { addDays, adToBs, fromIso, inRange, todayIso, weekday } from '../core/converter.js';
import { buildMonth } from '../core/grid.js';
import { toNepaliDigits } from '../core/format.js';
import { WEEKDAYS, monthName } from '../core/names.js';

export const CALENDAR_TYPES = ['nepali', 'english', 'nepali-english', 'english-nepali'];
const MOVE_KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'];
const indexOf = ({ year, month }) => year * 12 + month - 1;

/**
 * One to three month grids with their month and year views.
 * It owns only what is on screen. Selection belongs to the picker that uses it.
 */
export class Calendar {
  constructor({ calendarType = 'nepali-english', devanagari = false, months = 1, isDisabled = () => false, classes = () => [], onPick, onHover }) {
    Object.assign(this, { devanagari, isDisabled, classes, onPick, onHover });
    this.system = calendarType.startsWith('english') ? 'AD' : 'BS'; // the calendar that is navigated
    this.dual = calendarType.includes('-'); // show the other date too
    this.count = Math.min(Math.max(Math.trunc(months) || 1, 1), 3);
    this.picking = null; // { index, kind: 'months' | 'years' }
    this.activeIso = null; // highlight moved from a text input
    this.el = h('div', { class: 'rb-dp-calendar' });
    this.el.addEventListener('click', (e) => this.#onClick(e));
    this.el.addEventListener('keydown', (e) => this.#onKey(e));
    this.el.addEventListener('mouseover', (e) => {
      const iso = e.target.closest('[data-iso]')?.dataset.iso;
      if (iso) this.onHover?.(iso);
    });
    this.el.addEventListener('mouseleave', () => this.onHover?.(null));
    this.show(todayIso());
  }

  /**
   * Shows consecutive months starting at `iso`. When `endIso` falls later than the
   * last of them, the last calendar jumps to the end month.
   */
  show(iso, endIso) {
    const target = iso && inRange(iso) ? iso : todayIso();
    const [min, max] = this.#limits();
    const first = Math.min(Math.max(indexOf(toParts(target, this.system)), min), max - this.count + 1);
    this.views = Array.from({ length: this.count }, (_, i) => shiftMonth({ year: 0, month: 1 }, first + i));
    if (endIso && inRange(endIso) && this.count > 1) {
      const end = toParts(endIso, this.system);
      if (indexOf(end) > indexOf(this.views.at(-1))) this.views[this.count - 1] = { year: end.year, month: end.month };
    }
    this.focusIso = target;
    this.activeIso = null;
    this.picking = null;
    this.render();
  }

  focus() {
    this.el.querySelector('[tabindex="0"]')?.focus();
  }

  render() {
    const hadFocus = this.el.contains(document.activeElement);
    const last = hadFocus ? { ...document.activeElement.dataset } : null;
    this.#chooseFocusDay();
    this.el.replaceChildren(...this.views.map((view, i) => this.#month(view, i)));

    const list = this.el.querySelector('.rb-dp-years');
    if (list) {
      // offsetTop is 0 until the panel is in the document.
      requestAnimationFrame(() => (list.scrollTop = list.querySelector('.rb-dp-selected').offsetTop - list.clientHeight / 2));
    }
    if (hadFocus) {
      // Re-rendering removed the focused element: put focus back where it was.
      const same = last.action && last.action !== 'pick'
        && this.el.querySelector(`[data-action="${last.action}"][data-index="${last.index}"]:not(:disabled)`);
      (same || this.el.querySelector('[tabindex="0"]') || this.el.querySelector('button'))?.focus();
    }
  }

  /** Refreshes selection and range styling without rebuilding the grids. */
  paint() {
    for (const cell of this.el.querySelectorAll('[data-iso]')) this.#decorate(cell);
  }

  /** Arrow keys and Enter pressed in a text input ('calendar' keyboard mode). */
  handleInputKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return false;
    if (event.key === 'Enter') {
      const iso = this.activeIso;
      if (!iso || !this.#cell(iso)) return false;
      event.preventDefault();
      if (!this.isDisabled(iso)) this.onPick?.(iso);
      return true;
    }
    if (!MOVE_KEYS.includes(event.key) || event.key === 'Home' || event.key === 'End') return false;
    event.preventDefault();

    const from = [this.activeIso, this.el.querySelector('.rb-dp-selected')?.dataset.iso, todayIso()]
      .find((iso) => iso && this.#cell(iso)) ?? this.el.querySelector('[data-iso]')?.dataset.iso;
    const next = from && this.#move(from, event.key, event.shiftKey);
    if (next && this.#reveal(next, from)) {
      this.activeIso = next;
      this.render();
      this.onHover?.(next);
    }
    return true;
  }

  #limits() {
    const [min, max] = yearBounds(this.system);
    return [min * 12, max * 12 + 11];
  }

  /** Each calendar stays strictly between its neighbours. */
  #bounds(i) {
    const [min, max] = this.#limits();
    return [
      i > 0 ? indexOf(this.views[i - 1]) + 1 : min,
      i < this.views.length - 1 ? indexOf(this.views[i + 1]) - 1 : max,
    ];
  }

  #setMonth(i, view) {
    const [min, max] = this.#bounds(i);
    if (indexOf(view) < min || indexOf(view) > max) return false;
    this.views[i] = { year: view.year, month: view.month };
    return true;
  }

  #cell(iso) {
    return this.el.querySelector(`[data-iso="${iso}"]`);
  }

  #move(iso, key, shift) {
    const next = {
      ArrowLeft: () => addDays(iso, -1),
      ArrowRight: () => addDays(iso, 1),
      ArrowUp: () => addDays(iso, -7),
      ArrowDown: () => addDays(iso, 7),
      Home: () => addDays(iso, -weekday(iso)),
      End: () => addDays(iso, 6 - weekday(iso)),
      PageUp: () => addMonths(iso, shift ? -12 : -1, this.system),
      PageDown: () => addMonths(iso, shift ? 12 : 1, this.system),
    }[key]();
    return inRange(next) ? next : null;
  }

  /** Makes sure `next` is on screen, paging the calendar that `from` is in. */
  #reveal(next, from) {
    const target = toParts(next, this.system);
    if (this.views.some((v) => indexOf(v) === indexOf(target))) return true;
    const source = indexOf(toParts(from, this.system));
    return this.#setMonth(Math.max(0, this.views.findIndex((v) => indexOf(v) === source)), target);
  }

  /** Exactly one day across all grids is in the Tab order. */
  #chooseFocusDay() {
    const shown = this.views.map(indexOf);
    if (this.focusIso && shown.includes(indexOf(toParts(this.focusIso, this.system)))) return;
    const { year, month } = this.views[0];
    this.focusIso = buildMonth(year, month, this.system).flat().find((c) => c?.iso && inRange(c.iso))?.iso;
  }

  #number(n) {
    return this.devanagari && this.system === 'BS' ? toNepaliDigits(n) : String(n);
  }

  #name(month) {
    return monthName(month, this.system, this.devanagari);
  }

  #month(view, i) {
    const open = this.picking?.index === i ? this.picking.kind : 'days';
    const body = open === 'months' ? this.#monthList(view, i) : open === 'years' ? this.#yearList(view, i) : this.#days(view);
    return h('div', { class: 'rb-dp-month' }, this.#header(view, i), body);
  }

  #header(view, i) {
    const [min, max] = this.#bounds(i);
    const nav = (action, label, text, disabled) =>
      button({ class: 'rb-dp-nav', 'data-action': action, 'data-index': i, 'aria-label': label, disabled }, text);

    return h('div', { class: 'rb-dp-header' },
      nav('prev', 'Previous month', '←', indexOf(view) <= min),
      h('div', { class: 'rb-dp-title' },
        button({ 'data-action': 'months', 'data-index': i }, this.#name(view.month)),
        button({ 'data-action': 'years', 'data-index': i }, this.#number(view.year)),
        this.dual ? h('div', { class: 'rb-dp-subtitle', 'aria-live': 'polite' }, this.#otherMonths(view)) : null,
      ),
      nav('next', 'Next month', '→', indexOf(view) >= max),
    );
  }

  /** The months of the other calendar that this month overlaps. */
  #otherMonths({ year, month }) {
    const ends = [1, monthLength(year, month, this.system)].map((day) => fromParts({ year, month, day }, this.system));
    if (ends.some((iso) => !iso || !inRange(iso))) return '';
    const other = this.system === 'BS' ? 'AD' : 'BS';
    const [a, b] = ends.map((iso) => (other === 'AD' ? fromIso(iso) : adToBs(iso)));
    const startYear = a.year === b.year ? '' : ` ${a.year}`;
    // English months are shortened so both fit beside the title.
    const name = (month) => (other === 'AD' ? monthName(month, other).slice(0, 3) : monthName(month, other));
    return `${name(a.month)}${startYear} / ${name(b.month)} ${b.year}`;
  }

  #days(view) {
    const today = todayIso();
    const cell = (data) => {
      if (!data) return h('div', { role: 'gridcell', class: 'rb-dp-blank' });
      const alt = data.altDay === null ? '' : this.system === 'AD' ? toNepaliDigits(data.altDay) : String(data.altDay);
      const el = button({
        role: 'gridcell',
        class: 'rb-dp-day',
        'data-action': 'pick',
        'data-iso': data.iso,
        tabindex: data.iso === this.focusIso ? '0' : '-1',
        'aria-label': `${data.day} ${monthName(view.month, this.system)} ${view.year}`,
        'aria-current': data.iso === today ? 'date' : null,
      },
        h('span', {}, this.#number(data.day)),
        this.dual ? h('small', { 'aria-hidden': 'true' }, alt) : null,
      );
      this.#decorate(el);
      return el;
    };

    const names = WEEKDAYS[this.devanagari && this.system === 'BS' ? 'BS' : 'AD'];
    return h('div', { class: 'rb-dp-grid', role: 'grid' },
      h('div', { role: 'row', class: 'rb-dp-row' }, names.map((n) => h('div', { role: 'columnheader', class: 'rb-dp-weekday' }, n))),
      buildMonth(view.year, view.month, this.system).map((week) => h('div', { role: 'row', class: 'rb-dp-row' }, week.map(cell))),
    );
  }

  #decorate(cell) {
    const { iso } = cell.dataset;
    const disabled = !iso || !inRange(iso) || this.isDisabled(iso);
    const extra = disabled ? ['rb-dp-disabled'] : this.classes(iso);
    cell.className = ['rb-dp-day', iso === todayIso() && 'rb-dp-today', iso === this.activeIso && 'rb-dp-active', ...extra]
      .filter(Boolean).join(' ');
    // aria-disabled, not disabled: keyboard users can still move across these days.
    cell.setAttribute('aria-disabled', String(disabled));
    cell.setAttribute('aria-selected', String(extra.includes('rb-dp-selected')));
  }

  #choice(action, value, current, i, text, disabled) {
    return button({
      'data-action': action,
      'data-value': value,
      'data-index': i,
      class: value === current ? 'rb-dp-selected' : null,
      tabindex: value === current ? '0' : null,
      disabled,
    }, text);
  }

  #monthList(view, i) {
    const [min, max] = this.#bounds(i);
    return h('div', { class: 'rb-dp-months' }, Array.from({ length: 12 }, (_, m) => {
      const index = indexOf({ year: view.year, month: m + 1 });
      return this.#choice('month', m + 1, view.month, i, this.#name(m + 1), index < min || index > max);
    }));
  }

  #yearList(view, i) {
    const [min, max] = this.#bounds(i);
    const from = Math.floor(min / 12);
    return h('div', { class: 'rb-dp-years' }, Array.from({ length: Math.floor(max / 12) - from + 1 }, (_, n) =>
      this.#choice('year', from + n, view.year, i, this.#number(from + n))));
  }

  #onClick(event) {
    const target = event.target.closest('[data-action]');
    if (!target || target.disabled) return;
    const { action, value, iso } = target.dataset;

    if (action === 'pick') {
      if (target.getAttribute('aria-disabled') === 'true') return;
      this.focusIso = iso;
      this.activeIso = null;
      this.onPick?.(iso);
      return;
    }

    const i = Number(target.dataset.index);
    const view = this.views[i];
    if (action === 'months' || action === 'years') {
      const same = this.picking?.index === i && this.picking.kind === action;
      this.picking = same ? null : { index: i, kind: action };
    } else {
      let next = shiftMonth(view, action === 'next' ? 1 : -1);
      if (action === 'month') next = { year: view.year, month: Number(value) };
      if (action === 'year') {
        const [min, max] = this.#bounds(i);
        const index = Math.min(Math.max(indexOf({ year: Number(value), month: view.month }), min), max);
        next = shiftMonth({ year: 0, month: 1 }, index);
      }
      this.#setMonth(i, next);
      this.picking = null;
    }
    this.render();
  }

  #onKey(event) {
    const iso = event.target.dataset.iso;
    if (!iso || !MOVE_KEYS.includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const next = this.#move(iso, event.key, event.shiftKey);
    if (!next || !this.#reveal(next, iso)) return;
    this.focusIso = next;
    this.activeIso = null;
    this.render();
    this.onHover?.(next);
  }
}

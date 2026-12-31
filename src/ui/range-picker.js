import { h, button } from './dom.js';
import { BasePicker } from './base.js';
import { DateField, handleInputKey } from './date-field.js';
import { fromParts, monthLength, toParts } from '../core/calendar.js';
import { addDays, adToBs, fromIso, inRange, todayIso } from '../core/converter.js';
import { formatDate } from '../core/format.js';

const SIDES = ['start', 'end'];
const EMPTY = { start: null, end: null };

/** Start and end date picked from one to three month grids. */
export class DateRangePicker extends BasePicker {
  /**
   * @param {HTMLElement} target the start input (or the only input), or a container when inline
   * @param {object} options as DatePicker (without time), plus endInput, numberOfMonths,
   *   showRangeFilter. value is {start, end} as AD dates.
   */
  constructor(target, options = {}) {
    super(target, { numberOfMonths: 2, showRangeFilter: false, ...options });
    this.value = { ...EMPTY };
    this.hover = null;
    const { numberOfMonths, showRangeFilter, endInput } = this.options;

    this.createCalendar({
      months: numberOfMonths,
      classes: (iso) => this.#classes(iso),
      onPick: (iso) => this.#pick(iso),
      onHover: (iso) => {
        const { start, end } = this.value;
        if (!start || end || this.hover === iso) return;
        this.hover = iso;
        this.calendar.paint();
      },
    });

    const presets = showRangeFilter ? h('div', { class: 'rb-dp-presets' }, [
      ['today', 'Today', 'आज'],
      ['last7', 'Last 7 days', 'पछिल्लो ७ दिन'],
      ['last30', 'Last 30 days', 'पछिल्लो ३० दिन'],
      ['month', 'This month', 'यो महिना'],
    ].map(([key, english, nepali]) => {
      const el = button({ 'data-preset': key }, this.label(english, nepali));
      el.addEventListener('click', () => this.#preset(key));
      return el;
    })) : null;

    const clear = button({ 'data-role': 'clear' }, this.label('Clear', 'खाली'));
    clear.addEventListener('click', () => {
      this.#commit(EMPTY);
      this.done();
    });
    const apply = button({ 'data-role': 'apply', class: 'rb-dp-primary' }, this.label('Apply', 'लागू गर्नुहोस्'));
    apply.addEventListener('click', () => {
      this.fields.forEach((field) => field.parse()); // clicking the panel does not blur the inputs
      this.done();
    });

    // With two inputs both can be typed in; a single input only displays the range.
    const inputs = this.inline ? [] : [target, endInput].filter(Boolean);
    this.inputs = inputs;
    this.fields = !this.inline && endInput ? inputs.map((input, i) => this.#field(input, SIDES[i])) : [];
    if (!this.inline && !endInput) {
      this.original = { value: target.value, readOnly: target.readOnly };
      target.readOnly = true;
    }
    inputs.forEach((input, i) => input.addEventListener('keydown', (e) => this.#onKey(e, i), { signal: this.abort.signal }));

    this.mount({
      title: 'Choose date range',
      children: [presets, this.calendar.el, h('div', { class: 'rb-dp-footer' }, clear, this.inline ? null : apply)],
      inputs,
      onOpen: () => this.#showValue(),
    });

    if (this.options.value) this.setValue(this.options.value);
  }

  /** Sets the range from code. Does not call onChange. Either end may be omitted. */
  setValue(range) {
    const valid = (iso) => (iso && fromIso(iso) && inRange(iso) ? iso : null);
    this.value = this.#ordered({ start: valid(range?.start), end: valid(range?.end) });
    this.#write();
    this.#showValue();
  }

  getValue() {
    const { start, end } = this.value;
    if (!start && !end) return null;
    const bs = (iso) => (iso ? formatDate(adToBs(iso), 'yyyy-MM-dd') : null);
    return { ad: { start, end }, bs: { start: bs(start), end: bs(end) }, text: this.inputs.map((i) => i.value).join(' – ') };
  }

  afterEnter() {
    if (this.value.start && this.value.end) this.popup.close();
  }

  destroy() {
    this.fields.forEach((field) => field.destroy());
    if (this.original) Object.assign(this.target, this.original);
    super.destroy();
  }

  #field(input, side) {
    return new DateField(input, {
      system: this.system,
      options: this.options,
      isDisabled: this.isDisabled,
      signal: this.abort.signal,
      current: () => ({ iso: this.value[side], time: null }),
      apply: (iso) => {
        this.#commit(this.#ordered({ ...this.value, [side]: iso }));
        if (iso) this.#showValue();
      },
    });
  }

  #onKey(event, i) {
    if (this.fields.length) return handleInputKey(event, this, this.fields[i]);

    // Single display-only input: the keys go to the calendar.
    if (this.options.keyboardMode === 'calendar' && this.popup.isOpen && this.calendar.handleInputKey(event)) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter') {
      event.preventDefault();
      this.popup.open();
      if (this.options.keyboardMode === 'selection' || event.altKey) this.calendar.focus();
    }
  }

  #ordered({ start, end }) {
    return start && end && start > end ? { start: end, end: start } : { start, end };
  }

  #showValue() {
    this.hover = null;
    this.calendar.show(this.value.start ?? this.value.end ?? todayIso(), this.value.end);
  }

  #pick(iso) {
    const { start, end } = this.value;
    this.hover = null;
    // The popup stays open so the range can be reviewed or changed.
    this.#commit(!start || end ? { start: iso, end: null } : this.#ordered({ start, end: iso }));
  }

  #preset(key) {
    const today = todayIso();
    let start = today;
    let end = today;
    if (key === 'last7') start = addDays(today, -6);
    if (key === 'last30') start = addDays(today, -29);
    if (key === 'month') {
      // The month of the calendar in use: a BS month on a Nepali calendar.
      const { year, month } = toParts(today, this.system);
      start = fromParts({ year, month, day: 1 }, this.system);
      end = fromParts({ year, month, day: monthLength(year, month, this.system) }, this.system);
    }
    // Trim the ends that fall outside the allowed dates.
    while (start <= end && this.isDisabled(start)) start = addDays(start, 1);
    while (start <= end && this.isDisabled(end)) end = addDays(end, -1);
    if (start > end) return;
    this.#commit({ start, end });
    this.#showValue();
  }

  #classes(iso) {
    const { start, end } = this.value;
    if (iso === start || iso === end) return ['rb-dp-selected'];
    const other = end ?? this.hover;
    if (!start || !other) return [];
    const [from, to] = start <= other ? [start, other] : [other, start];
    return iso >= from && iso <= to ? ['rb-dp-in-range'] : [];
  }

  #commit(value) {
    const changed = value.start !== this.value.start || value.end !== this.value.end;
    this.value = { start: value.start, end: value.end };
    this.#write();
    this.calendar.paint();
    if (changed) this.options.onChange?.(this.getValue());
  }

  #write() {
    if (this.inline) return;
    if (this.fields.length) {
      this.fields.forEach((field, i) => field.write(this.value[SIDES[i]], null));
      return;
    }
    const { format, devanagari } = this.options;
    const text = (iso) => (iso ? formatDate(toParts(iso, this.system), format, { mode: this.system, devanagari }) : '');
    const { start, end } = this.value;
    this.target.value = start || end ? `${text(start)} – ${text(end)}` : '';
  }
}

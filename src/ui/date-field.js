import { addMonths, fromParts, toParts } from '../core/calendar.js';
import { addDays, inRange } from '../core/converter.js';
import { formatDate, formatTime, isTypable, maskDate, parseDate, parseTime, segments, toAsciiDigits, toNepaliDigits } from '../core/format.js';

/** A typable date (or date and time) input: display, masking, parsing and arrow-key stepping. */
export class DateField {
  constructor(input, { system, options, isDisabled, signal, current, apply }) {
    Object.assign(this, { input, system, options, isDisabled, current, apply });
    this.original = { value: input.value, readOnly: input.readOnly };
    this.shown = input.value; // text last written by the picker
    input.readOnly = input.readOnly || !isTypable(options.format);
    input.addEventListener('input', () => this.#mask(), { signal });
    input.addEventListener('change', () => this.parse(), { signal });
  }

  write(iso, time) {
    const { format, devanagari, time: timeOptions } = this.options;
    let text = '';
    if (iso) {
      text = formatDate(toParts(iso, this.system), format, { mode: this.system, devanagari });
      if (time) {
        const clock = formatTime(time, timeOptions);
        text += ` ${devanagari ? toNepaliDigits(clock) : clock}`;
      }
    }
    this.input.value = this.shown = text;
  }

  /** Applies typed text, or restores the last valid value. */
  parse() {
    // Also ignores the late `change` event for text that was already applied: re-rendering
    // then would pull the element being focused out of the calendar.
    if (this.input.readOnly || this.input.value === this.shown) return;
    const text = this.input.value.trim();
    if (!text) {
      this.shown = this.input.value;
      return this.apply(null, null);
    }

    const [dateText, timeText] = this.#split(text);
    const parts = parseDate(dateText, this.options.format);
    const iso = parts && fromParts(parts, this.system);
    const time = timeText.trim() ? parseTime(timeText) : this.current().time;
    if (!iso || this.isDisabled(iso) || (timeText.trim() && !time)) {
      this.input.value = this.shown;
      return;
    }
    this.apply(iso, time);
  }

  /** Steps the year, month or day under the caret. Returns false if there is nothing to step. */
  step(by) {
    const { iso, time } = this.current();
    if (this.input.readOnly || !iso) return false;
    const caret = this.input.selectionStart ?? 0;
    const part = segments(this.options.format).find((s) => caret >= s.start && caret <= s.end);
    if (!part) return true;
    const next = part.key === 'day' ? addDays(iso, by) : addMonths(iso, part.key === 'month' ? by : by * 12, this.system);
    if (inRange(next) && !this.isDisabled(next)) {
      this.apply(next, time);
      this.input.setSelectionRange(part.start, part.end);
    }
    return true;
  }

  destroy() {
    this.input.value = this.original.value;
    this.input.readOnly = this.original.readOnly;
  }

  /** Splits "date time" text. Typable patterns never contain spaces. */
  #split(text) {
    const at = this.options.time ? text.indexOf(' ') : -1;
    return at < 0 ? [text, ''] : [text.slice(0, at), text.slice(at)];
  }

  #mask() {
    if (this.input.readOnly) return;
    const { value, selectionStart } = this.input;
    const [date, time] = this.#split(value);
    const masked = maskDate(date, this.options.format);
    const shown = this.options.devanagari ? toNepaliDigits(masked) : masked;
    this.input.value = shown + time;

    // Keep the caret after the same number of digits as before.
    if (selectionStart >= value.length) return;
    const digits = toAsciiDigits(value.slice(0, selectionStart)).replace(/\D/g, '').length;
    let caret = 0;
    for (let seen = 0; caret < shown.length && seen < digits; caret++) {
      if (/\d/.test(toAsciiDigits(shown[caret]))) seen++;
    }
    this.input.setSelectionRange(caret, caret);
  }
}

/**
 * Keyboard handling shared by both pickers. 'selection' steps the part under the caret;
 * 'calendar' moves a highlight around the grid while focus stays in the input.
 */
export function handleInputKey(event, picker, field) {
  const { popup, calendar } = picker;
  const enterGrid = () => {
    field.parse();
    popup.open();
    calendar.focus();
  };

  if (event.altKey && event.key === 'ArrowDown') {
    event.preventDefault();
    return enterGrid();
  }

  if (picker.options.keyboardMode === 'calendar') {
    const navigation = event.key.startsWith('Arrow') || event.key.startsWith('Page');
    if (!popup.isOpen) {
      // The first key after Escape or a choice only reopens the calendar.
      if (navigation) {
        event.preventDefault();
        popup.open();
      }
    } else if (calendar.handleInputKey(event)) return;
  }

  if (event.key === 'Enter') {
    event.preventDefault();
    field.parse();
    picker.afterEnter();
  } else if (picker.options.keyboardMode === 'selection' && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
    event.preventDefault();
    if (!field.step(event.key === 'ArrowUp' ? 1 : -1)) enterGrid();
  }
}

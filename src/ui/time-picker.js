import { h, button } from './dom.js';
import { pad, toAsciiDigits } from '../core/format.js';

/** Hour, minute, optional second and AM/PM fields. `value` is always 24-hour. */
export class TimePicker {
  constructor({ format = '12', seconds = false, value, onChange }) {
    this.format = format;
    this.onChange = onChange;
    this.value = { ...value };
    this.fields = {};
    const units = ['hour', 'minute', ...(seconds ? ['second'] : [])];

    this.el = h('div', { class: 'rb-dp-time' }, units.flatMap((unit, i) => [i ? h('span', {}, ':') : null, this.#field(unit)]));
    if (format === '12') {
      this.period = button({ class: 'rb-dp-period' });
      this.period.addEventListener('click', () => this.#commit({ hour: (this.value.hour + 12) % 24 }));
      this.el.append(this.period);
    }
    this.#sync();
  }

  set(value) {
    this.value = { ...value };
    this.#sync();
  }

  #field(unit) {
    const input = h('input', { class: 'rb-dp-time-input', inputmode: 'numeric', maxlength: '2', 'aria-label': unit });
    const step = (by) => {
      if (unit !== 'hour') return this.#commit({ [unit]: (this.value[unit] + by + 60) % 60 });
      this.#commit({ hour: (this.value.hour + by + 24) % 24 });
    };
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      step(e.key === 'ArrowUp' ? 1 : -1);
      input.select();
    });
    input.addEventListener('focus', () => input.select());
    input.addEventListener('change', () => this.#type(unit, input.value));
    this.fields[unit] = input;

    const arrow = (by, text) => {
      const el = button({ class: 'rb-dp-spin', tabindex: '-1', 'aria-label': `${by > 0 ? 'Increase' : 'Decrease'} ${unit}` }, text);
      el.addEventListener('click', () => step(by));
      return el;
    };
    return h('div', { class: 'rb-dp-time-field' }, arrow(1, '▲'), input, arrow(-1, '▼'));
  }

  #type(unit, text) {
    const n = /^\d{1,2}$/.test(toAsciiDigits(text)) ? Number(toAsciiDigits(text)) : NaN;
    const twelve = unit === 'hour' && this.format === '12';
    const max = unit !== 'hour' ? 59 : twelve ? 12 : 23;
    if (!(n >= (twelve ? 1 : 0) && n <= max)) return this.#sync(); // revert
    this.#commit({ [unit]: twelve ? (n % 12) + (this.value.hour >= 12 ? 12 : 0) : n });
  }

  #commit(change) {
    Object.assign(this.value, change);
    this.#sync();
    this.onChange({ ...this.value });
  }

  #sync() {
    const { hour, minute, second } = this.value;
    this.fields.hour.value = pad(this.format === '12' ? hour % 12 || 12 : hour);
    this.fields.minute.value = pad(minute);
    if (this.fields.second) this.fields.second.value = pad(second);
    if (this.period) this.period.textContent = hour >= 12 ? 'PM' : 'AM';
  }
}

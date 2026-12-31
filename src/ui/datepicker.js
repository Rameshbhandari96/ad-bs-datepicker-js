import { h, button } from './dom.js';
import { BasePicker, calendarIcon } from './base.js';
import { DateField, handleInputKey } from './date-field.js';
import { TimePicker } from './time-picker.js';
import { adToBs, fromIso, inRange, todayIso } from '../core/converter.js';
import { formatDate, formatTime } from '../core/format.js';

const nowTime = () => {
  const d = new Date();
  return { hour: d.getHours(), minute: d.getMinutes(), second: d.getSeconds() };
};

/** Single date or datetime picker: a popup on a text input, or an inline calendar. */
export class DatePicker extends BasePicker {
  /**
   * @param {HTMLElement} target a text input, or any container when mode is 'inline'
   * @param {object} options calendarType, mode, keyboardMode, format, devanagari, value (AD),
   *   min, max, disable, time, theme, closeOnScroll, icon, iconClass, iconTemplate,
   *   buttonLanguage, className, panelClass, fontSize, onChange
   */
  constructor(target, options = {}) {
    super(target, { time: false, ...options });
    this.date = null; // AD 'yyyy-MM-dd' is the only stored date; BS is derived
    this.time = null;
    const { time } = this.options;

    this.createCalendar({
      classes: (iso) => (iso === this.date ? ['rb-dp-selected'] : []),
      onPick: (iso) => {
        this.#commit(iso, this.time);
        if (!time) this.done();
      },
    });

    const footer = h('div', { class: 'rb-dp-footer' });
    const action = (props, content, run) => {
      const el = button(props, content);
      el.addEventListener('click', run);
      footer.append(el);
    };
    action({}, this.label('Clear', 'खाली'), () => {
      this.#commit(null, null);
      this.done();
    });
    action({ class: 'rb-dp-primary' }, [calendarIcon(), this.label('Today', 'आज')], () => {
      const today = todayIso();
      if (!this.isDisabled(today)) this.#commit(today, this.time);
      this.calendar.show(today);
      if (!time && !this.isDisabled(today)) this.done();
    });
    if (time && !this.inline) {
      action({}, this.label('Done', 'सम्पन्न'), () => {
        if (!this.date && !this.isDisabled(todayIso())) this.#commit(todayIso(), this.time);
        this.done();
      });
    }

    this.timePicker = time
      ? new TimePicker({ ...time, value: nowTime(), onChange: (value) => this.#commit(this.date ?? this.#defaultDate(), value) })
      : null;

    this.field = this.inline ? null : new DateField(target, {
      system: this.system,
      options: this.options,
      isDisabled: this.isDisabled,
      signal: this.abort.signal,
      current: () => ({ iso: this.date, time: this.time }),
      apply: (iso, value) => {
        this.#commit(iso, value);
        if (this.time) this.timePicker.set(this.time);
        if (iso && this.popup.isOpen) this.calendar.show(iso);
      },
    });
    target.addEventListener('keydown', (e) => this.field && handleInputKey(e, this, this.field), { signal: this.abort.signal });

    this.mount({
      title: 'Choose date',
      children: [this.calendar.el, this.timePicker?.el, footer],
      inputs: [target],
      onOpen: () => {
        this.timePicker?.set(this.time ?? nowTime());
        this.calendar.show(this.date ?? todayIso());
      },
    });

    if (this.options.value) this.setValue(this.options.value);
  }

  /** Sets the value from code. Does not call onChange. */
  setValue(iso, time = null) {
    const valid = Boolean(iso && fromIso(iso) && inRange(iso));
    this.date = valid ? iso : null;
    this.time = valid && this.options.time ? { ...(time ?? nowTime()) } : null;
    this.field?.write(this.date, this.time);
    if (this.time) this.timePicker.set(this.time);
    this.calendar.show(this.date ?? todayIso());
  }

  getValue() {
    if (!this.date) return null;
    return {
      ad: this.date,
      bs: formatDate(adToBs(this.date), 'yyyy-MM-dd'),
      time: this.time ? formatTime(this.time, { format: '24', seconds: true }) : null,
      text: this.field ? this.target.value : '',
    };
  }

  afterEnter() {
    this.popup.close();
  }

  destroy() {
    this.field?.destroy();
    super.destroy();
  }

  #defaultDate() {
    return this.isDisabled(todayIso()) ? null : todayIso();
  }

  #commit(date, time) {
    const nextTime = date && this.options.time ? { ...(time ?? this.timePicker.value) } : null;
    const changed = date !== this.date || JSON.stringify(nextTime) !== JSON.stringify(this.time);
    this.date = date;
    this.time = nextTime;
    this.field?.write(this.date, this.time);
    this.calendar.paint();
    if (changed) this.options.onChange?.(this.getValue());
  }
}

import { h } from './dom.js';
import { Calendar, CALENDAR_TYPES } from './calendar.js';
import { Popup } from './popup.js';
import { todayIso } from '../core/converter.js';

const DEFAULTS = {
  calendarType: 'nepali-english',
  mode: 'input',
  keyboardMode: 'selection',
  format: 'yyyy-MM-dd',
  devanagari: false,
  theme: 'light',
  closeOnScroll: true,
  icon: true,
  buttonLanguage: null, // follows the calendar
};

export const disabledRule = ({ min, max, disable }) => (iso) => Boolean(
  (min && iso < min)
  || (max && iso > max)
  || (disable === 'past' && iso < todayIso())
  || (disable === 'future' && iso > todayIso())
  || (typeof disable === 'function' && disable(iso)));

function check(name, value, allowed) {
  if (!allowed.includes(value)) throw new TypeError(`${name} must be one of: ${allowed.join(', ')}`);
}

export function calendarIcon() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: 14, height: 14, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 })) svg.setAttribute(k, v);
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M3 6h18v15H3zM3 10h18M8 2v6M16 2v6');
  svg.append(path);
  return svg;
}

/** What both pickers share: options, the panel, and either a popup or an inline mount. */
export class BasePicker {
  constructor(target, options) {
    this.options = { ...DEFAULTS, ...options };
    const { calendarType, mode, keyboardMode } = this.options;
    check('calendarType', calendarType, CALENDAR_TYPES);
    check('mode', mode, ['input', 'inline']);
    check('keyboardMode', keyboardMode, ['selection', 'calendar']);
    this.inline = mode === 'inline';
    if (this.inline && target instanceof HTMLInputElement) throw new TypeError("mode 'inline' needs a container element, not an input");

    this.target = target;
    this.isDisabled = disabledRule(this.options);
    this.abort = new AbortController();
    this.restore = [];
    this.system = calendarType.startsWith('english') ? 'AD' : 'BS';
    const language = this.options.buttonLanguage ?? (this.system === 'BS' ? 'nepali' : 'english');
    check('buttonLanguage', language, ['nepali', 'english']);
    this.buttonLanguage = language;
  }

  label(english, nepali) {
    return this.buttonLanguage === 'nepali' ? nepali : english;
  }

  createCalendar(extra) {
    const { calendarType, devanagari } = this.options;
    this.calendar = new Calendar({ calendarType, devanagari, isDisabled: this.isDisabled, ...extra });
    return this.calendar;
  }

  /** Builds the panel and puts it inline or behind the inputs. */
  mount({ title, children, inputs, onOpen }) {
    const { theme, panelClass, fontSize, closeOnScroll } = this.options;
    const classes = ['rb-dp-panel', this.inline && 'rb-dp-inline', theme === 'dark' && 'rb-dp-dark', panelClass];
    this.panel = h('div', { class: classes.filter(Boolean).join(' '), role: this.inline ? 'group' : 'dialog', 'aria-label': title }, children);
    if (fontSize) this.panel.style.fontSize = fontSize;

    if (this.inline) {
      this.popup = null;
      this.target.append(this.panel);
      onOpen();
      return;
    }
    const fields = this.#decorate(inputs);
    for (const input of inputs) {
      this.#setAttribute(input, 'autocomplete', 'off');
      this.#setAttribute(input, 'aria-haspopup', 'dialog');
      this.#setAttribute(input, 'aria-expanded', 'false');
    }
    this.popup = new Popup({ inputs, anchor: fields[0], panel: this.panel, closeOnScroll, onOpen });
  }

  /** Closes the popup after a choice; an inline panel stays. */
  done() {
    this.popup?.close({ restoreFocus: true });
  }

  destroy() {
    this.popup?.destroy();
    this.panel.remove();
    this.abort.abort();
    for (const undo of this.restore.reverse()) undo();
    this.restore = [];
  }

  #setAttribute(input, name, value) {
    const before = input.getAttribute(name);
    this.restore.push(() => (before === null ? input.removeAttribute(name) : input.setAttribute(name, before)));
    input.setAttribute(name, value);
  }

  /** Wraps the input(s) in a field with the calendar icon. */
  #decorate(inputs) {
    const { icon, iconClass, iconTemplate, className } = this.options;
    // Two adjacent inputs share one field; inputs placed apart keep their places.
    const groups = inputs.length === 2 && inputs[0].nextElementSibling === inputs[1] ? [inputs] : inputs.map((i) => [i]);

    return groups.map((group) => {
      const field = h('span', { class: ['rb-dp-field', group.length > 1 && 'rb-dp-range-field', className].filter(Boolean).join(' ') });
      group[0].before(field);
      group.forEach((input, i) => field.append(...(i ? [h('span', { class: 'rb-dp-separator' }, '→'), input] : [input])));
      if (icon) {
        const content = iconTemplate ? iconTemplate() : iconClass ? h('i', { class: iconClass }) : calendarIcon();
        const holder = h('span', { class: 'rb-dp-icon', 'aria-hidden': 'true' }, content);
        holder.addEventListener('mousedown', (e) => e.preventDefault());
        holder.addEventListener('click', () => {
          group[0].focus();
          this.popup.open();
        });
        field.append(holder);
      }
      this.restore.push(() => field.replaceWith(...group));
      return field;
    });
  }
}

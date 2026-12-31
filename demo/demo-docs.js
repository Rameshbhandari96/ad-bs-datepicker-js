// Content of the guide page. Update this when options change.
window.DEMO = (() => {
  const example = (title, description, lines = [], { range = false, width = 250 } = {}) => ({
    title,
    description,
    width: range ? 360 : width,
    range,
    tag: range ? 'Range' : lines.some((l) => l.startsWith('time:')) ? 'Date & time' : 'Date',
    code: `new ${range ? 'DateRangePicker' : 'DatePicker'}(input, {\n${[...(range ? ['endInput'] : []), ...lines].map((l) => `  ${l},`).join('\n')}\n})`,
  });
  const range = (title, description, lines) => example(title, description, lines, { range: true });
  const type = (name) => `calendarType: '${name}'`;
  const [nepali, english, enNe, neEn] = ['nepali', 'english', 'english-nepali', 'nepali-english'].map(type);
  const dark = "theme: 'dark'";

  const features = [
    ['BS and AD calendars', ['Nepali, English or both together', 'Convert BS to AD and AD to BS', 'Devanagari digits']],
    ['Date and time', ['12 or 24-hour clock', 'Optional seconds', 'Arrow keys change values']],
    ['Date ranges', ['One to three months', 'Preset filters', 'Type start and end dates']],
    ['Input and keyboard', ['Typed input with date segments', 'Selection or calendar keys', 'Input or inline display']],
    ['Rules and formats', ['Disable past or future dates', 'Your own disable rule', 'Six date formats']],
    ['Theming', ['Light and dark themes', 'CSS variables and classes', 'Custom icons']],
  ];

  const examples = [
    example('Nepali, dark', 'BS calendar with a preset date.', [dark, nepali, "value: '2025-12-30'"]),
    example('Nepali, light', 'BS calendar with a custom icon class.', [nepali, "iconClass: 'demo-dot'"]),
    example('Nepali, English buttons', 'Devanagari calendar with Clear and Today in English.', [nepali, 'devanagari: true', "buttonLanguage: 'english'"]),
    example('English, dark', 'AD calendar with a preset date.', [dark, english, "value: '2023-01-01'"]),
    example('English, light', 'AD calendar in MM/dd/yyyy format.', [english, "format: 'MM/dd/yyyy'"]),
    example('English + Nepali, dark', 'AD dates with BS dates below.', [dark, enNe]),
    example('English + Nepali, light', 'AD dates with BS dates below.', [enNe]),
    example('Nepali + English, dark', 'BS dates with AD dates below.', [dark, neEn]),
    example('Nepali + English, light', 'BS dates with AD dates below.', [neEn]),
    example('Disable future dates', 'Only today and earlier can be picked.', [dark, english, "disable: 'future'"]),
    example('Disable past dates', 'Only today and later can be picked.', [nepali, "disable: 'past'"]),
    example('Disable Saturdays', 'Any rule you can write as a function.', [nepali, 'disable: (iso) => new Date(iso).getUTCDay() === 6']),
    example('Date and time, 12-hour', 'Shown in Devanagari digits.', [nepali, 'devanagari: true', "time: { format: '12' }"], { width: 300 }),
    example('Date and time, 24-hour', 'With seconds.', [dark, nepali, "time: { format: '24', seconds: true }"], { width: 300 }),
    example('Date and time, dark', '12-hour clock with AM/PM.', [dark, nepali, "time: { format: '12' }"], { width: 300 }),
    example('Date and time, light', '24-hour clock.', [nepali, "time: { format: '24' }"], { width: 300 }),
    range('Nepali range', 'Two months. Pick or type both dates.', [nepali]),
    range('English range', 'Two months. Pick or type both dates.', [english]),
    range('English + Nepali range', 'AD dates with BS dates below.', [enNe]),
    range('Nepali + English range', 'BS dates with AD dates below.', [neEn]),
    range('Three month range', 'Up to three months side by side.', [neEn, 'numberOfMonths: 3']),
    range('Range with presets', 'Today, last 7 days, last 30 days and this month.',
      [dark, nepali, 'showRangeFilter: true', "value: { start: '2025-12-16', end: '2025-12-30' }"]),
    example('Custom format', 'Date shown as dd.MM.yyyy.', [english, "format: 'dd.MM.yyyy'"]),
    example('Month names', 'Month-name formats are picked, not typed.', [nepali, "format: 'dd MMM yyyy'"]),
    example('Custom icon', 'Return any element from iconTemplate.',
      [english, "iconTemplate: () => Object.assign(document.createElement('span'), { textContent: '📅' })"]),
    example('Custom styles', 'CSS variables on your own classes.', [nepali, "className: 'brand-theme'", "panelClass: 'brand-theme-popup'"]),
    {
      title: 'Number to words', tag: 'Utility', description: 'Lakh and crore or million, in English or Devanagari, with rupees and paisa.', static: true,
      code: "import { numberToWords } from './src/index.js';\n\nnumberToWords(12500000);\n// 'one crore twenty-five lakh'\n\nnumberToWords('1250.50', { language: 'nepali', currency: true });\n// 'एक हजार दुई सय पचास रुपैयाँ पचास पैसा'",
    },
    {
      title: 'AD to BS', tag: 'Utility', description: 'Convert an English date to Nepali.', convert: 'adToBs',
      code: "adToBs('2026-05-16')",
    },
    {
      title: 'BS to AD', tag: 'Utility', description: 'Convert a Nepali date to English.', convert: 'bsToAd',
      code: "bsToAd({ year: 2083, month: 2, day: 2 })",
    },
  ];

  const head = ['Option', 'Type', 'Default', 'Description'];
  const api = [
    {
      title: 'Common options', note: 'Second argument of DatePicker and DateRangePicker.', head,
      rows: [
        ['calendarType', "'nepali' | 'english' | 'nepali-english' | 'english-nepali'", "'nepali-english'", 'Calendar used, and whether the other date is shown.'],
        ['mode', "'input' | 'inline'", "'input'", 'Popup on an input, or a calendar inside a container element.'],
        ['keyboardMode', "'selection' | 'calendar'", "'selection'", 'Arrow keys step the date part under the cursor, or move around the calendar.'],
        ['format', 'string', "'yyyy-MM-dd'", 'yyyy-MM-dd, yyyy/MM/dd, dd.MM.yyyy, MM/dd/yyyy, yyyy MMM dd or dd MMM yyyy.'],
        ['devanagari', 'boolean', 'false', 'Devanagari digits and Nepali names on a Nepali calendar.'],
        ['buttonLanguage', "'nepali' | 'english'", 'calendar', 'Language of the Clear, Today and other footer and preset buttons. Nepali on a Nepali calendar by default.'],
        ['value', 'string | { start, end }', 'none', 'Preset AD date as yyyy-MM-dd. An object for ranges.'],
        ['min, max', 'string', 'none', 'Earliest and latest AD date that can be picked.'],
        ['disable', "'past' | 'future' | (iso) => boolean", 'none', 'Blocks dates.'],
        ['theme', "'light' | 'dark'", "'light'", 'Panel colours.'],
        ['closeOnScroll', 'boolean', 'true', 'Close the popup when the input scrolls out of view.'],
        ['icon', 'boolean', 'true', 'Show the calendar icon.'],
        ['iconClass', 'string', 'none', 'Class of an icon-font element.'],
        ['iconTemplate', '() => Node', 'none', 'Builds your own icon.'],
        ['className', 'string', 'none', 'Class on the input field.'],
        ['panelClass', 'string', 'none', 'Class on the calendar panel.'],
        ['fontSize', 'string', 'none', 'Panel font size.'],
        ['onChange', '(value) => void', 'none', 'Called on user changes. null when cleared.'],
      ],
    },
    {
      title: 'DatePicker only', note: '', head,
      rows: [['time', 'false | { format, seconds }', 'false', "Adds a time picker. format is '12' or '24'."]],
    },
    {
      title: 'DateRangePicker only', note: '', head,
      rows: [
        ['endInput', 'HTMLInputElement', 'none', 'Second input. With it both dates can be typed.'],
        ['numberOfMonths', '1 | 2 | 3', '2', 'Months shown side by side.'],
        ['showRangeFilter', 'boolean', 'false', 'Preset buttons.'],
      ],
    },
    {
      title: 'Methods', note: 'Available on both pickers.', head: ['Method', 'Returns', '', 'Description'],
      rows: [
        ['getValue()', 'object | null', '', 'DatePicker: { ad, bs, time, text }. DateRangePicker: { ad: { start, end }, bs: { start, end }, text }.'],
        ['setValue(value)', 'void', '', 'Sets an AD date (or { start, end }) without calling onChange.'],
        ['destroy()', 'void', '', 'Removes the panel and listeners, and restores the inputs.'],
      ],
    },
    {
      title: 'Conversion functions', note: 'Work without a picker. Import them, or use RbDatepicker.* with a script tag.', head: ['Function', 'Returns', '', 'Description'],
      rows: [
        ['adToBs(date)', '{ year, month, day }', '', "Takes an AD date as 'yyyy-MM-dd'. Throws if it is invalid or out of range."],
        ['bsToAd({ year, month, day })', 'string', '', "AD date as 'yyyy-MM-dd'. Throws if the BS date does not exist."],
        ['numberToWords(value, options)', 'string', '', 'value is a number, BigInt or string, up to 19 digits. Options are below.'],
      ],
    },
    {
      title: 'numberToWords options', note: 'Second argument of numberToWords.', head,
      rows: [
        ['system', "'nepali' | 'international'", "'nepali'", 'Lakh, crore and arab, or million and billion.'],
        ['language', "'english' | 'nepali'", "'english'", 'Language of the words. nepali is Devanagari.'],
        ['currency', 'boolean', 'false', 'Rupees and paisa, rounded to two decimals. Without it, decimals throw.'],
        ['only', 'boolean', 'false', 'With currency, ends with "only" or "मात्र".'],
      ],
    },
  ];

  return { features, examples, api };
})();

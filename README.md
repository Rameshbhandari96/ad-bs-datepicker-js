# @rameshbhandari/ad-bs-datepicker-js

Framework-free Nepali (BS) and English (AD) date, datetime and date range picker. No dependencies, no build step, TypeScript types included.

```bash
npm start       # guide page at http://localhost:5173
npm test        # conversion, grid and format tests
npm run build   # rebuild dist/ after changing src/ or the version
```

The guide page (`demo/index.html`) also opens by double-click.

## Install

```bash
npm install @rameshbhandari/ad-bs-datepicker-js
```

Or load it from jsDelivr with a plain script tag:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@rameshbhandari/ad-bs-datepicker-js@0.1.0/src/themes/default.css">
<input id="date">
<script src="https://cdn.jsdelivr.net/npm/@rameshbhandari/ad-bs-datepicker-js@0.1.0/dist/ad-bs-datepicker-js.min.js"></script>
<script>
  new RbDatepicker.DatePicker(document.querySelector("#date"), { calendarType: "nepali" });
</script>
```

## Use

```js
import { DatePicker, DateRangePicker } from '@rameshbhandari/ad-bs-datepicker-js';

const picker = new DatePicker(document.querySelector('#date'), {
  calendarType: 'nepali',      // 'english', 'nepali-english' (default), 'english-nepali'
  onChange: (value) => console.log(value), // { ad, bs, time, text } or null
});
picker.setValue('2024-04-13'); // always an AD date; does not call onChange
picker.destroy();
```

Include `@rameshbhandari/ad-bs-datepicker-js/themes/default.css` (and `dark.css` for `theme: 'dark'`).

| Option | Default | Notes |
| --- | --- | --- |
| `calendarType` | `'nepali-english'` | `nepali`, `english`, `nepali-english`, `english-nepali` |
| `mode` | `'input'` | `'inline'` takes a container element instead of an input |
| `keyboardMode` | `'selection'` | or `'calendar'` |
| `format` | `'yyyy-MM-dd'` | see `FORMATS`; month-name formats cannot be typed |
| `devanagari` | `false` | Devanagari digits and Nepali names |
| `buttonLanguage` | follows calendar | `'nepali'` (खाली, आज) or `'english'` (Clear, Today) |
| `value` | none | AD date; `{ start, end }` for ranges |
| `min`, `max` | none | AD dates |
| `disable` | none | `'past'`, `'future'` or `(adDate) => boolean` |
| `time` | `false` | `{ format: '12' \| '24', seconds }`; DatePicker only |
| `endInput` | none | second range input, so both dates can be typed |
| `numberOfMonths` | `2` | 1 to 3; DateRangePicker only |
| `showRangeFilter` | `false` | preset buttons; DateRangePicker only |
| `theme` | `'light'` | or `'dark'` |
| `closeOnScroll` | `true` | close when the input scrolls out of view |
| `icon`, `iconClass`, `iconTemplate` | default icon | `iconTemplate` is `() => Node` |
| `className`, `panelClass`, `fontSize` | none | styling hooks |
| `onChange` | none | user changes only |

## Forms: `name` and `id`

Set `name` and `id` on your own `<input>`. The picker keeps them, so there are no options for them.

A form submits the text shown in the input, which on a Nepali calendar is the BS date. To send the AD date, copy it into a hidden field:

```html
<form>
  <input id="dob" name="dob_display">
  <input type="hidden" id="dob_ad" name="dob">
  <button>Save</button>
</form>
```

```js
import { DatePicker } from '@rameshbhandari/ad-bs-datepicker-js';

new DatePicker(document.querySelector('#dob'), {
  calendarType: 'nepali',
  onChange: (value) => { document.querySelector('#dob_ad').value = value?.ad ?? ''; },
});
```

`onChange` runs only for user changes, so if you pass `value` or call `setValue`, set the hidden field yourself.

For a range, give each input its own `name` and pass the second one as `endInput`. With a single input, both dates are submitted as one `start – end` string.

## Numbers in words

```js
import { numberToWords } from '@rameshbhandari/ad-bs-datepicker-js';

numberToWords(12500000);                              // 'one crore twenty-five lakh'
numberToWords(12500000, { language: 'nepali' });      // 'एक करोड पच्चीस लाख'
numberToWords(12500000, { system: 'international' }); // 'twelve million five hundred thousand'
numberToWords('1250.50', { language: 'nepali', currency: true, only: true });
// 'एक हजार दुई सय पचास रुपैयाँ पचास पैसा मात्र'
```

| Option | Default | Notes |
| --- | --- | --- |
| `system` | `'nepali'` | lakh, crore, arab, kharab; or `'international'` (million, billion) |
| `language` | `'english'` | or `'nepali'` (Devanagari) |
| `currency` | `false` | रुपैयाँ and पैसा, rounded to two decimals |
| `only` | `false` | with `currency`, ends with "only" / "मात्र" |

It takes a number, BigInt or string (commas and Devanagari digits are fine), up to 19 digits. Pass very large amounts and exact decimals as strings. Decimals without `currency` throw.

## Keyboard

- Input, `selection` mode: `↑`/`↓` step the year, month or day under the caret.
- Input, `calendar` mode: arrows and `PageUp`/`PageDown` move a highlight, `Enter` picks it.
- Both: `Alt+↓` moves focus into the calendar; `Enter` applies typed text; `Esc` closes.
- Calendar: arrows move by day or week, `Home`/`End` to the week edges, `PageUp`/`PageDown` by month (with `Shift`, by year), `Enter` picks.

## Limits

- Supported range is BS 1970–2100, set by `src/core/calendar-data.js`. Future years in that table are projections: check them against an official patro.
- A date range may span disabled days; only its two ends must be enabled.

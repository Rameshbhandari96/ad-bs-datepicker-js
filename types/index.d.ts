export type CalendarType = 'nepali' | 'english' | 'nepali-english' | 'english-nepali';
export type DateFormat = 'yyyy-MM-dd' | 'yyyy/MM/dd' | 'dd.MM.yyyy' | 'MM/dd/yyyy' | 'yyyy MMM dd' | 'dd MMM yyyy';

export interface DateParts {
  year: number;
  /** 1 to 12 */
  month: number;
  day: number;
}

export interface TimeParts {
  /** 0 to 23 */
  hour: number;
  minute: number;
  second: number;
}

export interface TimeOptions {
  format?: '12' | '24';
  seconds?: boolean;
}

export interface BaseOptions {
  calendarType?: CalendarType;
  /** 'inline' takes a container element instead of an input. */
  mode?: 'input' | 'inline';
  keyboardMode?: 'selection' | 'calendar';
  format?: DateFormat;
  devanagari?: boolean;
  buttonLanguage?: 'nepali' | 'english' | null;
  /** AD 'yyyy-MM-dd' */
  min?: string;
  /** AD 'yyyy-MM-dd' */
  max?: string;
  disable?: 'past' | 'future' | ((adDate: string) => boolean);
  theme?: 'light' | 'dark';
  closeOnScroll?: boolean;
  icon?: boolean;
  iconClass?: string;
  iconTemplate?: () => Node;
  className?: string;
  panelClass?: string;
  fontSize?: string;
}

export interface DateValue {
  ad: string;
  bs: string;
  /** 24-hour 'HH:mm:ss', or null without the time option */
  time: string | null;
  text: string;
}

export interface DatePickerOptions extends BaseOptions {
  /** AD 'yyyy-MM-dd' */
  value?: string;
  time?: boolean | TimeOptions;
  /** User changes only. */
  onChange?: (value: DateValue | null) => void;
}

export class DatePicker {
  constructor(target: HTMLElement, options?: DatePickerOptions);
  /** Sets the value from code. Does not call onChange. */
  setValue(adDate: string | null, time?: TimeParts | null): void;
  getValue(): DateValue | null;
  destroy(): void;
}

export interface DateRange {
  start: string | null;
  end: string | null;
}

export interface DateRangeValue {
  ad: DateRange;
  bs: DateRange;
  text: string;
}

export interface DateRangePickerOptions extends BaseOptions {
  value?: Partial<DateRange>;
  /** Second input, so both dates can be typed. */
  endInput?: HTMLInputElement;
  /** 1 to 3 */
  numberOfMonths?: number;
  showRangeFilter?: boolean;
  /** User changes only. */
  onChange?: (value: DateRangeValue | null) => void;
}

export class DateRangePicker {
  constructor(target: HTMLElement, options?: DateRangePickerOptions);
  /** Sets the range from code. Does not call onChange. */
  setValue(range: Partial<DateRange> | null): void;
  getValue(): DateRangeValue | null;
  destroy(): void;
}

export interface CalendarOptions {
  calendarType?: CalendarType;
  devanagari?: boolean;
  /** 1 to 3 */
  months?: number;
  isDisabled?: (adDate: string) => boolean;
  /** CSS classes for a day */
  classes?: (adDate: string) => string[];
  onPick?: (adDate: string) => void;
  onHover?: (adDate: string | null) => void;
}

/** The month grids without an input or popup. Append `el` to the page. */
export class Calendar {
  constructor(options: CalendarOptions);
  readonly el: HTMLDivElement;
  show(adDate: string, endAdDate?: string | null): void;
  focus(): void;
  render(): void;
  /** Refreshes selection styling without rebuilding the grids. */
  paint(): void;
}

export const CALENDAR_TYPES: CalendarType[];
export const FORMATS: DateFormat[];
export const MIN_ISO: string;
export const MAX_ISO: string;
export const MIN_BS_YEAR: number;
export const MAX_BS_YEAR: number;

/** Throws RangeError outside the supported range. */
export function adToBs(adDate: string): DateParts;
/** Throws RangeError for a date that does not exist. */
export function bsToAd(date: DateParts): string;
export function todayIso(now?: Date): string;

export function formatDate(date: DateParts, pattern: DateFormat, options?: { mode?: 'AD' | 'BS'; devanagari?: boolean }): string;
/** Does not check that the date exists. */
export function parseDate(text: string, pattern: DateFormat): DateParts | null;
export function formatTime(time: TimeParts, options?: TimeOptions): string;
export function parseTime(text: string): TimeParts | null;
export function toNepaliDigits(text: string | number): string;

export interface NumberToWordsOptions {
  system?: 'nepali' | 'international';
  language?: 'english' | 'nepali';
  currency?: boolean;
  only?: boolean;
}

export function numberToWords(value: number | string | bigint, options?: NumberToWordsOptions): string;

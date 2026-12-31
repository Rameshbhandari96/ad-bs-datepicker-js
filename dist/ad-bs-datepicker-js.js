/*! @rameshbhandari/ad-bs-datepicker-js v0.1.0 | (c) Ramesh Bhandari | MIT */
var RbDatepicker = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    CALENDAR_TYPES: () => CALENDAR_TYPES,
    Calendar: () => Calendar,
    DatePicker: () => DatePicker,
    DateRangePicker: () => DateRangePicker,
    FORMATS: () => FORMATS,
    MAX_BS_YEAR: () => MAX_BS_YEAR,
    MAX_ISO: () => MAX_ISO,
    MIN_BS_YEAR: () => MIN_BS_YEAR,
    MIN_ISO: () => MIN_ISO,
    adToBs: () => adToBs,
    bsToAd: () => bsToAd,
    formatDate: () => formatDate,
    formatTime: () => formatTime,
    numberToWords: () => numberToWords,
    parseDate: () => parseDate,
    parseTime: () => parseTime,
    toNepaliDigits: () => toNepaliDigits,
    todayIso: () => todayIso
  });

  // src/ui/dom.js
  function h(tag, props = {}, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (value === null || value === void 0 || value === false) continue;
      if (key === "class") el.className = value;
      else el.setAttribute(key, value === true ? "" : value);
    }
    el.append(...children.flat().filter((c) => c !== null && c !== void 0 && c !== false));
    return el;
  }
  var button = (props, ...children) => h("button", { type: "button", ...props }, ...children);

  // src/core/calendar-data.js
  var BS_MONTH_DAYS = {
    1970: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    1971: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
    1972: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    1973: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    1974: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    1975: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    1976: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    1977: [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
    1978: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    1979: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    1980: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    1981: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    1982: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    1983: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    1984: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    1985: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    1986: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    1987: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    1988: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    1989: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    1990: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    1991: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    1992: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    1993: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    1994: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    1995: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    1996: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    1997: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    1998: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    1999: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2e3: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2001: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2002: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2003: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2004: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2005: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2006: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2007: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2008: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
    2009: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2010: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2011: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2012: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    2013: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2014: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2015: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2016: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    2017: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2018: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2019: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2020: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2021: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2022: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2023: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2024: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2025: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2026: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2027: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2028: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2029: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
    2030: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2031: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2032: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2033: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2034: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2035: [30, 32, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
    2036: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2037: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2038: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2039: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    2040: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2041: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2042: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2043: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    2044: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2045: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2046: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2047: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2048: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2049: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2050: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2051: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2052: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2053: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2054: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2055: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2056: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
    2057: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2058: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2059: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2060: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2061: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2062: [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
    2063: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2064: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2065: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2066: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
    2067: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2068: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2069: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2070: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    2071: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2072: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2073: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2074: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2075: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2076: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2077: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2078: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2081: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2083: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2084: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
    2085: [31, 32, 31, 32, 30, 31, 30, 30, 29, 30, 30, 30],
    2086: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    2087: [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
    2088: [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30],
    2089: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    2090: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    2091: [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
    2092: [30, 31, 32, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    2093: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    2094: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
    2095: [31, 31, 32, 31, 31, 31, 30, 29, 30, 30, 30, 30],
    2096: [30, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2097: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    2098: [31, 31, 32, 31, 31, 31, 29, 30, 29, 30, 29, 31],
    2099: [31, 31, 32, 31, 31, 31, 30, 29, 29, 30, 30, 30],
    2100: [31, 32, 31, 32, 30, 31, 30, 29, 30, 29, 30, 30]
  };

  // src/core/converter.js
  var DAY = 864e5;
  var ANCHOR = Date.UTC(2023, 3, 14);
  var ANCHOR_YEAR = 2080;
  var sum = (list) => list.reduce((a, b) => a + b, 0);
  var years = Object.keys(BS_MONTH_DAYS).map(Number);
  var MIN_BS_YEAR = Math.min(...years);
  var MAX_BS_YEAR = Math.max(...years);
  function daysInBsMonth(year, month) {
    const days = BS_MONTH_DAYS[year]?.[month - 1];
    if (!days) throw new RangeError(`No BS calendar data for ${year}-${month}`);
    return days;
  }
  var daysInAdMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();
  var toIso = (time) => new Date(time).toISOString().slice(0, 10);
  function fromIso(iso) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? "");
    if (!match) return null;
    const [year, month, day] = match.slice(1).map(Number);
    if (month < 1 || month > 12 || day < 1 || day > daysInAdMonth(year, month)) return null;
    return { year, month, day };
  }
  var isoTime = (iso) => Date.parse(`${iso}T00:00:00Z`);
  var addDays = (iso, n) => toIso(isoTime(iso) + n * DAY);
  var weekday = (iso) => new Date(isoTime(iso)).getUTCDay();
  function bsToAd({ year, month, day }) {
    const length = daysInBsMonth(year, month);
    if (!Number.isInteger(day) || day < 1 || day > length) {
      throw new RangeError(`Invalid BS date ${year}-${month}-${day}`);
    }
    let n = day - 1 + sum(BS_MONTH_DAYS[year].slice(0, month - 1));
    for (let y = ANCHOR_YEAR; y < year; y++) n += sum(BS_MONTH_DAYS[y]);
    for (let y = year; y < ANCHOR_YEAR; y++) n -= sum(BS_MONTH_DAYS[y]);
    return toIso(ANCHOR + n * DAY);
  }
  var MIN_ISO = bsToAd({ year: MIN_BS_YEAR, month: 1, day: 1 });
  var MAX_ISO = bsToAd({ year: MAX_BS_YEAR, month: 12, day: daysInBsMonth(MAX_BS_YEAR, 12) });
  var inRange = (iso) => iso >= MIN_ISO && iso <= MAX_ISO;
  function adToBs(iso) {
    if (!fromIso(iso) || !inRange(iso)) throw new RangeError(`AD date out of range: ${iso}`);
    let n = (isoTime(iso) - ANCHOR) / DAY;
    let year = ANCHOR_YEAR;
    while (n < 0) n += sum(BS_MONTH_DAYS[--year]);
    while (n >= sum(BS_MONTH_DAYS[year])) n -= sum(BS_MONTH_DAYS[year++]);
    let month = 0;
    while (n >= BS_MONTH_DAYS[year][month]) n -= BS_MONTH_DAYS[year][month++];
    return { year, month: month + 1, day: n + 1 };
  }
  function todayIso(now = /* @__PURE__ */ new Date()) {
    return toIso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  }

  // src/core/calendar.js
  var pad = (n) => String(n).padStart(2, "0");
  var toParts = (iso, mode) => mode === "BS" ? adToBs(iso) : fromIso(iso);
  var monthLength = (year, month, mode) => mode === "BS" ? daysInBsMonth(year, month) : daysInAdMonth(year, month);
  function fromParts({ year, month, day }, mode) {
    if (!(month >= 1 && month <= 12 && day >= 1)) return null;
    if (mode === "BS") {
      if (year < MIN_BS_YEAR || year > MAX_BS_YEAR || day > daysInBsMonth(year, month)) return null;
      return bsToAd({ year, month, day });
    }
    const iso = `${year}-${pad(month)}-${pad(day)}`;
    return fromIso(iso) && inRange(iso) ? iso : null;
  }
  var yearBounds = (mode) => mode === "BS" ? [MIN_BS_YEAR, MAX_BS_YEAR] : [fromIso(MIN_ISO).year, fromIso(MAX_ISO).year];
  function shiftMonth({ year, month }, by) {
    const index = year * 12 + month - 1 + by;
    return { year: Math.floor(index / 12), month: index % 12 + 1 };
  }
  function addMonths(iso, by, mode) {
    const parts = toParts(iso, mode);
    const next = shiftMonth(parts, by);
    const [min, max] = yearBounds(mode);
    if (next.year < min) return MIN_ISO;
    if (next.year > max) return MAX_ISO;
    const day = Math.min(parts.day, monthLength(next.year, next.month, mode));
    return fromParts({ ...next, day }, mode) ?? (by < 0 ? MIN_ISO : MAX_ISO);
  }

  // src/core/grid.js
  function buildMonth(year, month, mode) {
    const length = monthLength(year, month, mode);
    const first = mode === "BS" ? fromParts({ year, month, day: 1 }, "BS") : toIso(Date.UTC(year, month - 1, 1));
    const cells = Array(weekday(first)).fill(null);
    for (let day = 1; day <= length; day++) {
      const iso = fromParts({ year, month, day }, mode);
      const other = iso && inRange(iso) ? mode === "BS" ? fromIso(iso) : adToBs(iso) : null;
      cells.push({ iso, day, altDay: other?.day ?? null });
    }
    while (cells.length % 7) cells.push(null);
    return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
  }

  // src/core/names.js
  var WEEKDAYS = {
    AD: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    BS: ["आइत", "सोम", "मंगल", "बुध", "बिही", "शुक्र", "शनि"]
  };
  var AD_MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  var BS_MONTHS = [
    "Baishakh",
    "Jestha",
    "Ashadh",
    "Shrawan",
    "Bhadra",
    "Ashwin",
    "Kartik",
    "Mangsir",
    "Poush",
    "Magh",
    "Falgun",
    "Chaitra"
  ];
  var BS_MONTHS_NE = [
    "बैशाख",
    "जेठ",
    "असार",
    "श्रावण",
    "भदौ",
    "आश्विन",
    "कार्तिक",
    "मंसिर",
    "पुष",
    "माघ",
    "फाल्गुण",
    "चैत्र"
  ];
  function monthName(month, mode, devanagari = false) {
    if (mode === "AD") return AD_MONTHS[month - 1];
    return (devanagari ? BS_MONTHS_NE : BS_MONTHS)[month - 1];
  }

  // src/core/format.js
  var FORMATS = ["yyyy-MM-dd", "yyyy/MM/dd", "dd.MM.yyyy", "MM/dd/yyyy", "yyyy MMM dd", "dd MMM yyyy"];
  var pad2 = (n, size = 2) => String(n).padStart(size, "0");
  var toNepaliDigits = (text) => String(text).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);
  var toAsciiDigits = (text) => String(text).replace(/[०-९]/g, (d) => "०१२३४५६७८९".indexOf(d));
  var isTypable = (pattern) => !pattern.includes("MMM");
  function formatDate({ year, month, day }, pattern, { mode = "AD", devanagari = false } = {}) {
    const tokens = { yyyy: pad2(year, 4), MMM: monthName(month, mode, devanagari), MM: pad2(month), dd: pad2(day) };
    const text = pattern.replace(/yyyy|MMM|MM|dd/g, (t) => tokens[t]);
    return devanagari ? toNepaliDigits(text) : text;
  }
  function segments(pattern) {
    return [...pattern.matchAll(/yyyy|MM|dd/g)].map((m) => ({
      key: { yyyy: "year", MM: "month", dd: "day" }[m[0]],
      start: m.index,
      end: m.index + m[0].length
    }));
  }
  function parseDate(text, pattern) {
    if (!isTypable(pattern)) return null;
    const order = segments(pattern);
    const numbers = toAsciiDigits(text).trim().split(/[^0-9]+/);
    if (numbers.length !== 3 || numbers.some((n) => !n)) return null;
    const parts = {};
    for (let i = 0; i < 3; i++) {
      const { key } = order[i];
      if (key === "year" ? numbers[i].length !== 4 : numbers[i].length > 2) return null;
      parts[key] = Number(numbers[i]);
    }
    return parts;
  }
  function maskDate(text, pattern) {
    const digits = toAsciiDigits(text).replace(/\D/g, "");
    let out = "";
    let used = 0;
    for (const char of pattern) {
      if (used >= digits.length) break;
      out += /[yMd]/.test(char) ? digits[used++] : char;
    }
    return out;
  }
  function formatTime({ hour, minute, second }, { format = "12", seconds = false } = {}) {
    const tail = `${pad2(minute)}${seconds ? `:${pad2(second)}` : ""}`;
    if (format === "24") return `${pad2(hour)}:${tail}`;
    return `${pad2(hour % 12 || 12)}:${tail} ${hour >= 12 ? "PM" : "AM"}`;
  }
  function parseTime(text) {
    const match = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?\s*([AP]M)?$/i.exec(toAsciiDigits(text).trim());
    if (!match) return null;
    let hour = Number(match[1]);
    const minute = Number(match[2]);
    const second = Number(match[3] ?? 0);
    const period = match[4]?.toUpperCase();
    if (period) {
      if (hour < 1 || hour > 12) return null;
      hour = hour % 12 + (period === "PM" ? 12 : 0);
    }
    return hour < 24 && minute < 60 && second < 60 ? { hour, minute, second } : null;
  }

  // src/ui/calendar.js
  var CALENDAR_TYPES = ["nepali", "english", "nepali-english", "english-nepali"];
  var MOVE_KEYS = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"];
  var indexOf = ({ year, month }) => year * 12 + month - 1;
  var Calendar = class {
    constructor({ calendarType = "nepali-english", devanagari = false, months = 1, isDisabled = () => false, classes = () => [], onPick, onHover }) {
      Object.assign(this, { devanagari, isDisabled, classes, onPick, onHover });
      this.system = calendarType.startsWith("english") ? "AD" : "BS";
      this.dual = calendarType.includes("-");
      this.count = Math.min(Math.max(Math.trunc(months) || 1, 1), 3);
      this.picking = null;
      this.activeIso = null;
      this.el = h("div", { class: "rb-dp-calendar" });
      this.el.addEventListener("click", (e) => this.#onClick(e));
      this.el.addEventListener("keydown", (e) => this.#onKey(e));
      this.el.addEventListener("mouseover", (e) => {
        const iso = e.target.closest("[data-iso]")?.dataset.iso;
        if (iso) this.onHover?.(iso);
      });
      this.el.addEventListener("mouseleave", () => this.onHover?.(null));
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
      const list = this.el.querySelector(".rb-dp-years");
      if (list) {
        requestAnimationFrame(() => list.scrollTop = list.querySelector(".rb-dp-selected").offsetTop - list.clientHeight / 2);
      }
      if (hadFocus) {
        const same = last.action && last.action !== "pick" && this.el.querySelector(`[data-action="${last.action}"][data-index="${last.index}"]:not(:disabled)`);
        (same || this.el.querySelector('[tabindex="0"]') || this.el.querySelector("button"))?.focus();
      }
    }
    /** Refreshes selection and range styling without rebuilding the grids. */
    paint() {
      for (const cell of this.el.querySelectorAll("[data-iso]")) this.#decorate(cell);
    }
    /** Arrow keys and Enter pressed in a text input ('calendar' keyboard mode). */
    handleInputKey(event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return false;
      if (event.key === "Enter") {
        const iso = this.activeIso;
        if (!iso || !this.#cell(iso)) return false;
        event.preventDefault();
        if (!this.isDisabled(iso)) this.onPick?.(iso);
        return true;
      }
      if (!MOVE_KEYS.includes(event.key) || event.key === "Home" || event.key === "End") return false;
      event.preventDefault();
      const from = [this.activeIso, this.el.querySelector(".rb-dp-selected")?.dataset.iso, todayIso()].find((iso) => iso && this.#cell(iso)) ?? this.el.querySelector("[data-iso]")?.dataset.iso;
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
        i < this.views.length - 1 ? indexOf(this.views[i + 1]) - 1 : max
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
        PageDown: () => addMonths(iso, shift ? 12 : 1, this.system)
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
      return this.devanagari && this.system === "BS" ? toNepaliDigits(n) : String(n);
    }
    #name(month) {
      return monthName(month, this.system, this.devanagari);
    }
    #month(view, i) {
      const open = this.picking?.index === i ? this.picking.kind : "days";
      const body = open === "months" ? this.#monthList(view, i) : open === "years" ? this.#yearList(view, i) : this.#days(view);
      return h("div", { class: "rb-dp-month" }, this.#header(view, i), body);
    }
    #header(view, i) {
      const [min, max] = this.#bounds(i);
      const nav = (action, label, text, disabled) => button({ class: "rb-dp-nav", "data-action": action, "data-index": i, "aria-label": label, disabled }, text);
      return h(
        "div",
        { class: "rb-dp-header" },
        nav("prev", "Previous month", "←", indexOf(view) <= min),
        h(
          "div",
          { class: "rb-dp-title" },
          button({ "data-action": "months", "data-index": i }, this.#name(view.month)),
          button({ "data-action": "years", "data-index": i }, this.#number(view.year)),
          this.dual ? h("div", { class: "rb-dp-subtitle", "aria-live": "polite" }, this.#otherMonths(view)) : null
        ),
        nav("next", "Next month", "→", indexOf(view) >= max)
      );
    }
    /** The months of the other calendar that this month overlaps. */
    #otherMonths({ year, month }) {
      const ends = [1, monthLength(year, month, this.system)].map((day) => fromParts({ year, month, day }, this.system));
      if (ends.some((iso) => !iso || !inRange(iso))) return "";
      const other = this.system === "BS" ? "AD" : "BS";
      const [a, b] = ends.map((iso) => other === "AD" ? fromIso(iso) : adToBs(iso));
      const startYear = a.year === b.year ? "" : ` ${a.year}`;
      const name = (month2) => other === "AD" ? monthName(month2, other).slice(0, 3) : monthName(month2, other);
      return `${name(a.month)}${startYear} / ${name(b.month)} ${b.year}`;
    }
    #days(view) {
      const today = todayIso();
      const cell = (data) => {
        if (!data) return h("div", { role: "gridcell", class: "rb-dp-blank" });
        const alt = data.altDay === null ? "" : this.system === "AD" ? toNepaliDigits(data.altDay) : String(data.altDay);
        const el = button(
          {
            role: "gridcell",
            class: "rb-dp-day",
            "data-action": "pick",
            "data-iso": data.iso,
            tabindex: data.iso === this.focusIso ? "0" : "-1",
            "aria-label": `${data.day} ${monthName(view.month, this.system)} ${view.year}`,
            "aria-current": data.iso === today ? "date" : null
          },
          h("span", {}, this.#number(data.day)),
          this.dual ? h("small", { "aria-hidden": "true" }, alt) : null
        );
        this.#decorate(el);
        return el;
      };
      const names = WEEKDAYS[this.devanagari && this.system === "BS" ? "BS" : "AD"];
      return h(
        "div",
        { class: "rb-dp-grid", role: "grid" },
        h("div", { role: "row", class: "rb-dp-row" }, names.map((n) => h("div", { role: "columnheader", class: "rb-dp-weekday" }, n))),
        buildMonth(view.year, view.month, this.system).map((week) => h("div", { role: "row", class: "rb-dp-row" }, week.map(cell)))
      );
    }
    #decorate(cell) {
      const { iso } = cell.dataset;
      const disabled = !iso || !inRange(iso) || this.isDisabled(iso);
      const extra = disabled ? ["rb-dp-disabled"] : this.classes(iso);
      cell.className = ["rb-dp-day", iso === todayIso() && "rb-dp-today", iso === this.activeIso && "rb-dp-active", ...extra].filter(Boolean).join(" ");
      cell.setAttribute("aria-disabled", String(disabled));
      cell.setAttribute("aria-selected", String(extra.includes("rb-dp-selected")));
    }
    #choice(action, value, current, i, text, disabled) {
      return button({
        "data-action": action,
        "data-value": value,
        "data-index": i,
        class: value === current ? "rb-dp-selected" : null,
        tabindex: value === current ? "0" : null,
        disabled
      }, text);
    }
    #monthList(view, i) {
      const [min, max] = this.#bounds(i);
      return h("div", { class: "rb-dp-months" }, Array.from({ length: 12 }, (_, m) => {
        const index = indexOf({ year: view.year, month: m + 1 });
        return this.#choice("month", m + 1, view.month, i, this.#name(m + 1), index < min || index > max);
      }));
    }
    #yearList(view, i) {
      const [min, max] = this.#bounds(i);
      const from = Math.floor(min / 12);
      return h("div", { class: "rb-dp-years" }, Array.from({ length: Math.floor(max / 12) - from + 1 }, (_, n) => this.#choice("year", from + n, view.year, i, this.#number(from + n))));
    }
    #onClick(event) {
      const target = event.target.closest("[data-action]");
      if (!target || target.disabled) return;
      const { action, value, iso } = target.dataset;
      if (action === "pick") {
        if (target.getAttribute("aria-disabled") === "true") return;
        this.focusIso = iso;
        this.activeIso = null;
        this.onPick?.(iso);
        return;
      }
      const i = Number(target.dataset.index);
      const view = this.views[i];
      if (action === "months" || action === "years") {
        const same = this.picking?.index === i && this.picking.kind === action;
        this.picking = same ? null : { index: i, kind: action };
      } else {
        let next = shiftMonth(view, action === "next" ? 1 : -1);
        if (action === "month") next = { year: view.year, month: Number(value) };
        if (action === "year") {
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
  };

  // src/ui/popup.js
  var openPopup = null;
  var Popup = class {
    constructor({ inputs, anchor, panel, closeOnScroll = true, onOpen }) {
      Object.assign(this, { inputs, anchor, panel, closeOnScroll, onOpen });
      this.isOpen = false;
      this.abort = new AbortController();
      this.openAbort = null;
      this.lastInput = inputs[0];
      const { signal } = this.abort;
      for (const input of inputs) {
        input.addEventListener("focus", () => {
          this.lastInput = input;
          if (!this.skipFocus) this.open();
        }, { signal });
        input.addEventListener("click", () => this.open(), { signal });
        input.addEventListener("focusout", () => this.#onFocusOut(), { signal });
      }
      panel.addEventListener("focusout", () => this.#onFocusOut(), { signal });
      panel.addEventListener("mousedown", (e) => !e.target.closest("input") && e.preventDefault(), { signal });
      for (const el of [...inputs, panel]) {
        el.addEventListener("keydown", (e) => {
          if (e.key !== "Escape" || !this.isOpen) return;
          e.preventDefault();
          e.stopPropagation();
          this.close({ restoreFocus: true });
        }, { signal });
      }
    }
    open() {
      if (this.isOpen || this.inputs[0].disabled) return;
      openPopup?.close();
      openPopup = this;
      this.isOpen = true;
      this.onOpen?.();
      document.body.append(this.panel);
      this.position();
      this.openAbort = new AbortController();
      const { signal } = this.openAbort;
      document.addEventListener("pointerdown", (e) => {
        if (!this.#owns(e.target)) this.close();
      }, { signal, capture: true });
      window.addEventListener("resize", () => this.position(), { signal });
      window.addEventListener("scroll", (e) => {
        if (this.panel.contains(e.target)) return;
        const box = this.anchor.getBoundingClientRect();
        const gone = box.bottom < 0 || box.top > window.innerHeight || box.right < 0 || box.left > window.innerWidth;
        if (gone && this.closeOnScroll) this.close();
        else this.position();
      }, { signal, capture: true, passive: true });
      this.#expanded(true);
    }
    close({ restoreFocus = false } = {}) {
      if (!this.isOpen) return;
      this.isOpen = false;
      if (openPopup === this) openPopup = null;
      this.openAbort.abort();
      const hadFocus = this.panel.contains(document.activeElement);
      this.panel.remove();
      this.#expanded(false);
      if (restoreFocus && hadFocus) {
        this.skipFocus = true;
        this.lastInput.focus();
        this.skipFocus = false;
      }
    }
    position() {
      const anchor = this.anchor.getBoundingClientRect();
      this.panel.style.maxHeight = "";
      const { offsetWidth: width, offsetHeight: fullHeight } = this.panel;
      const viewWidth = document.documentElement.clientWidth;
      const below = window.innerHeight - anchor.bottom;
      const flip = below < fullHeight + 8 && anchor.top > below;
      let height = fullHeight;
      const room = (flip ? anchor.top : below) - 8;
      if (height > room) {
        height = Math.min(height, Math.max(room, 240));
        this.panel.style.maxHeight = `${height}px`;
      }
      const top = flip ? anchor.top - height - 4 : anchor.bottom + 4;
      const left = Math.max(4, Math.min(anchor.left, viewWidth - width - 4));
      this.panel.style.top = `${Math.max(4, Math.min(top, window.innerHeight - height - 4))}px`;
      this.panel.style.left = `${left}px`;
    }
    destroy() {
      this.close();
      this.abort.abort();
    }
    #expanded(value) {
      for (const input of this.inputs) input.setAttribute("aria-expanded", String(value));
    }
    #owns(node) {
      return this.inputs.includes(node) || this.anchor.contains(node) || this.panel.contains(node);
    }
    #onFocusOut() {
      setTimeout(() => {
        if (this.isOpen && !this.#owns(document.activeElement)) this.close();
      });
    }
  };

  // src/ui/base.js
  var DEFAULTS = {
    calendarType: "nepali-english",
    mode: "input",
    keyboardMode: "selection",
    format: "yyyy-MM-dd",
    devanagari: false,
    theme: "light",
    closeOnScroll: true,
    icon: true,
    buttonLanguage: null
    // follows the calendar
  };
  var disabledRule = ({ min, max, disable }) => (iso) => Boolean(
    min && iso < min || max && iso > max || disable === "past" && iso < todayIso() || disable === "future" && iso > todayIso() || typeof disable === "function" && disable(iso)
  );
  function check(name, value, allowed) {
    if (!allowed.includes(value)) throw new TypeError(`${name} must be one of: ${allowed.join(", ")}`);
  }
  function calendarIcon() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", width: 14, height: 14, fill: "none", stroke: "currentColor", "stroke-width": 2 })) svg.setAttribute(k, v);
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M3 6h18v15H3zM3 10h18M8 2v6M16 2v6");
    svg.append(path);
    return svg;
  }
  var BasePicker = class {
    constructor(target, options) {
      this.options = { ...DEFAULTS, ...options };
      const { calendarType, mode, keyboardMode } = this.options;
      check("calendarType", calendarType, CALENDAR_TYPES);
      check("mode", mode, ["input", "inline"]);
      check("keyboardMode", keyboardMode, ["selection", "calendar"]);
      this.inline = mode === "inline";
      if (this.inline && target instanceof HTMLInputElement) throw new TypeError("mode 'inline' needs a container element, not an input");
      this.target = target;
      this.isDisabled = disabledRule(this.options);
      this.abort = new AbortController();
      this.restore = [];
      this.system = calendarType.startsWith("english") ? "AD" : "BS";
      const language = this.options.buttonLanguage ?? (this.system === "BS" ? "nepali" : "english");
      check("buttonLanguage", language, ["nepali", "english"]);
      this.buttonLanguage = language;
    }
    label(english, nepali) {
      return this.buttonLanguage === "nepali" ? nepali : english;
    }
    createCalendar(extra) {
      const { calendarType, devanagari } = this.options;
      this.calendar = new Calendar({ calendarType, devanagari, isDisabled: this.isDisabled, ...extra });
      return this.calendar;
    }
    /** Builds the panel and puts it inline or behind the inputs. */
    mount({ title, children, inputs, onOpen }) {
      const { theme, panelClass, fontSize, closeOnScroll } = this.options;
      const classes = ["rb-dp-panel", this.inline && "rb-dp-inline", theme === "dark" && "rb-dp-dark", panelClass];
      this.panel = h("div", { class: classes.filter(Boolean).join(" "), role: this.inline ? "group" : "dialog", "aria-label": title }, children);
      if (fontSize) this.panel.style.fontSize = fontSize;
      if (this.inline) {
        this.popup = null;
        this.target.append(this.panel);
        onOpen();
        return;
      }
      const fields = this.#decorate(inputs);
      for (const input of inputs) {
        this.#setAttribute(input, "autocomplete", "off");
        this.#setAttribute(input, "aria-haspopup", "dialog");
        this.#setAttribute(input, "aria-expanded", "false");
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
      this.restore.push(() => before === null ? input.removeAttribute(name) : input.setAttribute(name, before));
      input.setAttribute(name, value);
    }
    /** Wraps the input(s) in a field with the calendar icon. */
    #decorate(inputs) {
      const { icon, iconClass, iconTemplate, className } = this.options;
      const groups = inputs.length === 2 && inputs[0].nextElementSibling === inputs[1] ? [inputs] : inputs.map((i) => [i]);
      return groups.map((group) => {
        const field = h("span", { class: ["rb-dp-field", group.length > 1 && "rb-dp-range-field", className].filter(Boolean).join(" ") });
        group[0].before(field);
        group.forEach((input, i) => field.append(...i ? [h("span", { class: "rb-dp-separator" }, "→"), input] : [input]));
        if (icon) {
          const content = iconTemplate ? iconTemplate() : iconClass ? h("i", { class: iconClass }) : calendarIcon();
          const holder = h("span", { class: "rb-dp-icon", "aria-hidden": "true" }, content);
          holder.addEventListener("mousedown", (e) => e.preventDefault());
          holder.addEventListener("click", () => {
            group[0].focus();
            this.popup.open();
          });
          field.append(holder);
        }
        this.restore.push(() => field.replaceWith(...group));
        return field;
      });
    }
  };

  // src/ui/date-field.js
  var DateField = class {
    constructor(input, { system, options, isDisabled, signal, current, apply }) {
      Object.assign(this, { input, system, options, isDisabled, current, apply });
      this.original = { value: input.value, readOnly: input.readOnly };
      this.shown = input.value;
      input.readOnly = input.readOnly || !isTypable(options.format);
      input.addEventListener("input", () => this.#mask(), { signal });
      input.addEventListener("change", () => this.parse(), { signal });
    }
    write(iso, time) {
      const { format, devanagari, time: timeOptions } = this.options;
      let text = "";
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
      if (!iso || this.isDisabled(iso) || timeText.trim() && !time) {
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
      const next = part.key === "day" ? addDays(iso, by) : addMonths(iso, part.key === "month" ? by : by * 12, this.system);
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
      const at = this.options.time ? text.indexOf(" ") : -1;
      return at < 0 ? [text, ""] : [text.slice(0, at), text.slice(at)];
    }
    #mask() {
      if (this.input.readOnly) return;
      const { value, selectionStart } = this.input;
      const [date, time] = this.#split(value);
      const masked = maskDate(date, this.options.format);
      const shown = this.options.devanagari ? toNepaliDigits(masked) : masked;
      this.input.value = shown + time;
      if (selectionStart >= value.length) return;
      const digits = toAsciiDigits(value.slice(0, selectionStart)).replace(/\D/g, "").length;
      let caret = 0;
      for (let seen = 0; caret < shown.length && seen < digits; caret++) {
        if (/\d/.test(toAsciiDigits(shown[caret]))) seen++;
      }
      this.input.setSelectionRange(caret, caret);
    }
  };
  function handleInputKey(event, picker, field) {
    const { popup, calendar } = picker;
    const enterGrid = () => {
      field.parse();
      popup.open();
      calendar.focus();
    };
    if (event.altKey && event.key === "ArrowDown") {
      event.preventDefault();
      return enterGrid();
    }
    if (picker.options.keyboardMode === "calendar") {
      const navigation = event.key.startsWith("Arrow") || event.key.startsWith("Page");
      if (!popup.isOpen) {
        if (navigation) {
          event.preventDefault();
          popup.open();
        }
      } else if (calendar.handleInputKey(event)) return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      field.parse();
      picker.afterEnter();
    } else if (picker.options.keyboardMode === "selection" && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
      event.preventDefault();
      if (!field.step(event.key === "ArrowUp" ? 1 : -1)) enterGrid();
    }
  }

  // src/ui/time-picker.js
  var TimePicker = class {
    constructor({ format = "12", seconds = false, value, onChange }) {
      this.format = format;
      this.onChange = onChange;
      this.value = { ...value };
      this.fields = {};
      const units = ["hour", "minute", ...seconds ? ["second"] : []];
      this.el = h("div", { class: "rb-dp-time" }, units.flatMap((unit, i) => [i ? h("span", {}, ":") : null, this.#field(unit)]));
      if (format === "12") {
        this.period = button({ class: "rb-dp-period" });
        this.period.addEventListener("click", () => this.#commit({ hour: (this.value.hour + 12) % 24 }));
        this.el.append(this.period);
      }
      this.#sync();
    }
    set(value) {
      this.value = { ...value };
      this.#sync();
    }
    #field(unit) {
      const input = h("input", { class: "rb-dp-time-input", inputmode: "numeric", maxlength: "2", "aria-label": unit });
      const step = (by) => {
        if (unit !== "hour") return this.#commit({ [unit]: (this.value[unit] + by + 60) % 60 });
        this.#commit({ hour: (this.value.hour + by + 24) % 24 });
      };
      input.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
        e.preventDefault();
        step(e.key === "ArrowUp" ? 1 : -1);
        input.select();
      });
      input.addEventListener("focus", () => input.select());
      input.addEventListener("change", () => this.#type(unit, input.value));
      this.fields[unit] = input;
      const arrow = (by, text) => {
        const el = button({ class: "rb-dp-spin", tabindex: "-1", "aria-label": `${by > 0 ? "Increase" : "Decrease"} ${unit}` }, text);
        el.addEventListener("click", () => step(by));
        return el;
      };
      return h("div", { class: "rb-dp-time-field" }, arrow(1, "▲"), input, arrow(-1, "▼"));
    }
    #type(unit, text) {
      const n = /^\d{1,2}$/.test(toAsciiDigits(text)) ? Number(toAsciiDigits(text)) : NaN;
      const twelve = unit === "hour" && this.format === "12";
      const max = unit !== "hour" ? 59 : twelve ? 12 : 23;
      if (!(n >= (twelve ? 1 : 0) && n <= max)) return this.#sync();
      this.#commit({ [unit]: twelve ? n % 12 + (this.value.hour >= 12 ? 12 : 0) : n });
    }
    #commit(change) {
      Object.assign(this.value, change);
      this.#sync();
      this.onChange({ ...this.value });
    }
    #sync() {
      const { hour, minute, second } = this.value;
      this.fields.hour.value = pad2(this.format === "12" ? hour % 12 || 12 : hour);
      this.fields.minute.value = pad2(minute);
      if (this.fields.second) this.fields.second.value = pad2(second);
      if (this.period) this.period.textContent = hour >= 12 ? "PM" : "AM";
    }
  };

  // src/ui/datepicker.js
  var nowTime = () => {
    const d = /* @__PURE__ */ new Date();
    return { hour: d.getHours(), minute: d.getMinutes(), second: d.getSeconds() };
  };
  var DatePicker = class extends BasePicker {
    /**
     * @param {HTMLElement} target a text input, or any container when mode is 'inline'
     * @param {object} options calendarType, mode, keyboardMode, format, devanagari, value (AD),
     *   min, max, disable, time, theme, closeOnScroll, icon, iconClass, iconTemplate,
     *   buttonLanguage, className, panelClass, fontSize, onChange
     */
    constructor(target, options = {}) {
      super(target, { time: false, ...options });
      this.date = null;
      this.time = null;
      const { time } = this.options;
      this.createCalendar({
        classes: (iso) => iso === this.date ? ["rb-dp-selected"] : [],
        onPick: (iso) => {
          this.#commit(iso, this.time);
          if (!time) this.done();
        }
      });
      const footer = h("div", { class: "rb-dp-footer" });
      const action = (props, content, run) => {
        const el = button(props, content);
        el.addEventListener("click", run);
        footer.append(el);
      };
      action({}, this.label("Clear", "खाली"), () => {
        this.#commit(null, null);
        this.done();
      });
      action({ class: "rb-dp-primary" }, [calendarIcon(), this.label("Today", "आज")], () => {
        const today = todayIso();
        if (!this.isDisabled(today)) this.#commit(today, this.time);
        this.calendar.show(today);
        if (!time && !this.isDisabled(today)) this.done();
      });
      if (time && !this.inline) {
        action({}, this.label("Done", "सम्पन्न"), () => {
          if (!this.date && !this.isDisabled(todayIso())) this.#commit(todayIso(), this.time);
          this.done();
        });
      }
      this.timePicker = time ? new TimePicker({ ...time, value: nowTime(), onChange: (value) => this.#commit(this.date ?? this.#defaultDate(), value) }) : null;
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
        }
      });
      target.addEventListener("keydown", (e) => this.field && handleInputKey(e, this, this.field), { signal: this.abort.signal });
      this.mount({
        title: "Choose date",
        children: [this.calendar.el, this.timePicker?.el, footer],
        inputs: [target],
        onOpen: () => {
          this.timePicker?.set(this.time ?? nowTime());
          this.calendar.show(this.date ?? todayIso());
        }
      });
      if (this.options.value) this.setValue(this.options.value);
    }
    /** Sets the value from code. Does not call onChange. */
    setValue(iso, time = null) {
      const valid = Boolean(iso && fromIso(iso) && inRange(iso));
      this.date = valid ? iso : null;
      this.time = valid && this.options.time ? { ...time ?? nowTime() } : null;
      this.field?.write(this.date, this.time);
      if (this.time) this.timePicker.set(this.time);
      this.calendar.show(this.date ?? todayIso());
    }
    getValue() {
      if (!this.date) return null;
      return {
        ad: this.date,
        bs: formatDate(adToBs(this.date), "yyyy-MM-dd"),
        time: this.time ? formatTime(this.time, { format: "24", seconds: true }) : null,
        text: this.field ? this.target.value : ""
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
      const nextTime = date && this.options.time ? { ...time ?? this.timePicker.value } : null;
      const changed = date !== this.date || JSON.stringify(nextTime) !== JSON.stringify(this.time);
      this.date = date;
      this.time = nextTime;
      this.field?.write(this.date, this.time);
      this.calendar.paint();
      if (changed) this.options.onChange?.(this.getValue());
    }
  };

  // src/ui/range-picker.js
  var SIDES = ["start", "end"];
  var EMPTY = { start: null, end: null };
  var DateRangePicker = class extends BasePicker {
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
        }
      });
      const presets = showRangeFilter ? h("div", { class: "rb-dp-presets" }, [
        ["today", "Today", "आज"],
        ["last7", "Last 7 days", "पछिल्लो ७ दिन"],
        ["last30", "Last 30 days", "पछिल्लो ३० दिन"],
        ["month", "This month", "यो महिना"]
      ].map(([key, english, nepali]) => {
        const el = button({ "data-preset": key }, this.label(english, nepali));
        el.addEventListener("click", () => this.#preset(key));
        return el;
      })) : null;
      const clear = button({ "data-role": "clear" }, this.label("Clear", "खाली"));
      clear.addEventListener("click", () => {
        this.#commit(EMPTY);
        this.done();
      });
      const apply = button({ "data-role": "apply", class: "rb-dp-primary" }, this.label("Apply", "लागू गर्नुहोस्"));
      apply.addEventListener("click", () => {
        this.fields.forEach((field) => field.parse());
        this.done();
      });
      const inputs = this.inline ? [] : [target, endInput].filter(Boolean);
      this.inputs = inputs;
      this.fields = !this.inline && endInput ? inputs.map((input, i) => this.#field(input, SIDES[i])) : [];
      if (!this.inline && !endInput) {
        this.original = { value: target.value, readOnly: target.readOnly };
        target.readOnly = true;
      }
      inputs.forEach((input, i) => input.addEventListener("keydown", (e) => this.#onKey(e, i), { signal: this.abort.signal }));
      this.mount({
        title: "Choose date range",
        children: [presets, this.calendar.el, h("div", { class: "rb-dp-footer" }, clear, this.inline ? null : apply)],
        inputs,
        onOpen: () => this.#showValue()
      });
      if (this.options.value) this.setValue(this.options.value);
    }
    /** Sets the range from code. Does not call onChange. Either end may be omitted. */
    setValue(range) {
      const valid = (iso) => iso && fromIso(iso) && inRange(iso) ? iso : null;
      this.value = this.#ordered({ start: valid(range?.start), end: valid(range?.end) });
      this.#write();
      this.#showValue();
    }
    getValue() {
      const { start, end } = this.value;
      if (!start && !end) return null;
      const bs = (iso) => iso ? formatDate(adToBs(iso), "yyyy-MM-dd") : null;
      return { ad: { start, end }, bs: { start: bs(start), end: bs(end) }, text: this.inputs.map((i) => i.value).join(" – ") };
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
        }
      });
    }
    #onKey(event, i) {
      if (this.fields.length) return handleInputKey(event, this, this.fields[i]);
      if (this.options.keyboardMode === "calendar" && this.popup.isOpen && this.calendar.handleInputKey(event)) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter") {
        event.preventDefault();
        this.popup.open();
        if (this.options.keyboardMode === "selection" || event.altKey) this.calendar.focus();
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
      this.#commit(!start || end ? { start: iso, end: null } : this.#ordered({ start, end: iso }));
    }
    #preset(key) {
      const today = todayIso();
      let start = today;
      let end = today;
      if (key === "last7") start = addDays(today, -6);
      if (key === "last30") start = addDays(today, -29);
      if (key === "month") {
        const { year, month } = toParts(today, this.system);
        start = fromParts({ year, month, day: 1 }, this.system);
        end = fromParts({ year, month, day: monthLength(year, month, this.system) }, this.system);
      }
      while (start <= end && this.isDisabled(start)) start = addDays(start, 1);
      while (start <= end && this.isDisabled(end)) end = addDays(end, -1);
      if (start > end) return;
      this.#commit({ start, end });
      this.#showValue();
    }
    #classes(iso) {
      const { start, end } = this.value;
      if (iso === start || iso === end) return ["rb-dp-selected"];
      const other = end ?? this.hover;
      if (!start || !other) return [];
      const [from, to] = start <= other ? [start, other] : [other, start];
      return iso >= from && iso <= to ? ["rb-dp-in-range"] : [];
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
      const text = (iso) => iso ? formatDate(toParts(iso, this.system), format, { mode: this.system, devanagari }) : "";
      const { start, end } = this.value;
      this.target.value = start || end ? `${text(start)} – ${text(end)}` : "";
    }
  };

  // src/core/words.js
  var NE = "शून्य एक दुई तीन चार पाँच छ सात आठ नौ दश एघार बाह्र तेह्र चौध पन्ध्र सोह्र सत्र अठार उन्नाइस बीस एक्काइस बाइस तेइस चौबीस पच्चीस छब्बीस सत्ताइस अट्ठाइस उनन्तीस तीस एकतीस बत्तीस तेत्तीस चौँतीस पैँतीस छत्तीस सैँतीस अठतीस उनन्चालीस चालीस एकचालीस बयालीस त्रिचालीस चवालीस पैँतालीस छयालीस सतचालीस अठचालीस उनन्पचास पचास एकाउन्न बाउन्न त्रिपन्न चउन्न पचपन्न छपन्न सन्ताउन्न अन्ठाउन्न उनन्साठी साठी एकसट्ठी बयसट्ठी त्रिसट्ठी चौंसट्ठी पैंसट्ठी छयसट्ठी सतसट्ठी अठसट्ठी उनन्सत्तरी सत्तरी एकहत्तर बहत्तर त्रिहत्तर चौहत्तर पचहत्तर छयहत्तर सतहत्तर अठहत्तर उनासी असी एकासी बयासी त्रियासी चौरासी पचासी छयासी सतासी अठासी उनान्नब्बे नब्बे एकान्नब्बे बयानब्बे त्रियान्नब्बे चौरान्नब्बे पन्चानब्बे छयान्नब्बे सन्तान्नब्बे अन्ठान्नब्बे उनान्सय".split(" ");
  var EN_SMALL = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
  var EN_TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
  var below100 = {
    english: (n) => n < 20 ? EN_SMALL[n] : [EN_TENS[Math.floor(n / 10) - 2], n % 10 && EN_SMALL[n % 10]].filter(Boolean).join("-"),
    nepali: (n) => NE[n]
  };
  var SCALES = {
    nepali: [
      [17, "shankha", "शंख"],
      [15, "padma", "पद्म"],
      [13, "neel", "नील"],
      [11, "kharab", "खर्ब"],
      [9, "arab", "अर्ब"],
      [7, "crore", "करोड"],
      [5, "lakh", "लाख"],
      [3, "thousand", "हजार"],
      [2, "hundred", "सय"]
    ],
    international: [
      [18, "quintillion", "क्विन्टिलियन"],
      [15, "quadrillion", "क्वाड्रिलियन"],
      [12, "trillion", "ट्रिलियन"],
      [9, "billion", "बिलियन"],
      [6, "million", "मिलियन"],
      [3, "thousand", "हजार"],
      [2, "hundred", "सय"]
    ]
  };
  var MAX_DIGITS = 19;
  function spell(n, system, language) {
    if (n < 100n) return below100[language](Number(n));
    const words = [];
    let rest = n;
    for (const [power, english, nepali] of SCALES[system]) {
      const size = 10n ** BigInt(power);
      if (rest < size) continue;
      words.push(spell(rest / size, system, language), language === "nepali" ? nepali : english);
      rest %= size;
    }
    if (rest) words.push(below100[language](Number(rest)));
    return words.join(" ");
  }
  function read(value) {
    let text = value;
    if (typeof value === "number") {
      if (!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER) {
        throw new RangeError("Pass numbers this large as a string or BigInt");
      }
      text = value && Math.abs(value) < 1e-6 ? value.toFixed(20) : String(value);
    }
    const match = /^(-?)(\d*)(?:\.(\d*))?$/.exec(toAsciiDigits(text).replace(/[,\s]/g, ""));
    if (!match || !(match[2] || match[3])) throw new TypeError(`Not a number: ${value}`);
    return { negative: match[1] === "-", whole: match[2] || "0", fraction: match[3] ?? "" };
  }
  function check2(name, value, allowed) {
    if (!allowed.includes(value)) throw new TypeError(`${name} must be one of: ${allowed.join(", ")}`);
  }
  function numberToWords(value, { system = "nepali", language = "english", currency = false, only = false } = {}) {
    check2("system", system, Object.keys(SCALES));
    check2("language", language, Object.keys(below100));
    const { negative, whole, fraction } = read(value);
    if (!currency && /[1-9]/.test(fraction)) throw new TypeError("Decimals need currency: true");
    let amount = BigInt(whole);
    if (currency) {
      amount = amount * 100n + BigInt(fraction.padEnd(2, "0").slice(0, 2));
      if (fraction[2] >= "5") amount += 1n;
    }
    const rupees = currency ? amount / 100n : amount;
    const paisa = currency ? amount % 100n : 0n;
    if (String(rupees).length > MAX_DIGITS) throw new RangeError(`At most ${MAX_DIGITS} digits are supported`);
    const nepali = language === "nepali";
    const say = (n) => spell(n, system, language);
    const words = [];
    if (negative && amount) words.push(nepali ? "ऋण" : "minus");
    if (!currency) return [...words, say(rupees)].join(" ");
    if (rupees || !paisa) words.push(say(rupees), nepali ? "रुपैयाँ" : rupees === 1n ? "rupee" : "rupees");
    if (paisa) {
      if (rupees && !nepali) words.push("and");
      words.push(say(paisa), nepali ? "पैसा" : "paisa");
    }
    if (only) words.push(nepali ? "मात्र" : "only");
    return words.join(" ");
  }
  return __toCommonJS(index_exports);
})();

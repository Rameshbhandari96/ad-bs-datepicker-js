(() => {
  const { DatePicker, DateRangePicker, todayIso, numberToWords, adToBs, bsToAd, formatDate, parseDate } = window.RbDatepicker;
  const { features, examples, api } = window.DEMO;
  const $ = (id) => document.getElementById(id);
  const h = (tag, props = {}, ...children) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...children.flat());
    return el;
  };

  // Theme toggle (remembered between visits).
  const setTheme = (dark) => {
    document.body.classList.toggle('theme-dark', dark);
    hero.panel.classList.toggle('rb-dp-dark', dark);
    $('theme-toggle').textContent = dark ? '☀' : '☾';
    $('theme-toggle').ariaLabel = dark ? 'Use light theme' : 'Use dark theme';
    try { localStorage.setItem('rb-datepicker-theme', dark ? 'dark' : 'light'); } catch { /* storage blocked */ }
  };

  // Hero: an inline picker.
  const showHero = (v) => ($('hero-value').textContent = v ? `${v.bs} BS = ${v.ad} AD` : '—');
  const hero = new DatePicker($('hero-calendar'), { mode: 'inline', devanagari: true, value: todayIso(), onChange: showHero });
  showHero(hero.getValue());

  let saved;
  try { saved = localStorage.getItem('rb-datepicker-theme'); } catch { /* storage blocked */ }
  setTheme(saved === 'dark');
  $('theme-toggle').addEventListener('click', () => setTheme(!document.body.classList.contains('theme-dark')));

  $('feature-grid').append(...features.map(([title, points]) =>
    h('article', { className: 'feature' }, h('h3', { textContent: title }), h('ul', {}, points.map((p) => h('li', { textContent: p }))))));

  // Example cards. The snippet is editable: Apply rebuilds the picker from it.
  const settings = { mode: 'input', keyboardMode: 'selection' };

  /** Writes a page-wide setting into a snippet, keeping other edits. */
  const setOption = (code, name, value) => {
    const existing = new RegExp(`\\b${name}:\\s*'[^']*'`);
    const text = `${name}: '${value}'`;
    return existing.test(code) ? code.replace(existing, text) : code.replace('{\n', `{\n  ${text},\n`);
  };
  const snippet = (doc) => setOption(setOption(doc.code, 'keyboardMode', settings.keyboardMode), 'mode', settings.mode);

  const describe = (v) => {
    if (!v) return '—';
    if (typeof v.ad === 'string') return `${v.bs} BS = ${v.ad} AD${v.time ? ` ${v.time}` : ''}`;
    const side = (o) => `${o.start ?? '—'} to ${o.end ?? '—'}`;
    return `${side(v.bs)} BS (${side(v.ad)} AD)`;
  };

  /** A date converter with the same editable snippet as the picker cards. */
  const converter = (doc, el) => {
    const toBs = doc.convert === 'adToBs';
    const convert = toBs ? adToBs : bsToAd;
    const iso = (parts) => formatDate(parts, 'yyyy-MM-dd');
    const input = h('input', {
      type: toBs ? 'date' : 'text',
      className: 'convert-input',
      placeholder: 'yyyy-MM-dd',
      ariaLabel: `${doc.title}: ${toBs ? 'AD' : 'BS'} date`,
    });
    const value = h('code', { textContent: '—' });
    const editor = h('textarea', { className: 'code-block code-editor', spellcheck: false, ariaLabel: `Code for ${doc.title}` });
    const status = h('span', { className: 'code-status', role: 'status' });
    const report = (message, failed = false) => {
      status.textContent = message;
      status.classList.toggle('error', failed);
    };

    // Runs only what the visitor typed into this page's own editor.
    const run = (message) => {
      let used;
      const record = (date) => {
        used = date;
        return convert(date);
      };
      try {
        const code = editor.value.trim().replace(/;$/, '');
        const result = new Function(doc.convert, `return (${code});`)(record);
        if (used === undefined) throw new Error(`The code must call ${doc.convert}.`);
        input.value = toBs ? used : iso(used);
        value.textContent = toBs
          ? `${iso(result)} BS · ${formatDate(result, 'yyyy MMM dd', { mode: 'BS', devanagari: true })}`
          : `${result} AD · ${formatDate(parseDate(result, 'yyyy-MM-dd'), 'dd MMM yyyy')}`;
        report(message);
      } catch (error) {
        value.textContent = '—';
        report(error.message, true);
      }
    };

    input.addEventListener('input', () => {
      const parts = parseDate(input.value, 'yyyy-MM-dd');
      if (!parts) {
        value.textContent = '—';
        report('');
        return;
      }
      editor.value = toBs
        ? `adToBs('${input.value}')`
        : `bsToAd({ year: ${parts.year}, month: ${parts.month}, day: ${parts.day} })`;
      run('');
    });
    const reset = h('button', { type: 'button', className: 'button', textContent: 'Reset' });
    reset.addEventListener('click', () => {
      editor.value = doc.code;
      run('Reset');
    });
    const apply = h('button', { type: 'button', className: 'button primary', textContent: 'Apply' });
    apply.addEventListener('click', () => run('Applied'));

    el.append(
      h('div', { className: 'preview' }, input),
      h('p', { className: 'value-line' }, 'Value ', value),
      h('details', { className: 'code-panel' }, h('summary', { textContent: 'Code' }), editor,
        h('div', { className: 'code-actions' }, status, reset, apply)));
    editor.value = doc.code;
    run('');
    return el;
  };

  const cards = [];
  const controllers = [];
  const card = (doc) => {
    const head = h('header', { className: 'card-head' },
      h('div', { className: 'card-title' }, h('h3', { textContent: doc.title }), h('span', { className: 'tag', textContent: doc.tag })),
      h('p', { textContent: doc.description }));
    const el = h('article', { className: 'example-card' }, head);
    el.dataset.search = `${doc.title} ${doc.tag} ${doc.description} ${doc.code}`.toLowerCase();

    if (doc.convert) return converter(doc, el);
    if (doc.static) {
      el.append(h('pre', { className: 'code-block utility-code', tabIndex: 0 }, h('code', { textContent: doc.code })));
      return el;
    }

    const host = h('div', { className: 'picker-demo' });
    const value = h('code', { textContent: '—' });
    const editor = h('textarea', { className: 'code-block code-editor', spellcheck: false, ariaLabel: `Code for ${doc.title}` });
    const status = h('span', { className: 'code-status', role: 'status' });
    let current;

    // Runs only what the visitor typed into this page's own editor.
    const build = (code) => {
      const inline = /\bmode:\s*'inline'/.test(code);
      const field = (label) => h('input', { placeholder: label, ariaLabel: `${doc.title}: ${label}` });
      const input = inline ? h('div') : field(doc.range ? 'Start date' : 'Select date');
      const endInput = doc.range && !inline ? field('End date') : undefined;
      const previous = [...host.childNodes];
      current?.destroy();
      current = undefined;
      host.replaceChildren(input, ...(endInput ? [endInput] : []));
      host.style.maxWidth = inline ? '100%' : `${doc.width}px`;
      el.classList.toggle('wide', inline && doc.range);
      try {
        const next = new Function('DatePicker', 'DateRangePicker', 'todayIso', 'input', 'endInput',
          `return (${code.trim().replace(/;$/, '')});`)(DatePicker, DateRangePicker, todayIso, input, endInput);
        if (!(next instanceof DatePicker || next instanceof DateRangePicker)) {
          throw new Error('The code must create a DatePicker or DateRangePicker.');
        }
        current = next;
      } catch (error) {
        host.replaceChildren(...previous);
        throw error;
      }
      const user = current.options.onChange;
      current.options.onChange = (v) => { value.textContent = describe(v); user?.(v); };
      value.textContent = describe(current.getValue());
    };

    let working = snippet(doc); // last snippet that ran
    const run = (code, message) => {
      try {
        build(code);
        working = code;
        status.textContent = message;
        status.classList.remove('error');
      } catch (error) {
        build(working);
        status.textContent = error.message;
        status.classList.add('error');
      }
    };

    const reset = h('button', { type: 'button', className: 'button', textContent: 'Reset' });
    reset.addEventListener('click', () => run((editor.value = snippet(doc)), 'Reset'));
    const apply = h('button', { type: 'button', className: 'button primary', textContent: 'Apply' });
    apply.addEventListener('click', () => run(editor.value, 'Applied'));

    el.append(
      h('div', { className: 'preview' }, host),
      h('p', { className: 'value-line' }, 'Value ', value),
      h('details', { className: 'code-panel' }, h('summary', { textContent: 'Code' }), editor,
        h('div', { className: 'code-actions' }, status, reset, apply)));

    editor.value = working;
    build(working);
    controllers.push((name) => run((editor.value = setOption(editor.value, name, settings[name])), ''));
    return el;
  };
  cards.push(...examples.map(card));
  $('example-grid').append(...cards);

  for (const group of document.querySelectorAll('[data-setting]')) {
    group.addEventListener('click', (e) => {
      const chosen = e.target.closest('button');
      const name = group.dataset.setting;
      if (!chosen || settings[name] === chosen.dataset.value) return;
      settings[name] = chosen.dataset.value;
      for (const b of group.children) {
        b.classList.toggle('active', b === chosen);
        b.setAttribute('aria-pressed', String(b === chosen));
      }
      for (const update of controllers) update(name);
    });
  }

  $('search').addEventListener('input', (e) => {
    const term = e.target.value.trim().toLowerCase();
    for (const el of cards) el.hidden = !el.dataset.search.includes(term);
    $('empty').hidden = cards.some((el) => !el.hidden);
  });
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      $('examples').scrollIntoView();
      $('search').focus();
    }
  });

  // Number to words converter. The controls and the editable snippet stay in step.
  const wordsControls = ['input', 'system', 'language', 'currency', 'only'].map((name) => $(`words-${name}`));
  const [amountInput, systemSelect, languageSelect, currencyBox, onlyBox] = wordsControls;

  const showWords = (text, failed = false) => {
    $('words-output').textContent = text;
    $('words-output').classList.toggle('error', failed);
  };
  const wordsStatus = (message, failed = false) => {
    $('words-status').textContent = message;
    $('words-status').classList.toggle('error', failed);
  };
  const wordsSnippet = () => [
    `numberToWords('${amountInput.value.trim().replace(/['\\]/g, '')}', {`,
    `  system: '${systemSelect.value}',`,
    `  language: '${languageSelect.value}',`,
    `  currency: ${currencyBox.checked},`,
    ...(currencyBox.checked && onlyBox.checked ? ['  only: true,'] : []),
    '})',
  ].join('\n');

  const fromControls = () => {
    onlyBox.disabled = !currencyBox.checked;
    $('words-code').value = wordsSnippet();
    wordsStatus('');
    const amount = amountInput.value.trim();
    try {
      showWords(amount ? numberToWords(amount, {
        system: systemSelect.value,
        language: languageSelect.value,
        currency: currencyBox.checked,
        only: onlyBox.checked,
      }) : '—');
    } catch (error) {
      showWords(error.message, true);
    }
  };

  // Runs only what the visitor typed into this page's own editor.
  const applyWords = () => {
    let used;
    const record = (value, options = {}) => {
      used = { value, options };
      return numberToWords(value, options);
    };
    try {
      const code = $('words-code').value.trim().replace(/;$/, '');
      const text = new Function('numberToWords', `return (${code});`)(record);
      if (!used) throw new Error('The code must call numberToWords.');
      showWords(String(text));
      const { system = 'nepali', language = 'english', currency = false, only = false } = used.options;
      amountInput.value = String(used.value);
      systemSelect.value = system;
      languageSelect.value = language;
      currencyBox.checked = Boolean(currency);
      onlyBox.checked = Boolean(only);
      onlyBox.disabled = !currency;
      wordsStatus('Applied');
    } catch (error) {
      wordsStatus(error.message, true);
    }
  };

  const initialWords = wordsControls.map((el) => (el.type === 'checkbox' ? el.checked : el.value));
  for (const el of wordsControls) el.addEventListener('input', fromControls);
  $('words-apply').addEventListener('click', applyWords);
  $('words-reset').addEventListener('click', () => {
    wordsControls.forEach((el, i) => { el[el.type === 'checkbox' ? 'checked' : 'value'] = initialWords[i]; });
    fromControls();
    wordsStatus('Reset');
  });
  fromControls();

  // API reference.
  const row = (cells, tag) => h('tr', {}, cells.map((c, i) => h(tag, {}, tag === 'td' && i < 3 && c ? h('code', { textContent: c }) : c)));
  $('options-body').append(...api.map((group) => h('div', { className: 'option-group' },
    h('h3', { textContent: group.title }),
    h('p', { textContent: group.note }),
    h('div', { className: 'option-table-wrap' }, h('table', { className: 'option-table' },
      h('thead', {}, row(group.head, 'th')),
      h('tbody', {}, group.rows.map((r) => row(r, 'td'))))))));

  const toggle = (open) => {
    $('options-body').hidden = !open;
    $('options-toggle').setAttribute('aria-expanded', String(open));
    $('options-toggle').lastElementChild.textContent = open ? '−' : '+';
  };
  $('options-toggle').addEventListener('click', () => toggle($('options-body').hidden));
  $('api-link').addEventListener('click', () => toggle(true));
})();

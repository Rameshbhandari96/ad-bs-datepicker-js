let openPopup = null; // only one picker is open at a time

/** Attaches a floating panel to one or two inputs: opening, closing and positioning. */
export class Popup {
  constructor({ inputs, anchor, panel, closeOnScroll = true, onOpen }) {
    Object.assign(this, { inputs, anchor, panel, closeOnScroll, onOpen });
    this.isOpen = false;
    this.abort = new AbortController();
    this.openAbort = null;
    this.lastInput = inputs[0];
    const { signal } = this.abort;

    for (const input of inputs) {
      input.addEventListener('focus', () => {
        this.lastInput = input;
        if (!this.skipFocus) this.open();
      }, { signal });
      input.addEventListener('click', () => this.open(), { signal });
      input.addEventListener('focusout', () => this.#onFocusOut(), { signal });
    }
    panel.addEventListener('focusout', () => this.#onFocusOut(), { signal });
    // Clicking the panel must not take focus from the input, except for text fields.
    panel.addEventListener('mousedown', (e) => !e.target.closest('input') && e.preventDefault(), { signal });
    for (const el of [...inputs, panel]) {
      el.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !this.isOpen) return;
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
    document.addEventListener('pointerdown', (e) => {
      if (!this.#owns(e.target)) this.close();
    }, { signal, capture: true });
    window.addEventListener('resize', () => this.position(), { signal });
    window.addEventListener('scroll', (e) => {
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
      this.skipFocus = true; // returning focus must not reopen the panel
      this.lastInput.focus();
      this.skipFocus = false;
    }
  }

  position() {
    const anchor = this.anchor.getBoundingClientRect();
    this.panel.style.maxHeight = '';
    const { offsetWidth: width, offsetHeight: fullHeight } = this.panel;
    const viewWidth = document.documentElement.clientWidth;
    const below = window.innerHeight - anchor.bottom;
    const flip = below < fullHeight + 8 && anchor.top > below;

    // A tall panel (stacked months on a phone) scrolls in the room there is.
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
    for (const input of this.inputs) input.setAttribute('aria-expanded', String(value));
  }

  #owns(node) {
    return this.inputs.includes(node) || this.anchor.contains(node) || this.panel.contains(node);
  }

  #onFocusOut() {
    // Wait a tick: a re-render removes and restores the focused element.
    setTimeout(() => {
      if (this.isOpen && !this.#owns(document.activeElement)) this.close();
    });
  }
}

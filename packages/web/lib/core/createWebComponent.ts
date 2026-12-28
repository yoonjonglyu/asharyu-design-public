import { ComponentSpec, LifecycleContext } from './spec';

const attributeName = (name: string) => name.replace(/([A-Z])/g, '-$1').toLowerCase();
const attributeKey = (name: string) => name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
const standardProps = ['id', 'name', 'ariaLabel', 'title', 'label', 'content', 'value', 'defaultValue', 'defaultChecked', 'maxLength', 'readOnly', 'required', 'className', 'helperText', 'errorMessage', 'successMessage', 'count'];

export function createWebComponent<P extends Record<string, any>, S extends Record<string, any> = {}>(
  spec: ComponentSpec<P, S>
): CustomElementConstructor {
  if (typeof HTMLElement === 'undefined') {
    throw new Error('Asharyu custom elements must be created in a browser.');
  }
  const defaults: Record<string, any> = spec.defaultProps || {};
  const propsByAttribute = new Map<string, string>();
  for (const key of [...Object.keys(defaults), ...standardProps]) {
    propsByAttribute.set(attributeName(key), key);
    propsByAttribute.set(key.toLowerCase(), key);
  }
  propsByAttribute.set('aria-label', 'ariaLabel');
  for (const attr of spec.observedAttributes || []) {
    propsByAttribute.set(attr, propsByAttribute.get(attr) || attributeKey(attr));
  }
  return class extends HTMLElement {
    private _props: P = { ...defaults } as P;
    private _state: S = {} as S;
    private _cleanup?: () => void;
    private _isMounted = false;
    private _root: ShadowRoot | HTMLElement;
    private _capturedChildren?: Node[];
    private _composing = false;
    private _pendingRender = false;

    constructor() {
      super();
      this._root = spec.mode === 'shadow' ? this.attachShadow({ mode: 'open' }) : this;
      this.addEventListener('compositionstart', () => { this._composing = true; });
      this.addEventListener('compositionend', () => {
        this._composing = false;
        if (this._pendingRender) {
          this._pendingRender = false;
          queueMicrotask(() => this._isMounted && this._rerender());
        }
      });
    }

    static get observedAttributes(): string[] {
      return [...propsByAttribute.keys()];
    }

    private _createContext(): LifecycleContext<P, S> {
      const host = this;
      return {
        element: this,
        get props() { return host._props; },
        get state() { return host._state; },
        setState: (updater, options) => {
          const nextState = typeof updater === 'function' ? updater(this._state) : updater;
          this._state = { ...this._state, ...nextState };
          if (options?.render !== false) this._rerender();
        },
        emit: (eventName, detail) => {
          this.dispatchEvent(new CustomEvent(eventName, { detail, bubbles: true, composed: true }));
        },
      };
    }

    connectedCallback() {
      if (!this._capturedChildren) this._capturedChildren = Array.from(this.childNodes);
      const initialize = spec.initialState || spec.getInitialState;
      this._state = (initialize ? initialize(this._props) : {}) as S;
      this._isMounted = true;
      this._rerender();
      const cleanup = spec.lifecycle?.onMount?.(this._createContext());
      if (typeof cleanup === 'function') this._cleanup = cleanup;
    }

    disconnectedCallback() {
      this._cleanup?.();
      this._cleanup = undefined;
      spec.lifecycle?.onDestroy?.(this._createContext());
      this._isMounted = false;
      this._composing = false;
      this._pendingRender = false;
    }

    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
      if (oldValue === newValue) return;
      const key = propsByAttribute.get(name) || name;
      let parsed: any;
      if (newValue === null) parsed = defaults[key];
      else if (spec.parseAttribute && spec.observedAttributes?.includes(name)) parsed = spec.parseAttribute(name, newValue);
      else if (typeof defaults[key] === 'boolean' || /^(checked|defaultChecked|required|readOnly|disabled)$/.test(key)) parsed = newValue !== 'false';
      else if (typeof defaults[key] === 'number' || /^(rows|cols|maxLength)$/.test(key)) {
        const number = Number(newValue);
        parsed = Number.isFinite(number) ? number : defaults[key];
      } else parsed = newValue;
      this.setProps({ [key]: parsed } as Partial<P>);
    }

    private _rerender() {
      if (this._composing) {
        this._pendingRender = true;
        return;
      }
      const active = this._root instanceof ShadowRoot ? this._root.activeElement : document.activeElement;
      const selector = 'input, textarea, select, button, [tabindex]';
      const controls = Array.from(this._root.querySelectorAll<HTMLElement>(selector));
      const focusIndex = active instanceof HTMLElement ? controls.indexOf(active) : -1;
      const textControl = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement ? active : null;
      const selection = textControl ? [textControl.selectionStart, textControl.selectionEnd] as const : null;
      const ctx = this._createContext();
      const content = spec.render({
        ...this._props,
        children: this._props.children ?? this._capturedChildren,
      }, this._state, ctx);
      // A spec can patch its sole light DOM root in place. Reinsertion would blur live inputs.
      if (this._root === this && content instanceof Node && this.firstChild === content && this.lastChild === content) return;
      // Never retain a stale dialog or view when the render result is empty.
      if (content instanceof Node) this._root.replaceChildren(content);
      else if (typeof content === 'string') this._root.replaceChildren(document.createTextNode(content));
      else this._root.replaceChildren();

      if (this._root instanceof ShadowRoot && spec.style) {
        const style = document.createElement('style');
        style.textContent = spec.style;
        this._root.prepend(style);
      }
      if (focusIndex >= 0) {
        const next = this._root.querySelectorAll<HTMLElement>(selector)[focusIndex];
        if (next && next.tagName === active?.tagName) {
          next.focus({ preventScroll: true });
          if (selection && selection[0] !== null && selection[1] !== null && (next instanceof HTMLInputElement || next instanceof HTMLTextAreaElement)) {
            try { next.setSelectionRange(selection[0], selection[1]); } catch { /* Non-text controls do not have selection. */ }
          }
        }
      }
    }

    /** Programmatic props (including objects) are not serialized to HTML attributes. */
    public setProps(newProps: Partial<P>) {
      const prevProps = this._props;
      this._props = { ...this._props, ...newProps };
      if (!this._isMounted) return;
      spec.lifecycle?.onUpdate?.(prevProps, this._props, this._createContext());
      this._rerender();
    }
  };
}

/** Importing the package on a server must never evaluate a DOM-only constructor. */
export function registerWebComponent<P extends Record<string, any>, S extends Record<string, any> = {}>(
  spec: ComponentSpec<P, S>
): CustomElementConstructor | undefined {
  if (typeof HTMLElement === 'undefined' || typeof customElements === 'undefined') return undefined;
  const existing = customElements.get(spec.name);
  if (existing) return existing;
  const ElementClass = createWebComponent(spec);
  customElements.define(spec.name, ElementClass);
  return ElementClass;
}

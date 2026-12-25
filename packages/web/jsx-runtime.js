// A simple JSX runtime for Web Components
// This 'h' function creates standard DOM elements.
// For custom elements, you'd typically instantiate them directly or use their tag name.
export function h(tag, props, ...children) {
  // If 'tag' is a function, it might represent a functional component or a custom element class.
  // For simplicity, this basic 'h' function primarily handles string tag names for DOM elements
  // or already registered custom elements.
  // If you intend to use functional components or direct class instantiation,
  if (typeof tag === 'function') {
    return tag({ ...props, children });
    // If you have a custom element class, ensure it's registered: customElements.define('my-element', MyElementClass);
    // Then use <my-element /> in JSX.
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const SVG_TAGS = new Set([
    'svg', 'g', 'circle', 'ellipse', 'line', 'path', 'polygon', 'polyline',
    'rect', 'text', 'tspan', 'defs', 'filter', 'feGaussianBlur', 'feOffset',
    'feMerge', 'feMergeNode', 'clipPath', 'mask', 'use', 'pattern',
    'linearGradient', 'radialGradient', 'stop', 'foreignObject'
  ]);

  const isSvg = typeof tag === 'string' && SVG_TAGS.has(tag.toLowerCase());
  const element = isSvg
    ? document.createElementNS(SVG_NS, tag)
    : document.createElement(tag);

  for (const key in props) {
    if (props[key] == null) continue;
    if (key === 'className') {
      element.setAttribute('class', props[key]);
    } else if (key === 'htmlFor') {
      element.setAttribute('for', props[key]);
    } else if (key.startsWith('on') && typeof props[key] === 'function') {
      // Basic event handling: onclick -> click
      const eventName = key.substring(2).toLowerCase();
      element.addEventListener(eventName, props[key]);
    } else if (key === 'style' && typeof props[key] === 'object') {
      Object.assign(element.style, props[key]);
    } else if (key === 'ref' && typeof props[key] === 'function') {
      props[key](element);
    } else if (isSvg) {
      // In SVG elements, set all custom attributes via setAttribute to avoid read-only properties
      element.setAttribute(key, props[key]);
    } else if (key in element && typeof element[key] !== 'function') {
      // Set properties directly if they exist on the element and are not methods
      try {
        element[key] = props[key];
      } catch (e) {
        // Fallback to attribute if property setting fails (e.g., read-only)
        element.setAttribute(key, props[key]);
      }
    } else {
      // Set as attribute for custom attributes or unknown properties
      element.setAttribute(key, props[key]);
    }
  }

  children.forEach(child => {
    if (child === null || child === undefined || child === false) {
      return; // Ignore null, undefined, false children
    }
    if (Array.isArray(child)) {
      child.forEach(c => {
        if (c !== null && c !== undefined && c !== false) {
          element.append(c instanceof Node ? c : String(c));
        }
      });
    } else {
      element.append(child instanceof Node ? child : String(child));
    }
  });

  return element;
}

export const Fragment = (props) => {
  const fragment = document.createDocumentFragment();
  const children = props && props.children;
  const childrenArray = Array.isArray(children) ? children : (children ? [children] : []);

  childrenArray.forEach(child => {
    if (child === null || child === undefined || child === false) {
      return;
    }
    if (Array.isArray(child)) {
      child.forEach(c => {
        if (c !== null && c !== undefined && c !== false) {
          fragment.append(c instanceof Node ? c : String(c));
        }
      });
    } else {
      fragment.append(child instanceof Node ? child : String(child));
    }
  });
  return fragment;
};

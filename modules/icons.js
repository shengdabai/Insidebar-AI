/**
 * Self-contained offline SVG icons (replaces external Google Fonts Material Symbols).
 * Built strictly with createElementNS so no innerHTML or remote font requests are needed.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

// Each icon maps to an array of SVG element descriptors: [tag, attributes]
export const ICON_DEFINITIONS = {
  filter_alt: [
    ['polygon', { points: '22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3' }],
  ],
  help: [
    ['circle', { cx: '12', cy: '12', r: '10' }],
    ['path', { d: 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3' }],
    ['line', { x1: '12', y1: '17', x2: '12.01', y2: '17' }],
  ],
  star: [
    ['polygon', { points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' }],
  ],
  close: [
    ['line', { x1: '18', y1: '6', x2: '6', y2: '18' }],
    ['line', { x1: '6', y1: '6', x2: '18', y2: '18' }],
  ],
  check: [
    ['polyline', { points: '20 6 9 17 4 12' }],
  ],
  content_copy: [
    ['rect', { x: '9', y: '9', width: '13', height: '13', rx: '2', ry: '2' }],
    ['path', { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' }],
  ],
  delete: [
    ['polyline', { points: '3 6 5 6 21 6' }],
    ['path', { d: 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' }],
    ['path', { d: 'M10 11v6' }],
    ['path', { d: 'M14 11v6' }],
    ['path', { d: 'M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' }],
  ],
  add_2: [
    ['line', { x1: '12', y1: '5', x2: '12', y2: '19' }],
    ['line', { x1: '5', y1: '12', x2: '19', y2: '12' }],
  ],
  add: [
    ['line', { x1: '12', y1: '5', x2: '12', y2: '19' }],
    ['line', { x1: '5', y1: '12', x2: '19', y2: '12' }],
  ],
  remove: [
    ['line', { x1: '5', y1: '12', x2: '19', y2: '12' }],
  ],
  keyboard_return: [
    ['polyline', { points: '9 10 4 15 9 20' }],
    ['path', { d: 'M20 4v7a4 4 0 0 1-4 4H4' }],
  ],
  category: [
    ['rect', { x: '3', y: '3', width: '7', height: '7', rx: '1' }],
    ['rect', { x: '14', y: '3', width: '7', height: '7', rx: '1' }],
    ['rect', { x: '14', y: '14', width: '7', height: '7', rx: '1' }],
    ['rect', { x: '3', y: '14', width: '7', height: '7', rx: '1' }],
  ],
  schedule: [
    ['circle', { cx: '12', cy: '12', r: '10' }],
    ['polyline', { points: '12 6 12 12 16 14' }],
  ],
  numbers: [
    ['line', { x1: '4', y1: '9', x2: '20', y2: '9' }],
    ['line', { x1: '4', y1: '15', x2: '20', y2: '15' }],
    ['line', { x1: '10', y1: '3', x2: '8', y2: '21' }],
    ['line', { x1: '16', y1: '3', x2: '14', y2: '21' }],
  ],
  sort_by_alpha: [
    ['path', { d: 'M3 16l4 4 4-4' }],
    ['path', { d: 'M7 20V4' }],
    ['path', { d: 'M15 4h5l-5 6h5' }],
    ['path', { d: 'M15 20l2.5-6 2.5 6' }],
    ['path', { d: 'M16 18h3' }],
  ],
  new_releases: [
    ['polygon', { points: '12 2 14.9 5.3 19.3 4.7 18.7 9.1 22 12 18.7 14.9 19.3 19.3 14.9 18.7 12 22 9.1 18.7 4.7 19.3 5.3 14.9 2 12 5.3 9.1 4.7 4.7 9.1 5.3 12 2' }],
    ['line', { x1: '12', y1: '8', x2: '12', y2: '12' }],
    ['line', { x1: '12', y1: '16', x2: '12.01', y2: '16' }],
  ],
  history: [
    ['path', { d: 'M3 12a9 9 0 1 0 3-6.7L3 8' }],
    ['polyline', { points: '3 3 3 8 8 8' }],
    ['polyline', { points: '12 7 12 12 15 14' }],
  ],
  vertical_align_top: [
    ['line', { x1: '4', y1: '4', x2: '20', y2: '4' }],
    ['polyline', { points: '8 12 12 8 16 12' }],
    ['line', { x1: '12', y1: '8', x2: '12', y2: '20' }],
  ],
  vertical_align_bottom: [
    ['line', { x1: '4', y1: '20', x2: '20', y2: '20' }],
    ['polyline', { points: '8 12 12 16 16 12' }],
    ['line', { x1: '12', y1: '4', x2: '12', y2: '16' }],
  ],
  sync: [
    ['polyline', { points: '23 4 23 10 17 10' }],
    ['polyline', { points: '1 20 1 14 7 14' }],
    ['path', { d: 'M3.51 9a9 9 0 0 1 14.85-3.36L23 10' }],
    ['path', { d: 'M20.49 15a9 9 0 0 1-14.85 3.36L1 14' }],
  ],
  description: [
    ['path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }],
    ['polyline', { points: '14 2 14 8 20 8' }],
    ['line', { x1: '8', y1: '13', x2: '16', y2: '13' }],
    ['line', { x1: '8', y1: '17', x2: '13', y2: '17' }],
  ],
  input_circle: [
    ['circle', { cx: '12', cy: '12', r: '10' }],
    ['polyline', { points: '12 8 16 12 12 16' }],
    ['line', { x1: '8', y1: '12', x2: '16', y2: '12' }],
  ],
  edit: [
    ['path', { d: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' }],
    ['path', { d: 'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' }],
  ],
  chat_bubble: [
    ['path', { d: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' }],
  ],
};

/**
 * Create an inline SVG element for the requested icon name.
 * @param {string} name
 * @param {Document} [doc=document]
 * @returns {SVGSVGElement}
 */
export function createIconSvg(name, doc = document) {
  const svg = doc.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');

  const primitives = ICON_DEFINITIONS[name] || ICON_DEFINITIONS.description;
  for (const [tag, attrs] of primitives) {
    const el = doc.createElementNS(SVG_NS, tag);
    for (const [key, val] of Object.entries(attrs)) {
      el.setAttribute(key, val);
    }
    svg.appendChild(el);
  }
  return svg;
}

/**
 * Create a `<span class="material-symbols-outlined">` containing an inline SVG icon.
 * Preserves the `.material-symbols-outlined` selector contract used by existing CSS & JS.
 * @param {string} name
 * @param {{ filled?: boolean, fontSize?: string, opacity?: string, doc?: Document }} [options]
 * @returns {HTMLSpanElement}
 */
export function createIcon(name, options = {}) {
  const { filled = false, fontSize = '', opacity = '', doc = document } = options;
  const span = doc.createElement('span');
  span.className = filled ? 'material-symbols-outlined filled' : 'material-symbols-outlined';
  span.dataset.icon = name;
  span.setAttribute('aria-hidden', 'true');
  if (fontSize) span.style.fontSize = fontSize;
  if (opacity) span.style.opacity = opacity;
  span.appendChild(createIconSvg(name, doc));
  return span;
}

/**
 * Replace the icon inside an existing `.material-symbols-outlined` span.
 * @param {HTMLElement|null} span
 * @param {string} name
 */
export function setIcon(span, name) {
  if (!span) return;
  span.dataset.icon = name;
  span.setAttribute('aria-hidden', 'true');
  span.replaceChildren(createIconSvg(name, span.ownerDocument || document));
}

/**
 * Hydrate any static `<span class="material-symbols-outlined" data-icon="...">` elements
 * inside `root` into inline SVG icons (used on page init).
 * @param {ParentNode} [root=document]
 */
export function renderInlineIcons(root = document) {
  const doc = root.ownerDocument || root;
  root.querySelectorAll('.material-symbols-outlined').forEach((span) => {
    const name = span.dataset.icon || span.textContent.trim();
    if (!name || span.querySelector('svg')) return;
    span.dataset.icon = name;
    span.setAttribute('aria-hidden', 'true');
    span.replaceChildren(createIconSvg(name, doc));
  });
}

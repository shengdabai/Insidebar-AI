import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createExternalLinkElement, sanitizeToFragment } from '../modules/html-utils.js';
import { createIcon, setIcon, renderInlineIcons, ICON_DEFINITIONS } from '../modules/icons.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

describe('store-review & accessibility hardening regressions', () => {
  it('runs non-watch vitest from npm test', () => {
    const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
    expect(pkg.scripts.test).toBe('vitest run');
  });

  it('removes external fonts.googleapis.com dependencies from extension pages', () => {
    for (const rel of ['sidebar/sidebar.html', 'options/options.html']) {
      const html = readFileSync(path.join(root, rel), 'utf8');
      expect(html).not.toMatch(/fonts\.googleapis\.com/i);
    }
  });

  it('ensures every target="_blank" link in HTML has rel="noopener noreferrer"', () => {
    for (const rel of ['sidebar/sidebar.html', 'options/options.html']) {
      const doc = new DOMParser().parseFromString(readFileSync(path.join(root, rel), 'utf8'), 'text/html');
      for (const link of doc.querySelectorAll('a[target="_blank"]')) {
        const relTokens = (link.getAttribute('rel') || '').split(/\s+/);
        expect(relTokens).toContain('noopener');
        expect(relTokens).toContain('noreferrer');
      }
    }
  });

  it('ensures window.open fallbacks pass noopener,noreferrer', () => {
    for (const rel of ['sidebar/sidebar.js', 'options/options.js']) {
      const src = readFileSync(path.join(root, rel), 'utf8');
      const calls = [...src.matchAll(/window\.open\(([^)]+)\)/g)];
      expect(calls.length).toBeGreaterThan(0);
      for (const [, args] of calls) {
        expect(args).toMatch(/noopener,noreferrer/);
      }
    }
  });

  it('renders offline SVG icons for every icon used in sidebar.html and modules/icons.js', () => {
    const doc = new DOMParser().parseFromString(readFileSync(path.join(root, 'sidebar/sidebar.html'), 'utf8'), 'text/html');
    const spans = [...doc.querySelectorAll('.material-symbols-outlined')];
    expect(spans.length).toBeGreaterThan(15);
    for (const span of spans) {
      const name = span.getAttribute('data-icon');
      expect(name, 'data-icon attribute').toBeTruthy();
      expect(ICON_DEFINITIONS[name], `ICON_DEFINITIONS[${name}]`).toBeDefined();
      expect(span.querySelector('svg')).not.toBeNull();
    }

    const icon = createIcon('star', { filled: true, fontSize: '14px' });
    expect(icon.classList.contains('filled')).toBe(true);
    expect(icon.querySelector('svg')).not.toBeNull();
    setIcon(icon, 'history');
    expect(icon.dataset.icon).toBe('history');
    expect(icon.querySelector('svg')).not.toBeNull();

    const host = document.createElement('div');
    const stub = document.createElement('span');
    stub.className = 'material-symbols-outlined';
    stub.textContent = 'check';
    host.appendChild(stub);
    renderInlineIcons(host);
    expect(stub.dataset.icon).toBe('check');
    expect(stub.querySelector('svg')).not.toBeNull();
  });

  it('sanitizeToFragment strips active payloads and preserves safe markup without innerHTML', () => {
    const frag = sanitizeToFragment('<p>Safe <strong>bold</strong></p><script>evil()</script><a href="https://example.invalid" onclick="x()">Link</a>');
    const wrap = document.createElement('div');
    wrap.appendChild(frag);
    expect(wrap.querySelector('script')).toBeNull();
    expect(wrap.querySelector('strong')?.textContent).toBe('bold');
    const a = wrap.querySelector('a');
    expect(a?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(a?.getAttribute('target')).toBe('_blank');
    expect(a?.hasAttribute('onclick')).toBe(false);
  });

  it('createExternalLinkElement renders hardened anchor for http(s) URLs and span for unsafe URLs', () => {
    const safe = createExternalLinkElement('https://example.invalid/chat', 'Today', 'cls', 'Open');
    expect(safe.tagName).toBe('A');
    expect(safe.getAttribute('rel')).toBe('noopener noreferrer');
    expect(safe.getAttribute('target')).toBe('_blank');

    const unsafe = createExternalLinkElement('javascript:alert(1)', 'Today', 'cls', 'Open');
    expect(unsafe.tagName).toBe('SPAN');
    expect(unsafe.textContent).toBe('Today');
  });

  it('guards CJK IME composition (isComposing and keyCode === 229) across enter-behavior scripts', () => {
    const dir = path.join(root, 'content-scripts');
    const files = readdirSync(dir).filter(f => f.startsWith('enter-behavior-') && f !== 'enter-behavior-utils.js');
    expect(files.length).toBeGreaterThanOrEqual(8);
    for (const file of files) {
      const src = readFileSync(path.join(dir, file), 'utf8');
      expect(src, file).toMatch(/event\.isComposing\s*\|\|\s*event\.keyCode\s*===\s*229/);
    }
  });
});

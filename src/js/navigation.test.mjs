import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initNavigation } from './navigation.js';

const sections = ['universe', 'uptime', 'community-pool', 'apps'];

test('navigation and panels match the four supported routes and retain the institutional footer', () => {
  const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
  const routes = (attribute) => Array.from(html.matchAll(new RegExp(`\\b${attribute}="([^"]+)"`, 'g')), (match) => match[1]);
  assert.deepEqual(routes('data-section'), sections);
  assert.deepEqual(routes('data-view'), sections);
  assert.match(html, /<\/main>\s*<footer class="site-footer">[\s\S]*?<span class="lab-signature">© 2026 <a href="https:\/\/helyx\.helyxlab\.workers\.dev\/">HelyxLab<\/a><\/span>/);
});

test('legacy Helyx bookmarks open Universe on load and after hash changes', (t) => {
  let onHashChange;
  const location = { hash: '#helyx' };
  const buttons = sections.map((section) => {
    let onClick;
    return {
      dataset: { section },
      classList: { toggle() {} },
      addEventListener(_event, callback) { onClick = callback; },
      click() { onClick(); },
      setAttribute(_name, value) { this.current = value; },
      removeAttribute() { delete this.current; },
    };
  });
  const views = sections.map((view) => ({ dataset: { view }, classList: { toggle() {} } }));
  const mocks = {
    document: { querySelectorAll: (selector) => selector === '[data-section]' ? buttons : views },
    location,
    history: { replaceState(_state, _title, hash) { location.hash = hash; } },
    window: { addEventListener(_event, callback) { onHashChange = callback; } },
  };
  for (const [key, value] of Object.entries(mocks)) {
    const before = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { value, configurable: true });
    t.after(() => {
      if (before) Object.defineProperty(globalThis, key, before);
      else delete globalThis[key];
    });
  }

  function assertActive(section) {
    assert.equal(location.hash, `#${section}`);
    assert.deepEqual(views.filter(({ hidden }) => !hidden).map(({ dataset }) => dataset.view), [section]);
    assert.deepEqual(buttons.filter(({ current }) => current === 'page').map(({ dataset }) => dataset.section), [section]);
  }

  initNavigation();
  assertActive('universe');
  location.hash = '#apps';
  onHashChange();
  assertActive('apps');
  location.hash = '#helyx';
  onHashChange();
  assertActive('universe');
});

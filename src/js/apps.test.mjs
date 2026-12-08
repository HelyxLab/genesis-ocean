import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderApps } from '../../scripts/render-apps.mjs';
import { initApps } from './apps.js';

const registry = JSON.parse(readFileSync(new URL('../../public/ecosystem-registry.json', import.meta.url), 'utf8'));
const template = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');

test('registry v1 contains 53 entries across seven categories', () => {
  assert.equal(registry.schemaVersion, 1);
  assert.equal(registry.entries.length, 53);
  assert.deepEqual(registry.categories.map(({ id }) => id), [
    'explore', 'wallets', 'defi', 'dapps-science', 'network-tools', 'dev', 'ecosystem',
  ]);
  const counts = registry.categories.map(({ id }) => registry.entries.filter((entry) => entry.category === id).length);
  assert.deepEqual(counts, [9, 3, 2, 9, 4, 21, 5]);
});

test('curated listings preserve stable IDs and carry public source references', () => {
  const expected = [
    ['liveraven-explorer', 'explore', 'application'],
    ['community-api', 'dev', 'service'],
    ['genesisd', 'dev', 'software'],
    ['phaseflow', 'network-tools', 'application'],
    ['thirdweb-genesisl1', 'dev', 'external_integration'],
    ['cipher-nodes', 'ecosystem', 'service'],
    ['anode', 'explore', 'application'],
    ['anode-services', 'dev', 'documentation'],
    ['lcserve-infra', 'dev', 'service'],
    ['basement', 'dev', 'service'],
    ['stavr-explorer', 'explore', 'external_integration'],
    ['atomscan-genesisl1', 'explore', 'external_integration'],
    ['pingpub-cosmoscan', 'explore', 'external_integration'],
    ['cosmos-directory-registry', 'dev', 'external_integration'],
    ['aviaone-docs', 'dev', 'documentation'],
    ['cordtus-validator-monitoring', 'dev', 'tool'],
    ['cordtus-txfees', 'dev', 'cli'],
    ['gl1-seq', 'dapps-science', 'software'],
    ['gl1-atlas', 'dapps-science', 'application'],
    ['birds-dragons', 'ecosystem', 'application'],
    ['firsttensor', 'dev', 'service'],
    ['utsa-explorer', 'explore', 'application'],
    ['utsa-services', 'dev', 'documentation'],
    ['vicky-infra', 'dev', 'documentation'],
    ['liveraven-archive', 'dev', 'service'],
    ['chessnetv2', 'dapps-science', 'application'],
  ];
  for (const [id, category, entityType] of expected) {
    const entry = registry.entries.find((record) => record.id === id);
    assert.ok(entry, `Missing curated listing for ${id}`);
    assert.equal(entry.category, category);
    assert.equal(entry.entityType, entityType);
    assert.match(entry.verifiedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(entry.sources.length > 0, `Missing sources for ${id}`);
    for (const { url } of entry.sources) {
      const source = new URL(url);
      assert.equal(source.protocol, 'https:');
      assert.ok(!source.username && !source.password);
    }
    assert.equal(entry.media, undefined, `Unexpected external media for ${id}`);
  }
});

test('BasementNodes references credit Cordtus and pin sources separately from card destinations', () => {
  for (const id of ['cordtus-validator-monitoring', 'cordtus-txfees']) {
    const entry = registry.entries.find((record) => record.id === id);
    assert.match(entry.name, /^BasementNodes /);
    assert.match(entry.description, /\bCordtus\b/);
    assert.equal(entry.maintainer.name, 'BasementNodes');
    assert.match(entry.url, /^https:\/\/gist\.github\.com\/Cordtus\/[a-f0-9]{32}$/);
    const [source] = entry.sources;
    assert.equal(new URL(source.url).origin, 'https://gist.github.com');
    assert.equal(source.url.slice(0, source.url.lastIndexOf('/')), entry.url);
    assert.match(source.url, /\/[a-f0-9]{40}$/);
    assert.equal(entry.license, undefined);
  }
});

test('curated metadata preserves exact validator monikers and distinct chess references', () => {
  const entries = new Map(registry.entries.map((entry) => [entry.id, entry]));
  assert.equal(entries.get('firsttensor').validatorMoniker, 'FirstTensor.com');
  assert.equal(entries.get('utsa-explorer').validatorMoniker, '𝐥𝐞𝐬𝐧𝐢𝐤 | 𝐔𝐓𝐒𝐀');
  assert.equal(entries.get('utsa-services').validatorMoniker, '𝐥𝐞𝐬𝐧𝐢𝐤 | 𝐔𝐓𝐒𝐀');
  assert.equal(entries.get('liveraven-archive').validatorMoniker, 'LiveRaveN');
  const gl1x = entries.get('gl1x-chess');
  const v2 = entries.get('chessnetv2');
  assert.equal(gl1x.url, 'https://gl1x.com/dapps/chess');
  assert.equal(v2.url, 'https://genesisl1.com/chessnetv2.html');
  for (const entry of [gl1x, v2]) {
    assert.ok(entry.sources.some(({ url }) => url === 'https://genesisl1.com/chess.html'));
  }
});

test('related resources resolve to distinct entries', () => {
  const ids = new Set(registry.entries.map(({ id }) => id));
  for (const entry of registry.entries) {
    const relatedIds = new Set();
    for (const { id, relationship } of entry.relatedRecords ?? []) {
      assert.ok(ids.has(id) && id !== entry.id, `Invalid related entry ${id} for ${entry.id}`);
      assert.ok(!relatedIds.has(id), `Duplicate related entry ${id} for ${entry.id}`);
      assert.ok(relationship.trim(), `Missing relationship to ${id} for ${entry.id}`);
      relatedIds.add(id);
    }
  }
});

test('generated Apps cards, icons, links and counts match the registry in order', () => {
  const html = renderApps(template, registry);
  assert.equal(renderApps(template, registry), html);
  assert.doesNotMatch(template, /data-app-card\b|data-apps-filter=/);
  assert.doesNotMatch(html, /<!-- ecosystem:/);
  const apps = html.match(/<section\b[^>]*\bdata-view="apps"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(apps, 'Missing Apps section');
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"' };
  const textContent = (text) => text?.trim().replace(/&(amp|lt|gt|quot);/g, (_, entity) => entities[entity]);

  const filters = [...apps.matchAll(/<button\b[^>]*\bdata-apps-filter="([^"]+)" aria-pressed="(true|false)">([^<]*)<span class="apps-filter-count">(\d+)<\/span>/g)];
  const expectedFilters = [{ id: 'all', label: 'All' }, ...registry.categories];
  assert.deepEqual(filters.map(([, id, pressed, label, count]) => ({
    id, pressed: pressed === 'true', label: textContent(label), count: Number(count),
  })), expectedFilters.map(({ id, label }) => ({
    id, label, pressed: id === 'all',
    count: registry.entries.filter(({ category }) => id === 'all' || id === category).length,
  })));

  const cards = [...apps.matchAll(/<article\b([^>]*\bdata-app-card\b[^>]*)>([\s\S]*?)<\/article>/g)];
  const entries = cards.map(([, attrs, card]) => {
    const id = attrs.match(/\bdata-app-id="([^"]+)"/)?.[1];
    const category = attrs.match(/\bdata-category="([^"]+)"/)?.[1];
    const field = (name) => textContent(card.match(new RegExp(`class="app-card-${name}">([^<]*)<`))?.[1]);
    const link = card.match(/<a class="app-card-action" href="([^"]+)" target="_blank" rel="noopener noreferrer" aria-label="([^"]+)">/);
    assert.ok(link, `Missing accessible external link for ${id}`);
    const icon = card.match(/class="app-card-icon" aria-hidden="true">\s*<svg[^>]*>([\s\S]*?)<\/svg>/)?.[1];
    assert.ok(icon, `Missing decorative icon for ${id}`);
    return {
      id, name: field('title'), category, badge: field('badge'),
      description: field('description'), endpoint: field('endpoint'),
      url: textContent(link[1]), linkLabel: textContent(link[2]),
      icon: [...icon.matchAll(/<(\w+) ([^>]+)><\/\1>/g)].map(([, tag, attributes]) => ({
        tag,
        ...Object.fromEntries([...attributes.matchAll(/(\w+)="([^"]*)"/g)]
          .map(([, key, value]) => [key, textContent(value)])),
      })),
    };
  });
  assert.deepEqual(entries, registry.entries.map(({ id, name, category, badge, description, endpoint, url, linkLabel, icon }) => ({
    id, name, category, badge, description, endpoint, url, icon,
    linkLabel: linkLabel ?? `Open ${name} in a new tab`,
  })));

  const [first, ...rest] = registry.entries;
  const entriesWithMetadata = [{ ...first, entityType: 'service' }, ...rest];
  assert.equal(renderApps(template, { ...registry, entries: entriesWithMetadata }), html);
});

test('registry rejects unsupported versions, missing fields, duplicate IDs and unresolved categories', () => {
  assert.throws(() => renderApps(template, { ...registry, schemaVersion: 2 }), /schema version/);
  assert.throws(() => renderApps(template, { ...registry, entries: [] }), /requires categories and entries/);
  assert.throws(() => renderApps(template, {
    ...registry, categories: [...registry.categories, registry.categories[0]],
  }), /duplicate category/);

  const original = registry.entries[0];
  for (const [changes, error] of [
    [{ name: '' }, /nonempty text/],
    [{ id: registry.entries[1].id }, /duplicate entry ID/],
    [{ category: 'unknown' }, /unknown category/],
    [{ category: 'all' }, /unknown category/],
  ]) {
    assert.throws(() => renderApps(template, {
      ...registry, entries: [{ ...original, ...changes }, ...registry.entries.slice(1)],
    }), error);
  }
});

test('registry blocks unsafe, duplicate and deprecated destinations', () => {
  for (const [url, error] of [
    ['javascript:alert(1)', /public HTTPS URL/],
    ['https://example.org:invalid', /public HTTPS URL/],
    ['https://user:password@example.org', /public HTTPS URL/],
    ['https://GL1X.COM:443/dapps/chess', /duplicate URL/],
    ['https://explorer.genesisl1.org./old', /deprecated explorer destination/],
  ]) {
    assert.throws(() => renderApps(template, {
      ...registry, entries: [{ ...registry.entries[0], url }, ...registry.entries.slice(1)],
    }), error);
  }
  assert.ok(registry.entries.every(({ endpoint }) => endpoint !== 'explorer.genesisl1.org'));
});

test('registry escapes text and rejects executable SVG markup', () => {
  const entry = { ...registry.entries[0], name: '<script>"&</script>' };
  const html = renderApps(template, { ...registry, entries: [entry] });
  assert.ok(html.includes('&lt;script&gt;&quot;&amp;&lt;/script&gt;'));
  assert.doesNotMatch(html, /<script>"&<\/script>/);

  assert.throws(() => renderApps(template, {
    ...registry, entries: [{ ...entry, icon: [{ tag: 'script' }] }],
  }), /unsupported SVG shape/);
  assert.throws(() => renderApps(template, {
    ...registry, entries: [{ ...entry, icon: [{ tag: 'path', d: 'M0 0', onload: 'alert(1)' }] }],
  }), /unsupported SVG attribute/);
  assert.throws(() => renderApps(template, {
    ...registry, entries: [{ ...entry, icon: [{ tag: 'path' }] }],
  }), /nonempty text/);
});

test('initApps returns null safely when container is not found', () => {
  const controller = initApps({ container: null });
  assert.equal(controller, null);
});

test('initApps controls category filtering and updates element states', () => {
  const makeButton = (filter, isActive = false) => {
    const listeners = {};
    return {
      dataset: { appsFilter: filter },
      classList: {
        toggle(cls, val) {
          if (val) this.classes.add(cls);
          else this.classes.delete(cls);
        },
        contains(cls) { return this.classes.has(cls); },
        classes: new Set(isActive ? ['is-active'] : []),
      },
      attributes: { 'aria-pressed': isActive ? 'true' : 'false' },
      setAttribute(k, v) { this.attributes[k] = String(v); },
      getAttribute(k) { return this.attributes[k]; },
      addEventListener(evt, fn) { listeners[evt] = fn; },
      click() { if (listeners.click) listeners.click(); },
    };
  };

  const makeCard = (category) => ({
    dataset: { category },
    hidden: false,
  });

  const buttons = [
    makeButton('all', true),
    makeButton('explore'),
    makeButton('wallets'),
    makeButton('dev'),
  ];

  const cards = [
    makeCard('explore'),
    makeCard('explore'),
    makeCard('wallets'),
    makeCard('dev'),
  ];

  const emptyState = { hidden: true };

  const container = {
    querySelectorAll(selector) {
      if (selector === '[data-apps-filter]') return buttons;
      if (selector === '[data-app-card]') return cards;
      return [];
    },
    querySelector(selector) {
      if (selector === '[data-apps-empty]') return emptyState;
      return null;
    },
  };

  const controller = initApps({ container });
  assert.ok(controller);
  assert.equal(controller.getActiveCategory(), 'all');
  assert.equal(controller.getVisibleCount(), 4);

  // Switch to 'explore'
  const visibleExplore = controller.setCategory('explore');
  assert.equal(visibleExplore, 2);
  assert.equal(controller.getActiveCategory(), 'explore');
  assert.equal(buttons[0].attributes['aria-pressed'], 'false');
  assert.equal(buttons[0].classList.contains('is-active'), false);
  assert.equal(buttons[1].attributes['aria-pressed'], 'true');
  assert.equal(buttons[1].classList.contains('is-active'), true);
  assert.equal(cards[0].hidden, false);
  assert.equal(cards[1].hidden, false);
  assert.equal(cards[2].hidden, true);
  assert.equal(cards[3].hidden, true);
  assert.equal(emptyState.hidden, true);

  // Click on 'wallets' button
  buttons[2].click();
  assert.equal(controller.getActiveCategory(), 'wallets');
  assert.equal(controller.getVisibleCount(), 1);
  assert.equal(cards[2].hidden, false);
  assert.equal(cards[0].hidden, true);

  // Switch to empty category
  const visibleNone = controller.setCategory('defi');
  assert.equal(visibleNone, 0);
  assert.equal(emptyState.hidden, false);

  // Switch back to 'all'
  controller.setCategory('all');
  assert.equal(controller.getVisibleCount(), 4);
  assert.equal(emptyState.hidden, true);
});

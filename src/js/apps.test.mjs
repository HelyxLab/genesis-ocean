import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderApps } from '../../scripts/render-apps.mjs';
import { initApps } from './apps.js';

const registry = JSON.parse(readFileSync(new URL('../../public/ecosystem-registry.json', import.meta.url), 'utf8'));
const template = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');

test('registry v1 contains 56 entries across eight categories', () => {
  assert.equal(registry.schemaVersion, 1);
  assert.equal(registry.entries.length, 56);
  assert.deepEqual(registry.categories.map(({ id }) => id), [
    'explore', 'wallets', 'defi', 'dapps-science', 'network-tools', 'dev', 'ecosystem', 'validator-node-tools',
  ]);
  const counts = registry.categories.map(({ id }) => registry.entries.filter((entry) => entry.category === id).length);
  assert.deepEqual(counts, [10, 3, 2, 9, 3, 7, 5, 17]);
});

test('curated listings preserve stable IDs and carry public source references', () => {
  const expected = [
    ['liveraven-explorer', 'explore', 'application'],
    ['community-api', 'validator-node-tools', 'service'],
    ['genesisd', 'validator-node-tools', 'software'],
    ['phaseflow', 'validator-node-tools', 'application'],
    ['gl1-watch', 'validator-node-tools', 'application'],
    ['thirdweb-genesisl1', 'dev', 'external_integration'],
    ['cipher-nodes', 'ecosystem', 'service'],
    ['anode', 'explore', 'application'],
    ['anode-services', 'validator-node-tools', 'documentation'],
    ['lcserve-infra', 'validator-node-tools', 'service'],
    ['basement', 'validator-node-tools', 'service'],
    ['stavr-explorer', 'explore', 'external_integration'],
    ['atomscan-genesisl1', 'explore', 'external_integration'],
    ['pingpub-cosmoscan', 'explore', 'external_integration'],
    ['cosmos-directory-registry', 'dev', 'external_integration'],
    ['aviaone-docs', 'validator-node-tools', 'documentation'],
    ['cordtus-validator-monitoring', 'validator-node-tools', 'tool'],
    ['cordtus-txfees', 'dev', 'cli'],
    ['gl1-seq', 'dapps-science', 'software'],
    ['gl1-atlas', 'dapps-science', 'application'],
    ['birds-dragons', 'ecosystem', 'application'],
    ['firsttensor', 'validator-node-tools', 'service'],
    ['utsa-explorer', 'explore', 'application'],
    ['utsa-services', 'validator-node-tools', 'documentation'],
    ['vicky-infra', 'validator-node-tools', 'documentation'],
    ['vicky-explorer', 'explore', 'application'],
    ['vicky-node-guides', 'validator-node-tools', 'documentation'],
    ['liveraven-archive', 'validator-node-tools', 'service'],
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

test('GL1Infra keeps its existing infrastructure ID and links to distinct Genesis L1 resources', () => {
  const entries = new Map(registry.entries.map((entry) => [entry.id, entry]));
  const infra = entries.get('vicky-infra');
  const explorer = entries.get('vicky-explorer');
  const guide = entries.get('vicky-node-guides');
  assert.equal(infra.url, 'https://vickypulsican.com/');
  assert.equal(infra.validatorMoniker, 'Vicky_Pulsican');
  assert.ok(infra.aliases.includes('GL1Infra'));
  const card = renderApps(template, registry)
    .match(/<article\b[^>]*data-app-id="vicky-infra"[\s\S]*?<\/article>/)?.[0];
  assert.ok(card, 'Missing Vicky_Pulsican infrastructure card');
  assert.match(card, /<p class="app-card-credit">Vicky_Pulsican<\/p>/);
  assert.doesNotMatch(card, /Validator <bdi>/);
  assert.match(card, /data-search="[^"]*\bGL1Infra\b/);
  assert.equal(infra.repository, 'https://github.com/VickyPulsican/GenesisL1-Infrastructure');
  assert.equal(explorer.url, 'https://explorer.vickypulsican.com/#/genesisl1');
  assert.equal(guide.url, 'https://vicky-pulsican.gitbook.io/vicky_pulsican-docs/mainnet/genesisl1');
  assert.deepEqual(infra.relatedRecords.map(({ id }) => id), [explorer.id, guide.id]);
  for (const resource of [infra, explorer, guide]) {
    assert.equal(resource.maintainer.name, 'Vicky_Pulsican');
    assert.ok(resource.sources.some(({ url }) => url === resource.url));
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

test('rendered attribution preserves exact monikers and indexes plain-text aliases and original credits', () => {
  const html = renderApps(template, registry);
  const cards = new Map([...html.matchAll(/<article\b[^>]*data-app-id="([^"]+)"[\s\S]*?<\/article>/g)]
    .map(([card, id]) => [id, card]));
  const entries = new Map(registry.entries.map((entry) => [entry.id, entry]));

  for (const [id, maintainer] of [['helyx-names', 'Helyx'], ['phaseflow', 'HelyxLab']]) {
    const entry = entries.get(id);
    assert.equal(entry.maintainer.name, maintainer);
    assert.equal(entry.communityIdentity, '✦Helyx✦');
    assert.equal(entry.validatorMoniker, '✦Helyx✦');
    assert.match(cards.get(id), /<p class="app-card-credit">✦Helyx✦<\/p>/);
    assert.doesNotMatch(cards.get(id), /Validator <bdi>✦Helyx✦<\/bdi>/);
    assert.ok(cards.get(id).match(/data-search="([^"]+)"/)[1].split(' ').includes(maintainer));
  }

  for (const [id, moniker, alias] of [
    ['unmask-crypto', '⬢ 𝐅𝐢𝐫𝐬𝐭𝐁𝐥𝐨𝐜𝐤 | Unmask ⬢', 'First Block'],
    ['cipher-nodes', '⚡CipherNodes⚡', 'CipherNodes'],
    ['anode', 'AlxVoy ⚡ ANODE.TEAM', 'AlxVoy Anode Team'],
    ['anode-services', 'AlxVoy ⚡ ANODE.TEAM', 'AlxVoy Anode Team'],
    ['stavr-explorer', '🔥STAVR🔥 REStake ON✅', 'STAVR REStake ON'],
    ['utsa-services', '𝐥𝐞𝐬𝐧𝐢𝐤 | 𝐔𝐓𝐒𝐀', 'lesnik UTSA'],
    ['cordtus-validator-monitoring', 'Basement⚡Nodes', 'Basement Nodes'],
  ]) {
    const card = cards.get(id);
    const searchIndex = card.match(/data-search="([^"]+)"/)[1];
    assert.ok(card.includes(`Validator <bdi>${moniker}</bdi>`), id);
    assert.ok(searchIndex.includes(moniker) && searchIndex.includes(alias), id);
  }
  assert.match(cards.get('cordtus-validator-monitoring'), />BasementNodes<\/p>[\s\S]*>Source by Cordtus<\/p>/);
});

test('classification labels are nonexclusive and scoped to the documented resource', () => {
  const entries = new Map(registry.entries.map((entry) => [entry.id, entry]));
  assert.deepEqual(entries.get('helyx-names').classifications, ['built-on', 'built-for']);
  assert.deepEqual(entries.get('chessnetv2').classifications, ['built-for']);
  assert.deepEqual(entries.get('cordtus-validator-monitoring').classifications, ['supports']);
  assert.deepEqual(entries.get('atomscan-genesisl1').classifications, ['built-on', 'supports']);
  assert.deepEqual(entries.get('broccoli').classifications, ['built-for']);
  assert.ok(entries.get('broccoli').sources.some(({ url }) =>
    url === 'https://github.com/GenesisL1/Broccoli/blob/main/README.md#part-of-genesisl1'));

  const html = renderApps(template, registry);
  const helyxNames = html.match(/<article\b[^>]*data-app-id="helyx-names"[\s\S]*?<\/article>/)[0];
  assert.match(helyxNames, /<li>Built on Genesis L1<\/li><li>Built for Genesis L1<\/li>/);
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

test('the directory links to each GitHub issue form and submission search', () => {
  const html = renderApps(template, registry);
  const navigation = html.match(/<nav class="apps-contributions" aria-label="[^"]+">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navigation, 'Missing named contribution navigation');
  const links = [...navigation.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)];
  const forms = new Map([
    ['Submit a Project', 'ecosystem-submit.yml'],
    ['Suggest an Update', 'ecosystem-update.yml'],
    ['Report an Issue', 'ecosystem-issue.yml'],
    ['Request Removal', 'ecosystem-removal.yml'],
  ]);
  assert.deepEqual(links.map(([, , name]) => name), [...forms.keys(), 'View Submissions']);

  for (const [, href, name] of links) {
    const url = new URL(href);
    assert.equal(url.origin, 'https://github.com');
    if (name === 'View Submissions') {
      assert.equal(url.pathname, '/HelyxLab/genesis-ocean/issues');
      assert.equal(url.searchParams.get('q'), 'is:issue in:title "Ecosystem Directory"');
      continue;
    }
    const file = forms.get(name);
    assert.equal(url.pathname, '/HelyxLab/genesis-ocean/issues/new');
    assert.equal(url.searchParams.get('template'), file);
    const form = readFileSync(new URL(`../../.github/ISSUE_TEMPLATE/${file}`, import.meta.url), 'utf8');
    assert.ok(form.startsWith(`name: ${name}\n`));
    assert.match(form, /^title: "Ecosystem Directory: /m);
  }
});

test('Ecosystem navigation retains the Apps route and directory title', () => {
  const html = renderApps(template, registry);
  assert.match(html, /<button\b[^>]*data-section="apps">Ecosystem<\/button>/);
  assert.match(html, /<section\b[^>]*id="apps" data-view="apps" aria-labelledby="apps-title"[^>]*>/);
  assert.match(html, /<h1 id="apps-title">Ecosystem Directory<\/h1>/);
  assert.match(html, /<input\b[^>]*id="apps-search"[^>]*placeholder="Name or keyword"/);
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
  const entry = { ...registry.entries[0], relatedRecords: [], name: '<script>"&</script>' };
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
  const status = { textContent: '' };
  let input, clearFilters;
  const search = { value: '', addEventListener: (_type, fn) => { input = fn; }, focus() { this.focused = true; } };
  const clear = { addEventListener: (_type, fn) => { clearFilters = fn; } };
  cards[0].dataset.search = 'UTSA 𝐥𝐞𝐬𝐧𝐢𝐤';
  cards[2].dataset.search = 'UTSA Wallet';

  const container = {
    querySelectorAll(selector) {
      if (selector === '[data-apps-filter]') return buttons;
      if (selector === '[data-app-card]') return cards;
      return [];
    },
    querySelector(selector) {
      if (selector === '[data-apps-empty]') return emptyState;
      if (selector === '[data-apps-search]') return search;
      if (selector === '[data-apps-clear]') return clear;
      if (selector === '[data-apps-status]') return status;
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

  search.value = 'utsa LESNIK';
  input();
  assert.equal(controller.getVisibleCount(), 1);
  assert.equal(status.textContent, 'Showing 1 of 4 resources');
  buttons[2].click();
  assert.equal(controller.getVisibleCount(), 0);
  assert.equal(emptyState.hidden, false);
  clearFilters();
  assert.equal(search.focused, true);
  assert.equal(search.value, '');
  assert.equal(controller.getActiveCategory(), 'all');
  assert.equal(controller.getVisibleCount(), 4);
});

test('archiving hides a card and its related links while preserving its reserved ID', () => {
  const target = 'gl1x-api-reference';
  const entries = registry.entries.map((entry) => entry.id === target ? { ...entry, state: 'archived' } : entry);
  const archived = renderApps(template, { ...registry, entries });
  assert.doesNotMatch(archived, /data-app-id="gl1x-api-reference"|href="https:\/\/gl1x\.com\/api-reference"/);
  assert.match(archived, /Showing 55 of 55 resources/);
  assert.throws(() => renderApps(template, { ...registry, entries: [...entries, registry.entries.find(({ id }) => id === target)] }), /duplicate entry ID/);
  assert.match(renderApps(template, registry), /data-app-id="gl1x-api-reference"/);
});

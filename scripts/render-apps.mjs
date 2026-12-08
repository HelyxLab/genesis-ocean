const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const svgAttributes = {
  circle: ['cx', 'cy', 'r'],
  line: ['x1', 'y1', 'x2', 'y2'],
  path: ['d'],
  polygon: ['points'],
  polyline: ['points'],
  rect: ['x', 'y', 'width', 'height'],
};

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function requireText(value, field) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`Ecosystem registry requires nonempty text for ${field}`);
  }
}

function getDestination(url, id) {
  const destination = URL.parse(url);
  if (!url.startsWith('https://') || !destination || destination.username || destination.password) {
    throw new Error(`Ecosystem registry requires a public HTTPS URL for ${id}`);
  }
  if (destination.hostname.replace(/\.$/, '') === 'explorer.genesisl1.org') {
    throw new Error(`Ecosystem registry uses the deprecated explorer destination for ${id}`);
  }
  return destination.href;
}

function renderIcon(icon, id) {
  if (!Array.isArray(icon) || !icon.length) {
    throw new Error(`Ecosystem registry requires an icon for ${id}`);
  }

  return icon.map(({ tag, ...attributes }) => {
    if (typeof tag !== 'string' || !Object.hasOwn(svgAttributes, tag)) {
      throw new Error(`Ecosystem registry has an unsupported SVG shape for ${id}: ${tag}`);
    }
    const requiredAttributes = svgAttributes[tag];
    const allowedAttributes = tag === 'rect' ? [...requiredAttributes, 'rx', 'ry'] : requiredAttributes;
    for (const name of requiredAttributes) requireText(attributes[name], `${id}.icon.${name}`);
    const geometry = Object.entries(attributes).map(([name, value]) => {
      if (!allowedAttributes.includes(name)) {
        throw new Error(`Ecosystem registry has an unsupported SVG attribute for ${id}: ${name}`);
      }
      requireText(value, `${id}.icon.${name}`);
      return `${name}="${escapeHtml(value)}"`;
    }).join(' ');
    return `                    <${tag} ${geometry}></${tag}>`;
  }).join('\n');
}

function renderFilter({ id, label }, count) {
  const active = id === 'all';
  return `              <button class="apps-filter-btn${active ? ' is-active' : ''}" type="button" data-apps-filter="${id}" aria-pressed="${active}">
                ${escapeHtml(label)} <span class="apps-filter-count">${count}</span>
              </button>`;
}

function renderCard({ id, name, category, badge, description, endpoint, url, linkLabel, icon }) {
  return `              <article class="app-card" data-app-card data-app-id="${id}" data-category="${category}">
                <div class="app-card-header">
                  <div class="app-card-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
${renderIcon(icon, id)}
                    </svg>
                  </div>
                  <span class="app-card-badge">${escapeHtml(badge)}</span>
                </div>
                <div class="app-card-body">
                  <h2 class="app-card-title">${escapeHtml(name)}</h2>
                  <p class="app-card-description">${escapeHtml(description)}</p>
                </div>
                <div class="app-card-footer">
                  <span class="app-card-endpoint">${escapeHtml(endpoint)}</span>
                  <a class="app-card-action" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(linkLabel ?? `Open ${name} in a new tab`)}">
                    <span>Open</span>
                    <svg class="external-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>
              </article>`;
}

function insertMarkup(html, name, markup) {
  const parts = html.split(`              <!-- ecosystem:${name} -->`);
  if (parts.length !== 2) throw new Error(`Apps template requires one ${name} marker`);
  return parts.join(markup);
}

export function renderApps(html, registry) {
  if (registry?.schemaVersion !== 1) throw new Error('Unsupported ecosystem registry schema version');
  const { categories, entries } = registry;
  if (!Array.isArray(categories) || !categories.length || !Array.isArray(entries) || !entries.length) {
    throw new Error('Ecosystem registry requires categories and entries');
  }

  const counts = new Map();
  for (const { id, label } of categories) {
    requireText(id, 'category.id');
    requireText(label, `${id}.label`);
    if (!idPattern.test(id) || id === 'all' || counts.has(id)) {
      throw new Error(`Ecosystem registry has an invalid or duplicate category: ${id}`);
    }
    counts.set(id, 0);
  }

  const ids = new Set();
  const destinations = new Set();
  const cards = entries.map((entry) => {
    const { id, category, url, linkLabel } = entry;
    for (const field of ['id', 'name', 'badge', 'description', 'endpoint', 'url']) {
      requireText(entry[field], `${id}.${field}`);
    }
    if (linkLabel !== undefined) requireText(linkLabel, `${id}.linkLabel`);
    if (!idPattern.test(id) || ids.has(id)) {
      throw new Error(`Ecosystem registry has an invalid or duplicate entry ID: ${id}`);
    }
    if (!counts.has(category)) throw new Error(`Ecosystem registry has an unknown category for ${id}: ${category}`);
    const destination = getDestination(url, id);
    if (destinations.has(destination)) throw new Error(`Ecosystem registry has a duplicate URL for ${id}: ${url}`);

    ids.add(id);
    destinations.add(destination);
    counts.set(category, counts.get(category) + 1);
    return renderCard(entry);
  });

  const filters = [renderFilter({ id: 'all', label: 'All' }, entries.length)];
  filters.push(...categories.map((category) => renderFilter(category, counts.get(category.id))));
  const htmlWithFilters = insertMarkup(html, 'filters', filters.join('\n'));
  return insertMarkup(htmlWithFilters, 'cards', cards.join('\n\n'));
}

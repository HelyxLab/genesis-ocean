/**
 * Initializes search and category filtering for the Ecosystem Directory.
 *
 * @param {object} [options]
 * @param {Element|null} [options.container] Root element for the apps section
 * @returns {object|null} Controller API
 */
export function initApps({ container = globalThis.document?.querySelector('[data-view="apps"]') } = {}) {
  if (!container) return null;

  const buttons = [...container.querySelectorAll('[data-apps-filter]')];
  const cards = [...container.querySelectorAll('[data-app-card]')];
  const emptyState = container.querySelector('[data-apps-empty]');
  const search = container.querySelector('[data-apps-search]');
  const clear = container.querySelector('[data-apps-clear]');
  const status = container.querySelector('[data-apps-status]');
  const normalize = (value) => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
  const searchable = cards.map((card) => normalize(card.dataset.search ?? ''));
  let activeCategory = 'all';

  function setCategory(category) {
    activeCategory = category;
    const terms = normalize(search?.value ?? '').trim().split(/\s+/).filter(Boolean);
    const counts = new Map();
    let matched = 0;
    let visibleCount = 0;

    cards.forEach((card, index) => {
      const matchesText = terms.every((term) => searchable[index].includes(term));
      const cardCategory = card.dataset.category;
      if (matchesText) {
        counts.set(cardCategory, (counts.get(cardCategory) ?? 0) + 1);
        matched += 1;
      }
      const visible = matchesText && (category === 'all' || cardCategory === category);
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    buttons.forEach((button) => {
      const filter = button.dataset.appsFilter;
      button.classList.toggle('is-active', filter === category);
      button.setAttribute('aria-pressed', String(filter === category));
      const count = button.querySelector?.('.apps-filter-count');
      if (count) count.textContent = String(filter === 'all' ? matched : counts.get(filter) ?? 0);
    });
    if (emptyState) emptyState.hidden = visibleCount > 0;
    if (status) status.textContent = `Showing ${visibleCount} of ${cards.length} resources`;
    return visibleCount;
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.appsFilter || 'all';
      setCategory(category);
    });
  });

  search?.addEventListener('input', () => setCategory(activeCategory));
  clear?.addEventListener('click', () => {
    if (search) search.value = '';
    setCategory('all');
    search?.focus();
  });
  setCategory('all');

  return Object.freeze({
    setCategory,
    getActiveCategory: () => activeCategory,
    getVisibleCount: () => cards.filter((card) => !card.hidden).length,
  });
}

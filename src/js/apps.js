/**
 * Initializes category filtering for the Apps section.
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
  let activeCategory = 'all';

  function updateFilterCounts() {
    const counts = cards.reduce((accumulator, card) => {
      const category = card.dataset.category;
      if (category) {
        accumulator[category] = (accumulator[category] || 0) + 1;
      }
      accumulator.all = (accumulator.all || 0) + 1;
      return accumulator;
    }, {});
    buttons.forEach((button) => {
      const countElement = typeof button.querySelector === 'function'
        ? button.querySelector('.apps-filter-count')
        : null;
      if (countElement) {
        countElement.textContent = String(counts[button.dataset.appsFilter] || 0);
      }
    });
  }

  function setCategory(category) {
    activeCategory = category;

    buttons.forEach((button) => {
      const match = button.dataset.appsFilter === category;
      button.classList.toggle('is-active', match);
      button.setAttribute('aria-pressed', match ? 'true' : 'false');
    });

    let visibleCount = 0;
    cards.forEach((card) => {
      const match = category === 'all' || card.dataset.category === category;
      card.hidden = !match;
      if (match) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }

    return visibleCount;
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.appsFilter || 'all';
      setCategory(category);
    });
  });

  updateFilterCounts();

  return Object.freeze({
    setCategory,
    getActiveCategory: () => activeCategory,
    getVisibleCount: () => cards.filter((card) => !card.hidden).length,
  });
}

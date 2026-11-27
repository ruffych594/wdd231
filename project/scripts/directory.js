import { initNav } from './nav.js';
import { getItems } from './data.js';
import { getView, setView } from './storage.js';
import { showItemModal, enableBackdropClose } from './modal.js';

const container = document.querySelector('#items');
const count = document.querySelector('#result-count');
const dialog = document.querySelector('#item-modal');
const filterButtons = document.querySelectorAll('.filter-btn');
const viewButtons = document.querySelectorAll('.view-btn');

initNav();
enableBackdropClose(dialog);
applyView(getView());

const allItems = await getItems();

if (allItems.length === 0) {
  count.textContent = 'Sorry, the directory could not be loaded. Please try again later.';
} else {
  renderItems(allItems);
}

function renderItems(items) {
  container.innerHTML = items.map((item) => `
    <article class="item-card">
      <p class="badge">${item.category}</p>
      <h2>${item.name}</h2>
      <p class="summary">${item.summary}</p>
      <dl class="facts-dl">
        <dt>${item.keyFactLabel}</dt><dd>${item.keyFact}</dd>
        <dt>Best for</dt><dd>${item.bestFor}</dd>
      </dl>
      <button type="button" class="btn details-btn" data-id="${item.id}">View details</button>
    </article>`).join('');
  count.textContent = `Showing ${items.length} item${items.length === 1 ? '' : 's'}`;
}

function applyView(view) {
  container.classList.toggle('grid', view === 'grid');
  container.classList.toggle('list', view === 'list');
  viewButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.view === view);
  });
}

container.addEventListener('click', (event) => {
  const button = event.target.closest('.details-btn');
  if (!button) return;
  const item = allItems.find((entry) => entry.id === Number(button.dataset.id));
  if (item) showItemModal(dialog, item);
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filterButtons.forEach((btn) => btn.setAttribute('aria-pressed', btn === button));
    const filtered = category === 'all'
      ? allItems
      : allItems.filter((item) => item.category === category);
    renderItems(filtered);
  });
});

viewButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setView(button.dataset.view);
    applyView(button.dataset.view);
  });
});

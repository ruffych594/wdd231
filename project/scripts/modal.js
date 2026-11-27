export function showItemModal(dialog, item) {
  dialog.innerHTML = `
    <div class="modal-content">
      <div class="modal-head">
        <h2 id="modal-title">${item.name}</h2>
        <button type="button" class="close-btn" aria-label="Close details">&#10005;</button>
      </div>
      <p class="badge">${item.category}</p>
      <p>${item.summary}</p>
      <dl class="facts-dl">
        <dt>${item.keyFactLabel}</dt><dd>${item.keyFact}</dd>
        <dt>Best for</dt><dd>${item.bestFor}</dd>
      </dl>
      <p>${item.details}</p>
      <p class="tip"><strong>Farmer tip:</strong> ${item.tip}</p>
    </div>`;
  dialog.setAttribute('aria-labelledby', 'modal-title');
  dialog.querySelector('.close-btn').addEventListener('click', () => dialog.close());
  dialog.showModal();
}

export function enableBackdropClose(dialog) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

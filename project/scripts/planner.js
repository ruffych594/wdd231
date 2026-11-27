import { initNav } from './nav.js';
import { getFlockSize, setFlockSize } from './storage.js';

initNav();

const flockForm = document.querySelector('#flock-form');
const flockInput = document.querySelector('#flock-size');
const needsBox = document.querySelector('#flock-needs');
const contactFlock = document.querySelector('#flock');

document.querySelector('#timestamp').value = new Date().toISOString();

const saved = getFlockSize();
if (saved) {
  flockInput.value = saved;
  contactFlock.value = saved;
  showNeeds(saved);
}

flockForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const size = Number(flockInput.value);
  if (size < 1) return;
  setFlockSize(size);
  contactFlock.value = size;
  showNeeds(size);
});

function showNeeds(hens) {
  const needs = [
    { label: 'Floor space (deep litter)', value: `${(hens / 4).toFixed(1)} m²` },
    { label: 'Layer mash per day', value: `${(hens * 0.12).toFixed(1)} kg` },
    { label: 'Layer mash per month', value: `${Math.ceil((hens * 0.12 * 30) / 50)} × 50 kg bags` },
    { label: 'Water per day', value: `${(hens * 0.25).toFixed(1)} L (more when hot)` },
    { label: 'Nest boxes', value: `${Math.ceil(hens / 5)}` },
    { label: 'Eggs per day at peak', value: `about ${Math.round(hens * 0.9)}` }
  ];

  needsBox.innerHTML = `
    <h3>For ${hens} hens you need roughly:</h3>
    <ul class="needs-list">
      ${needs.map((need) => `<li><span>${need.label}</span><strong>${need.value}</strong></li>`).join('')}
    </ul>`;
}

import { initNav } from './nav.js';
import { setFlockSize } from './storage.js';

initNav();

const params = new URLSearchParams(window.location.search);
const results = document.querySelector('#results');
const message = document.querySelector('#confirm-msg');

const requestLabels = {
  consultation: 'Starter-flock consultation',
  mailing: 'Farmers’ mailing list'
};

const fields = [
  ['first', 'First name'],
  ['last', 'Last name'],
  ['email', 'Email'],
  ['phone', 'Mobile number'],
  ['province', 'Province'],
  ['flock', 'Flock size'],
  ['request', 'Request'],
  ['experience', 'Experience'],
  ['message', 'Message'],
  ['timestamp', 'Submitted']
];

if (!params.has('first')) {
  message.textContent = 'No form details were found. Please use the form on the Farm Planner page.';
} else {
  fields.forEach(([key, label]) => {
    let value = params.get(key) || '—';
    if (key === 'request') value = requestLabels[value] || value;
    if (key === 'timestamp' && value !== '—') value = new Date(value).toLocaleString();

    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    results.append(dt, dd);
  });

  const flock = Number(params.get('flock'));
  if (flock > 0) setFlockSize(flock);
}

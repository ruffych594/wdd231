import { initNav } from './nav.js';
import { getItems } from './data.js';
import { getFlockSize, getLastVisit, setLastVisit } from './storage.js';
import { getHarareWeather, heatAdvice } from './weather.js';

const tips = [
  'Collect eggs at least twice a day to keep them clean and stop hens eating them.',
  'Layers need about 16 hours of light a day to keep laying steadily.',
  'Offer limestone grit or crushed oyster shell in a separate tray for stronger shells.',
  'Never let drinkers run dry. Even a short shortage of water can stop laying.',
  'Keep litter dry. Wet litter breeds disease and gives off ammonia.',
  'Keep new birds apart from your flock for at least two weeks before mixing.',
  'Put a footbath with disinfectant at the door of every poultry house.',
  'Record eggs collected, feed used and any deaths every day.',
  'Store eggs pointed end down in a cool, shaded place.',
  'Do not keep birds of different ages in the same house.'
];

initNav();
showGreeting();
showTip();
showSpotlight();
showWeather();

function showGreeting() {
  const greeting = document.querySelector('#greeting');
  const lastVisit = getLastVisit();
  const flock = getFlockSize();

  if (!lastVisit) {
    greeting.textContent = 'Welcome! New to layers? Start with our Farm Planner.';
  } else if (flock) {
    greeting.textContent = `Welcome back! At peak lay, your ${flock} hens could give you up to about ${flock * 6} eggs a week.`;
  } else {
    greeting.textContent = 'Welcome back! Add your flock size in the Farm Planner for personal tips.';
  }
  setLastVisit(Date.now());
}

function showTip() {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const dayOfYear = Math.floor((Date.now() - start) / 86400000);
  document.querySelector('#daily-tip').textContent = tips[dayOfYear % tips.length];
}

async function showSpotlight() {
  const box = document.querySelector('#spotlight');
  const items = await getItems();
  const breeds = items.filter((item) => item.category === 'Breed');

  if (breeds.length === 0) {
    box.innerHTML = '<p>Breed information is not available right now.</p>';
    return;
  }

  const breed = breeds[Math.floor(Math.random() * breeds.length)];
  box.innerHTML = `
    <h3>${breed.name}</h3>
    <p>${breed.summary}</p>
    <dl class="facts-dl">
      <dt>${breed.keyFactLabel}</dt><dd>${breed.keyFact}</dd>
      <dt>Best for</dt><dd>${breed.bestFor}</dd>
    </dl>
    <a href="directory.html" class="btn btn-secondary">See all breeds</a>`;
}

async function showWeather() {
  const box = document.querySelector('#weather');
  const weather = await getHarareWeather();

  if (!weather) {
    box.innerHTML = '<p>Weather is not available right now. On hot days, give extra cool water and shade.</p>';
    return;
  }

  const advice = heatAdvice(weather.max);
  box.innerHTML = `
    <p class="temp">${Math.round(weather.temp)}&deg;C</p>
    <p>Today&rsquo;s high: ${Math.round(weather.max)}&deg;C &middot; Humidity: ${weather.humidity}%</p>
    <p class="heat-level">${advice.level}</p>
    <ul>${advice.tips.map((tip) => `<li>${tip}</li>`).join('')}</ul>`;
}

// Discover page: build the places cards from JSON data and show a visit message
import { places } from "../data/discover.mjs";

// ---------- Cards ----------
const container = document.querySelector("#places");

places.forEach((place) => {
  const card = document.createElement("article");
  card.className = "place-card";
  card.style.gridArea = place.id; // named grid area: a–h

  card.innerHTML = `
    <h2>${place.name}</h2>
    <figure>
      <img src="images/${place.image}" alt="${place.alt}"
           width="300" height="200" loading="lazy">
    </figure>
    <address>${place.address}</address>
    <p>${place.description}</p>
    <button type="button" class="learn-more">Learn More</button>
  `;

  container.appendChild(card);
});

// ---------- Visit message (localStorage) ----------
const visitBox = document.querySelector("#visit-message");
const visitText = document.querySelector("#visit-text");
const closeButton = document.querySelector("#close-visit");

const msPerDay = 24 * 60 * 60 * 1000;
const now = Date.now();
const lastVisit = Number(localStorage.getItem("lastVisit-discover"));

if (!lastVisit) {
  visitText.textContent = "Welcome! Let us know if you have any questions.";
} else {
  const daysBetween = Math.floor((now - lastVisit) / msPerDay);

  if (daysBetween < 1) {
    visitText.textContent = "Back so soon! Awesome!";
  } else {
    const dayWord = daysBetween === 1 ? "day" : "days";
    visitText.textContent = `You last visited ${daysBetween} ${dayWord} ago.`;
  }
}

// Save this visit for next time
localStorage.setItem("lastVisit-discover", now);

closeButton.addEventListener("click", () => {
  visitBox.hidden = true;
});

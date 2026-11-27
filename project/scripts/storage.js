const KEYS = {
  flock: 'lhh-flock-size',
  lastVisit: 'lhh-last-visit',
  view: 'lhh-view'
};

export function getFlockSize() {
  const value = Number(localStorage.getItem(KEYS.flock));
  return value > 0 ? value : null;
}

export function setFlockSize(size) {
  localStorage.setItem(KEYS.flock, String(size));
}

export function getLastVisit() {
  return Number(localStorage.getItem(KEYS.lastVisit)) || null;
}

export function setLastVisit(time) {
  localStorage.setItem(KEYS.lastVisit, String(time));
}

export function getView() {
  return localStorage.getItem(KEYS.view) || 'grid';
}

export function setView(view) {
  localStorage.setItem(KEYS.view, view);
}

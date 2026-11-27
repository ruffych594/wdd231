const DATA_URL = 'data/items.json';
let cachedItems = null;

export async function getItems() {
  if (cachedItems) return cachedItems;
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    cachedItems = data.items;
    return cachedItems;
  } catch (error) {
    console.error('Could not load directory data:', error);
    return [];
  }
}

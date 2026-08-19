// ─── Team liveries ───────────────────────────────────────────────────────────
// Each livery is a body colour + accent colour used to paint the player's car.
// Add a new team here and it automatically appears in the menu picker.

export const LIVERIES = [
  { id: 'red', name: 'Red', body: '#e10600', accent: '#6e0f0f' },
  { id: 'orange', name: 'Orange', body: '#f07a1e', accent: '#4a2410' },
  { id: 'green', name: 'Green', body: '#1aa64b', accent: '#0c3a1e' },
  { id: 'goldblack', name: 'Black & Gold', body: '#1a1a1a', accent: '#d4af37' },
  { id: 'navy', name: 'Dark Blue', body: '#1c3f8f', accent: '#0c1e47' },
  { id: 'teal', name: 'Teal', body: '#18b6a6', accent: '#13303a' },
  { id: 'pink', name: 'Pink', body: '#ec5f9e', accent: '#5a1e3e' },
  { id: 'white', name: 'White', body: '#ececec', accent: '#c81414' },
];

export function getLivery(id) {
  return LIVERIES.find((l) => l.id === id) || LIVERIES[0];
}

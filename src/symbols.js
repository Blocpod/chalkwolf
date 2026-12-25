// ChalkWolf interface marks use the same squared ends and round joins as Terminal.
const cwMarks = {
  arrow: '<path d="M2 12h19m-7-7 7 7-7 7M3 8h4"/>',
  open: '<path d="M5 19 19 5M8 5h11v11"/><path stroke="#ff501d" d="M5 10V5"/>',
  close: '<path d="m5 5 14 14M5 19l6-6m3-3 5-5"/>',
  user: '<path fill="currentColor" stroke="none" d="M2 21 1 12 7 2l4 6 5-3 7 8-7 4-3 5-5-3Z"/><circle cx="14" cy="11" r="1.55" stroke="none" fill="#191a16"/><circle cx="21" cy="12" r="2.6" fill="#ff541b" stroke="none"/>',
  gear: '<path d="M5 3v9m0 4v5M12 3v3m0 4v11M19 3v11m0 4v3"/><path d="M3 12h4v4H3zM17 14h4v4h-4z"/><circle cx="12" cy="8" r="2.5" fill="#ff501d" stroke="none"/>',
  search:
    '<path d="M17 10c0 4-2.5 7-7 7s-7-3-7-7 2.5-7 7-7 7 3 7 7Zm-2 5 6 6"/><path d="M7 10q0-3 3-3" stroke="#f44c1c"/>',
  book: '<path d="M12 7 3 4v13l9 3 9-3V4l-9 3Zm0 1v12"/><path stroke="#ff501d" d="M7 6v5"/>',
  spark:
    '<path d="M8 3h8m-6 0v6L3 19q-1 2 2 2h14q3 0 2-2L14 9V3M7 15l4-1 6 1"/><circle stroke="none" fill="#ff501d" cx="13" cy="17.7" r="1.5"/>',
  mix: '<path d="M2 7h4c5 0 6 10 11 10h4m-3-3 3 3-3 3M2 17h4q2 0 3-2m5-6q1-2 3-2h4m-3-3 3 3-3 3"/><circle cx="11.6" cy="12" r="2.3" fill="#ff501d" stroke="none"/>',
  notes:
    '<path d="M6 3h14v18H6zM3 7h4m-4 5h4m-4 5h4M11 8h5m-5 4h3"/><path stroke="#ff501d" d="M16 17v4"/>',
  grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3z"/><circle cx="17.5" cy="17.5" r="4" fill="#ff501d" stroke="none"/>',
  rows: '<path d="M9 5h12M9 12h12M9 19h12M3 12h1m-1 7h1"/><path d="M3 5h1" stroke="#ff501d"/>',
  compass:
    '<path d="M20 4 15 15 4 20 9 9Z M9 9l6 6"/><circle cx="4" cy="4" r="2" fill="#ff501d" stroke="none"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9q0-2 3-2 3 0 3 2t-3 4v.5m0 3v.3"/>',
};
function icon(name) {
  return `<svg aria-hidden="true" class="cwMark" viewBox="0 0 24 24">${cwMarks[name === 'shuffle' ? 'mix' : name] || ''}</svg>`;
}

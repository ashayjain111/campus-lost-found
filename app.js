function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    document.querySelector('#storage').textContent = 'Browser storage is unavailable. Changes may be lost when you reload.';
  }
}
const form = document.querySelector('#report');
const search = document.querySelector('#search');
const filter = document.querySelector('#filter');
const results = document.querySelector('#results');
const entries = load('campus-reports', [
  { id: 'example-1', type: 'Found', title: 'Blue water bottle', place: 'North Library', details: 'Insulated bottle near the second-floor study desks.' },
  { id: 'example-2', type: 'Lost', title: 'Blue bottle', place: 'North Library', details: 'Last seen after an afternoon study session.' },
  { id: 'example-3', type: 'Found', title: 'Canvas tote', place: 'Student Center', details: 'Left beside the west entrance.' }
]);
function render() {
  const query = search.value.trim().toLowerCase();
  results.replaceChildren();
  for (const entry of entries) {
    const status = entry.resolved ? 'Resolved' : entry.type;
    if (filter.value !== 'All' && filter.value !== status) continue;
    if (![entry.title, entry.place, entry.details].join(' ').toLowerCase().includes(query)) continue;
    const row = document.createElement('li');
    const matches = entries.filter(other => !other.resolved && other.type !== entry.type &&
      other.place.trim().toLowerCase() === entry.place.trim().toLowerCase());
    const title = document.createElement('strong');
    title.textContent = entry.title;
    const detail = document.createElement('p');
    detail.textContent = [status, entry.place, entry.details].join(' · ');
    row.append(title, detail);
    if (!entry.resolved && matches.length) {
      const match = document.createElement('p');
      match.textContent = 'Possible matches at this location: ' + matches.map(item => item.title).join(', ');
      row.append(match);
    }
    const button = document.createElement('button');
    button.textContent = entry.resolved ? 'Reopen' : 'Mark returned';
    button.onclick = () => {
      entry.resolved = !entry.resolved;
      save('campus-reports', entries);
      render();
    };
    row.append(button);
    results.append(row);
  }
  if (!results.children.length) {
    const empty = document.createElement('li');
    empty.textContent = 'No reports match the current filters.';
    results.append(empty);
  }
}
form.onsubmit = event => {
  event.preventDefault();
  const entry = Object.fromEntries(new FormData(form));
  for (const key of Object.keys(entry)) entry[key] = entry[key].trim();
  if (!entry.title || !entry.place || !entry.details) return;
  entries.unshift({ ...entry, id: crypto.randomUUID() });
  save('campus-reports', entries);
  search.value = '';
  filter.value = 'All';
  form.reset();
  render();
};
search.oninput = render;
filter.onchange = render;
render();

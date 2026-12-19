import {checkAdventForm, checkAdventPhotos, indexAdventAddresses, searchAdventAddresses} from './model.js';

const el = id => document.getElementById(id);
const query = el('query'), select = el('address'), status = el('address-status');
const photos = el('photos'), removePhotos = el('remove-photos'), gallery = el('preview-photos');
const preview = el('preview');
let addresses = [], photoUrls = [], previewGeneration = 0;

function fieldError(id, message = '') {
  const error = el(id + '-error');
  error.textContent = message;
  error.hidden = !message;
  if (message) el(id).setAttribute('aria-invalid', 'true');
  else el(id).removeAttribute('aria-invalid');
}

function clearPreview() {
  previewGeneration += 1;
  preview.hidden = true;
  gallery.replaceChildren();
  for (const url of photoUrls) URL.revokeObjectURL(url);
  photoUrls = [];
}

query.addEventListener('input', () => {
  const matches = searchAdventAddresses(addresses, query.value);
  select.replaceChildren(new Option(matches.length ? 'Vyber adresu' : 'Nejdřív vyhledej adresu', ''));
  for (const {id, name, sub} of matches) select.add(new Option(name + ' · ' + sub, id));
  select.disabled = !matches.length;
  status.textContent = matches.length === 20 ? 'Prvních 20 výsledků. Pro přesnější výběr dopiš číslo domu.'
    : matches.length ? 'Vyber adresu ze seznamu.'
    : query.value.trim() ? 'Žádná odpovídající adresa.' : 'Zadej ulici nebo část města a číslo domu.';
  fieldError('address');
  clearPreview();
});

for (const id of ['day', 'address', 'alt']) el(id).addEventListener('input', () => {
  fieldError(id);
  clearPreview();
});
photos.addEventListener('change', () => {
  fieldError('photos', checkAdventPhotos(Array.from(photos.files)));
  removePhotos.hidden = !photos.files.length;
  clearPreview();
});
removePhotos.addEventListener('click', () => {
  photos.value = '';
  photos.dispatchEvent(new Event('change'));
  photos.focus();
});
window.addEventListener('pagehide', clearPreview);

el('draft').addEventListener('submit', async event => {
  event.preventDefault();
  clearPreview();
  const result = checkAdventForm({day: el('day').value, addressId: select.value, alt: el('alt').value}, addresses);
  const files = Array.from(photos.files), photoError = checkAdventPhotos(files);
  for (const id of ['day', 'address', 'alt']) fieldError(id, result.errors?.[id]);
  fieldError('photos', photoError);
  const first = Object.keys(result.errors ?? {})[0] || (photoError ? 'photos' : null);
  if (first) {
    (first === 'address' && select.disabled ? query : el(first)).focus();
    return;
  }
  const generation = previewGeneration;
  const images = files.map(file => {
    const img = document.createElement('img');
    img.alt = result.draft.alt;
    img.src = URL.createObjectURL(file);
    photoUrls.push(img.src);
    return img;
  });
  try {
    await Promise.all(images.map(img => img.decode()));
  } catch {
    if (generation !== previewGeneration) return;
    clearPreview();
    fieldError('photos', 'Některou fotografii se nepodařilo načíst. Vyber jiné snímky.');
    photos.focus();
    return;
  }
  if (generation !== previewGeneration) return;
  el('preview-title').textContent = 'Okénko č. ' + result.draft.day;
  el('preview-address').textContent = result.draft.address + ' · ' + result.draft.part;
  el('preview-alt').textContent = result.draft.alt;
  gallery.replaceChildren(...images);
  preview.hidden = false;
  preview.focus();
});

try {
  const response = await fetch('../../data/search.json');
  if (!response.ok) throw new Error('address index unavailable');
  addresses = indexAdventAddresses((await response.json()).addresses);
  if (!addresses.length) throw new Error('address index empty');
  query.disabled = false;
  el('preview-button').disabled = false;
  status.textContent = 'Zadej ulici nebo část města a číslo domu.';
} catch {
  status.textContent = 'Adresy se nepodařilo načíst. Obnov stránku nebo ji spusť podle návodu v repozitáři.';
}

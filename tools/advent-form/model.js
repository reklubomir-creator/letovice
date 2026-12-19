import {correctedAddresses} from '../../src/address-corrections.js';
import {validateAdventDraft} from '../../src/advent-admin-draft.js';

const norm = value => String(value).normalize('NFD').replace(/\p{M}/gu, '')
  .toLocaleLowerCase('cs').trim().replace(/\s*\/\s*/g, '/');

export function indexAdventAddresses(rows) {
  return correctedAddresses(rows).map(([street, number, part], i) => {
    const name = (street || part) + ' ' + number;
    const sub = part === 'Letovice' ? part : 'Letovice · ' + part;
    return {id: String(i), name, sub, number: number.replace(/^ev[.]/, ''),
      key: norm(name), terms: norm(name + ' ' + sub)};
  });
}

export function searchAdventAddresses(addresses, query, limit = 20) {
  const key = norm(query);
  if (!key) return [];
  const tokens = key.split(/\s+/);
  return addresses.filter(address => tokens.every(t => !/^\d/.test(t)
    ? address.terms.includes(t)
    : address.number.startsWith(t) || address.number.split('/').some(n => n.startsWith(t))))
    .sort((a, b) => Number(b.key === key) - Number(a.key === key)
      || a.name.localeCompare(b.name, 'cs', {numeric: true}) || a.sub.localeCompare(b.sub, 'cs'))
    .slice(0, limit);
}

export function checkAdventForm({day, addressId, alt}, addresses) {
  const address = addresses.find(row => row.id === addressId);
  return validateAdventDraft({day, address: address?.name, part: address?.sub, alt}, addresses);
}

export function checkAdventPhotos(files) {
  if (files.length > 4) return 'Vyber nejvýše čtyři fotografie.';
  for (const file of files) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
      return 'Použij pouze fotografie ve formátu JPG, PNG nebo WebP.';
    if (!file.size || file.size > 10_000_000) return 'Každá fotografie musí mít velikost do 10 MB.';
  }
  return '';
}

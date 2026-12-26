// Enquiry bag persisted in localStorage; fires 'bag:change' for the live header counter.
const KEY = 'vs-bag';
let memory = null;

export function readBag() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return memory ?? [];
  }
}

function writeBag(items) {
  memory = items;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* private mode: keep in memory for this session */
  }
  window.dispatchEvent(new CustomEvent('bag:change', { detail: items }));
}

export function addToBag(item) {
  const items = readBag().slice();
  const existing = items.find((i) => i.slug === item.slug && i.size === item.size && i.finish === item.finish);
  if (existing) existing.qty += item.qty;
  else items.push(item);
  writeBag(items);
  window.dispatchEvent(new CustomEvent('bag:add', { detail: item }));
}

export function setBagQty(index, qty) {
  const items = readBag().slice();
  if (qty <= 0) items.splice(index, 1);
  else items[index] = { ...items[index], qty };
  writeBag(items);
}

export function clearBag() {
  writeBag([]);
}

export function bagCount() {
  return readBag().reduce((sum, i) => sum + i.qty, 0);
}

export const STOCK_DURATION = (5 * 60 + 26) * 60 * 1000;
export const PRICES = [4, 21, 20, 9, 8];
export const STORAGE_KEY = 'lkwg-random-shop-v1';
const TYPES = ['袜子', '背包', '帽子', '鞋子', '手饰'];

export function drawStock(catalog, random = Math.random) {
  const used = new Set();
  return TYPES.map((kind, slot) => {
    const matches = catalog.filter(item => item.kind === kind && !used.has(item.image));
    const pool = matches.length ? matches : catalog.filter(item => !used.has(item.image));
    if (!pool.length) throw new Error('商店没有足够的商品');
    const item = pool[Math.floor(random() * pool.length)];
    used.add(item.image);
    return { image: item.image, slot, revealed: false, purchased: false };
  });
}

export function newState(catalog, now = Date.now(), balance = 177, crystals = 0, inventory = []) {
  return { balance, crystals, inventory, expiresAt: now + STOCK_DURATION, stock: drawStock(catalog) };
}

export function loadState(catalog, storage, now = Date.now()) {
  let saved;
  try { saved = JSON.parse(storage.getItem(STORAGE_KEY)); } catch { /* Invalid local data starts fresh. */ }
  if (!saved || !Number.isSafeInteger(saved.balance) || saved.balance < 0 ||
      !Number.isSafeInteger(saved.crystals) || saved.crystals < 0 ||
      !Array.isArray(saved.inventory) || !Array.isArray(saved.stock)) {
    return newState(catalog, now);
  }
  const valid = new Set(catalog.map(item => item.image));
  const inventory = saved.inventory.filter(image => valid.has(image));
  const stockValid = saved.stock.length === 5 && saved.stock.every((item, i) =>
    item && item.slot === i && valid.has(item.image) &&
    typeof item.revealed === 'boolean' && typeof item.purchased === 'boolean');
  if (!stockValid || !Number.isFinite(saved.expiresAt) || saved.expiresAt <= now) {
    return { ...saved, inventory, stock: drawStock(catalog), expiresAt: now + STOCK_DURATION };
  }
  return { ...saved, inventory };
}

export function reveal(state, slot) {
  if (!state.stock[slot] || state.stock[slot].revealed) return state;
  return { ...state, stock: state.stock.map((item, index) =>
    index === slot ? { ...item, revealed: true } : item) };
}

export function purchase(state, slot) {
  const item = state.stock[slot];
  if (!item || !item.revealed || item.purchased) return { state, result: 'unavailable' };
  const price = PRICES[slot];
  if (state.balance < price) return { state, result: 'insufficient' };
  return { result: 'ok', state: {
    ...state, balance: state.balance - price,
    inventory: [...state.inventory, item.image],
    stock: state.stock.map((entry, index) => index === slot ? { ...entry, purchased: true } : entry)
  } };
}

export function refresh(state, catalog, now = Date.now()) {
  return { ...state, stock: drawStock(catalog), expiresAt: now + STOCK_DURATION };
}

export function formatRemaining(milliseconds) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  const rest = seconds % 60;
  return hours ? `${hours}小时${String(minutes).padStart(2, '0')}分${String(rest).padStart(2, '0')}秒`
    : `${minutes}分${String(rest).padStart(2, '0')}秒`;
}

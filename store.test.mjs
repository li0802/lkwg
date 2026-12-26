import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STOCK_DURATION, PRICES, STORAGE_KEY, drawStock, newState, loadState, reveal, purchase, refresh, formatRemaining } from './store.mjs';

const catalog = ['袜子', '背包', '帽子', '鞋子', '手饰'].flatMap((kind, slot) =>
  [0, 1, 2].map(i => ({ image: `${kind}-${i}.png`, kind, name: `${kind}${i}` })));
const storage = value => ({ getItem: key => key === STORAGE_KEY ? value : null });

test('draws five unique items, one from each category', () => {
  const stock = drawStock(catalog, () => 0.5);
  assert.equal(stock.length, 5);
  assert.equal(new Set(stock.map(item => item.image)).size, 5);
  assert.deepEqual(stock.map(item => catalog.find(i => i.image === item.image).kind), ['袜子', '背包', '帽子', '鞋子', '手饰']);
  assert.ok(stock.every(item => !item.revealed && !item.purchased));
});

test('revealing is free; buying once deducts price and adds collection', () => {
  const initial = newState(catalog, 1000);
  assert.equal(purchase(initial, 0).result, 'unavailable');
  const turned = reveal(initial, 1);
  assert.equal(turned.balance, 177);
  assert.equal(initial.stock[1].revealed, false);
  const { state, result } = purchase(turned, 1);
  assert.equal(result, 'ok');
  assert.equal(state.balance, 177 - PRICES[1]);
  assert.deepEqual(state.inventory, [state.stock[1].image]);
  assert.equal(purchase(state, 1).result, 'unavailable');
});

test('insufficient funds cannot purchase', () => {
  const state = { ...reveal(newState(catalog), 2), balance: 0 };
  const outcome = purchase(state, 2);
  assert.equal(outcome.result, 'insufficient');
  assert.equal(outcome.state, state);
});

test('loads saved stock and refreshes expired stock while keeping collection and balance', () => {
  const state = reveal(newState(catalog, 1000), 0);
  const saved = storage(JSON.stringify(state));
  assert.deepEqual(loadState(catalog, saved, 1001), state);
  const expired = loadState(catalog, saved, 1000 + STOCK_DURATION);
  assert.equal(expired.expiresAt, 1000 + STOCK_DURATION * 2);
  assert.ok(expired.stock.every(item => !item.revealed));
  assert.equal(expired.balance, state.balance);
  assert.deepEqual(expired.inventory, state.inventory);
});

test('invalid save recovers and manual refresh preserves ownership', () => {
  assert.equal(loadState(catalog, storage('{broken'), 0).balance, 177);
  const state = { ...newState(catalog, 1000), balance: 5, inventory: ['袜子-0.png'] };
  const updated = refresh(state, catalog, 4000);
  assert.equal(updated.balance, 5);
  assert.deepEqual(updated.inventory, state.inventory);
  assert.equal(updated.expiresAt, 4000 + STOCK_DURATION);
});

test('countdown formats durations and clamps at zero', () => {
  assert.equal(formatRemaining(STOCK_DURATION), '5小时26分00秒');
  assert.equal(formatRemaining(60999), '1分01秒');
  assert.equal(formatRemaining(-30), '0分00秒');
});

test('removed catalog items do not discard credits or remaining collection', () => {
  const state = { ...newState(catalog, 1000), balance: 32, inventory: ['袜子-0.png', '背包-0.png'] };
  const reduced = catalog.filter(item => item.image !== state.stock[0].image && item.image !== '背包-0.png');
  const restored = loadState(reduced, storage(JSON.stringify(state)), 1001);
  assert.equal(restored.balance, 32);
  assert.deepEqual(restored.inventory, ['袜子-0.png'].filter(path => reduced.some(item => item.image === path)));
  assert.ok(restored.stock.every(item => reduced.some(entry => entry.image === item.image)));
});

test('denied browser storage falls back to a usable new shop', () => {
  const denied = { getItem() { throw new Error('Storage blocked'); } };
  const state = loadState(catalog, denied, 1000);
  assert.equal(state.stock.length, 5);
  assert.equal(state.balance, 177);
});

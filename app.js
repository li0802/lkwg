import { STORAGE_KEY, PRICES, loadState, reveal, purchase, refresh, formatRemaining } from './store.mjs';

const $ = selector => document.querySelector(selector);
const cards = $('#cards');
const modal = $('#modal');
const storageReader = { getItem: key => localStorage.getItem(key) };
let catalog = [];
let state;
let lastFocused;
let toastTimer;
let flipping = false;
let lastAppliedValue = null;

function persist() { try { const value = JSON.stringify(state); localStorage.setItem(STORAGE_KEY, value); lastAppliedValue = value; } catch { notify('浏览器无法保存进度，请检查存储设置'); } }
function syncState() {
  let saved;
  try { saved = storageReader.getItem(STORAGE_KEY); } catch { return; }
  if (saved && saved !== lastAppliedValue) {
    lastAppliedValue = saved;
    state = loadState(catalog, storageReader);
    if (JSON.stringify(state) !== saved) persist();
    render();
  }
}
function notify(text) { const toast = $('#toast'); toast.textContent = text; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2800); }
function imageUrl(path) { return './' + path.split('/').map(encodeURIComponent).join('/'); }
function lookup(path) { return catalog.find(item => item.image === path); }
function render() {
  $('#balance').textContent = state.balance;
  $('#crystals').textContent = state.crystals;
  $('#collection-count').textContent = state.inventory.length;
  cards.replaceChildren(...state.stock.map((stock, i) => {
    const item = lookup(stock.image);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `card${stock.revealed ? ' revealed' : ''}${i === 3 ? ' rare' : ''}${stock.purchased ? ' purchased' : ''}`;
    button.dataset.slot = i;
    button.setAttribute('aria-label', stock.revealed ? `${item.name}，${stock.purchased ? '已购入' : PRICES[i] + ' 星币，点击购买'}` : `第 ${i + 1} 张卡片，点击翻牌`);
    if (stock.revealed) {
      const head = document.createElement('div'); head.className = 'card-head'; head.textContent = item.name;
      const img = document.createElement('img'); img.className = 'card-art'; img.src = imageUrl(item.image); img.alt = item.name; img.loading = 'lazy';
      const footer = document.createElement('div'); footer.className = 'card-footer';
      if (stock.purchased) footer.textContent = '已购入';
      else { const coin = document.createElement('span'); coin.className = 'coin'; coin.textContent = '✦'; footer.append(coin, document.createTextNode(PRICES[i])); }
      button.append(head, img, footer);
    }
    return button;
  }));
  updateTimer();
}
function updateTimer() {
  if (!state) return;
  if (Date.now() >= state.expiresAt) { syncState(); if (Date.now() < state.expiresAt) return; state = refresh(state, catalog); persist(); render(); notify('新一批商品已经上架！'); return; }
  const remaining = Math.max(0, Math.ceil((state.expiresAt - Date.now()) / 1000));
  $('#timer').textContent = `${String(Math.floor(remaining / 3600)).padStart(2, '0')}:${String(Math.floor(remaining % 3600 / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
  $('#timer').title = formatRemaining(state.expiresAt - Date.now());
}
function closeModal() { modal.hidden = true; $('#modal-content').replaceChildren(); $('#modal-actions').replaceChildren(); lastFocused?.focus(); }
function openModal(title, content, actions = []) {
  lastFocused = document.activeElement;
  $('#modal-title').textContent = title;
  const body = $('#modal-content'); body.replaceChildren();
  if (typeof content === 'string') body.textContent = content; else body.append(content);
  const footer = $('#modal-actions'); footer.replaceChildren();
  for (const { label, onClick, primary } of actions) {
    const button = document.createElement('button'); button.textContent = label; button.className = primary ? 'primary' : 'secondary'; button.addEventListener('click', onClick); footer.append(button);
  }
  modal.hidden = false; $('#modal-close').focus();
}
function showRules() {
  const content = document.createElement('div');
  content.innerHTML = '<p>五张卡片，五份未知的装扮。翻开卡片后，可以选择花费星币将它带回收藏。</p><ul><li>翻牌免费；购买才会扣除星币。</li><li>已购入的装扮会留在「我的装扮」。</li><li>货架倒计时结束后自动更新；也可以手动换一批。</li><li>这是使用仓库素材制作的本地演示，星币不涉及真实支付。</li></ul>';
  openModal('玩法规则', content, [{ label: '开始翻牌', primary: true, onClick: closeModal }]);
}
function showCollection() {
  const content = document.createElement('div');
  if (!state.inventory.length) content.innerHTML = '<p>你的收藏还空空如也。翻开卡片，找到喜欢的装扮吧！</p>';
  else {
    const grid = document.createElement('div'); grid.className = 'collection-list';
    for (const path of state.inventory) {
      const item = lookup(path); const cell = document.createElement('div'); cell.className = 'collection-item';
      const img = document.createElement('img'); img.src = imageUrl(path); img.alt = item.name; img.loading = 'lazy';
      const name = document.createElement('span'); name.textContent = item.name; name.title = item.name;
      cell.append(img, name); grid.append(cell);
    }
    content.append(grid);
  }
  openModal(`我的装扮 · ${state.inventory.length}`, content, [{ label: '返回商店', onClick: closeModal }]);
}
function confirmRefresh() {
  openModal('换一批商品？', '当前还没有购入的商品将离开货架；已购买的装扮仍留在收藏中。演示模式下刷新免费。', [
    { label: '再看看', onClick: closeModal },
    { label: '确认刷新', primary: true, onClick: () => { state = refresh(state, catalog); persist(); render(); closeModal(); notify('货架已更新，快来翻牌！'); } }
  ]);
}
function showPurchase(slot) {
  const item = lookup(state.stock[slot].image);
  if (state.stock[slot].purchased) { notify('这件装扮已在你的收藏中'); return; }
  const content = document.createElement('div');
  const img = document.createElement('img'); img.src = imageUrl(item.image); img.alt = item.name;
  img.style.cssText = 'width:120px;height:120px;object-fit:contain;display:block;margin:auto';
  const text = document.createElement('p'); text.textContent = `${item.name} · ${PRICES[slot]} 星币。当前余额 ${state.balance} 星币。`;
  content.append(img, text);
  openModal('带走这件装扮？', content, [
    { label: '再看看', onClick: closeModal },
    { label: `购买 · ${PRICES[slot]} ✦`, primary: true, onClick: () => {
      syncState();
      if (state.stock[slot].image !== item.image) { closeModal(); notify('货架已经更新，请重新选择商品'); return; }
      const outcome = purchase(state, slot);
      if (outcome.result === 'insufficient') { closeModal(); notify('星币不足，点击右上角 + 领取体验星币'); return; }
      if (outcome.result === 'ok') { state = outcome.state; persist(); render(); closeModal(); notify(`${item.name} 已加入我的装扮`); }
    } }
  ]);
}
cards.addEventListener('click', event => {
  const card = event.target.closest('.card'); if (!card || flipping) return;
  const slot = Number(card.dataset.slot);
  if (state.stock[slot].revealed) { showPurchase(slot); return; }
  flipping = true;
  card.classList.add('flipping');
  setTimeout(() => { syncState(); state = reveal(state, slot); persist(); render(); cards.querySelector(`[data-slot="${slot}"]`)?.focus(); flipping = false; }, 225);
});
$('#rules-button').addEventListener('click', showRules);
$('#timer-button').addEventListener('click', () => openModal('货架刷新时间', `本期剩余 ${formatRemaining(state.expiresAt - Date.now())}。到期后新商品自动上架，已购买的装扮不会消失。`, [{ label: '知道了', onClick: closeModal }]));
$('#inventory-button').addEventListener('click', showCollection);
$('#collection-button').addEventListener('click', showCollection);
$('#refresh-button').addEventListener('click', confirmRefresh);
$('#reroll-button').addEventListener('click', confirmRefresh);
$('#add-stars').addEventListener('click', () => { state.balance += 25; persist(); render(); notify('领取了 25 枚体验星币'); });
$('#add-crystals').addEventListener('click', () => { state.crystals += 10; persist(); render(); notify('领取了 10 枚体验星晶'); });
$('#close-button').addEventListener('click', () => { $('#closed').hidden = false; });
$('#reopen-button').addEventListener('click', () => { $('#closed').hidden = true; });
$('#modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) closeModal(); });
document.addEventListener('click', () => { if (state) syncState(); }, true);
window.addEventListener('storage', event => { if (event.key === STORAGE_KEY && state) syncState(); });
window.addEventListener('focus', () => { if (state) syncState(); });

try {
  const response = await fetch('./catalog.json');
  if (!response.ok) throw new Error('商品列表未能加载');
  catalog = await response.json();
  state = loadState(catalog, storageReader);
  try { lastAppliedValue = storageReader.getItem(STORAGE_KEY); } catch { /* Memory-only shop. */ }
  persist(); render(); setInterval(updateTimer, 1000);
} catch (error) {
  cards.innerHTML = '<div class="load-error">商品加载失败，请刷新页面重试。</div>';
  console.error(error);
}

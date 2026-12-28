import { catalog } from './catalog.js';

export const CARD_COUNT = 5;
export const TURN_MS = 460;
export const DEAL_MS = 440;

// The supplied inventory contains names and illustrations only. Prices are
// display values for this simulation. The five offers in the clip set the scale.
const prices = {
  袜子: [4,9], 鞋子: [8,16], 手饰: [6,12], 面饰: [9,18], 帽子: [20,40],
  头饰: [14,28], 头套: [22,44], 上衣: [24,48], 下装: [21,42],
  连衣: [45,90], 背包: [18,36], 玩偶服: [48,96]
};
const featured = new Set([
  '星星眼印象','白金独角兽印象','异色白金独角兽印象','星光狮印象','岚鸟印象',
  '火神印象','皇家狮鹫印象','异色霹雳迪迪印象','异色朔夜伊芙','异色星星眼印象',
  '星云旅者印象','影子剪纸印象','异色影子剪纸印象','异色布灵布灵印象','霹雳迪迪印象',
  '烈火守护印象','异色黑猫巫师印象','异色玳塔印象','异色叮叮恶魔印象','异色小丑公爵印象',
  '明朗星愿','浪漫星愿','宁静星愿','异色烟花伯爵印象','雪灵印象',
  '异色雪影娃娃','寂灭骨龙印象','异色幻影灵菇印象','异色花衣蝶','异色高脚鹬'
]);
export function makeCard(id) {
  const [kind, name] = catalog[id];
  const gold = featured.has(name);
  return { id, kind, name, gold, price:prices[kind][gold ? 1 : 0], turned:null };
}

export function createShop(random = Math.random) {
  let bag = [];
  let cursor = 0;
  const state = { round:0, cards:[], previous:null, dealt:-Infinity, opened:0 };

  function shuffle() {
    bag = catalog.map((item,id)=>id);
    for (let i=bag.length-1; i>0; --i) {
      const j = Math.floor(random()*(i+1));
      const tmp=bag[j]; bag[j]=bag[i]; bag[i]=tmp;
    }
    // Prevent a repeat even when the 179th hand exhausted the deck.
    const last = new Set(state.cards.map(c=>c.id));
    for (let i=0,j=CARD_COUNT; i<CARD_COUNT; i++) {
      if (!last.has(bag[i])) continue;
      while (last.has(bag[j])) j++;
      const tmp=bag[j]; bag[j]=bag[i]; bag[i]=tmp; j++;
    }
    cursor=0;
  }

  function deal(now, initial=false) {
    if (!initial && now-state.dealt < DEAL_MS) return false;
    if (cursor+CARD_COUNT > bag.length) shuffle();
    state.previous = initial ? null : state.cards;
    state.cards = bag.slice(cursor,cursor+CARD_COUNT).map(makeCard);
    cursor+=CARD_COUNT;
    state.dealt = initial ? -Infinity : now;
    state.opened=0;
    state.round++;
    return true;
  }

  function turn(index,now) {
    const c=state.cards[index];
    if (!c || c.turned!==null) return false;
    // A tap during the deal finishes the transition. The tap is never lost.
    state.previous=null;
    c.turned=now;
    state.opened++;
    return true;
  }

  function advance(now) {
    if (now-state.dealt >= DEAL_MS) state.previous=null;
  }
  deal(0,true);
  return {state,deal,turn,advance};
}

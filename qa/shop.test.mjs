import test from 'node:test';
import assert from 'node:assert/strict';
import {createShop,makeCard} from '../mobile/shared/shop.js';
import {catalog} from '../mobile/shared/catalog.js';
import {portrait,landscape,hit} from '../mobile/shared/layout.js';
import {resolveSafeRegions} from '../mobile/safe-layout.js';
import {createDetail} from '../mobile/scenes/detail.js';
import {createFeed} from '../mobile/scenes/feed.js';
import fs from 'node:fs/promises';
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));

function rng(){
  let n=72939;
  return ()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296};
}
test('895 pieces, unique and available offline',async()=>{
  assert.equal(catalog.length,895);
  const names=new Set();
  for(let id=0;id<catalog.length;id++) {
    const item=makeCard(id);
    const k=item.name+'|'+item.kind;
    assert.ok(!names.has(k) && item.price>0 && item.name.length>0,k);
    names.add(k);
    const image=await sharp('mobile/assets/items/'+id+'.png').metadata();
    assert.ok(image.width===256 && image.height===256 && image.hasAlpha,k);
  }
});
test('each hand is distinct and every item is reachable before the next shuffle',()=>{
  const shop=createShop(rng());
  const seen=new Set();
  let last=[];
  for(let r=1;r<=179*40;r++) {
    if (r>1)assert.ok(shop.deal(r*1000));
    const ids=shop.state.cards.map(c=>c.id);
    assert.equal(new Set(ids).size,5);
    assert.equal(shop.state.round,r);
    for(const n of ids){assert.ok(!last.includes(n));seen.add(n)}
    if(r%179===0){assert.equal(seen.size,895);seen.clear()}
    last=ids;
  }
});
test('repeated taps and refresh during animation cannot change the same result',()=>{
  const shop=createShop(rng());
  assert.ok(shop.turn(2,0));
  assert.equal(shop.turn(2,10),false);
  assert.equal(shop.turn(12,20),false);
  assert.equal(shop.state.opened,1);
  assert.ok(shop.deal(30));
  assert.equal(shop.deal(30),false);
  assert.equal(shop.state.opened,0);
  for(let n=0;n<5;n++) assert.ok(shop.turn(n,31+n*5));
  assert.equal(shop.state.opened,5);
  const snap=JSON.stringify(shop.state.cards);
  shop.advance(3e6);
  assert.equal(JSON.stringify(shop.state.cards),snap);
  assert.equal(shop.state.previous,null);
  assert.ok(shop.deal(3e6));
  assert.equal(shop.state.opened,0);
});
test('the five example pieces have the displayed reference prices',()=>{
  for(const [kind,name,price,gold] of [
    ['袜子','奇丽花印象',4,false],['下装','蹦床松鼠印象',21,false],
    ['帽子','晶石蜗印象',20,false],['袜子','星星眼印象',9,true],
    ['鞋子','混乱鱿彩印象',8,false]
  ]){
    const c=makeCard(catalog.findIndex(r=>r[0]===kind&&r[1]===name));
    assert.equal(c.price,price);assert.equal(c.gold,gold);
  }
});

function validate(l,areas=[]) {
  const all=[...l.cards,l.title,l.status,l.refresh,l.expand].filter(Boolean);
  const overlap=(a,b)=>a.x+a.w>b.x+.1 && b.x+b.w>a.x+.1 && a.y+a.h>b.y+.1 && b.y+b.h>a.y+.1;
  for(const [i,box] of all.entries()){
    const msg=JSON.stringify([l.width,l.height,i,box]);
    assert.ok(box.x>=-.1 && box.y>=-.1 && box.w>0 && box.h>0 && box.x+box.w<=l.width+.1 && box.y+box.h<=l.height+.1,msg);
    if(i<5)assert.equal(hit(l,{x:box.x+box.w/2,y:box.y+box.h/2}),i);
    for(const other of all.slice(i+1))assert.ok(!overlap(box,other),msg+' intersects '+JSON.stringify(other));
    for(const a of areas) assert.ok(!overlap(box,{x:a.left,y:a.top,w:a.right-a.left,h:a.bottom-a.top}),msg+' behind controls');
  }
}
test('3+2 on mobile, one row on desktop, no overlap across viewport shapes',()=>{
  for(const [w,h] of [[320,568],[375,667],[375,812],[390,844],[430,932],[414,896],[412,915],[720,1560],[600,960],[768,1024],[1024,768],[844,390],[1280,720],[1440,900],[1920,1080],[2560,1080],[3440,1440]]){
    const v={left:0,top:0,right:w,bottom:h}, reg=resolveSafeRegions(v,{safeArea:v});
    if(w>h)validate(landscape(reg));
    else{
      const l=portrait(reg,false); validate(l);
      assert.ok(l.cards[0].y===l.cards[2].y && l.cards[3].y>l.cards[2].y && l.cards[3].y===l.cards[4].y);
      const rail=[{left:w*.84,right:w,top:h*.43,bottom:h*.88}];
      const feed=portrait(resolveSafeRegions(v,{safeArea:{...v,top:h*.11,bottom:h*.805},avoidAreas:rail}),true,true);
      validate(feed,rail);
    }
  }
});
test('compiled font and audio included',async()=>{
  assert.ok((await fs.stat('mobile/fonts/Shop.ttf')).size>50000);
  assert.ok((await fs.stat('mobile/assets/flip.mp3')).size>2000);
});
test('Douyin opens a horizontal detail page from the portrait feed',async()=>{
  const config=JSON.parse(await fs.readFile('mobile/openplay.json','utf8'));
  assert.equal(config.feedOrientation,'portrait');
  assert.equal(config.deviceOrientation,'landscape');
  assert.ok(config.customDetailEntryButton);
  assert.match(await fs.readFile('mobile/index.html','utf8'),/name="openplay-orientation" content="landscape"/);
  const feed=createFeed(resolveSafeRegions({left:0,top:0,right:390,bottom:761},{
    safeArea:{left:12,top:116,right:378,bottom:668},
    avoidAreas:[{left:329,top:356,right:390,bottom:668}]
  }),()=>{});
  const f=feed.layout();
  assert.equal(hit(f,{x:300,y:606}),'expand');
  assert.equal(f.cards[0].y,f.cards[2].y);
  assert.ok(f.cards[3].y>f.cards[2].y);
  const center=r=>({x:r.x+r.w/2,y:r.y+r.h/2});
  for(const [width,height,top,side] of [
    [568,320,100,24],[640,360,100,28],[667,375,96,32],[740,360,90,34],
    [812,375,100,44],[844,390,100,30],[932,430,100,48],[1024,768,108,32],
    [1560,720,128,60],[1856,808,165,120]
  ]){
    const vp={left:0,top:0,right:width,bottom:height};
    const avoids=[{left:width-42,top:height-56,right:width-14,bottom:height-28}];
    const safe={left:side,right:width-side,top,bottom:height-20};
    const scene=createDetail(resolveSafeRegions(vp,{safeArea:safe,avoidAreas:avoids},'detail'));
    const d=scene.layout();
    validate(d,avoids);
    assert.equal(d.expand,null);
    assert.equal(d.cards.length,5);
    assert.ok(d.cards.every(r=>r.y===d.cards[0].y && scene.enabled(center(r))));
    assert.equal(hit(d,center(d.refresh)),'refresh');
    assert.ok(scene.enabled(center(d.refresh)));
    assert.ok(d.refresh.h>=width*88/1560-1);
    for(const r of [d.title,d.refresh,d.status,...d.cards]){
      assert.ok(r.x>=safe.left && r.y>=safe.top && r.x+r.w<=safe.right && r.y+r.h<=safe.bottom);
    }
  }
});

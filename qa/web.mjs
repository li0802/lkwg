import { chromium } from 'playwright-core';
import { fileURLToPath, pathToFileURL } from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {portrait,landscape} from '../mobile/shared/layout.js';
import {resolveSafeRegions} from '../mobile/safe-layout.js';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const folder='qa/output/web';
await fs.mkdir(folder,{recursive:true});
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',headless:true});
const errors=[];
const results=[];
const desktop=[1366,768,1,false,'desktop'];
const phone=[390,844,2,true,'phone'];
const sizes=process.argv.includes('--quick')?[desktop,phone]:[
  desktop,phone,[320,568,2,true,'small'],[412,915,2,true,'android'],
  [768,1024,1,true,'tablet'],[844,390,2,true,'rotated'],[1920,1080,1,false,'hd'],[2560,1080,1,false,'wide']
];
try {
  for(const [width,height,dpr,touch,name] of sizes){
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:dpr,hasTouch:touch,isMobile:touch});
    const issues=[];
    page.on('console',msg=>{if(['error','warning'].includes(msg.type()))issues.push(msg.text())});
    page.on('pageerror',e=>issues.push(String(e)));
    page.on('requestfailed',req=>issues.push(req.url()+' '+req.failure()?.errorText));
    const entry=path.resolve(process.env.WEB_ROOT||'web','index.html');
    await page.goto(pathToFileURL(entry).href);
    const cv=page.locator('canvas');
    const snap=async phase=>page.screenshot({path:folder+'/'+name+'-'+phase+'.png'});
    try {await page.waitForSelector('canvas[data-ready=true]',{timeout:12000})}
    catch(e){await snap('error');console.log(issues);throw e}
    await page.waitForTimeout(180);await snap('start');
    const vp={left:0,top:0,right:width,bottom:height};
    const reg=resolveSafeRegions(vp,{safeArea:vp});
    const l=width/height>=1.16?landscape(reg):portrait(reg,false);
    const click=async box=>{
      const x=Math.round(box.x+box.w*.5),y=Math.round(box.y+box.h*.5);
      if(touch) await page.touchscreen.tap(x,y);
      else await page.mouse.click(x,y);
    };
    const state=()=>cv.getAttribute('aria-label');
    await click(l.cards[2]);await page.waitForTimeout(185);await snap('flip');
    const first=await state();
    assert.match(first,/已翻1\/5/);
    await click(l.cards[2]);assert.equal(await state(),first);
    await page.waitForTimeout(410);await snap('one');
    for (const i of [4,0,1,3]){
      if(!touch && i%2)await page.keyboard.press('Digit'+(i+1));else await click(l.cards[i]);
    }
    await page.waitForTimeout(880);
    const all=await state();
    assert.match(all,/已翻5\/5/);await snap('open');
    await click(l.refresh);await page.waitForTimeout(630);
    assert.match(await state(),/第2轮 已翻0\/5/);await snap('fresh');
    await click(l.cards[0]);await page.waitForTimeout(530);
    assert.match(await state(),/第2轮 已翻1\/5/);
    const saved=await state();
    await page.setViewportSize({width:height,height:width});await page.waitForTimeout(230);
    assert.equal(await state(),saved);await snap('rotation');
    if(!touch){
      await page.keyboard.press('r');await page.waitForTimeout(520);
      assert.match(await state(),/第3轮 已翻0\/5/);
      await page.keyboard.press('Space');assert.match(await state(),/第4轮 已翻0\/5/);
    }
    results.push({name,width,height,dpr,touch,all,saved,issues});
    if(issues.length)errors.push(...issues);
    console.log(name,all,issues);
    await page.close();
  }
  await fs.writeFile(folder+'/results.json',JSON.stringify(results,null,2));
  assert.deepEqual(errors,[]);
} finally {await browser.close()}

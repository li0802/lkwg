// Additional keyboard/mouse acceptance in an unmodified CLI preview-pc
// session. This is supplemental to the CLI's scene and rendering self-test.
import {chromium} from 'playwright-core';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';
import {landscape} from '../mobile/shared/layout.js';
import {resolveSafeRegions} from '../mobile/safe-layout.js';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const session=process.argv[2] || 'pc-release-link';
const log=process.env.PC_PREVIEW_URL || (await fs.readFile('.work/'+session+'.err','utf8')+await fs.readFile('.work/'+session+'.log','utf8'));
const url=log.match(/http:\/\/127\.0\.0\.1:[^，\s]+/)?.[0];
assert.ok(url,'Local simulator is required');
const folder='qa/output/'+session+'-play';
await fs.mkdir(folder,{recursive:true});
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'});
let first=true;
try{
  const errors=[], measurements=[], hostNotices=[];
  const view={width:1440,height:810};
  const page=await browser.newPage({viewport:view,deviceScaleFactor:1});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{
    if(m.type()!=='error'&&!m.text().includes('翻牌音效不可用'))return;
    const source=m.location().url?.split('/').pop()?.split('?')[0]||'';
    // Only the local player shell requests these permissions. Keep those
    // diagnostics in the evidence and treat all other errors as failures.
    if(/^693\.[\da-f]+\.js$/.test(source) &&
      /^Permissions policy violation: (compute-pressure|focus-without-user-activation) is not allowed in this document\.$/.test(m.text())){
      hostNotices.push({source,message:m.text()});
    } else errors.push(m.text().slice(0,200));
  });
  const shape=()=>{
    const w=view.width,h=view.height;
    const vp={left:0,top:0,right:w,bottom:h};
    return landscape(resolveSafeRegions(vp,{safeArea:{...vp,top:Math.min(first?96:65,h*(first?.12:.085)),bottom:h-Math.min(78,h*.106)}}),true);
  };
  const click=async r=>page.mouse.click(r.x+r.w*.5,r.y+r.h*.5);
  const start=Date.now();
  await page.goto(url,{timeout:90000});
  const verify=async (name,expected,wait=12500)=>{
    const until=Date.now()+wait;
    let flags='',buf;
    do{
      await page.waitForTimeout(240);
      buf=await page.screenshot();
      const rects=shape().cards;
      const {data,info}=await sharp(buf).removeAlpha().raw().toBuffer({resolveWithObject:true});
      flags=rects.map(r=>{
        let dark=0,sat=0,pixels=0;
        for(let y=Math.round(r.y+r.h*.29);y<r.y+r.h*.73;y+=4)for(let x=Math.round(r.x+r.w*.14);x<r.x+r.w*.88;x+=4){
          const k=(x+y*info.width)*3;
          const [red,green,blue]=[data[k],data[k+1],data[k+2]];
          const chroma=Math.max(red,green,blue)-Math.min(red,green,blue);
          if(chroma<22 && green>26 && green<99)dark++;
          if(chroma>49 && Math.max(red,green,blue)>119)sat++;
          pixels++;
        }
        return dark/pixels>.73?'0':sat/pixels>.52?'1':'?';
      }).join('');
    }while(flags!==expected && Date.now()<until);
    await fs.writeFile(folder+'/'+name+'.png',buf);
    measurements.push({name,flags,expected,atMs:Date.now()-start});
    console.log(name,flags,Date.now()-start);
    assert.equal(flags,expected,'画面状态 '+name+' '+errors.join(' '));
  };
  await verify('01-deck','00000',60000);
  await click(shape().cards[0]);first=false;
  await page.waitForTimeout(750);
  await verify('02-first-click','10000');
  await page.keyboard.press('Digit2');
  await verify('03-key-2','11000');
  for(const index of [4,3,2]){await click(shape().cards[index]);await page.waitForTimeout(220)}
  await page.waitForTimeout(800);
  await verify('04-all','11111');
  await click(shape().refresh);await page.waitForTimeout(560);
  await verify('05-refresh','00000');
  await page.keyboard.press('Digit5');await verify('06-flip-after-refresh','00001');
  await page.keyboard.press('r');await page.waitForTimeout(600);
  await verify('07-hotkey-refresh','00000');
  await click(shape().cards[1]);await page.waitForTimeout(790);
  await verify('08-another','01000');
  view.width=1920;view.height=1080;
  await page.setViewportSize(view);await page.waitForTimeout(560);
  await verify('09-resize','01000');
  await click(shape().cards[2]);await page.waitForTimeout(680);
  await verify('10-resize-click','01100');
  await fs.writeFile(folder+'/result.json',JSON.stringify({measurements,errors,hostNotices},null,2));
  assert.deepEqual(errors,[]);
}finally{await browser.close()}

// Render promotional screenshots from the same sprites, name, prices and
// game artwork as the playable build. The photographed hands are examples.
import { chromium } from 'playwright-core';
import { build } from 'esbuild';
import {fileURLToPath,pathToFileURL} from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
await fs.mkdir('.work',{recursive:true});
await fs.mkdir('发布',{recursive:true});
await fs.mkdir('qa/output/covers',{recursive:true});
await build({entryPoints:['tools/cover-view.js'],outfile:'.work/cover-view.js',format:'iife',platform:'browser',bundle:true,charset:'utf8'});
const chrome=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'});
try {
  for(const [width,height,label] of [[1080,1920,'手机封面'],[1920,1080,'电脑封面']]) {
    const html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>@font-face{font-family:Shop;src:url(../mobile/fonts/Shop.ttf)}body{margin:0}canvas{display:block}</style><canvas width="'+width+'" height="'+height+'"></canvas><script src="cover-view.js"></script></html>';
    await fs.writeFile('.work/cover.html',html);
    const p=await chrome.newPage({viewport:{width,height}});
    p.on('pageerror',e=>console.error(e));p.on('console',m=>{if(m.type()==='error')console.log(m.text())});
    await p.goto(pathToFileURL(path.resolve('.work/cover.html')).href);
    await p.waitForSelector('canvas[data-ready=yes]',{timeout:15000});
    await p.screenshot({type:'jpeg',quality:97,path:'发布/'+label+'.jpg'});
    if(width<height) await p.screenshot({path:'qa/output/covers/crop-3x4.jpg',quality:93,clip:{x:0,y:240,width:1080,height:1440}});
    console.log(label,width,height);await p.close();
  }
}finally{await chrome.close()}

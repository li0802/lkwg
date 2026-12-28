/// <reference path="./.dy/dy.d.ts" />
import { startShop } from './shared/app.js';
import { samplePool } from './shared/audio.js';
import { createFeed } from './scenes/feed.js';
import { createDetail } from './scenes/detail.js';
import { pointerToCanvasUV } from './pointer-coordinates.js';
import { resolveSafeRegions } from './safe-layout.js';

const ready=dy.deferFeedReady();
const canvas=document.getElementById('shop');

const host={
  canvas,ready:()=>ready(),items:'assets/items',
  image(path) {
    return new Promise((resolve,reject)=>{
      const img=new Image();
      img.onload=()=>resolve(img);
      img.onerror=()=>reject(new Error('图片未加载 '+path));
      img.src=path;
    });
  },
  async font() {
    const path='fonts/Shop.ttf';
    let family=typeof dy.loadFont==='function' ? dy.loadFont(path):null;
    if(!family && typeof FontFace==='function' && document.fonts){
      const face=await new FontFace('Shop','url('+path+')').load();
      document.fonts.add(face);
      family=face.family;
    }
    return family?JSON.stringify(family)+', sans-serif':'sans-serif';
  },
  ...samplePool(src=>new Audio(src))
};
const app=startShop(host);
let snapshot=null, active='feed',pending=false, touchId=null;
let W=0,H=0;
function expand(){
  if(pending)return;
  pending=true;
  dy.enterDetail().catch(e=>console.warn('全屏入口暂时不可用',e)).finally(()=>{pending=false});
}
function layout() {
  const w=window.innerWidth,h=window.innerHeight;
  if(!(w>0 && h>0))return;
  W=w;H=h;
  const regions=resolveSafeRegions({left:0,top:0,right:W,bottom:H},snapshot,active);
  const scene=active==='detail'?createDetail(regions):createFeed(regions,expand);
  app.size(W,H,Math.min(2,window.devicePixelRatio||1),scene);
  touchId=null;
}
const sub=dy.watchSafeArea(value=>{snapshot=value;layout()});
window.addEventListener('resize',()=>{
  if(!sub?.supportsChanges)snapshot=dy.refreshSafeArea();
  layout();
});
for(const type of ['down','move','up','cancel']){
  canvas.addEventListener('pointer'+type,e=>{
    if (type==='down') {
      if(touchId!==null)return;
      touchId=e.pointerId??0;
    } else if((e.pointerId??0)!==touchId)return;
    if(type==='up'||type==='cancel')touchId=null;
    const uv=pointerToCanvasUV(e,canvas);
    app.pointer(type,uv?{x:uv.x*W,y:uv.y*H}:null);
  });
}
dy.onLifecycleChange(state=>{
  const scene=state.scene==='detail'?'detail':'feed';
  if(active!==scene || state.type==='show'||!W){
    active=scene;snapshot=dy.getSafeArea()||snapshot;layout();
  }
  if(!state.visible)touchId=null;
  app.show(state.visible!==false);
});
if(typeof dy.setPreferredFramesPerSecond==='function')dy.setPreferredFramesPerSecond(60);
window.addEventListener('pagehide',e=>{if(!e.persisted)sub?.unsubscribe()});
void app.boot();

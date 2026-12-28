// Native PC entry. OffscreenCanvas, input, assets and visibility are supplied by dy.
import { startShop } from '../mobile/shared/app.js';
import { samplePool } from '../mobile/shared/audio.js';
import { landscape, portrait } from '../mobile/shared/layout.js';
import { resolveSafeRegions, isPointInteractive } from '../mobile/safe-layout.js';

const ready=dy.deferFeedReady();
const canvas=dy.createCanvas();
const info=typeof dy.getWindowInfo==='function'?dy.getWindowInfo():dy.getSystemInfoSync();
let W=info.windowWidth,H=info.windowHeight,dpr=info.pixelRatio||1;
let snapshot=typeof dy.getSafeArea==='function'?dy.getSafeArea():null;
let scene='feed',loaded=false;
function prepare(onProgress) {
  if(loaded)return Promise.resolve();
  return new Promise((resolve,reject)=>{
    const success=()=>{loaded=true;resolve()};
    const fail=err=>reject(new Error(err?.errMsg||'服装素材包不可用'));
    const task=dy.loadSubpackage({name:'fashion',success,fail});
    if(task && typeof task.onProgressUpdate==='function'){
      task.onProgressUpdate(e=>onProgress(Math.min(1,Number(e.progress||0)/100)));
    }
  });
}
const host={
  canvas,ready:()=>ready(),fast:true,prepare,
  image(path) {
    return new Promise((resolve,reject)=>{
      const img=dy.createImage();
      img.onload=()=>resolve(img.bitmap||img);
      img.onerror=()=>reject(new Error('无法读取 '+path));
      img.src=path;
    });
  },
  async loadCards(cards,progress) {
    const pages=new Map();
    const rows=await Promise.all(cards.map(async ({id})=>{
      const page=Math.floor(id/16);
      if(!pages.has(page)) {
        pages.set(page,this.image('fashion/sheets/'+page+'.png').then(image=>({image,users:0})));
      }
      const atlas=await pages.get(page);
      atlas.users++;
      progress();
      return [id,{atlas,sx:id%4*256,sy:Math.floor((id%16)/4)*256}];
    }));
    return rows;
  },
  free(sprite) {
    if(!sprite?.atlas || --sprite.atlas.users>0)return;
    const img=sprite.atlas.image;
    if(typeof img.destroy==='function')img.destroy();else if(typeof img.close==='function')img.close();
  },
  font() {
    const family=typeof dy.loadFont==='function'?dy.loadFont('fonts/Shop.ttf'):null;
    return family?JSON.stringify(family)+', sans-serif':'sans-serif';
  },
  hover(){},
  ...samplePool(src=>{
    if(typeof dy.createInnerAudioContext!=='function')return null;
    const v=dy.createInnerAudioContext();v.src=src;return v;
  },voice=>{
    if(typeof voice.seek==='function')voice.seek(0);
    else voice.currentTime=0;
  })
};
const app=startShop(host);
function resize() {
  const viewport={left:0,top:0,right:W,bottom:H};
  const safe=snapshot?.safeArea;
  const top=scene==='feed'?Math.min(96,H*.12):Math.min(65,H*.085);
  const bottom=Math.min(78,H*.106);
  const valid=safe && safe.right>safe.left && safe.bottom>safe.top;
  const safeArea={
    left:valid?safe.left:0, right:valid?safe.right:W,
    top:Math.max(top,valid?safe.top:0),bottom:Math.min(H-bottom,valid?safe.bottom:H)
  };
  if(safeArea.bottom<=safeArea.top) {safeArea.top=top;safeArea.bottom=H-bottom}
  const avoidAreas=(snapshot?.avoidAreas||[]).filter(r=>r.bottom-r.top<H*.5);
  // The book is decorative. The playable spread stays beneath the search /
  // exit overlays and above the player controls in either presentation mode.
  for (const a of avoidAreas) {
    if(a.top<=safeArea.top+5 && a.bottom<H*.28) safeArea.top=Math.max(safeArea.top,a.bottom+5);
    if(a.bottom>=safeArea.bottom-5 && a.top>H*.72) safeArea.bottom=Math.min(safeArea.bottom,a.top-6);
  }
  const regions=resolveSafeRegions(viewport,{safeArea,avoidAreas});
  const wide=W/H>=1.16;
  app.size(W,H,Math.min(dpr,2),{
    layout:()=>wide?landscape(regions,true):portrait(regions,false),
    enabled:p=>isPointInteractive(p,regions)
  });
}
function safeChanged(v){
  if(!v?.safeArea)return;
  snapshot=v;resize();
}
resize();
if (typeof dy.onWindowResize==='function')dy.onWindowResize(e=>{
  if(!e.windowWidth||!e.windowHeight)return;
  W=e.windowWidth;H=e.windowHeight;
  if(e.pixelRatio)dpr=e.pixelRatio;
  snapshot=typeof dy.getSafeArea==='function'?dy.getSafeArea():null;resize();
});
if(typeof dy.onSafeAreaChange==='function')dy.onSafeAreaChange(safeChanged);
function pointer(type,e) {
  if(type!=='move' && e.button!==undefined && e.button!==0)return;
  const x=e.x??e.clientX, y=e.y??e.clientY;
  if(Number.isFinite(x)&&Number.isFinite(y))app.pointer(type,{x,y});
  else app.pointer('cancel');
}
if (typeof dy.onMouseDown==='function')dy.onMouseDown(e=>pointer('down',e));
if (typeof dy.onMouseMove==='function')dy.onMouseMove(e=>pointer('move',e));
if (typeof dy.onMouseUp==='function')dy.onMouseUp(e=>pointer('up',e));
if (typeof dy.onKeyDown==='function')dy.onKeyDown(e=>app.key(e));
if(typeof dy.onLifecycleChange==='function'){
  dy.onLifecycleChange(state=>{
    if(state.scene!==scene) {
      scene=state.scene||'feed';
      app.pointer('cancel');resize();
    }
    app.show(state.visible!==false && state.type!=='hide');
  });
} else app.show(true);
void app.boot();

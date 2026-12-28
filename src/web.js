import {startShop} from '../mobile/shared/app.js';
import {samplePool} from '../mobile/shared/audio.js';
import {portrait,landscape} from '../mobile/shared/layout.js';
import {resolveSafeRegions} from '../mobile/safe-layout.js';
import {pointerToCanvasUV} from '../mobile/pointer-coordinates.js';

const canvas=document.querySelector('canvas');
function describe(state) {
  const results=state.cards.map((c,i)=>c.turned!==null?[(i+1),c.kind,c.name,c.price].join(' '):((i+1)+' 未翻开'));
  canvas.setAttribute('aria-label','随机商店 第'+state.round+'轮 已翻'+state.opened+'/5。'+results.join('，')+'。数字 1 到 5 翻牌，R 或空格刷新商店。');
}
const game=startShop({
  canvas,items:'assets/items',fast:true,describe,
  reduced:window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  image(path) {
    return new Promise((resolve,reject)=>{
      const img=new Image();
      img.onload=()=>resolve(img);
      img.onerror=()=>reject(new Error('图片未加载 '+path));
      img.src=path;
    });
  },
  async font() {
    try {await document.fonts.load('36px Shop','刷新商店')}
    catch(e) {console.warn('使用系统中文字体',e)}
    return 'Shop, "Microsoft YaHei", "PingFang SC", sans-serif';
  },
  hover(active){canvas.style.cursor=active?'pointer':'default'},
  ready(){canvas.dataset.ready='true'},
  ...samplePool(path=>new Audio(path))
});
let W,H,press=null;
function fit(){
  const bounds=canvas.getBoundingClientRect();
  W=bounds.width;H=bounds.height;
  if(!W||!H)return;
  const style=getComputedStyle(document.body);
  const pad=side=>parseFloat(style.getPropertyValue('padding-'+side))||0;
  const viewport={left:0,top:0,right:W,bottom:H};
  const safeArea={left:pad('left'),top:pad('top'),right:W-pad('right'),bottom:H-pad('bottom')};
  const regions=resolveSafeRegions(viewport,{safeArea});
  const wide=W/H>=1.16;
  game.size(W,H,Math.min(2.75,window.devicePixelRatio||1),{
    layout:()=>wide?landscape(regions):portrait(regions,false),
    enabled:()=>true
  });
}
for (const type of ['down','move','up','cancel']) {
  canvas.addEventListener('pointer'+type,e=>{
    if(!e.isPrimary || (type==='down' && e.button!==0))return;
    if(type==='down'){press=e.pointerId;canvas.setPointerCapture(e.pointerId)}
    if(type==='up' || type==='cancel'){if(e.pointerId!==press)return;press=null}
    const p=pointerToCanvasUV(e,canvas);
    game.pointer(type,p?{x:p.x*W,y:p.y*H}:null);
  });
}
canvas.addEventListener('pointerleave',()=>{if(press===null)game.pointer('cancel')});
window.addEventListener('keydown',e=>{if(game.key(e))e.preventDefault()});
window.addEventListener('blur',()=>{press=null;game.pointer('cancel')});
document.addEventListener('visibilitychange',()=>game.show(!document.hidden));
window.addEventListener('resize',fit);
window.visualViewport?.addEventListener('resize',fit);
fit();
game.show(!document.hidden);
void game.boot();

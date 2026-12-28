import {createShop,DEAL_MS,TURN_MS} from './shop.js';
import {hit} from './layout.js';
import {render,loading} from './draw.js';

const textures=['night','book','back','title','star','prism','spark','flare','gold','violet','button'];
const texturePath=name=>'assets/'+name+(name==='night'?'.jpg':'.png');

export function startShop(host) {
  const shop=createShop();
  const {state}=shop;
  const a={items:new Map(),useSheets:typeof host.loadCards==='function'};
  const ui={pressed:null,hover:null,reduced:!!host.reduced};
  let pressedPoint=null, scene, layout, tick=0, raf=null, lastDraw=-Infinity, lastTick=0;
  let w=0,h=0,visible=false,ready=false,loaded=false,failed=false,progress=0;
  let font='sans-serif',gen=0,changed=true,staging=false;
  const canvas=host.canvas;
  const c=canvas.getContext('2d');

  function resetInput() { ui.pressed=null;ui.hover=null;pressedPoint=null; }
  function size(width,height,dpr,next) {
    if (!(width>0 && height>0)) return;
    const W=Math.round(width*dpr), H=Math.round(height*dpr);
    if(canvas.width!==W)canvas.width=W;
    if(canvas.height!==H)canvas.height=H;
    w=width;h=height;
    scene=next;
    layout=scene.layout();
    resetInput();
    invalidate();
  }
  function show(value) {
    if(visible===value)return;
    visible=value;
    lastTick=0;
    if(!visible) {
      resetInput();
      if(raf!==null)cancelAnimationFrame(raf);
      raf=null; host.silence?.();
    } else invalidate();
  }
  function invalidate() {
    changed=true;
    if(visible && raf===null)raf=requestAnimationFrame(frame);
  }
  function frame(ts) {
    raf=null;
    if(!visible || !layout) return;
    if (!Number.isFinite(ts))ts=Date.now();
    if(lastTick!==0) tick+=Math.max(0,Math.min(120,ts-lastTick));
    lastTick=ts;
    const animating=tick-state.dealt<DEAL_MS || state.cards.some(card=>card.turned!==null && tick-card.turned<TURN_MS+400);
    const refreshRate=ui.reduced?12:animating || host.fast?60:30;
    if(changed || tick-lastDraw>=1000/refreshRate-2) {
      lastDraw=tick;
      changed=false;
      c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
      shop.advance(tick);
      if(loaded && !failed) {
        render(c,a,font,layout,state,tick,ui);
        if(!ready) {ready=true;host.ready()}
      } else loading(c,w,h,font,progress,failed,a);
    }
    if(visible && raf===null && (loaded || changed))raf=requestAnimationFrame(frame);
  }

  async function images(cards, token, report) {
    const entries=host.loadCards ? await host.loadCards(cards,report) : await Promise.all(cards.map(async card=>{
      const im=await host.image(host.items+'/'+card.id+'.png');
      if(token===gen)report();
      return [card.id,im];
    }));
    if(token!==gen) {for(const [,img] of entries)host.free?.(img);return}
    const keep=new Set(entries.map(e=>e[0]));
    if(state.previous) for (const old of state.previous)keep.add(old.id);
    for(const [id,img] of a.items) {
      if(keep.has(id))continue;
      host.free?.(img);
      a.items.delete(id);
    }
    for(const [id,img] of entries) a.items.set(id,img);
  }

  function error(err, token) {
    if(token!==gen)return;
    console.error('备货失败',String(err?.message || err));
    failed=true;staging=false;
    invalidate();
  }
  async function boot() {
    const token=++gen;
    failed=false;progress=0;loaded=false;
    invalidate();
    let count=0;
    const bump=()=>{
      if(token!==gen)return;
      progress=Math.max(progress,++count/(textures.length+7));invalidate();
    };
    try {
      await Promise.all([
        ...textures.map(async name=>{
          if(!a[name])a[name]=await host.image(texturePath(name));
          bump();
        }),
        Promise.resolve().then(()=>host.font()).then(f=>{if(f)font=f;bump()}),
        Promise.resolve().then(()=>host.prepare?.(p=>{
          if(token===gen){progress=Math.max(progress,(count+p*5)/(textures.length+7));invalidate()}
        })).then(()=>{bump();return images(state.cards,token,bump)})
      ]);
      if(token!==gen)return;
      loaded=true;progress=1;staging=false;
      host.describe?.(state);
      invalidate();
    } catch(err){error(err,token)}
  }

  function action(target) {
    if(failed){void boot();return}
    if(!loaded || !visible || target===null)return;
    if(target==='expand') {scene.expand?.();return}
    if(target==='refresh') {
      if(staging || !shop.deal(tick))return;
      const token=++gen;
      staging=true;
      host.sound('refresh');
      images(state.cards,token,()=>{}).then(()=>{
        if(token===gen){staging=false;invalidate()}
      },e=>error(e,token));
    } else if(Number.isInteger(target)) {
      if(!shop.turn(target,tick))return;
      host.sound('flip');
    }
    host.describe?.(state);
    invalidate();
  }
  function pointer(type,p) {
    if(!visible || !layout)return;
    if(type==='cancel') {resetInput();invalidate();return}
    if(failed) {if(type==='up')void boot();return}
    if(!loaded || !p)return;
    const target=scene.enabled(p)?hit(layout,p):null;
    const enabled=typeof target!=='number'||state.cards[target].turned===null;
    const hot=enabled?target:null;
    if(type==='down'){
      ui.pressed=hot;pressedPoint=p;host.unlock?.();
    } else if(type==='move') {
      if(pressedPoint && (Math.abs(pressedPoint.x-p.x)>12||Math.abs(pressedPoint.y-p.y)>12))ui.pressed=null;
      if(host.hover) {
        if(ui.hover===hot)return;
        ui.hover=hot;host.hover(hot!==null);
      }
    } else if(type==='up'){
      const choice=ui.pressed,origin=pressedPoint;
      ui.pressed=null;pressedPoint=null;
      if(choice!==null && choice===hot && origin && Math.abs(origin.x-p.x)<14 && Math.abs(origin.y-p.y)<14) {
        if(typeof choice==='number') {ui.hover=null;host.hover?.(false)}
        action(choice);
      }
    }
    invalidate();
  }
  function key(e) {
    if(!visible||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
    const key=(e.key||'').toLowerCase();
    const code=e.code||'';
    const digit=Number(key)||Number(code.replace(/^(Digit|Numpad)/,''));
    if (digit>=1 && digit<=5) {host.unlock?.();action(digit-1);return true}
    if (key==='r'||code==='KeyR' ||key===' '||code==='Space'){host.unlock?.();action('refresh');return true}
  }
  return {size,show,boot,pointer,key};
}

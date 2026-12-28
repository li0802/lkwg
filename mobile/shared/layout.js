import { centeredBand } from '../safe-layout.js';

export const CARD_RATIO = 698/400;
export const clamp = (v,lo,hi)=>Math.max(lo,Math.min(hi,v));
export const rect = (x,y,w,h)=>({x,y,w,h});
export const contains = (r,p)=>r && p.x>=r.x && p.y>=r.y && p.x<r.x+r.w && p.y<r.y+r.h;
const centerRect = (cx,y,w,h)=>rect(cx-w/2,y,w,h);

function row(cx, top, count, w, gap) {
  const x=cx-((w+gap)*count-gap)*0.5;
  const cards=[];
  for (let i=0;i<count;i++) cards.push(rect(x+i*(w+gap),top,w,w*CARD_RATIO));
  return cards;
}

// The three-card row is allowed to use the wider band above the like/share
// rail. The two-card row and action each check their own y range separately.
export function portrait(regions, feed, allowDetail=false) {
  const {safe,viewport}=regions;
  const width=viewport.right, height=viewport.bottom;
  const unit=Math.min(width/390,height/770);
  const top=safe.top + (feed ? 4:12)*unit;
  const bottom=safe.bottom - (feed ? width/20 : 16*unit);
  const H=Math.max(1,bottom-top);
  const B=(a,b)=>centeredBand(a,b,regions,null,'feed',{gap:4*unit});
  const buttonH=Math.min(H*.15,Math.max(width*88/720,54*unit));
  const titleH=Math.min(70*unit,H*.108);
  const barH=Math.min(31*unit,H*.058);
  const gap=clamp(H*.018,5*unit,15*unit);
  const headerH=titleH+barH+gap;
  const maxSize=(H-headerH-buttonH-4*gap)/(2*CARD_RATIO);
  let size=Math.min(maxSize,width/(feed?3.29:3.24));
  // Iterate the layout because the available width changes with card height.
  let y1,y2,b1,b2,tY,bY;
  for(let i=0;i<5;i++){
    const pad=Math.max(0,H-headerH-buttonH-size*CARD_RATIO*2-gap*4);
    tY=top+pad*.23;
    y1=tY+headerH+gap*1.3+pad*.2;
    y2=y1+size*CARD_RATIO+gap+pad*.08;
    bY=y2+size*CARD_RATIO+gap*1.7+pad*.24;
    b1=B(y1,y1+size*CARD_RATIO);
    b2=B(y2,y2+size*CARD_RATIO);
    const next=Math.max(1,Math.min(size,b1.width/3.28,b2.width/2.25));
    if (Math.abs(next-size)<.1) break;
    size=next;
  }
  const cardGap=size*.079;
  const tBand=B(tY,tY+titleH);
  const barBand=B(tY+titleH,tY+headerH);
  const buttonBand=B(bY,bY+buttonH);
  const titleW=Math.min(tBand.width*.94,titleH*3.41);
  const barWidth=Math.min(barBand.width*.94,barH*6.35);
  const entry=allowDetail ? Math.min(width*.126,buttonH):0;
  const buttonW=Math.min(buttonBand.width-entry-(entry?gap:0),buttonH*4.02);
  const mainCX=buttonBand.cx-(entry ? (entry+gap)/2:0);
  return {
    vertical:true, width,height,feed,
    title:centerRect(tBand.cx,tY,titleW,titleW/3.41),
    status:centerRect(barBand.cx,tY+titleH+gap*.65,barWidth,barH),
    cards:[...row(b1.cx,y1,3,size,cardGap), ...row(b2.cx,y2,2,size,cardGap)],
    refresh:centerRect(mainCX,bY,buttonW,buttonH),
    expand:entry?rect(mainCX+buttonW/2+gap,bY+(buttonH-entry)/2,entry,entry):null
  };
}

export function landscape(regions,hosted=false) {
  const {safe,viewport}=regions;
  const width=viewport.right, height=viewport.bottom;
  const H=safe.bottom-safe.top, W=safe.right-safe.left;
  // The paper spine stays anchored to the left like the supplied book art.
  const bookW=Math.min(width*.14,height*.31);
  const l=Math.max(safe.left,bookW*1.34), r=Math.min(safe.right,width*.946);
  const available=r-l;
  const groupCX=(l+r)/2;
  const cardW=Math.max(1,Math.min(available/5.26,H*.365,W*.177));
  const cardH=cardW*CARD_RATIO;
  const gap=cardW*.061;
  const spare=H-cardH-cardW*.985;
  const cardY=safe.bottom-cardH-Math.max(.036*H,(spare-cardW*.31)*.5);
  const endX=groupCX+cardW*2.5+gap*2;
  const headSpace=cardY-safe.top;
  const titleW=Math.min(cardW*1.82,headSpace*1.63);
  const statusH=Math.min(cardW*.185,headSpace*.192);
  const buttonH=Math.min(cardW*.265,headSpace*.234);
  const titleY=cardY-titleW/3.41-buttonH-cardW*.184;
  const refresh=rect(endX-buttonH*4.02,cardY-buttonH-cardW*.094,buttonH*4.02,buttonH);
  const statusW=statusH*6.35;
  return {
    vertical:false,width,height,bookW,bookTop:hosted?safe.top+4:0,feed:false,
    title:rect(endX-titleW,titleY,titleW,titleW/3.41),
    status:rect(refresh.x-statusW-cardW*.08,refresh.y+(buttonH-statusH)*.5,statusW,statusH),
    cards:row(groupCX,cardY,5,cardW,gap),
    refresh, expand:null
  };
}

export function hit(layout,p) {
  if (!layout || !p) return null;
  if (contains(layout.refresh,p)) return 'refresh';
  if (contains(layout.expand,p)) return 'expand';
  const i=layout.cards.findIndex(c=>contains(c,p));
  return i<0 ? null : i;
}

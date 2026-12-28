import { CARD_RATIO, portrait, rect } from '../shared/layout.js';
import { centeredBand, isPointInteractive } from '../safe-layout.js';

// A phone in landscape has less usable height than a PC window because of
// the host controls. Keep the title, count and refresh button on one line.
function phoneLandscape(regions) {
  const {viewport,safe}=regions;
  const width=viewport.right,height=viewport.bottom;
  const unit=Math.min(width/844,height/390);
  const H=Math.max(1,safe.bottom-safe.top);
  const band=centeredBand(safe.top,safe.bottom,regions,null,'detail',{gap:5*unit});
  const bookW=Math.min(width*.115,height*.25,band.width*.15);
  const left=Math.max(band.left,bookW*1.47)+5*unit;
  const right=band.right-5*unit;
  const W=Math.max(1,right-left);
  const center=(left+right)*.5;
  const preferredHeight=Math.max(44,49*unit,width*88/1560);
  const topH=Math.min(preferredHeight,H*.216,W*.083);
  const sideGap=5*unit;
  const rowGap=Math.min(14*unit,H*.055);
  const cardW=Math.max(1,Math.min(W/5.29,(H-2*sideGap-topH-rowGap)/CARD_RATIO));
  const cardH=cardW*CARD_RATIO;
  const gap=cardW*.071;
  const deckW=5*cardW+4*gap;
  const headerW=Math.min(W,Math.max(deckW,topH*11.9));
  const top=safe.top+Math.max(0,(H-topH-rowGap-cardH)/2);
  const cardY=top+topH+rowGap;
  const titleW=topH*3.41;
  const barH=topH*.586;
  const buttonW=topH*4.02;
  const middle=center+(titleW-buttonW)/2;
  const cards=Array.from({length:5},(_,i)=>rect(center-deckW/2+i*(cardW+gap),cardY,cardW,cardH));
  return {
    vertical:false,touchLandscape:true,feed:false,width,height,bookW,bookTop:safe.top+2*unit,
    title:rect(center-headerW/2,top,titleW,topH),
    status:rect(middle-barH*3.175,top+(topH-barH)/2,barH*6.35,barH),
    refresh:rect(center+headerW/2-buttonW,top,buttonW,topH),
    cards,expand:null
  };
}

export function createDetail(regions) {
  // The host may deliver the scene event just before the new viewport.
  // No CSS rotation: layout and hit tests always use the same host pixels.
  const wide=regions.viewport.right>regions.viewport.bottom;
  return {
    layout:()=>wide?phoneLandscape(regions):portrait(regions,false),
    enabled:p=>isPointInteractive(p,regions)
  };
}

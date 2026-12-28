import {TURN_MS,DEAL_MS} from './shop.js';
import {clamp} from './layout.js';

const TAU=2*Math.PI;
const sat=t=>clamp(t,0,1);
const smooth=t=>t*t*(3-2*t);
const art=(c,img,x,y,w,h=w)=>{ if (img && w>0 && h>0) c.drawImage(img,x,y,w,h); };
const color='#fff8e6';
const ink='#202027';

function pill(c,x,y,w,h,bg,stroke=null,line=1) {
  const r=Math.min(h,w)/2;
  c.beginPath();
  c.moveTo(x+r,y);
  c.lineTo(x+w-r,y);
  c.arc(x+w-r,y+r,r,-Math.PI/2,Math.PI/2);
  c.lineTo(x+r,y+h);
  c.arc(x+r,y+r,r,Math.PI/2,Math.PI*1.5);
  c.closePath(); c.fillStyle=bg; c.fill();
  if(stroke) { c.strokeStyle=stroke;c.lineWidth=line;c.stroke(); }
}
export function text(c,font,s,x,y,px,col=color,align='center',limit=0) {
  c.textAlign=align; c.textBaseline='middle'; c.fillStyle=col;
  c.font=px+'px '+font;
  if(limit>0){
    const w=c.measureText(s).width;
    if(w>limit)c.font=(px*limit/w)+'px '+font;
  }
  c.fillText(s,x,y);
}

function moveStar(c,img,x,y,size,angle,alpha) {
  c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=alpha;
  art(c,img,-size/2,-size/2,size);c.restore();
}

const stars=[
  [.28,.20,.117,-.15],[.335,.115,.089,.07],[.385,.26,.076,.4],
  [.365,.39,.101,-.2],[.485,.32,.075,-.28],[.69,.135,.135,.2],
  [.90,.345,.081,-.3],[.625,.245,.051,.3],[.204,.58,.15,-.14],
  [.50,.84,.085,.16],[.95,.89,.096,.4]
];
const smallStars=Array.from({length:34},(_,i)=>[
  ((i*113+59)%347)/347,((i*167+31)%379)/379,
  .012+((i*13)%17)/540,i*.793
]);
const portraitStars=[
  [.08,.124,.133,-.16],[.205,.056,.099,.4],[.90,.205,.14,.24],
  [.797,.085,.095,.03],[.064,.456,.096,-.24],[.888,.646,.15,.3],
  [.10,.717,.21,-.25],[.765,.86,.132,.24],[.16,.92,.066,.01]
];

export function background(c,a,l,now) {
  const {width:w,height:h,bookW,vertical}=l;
  const t=now/1000;
  c.fillStyle='#17294c';c.fillRect(0,0,w,h);
  const sky=a.night, u=sky.width/2800,v=sky.height/1260;
  if(!vertical){
    c.drawImage(sky,381*u,0,2376*u,1260*v,bookW-.5,0,w-bookW+.5,h);
  } else {
    // Crop a tall spread of the sky; keep the illuminated curl at the left.
    const sw=clamp(1260*w/h*1.35,805,2050);
    c.drawImage(sky,392*u,0,sw*u,1260*v,0,0,w,h);
  }
  const spots=vertical?portraitStars:stars;
  const d=vertical?w:Math.min(w*.54,h);
  for(let i=0;i<spots.length;i++){
    const [x,y,z,rot]=spots[i], phase=t*1.32+i*2.56;
    const p=.5+.5*Math.sin(phase);
    moveStar(c,a.spark,w*x+d*.032*Math.sin(phase*.63),h*y+Math.cos(phase)*d*.021,
      d*z*(.86+.21*p),rot+Math.sin(phase)*.14,.18+.8*p*p);
  }
  for(const [x,y,z,r] of smallStars){
    const p=(Math.sin(t*1.7+r)+1)/2;
    if(p<.15)continue;
    moveStar(c,a.flare,w*x,h*y,(.45+p)*z*d,0,.9*p*p);
  }
  if(!vertical && a.book){
    const bw=bookW*548/381;
    // Use the uninterrupted paper texture as the spine. The printed upper
    // section sits below the host controls and the phone status bar.
    c.drawImage(sky,0,0,381*u,1260*v,0,0,bookW+.5,h);
    const dy=l.bookTop||0;
    if(l.touchLandscape && dy>0){
      c.fillStyle='rgba(12,26,48,.69)';
      c.fillRect(0,0,bookW+.5,dy+1);
    }
    const scale=bw/548;
    c.drawImage(a.book,381,0,167,561,bookW,dy,167*scale,561*scale);
    c.drawImage(a.book,0,0,382,131,0,dy,382*scale,131*scale);
  }
}

export function title(c,a,r) {
  const {x,y,w,h}=r;
  art(c,a.spark,x-.15*h,y-.15*h,h*1.31);
  art(c,a.title,x,y,w,h);
}

function status(c,a,font,r,s) {
  const {x,y,w,h}=r;
  const d=Math.min(h,w/6);
  const n=String(s.round).padStart(2,'0');
  pill(c,x,y,w,h,'rgba(25,25,31,.94)','#4e4c56',Math.max(.6,h*.035));
  art(c,a.star,x+d*.19,y+(h-d*.68)/2,d*.73,d*.67);
  text(c,font,'第 '+n+' 轮',x+w*.31,y+h*.49,d*.51,'#ffd169','center',w*.285);
  c.fillStyle='#67636b';c.fillRect(x+w*.51,y+h*.24,Math.max(.8,d*.043),h*.52);
  text(c,font,'已翻 '+s.opened+'/5',x+w*.744,y+h*.49,d*.5,s.opened===5?'#ffdd83':color,'center',w*.39);
}

export function refreshButton(c,a,font,r,pressed,hover,amount=1,label='刷新商店') {
  const {x,y,w,h}=r;
  const k=pressed ? .955 : hover ? 1.036 : 1;
  c.save();c.translate(x+w/2,y+h/2);c.scale(k,k);
  art(c,a.button,-w/2,-h/2,w,h);
  const size=Math.min(h*.421,w*.115);
  const centerY=-h*.049;
  const xStart=-size*2.18;
  c.save();c.translate(xStart,centerY);
  c.rotate(TAU*smooth(amount));
  c.beginPath();c.arc(0,0,size*.403,-Math.PI*.05,Math.PI*1.72);
  c.strokeStyle=ink;c.lineCap='round';c.lineWidth=size*.119;c.stroke();
  c.beginPath();c.moveTo(size*.33,-size*.57);c.lineTo(size*.34,-size*.19);
  c.lineTo(-size*.028,-size*.224);c.closePath();c.fillStyle=ink;c.fill();c.restore();
  text(c,font,label,size*.68,centerY-1,size,ink,'center',w*.62);
  c.restore();
}

function expand(c,r,pressed) {
  const cx=r.x+r.w/2,cy=r.y+r.h/2,w=r.w*(pressed ? .92 : 1);
  pill(c,cx-w*.455,cy-w*.455,w*.91,w*.91,'#212134','#f4dfb8',w*.032);
  c.save();c.translate(cx,cy);c.lineJoin='round';c.lineCap='round';
  c.lineWidth=w*.056;c.strokeStyle=color;
  for(let i=0;i<4;i++){
    c.beginPath();c.moveTo(-w*.192,-w*.072);c.lineTo(-w*.192,-w*.192);
    c.lineTo(-w*.072,-w*.192);c.stroke();c.rotate(Math.PI/2)
  }
  c.restore();
}

// Keep portrait names readable even in hosts that ignore a transformed clip.
function cardLabel(c,font,card,small) {
  if(small){
    const namePx=Math.min(51,354/card.name.length);
    text(c,font,card.name,200,46,namePx,color,'center',354);
    const width=card.kind.length*40+46;
    pill(c,200-width/2,88,width,55,card.gold?'#652b15':'#37235b',
      card.gold?'#ffcd78':'#caadff',3);
    text(c,font,card.kind,200,115,40,card.gold?'#fff0ab':'#f5edff','center',width-24);
    return;
  }
  const s=card.kind+'-'+card.name;
  const px=Math.min(42,361/(card.kind.length+card.name.length+.42));
  text(c,font,s,200,47,px,color,'center',361);
}

function gem(c,x,y,size,col) {
  const p=size*.23;
  c.beginPath();
  c.moveTo(x,y-size);c.lineTo(x+p,y-p);c.lineTo(x+size,y);c.lineTo(x+p,y+p);
  c.lineTo(x,y+size);c.lineTo(x-p,y+p);c.lineTo(x-size,y);c.lineTo(x-p,y-p);
  c.closePath();c.strokeStyle='#2c1e40';c.lineWidth=6;c.stroke();c.fillStyle=col;c.fill();
}

function face(c,a,font,card,age,frameTime,texture,small=false) {
  art(c,card.gold?a.gold:a.violet,0,0,400,698);
  cardLabel(c,font,card,small);
  const k=sat((age-TURN_MS*.45)/215);
  const float=Math.sin(frameTime*.0027+card.id*.86)*3;
  const size=(.76+.24*smooth(k)+.08*Math.sin(k*Math.PI))*350;
  if(a.useSheets && texture)c.drawImage(texture.atlas.image,texture.sx,texture.sy,256,256,200-size*.5,323-size*.5+float,size,size);
  else if(texture) art(c,texture,200-size*.5,323-size*.5+float,size);
  else text(c,font,'加载中',200,325,38);
  // The colored sparkle cluster is a decorative rarity seal, separate from price.
  gem(c,272,537,20,'#a4ecff');gem(c,314,525,29,'#ffa9de');
  if(card.gold)gem(c,352,497,26,'#fff16b');
  const amount=String(card.price);
  const px=small?59:52;
  c.font=px+'px '+font;
  const start=200-(c.measureText(amount).width+63)/2;
  art(c,a.prism,start,618,56,55);
  text(c,font,amount,start+63,647,px,color,'left');
}

function drawCard(c,a,font,layout,card,index,old,now,dealt,down,over,reduced) {
  const r=layout.cards[index];
  const age=card.turned===null ? -1 : now-card.turned;
  const u=age<0 ? 0 : reduced ? 1 : sat(age/TURN_MS);
  let pick=card;
  let front=u>=.47;
  let sweep=0, scale=1, lift=0, tilt=0;
  if(old && !reduced){
    const progress=sat((now-dealt-index*35)/(DEAL_MS-140));
    const f=smooth(progress);
    sweep=f;
    lift=Math.sin(Math.PI*f)*.045;
    if(progress<.5){pick=old;front=old.turned!==null}
  } else if(u>0 && u<1) {
    sweep=smooth(sat((u-.045)/.85));
    front=sweep>=.5;
    const peak=Math.sin(u*Math.PI);
    scale=1+(layout.touchLandscape ? .04 : .075)*peak;
    lift=(layout.touchLandscape ? .035 : .098)*peak;
    tilt=.047*Math.sin(sweep*TAU);
  } else if(down && !front) { scale=.964 }
  else if(over && !front) {scale=1.026; lift=.032}
  const cos=Math.abs(Math.cos(sweep*Math.PI));
  const cx=r.x+r.w*.5,cy=r.y+r.h*(.5-lift);
  c.save();c.translate(cx,cy);
  c.transform(r.w/400*scale*Math.max(.026,cos),tilt*r.h/698,0,r.h/698*scale,0,0);
  c.translate(-200,-349);
  if(front) face(c,a,font,pick,reduced?Infinity:now-pick.turned,reduced?0:now,a.items.get(pick.id),layout.vertical || r.w<145);
  else {
    art(c,a.back,0,0,400,698);
    if(r.w<140)c.drawImage(a.back,104,621,192,52,71,612,258,70);
  }
  if(sweep>0 && sweep<1){
    c.globalAlpha=(1-cos)*.6;
    c.fillStyle='#fff7d5';c.fillRect(8,8,384,679);
  }
  c.restore();

  if(!reduced && age>215 && age<825) {
    const phase=(age-215)/610;
    const power=Math.sin(Math.sqrt(phase)*Math.PI);
    const n=card.gold?10:7;
    for(let i=0;i<n;i++){
      const angle=i*TAU/n+index;
      const radius=r.w*(.31+phase*.4);
      const x=cx+Math.cos(angle)*radius;
      const y=cy+Math.sin(angle)*radius*1.08-phase*r.h*.08;
      moveStar(c,i%3===1?a.spark:a.flare,x,y,r.w*power*(i%3===1 ? .24 : .31),angle+phase,power);
    }
  }
}

export function render(c,a,font,layout,state,now,ui) {
  background(c,a,layout,ui.reduced?0:now);
  title(c,a,layout.title);
  status(c,a,font,layout.status,state);
  for(let i=0;i<state.cards.length;i++) {
    drawCard(c,a,font,layout,state.cards[i],i,state.previous?.[i],now,state.dealt,ui.pressed===i,ui.hover===i,ui.reduced);
  }
  refreshButton(c,a,font,layout.refresh,ui.pressed==='refresh',ui.hover==='refresh',ui.reduced?1:sat((now-state.dealt)/DEAL_MS));
  if(layout.expand) expand(c,layout.expand,ui.pressed==='expand');
}

export function loading(c,w,h,font,progress,failed,artwork) {
  if(artwork?.night) background(c,artwork,{width:w,height:h,bookW:w*.14,vertical:w<h},0);
  else {c.fillStyle='#16254d';c.fillRect(0,0,w,h)}
  const sz=Math.min(w*.54,h*.58,354);
  const x=w*.5;
  if(artwork?.title) title(c,artwork,{x:x-sz/2,y:h/2-sz*.29,w:sz,h:sz/3.41});
  else text(c,font,'随机商店',x,h*.5-sz*.13,sz*.21);
  const y=h*.5+sz*.086;
  pill(c,x-sz*.48,y,sz*.96,sz*.038,'#323652');
  if(progress>0) pill(c,x-sz*.48,y,sz*.96*Math.max(progress,.05),sz*.038,'#ffcd5c');
  text(c,font,failed?'加载失败，点击重试':'正在备货 '+Math.round(progress*100)+'%',x,y+sz*.129,sz*.074);
}

export function drawCoverCard(c,a,font,card,x,y,w,rot) {
  c.save();c.translate(x,y);c.rotate(rot);c.scale(w/400,w/400);c.translate(-200,-349);
  if(card)face(c,a,font,card,Infinity,99,a.items.get(card.id));else art(c,a.back,0,0,400,698);
  c.restore();
}

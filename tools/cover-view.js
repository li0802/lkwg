import {background,title,text,drawCoverCard} from '../mobile/shared/draw.js';
import {catalog} from '../mobile/shared/catalog.js';
import {makeCard} from '../mobile/shared/shop.js';

async function poster() {
  const el=document.querySelector('canvas');
  const c=el.getContext('2d'), w=el.width,h=el.height;
  const vertical=w<h;
  const a={items:new Map()};
  const font='Shop, sans-serif';
  const chosen=['帽子-卡洛儿印象','连衣-白金独角兽印象','背包-雪影娃娃印象'];
  const cards=chosen.map(key=>makeCard(catalog.findIndex(r=>r.join('-')===key)));
  async function image(key) {
    const img=new Image();
    img.src='../mobile/assets/'+key+(key==='night'?'.jpg':'.png');
    await img.decode();
    return img;
  }
  await Promise.all([
    document.fonts.load('80px Shop','翻翻看'),
    ...['night','book','title','spark','flare','back','gold','violet','prism','button'].map(async k=>{a[k]=await image(k)}),
    ...cards.map(async card=>a.items.set(card.id,await image('items/'+card.id)))
  ]);
  if(vertical)background(c,a,{width:w,height:h,vertical},2300);
  else {
    const sky=a.night;
    c.drawImage(sky,sky.width*390/2800,0,sky.width*2365/2800,sky.height,0,0,w,h);
  }
  const drawStar=(x,y,size,rotation=0,flare=false)=>{
    c.save();c.translate(x,y);c.rotate(rotation);
    c.drawImage(flare?a.flare:a.spark,-size/2,-size/2,size,size);c.restore()
  };
  const stars=vertical?[[142,487,170,-.23],[948,348,100,.15],[128,1446,206,.25],[932,1367,140,-.31],[624,223,85,.34]]:
    [[324,195,145,.32],[1476,136,133,-.3],[1840,570,191,-.1],[119,773,129,.23],[1483,878,149,.14],[467,848,95,-.2]];
  for(const s of stars)drawStar(...s);
  const light=c.createRadialGradient(w/2,h*.5,10,w/2,h*.5,w*.62);
  light.addColorStop(0,'rgba(147,128,255,.64)');light.addColorStop(.68,'rgba(91,134,246,.16)');light.addColorStop(1,'rgba(60,81,190,0)');
  c.fillStyle=light;c.fillRect(0,0,w,h);
  const line=(x,y,d,sign)=>{
    c.strokeStyle='#f8d177';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+d*sign,y);c.stroke();
    drawStar(x+d*sign,y,54,0,true);
  };
  const headlineW=vertical?822:617;
  const headlineY=vertical?339:73;
  const headlineX=(w-headlineW)*.5;
  c.save();c.shadowColor='#171c39';c.shadowBlur=9;c.shadowOffsetY=8;
  title(c,a,{x:headlineX,y:headlineY,w:headlineW,h:headlineW/3.41});
  c.restore();
  const subY=vertical?642:291, caption=vertical?49:36;
  text(c,font,'你能翻出什么',w*.5,subY,caption,'#ffdc85');
  const n=caption*3.5;
  line(w*.5-n,subY,caption*2.7,-1);line(w*.5+n,subY,caption*2.7,1);
  const hand=vertical?
    [[cards[0],243,1037,301,-.172],[cards[2],837,1037,301,.172],[cards[1],540,993,348,0]]:
    [[null,353,639,249,-.195],[null,1567,639,249,.195],[cards[0],644,611,281,-.095],[cards[2],1276,611,281,.095],[cards[1],960,596,310,0]];
  for(const [card,x,y,size,rot] of hand){
    c.save();
    c.shadowBlur=24;c.shadowColor='#0a0d26c9';c.shadowOffsetY=18;
    c.save();c.translate(x,y);c.rotate(rot);
    c.fillStyle='#1f1f26';c.beginPath();c.roundRect(-size/2,-size*.87,size,size*1.74,18);c.fill();
    c.restore();c.shadowColor='transparent';
    drawCoverCard(c,a,font,card,x,y,size,rot);c.restore()
  }
  const by=vertical?1473:961, bw=vertical?411:345;
  c.drawImage(a.button,w/2-bw/2,by-bw/8,bw,bw/4);
  text(c,font,'翻翻看',w*.5,by-bw*.018,bw*.119,'#282331');
  const flares=vertical?[[366,751,146],[697,1257,151],[844,933,68],[126,720,59],[850,580,89],[233,1267,63],[198,289,41],[353,1522,84],[985,980,116]]:
    [[842,336,127],[1111,849,153],[768,820,78],[1668,497,95],[601,345,118],[1250,353,100],[472,725,80],[1453,712,84],[782,960,94],[1058,67,65]];
  for(const [x,y,size] of flares)drawStar(x,y,size,0,true);
  el.dataset.ready='yes';
}
void poster();

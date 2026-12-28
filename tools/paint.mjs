// Compile the static decoration into small game sprites once. Phones then
// blit the face, instead of redrawing the filigree paths on every frame.
import { chromium } from 'playwright-core';
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'chrome',headless:true});
try {
  const page=await browser.newPage();
  for(const [name,w,h] of [['violet',400,698],['gold',400,698],['spark',192,192],['button',840,210],['flare',192,192]]) {
    const url=await page.evaluate(({name,w,h})=>{
      const canvas=document.createElement('canvas');
      canvas.width=w;canvas.height=h;
      const c=canvas.getContext('2d');
      const tau=Math.PI*2;
      const fill=(col)=>{c.fillStyle=col;c.fill()};
      const stroke=(col,size=2)=>{c.strokeStyle=col;c.lineWidth=size;c.stroke()};
      const box=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
      const poly=(points)=>{c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);c.closePath()};
      const star=(x,y,r,n=5,inner=.51,rot=-Math.PI/2)=>{
        c.beginPath();
        for(let i=0;i<n*2;i++) {
          const a=rot+i*Math.PI/n, d=i%2?r*inner:r;
          c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d);
        }
        c.closePath();
      };
      const circle=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,tau)};
      const grad=(x,y,x2,y2,colors)=>{
        const g=c.createLinearGradient(x,y,x2,y2);
        colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
      };
      const halo=(x,y,r,colors)=>{
        const g=c.createRadialGradient(x,y,0,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
        c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
      };
      c.lineJoin='round';
      if(name==='spark' || name==='flare'){
        if (name==='spark'){
          halo(96,96,96,['#ffe588ff','#ffe563e0','#ffcf3745','#ffbf0000']);
          star(96,96,52,5,.65);stroke('#ffed69',15);fill(grad(96,38,96,156,['#fff790','#ffe447','#ffd93b']));
        } else {
          halo(96,96,96,['#fffef2ff','#fffcdbc0','#bfdaff40','#689eff00']);
          star(96,96,76,4,.185);fill('#fffef4');
        }
      } else if(name==='button'){
        box(7,11,w-14,h-14,91);fill('#191722');
        box(13,8,w-26,h-27,87);fill(grad(0,0,0,h,['#fff0a7','#ffc24a','#dc7b19']));stroke('#211a24',10);
        box(19,12,w-38,h-42,80);fill(grad(0,0,0,h,['#ffe488','#ffcd52','#ffb637']));stroke('#fff4b0',5);
        box(30,24,w-60,h-66,70);stroke('#eaa13bdd',3);
        c.save();box(18,12,w-36,h-42,80);c.clip();
        for(let x=0;x<w;x+=13)for(let y=0;y<h;y+=13){
          const dist=Math.abs(x-w*.5)/(w*.5);
          if(dist<.57)continue;
          circle(x+(y%2)*6,y,dist*3.25);fill('#c5752030');
        }
        poly([82,0,192,0,54,181,-56,181]);fill('#fff8d040');
        poly([217,0,244,0,106,181,79,181]);fill('#fff8d040');
        for(const x of [84,w-84]) {star(x,91,26,4,.32);fill('#ffe988');stroke('#d68a2b',2)}
        c.restore();
      } else {
        const gold=name==='gold';
        const colors=gold?['#b75314','#f38a13','#f79a25','#c65a16']:['#452581','#7442c6','#8a4fde','#4728a0'];
        const dark=gold?'#782516':'#2b126b', mid=gold?'#ffe087':'#dfbaff';
        box(2,2,396,604,20);fill('#141316');
        box(3,597,394,98,17);fill('#16151a');
        box(6,6,388,590,17);fill(grad(0,0,395,160,['#39383a','#252528','#201e24']));
        box(7,603,386,86,13);fill(grad(0,594,0,691,['#24242a','#211f23','#29282a']));
        c.save();box(6,6,388,590,17);c.clip();
        for(let i=0;i<8;i++){c.beginPath();c.arc(350,-24,24+i*17,0,tau);stroke('#00000016',7)}
        c.beginPath();c.moveTo(12,19);c.lineTo(23,9);c.lineTo(373,9);stroke('#ffffff21',3);
        c.restore();
        c.setLineDash([15,10]);c.beginPath();c.moveTo(20,599);c.lineTo(382,599);stroke('#59535b',2);c.setLineDash([]);
        c.save();
        // Die-cut ticket with a raised arch at the top and a notched footer.
        const path=()=>{c.beginPath();c.moveTo(10,119);c.lineTo(24,119);c.lineTo(24,107);
          c.quadraticCurveTo(78,112,119,95);c.quadraticCurveTo(200,72,281,95);
          c.quadraticCurveTo(322,112,376,107);c.lineTo(376,119);c.lineTo(390,119);
          c.lineTo(390,550);c.lineTo(371,559);c.lineTo(371,572);c.lineTo(350,572);
          c.lineTo(338,587);c.lineTo(62,587);c.lineTo(50,572);c.lineTo(29,572);
          c.lineTo(29,559);c.lineTo(10,550);c.closePath()};
        path();fill(grad(0,80,0,585,colors));stroke(dark,4);c.clip();
        const rg=c.createRadialGradient(185,285,5,186,305,275);
        rg.addColorStop(0,gold?'#ffde839a':'#ce93ff98');rg.addColorStop(1,'#ffffff00');
        c.fillStyle=rg;c.fillRect(0,0,w,h);
        c.save();c.translate(200,302);
        for(let i=0;i<32;i++){
          c.rotate(tau/32);poly([-4,58,4,58,32,380,-32,380]);fill('#ffffff09');
        } c.restore();
        c.save();c.globalAlpha=.235;
        for (const r of [133,151,170]) {circle(200,299,r);stroke(dark,r===151?16:4)}
        for (let i=0;i<12;i++){
          const a=tau*i/12;star(200+Math.cos(a)*151,299+Math.sin(a)*151,7,4,.48,a);fill(mid);
        }
        c.save();c.translate(200,299);c.rotate(.06);
        star(0,0,120,gold?5:6,.56);stroke(dark,13);
        star(0,0,86,gold?5:6,.56);fill(dark);c.restore();
        for(let i=0;i<3;i++){
          c.beginPath();c.arc(200,299,177-i*10,Math.PI,2*Math.PI);
          c.lineTo(377-i*10,525);c.lineTo(23+i*10,525);c.lineTo(23+i*10,299);
          stroke(dark,4)
        }
        for(let x of [36,364])for(let y=180;y<488;y+=58){star(x,y,13,4,.5);fill(dark)}
        c.restore();
        c.save();c.globalAlpha=.23;
        poly([0,430,72,470,189,493,304,470,400,427,400,698,0,698]);fill(dark);
        poly([0,478,75,507,202,526,330,506,400,478,400,505,330,534,200,559,75,533,0,505]);fill(mid);
        c.restore();
        for(let x=9;x<400;x+=9)for(let y=87;y<590;y+=9) {
          const e=Math.max(Math.abs(200-x)/200,(y-430)/135);
          if(e<.71) continue;
          circle(x+(y%2)*4,y,2.5*e);fill('#1b132f1b');
        }
        path();stroke(mid+'55',6);
        for(const [x,y,r] of [[45,140,11],[72,150,5],[335,169,10],[340,423,5],[51,484,17],[90,522,6],[324,546,10],[373,215,5]]){
          star(x,y,r,4,.23);fill(mid+'c7')
        }
        c.restore();
        c.save();c.globalAlpha=.11;
        for(let x of [36,66,334,364]){star(x,649,x===36||x===364?13:8,4,.38);fill('#fff9dd')}
        c.restore();
      }
      return canvas.toDataURL();
    },{name,w,h});
    await sharp(Buffer.from(url.split(',')[1],'base64')).png({palette:true,colours:256,effort:7,dither:.25}).toFile('mobile/assets/'+name+'.png');
  }
}finally{await browser.close()}

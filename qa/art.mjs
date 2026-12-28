// Audit the entire catalog from the user-supplied files to the mobile and
// standalone sprites and the exact atlas slots sampled by the PC entry.
import {fileURLToPath} from 'node:url';
import {readFile,readdir,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {catalog} from '../mobile/shared/catalog.js';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const root='洛克王国女装单件图包/女装单件';
const paths=(await readdir(root,{recursive:true})).filter(p=>p.endsWith('.png')).sort();
assert.equal(paths.length,catalog.length);
const raw=input=>sharp(input).ensureAlpha().raw().toBuffer();
const stats=[];
let sheet=0;
function difference(a,b,dim,xStart,yStart) {
  let err=0,active=0;
  for(let y=0;y<256;y++) {
    let j=((y+yStart)*dim+xStart)*4;
    for(let x=0,i=y*1024;x<256;x++,i+=4,j+=4){
      const alpha=a[i+3],beta=b[j+3];
      if(!alpha&&!beta)continue;
      active++;
      err+=Math.abs(alpha-beta);
      for (let n=0;n<3;n++)err+=Math.abs(a[i+n]*alpha-b[j+n]*beta)/255;
    }
  }
  assert.ok(active>100);
  return Number((err/(active*4)).toFixed(3));
}
async function run() {
  for(;;){
    const n=sheet++;
    if(n*16>=paths.length) return;
    const atlas=await raw('pc/fashion/sheets/'+n+'.png');
    assert.equal(atlas.length,1024*1024*4);
    for(let j=0;j<16 && n*16+j<paths.length;j++) {
      const id=n*16+j;
      const name=path.basename(paths[id],'.png');
      assert.equal(name,catalog[id].join('-'));
      const [source,mobile,web]=await Promise.all([
        raw(path.join(root,paths[id])),readFile('mobile/assets/items/'+id+'.png'),readFile('web/assets/items/'+id+'.png')
      ]);
      assert.ok(web.equals(mobile),name+' web mismatch');
      const sprite=await raw(mobile);
      const mobileDiff=difference(source,sprite,256,0,0);
      const pcDiff=difference(source,atlas,1024,id%4*256,Math.floor(id%16/4)*256);
      stats[id]={id,name,mobileDiff,pcDiff};
    }
  }
}
await Promise.all([run(),run(),run(),run()]);
const summary={count:stats.length,sets:new Set(paths.map(f=>path.dirname(f))).size,
  maxMobileError:Math.max(...stats.map(r=>r.mobileDiff)),maxPcError:Math.max(...stats.map(r=>r.pcDiff))};
await mkdir('qa/output',{recursive:true});
await writeFile('qa/output/art.json',JSON.stringify({summary,stats},null,2)+'\n');
console.log(summary);
assert.equal(stats.length,895);
for(const r of stats) assert.ok(r.pcDiff<8 && r.mobileDiff<8,JSON.stringify(r));

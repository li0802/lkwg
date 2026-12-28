// PC's local player mounts one resource at a time. Sixteen source sprites
// share each texture. The individual 256 px artwork stays at native size.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';
import {catalog} from '../mobile/shared/catalog.js';
import path from 'node:path';
const root=fileURLToPath(new URL('..',import.meta.url));
export async function buildAtlases() {
  const folder=path.join(root,'pc/fashion/sheets');
  const items=path.join(root,'mobile/assets/items');
  await fs.mkdir(folder,{recursive:true});
  let next=0;
  let bytes=0;
  const count=Math.ceil(catalog.length/16);
  async function worker(){
    while(next<count){
      const i=next++;
      const filename=path.join(folder,i+'.png');
      const parts=[];
      for(let j=0;j<16 && i*16+j<catalog.length;j++){
        parts.push({input:path.join(items,(i*16+j)+'.png'),left:j%4*256,top:Math.floor(j/4)*256});
      }
      const cached=await fs.stat(filename).catch(()=>null);
      const inputs=await Promise.all(parts.map(p=>fs.stat(p.input)));
      if (cached && inputs.every(x=>x.mtimeMs<cached.mtimeMs) && !process.argv.includes('--force')){bytes+=cached.size;continue}
      const result=await sharp({create:{width:1024,height:1024,channels:4,background:{r:0,g:0,b:0,alpha:0}}})
        .composite(parts).png({palette:true,colours:256,effort:5,dither:.28,compressionLevel:9}).toFile(filename);
      bytes+=result.size;
    }
  }
  await Promise.all(Array.from({length:4},worker));
  console.log('PC textures:',count,'sheets /',(bytes/1048576).toFixed(2),'MiB');
}
if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await buildAtlases();

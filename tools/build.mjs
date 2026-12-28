import { build } from 'esbuild';
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {buildAtlases} from './atlases.mjs';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const copy=(from,to)=>fs.cp(from,to,{recursive:true,force:true});
const write=(to,data)=>fs.writeFile(to,JSON.stringify(data,null,2)+'\n');
const bundle=(entry,outfile)=>build({
  entryPoints:[entry],bundle:true,platform:'browser',format:'iife',charset:'utf8',
  target:'chrome80',outfile,legalComments:'none'
});
await Promise.all(['web','pc/assets','pc/fashion','.work','qa/output','发布'].map(dir=>fs.mkdir(dir,{recursive:true})));
const art=await fs.readdir('mobile/assets');
const common=art.filter(name=>name!=='items');
await Promise.all([
  bundle('src/web.js','web/shop.js'),
  bundle('src/pc.js','pc/game.js'),
  copy('mobile/fonts','web/fonts'),copy('mobile/fonts','pc/fonts'),
  copy('mobile/assets','web/assets'),
  buildAtlases(),
  ...common.map(name=>copy('mobile/assets/'+name,'pc/assets/'+name)),
  write('pc/game.json',{displayMode:'pc',deviceOrientation:'landscape',
    subPackages:[{name:'fashion',root:'fashion'}]}),
  write('pc/project.config.json',{projectname:'随机商店',compileType:'game',setting:{es6:true}}),
  fs.writeFile('pc/fashion/game.js','// Standalone clothing textures loaded by the main scene.\nvoid 0;\n')
]);
console.log('Web and PC builds complete');

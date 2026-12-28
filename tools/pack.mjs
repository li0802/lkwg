// Build the two native Douyin packages locally. Never uploads or publishes.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import {createHash} from 'node:crypto';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const reportDir='qa/output/package';
await fs.mkdir(reportDir,{recursive:true});
const cliName='douyin-interact-bridge-cli';
function command(bin,args,capture=false) {
  const res=spawnSync(bin,args,{encoding:'utf8',windowsHide:true,stdio:capture?'pipe':'inherit',maxBuffer:12*1024*1024});
  if(res.error)throw res.error;
  if(!capture && res.status!==0)throw Error('运行失败 '+args.join(' '));
  return res;
}
function node(...args){command(process.execPath,args)}
async function cli(name,...args){
  const res=command(cliName,[...args,'--json'],true);
  let report;
  try {report=JSON.parse(res.stdout.replace(/^\uFEFF/,''))}catch{
    throw Error('无法确认抖音小站 CLI 结果 '+name+' '+String(res.stderr).slice(-600))
  }
  if(name!=='auth'){
    await fs.writeFile(reportDir+'/'+name+'.json',JSON.stringify(report,null,2)+'\n');
  }
  for(const w of report.warnings||[]) console.warn(name, w.message||w);
  if(res.status!==0||!report.ok) {
    console.error(name, report.errors||report.error||report.next);
    throw Error('未通过 '+name);
  }
  console.log(name,'通过');
  return report;
}
await cli('auth','auth','status','--require-access');
node('tools/build.mjs');
node('--test','qa/shop.test.mjs');
node('qa/art.mjs');
await cli('check-mobile','check','mobile');
// The PC CLI verifies the native game as part of pack-pc.
const dir=await fs.mkdtemp(path.resolve('.work','pack-'));
const exports=[];
for(const [name,kind,filename] of [
  ['mobile','pack','随机商店-手机端.zip'],
  ['pc','pack-pc','随机商店-电脑端.zip']
]){
  const output=path.join(dir,filename);
  const report=await cli('pack-'+name,kind,name,'--out',output);
  const zip=await fs.readFile(output);
  assert.equal(report.bytes,zip.length);
  assert.ok(zip.length<50*1024**2);
  const hash=createHash('sha256').update(zip).digest('hex');
  assert.equal(report.sha256,hash);
  console.log(filename,(zip.length/1048576).toFixed(2)+' MiB',report.files+' 个文件');
  exports.push({output,filename,bytes:zip.length,sha256:hash});
}
node('tools/covers.mjs');
for (const {output,filename} of exports)await fs.copyFile(output,path.join('发布',filename));
await fs.writeFile(reportDir+'/files.json',JSON.stringify(exports.map(({output,...item})=>item),null,2)+'\n');
for(const {output} of exports)await fs.unlink(output);
await fs.rmdir(dir);
console.log('双端 ZIP 和封面位于发布文件夹，未执行上传。');

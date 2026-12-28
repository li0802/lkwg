// Inspect official simulator evidence, checking actual upturned cards as well
// as the CLI's dispatch and resize checks. No hooks in the running game.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const prefix=process.argv[2]||'landscape';
const targets={
  entry:[['detail','00100'],['feed-return','00000'],['reenter-detail','01000']],
  hand:[['detail','00000'],['action-06','11111'],['feed-return','10001'],['reenter-detail','11001']],
  cold:[['detail-init','00000']]
};
const pointsWide=[228,349,470,591,712].map(x=>[178+x,281+266]);
const pointsTall=[[109,326],[195,326],[281,326],[152,478],[238,478]].map(([x,y])=>[405+x,54+y]);
for(const [flow,frames] of Object.entries(targets)){
  const dir='qa/output/'+prefix+'-'+flow+'/';
  const files=await fs.readdir(dir);
  const {ok,report:r,selftest:s}=JSON.parse(await fs.readFile(dir+'selftest-report.json'));
  assert.ok(ok && s.startup==='passed' && s.stability==='passed');
  assert.deepEqual(r.errors,[]);
  assert.deepEqual(r.warnings,[]);
  assert.deepEqual(r.unsupported_api,[]);
  assert.deepEqual(s.pixel_ratio_runs.map(run=>run.device_pixel_ratio),[1,2]);
  assert.ok(s.dpr_visual_checks.every(x=>!x.dpr_layout_mismatch));
  if(flow!=='cold')assert.deepEqual(r.viewport_resizes.map(x=>[x.to.width,x.to.height]),[[844,390],[390,761],[844,390]]);
  for(const run of s.pixel_ratio_runs) {
    assert.equal(run.startup,'passed');
    assert.equal(run.stability,'passed');
    if(flow!=='cold'){
      assert.equal(run.actions,'passed');
      assert.equal(run.round_trip,'passed');
      assert.equal(run.steps.length,flow==='entry'?12:11);
      assert.ok(run.steps.every(t=>t.status==='passed'));
    }
    for(const [label,expected] of frames){
      const file=files.find(f=>f.startsWith('dpr-'+run.device_pixel_ratio+'-'+label+'-'));
      assert.ok(file,label);
      const frame=sharp(dir+file);
      const {data,info}=await frame.resize(1200,1000).removeAlpha().raw().toBuffer({resolveWithObject:true});
      const points=label==='feed-return'?pointsTall:pointsWide;
      const flags=points.map(([cx,cy])=>{
        // Read the violet or gold ticket border on either side of the item.
        // The central garment can itself be almost as dark as a card back.
        const halfW=label==='feed-return'?39.7:56.45;
        let colored=0,total=0;
        for(let y=cy-36;y<=cy+36;y+=2)for(const sign of [-1,1])for(let dx=.68;dx<.89;dx+=.03){
          const i=(y*info.width+Math.round(cx+sign*dx*halfW))*3;
          if(Math.abs(data[i]-data[i+2])>32 && Math.max(data[i],data[i+2])>100)colored++;
          total++;
        }
        return colored/total>.50?'1':'0';
      }).join('');
      assert.equal(flags,expected,file);
      if(flow==='hand' && label==='action-06' && run.device_pixel_ratio===2){
        const s=sharp(dir+file);
        const d=(await s.metadata()).width/1200;
        await s.extract({left:178*d,top:281*d,width:844*d,height:390*d}).png().toFile(dir+'landscape.png');
      }
      console.log(flow,run.device_pixel_ratio,label,flags);
    }
  }
}

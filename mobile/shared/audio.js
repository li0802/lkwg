// One short sample from the user's recording. Reuse a small voice pool for
// overlapping taps. Nothing plays automatically or while the page is hidden.
export function samplePool(create,rewind=voice=>{voice.currentTime=0}) {
  const voices=[];
  let cursor=0, warned=false;
  function report(err) {
    if(!warned)console.warn('翻牌音效不可用',String(err?.message||err));
    warned=true;
  }
  return {
    sound(kind) {
      try {
        const idx=cursor++%3;
        const voice=voices[idx] || (voices[idx]=create('assets/flip.mp3'));
        if(!voice)return;
        voice.volume=kind==='flip' ? .7 : .44;
        rewind(voice);
        const job=voice.play();
        if(job?.catch)job.catch(err=>{if(err?.name!=='AbortError')report(err)});
      }catch(e){report(e)}
    },
    silence() {
      for(const v of voices) {
        if (!v)continue;
        try { v.pause(); }catch(e){report(e)}
      }
    }
  };
}

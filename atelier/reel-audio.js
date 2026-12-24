// A cartridge has one running transport. The title keeps the same music source,
// even if the final hand-off lands between two animation frames.
window.createPocketSound=()=>{
  'use strict';
  const cues=window.PocketScore;
  const mutedKey='atelierMute20';
  let ctx,output,active,bank,muted=false;
  try{muted=localStorage.getItem(mutedKey)==='1'}catch{}
  const gainAt=(n,x,t)=>n.gain.setValueAtTime(x,t);
  function quiet(ch,seconds=.15){
    if(!ch||ch.stopped)return;
    ch.stopped=true;
    const t=ctx.currentTime,g=ch.gain.gain;
    if(typeof g.cancelAndHoldAtTime==='function')g.cancelAndHoldAtTime(t);
    else {const v=g.value;g.cancelScheduledValues(t);g.setValueAtTime(v,t)}
    g.linearRampToValueAtTime(0,t+seconds);
    ch.node.stop(t+seconds+.012);
  }
  function leave(){
    const old=active;active=null;
    if(!old)return;
    quiet(old.fx,.064);quiet(old.bed,.32)
  }
  function unlock(){
    if(muted)return;
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    try{
      if(!ctx){
        ctx=new AC({latencyHint:'interactive'});
        output=ctx.createGain();output.connect(ctx.destination);
      }
      if(ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{});
    }catch(e){console.warn('Audio output unavailable',e)}
  }
  function load(id,kind,store){
    if(store[kind])return;
    store[kind]='pending';
    fetch('sound/'+id+'-'+kind+'.mp3?v=20',{signal:store.request.signal})
    .then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})
    .then(bytes=>ctx.decodeAudioData(bytes))
    .then(buffer=>{
      if(bank!==store)return;
      // Different MP3 readers may expose the encoder padding. In that case,
      // shift the musical downbeat past LAME's 1105-sample analysis delay.
      const a=cues[id],len=kind==='theme'?a.bars*a.meter*60/a.bpm:a.duration;
      const spare=buffer.duration-len;
      const lead=spare>.024?1105/44100:0;
      store[kind]={buffer,len:Math.min(len,buffer.duration-lead),lead};
      if(active?.id===id)sync(active);
    }).catch(e=>{
      if(e.name!=='AbortError')console.warn('Cartridge audio:',id,kind,e);
      delete store[kind]
    });
  }
  function prepare(id,intro=true){
    if(muted||!ctx)return;
    if(bank?.id!==id){
      bank?.request.abort();
      bank={id,request:new AbortController()};
    }
    if(intro)load(id,'foley',bank);
    load(id,'theme',bank)
  }
  function voice(part,seek,amp,fade,repeat){
    const {buffer,len,lead}=part;
    if(!repeat&&seek>=len-.02)return;
    const node=ctx.createBufferSource(),gain=ctx.createGain();
    node.buffer=buffer;node.loop=repeat;
    if(repeat){node.loopStart=lead;node.loopEnd=lead+len}
    const now=ctx.currentTime;
    node.connect(gain).connect(output);
    gainAt(gain,0,now);
    gain.gain.linearRampToValueAtTime(amp,now+fade);
    node.onended=()=>{gain.disconnect();node.disconnect()};
    node.start(now,lead+seek);
    return {node,gain,started:now-seek};
  }
  function sync(a){
    if(muted||!ctx||document.hidden||bank?.id!==a.id||!a.ready)return;
    const cue=cues[a.id];
    const s=a.t;
    const seek=s-(a.shift||0);
    if(a.reel&&bank.foley?.buffer&&!a.fx&&seek<a.until-.04&&seek<cue.duration-.08){
      a.fx=voice(bank.foley,seek,cue.fx,.024,false);
    }
    if(!a.bed&&bank.theme?.buffer&&(!a.reel||s>=cue.enter)){
      const pos=a.reel?s-cue.enter:0;
      a.bed=voice(bank.theme,pos,1,a.reel?Math.max(.22,cue.fade-pos):.69,true)
    }
  }
  function enter(id,reel){
    leave();active={id,t:0,reel,ready:!reel};
    prepare(id,reel);sync(active)
  }
  function frame(ms,cuts=[]){
    const a=active;
    if(!a?.reel)return ms;
    const prev=a.t;
    a.t=ms/1000;a.ready=true;
    // Re-cue the existing foley only at the next physical contact. The
    // theme and the projection run on elapsed time, including the rests.
    let segment=0;
    while(cuts[segment+1]&&a.t>=cuts[segment+1].at)segment++;
    a.shift=cuts[segment]?cuts[segment].at-cuts[segment].seek:0;
    a.until=cuts[segment+1]?.seek??Infinity;
    if(a.fx&&(a.segment!==segment||a.t-a.shift>=a.until-.04)){
      quiet(a.fx,.038);a.fx=null;
    }
    a.segment=segment;
    // The compositor can hand back a stale timestamp on an expensive frame.
    // Let continuous audio lead in this case, rather than playing a contact twice.
    if(a.fx&&ctx.state==='running'&&!document.hidden){
      const heard=ctx.currentTime-a.fx.started+a.shift;
      if(Math.abs(heard-a.t)<.255)a.t=Math.max(prev,heard);
      else{
        // The projection was frozen for a long stretch. Re-cue at the new pose.
        quiet(a.fx,.020);a.fx=null;
      }
    }
    sync(a);
    return a.t*1000
  }
  function land(){
    const a=active;if(!a?.reel)return;
    a.ready=true;a.reel=false;
    quiet(a.fx,.105);a.fx=null;
    sync(a);
  }
  function toggle(){
    muted=enabled();
    try{localStorage.setItem(mutedKey,muted?'1':'0')}catch{}
    if(!muted)unlock();
    if(!ctx)return;
    const t=ctx.currentTime;
    output.gain.cancelScheduledValues(t);
    output.gain.setTargetAtTime(muted?0:1,t,muted?.008:.026);
    if(!muted&&active){
      prepare(active.id,active.reel);sync(active);
    }
  }
  function enabled(){
    // Deep links cannot autoplay. The speaker unlocks them on the first tap.
    return !muted&&(!active||!!ctx)
  }
  function arm(id,reel){unlock();prepare(id,reel)}
  function visibility(){
    if(!ctx)return;
    if(document.hidden)ctx.suspend().catch(()=>{});
    else if(!muted)ctx.resume().then(()=>{if(active)sync(active)}).catch(()=>{})
  }
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('pagehide',()=>ctx?.suspend().catch(()=>{}));
  window.addEventListener('pageshow',visibility);
  return {arm,frame,land,leave,toggle,enabled,
    opening:id=>enter(id,true),
    title:id=>{if(active?.id!==id)enter(id,false)},
    get context(){return ctx},get output(){return output}
  }
};

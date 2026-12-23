// Offline stereo bounce. Node 18+ with FFmpeg (libmp3lame + ebur128).
// Run node render.cjs fx or node render.cjs music; optional cartridge IDs after the mode.
const fs=require('fs'),path=require('path'),cp=require('child_process');
const ff=process.env.FFMPEG||'ffmpeg';
const sr=44100,dir=path.join(__dirname,'../sound');
const map=require('../sound/score.js');
const fxSet={zhuguang:'porcelain',wonder:'hands',court:'table',five:'table',moderator:'night',vere:'night',evacuation:'night',bitter:'night',milk:'summer',sushi:'summer',magnets:'summer'};
const isScore=process.argv[2]==='music';
let list=process.argv.slice(3);if(!list.length)list=Object.keys(map);
const gain=x=>10**(x/20),db=x=>20*Math.log10(x||1e-10);
function reverb({L,R,rand},room,wet,loop){
  // Eight slightly different delay lines, high frequency damping and diffuse feedback.
  const times=[.0317,.0371,.0419,.0443,.0503,.0547,.0599,.0617];
  const mem=times.map(v=>new Float32Array(Math.floor(sr*v*(.75+.21*room))));
  const coeff=times.map(t=>gain(-60*t/room)),y=new Float64Array(8),idx=new Uint16Array(8);
  const N=L.length,pre=Math.round(.019*sr),sendL=L.slice(),sendR=R.slice();
  for(let i=loop?-Math.ceil(sr*room*1.5):0;i<N;i++){
    let hf=0;
    for(let j=0;j<8;j++){
      y[j]+=.45*(mem[j][idx[j]]-y[j]);hf+=y[j];
    }
    hf*=.25;
    const a=i-pre>=0?i-pre:loop?N+i-pre:0;
    for(let j=0;j<8;j++){
      mem[j][idx[j]]=(j&1?sendL[a]:sendR[a])*(j%3===0?-.46:.46)+coeff[j]*(hf-y[(j+1)%8]);
      if(++idx[j]===mem[j].length)idx[j]=0;
    }
    if(i>=0){
      L[i]+=wet*(y[0]-y[3]+y[4]+y[6]);
      R[i]+=wet*(y[1]-y[2]+y[5]+y[7]);
    }
  }
}
function ffmpeg(input,args){
 const result=cp.spawnSync(ff,['-nostdin','-hide_banner','-f','f32le','-ar','44100','-ac','2','-i','pipe:0',...args],{windowsHide:true,input,maxBuffer:12e6});
 if(result.status!==0)throw Error(result.error?.message||String(result.stderr));
 return String(result.stderr)
}
for(const id of list){
 const {duration,bars,meter,bpm,wet,tail,mix}=map[id];
 const d=isScore?bars*meter*60/bpm:duration;
 let seed=443+id.split('').reduce((m,c)=>(m*211+c.charCodeAt(0))>>>0,0);
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const L=new Float32Array(Math.round(sr*d)),R=L.slice(),h={L,R,sr,rand,d};
 if(isScore)require('./themes.cjs')(id,h,map[id]);else require('./'+fxSet[id]+'.cjs')[id](h);
 reverb(h,isScore?tail:Math.min(1.42,tail*.51),isScore?wet:wet*.39,isScore);
 const stereo=new Float32Array(2*L.length);let peak=0,lo=0,ro=0;
 for(let i=isScore?-sr:0;i<L.length;i++){
   const j=i<0?L.length+i:i;
   lo+=.0039*(L[j]-lo);ro+=.0039*(R[j]-ro);
   if(i<0)continue;
   const k=isScore?1:Math.min(1,i/330,(L.length-1-i)/10340);
   const a=stereo[2*i]=(L[j]-lo)*k,b=stereo[2*i+1]=(R[j]-ro)*k;
   peak=Math.max(peak,Math.abs(a),Math.abs(b))
 }
 if(!Number.isFinite(peak)||peak===0)throw Error(id+' invalid signal');
 const raw=Buffer.from(stereo.buffer);
 const report=ffmpeg(raw,['-af','ebur128=framelog=verbose','-f','null','-']);
 const loud=+report.match(/I:\s+(-?[.\d]+) LUFS/)[1];
 const target=isScore?mix:-22.5;
 const vol=Math.min(target-loud,-4.0-db(peak));
 const dest=path.join(dir,id+(isScore?'-theme':'-foley')+'.mp3');
 ffmpeg(raw,['-af','volume='+vol.toFixed(4)+'dB','-c:a','libmp3lame','-b:a',isScore?'160k':'192k','-write_xing','1','-y',dest]);
 console.log(id,d.toFixed(3)+'s',(loud+vol).toFixed(1)+' LUFS',(db(peak)+vol).toFixed(1)+' dBFS',fs.statSync(dest).size);
}

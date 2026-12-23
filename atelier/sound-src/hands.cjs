// Foley for the brush close-up, printed at 44.1 kHz.
// Only the five-second gesture varies. Small changes of direction change the
// balance between a wet scrape, the dry hair and the sounding board below.
const {sin,cos,PI,exp,sqrt,max,min}=Math,TAU=2*PI;
const clip=x=>min(1,max(0,x));
const ease=x=>clip(x)**2*(3-2*clip(x));
function studio({L,R,sr,d,rand}){
  const flat=()=>rand()*2-1;
  function mode(hz,decay){
    const r=exp(-1/(sr*decay)),k=2*r*cos(TAU*hz/sr),b=r*r;
    let a=0,c=0;const g=(1-r)*2*sin(TAU*hz/sr)*4;
    return input=>{const v=input*g+k*a-b*c;c=a;a=v;return v}
  }
  function pink(f){
    let a=0;const w=1-exp(-TAU*f/sr);return x=>a+=w*(x-a);
  }
  function write(start,len,pan,amp,gen){
    const offset=Math.round(start*sr),end=Math.min(L.length-offset,Math.round(len*sr));
    for(let n=0;n<end;n++){
      const x=n/end,t=n/sr,a=gen(x,t)*amp;
      const p=typeof pan==='function'?pan(x):pan;
      L[offset+n]+=a*sqrt(1-p); R[offset+n]+=a*sqrt(1+p);
    }
  }
  // Damped flexural modes of a surface excited by a fibre or a metal tooth.
  function ring(at,base,width,pan,amp,ratios){
    const modes=ratios.map(([h,v,l])=>[TAU*h*base,v,-1/(width*l)]);
    write(at,width*6,pan,amp,(x,t)=>{
      let a=0;
      for(const [w,k,r] of modes)a+=k*sin(w*t)*exp(t*r);
      return a*(1-exp(-t*3500));
    })
  }
  return {flat,mode,pink,write,ring}
}
function wonder(h){
  const {sr,rand,d,L,R}=h,{flat,mode,pink,write,ring}=studio(h);
  const art=require('fs').readFileSync(require('path').join(__dirname,'../planes/cinnabar.js'),'utf8');
  // First 15 gestures in the painting, excluding thin accents within each gesture.
  const cue=[...art.split('const main=')[0].matchAll(/^  (?:line|band)\(([.\d]+),([.\d]+),/gm)];
  const score=+(art.match(/unit\(\(t-([.\d]+)\)\*/)[1]);
  const rate=+(art.match(/unit\(\(t-[.\d]+\)\*([.\d]+)/)[1]);
  // dry travel length, hair spread, velocity accent, acoustic position from/to.
  const hand=[
    [278,6,1.02,-.49,.36],[86,20,.76,.31,.23],[90,16,.47,.21,-.18],
    [82,24,.8,-.22,-.18],[72,37,1,-.09,-.07],[71,38,.66,.05,.07],
    [83,19,.64,.18,.12],[83,21,.9,-.05,-.09],[82,2,.32,-.12,-.04],
    [84,2,.29,.08,.1],[90,26,1,.27,.06],[88,26,.72,.06,-.17],
    [151,2,.36,-.17,.25],[134,12,.52,.16,.32],[168,8,.69,.19,.49]];
  if(hand.length!==cue.length)throw Error('The brush score changed');
  for(const [i,[,a,b]] of cue.entries()){
    const t=d*(score+a/rate),s=(b-a)*d/rate;
    const [distance,w,v,p,q]=hand[i],speed=distance/(s*422);
    const body=pink(2800-49*w),bristles=pink(6060),paper=pink(620),dust=pink(2550);
    const soil=mode(274+rand()*34,.0021),table=mode(610+rand()*97,.001);
    const silk=mode(1360+speed*230,.00054),airy=pink(54);
    let grit=0,trail=0,swell=0,rest=0;const wet=clip(w/31);
    write(t-.002,s+.013,u=>p+(q-p)*u,.83*v,(u,sec)=>{
      const range=clip((sec-.002)/s),step=1-.33*cos(range*TAU);
      const energy=(.69+.34*step)*(.51+.30*sin(PI*range)+.066*cos(17*range+i)+.055*cos(40*range+i*3));
      // Soft hair bands part and settle independently as the paper absorbs ink.
      if(rand()<(.011+.017*step)*speed)grit+=(.2+rand()**3)*flat();
      grit*=.94;
      if(rand()<.00095*speed)rest=flat();swell+=.00098*(rest-swell);
      const coarse=.70*flat()+(1.18-.58*wet)*grit,low=body(coarse),mid=low-paper(low);
      const raw=bristles(coarse),high=raw-dust(raw);
      const part=soil(low)*.13+table(mid)*.24+silk(mid)*.38;
      const drag=.25*mid*(.82+.24*wet)+(.027+.089*(1-wet))*high+part*(.86+.23*wet);
      const env=ease(sec/(.034+.041*wet))*ease((s+.013-sec)/(.061+.054*(i>9)))*energy;
      trail+=.04*(flat()-trail);
      return env*drag*(.83+swell*.63+airy(flat())+trail*.53);
    });
    // Mostly silent on lifts. A pressed stroke compresses the backing felt.
    if(w>=15||i===0)ring(t+.004,182+rand()*21,.013,p,.029*v,[[1,1,1],[2.24,.51,.59],[3.07,.27,.37]]);
  }
  // A reflection catches the tip of each ribbon. Tiny pitched water resonances.
  for(const [i,t] of [.622,.664].entries()){
    const hp=pink(960),lp=pink(3800);const f=i?827:615;
    write(t*d+.028,.37,.35,.046-i*.016,(u,x)=>{
      const y=lp(flat());
      return (sin(TAU*f*(x+.013*exp(-x*53)))*.62+1.24*(y-hp(y))*exp(-x*39))*ease(x/.011)*exp(-x*17)
    });
  }
  const water=pink(490),wash=pink(107);
  write(d*.607,d*.359,.17,.069,(u,x)=>{
    const v=water(flat());return (v-wash(v))*(.58+.21*cos(x*5.29))*sin(PI*u)**2
  })
}
module.exports={wonder};

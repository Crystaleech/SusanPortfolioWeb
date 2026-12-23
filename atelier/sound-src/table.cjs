'use strict';

// Tabletop close-mics. The time coordinates below follow hide, expose, drop,
// bounce and routes in arrival-tales.js, before applying the reel duration.
// Each event is rendered at the material, with a short interaural delay.
// The felt almost kills early reflections. The valley keeps a longer tail.
const {PI, sin, cos, sqrt, exp, tan, round, abs}=Math;
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const arc=x=>.5-.5*cos(PI*x);
const swell=(x,m)=>x<m?arc(x/m):arc((1-x)/(1-m));
const mix=(a,b,x)=>a+(b-a)*x;

function table({L,R,sr,d,rand}){
  const noise=()=>rand()*2-1;
  const left=new Float32Array(L.length),right=new Float32Array(R.length);
  const N=left.length;
  const stereo=p=> {
    const a=(p+1)*PI*.25;
    return [cos(a),sin(a),round(sr*.00057*Math.max(p,0)),round(sr*.00057*Math.max(-p,0))];
  };
  // A compact unit-rms resonator for stochastic contact sound. Feeding several
  // modes with one common excitation retains the slap at the front of a fold.
  function band(f,q){
    const w=tan(PI*f/sr), k=1/q,a=1/(1+w*(w+k)),b=w*a,h=w*b;
    const g=sqrt(3*k/(w*a));
    let z1=0,z2=0;
    return x=>{
      x-=z2;
      const bp=a*z1+b*x;
      z2+=2*(b*z1+h*x);z1=2*bp-z1;
      return bp*g;
    };
  }
  function striae(rate){
    let a=rand(),b=rand(),phase=rand();
    return speed=>{
      phase+=rate*speed/sr;
      if(phase>=1){phase--;a=b;b=rand()}
      return mix(a,b,smooth(phase));
    };
  }
  // A travelling area of friction, with separate scales for pressure
  // irregularity, friction patches and individual paper fibres / grit.
  function rub(at,duration,p0,p1,level,bands,grain=1,shape=u=>sin(PI*u)){
    const a=round(sr*at),count=round(sr*duration);
    const modes=bands.map(([f,q,power])=>[band(f,q),power]);
    const low=striae(19),mid=striae(95),high=striae(437);
    let s=stereo(p0),gain=0;
    for(let i=0;i<count&&a+i<N-32;i++){
      const u=i/count;
      if(i%16===0){
        s=stereo(mix(p0,p1,smooth(u)));
        gain=shape(u)*level;
      }
      const speed=.45+.73*sin(u*PI);
      const load=low(speed),grain1=mid(speed),fibre=high(speed);
      const pressure=1+grain*(.75*(load-.5)+.54*(grain1-.5)+.49*(fibre-.5));
      const n=noise()*(1+grain*1.8*fibre**8);
      let amp=0;
      for(let j=0;j<modes.length;j++){
        const m=modes[j];
        amp+=m[0](n)*m[1]*(j===0?1:1+grain*.55*(grain1-.5));
      }
      amp*=gain*pressure;
      left[a+i+s[2]]+=amp*s[0];right[a+i+s[3]]+=amp*s[1];
    }
  }
  // Freely decaying, inharmonic modes of a small solid on a larger surface.
  // f, relative displacement, tau. Higher partials die first.
  function ring(at,p,level,pitch,parts){
    const [l,r,dl,dr]=stereo(p),offset=round(at*sr);
    for(const [freq,vol,tau] of parts){
      const f=freq*pitch*(1+.006*noise());
      const decay=tau*(1+.09*noise());
      const dur=Math.min(N-offset-32,round(decay*7*sr));
      const attack=Math.min(.00135,1/f);
      const phase=.22*noise();
      for(let i=0;i<dur;i++){
        const t=i/sr;
        const signal=level*vol*sin(phase+2*PI*f*t)*exp(-t/decay)*Math.min(1,t/attack);
        left[offset+i+dl]+=signal*l;right[offset+i+dr]+=signal*r;
      }
    }
  }
  // Very short non-periodic parts of a transient have a different
  // articulation and a different spectrum from continuous friction.
  function tip(at,p,level,f,q,decay){
    const [l,r,dl,dr]=stereo(p),offset=round(at*sr),b=band(f,q);
    const length=Math.min(N-offset-32,round(7*decay*sr));
    for(let i=0;i<length;i++){
      const t=i/sr;
      const amp=level*b(noise())*exp(-t/decay)*Math.min(1,t/.00027);
      left[offset+i+dl]+=l*amp;right[offset+i+dr]+=r*amp;
    }
  }
  // Differently spaced, increasingly dark early and distant reflections.
  function print(valley){
    L.set(left);R.set(right);
    const room=valley?[.009,.015,.024,.047,.073,.109,.163,.199,.259,.322,.414,.518,.682,.818,1.04]:
                       [.004,.009,.014,.019,.037,.058,.08,.107,.162,.225,.306,.418];
    for(const [j,delay] of room.entries()){
      const offset=round(sr*delay),far=j>5;
      const w=.67+.19*noise(),g=(valley?.119:.097)*(rand()>.52?1:-1)*exp(-delay/(valley?.346:.15));
      const b=1-exp(-2*PI*(far?1750:4950)/sr);
      const dl=offset+round(rand()*sr*(far?.012:.003)),dr=offset+round(rand()*sr*(far?.012:.003));
      let p=0,q=0;
      for(let i=0;i<N-Math.max(dl,dr);i++){
        p+=b*(left[i]-p);q+=b*(right[i]-q);
        L[i+dl]+=g*mix(p,q,w);R[i+dr]+=g*mix(p,q,1-w);
      }
    }
    let peak=1e-6;
    for(let i=0;i<N;i++)peak=Math.max(peak,abs(L[i]),abs(R[i]));
    const gain=.615/peak;
    for(let i=0;i<N;i++){
      let env=gain*smooth((N-i)/(.32*sr));
      // The first 2 ms on the stone can obscure the whole grove after
      // peak matching. Round those crests gently, linked across the pair.
      if(valley){
        const v=Math.max(abs(L[i]),abs(R[i]))/peak;
        if(v>0)env*=Math.tanh(1.92*v)/(v*Math.tanh(1.92));
      }
      L[i]*=env;R[i]*=env;
    }
  }
  return {rub,ring,tip,print,noise};
}

// A stiff, letterpressed card comes away from the velvet, bends along
// the short axis, catches a little air, then hits first on one corner.
function court(ctx){
  const {d,rand}=ctx,{rub,ring,tip,print,noise}=table(ctx);
  const stock=[[472,3,.34],[827,1.3,.43],[1707,1.1,.69],[3270,1.38,.68],[6410,1,.44]];
  const baize=[[244,1,.32],[567,1.7,.66],[967,.8,.64],[2250,1,.32],[4920,1,.16]];
  const flex=[[176,.76,.022],[322,.62,.013],[537,.48,.009],[843,.35,.006],[1570,.16,.003]];
  const tap=[[123,.38,.046],[257,.76,.033],[454,.47,.018],[684,.29,.011],[1075,.19,.009]];
  function turn(from,to,level,p0,p1,pitch){
    const edge=d*(from+to)*.5, hit=to*d;
    const place=mix(p0,p1,.51);
    // A sleeve's slow drag differs in length between turns, the stock itself
    // goes on moving under pressure for only a fraction of the turn.
    rub(d*from+.156,.293,p0,p0+.035,.013*level,baize,.49,x=>swell(x,.65));
    rub(edge-.507,.237,p0,place,.017*level,stock,.71,x=>swell(x,.66));
    for(let i=0;i<17;i++){
      const u=rand();
      tip(edge-.43+.23*u,p0,.015*level*rand(),2150+rand()*3020,1.6,.0011+rand()*.0024);
    }
    tip(edge-.291,p0,.048*level,1810,1.53,.012);
    ring(edge-.29,p0,.078*level,pitch,flex);
    // The side visible to the camera changes at cos(flip*pi) = 0.
    rub(edge-.149,.264,p0,p1,.021*level,[[221,1,.6],[392,1,.7],[939,.96,.83],[2684,1,.23]],.47,x=>swell(x,.41));
    rub(edge-.113,.18,p0,p1,.027*level,stock,.69,x=>swell(x,.41));
    tip(edge+.025,p1,.087*level,4800,1.5,.004);
    tip(edge-.014,place,.078*level,3600,1.25,.009);
    ring(edge,place,.251*level,pitch,flex);
    ring(edge+.018,place,.084*level,pitch*1.11,flex);
    tip(edge+.009,place,.059*level,1260,1.31,.009);
    rub(hit-.105,.105,p1-.04,p1,.014*level,baize,.38,x=>swell(x,.63));
    // Corner, face, and the quiet spring of the last free edge.
    tip(hit-.014,p1,.093*level,2230,1.46,.009);
    ring(hit-.02,p1,.093*level,pitch,flex);
    tip(hit-.003,p1,.084*level,978,.91,.011);
    tip(hit,p1,.122*level,3377,1.55,.0046);
    tip(hit+.003,p1,.074*level,6042,1.26,.005);
    ring(hit,p1,.314*level,pitch,tap);
    ring(hit+.008,p1+.03,.102*level,pitch*.92,flex);
    tip(hit+.016,p1+.04,.052*level,1470,1.12,.014);
    rub(hit+.006,.126,p1,p1-.049,.019*level,stock,.79);
  }
  turn(.059,.244,.76,-.36,-.61,.952);
  turn(.183,.356,1,.44,.006,1.074);
  // Warm vibration of the gold inlay at the eye's brightest glint. Most
  // of this glimmer is lost in the pressure wave through the pupil.
  const glint=d*(.31+.501)*.5;
  rub(glint-.26,.398,.02,.07,.004,[[1140,2,.52],[3340,2,.42],[6224,4,.34]],.38);
  for(let i=0;i<21;i++){
    const u=i/20, f=1.13-.3*u;
    ring(glint-.18+.28*u,.09*u,.0035*sin(PI*u),f*1.003,[[1547,.5,.145],[2810,.55,.173],[3834,.27,.165],[4331,.3,.12]]);
  }
  // Close and dry -> spacious. The gallery is heard through the slit before
  // the card itself leaves frame. Hardly any HF survives this far away.
  const pass=d*.537;
  rub(pass-1.19,2.86,-.08,.26,.019,[[77,2,.71],[113,1,.45],[254,1,.41],[565,.64,.22]],.096,x=>swell(x,.461));
  rub(pass-.397,1.17,.31,-.28,.017,[[152,.8,.63],[306,1.8,.67],[738,1,.35],[1337,1,.12]],.28,x=>swell(x,.425));
  ring(pass+.157,.02,.046,1,[[67,1,.41],[107,.61,.217],[182,.31,.163]]);
  for(const side of [-1,1]){
    rub(pass+.144*noise(),3.12,side*.56,side*.81,.0064,[[143,.69,.64],[270,1,.51],[450,3,.37],[934,1,.16]],.09,x=>swell(x,.34));
  }
  print(false);
}

// Red agate on a stone board. There are exactly TWO contacts, separated by
// the half-sine rebound. The thin lines that follow have no impact mass.
function five(ctx){
  const {d,rand}=ctx,{rub,ring,tip,print,noise}=table(ctx);
  const step=d*.186,rebound=d*.247;
  const tablet=[[190,.84,.023],[313,.68,.018],[489,.48,.012],[708,.27,.009],[1035,.18,.008],[1410,.17,.007],[2196,.11,.006]];
  const piece=[[1357,.47,.007],[1991,.7,.009],[2913,.66,.008],[4120,.48,.007],[5224,.35,.007],[7451,.22,.004]];
  const stone=(t,p,vol,f)=>{
    // A finite contact patch: broadband snap into the plate, then the
    // ceramic chip releases its load in two differently damped modes.
    tip(t-.0008,p,.202*vol,3610,1.46,.0038);
    tip(t+.0002,p,.161*vol,1390,1.32,.0038);
    ring(t,p,.257*vol,1,tablet);
    ring(t+.0007,p,.147*vol,f,piece);
    ring(t+.0024,p,.087*vol,f*.978,piece);
    tip(t+.008,p,.048*vol,2350,2.1,.003);
  };
  rub(step-.532,.529,-.36,-.27,.015,[[221,.8,.59],[373,1.1,.52],[721,.86,.47],[2118,1,.18]],.52,x=>swell(x,.84));
  stone(step,-.24,1,.987);
  stone(rebound,-.27,.392,1.031);
  // The stone rocks on a very small amount of grit without leaving the board.
  for(const [j,t] of [.033,.056,.069,.081].entries()){
    tip(rebound+t,-.25,.046*exp(-j*.55),2554,1.39,.0021);
    ring(rebound+t,-.25,.024*exp(-j*.73),1,piece);
  }
  // Follow the actual point velocity ds/dt=6u(1-u). The route through
  // the pine grove is soft, the long alternative rides a drier edge.
  const brush=[
    [[316,1.2,.77],[726,1.8,.71],[1144,1.3,.59],[3883,1,.24]],
    [[386,1,.58],[797,2.1,.54],[1327,1.6,.38],[2081,2.7,.42],[3247,1.7,.26]],
    [[384,1.3,.38],[818,1.1,.47],[1811,2,.49],[3818,2,.31],[5671,2,.18]]
  ];
  const pans=[[-.24,.004,-.22],[-.25,-.482,-.23],[-.23,.21,.428,.24,-.16]];
  for(let j=0;j<3;j++){
    const start=d*(.177+j*.066),end=d*(.307+j*.079),path=pans[j];
    const gain=[.0047,.006,.0078][j],n=path.length-1;
    // Project the distance travelled back through the smoothstep.
    const when=u=>mix(start,end,.5-sin(Math.asin(1-2*u)/3));
    for(let i=0;i<n;i++){
      const a=when(i/n),b=when((i+1)/n);
      rub(a,b-a,path[i],path[i+1],gain*(i===0&&j===0?.36:1),brush[j],.35,
        x=>smooth(x*5)*smooth((1-x)*3)*(.68+.38*sin(x*PI)));
      for(let k=0;k<14;k++){
        const u=rand();
        tip(mix(a,b,u),mix(path[i],path[i+1],u),gain*(.09+rand()*.68),1545+rand()*3624,1.55,.0018+rand()*.0042);
        if(j===2){
          const m=mix(path[i],path[i+1],u);
          ring(mix(a,b,u),m,.0012,1+(.15*m),[[516,1,.042],[1014,.51,.028],[2398,.31,.018]]);
        }
      }
      if(i+1<n){
        // Pinhead of light appears as a line crosses a cell boundary.
        // Dry and weightless, unlike the landing of an actual stone.
        tip(b,path[i+1],gain*2.64,3531,1.84,.008);
        ring(b,path[i+1],gain*3.22,1+.072*noise(),[[1055,.41,.021],[2511,.72,.011],[4612,.24,.005]]);
      }
    }
    const x=path[n];
    tip(end,x,.021+j*.003,1820,1.02,.006);
    ring(end,x,.018+j*.004,.982,[[319,.62,.014],[475,.61,.024],[1037,.36,.012],[1164,.59,.01],[2193,.31,.009]]);
    tip(end+.002,x,.013+j*.003,3124,1.6,.006);
  }
  // Needles fold from the left edge of the centre hexagon to the right.
  // Shift perspectives from individually audible twigs to distant wind.
  const a=.395*d,b=.55*d;
  for(let j=0;j<34;j++){
    const u=(j+rand())/34;
    const p=mix(-.23,.27,u),t=mix(a,a+d*.00047*146,u);
    const dur=rand()*.23+.09;
    const start=t+(b-t-dur)*rand();
    const gain=.0021+rand()*.003;
    rub(start,dur,p,p+.06,gain,[[1514,2,.38],[3185,1,.6],[5470,1.29,.61],[8743,1,.29]],1.18,x=>swell(x,.33));
    if(j%4===0)tip(start+.018,p,gain*2.2,3176,2.5,.004);
  }
  for(const side of [-1,1]){
    const pan=side<0?-.73:.67;
    rub(d*.365+rand()*.25,d*.495,pan*.36,pan,.0059,[[163,1,.57],[322,.68,.63],[789,2,.46],[2181,1.3,.14],[4450,2,.07]],.164,
      u=>.78*swell(u,.44)+.42*swell(u,.74));
  }
  // Distant, diffuse sound of the water by the left ledge.
  rub(.551*d,.347*d,-.5,-.34,.0039,[[350,1,.66],[839,1.2,.58],[1611,1.27,.41],[4697,1,.2]],.22);
  print(true);
}
module.exports={court,five};

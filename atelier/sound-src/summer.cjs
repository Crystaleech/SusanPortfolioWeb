'use strict';
// Cue times use the 0..1 coordinates of arrival-summer.js. The clips have no
// music or menu sounds baked into them. d includes the in-console push-in.
const {PI,sin,cos,sqrt,exp,min,max} = Math;
const tau=PI*2;
const smooth=u=>u*u*(3-2*u);
const inverse=u=>.5-Math.sin(Math.asin(1-2*u)/3);
const bell=u=>sin(PI*u)**2;
const hit=(t,attack,decay)=>(1-exp(-t/attack))*exp(-t/decay);
const mix=(x,y,k)=>x+(y-x)*k;

// A few local materials. A bandpass is RMS compensated so changing centre
// frequency with motion doesn't make an incidental scrape into a loud accent.
function foley({L,R,sr,rand}){
  const between=(a,b)=>mix(a,b,rand());
  function play(at,length,pan,sample){
    const start=Math.round(sr*at),n=Math.round(sr*length);
    for(let j=0;j<n&&start+j<L.length;j++){
      const u=j/n,t=j/sr;
      const p=typeof pan==='function'?pan(u):pan;
      const v=sample(t,u)*min(1,(n-j)/max(1,min(66,n*.1)));
      if(j+start<0)continue;
      L[j+start]+=v*sqrt(1-p);R[j+start]+=v*sqrt(1+p);
    }
  }
  function noise(freq,Q=.77){
    const w=freq*tau/sr,a=sin(w)/(2*Q);
    const b=a/(1+a),k=2*cos(w)/(1+a),j=(a-1)/(1+a);
    const norm=sqrt(3*b);
    let x=0,y=0,X=0,Y=0;
    return ()=>{
      const next=rand()*2-1,v=norm*(next-X)+k*y+j*Y;
      X=x;x=next;Y=y;y=v;return v;
    };
  }
  // Damp the high modes first. A short broad touch carries the direction of
  // impact, the longer ringing body tells us what was struck.
  function strike(at,pan,level,modes,tap=.1){
    let length=0;
    const partials=modes.map(([f,g,decay])=>{
      length=max(length,decay*6);
      return [tau*f,level*g,-1/decay,between(-.18,.18)];
    });
    const contact=noise(2960,.64);
    play(at,length,pan,t=>{
      let v=0;
      for(const [freq,g,k,offset] of partials)v+=sin(t*freq+offset)*g*exp(t*k);
      return (v+level*tap*contact()*exp(-t/.004))*(1-exp(-t/.00032));
    });
  }
  function wind(at,len,from,to,freq,g,q=.72){
    const low=noise(freq,q),high=noise(freq*2,1.1),body=noise(freq*.48,.9),buffet=noise(11,1.25);
    play(at,len,u=>mix(from,to,smooth(u)),(t,u)=>g*.41*bell(u)*(.92+.17*buffet())*
        (low()*.7+high()*(.71-.6*u)+body()*(.12+.75*u)));
  }
  // A damped cavity after the surface closes. Several tiny, faster cavities
  // trail the principal one. Pitch rises with the shrinking pocket of air.
  function bubble(at,p,hz,g,lifetime,lift=.47){
    const water=noise(hz*1.75,.85);
    play(at,lifetime*6,p,t=>{
      const u=t/lifetime;
      const phase=tau*hz*lifetime*(u+lift*(u-1+exp(-u)));
      return g*(sin(phase)+.13*sin(phase*2.03)+water()*.27*exp(-u*4))*hit(t,.0008,lifetime);
    });
  }
  function spray(at,len,from,to,f,g,count){
    for(let j=0;j<count;j++){
      const u=rand(),h=f*between(.51,2.44);
      bubble(at+len*u*u,mix(from,to,u)+between(-.075,.075),h,
          g*between(.14,1)*(1-u*.69),between(.004,.012)*sqrt(f/h),between(.08,.67));
    }
  }
  // Small, scattered reflections rather than a tail on every transient.
  function space(size,level,cutoff,peak){
    const a=1-exp(-tau*cutoff/sr);
    const taps=[.0097,.0141,.0217,.0319,.0412,.053,.0682,.079,.093,.11,.129,.171];
    for(let i=0;i<taps.length;i++){
      const n=Math.max(1,Math.round(size*taps[i]*sr));
      const src=i%2?L:R,dst=i%2?R:L;
      const amount=level*exp(-taps[i]*18)*(i%3===1?-1:1);
      let x=0;
      for(let j=n;j<dst.length;j++){
        x+=a*(src[j-n]-x);
        dst[j]+=amount*x;
      }
    }
    let top=0;
    for(let i=0;i<L.length;i++)top=max(top,Math.abs(L[i]),Math.abs(R[i]));
    const adjust=peak/max(top,.001);
    for(let i=0;i<L.length;i++){
      L[i]*=adjust;R[i]*=adjust;
    }
  }
  return {play,between,noise,strike,wind,bubble,spray,space};
}

// A small, close milk drop, then a much larger pool heard inside its ripple.
function milk(scene){
  const {d}=scene;
  const {play,noise,wind,bubble,spray,strike,between,space}=foley(scene);
  // Neck stretching under the orange nozzle and snapping free.
  wind(.088*d,.33,.08,.04,435,.023);
  bubble(.127*d,.05,970,.125,.012,.27);
  bubble(.128*d+.037,.04,1400,.042,.009,.14);

  const land=.188*d;
  const plash=noise(1410,.73),shell=noise(326,1.15);
  play(land,.26,0,t=>(.123*plash()+.14*shell())*hit(t,.002,.031));
  bubble(land+.009,-.02,302,.44,.038,.66);
  bubble(land+.047,.03,724,.179,.021,.51);
  for(let side of [-1,1]){
    spray(land+.004,.27,0,side*.41,1910,.083,49);
    // The crest spreads to the edges, then the ear dives under the surface.
    wind(land+.073,.58,.03*side,.52*side,620,.044);
    wind(land+.171,.78,.23*side,.61*side,178,.052);
    bubble(land+.373+.052*side,.36*side,470+side*71,.065,.018,.65);
  }

  // After the surface closes, the bubbles under the pool sound much
  // darker than the spray. Let the individual releases remain audible.
  for(let i=0;i<16;i++){
    const u=between(0,1);
    bubble(land+.097+.665*u,between(-.43,.43),between(235,635),
      between(.033,.100)*(1-u*.55),between(.011,.033),.16);
  }

  // Two cartons slide in from opposite sides. Leave the circle and the
  // portrait quiet; focus on the shot and the recoil of the blue carton.
  for(let side of [-1,1]){
    wind((.285+side*.007)*d,.161*d,.66*side,.11*side,620+side*98,.047);
    spray(.321*d,.10*d,.5*side,.13*side,1190,.072,31);
  }
  wind(.433*d,.044*d,-.15,.10,850,.054);
  const shot=.472*d;
  strike(shot,.105,.31,[[153,1,.028],[249,.51,.021],[480,.23,.018],[816,.18,.014]],.32);
  const spit=noise(1935,.75);
  play(shot,.32,.12,t=>.146*spit()*hit(t,.0023,.043));
  bubble(shot+.013,.13,495,.24,.024,.85);
  spray(shot+.014,.416,.12,.54,1670,.11,78);
  wind(shot,.103*d,.08,.58,418,.064);
  bubble(shot+.284,.38,903,.082,.019,.23);
  bubble(shot+.344,.44,1277,.061,.015,.23);
  bubble(shot+.398,.48,1935,.046,.011,.19);

  // Receding water. Collapse all the lateral detail into the initial point.
  for(let side of [-1,1]){
    wind(.602*d,.128*d,.6*side,.01*side,285,.047);
    spray(.631*d,.075*d,.6*side,.01*side,921,.058,47);
  }
  for(let i=0;i<13;i++){
    const u=between(0,1);
    bubble((.632+.076*u)*d,(1-u)*between(-.6,.6),between(378,631)+u*195,
      between(.028,.054),between(.007,.019),between(.13,.4));
  }
  bubble(.724*d,0,622,.106,.023,.46);
  bubble(.724*d+.063,.037,1273,.048,.015,.42);
  space(1.4,.17,3640,.69);
}

// Spring-steel bodies, with three little hops on short grass. The two
// magnets move in opposite directions, but share the same pitched resonance.
function magnets(scene){
  const {d}=scene;
  const {play,noise,wind,strike,between,space}=foley(scene);
  function grass(at,p,level,scale=1){
    const soil=noise(197,1.42),blade=noise(1430,.89);
    play(at,.16,p,t=>level*(.95*soil()*hit(t,.0019,.018)+.39*blade()*hit(t,.0014,.012)));
    for(let i=0;i<18;i++){
      const rustle=noise(between(1620,6320),1.75);
      const k=between(.04,.23)*level;
      play(at+between(.005,.062),.043,p+between(-.062,.062),t=>k*rustle()*hit(t,.0005,.007));
    }
    strike(at+.002,p,level*1.22,[[191*scale,1,.023],[427*scale,.33,.018],[1189*scale,.24,.034],[1597*scale,.16,.026]]);
  }
  for(let i=1;i<=2;i++){
    const t=.047+.257*inverse(i/3);
    grass(t*d,-.29+i*.089,i===1?.123:.17,i===1?1:1.11);
  }
  // A torsion spring tightens as the field lines draw in.
  const tension=.257*d,release=.32*d;
  const rasp=noise(335,2.7);
  let phase=0;
  play(tension,release-tension,.06,(t,u)=>{
    phase+=tau*(88+149*u*u)/scene.sr;
    return (sin(phase)+.31*sin(2.02*phase)+.23*rasp())*.081*u*u*min(1,(1-u)*12);
  });
  strike(release,.054,.265,[[203,1,.029],[604,.43,.048],[1310,.21,.107],[2313,.22,.064],[3631,.107,.041]],.15);
  // The elastic travel of the poles is heard as two out-of-phase reeds.
  for(let side of [-1,1]){
    const len=side<0?.37:.71;
    let s=0;
    const grit=noise(750,1.1);
    play(release+.005,len,u=>mix(.07,.38*side,smooth(u)),(t,u)=>{
      const hz=203+side*35+129*exp(-t*6)*sin(t*48)+45*exp(-t*10)-64*u;
      s+=hz*tau/scene.sr;
      return .216*(sin(s)+.28*sin(2.46*s)+.12*grit())*hit(t,.005,len*.225);
    });
  }
  // A soft aerodynamic whistle follows the blue magnet. Doppler only
  // spans a few semitones and drops away before it touches the bank.
  let airPhase=0;
  const hiss=noise(1178,14),wobble=noise(6,1.6);
  play(.343*d,.175*d,u=>.09+.48*smooth(u),(t,u)=>{
    airPhase+=tau*(526+143*sin(PI*u)-112*u+3*wobble())/scene.sr;
    return bell(u)*(.019*sin(airPhase)+.009*hiss());
  });
  wind(.313*d,.197*d,.06,.6,456,.092);
  wind(.416*d,.144*d,.47,.51,162,.027);
  grass(.45*d,-.49,.097,1.17);   // Red settles on the near bank.
  grass(.578*d,.50,.18,.88);  // Blue hits the far side and rebounds.
  grass(.635*d,.48,.083,1.19);

  // Quiet metallic contact just as the SVGs become the menu wordmark.
  for(const side of [-1,1]){
    const rate=side<0?1:1.32;
    wind(.643*d,.132*d,.48*side,.24*side,677+side*150,.033);
    strike(.799*d+.008*side,.26*side,.088,
      [[441*rate,1,.037],[1167*rate,.76,.128],[1964*rate,.32,.051],[3121*rate,.17,.036]]);
  }
  space(1.8,.11,3040,.67);
}

// A broad steel blade comes off a wooden counter, then slides off fired
// ceramic. Inharmonic bending modes are excited by friction, not a UI chime.
function sushi(scene){
  const {d,sr,rand}=scene;
  const {play,noise,wind,strike,between,space}=foley(scene);

  function scrape(at,len,from,to,g,hard){
    const rub=noise(480+hard*714,1.35),edge=noise(2308+hard*1139,1.53);
    const speed=noise(23,.9),scratch=noise(233,1.28),wood=noise(252,2.3);
    const modes=[[697,.051,1],[1939,.073,.72],[3651,.026,.35],[4966,.032,.17]].map(([hz,time,scale])=>{
      const gain=exp(-1/(time*sr)),coeff=2*Math.cos(tau*hz/sr)*gain;
      const strength=scale*sin(tau*hz/sr)*sqrt(2/(time*sr));
      let y1=0,y2=0;
      return drive=>{
        const out=strength*drive+coeff*y1-gain*gain*y2;
        y2=y1;y1=out;
        return out;
      };
    });
    play(at,len+.46,u=>mix(from,to,smooth(min(1,u*(len+.46)/len))),(t,u)=>{
      const x=min(1,t/len),contact=bell(x)**.53*(1+.26*speed()+.21*scratch());
      const bright=.2+.45*hard+.26*bell(x);
      const excite=(rand()-.5)*contact;
      let resonance=0;
      for(const mode of modes)resonance+=mode(excite);
      return g*(contact*(.26*rub()+bright*.31*edge()+(.33-.21*hard)*wood())+resonance*(.93+hard*.88));
    });
    for(let i=0;i<24;i++){
      const u=between(.05,.94),grain=noise(between(934,3600),.95);
      const gain=between(.12,.42)*g*bell(u);
      play(at+len*u,.036,mix(from,to,smooth(u)),t=>grain()*hit(t,.00039,.0049)*gain);
    }
  }
  scrape(.075*d,.089*d,-.32,-.13,.072,0);
  strike(.113*d,-.21,.218,[[192,1,.029],[462,.51,.023],[1078,.21,.023],[2190,.144,.034]],.25);
  // Blade passes a fixed patch of sunlight above the counter. A narrow
  // whisper in the high modes is all that should be heard while airborne.
  wind(.207*d,.172*d,-.44,.17,437,.028);
  wind(.304*d,.08*d,-.33,.03,1811,.023);

  // Tip touches plate before the rice does. Dampen the second contact and
  // pan the departing blade hard left as it is withdrawn beneath the rice.
  const plate=.464*d,rice=.497*d;
  strike(plate,.105,.204,[[366,.93,.033],[984,.56,.104],[1573,.42,.097],[2989,.32,.065],[4431,.14,.03]],.43);
  strike(plate+.019,.07,.131,[[480,.44,.018],[703,.42,.115],[1936,.46,.173],[3652,.19,.084],[4965,.077,.033]],.23);
  scrape(.451*d,.080*d,.1,-.61,.081,1);
  const bed=noise(389,1.16),fleck=noise(1680,1.67);
  play(rice,.17,.08,t=>(.071*bed()+.036*fleck())*hit(t,.0016,.026));
  strike(rice,.08,.148,[[171,1,.023],[313,.51,.019],[833,.17,.009]],.21);
  // The curved blade lifts off, reducing the length of steel in contact
  // with the plate. Resolve the scrape into two faint, thinning partials.
  const stutter=noise(32,1.6);
  let phase=0;
  play(plate+.14,.442,u=>.04-.56*u,(t,u)=>{
    phase+=tau*(1495+606*u*u+6*stutter())/sr;
    return (sin(phase)+.28*sin(1.42*phase))*(.018+.007*stutter())*bell(u);
  });
  // End the scrape when the metal clears the plate, not when the now
  // off-screen knife stops. Beyond the window a single harbour wave rolls out.
  wind(.506*d,.087*d,-.22,-.8,755,.031);
  for(const p of [-1,1]){
    wind((.64+.011*p)*d,1.62,p*.54,.03,249,.017);
    wind((.645-.018*p)*d,1.21,p*.2,p*.6,902,.015);
  }
  space(.91,.136,4790,.66);
}
module.exports={milk,sushi,magnets};

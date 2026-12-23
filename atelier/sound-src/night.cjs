'use strict';
// Stereo props for the two city stories and two thrillers. Cues are fractions
// of the camera move, as in arrival-city.js / arrival-night.js. Decay constants,
// propagation delays and contact noises are in seconds.
const {PI,exp,sin,sqrt,min,max,abs}=Math, TAU=2*PI;
const blend=(a,b,t)=>a+t*(b-a);
function ease(x){x=min(1,max(0,x));return x*x*(3-2*x)}
const swell=(u,t=.5)=>ease(u/t)*ease((1-u)/(1-t));
function space({sr,L,R,rand,d}){
  const sample=(a,b)=>blend(a,b,rand()),hz=TAU/sr;
  function emit(at,len,p,fn,q=p){
    let a=Math.round(at*sr),n=Math.floor(len*sr);
    for(let k=0;k<n&&a+k<L.length;k++){
      const u=k/n,v=fn(k/sr,u,k)*min(1,(n-k)/52),pan=blend(p,q,ease(u));
      L[a+k]+=v*sqrt(.5-.46*pan);
      R[a+k]+=v*sqrt(.5+.46*pan);
    }
  }
  // Two real poles and a DC blocker, scaled for similar output energy
  // across different widths. Each voice has independent turbulence.
  function hiss(lo,hi){
    const a=1-exp(-lo*hz),b=1-exp(-hi*hz),amp=sqrt(9/b)*(1+.68*lo/hi);
    let x=0,y=0,z=0;
    return ()=>{x+=b*(rand()-.5-x);y+=b*(x-y);z+=a*(y-z);return amp*(y-z)}
  }
  function gust(at,len,p,vol,lo,hi,peak=.46,q=p){
    const n=hiss(lo,hi);emit(at,len,p,(t,u)=>vol*swell(u,peak)*n(),q);
  }
  // Measured pitch is the settled pitch. A small initial bend models the
  // deformation at impact. The non-harmonic modes stop at different times.
  function ring(at,p,gain,modes,bend=.016){
    for(let [f,a,r] of modes){
      const ph=sample(-.25,.25);
      emit(at,min(6*r,2),p,t=>gain*a*ease(t*1400)*exp(-t/r)*sin(ph+TAU*f*(t+bend*.008*(1-exp(-t/.008)))));
    }
  }
  function snap(at,p,v,f=860,body=.021){
    const tone=hiss(f*.63,min(f*4.4,10500));
    emit(at,.082,p,t=>tone()*v*.75*ease(t*7200)*exp(-t/.0045));
    ring(at,p,v,[[f*.223,.68,body*.75],[f,.46,body*.41],[f*1.62,.48,.006],[f*2.7,.3,.0038]],.22);
  }
  // A fabric fold bows under pressure; micro-contacts bunch up near the apex.
  function rub(at,len,p,q,v,pitch){
    const a=hiss(86,pitch),b=hiss(pitch,pitch*4),c=hiss(17,62);
    emit(at,len,p,(t,u)=>{
      const force=swell(u,.42),k=abs(c());
      return v*force*(a()*.77+b()*(.14+force*.27))*(.45+.68*k);
    },q);
    for(let j=0;j<Math.ceil(len*39);j++){
      const u=rand();
      gust(at+len*u,sample(.007,.049),blend(p,q,u),v*swell(u)*sample(.35,.91),pitch,pitch*sample(1.7,5),.13);
    }
  }
  function drop(at,p,v,f){
    const tap=hiss(610,5220),splash=hiss(1360,7040),dec=sample(.0034,.0085);
    emit(at,.117,p,t=>v*ease(t*2500)*(sin(TAU*f*t*(.83+t*3.2))*.49*exp(-t/dec)+tap()*.73*exp(-t/.004)+splash()*.34*exp(-t/.012)));
  }
  function done(reverb,scale=1,limit=.56){
    // Low-passed early reflections deposited separately in the two ears.
    const mono=new Float32Array(L.length);
    let g=0;
    for(let i=0;i<L.length;i++){g+=.31*(.5*(L[i]+R[i])-g);mono[i]=g}
    for(const ch of [L,R]){
      for(let i=0;i<23;i++){
        let t=scale*(.013+sample(i,i+1)*(.004+i*.00061));
        const delay=Math.floor(sr*t),vol=(rand()<.5?-1:1)*reverb*.48*exp(-t/(.106*scale));
        for(let j=delay;j<L.length;j++)ch[j]+=mono[j-delay]*vol;
      }
    }
    let peak=0;
    for(const ch of [L,R]){
      let dc=0;
      for(let i=0;i<ch.length;i++){
        dc+=.004*(ch[i]-dc);ch[i]=(ch[i]-dc)*ease((ch.length-i)/(sr*.13));
        peak=max(peak,abs(ch[i]));
      }
    }
    for(const ch of [L,R])for(let i=0;i<ch.length;i++)ch[i]*=limit/peak;
  }
  return {d,rand,sample,emit,hiss,gust,ring,snap,rub,drop,done};
}

// This is the telephone from the playable excerpt. Its two clapper strikes
// occur about 600 ms apart in the source. Re-space them around the light
// flashes rather than changing the pitch to match a repeating timer.
function receiver(emit,d){
  const raw=require('node:fs').readFileSync(require('node:path').join(__dirname,'../reels/bitter-extra-ring.wav'));
  const data=raw.indexOf('data')+8,rate=raw.readUInt32LE(raw.indexOf('fmt ')+12);
  function phone(i){return (raw.readInt16LE(data+i*4)+raw.readInt16LE(data+i*4+2))/65536}
  for(let k=1;k<=2;k++){
    const at=d*((PI/2+TAU*k-.8)/58)-.184;
    const len=k===1?.83:1.324,src=k===1?0:.556;
    let x=0,y=0,dc=0;
    emit(at,len,.116,(t,u)=>{
      const pt=(src+t*.855)*rate,i=Math.floor(pt);
      const strike=blend(phone(i),phone(i+1),pt-i);
      // Receding tail behind tempered glass.
      x+=.242*(strike-x);y+=.24*(x-y);dc+=.024*(y-dc);
      return (k===1?2.52:3.04)*(y-dc)*ease(t*92)*ease((1-u)*3.38);
    },.035);
  }
}
function bitter(opts){
  const {d,rand,sample,emit,hiss,ring,drop,gust,rub,done}=space(opts);
  const shut=.356*d,open=.37*d;
  for(const p of [-.85,.78]){
    const rain=hiss(370,5700),wind=hiss(74,340),a=hiss(20,45);
    emit(.36,shut-.36,p,(t,u)=>ease(t/.51)*ease((1-u)*5.5)*
        (.011*rain()*(1+.13*a())+.012*wind()));
    for(let j=0;j<316;j++){
      const at=sample(.55,shut-.12);
      drop(at,sample(0,p),sample(.003,.022)*ease((shut-at)/.44),sample(1040,3900));
    }
  }
  receiver(emit,d);
  // The eyelid closes on the outdoor sound. Air and the room return later.
  rub(.302*d,.053*d,.08,-.05,.041,501);
  ring(.34*d,-.03,.149,[[63,.82,.065],[94,.55,.049],[171,.21,.032]],.52);
  rub(open+.19,.05*d,-.05,.15,.011,680);
  const ac=hiss(87,490),wire=hiss(1510,4710);
  emit(open+.15,.42*d,0,(t,u)=>{
    const lamp=max(0,sin(56*((t+open+.15)/d)+.4))**2;
    return ease(u*5)*ease((1-u)*2.5)*
      (.011*ac()+(.003*wire()+.013*sin(TAU*99.6*t)+.006*sin(TAU*199.2*t))*lamp);
  },.32);
  for(const j of [4,5,6]){
    const crest=(TAU*j+PI/2-.4)/56*d;
    gust(crest-.111,.186,.03,.014,1210,5200,.31);
    gust(crest-.076,.027,.15,.025,1830,6030,.12);
    if(j===4)ring(crest-.074,.012,.045,[[786,.7,.019],[2701,.31,.022],[324,.83,.017]]);
  }
  // A low, interior pressure shift as the iris takes up the whole room.
  gust(.49*d,1.87,-.42,.026,57,165,.60,.24);
  gust(.572*d,1.23,.38,.016,281,867,.54,-.33);
  const glint=.7525*d;
  for(const p of [-.43,.45]){
    const f=988+p*4;
    const edge=hiss(3400,6900);
    emit(glint-.88,1.94,p,(t,u)=>.007*swell(u,.447)*(edge()*.58+sin(TAU*f*t+.92*sin(t*4.5))));
    for(let j=0;j<13;j++){
      const u=rand();
      ring(glint-.71+u*1.15,p*1.7,.006*swell(u),[[sample(1500,5200),1,.055]]);
    }
  }
  ring(glint,.12,.016,[[986.6,.9,.246],[2011,.52,.19],[3047,.34,.11],[4344,.18,.08]]);
  done(.21,1.57);
}

function evacuation(opts){
  const {d,rand,sample,emit,hiss,ring,drop,gust,rub,snap,done}=space(opts);
  // Distant water in the containment wing, occluded as the canvas comes up.
  const pipe=hiss(55,172);
  emit(.44,7.45,.1,(t,u)=>{
    const h=(t+.44)/d;
    const upper=1-.84*ease((h-.24)/.14)*ease((.75-h)/.165);
    return ease(u*7)*ease((1-u)*4)*upper*(pipe()*.018+.021*sin(TAU*58.8*t)+.009*sin(TAU*117.6*t));
  });
  for(const [t,p,f,v] of [[.96,-.35,860,.056],[1.103,-.29,1680,.017],[1.65,.67,1153,.021]]){
    drop(t,p,v,f);drop(t+.12,p*-.68,v*.25,f*.99);
  }
  for(const i of [1,2,3,4]){
    const flash=d*(TAU*i+PI/2-.3)/35;
    const s=[0,.92,.31,.2,.62][i];
    gust(flash-.195,.33,-.19,.018*s,273,1166,.43);
    ring(flash-.101,-.19,.051*s,[[271,.53,.014],[591,.18,.1],[120,.62,.083]]);
  }
  // Shoulder strap, buckle, body, and the delayed rattle of the zipper.
  const up=.243*d,top=.406*d;
  rub(up+.083,.49,.37,-.04,.059,890);
  snap(up+.32,.42,.12,887);
  for(const off of [.001,.009,.039]){
    ring(up+.322+off,.49,.038,[[1423,.41,.022],[2940,.6,.033],[5328,.29,.029]]);
  }
  rub(up+.443,.814,-.19,.09,.078,580);
  ring(top-.077,-.12,.073,[[109,.92,.039],[452,.41,.015],[281,.6,.042]]);
  for(let i=0;i<4;i++)snap(up+.86+.075*i,.45,.051/(i+1),1631+i*176,.012);
  // Travel is exactly the physical trajectory from the right pouch to the left.
  for(const [a,b,k] of [[.364,.468,0],[.463,.565,1]]){
    const release=a*d,lock=b*d-.021;
    rub(release+.036,.236,.51,.37,.036,983);
    gust(release+.16,lock-release-.127,.47,.011,590,1770,.37,-.19);
    snap(lock-.035,-.18,.093,1740);
    snap(lock,-.19,k?.143:.16,k?1483:930,.021);
    gust(lock+.002,.042,-.21,.068,334,3413,.16);
    gust(lock-.018,.082,-.28,.053,71,493,.35);
    ring(lock+.004,-.18,.084,k?
      [[249,.72,.037],[1945,.42,.049],[3617,.35,.035],[6225,.17,.027]]:
      [[165,.92,.034],[356,.38,.027],[1280,.52,.015],[3020,.25,.021]]);
    snap(lock+.031,-.18,.067,1059,.014);
  }
  // Radio comes alive at the diode. Its receiver opens into a short,
  // undervoiced burst of AM static instead of a confirmation beep.
  const led=.569*d;
  const noise=hiss(365,2200),fizz=hiss(970,3440),flutter=hiss(20,48);
  emit(led,1.026,-.31,(t,u)=>{
    const gate=.09+.64*ease((.465-u)*12)+.34*swell((u-.53)*5)-.47*swell((u-.137)*12);
    const grit=.037*noise()+.016*fizz();
    return gate*ease(u*32)*ease((1-u)*5)*(1+.29*flutter())*
      (grit+.006*sin(TAU*(403*t+28*t*t)+.6*sin(t*70))+.003*sin(6968*t));
  },-.14);
  snap(led+.411,-.24,.058,879,.011);
  rub(.606*d,.925,.12,-.22,.041,570);
  snap(.705*d,-.22,.057,720,.024);
  // The return signal hits the flooded floor in three diminishing crests.
  for(let j=0;j<3;j++){
    const t=.696*d+.168*j,v=1/(1+j*.73);
    ring(t,-.018,.065*v,[[98,.96,.134],[131,.5,.092],[59,.63,.19]],.5);
    for(let k=0;k<13;k++)drop(t+sample(.066,.42),sample(-.49,.49),sample(.009,.033)*v,sample(610,2153));
    gust(t,.463,.14,.021*v,183,1142,.26,-.17);
  }
  done(.249,2.01);
}

function moderator(opts){
  const {d,rand,sample,emit,hiss,ring,snap,gust,rub,done}=space(opts);
  // Squeak on the cable, two unevenly spaced pairs of carrier rings.
  rub(.42,1.12,.52,-.17,.039,1780);
  for(const [t,p,a] of [[.679,.16,.48],[.725,.12,.39],[1.272,-.15,.66],[1.37,-.2,.95],[1.42,-.19,.55]]){
    snap(t,p,.082*a,1351,.02);
    ring(t,p,.048*a,[[420,.64,.014],[2011,.52,.031],[4319,.52,.036]]);
  }
  // Selector changes colour at 60% travel; stamp lands at maximum press.
  const press=.244*d;
  snap(.206*d,.081,.09,1920,.014);
  snap(press-.026,-.068,.071,2450);
  snap(press,-.086,.174,930,.029);
  ring(press+.006,-.073,.107,[[144,1,.036],[317,.62,.012],[1128,.61,.013]],.12);
  gust(press-.007,.079,-.17,.066,131,551,.2);
  snap(press+.076,-.069,.069,1660);
  rub(.237*d,.296,-.17,.24,.031,1921);
  for(let j=0;j<11;j++)snap(press+.024*j,-.15+j*.031,.019*sample(.6,1.4),sample(640,950),.011);
  // Reeling the sheets away reveals the two remaining halves of the clip.
  const lift=.357*d;
  snap(lift+.034,.19,.091,847);
  rub(lift+.013,.79,.14,.01,.054,1646);
  rub(lift+.154,.577,-.04,-.77,.037,728);
  for(let k=0;k<8;k++){
    const u=k/8;
    snap(lift+.069+.522*u,.23+u*.36,.03*sample(.6,1.4),sample(1180,1383),.016);
  }
  const latch=.466*d;
  ring(latch,-.01,.064,[[1162,.61,.034],[2350,.58,.029],[4921,.61,.046],[5567,.32,.036]]);
  snap(latch,-.05,.14,1280,.029);
  gust(latch-.36,.724,-.24,.028,97,487,.5,.11);
  // The lit windows follow smoothstep. Solve for its inverse so each
  // bogie pair passes the frame as a whole instead of clicking per window.
  const wheels=hiss(65,218),vent=hiss(282,1123);
  emit(.526*d,.336*d,-.65,(t,u)=>{
    const s=TAU*(142*t-5*t*t);
    return swell(u,.423)*(.055*wheels()+.026*vent()+.021*sin(s)+.011*sin(s*2.007+.08*sin(97*t)));
  },.62);
  for(const ix of [0,6,12,18,22]){
    const u=.5-Math.sin(Math.asin(1-2*ix/22)/3);
    const pass=(.59+.158*u)*d,p=-.45+ix/22*.95;
    for(let k=0;k<2;k++){
      const at=pass+.083*k;
      ring(at,p,.077*(k?.53:.86),[[sample(68,90),.84,.067],[259,.43,.038],[673,.34,.021],[1260,.22,.028]],.076);
      gust(at-.012,.062,p,.034,234,1821,.22);
      gust(at-.019,.116,p,.053,68,264,.28);
    }
  }
  gust(.693*d,1.303,.81,.026,407,2287,.43,-.66);
  done(.15,1.37);
}

function vere(opts){
  const {d,rand,sample,emit,hiss,ring,gust,rub,snap,done}=space(opts);
  // Plastic track, shutter stop, head seek. The first two movements
  // are mechanical; keep the sky beyond the shutter open and quiet.
  const door=.105*d,stop=.161*d;
  const motor=hiss(210,740);
  emit(.66,1.83,-.07,(t,u)=>swell(u,.43)*(.013*motor()+
      .014*sin(TAU*(109*t-8*t*t))+.008*sin(TAU*(327*t-24*t*t))));
  snap(door,.145,.055,1035);
  rub(door-.027,.511,.167,-.03,.048,1570);
  for(let i=0;i<12;i++){
    const u=i/12;
    snap(door+.017+.448*u,.15-.092*u,.016*sample(.68,1.45),sample(1308,1530),.009);
  }
  snap(stop-.014,-.024,.124,1761,.025);
  ring(stop,-.024,.104,[[348,.68,.018],[1732,.62,.035],[3985,.39,.021],[6019,.28,.031]]);
  snap(stop+.037,-.024,.05,933);
  for(let j=0;j<14;j++){
    const speed=j/13;
    snap(stop+.10+.335*speed**1.23,.04,.032*(1-.48*speed),784+20*j,.012);
  }
  gust(.213*d,1.025,-.207,.035,126,847,.55,.33);
  gust(.253*d,.632,.28,.023,631,4510,.37,-.28);
  // Each key lands first, rolls back, then takes the heart's weight.
  // Bell modes are shorter on the play button than the larger frame.
  for(const [beat,f,p,v] of [[.391,369.99,-.228,.9],[.496,440,.067,.78],[.595,554.37,.21,1]]){
    const at=d*beat;
    gust(at-.787,sample(.43,.58),p+.151,.011*v,sample(201,531),sample(810,1620),.576,p);
    snap(at-.043*d,p,.046,781,.019);
    ring(at-.043*d,p,.031,[[238,.86,.028],[514,.52,.019],[1314,.26,.014]]);
    snap(at,p,v*.118,1227,.017);
    ring(at,p,.082*v,[[f*.5,.47,.046],[f,.94,.111],[f*2.03,.49,.055],[f*3.57,.32,.031],[f*5.58,.14,.042]],.022);
    // Tiny glass fragments drifting behind the key.
    for(let k=0;k<3;k++)ring(at+.047+k*.058,p+.09*k,.009*v,[[f*(4+k*.99),1,.051],[f*8,.28,.021]]);
  }
  gust(.625*d,1.02,.158,.016,469,1921,.45,.53);
  const moon=d*.716;
  ring(moon,.122,.046,[[554.37,.9,.254],[1108.71,.39,.264],[2221,.15,.206],[3948,.17,.144]]);
  ring(moon+.158,.293,.028,[[880,.86,.31],[1761,.47,.217],[3351,.21,.188]]);
  snap(.747*d,.337,.039,1665,.014);
  done(.168,1.14);
}
module.exports={bitter,evacuation,moderator,vere};

// Cartridges 01, 02 and 07. Moving from a private object to its landscape.
(() => {
  'use strict';
  const {PI,sin,cos,abs,sqrt}=Math;
  const mix=(a,b,f)=>a+(b-a)*f;
  const clamp=u=>Math.max(0,Math.min(1,u));
  function shot(c,x,y,s=1,r=0){
    c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);
  }
  const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  function plate(w,h,draw){
    const a=document.createElement('canvas');a.width=w;a.height=h;
    const g=a.getContext('2d');draw(g);return a;
  }
  function brush({pick,step,ink,dot}){
    const flecks=Array.from({length:67},()=>[pick(-150,1680),pick(35,850),pick(.6,3.2),pick(0,6.28)]);
    const mottled=plate(288,288,c=>{
      for(let i=0;i<5200;i++) {
        const a=pick(0,288),b=pick(0,288);
        rect(c,a,b,pick(1,2.6),pick(.6,1.4),i%2?'#ffe8b018':'#03223515');
      }
      for(let i=0;i<39;i++){
        const x=pick(0,288),y=pick(0,288);
        ink(c,'M'+x+' '+y+'l'+pick(2,26)+' '+pick(-4,3),'#fff9d417',pick(.34,.86));
      }
    });
    let pattern;
    return {
      ease:(t,a,b)=>step((t-a)/(b-a)),
      // Uneven edges of dried ink. Used on cards, wood and stone.
      shade(c,x,y,w,h,count,color){
        for(let i=0;i<count;i++){
          const u=pick(x,x+w),v=pick(y,y+h);
          ink(c,'M'+u+' '+v+'l'+pick(2,32)+' '+pick(-9,-2)+'l-13 3Z',color);
        }
      },
      air(c,t,tint,amount){
        c.save();c.globalAlpha=amount;
        pattern ||= c.createPattern(mottled,'repeat');
        rect(c,0,0,1600,900,pattern);
        for(const [x,y,r,a] of flecks){
          c.globalAlpha=amount*(.42+.36*sin(a+t*9));
          dot(c,x+65*t+sin(a+t*5)*29,y-50*t+cos(a+t*4)*12,r,tint,r*.63,a+t);
        }
        c.restore();
      }
    };
  }
  // The brush and the four-times density colour layer use the same key and
  // projection. A change of viewing distance never swaps in another sedan.
  function wonder(h){
    const {pan,ink,dot,vert,aura,pick}=h;
    const paint=window.Cinnabar,ease=paint.rise;
    const paper=plate(1710,1130,g=>{
      const tone=vert(g,0,1130,'#c9d7d7','#e5ece7','#dde3da','#aec4c6');
      rect(g,0,0,1710,1130,tone);
      // Pale laid paper, in the same indigo palette as the unfinished banks.
      for(let i=0;i<14800;i++){
        const x=pick(1,1708),y=pick(0,1130);
        dot(g,x,y,pick(.25,3.1),i%3?'#2f435618':'#fffbea51',pick(.23,.61),pick(-1.8,1.8));
      }
      for(let i=0;i<610;i++){
        const x=pick(0,1710),y=pick(0,1130);
        ink(g,'M'+x+' '+y+'l'+pick(-14,14)+' '+pick(4,61),i%3?'#47607315':'#ffffed5d',pick(.3,1));
      }
      // The bottom edge of the illustration and the seal, off the main stroke.
      ink(g,'M-8 810Q710 812 1743 809M-5 818L1710 817','#7130305a',1.55);
      shot(g,1124,661,.48,-.083);
      for(let j=0;j<3;j++)ink(g,'M'+j*5+' 0h137v147H0V0h144','#9c3f31ad',3);
      ink(g,'M19 12L118 15L115 138H21V28H44V120H95V44H63V98H74V61 M82 15V34 M116 59L139 55 M106 84L131 77 M105 114L130 120','#a44032ca',7);
      for(let j=0;j<491;j++)dot(g,pick(0,149),pick(0,147),pick(.2,2),'#dae7dee0',pick(.3,1.3));
      g.restore();
    });
    const nib=plate(172,1040,g=>{
      g.translate(86,1035);
      const shape='M0 0C-12 -44 -64 -81 -44 -179L-37 -210L40 -209C51 -116 14 -84 0 0';
      ink(g,shape,vert(g,-213,-9,'#c4b894','#ede0c6','#b1755b','#843026','#471422'));
      g.save();g.clip(new Path2D(shape));
      for(let i=0;i<125;i++){
        const x=pick(-47,46),a=pick(-4,1);
        ink(g,'M'+x+' -193C'+(x+5)+' -97 '+(x*.24-4)+' -63 '+a+' -4',i%2?'#4e2f3445':'#ffefc75e',pick(.34,1.5));
      }
      ink(g,'M-43 -179Q-47 -110 -10 -68L-34 -143L-26 -188Z','#ffffc947');
      ink(g,'M-3 -162Q-6 -100 -29 -74L-17 -86Q-3 -89 -5 -46L-42 -29Z','#65213066');
      g.restore();
      rect(g,-39,-1040,78,845,vert(g,-617,-196,'#152336','#3b3740','#592b2a','#211d2c'));
      rect(g,-39,-1040,8,845,'#1e1a2a');rect(g,27,-1038,5,847,'#c68f65a6');
      for(let i=0;i<100;i++){
        const x=pick(-37,37),y=pick(-736,-249);
        ink(g,'M'+x+' '+y+'l'+pick(-2,2)+' '+pick(-125,66),i%2?'#28132677':'#c48b5a4c',pick(.41,2));
      }
      rect(g,-41,-248,82,55,'#171926');rect(g,-37,-246,8,52,'#35252e');
      for(const i of [196,208,238,247])rect(g,-41,-i,82,2.7,'#d1a16b');
      for(let i=0;i<850;i++)dot(g,pick(-36,36),pick(-430,-120),pick(.3,1),'#f0bc874e',.76);
      g.resetTransform();window.PocketPrint?.(g,.69,'wonder');
    });
    return(c,t)=>{
      const k=paint.score(t),[tx,ty,width,lift]=paint.position(k);
      const pull=ease(t,.579,.931),motion=ease(t,.045,.533),wind=sin(PI*pull);
      const z=mix(5.01-1.73*motion,1,pull);
      const cx=mix(993+81*ease(t,.049,.189)+39*ease(t,.424,.71),800,pull);
      const cy=mix(523-46*ease(t,.114,.501)+42*ease(t,.526,.748),450,pull);
      // At each depth the title applies its own parallax. The nib and the
      // pigment share the .48 plane even when the camera reaches a crop limit.
      pan(c,cx,cy,z,-46*wind,-10*wind,(g,d)=>{
        if(d!==.48||t>=.724)return false;
        const wet=1-ease(t,.378,.718);
        g.save();g.globalAlpha=.66*wet;
        g.drawImage(paper,437,106,1293,857);g.restore();
        return false;
      });
      const atX=Math.min(0,Math.max(1600*(1-z),800-(cx+.48*46*wind)*z))+1073*z;
      const atY=Math.min(0,Math.max(900*(1-z),450-(cy+.48*10*wind)*z))+552*z;
      if(t>.622&&t<.816){
        // A pair of late ripples connects the tip of the ribbon to the active
        // water animation. The inked pole stays stationary above its reflection.
        for(let j=0;j<2;j++){
          const q=clamp((t-.622-j*.042)/.152);
          if(q<=0||q>=1)continue;
          c.save();c.translate(atX+106*z,atY+6*z);
          c.lineWidth=z*(1.22-q*.67);c.strokeStyle='#f7f9ed';
          c.globalAlpha=sin(q*PI)*.87;
          for(const [a,b] of [[.26,2.9],[-2.74,-.18]]){
            c.beginPath();c.ellipse(0,0,119*z*q,13*z*q,0,a,b);c.stroke();
          }
          c.restore();
        }
      }
      if(t<.743){
        const exit=ease(t,.6585,.742),drag=ease(t,.02,.084);
        const X=atX+tx*z*.83+exit*295-46*(1-drag);
        const Y=atY+ty*z*.83-exit*905-73*(1-drag);
        const tilt=.32+.08*sin(13*t)+.035*sin(36*t)+.05*lift;
        const scale=z*.302;
        c.save();c.translate(X,Y);
        c.globalAlpha=.32*(1-exit)*(1-.5*lift);
        aura(c,15*scale,11*scale,42*scale,9*scale,'#121936b3');
        c.save();c.rotate(.67);c.scale(scale,scale);
        ink(c,'M-8 4Q-85 -128 -38 -213L-65 -936L19 -979L27 -214Q52 -106 0 0Z','#1b30414b');
        c.restore();c.restore();
        shot(c,X,Y,scale,tilt);
        c.scale(1+Math.min(width,38)*.009,1-Math.min(width,38)*.0019);
        c.drawImage(nib,-86,-1035);
        const press=Math.min(1,width/25)*(1-lift);
        ink(c,'M-1 0Q-12 -24 -23 -59Q-10 -37 3 -44L'+(2+press*4)+' -2Z',ty<-7?'#961f1fc7':'#321326ce');
        ink(c,'M-2 0Q-7 -34 -14 -47','#ed9f6888',1);
        c.restore();
      }
    };
  }
  // Conceal one piece of evidence, expose the other. The king's empty throne
  // is reflected in the gilded eye as soon as the second card turns over.
  function court(h){
    const {pan,ink,dot,vert,aura,pick}=h,{ease,shade,air}=brush(h);
    const night='#251825',gold='#ffcf60',ruby='#ac1b25';
    const cards=[0,2].map(j=>plate(984,1416,c=>{
      c.scale(3,3);
      rect(c,0,0,328,472,vert(c,0,472,'#f9df95','#a85c2e','#d39250'));
      rect(c,4,4,320,464,vert(c,0,472,'#601727','#471326','#230e1c'));
      rect(c,14,15,300,445,j===2?vert(c,0,470,'#721120','#ac1b25','#75172b'):night);
      for(const i of [-1,1]){
        shot(c,164,235,i);
        ink(c,'M-138 -210H-35L0 -183L35 -210H138V-103L124 -62V-182H55L0 -143L-55 -182H-124V-62L-138 -103Z','#c68b4b');
        ink(c,'M-145 -219H145V-13 M0 -203L8 -193L0 -185L-8 -193Z',gold,2);
        c.restore();
      }
      c.translate(164,232);
      dot(c,0,0,105,j===2?night:ruby);
      for(let k=0;k<24;k++){
        c.rotate(PI/12);ink(c,'M-2 -109L0 -124L2 -110Z',gold);
      }
      if(!j){
        ink(c,'M-103 -57L-13 -117L104 -62V69H-102Z','#b56b49');
        ink(c,'M-82 -99L88 -88L80 32L-84 31Z','#ffedbd');
        ink(c,'M-65 -76L35 -69L-66 -70ZM-66 -62L73 -50L-65 -57Z',night);
        ink(c,'M-104 -54L0 9L106 -56V65L-104 68Z','#dbc799');
        ink(c,'M-101 -49L0 5L111 -57L-2 14Z M-98 69L-35 3L-26 5Z M101 66L32 1L25 6Z','#855433');
        rect(c,-107,-1,214,10,ruby);dot(c,0,9,27,'#71141d');dot(c,0,5,25,'#be241e');
        dot(c,0,-1,7,gold);ink(c,'M0 -4L-6 21L7 21Z',gold);
      }else{
        ink(c,'M-114 2Q-9 -116 116 -3Q0 119 -114 2','#ffeccb');
        dot(c,0,0,50,ruby);ink(c,'M-1 -42Q-41 -6 1 43Q32 -1 -1 -42',night);
        dot(c,11,-22,8,gold);
        ink(c,'M-62 -53L-92 -101L-34 -65L-36 -115L0 -79L45 -115L37 -64L94 -94L68 -53Q0 -82 -62 -53 M1 65Q28 100 1 106Q-28 99 1 65',gold);
      }
      for(const i of [-1,1]){
        shot(c,0,0,i);
        ink(c,'M-137 -125L-119 -91V94L-137 129Z M-134 -123L-142 -110V111L-134 125Z','#77402c');
        ink(c,'M-97 -161H-114V-111L-89 -133L-107 -148L-100 -154Z M114 100L100 142H113Z',gold);
        ink(c,'M-47 -158L0 -121L42 -157L0 -131Z M0 -152L5 -141L0 -137L-6 -142Z','#a96840');
        c.restore();
      }
      if(j===2){
        for(let i=0;i<86;i++){
          c.rotate(2*PI/86);
          ink(c,'M1 -48L3 -42L0 '+pick(-23,-11)+'Z',i%3?'#f4411d':'#ffba4a');
        }
        ink(c,'M-1 -42Q-41 -6 1 43Q32 -1 -1 -42',night);dot(c,11,-22,8,gold);
      }
      // The diagonal cuts are the same hot bevel and pencil marks as
      // the court's two torn cards out in front of the carpet.
      for(const side of [-1,1]){
        c.save();c.rotate(side<0?PI:0);
        ink(c,'M-146 78L-99 129L-94 146L-56 171L-57 182L13 215H-146Z','#281024');
        ink(c,'M-146 78L-99 129L-94 146L-56 171L-57 182L13 215L-60 183L-59 173L-97 148L-102 132Z','#ffcf60');
        ink(c,'M-122 141L-101 139L-111 145L-98 183L-82 179L-93 191L-114 201Z','#e6a141');
        for(let i=0;i<8;i++)ink(c,'M'+(-141+i*4)+' '+(127+i*6)+'l21 20','#b7632b99',1.25);
        c.restore();
      }
      shade(c,-156,-228,299,455,1590,'#d69e5520');
      shade(c,-156,-228,299,455,1290,'#2111142d');
      c.resetTransform();window.PocketPrint?.(c,.8,'court');
    }));

    const felt=plate(1740,1030,c=>{
      rect(c,0,0,1740,1030,vert(c,0,970,'#150f22','#801630','#5c1b2d','#28101f'));
      for(let i=0;i<87;i++){
        const x=pick(-110,1860);
        ink(c,'M'+x+' 0l-117 1030h-17Z',i%2?'#ec4c2812':'#15162722');
      }
      shade(c,0,0,1740,1030,2802,'#a4362b29');
    });
    const back=plate(656,944,g=>{
      g.scale(2,2);g.translate(164,232);
      rect(g,-164,-232,328,472,gold);
      rect(g,-160,-228,320,464,vert(g,-200,242,'#6c1923','#350f20','#741522'));
      for(let i=-8;i<=8;i++){
        const x=i*18;
        ink(g,'M'+x+' -207L'+(-x)+' 208','#c9915155',1.7);
      }
      ink(g,'M-140 -206H140V213H-140ZM-135 -201H135V208H-135ZM-132 0L0 -184L132 0L0 185Z',gold,2);
      for(const k of [-1,1]){
        shot(g,0,0,k);
        ink(g,'M-125 -182L-40 -179L-112 -161L-121 -74Z M-8 -173L0 -188L7 -170L0 -164Z',gold);
        g.restore();
      }
      dot(g,0,0,80,night);dot(g,0,0,66,ruby);dot(g,0,0,64,night);
      ink(g,'M-38 -17L-23 -9L-21 -28L-10 -17L0 -48L9 -17L22 -29L23 -8L39 -18L31 11H-30Z M-27 15H29V19H-27Z M-7 29L0 21L7 29L0 46Z',gold);
      shade(g,-155,-229,307,445,2800,'#f7ad5630');
      g.resetTransform();window.PocketPrint?.(g,.8,'court');
    });
    function card(c,img,x,y,r,theta,flip){
      const open=cos(PI*flip),a=abs(open),u=sin(PI*flip);
      shot(c,x,y,r,theta);
      c.save();
      c.transform(.87*a+.145,0,-.044*u,1,26+78*u,18+39*u);
      rect(c,-164,-231,323,471,'#0e071f92');c.restore();
      rect(c,-a*164-3*u,-232-48*u,6*u,471+56*u,'#f3c883');
      c.transform(Math.max(.002,a),0,0,1+.116*u,0,-26*u);
      rect(c,-163,-229,331,470,night);
      c.drawImage(open>0?img:back,-164,-232,328,472);
      if(u>0){
        const g=c.createLinearGradient(-155,0,155,0);
        g.addColorStop(0,'#fcecb8');g.addColorStop(.44,'#ffce7455');g.addColorStop(1,'#160520aa');
        c.globalAlpha=.72*u;rect(c,-163,-232,327,470,g);
      }
      c.restore();
    }
    return (c,t)=>{
      const retreat=ease(t,.603,.928),gust=sin(PI*retreat);
      const watch=ease(t,.352,.647),unlock=ease(t,.483,.66);
      const X=800+378*(1-ease(t,.128,.394)),Y=450-37*sin(PI*ease(t,.13,.414));
      const r=1.64+1.41*ease(t,.187,.454)+9.8*watch**2;
      const z=mix(1.8+1.34*watch,1,retreat);
      const chamber=()=>pan(c,mix(1082,800,retreat),mix(357,450,retreat),z,39*gust,-16*gust);
      if(t>.659){chamber();return}
      c.drawImage(felt,-131*ease(t,.13,.437),-74);
      aura(c,746,258,906,685,'#eb703347');
      // Two identical locks, two contrary actions on the same velvet table.
      const hide=ease(t,.059,.244),expose=ease(t,.183,.356);
      card(c,cards[0],X-441*r-60*hide,Y+106*hide,r,-.085-.28*hide,hide);
      card(c,cards[1],X,Y,r,.075*(1-expose),1-expose);
      if(t>.27){
        const open=ease(t,.27,.456),p=unlock**2;
        const w=r*(1+18*open)+1039*p,ht=r*(39*open)+410*p;
        // Slit -> pupil -> audience chamber, keeping the painted diamond at (1082,357).
        c.save();
        c.translate(X,Y);c.rotate(.075*(1-expose));c.scale(Math.max(.001,cos(PI*(1-expose))),1);c.beginPath();
        c.moveTo(0,-ht);
        c.bezierCurveTo(w*(1.36-.12*p),-ht*(.27+.93*p),w*1.28,ht*(.27+.93*p),0,ht);
        c.bezierCurveTo(-w*1.28,ht*(.27+.93*p),-w*(1.36-.12*p),-ht*(.27+.93*p),0,-ht);
        c.closePath();c.strokeStyle='#f9b951';c.lineWidth=2+r*.61;c.stroke();c.clip();
        c.translate(-X,-Y);
        // Use the original plate for the small reflection, then fill the same
        // projection with live light once the aperture reaches screen scale.
        const scale=Math.min(1,r*(.078+.026*open)+.47*unlock);
        if(scale>0){
          shot(c,X,Y,scale);
          c.translate(-800,-450);
          rect(c,-1300,-900,4200,2700,night);
          chamber();c.restore();
        }
        c.restore();
        const pulse=sin(PI*ease(t,.310,.501));
        if(pulse>0){
          aura(c,X,Y,r*22,r*29,'#ffa641'+Math.round(99*pulse).toString(16).padStart(2,'0'));
          shot(c,X,Y,.06+.17*pulse);
          ink(c,'M-80 0L-6 -2L0 -44L4 -3L88 0L4 3L0 35L-4 2Z','#fff4ad');
          c.restore();
        }
      }
      air(c,t,'#ffca79',1-ease(t,.48,.627));
    };
  }

  // The camera pitches from a tabletop plan to the exact geometry used by
  // garden.js. The red piece and its neighbours keep their world coordinates.
  function five(h){
    const {pan,ink,dot,vert,pick,aura}=h,{ease,shade,air}=brush(h);
    const wedge=97,dx=wedge*sqrt(3),dy=wedge*1.5;
    const pineTrees=[];
    const pines=plate(480,480,g=>{
      rect(g,0,0,480,480,vert(g,0,448,'#688c72','#295752','#10424d'));
      for(let i=0;i<235;i++){
        const x=pick(0,480),y=pick(0,480),w=pick(6,29);
        dot(g,x,y,w,'#102c3452',w*.9);dot(g,x-3,y-4,w*.78,'#5c847b7a');
      }
      shade(g,0,0,470,470,650,'#a4b78325');
    });
    const pine=plate(128,264,g=>{
      ink(g,'M62 252L58 223L14 222L43 187L23 192L43 144L27 153L53 105L35 111L54 64L46 67L63 12L79 66L74 63L92 103L79 99L100 150L85 143L111 199L98 189L116 229L70 220L67 252Z',vert(g,20,248,'#528984','#173e49','#092c3a'));
      ink(g,'M63 17L46 73L54 65L32 114L54 105L30 149L43 143L21 198L44 185L14 223L52 193L39 205L70 147L49 157L68 103L55 104Z','#83a385');
      ink(g,'M58 40L49 70L59 57L36 116L57 95L45 104L63 63Z M52 136L31 152L49 140L31 181L59 145Z','#cdd594');
      shade(g,50,69,23,139,86,'#f0e4a621');
    });
    for(let i=0;i<74;i++){
      const a=pick(-PI,PI),r=72*sqrt((i+1)/74);
      pineTrees.push({x:r*cos(a),y:r*sin(a),s:pick(11,19),u:pick(1,8)});
    }
    pineTrees.sort((a,b)=>a.y-b.y);
    function shape(points){
      const p=new Path2D();
      points.forEach(a=>p.lineTo(a[0],a[1]));p.closePath();return p;
    }
    // These are legal, adjacent centres of the same hex grid. All three routes
    // reach the ivory stone, but only one cuts through the Wood terrain.
    const routes=[
      [[-84,-145.5],[0,0],[-84,145.5]],
      [[-84,-145.5],[-168,0],[-84,145.5]],
      [[-84,-145.5],[84,-145.5],[168,0],[84,145.5],[-84,145.5]]
    ];
    const colors=['#fff3ac','#c7432a','#147776'];
    return (c,t)=>{
      const lift=ease(t,.012,.325),pitch=ease(t,.319,.55);
      const back=ease(t,.606,.927),drift=sin(PI*back);
      const cx=1096-63*pitch-233*back-52*(1-lift),cy=536-41*pitch-45*back-145*(1-lift)-33*sin(PI*ease(t,0,.387));
      const z=5.42-3.15*lift-.16*pitch-1.11*back;
      const drop=clamp((t-.038)/.148),bounce=clamp((t-.186)/.061);
      const altitude=13*(1-drop*drop)+7*sin(PI*bounce);
      const roll=-.073*(1-pitch),thickness=1+1.15*(1-pitch);
      function space(x,y){
        const u=x*cos(roll)-y*sin(roll),v=x*sin(roll)+y*cos(roll);
        const s=1/(1-v*.00105*pitch);
        return [1096+u*s,536+v*(1-.617*pitch)*s,s];
      }
      function map(X,Y){
        // Invert the title's vanishing plane before changing pitch. Every
        // paint chip, shadow and stone therefore follows its own surface.
        const k=.383/(.383+(Y-536)*.00105);
        const [u,v,s]=space((X-1096)*k,(Y-536)*k/.383);
        return [u,v,s*k];
      }
      function render(g,depth,node){
        if(depth!==.59||back>.9999)return;
        if(pitch===1&&z<1.72)g.drawImage(node,0,0,1600,900);
        g.globalAlpha=ease(z,1,1.72);
        window.PocketScenes.five.board(g,{map,thickness,altitude});
        return true;
      }
      pan(c,cx,cy,z,-57*drift,22*drift,render);
      if(t>.61)return;
      function site(x,y){
        const [u,v,s]=space(x,y);
        return [800+(u-cx)*z,450+(v-cy)*z,s*z];
      }
      if(t<.55){
        const center=site(0,0),edge=Array.from({length:6},(_,i)=>{
          const a=PI*(2*i-1)/6;return site(93*cos(a),93*sin(a));
        });
        c.save();c.clip(shape(edge));c.globalAlpha=1-ease(t,.401,.53);
        const [u,v,s]=center;
        c.drawImage(pines,u-s*110,v-s*110*(1-.58*pitch),s*220,s*220*(1-.58*pitch));c.restore();
      }
      // The grove rises into relief as the angle becomes oblique.
      if(t<.55){
        c.save();
        for(const tree of pineTrees){
          const [u,v,s]=site(tree.x,tree.y);
          const fold=ease(t,.395+.00047*(tree.x+73),.55);
          if(fold>.998)continue;
          shot(c,u,v,tree.s*s,.016*sin(14*t+tree.u));
          c.globalAlpha=1-fold;c.scale(1-.7*fold,1-fold);
          dot(c,.3,.21,.85,'#0d343bd3',1.03-.73*pitch);
          c.drawImage(pine,-.97,-1.5-2.3*pitch,1.94,1.94+2.3*pitch);
          c.restore();
        }
        c.restore();
      }
      const gild=ease(t,.438,.554);
      for(let j=0;j<3;j++){
        const route=routes[j];
        const amount=ease(t,.177+.066*j,.307+.079*j);
        if(amount<=0||gild>=1)continue;
        const point=(s)=>{
          const l=s*(route.length-1),k=Math.min(route.length-2,Math.floor(l)),u=l-k;
          return site(mix(route[k][0],route[k+1][0],u),mix(route[k][1],route[k+1][1],u));
        };
        c.save();c.globalAlpha=1-gild;
        const path=new Path2D();
        const start=point(gild*amount),tip=point(amount);
        path.moveTo(start[0],start[1]);
        for(let i=1;i<route.length-1;i++){
          const u=i/(route.length-1);
          if(u>gild*amount&&u<amount){const p=point(u);path.lineTo(p[0],p[1])}
        }
        path.lineTo(tip[0],tip[1]);
        c.lineCap='round';c.lineJoin='round';
        ink(c,path,j===0?'#194b3e8d':'#ffe8b194',z*7);
        ink(c,path,colors[j],z*3);
        const pulse=(amount-gild*amount)*28*(route.length-1);
        for(let i=0;i<pulse;i+=4){
          const [x,y,s]=point(amount-i/(28*(route.length-1)));
          dot(c,x,y,s*2.8,colors[j],s*2.6*(1-.47*pitch));
        }
        for(let k=1;k<route.length-1;k++){
          const u=k/(route.length-1);
          if(u<amount&&u>gild*amount){
            const [x,y,s]=point(u);
            dot(c,x,y,8*s,colors[j],s*8*(1-.53*pitch));
            dot(c,x,y,4*s,'#fffed9',s*4*(1-.53*pitch));
          }
        }
        aura(c,tip[0],tip[1],20*tip[2],18*tip[2],'#ffdf7d9c');
        c.restore();
      }
      if(bounce>0&&bounce<1){
        const q=site(-dx/2,-dy);
        shot(c,q[0],q[1],q[2]);c.globalAlpha=.76*(1-bounce);
        c.beginPath();c.arc(0,0,36+39*bounce,0,PI*2);
        c.strokeStyle='#ffeeb4';c.lineWidth=2;c.stroke();c.restore();
      }
      air(c,t,'#fce09a',1-ease(t,.46,.607));
    };
  }
  Object.assign(window.PocketIntros||={}, {wonder,court,five});
})();













/* Match moves in the coordinate space of the painted covers (planes/horizons).
   The disk shutter opens onto the same sky as the window on the ridge. */
(() => {
  'use strict';
  const ease=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
  const box=(c,x,y,w,h,tint)=>{c.fillStyle=tint;c.fillRect(x,y,w,h)};
  function plate(w,h,paint,id='vere',depth=.46) {
    const o=document.createElement('canvas');
    o.width=w;o.height=h;
    const c=o.getContext('2d');
    c.save();paint(c);c.restore();
    // Gouache, split nib and dry-edge pass from the real vista renderer.
    // Bake brush fibres in object space, never randomly repaint them on motion.
    window.PocketPrint?.(c,depth,id);
    return o;
  }
  function clipped(c,x,y,w,h,draw){
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();draw();c.restore();
  }
  // Tapered strokes with two speeds and a slight hitch at the turn.
  function hatch(c,x,y,n,len,gap,color,dy=0){
    c.fillStyle=color;
    for(let i=0;i<n;i++){
      const X=x+i*gap+Math.sin(i*7),Y=y+i*dy+Math.cos(i*6.7)*2,
        h=len*(.52+.31*Math.sin(i*3.7)+.15*Math.cos(i));
      c.beginPath();c.moveTo(X,Y);c.lineTo(X+h*.62,Y-h);
      c.quadraticCurveTo(X+h*.36+1.6,Y-h*.41,X,Y);c.fill();
    }
  }

  function nib(c,x,y,X,Y,col,h=2){
    const r=Math.hypot(X-x,Y-y)||1,u=(y-Y)*h/r,v=(X-x)*h/r;
    c.fillStyle=col;c.beginPath();c.moveTo(x,y);
    c.quadraticCurveTo(.61*x+.39*X+u,.61*y+.39*Y+v,X,Y);
    c.lineTo(.46*x+.54*X-u*.4,.46*y+.54*Y-v*.4);c.fill();
  }

  // Every prop lives in the same independent planes as the original cut-outs.
  function stage(c,pan,x,y,z,px,py){
    pan(c,x,y,z,px,py);
    return (d,u,v)=>[
      Math.min(0,Math.max(1600*(1-z),800-(x-d*px)*z))+u*z,
      Math.min(0,Math.max(900*(1-z),450-(y-d*py)*z))+v*z
    ];
  }
  function vere({pan,pick,vert,dot,aura,star,ink,dust}){
    const plum='#523665',ivory='#fff5df',rose='#fa8fa2';
    function heart(c,x,y,s){
      c.save();c.translate(x,y);c.scale(s,s);
      ink(c,'M0 7H-1V5H-3V3H-5V1H-7V-4H-5V-6H-2V-4H2V-6H5V-4H7V1H5V3H3V5H1V7Z','#d95079');
      ink(c,'M-6 0V-4H-4V-5H-2V-3H2V-5H5V0H3V2H0V4H-1V3H-3V1H-4V0Z',rose);
      box(c,-5,-4,2,2,ivory);c.restore();
    }
    // The hole is cut through the floppy itself so the falling HUD can be
    // seen inside the shutter long before the camera crosses its edge.
    const disk=plate(996,996,c=>{
      c.scale(2,2);c.translate(249,249);c.lineJoin='round';
      const silhouette='M-206 -210L178 -211L211 -178L211 206L206 211H-207L-211 206V-205Z';
      c.save();c.translate(-5,11);ink(c,silhouette,'#392e56');c.restore();
      ink(c,silhouette,plum,5);
      ink(c,silhouette,vert(c,-211,209,'#67518c','#a075be','#dfa0c0'));
      ink(c,'M-211 104L-209 -209H177L184 -203L-202 -202Z','#ffc1c3');
      ink(c,'M154 -208L177 -210L211 -177L209 -96L204 -174Z','#cf97d0');
      ink(c,'M-164 -212H152L151 -39L-161 -37Z','#452f60');
      ink(c,'M-160 -208L148 -208V-44H-160Z','#79569a');
      for(let j=0;j<11;j++)box(c,-154+j*8,-173,2,121,'#563977');
      ink(c,'M-163 201V-5Q-163 -18 -150 -18H147Q160 -18 160 -5V201Z','#574076',5);
      ink(c,'M-163 201V-5Q-163 -18 -150 -18H147Q160 -18 160 -5V201Z',vert(c,-20,202,'#ffffeb','#ffd9d3','#efa5b1'));
      box(c,-160,160,318,38,'#d46b8c');
      for(const y of [98,119,140])box(c,-142,y,278,1.5,'#925c85a0');
      ink(c,'M-37 51L-37 27L-24 27L-24 15H-9V27H9V15H24V27H37V51L0 77Z','#d46b8c25');
      ink(c,'M-95 43L-59 41L-90 40ZM50 42L94 39L85 43Z',rose);
      for(const x of [-185,185]){
        box(c,x-10,169,20,25,plum);box(c,x-10,169,20,2,'#3f2e5a');box(c,x-11,194,22,2,ivory);
        dot(c,x,-93,3,plum);dot(c,x,-94,1,'#f3b8b8');
      }
      hatch(c,-156,152,11,19,3,'#ad537449');hatch(c,169,118,8,27,4,'#6e377588');
      hatch(c,-201,-59,9,27,4,'#46375b92');
      ink(c,'M-219 198L-214 123L-213 201L-200 221L-214 219ZM205 -76L214 -148L211 -52Z',plum);
      ink(c,'M-158 -13L104 -17L-132 -15L-156 -7L-159 64Z',ivory);
      dust(c,-205,-208,412,412,'#68398045',500,.7);
      // Same apricot sun rim, violet side wall and pencil tips as the doorway.
      nib(c,-213,198,-211,-201,'#493259',4.8);nib(c,-210,-209,170,-210,'#54335f',5.3);
      nib(c,-199,-204,-193,-59,ivory,3.9);nib(c,157,-204,205,-174,'#ffded0',3.8);
      nib(c,168,201,183,-61,'#793d7980',2.1);
      nib(c,-154,195,109,194,'#ffdeb9',4.1);
      hatch(c,111,158,10,37,4,'#b8447258',-.51);
      box(c,22,-182,79,125,plum);
      box(c,24,-180,75,121,'#ffbdc2');
      c.clearRect(26,-178,71,117);
    });
    const shutter=plate(497,380,c=>{
      c.scale(2,2);
      ink(c,'M8 3H241V158Q241 177 228 177H15Q7 177 7 167Z',plum,5);
      ink(c,'M8 2H241V158Q241 177 228 177H15Q7 177 7 167Z',
        vert(c,0,177,'#fffcdd','#f9c9c2','#ceb2c9','#ffd4c8'));
      ink(c,'M12 1H132L37 173L9 172L9 144L87 7H12M53 174L146 2L171 2L71 172Z','#fff6cd66');
      ink(c,'M8 178L6 6H240L10 11Z',ivory);box(c,27,160,91,1,'#b482a7');
      ink(c,'M150 107L144 68L147 73L167 32L179 35L154 76L161 72Z',plum+'77');
      box(c,134,34,75,121,plum);c.clearRect(136,36,71,117);
      hatch(c,16,167,13,23,4,'#a677958c');hatch(c,205,31,8,20,3,'#e3afb7');
      ink(c,'M214 34L212 160H133L209 157Z',ivory);
      nib(c,16,177,238,179,'#583764',3.3);
      nib(c,7,6,228,7,ivory,3);
      nib(c,132,39,132,139,'#ab6795',3.3);
      hatch(c,119,131,4,21,3,'#9f638a72');
    });
    // 3-D keystones painted like the fallen blocks around the arch. A press
    // changes the face without moving the bevel or the skew of the top edge.
    function stone(c,w,h){
      const face='M0 0L'+(w-2)+' -1 L'+w+' '+(h-2)+'L1 '+h+'Z';
      const wall='M0 0L-9 9V'+(h+14)+'L'+(w-10)+' '+(h+13)+'L'+w+' '+h+'L2 '+h+'Z';
      ink(c,wall,vert(c,0,h+14,'#ffaebc','#d582b6','#7b528e'));
      ink(c,face,vert(c,0,h,'#ffc6c5','#ffe9cf'));
      ink(c,wall,'#4a325a',2);
      ink(c,face,'#4b385c',2.8);
      ink(c,'M6 6L'+(w-8)+' 5 L'+(w-6)+' '+(h-7)+'L7 '+(h-5)+'Z',vert(c,0,h,'#b16dae','#89599d','#604680'));
      nib(c,-5,23,0,h+2,'#ffdab8',2.5);
      nib(c,6,3,w-12,1,'#fff1dc',5.1);
      nib(c,1,h+1,w+3,h-1,'#8e467e',3.5);
      nib(c,w-4,8,w-2,h-14,'#fff2d8',4.2);
      hatch(c,w-54,h+9,10,10,4,'#6d427c93');
    }
    const pieces=[[413,78],[120,112],[336,121]];
    const carved=pieces.slice(0,2).map(([w,h])=>plate((w+32)*2,(h+32)*2,c=>{
      c.scale(2,2);c.translate(16,8);stone(c,w,h);
      if(w>200){
        box(c,76,23,277,32,'#693d74');
        nib(c,74,22,322,24,'#543659',3.7);
        ink(c,'M23 38H55M39 22V54',ivory,7)
      }
    }));
    function step(c,i,w,h,lit){
      c.save();c.translate(-w*.5,-h*.5);
      c.drawImage(carved[i],-16,-8,w+32,h+32);
      if(i===0){
        if(lit){
          box(c,76,22,277*lit,33,'#f96d8c');box(c,76,22,277*lit,6,'#ffb098');
        }
        for(let j=0;j<6;j++)box(c,121+j*47,22,3,33,'#43386297');
      }else{
        // Two pause bars converge to make the playhead at the instant of impact.
        ink(c,'M'+(36+9*lit)+' 29 L'+(51+14*lit)+' '+(29+13*lit)+' V'+(83-14*lit)+' L'+(36+9*lit)+' 83Z',ivory);
        ink(c,'M'+(69-4*lit)+' '+(29+13*lit)+' L'+(84+2*lit)+' '+(29+26*lit)+' V'+(83-28*lit)+' L'+(69-4*lit)+' '+(83-14*lit)+'Z',ivory);
      }
      c.restore();
    }
    // One physical window sash folds flat. The three keys travel along its
    // upper rail until they rest on horizons.js's exact window coordinates.
    function sash(c,f){
      const q=1-f,lip=2*q,top=2*q,base=23+5*q;
      c.save();c.translate(-36.5,0);
      c.beginPath();c.moveTo(0,0);c.lineTo(76,0);c.lineTo(76,base);
      c.lineTo(-lip,base+lip);c.lineTo(-lip,lip);c.closePath();
      c.fillStyle='#89599d';c.fill();
      if(q){
        if(lip>.03){
          ink(c,'M0 0L-2 2V'+base+'L0 '+base+'Z','#ffb4ad');
          ink(c,'M0 0H76V'+base+'H0Z','#482457',lip*.85);
          nib(c,1,1,76,0,'#fff3ce',lip*1.6);
          nib(c,76,0,76,base,'#ffd8cf',lip*1.7);
        }
        const y=base-16*q;
        box(c,2,y,72,15*q,'#ffd8cf');
        for(let j=0;j<3;j++)box(c,7+5*j,y+5*q,3,3*q,plum);
      }
      for(let j=0;j<3;j++){
        c.save();
        c.translate([48,56,68][j]*q+26*j*f,top-.476*j*f);
        const k=.263*q+f;c.scale(k,k);
        box(c,0,0,21,20,j===2?'#f96d8c':'#ffd8cf');
        ink(c,['M5 14H15','M5 5H15V15H5Z','M5 5L16 16M16 5L5 16'][j],j===2?'#ffedde':'#844e8a',2.3);
        c.restore();
      }
      c.restore();
    }
    // An old save surfaces inside the health bar. The three hearts share
    // one little house until its two outer panes detach. The middle heart
    // is still the disk pixel that lands on the pause key a moment later.
    const home=plate(696,396,g=>{
      g.translate(348,198);
      ink(g,'M-318 -166H315V148L303 164H-330V-154Z','#432e619c');
      ink(g,'M-318 -166H315V148H-318Z','#fbdacb',6);
      ink(g,'M-311 -161H311V144H-311Z',vert(g,-170,157,'#5c4082','#c37ea5','#f3aeab'));
      ink(g,'M-314 -163H312V-119H-314Z','#71508a');
      ink(g,'M-311 -161L305 -160L-305 -156L-309 127Z','#fff8d5');
      for(let k=0;k<3;k++){
        const x=190+39*k;
        box(g,x,-156,33,32,k===2?'#f47498':'#ffdacc');
        ink(g,['M197 -132H215','M237 -148H253V-132H237Z','M277 -148L292 -132M277 -132L292 -148'][k],k===2?ivory:plum,3);
      }
      // A tiny disk in the window title, with both label and shutter.
      ink(g,'M-297 -156H-274L-266 -148V-126H-297Z',ivory);
      box(g,-292,-156,17,11,plum);box(g,-290,-138,18,11,plum);
      box(g,-290,-136,18,5,rose);
      for(const [u,v,j] of [[-265,-76,6],[-207,-30,3],[237,-59,5],[65,-82,3],[182,12,3],[-64,-80,3]])star(g,u,v,j,ivory);
      ink(g,'M-310 68L-247 46L-237 52L-207 31L-156 85L61 78L245 30L307 68V140H-310Z','#775994');
      ink(g,'M-310 115L-246 68L-171 113L109 98L223 66L309 97V141H-310Z',plum);
      ink(g,'M-151 93V-3L0 -84L155 -4V91Z','#442f6c');
      ink(g,'M-152 89V1L0 -79L153 1V90Z','#76497a');
      ink(g,'M-113 -16V-71H-86V-23M-183 11L-175 -4H-156V-15H-136V-26H-116V-37H-96V-48H-76V-59H-56V-70H-36V-81H-16V-92H16V-81H36V-70H56V-59H76V-48H96V-37H116V-26H136V-15H156V-4H175V11L0 -74Z','#ffcb95');
      ink(g,'M-171 12L1 -74L175 12L149 3L0 -61L-149 8Z',plum);
      for(const x of [-92,0,92]){
        box(g,x-33,-5,66,91,'#452f62');
        box(g,x-29,0,58,82,'#c0788a');
        box(g,x-24,3,49,75,'#f7ad8f');
        aura(g,x,44,60,67,'#ffe29aae');
      }
      box(g,-169,85,338,6,ivory);box(g,-181,92,365,10,'#593965');
      box(g,-310,133,618,7,'#775184');
      hatch(g,216,117,20,18,4,'#2a1d5236');
      nib(g,-314,-119,310,-120,'#553570',3);dust(g,-313,-153,619,295,'#48285461',490,1.3);
    });
    function memory(c,cx,cy,t){
      const show=ease(t,.391,.403),rip=ease(t,.419,.448);
      if(!show||rip===1)return;
      c.save();
      c.translate(cx,cy-42*show);
      const open=.14+.86*show;
      c.scale(open,open);
      const tear=Math.sin(Math.PI*ease(t,.416,.439));
      for(const j of [-1,1,0]){
        c.save();
        const drop=j===0?ease(t,.425,.442):rip;
        c.globalAlpha=show*(1-ease(drop,.56,1));
        c.translate(j*drop*365,drop*drop*(j===1?-260:300));
        c.rotate(j*drop*.52);
        // Separate panes fracture on the same pixel grid as the health bar.
        const x0=j<0?-348:j>0?46:-46,w=j?302:92;
        const shear=j*tear*16;
        c.drawImage(home,x0+348,0,w,396,x0+shear,-198,w,396);
        if(j){
          const d=j*92+shear;
          aura(c,d,40,49,48,'#fffbdd83');
          heart(c,d,40+Math.sin(300*t+j)*2,3.2);
        }
        c.restore();
      }
      if(tear>.01)for(let j=0;j<15;j++){
        const side=j%2?1:-1;
        const u=side*(46+tear*13+368*rip*((j%3)+1)/3);
        const y=(j*47)%290-136;
        c.globalAlpha=tear*.87;
        box(c,u,y,side*(12+j%6*13),j%4+2,j%3?ivory:'#922266');
        box(c,u+side*33,y+14,6,6,'#fff9d6');
      }
      c.restore();
    }
    // The pixel printed on the label is the player. Follow it in one
    // coordinate system all the way from the shutter to the actual moon.
    const jumps=[[.273,568,126],[.391,687,222],[.496,830,163],[.595,957,150],[.716,1163,314]];
    const clamp=u=>Math.max(0,Math.min(1,u));
    return (c,t)=>{
      const turn=ease(t,-.027,.224),click=ease(t,.105,.161),dive=ease(t,.165,.314);
      const fly=ease(t,.238,.746),down=ease(t,.267,.388),up=ease(t,.374,.494),
        moon=ease(t,.567,.735),wide=ease(t,.683,.889);
      const z=1+(3.58-.71*fly)*(1-wide),x=568+575*fly,y=126+62*down-54*up+168*moon;
      const px=50*Math.sin(fly*Math.PI)*(1-wide),py=-14*Math.sin(fly*Math.PI)*(1-wide);
      const project=stage(c,pan,x+(800-x)*wide,y+(450-y)*wide,z,px,py);
      if(t>=.811)return;
      if(t<.747){
        c.save();c.translate(...project(.46,1194,207));c.scale(z,z);c.transform(1,-.174,0,1,0,0);
        box(c,-1,-2,76,23,'#89599d');c.restore();
      }
      for(let i=2;i>=0;i--){
        const [w,h]=pieces[i],[beat,X,Y]=jumps[i+1];
        const u=clamp(1+(t-beat+.043)/.137),hit=ease(t,beat,beat+.031);
        const fall=i===2?0:clamp((t-beat-.018)/.143);
        if(!u||fall===1)continue;
        const bounce=8*Math.sin(Math.PI*clamp((t-beat+.043)/.043));
        const compress=3.4*Math.sin(Math.PI*clamp((t-beat)/.025));
        const a=(1-u)*[.73,-1.24,.59][i]-fall*fall;
        const [cx,cy]=project(.46,X+27*(1-u),Y+7+compress-bounce-285*(1-u*u)+279*fall*fall);
        if(i===2){
          const f=ease(t,.626,.747);
          if(f<1){
            const [ex,ey]=project(.46,1230.5,207-.174*36.5);
            c.save();c.translate(cx+f*(ex-cx),cy+f*(ey-cy)-39*z*Math.sin(f*Math.PI));
            c.rotate(a*(1-f));c.transform(z,-.174*z*f,0,z,0,0);
            sash(c,f);c.restore();
          }
          continue;
        }
        const scale=.231*z;
        c.save();c.translate(cx,cy);c.rotate(a);c.scale(scale,scale);c.translate(0,h*.5);
        step(c,i,w,h,hit);c.restore();
        if(hit>0&&hit<1)for(let j=0;j<8;j++){
          const [p,q]=project(.46,X,Y+7),side=Math.cos(j*2.4);
          star(c,p+side*z*(4+hit*18),q-z*Math.sin(hit*2.56)*(3+j*1.67),7*(1-hit),ivory);
        }
      }
      if(t<.317){
        const s=1.14+.73*turn+24.5*dive**4;
        c.save();c.translate(800,450);c.rotate(-.39+.48*turn-.09*dive);c.scale(s,s);
        c.translate(-61.5*turn,119.5*turn);
        c.drawImage(disk,-249,-249,498,498);
        if(click<1){
          clipped(c,24,-180,76,121,()=>{
            const y=-49-139*click;
            box(c,21,-194,86,139-139*click,'#443361');
            c.save();c.translate(0,y+59);
            for(let r=129;r<199;r+=5){
              c.beginPath();c.arc(0,0,r,-1.57,-.24);c.strokeStyle=r%2?'#6b5384':'#ae779a';c.lineWidth=r%2?1:.44;c.stroke();
            }
            c.restore();
            box(c,21,y-6,86,5,'#362d58');
          });
        }
        c.drawImage(shutter,-91-19*click,-214,248.5,190);
        // The damaged label sheds strips of its own ink before the dive.
        const fault=Math.sin(Math.PI*ease(t,.117,.251));
        if(fault>0){
          for(let j=0;j<11;j++){
            const b=(j*71)%197,dx=(j%2?1:-1)*fault*(13+9*Math.cos(t*172+j));
            const x=(j*73)%226-137;
            box(c,x,b,96,2+j%4,j%3?'#883665':'#fffcdd');
            c.drawImage(disk,(x+249)*2,(b+249)*2,192,(j%4+2)*2,x+dx,b,96,j%4+2);
          }
        }

        c.restore();
      }
      if(t<.273){
        const jump=ease(t,.096,.218),f=1-jump;
        const size=1.14+.73*turn;
        const [a,b]=project(.46,568,126),catchUp=ease(t,.218,.273);
        c.save();c.translate(800+(a-800)*catchUp,450+(b-450)*catchUp);c.rotate(-.39+.48*turn-.09*dive);
        c.translate((jump-turn)*61.5*size-47*Math.sin(jump*Math.PI),
          (40*f-119.5*(jump-turn))*size-83*Math.sin(jump*Math.PI));
        const scale=(5.2+.55*Math.sin(t*70))*size*f+z*jump;
        aura(c,0,0,scale*15,scale*15,'#fffbdd6b');
        heart(c,0,0,scale);c.restore();
      }else{
        let i=0;while(i<3&&t>jumps[i+1][0])i++;
        const [start,X,Y]=jumps[i],[end,U,V]=jumps[i+1],u=clamp((t-start)/(end-start));
        const pos=v=>project(.46,X+(U-X)*v,Y+(V-Y)*v-4*v*(1-v)*[55,61,55,65][i]);
        const [cx,cy]=pos(u),fade=1-ease(t,.716,.762);
        if(fade){
          memory(c,cx,cy,t);
          for(let k=1;k<=5;k++){
            if(t>.391&&t<.448)continue;
            const v=u-k*.036;
            if(v<0)continue;
            const [a,b]=pos(v);
            star(c,a,b,(6-k)*2.6*fade,ivory);
          }
          const squash=i?Math.max(0,1-u*6)+.6*Math.sin((1-fade)*Math.PI):0;
          c.save();c.translate(cx,cy);c.scale(1+.21*squash,1-.21*squash);
          aura(c,0,0,z*20,z*21,'#fff7c8b4');heart(c,0,0,z*fade);c.restore();
        }
        const light=Math.sin(Math.PI*ease(t,.716,.806));
        if(light>0){
          const [a,b]=project(.46,1163,314);
          aura(c,a,b,z*57*light,z*58*light,'#ffffe7d0');star(c,a,b,68*light,ivory);
        }
      }
    };
  }
  Object.assign(window.PocketIntros,{vere});
})();

/* One Inch Away — print the scenery once, carry the brushwork with each
   moving object. All drawing coordinates use the same 1280 × 720 sheet
   as the collision surface. The collision line is the sunlit grass edge. */
window.PolePaint = state => {
  'use strict';
  const {c,place,path,grad,oval,box,T,cream,portable,touchMode,stageNames,reduce,clamp}=state;
  const navy='#172f49',gold='#fff5ac',red='#ea4c38',blue='#225ba5';
  const {sin,cos,PI}=Math;
  const paper = (w,h,paint,depth=.72) => {
    const sheet=document.createElement('canvas');
    const scale=w>660?1.2:1.55;
    sheet.width=Math.round(w*scale);sheet.height=Math.round(h*scale);
    const g=sheet.getContext('2d');
    let seed=w*2047+h;
    const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const p=(color,d,line,size=1.5)=>{
      const shape=new Path2D(d);
      if(color){g.fillStyle=color;g.fill(shape)}
      if(line){g.strokeStyle=line;g.lineWidth=size;g.stroke(shape)}
    };
    const stroke=(ink,d,wt)=>p(null,d,ink,wt);
    const wash=(a,b,...inks)=>{
      const gradient=g.createLinearGradient(0,a,0,b);
      inks.forEach((ink,j)=>gradient.addColorStop(j/(inks.length-1),ink));return gradient
    };
    const fleck=(x,y,rx,ry,ink,angle=0)=>{
      g.beginPath();g.ellipse(x,y,rx,ry,angle,0,2*PI);g.fillStyle=ink;g.fill()
    };
    const hatch=(x,y,n,d,col,step=3)=>{
      for(let j=0;j<n;j++){
        const a=x+j*step+r()*1.5,b=y+r()*5,h=d*(.25+r());
        p(col,'M'+a+' '+b+'l'+h*.44+' '+(-h)+' -'+(h*.44-1.9)+' '+h+'Z')
      }
    };
    const grass=(x,y,h,ink,lit)=>{
      const lean=h*(r()*.7-.25);
      p(ink,'M'+x+' '+y+'q-1 '+(-h*.44)+' '+(lean-5)+' '+(-h*.76)+'l'+(5-lean)+' '+h*.31+'q1 '+(-h*.35)+' -1 '+(-h*.72)+'q4 4 4 '+h*.77+'l'+(lean+7)+' '+(-h*.38)+' -5 '+h*.85+'Z');
      if(lit)stroke(lit,'M'+x+' '+y+'l2 '+(-h*.6),1.1)
    };
    const daisy=(x,y,h,sz,light)=>{
      g.save();g.translate(x,y);g.rotate((r()-.25)*.4);
      stroke('#142f40','M0 2Q-4 -4 0 '+(-h),1.9);
      p('#71a541','M-2 -4Q-2 -14 9 -15Q6 -10 -2 -4M-1 -8Q-10 -9 -9 -19Q-1 -17 -1 -8',navy,1.1);
      g.translate(0,-h);g.scale(sz,sz);
      for(let j=0;j<5;j++){
        g.rotate(PI*.4);
        p(light,'M0 0Q-8 -9 -3 -12Q2 -15 3 -8L2 0Z',navy,1.6)
      }
      fleck(0,0,3.8,3.5,'#ffab32');g.restore()
    };
    g.save();g.scale(sheet.width/w,sheet.height/h);g.lineJoin='round';g.lineCap='round';
    paint({g,r,p,stroke,wash,fleck,hatch,grass,daisy});g.restore();
    window.PocketPrint?.(g,depth,'magnets');
    return (x=0,y=0)=>c.drawImage(sheet,x,y,w,h)
  };
  const terrain=new WeakMap();
  function ledge(f){
    const bank=f.kind==='bank';
    if(!terrain.has(f)){
      const w=f.w,h=bank?Math.max(720-f.y+12,f.h):f.h;
      terrain.set(f,paper(w+32,h+69,({g,r,p,stroke,wash,hatch,fleck,grass,daisy})=>{
        g.translate(16,48);
        const stone=bank?'M0 7L'+w+' 2V'+h+'H0Z':
          'M1 4H'+w+'l-4 18 -9 2 -6 '+(h*.49)+' -19 -2 -8 '+(h*.21)+'L'+(w*.57)+' '+(h+4)+' 25 '+(h*.88)+' 21 '+(h*.66)+' 13 '+(h*.63)+' 11 24 2 20Z';
        p(wash(0,h,'#356374','#214561','#122c4b','#0e223a'),stone,navy,1.2);
        g.save();g.clip(new Path2D(stone));
        for(let x=-40;x<w;x+=24+r()*64){
          const a=r()*41+8,b=h*(.35+r()*.86);
          p(r()<.6?'#70a0a534':'#0a264877','M'+x+' 10l'+a+' 2 -9 24 3 3 -'+(a*.8)+' '+(b*.77)+' 3 -31 -6 11Z');
          if(r()>.35)hatch(x,Math.min(h-6,b),5,18,'#86b3b041')
        }
        p('#0b29496e','M0 9H'+w+'V23L'+(w*.71)+' 35l6 8 -56 -3L12 46Z');
        if(!bank){
          p('#0d223f7b','M4 10L24 38 '+(w*.81)+' '+(h*.89)+' 42 '+h+' 8 43Z');
          stroke('#769792','M11 24L24 21M26 32L36 45 39 44M'+(w-11)+' 28l-4 5 -6 11',1.4)
        }
        g.restore();
        // Two uneven lobes of foreground grass, with the floor kept flat
        // between them so the players' feet and switches always meet it.
        const rim=bank?Math.min(h*.65,96):Math.min(h*.44,29);
        let line='M-1 0L'+w+' -1l-1 12 -7 1 -5 10 -7 -5';
        for(let x=w-26;x>9;x-=8+r()*26){
          const y=7+rim*((.46+.31*sin(x*.013+1)+.14*cos(x*.061))*(bank?.89:.58)+r()*.16);
          line+='L'+x+' '+y+'l-4 '+(r()*9-3)
        }
        line+='L7 14 1 16Z';
        p(wash(-5,rim*.95+12,'#e3e944','#8abc35','#34803c','#1e584b','#194057'),line);
        for(let j=0;j<w*.35;j++){
          const x=r()*w,y=r()*(bank?16:9);
          fleck(x,y,1+r()*6,.4+r()*.9,r()<.45?'#dbdd4794':'#185d475e',-r()*.28)
        }
        for(let x=3;x<w-3;x+=1.8+r()*4.3){
          const h=1+r()*r()*11;
          grass(x,3+r()*4,h,r()<.55?'#7aa427':'#b7d239',r()>.74?'#f9f694':null);
          if(r()>.79)fleck(x,2-h,1+r()*2,1.2,['#f58a33','#ffe886','#fffed2','#ff786a'][Math.floor(4*r())],-r()*.5)
        }
        for(let x=7;x<w-14;x+=33+r()*40){
          p('#fff995ba','M'+x+' -1l'+(r()*26+7)+' 2 -17 1Z')
        }
        if(bank){
          for(let i=0;i<w/30;i++)hatch(r()*w,25+r()*24,4+r()*4,14,'#d8ee6540');
          for(let i=0;i<w/3;i++){
            const x=r()*w,y=h-5-44*(.54+.45*cos(x*.009+1))-r()*27;
            grass(x,y,11+r()*29,'#102a42a8',r()>.89?'#33817d65':null)
          }
          const ridge='M0 '+h+'V'+(h-70)+'Q'+(w*.26)+' '+(h-8)+' '+(w*.62)+' '+(h-33)+'T'+w+' '+(h-84)+'V'+h+'Z';
          p(wash(h-96,h,'#19434772','#091f37'),ridge);
          if(w>300)for(let j=0;j<6;j++){
            let x=j<3?w*.12+j*13:w*.94-(j-3)*13;
            daisy(x,h-30,26+r()*28,.35+r()*.44,j%3?'#fff3ca':'#ffa927')
          }
        }else{
          for(let j=0;j<4;j++)hatch(16+j*w*.195,28+r()*10,5,12,'#a6c7566c')
        }
      }))
    }
    terrain.get(f)(f.x-16,f.y-48)
  }

  const mill=paper(195,240,({g,p,stroke,r,hatch,fleck,grass,daisy})=>{
    g.translate(90,230);
    p('#fff1c9','M-67 0L-43-143 42-142 64 1Z','#603c4d',2);
    p('#d78963','M6-137L42-144 65 0 34 0 27-24 34-18 25-46 30-43Z');
    p('#8a514a','M-54-132L-23-211 -18-216 2-219 20-210 55-133Z',navy,2);
    p('#e44330','M-54-136Q-28-202-13-214L3-216 21-149 -10-153 -5-150Z');
    p('#ffab4d','M-47-146L-18-203 -12-205 -28-162Z');
    p(navy,'M-58-129L-57-138 55-139 58-127 32-121 -12-125Z');
    stroke(gold,'M-49-136L27-138M-62-4L-47-121M-36-76L-12-78',2);
    for(let j=0;j<25;j++){const x=r()*77-40,y=-r()*110;p('#aa634444','M'+x+' '+y+'l8 -1 1 3 -9 1Z')}
    p('#326379','M-22 0V-37Q-21-61 4-57Q15-55 15-36L17 0Z',navy,2.5);
    p('#1f3f57','M-21 0V-41Q-17-56 5-56Q-18-46-11 0Z');
    p('#244b63','M-17-99L5-100 8-78 -18-76Z',navy);
    stroke('#ffd979','M-7-99V-77M-18-88H5M-42-134L-7-135',1.5);
    hatch(37,-23,6,22,'#7a474276');
    for(let j=0;j<42;j++)grass(-80+j*4,1,5+r()*25,j%3?'#436d38':'#799636');
    for(let j=0;j<3;j++)daisy(-62+54*j,-1,36-j*4,.62,'#fff9ce')
  });
  const sail=paper(64,132,({p,stroke,hatch})=>{
    p('#fff4cd','M12 124L8 8 48 5 41 81 17 82 17 126Z','#383849',2);
    p('#e6553e','M9 9L47 5 46 20 11 25ZM11 34L46 30 45 36 12 40Z');
    p('#ddb587','M17 81L41 38 41 80Z');
    stroke('#8d6654','M18 9L15 81M12 51L42 50M12 67L42 64M31 8L29 79',1.3);
    hatch(17,77,6,10,'#89544980')
  });
  function windmill(x,y){
    place(x,y,()=>{
      mill(-90,-230);
      for(let j=0;j<4;j++)place(0,-145,()=>sail(-14,-125),1,(reduce?.66:state.t*.37)+j*PI/2);
      oval(0,-145,13,13,navy);oval(-1,-146,9,9,'#ec7437');oval(-3,-149,5,4,gold)
    },.86)
  }

  // The two little pennants that mark the ravine on the title screen
  // meet again above the stone arch. Its lock is the same brass as the key.
  const arch=paper(266,245,({g,p,stroke,wash,r,hatch,grass,daisy})=>{
    g.translate(131,234);
    const stone='M-82 0L-82-55 -78-60 -80-94Q-81-159-15-169L9-170Q75-166 80-101L85-19 83-1H54L53-95C49-155-51-155-54-92L-54 0Z';
    p(wash(-171,-4,'#ffe7a1','#dfbd8a','#839495','#506e74'),stone,navy,3);
    p('#435c69','M-64 0L-65-89Q-67-127-27-141Q-58-117-54-80V0ZM55-124Q68-102 69-76L72-2H55L53-95 46-126Z');
    p('#fff8c9','M-84-88L-81-112Q-68-163-15-166L-22-159Q-54-146-65-129ZM-80-43L-78-87 -72-79Z');
    for(let i=-2;i<2;i++){
      const y=-11+i*22;
      stroke(navy,'M-81 '+(y-36)+'l19 '+(i%2?-2:2)+' 5 -3M58 '+(y-37)+'l22 -1',1.6);
      if(i<0)hatch(-77,y-39,4,12,'#4b556666')
    }
    for(let j=-4;j<=4;j++){
      g.save();g.translate(0,-92);g.rotate(j*PI/8);
      stroke('#383e51','M2-79L0-62 -5-53',1.6);stroke('#fff9cc','M0-79L-2-67',1.6);
      hatch(2,-63,3,10,'#40536070',2);g.restore()
    }
    p('#325974','M-25-174L-13-144 -3-135 13-143 24-174Z',navy,2);
    p('#faab31','M-14-169L0-183 15-169 1-144Z',navy,2);
    p(gold,'M-12-170L0-180 -2-163 -9-162Z');
    for(let s of [-1,1]){
      g.save();g.scale(s,1);
      p('#446172','M49-7L47-21 84-23 88-9 94-6 94 2 45 2Z',navy,2);
      p('#f1ca7a','M45-20L46-25 85-26 86-21ZM40-2L43-8 94-8 97-2Z',navy);
      g.save();g.translate(52,-147);g.rotate(.14);
      stroke(navy,'M1 10L0-68',3.1);stroke('#fff1a4','M-1-68V-30',1.2);
      p(s<0?red:blue,'M1-65Q28-64 58-47L39-48 48-39Q22-49 1-42Z',navy,2.5);
      p(cream,'M6-60L18-53 6-48Z');g.restore();
      for(let j=0;j<34;j++){
        const x=65+r()*47,y=(x>80?0:-29)+r()*8;
        grass(x,y,6+r()*((114-x)*.52+4),j%2?'#436b38':'#82a23c')
      }
      for(let j=0;j<3;j++)daisy(78+j*10,-7,24+r()*22,.33+r()*.26,j%2?'#ff9473':cream);
      g.restore()
    }
    stroke('#324d38','M-27-151Q-83-158-65-74Q-46-56-66-43',2);
    for(let j=0;j<17;j++){
      const x=j<9?-69+Math.pow(8-j,2)*.68:-66,y=-155+j*5.5;
      g.save();g.translate(x,y);g.rotate((j%2?-.9:1)+r()*.43);
      p(j%3?'#81aa37':'#38683a','M0 0Q-9 8 0 17Q7 10 0 0',navy,1);g.restore()
    }
  });
  const door='M-59 1L-58-90C-57-158 54-160 58-96L60 1Z';
  const closed=paper(136,161,({g,p,stroke,fleck,wash,hatch})=>{
    g.translate(68,154);
    p(wash(-116,0,'#142b42','#375b70','#1d374a'),door);
    g.save();g.clip(new Path2D(door));
    for(let i=-3;i<=3;i++){
      stroke('#12283e','M'+(i*17)+' 0l1 -145',i?2:4);
      hatch(i*17+2,-37+14*sin(i*4),3,10,'#a9c29442')
    }
    for(let y of [-96,-27]){
      p('#263446','M-56 '+y+'l39 2 6 4 -8 4 -40 -2ZM56 '+y+'l-39 2 -6 4 8 4 40 -2Z',navy);
      for(let x of [-46,-23,23,46])fleck(x,y+5,2,2,'#c79654')
    }
    g.restore();
    p('#d3892c','M-15-80V-87C-16-114 16-112 16-87L15-80H7V-88Q-1-105-8-88L-7-80Z',navy,2.5);
    p('#f1a331','M-23-84L19-84 23-81 22-57 1-46 -21-57Z',navy,3);
    p('#ffe076','M-22-83L21-83 -19-58Z');
    stroke('#fff7ad','M-18-79L9-80M-16-78L-16-64',2);
    fleck(0,-70,6,6,navy);p(navy,'M-2-68L-5-56H5L2-68Z')
  });
  function gate(x,y){
    place(x,y,()=>{
      if(!state.open)closed(-68,-154);
      else{
        path(door,grad(-142,0,'#57c8c6','#cbffed','#fff8ac','#fff2cd'));
        path('M-42 -3L-22-95 -27 -17 12 -119 -6 -13 35 -94 12-6Z','#fffcc18a');
        for(let j=0;j<14;j++){
          const y=-(j*17+(reduce?0:state.t)*36)%104;
          oval(41*sin(j*4),y,1+j%3,2+j%3,cream)
        }
      }
      arch(-131,-234);
      if(state.open)shine(0,-49,96,'#fff69360')
    },state.scene===5?.78:1)
  }
  function shine(x,y,r,lit){
    const halo=c.createRadialGradient(x,y,0,x,y,r);
    halo.addColorStop(0,lit);halo.addColorStop(1,'#ffe28000');
    oval(x,y,r,r,halo)
  }
  const brass=paper(86,92,({g,p,stroke,fleck,hatch})=>{
    g.translate(42,45);
    p('#d58222','M-11-5Q-27-25-8-35L1-39 15-34Q31-19 8-4L7 11 21 12 22 21 15 21 15 28 21 28 21 36 -5 36 -5 -3Z',navy,3);
    p('#ffda46','M-14-15Q-21-29 1-37L14-31 18-23Q4-34-5-7L-3-3 -1-2 1 32 -4 32 -5-6Z');
    p('#ffcd30','M-4-4H5V14H19V19H5V28H14L14 33H-3Z');
    p('#233e57','M-9-21L-3-30 5-30 11-22 5-13 -3-13Z',navy,1.5);
    p('#fc8f35','M-6-24L0-29 6-21 0-14Z');p(cream,'M-17-23Q-15-34 2-36L-9-30ZM-4-2L-1-4 -2 29 -4 13Z');
    stroke(cream,'M9-33L14-28M10 14H18M8 30H16',2);hatch(1,31,3,5,'#bf6924')
  });
  const glint=()=>path('M-1-12L3-3 10 0 2 2 -1 11 -3 3 -10 0 -3-2Z','#fffdd4','#bb692e',.9);
  function key(x,y,s){
    shine(x,y,53,'#fff59ebe');
    place(x,y,()=>brass(-42,-45),s*.82,.71);
    for(let j=0;j<3;j++){
      const phase=(reduce?0:state.t*1.9)+j*3.4;
      place(x+39*cos(j*2.1-1.4),y+28*sin(j*2.1-1.4),glint,.54+.31*sin(phase))
    }
  }
  const track=(x,y,dx,dy)=>{
    const d='M'+x+' '+y+'l'+dx+' '+dy;
    path(d,null,'#214659ae',4);path(d,null,'#ffeba3a1',1.4)
  };
  const skiff=paper(218,63,({g,p,stroke,hatch,fleck})=>{
    g.translate(10,8);
    p('#b84732','M-6 3L185 0 182 16 154 39 43 38 7 26Z',navy,3);
    p('#f39036','M1 3L180 1 169 23 116 31 25 27Z');
    p('#ffe893','M-7-2L185-3 188 5 -8 6Z',navy,2.3);
    for(let i=0;i<6;i++){hatch(i*30+2,22,3,14,'#bf5026');fleck(16+i*30,4,2,2,navy)}
    stroke('#fff2cd','M7 9L167 9M27 24L76 27M130 26L156 23',2);
    for(let i=0;i<3;i++)stroke(navy,'M'+(68+i*18)+' 22l6-7 6 7',3)
  });
  function lift(f){
    if(state.scene===3){
      for(const x of [f.x+21,f.x+f.w-21]){
        track(x,380,0,234);oval(x,380,5,5,navy);oval(x-1,379,3,3,gold)
      }
    }else{
      track(318,554,646,0);
      for(let i=0;i<7;i++)oval(365+i*92,554,3,3,gold)
    }
    place(f.x,f.y,()=>{c.scale(f.w/180,1);skiff(-10,-8)})
  }
  function plate(x,y,on){
    place(x,y,()=>{
      path('M-52 0L-46-9H48L53 0Z','#455d67',navy,2.3);
      path('M-43-3L-39-18H38L42-3Z',on?'#add950':'#ff8250',navy,2.5);
      path('M-37-14L36-14',null,'#ffe79d',2);
      if(!on&&!state.open)place(0,-47+sin(state.t*2)*3,()=>{
        path('M-14-6L0 3 15-6 0 10Z',cream,navy,2.6)
      })
    },1,on?.02:0)
  }
  const jewel=(x,y,tint,done,i)=>{
    place(x,y,()=>{
      shine(0,0,44,'#fff4a8af');
      path('M-23-1L-3-25 4-24 22-1 21 4 0 23 -22 3Z',done?'#f6b62e':tint,navy,2.4);
      path('M-18-1L-1-20 15-1 -1 16Z',null,'#fffbd1',1.4);
      path('M-19-3L-2-21 -6-9Z M2 18L17 1 19 2Z','#fff6ab');
      if(done)path('M-8 0L-2 6 9-8',null,navy,3.5);
      else state.text(i?'2':'1',0,0,18,cream)
    })
  };
  function beacon(x,y,i,done){
    const tint=i?blue:'#ba352f';
    if(state.scene){
      place(x,y,()=>{
        path('M-8 0L-4-48 6-48 10 0Z','#cb8140',navy,2.2);
        path('M-14-41V-56L1-66 14-55V-41Z','#ffc963',navy,2);
        path('M-4-6L-3-33',null,'#ffdf6a',2)
      })
    }
    jewel(x,y-(state.scene?59:47)+(done||reduce?0:sin(state.t*3)*4),tint,done,i)
  }

  // Two passes of enamel and a cold tin cap, matched to the title lettering.
  const poles=[['#b32941','#fc5040','#ff9953'],['#19327d','#2862ec','#73cfff'],['#ce5e29','#ffca33','#ffec69']].map(([shadow,base,shine])=>
    paper(84,80,({g,p,stroke,hatch})=>{
      g.translate(41,40);
      p(shadow,'M25-27L31-21V-8L-3-7C-17-7-18 11-2 11H24L31 17 30 31H-5C-43 31-48-25-7-27Z',navy,3);
      p(base,'M24-28L-5-29C-45-29-44 25-5 25L24 26V11H-4C-21 11-20-13-4-13H24Z',navy,3);
      p(shine,'M-29-6Q-26-27-2-26L7-25 -6-23Q-17-23-27-8L-21-13ZM-17 5L-10 10 -1 13 -12 13Z');
      p(shadow,'M-30-1Q-20 20-5 19H14V23H-4Q-24 22-30-1M-16-7L-11-15 9-17 10-14 -9-12Z');
      for(const dy of [0,39]){
        g.save();g.translate(0,dy);
        p('#aec7df','M9-26L24-28 31-21 31-8 14-7 9-13Z',navy,2);
        p('#fffcda','M8-28L24-28V-13L9-12Z',navy,2);
        stroke('#7096b3','M25-13L30-9M27-18L28-11',1.6);
        g.restore()
      }
      hatch(-18,20,4,4,shadow);stroke(cream,'M-26-14L-19-21M-14-23L-7-24M-29-8L-30-4M-7 14H2',2.5)
    }));
  function player(o,i){
    const u=state.t;
    if(o.floor)oval(o.x+4,o.y+2,30,5,'#11264c80');
    place(o.x,o.y-26,()=>{
      const k=o.squash/.14;
      c.scale((1+.18*k)*o.face,1-.19*k);
      c.rotate(clamp(o.vy*.00031,-.31,.25)-.11+(!reduce?.04*sin(u*2.8+i):0));
      const lift=o.floor&&!reduce?1+Math.abs(sin(o.step))*3:0;
      poles[i](-41,-40+4*k-lift);
      if(!state.open||!o.floor)path('M20 -1L28-5 25-1 38-4 25 4 26 0Z',gold,navy,1.4)
    },.92);
    if(!touchMode()&&u<6&&state.scene===0&&o.floor&&o.x<425){
      place(o.x,o.y-84,()=>{
        c.globalAlpha=clamp((6-u)*1.6,0,1);
        const rgb=i?blue:'#ac3331';
        path('M-45-15L43-14 40 0 45 13 6 14 0 21 -6 14 -46 13 -39 2Z',rgb,cream,1.6);
        state.text(i?'←  ↑  →':'A  W  D',0,0,17,cream)
      })
    }
  }
  const force=(a,b,strength)=>{
    place((a.x+b.x)*.5,(a.y+b.y)*.5-24,()=>{
      c.globalAlpha=strength;
      for(let s of [-1,1]){
        const k=(state.t*3)%1;
        c.save();c.scale(s,1);c.translate(k*7,0);
        path('M7 -22Q-.5 1 8 22Q-6 1 7-22Z',s===-1?gold:cream,navy,1.3);
        c.restore()
      }
      path('M0-13L-5 3H0L-1 12 6-3H1Z',gold,navy,1.3)
    },1,Math.atan2(a.y-b.y,a.x-b.x))
  };
  function charge(x,y,active){
    if(active)for(let j=0;j<36;j++){
      const a=x+60*sin(j*3.1),b=y-(j*27+state.t*180)%270;
      path('M'+a+' '+b+'q3 -17 0-29 l4 20Z',j%2?'#a2fff4b2':'#ffe4a5a2')
    }
    shine(x,y-347,53,'#fde494b0');
    place(x,y-347+3*sin(state.t*2),()=>poles[2](-41,-40),.85,1.72)
  }
  const skies=[
    null,['#309ebe15','#ffcd8a10','#8adebe44'],['#31698855','#9de7fc1c','#887eb227'],
    ['#9d567989','#ffd0822b','#db523a45'],['#473e8fc0','#f885776f','#ffac406b'],
    ['#181855ee','#564685d3','#e56a528c'],['#101944','#1c387af6','#1c7176ae']
  ];
  function sky(){
    const j=state.scene,t=reduce?0:state.t;
    if(j){
      box(0,0,1280,720,grad(0,650,...skies[j]));
      if(j>=3){
        shine(288,239,186,'#fff0c673');
        oval(288,239,37,37,j>4?'#fff9df':'#ffecb0')
      }
      if(j<5)for(let i=0;i<5;i++)place(835-i*30+53*sin(t*.13),196+sin(i*4)*23,()=>{
        const h=-5+sin(i+t*2.2)*4;
        path('M-12 '+h+'Q-4 -4 0 0Q5 -4 13 '+h+'Q5 -2 0 3Q-5-2-12 '+h+'Z','#253e57')
      },.46+i*.135);
      else for(let i=0;i<78;i++)oval(i*317%1280,14+i*53%335,1.05+sin(i+t)*.7,1.2,cream);
      if(j===6){
        const glow=grad(0,238,'#69f7e000','#72ead937','#7acbef00');
        for(let i=0;i<185;i++){
          const x=i*7, y=131+sin(i*.033+t*.38)*32+cos(i*.06)*33;
          path('M'+x+' '+y+'l26 -160 3 4 -14 153 -16 35Z',glow)
        }
      }
    }
    // Continue the lake below the meadow where an open gap exposes the water.
    if(j===1||j===4){
      box(305,504,680,216,grad(504,715,'#6fb4c100','#5898b2','#275477','#183957'));
      for(let k=0;k<45;k++){
        const x=314+k*117%629,y=552+k*19%152;
        oval(x,y,5+4*sin(k+t),.9,k%4?'#b2e5e785':'#fce1adbe')
      }
    }
  }
  // Bleed the actual stage beyond the playfield for portrait and ultrawide
  // screens. Sample only when the landscape changes, never on the frame loop.
  const game=c.canvas.parentElement;
  const border=document.createElement('canvas');
  border.className='pole-bleed';
  border.setAttribute('aria-hidden','true');
  border.width=640;border.height=360;
  game.prepend(border);
  let lastScene=-1;
  function extend(){
    const wide=game.clientWidth*9>game.clientHeight*16;
    const id=state.scene+(wide?10:0);
    if(id===lastScene)return;
    lastScene=id;
    const g=border.getContext('2d');
    // Extend narrow strips of sky and shadow, not the actors or the goal.
    const {width:w,height:h}=c.canvas;
    if(wide){
      g.drawImage(c.canvas,0,0,13,h,0,0,320,360);
      g.drawImage(c.canvas,w-13,0,13,h,320,0,320,360)
    }else{
      g.drawImage(c.canvas,0,0,w,26,0,0,640,180);
      g.drawImage(c.canvas,0,h-26,w,26,0,180,640,180)
    }
    const sky=g.createLinearGradient(0,0,0,360);
    sky.addColorStop(0,'#215a9722');sky.addColorStop(.35,'#ffd69600');
    sky.addColorStop(.65,'#12305100');sky.addColorStop(.95,'#0a203b6a');
    g.fillStyle=sky;g.fillRect(0,0,640,360)
  }
  const label=(line,x,y,size,ink,max)=>{
    c.font=size+'px '+T('"Ma Shan Zheng","KaiTi",serif','Georgia,serif');
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(line,x,y,max)
  };
  function guide(line){
    extend();
    if(portable())return;
    const night=state.scene>=5,ink=night?cream:navy;
    place(640,76,()=>{
      label(stageNames[state.scene],-98,-37,22,ink,165);
      stageNames.forEach((_,i)=>{
        place(-3+i*24,-38,()=>{
          path('M0-6L6 0 0 6 -6 0Z',state.scene===i?red:i<state.scene?'#ffbd44':null,ink,1.3)
        },state.scene===i?1.26:.8)
      });
      label(line,0,5,26,ink,955);
      path('M-95 29L-31 27 43 29 99 27 82 30 13 30 -49 31Z',night?'#ffecaa85':'#30476985')
    })
  }
  const ease=u=>clamp(u,0,1)**2*(3-2*clamp(u,0,1));
  function transition(t,title){
    c.save();c.globalAlpha=ease(1.6-Math.abs(.55-t)*3);
    box(0,0,1280,720,grad(0,720,'#194875','#388294','#f7cb84'));
    label(title,640,354,60,cream,1130);
    place(640,425,glint,.86);c.restore()
  }
  function epilogue(){
    const t=state.ending,rise=ease(t/1.25),u=ease((t-1)/1.35);
    c.save();c.globalAlpha=rise;
    box(0,0,1280,720,grad(0,720,'#1a3568','#6aadc0','#fff3b6'));
    for(let j=0;j<95;j++)oval((j*103)%1280,21+j*43%554,1.1,1.25,cream);
    shine(640,282,202,'#fff6b579');
    for(let i=0;i<2;i++){
      const side=i?1:-1;
      for(let j=12;j>=0;j--){
        const a=clamp(u-j*.009,0,1),r=225-191*a;
        place(640+side*r*cos(2*PI*a),272+side*r*sin(2*PI*a),()=>{
          if(j)oval(0,0,6-j*.34,5-j*.35,i?'#aee5fd84':'#ffa88397');
          else {c.scale(-side,1);poles[i](-41,-40)}
        },1.13,2*PI*a)
      }
    }
    if(t>2.28)place(640,192,()=>path('M0 22C-46-5-15-30 0-10C14-30 46-5 0 22Z',red,cream,2.5),ease((t-2.28)*3));
    c.restore()
  }
  return {sky,windmill,gate,ledge,lift,plate,beacon,key,charge,player,force,guide,transition,epilogue}
};

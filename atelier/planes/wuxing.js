// A landscape being laid out, one roll at a time. Ink, mineral pigments and gold.
window.PocketScenes.five=({layer,rand,live})=>{
  const {pick,ink,dot,vert,aura,field,veil,bloom,dust,star}=Silhouette(rand);
  const navy='#071d28', gold='#f2d598', pale='#fff3c8';
  const poly=(c,points,color,w)=>ink(c,'M'+points.map(a=>a.join(' ')).join('L')+'Z',color,w);
  function summit(c,x,y,w,h,a,b,tilt){
    c.save();c.translate(x,y);c.scale(w/100,h/100);
    const edge=new Path2D('M-107 10Q-76 -12 -60 -33 C-31 -57 -30 -100 '+tilt+' -100 C'+(tilt+20)+' -101 35 -60 45 -52 Q56 -37 107 4');
    const grad=vert(c,-100,8,a,b);ink(c,edge,grad);
    c.save();c.clip(edge);
    for(let j=0;j<19;j++){
      const xx=pick(-53,72);
      ink(c,'M'+(xx*.42+tilt*.74)+' -101 Q'+(xx*.45)+' -68 '+xx+' -37 L'+(xx+22)+' 2',rand()<.6?'#b6dec637':'#022b3d28',pick(.4,2.5));
    }
    for(let j=0;j<3;j++){
      const k=j*7;
      ink(c,'M'+(tilt+k)+' -97 Q'+(tilt+7+k)+' -73 '+(19+k)+' -52 Q'+(37+k)+' -25 '+(72+k)+' -6','#e2bc825c',.63);
    }
    c.restore();ink(c,edge,'#f5d190b7',.95);c.restore();
  }
  function pine(c,x,y,h,col){
    c.save();c.translate(x,y);c.scale(h/65,h/65);c.rotate(pick(-.22,.16));
    ink(c,'M-2 0L-3 -25L3 -42L0 -65L5 -43L0 -21L1 0Z',col);
    for(let i=0;i<6;i++){
      const u=(i%2?-1:1),v=-59+6.3*i,w=(7+i*1.9)*u;
      ink(c,'M1 '+(v+10)+'Q'+w+' '+(v+2)+' '+w+' '+v,col,1.8);
      dot(c,w,v,Math.abs(w)*.94,col,3.4,-u*.12);
      bloom(c,w,v-2,Math.abs(w)*.61,col,18);
    }
    c.restore();
  }
  layer(.04,c=>{
    veil(c,['051923','0a2632','17404b','4a787a','81a396','d6c795'],(x,y,f)=>{
      const X=(x-1180)/708,Y=(y-356)/305;
      return .084+.105*f+.91*Math.exp(-X*X-Y*Y);
    });
    aura(c,1190,286,435,217,'#ffdfa39c');
    dust(c,490,60,1037,511,'#f6ce863d',293,.81);
    // Old gold dust caught on two pale ribbons of cloud.
    for(let i=0;i<32;i++){
      const x=pick(698,1596),y=229+field(x/179,4)*40+pick(-27,28);
      aura(c,x,y,pick(30,211),pick(3,17),'#f5deb633');
    }
  });
  layer(.14,c=>{
    for(let i=0;i<14;i++){
      const x=704+i*79+pick(-24,24),h=40+80*Math.sin(i*.26)+pick(-12,64);
      c.globalAlpha=.32; summit(c,x,348,pick(65,133),h,'#b5b58f','#87ad9b',pick(-25,27));
    }
    c.globalAlpha=1;
    for(const [x,y,w,h] of [[990,369,213,203],[1137,352,185,284],[1298,356,149,173],[1477,335,235,217],[786,407,149,185]]){
      summit(c,x,y,w,h,'#babc90','#176371',pick(-27,25));
    }
    aura(c,1102,348,612,132,'#efddb4c0');
    c.globalCompositeOperation='destination-in';
    c.fillStyle=vert(c,263,397,'#000','#0000');c.fillRect(0,0,1600,900);
  });
  layer(.24,c=>{
    for(const [x,y,w,h] of [[955,398,145,216],[1184,407,162,169],[1360,412,209,301],[1542,397,162,207]]){
      summit(c,x,y,w,h,'#398381','#113e51',pick(-24,24));
    }
    for(let i=0;i<98;i++){
      const x=pick(742,1650),y=367+field(x/180,4)*38+rand()*8;
      aura(c,x,y,pick(49,166),pick(9,58),'#c8dcc137');
    }
    for(let i=0;i<29;i++){
      const x=pick(678,1570);aura(c,x,370+pick(-25,39),171,7,'#ffe6b944');
    }
    c.globalCompositeOperation='destination-in';
    c.fillStyle=vert(c,333,413,'#000','#0000');c.fillRect(0,0,1600,900);
  });
  // Point-up map hexes. The solid cast edge is separate from the loose washes.
  const W=167,H=62, stepY=H*1.5;
  const tiles={
    plain:['#eddbad','#b09162','#574732'], water:['#74cac1','#1d8189','#134158'],
    wood:['#779c71','#34614f','#193b38'], fire:['#ec8356','#ac3725','#542830'],
    earth:['#baa275','#8a6d49','#48312c'], metal:['#7f97a1','#455972','#192a42']
  };
  function tile(c,x,y,type){
    const [a,b,d]=tiles[type],w=W*.496,h=H*.993;
    const face=[[0,-h],[w,-h*.5],[w,h*.5],[0,h],[-w,h*.5],[-w,-h*.5]];
    c.save();c.translate(x,y);
    poly(c,[[-w,0],[w,0],[w,h*.5+27],[0,h+27],[-w,h*.5+27]],d);
    poly(c,[[0,h],[w,h*.5],[w,h*.5+27],[0,h+27]],'#040f2159');
    poly(c,face,vert(c,-h,h,a,b));poly(c,face,'#fed7a79e',1.7);
    c.save();c.clip(new Path2D('M'+face.map(v=>v.join(' ')).join('L')+'Z'));
    for(let i=0;i<52;i++){
      const xx=pick(-80,80),yy=pick(-59,61);
      dot(c,xx,yy,pick(1,11),rand()<.6?'#f4dd9c12':'#0926260f',pick(.48,3.3),pick(-.25,.25));
    }
    if(type==='water'){
      for(let i=0;i<52;i++) {
        const xx=pick(-105,57),yy=pick(-55,56);
        ink(c,'M'+xx+' '+yy+'q13 -5 29 -2t29 -3','#cffcd988',pick(.34,1.45));
      }
    }
    if(type==='fire'){
      for(let k=0;k<5;k++)ink(c,'M-97 '+(48-k*8)+' Q-36 '+(35-k*7)+' -13 '+(7-k*7)+' T91 '+(13-k*7),k===0?'#ffe195':'#fcaf66b5',k===0?3.3:1);
    }
    c.restore();c.restore();
  }
  function cube(c,x,y,r,red){
    c.save();c.translate(x,y);c.scale(r/42,r/42);
    const a=red?'#f45c32':'#99ebcf',b=red?'#a52013':'#157974',d=red?'#641a10':'#06484d';
    poly(c,[[-25,2],[8,15],[74,0],[33,-15]],'#09273084');
    poly(c,[[-25,-41],[6,-31],[7,15],[-25,3]],vert(c,-41,15,b,a));
    poly(c,[[6,-31],[27,-47],[27,-2],[7,15]],vert(c,-47,15,b,d));
    poly(c,[[-25,-41],[-4,-56],[27,-47],[6,-31]],a);
    ink(c,'M-24 1L-25 -41L6 -31L27 -47L-4 -56L-25 -41 M6 -31L6 13',pale,1.3);
    ink(c,'M-21 -34L-15 -32L-20 -10Z',pale);
    c.restore();
  }
  function dice(c,x,y,r){
    c.save();c.translate(x,y);c.rotate(-.19);c.scale(r/90,r/90);
    const P=[[0,-94],[86,-47],[84,49],[0,96],[-87,49],[-84,-49],[0,-58],[53,33],[-54,32]];
    const facets=[[0,1,6],[0,6,5],[5,6,8],[6,1,7],[6,7,8],[5,8,4],[1,2,7],[4,8,3],[7,2,3],[8,7,3]];
    const colors=['#adc5b0','#638c84','#22534f','#487c6b','#103e3c','#103330','#16372d','#062329','#142628','#184444'];
    dot(c,31,74,132,'#030f1687',29,.22);
    facets.forEach((ids,i)=>{
      const v=ids.map(k=>P[k]);poly(c,v,colors[i]);poly(c,v,'#f9d88ec4',1.45);
    });
    c.fillStyle='#ffe2a0';c.textAlign='center';c.textBaseline='middle';
    for(const [s,u,v,size,angle] of [['20',0,7,38,0],['8',-45,-25,23,-1.08],['14',45,-27,24,1.06],['2',-1,55,24,Math.PI],['12',-45,53,14,-2.67],['4',49,53,14,2.53]]){
      c.save();c.translate(u,v);c.rotate(angle);c.font='600 '+size+'px Georgia,serif';c.fillText(s,0,0);c.restore();
    }
    c.restore();
  }
  layer(.49,c=>{
    const rows=[['wood','earth','water','metal'],['wood','plain','water','plain','earth'],
      ['earth','plain','water','fire','fire','metal'],['metal','water','plain','wood','earth'],
      ['water','wood','plain','wood']];
    aura(c,1093,739,536,183,'#001018ec');
    rows.forEach((row,j)=>{
      const y=353+j*stepY;
      row.forEach((kind,i)=>{
        const x=1120+(i-(row.length-1)*.5)*W;
        tile(c,x,y,kind);
        if(kind==='wood'){
          for(let l=0;l<11;l++)pine(c,x+pick(-57,54),y+pick(-20,29),pick(23,79),'#143933cc');
        }
        if(kind==='earth'||kind==='metal'){
          const metal=kind==='metal';
          summit(c,x-26,y+6,36,47,metal?'#8eacb5':'#e5b072',metal?'#294359':'#8c4f34',-17);
          summit(c,x+12,y+15,47,67,metal?'#c7d1bd':'#ebc08a',metal?'#374756':'#754527',13);
        }
        if((j===2&&i===1)||(j===1&&i===3))cube(c,x,y,53,i===1);
      });
    });
    // The two opposed corners have not been joined. One roll is still on the cloth.
    dice(c,673,711,93);
    live(577,521,774,280,(g,t)=>{
      g.globalAlpha=.52+.46*Math.sin(t*1.32);
      star(g,673+75,711-65,7,'#fff5ca');
      g.globalAlpha=.5+.4*Math.cos(t*1.12);
      for(let i=0;i<8;i++){
        const u=t*.74+i;dot(g,1036+42*Math.cos(i*2)+6*Math.sin(u),530+i*4.6,3+2*Math.sin(u),'#fffcdf',.95);
      }
    });
  });
  layer(.7,c=>{
    // Only the rim of the board is lost in the sea of ink.
    aura(c,575,399,310,318,'#0b2b339d');
    aura(c,1290,854,661,177,'#061d2bed');
    aura(c,1532,624,190,457,'#09253486');
    aura(c,739,836,533,134,'#091d28a6');
    for(let i=0;i<22;i++){
      const x=pick(827,1541);aura(c,x,797+pick(-42,26),158,pick(6,15),'#62988e11');
    }
    dust(c,84,96,1440,710,'#fdd89b47',148,.87);
  });
};

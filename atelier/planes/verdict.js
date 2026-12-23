// A queue of punched posts. The cursor tip is the only point of support.
window.PocketScenes.moderator=({layer,live,rand})=>{
  const {pick,ink,dot,vert,veil,aura,step,dust}=Silhouette(rand);
  const dark='#061214',pin={x:530,y:528};
  const rect=(g,x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};
  function glow(g,x,y,w,h,a,color){
    g.save();g.translate(x,y);g.rotate(a);aura(g,0,0,w,h,color);g.restore();
  }
  layer(.02,g=>{
    veil(g,['010709','061415','0c2626','16423d','2c6658','5f9a7a','c8dfb3'],(x,y,f)=>{
      const a=(x+y*.41-602)/546,b=(y-385)/604;
      return .081+.65*Math.exp(-a*a-b*b)+.11*f;
    });
    glow(g,524,423,631,210,-.35,'#90ebc632');
    // A low scanner light and a deep, unlit right margin.
    for(let j=0;j<119;j++){
      const x=pick(210,810);
      ink(g,'M'+x+' -35 l-429 980','#c6ffe703',pick(.4,6));
    }
    rect(g,0,0,1600,900,vert(g,410,900,'#02101300','#01090bc9'));
    dust(g,78,22,965,842,'#e2f8d52e',235,.98);
  });
  // Remnants in the queue use the same pairing of binding holes as the playable post.
  function slip(g,x,y,a,size,color) {
    g.save();g.translate(x,y);g.rotate(a);g.scale(size,size);
    const shape=new Path2D('M-143 -79 Q-39 -109 114 -31 L151 62 Q-18 -4 -131 27Z');
    for(const xx of [-117,-103,72,86]){
      shape.moveTo(xx+3,xx<0?-69:-36);
      shape.arc(xx,xx<0?-69:-36,3,0,Math.PI*2);
    }
    g.fillStyle=color;g.fill(shape,'evenodd');
    ink(g,'M-143 -79 Q-39 -109 114 -31','#ceebca55',1);
    g.restore();
  }
  layer(.15,g=>{
    slip(g,140,131,-.83,.94,'#03151785');
    slip(g,969,94,.69,.34,'#0c262584');
    slip(g,792,202,1.07,.17,'#5b917c63');
    slip(g,284,741,-.18,.42,'#6292844a');
    slip(g,891,673,.97,.54,'#4382734d');
    slip(g,1050,787,.74,.32,'#34655e4d');
    slip(g,49,669,-1.04,.73,'#b3e2c563');
    const motes=Array.from({length:51},()=>[pick(62,1019),pick(74,690),pick(.6,2.35),pick(0,6)]);
    live(8,20,1087,743,(c,t)=>{
      for(const [x,y,r,a] of motes){
        c.globalAlpha=.14+.14*Math.cos(a+t*.44);
        dot(c,x-11*Math.sin(a+t*.27),y+25*Math.cos(a+t*.3),r,'#caffda',r*.61,a+t*.1);
      }
    });
  });
  // Arrow sides are in shadow. A little red reflected light falls on its edge.
  layer(.49,g=>{
    g.save();g.translate(pin.x,pin.y);
    const arrow='M0 0 L288 228 L159 244 L257 448 L154 466 L72 273 L-22 360Z';
    g.save();g.translate(12,8);ink(g,arrow,'#0a2421');g.restore();
    ink(g,arrow,vert(g,-16,295,'#ffac81','#efd9b3','#8cae96','#21443e'));
    ink(g,'M4 11 L276 225 L151 242 L236 425 L165 470 L72 268 L-16 345Z',vert(g,-6,364,'#4c3531','#132424','#071615','#02090c'));
    ink(g,'M4 11 L15 201 L72 268 L-16 345Z','#c0edce0d');
    ink(g,'M0 0L-22 360L-11 119Z','#ffffdf');
    ink(g,'M0 0 L280 220 L86 61Z','#ff9678');
    glow(g,9,23,138,16,1.51,'#ffd18e31');
    g.restore();
  });
  // Upright enamel pieces for the two actual metrics. Their silhouettes are readable
  // without a legend. They and the paper pivot as a single object.
  function counter(c,x,kind){
    c.save();c.translate(x,-78);
    const disk=new Path2D();disk.arc(0,-93,92,0,Math.PI*2);
    const shield=new Path2D('M-81 -153 L0 -187 L81 -153 V-95 Q79 -37 0 2 Q-80 -37 -81 -95Z');
    const s=kind?shield:disk;
    const color=kind?'#ffe4bf':'#baf8cf';
    c.save();c.scale(1,.28);c.transform(1,0,-.52,1,0,0);
    ink(c,s,'#2d181571');c.restore();
    c.save();c.translate(-15,-1);ink(c,s,kind?'#773827':'#163631');c.restore();
    c.save();c.translate(-10,1);ink(c,s,kind?'#d68957':'#567e66');c.restore();
    ink(c,s,kind?vert(c,-167,0,'#f6d9b5','#e39768','#a84736'):vert(c,-179,0,'#b8f2cc','#84d3aa','#379985'));
    ink(c,s,color,2.7);
    // A narrow reflected rim cuts through the dark face.
    c.save();c.clip(s);
    ink(c,'M-116 -14 L63 -209H94L-78 9Z','#feffe326');
    ink(c,'M-106 14 L75 -181H79L-94 13Z','#f8ffe13c');
    c.restore();
    if(!kind){
      dot(c,-27,-107,8.5,dark,16);dot(c,27,-107,8.5,dark,16);
      ink(c,'M-53 -83 Q-2 -18 53 -83 Q6 6 -53 -83',dark);
    }else{
      ink(c,'M0 -156L56 -134L55 -94 Q51 -51 0 -26 Q-51 -52 -55 -94 L-56 -134Z',dark);
      ink(c,'M0 -153L54 -132L53 -93 Q51 -55 0 -28Z','#975244');
    }
    c.restore();
  }
  function post(g){
    // The tip of the cursor is at the lower long edge of the stack.
    const card='M-370 0L-306 -122H424L370 0Z';
    g.save();
    ink(g,'M-370 0L-306 -122H424V-71L370 0Z','#051014');
    for(let i=0;i<12;i++){
      g.save();g.translate(0,-i*3.8);
      const col=i%3===0?'#afafa0':i%3===1?'#69847c':'#ddd9b9';
      ink(g,card,col);ink(g,card,'#191f21ab',1.25);
      g.restore();
    }
    ink(g,'M-370 0H370V-43H-370Z',vert(g,-40,0,'#b8b297','#454d44'));
    for(let i=0;i<17;i++){
      const y=pick(-40,-1);
      rect(g,pick(-370,-144),y,pick(166,505),pick(.43,1.75),i%2?'#e3dabb82':'#292a27d4');
    }
    ink(g,'M370 0 L424 -122 V-166 L370 -43Z','#652926');
    g.translate(0,-45);
    ink(g,card,vert(g,-140,2,'#ea493b','#ff7961','#ee4738'));
    ink(g,'M-370 0 L-365 -10H374L370 0Z','#ffe5b7');
    // Slim editorial lines on the post fade toward its fold.
    dot(g,-34,-65,24,'#ffe7b6',17);
    dot(g,-32,-70,7,'#c4382f',5.6);
    dot(g,-36,-58,13,'#c4382f',5.6);
    for(let i=0;i<3;i++)ink(g,'M'+(13-i*7)+' '+(-80+i*15)+'h'+[155,129,84][i],'#99261da8',5.4);
    for(const x of [-284,-262,358,382]){
      dot(g,x,-105,7,dark,3.65);
      ink(g,'M'+x+' -105q-6 -36 14 -36q10 1 6 18','#122220',6.8);
      ink(g,'M'+x+' -105q-6 -36 14 -36q10 1 6 18','#ffe8b6',3.3);
    }
    g.restore();
    counter(g,-184,false);counter(g,246,true);
  }
  layer(.49,c=>{
    const board=document.createElement('canvas');board.width=1092;board.height=406;
    const g=board.getContext('2d');g.scale(1.25,1.25);g.translate(393,312);post(g);
    g.resetTransform();window.PocketPrint?.(g,.5,'moderator');
    live(72,86,992,595,(g,t,px,py,paused)=>{
      const tilt=paused?-.16:-.087+.165*Math.sin(t*.61-1.41)+.081*px;
      g.translate(pin.x,pin.y+2);g.rotate(tilt);g.scale(.91,.91);
      g.drawImage(board,-393,-312,873.6,324.8);
      aura(g,0,-4,45,25,'#ffcd9794');dot(g,0,0,2.2,'#fffada');
    });
  });
};

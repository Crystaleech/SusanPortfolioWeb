/* Five Elemental Clash. All distances use the camera's 1600 x 900 field.
   Every silhouette continues behind its neighbour, including the tree line. */
(() => {
  const scenes = window.PocketScenes ||= {};
  function palette(c, random, project) {
    const r=(a,b)=>a+(b-a)*random();
    function stops(g,colors) {
      colors.forEach((col,i)=>Array.isArray(col)?g.addColorStop(...col):g.addColorStop(i/(colors.length-1), col));
      return g;
    }
    const wash=(x1,y1,x2,y2,...colors)=>stops(c.createLinearGradient(x1,y1,x2,y2),colors);
    const glow=(x,y,rad,...colors)=>stops(c.createRadialGradient(x,y,0,x,y,rad),colors);
    const rect=(color,x=0,y=0,w=1600,h=900)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    const shape=(color,d)=>{c.fillStyle=color;c.fill(typeof d==='string'?new Path2D(d):d)};
    function pen(color,width,d) {
      c.strokeStyle=color;c.lineWidth=width;c.stroke(typeof d==='string'?new Path2D(d):d);
    }
    function dot(x,y,w,h=w,color,angle=0) {
      c.beginPath();c.ellipse(x,y,w,h,angle,0,Math.PI*2);c.fillStyle=color;c.fill();
    }
    function stamp(d,x,y,w,h,color,angle=0){
      c.save();c.translate(x,y);c.rotate(angle);c.scale(w,h);shape(color,d);c.restore();
    }
    // Split a large brush edge down to the scale of the paper.
    function edge(points,rough=.04,tooth=4) {
      let path=new Path2D(), [x,y]=points[0];
      if(project){const p=project(x,y);path.moveTo(p[0],p[1])}else path.moveTo(x,y);
      function split(a,b,X,Y) {
        let dx=X-a,dy=Y-b,span=Math.abs(dx)+Math.abs(dy);
        if(span<tooth){if(project){const p=project(X,Y);path.lineTo(p[0],p[1])}else path.lineTo(X,Y);return}
        let t=r(.39,.61), v=r(-rough,rough);
        let m=a+dx*t-dy*v,n=b+dy*t+dx*v;
        split(a,b,m,n);split(m,n,X,Y);
      }
      for(const [a,b] of points.slice(1)){split(x,y,a,b);x=a;y=b}
      return path;
    }
    function ridge(col,points,rough=.05) {
      let path=edge(points,rough);
      path.lineTo(points[points.length-1][0],905);path.lineTo(points[0][0],905);path.closePath();
      shape(col,path);
    }
    return {r,wash,glow,rect,shape,pen,dot,stamp,edge,ridge};
  }
  // Flecks of dry gouache along a stroke, with a second, finer edge.
  // Use the same hand on a wooden seat and a chipped stone, at different scales.
  function bristle(c,x,y,dx,dy,width,color) {
    c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
    c.scale(Math.hypot(dx,dy)/100,width);c.fillStyle=color;
    c.fill(new Path2D('M0 .3L13 -.1 9 -.28 28 -.25 17 -.45Q39 -.69 76 -.19L100 -.06 86 .11 92 .23 46 .15 62 .46 21 .11 28 .44Z M0 -.62L41 -.81 34 -.57Z M49 .61L88 .75 59 .85Z'));
    c.restore();
  }
  function birds(c,sun,x,y,s,angle=0) {
    c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);
    c.fillStyle=sun;
    c.fill(new Path2D('M-23 -10Q-9 -9 1 0 Q9 -6 23 -4Q9 -4 3 4Q1 6 -2 3 Q-12 -7 -23 -10'));
    c.restore();
  }

  scenes.five=({layer,rand,live=()=>{}})=>{
    layer(0,c=>{
      const {wash,glow,rect,dot,r}=palette(c,rand);
      rect(wash(0,0,0,664,'#afddde','#fff7e2','#dcf9f6'));
      rect(glow(1089,251,665,'#ffd3948a','#fff9db00'));
      dot(1092,245,83,83,wash(0,162,0,350,'#e73c2d','#fe6533','#ffbc77'));
      // A ribbon of high cloud, sliding across the sun.
      live(667,210,760,82,(c,t)=>{
        c.save();c.translate(37*Math.sin(t*.116),1.7*Math.sin(t*.16));
        const {shape}=palette(c,rand);
        shape('#ffefcaad','M750 261Q933 239 1047 245T1132 247Q954 246 750 261 M1088 262L1362 229L1291 246Z');
        bristle(c,857,250,130,-6,5,'#fff6cfab');
        bristle(c,977,253,97,-2,1.5,'#fffce6cc');
        bristle(c,1135,261,164,-15,4,'#fffce7ae');
        c.restore();
      });
      for(let j=0;j<44;j++)dot(r(772,1045),r(244,254),r(1,42),r(.26,1),'#fffae77a',-.046);
    });
    layer(.1,c=>{
      const {wash,glow,ridge,shape,rect,r,edge}=palette(c,rand);
      ridge(wash(0,145,0,354,'#91b8bc','#bedaD6','#fbffed'),[[-15,350],[245,105],[413,222],[477,167],[524,204],[534,179],[586,225],[664,294],[691,275],[701,299],[736,276],[780,318],[873,286],[920,298],[959,274],[981,301],[999,276],[1027,256],[1051,275],[1085,310],[1179,265],[1198,296],[1228,276],[1251,304],[1270,270],[1298,253],[1357,170],[1381,186],[1404,138],[1469,211],[1558,141],[1623,153]],.054);
      ridge(wash(210,142,222,474,'#5497aa','#82c3c9','#e2f2e6'),[[-10,332],[300,255],[473,296],[490,198],[521,173],[536,178],[566,118],[590,204],[612,173],[638,225],[650,270],[656,247],[671,333],[729,357],[750,339],[795,365],[875,330],[921,368],[934,357],[945,392],[1012,371],[1056,400],[1120,324],[1155,316],[1174,330],[1240,277],[1256,301],[1327,314],[1394,312],[1406,244],[1432,292],[1477,197],[1516,177],[1615,259]],.042);
      shape('#fafbd679','M566 118L594 206L613 172L641 231L622 205L626 234L600 216L586 244L585 212L560 215L562 172L552 193L559 170L551 177Z');
      rect(glow(1100,271,450,'#fff2db54','#f7e3b700'));
      rect(wash(0,335,0,480,'#ebfff900','#e2f6e9f2'));
    });
    layer(.24,c=>{
      const {wash,ridge,edge,r,rect,shape,stamp,dot}=palette(c,rand);
      const fall=wash(0,254,0,541,'#277b86','#55a3a7','#e0f5eb');
      ridge(fall,[[-5,239],[350,312],[382,263],[434,292],[460,377],[516,343],[554,389],[602,325],[640,323],[703,243],[731,352],[755,376],[776,370],[799,403],[815,386],[839,463],[1025,503],[1218,424],[1251,412],[1249,394],[1317,369],[1331,321],[1374,280],[1396,336],[1423,308],[1437,353],[1461,342],[1532,244],[1623,260]],.035);
      for(const [x,y,h,w] of [[703,244,179,25],[433,292,166,30],[601,327,113,17],[1374,280,121,22],[1532,244,146,29]]){
        let paint=wash(x,y,x,y+h,'#cce1c4a6','#8fe6ca00');
        shape(paint,edge([[x,y],[x+w,y+h*.43],[x+w*.5,y+h*.4],[x+w*.8,y+h],[x-w*.7,y+h],[x-w*.1,y+h*.17]],.067));
        for(let j=0;j<11;j++){
          const xo=x-r(-w*.23,w),yo=y+h*r(.3,.8);
          shape('#06687822',edge([[xo,yo],[xo+r(-9,6),yo+53],[xo-6,yo+40]],.066));
        }
      }
      // Cold brush ridges on the lee faces.
      for(const [x,y,h] of [[685,279,88],[697,261,104],[1333,342,48],[1380,299,83],[458,376,56],[601,341,75]]){
        bristle(c,x,y,-7,h,6,'#075f7657');
        bristle(c,x+9,y+13,-12,h*.49,3,'#0e637272');
        bristle(c,x+5,y+18,-4,h*.36,1.4,'#f8f9be92');
      }
      const fir=new Path2D('M-2 1L-1 -17 -3 -15 -1 -26 -2 -24 0 -37 1 -23 2 -25 2 -15 3 -16 2 1Z');
      for(let i=0;i<155;i++){
        const x=r(740,837),y=361+(x-742)*1.04 + r(-4,28);
        stamp(fir,x,y,r(.7,2),r(.25,.71),'#34878b',.18);
      }
      // A small pass of distant cranes.
      for(const [x,y,s] of [[855,265,.58],[906,272,.35],[941,266,.25],[819,244,.45],[902,248,.46]])birds(c,'#255469',x,y,s,-.16);
      rect(wash(0,361,0,615,'#eefbfa00','#e2f4e7f2','#f3f7e7d5'));
    });
    layer(.42,c=>{
      const {r,ridge,wash,rect,shape,edge}=palette(c,rand);
      ridge(wash(0,380,0,697,'#205464','#3c7b86','#93d0ce'),[[-15,125],[185,283],[230,271],[319,448],[393,431],[411,384],[455,370],[469,373],[488,381],[531,517],[606,502],[629,484],[677,467],[729,488],[813,623],[1025,680],[1349,556],[1604,338]],.026);
      for(const [x,y,w] of [[674,470,31],[462,375,16]]){
        const span=w+4;
        // Chipped ledge and the small pool just before the plunge.
        shape('#285c6b',`M${x-19} ${y+4}l14 -9 8 9 6 25 -7 -16 -2 9Z`);
        bristle(c,x-7,y+4,span+14,2,5,'#6fb0ae');
        bristle(c,x-4,y+4,span+8,3,2,'#e8fcef');
        bristle(c,x-17,y+17,3,46,5,'#163f59b0');
        bristle(c,x+span+2,y+23,12,67,9,'#163f5980');
        bristle(c,x-8,y+41,5,36,4,'#49858d');
        live(x-9,y,span+25,141,(c,t)=>{
          const {wash,shape}=palette(c,rand);
          c.save();c.translate(x,y);
          shape(wash(0,3,0,120,'#effaea7f','#e4fff66e','#d2fbfa00'),
            `M0 6Q5 2 ${w} 7L${w+4} 124H1Z`);
          for(let i=0;i<14;i++){
            const z=(t*(.29+i*.008)+i*.294)%1;
            c.globalAlpha=(.51+.26*Math.sin(i*6.1))*Math.sin(z*Math.PI);
            bristle(c,i*12.7%w,5+93*z,.32+i*.14,10+i%4*8,1.7+i%4*.52,'#fffef3');
          }
          c.restore();
        });
        for(let j=0;j<19;j++){
          const a=x+w*rand(),b=r(.7,5),h=r(52,218);
          shape(wash(0,y,0,y+130,'#fafff355','#fafff300'),edge([[a,y+r(-4,9)],[a+b,y+12],[a+b+3,y+h],[a-1,y+h+r(4,20)]],.007));
        }
      }
      rect(wash(0,529,0,798,'#d7f2e500','#cfebdef1','#b5dddee3'));
      shape('#fbfbe9﻿5c','M140 512C539 593 641 481 867 559Q664 499 298 557 M365 570Q691 495 868 589Q613 548 365 570');
    });
    // Replay the actual brush samples for the prologue. First split each
    // contour in the fixed title projection, then reproject its vertices.
    // Re-splitting at each tilt would make chipped edges swap places.
    const samples=[];
    function board(c,move){
      let cursor=0;
      const sample=move?()=>samples[cursor++]:()=>{const a=rand();samples.push(a);return a};
      const {r,edge,shape,wash,glow,dot,rect}=palette(c,sample,move?.map);
      const inkEdge=(c,x,y,dx,dy,w,col)=>{
        if(!move)return bristle(c,x,y,dx,dy,w,col);
        const [a,b,s]=move.map(x,y),[u,v]=move.map(x+dx,y+dy);
        bristle(c,a,b,u-a,v-b,w*s,col);
      };
      const wedge=97, dx=wedge*Math.sqrt(3);
      const site=(x,y)=>{
        const scale=1/(1-y*.00105);
        return [1096+scale*x,536+.383*y*scale,scale];
      };
      // Project a hexagonal grid in perspective; each exposed face
      // continues below the board as part of the ravine.
      const rows=[1,-1,-1,-2,-2,-3];
      for(let row=-2;row<=3;row++){
        for(let col=rows[row+2];col<7;col++){
          let xx=dx*(col+row*.5),yy=wedge*1.5*row;
          const [x,y,s]=site(xx,yy);
          if(x>1770)break;
          const corners=Array.from({length:6},(_,k)=>{
            const a=Math.PI*(2*k-1)/6;
            let [xp,yp]=site(xx+wedge*Math.cos(a),yy+wedge*Math.sin(a));
            return [xp,yp];
          });
          const [a,b,d,e,f,h]=corners;
          const [U,V,S]=move?move.map(x,y):[x,y,1];
          const ratio=move?move.thickness:1;
          if(col===rows[row+2])for(const [left,right,dark] of [[e,d,false],[f,e,true]]){
            const g=dark?wash(left[0],left[1],left[0]-16,790,'#1a4052','#378292','#9bc5bf'):wash(left[0],left[1],left[0]-36,728,'#376675','#a5cbc6');
            shape(g,edge([left,right,[right[0]+3,918],[left[0]-2,920]],.006));
          }
          let top=wash(U,V-33*s*S*ratio,U+24*S,V+25*s*S*ratio,'#f5f6e8','#b3d2d4');
          shape('#1f4d5d',edge(corners,.003));
          const inset=corners.map(([px,py])=>[.966*px+.034*x,.966*py+.034*y]);
          shape(top,edge(inset,.003));
          if(row>0 || (row===0&&col!==1) || sample()<.3) {
            const shade=row>0?'#417386':'#94b5bf';
            const k=r(-1,1),t=r(-28,8);
            shape(shade,edge([...inset.slice(1,5),[x-65*s,y+t*.47*s],[x-24*s,y+t*s],[x+(23+19*k)*s,y+3*s],[x+49*s,y-6*s]],.065));
          }
          if(row>1){
            shape('#18405766',edge(corners,.007));
          }
          // Glaze chips and worn corners follow the board's perspective.
          if(row<2){
            const [ax,ay]=inset[5],[bx,by]=inset[0];
            inkEdge(c,ax+6,ay+2,(bx-ax)*.71,(by-ay)*.76,2.5*s,'#fffcebd6');
            const [sx,sy]=inset[3];
            const hands=(row+col+6)%4;
            for(let j=0;j<hands+1;j++){
              inkEdge(c,sx+(6+j*5)*s,sy-2+(j*1.45)*s,(6+j*2)*s,-(6+Math.cos(j)*3)*s,1.35*s,'#1a445b8c');
            }
            if(hands===3) {
              inkEdge(c,sx+19*s,sy-3,31*s,2*s,3.1,'#edf9dba3');
              inkEdge(c,sx+33*s,sy-10,27*s,-3*s,1.9,'#46788880');
            }
          }
          if([[0,-1],[1,-2],[0,1],[1,0],[-1,1]].some(([j,k])=>j===col&&k===row)){
            let scarlet=col===0&&row===-1,black=col===0&&row===1||col===1&&row===-2;
            const [lit,deep]=scarlet?['#ff8e48','#ab1826']:black?['#397678','#0a2735']:['#fffdea','#e2c8a2'];
            c.save();c.translate(U,V);c.scale(s*S,s*S*ratio);
            // Contact and cast shadows touch the base of each stone. The
            // rising sun is behind the board, so shadows open toward us.
            const cast=(x-1092)*.082;
            const key=scarlet?'#6a2426':black?'#092731':'#886042';
            const shine=scarlet?'#ffcf80':black?'#9fcab5':'#fffcec';
            dot(cast*.4,7.4,42,11,'#183d4c6a',-.03);
            dot(0,5,38,9.3,'#10283f91');
            if(scarlet&&move)c.translate(0,-move.altitude/ratio);
            shape(key,'M-39 2C-37 -16 -25 -22 -4 -22C22 -23 41 -13 39 2Q35 14 -5 13Q-34 13 -39 2Z');
            shape(wash(-4,-22,4,8,lit,deep),'M-37 1Q-34 -20 0 -20Q35 -20 37 0Q30 11 -3 10Q-32 10 -37 1Z');
            shape(shine,'M-29 -11Q-16 -23 13 -19L25 -15Q4 -20 -12 -16L-9 -15Z');
            bristle(c,-30,-9,10,-5,1.8,shine);
            bristle(c,11,6,23,-5,2.4,key);
            for(let k=0;k<5;k++){
              bristle(c,-30+4.3*k,4+k*.7,4.6,-7+Math.cos(k)*1.8,1.25,key+'ce');
            }
            c.restore();
          }
        }
      }
      rect(glow(1133,384,333,'#ffc6855e','#fff9ba00'));
      rect(wash(0,615,0,844,'#17394900','#153c51b3','#16324a'));
    }
    layer(.59,c=>board(c));
    scenes.five.board=board;
    layer(.8,c=>{
      const {r,shape,pen,ridge,wash,edge,stamp,dot}=palette(c,rand);
      const bark=wash(38,-7,335,602,'#0f2e44','#0d3851','#306675');
      const shade=wash(23,337,191,795,'#15536a','#102f42');
      function limb(d) {shape(bark,d)}
      limb('M-7 482C187 416 46 183 307 182L433 160Q470 129 547 124L651 92Q562 149 487 151L333 217L239 226L191 292Q177 351 158 406L52 526H-3Z');
      limb('M114 352Q55 291 75 237Q75 307 117 311L138 249Q73 257 7 214Q92 241 171 219L109 323Z');
      limb('M242 224L241 160L196 75L115 43L187 52L229 108L234 68L241 124L273 183ZM289 213L356 161L363 125L414 47L478 -8L427 57L482 36L421 73L371 162L341 185Z M439 148L404 105L354 94L407 94L425 130L452 128Z');
      limb('M518 142L554 88L487 26L553 68L561 31L569 88L534 132 M581 112L677 94L741 48L731 85L652 102 M628 99L703 123L789 111L715 139Z');
      const needle=new Path2D('M0 2L.8 0V-12Z');
      function fan(x,y,w,h,color) {
        const clump=new Path2D();
        for(let i=0;i<9;i++){
          let X=x+w*r(-.85,.85),Y=y+h*r(-.45,.45);
          let width=w*r(.23,.52),height=h*r(.56,1);
          clump.moveTo(X-width,Y);
          clump.quadraticCurveTo(X-width*.35,Y-height*1.8,X+width,Y-6);
          clump.quadraticCurveTo(X,Y+height*.64,X-width,Y);
        }
        shape(color,clump);
        for(let j=0;j<215;j++){
          const v=r(-1,1);
          stamp(needle,x+w*v,y+h*r(-.58,.3),r(1,2.5),r(.4,1.54),color,r(-1.4,1.4));
        }
        for(let j=0;j<59;j++){
          const v=r(-1,1);
          dot(x+w*v,y+h*r(-.66,.3),r(1,5),r(3,9),color,r(-1.3,1.55));
        }
        shape('#def1e5',edge([[x-w,y-h*.55],[x-w*.55,y-h*.9],[x-w*.3,y-h*.83],[x-w*.09,y-h*1.37],[x+w*.65,y-h*1.08],[x+w*.85,y-h*.66],[x,y-h*.93],[x-w*.17,y-h*.81]],.078));
      }
      for(const [x,y,w,h] of [[146,59,184,68],[213,89,64,25],[89,218,88,27],[338,142,78,22],[310,108,79,32],[434,68,113,38],[528,33,106,36],[555,77,82,26],[688,47,106,29],[752,83,94,21],[785,121,75,19],[857,101,46,15]])fan(x,y,w,h,'#143944');
      shape('#91b4ae',edge([[134,266],[186,208],[243,187],[363,174],[415,157],[381,175],[386,181],[343,179],[224,203],[159,248]],.032));
      shape('#436974','M50 414Q132 351 130 304L156 266Q140 411 50 414M203 224L350 196 292 206 251 219Z');
      ridge(shade,[[-8,331],[113,392],[281,420],[334,469],[396,462],[480,523],[522,520],[678,612],[836,682],[928,726],[1164,782],[1607,823]],.033);
      shape('#effae9',edge([[0,329],[95,376],[270,402],[329,457],[407,453],[485,515],[530,509],[611,571],[676,590],[801,665],[655,607],[556,549],[486,545],[377,483],[294,482],[228,424],[95,406],[0,369]],.032));
      shape('#6196a3',edge([[107,398],[217,412],[250,471],[299,505],[222,480],[255,510],[138,439]],.046));
      shape('#407384',edge([[399,486],[534,537],[710,653],[566,592],[579,603],[468,540]],.049));
      bristle(c,89,378,61,22,6,'#9bc3bd');
      bristle(c,159,401,104,15,3,'#f1f6d8');
      bristle(c,308,481,90,-6,6,'#b4d6ca');
      bristle(c,233,208,128,-23,4,'#93abb080');
      for(let i=0;i<9;i++){
        bristle(c,201+i*5.8,409+i*.83,10+Math.cos(i*.9)*4,-11-i,1.6,'#35576aaa');
        bristle(c,304+i*5.1,193-i*1.2,10,-9+Math.cos(i*.8)*4,1.5,'#0f3d4ee0');
      }
    });
    layer(1,c=>{
      const {r,ridge,shape,edge,stamp}=palette(c,rand);
      const ink='#0b2a39';
      ridge(ink,[[-4,585],[55,647],[80,660],[109,745],[290,814],[640,868],[960,787],[1133,792],[1261,753],[1312,760],[1471,676],[1610,655]],.044);
      const sprig=new Path2D('M0 0Q10 -26 4 -51L-6 -65 4 -54L0 -76 7 -53 14 -65 7 -47 7 -40 19 -50 7 -37 5 -10Z');
      for(let j=0;j<59;j++){
        let x=r(1210,1630),y=795-(x-1210)*.24+r(0,20);
        stamp(sprig,x,y,r(.59,1.28),r(.64,1.68),ink,r(-.31,.32));
      }
      shape('#a5c9c6',edge([[1405,719],[1516,650],[1610,635],[1610,669],[1508,662],[1515,677]],.061));
    });
  };
})();





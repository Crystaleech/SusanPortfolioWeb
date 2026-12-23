// Brush score in the sedan's own coordinates. Each mark has two Bezier edges,
// its own start, finish and pressure. The title uses the very same paths at rest.
window.Cinnabar=(()=>{
  'use strict';
  const {sin,cos,PI,hypot}=Math;
  const unit=f=>Math.max(0,Math.min(1,f));
  const mix=(a,b,f)=>a+(b-a)*f;
  function curve(d){
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',d);
    const n=path.getTotalLength();
    return t=>{const p=path.getPointAtLength(t*n);return [p.x,p.y]};
  }
  const marks=[];
  function band(a,b,color,l,r){
    const left=curve('M'+l),right=curve('M'+r);
    const strip=[];
    for(let i=0;i<=96;i++){
      const u=i/96;
      strip.push([...left(u),...right(u)]);
    }
    marks.push({a,b,color,strip});
  }
  function line(a,b,color,w,d){
    const path=curve('M'+d),strip=[];
    for(let i=0;i<=96;i++){
      const u=i/96,[x,y]=path(u),[x0,y0]=path(unit(u-.008)),[x1,y1]=path(unit(u+.008));
      const r=w*(.39+.14*sin(PI*u)+.027*cos(i*.24))/(hypot(x1-x0,y1-y0)||1);
      strip.push([x+(y1-y0)*r,y-(x1-x0)*r,x-(y1-y0)*r,y+(x1-x0)*r]);
    }
    marks.push({a,b,color,strip});
  }
  // The load-bearing pole first. Four strokes build the frame and the depth
  // of the open doorway. Small overlaps leave no gap along a paper fibre.
  band(.023,.103,'#591622','-139 -4Q-38 -5 139 -4','-139 2Q32 1 139 2');
  band(.116,.148,'#672530','54 -1L54 -87','36 -2L31 -86');
  band(.15,.185,'#672530','35 -87H-55','38 -72H-55');
  band(.19,.215,'#672530','-55 -82L-53 0','-30 -77L-30 -2');
  band(.225,.257,'#351e2b','-36 -4L-34 -75','1 -4L5 -75');
  band(.267,.297,'#351e2b','-2 -75L-4 -4','33 -75L36 -4');
  // The lifted folds of the curtains, first the vermilion and then
  // their two dry, narrow shadows on the fabric.
  band(.305,.337,'#d53026','49 -6L48 -80','39 -6Q38 -18 24 -36L29 -38Q21 -51 11 -80');
  band(.354,.386,'#d53026','-47 -80V-6','-13 -80Q-29 -63 -29 -39L-24 -37Q-34 -30 -41 -6');
  line(.392,.421,'#411526',2,'-46 -6L-29 -37Q-17 -51 -12 -74');
  line(.426,.453,'#411526',2,'12 -76Q14 -56 29 -36L45 -6');
  // A wide return across the eaves. Each half tapers back to a point.
  band(.464,.5,'#c92e22','78 -83C33 -91 44 -104 12 -112L2 -119','76 -78L-3 -78');
  band(.5,.532,'#c92e22','3 -119H-3L-9 -112C-43 -104 -29 -94 -78 -82','2 -78L-73 -78L-78 -82');
  line(.535,.564,'#411526',2.3,'-76 -83Q-22 -69 76 -82');
  // Two different lengths of silk. The bend, not a rectangular crop, carries
  // the loaded point of the brush around the ends of the ribbons.
  band(.573,.598,'#bc2620','44 -80Q81 -83 88 -44T149 -13','44 -80Q79 -61 92 -21Q105 4 149 -13');
  band(.618,.658,'#e53224','48 -84C97 -98 96 -54 130 -47C161 -40 173 -58 193 -49','48 -78C81 -85 95 -51 121 -39C156 -26 159 -52 193 -49');
  // Pen and gold leaf, each with its own growing end. Small secondary strokes
  // are laid in behind the wet edge, never ahead of the larger mass.
  const main=marks.length;
  line(.053,.08,'#91332a',9,'-58 -2H58');
  line(.031,.108,'#411526',2.2,'-131 0L129 1');
  line(.029,.043,'#ffad58',1.5,'-136 -5H-106');
  line(.085,.099,'#ffad58',1.5,'70 -5H116');
  line(.064,.091,'#ed903d',1.9,'-51 -5H51');
  line(.129,.155,'#411526',2.2,'54 -7L56 -79');
  line(.192,.22,'#411526',2.2,'-54 -78L-54 -4');
  line(.374,.398,'#ffad58',1.4,'-43 -46L-41 -71');
  for(let i=0;i<5;i++)line(.394+i*.003,.414+i*.003,'#671321',1.15,(-46+i*5)+' '+(-61-i%3*2)+'l6 '+(-12-i%2*2));
  for(let i=0;i<4;i++)line(.441+i*.003,.465+i*.003,'#5e1329',1.25,(29+i*4)+' '+(-29+i)+'l6 16');
  band(.492,.516,'#ef5736','70 -83Q28 -84 1 -111','70 -83L31 -84L1 -111');
  band(.516,.54,'#ef5736','-4 -114Q-17 -95 -75 -83','-4 -114Q-13 -91 -39 -82L-75 -83');
  band(.499,.526,'#8d1c23','5 -121A5 5 0 0 0 -5 -121','5 -121A5 5 0 0 1 -5 -121');
  line(.512,.532,'#ffad58',1.6,'-3 -110Q-10 -89 -21 -83');
  line(.549,.566,'#ffad58',1.6,'29 -81L65 -83');
  line(.545,.565,'#ed903d',2,'-50 -75L51 -75');
  for(const k of [-1,1]){
    const a=k<0?.534:.564;
    line(a,a+.034,'#ed903d',1.8,(64*k)+' -77V-11');
    line(a,a+.015,'#892424',1.5,(69*k)+' -81V-62');
    band(a+.014,a+.024,'#ae2420',(69*k)+' -67q-8 5 0 8',(69*k)+' -67q8 4 0 8');
    line(a+.022,a+.031,'#ef5b27',3.5,(69*k)+' -60V-49');
  }
  function tip(mark,u){
    const d=unit(u)*96,i=Math.min(95,Math.floor(d));
    const [l,y,r,v]=mark.strip[i].map((x,j)=>mix(x,mark.strip[i+1][j],d-i));
    return [(l+r)*.5,(y+v)*.5,hypot(l-r,v-y)];
  }
  function travel(u){return u+.053*sin(2*PI*u+PI)}
  function position(t){
    for(let j=0;j<main;j++){
      const s=marks[j];
      if(t<s.a){
        if(!j)return [...tip(s,0),0];
        const prev=marks[j-1],a=tip(prev,1),b=tip(s,0);
        const u=unit((t-prev.b)/(s.a-prev.b)),v=u*u*(3-2*u),h=sin(u*PI);
        return [mix(a[0],b[0],v),mix(a[1],b[1],v)-h*13,mix(a[2],b[2],v),h];
      }
      if(t<=s.b)return [...tip(s,travel((t-s.a)/(s.b-s.a))),0];
    }
    return [...tip(marks[main-1],1),0];
  }
  function draw(c,t=1){
    for(let j=0;j<marks.length;j++){
      const s=marks[j];if(t<=s.a)continue;
      const u=travel(unit((t-s.a)/(s.b-s.a)));
      const n=96*u,i=Math.min(Math.floor(n),95),p=s.strip;
      const [a,b,r,d]=p[i].map((x,k)=>mix(x,p[i+1][k],n-i));
      c.beginPath();c.moveTo(p[0][0],p[0][1]);
      for(let k=1;k<=i;k++)c.lineTo(p[k][0],p[k][1]);
      c.lineTo(a,b);
      if(u<1){
        const [x,y,w]=tip(s,u),[X,Y]=tip(s,Math.max(0,u-.02));
        const bulge=Math.min(2.6,w*.16,u*28,(1-u)*52)/(hypot(x-X,y-Y)||1);
        for(let f=1;f<19;f++){
          const m=f/19,g=bulge*(sin(m*PI)+.2*sin(f*7.55+j)+.17*cos(f*14));
          c.lineTo(mix(a,r,m)+(x-X)*g,mix(b,d,m)+(y-Y)*g);
        }
      }
      c.lineTo(r,d);
      for(let k=i;k>=0;k--)c.lineTo(p[k][2],p[k][3]);
      c.closePath();c.fillStyle=s.color;c.fill();
    }
  }
  function paper(){
    // Dry fibres are attached to the paper. They do not crawl when the camera pans.
    const tile=document.createElement('canvas');tile.width=512;tile.height=384;
    const c=tile.getContext('2d'),image=c.createImageData(tile.width,tile.height);
    let seed=921;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    for(let i=0;i<image.data.length;i+=4){
      const v=rand()>.54;
      image.data.set(v?[242,194,137,rand()*42]:[27,8,19,rand()*49],i);
    }
    c.putImageData(image,0,0);
    for(let i=0;i<770;i++){
      const x=rand()*510,y=rand()*391;
      c.fillStyle=i%2?'#190c2440':'#ed9d633a';
      c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*4,y+rand()*23);c.lineTo(x-1.45,y+6);c.fill();
    }
    const raw=document.createElement('canvas');
    raw.width=1440;raw.height=572;
    const g=raw.getContext('2d'),pattern=g.createPattern(tile,'repeat');
    let prev=-1;
    return (c,t)=>{
      const u=Math.min(t,.658);
      if(prev!==u){
        g.clearRect(0,0,raw.width,raw.height);
        g.save();g.translate(600,532);g.scale(4,4);
        g.globalAlpha=.42;g.translate(.36,.52);draw(g,u);g.translate(-.36,-.52);
        g.globalAlpha=1;draw(g,u);g.restore();
        g.save();g.globalCompositeOperation='source-atop';g.fillStyle=pattern;
        g.fillRect(0,0,raw.width,raw.height);g.restore();
        prev=u;
      }
      c.drawImage(raw,-150,-133,360,143);
    }
  }
  const score=t=>unit((t-.061)*1.102);
  function rise(t,a,b){const s=unit((t-a)/(b-a));return s*s*(3-2*s)}
  return {draw,position,paper,score,rise};
})();

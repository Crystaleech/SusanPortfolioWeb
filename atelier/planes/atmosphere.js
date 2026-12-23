/* The covers are painted in a shared 1600 × 900 coordinate system.
   A coarse wet wash below the silhouettes, tooth and pigment above (print.js). */
window.Silhouette = function(rand) {
  const tau=Math.PI*2, pick=(a,b)=>a+(b-a)*rand(), clamp=v=>Math.min(1,Math.max(0,v));
  const step=u=>clamp(u)**2*(3-2*clamp(u));
  const ink=(c,p,color,w)=>{
    if(typeof p==='string')p=new Path2D(p);
    if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke(p)}
    else{c.fillStyle=color;c.fill(p)}
  };
  function dot(c,x,y,r,color,h=r,angle=0){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,h,angle,0,tau);c.fill();
  }
  function ramp(g,colors) {
    colors.forEach((color,i)=>Array.isArray(color)?g.addColorStop(...color):g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  const vert=(c,y,Y,...colors)=>ramp(c.createLinearGradient(0,y,0,Y),colors);
  function aura(c,x,y,w,h,col){
    c.save();c.translate(x,y);c.scale(w,h);
    c.fillStyle=ramp(c.createRadialGradient(0,0,0,0,0,1),[col,col.slice(0,7)+'00']);
    c.fillRect(-1,-1,2,2);c.restore();
  }
  const noise=Float32Array.from({length:65536},()=>rand()*2-1);
  function field(x,y) {
    const ix=Math.floor(x),iy=Math.floor(y),u=x-ix,v=y-iy;
    const m=u*u*(3-2*u),n=v*v*(3-2*v),a=(ix&255)+((iy&255)<<8),b=(a+256)&65535;
    return (noise[a]*(1-m)+noise[(a+1)&65535]*m)*(1-n)+(noise[b]*(1-m)+noise[(b+1)&65535]*m)*n;
  }
  function veil(c,palette,light) {
    const paper=document.createElement('canvas');
    paper.width=800;paper.height=450;
    const ctx=paper.getContext('2d'),data=ctx.createImageData(800,450),p=data.data;
    const lut=palette.map(hex=>hex.match(/../g).map(v=>parseInt(v,16)));
    let i=0;
    for(let y=0;y<900;y+=2)for(let x=0;x<1600;x+=2){
      const f=field(x/271,y/216),k=field(x/115+f*.69,y/94+f*.87);
      const cloud=f*.47+k*.27+field(x/46+k*.5,y/39+f)*.16+
        field(x/17,y/19)*.082+field(x/8,y/7)*.044+field(x/3,y/4)*.025;
      const v=clamp(light(x,y,cloud,f))*(lut.length-1),m=Math.min(Math.floor(v),lut.length-2);
      const a=lut[m],b=lut[m+1],u=v-m;
      for(let j=0;j<3;++j)p[i++]=a[j]+(b[j]-a[j])*u;
      p[i++]=255;
    }
    ctx.putImageData(data,0,0);c.drawImage(paper,0,0,1600,900);
  }
  // Pigment collects in small uneven patches along the edge of a shape.
  function bloom(c,x,y,r,col,n=24){
    for(let i=0;i<n;i++){
      const t=rand()*tau,q=rand(),s=pick(.05,.31)*r*(1.12-.68*q);
      dot(c,x+Math.cos(t)*r*q,y+Math.sin(t)*r*q,s,col,s*pick(.6,1.34),t);
    }
  }
  function dust(c,x,y,w,h,col,n,r){
    c.fillStyle=col;
    for(let i=0;i<n;i++){
      const px=x+rand()*w,py=y+rand()*h,s=.27+r*rand()**4;
      dot(c,px,py,s,col);
    }
  }
  function star(c,x,y,r,col){
    c.save();c.translate(x,y);c.scale(r,r);
    ink(c,'M0 -1.35 Q.08 -.1 1 0 Q.04 .08 0 1.35 Q-.05 .1 -1 0 Q-.04 -.09 0 -1.35',col);c.restore();
  }
  return {tau,pick,step,ink,dot,vert,aura,field,veil,bloom,dust,star};
};

// The clock in prologue.js starts while the keyhole is still inside the console.
exports.zhuguang=({L,R,sr,rand})=>{
 const {sin,PI,exp,sqrt}=Math;
 function voice(start,len,pan,fn){
   let k=Math.floor(sr*start), l=0,h=0,mid=0;
   for(let j=0;j<sr*len&&k<L.length;j++,k++){
     const t=j/sr,n=rand()*2-1;
     l+=.015*(n-l);mid+=.081*(n-mid);h+=.27*(n-h);
     const p=typeof pan==='function'?pan(t/len):pan;
     const y=fn(t,t/len,l,mid,h)*Math.min(1,j/104,(len-t)*84);
     L[k]+=y*sqrt(1-p);R[k]+=y*sqrt(1+p);
   }
 }
 const wave=(t,f)=>sin(t*f*2*PI);
 const ring=(t,g,p,f,rate)=>voice(t,2.3,p,(u,s,l,m,h)=>{
   const edge=(h-l)*exp(-u*68)*.68;
   return g*(wave(u,f)*exp(-u*rate)+edge+.43*wave(u,f*2.74)*exp(-u*rate*1.61)+.17*wave(u,f*4.32)*exp(-u*rate*2.57));
 });
 voice(.1,8.5,.1,(u,s,l,m)=> (l*.096+.002*wave(u,76))*sin(PI*s));
 // Brass pins slide, then the lock turns through a quarter circle.
 for(const [t,g,p] of [[.39,.035,-.1],[1.12,.05,.12],[1.29,.037,-.18],[1.51,.09,.04],[1.58,.038,.14]]){
   ring(t,g,p,312+rand()*108,24);
   voice(t,.21,p,(u,s,l,m,h)=>((h-m)*.51+wave(u,126-u*245)*.066)*exp(-u*45));
 }
 voice(1.5,1.62,u=>.2-u*.56,(u,s,l,m)=>sin(PI*s)**2*(l*.72+(m-l)*.041+wave(u,72+u*8)*.026));
 voice(2.03,1.05,.4,(u,s,l,m)=>sin(PI*s)*(.025*wave(u,127-u*19)+.23*l));
 // Space opens into the gallery. Two light porcelain taps precede the celesta.
 ring(3.13,.016,-.65,879,4.6);
 voice(3.56,2.54,u=>u-.54,(u,s,l,m)=>sin(PI*s)**3*(l*.37+m*.035+wave(u,108.3)*.014));
 ring(4.37,.028,-.31,587.33,2.6);ring(4.49,.011,.21,878.1,3.4);
 ring(5.46,.039,.36,1174.66,1.63);ring(5.49,.021,.31,1760.31,2.01);
 ring(6.23,.009,.17,1320,2.25);
};
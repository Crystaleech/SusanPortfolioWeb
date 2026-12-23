// Background plates stay intact. The canvas only draws the moving details.
window.createWeather=(canvas,scenery)=>{
  const ctx=canvas.getContext('2d');
  let w,h,frame,prev=0,time=0,world,paused,px=0,py=0,tx=0,ty=0;
  // Geometry below uses the same 645 × 363 coordinates as the colour studies.
  // Account for object-fit cropping and parallax before placing accents.
  let plane,openedAt=0;
  const glint=new Path2D('M-10 0Q0 -.5 0 -8Q.5 -.6 12 0Q0 .5 0 6Q0 .4 -10 0');
  const petal=new Path2D('M-6 0Q-1 -4 6 1Q1 4 -6 0Z');
  function align(){
    const img=scenery.querySelector('img');
    if(!img||!w||!h){plane=null;return}
    const [cx,cy]=getComputedStyle(img).objectPosition.split(' ').map(n=>parseFloat(n)/100);
    const s=Math.max(img.offsetWidth/645,img.offsetHeight/363);
    plane={image:img,x:scenery.offsetLeft+(img.offsetWidth-645*s)*cx,y:scenery.offsetTop+(img.offsetHeight-363*s)*cy,s};
  }
  function illuminate(){
    if(!plane||time-openedAt<.85)return;
    const {x,y,s}=plane;
    const t=time-openedAt-.85,fade=Math.min(1,t*1.8);
    ctx.save();ctx.translate(x-px*8,y-py*6);ctx.scale(s,s);
    ctx.lineCap='round';
    const shine=(u,v,a,size=1)=>{
      const k=Math.max(0,Math.cos(t*1.48+a))**8;
      if(k<.01)return;
      ctx.save();ctx.translate(u,v);ctx.scale(k*size,k*size);
      ctx.globalAlpha=k*fade;ctx.fillStyle='#fff9d4';ctx.fill(glint);ctx.restore();
    };
    switch(world){
      case 'wonder':
        // A broken ripple on each side of the sedan chair's reflection.
        ctx.translate(440,233.4);
        for(let j=0;j<3;j++){
          const u=(t/8.6+j/3)%1,r=16+111*u;
          ctx.globalAlpha=Math.sin(Math.PI*u)*fade*.67;
          ctx.lineWidth=.98-u*.61;
          ctx.strokeStyle=j%2?'#fff7e4':'#794138';
          for(const [a,b] of [[.18,1.38],[1.6,2.89],[3.57,4.39],[5.42,6.22]]){
            ctx.beginPath();ctx.ellipse(0,2+u*5,r,r*.046,0,a-u*.18,b-u*.18);ctx.stroke();
          }
        }
        break;
      case 'court':
        // Gold leaf drifts down the gap, turning from foil to shadow.
        for(let j=0;j<11;j++){
          const u=(t/(6+j*.53)+.287*j)%1;
          ctx.save();
          ctx.translate(375+(j%5)*21-33*u+13*Math.sin(9*u+j),49+247*u);
          ctx.rotate(j+5*u+Math.cos(j+11*u));ctx.scale(.43+.21*(j%3),Math.sin(15*u+j));
          ctx.globalAlpha=fade*.85*Math.sin(u*Math.PI);
          ctx.fillStyle=Math.sin(15*u+j)>0?'#ffdf7c':'#9f4c15';
          ctx.beginPath();ctx.moveTo(-5,-2);ctx.lineTo(6,-.6);ctx.lineTo(-.4,2);ctx.fill();ctx.restore();
        }
        shine(354,31,1,.85);
        break;
      case 'moderator':{
        ctx.beginPath();ctx.moveTo(319,133);ctx.lineTo(587,24);ctx.lineTo(596,182);ctx.lineTo(309,249);ctx.closePath();ctx.clip();
        const u=(t*.17+.26)%1;
        ctx.globalAlpha=.23*fade;ctx.fillStyle='#ffe2bb';
        ctx.transform(1,-.404+.17*u,0,1,311,131+121*u);
        ctx.fillRect(0,0,297,.8);ctx.fillRect(0,2,297,.35);
        break;
      }
      case 'magnets':
        // A handful of seeds cross the gap below the wordmark.
        for(let j=0;j<6;j++){
          const u=(t/(11+1.3*j)+.324*j)%1;
          ctx.save();
          ctx.translate(201+u*413,221+9*j-64*u+11*Math.sin(j+u*8));
          ctx.rotate(-.6+.55*Math.sin(10*u+j));ctx.scale(.38+j*.073,Math.cos(u*14+j));
          ctx.globalAlpha=.87*fade*Math.sin(u*Math.PI);
          ctx.fillStyle=j%2?'#faffde':'#dfed4d';ctx.fill(petal);
          ctx.restore();
        }
        break;
      case 'vere':
        for(let j=0;j<6;j++){
          const u=(t*.111+.17*j)%1,d=(1-u)*6.2;
          ctx.fillStyle=j%2?'#ffb5be':'#8175be';
          ctx.globalAlpha=fade*Math.sin(Math.PI*u)*.78;
          ctx.fillRect(397-45*u+4*Math.cos(7*u+j),76+136*u,d,d);
        }
        shine(412,67,-.8,.68);
        break;
      case 'milk':
        for(let j=0;j<9;j++){
          const u=(t/1.85+.017*j)%1;
          ctx.globalAlpha=fade*Math.sin(Math.PI*u)*.83;
          ctx.fillStyle='#fffce4';ctx.beginPath();
          ctx.ellipse(517+17*(j%3)+u*(46+j*5),201-(46+j*6)*4*u*(1-u)+20*u,1.4+j%3,.81+j*.09,Math.atan(5*u-2.5),0,2*Math.PI);ctx.fill();
        }
        shine(410,189,2,.62);shine(494,89,-.15,.69);
        break;
      case 'five':
        shine(498,180,-.75,.58);shine(419,196,1.4,.8);
        break;
      case 'sushi':
        ctx.fillStyle='#ffe7a1';
        for(let j=0;j<9;j++){
          ctx.globalAlpha=fade*(.5+.4*Math.sin(t*2+j*7));
          const y=j<4?163+j*2.14:206+(j-4)*4;
          ctx.fillRect(215+13*Math.sin(j*39+t*.8),y,6+4*Math.cos(j*23+t),.66);
        }
        shine(451,115,1.5,.87);shine(312,188,-.5,.75);shine(418,105,2,.48);
    }
    ctx.restore();
  }
  function resize(){
    const ratio=Math.min(1.65,devicePixelRatio);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);align();
  }
  function run(now){
    if(paused||document.hidden)return;
    frame=requestAnimationFrame(run);
    if(now-prev<23)return;
    const dt=Math.max(0,Math.min(.05,(now-prev)/1000));
    time+=dt;prev=now;
    px+=(tx-px)*.11;py+=(ty-py)*.11;
    scenery.style.transform='translate3d('+(-px*8)+'px,'+(-py*6)+'px,0)';
    ctx.clearRect(0,0,w,h);
    illuminate();
    ctx.globalAlpha=1;
  }
  function sync(){
    cancelAnimationFrame(frame);
    if(!paused && (!w || !h || canvas.clientWidth!==w || canvas.clientHeight!==h))resize();
    if(!paused&&!document.hidden){prev=performance.now();frame=requestAnimationFrame(run)}
    else {scenery.style.transform='';ctx.clearRect(0,0,w,h)}
  }
  resize();
  window.addEventListener('resize',resize);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse'&&w>720){tx=e.clientX/w*2-1;ty=e.clientY/h*2-1}
  },{passive:true});
  return {set(id,stop){if(world!==id||!plane||scenery.firstChild!==plane.image)openedAt=time;world=id;paused=stop;sync();if(!paused)align()}};
};

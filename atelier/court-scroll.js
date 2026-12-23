/* One reversible scroll score for the reading room. No wheel interception,
   timers or special scrolling container — keys, links and touch are identical. */
(()=>{
  'use strict';
  const $=s=>document.querySelector(s);
  const all=s=>[...document.querySelectorAll(s)];
  const pref=matchMedia('(prefers-reduced-motion: reduce)');
  const desk=$('.court-silk'), ctx=desk.getContext('2d');
  const coverArt=$('.hero-image'),book=$('.page'), paint=$('.ed-paint'), logo=$('.ed-lettering');
  const front=$('.ed-front'), pair=$('.ed-pair'), end=$('.court-end');
  const hand=$('.court-deal'), cards=all('.court-card');
  const headings=all('h2,.step-card h3,.status-card h3');
  const table=$('.iter-table');
  const keys=Array.from(table.tHead.rows[0].cells,x=>x.textContent);
  for(const row of table.tBodies[0].rows){
    for(const cell of row.cells)cell.dataset.key=keys[cell.cellIndex];
  }
  table.classList.add('has-labels');

  // Each row describes the hand at an actual passage in the original design
  // record. Coordinates are in card widths/heights, not viewport pixels.
  // Left to right: the direct attack, suspicion and the private letter.
  // Each card stores [lateral offset %, vertical offset %, fan angle, flip angle].
  const score=[
    ['.court-acts',         [-9,28,-5,180],[7,21,4,180],[0,14,2,180]],
    ['#overview p',         [-45,9,-20,180],[45,6,19,180],[0,-4,-4,180]],
    ['#initial h2',         [-61,9,-22,180],[52,6,18,180],[-6,-8,-5,0]],
    ['#initial p:nth-of-type(3)',[-53,6,-23,180],[51,6,20,180],[-3,-16,0,180]],
    ['#initial p:nth-of-type(5)',[-64,9,-26,0],[59,8,23,180],[0,-6,0,180]],
    ['#initial p:nth-of-type(6)',[-69,3,-16,0],[40,12,17,180],[8,-11,6,0]],
    ['#initial p:nth-of-type(7)',[-58,12,-23,0],[46,-13,11,0],[-25,14,-9,0]],
    ['#iteration1 h2',     [-66,-6,-33,0],[49,13,24,0],[6,-13,14,180]],
    ['#iteration1 article:nth-child(2)',[-28,23,16,180],[31,-11,-11,0],[-12,6,-21,0]],
    ['#iteration1 article:nth-child(3)',[-6,7,-5,180],[7,2,5,180],[-1,-3,-2,180]],
    ['#iteration1 article:nth-child(4)',[6,6,4,180],[13,1,10,180],[-19,-5,-6,0]],
    ['#iteration1 article:nth-child(4) p:nth-child(5)',[10,8,2,180],[45,0,14,0],[-30,5,-13,0]],
    ['#iteration1 .timeline-note',[-40,9,-18,180],[46,3,16,0],[-4,-6,-6,0]],
    ['#iteration2 h2',      [-61,-10,-20,0],[55,1,17,180],[3,12,-4,0]],
    ['#iteration2 article:nth-child(2)',[-32,16,-20,0],[32,-5,14,180],[0,0,0,180]],
    ['#iteration2 article:nth-child(3)',[-135,60,-50,180],[50,0,14,0],[-26,3,-12,0]],
    ['#iteration2 article:nth-child(4)',[-230,86,-65,180],[36,-13,12,0],[-28,14,-14,0]],
    ['#iteration2 .timeline-note',[-250,80,-75,180],[29,3,9,0],[-28,7,-9,0]]
  ].map(([s,...pose])=>({el:$(s),pose}));
  const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  const mix=(a,b,p)=>a+(b-a)*p;
  const top=el=>{let y=0;for(;el;el=el.offsetParent)y+=el.offsetTop;return y};
  let width,height,narrow,ribbon,heroHeight,headY,coverY,finalY,tableY,frame;
  const emphasis=new WeakMap();
  function measure(){
    width=desk.clientWidth;height=desk.clientHeight;narrow=width<=760;
    if(!height||!width)return;
    const dpr=Math.min(1.5,devicePixelRatio);
    desk.width=Math.ceil(width*dpr); desk.height=Math.ceil(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    heroHeight=front.clientHeight;
    headY=headings.map(top);
    coverY=top(pair)+pair.clientHeight*.5;
    finalY=top($('#reflection'));tableY=top($('#iterations'));
    for(const beat of score) beat.y=top(beat.el);
    const rules=$('#current'),gameplay=$('#gameplay'),acts=$('.court-acts');
    const left=(width-acts.clientWidth)/2, span=acts.clientWidth;
    const caption=top($('.video-info'));
    // The carpet funnels past the raven, dips under the box art, then winds
    // beneath the cards. All crossings are in the gutters between passages.
    const knots=[
      [heroHeight-100,.44,.135], [heroHeight+24,.27,.056],
      [top(pair)-21,.075,.011],[coverY,.195,.105],
      [top(rules)-19,.34,.020],[top(rules)+35,.665,.025],
      [top(rules)+rules.clientHeight*.49,.804,.11],
      [top(gameplay)+32,.981,.009],[caption-95,.74,.041],
      [caption,.5,.009],[top(acts)-45,.5,.006],[top(acts)+13,.28,.016],[top($('#initial')),.115,.102],
      [score[6].y,.327,.014],[score[8].y,.125,.077],
      [score[11].y,.241,.011],[score[13].y,.115,.094],
      [score[15].y,.30,.016],[score[17].y,.145,.055],
      [tableY,-.04,.01],[finalY,-.078,.023],[finalY+height*.8,-.049,0]
    ].map(([y,u,r])=>[y,narrow?left*.43:left+u*span,narrow?2:r*span]);
    // Trace two sides of a taper rather than stroking one uniform curve.
    function path(a,b){
      const s=new Path2D();
      function trace(pts,k,close){
        let [y,x,w]=pts[0];
        if(close)s.lineTo(x+k*w,y);else s.moveTo(x+k*w,y);
        for(const [yy,xx,ww] of pts.slice(1)){
          const m=mix(y,yy,.5);
          s.bezierCurveTo(x+k*w,m,xx+k*ww,m,xx+k*ww,yy);
          y=yy;x=xx;w=ww;
        }
      }
      trace(knots,a,false);if(b!==undefined){trace([...knots].reverse(),b,true);s.closePath()}
      return s;
    }
    ribbon=[path(-1,1),path(-.65,.07),path(.04,.98),path(-.91),path(.91)];
    draw();
  }
  function silk(y){
    ctx.clearRect(0,0,width,height);
    if(y+height<=heroHeight-100||y>finalY+height)return;
    ctx.save();ctx.translate(0,-y);
    const pool=ctx.createRadialGradient(width*.22,y+height*.43,0,width*.22,y+height*.43,width*.57);
    pool.addColorStop(0,'#861b2e42');pool.addColorStop(1,'#64072200');
    ctx.fillStyle=pool;ctx.fillRect(0,y,width,height);
    const gold=ctx.createLinearGradient(0,y,0,y+height);
    gold.addColorStop(0,'#b96b3e42');gold.addColorStop(.38,'#ce8d507a');
    gold.addColorStop(.51,'#ffcf81e6');gold.addColorStop(.61,'#bf6c4985');gold.addColorStop(1,'#ca805120');
    for(const [i,color] of ['#94122c68','#c71d322e','#50092166'].entries()){
      ctx.fillStyle=color;ctx.fill(ribbon[i])
    }
    ctx.strokeStyle=gold;ctx.lineWidth=1.05;ctx.stroke(ribbon[3]);ctx.stroke(ribbon[4]);
    ctx.restore()
  }
  function deal(y){
    if(y+height<score[0].y||y>tableY)return;
    const t=narrow?score[0].y+ease((y+height*.82-score[0].y)/(hand.clientHeight*.89))*(score[2].y-score[0].y):y+height*.46;
    let i=1;while(i<score.length-1&&score[i].y<t)i++;
    const a=score[i-1],b=score[i];
    // A short hold between beats lets a reader pause on the face of a card.
    const p=ease((t-a.y)/Math.max(1,b.y-a.y)*1.25-.1);
    cards.forEach((el,j)=>{
      const [x,h,spin,turn]=a.pose[j].map((n,k)=>mix(n,b.pose[j][k],p));
      const lift=Math.sin(turn*Math.PI/180);
      el.style.cssText='--x:'+x+'%;--y:'+(h-9*lift)+'%;--spin:'+spin+'deg;--turn:'+turn+'deg;'+
       'opacity:'+ease((x+142)/72)+';--shine:'+(1+.36*lift);
    })
  }
  function draw(){
    frame=0;
    if(!height||!width)return;
    const y=window.scrollY;
    silk(y);
    if(y<=heroHeight+height){
      const p=ease(y/heroHeight);
      paint.style.transform='translateY('+p*11+'%) scale('+(1+p*.25)+')';
      logo.style.translate='0 '+(-36*p)+'%';logo.style.opacity=1-ease(p*1.72);
    }
    const cover=1-ease((height*.89+y-coverY)/(height*.51));
    coverArt.style.transform='translateY('+44*cover+'px) rotate('+(-5-13*cover)+'deg)';
    end.style.setProperty('--drift',6-12*ease((y+height-finalY)/(height*1.32))+'%');
    headings.forEach((el,i)=>{
      const distance=(headY[i]-y)/height;
      const p=ease((distance-.62)/.37);
      if(emphasis.get(el)!==p){
        emphasis.set(el,p);
        el.style.translate='0 '+p*19+'px';
        el.style.opacity=1-.57*p;
      }
      if(el.tagName==='H3'&&distance>-.2&&distance<1)el.style.setProperty('--gem',.45+ease(1-Math.abs(distance-.4)*2.3)*.67);
    });
    deal(y);
  }
  function request(){if(!frame&&!pref.matches)frame=requestAnimationFrame(draw)}
  function reset(){
    cancelAnimationFrame(frame);frame=0;
    if(pref.matches){
      for(const el of [paint,logo,coverArt,end,...cards,...headings]){
        el.removeAttribute('style');emphasis.delete(el);
      }
      return
    }
    measure();
  }
  addEventListener('scroll',request,{passive:true});
  addEventListener('resize',reset,{passive:true});
  addEventListener('pageshow',reset);
  pref.addEventListener('change',reset);
  new ResizeObserver(reset).observe(book);
  reset();
})();

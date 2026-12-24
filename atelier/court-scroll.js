/* Leave reading, keyboard navigation and touch entirely to the browser.
   The page is stationary artwork; only the hand can change between passages. */
(()=>{
  'use strict';
  const $=s=>document.querySelector(s);
  const book=$('.page'), silk=$('.court-silk'), hand=$('.court-deal');
  const cards=[...hand.querySelectorAll('.court-card')];
  const animated=matchMedia('(min-width:761px) and (prefers-reduced-motion:no-preference)');
  const table=$('.iter-table');
  const keys=Array.from(table.tHead.rows[0].cells,x=>x.textContent);
  for(const row of table.tBodies[0].rows){
    for(const cell of row.cells)cell.dataset.key=keys[cell.cellIndex];
  }
  table.classList.add('has-labels');

  // Reveal the letter, attack and suspicion as their rules are introduced.
  // The first revision pares the hand down; the second retires direct attacks.
  // Each pose is [lateral %, vertical %, fan angle, flip angle].
  const score=[
    ['#overview',                        [-52,9,-18,180],[52,6,18,180],[0,-4,-4,180]],
    ['#initial h2',                      [-55,9,-20,180],[52,6,18,180],[-5,-8,-5,0]],
    ['#initial p:nth-of-type(5)',        [-66,4,-20,0],[52,6,18,180],[5,-6,2,0]],
    ['#initial p:nth-of-type(7)',        [-66,4,-20,0],[59,-4,16,0],[-4,6,-5,0]],
    ['#iteration1 h2',                   [-50,8,-15,0],[49,6,14,0],[-3,-5,-4,0]],
    ['#iteration1 article:nth-child(3)', [-40,10,-14,180],[45,0,14,0],[-12,0,-8,0]],
    ['#iteration2 article:nth-child(3)', [-62,17,-21,180],[36,-8,12,0],[-28,9,-10,0]]
  ].map(([s,...pose])=>({el:$(s),pose}));

  // Project the runner from the same 1600 × 900 plate as the cover. The
  // foreground card cuts diagonally across the runner's right gold piping.
  const wash=document.createElement('canvas');
  wash.className='court-water';
  wash.setAttribute('aria-hidden','true');
  silk.after(wash);
  function spill(paint,landing,textTop,narrow){
    const W=paint.clientWidth,H=paint.clientHeight;
    const [ox,oy]=getComputedStyle(paint).backgroundPosition.split(' ').map(v=>parseFloat(v)/100);
    const portrait=H<paint.parentElement.clientHeight-1;
    const scale=Math.max(W/1600,H/900);
    const s=scale*1.066, x0=(W-1600*scale)*ox-52.8*scale, y0=(H-900*scale)*oy-29.7*scale;
    const project=y=>y0+y*s;
    const banks=y=>{
      const v=(y-y0)/s;
      const l=1048-(v-441)*577/504;
      const r=Math.min(1119+(v-441)*145/504,1207-(v-627)*341/287);
      return [x0+l*s,x0+r*s];
    };
    const start=Math.max(project(646),H*(portrait ? .62 : .73));
    const end=H*(portrait ? .94 : .96);
    const bend=start+(end-start)*.65;
    for(const [key,value] of [['first-step',start],['last-step',(start+bend)/2],['waterline',end]]){
      paint.style.setProperty('--'+key,value+'px');
    }
    const [mouth,cx,radius]=landing;
    const distance=mouth-bend;
    const mix=(a,b,t)=>a+(b-a)*t;
    const clearance=Math.max(0,W/H-2.25)*.26;
    // Carry the angle of the last stair into the current. Leave the first
    // line of the introduction clear even when it wraps to four lines.
    function bank(k){
      const at=y=>mix(...banks(y),(k+1)*.5);
      const x=at(bend),tip=cx+k*radius;
      const points=[[at(start),start],[x,bend]];
      if(narrow){
        // On phones the seal is above the copy. Curve back underneath it.
        const elbow=W*(.21+.069*k), reach=distance*.22;
        points.push([x-reach*1.16,bend+reach],[elbow-W*.10,bend+distance*.41],
          [elbow,bend+distance*.54],[elbow+W*.10,bend+distance*.67],
          [tip,mouth-distance*.2],[tip,mouth]);
      }else{
        const run=Math.min(distance*.43,Math.max(0,x-tip)*.46);
        points.push([x-run*1.16,bend+run],[tip,Math.min(mouth-distance*.51,textTop-distance*(.26+clearance))],[tip,mouth]);
      }
      return points;
    }
    const edge=(k,reverse=false)=>{
      const [a,b,...curve]=bank(k);
      if(!reverse)return 'M'+a+'L'+b+'C'+curve;
      return 'L'+curve.pop()+'C'+curve.reverse().concat([b])+'L'+a;
    };

    // Print a short wash over the continuous river. Fade this layer out
    // before the crow, so the long ribbon retains its quiet paper texture.
    const ratio=Math.min(devicePixelRatio,1.65);
    wash.style.top=start+'px';wash.style.height=(mouth-start)+'px';
    wash.width=Math.ceil(W*ratio);wash.height=Math.ceil((mouth-start)*ratio);
    const c=wash.getContext('2d');
    c.scale(wash.width/W,wash.height/(mouth-start));c.translate(0,-start);
    const ink=(color,d)=>{c.fillStyle=color;c.fill(new Path2D(d))};
    const color=c.createLinearGradient(0,start,0,mouth);
    color.addColorStop(0,'#ac1724');color.addColorStop(.39,'#91152a');
    color.addColorStop(.74,'#601028');color.addColorStop(1,'#480c21');
    const shape=(a,b)=>edge(a)+edge(b,true)+'Z';
    ink(color,shape(-1,1));
    ink('#530b233b',shape(.24,.99));
    ink('#eb49321f',shape(-.79,-.29));
    ink('#6308214d',shape(-.97,-.83));
    // Laid gold and reflected light. Vary the width independently on each bank.
    ink('#efa340bc',shape(-.987,-.953));
    ink('#ffca649c',shape(-.924,-.913));
    ink('#e9a34499',shape(.966,.99));
    // Lines of the stair nosings break into shorter brush marks on the water.
    for(let i=22;i<34;i++){
      const y=project(441+4.3*i+.29*i*i);
      if(y<start||y>bend+11*s)continue;
      const [l,r]=banks(y),w=r-l;
      const f=Math.min(1,(y-start)/(bend-start));
      const a=l+w*.12*f,b=r-w*.08*f;
      ink('#450f24a8',`M${a} ${y}q${w*.37} ${f*4} ${b-a} 0l${-15*s} ${4*s}Q${l+w*.5} ${y+7*s} ${a} ${y+1*s}Z`);
      ink('#ffb05366',`M${l} ${y}l${w*(1-f*.74)} 0 -${w*.22} ${s}Z`);
    }
    // Broken reflections inherit the spacing of the final risers, then
    // drift apart. Place them between the banks, not in screen coordinates.
    const point=(k,t)=>{
      const curve=bank(k);
      if(narrow)t*=2;
      const i=t>1?4:1;
      if(i===4)t--;
      const [a,b,d,e]=curve.slice(i),u=1-t;
      return a.map((v,j)=>v*u*u*u+3*b[j]*t*u*u+3*d[j]*t*t*u+e[j]*t*t*t);
    };
    c.save();
    c.clip(new Path2D(shape(-.985,.985)));
    const gold='#ffd47ce6',red='#fd775477',wine='#480d22a1';
    const flecks=[
      [.016,-.96,.18,3.2,wine],[.014,-.85,-.37,1.6,red],[.021,.3,.92,2.3,wine],
      [.054,-.2,.5,2.2,red],[.063,.36,.63,1.6,gold],[.072,.18,.32,1.4,red],
      [.102,-.85,-.14,3.3,wine],[.101,-.78,-.48,1.75,gold],[.115,-.53,-.35,1.6,red],
      [.15,-.25,.87,2.9,wine],[.153,.42,.84,1.2,red],[.182,.62,.74,1.9,gold],
      [.208,-.97,-.27,2.7,red],[.218,-.64,-.27,1.45,gold],[.239,-.8,-.69,1.7,gold],
      [.28,-.26,.43,2.5,wine],[.298,.27,.61,1.9,red],[.318,.17,.36,1.55,gold],
      [.37,-.78,-.31,1.8,red],[.381,-.6,-.49,2.1,gold],[.435,-.25,.48,2.3,wine],
      [.46,.04,.4,1.45,red],[.496,.43,.6,1.7,gold],[.57,-.77,-.38,1.9,red],
      [.594,-.74,-.58,1.35,gold],[.682,-.04,.45,1.5,red]
    ];
    for(const [t,k,j,weight,pigment] of flecks){
      const [x,y]=point(k,t),len=point(j,t)[0]-x,h=weight*Math.max(.82,s)*1.28;
      ink(pigment,`M${x} ${y}l${len*.63} ${-h*.62} ${len*.37} ${h*.1} -${len*.41} ${h} -${len*.18} ${-h*.23}Z`);
    }
    c.restore();
    const fade=c.createLinearGradient(0,bend,0,mouth);
    fade.addColorStop(0,'#000');fade.addColorStop(.96,'transparent');
    c.globalCompositeOperation='destination-in';c.fillStyle=fade;c.fillRect(0,start,W,mouth-start);
    c.globalCompositeOperation='source-over';c.resetTransform();
    window.PocketPrint?.(c,.43,'court');
    return edge;
  }

  // Draw the silk as a single document-sized vector on layout changes. Its
  // folds travel with the paper, without repainting a full fixed canvas.
  function ribbon(){
    const paint=$('.ed-paint');
    if(!paint.clientWidth||!paint.clientHeight)return;
    const bookTop=book.getBoundingClientRect().top;
    const top=el=>el.getBoundingClientRect().top-bookTop;
    const pair=$('.ed-pair'),acts=$('.court-acts');
    const rules=$('#current'),gameplay=$('#gameplay');
    const caption=top($('.video-info')),coverY=top(pair)+pair.clientHeight*.5;
    const finalY=top($('#reflection'));
    const narrow=innerWidth<=760,span=acts.clientWidth,left=(book.clientWidth-span)/2;
    const knots=[
      [coverY,.195,.105],
      [top(rules)-19,.34,.020],[top(rules)+35,.665,.025],
      [top(rules)+rules.clientHeight*.49,.804,.11],
      [top(gameplay)+32,.981,.009],[caption-95,.74,.041],
      [caption,.5,.009],[top(acts)-45,.5,.006],[top(acts)+13,.28,.016],
      [top($('#initial')),.115,.102],[top($('#initial p:nth-of-type(7)')),.327,.014],
      [top($('#iteration1 article:nth-child(2)')),.125,.077],
      [top($('#iteration1 article:nth-child(4) p:nth-child(5)')),.241,.011],
      [top($('#iteration2')),.115,.094],[top($('#iteration2 article:nth-child(3)')),.30,.016],
      [top($('#iteration2 .timeline-note')),.145,.055],
      [top($('#iterations')),-.04,.01],[finalY,-.078,.023],[book.clientHeight,-.049,0]
    ].map(([y,u,r])=>[y,narrow?left*.43:left+u*span,narrow?2:r*span]);

    const bird=$('.ed-lead .ed-drawing')||$('.ed-lead');
    const box=bird.getBoundingClientRect();
    const landing=[top(bird)+box.height*.52,box.left+box.width*.5,narrow?box.width*.13:span*.012];
    const textTop=top($('.ed-lead .description'));
    if(narrow)knots.unshift([textTop-7,left*.43,3.2]);
    knots.unshift(landing);
    const head=spill(paint,landing,textTop,narrow);
    function edge(points,k,back=false){
      let [y,x,w]=points[0],d=back?'L'+[x+k*w,y]:head(k);
      for(const [yy,xx,ww] of points.slice(1)){
        const m=(y+yy)/2;
        d+='C'+[x+k*w,m,xx+k*ww,m,xx+k*ww,yy].join(' ');
        y=yy;x=xx;w=ww;
      }
      return back?d+head(k,true):d;
    }
    const reverse=knots.slice().reverse();
    const layers=[[-1,1,'#94122c68'],[-.65,.07,'#c71d322e'],[.04,.98,'#50092166'],[-.91],[.91]];
    silk.replaceChildren(...layers.map(([a,b,fill])=>{
      const path=document.createElementNS(silk.namespaceURI,'path');
      path.setAttribute('d',edge(knots,a)+(fill?edge(reverse,b,true)+'Z':''));
      path.setAttribute('fill',fill||'none');
      if(!fill)path.setAttribute('stroke','#e8a96082');
      return path;
    }));
  }

  let active=-1,timer;
  function show(index,animate){
    if(active===index)return;
    active=index;
    hand.classList.toggle('turning',animate);
    hand.classList.toggle('discarded',index===score.length-1);
    cards.forEach((card,j)=>{
      const [x,y,spin,turn]=score[index].pose[j];
      card.style.cssText='--x:'+x+'%;--y:'+y+'%;--spin:'+spin+'deg;--turn:'+turn+'deg';
    });
  }

  function settle(animate=true){
    // The turn must cross a small buffer in either direction. Rocking the
    // wheel back and forth near a paragraph will not undo the same reveal.
    const line=innerHeight*.54,buffer=animate?Math.min(54,innerHeight*.07):0;
    let i=Math.max(0,active);
    while(i<score.length-1&&score[i+1].el.getBoundingClientRect().top<line-buffer)i++;
    while(i>0&&score[i].el.getBoundingClientRect().top>line+buffer)i--;
    show(i,animate);
  }
  function read(){
    clearTimeout(timer);
    timer=setTimeout(settle,135);
  }
  function reset(){
    clearTimeout(timer);
    if(!animated.matches){
      removeEventListener('scroll',read);
      active=-1;
      hand.classList.remove('turning','discarded');
      for(const card of cards)card.removeAttribute('style');
      return;
    }
    settle(false);
    addEventListener('scroll',read,{passive:true});
  }
  animated.addEventListener('change',reset);
  new ResizeObserver(()=>{ribbon();reset()}).observe(book);
  addEventListener('pageshow',reset);
  reset();
})();

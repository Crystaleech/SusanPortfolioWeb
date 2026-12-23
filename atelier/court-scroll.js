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

  // Draw the silk as a single document-sized vector on layout changes. Its
  // folds travel with the paper, without repainting a full fixed canvas.
  function ribbon(){
    const bookTop=book.getBoundingClientRect().top;
    const top=el=>el.getBoundingClientRect().top-bookTop;
    const front=$('.ed-front'),pair=$('.ed-pair'),acts=$('.court-acts');
    const rules=$('#current'),gameplay=$('#gameplay');
    const caption=top($('.video-info')),coverY=top(pair)+pair.clientHeight*.5;
    const heroHeight=front.clientHeight, finalY=top($('#reflection'));
    const narrow=innerWidth<=760,span=acts.clientWidth,left=(book.clientWidth-span)/2;
    const knots=[
      [heroHeight-100,.44,.135],[heroHeight+24,.27,.056],
      [top(pair)-21,.075,.011],[coverY,.195,.105],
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

    function edge(points,k,move){
      let [y,x,w]=points[0],d=move+(x+k*w)+' '+y;
      for(const [yy,xx,ww] of points.slice(1)){
        const m=(y+yy)/2;
        d+='C'+[x+k*w,m,xx+k*ww,m,xx+k*ww,yy].join(' ');
        y=yy;x=xx;w=ww;
      }
      return d;
    }
    const reverse=knots.slice().reverse();
    const layers=[[-1,1,'#94122c68'],[-.65,.07,'#c71d322e'],[.04,.98,'#50092166'],[-.91],[.91]];
    silk.replaceChildren(...layers.map(([a,b,fill])=>{
      const path=document.createElementNS(silk.namespaceURI,'path');
      path.setAttribute('d',edge(knots,a,'M')+(fill?edge(reverse,b,'L')+'Z':''));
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

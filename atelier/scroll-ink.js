/* Two scrolls, one native reading surface. Artwork is keyed to paragraphs,
   never to wheel ticks; readers may move either way or jump by chapter. */
(() => {
  'use strict';
  const body = document.querySelector('main');
  const wonder = document.documentElement.dataset.edition === 'wonder';
  const select = (q, root = body) => root.querySelector(q);
  const many = (q, root = body) => [...root.querySelectorAll(q)];
  const make = (tag, className) => {
    const node = document.createElement(tag);
    node.className = className;
    return node;
  };
  const art = (name, html = '') => {
    const el = make('div', 'ink-art '+name);
    el.setAttribute('aria-hidden','true');
    el.innerHTML = html;
    return el;
  };

  // Broken pigment along each ridge, drawn at a fixed paper scale. The skiff
  // uses the lacquer and brush phases painted for the actual title sequence.
  function landscape() {
    const canvas = make('canvas','ink-valley');
    const w = canvas.width = 1920, h = canvas.height = 460;
    const c = canvas.getContext('2d');
    let seed = 132;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const wash = (...colors) => {
      const g = c.createLinearGradient(0,0,0,h);
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
      return g;
    };
    function ridge(points,color,rough) {
      function cut(a,b,x,y) {
        if (x-a < 3) {c.lineTo(x,y); return}
        const mid = (a+x)/2, level = (b+y)/2 + rough*(random()-.5)*(x-a);
        cut(a,b,mid,level);cut(mid,level,x,y);
      }
      c.fillStyle=color;c.beginPath();c.moveTo(0,h);
      c.lineTo(...points[0]);
      for(let i=1;i<points.length;i++) cut(...points[i-1], ...points[i]);
      c.lineTo(w,h);c.fill();
    }
    if(wonder) {
      c.fillStyle=wash('#081b25','#2a5360','#8bb6b4','#375969','#09232e','#081b25');
      c.fillRect(0,0,w,h);
      ridge([[0,73],[232,130],[331,105],[460,154],[828,212],[1325,139],[1590,173],[1811,72],[1920,57]],wash('#0c2b39','#26546499','#bce1dc22'),.21);
      const stone=c.createLinearGradient(0,98,0,240);
      stone.addColorStop(0,'#0a2738a8');stone.addColorStop(1,'#133b4b39');
      function eaves(x,y,r){
        c.beginPath();c.moveTo(x-r,y-8);
        c.quadraticCurveTo(x-r*.37,y-1,x,y-r*.44);
        c.quadraticCurveTo(x+r*.46,y+2,x+r,y-8);
        c.lineTo(x+r*.67,y+3);c.lineTo(x+r*.67,236);
        c.lineTo(x-r*.67,236);c.lineTo(x-r*.67,y+3);c.fill();
      }
      for(let x=0;x<w;x+=68+random()*143) {
        c.fillStyle=stone;
        eaves(x,180+23*random(),42+random()*43);
      }
      c.fillStyle=stone;
      for (let j=0;j<4;j++) eaves(1230,109+21*j,30+j*6);
      c.beginPath();c.moveTo(1228,100);c.lineTo(1230,73);c.lineTo(1232,100);c.fill();
      const mist=c.createLinearGradient(0,142,0,295);
      for(const [position,tint] of [[0,'#a6d1cd00'],[.51,'#b4d8d79f'],[.61,'#9fc3c7'],[.84,'#64909926'],[1,'#081b2500']]){
        mist.addColorStop(position,tint);
      }
      c.fillStyle=mist;c.fillRect(0,142,w,153);
      // A loose strip of fog takes the hard waterline off the rooftops.
      for(let i=0;i<37;i++){
        const x=random()*w, y=196+random()*48;
        c.fillStyle='#e3eadc10';
        c.beginPath();c.ellipse(x,y,31+random()*250,.45+random()*3.3,0,0,2*Math.PI);c.fill();
      }
      for(let i=0;i<1300;i++) {
        c.fillStyle=i%3?'#c6dcd519':'#07162122';
        c.fillRect(random()*w,226+random()**2*184,random()*117,1+random());
      }
      ridge([[0,198],[118,251],[277,257],[408,305],[635,349],[1023,428],[1388,378],[1540,329],[1750,294],[1920,189]],wash('#081b25','#09232ed9','#081b25'),.15);
    } else {
      c.fillStyle=wash('#102d42','#82b6b7','#f8eed2','#d0dbbf','#f3f0df');c.fillRect(0,0,w,h);
      c.fillStyle='#ef8654';c.beginPath();c.arc(1210,187,84,0,Math.PI*2);c.fill();
      ridge([[0,65],[202,131],[350,119],[473,206],[670,153],[793,244],[968,197],[1072,236],[1222,218],[1458,122],[1578,187],[1740,77],[1920,142]],wash('#377181','#a6c6bc','#ebead1'),.28);
      ridge([[0,101],[211,218],[333,166],[670,286],[761,237],[1100,319],[1343,241],[1536,246],[1619,151],[1781,202],[1920,80]],wash('#246172','#529296','#eedec6'),.19);
      ridge([[0,130],[197,156],[256,235],[499,285],[598,356],[882,407],[1513,318],[1674,210],[1816,210],[1920,130]],wash('#0c293d','#175062','#aac1b0'),.22);
      for(let i=0;i<138;i++) {
        c.fillStyle='#fff3cb37';c.fillRect(700+random()*550,173+random()*67,random()*346,.9+random()*2);
      }
    }
    window.PocketPrint?.(c,.37,wonder?'wonder':'five');
    return canvas;
  }

  const brush = wonder && window.wonderFolio ? null : landscape();
  function pass(where) {
    const el = art('ink-pass');
    if(!brush){where.before(el);return el}
    const paper = make('canvas','ink-valley');
    paper.width=brush.width;paper.height=brush.height;
    paper.getContext('2d').drawImage(brush,0,0);
    el.append(paper);
    where.before(el);
    return el;
  }
  const end = art('ink-horizon');
  body.append(end);
  // Mark each section at its own natural height, even when the translated
  // text reflows. No page-sized bitmaps.
  const stages = [];
  function theatre(blocks, kind, picture, cues, reverse=false) {
    if(!blocks.length || blocks.some(n=>!n))return;
    const set = make('div','ink-theatre ink-'+kind+(reverse?' ink-reverse':''));
    const copy = make('div','ink-copy');
    const prop = art('ink-prop',picture);
    blocks[0].before(set);
    copy.append(...blocks);
    set.append(prop,copy);
    stages.push({prop,cues:many(cues,copy)});
    return prop;
  }

  // A wash extends past both edges of the type. It sits in the chapter,
  // so a reader can skip to any anchor without waiting for a reveal.
  function vista(host, kind) {
    if (!host) return;
    host.classList.add('ink-view','ink-'+kind);
  }
  function pair(a,b,layout) {
    if (!a || !b) return;
    const spread=make('div','ink-duet ink-'+layout);
    a.before(spread);
    spread.append(a,b);
    return spread;
  }
  if (wonder) {
    vista(select('#summary'),'arch');
    vista(select('#design'),'wake');
    select('#pillars + section .section-frame:last-child')?.classList.add('ink-bank');
    const research=many('#research .section-frame');
    if(research.length===4){
      research[1].classList.add('ink-mood');
      research[2].classList.add('ink-ghost');
      research[3].classList.add('ink-test');
    }
    const cast=select('.character-row');
    if(cast)vista(cast.closest('section'),'cast');
    const setting=many('#setting > .max-w-7xl > .section-frame');
    const preview=select('.preview-gallery-row');
    preview?.closest('.section-frame')?.classList.add('ink-journal');
    vista(setting[1],'threshold');
    const cards = many('.card-slot.red-wash img');
    const paper = select('#paper .section-frame');
    const deck = cards.map(img=>'<img src="'+img.getAttribute('src')+'" alt="" loading="lazy" decoding="async">').join('');
    theatre([paper],'cards',deck,'li',true);
    const river=pass(select('#research'));
    river.classList.add('ink-estuary');
    if(window.Cinnabar && brush) {
      const c=select('canvas',river).getContext('2d');
      const bride=window.Cinnabar.paper();
      // Only the reflection approaches the shore.
      c.save();
      c.translate(788,275);c.scale(.61,.61);
      bride(c,1);c.restore();
      for(let i=0;i<68;i++){
        c.globalAlpha=.62*(1-i/68);
        c.drawImage(c.canvas,675,274-i,247,1,675+Math.sin(i*2.34)*i*.17,276+i,247,1);
      }
      c.globalAlpha=1;
    }

    const crossing = theatre([select('#setting .section-frame')],'crossing',
      '<div class="ink-moon"></div><div class="ink-water"></div><canvas width="760" height="420"></canvas>',
      '.section-frame > p:nth-of-type(3), .section-frame > p:nth-of-type(6), .section-frame > .paper-lite, .section-frame > p:nth-of-type(10), .section-frame > .space-y-4');
    if (crossing && window.Cinnabar) {
      const c=select('canvas',crossing).getContext('2d');
      const boat = window.Cinnabar.paper();
      c.translate(328,256);c.scale(1.86,1.86);
      boat(c,1);
      const shadow=make('canvas','');
      shadow.width=760;shadow.height=260;
      shadow.getContext('2d').drawImage(c.canvas,0,0);
      c.resetTransform();
      for(let i=0;i<149;i+=2) {
        c.globalAlpha=.45*(1-i/149);
        c.drawImage(shadow,0,254-i,760,2,Math.sin(i*.63)*i*.16,256+i,760,2);
      }
    }
    // The full manuscript stays readable from the top; pressing its link
    // after intentionally folding it opens it again.
    for (const a of document.querySelectorAll('a[href="#gdd"]')) {
      a.addEventListener('click',()=>{select('#gdd').open=true});
    }
    const chapters=many('.wt-gdd-block');
    if(chapters.length===15) {
      chapters.forEach((node,i)=>node.classList.add('ink-leaf-'+i));
      pair(chapters[0],chapters[1],'overture');
      pair(chapters[3],chapters[4],'perspective');
      chapters[5].classList.add('ink-skill');
      chapters[7].classList.add('ink-echo');
      pair(chapters[8],chapters[9],'clues');
      chapters[10].classList.add('ink-question');
      chapters[11].classList.add('ink-veil');
      pair(chapters[13],chapters[14],'epilogue');
      // Linked to the original colour notes. The two worlds share a river,
      // seen first through fog and then under a red paper umbrella.
      many('.wt-gdd-box',chapters[12]).forEach((box,i)=>box.classList.add(i?'ink-night':'ink-day'));
    }
  } else {
    pass(select('#overview > .ed-book + .panel'));
    const tiles = [];
    // Isometric map. Each stepped face terminates on the neighbouring tile
    // or drops into mist, with shadows directly under the stones.
    for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
      if(Math.abs(i+j)>2)continue;
      const x=260+(i+j/2)*88,y=200+j*46;
      const id=tiles.length;
      const left=2+(id%3),shade=22+(id*7)%18;
      tiles.push('<g transform="translate('+x+' '+y+')">'+
        '<path fill="#275563" d="M-44 -15L44 -15V335H-44Z"/>'+
        '<path fill="#487b83" d="M-44 14L0 27V325H-44Z"/>'+
        '<path fill="#97bbb3" opacity=".47" d="M-43 18L-35 22L-42 145ZM2 36L13 29L5 102Z"/>'+
        '<path fill="url(#ink-slate)" stroke="#173945" stroke-width="2" d="M-44 -15L0 -30L44 -15L43 15L0 31L-44 15Z"/>'+
        '<path fill="#437b89" opacity=".'+shade+'" d="M-42 7L-20 5L-9 -'+left+'L13 4L31 -2L42 3V14L0 29L-42 14Z"/>'+
        '<path fill="#fffde3" d="M-42 -14L0 -29L37 -16L3 -25L-42 -11ZM-15 -12L-3 -17L-4 -15Z"/>'+
        '<path fill="#345665" d="M-27 20L-20 14L-23 21ZM-21 23L-17 17L-18 23Z"/></g>');
    }
    const stone = (x,y,key,cls='')=>'<g transform="translate('+x+' '+y+')"><g class="'+cls+'"><ellipse fill="#092e3f80" cx="-3" cy="5" rx="30" ry="9"/><path fill="url(#ink-'+key+')" stroke="#102b39" stroke-width="1.6" d="M-23 0C-21 -25 20 -25 23 -1Q23 9 -1 8Q-24 7 -23 0Z"/><path fill="#fffae3" opacity=".68" d="M-16 -9Q-7 -18 6 -14L-9 -11Z"/></g></g>';
    const board='<svg viewBox="0 0 520 460"><defs>'+
       [['slate','#fff7d9','#8ab1b6'],['red','#ffb456','#ab1420'],['white','#fffde9','#ccb188'],['black','#497674','#0f2e40']].map(([name,a,b])=>'<linearGradient id="ink-'+name+'" x2=".18" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>').join('')+
       '</defs><circle cx="340" cy="104" r="84" fill="#eb8253"/>'+tiles.join('')+
       stone(260,108,'black')+stone(392,154,'white')+stone(304,246,'black')+stone(130,246,'white')+
       stone(172,200,'red','ink-player')+'</svg>';
    const [,summary,setting,systems,problem,iteration]=many('#overview > :not(.ink-pass)');
    theatre([summary,setting],'board',board,'h2,h3',true);
    vista(systems,'summit');
    pair(problem,iteration,'balance');
    const component=select('#setup .components-grid');
    if(component)component.closest('.panel').classList.add('ink-compendium');
    vista(select('#rules'),'trial');
    const reflections=many('#design-reflection>.panel');
    if(reflections.length===4){
      pair(reflections[0],reflections[1],'balance');
      vista(reflections[2],'tests');
    }
    // Clockwise generation and every second vertex for overcoming.
    const dots=Array.from({length:5},(_,i)=>[225+155*Math.sin(i*Math.PI*.4),225-155*Math.cos(i*Math.PI*.4)]);
    const cycle='<svg viewBox="0 0 450 450"><g fill="none" stroke-width="2"><circle cx="225" cy="225" r="155" stroke="#306d77" class="ink-grow"/><path stroke="#b4512c" d="M'+[0,2,4,1,3,0].map(i=>dots[i]).join('L')+'" class="ink-counter"/></g>'+
        dots.map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><circle r="43" fill="'+['#70593d','#245e7a','#2e695e','#b54121','#9e602c'][i]+'"/><path d="M-31 -21Q-10 -46 21 -31L8 -31L-13 -30Z" fill="#fff6cf7d"/><text text-anchor="middle" fill="#fffce7" y="12" font-size="38">'+'金水木火土'[i]+'</text></g>').join('')+'</svg>';
    const rules=many('#systems > .panel');
    theatre([rules[1],rules[2]],'wheel',cycle,'h2,h3');
    pass(select('#design-reflection'));
  }
  // Project a silk thread or seams of green stone into the binding. Its knots
  // follow real headings, including when the manuscript opens or reflows.
  const margin=art('ink-binding');
  end.before(margin);
  const knots=many(wonder
    ? '.ed-lead, #snapshot h2, main > section .section-head, #gdd h3'
    : '.ink-copy h2, #setup h2, #rules h2, #systems > .panel h2, #design-reflection h2, #design-reflection h3');

  // The silk or jade seam is continuous on the page. Its rider is small and
  // alone moves with the reader. Positions are measured once per reflow.
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  const wide=matchMedia('(min-width:861px) and (min-height:560px)');
  const lantern='<g class="ink-lantern"><path d="M0 -42V-16M0 13V46M-2 23Q-4 35 -2 51M2 22L4 47" stroke="#e8553d" fill="none"/>'+
    '<path d="M-8 -17Q-23 -1 -7 16L7 16Q22 -1 8 -17Z" fill="#ee4e31" stroke="#ffab69"/>'+
    '<path d="M-5 -16Q-14 0 -5 15H5Q15 0 5 -16Z" fill="#ff9462"/>'+
    '<path d="M0 -15Q-5 0 0 15Q6 0 0 -15" fill="#ffe9ad"/>'+
    '<path d="M-8 -18H8M-8 16H8M-3 22H3" stroke="#f9d38c" stroke-width="3"/></g>';
  const jade='<g class="ink-stamp"><path d="M0 -24L20 -12V12L0 24L-20 12V-12Z" fill="#153746" stroke="#bf834c" stroke-width="2"/>'+
    '<path d="M0 -20L17 -10V10L0 20L-17 10V-10Z" fill="none" stroke="#f0ce86"/>'+
    '<path d="M-14 -7L0 -16L14 -7L0 -10Z" fill="#86c3ad"/><circle r="8" fill="#da5935" stroke="#ffe1ae"/><path d="M-6 -3Q-3 -9 4 -5L-4 -3" fill="#ffe9ae"/></g>';
  const guide=art('ink-rider','<svg viewBox="-32 -40 64 80">'+(wonder?lantern:jade)+'</svg>');
  end.before(guide);
  let seam, frame=0;
  function follow(){
    frame=0;
    if(!seam || still.matches)return;
    const {h,mid,steps,bend,origin}=seam;
    const y=scrollY+innerHeight*.48-origin;
    guide.hidden=y<0||y>h;
    if(guide.hidden)return;
    let i=1;
    while(i<steps.length-1 && y>steps[i])i++;
    // The Bezier controls sit exactly at thirds of each section in y.
    const u=(y-steps[i-1])/(steps[i]-steps[i-1]);
    const x=mid+3*bend*(i%2?-1:1)*u*(1-u)*(1-2*u);
    guide.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)';
    guide.style.opacity=Math.min(1,y/90,(h-y)/100);
  }
  function bind() {
    const start=(wonder ? select('.ed-lead') : select('.ink-board')).getBoundingClientRect();
    const main=body.getBoundingClientRect();
    const w=Math.floor((main.width - start.width)/2);
    const h=Math.round(end.getBoundingClientRect().top-start.top);
    if(w<12 || h<100){guide.hidden=true;seam=null;return}
    guide.style.top=margin.style.top=start.top-main.top+'px';
    guide.style.width=Math.min(48,w*.54)+'px';
    guide.hidden=still.matches;
    margin.style.width=w+'px';
    margin.style.height=h+'px';
    const steps=[0];
    for(const n of knots) {
      if(!n.offsetHeight)continue;
      const y=Math.round(n.getBoundingClientRect().top-start.top+Math.min(25,n.offsetHeight/2));
      if(y-steps.at(-1)>185 && y<h-125)steps.push(y);
    }
    steps.push(h);
    const mid=w*.48,bend=Math.min(88,w*.54);
    let ribbon='M'+mid+' 0',punctuation='',flourish='';
    let stone='M0 0',glaze='M0 0';
    for(let j=1;j<steps.length;j++){
      const y=steps[j],prev=steps[j-1],d=y-prev;
      const offset=bend*(j%2===0?1:-1);
      const segment=[mid+offset,prev+d/3,mid-offset,y-d/3,mid,y];
      ribbon+=' C'+segment;
      const weight=offset*(wonder ? .42 : .24);
      flourish+='M'+[mid,prev]+'C'+segment+'C'+[mid-offset-weight*.55,y-d/3,mid+offset-weight,prev+d/3,mid,prev];
      stone+=' L'+[w*.17,prev+d*.15,w*.11,prev+d*.22,w*.35,prev+d*.47,w*.19,prev+d*.59,w*.26,prev+d*.82,0,y];
      glaze+=' L'+[w*.22,prev+d*.3,w*.36,prev+d*.36,w*.31,prev+d*.52,w*.49,prev+d*.7,0,y];
      if(j===steps.length-1)continue;
      const mark=wonder
        ? '<path d="M0 -11L6 0L0 10L-6 0ZM0 -6L-4 0L0 6L4 0Z" fill-rule="evenodd" fill="#ef7651"/><path d="M1 7Q9 16 1 35L8 31Q12 20 1 7M-2 8Q-8 17 -9 29L-3 25Z" fill="#bd472a"/>'
        : '<path fill="#8e4b2c" d="M0 -6L6 -3L6 3L0 6L-6 3L-6 -3Z"/><circle r="3" fill="#e2af6e"/>';
      punctuation+='<g transform="translate('+mid+' '+y+') scale('+Math.min(1,w/70)+')">'+mark+'</g>';
    }
    margin.innerHTML='<svg width="100%" height="100%" viewBox="0 0 '+w+' '+h+'">'+
      (wonder?'':'<path d="'+glaze+'Z" fill="#6b9e931a"/><path d="'+stone+'Z" fill="#36788624"/>')+
      '<path d="'+flourish+'" fill="'+(wonder?'#b331236e':'#376e6926')+'"/>'+
      '<path d="'+ribbon+'" stroke="'+(wonder?'#dd553abd':'#38757571')+'" stroke-width="'+(w<42 ? .8 : 1.35)+'" fill="none"/>'+punctuation+'</svg>';
    seam={w,h,mid,steps,bend,origin:start.top+scrollY};
    follow();
  }

  // Only the wide prose tables reflow; preserve the header and its semantics.
  const prose = select(wonder ? '.status-table' : '#systems > .panel table');
  if (prose?.tHead) {
    const relabel = () => {
      const headings = Array.from(prose.tHead.rows[0].cells,cell=>cell.innerText.trim());
      for(const row of prose.tBodies[0].rows){
        for(const cell of row.cells)cell.dataset.heading=headings[cell.cellIndex];
      }
    };
    prose.classList.add('ink-labelled');
    relabel();
    if(wonder)new MutationObserver(relabel).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }


  // While the native scroll is moving, only the light follows the thread.
  // Wait for a pause to play a beat; hysteresis prevents wheel jitter at a cue.
  let resolveWheel;
  if(wonder) {
    const cards=select('.ink-cards .ink-prop');
    // Percentile dice are the last objects placed on the table.
    const die=n=>'<svg viewBox="0 0 100 100"><path d="M49 3L89 25L97 65L55 95L11 78L2 37Z" fill="#123837" stroke="#d8b67d" stroke-width="2"/><path d="M49 3L29 28L2 37L11 78L48 69L55 95L76 62L97 65L89 25L74 23L49 3" fill="#477d6b"/><path d="M49 3L74 23L89 25M29 28L11 78L2 37" fill="#a2bfb2"/><path d="M29 28L74 23L76 62L48 69Z" fill="#235758"/><path d="M2 37L29 28L49 3L74 23L89 25M11 78L29 28L74 23L76 62L55 95L48 69L11 78M97 65L76 62L48 69L29 28" stroke="#e8cd83" stroke-width="1.4" fill="none"/><text x="53" y="55" font-size="30" font-family="Georgia,serif" fill="#ffe29c" text-anchor="middle" transform="rotate(-8 53 43)">'+n+'</text></svg>';
    cards.insertAdjacentHTML('beforeend','<div class="ink-bones">'+die('30')+die('7')+'</div>');
    for(const node of many('.ink-arch,.ink-crossing .ink-prop,.ink-estuary')){
      const wave=art('ink-rings','<svg viewBox="0 0 400 72">'+[0,1,2].map(i=>'<path style="--wait:'+(i*.28)+'s" d="M18 38C36 5 362 4 389 33Q374 16 219 15C81 14 36 24 18 38M29 43Q66 60 163 58L113 57ZM229 59Q360 56 384 41Q358 52 253 59" fill="currentColor"/>').join('')+'</svg>');
      node.append(wave);
      // A finger or pointer disturbing the water leaves a short-lived wake.
      // Its ripples are bounded by the painted water, away from the type.
      let then=0,lastX=-500,lastY=0;
      function touch(e){
        if(still.matches || e.timeStamp-then<300 || (e.pointerType==='touch' && e.type==='pointermove'))return;
        const r=wave.getBoundingClientRect();
        const x=e.clientX-r.left,y=e.clientY-r.top;
        if(x<0 || x>r.width || y<-r.height*1.05 || y>r.height*1.2)return;
        if(e.type==='pointermove' && Math.hypot(x-lastX,y-lastY)<r.width*.14)return;
        then=e.timeStamp;lastX=x;lastY=y;
        const ring=make('i','ink-wakelet');
        ring.style.left=x+'px';ring.style.top=y+'px';
        wave.append(ring);
        ring.animate([{opacity:0,scale:'.08'},{opacity:.84,offset:.18},{opacity:0,scale:'1'}],
          {duration:1750,easing:'cubic-bezier(.13,.42,.41,1)'}).finished.then(()=>ring.remove());
      }
      node.addEventListener('pointermove',touch,{passive:true});
      node.addEventListener('pointerdown',touch,{passive:true});
    }
    for(const line of many('.wt-gdd-flow,.loop-diagram')){
      many(':scope > span',line).forEach((s,i)=>s.style.setProperty('--wait',i*.115+'s'));
    }
  }else{
    const board=select('.ink-board svg');
    many(':scope>g',board).slice(0,19).forEach((g,i)=>{
      g.classList.add('ink-tile');g.style.setProperty('--wait',i*.033+'s');
    });
    const track=[[172,200],[216,154],[260,200],[304,154],[348,200]];
    const token=select('.ink-player').parentNode;
    token.insertAdjacentHTML('beforebegin','<path class="ink-route" pathLength="4" d="M'+track.join('L')+'" fill="none" stroke="#87331f" stroke-width="3.5" stroke-linecap="round"/>'+
      track.map(([x,y],i)=>'<ellipse class="ink-track" style="--step:'+i+'" cx="'+x+'" cy="'+y+'" rx="7" ry="4" fill="#8b3c29"/>').join(''));
    select('.ink-player').insertAdjacentHTML('afterbegin','<ellipse class="ink-landing" rx="36" ry="17" stroke="#b64423" fill="none" stroke-width="2"/>');

    // One arc of generation or one chord of overcoming for each actual rule.
    // Hovering a rule previews the pair, leaving restores the reading position.
    const wheel=select('.ink-wheel svg'),symbols=many(':scope>g[transform]',wheel);
    const rows=many('.ink-wheel h3 + ul > li');
    const order=[0,2,4,1,3];
    const point=i=>[225+155*Math.sin(i*Math.PI*.4),225-155*Math.cos(i*Math.PI*.4)];
    const arcs=rows.map((row,i)=>{
      const a=i<5?i:order[i-5],b=(a+(i<5?1:2))%5;
      const path=document.createElementNS(wheel.namespaceURI,'path');
      path.setAttribute('class','ink-link');
      path.setAttribute('d','M'+point(a)+(i<5?'A155 155 0 0 1 ':'L')+point(b));
      path.setAttribute('pathLength','100');
      path.setAttribute('stroke',i<5?'#1b786f':'#b74424');
      wheel.insertBefore(path,symbols[0]);
      row.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&wide.matches&&!still.matches)light(i)});
      row.addEventListener('pointerleave',()=>{if(!still.matches)light(active)});
      return {row,path,a,b};
    });

    const terrain=many('#systems .ink-labelled tbody tr');
    const stamp=select('.ink-stamp',guide);
    const glyph=select('path:last-child',stamp);
    const stone=select('circle',stamp);
    const original=glyph.getAttribute('d');
    const signs=[
      ['#427261','M-6 7L-1 -7L3 -1L2 -1L6 7Z'],
      ['#98643a','M-9 6L-2 -6L2 0L5 -3L10 6Z'],
      ['#235476','M-8 1Q-4 -4 0 0T9 -2Q6 6 0 3T-8 1'],
      ['#ad3920','M-4 6Q-7 2 -4 -4Q-3 1 -1 -6L0 -10Q9 3 3 6L0 1Z'],
      ['#906338','M-7 0L0 -7L7 0L0 7ZM-3 0L0 3L3 0L0 -3Z']
    ];
    let marked;
    function alignTerrain(line){
      const current=terrain.find(row=>{
        const rect=row.getBoundingClientRect();
        return rect.top<=line && rect.bottom>line;
      });
      if(marked===current)return;
      marked?.classList.remove('ink-traversed');
      marked=current;
      current?.classList.add('ink-traversed');
      const mark=signs[Math.floor((terrain.indexOf(current)-1)/3)];
      stone.setAttribute('fill',mark?.[0]||'#da5935');
      stone.setAttribute('r',mark?13:8);
      glyph.setAttribute('d',mark?.[1]||original);
    }
    let active=-1;
    const light=index=>{
      const pair=arcs[index];
      for(const arc of arcs){
        arc.row.classList.toggle('ink-lit',pair===arc);
        arc.path.classList.toggle('ink-lit',pair===arc);
      }
      symbols.forEach((s,n)=>s.classList.toggle('ink-lit',n===pair?.a||n===pair?.b));
      wheel.classList.toggle('ink-opposes',index>=5);
    };
    resolveWheel=(line,buffer)=>{
      alignTerrain(line);
      const i=rows.filter(row=>row.getBoundingClientRect().top<line).length-1;
      if(i===active&&line!==-Infinity)return;
      if(line!==-Infinity && Math.abs(rows[Math.max(i,active)]?.getBoundingClientRect().top-line)<Math.min(9,buffer))return;
      active=i;
      light(i);
    };
  }
  const scenes=many(wonder?'.ink-arch,.ink-crossing .ink-prop,.ink-estuary,.wt-gdd-flow,.loop-diagram,.ink-cast,.ink-cards .ink-prop':
    '.ink-board .ink-prop,.ink-wheel .ink-prop,.comp-terrain');
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      target.classList.toggle('ink-seen',isIntersecting);
    }
  },{rootMargin:'0px 0px -13% 0px'});
  scenes.forEach(n=>observer.observe(n));
  let timer;
  function settle(initial=false){
    const line=innerHeight*.55;
    const buffer=initial?0:Math.min(25,innerHeight*.029);
    for(const {prop,cues} of stages){
      const fixed=still.matches||!wide.matches;
      let i=fixed?4:Number(prop.dataset.beat||0);
      if(!fixed){
        while(i<Math.min(4,cues.length)&&cues[i].getBoundingClientRect().top<line-buffer)i++;
        while(i>0&&cues[i-1].getBoundingClientRect().top>line+buffer)i--;
      }
      if(prop.dataset.beat!==String(i)){
        if(!initial && !fixed && prop.classList.contains('ink-seen')){
          for(const ring of many('.ink-landing,.ink-rings path',prop)){
            for(const animation of ring.getAnimations())animation.currentTime=0;
          }
        }
        prop.dataset.beat=i;
        prop.style.setProperty('--move',i);
      }
    }
    resolveWheel?.(wide.matches&&!still.matches ? innerHeight*.48 : -Infinity,buffer);
  }
  function read(){
    if(still.matches)return;
    if(!frame)frame=requestAnimationFrame(follow);
    clearTimeout(timer);
    if(wide.matches)timer=setTimeout(settle,112);
  }
  function reset(){clearTimeout(timer);bind();settle(true)}
  new ResizeObserver(reset).observe(body);
  addEventListener('scroll',read,{passive:true});
  still.addEventListener('change',reset);
  wide.addEventListener('change',reset);
  addEventListener('resize',reset);
  addEventListener('pageshow',reset);
  reset();
})();

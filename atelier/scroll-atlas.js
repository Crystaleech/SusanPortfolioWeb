/* The illustrated records all use the document scroll position.
   Only the artwork changes pose, and only once a passage reaches the reading line. */
(() => {
  'use strict';
  const $ = (s, node=document) => node.querySelector(s);
  const all = (s, node=document) => [...node.querySelectorAll(s)];
  const main = $('main'), id=document.documentElement.dataset.edition;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 861px) and (min-height: 551px)');
  const cues = [];
  function el(name,cls,inside=''){
    const e=document.createElement(name);
    e.className=cls;
    if(inside) e.innerHTML=inside;
    return e;
  }
  function picture(cls,inner=''){
    const e=el('div','atlas-art '+cls,inner);
    e.setAttribute('aria-hidden','true');
    return e;
  }
  function follow(art,passages,still){
    cues.push({art,passages,still});
  }
  function frame(art,sections,cls){
    const row=el('div','atlas-spread '+cls), body=el('div','atlas-text');
    sections[0].before(row);
    body.append(...sections);
    row.append(art,body);
  }
  const beats=[];
  let route;
  function tick(){
    pending=false;
    for(const {art,passages,still} of cues){
      // A little dead zone keeps a page resting at a boundary from chattering.
      let i=still;
      if (!reduced.matches && wide.matches) {
        const line=innerHeight*.56, slack=Math.min(47,innerHeight*.059);
        i=+art.dataset.pose || 0;
        while(i<passages.length-1 && passages[i+1].getBoundingClientRect().top<line-slack)i++;
        while(i>0 && passages[i].getBoundingClientRect().top>line+slack)i--;
      }
      if(art.dataset.pose!==String(i))art.dataset.pose=i;
    }
    if(reduced.matches)return;
    route?.();
    for(const [node,animate] of beats){
      const r=node.getBoundingClientRect();
      if(!r.height || r.top>innerHeight+60 || r.bottom< -60)continue;
      animate(Math.min(1,Math.max(0,(innerHeight*.89-r.top)/(innerHeight*.61+r.height*.65))));
    }
  }
  let pending=false;
  const refresh=()=>{if(!pending){pending=true;requestAnimationFrame(tick)}};
  // These marks stand on the sheet itself, behind the type. They are redrawn on
  // layout changes only, so the illustrations cannot pull on the reader's scroll.
  const trail=picture('atlas-trail');
  main.append(trail);
  const point = node=>node.getBoundingClientRect().top-main.getBoundingClientRect().top;
  function trace(){
    const width=main.clientWidth, height=main.clientHeight, start=point($('.ed-lead'));
    const inset=(width-$('.ed-lead').offsetWidth)/2;
    const m=Math.max(8,Math.min(inset*.47,100)), w=width;
    const narrow=width<=860;
    const chapters=all('main h2:not(.ed-lettering h2), .leaf-title>h3')
      .filter(h=>h.offsetHeight>0).map(h=>point(h)+h.offsetHeight*.48);
    const end=height-20;
    let out='';
    if(id==='zhuguang'){
      // The brass inlay links each exhibit. Leave a gap for the light at each junction.
      const x=m*.94;
      out='<path d="M'+x+' '+(start-95)+'V'+end+'" stroke="#b38957" opacity=".4"/>';
      for(const y of chapters){
        out+='<g transform="translate('+x+' '+y+') scale('+(narrow?.55:1)+')"><path d="M0-43L2-13L10 0L2 13L0 43L-2 13L-10 0L-2-13Z" fill="#101c35" stroke="#b48f57"/><path d="M0-13Q1-1 7 0Q1 1 0 13Q-1 1-7 0Q-1-1 0-13" fill="#ffdf9b"/></g>';
      }
    }
    trail.style.top=(start-180)+'px';
    trail.style.height=(height-start+180)+'px';
    trail.innerHTML='<svg width="100%" height="100%" viewBox="0 '+(start-180)+' '+w+' '+(height-start+180)+'" preserveAspectRatio="none">'+out+'</svg>';
    relay(start,end,chapters,m,narrow);
    refresh();
  }
  const endScene=picture('atlas-last');
  const repeat=(n,painter)=>Array.from({length:n},(_,i)=>painter(i)).join('');
  const grain='<defs><filter id="atlas-tooth" x="-10%" y="-8%" width="120%" height="116%"><feTurbulence baseFrequency=".13 .07" type="fractalNoise" seed="19" numOctaves="2"/><feDisplacementMap in="SourceGraphic" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';

  if(id==='vere'){
    // The title's window opens onto a second landscape. The status bar falls into
    // the frame; the pause key turns on its side to form the next landing.
    const draw=picture('atlas-portal',
      '<svg viewBox="0 0 500 555">'+grain+
      '<defs><clipPath id="aperture"><path d="M73 94L419 126L418 407L71 380Z"/></clipPath>'+
      '<linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f29bc1"/><stop offset=".5" stop-color="#fbe1d4"/><stop offset="1" stop-color="#946ec1"/></linearGradient></defs>'+
      '<g filter="url(#atlas-tooth)"><path fill="#100f2d" d="M51 27L441 62L453 72L444 438L429 452L48 410Z"/>'+
      '<path d="M58 28L444 62L432 433L54 397Z" fill="url(#rim)" stroke="#603e78" stroke-width="5"/>'+
      '<path fill="#644678" d="M67 38L435 69L433 113L67 76Z"/>'+
      '<path d="M70 96L428 122L421 415L65 385Z" fill="#974f97"/>'+
      '<path stroke-width="4" stroke="#ffd2cf" fill="none" d="M315 90L339 92M356 75L377 76L376 95L355 93Z"/>'+
      '<path fill="#f77894" d="M389 72L424 75L422 104L387 101Z"/><path stroke="#fff8d9" stroke-width="4" d="M396 80L414 98M414 82L395 96"/>'+
      '<g clip-path="url(#aperture)"><image href="atelier/plates/vere.webp" x="-55" y="37" width="856" height="482"/>'+
      '<g class="vere-fault"><path d="M278 258L117 200L229 222L193 127L265 206L288 105L299 208L452 168L335 248L448 290L333 284L375 390L291 316L267 403L250 305L130 354Z" fill="#ef547d"/>'+
      '<path d="M288 267L105 176L235 225L220 158L260 215L274 118L303 229L490 154L343 256L417 294L321 274L375 376L292 305L274 385L251 306L150 335Z" fill="#88f9e8"/>'+
      '<path d="M172 209L237 221L227 174L261 207L284 134L302 209L396 196L336 236L400 251L338 267L392 343L310 295L270 354L261 299L177 323L222 270L127 231L230 245Z" fill="#160f2b"/>'+
      '<path fill="#ffdbbc" d="M159 249h9v9h-9ZM351 181h6v6h-6Z"/>'+
      '<path fill="#91f7eb" d="M215 177h6v6h-6ZM312 332h10v10h-10Z"/>'+
      '<path fill="#ef547d" d="M171 287h5v5h-5ZM369 216h9v9h-9Z"/></g></g>'+
      '<g class="vere-key"><path fill="#32264f" stroke="#ffeacf" stroke-width="4" d="M313 265H425V342H313Z"/><path fill="#ffddcc" d="M350 280H362V324H350ZM379 280H391V324H379Z"/></g>'+
      '<g class="vere-health"><path fill="#34294a" d="M8 321H239V360H8Z"/><path fill="#ffe7de" d="M6 316H235V350H6Z"/><path fill="#d15883" d="M12 322H229V344H12Z"/><path fill="#f39b9c" d="M13 322H225V329H13Z"/>'+
      '<path fill="#fff6df" d="M191 307H202V313H210V307H222V313H228V326H222V332H215V339H208V346H202V339H195V332H189V326H184V313H191Z"/></g>'+
      '<g class="vere-cursor"><path d="M134 184V259L152 246L165 274L182 265L166 238H192Z" fill="#ffeed5" stroke="#332350" stroke-width="6"/></g>'+
      '</g></svg>');
    frame(draw,[$('#concept')],'atlas-merge');
    follow(draw,all('.atlas-merge .content-panel'),3);

    // Two moments from the playable build share a horizon. Break the town
    // along the same pixel edge as the title. The saturated frame gives way
    // to the monochrome one as the reader enters the environmental chapter.
    const world=$('#world .grid');
    const town=picture('atlas-town','<div class="atlas-grey"></div><div class="atlas-pixels">'+
      [[47,26,8],[52,31,4],[51,38,6],[46,60,5],[48,65,10],[54,72,4]].map(([x,y,s],i)=>
        '<i style="left:'+x+'%;top:'+y+'%;--size:'+s+'px;--jolt:'+(i%2?1:-1)+';background:'+['#683754','#f2c48a','#b5c1d4','#3e364b'][i%4]+'"></i>').join('')+'</div>');
    const story=all('.content-panel',world);
    story[1].after(town);
    follow(town,[story[1],town,story[2]],1);
    const coda=el('div','atlas-coda');
    const finalCopy=all('#experience .content-panel:last-child > p').slice(-2);
    if(finalCopy.length){
      coda.append(...finalCopy);
      const chapter=$('#experience');
      const flight=el('div','atlas-flight');
      flight.append(...chapter.children);
      chapter.append(flight,coda);
    }
    main.append(endScene);
  }

  if(id==='zhuguang'){
    const cover=$('#light-cover');
    const gallery=picture('atlas-gallery',
       '<svg viewBox="0 0 480 574"><defs>'+
       '<linearGradient id="atlas-light" x2="0" y2="1"><stop stop-color="#bae7e1"/><stop offset=".58" stop-color="#366d80"/><stop offset="1" stop-color="#10203a"/></linearGradient>'+
       '<linearGradient id="atlas-ray" x2=".3" y2="1"><stop stop-color="#f4c572" stop-opacity="0"/><stop offset="1" stop-color="#fbd584" stop-opacity=".75"/></linearGradient>'+
       '<radialGradient id="atlas-gold"><stop stop-color="#ffde9e"/><stop offset="1" stop-color="#cf713a"/></radialGradient></defs>'+
       '<path fill="#112442" stroke="#926e4a" d="M43 445V233A196 196 0 0 1 435 233V445Z"/>'+
       '<path fill="url(#atlas-light)" stroke="#0e1c37" stroke-width="6" d="M60 445V233A179 179 0 0 1 418 233V445Z"/>'+
       '<path stroke="#31546a" fill="none" stroke-width="4" d="M54 230H423M60 221H421M70 219A169 169 0 0 1 408 219"/>'+
       repeat(13,i=>'<path stroke="#193a54" stroke-width="2.8" d="M239 223V55" transform="rotate('+(90-i*15)+' 239 223)"/>')+
       '<path d="M61 315L99 295L136 318L224 226L303 307L340 277L419 324V443H61Z" fill="#22526a"/>'+
       '<path d="M61 342L125 315L173 329L270 274L342 357L418 334V449H61Z" fill="#143249"/>'+
       '<path fill="#0c1931" d="M20 223H91L75 249V417L99 449H13L35 417V246ZM383 223H457L440 247V414L464 449H390L405 417V247Z"/>'+
       '<path d="M22 224H91M75 240H35M34 422H79M391 224H454M405 241H444M404 422H445" stroke="#907953" stroke-width="3"/>'+
       '<path class="atlas-beam" d="M350-40H458L350 441L109 439Z" fill="url(#atlas-ray)"/>'+
       '<g class="atlas-shade" fill="#13293a"><path d="M226 165C188 168 193 225 215 235L204 249L175 266L167 340L149 404L189 373L184 438H278L260 365L305 397L293 305L268 251L244 241V222C271 202 263 156 226 165Z"/>'+
       '<path d="M250 238L268 242L295 306L312 409L290 395L275 297Z" fill="#fff7cc"/></g>'+
       '<path fill="#0a142b" d="M6 449H475L393 486L84 484Z"/><path fill="#1b1c30" stroke="#a3683a" stroke-width="2" d="M93 443H376V543H93Z"/>'+
       '<path fill="#161932" stroke="#e79642" stroke-width="4" d="M75 433H394V461H75Z"/>'+
       '<path fill="url(#atlas-gold)" stroke="#ffd89c" stroke-width="2" d="M76 436L112 408H352L395 436Z"/><ellipse cx="237" cy="426" rx="118" ry="10" fill="#703134"/>'+
       '<path fill="#9bcbcf" fill-opacity=".06" d="M91 413V190H375V415L362 426H106Z" stroke="#d0f0e9" stroke-opacity=".72"/>'+
       '<path fill="#fffef7" opacity=".12" d="M92 192H162L92 326ZM183 191H201L116 336Z"/>'+
       '<path fill="none" stroke="#865f41" d="M113 475H357V530H113ZM186 488H283V513H186ZM206 498H260M216 504H253"/>'+
       '<path fill="#fff7d4" d="M370 164Q369 188 393 190Q370 194 370 216Q367 191 347 190Q371 186 370 164Z"/></svg>'+
       '<canvas width="780" height="442"></canvas>');
    const c=$('canvas',gallery).getContext('2d');
    c.scale(2.2,2.2);c.translate(164,188);
    cover.paintVessel(c);
    const intro=all('.record-intro>.leaf').slice(0,3);
    frame(gallery,intro,'atlas-open');
    follow(gallery,intro,1);
    // Draw the exact same teapot on the final plinth as in the title illustration.
    const canvas=document.createElement('canvas');
    canvas.width=cover.width; canvas.height=cover.height;
    canvas.getContext('2d').drawImage(cover,0,0);
    endScene.append(canvas);
    $('#plans .leaf').append(endScene);
    const setting=$('.record-intro>.leaf');
    setting.classList.add('atlas-museum');
    const exhibit=$('img',setting);
    const hall=picture('atlas-hall');
    hall.append(exhibit);
    const lines=all('.leaf-body>p',setting);
    // In English this paragraph is broken down into shorter sentences.
    lines[document.documentElement.lang.startsWith('zh')?3:7].before(hall);

    const sample=picture('atlas-projection');
    const silhouette=$('canvas',gallery).cloneNode();
    silhouette.getContext('2d').drawImage($('canvas',gallery),0,0);
    sample.append(silhouette);
    $('#story .leaf-title').append(sample);

    const scope=$('.record-intro .spec');
    for(const label of all('h3',scope)){
      const group=el('div','atlas-spec');
      label.before(group);
      group.append(label,label.nextElementSibling);
    }
    scope.parentElement.classList.add('atlas-scope');
    const keys=$('#design .leaf-title img');
    const loop=$('#design .loop');
    loop.closest('.leaf').classList.add('atlas-patrol');
    const action=$('.atlas-patrol .leaf-body');
    const watch=picture('atlas-watch');
    watch.append($('#story img'));
    action.children[1].after(watch);
    follow(watch,[action,watch,watch.nextElementSibling],1);
    const line=picture('atlas-keys');
    keys.before(line);line.append(keys);
    const systems=$('#design .leaf:first-child');
    systems.append(line);
    const locks=all('#design .leaf:first-child .leaf-body li');
    follow(line,locks,1);
  }
  /* The signal runs down the wire already on the page. Coordinates are
     measured once, not animated on a full-height SVG. Each socket catches
     the signal briefly. Scrolling backwards unwinds the same route. */
  const spark=picture('atlas-relay','<i></i><b></b>');
  main.append(spark);
  function relay(start,end,chapters,m,narrow){
    const stops=[start-100,...chapters,end].sort((a,b)=>a-b);
    if(id==='vere'){
      const svg=$('svg',trail);
      for(const [i,y] of stops.entries()){
        const x=m*(i%2?.72:1.12);
        svg.insertAdjacentHTML('beforeend','<g transform="translate('+x+' '+y+') scale('+(narrow?.45:1)+')"><path fill="#684476" d="M-22 0H22V5H-22Z"/><path d="M-22 0H22" stroke="#fac6da" stroke-width="2"/></g>');
      }
    }
    spark.style.setProperty('--relay-width',Math.min(narrow?18:46,m*1.3)+'px');
    route=()=>{
      const at=innerHeight*.52-main.getBoundingClientRect().top;
      const k=stops.findIndex(y=>y>at)-1;
      spark.hidden=k<0;
      if(k<0)return;
      const a=stops[k],b=stops[k+1],d=b-a;
      const p=Math.min(1,Math.max(0,(at-a)/Math.min(135,d*.35)));
      const q=Math.min(1,Math.max(0,(b-at)/Math.min(135,d*.35)));
      // Ease to zero velocity at each socket from both sides. The motion
      // stays continuous across all chapter boundaries, even in reverse.
      const y=at+(b-at)*(1-q)**2-(at-a)*(1-p)**2;
      const u=(y-a)/d;
      let x=m*.94;
      if(id==='vere') x=m*(.92+.2*(k%2?-1:1)*Math.cos(Math.PI*u));
      spark.style.transform='translate3d('+x+'px,'+y+'px,0)';
      spark.style.opacity=Math.min(1,(at-stops[0])/120,(end-at)/190);
      spark.classList.toggle('landed',Math.min(at-a,b-at)<73);
    };
  }

  // The level can also be explored by hovering a passage or touching an
  // illustration. Neither interaction steals scrolling or keyboard focus.
  const stage=(node,name,value)=>{
    if(node.dataset[name]!==String(value))node.dataset[name]=value;
  };
  function select(node,items,offset=0){
    const choose=i=>stage(node,'step',i);
    items.forEach((item,i)=>{
      item.addEventListener('pointerenter',e=>{if(!reduced.matches && e.pointerType==='mouse')choose(i)});
      item.addEventListener('pointerdown',()=>{if(!reduced.matches)choose(i)},{passive:true});
    });
    let prev=-1;
    beats.push([node,t=>{
      const n=Math.max(0,Math.min(items.length-1,Math.floor((t-offset)*items.length*1.4)));
      if(n!==prev){choose(n);prev=n}
    }]);
  }
  const star='<path d="M0-32C2-6 5-3 22 0Q2 2 0 32Q-2 2-22 0Q-2-1 0-32" fill="#fffad1"/>';
  const flare=(x,y)=>'<g transform="translate('+x+' '+y+')"><g class="light-jewel">'+star+'</g></g>';
  if(id==='zhuguang'){
    const keys=$('.atlas-keys'),watch=$('.atlas-watch'),hall=$('.atlas-hall');
    keys.insertAdjacentHTML('beforeend','<svg class="atlas-silver" viewBox="0 0 960 600">'+
      '<path pathLength="1" d="M191 523H770" stroke="#fedd9c" stroke-width="3" stroke-dasharray="1"/>'+
      flare(214,178)+flare(408,232)+flare(843,177)+'</svg>');
    select(keys,all('#design>.leaf:first-child .leaf-body li'),.22);
    const patrol='<svg class="atlas-silver" preserveAspectRatio="xMidYMid slice" viewBox="0 0 960 600">'+
      '<defs><linearGradient id="patrol-sun" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffebbe" stop-opacity=".66"/><stop offset="1" stop-color="#ffc36c" stop-opacity="0"/></linearGradient></defs>'+
      '<path class="watch-west" d="M192 135L258 92 832 401 573 584Z" fill="url(#patrol-sun)"/>'+
      '<path class="watch-east" d="M818 102L858 162 492 581 269 357Z" fill="url(#patrol-sun)"/>'+
      '<path pathLength="1" class="watch-track" stroke-dasharray="1" stroke-width="4" stroke-linecap="round" stroke="#ffe296" fill="none" d="M-10 589Q195 526 336 441 Q365 424 405 400Q438 375 481 351"/>'+flare(568,257)+'</svg>';
    watch.insertAdjacentHTML('beforeend',patrol);
    beats.push([watch,t=>{
      watch.style.setProperty('--pan',(t*37-19).toFixed(1)+'deg');
      watch.style.setProperty('--seek',Math.max(0,1.12-t*1.78).toFixed(2));
      stage(watch,'found',t>.61);
    }]);
    const loop=$('.atlas-patrol .loop');
    select(loop,all('li',loop),.09);
    const halo=picture('atlas-refraction','<i></i><i></i><i></i>');
    hall.append(halo);
    beats.push([hall,t=>stage(hall,'lit',t>.3)]);
  }
  if(id==='vere'){
    // Build the tear from staggered bands. The game views never move, but
    // the irregular boundary, fragments and sprite cross the same frame.
    const town=$('.atlas-town'),grey=$('.atlas-grey');
    const bands=Array.from({length:27},(_,i)=>Math.round(3*Math.sin(i*3.5)+Math.cos(i)*2));
    const actor=picture('atlas-runner','<svg viewBox="-40 -80 80 84"><g stroke="#30203b" stroke-width="2">'+
      '<path fill="#49305e" d="M-11-22H0V-8L-3-1H-17L-11-9ZM3-22H12V-6L20-1H4Z"/>'+
      '<path fill="#fb789b" d="M-4-39Q-15-40-29-31L-35-39 0-46Z"/>'+
      '<path fill="#7656a2" d="M-8-42L8-43 14-16Q-8-11-20-21Z"/><path fill="#fff0ce" d="M-9-40L7-39 3-17 -8-19Z"/>'+
      '<path fill="#ffd6c0" d="M-14-54L-27-57 -13-45C-7-34 15-34 16-50L23-58 13-56Z"/>'+
      '<path fill="#fff3c0" d="M-23-52C-16-53-23-75 2-75Q18-74 20-53Q11-54 7-65Q6-54-6-50L-5-55Q-11-41-22-47L-17-50Z"/>'+
      '<path d="M3-50V-45M13-51V-46" stroke-width="4"/></g></svg>');
    town.append(actor);
    beats.push([town,t=>{
      const turn=Math.max(0,Math.min(1,(t-.12)*1.45));
      const x=62-24*turn;
      const edge=bands.map((r,i)=>{
        const a=(x+r*(1+.45*Math.sin(turn*9+i*.43))).toFixed(2)+'% ';
        return a+(i*100/bands.length).toFixed(1)+'%,'+a+((i+1)*100/bands.length).toFixed(1)+'%';
      });
      grey.style.setProperty('--tear','polygon(100% 0,'+edge.join(',')+',100% 100%)');
      $('.atlas-pixels',town).style.setProperty('--shift',(x-50)+'%');
      actor.style.left=(35+30*turn)+'%';
      actor.style.bottom=(29+19*Math.sin(turn*Math.PI))+'%';
      stage(actor,'jump',turn>.08&&turn<.92);
    }]);
    const cap=$('#controls');
    select(cap,all('.border-2',cap),.2);
    const coda=$('.atlas-coda');
    if(coda){
      const ghost=actor.cloneNode(true);ghost.classList.add('atlas-escaped');coda.append(ghost);
      beats.push([coda,t=>stage(coda,'escape',t>.21)]);
    }
  }
  document.documentElement.classList.add('atlas');
  new ResizeObserver(trace).observe(main);
  addEventListener('scroll',refresh,{passive:true});
  addEventListener('pageshow',refresh);
  reduced.addEventListener('change',refresh);
  wide.addEventListener('change',refresh);
  trace();
})();

/* Cartridge arrival. Projection and live title share one clock, camera and plate stack. */
window.PocketIntros=Object.create(null);
window.PocketOpening=(()=>{
  'use strict';
  let playing=null;
  // Each opening has two short beats. Keep the full concept in the design notes.
  const quotes={
    zhuguang:[["A forgotten teapot waits in the storeroom.","杂物间里，有一把被遗忘的茶壶。"],["Four hours before the projection fades. Can you reach the light?","投影只能维持四个小时。你能及时回到灯光下吗？"]],
    wonder:[["Follow a legend into a canal town.","循着怪谈，夜入水乡。"],["How much of your journal can you trust?","手中的笔记，有几分可信？"]],
    court:[["Secrets give you power.","手握秘密，便有了筹码。"],["Who will be exposed first?","谁会先露出破绽？"]],
    moderator:[["One post. Seconds to decide.","一条帖子，几秒钟。"],["Who gets to see it?","该让多少人看见？"]],
    magnets:[["Two magnets long for a hug.","两块磁铁，一心想要拥抱。"],["They have to push each other forward.","一路上，却只能推着对方向前。"]],
    vere:[["The disk is failing.","软盘正在损坏。"],["The interface falls into Vere’s world.","界面碎片坠入了维尔的世界。"]],
    milk:[["One cow. A slippery race.","地上打滑，奶牛在跑。"],["Chase the cow or stop a rival?","继续抢奶，还是回头拦人？"]],
    five:[["The terrain shifts with the elements.","五行生克，地势随之而变。"],["Save your strength for the fight.","走哪条路，才能为决战留力？"]],
    sushi:[["Your first shift as a sushi apprentice.","寿司学徒上班第一天。"],["Make every cut count.","切得快，还得切得准。"]],
    bitter:[["A phone rings in the dungeon.","地牢里，电话响了。"],["Deliver the medicine or keep it to survive?","手里的药，交给病人，还是留给自己？"]],
    evacuation:[["The lab is in lockdown.","研究所已封锁。"],["What can you leave behind and still afford passage?","还得凑够船票钱，能舍下什么？"]]
  };
  function speech(game,zh){
    return quotes[game.id]?.map(pair=>pair[+zh])||[game.line[+zh]];
  }
  const files={bitter:['bitter-extra-storm-booth','bitter-extra-bedroom'],evacuation:['evacuation-extra-painted-wet-floor']};
  const cache={};
  function prepare(id){
    if(cache[id])return cache[id];
    const images=(files[id]||[]).map(file=>{
      const image=new Image();image.src='reels/'+file+'.webp';return image;
    });
    if(id==='evacuation')for(const svg of window.evacuationParts){
      const image=new Image();
      image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="890" height="538" preserveAspectRatio="none" '));
      images.push(image);
    }
    return cache[id]=images;
  }
  // These are the real SVG/HTML mastheads. The parent keeps its CSS rotation,
  // alignment, type treatment and filters, even when the viewport changes.
  function letterpress(id,stage){
    const logo=stage.querySelector('#game-type'),menu=stage.querySelectorAll('#game-menu button');
    const tracks=[];
    function cue(el,a,b,frames,easing='cubic-bezier(.16,.69,.24,1)'){
      if(!el)return;
      const animation=el.animate(frames,{duration:1000,fill:'both',easing});
      animation.pause();animation.currentTime=0;
      tracks.push({animation,a,b});
    }
    const fade=(transform,opacity=0)=>({opacity,transform});
    const end=fade('none',1);
    const stroke=(from,to='inset(-35%)')=>[{opacity:.15,clipPath:from},{opacity:1,clipPath:to}];
    const line='cubic-bezier(.25,.41,.3,1)';
    // Reveal the existing artwork. Keep a constant vertex count so fractional
    // sampling never switches to a discrete mask between two frames.
    const trace=(a,b,edge)=>cue(logo,a,b,Array.from({length:33},(_,j)=>({
      clipPath:'polygon('+edge(j/32).map(([x,y])=>x.toFixed(2)+'% '+y.toFixed(2)+'%').join(',')+')'
    })), 'cubic-bezier(.34,.07,.2,1)');
    const wash=(t,sideways)=>[[-38,-38],[138,-38],...Array.from({length:40},(_,i)=>{
      const x=138-i*176/39, trail=Math.sin(i*7.57+t*5)*3+Math.sin(i*2.38)*1.5;
      return [x,-30+t*168+trail+(x-50)*(sideways?-.21:.06)];
    })].map(([x,y])=>sideways?[y,x]:[x,y]);
    switch(id){
      case 'zhuguang':
        cue(logo,.713,.919,[{opacity:0,clipPath:'polygon(105% -20%,140% -20%,130% 120%,66% 120%)'},
          {opacity:1,clipPath:'polygon(-12% -20%,140% -20%,130% 120%,-51% 120%)'}],line);break;
      case 'wonder':
        trace(.733,.93,t=>wash(t,false));break;
      case 'court':
        cue(logo,.75,.93,[fade('perspective(540px) rotateY(-64deg) scale(.87)'),end]);break;
      case 'magnets':{
        const [left,right]=logo.querySelectorAll('img');
        for(const el of [left,right])cue(el,.799,.800,[{opacity:0},{opacity:1}],'linear');
        cue(logo.querySelector('svg'),.787,.912,[fade('scaleX(.08) scaleY(1.4)'),fade('scaleX(1.06) scaleY(.96)',1),end],line);
        break;
      }
      case 'milk':
        cue(logo,.74,.914,[fade('translate(48%,8%) scale(.43) rotate(9deg)'),
          fade('translate(-2%,0) scale(1.05,.96) rotate(-1.5deg)',1),fade('scale(.987,1.01)',1),end],line);break;
      case 'sushi':
        cue(logo,.755,.916,stroke('polygon(-20% -20%,-45% -20%,-20% 120%,-20% 120%)',
          'polygon(-20% -20%,120% -20%,145% 120%,-20% 120%)'),line);break;
      case 'five':cue(logo,.754,.926,stroke('circle(0% at 48% 52%)','circle(102% at 48% 52%)'),line);break;
      case 'bitter':
        cue(logo,.726,.925,[{opacity:0,clipPath:'ellipse(75% 0 at 50% 50%)',transform:'scale(1.16)'},
          {opacity:.85,clipPath:'ellipse(75% 27% at 50% 50%)',transform:'translateX(-1.3%)'},
          {opacity:1,clipPath:'ellipse(100% 104% at 50% 50%)',transform:'none'}],line);break;
      case 'evacuation':
        cue(logo,.737,.94,[fade('scale(1.13)',0),fade('scale(1.055)',.47),fade('scale(1.041)',.26),end],line);
        cue(logo.querySelector('.ev-type span'),.803,.924,[{opacity:0},{opacity:1},{opacity:.12},{opacity:1}]);break;
      case 'moderator':
        cue(logo,.75,.896,stroke('inset(50% -6% 50% -6%)'),line);
        cue(logo.querySelector('svg'),.768,.902,[fade('translateX(-5%)'),fade('translateX(1.5%)',.92),end],'steps(8)');break;
      case 'vere':cue(logo,.755,.89,stroke('inset(0 100% 0 0)'),'steps(14)');break;
    }
    cue(logo.querySelector('small'),.828,.925,[fade('translateY(6px)'),end]);
    menu.forEach((el,i)=>{
      const motion=id==='magnets'?'translateX(-12%)':id==='wonder'?'translateY(-8px)':'translateY(12px)';
      cue(el,.852+i*.022,.927+i*.022,[fade(motion),end]);
    });
    return {
      sample(t){for(const {animation,a,b} of tracks)if(t>a||animation.currentTime>0)
        animation.currentTime=1000*Math.max(0,Math.min(1,(t-a)/(b-a)))},
      clear(){for(const {animation} of tracks)animation.cancel()}
    };
  }
  // The first shot plays *inside* the console's actual CRT. At the instant its
  // borders pass offscreen, the projector has the same scale and centre as the
  // viewport. Reparent that same node, preserving both canvas and timing.
  function flyIn(port,dialog,wash,film){
    if(!port)return ()=>{};
    const pocket=port.querySelector('.pocket'),mat=port.querySelector('.mat'),glass=port.querySelector('.crt');
    const screen=port.querySelector('.loader');
    pocket.style.transform='none';
    const bounds=mat.getBoundingClientRect(),r=glass.getBoundingClientRect();
    const cx=r.x+r.width*.5-bounds.x,cy=r.y+r.height*.5-bounds.y;
    const dx=innerWidth/2-bounds.x,dy=innerHeight/2-bounds.y;
    const end=1.094*Math.max(innerWidth/r.width,innerHeight/r.height);
    const plate=film.getBoundingClientRect(),face=pocket.getBoundingClientRect();
    const px=face.x+face.width/2,py=face.y+face.height/2;
    const filmWidth=Math.max(r.width,r.height*16/9),filmY=plate.y+plate.height/2-innerHeight/2;
    // Model the rounded glass as a small aperture, in console space. Projecting
    // its corners (rather than rasterising a nested transformed canvas) preserves
    // the brush edge on high-DPI and tall screens, right through the push-in.
    const aperture=[];
    for(let i=0;i<4;i++){
      const radius=i===2?.07:.03;
      for(let j=0;j<=5;j++){
        const a=Math.PI*(i-2+j/5)/2;
        aperture.push([r.x+r.width*((i===0||i===3?radius:1-radius)+radius*Math.cos(a))-px,
          r.y+r.height*((i<2?radius:1-radius)+radius*Math.sin(a))-py]);
      }
    }
    const perspective=getComputedStyle(pocket.parentElement).width;
    const k=parseFloat(perspective)*1.28;
    let atEnd=false;
    port.append(dialog);
    return (t,force=false)=>{
      if(atEnd)return;
      const u=Math.min(1,Math.max(0,(t-.011)/.088)),w=u*u*(3-2*u);
      if(force||u>=1){
        atEnd=true;
        for(const p of ['opacity','clip-path'])dialog.style.removeProperty(p);
        for(const p of ['left','top','width','rotate'])film.style.removeProperty(p);
        wash.before(dialog);port.remove();
        dialog.querySelector('button').focus({preventScroll:true});return;
      }
      const rest=1-w,zoom=Math.pow(end,w);
      const glassInk=1-Math.min(1,w*1.09);
      port.style.setProperty('--glass',glassInk);
      screen.style.opacity=1-Math.min(1,t/.018);
      dialog.style.opacity=Math.min(1,t/.018);
      const tx=cx*(1-zoom)+(dx-cx)*w,ty=cy*(1-zoom)+(dy-cy)*w;
      const rad=rest*Math.PI/180,ax=7*rad,ay=-2*rad,az=-3*rad;
      const {cos,sin}=Math;
      function project([x,y]){
        const a=x*cos(ay),b=y*cos(ax)+x*sin(ay)*sin(ax);
        const p=k/(k-y*sin(ax)+x*sin(ay)*cos(ax));
        return [bounds.x+tx+zoom*(px-bounds.x+p*(a*cos(az)-b*sin(az))),
                bounds.y+ty+zoom*(py-bounds.y+p*(a*sin(az)+b*cos(az)))];
      }
      const [mx,my]=project([r.x+r.width/2-px,r.y+r.height/2-py]);
      const ratio=zoom*filmWidth/plate.width;
      const q=Math.min(1,Math.max(0,(ratio-.91)/.18));
      const scale=ratio<.91?ratio:.91+.09*q*(2-q);
      dialog.style.clipPath='polygon('+aperture.map(pt=>project(pt).map(n=>n.toFixed(2)+'px').join(' ')).join(',')+')';
      film.style.width=plate.width*scale+'px';film.style.rotate=az+'rad';
      film.style.left=mx+'px';film.style.top=my+filmY*w*scale+'px';
      pocket.style.transform='perspective('+k+'px) rotate('+(-3*rest)+'deg) rotateX('+(7*rest)+'deg) rotateY('+(-2*rest)+'deg)';
      mat.style.transform='translate('+tx+'px,'+ty+'px) scale('+zoom+')';
    };
  }
  function show({game,zh,diorama,mix,port,finish}){
    if(playing)return;
    const id=game.id,images=prepare(id),dialog=document.createElement('div');
    const stage=document.getElementById('title-stage');
    const art=diorama.exposure();
    dialog.id='prologue';dialog.dataset.id=id;
    dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');
    dialog.setAttribute('aria-label',game.name[+zh]);
    dialog.innerHTML='<canvas class="ambient" width="96" height="54" aria-hidden="true"></canvas><canvas class="film" aria-hidden="true"></canvas><div class="grain"></div><div class="voice" aria-live="polite"></div><button type="button" autofocus>'+(zh?'跳过':'Skip')+'<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 3L12 9L2 15Z M15 3V15"/></svg></button>';
    const [blur,film,grain,caption,button]=dialog.children;
    film.width=innerWidth<780?1120:1600;film.height=film.width*9/16;
    const c=film.getContext('2d',{alpha:false}),background=blur.getContext('2d');
    let seed=63927;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    const pigment=document.createElement('canvas');pigment.width=pigment.height=168;
    const b=pigment.getContext('2d'),d=b.createImageData(168,168);
    for(let i=0;i<d.data.length;i+=4){
      d.data[i]=d.data[i+1]=d.data[i+2]=rand()*255;d.data[i+3]=244;
    }
    b.putImageData(d,0,0);grain.style.backgroundImage='url('+pigment.toDataURL()+')';
    const lines=speech(game,zh),kit=window.Silhouette(rand);
    const duration=Math.round(window.PocketScore[id].duration*1000);
    const controller=new AbortController(),event={signal:controller.signal};
    let raf=0,draw,clock=0,prev=0,ambientTime=-100,lastLine=-1,start,target;
    stage.classList.add('landed');stage.inert=true;
    const wash=stage.parentElement.querySelector('.shade');
    wash.before(dialog);
    const roll=letterpress(id,stage);
    button.focus({preventScroll:true});
    const ease=(t,a,b)=>kit.step((t-a)/(b-a));
    function measure(){
      film.style.transform='';
      const rect=film.getBoundingClientRect();
      start={x:rect.left+rect.width/2,y:rect.top+rect.height/2,w:rect.width};
      const {x,y,w}=diorama.framing();
      target={x:x+w/2-start.x,y:y+w*9/32-start.y,scale:w/start.w};
      if(id==='magnets'){
        // Measure the real poles with the fly-in finished. In portrait the title
        // sits below the valley. Project those two centres back into film space.
        roll.sample(1);
        target.poles=[...stage.querySelectorAll('#game-type img')].map(img=>{
          const r=img.getBoundingClientRect();
          return {x:r.x+r.width/2,y:r.y+r.height/2,w:r.width};
        });
        roll.sample(clock/duration);
      }
    }
    function pole(i,t){
      const end=target.poles[i<0?0:1],f=ease(t,.622,.905);
      const unit=1600/(start.w*(1+(target.scale-1)*f));
      return {u:800+(end.x-start.x-target.x*f)*unit,v:450+(end.y-start.y-target.y*f)*unit,
        size:end.w*unit/61};
    }
    measure();
    // Use the cover's own pigment grading, even on the initial push through the CRT.
    if(id==='wonder')film.style.filter=getComputedStyle(document.querySelector('.scenery')).filter;
    const flight=flyIn(port,dialog,wash,film);
    flight(0);
    window.addEventListener('resize',()=>{flight(1,true);measure()},event);
    function dismiss(cancelled=false){
      if(playing?.node!==dialog)return;
      cancelAnimationFrame(raf);controller.abort();playing=null;
      port?.remove();roll.clear();wash.style.removeProperty("opacity");dialog.remove();stage.inert=false;stage.classList.remove('unlocked');
      film.width=art.width=1;
      if(!cancelled){
        mix.land();finish();
        if(document.activeElement===document.body)stage.querySelector('#explore-title').focus({preventScroll:true});
      }
    }
    playing={node:dialog,cancel:()=>dismiss(true),skip:()=>dismiss()};
    button.addEventListener('click',()=>dismiss(),event);
    document.addEventListener('keydown',e=>{
      if(!['Escape','Enter',' '].includes(e.key)||(e.target.id==='audio'&&e.key!=='Escape'))return;
      e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)dismiss();
    },{...event,capture:true});
    document.addEventListener('visibilitychange',()=>{prev=0},event);
    function rollFrame(now){
      if(playing?.node!==dialog)return;
      if(document.hidden){prev=0;raf=requestAnimationFrame(rollFrame);return}
      if(prev)clock+=Math.min(120,now-prev);
      prev=now;
      try{
        clock=mix.frame(clock);
        const t=Math.min(1,clock/duration);
        flight(t);
        diorama.projectTime(clock/1000,t===1,t);
        c.setTransform(film.width/1600,0,0,film.width/1600,0,0);
        c.save();c.beginPath();draw(c,t);c.restore();
        if(clock-ambientTime>92){background.drawImage(film,0,0,96,54);ambientTime=clock}
        const fit=ease(t,.622,.905);
        film.style.transform='translate('+target.x*fit+'px,'+target.y*fit+'px) scale('+(1+(target.scale-1)*fit)+')';
        // Keep the title independent of the film so lettering crosses moving ink.
        if(t>.83&&stage.inert){
          stage.inert=false;
          stage.addEventListener('click',()=>dismiss(),{capture:true,...event});
          stage.classList.add('unlocked');
        }
        wash.style.opacity=ease(t,.716,.94);

        film.style.opacity=1-ease(t,.927,.999);
        blur.style.opacity=1-ease(t,.837,.976);
        grain.style.opacity=.19*(1-fit);
        button.style.opacity=ease(t,.10,.146)*(1-ease(t,.794,.899));
        const i=lines.length>1&&t>.39?1:0;
        if(lastLine!==i){caption.textContent=lines[i];lastLine=i;}
        const a=i ? .394 : .102,z=(lines.length>1&&!i) ? .388 : .74;
        caption.style.opacity=ease(t,a,a+.047)*(1-ease(t,z-.051,z));
        caption.style.translate='0 '+(9*(1-ease(t,a,a+.074)))+'px';
        roll.sample(t);
        if(t===1)dismiss();else raf=requestAnimationFrame(rollFrame);
      }catch(error){console.error(error);dismiss()}
    }
    function ready(){
      if(playing?.node!==dialog)return;
      try{
        if(id==='evacuation'){
          const g=art.getContext('2d');g.filter='brightness(1.44) saturate(.57)';
          g.drawImage(images[0],0,0,1600,900);
        }
        draw=window.PocketIntros[id]({...kit,art,images,rand,zh,pan:diorama.pan,pole,time:()=>clock/1000});
        rollFrame(0);
      }catch(error){console.error(error);dismiss()}
    }
    if(images.every(img=>img.complete&&img.naturalWidth))ready();
    else Promise.all(images.map(img=>img.decode())).then(ready,()=>dismiss());
  }
  return {show,prepare,cancel:()=>playing?.cancel(),skip:()=>playing?.skip(),get busy(){return !!playing}};
})();

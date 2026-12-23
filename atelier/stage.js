(() => {
'use strict';
const $ = id => document.getElementById(id);
const featured = [
  {id:'wonder', name:['Wonder Tales','鬼神奇谭'], genre:['Folk horror · Narrative cards','民俗悬疑 · 叙事卡牌'], role:['Solo designer · Paper prototype','独立设计 · 纸面原型'], detail: 'Wonder',
    line:["You and your companions investigate a local legend in a Jiangnan canal town. Combine cards and roll the dice to uncover clues. Your journal records mistakes alongside genuine leads. At the end of the chapter, decide which entries you can trust and piece together what happened.","你和同伴来到江南水乡，调查一则民间怪谈。你们要搭配手牌、掷骰寻找线索。笔记里既有发现，也有误判。到了章末，哪些记录可以采信？你们得据此还原真相。"]},
  {id:'court', name:["Tyrant’s Court",'朝堂之上'], genre:['Strategy · Multiplayer cards','权谋博弈 · 多人策略'], role:['Solo designer · Unity 6','独立设计 · Unity 6'], detail: 'Court',
    line:["At court, each piece of evidence gives you leverage over a rival. The more you hold, the harsher the Lord’s punishment if your own secrets come out. Decide when to expose a rival and when to protect yourself.","在朝堂上，你手里的证据越多，牵制对手的筹码就越多。可一旦自己的秘密暴露，君主降下的惩罚也会更重。你得判断何时揭发对手，何时先保全自己。"]},
  {id:'moderator', name:['Moderator','审核员模拟器'], genre:['Simulation · Social systems','模拟经营 · 社会议题'], role:['Solo developer · Unity','独立开发 · Unity'],detail:'Moderator',
    line:["As a community moderator, you have seconds to decide what to do with each post. Promote it, let it through, limit its reach or ban it. Enforce the rules too strictly and users leave. Be too lenient and harmful content spreads.","你是社区内容审核员。每条帖子只有几秒钟的处理时间，你得在推广、放行、限流和封禁之间做出选择。管得太严，用户会离开。放得太宽，有害信息就会扩散。"]},
  {id:'magnets',name:['One Inch Away','一寸之遥'],genre:['Co-op · Physics platformer','双人合作 · 物理平台跳跃'],role:['Gameplay developer · Game jam','玩法开发 · Game Jam'],detail:'Magnets',
    line:["You and your partner play two magnets longing for a hug. The closer you get, the harder you push each other away. Coordinate where you stand and when you jump to launch each other onto high platforms, collect the key and reach the exit together.","你和搭档是两块想要拥抱的磁铁，偏偏靠得越近，彼此的斥力就越强。商量好站位和起跳时机，借这股力把对方送上高台，拿到钥匙，一起抵达出口。"]},
  {id:'vere',name:['Vere','维尔'],genre:['Experimental · Platformer','实验交互 · 平台冒险'],role:['Concept & gameplay · Game jam','概念与玩法 · Game Jam'],detail:'Vere',
    line:["As an old floppy disk fails, pieces of the interface fall into Vere’s world. Guide her from one fragment to the next, testing which ones can support her and which trigger mechanisms that change the path ahead.","一张旧软盘正在损坏，游戏界面的碎片纷纷坠入维尔的世界。你要带她在碎片之间跳跃，试出哪些可以落脚，哪些会触发机关、改变前方的路。"]}
];
const extra = [
  ['milk','Milk Man Crushing','牛奶人乱斗','Party game','派对游戏','MilkManCrushing','MilkManCrushing-zh'],
  ['five','Five Elemental Clash','五行之争','Tabletop strategy','桌面策略','five-elemental-clash-en','five-elemental-clash'],
  ['sushi','Sushi Go Go Go','寿司冲冲冲','Cooking simulation','烹饪模拟','SushiGo','SushiGo']
];
const concepts={
  milk:["Two to six players chase the same cow across a slippery arena. The first to fill their milk gauge wins. Once you’ve dodged a charge, do you keep collecting milk or turn and fire at a rival?","两到六名玩家在湿滑的场地里追着同一头奶牛跑，谁先集满牛奶谁就赢。躲开奶牛的冲撞后，你是继续抢奶，还是回头开枪拦住对手？"],
  five:["As an elemental avatar, explore a randomly assembled map each match, gather resources, challenge bosses and defeat your rivals. Elemental matchups affect travel and combat, so plan a route that leaves enough action points for the final fight.","你化身五行之一，在每局随机拼成的地图上收集资源、挑战首领，最终击败对手。五行生克既影响移动，也影响攻防。你得选好路线，为决战留足行动点。"],
  sushi:["On your first shift as a sushi apprentice, slice the fish, lay each slice over a rice ball and plate the sushi. Your pay depends on how many pieces you serve and how precisely you cut the fish.","第一天当寿司学徒，你要亲手切鱼，把鱼片铺在饭团上，再装盘出餐。下班能挣多少工钱，既看你做了多少份寿司，也看每一刀切得准不准。"]
};
const games=featured.concat(extra.map(([id,en,cn,genre,genreZh,...files])=>({
  id,name:[en,cn],genre:[genre,genreZh],line:concepts[id],files
})),window.pocketPremieres,[
  {id:'zhuguang',name:['Zhuguang','逐光'],genre:['Third-person stealth · Shapeshifting','第三人称潜行 · 形态切换'],
   role:['Game design · 12-day Unity prototype','游戏设计 · 12 天 Unity 原型'],files:['zhuguang-en','zhuguang'],
   line:["You’re a forgotten teapot in a museum storeroom. The projection in the display case will last just four hours. Switch between teapot and human form to slip past the guards, find two keys and a keycard, and return to the spotlight.", "你是一把被遗忘在杂物间的茶壶。闭馆后，展柜里的替身投影只能维持四个小时。你得在茶壶和人形之间切换，避开保安，找齐钥匙和门禁卡，回到展厅的灯光下。"]}
]);
// One sequence for cartridge labels, hardware controls and title-to-title navigation.
const projectOrder=['magnets','vere','evacuation','sushi','court','moderator','bitter','zhuguang','milk','wonder','five'];
const rank=new Map(projectOrder.map((id,i)=>[id,i]));
games.sort((a,b)=>(rank.get(a.id)??rank.size)-(rank.get(b.id)??rank.size));
const desk=$('desk');
const ic = id => '<svg class="ic" aria-hidden="true"><use href="#'+id+'"/></svg>';
const num = i => String(i+1).padStart(2,'0');
const params = new URLSearchParams(location.search);
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
let zh = params.get('lang')!=='en', current=0, page='', cleanup, paused=motionQuery.matches;
const mix=window.createPocketSound();
const t = (en,cn) => zh ? cn : en;
const local = pair => pair[+zh];
const note = (n, duration=.4, volume=.045) => {
  const ctx=mix.context;
  if(!mix.enabled()||!ctx||document.hidden||window.PocketOpening?.busy)return;
  const o=ctx.createOscillator(),g=ctx.createGain(),start=ctx.currentTime;
  o.type='sine';o.frequency.value=n;
  g.gain.setValueAtTime(0,start);
  g.gain.linearRampToValueAtTime(volume,start+.012);
  g.gain.exponentialRampToValueAtTime(.00001,start+duration);
  o.connect(g); g.connect(mix.output);o.start(start);o.stop(start+duration+.03);
}
const main=$('gallery'),overlay=$('overlay'),view=$('view');

const diorama=window.createDiorama($('scenery'),$('weather'));
function audioIcon(){
  const b=$('audio'),on=mix.enabled();
  b.title=on?t('Mute sounds','关闭音效'):t('Enable sounds','开启音效');
  b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(on));
  b.setAttribute('aria-keyshortcuts','M');
  b.innerHTML=ic(on?'sound':'mute');
}
function nav(){
  document.documentElement.lang=zh?'zh-Hans':'en';
  document.title=t('Celine · Game Design Portfolio','Celine · 游戏设计作品集');
  const iconButton=(id,label,icon,active)=>{
    const el=$(id);
    el.title=label; el.setAttribute('aria-label',label);
    if(icon)el.innerHTML=ic(icon);
    if(active!==undefined)el.setAttribute('aria-pressed',String(active));
  }
  $('selection').textContent=t('Home','首页');
  $('library').textContent=t('Projects','项目');
  $('bio').textContent=t('Résumé','简历');
  $('contact').textContent=t('Contact','联系');
  $('lang').textContent=t('中文','EN');
  iconButton('lang',t('切换到中文','Switch to English'));
  audioIcon();
  iconButton('motion',paused?t('Resume motion','开启动效'):t('Pause motion','暂停动效'),paused?'play':'pause',!paused);
  $('full').hidden=!document.fullscreenEnabled;
  iconButton('full',t('Toggle fullscreen','切换全屏'));

  $('home').setAttribute('aria-label',t('Celine · Home','Celine · 首页'));
  const gamePage=!page||['detail','design','credits','play'].includes(page);
  document.body.classList.toggle('in-game',gamePage);
  $('back').lastChild.textContent=gamePage?'':t('Back','返回');
  iconButton('back',t('Back','返回'));
  $('back').hidden=!page||['home','post','desk','bio'].includes(page);
  $('home').hidden=gamePage||!$('back').hidden;
  $('top').hidden=false;
  desk.setAttribute('aria-label',t('Cartridge selection','卡带选关'));
  $('game-menu').setAttribute('aria-label',t('Main menu','主菜单'));
  const game=games[current], recordOnly=game.id==='five'||game.id==='zhuguang';
  $('explore-title').textContent=recordOnly?t('Design notes','完整设计记录'):
    game.id==='wonder'?t('Concept & cards','玩法与卡面'):
    game.caseStudy?(game.id==='bitter'?t('Beta demo','Beta 实机演示'):t('Watch demo','观看实机演示')):t('Start Game','开始游戏');
  $('credits-title').hidden=game.id==='five';
  $('notes-title').textContent=t('Design journey','设计心路历程');
  $('demo21').hidden=!!page||game.caseStudy||!Arcade.has(game.id);
  $('credits-title').textContent=t('Credits','制作人员');
  $('eject').textContent=t('Eject','返回卡带');
  const currentNav=page==='home'?'selection':page==='post'?'contact':page==='bio'||page==='goals'?'bio':'library';
  for(const n of ['selection','library','bio','contact']){
    $(n).classList.toggle('active',n===currentNav);
    if(n===currentNav)$(n).setAttribute('aria-current','page');else $(n).removeAttribute('aria-current');
  }
  const heading=page==='goals'?t('Design goals','设计方向'):gamePage?local(games[current].name):$(currentNav).textContent;
  if(page!=='home')document.title=heading+(page==='design'?' · '+$('notes-title').textContent:page==='credits'?t(' · Credits',' · 制作人员'):'')+' · Celine';
  document.body.classList.toggle('still',paused);
  const lookingAtNotes=page==='design' && view.querySelector('.portfolio-talk') && !view.querySelector('.on-cover');
  diorama.set(outdoors()?page==='home'?'arrival':'post':games[current].id,paused||!!lookingAtNotes,!main.hidden);
}
// Reserve the artwork before the first network response. The intro also
// measures these boxes to find its landing positions.
const markSizes = {"wonder-logo":[310,568],
  "court-logo":[438,341],
  "vere-logo":[411,142],
  "five-logo":[764,208],
  "milk-logo":[685,258],
  "sushi-logo":[844,224],
  "zhuguang-logo":[460,236],
  "pole-left":[104,104],
  "pole-right":[104,104]};
function artTitle(p){
  const mark=name=>{
    const [width,height]=markSizes[name];
    return '<img src="paint6/'+name+'.svg" width="'+width+'" height="'+height+'" alt="" draggable="false">';
  };
  if(p.id==='bitter')return window.remedyMark(zh);
  if(p.id==='evacuation')return '<span class="ev-type">EVACU<span>A</span>TION</span>';
  if(p.id==='magnets')return mark('pole-left')+window.mountMagnets.wordmark+mark('pole-right');
  if(p.id==='moderator')return window.mountModerator.wordmark;
  return mark(p.id+'-logo');
}
function titleFrame(index){
  $('title-stage').classList.remove('landed');
  current=(index+games.length)%games.length;
  const p=games[current];
  document.body.dataset.world=p.id;
  window.PocketOpening?.prepare(p.id);
  const logo=$('game-type');
  logo.setAttribute('aria-label',local(p.name));
  const sub=['wonder','sushi','five','zhuguang'].includes(p.id)?p.name[0]:p.name[1];
  logo.innerHTML=artTitle(p)+(['evacuation','bitter'].includes(p.id)?'':'<small>'+sub+'</small>');
  selectOption(0);
}
const options=[...$('game-menu').children];
let choice=0;
function selectOption(i,focus=false){
  const step=i<choice?-1:1;
  choice=(i+options.length)%options.length;
  while(options[choice].hidden)choice=(choice+step+options.length)%options.length;
  options.forEach((b,j)=>b.classList.toggle('selected',choice===j));
  if(focus)options[choice].focus({preventScroll:true});
}
options.forEach((b,i)=>{
  b.onpointerenter=()=>selectOption(i);
  b.onfocus=()=>selectOption(i);
});
function cycle(step){
  const index=(current+step+games.length)%games.length;
  history.replaceState(history.state,'','#title-'+games[index].id);
  mix.arm(games[index].id,false);mix.title(games[index].id);
  titleFrame(index);nav();if(options.includes(document.activeElement))selectOption(0,true);
}
const pages={home:'home',desk:'projects',bio:'resume',post:'contact',goals:'goals'};
const hashFor=(name,i)=>pages[name]||(name==='play'?'play-'+games[i].id:null)||(name==='credits'?games[i].id+'-credits':name==='design'?games[i].id+'-design':name==='detail'?games[i].id:'title-'+games[i].id);
const outdoors=()=>page==='home'||page==='post';
let book,bookPos=0,bookLang,resumeFilm=false;
// Both the title and the end-of-level notes use the same destination.
const directBooks = {wonder:'wonder-tales',vere:'vere'};
function openRecord(id,replace=false){
  const source=directBooks[id]||games.find(p=>p.id===id).files[+zh];
  const url='../'+source+'.html?lang='+t('en','zh');
  if(replace)location.replace(url);else location.assign(url);
}
function navigate(to,i=current,replace=false){
  const id=games[i].id;
  if((to==='design' && directBooks[id]) ||
    (id==='five' && ['play','detail','credits'].includes(to)) ||
    (id==='zhuguang' && ['play','detail'].includes(to)))return openRecord(id,replace);
  if(page===to&&i===current)return;
  const url=new URL(location.href);
  url.hash=hashFor(to,i);
  const via=replace&&page==='design'&&to==='detail'?history.state?.via:page;
  history[replace?'replaceState':'pushState']({internal:true,via},'',url);
  render(to,i);
}
function showChapter(){
  const game=games[current], design=page==='design',key=design?'design':'play';
  const leaving=book.querySelector(':scope > [data-part]:not([hidden])');
  if(leaving){
    if(leaving.dataset.part==='play')bookPos=overlay.scrollTop;
    for(const v of leaving.querySelectorAll('video'))v.pause();
    leaving.hidden=true;
  }
  let part=book.querySelector(':scope > [data-part="'+key+'"]');
  if(!part){
    part=document.createElement('section');part.dataset.part=key;
    book.append(part);
    part.closeChapter=window['mount'+game.detail](part,zh,game,key,first=>{
      if(page==='design' && games[current]===game)diorama.set(game.id,paused||!first,true);
    },design?artTitle(game):'');
  }
  part.hidden=false;
  if(design)diorama.set(game.id,paused||!part.classList.contains('on-cover'),true);
  if(!design&&resumeFilm){
    resumeFilm=false;
    part.querySelector('video')?.play().catch(()=>{});
  }
  overlay.scrollTop=design?0:bookPos;
}
function render(to,i=current){
  const sameBook=book&&bookLang===zh&&i===current&&(to==='detail'||to==='design');
  if(!sameBook){
    cleanup?.();cleanup=null;book=null;bookPos=0;
    view.replaceChildren();overlay.scrollTop=0;
  }
  if(to!=='home'&&to!=='post')$('welcome').replaceChildren();
  page=to;current=i;
  const game=games[i];
  const leaf=page==='credits';
  const reading=page==='design';
  document.body.classList.toggle('reading-scene',reading);
  main.hidden=!!page&&page!=='play'&&!outdoors()&&!leaf&&!reading;
  $('title-stage').hidden=!!page&&!leaf;
  $('opening').hidden=!!page;
  $('folio').hidden=!leaf;
  $('folio').replaceChildren();
  $('welcome').hidden=!outdoors();
  desk.hidden=page!=='desk';
  overlay.hidden=(!main.hidden&&!reading)||!desk.hidden;
  document.body.classList.toggle('project-open',!overlay.hidden);
  document.body.classList.toggle('desk-open',page==='desk');
  document.body.classList.toggle('title-open',!page||leaf||reading);
  document.body.classList.toggle('outdoors',outdoors());
  document.body.dataset.world=outdoors()?page:game.id;
  document.body.dataset.page=page||'title';
  $('arcade').hidden=page!=='play';
  $('demo21').lastChild.textContent=t('Original demo','原版演示');
  if(!page){titleFrame(i);mix.title(game.id)}
  else if(page==='play')mix.title(game.id);
  else mix.leave();
  nav();
  if(page==='play'){
    cleanup=Arcade.mount(game.id,{root:$('arcade'),zh,tone:note,exit:back,detail:()=>navigate(game.id==='vere'?'design':'detail')});
  }else if(leaf)cleanup=window.mountFolio($('folio'),game,zh,page);
  else if(page==='desk'){
    cleanup=window.mountPocket(desk,games,zh,
      arrive,
      index=>{
        if(!paused)window.PocketOpening.prepare(games[index].id);
        note(167,.138,.034);note(305,.083,.024);
      },
      index=>mix.arm(games[index].id,!paused));
  }else if(outdoors())window.showValley($('welcome'),zh,page);
  else if(page==='bio'||page==='goals')cleanup=window.showRecord(view,zh,page);
  else if(page==='detail'||page==='design'){
    if(game.caseStudy){
      if(!sameBook){
        book=document.createElement('div');book.className='case-book';view.append(book);bookLang=zh;
        cleanup=()=>{for(const part of book.children)part.closeChapter?.()};
      }
      showChapter();
    }else if(page==='design'){
      const journal=document.createElement('section');
      view.append(journal);
      // Keep the title shot running under the first spread. Freeze it when
      // looking at original artwork and notes on the following pages.
      cleanup=window.mountJournal(journal,zh,game,'design',first=>{
        diorama.set(game.id,paused||!first,true);
      });
    }else cleanup=game.files?window.mountSideQuest(view,zh,game):window['mount'+game.detail](view,zh,game);
  }
  if(page!=='desk'&&history.state?.internal&&!$('back').hidden)$('back').focus({preventScroll:true});
  window.scrollTo(0,0);
}
function back(){
  if(page==='home')return;
  const to=page==='design'?(history.state?.via==='detail'?'detail':''):page==='detail'||page==='play'||page==='credits'?'':!page?'desk':page==='goals'?'bio':'home';
  if(history.state?.internal&&history.state.via===to)history.back();
  else navigate(to,current,true);
}
function route(){
  window.PocketOpening?.cancel();
  if(history.state?.internal){
    const u=new URL(location.href);
    if(u.searchParams.get('lang')!==t('en','zh')){
      u.searchParams.set('lang',t('en','zh'));history.replaceState(history.state,'',u);
    }
  }
  const hash=location.hash.slice(1);
  if(/^(?:play-)?five(?:-credits)?$/.test(hash))return openRecord('five',true);
  if(/^(?:play-)?zhuguang$/.test(hash))return openRecord('zhuguang',true);
  const direct=hash.match(/^(wonder|vere)-design$/);
  if(direct)return openRecord(direct[1],true);
  const id=hash.replace(/^play-(evacuation|bitter|wonder)$/, '$1').replace(/^wonder-(check|playtest)$/, 'wonder');
  if(id!==hash)history.replaceState(history.state,'','#'+id);
  const index=games.findIndex(p=>'title-'+p.id===id);
  const i=games.findIndex(p=>p.id===id);
  const j=games.findIndex(p=>p.id+'-design'===id);
  const k=games.findIndex(p=>p.id+'-credits'===id);
  const play=games.findIndex(p=>id==='play-'+p.id&&Arcade.has(p.id));
  if(play>=0)render('play',play);
  else if(k>=0)render('credits',k);
  else if(id==='website-development'){render('bio');$('site-note').scrollIntoView({block:'end'})}
  else if(index>=0)render('',index);
  else if(i>=0)render('detail',i);
  else if(j>=0)render('design',j);
  else if(id&&!['library','desk','projects','resume','bio','goals','contact','home'].includes(id)){
    history.replaceState({},'','#projects');render('desk');
  }
  else render(({library:'desk',desk:'desk',projects:'desk',bio:'bio',resume:'bio',goals:'goals',contact:'post'})[id]||'home');
}
$('lang').onclick=()=>{
  zh=!zh;
  try{localStorage.setItem('siteLang',t('en','zh'))}catch{}
  const u=new URL(location.href);
  u.searchParams.set('lang',t('en','zh'));
  history.replaceState(history.state,'',u);
  render(page,current);
};
$('audio').onclick=()=>{mix.toggle();audioIcon()};
document.addEventListener('keydown',e=>{
  if(e.key.toLowerCase()!=='m'||e.repeat||e.altKey||e.ctrlKey||e.metaKey||
    e.target.closest?.('input,textarea,select,[contenteditable]')||$('audio').getClientRects().length===0)return;
  e.preventDefault();$('audio').click();
});
$('motion').onclick=()=>{paused=!paused;nav()};
motionQuery.addEventListener('change',e=>{paused=e.matches;if(paused&&window.PocketOpening?.busy)window.PocketOpening.skip();nav()});
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}};
$('back').onclick=back;
$('home').onclick=$('selection').onclick=()=>navigate('home');
$('library').onclick=()=>navigate('desk');
$('bio').onclick=()=>navigate('bio');
$('contact').onclick=()=>navigate('post');
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-screen],[data-case],[data-title]');
  if(!a)return;
  if(a.dataset.screen==='back')back();else if(a.dataset.screen)navigate(a.dataset.screen);
  else if(a.dataset.title){const index=games.findIndex(p=>p.id===a.dataset.title);if(index>=0)navigate('',index)}
  else if(a.dataset.case==='play'){
    resumeFilm=true;
    if(history.state?.via==='detail')back();else navigate('detail',current,true);
  }
  else if(a.dataset.case==='design')navigate('design');
});
$('credits-title').onclick=()=>navigate('credits');
$('eject').onclick=back;
$('notes-title').onclick=()=>navigate('design');
// The cartridge's own loading callback is the ONLY path that plays a reel.
// Back/forward, direct links, switching titles, and returning from a game are instant.
function arrive(index){
  const game=games[index];
  const show=!paused&&!motionQuery.matches&&window.PocketIntros?.[game.id];
  let port;
  if(show){
    port=document.createElement('div');port.className='through-screen';
    port.append(desk.querySelector('.mat'),desk.querySelector('.deck-message'));
    port.querySelectorAll('button').forEach(b=>b.tabIndex=-1);
    document.body.append(port);
  }
  if(show)mix.opening(game.id);
  navigate('',index);
  if(!show)return;
  diorama.set(game.id,true,true);
  window.PocketOpening.show({game,zh,diorama,mix,port,finish:()=>{
    diorama.set(game.id,paused,true);
  }});
}
function beginPlay(replace=false){
  if(window.PocketOpening?.busy)return;
  const id=games[current].id;
  if(Arcade.has(id))mix.arm(id,false);
  navigate(Arcade.has(id)?'play':'detail',current,replace);
}
function explore(){
  if(!games[current].caseStudy)return beginPlay();
  navigate('detail');
  view.querySelector('video')?.play().catch(()=>{});
}
$('explore-title').onclick=explore;
$('demo21').onclick=()=>navigate('detail');
view.addEventListener('click',e=>{const el=e.target.closest('[data-open]');if(el)navigate('detail',+el.dataset.open)});
document.addEventListener('pointerover',e=>{if(page&&page!=='play'&&page!=='desk'&&e.pointerType==='mouse'&&e.target.closest('button:not(#audio),a')&&!e.target.closest('button,a').contains(e.relatedTarget))note(880,.15,.012)});
document.addEventListener('keydown',e=>{
  if(window.PocketOpening?.busy||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
  if(page==='desk'||document.fullscreenElement?.localName==='video'||view.querySelector('dialog[open]'))return;
  if(e.key==='Escape'){e.preventDefault();back();return}
  if(page)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();cycle(e.key==='ArrowLeft'?-1:1);
  }
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
    e.preventDefault();selectOption(choice+(e.key==='ArrowUp'?-1:1),true);note(720,.1,.02);
  }
  if((e.target===$('audio')||e.target===$('demo21'))&&(e.key==='Enter'||e.key===' '))return;
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)options[choice].click()}
});
// The existing feedback belongs to the scene, independent of its position on the desk.
const feedback={wonder:587.33,court:196,moderator:329.63,magnets:659.25,vere:466.16,
  milk:369.99,five:311.13,sushi:440,zhuguang:523.25};
view.addEventListener('click',e=>{
  if(games[current].caseStudy||!mix.enabled()||!e.target.closest('button'))return;
  const id=games[current].id, n=feedback[id];
  if(!n)return;
  note(n,.42,.05);
  setTimeout(()=>note(n*(id==='moderator'?.75:1.5),.32,.035),60);
});
let start;
main.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
main.addEventListener('touchend',e=>{
  if(page||!start||window.PocketOpening?.busy)return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.5)cycle(dx<0?1:-1);
  start=null;
},{passive:true});
window.addEventListener('popstate',route);
route();
})();

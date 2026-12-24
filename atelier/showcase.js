// Original gameplay recordings. The one design link goes directly to the manuscript.
window.mountFilm=function(root,zh,game){
  const view=document.createElement('div');
  root.append(view);
  const t=(cn,en)=>zh?cn:en, id=game.id, ev=id==='evacuation';
  const demo=ev?t('实机演示','Gameplay'):t('Beta 实机演示','Beta demo');
  const events=new AbortController(), listen=(target,name,fn)=>target.addEventListener(name,fn,{signal:events.signal});
  const title=game.name[+zh];
  view.className='feature-film '+(ev?'lab':'remedy');
  const film='reels/'+id+'.mp4?v=25';
  view.innerHTML=`<div class="screening">
      <video src="${film}" playsinline preload="metadata" controls poster="reels/${id}-film.jpg" aria-label="${title} · ${demo}">
        ${ev?'<track kind="subtitles" srclang="zh" label="中文 · 设计说明" src="reels/evacuation-zh.vtt"><track kind="subtitles" srclang="en" label="English · Design notes" src="reels/evacuation-en.vtt">':''}
      </video>
      <div class="screen-caption"><h1>${title}</h1><span>${ev?'Unity Alpha 2':demo}</span>
        <button type="button" data-case="design">${t('完整设计记录','Design record')} <b aria-hidden="true">→</b></button>
      </div>
    </div>`;
  const video=view.querySelector('video'), more=view.querySelector('[data-case]');
  listen(video,'ended',()=>{more.focus({preventScroll:true})});
  listen(video,'error',()=>{
    const a=document.createElement('a');a.href=film;a.textContent=t('打开视频文件','Open video file');
    view.querySelector('.screen-caption span').replaceChildren(a);
  });
  return ()=>{events.abort();video.pause();video.removeAttribute('src');video.load()};
};

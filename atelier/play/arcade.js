window.PocketGames=Object.create(null);
window.Arcade=(()=>{
  const ids=['moderator','sushi','magnets','vere','court'];
  const assets=new Map();
  function load(file){
    if(assets.has(file))return assets.get(file);
    const promise=new Promise((resolve,reject)=>{
      const css=file.endsWith('.css'),el=document.createElement(css?'link':'script');
      if(css)el.rel='stylesheet';
      el[css?'href':'src']='play/'+file+'?v=38';
      el.onload=resolve;el.onerror=()=>{assets.delete(file);reject(new Error(file))};
      document.head.append(el);
    });
    assets.set(file,promise);
    return promise;
  }
  function mount(id,options){
    const {root,zh}=options;
    root.dataset.game=id;
    const files=[(['magnets','vere'].includes(id)?'jump':id)+'.css',id+'.js'];
    if(['sushi','moderator'].includes(id))files.push('scores.css','scores.js','rules.js');
    if(id==='magnets')files.push('pole-paint.js','pole-paint.css');
    if(id==='court')files.push('court-audio.js');
    let left=false,unmount;
    Promise.all(files.map(load)).then(()=>{
      if(!left)unmount=PocketGames[id](options);
    }).catch(error=>{
      console.error(error);
      if(!left)root.innerHTML='<button style="position:absolute;inset:35% 20%;background:#142225ef;color:white" data-screen="back">'+(zh?'载入失败，返回标题':'Could not load. Back to title')+'</button>';
    });
    return ()=>{left=true;unmount?.();root.replaceChildren();root.removeAttribute('class');root.removeAttribute('style');delete root.dataset.game};
  }
  return {has:id=>ids.includes(id),mount};
})();

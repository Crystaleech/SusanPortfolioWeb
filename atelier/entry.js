// Preserve the original standalone pages as a fallback and for side-by-side review.
(() => {
  const url=new URL(location.href);
  if (url.searchParams.get('legacy')==='1') return;
  const target=new URL('atelier/index.html',url);
  target.search=url.search;
  const page=document.currentScript.dataset.page;
  const route=url.hash.slice(1);
  target.hash=route==='website-development'?route:page==='home'?(route||'home'):page;
  if(!target.searchParams.has('lang')){
    try{
      // Keep the old homepage link in English even after a visit in Chinese.
      const lang=page==='home'?'en':localStorage.getItem('siteLang');
      if(lang==='en'||lang==='zh')target.searchParams.set('lang',lang);
    }catch{}
  }
  location.replace(target.href);
})();

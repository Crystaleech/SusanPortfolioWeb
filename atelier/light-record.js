(() => {
  'use strict';
  const frames = [...document.querySelectorAll('.frames figure')];
  const controls = document.querySelector('.turn');
  const language = document.querySelector('.lang-switch');
  const route = new URL(language.href);
  const chapters = [...document.querySelectorAll('.case-nav__link')];
  const bar = document.querySelector('.case-nav');
  let index = 0;

  // Jump back to the same chapter, including its selected illustration, after switching language.
  function keepPlace() {
    const chapter = chapters.find(a => a.hasAttribute('aria-current'));
    const target = chapter?.hash || '';
    if (target === '#video') route.hash = '#' + frames[index].id;
    else route.hash = target;
    language.href = route.href;
  }
  new MutationObserver(keepPlace).observe(bar, {
    subtree:true, attributes:true, attributeFilter:['aria-current']
  });
  function select(n) {
    index = (n + frames.length) % frames.length;
    frames.forEach((frame, i) => frame.hidden = i !== index);
    controls.querySelector('.count').textContent = (index + 1) + ' / ' + frames.length;
    keepPlace();
  }
  function chooseAnchor() {
    const step = frames.findIndex(f => '#' + f.id === location.hash);
    if (step < 0) return;
    select(step);
    // Preserve the diagram header and navigation when arriving at a specific plate.
    document.getElementById('video').scrollIntoView({block:'start',behavior:'instant'});
  }
  function shift(amount) {
    select(index + amount);
    const url = new URL(location.href);
    url.hash = frames[index].id;
    history.replaceState(history.state, '', url);
  }
  controls.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => shift(Number(button.dataset.step)));
  });
  controls.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    shift(e.key === 'ArrowRight' ? 1 : -1);
  });
  controls.hidden = false;
  select(0);
  chooseAnchor();
  addEventListener('hashchange', chooseAnchor);
  language.addEventListener('click', keepPlace);
})();
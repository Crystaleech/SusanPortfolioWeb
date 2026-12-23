/* A one-post example based on post_042 in the project's published JSON. */
(() => {
  const cases = {
    promote: [10, -20],
    limit: [-5, 15]
  };
  const glyphs = {
    M: 'M0 88V0h19l9 41 9-41h19v88H42V35L32 80h-8L14 35v53Z',
    O: 'M0 8l8-8h29l8 8v72l-8 8H8l-8-8Zm16 6v60h13V14Z',
    D: 'M0 0h36l9 9v70l-9 9H0Zm16 14v60h13V14Z',
    E: 'M0 0h39v15H16v20h19v15H16v23h23v15H0Z',
    R: 'M0 0h37l8 8v34l-8 8 10 38H30l-8-36h-6v36H0Zm16 14v24h13V14Z',
    A: 'M0 88 13 0h24l13 88H33l-2-17H18l-2 17Zm20-32h9l-4.5-38Z',
    T: 'M0 0h46v15H31v73H15V15H0Z',
  };
  const title = `<svg class="mdr-title" viewBox="0 0 469 88" aria-hidden="true" fill="currentColor" fill-rule="evenodd">
    ${Array.from('MODERATOR', (g, i) => '<path transform="translate(' + [0,62,113,164,209,260,314,365,416][i] + ' 0)" d="' + glyphs[g] + '"/>').join('')}
  </svg>`;
  const eye = `<svg viewBox="0 0 154 105" class="mdr-eye" aria-hidden="true" fill="none" stroke="currentColor">
    <path d="M1 24V6h18m116 0h18v18M1 81v18h18m116 0h18V81" stroke-width="2"/>
    <path d="M0 53H154M77 0V105M0 15H154M0 91H154" opacity=".52" stroke-dasharray="2 3"/>
    <circle cx="77" cy="53" r="47" stroke-dasharray="1 4" stroke-width="5"/>
    <path d="M6 53Q77 -17 148 53Q77 123 6 53Z" fill="currentColor" fill-opacity=".12" stroke-width="3"/>
    <path d="M14 46Q77 -24 140 46M14 60Q77 130 140 60" opacity=".55"/>
    <g class="mdr-pupil">
      <circle cx="77" cy="53" r="27" stroke-width="2"/>
      <circle cx="77" cy="53" r="20" stroke-width="9" stroke-dasharray="1 2"/>
      <circle cx="77" cy="53" r="12" fill="currentColor"/>
      <circle cx="81" cy="48" r="4" stroke="none" fill="#12251c"/>
    </g>
    <path class="mdr-beam" d="M4 12h146" stroke-width="2"/>
  </svg>`;

  window.mountModerator = (root, zh) => {
    const t = (en, cn) => zh ? cn : en;
    const signal = new AbortController();
    const listen = (element, callback) => element.addEventListener('click', callback, {signal: signal.signal});
    const meter = label => `<div class="mdr-meter">
      <div class="mdr-reading"><span>${label}</span><b>0</b></div>
      <div class="mdr-rail" aria-hidden="true"><i></i></div>
    </div>`;
    const key = (name, label, path) => `<button type="button" data-choice="${name}" aria-pressed="false">
      <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${path}"/></svg>
      ${label}
    </button>`;
    root.innerHTML = `
      <section class="mdr-scene" lang="${zh ? 'zh-CN' : 'en'}">
        <div class="mdr-wrap">
          <div class="mdr-copy">
            <div class="mdr-credit"><i></i>${t('Solo development', '独立开发')} <span>/</span> Unity <span>/</span> 2026</div>
            <h1 aria-label="${t('Moderator','审核员模拟器')}">${zh ? '审核员模拟器' : title}</h1>
            <div class="mdr-id">${t('Content moderation simulator','Moderator')}<i></i></div>
            <h2>${t('How do you keep a community safe without driving people away?', '怎样守住信息安全，又不让社区失去活力？')}</h2>
            <p>${t('Decide which posts to promote, approve, restrict or ban before the clock runs out. Each choice affects both the community and the spread of harmful content.','在倒计时结束前决定推广、放行、限流还是封禁。每次决定都会影响社区满意度和信息安全。')}</p>
            <div class="mdr-links">
              <a href="../moderator.html?lang=${zh ? 'zh' : 'en'}">${t('Full case study','查看完整设计')} <span>→</span></a>
              <a href="https://crystaleech.itch.io/moderator" target="_blank" rel="noopener">${t('Play on itch.io','在 itch.io 试玩')} <span>↗</span></a>
            </div>
          </div>
          <div class="mdr-box">
            <div class="mdr-machine">
              <div class="mdr-strip" aria-hidden="true"><i></i><b>MONITOR &nbsp; / &nbsp; 042</b><span></span><i></i></div>
              <div class="mdr-bezel">
                <div class="mdr-glass">
                  <div class="mdr-tube">
                    <div class="mdr-status"><strong>${t('Decision demo','决策演示')}</strong><span>POST_042</span></div>
                    <div class="mdr-input">
                      ${eye}
                      <div>
                        <small>${t('Flagged for review','等待审核')}</small>
                        <p>${t('Suspicious link detected…','检测到可疑链接…')}</p>
                      </div>
                    </div>
                    <div class="mdr-controls">
                      ${key('promote', t('Promote','推广'), 'M2 10l8-8 8 8M10 2v16')}
                      ${key('limit', t('Limit','限流'), 'M2 5l8 8 8-8M2 18h16')}
                    </div>
                    <div class="mdr-gauges" aria-live="polite" aria-atomic="true">
                      ${meter(t('Happiness','社区满意度'))}
                      ${meter(t('Safety','信息安全性'))}
                    </div>
                    <div class="mdr-report"><span></span><button type="button" disabled>${t('Reset','重置')}</button></div>
                  </div>
                  <video class="mdr-video" controls muted playsinline preload="none" hidden
                    poster="../Moderator/moderator-gameplay1.png" aria-label="${t('Gameplay recording','实机录屏')}">
                    <source src="../Moderator/moderator-demo.mp4" type="video/mp4">
                  </video>
                </div>
              </div>
              <div class="mdr-panel">
                <div class="mdr-vent" aria-hidden="true"></div>
                <div class="mdr-inputs" role="group" aria-label="${t('Monitor input','显示内容')}">
                  <button type="button" aria-pressed="true">${t('Demo','决策演示')}</button>
                  <button type="button" aria-pressed="false">${t('Gameplay','实机录屏')}</button>
                </div>
                <span class="mdr-led" aria-hidden="true"></span>
              </div>
            </div>
          </div>
        </div>
      </section>`;
    const get = selector => root.querySelector(selector);
    const machine = get('.mdr-machine');
    const reset = get('.mdr-report button');
    const video = get('.mdr-video');
    const choices = root.querySelectorAll('.mdr-controls button');
    const inputs = root.querySelectorAll('.mdr-inputs button');
    const feedback = {
      promote: t('More reach, greater risk.', '更多人点击，风险随之上升。'),
      limit: t('Less reach, less risk.', '减少传播，降低风险。'),
      idle: t('Choose an action.', '请选择一项操作。')
    };
    function decide(choice) {
      const deltas = cases[choice] || [0, 0];
      machine.dataset.result = choice;
      choices.forEach(key => key.setAttribute('aria-pressed', String(key.dataset.choice === choice)));
      root.querySelectorAll('.mdr-meter').forEach((meter, i) => {
        const value = deltas[i];
        meter.querySelector('b').textContent = (value > 0 ? '+' : '') + value;
        meter.classList.toggle('mdr-negative', value < 0);
        meter.style.setProperty('--delta', value / 20);
      });
      get('.mdr-report span').textContent = feedback[choice];
      reset.disabled = choice === 'idle';
    }
    decide('idle');
    choices.forEach(key => listen(key, () => decide(key.dataset.choice)));
    listen(reset, () => {
      decide('idle');
      choices[0].focus({preventScroll:true});
    });
    inputs.forEach((button, i) => listen(button, () => {
      const live = i === 1;
      inputs.forEach(key => key.setAttribute('aria-pressed', String(button === key)));
      machine.classList.toggle('mdr-live', live);
      video.hidden = !live;
      get('.mdr-tube').inert = live;
      if (live) video.play().catch(() => { /* The user can still use the native controls. */ });
      else video.pause();
    }));
    return () => {
      signal.abort();
      video.pause();
    };
  };
  window.mountModerator.wordmark=title;
})();

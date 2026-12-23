/* A small interactive rules illustration for the portfolio, not the Unity build. */
(() => {
  const crown = '<path d="M2 5l7 6 5-9 5 9 7-6-3 12H5Z M6 20h16" stroke="currentColor" stroke-width="1.4" fill="none"/><path fill="currentColor" d="m14 8 2.5 4-2.5 3-2.5-3Z"/>';
  // Three paper-cut motifs share a circular field and a limited ink palette.
  const seals = [
    `<circle r="68" fill="url(#ct-foil)"/>
     <g transform="rotate(-10)">
       <path fill="#271719" d="M-78-42L-12-82 80-37 78 47-79 46Z"/>
       <path fill="#993529" d="M-76-39L-11-76 76-36-5 19Z"/>
       <path fill="#ece0be" d="M-54-65L53-54 54 22-63 21Z"/>
       <path fill="#231a1a" d="M-42-48L31-39-41-43ZM-44-37L12-31-45-32Z"/>
       <path fill="#eee1bc" d="M-77-38L-3 10 78-36 77 45-78 44Z"/>
       <path fill="#9b6646" d="M-72-33L-3 6 74-34 8 7 75 42-6 12-73 41-14 7Z"/>
       <path fill="#a22a22" d="M-77-6L80-3 78 3-76 6Z"/>
       <path fill="#6e1718" d="M-21 4Q-20-19-1-17 21-18 20 5 14 25-2 24-21 23-21 4Z"/>
       <path fill="#bb3326" d="M-17 1Q-11-19 7-12 21-7 14 10 5 25-9 16-21 10-17 1Z"/>
       <path fill="#f5ce87" d="M-4 3A5 5 0 1 1 3 3L5 11H-6Z"/>
     </g>`,
    `<circle r="68" fill="#b42c24"/>
     <path fill="#211617" d="M-79 74Q-38 38-38-14L-48-2-39-26-47-22Q-31-64 6-56 29-54 38-35 74-34 83-13L61-18 75-7 36-17Q14-12 17 14L10 8Q13 27 42 45L21 42 41 58 11 49Q-3 51-9 67L-12 55Q-25 61-49 82L-39 60Z"/>
     <path fill="url(#ct-foil)" d="M34-32Q61-36 78-17L42-24 29-20ZM40-22L68-12 37-19Z"/>
     <path fill="#eece84" d="M-15-36Q3-40 22-32L7-24Q-1-23-15-36Z"/>
     <circle cx="6" cy="-32" r="5" fill="#1d1110"/>
     <path fill="#f7e3b9" d="M-32-26Q-22-55 9-49-15-46-32-26M-35 40Q-10 15-16-16-12 24-35 40M-30 53Q-6 20-6 1-5 31-30 53M-16 48Q1 35 3 13 6 34-16 48"/>
     <path fill="#b42c24" d="M60-19Q55 1 71 20 80 37 62 56 79 48 78 28 78 21 67 8 57-4 60-19Z"/>`,
    `<circle r="68" fill="#281215"/>
     <path fill="#d6a252" d="M-34-34L-60-68-42-31-74-43-50-26-75-27-50-17ZM6-39L1-90-8-35-32-70-20-32ZM29-34L48-83 40-39 76-59 51-33 83-32 51-20Z"/>
     <path fill="#f6e5bb" d="M-82 3Q-7-72 83-5-8 65-82 3Z"/>
     <circle r="29" cy="-3" fill="#b62f23"/>
     <path fill="#271719" d="M-82 3Q-17-80 83-5 2-58-82 3ZM0-34Q-21-5-2 28 21-4 0-34Z"/>
     <path fill="url(#ct-foil)" d="M-15 61Q-8 51-3 32 1 48 12 62C25 92-26 93-15 61Z"/>
     <path fill="#fff1cf" d="M-11 63Q-13 74-5 77-10 77-11 73-14 70-11 63Z"/>
     <circle cx="8" cy="-11" r="5" fill="#fff1cf"/>`
  ];
  const engravings = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" class="ct-defs"><defs>
    <linearGradient id="ct-foil" x1="0" y1="0" x2=".76" y2="1">
      <stop stop-color="#d1a459"/><stop offset=".42" stop-color="#e7c780"/><stop offset=".43" stop-color="#ebd18d"/><stop offset="1" stop-color="#bd8946"/>
    </linearGradient>
    ${seals.map((icon,i)=>`<g id="ct-seal${i}">${icon}</g>`).join('')}
  </defs></svg>`;

  window.mountCourt = (root, zh) => {
    const t = (en, cn) => zh ? cn : en;
    const link = zh ? '../tyrants-court-zh.html?lang=zh' : '../tyrants-court.html?lang=en';
    const stateNames = t(['Sealed','Rumor','Exposed'], ['封存','流言','揭露']);
    const levels = [0,1,2];
    let resolved = false;
    root.innerHTML = `<article class="ct-world ${zh ? 'ct-zh' : ''}">
      ${engravings}
      <div class="ct-layout">
        <header class="ct-intro">
          <div class="ct-kicker"><svg viewBox="0 0 28 23" aria-hidden="true">${crown}</svg>${t('Strategy card game','策略卡牌游戏')}</div>
          <h2>${t('Tyrant’s <em>Court</em>', '朝堂之上')}</h2>
          <p class="ct-meta">${t('Solo designer','独立设计')} <b>✦</b> Unity 6 <b>✦</b> 2026</p>
          <p class="ct-summary">${t('After two rounds of playtesting, I removed direct attacks. Now the way to hurt a rival is to expose their secrets before the monarch passes judgment.', '经过两轮试玩，我取消了直接攻击。现在，想要扳倒政敌，就要赶在君主裁决之前，揭露他们的秘密。')}</p>
        </header>
        <section class="ct-table" aria-label="${t('Interactive evidence example','证据机制示例')}">
          <h3 class="ct-rubric">${t('Evidence · Rule preview','证据 · 机制演示')}</h3>
          <div class="ct-hand">
            ${levels.map((n,i)=>`<button type="button" class="ct-card" aria-describedby="ct-hint" data-card="${i}"></button>`).join('')}
          </div>
          <div class="ct-lower">
            <p id="ct-hint">${t('Tap a card to cycle its state. Each exposed secret costs 1 HP at the end of the round.', '点击卡牌切换证据状态。回合结束时，每份已揭露的证据会使你失去 1 点生命。')}</p>
            <div class="ct-actions">
              <output class="ct-forecast" aria-live="polite"></output>
              <button type="button" class="ct-resolve"></button>
            </div>
          </div>
        </section>
        <nav class="ct-links" aria-label="${t('Project materials','项目资料')}">
          <a href="${link}">${t('Full case study','完整设计记录')} <span aria-hidden="true">↗</span></a>
          <button type="button" class="ct-play"><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor"/><path fill="currentColor" d="M10 7.5l7 4.5-7 4.5Z"/></svg>${t('Watch prototype','实机录屏')}</button>
        </nav>
        <section class="ct-film" hidden>
          <h3 class="ct-rubric">${t('Refined prototype','修改版原型')}</h3>
          <video preload="none" controls playsinline muted aria-label="${t('Refined Unity prototype','修改版 Unity 原型录屏')}" src="../TyrantRefined.mp4"></video>
          <p>${t('The monarch explains exposure at 00:53. The first hand is dealt at 01:09.', '00:53 君主解释证据暴露规则。01:09 开始发牌。')}</p>
          <button type="button" class="ct-return">← &nbsp;${t('Return to cards','返回卡牌')}</button>
        </section>
      </div>
      <p class="ct-credit">${t('Unity prototype · AI-generated art and code','Unity 原型使用了 AI 生成的美术素材和代码')}</p>
    </article>`;

    const $ = s=>root.querySelector('.ct-'+s);
    const cards = [...root.querySelectorAll('.ct-card')];
    const table=$('table'), forecast=$('forecast'), resolve=$('resolve'), film=$('film'), play=$('play'), back=$('return');
    const video=film.querySelector('video');
    function renderCard(i) {
      const n=levels[i], name=stateNames[n];
      const card=cards[i];
      card.dataset.level=n;
      card.setAttribute('aria-label',t(`Evidence ${i+1}, ${name}, level ${n}`,`证据${i+1}，${name}，等级${n}`));
      card.innerHTML=`<svg class="ct-engraving" viewBox="0 0 210 326" aria-hidden="true">
        <path fill="var(--ct-stock)" d="M1 1L209 0 210 325 0 326Z"/>
        <path fill="none" stroke="currentColor" opacity=".75" stroke-width="1.2" d="M11 53L10 315 154 316M199 274L200 11 56 10"/>
        <use href="#ct-seal${n}" transform="translate(105 147)"/>
        <g fill="currentColor" text-anchor="middle" font-family="Cinzel, Georgia, serif">
          <text x="29" y="38" font-size="28">${n}</text><text x="29" y="38" font-size="28" transform="rotate(180 105 163)">${n}</text>
          <text x="106" y="265" font-size="${zh?26:18}" letter-spacing="${zh?5:1.5}" font-weight="600">${name.toUpperCase()}</text>
        </g>
      </svg>`;
    }
    function update() {
      const loss=levels.filter(n=>n===2).length;
      table.classList.toggle('ct-judged',resolved);
      cards.forEach(c=>{ c.disabled=resolved; });
      forecast.innerHTML=`<span>${resolved?t('Verdict','裁决结果'):t('At risk','预计损失')}</span><strong>${loss?'−'+loss+' HP':t('Safe','安全')}</strong>`;
      resolve.textContent=resolved?t('Deal again','重新发牌'):t('Resolve round','回合结算');
    }
    cards.forEach((card,i)=>{
      renderCard(i);
      card.onclick=()=>{
        if(resolved)return;
        levels[i]=(levels[i]+1)%3;
        renderCard(i);
        update();
      };
    });
    resolve.onclick=()=>{
      resolved=!resolved;
      if(!resolved) {
        levels.splice(0,3,0,1,2);
        cards.forEach((_,i)=>renderCard(i));
      }
      update();
    };
    update();
    function toggleFilm(show) {
      table.hidden=show;
      film.hidden=!show;
      play.setAttribute('aria-pressed',String(show));
      if(show) {
        video.play().catch(()=>{ /* Native controls remain available. */ });
        video.focus({preventScroll:true});
        film.scrollIntoView({block:'nearest'});
      } else {
        video.pause();
        play.focus({preventScroll:true});
        table.scrollIntoView({block:'nearest'});
      }
    }
    play.onclick=()=>toggleFilm(film.hidden);
    back.onclick=()=>toggleFilm(false);
    return ()=>{
      video.pause();
      video.removeAttribute('src');
      video.load();
      cards.forEach(card=>{card.onclick=null});
      resolve.onclick=play.onclick=back.onclick=null;
    };
  };
})();

(() => {
  const stamp=`<svg class="signature" viewBox="-8 0 550 208" aria-hidden="true" fill="#fff4d0">
    <g transform="rotate(-6 261 101)" filter="url(#pencil)">
    <path d="M140 83C134 98 115 87 116 78C138 36 123 16 83 53C34 97 14 174 64 161C87 155 118 131 136 110L142 117C133 150 71 205 30 178C-26 143 46 20 109 13C155 9 166 49 140 83Z"/>
    <path id="small-e" fill-rule="evenodd" d="M151 138C155 162 202 131 226 107L230 114C211 158 145 189 128 155C111 123 150 75 181 79C222 85 197 137 151 138ZM152 125Q181 116 177 96Q164 98 152 125Z"/>
    <path fill-rule="evenodd" d="M235 119C216 189 258 129 280 108L287 114C256 180 186 190 208 112C219 70 252 8 282 17C317 27 268 98 235 119ZM241 96Q279 51 276 35Q262 43 241 96Z"/>
    <path d="M270 104Q275 81 288 87Q306 92 298 105Q280 146 292 141L333 109L333 121C308 164 250 183 261 137Z"/>
    <path d="M317 112C327 88 331 78 351 92L341 118C356 99 390 70 402 96C408 108 372 154 395 140L432 113L436 121C397 186 336 169 375 108C342 134 333 162 320 163Q302 160 308 146Z"/>
    <use href="#small-e" x="288" y="1"/>
    <path d="M310 33L314 54L332 64L309 67L296 86L295 66L274 57L297 53Z" fill="#ffca4b"/>
    <path d="M43 194Q227 162 469 180L449 183L518 189Q296 175 39 204Z" fill="#ffd468"/>
    <path d="M512 71L533 54L537 61ZM518 95L541 93L540 99Z"/>
    </g>
  </svg>`;
  const arrow='<svg class="ic"><use href="#arrow"/></svg>';
  const mail='susa525795546@gmail.com';
  const paperPlane=`<svg aria-hidden="true" viewBox="0 0 88 68" fill="none"><path d="M4 27L84 3L64 63L41 41L23 49V36Z" fill="#ffedbc" stroke="currentColor" stroke-width="3"/><path d="M23 49L30 35L83 4L40 42Z" fill="#f9a551"/></svg>`;
  window.showValley=(view,zh,page)=>{
    const t=(en,cn)=>zh?cn:en;
    view.innerHTML=page==='home'?`<article class="greeting">
      <h1 aria-label="Celine">${stamp}</h1>
      <div class="discipline">${zh?'游戏设计师　 ·　 ':''}GAME DESIGNER</div>
      <p>${t('I design gameplay systems and narrative experiences, develop playable prototypes, and use playtesting to guide iteration.','我关注玩法系统与叙事体验，通过可玩的原型和玩家测试持续改进设计。')}</p>
      <button class="journey-action" data-screen="desk"><svg viewBox="0 0 44 36" aria-hidden="true"><path d="M3 22L6 11Q8 6 14 8L30 8Q37 5 39 13L42 24Q41 33 34 29L28 22H16L9 29Q1 33 3 22Z" fill="currentColor"/><path d="M10 16H20M15 11V21" stroke="#ad4327" stroke-width="2.8"/><circle cx="28" cy="17" r="2" fill="#ad4327"/><circle cx="33" cy="13" r="2" fill="#ad4327"/></svg>${t('Explore projects','查看项目')}${arrow}</button>
    </article>
    <div class="trail-foot"><span>✦</span> Pasadena, CA 　/　 Hangzhou, CN</div>`
    :`<article class="greeting postmark">
      <div class="discipline">CELINE　/　GAME DESIGN</div>
      <h1>${t('Get in touch','联系我')}${paperPlane}</h1>
      <p>${t('Based in Pasadena, CA / Hangzhou, CN','美国加州帕萨迪纳 / 中国杭州')}</p>
      <a class="post-address" href="mailto:${mail}">${mail}</a>
      <a class="post-phone" href="tel:+8613601146319">+86 136 0114 6319</a>
      <div class="post-tools"><a class="journey-action" href="mailto:${mail}">${t('Write an email','写邮件')}${arrow}</a>
      <button id="copy-address">${t('Copy address','复制邮箱')}</button></div>
      <div id="address-result" role="status"></div>
    </article>
    <button class="trail-foot" data-screen="bio">${t('Résumé','查看简历')}${arrow}</button>`;
    const copy=view.querySelector('#copy-address');
    if(copy)copy.onclick=async()=>{
      const feedback=view.querySelector('#address-result');
      try{await navigator.clipboard.writeText(mail);feedback.textContent=t('Email address copied.','邮箱地址已复制。')}
      catch{
        const sel=window.getSelection(),range=document.createRange();
        range.selectNodeContents(view.querySelector('.post-address'));sel.removeAllRanges();sel.addRange(range);
        feedback.textContent=t('Address selected. Use Copy to save it.','已选中邮箱，请使用系统复制。');
      }
    };
  };
})();

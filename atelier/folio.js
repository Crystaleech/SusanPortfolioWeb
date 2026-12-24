/* Type drawn for this cartridge. The pupil takes the place of the mouth in 苦. */
window.remedyMark=zh=>{
const chinese=`<svg class="bit-sigil" aria-hidden="true" viewBox="0 0 430 218">
 <g filter="url(#rough)" fill="currentColor">
 <path d="M2 45L22 35 113 26 210 24 174 30 210 32 188 40 92 42 35 53 16 58Z
 M53 13L75 17 87 66 73 56 69 72 63 49 58 47Z
 M145 5L164 15 139 60 133 54 126 67 136 21Z
 M12 97L40 86 132 78 190 77 211 83 168 89 178 91 112 96 45 105 28 112Z
 M89 56L109 51 119 58 111 136 91 140 94 89 97 97Z
 M40 134L82 124 160 116 179 125 170 169 179 182 141 180 51 195 45 182 62 175 149 164 154 132 52 146Z
 M36 125L60 137 66 179 56 208 51 183 46 190Z
 M16 40L130 24 57 30Z M43 89L152 74 112 77Z M30 101L1 108 18 101Z"/>
 <path d="M65 161Q103 115 147 146 111 186 65 161Z" fill="#101020"/>
 <g class="bit-lid" style="transform-origin:106px 152px"><path d="M67 160Q110 125 145 147Q102 178 67 160Z" fill="#a6ffed"/>
 <g class="bit-pupil" style="transform-origin:107px 151px"><circle cx="107" cy="151" r="12" fill="#100825"/><circle cx="111" cy="147" r="3.5" fill="#fff"/></g></g>
 <path d="M208 41L225 29 316 23 415 16 398 25 426 24 400 33 319 37 230 47 215 51Z
 M250 9L276 16 283 61 273 58 272 71 260 40Z M345 1L368 8 342 54 328 63 333 35Z
 M260 61L281 67 242 106 277 98 264 116 225 128 216 114 235 97Z
 M282 82L299 91 247 148 293 134 279 152 233 170 216 157 228 145 258 115Z
 M216 185L287 158 294 163 267 183 229 204 213 198Z
 M325 53L347 58 329 89 297 127 295 116 309 92Z
 M325 81L393 68 413 77 395 169 389 183 369 210 334 181 365 185 377 145 387 87 320 99Z
 M315 113L337 120 349 148 335 151 324 139Z M400 90L395 145 411 92Z"/>
 <path d="M4 57L49 51M76 118L161 112M231 25L367 15M392 184L379 206M32 201L135 183M80 76L103 67" fill="none" stroke="currentColor" stroke-width="1.8"/>
 </g></svg>`;
return (zh?chinese:'')+'<span class="br-type">Bitter Remedy</span>';
};

(()=>{
const who='Celine Siu Ham Zhang';
window.mountFolio=(view,game,zh,page)=>{
  const t=(cn,en)=>zh?cn:en, id=game.id;
  const data={
    zhuguang:[t('游戏设计与文档','Game design and documentation')],
    wonder:[t('独立设计、规则与纸面原型','Solo design, rules & paper prototype')],
    court:[t('独立游戏设计与 Unity 原型','Solo design & Unity prototype')],
    moderator:[t('独立设计与开发','Solo design & development')],
    magnets:[t('副导演、玩法程序','Associate director & gameplay programming')],
    vere:[t('核心概念、叙事方向与部分交互','Concept, narrative direction & selected interactions')],
    milk:[t('独立玩法设计与试玩迭代','Solo game design and playtesting')],
    five:[t('独立设计师','Solo designer')],
    sushi:[t('玩法设计与 Unity 程序','Gameplay design & Unity programming')],
    bitter:[t('叙事设计与 Unity 界面','Narrative design & Unity UI')],
    evacuation:[t('游戏设计 · Unity Alpha 2','Game design · Unity Alpha 2')],
  };
  const [role]=data[id];
  const list=[[id==='evacuation'?'Susan Zhang':who,role]];
  if(id==='bitter') list.push(['Weiting Zhao',t('设计负责人','Design lead')],['Jinqi Chang',t('内容设计','Content design')],['Bedi Ruan',t('系统、程序、演出与技术美术','Systems, programming, sequencing & technical art')],['Lincy He',t('场景美术','Environment art')],['Golnaz Eghtesad',t('角色美术','Character art')]);
  if(id==='magnets')list.push(['Faith Hwang',t('导演、音效导演','Director & sound director')],['Josheph Duan',t('副导演、主程','Associate director & lead programmer')],['Amy Wu',t('关卡设计','Level design')]);
  if(id==='vere')list.push(['Bedi',t('团队负责人','Team lead')]);
  const caption={court:t('Unity 原型使用了 AI 生成的美术素材和代码。','The Unity prototype used AI-generated art and code.'),milk:t('部分图像素材使用 AI 生成。','Some images were generated with AI.'),bitter:t('Team Bete　·　原型团队','Team Bete　·　Prototype team'),magnets:'ArtCenter Game Jam 2025'};
  view.innerHTML=`<div class="roll"><h2>${game.name[+zh]}</h2>${list.map(([name,role])=>'<p>'+name+'<small>'+role+'</small></p>').join('')}${caption[id]?'<footer>'+caption[id]+'</footer>':''}</div>`;
};
})();

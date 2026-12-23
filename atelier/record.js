// Existing Celine résumé and goals copy, kept together for the screen and print editions.
(() => {
  const cv=[
    ["CELINE","Celine"],
    ["Game Designer","游戏设计师"],
    ["Contact Me","联系我"],
    ["Pasadena, CA / Hangzhou, CN","美国加州帕萨迪纳 / 中国杭州"],
    ["I am a game design student at ArtCenter College of Design, working across systems, narrative design, and playable prototyping. My projects explore how mechanics shape player decisions and emotional experiences, with playtesting guiding each iteration.","我是艺术中心设计学院的游戏设计学生，工作横跨系统、叙事设计与可玩原型。我的项目关注机制如何影响玩家决策和情绪体验，并用试玩来指导每一轮修改。"],
    ["Website Development","网站开发说明"],
    ["This portfolio website was developed with AI-assisted coding.","本作品集网站由 AI 代码辅助完成。"],
    ["Download the short portfolio PDF","下载精简作品集 PDF"],
    ["EDUCATION","教育背景"],
    ["ArtCenter College of Design (ACCD)","美国艺术中心设计学院 ArtCenter College of Design"],
    ["B.S. Entertainment Design, Game Design Track","娱乐设计理学学士，游戏设计方向"],
    ["EXPERIENCE & PROJECTS","经历与项目"],
    ["Aurora Studio, Tencent Games","腾讯游戏 · 北极光工作室"],
    ["System Design Intern · Moonlight Blade · Shanghai · 2026.05 – 2026.08","系统策划实习 ·《天涯明月刀》· 上海 · 2026.05 – 2026.08"],
    ["Owned system design for Grandmaster: Solo, the solo-queue expansion of the existing Grandmaster battle royale, and carried it from concept and requirements through cross-team alignment, testing, and the September 4, 2026 launch.","负责既有大逃杀玩法 Grandmaster 的单排扩展 Grandmaster: Solo 的系统设计，从构思、需求拆解、跨团队对齐、测试一直推进到 2026 年 9 月 4 日正式上线。"],
    ["Wrote the full match flow, including entry rules, matchmaking, triggers, combat states, feedback, and error handling, and configured about 100 nodes in Tencent’s node-based event editor.","撰写完整对局流程，覆盖进入条件、匹配入口、事件触发、战斗状态、系统反馈与异常处理，并在腾讯的节点式事件编辑器中配置约 100 个节点。"],
    ["Debugged the feature with client, server, UI, and QA, and helped close 40+ bug tickets before release.","与客户端、服务器、UI 和 QA 联合调试，上线前协助关闭 40 余个缺陷单。"],
    ["Tyrant's Court","朝堂之上"],
    ["Solo Designer · Course Project · Unity 6 · 2026.02 – 2026.04","独立设计 · 课程项目 · Unity 6 · 2026.02 – 2026.04"],
    ["Designed a multiplayer strategy card game about an imperial court power struggle, built around Evidence and Suspicion, hidden roles, and shared risk.","设计了一款以朝堂权力博弈为主题的多人策略卡牌游戏，核心机制围绕证据、嫌疑、隐藏身份与共享风险展开。"],
    ["After two playtest rounds, I cut the card pool, removed direct player attacks, and made evidence exposure the core conflict. Two playable Unity 6 prototypes show the initial and refined versions.","经过两轮试玩后，我缩减了牌池，取消了玩家之间的直接攻击，并把冲突集中到证据暴露上。两个可玩的 Unity 6 原型分别展示初版和修改版。"],
    ["One Inch Away","一寸之遥"],
    ["Associate Director & Gameplay Developer · Most On-Theme Award · 2025.10","副导演 / 玩法开发 · 最贴题奖 · 2025.10"],
    ["Built a 2D co-op physics platformer for a game jam on the theme “Unlikely Allies.” Two like-pole magnets can never touch, so each player’s position pushes the other forward. The project page records 42 hours of development.","在一场 Game Jam 中，围绕主题 “Unlikely Allies” 制作了一款双人合作物理平台游戏：两块同极磁铁永远无法靠近，彼此的位置会推动对方前进。项目页记录的开发时长是 42 小时。"],
    ["Implemented movement, magnetic repulsion, collision, and level interaction in Unity with C#, tuned the feel from playtests, and shipped a playable demo that won Most On-Theme.","用 Unity 与 C# 实现移动、持续磁力排斥、碰撞和关卡交互，并根据试玩调整手感。最终交付可玩 Demo，并获得最贴题奖。"],
    ["Hexed Hunk","Hexed Hunk"],
    ["Gameplay & Visual Design · Most On-Theme Award · 2025.03","玩法与视觉设计 · 最贴题奖 · 2025.03"],
    ["Contributed gameplay and visual design on a 48-hour side-scrolling survival game about shifting between a weak, fleeing state and a strong counterattack.","在一款 48 小时横版生存游戏中负责玩法与视觉设计。核心循环是在虚弱逃跑和强力反击两种状态之间切换。"],
    ["Built parallax forest scenes and state-based visual feedback in Unity, and helped ship a playable build plus an HTML5 version. The project won Most On-Theme.","在 Unity 中搭建视差森林场景和状态反馈，并参与交付可玩版本与 HTML5 版本。项目获得最贴题奖。"],
    ["Five Elemental Clash","五行之争"],
    ["Solo Designer · 2024.09 – 2024.12","独立设计 · 2024.09 – 2024.12"],
    ["Turned the Chinese five-element cycle of generation and restraint into a competitive board game for 2–4 players.","把中国五行相生相克整理成一套 2–4 人的多人策略桌游框架。"],
    ["I designed the movement and combat rules, random map generation and dice checks, then wrote the complete rulebook.","我设计了随机地图和行动点系统，用掷骰判定移动与战斗，并编写了完整规则手册。"],
    ["Wonder Tales","鬼神奇谭"],
    ["Solo Designer · Paper Prototype · In Development · 2024.02 – 2024.03","独立设计 · 纸面原型 · 开发中 · 2024.02 – 2024.03"],
    ["I independently designed Wonder Tales and its playable paper prototype. It explores Chinese folk horror through investigation, choices, and cards. A digital version has not been implemented.","我独立完成了 Wonder Tales 的游戏设计与可玩纸面原型，用调查、选择和卡牌探索中国民俗恐怖。数字版本尚未实现。"],
    ["The first facilitated paper session showed explanation burden, uneven attention, and characters that did not fit the story. Later design work moved toward a clearer investigator role.","第一轮由我主持的纸面测试暴露出解释负担、注意力不均，以及角色难以融入故事。之后的设计转向更清晰的调查者身份。"],
    ["SKILLS DATABASE","技能库"],
    ["Game Design","游戏设计"],
    ["Systems","系统设计"],
    ["Mechanics","机制设计"],
    ["Narrative","叙事设计"],
    ["Prototyping","原型制作"],
    ["Tools & Tech","工具与技术"],
    ["Practice","实践"],
    ["Playtesting","试玩测试"],
    ["Documentation","设计文档"],
    ["Languages","语言能力"],
    ["Chinese (Native)","中文（母语）"],
    ["English (Fluent)","英语（流利）"]
  ];
  const goals=[
    ["Strength","我的优势"],
    ["My strength is connecting narrative, gameplay, and player experience into one clear design direction.","我的优势在于把叙事、玩法与玩家体验整合成一个清晰的设计方向。"],
    ["I focus on how mechanics create emotion, and how systems support the feeling I want players to have.","我关注机制如何激发情绪，以及系统如何支撑我希望玩家获得的感受。"],
    ["Developing Skill","正在提升的能力"],
    ["Tyrant's Court showed me how several systems at once can hide the decision a player is supposed to make. I want to get better at structuring a system so the core trade-off stays readable while the interaction still has depth.","《朝堂之上》让我看到，多个系统同时出现时，玩家真正该做的决定会被盖住。我希望把系统结构做得更清楚，让核心取舍可读，同时互动仍然有深度。"],
    ["Wonder Tales is still a facilitated paper prototype. The next technical step is a digital slice that a player can read without a host, so I can test whether the investigator role and card choices survive that change.","Wonder Tales 目前仍是由主持人引导的纸面原型。下一步技术工作是做一个不需要主持人也能读懂的数字切片，用来检验调查者身份和卡牌选择在转换之后是否仍然成立。"],
    ["I also want a tighter playtest method: write the question before the session, and separate what was designed, what players actually did, and what is only a future build.","我也希望把试玩方法收得更紧：开测前先写下问题，并把已经设计的内容、玩家实际做过的事，以及只属于未来版本的功能分开。"],
    ["Career Path","职业方向"],
    ["I aim to become a game designer focused on systems and level design.","我的目标是成为一名专注于系统与关卡设计的游戏设计师。"],
    ["I am especially interested in narrative-driven systems and player experience design, particularly in projects with strong emotional or worldbuilding elements.","我尤其关注叙事驱动的系统设计与玩家体验设计，特别是情感表达强烈或世界观构建突出的项目。"],
    ["6–12 Month Goal","6–12 个月目标"],
    ["The near-term design task is to turn one Wonder Tales chapter from the paper prototype into a digital slice, then test whether a new player can follow the investigator role without a facilitator.","近期的设计任务，是把 Wonder Tales 的一个章节从纸面原型做成数字切片，再测试新玩家能否在没有主持人的情况下理解调查者身份。"],
    ["I will keep building technical prototypes in Unity when the question needs a playable response, as in Moderator and the Tyrant's Court demos.","当问题需要可玩的回应时，我会继续用 Unity 做技术原型，就像审核员模拟器和《朝堂之上》的 Demo。"],
    ["I still want production experience beside other designers, and I will keep using game jams to practice fast collaboration. Zhuguang remains a separate project I intend to continue.","我仍然希望在真实制作里和其他设计师一起工作，也会继续用 Game Jam 练习快速协作。《逐光》是我打算继续做的另一个项目。"],
    ["This portfolio website was developed with AI-assisted coding.","本作品集网站由 AI 代码辅助完成。"]
  ];
  const arrow='<svg class="ic" aria-hidden="true"><use href="#arrow"/></svg>';
  function photo(canvas){
    // A small, stationary print of the arrival cels, including the flag and birds.
    const c=canvas.getContext('2d');
    let seed=81;
    const paint=fn=>{c.save();fn(c,2);c.restore()};
    c.translate(-629,-157);
    c.lineCap='round';c.lineJoin='round';
    window.PocketScenes.arrival({rand:()=>((seed=Math.imul(16807,seed)>>>0)/4294967296),
      layer:(_,fn)=>paint(fn),live:(x,y,w,h,fn)=>paint(fn)});
  }
  window.showRecord=(view,zh,page)=>{
    const isCV=page==='bio', t=(en,cn)=>zh?cn:en;
    const a=n=>cv[n-6][+zh],g=n=>goals[n-10][+zh];
    const title=t('Résumé','个人简历'),go=t('Design goals','设计方向');
    const contents=(start,end,src=a)=>Array.from({length:end-start+1},(_,i)=>'<p>'+src(start+i)+'</p>').join('');
    const projects=[[23,'court'],[27,'magnets'],[31,'hexed'],[35,'five'],[39,'wonder']].map(([j,id])=>{
      const label=a(j)+arrow;
      const link=id==='hexed'?'<a target="_blank" rel="noopener" href="https://papercdisc.itch.io/hexing-hunk">'+label+'</a>':'<button data-title="'+id+'">'+label+'</button>';
      const trials=id==='court'?'<p class="sample-count">'+t('30 playtesters across at least 64 sessions.','共 30 人参与试玩，累计至少 64 局。')+'</p>':'';
      return '<section class="cv-job"><h4>'+link+'</h4><b>'+a(j+1)+'</b>'+contents(j+2,j+3)+trials+'</section>';
    }).join('');
    const dates=t('Sep 2023 – Apr 2027 (expected)','2023.09 – 2027.04（预计毕业）');
    const resume=`<header class="cv-heading"><h2>${title}</h2><span>CV　/　2026</span></header>
        <section class="cv-edu"><h3>${a(14)}</h3><h4>${a(15)}</h4>
        <p>${a(16)}<time>${dates}</time></p></section>
        <section><h3>${t('Experience','实习经历')}</h3>
        <div class="cv-job"><h4>${a(18)}</h4><b>${a(19)}</b>${contents(20,22)}</div></section>
        <section><h3>${t('Selected projects','项目与获奖')}</h3>${projects}</section>
        <section class="cv-skills"><h3>${a(43)}</h3><dl>
          <dt>${a(44)}</dt><dd>${[45,46,47,48,51,52].map(a).join(' · ')}</dd>
          <dt>${t('Development','开发')}</dt><dd>Unity / C# / C++ / Unreal Engine / RPG Maker MV / HTML / CSS / Git</dd>
          <dt>${t('Art & tools','美术与工具')}</dt><dd>Photoshop / Procreate / InDesign / Canva / MS Office</dd>
          <dt>${a(53)}</dt><dd>${a(54)} · ${a(55)}</dd>
        </dl></section>`;
    const aims=isCV?'':`<header class="cv-heading"><h2>${go}</h2><span>NOTES　/　2026</span></header>`+
      [[10,12],[13,16],[17,19],[20,23]].map(([i,j])=>'<section><h3>'+g(i)+'</h3>'+contents(i+1,j,g)+'</section>').join('');
    view.innerHTML=`<article class="cv-journal">
      <aside class="profile-leaf">
        <figure class="profile-print"><canvas width="876" height="567" role="img" aria-label="${t('Game van in the valley','山谷里的游戏小车')}"></canvas>
          <figcaption>Pasadena　✦　Hangzhou</figcaption></figure>
        <div class="cv-who"><h1>Celine Zhang <small>张笑菡</small></h1>
          <strong>${a(7)}</strong>
          <p>${isCV?a(10):t('I design games about the choices people make together. I use cards, code and playtests to explore how a rule can create trust, tension or a moment of connection.','我喜欢把人与人之间的关系写进游戏规则里。借助卡牌、代码和试玩，我探索一条规则如何让人彼此猜疑、相互信任，或在意想不到的瞬间靠近。')}</p><div class="print-details"><a href="mailto:susa525795546@gmail.com">susa525795546@gmail.com</a>　·　+86 136 0114 6319</div>
        </div>
        <div class="profile-links">
          <a class="journey-action" href="Celine-CV-${zh?'zh':'en'}.pdf" download>${t('Download CV','下载简历')} <span>PDF</span> ↓</a>
          <button data-screen="post">${a(8)}${arrow}</button>
        </div>
        <button class="cv-turn" data-screen="${isCV?'goals':'bio'}">${isCV?go:title}${arrow}</button>
      </aside>
      <div class="record-paper">${isCV?resume:aims}
        <footer><button data-screen="${isCV?'goals':'bio'}">${isCV?go:title}${arrow}</button>
        <a href="../CelinePortfolio.pdf" download>${a(13)} ↓</a><p id="site-note">${a(12)}</p></footer>
      </div></article>`;
    photo(view.querySelector('.profile-print canvas'));
  };
})();

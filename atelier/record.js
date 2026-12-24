// The résumé follows the selected single-column edition. Keep design notes separate.
(() => {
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
    const go=t('Design goals','设计方向');
    const job=(id,name,role,dates,points)=>{
      const heading=id?'<button data-title="'+id+'">'+name+arrow+'</button>':name;
      return `<section class="cv-job">
        <div class="cv-row"><h4>${heading}</h4><time>${dates}</time></div>
        <b>${role}</b><ul>${points.map(line=>'<li>'+line+'</li>').join('')}</ul>
      </section>`;
    };
    const experience=job('',t('Aurora Studios, Tencent Games','腾讯游戏 · 北极光工作室群'),
      t('Systems Design Intern · Moonlight Blade · Shanghai','《天涯明月刀 OL》系统策划实习生 · 上海'),'2026.05 – 2026.08',[
        t('Designed the solo queue mode for Grandmaster and followed it through development and acceptance testing. It launched on September 4, 2026.','负责「一代宗师·孤胆」单排模式的系统设计，跟进开发与验收。该模式于 2026 年 9 月 4 日上线。'),
        t('Mapped out eligibility, matchmaking, combat and end-of-match results, wrote rules for edge cases and configured about 100 nodes in the event editor.','拆解准入、匹配、战斗和结算流程，编写异常处理规则，在事件编辑器中配置约 100 个节点。'),
        t('Worked with the client, server, UI and QA teams to debug triggers and state transitions, and tracked fixes for over 40 issues through verification.','与客户端、服务端、UI 及 QA 联调，排查触发条件与状态切换问题，跟进 40 余项缺陷的修复与验证。')
      ]);
    const projects=[
      job('bitter',t('Bitter Remedy','苦药 Bitter Remedy'),t('Narrative Design & UI Implementation · Turn-based dungeon crawler','叙事策划与 UI 实现 · 回合制地牢探索'),'2026.09 – 2026.12',[
        t('Rewrote phone calls and item descriptions. Orders now list symptoms so players have to infer the right medicine from the conversation.','重写来电对白与药品说明，用症状线索代替订单上的药名，让玩家从对话中推断该配哪种药。'),
        t('Rebuilt the order and inventory screens in Unity so players can review calls and see how each medicine affects the patient and the player separately.','在 Unity 中重做订单和背包界面，支持回查通话记录，分别标明药品对病人和玩家的作用。')
      ]),
      job('evacuation','Evacuation',t('Level & Systems Design · First-person survival horror','关卡与系统设计 · 第一人称生存恐怖'),'2026.11',[
        t('Designed an escape route across two floors of a research facility and two chase sequences. Players lure a monster away with sound, then use two sound sources on the way back to split up a swarm.','设计研究所两层的撤离路线和两段追逐。去程用声音引开怪物，回程要用两个声源分散虫群。'),
        t('New players struggled with crafting, so I built it into the opening puzzle. Players dismantle equipment and craft a screwdriver to reach the key that lets them out.','将新手容易卡住的合成操作融入开场解谜。玩家要拆解设备、制作螺丝刀，才能拿到出门的钥匙。')
      ]),
      job('court',t('Tyrant’s Court','朝堂之上 Tyrant’s Court'),t('Solo Design · Multiplayer strategy card game','独立设计 · 多人策略卡牌'),'2026.02 – 2026.04',[
        t('Built two playable prototypes in Unity 6 and ran two rounds of playtesting with 30 players across at least 64 matches.','用 Unity 6 制作两版可玩原型，组织两轮试玩，30 人参与，累计至少 64 局。'),
        t('In the first test, players spent so much time reading cards that they missed what their opponents were doing. I trimmed the deck and introduced Evidence and Suspicion over three matches.','针对首轮试玩中玩家忙于读牌、无暇观察对手的问题，精简牌池，分三局引入证据与嫌疑机制。'),
        t('After the second test, I removed direct attacks and moved resolution to the end of each round. Holding more Evidence gives players more leverage and makes exposure more costly.','第二轮试玩后取消直接攻击，改为轮末统一结算。玩家手中的证据越多，筹码越多，暴露后代价也越大。')
      ]),
      job('magnets',t('One Inch Away','一寸之遥 One Inch Away'),t('Associate Director & Gameplay Developer · Co-op platformer','副导演与玩法开发 · 双人合作平台跳跃'),'2025.10',[
        t('Built a playable prototype with six teammates. Each player controls a magnet and uses the repulsion between like poles to launch their partner onto high platforms.','与 6 名队友合作完成可玩原型。两名玩家各自操控一块磁铁，利用同极斥力将搭档送上高台。'),
        t('Implemented magnetic repulsion and several level interactions in Unity and C#. Tuned force, movement speed and collision response based on playtest feedback.','使用 Unity 和 C# 实现磁力排斥和部分关卡交互，根据试玩反馈调整斥力强度、移动速度与碰撞响应。')
      ])
    ].join('');
    const hexed='<a href="https://papercdisc.itch.io/hexing-hunk" target="_blank" rel="noopener">Hexed Hunk</a>';
    const resume=`<header class="cv-heading"><h2>${t('Résumé','个人简历')}</h2><span>CV　/　2026</span></header>
        <section class="cv-edu"><h3>${t('Education','教育背景')}</h3>
          <div class="cv-row"><h4>${zh?'艺术中心设计学院 ':''}<span>ArtCenter College of Design</span></h4>
            <time>2023.09 – 2027.04 ${t('(expected)','（预计毕业）')}</time></div>
          <p>${t('B.S. in Entertainment Design, Game Design Track','娱乐设计理学学士（游戏设计方向）')}</p>
          <p><strong>${t('Cumulative GPA','累计 GPA')} 3.65 / 4.00</strong></p>
          <p>${t('Focus areas include multiplayer systems, level design, player onboarding, interactive storytelling and gameplay prototyping in Unity.','擅长多人对战机制设计、关卡与新手引导、互动叙事及 Unity 玩法原型开发。')}</p>
          <h4>${t('Conditional offers for graduate study','硕士有条件录取')}</h4>
          <p><strong>${t('The Hong Kong University of Science and Technology','香港科技大学')}</strong><br>${t('MA in Arts and Machine Creativity','文学硕士（艺术与机器创造力）')}</p>
          <b>${t('Planning to enroll in September 2027','拟于 2027 年 9 月入学')}</b>
          <p><strong>${t('The Hong Kong Polytechnic University','香港理工大学')}</strong><br>${t('MSc in Generative AI and the Humanities (Arts and Culture)','生成式人工智能与人文科学理学硕士（艺术与文化）')}</p>
          <p>${t('Both offers are conditional only on receiving my bachelor’s degree from ArtCenter.','两校的录取条件均为取得 ArtCenter 本科毕业证书。')}</p>
        </section>
        <section class="cv-edu"><h3>${t('Honors and awards','荣誉与获奖')}</h3>
          <p><strong>${t('Four semesters with a GPA above 3.80','4 个学期 GPA 高于 3.80')}</strong><br>${t('Fall 2024 · 3.900, Summer 2025 · 3.875, Spring 2026 · 3.917, Fall 2026 · 3.833','2024 秋 3.900、2025 夏 3.875、2026 春 3.917、2026 秋 3.833')}</p>
          <p><strong>${t('Provost’s List, three semesters','3 次入选教务长荣誉榜（Provost’s List）')}</strong><br>${t('Fall 2024, Summer 2025 and Spring 2026','2024 年秋季、2025 年夏季、2026 年春季')}</p>
          <p>${t('Eligibility requires at least 12 credits, a term GPA of 3.80 or higher on a 4.00 scale, and no incomplete grades.','入选者须在当学期注册至少 12 学分，学期 GPA 不低于 3.80 / 4.00，且无 I（未完成）成绩。')}</p>
          <p><strong>${t('ArtCenter Game Jam Most On-Theme Award, twice','2 次获 ArtCenter Game Jam 最佳主题契合奖')}</strong><br>${t('Spring 2025 · '+hexed+' / Fall 2025 · One Inch Away','2025 春《'+hexed+'》、2025 秋《一寸之遥》')}</p>
        </section>
        <section><h3>${t('Experience','实习经历')}</h3>${experience}</section>
        <section><h3>${t('Selected projects','项目经历')}</h3>${projects}</section>
        <section class="cv-skills"><h3>${t('Skills','专业技能')}</h3><dl>
          <dt>${t('Design','策划')}</dt><dd>${t('Systems, gameplay and level design, requirements analysis, design documentation, prototyping and playtest analysis','系统与玩法设计、关卡设计、需求拆解、策划案撰写、原型制作与试玩分析')}</dd>
          <dt>${t('Development','开发')}</dt><dd>${['Unity','C#','C++','Unreal Engine','Git','HTML / CSS'].join(t(', ','、'))}</dd>
          <dt>${t('Tools','工具')}</dt><dd>${['Excel','Confluence','Photoshop','Procreate','InDesign'].join(t(', ','、'))}</dd>
          <dt>${t('Languages','语言')}</dt><dd>${t('Mandarin Chinese (native) and English (fluent), including writing design documents and participating in project reviews in English','中文（母语）、英语（流利），可用英语撰写设计文档并参与项目评审')}</dd>
        </dl></section>`;
    const aims=isCV?'':`<header class="cv-heading"><h2>${go}</h2><span>NOTES　/　2026</span></header>`+
      [[0,2],[3,6],[7,9],[10,13]].map(([i,j])=>'<section><h3>'+goals[i][+zh]+'</h3>'+
        goals.slice(i+1,j+1).map(line=>'<p>'+line[+zh]+'</p>').join('')+'</section>').join('');
    view.innerHTML=`<article class="cv-journal">
      <aside class="profile-leaf">
        <figure class="profile-print"><canvas width="876" height="567" role="img" aria-label="${t('Game van in the valley','山谷里的游戏小车')}"></canvas>
          <figcaption>Pasadena　✦　Hangzhou</figcaption></figure>
        <div class="cv-who"><h1>Celine Zhang <small>张笑菡</small></h1>
          <strong>${t('Systems & Gameplay Designer','游戏系统策划 / 玩法策划')}</strong>
          <p>${isCV?t("I am a game design student at ArtCenter College of Design, working across systems, narrative design, and playable prototyping. My projects explore how mechanics shape player decisions and emotional experiences, with playtesting guiding each iteration.","我是艺术中心设计学院的游戏设计学生，工作横跨系统、叙事设计与可玩原型。我的项目关注机制如何影响玩家决策和情绪体验，并用试玩来指导每一轮修改。"):t('I design games about the choices people make together. I use cards, code and playtests to explore how a rule can create trust, tension or a moment of connection.','我喜欢把人与人之间的关系写进游戏规则里。借助卡牌、代码和试玩，我探索一条规则如何让人彼此猜疑、相互信任，或在意想不到的瞬间靠近。')}</p><div class="print-details">susa525795546@gmail.com　·　+86 136 0114 6319</div>
        </div>
        <div class="profile-links">
          <a class="journey-action" href="${zh?'Celine-CV-zh.pdf?v=38':'Celine-CV-en.pdf'}" download>${t('Download CV','下载简历')} <span>PDF</span> ↓</a>
          ${isCV?'<button class="cv-turn" data-screen="goals">'+go+arrow+'</button>':''}
        </div>
      </aside>
      <div class="record-paper">${isCV?resume:aims}
        <footer><a href="../CelinePortfolio.pdf" download>${t('Download the short portfolio PDF','下载精简作品集 PDF')} ↓</a><p id="site-note">${t('This portfolio website was developed with AI-assisted coding.','本作品集网站由 AI 代码辅助完成。')}</p></footer>
      </div></article>`;
    photo(view.querySelector('.profile-print canvas'));
  };
})();

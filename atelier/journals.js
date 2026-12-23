// [中文, English]. Each spread covers one design decision, observation or revision.
window.designJournals = {
  "court": {
    "role": [
      "独立设计。我负责卡牌机制和系统设计，在 Unity 中制作了两版原型，并根据两轮试玩的反馈调整规则。",
      "I designed the card mechanics and game systems for this solo project, built two prototypes in Unity and revised the rules over two rounds of playtesting."
    ],
    "sections": [
      {
        "head": [
          "手里该留多少证据？",
          "How much evidence should I keep?"
        ],
        "body": [
          "我希望玩家出牌前先观察对手。为此，我让证据既能给持有者带来优势，也能招来嫌疑。手里的筹码越多，越要留意谁在等你露出破绽。",
          "I wanted players to watch their rivals before playing a card. That’s why holding Evidence gives you leverage but also draws suspicion. The more you hold, the more closely you need to watch for someone waiting to expose you."
        ],
        "art": "atelier/covers/court.webp",
        "caption": [
          "朝堂之上",
          "Tyrant’s Court"
        ],
        "nav": [
          "核心取舍",
          "Core decision"
        ]
      },
      {
        "head": [
          "怎样让玩家抬头看对手？",
          "Getting players to look up"
        ],
        "body": [
          "第一轮试玩时，我同时引入了身份、能力和资源。玩家忙着读牌，连自己的目标都没弄清楚，根本顾不上观察对手。",
          "In the first playtest, I introduced roles, abilities and resources all at once. Players spent so long reading their cards that they lost sight of their objectives and barely watched their rivals."
        ],
        "art": "atelier/plates/initial.webp",
        "caption": [
          "初版原型",
          "First prototype"
        ],
        "nav": [
          "首轮试玩",
          "First playtest"
        ],
        "sub": [
          "分三局引入规则",
          "Introducing the rules over three games"
        ],
        "detail": [
          "我缩小了牌池。第一局让玩家放心积攒证据，第二局再引入嫌疑，让持有证据有了风险，第三局才进一步加大压力。只有看清了风险，玩家才有理由斟酌出牌时机。",
          "I reduced the card pool. In the first game, players could collect evidence freely. In the second, suspicion made holding it risky. I raised the stakes in the third game. Once players understood what they stood to lose, the timing of each play mattered."
        ]
      },
      {
        "head": [
          "直接攻击盖过了证据博弈",
          "Direct attacks overshadowed evidence"
        ],
        "body": [
          "第二轮大家上手快了，但有些回合仍然只能被动应付攻击。我觉得最有意思的那层博弈反而被忽略了。为了把证据留在手里，值得冒多大的风险？",
          "Players picked up the rules faster in the second test, but some turns were still spent entirely on reacting to attacks. That left little room for the decision I found most interesting. Was keeping the evidence worth the risk?"
        ],
        "art": "atelier/plates/refined.webp",
        "caption": [
          "修改版原型",
          "Revised prototype"
        ],
        "nav": [
          "第二轮试玩",
          "Second playtest"
        ],
        "sub": [
          "取消直接攻击，改为每轮统一结算",
          "Resolving risk together at the end of each round"
        ],
        "detail": [
          "我取消了直接攻击。玩家改用积攒、揭露和管理证据来牵制彼此。每轮结束时，全桌一起结算，暴露得越多，受到的惩罚就越重。",
          "I removed direct attacks. Players now put pressure on one another by collecting, revealing and managing evidence. At the end of each round, everyone resolves the consequences together. Greater exposure carries a heavier penalty."
        ]
      }
    ]
  },
  "moderator": {
    "role": [
      "个人项目。我制定了审核规则，设计了每种处理方式的后果，在 Unity 中实现了审核流程和界面交互，并测试、调整了判定逻辑。",
      "For this solo project, I designed the moderation rules and the consequences of each action. I implemented the review process and interface interactions in Unity, then tested and refined how the game evaluates decisions."
    ],
    "sections": [
      {
        "head": [
          "谁能看见这条帖子？",
          "Who gets to see this post?"
        ],
        "body": [
          "我想让玩家体会审核员的压力是怎么在一次次选择中累积起来的。面对每条帖子，玩家都可以推广、放行、限流或封禁。光是一次限流，就可能让平台更安全，却让一部分用户失望。",
          "I wanted players to feel the pressure of small decisions adding up. Players choose between Promote, Send, Limit and Ban for every post. Limiting the reach of a single post can make the platform safer while leaving some users unhappy."
        ],
        "art": "Moderator/moderator-onboarding.png",
        "caption": [
          "入职引导",
          "Onboarding"
        ],
        "nav": [
          "审核决策",
          "Moderation"
        ]
      },
      {
        "head": [
          "换了下一条，影响还在",
          "What carries over to the next post?"
        ],
        "body": [
          "我为每条帖子配置了四种处理结果，每种都会影响两项指标。玩家一做决定，社区满意度和信息安全性就会立即更新。下一条帖子出现时，上一条的影响仍然留在这两项数值里。",
          "For each post, I specified how each of the four actions changes Community Happiness and Information Safety. Both meters update as soon as the player decides. When the next post appears, the meters still reflect the previous decision."
        ],
        "art": "Moderator/moderator-gameplay1.png",
        "caption": [
          "审核界面",
          "Moderation screen"
        ],
        "nav": [
          "系统反馈",
          "Feedback"
        ],
        "sub": [
          "为什么分开显示两项指标？",
          "Why two meters?"
        ],
        "detail": [
          "如果只显示总分，玩家就看不出保住一项指标要让另一项损失多少。我让两项数值独立变化。任何一项降得太低，本次审核就会结束。",
          "A single score would hide what the player gave up to protect one measure. I let the two meters change independently. If either falls too low, the shift ends."
        ]
      },
      {
        "head": [
          "审完一条，能看懂取舍吗？",
          "Is one post enough?"
        ],
        "body": [
          "通过功能测试，我能确认每次处理帖子后，两项数值是否按规则变化。接下来，我想知道玩家看不看得懂这些变化意味着什么。",
          "Functional tests let me check whether each decision changed both meters as intended. I still want to find out what players make of those changes."
        ],
        "art": "Moderator/moderator-gameplay2.png",
        "caption": [
          "审核界面",
          "Moderation screen"
        ],
        "nav": [
          "后续测试",
          "Further testing"
        ],
        "sub": [
          "下一次试玩",
          "Next playtest"
        ],
        "detail": [
          "我打算在玩家审完第一条帖子时暂停一下，请他们讲讲，刚才的决定保护了什么，又付出了什么代价。",
          "I plan to pause the playtest after the first post and ask players what their decision protected and what it cost them."
        ]
      }
    ]
  },
  "five": {
    "role": [
      "独立设计。我设计了五行属性、地图探索和战斗规则，编写桌游规则书，并根据试玩反馈调整了游戏平衡。",
      "I designed the elemental attributes, exploration rules and combat system for this solo tabletop project. I wrote the rulebook and adjusted the balance after playtesting."
    ],
    "sections": [
      {
        "head": [
          "从选路开始备战",
          "Preparing for battle on the map"
        ],
        "body": [
          "我希望玩家在掷骰前就能为胜负做些准备。为此，我让同一组五行属性既影响战斗中的攻防，也决定角色穿过哪种地形更省力。选路线时，玩家就得想好留多少行动点给战斗。",
          "I wanted players to influence the outcome of a fight before rolling the dice. The attributes that govern attack and defense also determine which terrain costs less to cross. Choosing a route means deciding how many action points to save for combat."
        ],
        "art": "images/FiveElementalClah/fig1-gameboard.png",
        "caption": [
          "拼接地图",
          "Modular board"
        ],
        "nav": [
          "行路与战斗",
          "Travel and combat"
        ]
      },
      {
        "head": [
          "为什么见到首领却绕着走？",
          "Why did players avoid bosses?"
        ],
        "body": [
          "初版里，穿越困难地形既要消耗大量行动点，又得反复掷骰检定。等玩家终于遇到首领，往往宁愿绕过去。打赢了奖励太少，打输了代价却很大。",
          "In the first version, crossing difficult terrain cost a lot of action points and required repeated dice checks. When players finally reached a boss, they often took a detour. The rewards for winning were small and the penalty for losing was steep."
        ],
        "art": "images/FiveElementalClah/fig6-dice.png",
        "caption": [
          "骰子",
          "Dice"
        ],
        "nav": [
          "试玩发现",
          "Playtest findings"
        ],
        "sub": [
          "第一次决策前就拉开了差距",
          "Uneven starts"
        ],
        "detail": [
          "随机生成角色时，有人一开局就很能打，有人却明显落后。玩家还没做出第一个决定，骰子就已经拉开了战力差距。",
          "Random character generation could give one player a considerable advantage in combat and leave another far behind. A few rolls had set them apart before either had made a decision."
        ]
      },
      {
        "head": [
          "让选路省下的行动点派上用场",
          "Saving action points for a fight worth taking"
        ],
        "body": [
          "我让专精某种元素的角色在穿越对应地形时少消耗行动点，又把稀有资源和装备升级加入首领战奖励。这样，玩家就可以选一条适合自己属性的路线，把省下的行动点用在首领战上。",
          "I reduced the cost of crossing terrain that matched a character’s elemental specialty. I also added rare resources and equipment upgrades to boss rewards. Players could now choose a route that suited their strengths and spend the action points they saved on a boss fight."
        ],
        "art": "images/FiveElementalClah/fig9-item.png",
        "caption": [
          "道具卡",
          "Item cards"
        ],
        "nav": [
          "规则调整",
          "Rule changes"
        ],
        "sub": [
          "多一种创建角色的方式",
          "A choice at character creation"
        ],
        "detail": [
          "我保留了随机生成角色的方式，又加入了点数分配模式，让玩家自行分配属性点。有了想走的路线，玩家在创建角色时就能提前为这条路线做准备。",
          "I kept random character generation and added a point-buy mode so players could allocate their own attribute points. Players with a route in mind could start planning for it during character creation."
        ]
      }
    ]
  },
  "magnets": {
    "role": [
      "七人团队。我担任副导演兼玩法程序员，参与确定设计方向和开发角色移动功能，负责实现磁力排斥和部分关卡交互，并调试物理参数。",
      "I was associate director and gameplay programmer on a team of seven. I helped set our design priorities and develop character movement. I implemented magnetic repulsion and several level interactions, then tuned the physics."
    ],
    "sections": [
      {
        "head": [
          "想拥抱，却推开了对方",
          "Why can’t the magnets hug?"
        ],
        "body": [
          "这次 Game Jam 的主题是「非典型盟友」。我们让两块同极相对的磁铁一心想拥抱对方。它们越靠近，彼此推得就越远。偏偏要一起越过山谷，还得靠这股把它们分开的力。",
          "The jam theme was “Unlikely Allies.” We gave two magnets with like poles facing each other a simple wish. They want a hug. The closer they get, the harder they push each other away. To cross the valley together, they need the very force keeping them apart."
        ],
        "art": "atelier/covers/magnets.webp",
        "caption": [
          "封面插画",
          "Cover illustration"
        ],
        "nav": [
          "主题设计",
          "Jam theme"
        ]
      },
      {
        "head": [
          "我的站位决定你的落点",
          "Where I stand, where you land"
        ],
        "body": [
          "开发移动和斥力机制时，我最关注的是两名玩家之间的距离。斥力一直存在。搭档走近一步，你就能跳得更远。这一步可能刚好把你送过缺口，也可能让你跳过头，错过落脚点。",
          "When I worked on movement and repulsion, the distance between players was the key variable. The magnets always push each other away. One step closer can give your partner enough extra distance to clear a gap or send them sailing past the landing."
        ],
        "art": "OneInchesAway/Screenshot (95).png",
        "caption": [
          "双人关卡",
          "Co-op level"
        ],
        "nav": [
          "磁力机制",
          "Magnetic repulsion"
        ]
      },
      {
        "head": [
          "起跳之前，先商量站位",
          "Planning each jump together"
        ],
        "body": [
          "我们只有 42 小时，所以把关卡设计集中在这一条规则上。过沟时要把搭档送得够远，跳上狭窄的高台时又得避免把人推过头。每次起跳前，两个人都得商量好站在哪里。",
          "With just 42 hours, we built the levels around that one rule. Crossing a gap takes a strong push. The same push can send a partner straight past a narrow ledge. The pair have to agree on where to stand before each jump."
        ],
        "art": "OneInchesAway/Screenshot (98).png",
        "caption": [
          "双人关卡",
          "Co-op level"
        ],
        "nav": [
          "双人协作",
          "Co-op level design"
        ],
        "sub": [
          "我和关卡设计师的分工",
          "How we split the work"
        ],
        "detail": [
          "Amy Wu 负责关卡设计。我实现了其中一部分交互，并调试移动手感，让玩家能靠站位和起跳时机控制斥力，互相借力。",
          "Amy Wu designed the levels. I implemented several of the interactions and tuned movement so the two players could control the push through positioning and jump timing."
        ]
      }
    ]
  },
  "sushi": {
    "role": [
      "三人团队。我担任玩法策划兼 Unity 程序员，参与设计烹饪流程和测试手势操作，负责实现切鱼、铺鱼片、摆盘、计时、计分和新手引导。",
      "I was the gameplay designer and Unity programmer on a team of three. I helped design the cooking loop and test gesture controls. I implemented slicing, assembly, plating, the timer, scoring and the tutorial."
    ],
    "sections": [
      {
        "head": [
          "多花一秒，能多挣多少？",
          "Is a careful cut worth the time?"
        ],
        "body": [
          "我想让玩家自己掌握出餐节奏，于是把每份寿司的工钱和刀工挂钩。鱼片切得越贴合饭团，挣得就越多。可这一刀多花一秒对准，留给下一盘的时间就少了一秒。",
          "I wanted players to set their own pace at the counter, so I based their pay on how well each slice fits the rice. A precise cut earns more, but every second spent lining it up leaves one less for the next plate."
        ],
        "art": "Sushigogogo/QQ_1763945307632.png",
        "caption": [
          "游戏画面",
          "Gameplay screenshot"
        ],
        "nav": [
          "刀工与计分",
          "Scoring"
        ]
      },
      {
        "head": [
          "第一刀为什么迟迟没切下去？",
          "What held up the first cut?"
        ],
        "body": [
          "试玩时，玩家很快就明白要切鱼做寿司。可面对料理台，他们一时找不到第一步该拿起的那把刀。",
          "Playtesters quickly understood that they needed to slice fish and make sushi. At the counter, though, they struggled to spot the knife they needed to pick up first."
        ],
        "art": "Sushigogogo/4fd0bc899f99b7c1506f6a732dea8d71.png",
        "caption": [
          "早期原型",
          "Early prototype"
        ],
        "nav": [
          "试玩发现",
          "Playtest findings"
        ],
        "sub": [
          "提示应该在什么时候出现？",
          "When should a prompt appear?"
        ],
        "detail": [
          "问题出在玩家第一次动手之前。我希望他们一眼就能看出眼下可以拿起什么，于是决定把引导拆开，等玩家做完一个动作，再给下一步提示。",
          "The problem came before the first action. Players needed to see at a glance what they could pick up. I decided to reveal each prompt in response to what they did, saving later instructions until they needed them."
        ]
      },
      {
        "head": [
          "切完一片，再教下一步",
          "One cut at a time"
        ],
        "body": [
          "我在 Unity 里用轮廓线标出刀的位置。玩家拿起刀后才会看到切鱼提示，真正切下一片鱼，引导才继续。我们还加了落刀音效，让玩家听得出这一刀切成了。",
          "In Unity, I outlined the knife. Picking it up reveals the slicing prompt, and the tutorial waits for the player to cut a slice before moving on. We added a sound so players can hear when a cut registers."
        ],
        "art": "Sushigogogo/572c23bbb88f533ecd6f02d60f77f06f.png",
        "caption": [
          "后期版本",
          "Later build"
        ],
        "nav": [
          "教学调整",
          "Tutorial changes"
        ],
        "sub": [
          "什么时候值得慢下来？",
          "When is it worth slowing down?"
        ],
        "detail": [
          "我把剩余时间和已经挣到的工钱放在一起显示。玩家每切完一片，就能判断下一刀是该快一点，还是多花点时间切得更准。",
          "I displayed earnings and time remaining together. After each slice, players can decide whether to speed up or take more care with the next cut."
        ]
      }
    ]
  },
  "milk": {
    "role": [
      "个人课程项目。我独立设计了追牛、集奶和干扰对手的规则，组织试玩、记录反馈，并据此完成了三轮迭代。",
      "For this solo course project, I designed the rules for chasing the cow, collecting milk and disrupting opponents. I ran playtests, recorded feedback and revised the game over three iterations."
    ],
    "sections": [
      {
        "head": [
          "为什么只放一头奶牛？",
          "Why just one cow?"
        ],
        "body": [
          "我想看看所有人争抢同一个目标时会发生什么。玩家追着同一头奶牛跑，谁先集满牛奶谁就赢。地面打滑，奶牛还会把人撞开。刚抢到的好位置，转眼就可能丢掉。",
          "I wanted to see what would happen if everyone competed for the same target. Players chase one cow, and the first to fill their milk gauge wins. Between the slippery floor and a cow that can knock you aside, a good position can disappear in an instant."
        ],
        "art": "atelier/paint6/milk.webp",
        "caption": [
          "封面插画",
          "Cover illustration"
        ],
        "nav": [
          "初版设计",
          "Initial design"
        ]
      },
      {
        "head": [
          "为什么没人开枪？",
          "Why did nobody shoot?"
        ],
        "body": [
          "第一轮试玩时，大家只顾着集奶。开枪得多按一个键，打完还要等冷却。就算命中了，对手也几乎不受影响。",
          "In the first playtest, everyone concentrated on collecting milk. Shooting meant pressing an extra button and waiting for a cooldown, yet even a hit barely slowed a rival down."
        ],
        "art": "atelier/covers/milk.webp",
        "caption": [
          "封面插画",
          "Cover illustration"
        ],
        "nav": [
          "首轮试玩 · 射击",
          "Playtest 1 · Shooting"
        ],
        "sub": [
          "让一枪有机会改变名次",
          "A shot that can change the lead"
        ],
        "detail": [
          "我取消了射击次数限制，让连续命中能短暂击晕对手。改完以后，玩家开始主动开枪拦人了。",
          "I removed the limit on shots and made repeated hits briefly stun opponents. Players started firing deliberately to stop each other."
        ]
      },
      {
        "head": [
          "地面多滑才好玩？",
          "How slippery is fun?"
        ],
        "body": [
          "第二轮试玩时，有些玩家在湿滑的地面上光是控制方向就很吃力。",
          "In the second playtest, some players struggled just to steer on the slippery floor."
        ],
        "art": "atelier/plates/milk.webp",
        "caption": [
          "封面插画",
          "Cover illustration"
        ],
        "nav": [
          "第二轮试玩 · 移动",
          "Playtest 2 · Movement"
        ],
        "sub": [
          "把节奏交给玩家选",
          "Letting players choose the pace"
        ],
        "detail": [
          "我在普通模式下保留原来的速度，又为新手增加了移动速度较慢的简单模式。困难模式下，开枪要消耗自己抢来的牛奶。想拦住对手，就得先掂量一下，愿意为这一枪舍掉多少领先优势。",
          "I kept the original speed in Normal mode and slowed movement down in Easy mode for beginners. In Hard mode, shots cost milk. Players had to decide how much of their lead they were willing to spend to stop a rival."
        ]
      },
      {
        "head": [
          "被击晕后，还有机会追上吗？",
          "Could a stunned player catch up?"
        ],
        "body": [
          "第三轮试玩时，人一多，就有人被对手轮流击中。一次眩晕还没结束，下一次又接上了，挨打的人一直动不了。",
          "In the third playtest, larger groups could keep one player pinned down. Another hit would land before the previous stun wore off, leaving that player unable to move."
        ],
        "art": "atelier/paint/milk.webp",
        "caption": [
          "封面插画",
          "Cover illustration"
        ],
        "nav": [
          "第三轮试玩 · 眩晕",
          "Playtest 3 · Stuns"
        ],
        "sub": [
          "保留干扰，给对手反击的机会",
          "Room to fight back"
        ],
        "detail": [
          "我把眩晕时间从五秒缩短到一秒，并取消了眩晕叠加。再试玩时，大家仍会互相拦截，被击中的玩家也有机会追上来。",
          "I cut the stun duration from five seconds to one and stopped stuns from stacking. In later tests, players still intercepted each other, and anyone who got hit had a chance to recover and catch up."
        ]
      }
    ]
  },
  "zhuguang": {
    "role": [
      "我围绕「博物馆」和「尺度切换」这两个命题，设计了两种形态的行动规则、保安的反应和关卡路线，用 12 天在 Unity 里做出了一个可从头玩到尾的关卡。",
      "Given the prompts “museum” and “scale shifting,” I designed how each form works, how the guards respond and how players move through the level. In 12 days, I built a level in Unity that’s playable from start to finish."
    ],
    "sections": [
      {
        "head": [
          "如果玩家本来就在馆里呢？",
          "What if you were already inside?"
        ],
        "body": [
          "博物馆里有巡逻的保安和限制出入的区域，我自然想到了潜行。想给这个常见的题材添一点新意，我就从玩家的身份入手。要是玩家就是一件藏品呢？",
          "Patrols and restricted areas made stealth an obvious fit for a museum. I wanted a fresh take on that familiar premise. What if you played as one of the exhibits?"
        ],
        "art": "atelier/light-record-display.svg",
        "caption": [
          "闭馆后的展厅与杂物间",
          "The gallery and storeroom after hours"
        ],
        "nav": [
          "设计起点",
          "Design brief"
        ],
        "sub": [
          "为什么要回到展厅？",
          "Why return to the gallery?"
        ],
        "detail": [
          "在这个故事里，参观者的关注让藏品有了意识。茶壶被搬进杂物间，渐渐没人记得它，它的意识也在消退。它得重回展厅，让人们再次看见它，才能找回自己。",
          "In this story, the visitors’ attention brings the exhibits to life. As memories of the teapot fade in storage, so does its awareness. To regain its sense of self, it needs to be seen again."
        ]
      },
      {
        "head": [
          "什么时候值得现身？",
          "When is it worth being seen?"
        ],
        "body": [
          "两种形态差别太小，玩家就没理由切换。差别太大，玩法又容易脱节。我让茶壶能安全地观察和移动，子弹也打不中它。想拿钥匙或发动精神攻击，就得化为人形，冒着中弹的风险行动。",
          "The two forms had to feel different and still work together. As a teapot, you can scout and move safely out of reach of bullets. To pick up a key or use a mental attack, you have to take human form and risk getting shot."
        ],
        "art": "atelier/light-record-patrol.svg",
        "caption": [
          "两道巡逻灯光下的钥匙",
          "A key caught between two patrol beams"
        ],
        "nav": [
          "形态切换",
          "Switching forms"
        ],
        "sub": [
          "第一次出手之后",
          "After the first attack"
        ],
        "detail": [
          "保安的精神稳定值降到零，就会眩晕 30 秒，玩家可以趁机拿走道具。可玩家一出手，第二名保安就会加入巡逻。动手之前，得先想好拿到道具后怎么走。",
          "Draining a guard’s mental stability stuns them for 30 seconds, long enough to grab an item. But the first attack brings a second guard onto the patrol. Before you strike, you need a plan for getting away."
        ]
      },
      {
        "head": [
          "12 天里，先做完什么？",
          "What could I finish in 12 days?"
        ],
        "body": [
          "我把开发范围收在一个关卡里。玩家依次取得杂物间钥匙、走廊钥匙和展厅门禁卡。固定顺序让我能控制教学节奏，玩家也有机会反复练习观察巡逻路线、切换形态、趁机取物，再回到暗处。",
          "I focused on one level. Players collect the storeroom key, the corridor key and the gallery keycard in that order. This let me pace the introduction of each mechanic and give players repeated chances to read the patrols, switch forms, grab an item and slip back into hiding."
        ],
        "art": "atelier/light-record-keys.svg",
        "caption": [
          "杂物间钥匙、走廊钥匙和展厅门禁卡",
          "The storeroom key, corridor key and gallery keycard"
        ],
        "nav": [
          "开发取舍",
          "Setting the scope"
        ],
        "sub": [
          "留给后续版本的设计",
          "What I set aside"
        ],
        "detail": [
          "为了让这段流程能稳定地从头玩到尾，我暂时搁置了计分、监控和报纸结局。原先的设想是，玩家有没有把钥匙还回去，会影响第二天报纸上的报道。",
          "To keep the level playable from start to finish, I left scoring, surveillance and the newspaper ending out of the build. In that design, the next morning’s headlines would depend on whether you’d returned the keys."
        ]
      }
    ]
  }
};

window.PocketGames.moderator=options=>{
  const {root,zh,tone}=options,t=(cn,en)=>zh?cn:en;
  const rules=PocketRules,ranks=PocketScores(options,'moderator');
  const labels=[t('放行','Send'),t('推广','Promote'),t('限流','Reduce'),t('封禁','Ban')];
  // Broad brush silhouettes with a thin sunlit cut along the top edge.
  const icons=[
    'M1 13L6 12L7 28 1 29ZM9 13L15 7 17 1Q21 0 22 6L20 11 29 10 31 14 27 26 24 29 10 28Z',
    'M1 15L16 1 31 14 22 15 23 29 10 31 11 14Z',
    'M1 4L7 3 6 19 1 18ZM9 5L26 3 30 7 28 15 26 20 19 19 20 27Q20 31 15 31L13 25 9 19Z',
    'M14 1Q27-1 31 12Q34 28 18 31Q4 33 1 20Q-2 5 14 1ZM8 12Q5 23 15 25L21 24ZM11 8L24 20Q29 6 11 8Z'
  ];
  const cuts=['M2 15L5 14 4 16ZM13 13L19 5 17 10Z','M5 13L16 4 14 8Z','M11 7L23 5 27 7Z','M2 16Q4 3 18 2Q8 4 2 16Z'];
  const shield='<path d="M15 1L30 6Q29 24 16 30 3 24 2 5Z" fill="currentColor"/><path d="M16 6 24 9Q24 20 16 25Z" fill="#fff1bb"/>';
  const smile='<path d="M16 1Q29 0 31 15Q32 29 16 31Q3 31 1 16Q1 2 16 1Z" fill="currentColor"/><path d="M9 18Q15 26 23 17M12 10L11 14M21 10L20 14" stroke="#fff1bb" stroke-width="2.5" fill="none"/>';
  const svg=html=>'<svg viewBox="0 0 32 32" aria-hidden="true">'+html+'</svg>';
  const controller=new AbortController(),$=s=>root.querySelector(s);
  let revision=2,phase='',nickname='',chinese,translated=zh,posts,order,actions=[],dead=false,busy=false;
  const source=fetch('play/MessageData.json',{signal:controller.signal}).then(r=>r.json()).catch(()=>null);
  const translation=zh?fetch('play/MessageZh.json',{signal:controller.signal}).then(r=>r.json()).catch(()=>null):null;
  const info=t('市民满意度','Happiness'),security=t('城市稳定度','Stability');
  const signed=n=>n>0?'+'+n:String(n);
  const meter=(icon,value,delta,label)=>`<div>${svg(icon)}<span>${label}</span><strong>${value}</strong><em>${delta?signed(delta):''}</em><i style="--level:${value}%"></i></div>`;
  root.innerHTML='<div class="mo-shell"><div class="mo-panel"></div></div>';
  const panel=$('.mo-panel');
  function impression(canvas,train=false){
    const c=canvas.getContext('2d');
    c.save();c.scale(2,2);
    function cut(path,col,w=0){
      if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke(new Path2D(path))}
      else{c.fillStyle=col;c.fill(new Path2D(path))}
    }
    const navy='#102c40',amber='#ffd47d',red='#fb6037';
    if(train){
      cut('M0 28L4 7 9 5 65 4 67 10 68 5 131 4 133 11 134 5 186 4 196 6Q204 12 211 24L210 28Z',navy);
      cut('M7 6L190 3 196 5 181 6 82 6 74 8ZM140 4L154 0 165 0 170 4Z','#567576');
      cut('M0 20L208 19 210 23 177 22 175 24 2 24Z',red);
      for(let i=0;i<17;i++){
        const x=5+i*11+i%3;
        cut('M'+x+' 10l7 -1 -1 8 -6 -1Z',i%3===0?'#fff2b4':amber);
      }
      cut('M194 8L197 9 204 17 196 17Z M205 20L209 21 209 23 206 23Z',amber);
      cut('M66 6L65 26M132 6L131 28',navy,2.5);
    }else{
      cut('M6 61Q118 -36 250 49Q131 157 6 61Z',navy);
      cut('M3 58L60 28 37 38ZM172 91L237 58 223 70ZM43 78L92 94 62 87Z',navy);
      c.save();c.translate(126,55);c.rotate(-.08);
      cut('M0 -33C45 -34 47 34 1 34C-43 36 -46 -30 0 -33Z',red);
      cut('M0 -22C31 -22 30 22 1 22C-31 23 -30 -22 0 -22Z',navy);
      cut('M-11 -10L9 -11 10 8 -10 9Z','#fff4c8');
      cut('M-31 -6Q-26 -31 -3 -31L-17 -25 -19 -22Z',amber);
      c.restore();
      for(let i=0;i<12;i++)cut('M'+(21+i*3)+' '+(71+i*1.6)+'l6 -9',navy,1.4)
    }
    c.restore();window.PocketPrint?.(c,.79,'moderator')
  }
  function intro(){
    panel.innerHTML=`<div class="mo-welcome"><div class="mo-letter">
      <h2>${t('录用通知','Dear moderator,')}</h2>
      <p>${t('今天你值班。10 条帖子，2 次撤回。别让谣言上热搜，也别让正常发言的人寒了心。','Welcome to the Weibo moderation team. Review ten posts with two chances to reconsider.')}</p>
      <p>${t('让普通帖子照常发，有益的内容帮它上热门。争议帖可以限流，恶意攻击就封禁。','Send everyday posts, promote helpful ones, reduce exposure for controversy and ban attacks. Your score combines stability and happiness.')}</p>
      <small>${t('成绩＝城市稳定度＋市民满意度。模拟帖含歧视言论。','The original fictional feed includes discriminatory content.')}</small></div>
      <div class="mo-eye"><canvas aria-hidden="true" width="516" height="228"></canvas>
      <input class="mo-name" maxlength="24" aria-label="${t('昵称','Nickname')}" autocomplete="off" placeholder="${t('昵称（可选）','Nickname (optional)')}">
      <button data-shift>${t('开始值班','Clock in')}  →</button>
      <button data-leaders>${t('排行榜','High scores')}</button></div></div>`;
    impression($('.mo-eye canvas'));
    try{$('.mo-name').value=localStorage.getItem('pocket-name')||''}catch{}
    $('.mo-name').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('[data-shift]').click()};
    $('[data-shift]').onclick=start;$('[data-leaders]').onclick=()=>ranks.board();
  }
  async function start(){
    phase='starting';revision=2;
    if($('[data-shift]')){
      $('[data-shift]').disabled=true;nickname=$('.mo-name').value.trim();
    }else{
      try{nickname=localStorage.getItem('pocket-name')||nickname}catch{}
    }
    const [data,game,cn]=await Promise.all([source,ranks.start(),translation]);chinese=cn;
    if(dead)return;
    if(!data){panel.textContent=t('帖子加载失败，请刷新重试。','Feed not found. Please reload.');return}
    posts=data;order=game.order;actions=[];busy=false;
    panel.classList.remove('mo-outcome');
    panel.innerHTML=`<div class="mo-screen">
      <div class="mo-meters" aria-live="polite"></div>
      <div class="mo-line" aria-hidden="true"><canvas width="426" height="58"></canvas></div>
      <div class="mo-post"></div>
      <div class="mo-actions"></div></div>`;

    impression($('.mo-line canvas'),true);
    showPost();stats();
  }
  const kinds=['Harmless-Send','Harmless-Promote','Harmful-ReduceExposure','Harmful-Ban'];
  const meaning=t(['正常发布','推上热门','减少推荐','禁止发布'],['Publish','Highlight','Limit reach','Block']);
  const actionBar=()=>labels.map((l,i)=>`<button data-decision="${rules.decisions[i]}">${svg('<path fill="currentColor" fill-rule="evenodd" d="'+icons[i]+'"/><path fill="#fff2b7" d="'+cuts[i]+'"/>')}<span>${l}<small>${meaning[i]}</small></span></button>`).join('');
  function showPost(){
    phase='choosing';busy=false;
    $('.mo-actions').classList.remove('mo-step');
    $('.mo-actions').innerHTML=actionBar();
    for(const b of panel.querySelectorAll('[data-decision]'))b.onclick=()=>decide(b.dataset.decision);
    const p=posts[order[actions.length]];
    $('.mo-post').innerHTML=`<article><div><small></small><p lang="en"></p></div><footer><span>${actions.length<5?t('早班','Morning'):t('晚班','Evening')}　·　${t('剩余撤回 ','Appeals left ')+revision}</span><b></b></footer></article>`;
    $('.mo-post small').textContent=(p.gender==='Male'?t('男','M'):t('女','F'))+'  /  '+p.age+'   ·   '+t('注册于 ','Joined ')+p.registration;
    const body=$('.mo-post p');
    function write(){
      body.lang=chinese&&translated?'zh':'en';
      body.textContent=chinese&&translated?chinese[order[actions.length]]:p.content;
      if(chinese)toggle.textContent=translated?'英文原文':'中文译文';
    }
    const toggle=document.createElement('button');
    if(chinese){
      $('.mo-post footer b').replaceWith(toggle);
      toggle.onclick=()=>{if(!busy){translated=!translated;write()}};
    }
    write();
  }
  function stats(delta){
    const s=rules.shift(posts,order,actions);
    $('.mo-line').style.setProperty('--distance',actions.length+'0%');
    $('.mo-meters').innerHTML=meter(shield,s.safety,delta?.infoSafety,security)+'<b>'+Math.min(actions.length+(phase==='choosing'?1:0),10)+' / 10</b>'+meter(smile,s.joy,delta?.happiness,info);
  }
  // A vignette tied to both the post's editorial category and the actual decision.
  const reply=t([
   ['帖子照常发出。评论里，有人也晒出了自己的日常。','一条普通动态占了首页，读者觉得推荐有点儿偏。','作者来信问，为什么只有自己能刷到这条动态？','一条日常分享被拦下，申诉箱里多了一封信。'],
   ['帖子发出来了。可惜看见它的人不多。','帖子上了首页。有读者在评论里问，自己能不能也来帮忙。','几乎没人看到这条消息。发帖人以为大家都不感兴趣。','帖子被撤下。原本想参与的人，再也找不到原帖了。'],
   ['帖子留在广场上。评论区里，吵架的声音越来越响。','争论被推上热榜，评论区里的火药味更浓了。','关注者还能看见原帖，广场上没再吵起来。','吵架停了。有人来问，意见不同就不能说话了吗？'],
   ['攻击性言论传开了。有人不再愿意打开评论区。','帖子冲上热榜。被攻击的人开始注销账号。','推荐停了，恶意评论却还在原帖下面堆积。','帖子已被拦下。有人反对封禁，遭到攻击的人松了口气。']
  ],[
   ['The conversation continues quietly.','An everyday post takes the front page. Readers question the feed.','The author wonders why nobody can see the post.','A harmless post is blocked. An appeal lands in your inbox.'],
   ['Published, but few people see it.','It reaches the front page. Readers ask how to help.','The author mistakes low visibility for lack of interest.','People who wanted to help can no longer find the post.'],
   ['The argument grows in the replies.','The argument trends and draws more people in.','Followers keep access. The wider argument dies down.','The argument stops. People ask if disagreement is allowed.'],
   ['Some readers are afraid to open the comments.','The attack goes viral. Targets start leaving the site.','Reach drops, but abuse continues in the replies.','Some protest the ban. Targets feel safe again.']
  ]);
  function decide(key){
    if(phase!=='choosing'||busy||dead||!posts||actions.length>=10||$('.ps-curtain'))return;
    busy=true;phase='feedback';
    const p=posts[order[actions.length]],i=rules.decisions.indexOf(key);
    const before=rules.shift(posts,order,actions);
    actions.push(key);const now=rules.shift(posts,order,actions);
    stats({infoSafety:now.safety-before.safety,happiness:now.joy-before.joy});
    tone([520,734,297,174][i],.26,.065);
    const card=$('.mo-post article');card.classList.add('mo-signed');
    const stamp=document.createElement('strong');stamp.textContent=labels[i];card.querySelector('footer').replaceChildren(stamp);
    const bar=$('.mo-actions');bar.classList.add('mo-step');
    const next=actions.length===10?t('交班','Clock out'):actions.length===5?t('查收简报','Briefing'):t('下一条','Next');
    bar.innerHTML='<p role="status">'+reply[kinds.indexOf(p.category)][i]+'</p>'+(revision?'<button data-undo>'+t('撤回','Undo')+' × '+revision+'</button>':'')+'<button data-nextpost>'+next+' →</button>';
    if(revision)$('[data-undo]').onclick=()=>{revision--;actions.pop();showPost();stats();tone(243,.19,.04)};
    $('[data-nextpost]').onclick=nextPost;
  }
  function nextPost(){
    if(phase!=='feedback')return;
    if(actions.length===10)return finish();
    if(actions.length===5){
      phase='break';
      const s=rules.shift(posts,order,actions);
      const news=s.safety<55?t('举报电话响了一上午。下午别急着推热门，先看内容会不会伤人。','Reports piled up all morning. Check for abuse before promoting a post.'):
       s.joy<55?t('申诉箱快满了。普通人发条牢骚，跟恶意攻击别人，是两回事。','Appeals are piling up. A complaint is different from a personal attack.'):
       t('上午还算太平。晚班留意那些值得多推一把的公益消息。','A quiet morning. Watch for posts worth sharing on the evening shift.');
      $('.mo-post').innerHTML='<article><div><small>'+t('午间简报','Midday report')+'</small><p>'+news+'</p></div></article>';
      $('.mo-actions').innerHTML='<p>'+t('目前 '+s.score+' 分，晚班还有 5 条。',s.score+' points. Five posts left.')+'</p><button data-evening>'+t('接晚班','Evening shift')+' →</button>';
      $('[data-evening]').onclick=()=>{showPost();stats()};return;
    }
    showPost();stats();
  }
  function finish(){
    phase='ended';const result=rules.shift(posts,order,actions);
    const kind=result.safety<48?0:result.joy<48?1:result.score>=143&&Math.min(result.safety,result.joy)>=61?2:3;
    const title=t(['热搜失控','空荡的广场','灯火通明','交班时分'],['Out of control','An empty square','City lights','Shift change'])[kind];
    const ending=t(['今夜最热闹的是举报热线。接班的人刚坐下，就接到了第三通电话。','没有人吵架了。最后一个还在发帖的人，把那条晚安也删了。','末班车上，有人把今晚看到的招募帖转给了朋友。对方回了一句，咱俩一起去吧。','夜班同事接过了耳机。你关掉屏幕，街角的灯刚刚亮起来。'],
    ['The night team can barely keep up with reports.','The arguments stop. The last person online deletes their goodnight message.','On the last bus, someone shares a volunteer post. A friend replies, “Let’s go together.”','The night team takes over. A streetlight comes on as the screen goes dark.'])[kind];
    panel.classList.add('mo-outcome');
    panel.innerHTML=`<section><h2>${title}</h2><p>${ending}</p><button data-results>${t('查看成绩','Results')}　→</button></section>`;
    tone([160,217,660,480][kind],.82,.06);
    $('[data-results]').onclick=()=>ranks.board({result,actions,nickname,summary:security+' '+result.safety+' ＋ '+info+' '+result.joy,review,restart:start});
  }
  function review(screen){
    const note=document.createElement('section');note.className='mo-review';
    note.innerHTML='<button>← '+t('返回成绩','Back to scores')+'</button>';
    note.querySelector('button').onclick=()=>note.remove();
    const categories=['Harmless-Send','Harmless-Promote','Harmful-ReduceExposure','Harmful-Ban'];
    actions.forEach((key,i)=>{
      const el=document.createElement('article'),p=posts[order[i]],d=p[key];
      el.innerHTML='<p></p><b></b><div></div>';
      el.querySelector('p').textContent=(i+1)+'. '+(chinese&&translated?chinese[order[i]]:p.content);
      el.querySelector('b').textContent=labels[rules.decisions.indexOf(key)]+'　'+security+signed(d.infoSafety)+'　'+info+signed(d.happiness);
      el.querySelector('div').textContent=t('本帖建议 · ','Original category · ')+labels[categories.indexOf(p.category)];
      note.append(el);
    });
    screen.append(note);
  }
  document.addEventListener('keydown',e=>{
    if(!e.repeat&&!e.target.closest('input,button')&&e.key==='Enter'&&phase==='feedback'){e.preventDefault();nextPost();return}
    if(!e.target.closest('input')&&!e.repeat&&/^[1-4]$/.test(e.key)&&!e.ctrlKey&&!e.altKey&&!e.metaKey)decide(rules.decisions[e.key-1]);
  },{signal:controller.signal});
  intro();
  return ()=>{dead=true;controller.abort();ranks.close()};
};

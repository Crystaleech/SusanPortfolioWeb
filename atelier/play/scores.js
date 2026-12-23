window.PocketScores=({root,zh,tone},game)=>{
  const t=(cn,en)=>zh?cn:en;
  const sushi=game==='sushi',key='pocket21-'+game;
  const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
  const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
  const visitor=read('pocket-player')||Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
  save('pocket-player',visitor);
  let session,cancelled=false;
  // The earlier static preview on 8771 may still be running. Use same-origin first.
  let prefix='/api/';
  const fetchData=async(path,data)=>{
    // Static GitHub Pages has no score API. Stay on the local board there.
    if (location.hostname.endsWith('.github.io')) throw Error('static hosting');
    const init={...(data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{}),signal:AbortSignal.timeout(4500),cache:'no-store'};
    let res=await fetch(prefix+path,init);
    if(res.status===404&&location.origin==='http://127.0.0.1:8771'&&prefix==='/api/'){
      prefix='http://127.0.0.1:8772/api/';res=await fetch(prefix+path,init);
    }
    if(!res.ok)throw Error('scores');
    return res.json();
  };
  const local=()=>{try{return JSON.parse(read(key)||'[]')}catch{return []}};
  async function start(){
    try{session=await fetchData('play/'+game,{})}catch{
      const pool=Array.from({length:120},(_,i)=>i),order=[];
      while(order.length<10)order.push(...pool.splice(Math.floor(Math.random()*pool.length),1));
      session={order};
    }
    return session;
  }
  function board({result,actions,summary,restart,review,nickname}={}){
    if(cancelled||root.querySelector('.ps-curtain'))return;
    const screen=document.createElement('section');
    screen.className='ps-curtain';root.append(screen);
    const label=t('最高纪录','High scores');
    screen.innerHTML=`<div class="ps-card">
      <div class="ps-record">
      <h2>${result?(sushi?t('收档','Time’s up'):t('下班','Shift complete')):label}</h2>
      ${result?`<strong>${result.score}<small>${sushi?t(' 贯',' pcs'):t(' 分',' pts')}</small></strong><p>${summary}</p>
      <form><input aria-label="${t('昵称','Nickname')}" placeholder="${t('填写昵称','Nickname')}" maxlength="24" required autocomplete="off"><button>${session.id?t('上榜','Post'):t('存本机','Save')}</button></form>
      <div role="status">${session.id?t('提交后昵称和最佳成绩在榜单公开。','Post your nickname and personal best publicly.'):t('离线局，仅保存在这台设备。','Offline round. Saved on this device only.')}</div>`:''}
      <div class="ps-links"><button data-next>${result?t('再来一局','Play again'):t('返回','Back')}</button>
      ${review?'<button data-review>'+t('复盘','Review')+'</button>':''}</div>
      </div>
      <div class="ps-table"><h3></h3><ol></ol><nav><button data-prev aria-label="Previous">←</button><span></span><button data-more aria-label="Next">→</button></nav></div>
    </div>`;
    const $=s=>screen.querySelector(s);
    let offset=0,rank=-1,serial=0;
    async function show(){
      const token=++serial;
      let data,offline=false;
      try{
        if(result&&!session.id)throw Error();
        data=await fetchData('scores/'+game+'?offset='+offset);
      }catch{
        const items=local();offline=true;
        data={total:items.length,rows:items.slice(offset,offset+10)};
      }
      if(token!==serial||!screen.isConnected)return;
      $('h3').textContent=offline?t('本机纪录','On this device'):t('全站排行榜','All players');
      const list=$('ol');list.replaceChildren();
      if(!data.rows.length)list.textContent=t('还没有成绩。','No scores yet.');
      for(const [i,row] of data.rows.entries()){
        const li=document.createElement('li'),n=offset+i+1;
        li.innerHTML='<b>'+String(n).padStart(2,'0')+'</b><span dir="auto"></span><small></small><strong></strong>';
        li.querySelector('span').textContent=row.name;
        li.querySelector('strong').textContent=row.score;
        if(sushi)li.querySelector('small').textContent='$'+row.bonus;
        if(rank===n)li.className='ps-this';
        list.append(li);
      }
      $('nav').hidden=data.total<=10;
      $('[data-prev]').disabled=offset===0;
      $('[data-more]').disabled=offset+10>=data.total;
      $('nav span').textContent=(offset/10+1)+' / '+Math.ceil(data.total/10);
    }
    $('[data-prev]').onclick=()=>{offset=Math.max(0,offset-10);show()};
    $('[data-more]').onclick=()=>{offset+=10;show()};
    $('[data-next]').onclick=()=>{screen.remove();if(result)restart()};
    if(review)$('[data-review]').onclick=()=>review(screen);
    if(result){
      const input=$('input'),form=$('form'),status=$('[role=status]');
      input.value=nickname??read('pocket-name')??'';
      form.onsubmit=async e=>{
        e.preventDefault();
        const name=input.value.trim();
        if(!name||/[\x00-\x1f\x7f-\x9f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/u.test(name)){status.textContent=t('请换一个昵称。','Choose another nickname.');return}
        form.querySelector('button').disabled=true;
        try{
          let best;
          if(session.id)best=await fetchData('scores/'+game,{visitor,id:session.id,name,actions});
          else{
            const rows=local();
            best=rows.find(row=>row.name===name);
            if(!best){best={name,score:-1};rows.push(best)}
            if(result.score>best.score||result.score===best.score&&result.bonus>best.bonus)Object.assign(best,{score:result.score,bonus:result.bonus});
            rows.sort((a,b)=>b.score-a.score||b.bonus-a.bonus);
            best.rank=rows.indexOf(best)+1;save(key,JSON.stringify(rows));
            if(!read(key))throw Error();
          }
          save('pocket-name',name);
          form.hidden=true;rank=best.rank;offset=Math.floor((rank-1)/10)*10;
          status.textContent=t('个人最佳 ','Personal best ')+best.score+'  ·  #'+rank;
          tone(880,.26,.06);show();
        }catch{status.textContent=t('未保存。请重试或重新开局。','Not saved. Retry or start a new round.');form.querySelector('button').disabled=false}
      };
    }
    show();
  }
  return {start,board,close(){cancelled=true}};
};

window.PocketGames ||= {};
window.PocketGames.vere = (opts)=>{
  let disposed=false,clean;
  import('./jump/engine.js?v=22').then(({stage})=>{
    if(!disposed)clean=stage(opts,'vere',createVere)
  });
  return ()=>{disposed=true;clean?.()}
};

function createVere({c,T,tone,cinematic,reduce,box,path,oval,grad,place,text,color:ink,cream,hint,portable,touchMode,rand,held,clamp,bind,control,runner,move,dust,finish,actions,shell}){
  const mauve='#7656a2',rose='#fb789b',sun='#ffcd80',pearl='#fff5d9',violet='#473065';
  const terrain=(x,y,w)=>({x,y,w});
  const street=terrain(-30,560,800),stall=terrain(331,456,166),roof=terrain(572,349,195);
  const cloud=terrain(878,372,178);
  const tabs=[terrain(1153,311,299),terrain(1375,434,341),terrain(1633,309,268)];
  const bar=terrain(2023,420,227),save=terrain(2376,322,440);
  // One continuous level. The first pause freezes a loose title bar.
  // The second lets the same bar carry Vere across the torn desktop.
  const ferry=terrain(2888,419,217),wharf=terrain(3480,327,355);
  const files=[terrain(3955,433,202),terrain(4235,329,202),terrain(4514,433,202)];
  const restore=terrain(4835,342,268),last=terrain(5188,407,535);
  const solid=[street,stall,roof,...tabs,bar,save,wharf,...files,last];
  const hearts=[[215,515],[285,405],[392,407],[533,311],[639,297],[796,242],
    [964,288],[1105,230],[1249,260],[1478,345],[1554,385],[1747,249],[1922,283],
    [2108,365],[2314,273],[2462,262],[2656,262],[2839,265],[3140,369],[3395,296],
    [3542,274],[3733,269],[3887,279],[4040,378],[4203,258],[4344,265],[4589,381],
    [4800,304],[4973,283],[5184,247],[5338,357],[5416,351]];
  let p,paused,hp,t,coins,dialog,checkpoint,camera,shield,seen,fade,ending,ride,connected,filesOn,walked,fell,loaded,restoreCue;
  const pause=bind('Ⅱ',()=>press('KeyP'),actions,T('暂停环境 (P)','Freeze world (P)'));
  pause.classList.add('j-pause');
  control('walk',[['←','KeyA',T('向左','Left')],['→','KeyD',T('向右','Right')]]);
  control('jump',[['↑','Space',T('跳跃','Jump')]]);
  function freeze(yes){
    paused=yes;
    shell.classList.toggle('j-frozen',yes);
    pause.textContent=yes?'▶':'Ⅱ';
    pause.setAttribute('aria-pressed',String(yes))
  }
  function reset(){
    p=runner(135,street);hp=3;t=camera=shield=fade=ending=0;
    dialog=true;coins=hearts.map(()=>false);checkpoint=0;seen=false;
    filesOn=[false,false,false];restoreCue=0;walked=ride=connected=loaded=false;fell=0;
    ferry.x=2888;ferry.dx=0;freeze(false)
  }
  function press(k){
    if(ending)return;
    if(dialog){if(['Enter','Space','KeyW','ArrowUp'].includes(k)){dialog=false;tone(593,.12,.027)}return}
    if(k==='KeyP'){
      if(checkpoint===3&&!connected){
        // Once snapped to the dock a broken window can be boarded at leisure.
        if(!paused&&!ride)ferry.x=2888;
        if(paused && p.floor===ferry)ride=true
      }
      freeze(!paused);tone(paused?310:537,.18,.036)
    }
    if(['KeyW','Space','ArrowUp'].includes(k))p.jump=.145
  }
  function click(x,y){
    if(dialog){press('Enter');return}
    for(const obj of [cloud,ferry]){
      if(x+camera>=obj.x&&x+camera<=obj.x+obj.w&&y>obj.y-12&&y<obj.y+72)press('KeyP')
    }
  }
  const checkpoints=[[135,street],[687,roof],[1754,tabs[2]],[2650,save],[3665,wharf],[4616,files[2]]];
  function respawn(){
    hp--;tone(122,.3,.057);freeze(false);fell=1;
    if(!hp){
      // Restart just this stretch, keeping the memory files already repaired.
      hp=3;fell=2;
      for(let i=0;i<hearts.length;i++)if(hearts[i][0]>checkpoints[checkpoint][0])coins[i]=false
    }
    if(checkpoint===3){ride=connected=false;ferry.x=2888;ferry.dx=0}
    p=runner(...checkpoints[checkpoint]);
    camera=Math.max(0,p.x-394);shield=1.45
  }
  const smooth=u=>clamp(u,0,1)**2*(3-2*clamp(u,0,1));
  function step(dt){
    if(dialog)return;
    if(ending){
      const old=ending;ending+=dt*(reduce?3:1);
      for(const [when,hz] of [[.3,390],[1.3,490],[1.96,587],[2.27,659],[2.65,880]]){
        if(old<when&&ending>=when)tone(hz,.3,.03)
      }
      if(ending>3.48){
        const n=coins.filter(Boolean).length;
        finish(T('明天见，维尔','See you tomorrow, Vere'),
          T('小镇的明天，存进了这张软盘。已找回 ','A new day fits on this disk. Saved ')+n+' / '+hearts.length+T(' 枚记忆碎片。',' memories.'))
      }
      return
    }
    if(!paused)t+=dt;
    shield=Math.max(0,shield-dt);
    cloud.y=370+49*Math.sin(t*2.05);
    const before=ferry.x;
    if(!paused){
      if(ride)ferry.x=Math.min(3176,ferry.x+112*dt);
      else ferry.x=2888+49*Math.sin(t*1.65);
    }
    ferry.dx=ferry.x-before;
    if(ride&&ferry.x>=3176&&!connected){connected=true;tone(622,.23,.035)}
    const dir=+(held('ArrowRight')||held('KeyD'))-+(held('ArrowLeft')||held('KeyA'));
    const active=solid.slice();
    if(paused)active.push(cloud);
    if(paused||ride)active.push(ferry);
    if(filesOn.every(Boolean))active.push(restore);
    move(p,dt,dir,active,5660,336,789);
    if(p.y>745){respawn();return}
    if(p.x>193)walked=true;
    if(p.floor===roof)checkpoint=Math.max(checkpoint,1);
    if(p.floor===tabs[2])checkpoint=Math.max(checkpoint,2);
    if(!seen && tabs.includes(p.floor)){
      seen=true;freeze(false);tone(641,.2,.028);dust(p.x,p.y,rose,22,148)
    }
    if(p.floor===save&&checkpoint<3){
      checkpoint=3;freeze(false);tone(659,.2,.032);
    }
    if(p.floor===wharf&&checkpoint<4){
      checkpoint=4;freeze(false);tone(697,.19,.032)
    }
    const file=files.indexOf(p.floor);
    if(file>=0&&!filesOn[file]){
      filesOn[file]=true;dust(p.x,p.y,'#fff596',24,140);tone(580+file*120,.17,.04);
    }
    if(filesOn.every(Boolean)&&!loaded){
      loaded=true;checkpoint=5;restoreCue=1;hp=3;tone(880,.27,.041)
    }
    restoreCue=Math.max(0,restoreCue-dt);
    hearts.forEach(([x,y],i)=>{
      if(coins[i]||Math.hypot(p.x-x,p.y-33-y)>42)return;
      coins[i]=true;dust(x,y,'#ffdb7a',8,76);tone(550+i%4*84,.13,.024);
    });
    const target=clamp(p.x-440,0,4380);
    camera+=(target-camera)*(1-Math.exp(-5.1*dt));
    if(p.x>5456&&p.floor===last){
      ending=.001;freeze(false);cinematic();shield=0
    }
    fade=clamp((p.x-1380)/3320,0,1)
  }
  // The old town is printed in two washes beneath the desktop.
  const blocks=Array.from({length:43},(_,i)=>[i*68-50,552-rand()*92,37+rand()*65,rand()]);
  function town(){
    place(-camera*.29,0,()=>{
      for(const [x,y,w,s] of blocks){
        const h=755-y;
        place(x,y,()=>{
          box(0,0,w,h,s>.46?'#bc8abc':'#9784c1');
          box(w*.66,0,w*.34,h,'#755c9f');
          path('M-7 0L'+w*.32+' -'+(26+s*44)+'H'+w*.85+'L'+(w+6)+' 0Z','#77508e');
          path('M-4 0L'+w*.32+' -'+(26+s*44)+'L'+w*.66+' 0Z','#f7b0b2');
          for(let j=0;j<2;j++)box(w*.24+j*w*.47,14,8,16,j%2?'#ffdb98':'#6f537a');
          box(w*.67,-39,9,30,'#77508e')
        })
      }
    });
    box(0,352,1280,370,grad(352,720,'#ffb7da00','#ffe7e858','#ea9dd6','#715297'));
  }
  function earth({x,y,w}){
    place(x,y,()=>{
      path('M-3 0H'+w+'L'+w+' 39l-24 5 -5 85 -18 11 3 77 -27 69 6 174H75L39 178 15 78 21 32 1 29Z',
        grad(0,373,'#4f386f','#ae79ae','#f5b7cb'),ink,3);
      path('M3 8L57 14 66 165 47 171 39 58 18 53Z M62 5L124 13 115 80 93 92 97 207 79 228Z',
        grad(0,250,'#ffb8a3','#ec839f','#b375a8'));
      path('M'+(w-5)+' 5l-8 26 -18 8 -3 51 -19 10 13 -78Z','#8c528e');
      for(let j=0;j<12;j++)path('M'+(w-56-j*4)+' 32l-9 '+(13+16*Math.sin(j/4)),null,'#3b285985',2);
      path('M0 0H'+w+'l-3 17 -57 6 -35-5 -36 12 -112-11 -40 6L54 22 0 13Z','#ff9188',ink,2);
      box(0,-1,w,6,'#ffedb6');
      for(let j=0;j<w/4;j++)place(4+j*3.88,4,()=>{
        const h=7+5*Math.sin(j*4)+4*Math.sin(j*7);
        path('M-3 0L-1 -'+h+'L2 0Z',['#ffd37b','#f69288','#f7718e'][j%3]);
        if(j%9===0)oval(-1,-h,3,3,cream)
      },1,.31+.23*Math.sin(j+t*2))
    })
  }
  function windowFrame(x,y,w,h,col,title,alpha=1){
    place(x,y,()=>{
      c.globalAlpha=alpha;
      path('M0 0L'+w+' .5L'+(w-1)+' '+h+'L-2 '+(h-1)+'Z','#fff1dfd9',ink,3);
      path('M0 0L'+w+' .5L'+w+' 31L0 33Z',col,ink,2);
      box(0,0,w,2,'#fff6d6');
      text(title,15,17,18,pearl,'left');
      for(let i=0;i<3;i++)place(w-68+i*24,6,()=>{
        box(0,0,20,20,i===2?'#ff779b':pearl);
        path(['M5 14H15','M5 5H15V15H5Z','M5 5L15 15M15 5L5 15'][i],null,i===2?cream:col,2)
      });
      path('M-3 23V'+(h+5)+'H'+w+'V'+(h-2),null,'#592d7455',4);
      box(6,35,2,h-44,'#db9baa')
    })
  }
  function market(){
    place(330,456,()=>{
      for(const x of [11,142]){
        box(x,12,10,94,ink);box(x+2,17,3,85,'#cd816f');
        oval(x+6,92,16,16,ink);oval(x+6,92,10,10,'#ae6590');oval(x+6,92,4,4,cream)
      }
      path('M5 48L161 46 154 82 11 83Z','#ad648b',ink,3);
      for(let j=0;j<11;j++)oval(19+j*13,49-j%3*5,9,8,j%2?rose:sun);
      path('M0 0H166L174 19H-9Z',cream,ink,3);
      for(let j=0;j<8;j++){
        const x=j*22-5;
        path('M'+x+' 1h20l1 20q-10 17-22 0Z',j%2?'#ff808d':'#fff5cd',ink,2)
      }
    });
    place(572,349,()=>{
      path('M9 25H180L176 212H14Z','#ffc9aa',ink,3);
      box(127,27,48,183,'#b37393');
      for(const x of [31,81,138])place(x,75,()=>{
        path('M0 30V8Q12-17 25 7V30Z',ink);
        box(6,10,5,14,'#ffd985');box(14,10,5,14,'#ffab86')
      });
      path('M40 213V155C40 125 89 124 89 155V213Z','#704369',ink,3);
      box(49,156,2,47,'#995479');oval(78,176,4,4,sun);
      path('M-11 44L5 0H190L206 44 127 47Z','#915887',ink,3);
      path('M0 0L186 -1 125 44H-11Z','#ce6e83',ink,2);
      for(let j=0;j<4;j++)path('M'+(6-j*3)+' '+(j*10+5)+'h'+(174-j*10),null,'#7f456f',1.8);
      box(3,-3,184,5,'#fff4ae');
      path('M148 42L140 209M12 118H176',null,ink,3)
    })
  }
  function desktop(){
    windowFrame(1153,311,299,230,'#994d80',T('设置','Settings'));
    windowFrame(1375,434,341,159,mauve,T('菜单','Menu'));
    windowFrame(1633,309,268,224,'#4f60a6',T('读取中…','Loading…'));
    for(let i=0;i<3;i++){
      const f=tabs[i];
      place(f.x+26,f.y+69,()=>{
        for(let j=0;j<3;j++){
          box(0,j*21,106-j*12,5,'#bba6c9');
          box(0,j*21,24+Math.sin(i+t+2*j)*20,5,rose)
        }
      })
    }
    place(bar.x,bar.y,()=>{
      path('M0 0H224L220 19H2Z','#fff0d7',ink,3);
      box(4,4,216*hp/3,11,'#c04576');box(4,5,216*hp/3,3,'#ff92a7');
      text('HP',-25,9,21,ink);
      path('M224 23C204 5 198-12 212-14Q220-17 225-10C240-25 257-5 224 23Z',rose,ink,2)
    })
  }
  function portal(){
    const x=5512,y=302;
    place(x,y,()=>{
      for(let j=0;j<14;j++)place(0,0,()=>{
        const h=84+Math.sin(48*j+1)*49;
        path('M-11-35L0-'+h+' 6-42Z',j%2?'#42235e':'#271b46')
      },1,j*.45+Math.sin(t+j)*.017);
      oval(0,0,77,94,'#191834');
      path('M34-63C-29-56-44 8 19 51C-64 47-75-60 34-63Z','#f7d7e5');
      path('M15-4L19 9 29 11 18 15 14 27 11 15 1 11 11 8Z',cream);
      for(let j=0;j<12;j++)box(Math.sin(t*2+j*81)*84,-80+j*14,10+19*Math.sin(j),3,j%2?'#49e0d5':'#ff4791')
    },1,.06*Math.cos(t))
  }
  function hero(){
    if(shield>0&&Math.sin(shield*32)<-.4)return;
    place(p.x,p.y,()=>{
      c.scale(p.face,1);
      const k=p.floor?Math.sin(p.step):.87;
      if(p.floor)oval(0,1,24,5,'#34215263');
      for(const j of [-1,1])place(j*5,-24,()=>{
        path('M-4 0L3 0 3 15 9 19 7 23H-5Z',ink,ink,2);box(-4,7,8,6,'#e99cb3')
      },1,j*k*.61);
      c.translate(0,p.squash*26+Math.abs(k)*1.6);
      path('M-4-39Q-15-40-29-'+(31+4*Math.sin(t*6))+'L-35-39 0-46Z',rose,ink,1.5);
      path('M-8-42L8-43 14-16Q-8-11-20-21Z',mauve,ink,2);
      path('M-9-40L7-39 3-17 -8-19Z','#fff0ce');
      path('M-19-20L-14-16 5-14 14-17',null,ink,2);
      path('M-8-39Q-16-25-4-25L7-30',null,'#49305e',5);
      oval(6,-30,4,4,'#ffceb7');
      path('M-14-54L-27-57 -13-45C-7-34 15-34 16-50L23-58 13-56Z','#ffd6c0',ink,2);
      path('M-23-52C-16-53-23-75 2-75Q18-74 20-53Q11-54 7-65Q6-54-6-50L-5-55Q-11-41-22-47L-17-50Z',grad(-76,-47,'#fffbd7','#ffecaa','#e2a47f'),ink,2);
      path('M-13-65L-9-70 -4-71',null,'#fffef1',3);
      oval(3,-47,2.1,3.8,ink);oval(13,-48,1.8,3.5,ink);oval(-4,-44,3,1.4,'#ee8a85');
      path('M-3-40L4-35 10-41Z',rose,ink,1.2)
    })
  }
  function floppy(x,y,s=1,ok=false){
    place(x,y,()=>{
      path('M-46-46H31L46-31V44H-46Z',ok?'#8870b3':'#5e447e',ink,3.5);
      path('M-32-45H23V-9H-32Z','#cfb9d5',ink,2);
      box(0,-41,13,25,ink);
      path('M-31 3H32V43H-31Z',pearl,ink,1.8);
      if(ok)path('M-14 21L-4 31 17 12',null,'#538682',5);
      else{
        box(-25,11,50,4,'#f67294');
        box(-25,21,29,3,'#d38cb4');box(-25,29,43,3,'#d38cb4')
      }
      box(-42,32,7,7,'#403256')
    },s)
  }
  function gate(){
    for(const [x,y] of [[2485,322],[3560,327]]){
      place(x,y,()=>{
        path('M-5 0L-4-98H4L5 0Z',ink);
        path('M0-98Q27-105 39-98T81-106L75-84 83-70Q61-55 42-64T1-64Z','#ea6584',ink);
        path('M39-91L42-84 51-82 42-78 39-70 36-78 26-82 36-84Z',cream)
      })
    }
    place(2600,345,()=>floppy(0,0,.58,true));
    place(3630,351,()=>floppy(0,0,.58,true));
    const stamp=connected?'✓':paused?'▶':'Ⅱ';
    for(let i=0;i<12;i++)box(2902+i*43,437,19,3,'#fff1d6a3');
    windowFrame(ferry.x,ferry.y,ferry.w,63,ride?'#417980':'#ae527c',stamp+' '+T('重试','Retry'),paused||ride?1:.63);
    if(ride)box(ferry.x+12,ferry.y+44,191*(ferry.x-2888)/288,7,'#5cab8f');
    for(const [i,file] of files.entries()){
      const ok=filesOn[i];
      windowFrame(file.x,file.y,file.w,145,ok?'#448582':'#604388',T(['钟楼','市集','我家'][i],['Clock','Market','Home'][i]));
      floppy(file.x+101,file.y+86,.8,ok);
      if(!ok)place(file.x+98,file.y-93+Math.sin(t*3+i)*3,()=>{
        path('M-13-4L0 7 13-4',null,cream,8);path('M-13-4L0 7 13-4',null,ink,3)
      })
    }
    if(!loaded){
      for(let i=0;i<16;i++)box(4835+i*17,342,8,3,'#fff8e7aa');
      return
    }
    place(restore.x,restore.y,()=>{
      windowFrame(0,0,restore.w,80,mauve, T('恢复存档','Restore'));
      box(15,47,236,17,ink);box(18,50,230*(1-restoreCue),11,'#79d4b8');
      if(restoreCue>.05)box(0,-2,restore.w,4,'#fff7b9')
    })
  }
  function world(){
    town();
    if(fade>0){
      c.save();c.globalAlpha=fade;
      box(0,0,1280,720,grad(0,720,'#211b4cf7','#484990eb','#fbacc6bf','#8e68a17d'));
      for(let i=0;i<163;i++){
        const b=1+.8*Math.sin(t*1.62+i*3);
        oval((i*318-9*t-camera*.047+2560)%1280,i*193%451,b,b,'#fff4dcb2')
      }
      place(1007-camera*.033,182,()=>{
        path('M5-72C-54-31-39 64 60 46C29 116-75 79-75 5Q-75-59 5-72Z','#ffebbfc2')
      },.8);
      c.restore()
    }
    c.save();c.translate(-camera,0);
    if(camera<1130){
      market();earth(street);
      windowFrame(cloud.x,cloud.y,cloud.w,47,paused?'#426988':'#d45782',paused?'▶':'Ⅱ',paused?1:.57)
    }
    if(camera<2280)desktop();
    if(camera>1020&&camera<2880)earth(save);
    if(camera>2120&&camera<3860)earth(wharf);
    if(camera>1070)gate();
    if(camera>3850){earth(last);portal()}
    hearts.forEach(([x,y],i)=>{
      if(coins[i]||x<camera-20||x>camera+1300)return;
      place(x,y+4*Math.sin(2*t+i),()=>{
        oval(0,0,11,13,'#bd7147');oval(-1,-1,10,11,'#ffce5f');
        path('M0 -9L3 -2 6 0 3 2 0 8 -3 2 -6 0 -3 -2Z',cream)
      })
    });
    hero();c.restore();
    if(fade>.1){
      for(let j=0;j<4;j++){
        const X=1170+180*Math.sin(j*4+t*2.3),Y=180+j*95;
        box(X,Y,100*fade,2,j%2?'#fd469676':'#7dfdffb9');
        box(X-46,Y+4,100*fade,3,'#60408468')
      }
    }
  }
  function advice(){
    if(shield>.2&&fell)return fell===2?T('生命耗尽，已从上个存档点重新开始','Out of health. Back at your last checkpoint.'):T('跌落会损失一格生命。再试一次。','A fall costs one heart. Try again.');
    if(checkpoint>=4){
      if(!loaded)return T('依次落在三个文件窗口上，找回小镇　','Land on all three files to restore the town　')+filesOn.filter(Boolean).length+' / 3';
      return T('沿着恢复的进度条，走进月牙裂隙','Cross the restored progress bar to the crescent rift.');
    }
    if(checkpoint===3){
      if(!ride&&paused&&p.floor===ferry)return T('按 ▶ 或 P，搭窗口去对岸','Resume with ▶ or P and ride across.');
      if(!ride&&!paused)return T('再按一次暂停，把「重试」窗口固定在岸边','Pause to hold the Retry window by the ledge.');
      if(!ride)return T('跳上「重试」窗口，先别恢复时间','Jump onto Retry. Keep time frozen for now.');
      if(paused&&!connected)return T('按 ▶ 或 P 让窗口继续移动','Press ▶ or P to keep moving.');
      if(!connected)return T('别动，等窗口把你送到对岸。','Stand still. Let the window carry you.');
      return T('向右跳到插旗的存档点','Jump right to the checkpoint flag.')
    }
    if(p.x>1680)return T('踩着自己的血条，跳到红旗旁边','Use your health bar to reach the red flag.');
    if(p.x>1110||seen)return T('踩着窗口的上边框，穿过桌面','Cross the desktop along the window frames.');
    if(paused)return T('时间停了，跳到暂停键上，再跳向「设置」','Time is frozen. Jump onto Ⅱ, then Settings.');
    if(p.x>521||checkpoint>0)return T('按 P 或点右上角 Ⅱ，把暂停键变成踏板','Press P or tap Ⅱ to make the moving button solid.');
    if(!walked)return touchMode()?T('按住 →，向右走到第一枚金币','Hold → and walk to the first coin.'):T('按 A、D 左右移动，走到第一枚金币','Use A and D to reach the first coin.');
    return touchMode()?T('按住 → 再按 ↑，踩着货摊跳上屋顶','Hold → and tap ↑ to climb the stall and roof.'):T('向右跑，按空格跳上货摊，再跳上屋顶','Run right and press Space to climb the stall and roof.')
  }
  function rollCredits(){
    const k=smooth(ending/1.35),close=smooth((ending-1.19)/1.3),flash=smooth((ending-2.57)/.45);
    c.save();
    const x=5512-camera,y=302;
    if(k>.001){
      c.globalAlpha=k;
      oval(x+(640-x)*k,y,102+872*k,119+834*k,grad(0,720,'#191735','#503868','#855583'));
      for(let i=0;i<88;i++){
        const a=i*2.46+k,r=(i*173%670)*k;
        oval(640+Math.cos(a)*r,284+Math.sin(a)*r,1.25,1.35,cream)
      }
      c.globalAlpha=1
    }
    c.save();
    const scale=1-.855*close;
    c.translate(640,281);c.scale(scale,scale);
    if(k>.04){
      c.globalAlpha=k;
      windowFrame(-286,-165,572,317,mauve,T('维尔','Vere'));
      c.save();c.beginPath();c.rect(-280,-131,561,278);c.clip();
      c.translate(-278,-130);c.scale(.44,.44);
      box(0,0,1280,720,grad(0,720,'#90c9ff','#ffded6'));town();
      c.restore();
      if(!flash)floppy(0,0,.01+close*1.12/scale,false)
    }
    c.restore();
    if(flash>0){
      place(640,273,()=>floppy(0,0,1.13,true),1+Math.sin(flash*Math.PI)*.14);
      for(let j=0;j<11;j++){
        const a=j*2.42,r=(94+10*j)*flash;
        place(640+Math.sin(a)*r,276+Math.cos(a)*r,()=>{
          path('M0-12L3-2 12 0 3 3 0 12 -3 3 -12 0 -3-3Z','#ffe8a2')
        },flash*.65)
      }
    }
    c.restore()
  }
  function draw(){
    world();
    if(ending){rollCredits();return}
    if(dialog){
      hint(T('以前，小镇的每一天都一模一样。直到有一天，暂停键从天上掉了下来。点按继续 ▸','Every day felt the same until the pause button fell from the sky. Tap to continue ▸'));
      if(portable())return;
      windowFrame(174,79,899,145,'#555893','Vere');
      text(T('以前，小镇的每一天都一模一样。','Every day in this town used to feel the same.'),205,145,23,ink,'left');
      text(T('直到有一天，暂停键从天上掉了下来。','Until the pause button fell out of the sky.'),205,186,23,ink,'left');
      text(touchMode()?T('点按继续  ▸','Tap  ▸'):T('回车继续  ▸','Enter  ▸'),1047,185,19,mauve,'right');
      return
    }
    const line=advice();
    hint(line);
    if(!portable())place(634,99,()=>{
      path('M-350-23H350L347 22H-348Z','#fff5e3eb',ink,2);text(line,0,0,21)
    });
    place(111,95,()=>{
      text('HP',0,0,18,fade>.45?cream:ink,'left');
      box(33,-10,112,18,ink);box(36,-7,106,12,pearl);
      box(36,-7,106*hp/3,12,rose)
    });
    place(1131,96,()=>{
      oval(-44,0,12,12,'#fcb357');oval(-46,-2,9,9,'#ffe67d');
      text(coins.filter(Boolean).length+' / '+hearts.length,-22,1,22,fade>.4?cream:ink,'left')
    })
  }
  return {step,reset,press,draw,click,get camera(){return camera}}
}

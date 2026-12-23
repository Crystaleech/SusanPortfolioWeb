/* Hand-inked mouldings. The bevels catch light from the upper left.
   The control hit areas and the readout are separate HTML surfaces. */
(() => {
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const screw=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">
    <circle r="5.2" cy="1.3" fill="#fff6dd"/><circle r="5" fill="#696875"/>
    <circle r="3.7" fill="#a4a1a2"/><path d="M-3 0L3 0M0 -3L0 3" stroke="#414661" stroke-width="1.6"/></g>`;
  const push=(x,y,label)=>`<g class="pad-${label}" transform="translate(${x} ${y})">
    <ellipse rx="33" ry="32" cy="5" fill="#fff1cc"/>
    <ellipse rx="34" ry="32" cy="1" fill="#432b49"/>
    <path fill="#962f4d" stroke="#552439" stroke-width="2.6" d="M-30 -7Q-29 -34 -1 -35Q26 -36 30 -11L30 3Q30 27 1 29Q-26 31 -30 6Z"/>
    <circle r="29.5" cy="-6.1" fill="#e74d44" stroke="#63243a" stroke-width="2.1"/>
    <path fill="#ff7d5c" d="M-28 -7Q-22 -45 16 -29L24 -21Q7 -28 -8 -23Q-23 -19 -28 -7Z"/>
    <path fill="#b52c42" d="M-21 13Q10 29 28 -10 Q28 17 8 21 Q-8 26 -21 13"/>
    <path fill="#ffd59f" d="M-18 -26L-5 -32L3 -31L-11 -26L-22 -17Z"/>
    <text fill="#ffeed9" font-family="Inter,sans-serif" font-weight="700" x="0" y="2" font-size="23" text-anchor="middle">${label}</text>
  </g>`;
  // Offset ink passes. Keep them on separate pieces of paper so that lifting a
  // cartridge can move the cast silhouette independently of the moulding.
  const machineCast=`<svg class="cast-print machine-cast" aria-hidden="true" viewBox="0 0 460 590">
    <g filter="url(#pencil)">
      <path d="M19 72L47 21L404 12L424 15L449 57Q453 152 451 218L453 329L455 472Q456 554 386 576L362 582L243 580L140 583L49 581L29 573L12 546Z"/>
      <path class="cast-ink" d="M445 62Q445 192 453 254L451 369Q445 319 444 294L439 410Q436 489 415 530L428 519Q397 561 356 566L361 564L200 570L216 568L66 574L28 563L21 492L406 491L411 61Z
        M45 579Q103 583 219 581L113 585L61 583Z M456 371Q457 467 452 497L453 419Z M453 501Q442 567 365 580Q430 563 453 501"/>
      <path class="cast-hatch" d="M37 571L50 555M41 576L58 556 M48 577L61 562 M56 578L72 559 M64 576L75 563 M77 574L84 565 M87 573L90 568
        M235 576L248 561 M243 577L261 558 M255 577L269 561 M263 578L278 560 M279 574L288 564 M308 580L318 569 M321 577L328 569
        M441 499L449 487 M430 526L446 508 M415 548L444 514 M408 563L436 528 M394 570L417 542 M380 575L394 559
        M440 270L450 258 M440 279L450 268 M438 291L449 278 M440 302L451 288 M443 310L451 300 M444 348L450 340"/>
      <path class="cast-scratch" d="M457 94L459 214 M460 174L460 194 M459 427L460 469 M453 523Q442 548 422 562 M406 573L387 582
        M367 585L283 586 M184 587L102 588 M136 590L74 588 M49 586L35 581"/>
    </g>
  </svg>`;
  const cartCast=i=>`<svg class="cast-print cart-cast" aria-hidden="true" viewBox="0 0 240 204">
    <g filter="url(#pencil)">
      <path d="M6 17L12 5L204 6L230 30L236 49L238 123L236 183L227 199L219 201Q124 203 88 201L15 202L4 193Z"/>
      <path class="cast-ink" d="M9 191L7 96L225 39L231 154L228 143L227 179L221 190L183 194L196 191L79 196L87 193L28 198Z
        M215 203L108 201L207 200L224 198Z M237 171Q240 125 236 87L236 151Z"/>
      <path class="cast-hatch" transform="translate(${i*17%68} 0)" d="M18 199L28 187 M26 200L39 185 M34 201L44 189 M43 199L51 189 M50 200L58 190 M63 198L68 192"/>
      <path class="cast-hatch" transform="translate(0 ${i*27%74})" d="M226 86L234 76 M226 94L237 82 M222 106L236 91 M227 110L235 101"/>
      <path class="cast-hatch" d="M181 199L187 192 M188 201L200 187 M197 200L207 189 M205 201L216 188 M216 199L228 185"/>
      <path class="cast-scratch" d="M238 47L242 85 M241 127L240 164 M235 192L227 202L201 205 M121 206L60 205 M75 207L40 206"/>
    </g>
  </svg>`;
  const machine=()=>machineCast+`<svg class="machine-body" viewBox="0 0 460 590" aria-hidden="true" stroke-linejoin="round">
    <path fill="#756f81" stroke="#242e50" stroke-width="4" d="M10 62L33 21Q41 7 58 7L393 7L424 15L450 58L455 473Q453 550 388 576L363 582H49L28 573L11 548Z"/>
    <path fill="#565775" d="M11 499L447 460L446 516L416 559Q392 575 358 580L49 580L24 568Z"/>
    <path fill="#a5a2aa" d="M31 23L39 15L414 13L440 46L449 73L453 482L440 485Z"/>
    <path fill="#ddd6c5" stroke="#46465c" stroke-width="2.5" d="M12 58L33 19Q39 8 59 7L401 7L419 13L444 50L448 66Z"/>
    <path fill="#fff4d6" d="M14 55L34 18L45 11H396L46 16L34 48Z"/>
    <path fill="#a5a2a1" d="M397 9L418 15L444 57H385L397 47L411 40Z"/>
    <path fill="#676678" d="M26 37L30 32H416L432 37L399 36L36 36L14 61Z"/>
    <path fill="#fff5de" d="M84 39L92 19H361L372 41L366 45H87Z"/>
    <path class="socket-line" fill="#3c4658" stroke="#3b3d51" stroke-width="2" d="M87 38L96 17L358 17L370 39Z"/>
    <path fill="#17192d" d="M97 34L101 21H355L362 34Z"/>
    <path fill="#695843" d="M103 33L108 29L348 30L355 34Z"/>
    ${many(31,i=>`<path d="M${114+i*7.5} 30v3" stroke="#ecc16d" stroke-width="3.5"/>`)}
    <path d="M52 62L53 23L66 19L70 31L68 52Z" fill="#504960"/><path d="M56 25L63 23L65 37L56 39Z" fill="#c44e46"/>
    <path fill="#a2a0a7" stroke="#363751" stroke-width="3.8" d="M10 72L16 51L36 44L413 44Q442 44 444 72L446 473L441 508L425 531L399 553L365 563L35 563Q9 561 8 530Z"/>
    <path fill="#eae3cf" d="M13 70Q13 47 35 47L418 47L433 60L435 476L430 497L417 518L397 536L359 549L29 549L14 536Z"/>
    <path fill="#fbf1d8" d="M17 66L30 50L415 51L138 57L92 62L21 494L15 530Z"/>
    <path fill="#d9d3c4" d="M429 59L435 481Q429 535 367 547L194 548L175 540L308 533L375 506Z"/>
    <path fill="#fff6dc" d="M13 527L31 544L373 542L341 550L26 551L15 543Z"/>
    <path d="M10 87L442 87M54 48L52 87M401 47L403 86" fill="none" stroke="#908888" stroke-width="2.5"/>
    <path d="M14 90H438M53 52V82M405 52L406 84" fill="none" stroke="#fffbe7" stroke-width="2.5"/>
    <path d="M183 48L194 64H259L271 48" fill="#cdc7b9"/>
    <path d="M208 54L225 68L243 53" stroke="#d25744" stroke-width="4.5" fill="none"/>
    <path d="M213 67L225 76L237 67" stroke="#ce594a" stroke-width="2.8" fill="none"/>
    <circle cx="72" cy="68" r="6.8" fill="#524358"/><circle class="power-dot" cx="71" cy="67" r="4.8" fill="#fc5543"/>
    <text x="84" y="72" font-size="11.5" fill="#706b75" letter-spacing="1.1" font-weight="700" font-family="monospace">POWER</text>
    ${many(6,i=>`<path d="M${325+i*10} 58l-2 16 5 -1 2 -15" fill="#6e6b76"/>`)}
    <path d="M32 125L43 108L405 109Q421 107 421 128L420 318L406 342L383 353L46 353L32 343Z" fill="#fff4da"/>
    <path fill="#393d51" stroke="#242b46" stroke-width="4" d="M33 123Q33 104 51 104H399Q418 104 418 124L417 308L410 327L383 345L51 345Q33 345 33 329Z"/>
    <path fill="#515369" d="M37 122L50 107L397 107L414 124L405 122L49 117L38 325Z"/>
    <path d="M41 118L53 107L227 107L77 111L50 112Z" fill="#858593"/>
    <path fill="#1c223d" d="M54 134L64 121H385L398 130L398 303L386 321H62L53 314Z"/>
    <path fill="none" d="M56 289L57 313L64 320L383 320L397 302" stroke="#888793" stroke-width="1.8"/>
    <path d="M55 332H165M286 332H390" stroke="#a59fa4" stroke-width="1.7"/>
    <path d="M55 336L130 336M325 336L386 336" stroke="#ac5e70" stroke-width="1.5"/>
    <text x="225" y="336" text-anchor="middle" fill="#d9d4bd" font-family="monospace" font-size="10" letter-spacing="3">STEREO</text>
    <text x="40" y="382" fill="#37528d" font-family="Caveat" font-weight="700" font-size="38" transform="rotate(-4 40 382)">Celine</text>
    <text x="136" y="378" fill="#4a5990" font-family="Inter" font-style="italic" font-weight="700" font-size="16.5" letter-spacing="2.5">POCKET</text>
    <g transform="translate(109 452)">
      <circle r="64" fill="#d0cbbd" stroke="#fff2d9" stroke-width="3"/>
      <path d="M-13 -50H21V-12H55V22H19V56H-14V21H-48V-14H-13Z" fill="#837f85" stroke="#8b8991" stroke-width="11"/>
      <path stroke="#1a243f" stroke-width="5" fill="#1b2137" d="M-19 -55H17L18 -17H53L54 21L18 22L18 55H-18V20H-56V-18H-19Z"/>
      <path stroke="#252941" stroke-width="2" fill="#414458" d="M-18 -55L15 -55V-19L51 -19V14H15V50L-18 50V15H-55V-18H-18Z"/>
      <path fill="#797c88" d="M-17 -54L15 -54L8 -49L-12 -49L-17 -23Z M-53 -17L-15 -17L-47 -12L-53 9Z M16 -17L51 -17L45 -13L22 -14Z"/>
      <circle r="13" cx="-2" cy="-2" fill="#2d304a"/><path d="M-13 -4Q-4 -21 9 -9" fill="none" stroke="#191e38" stroke-width="2"/>
      ${many(4,i=>`<path d="M-10 -31L-2 -39L7 -31Z" transform="rotate(${90*i} -2 -2)" fill="#20243a"/>`)}
    </g>
    <path d="M269 443Q259 418 287 403L353 372Q398 365 402 403Q406 425 381 438L316 468Q284 476 269 443" fill="#c7c0b6" stroke="#fff4da" stroke-width="3"/>
    ${push(302,434,'B')}${push(370,402,'A')}
    <g transform="rotate(-23 225 493)">
      ${many(2,i=>`<g transform="translate(${165+i*64} 486)">
        <rect width="53" height="17" rx="9" fill="#fff4da"/><rect width="53" y="-3" height="17" rx="9" fill="#504e68"/>
        <rect x="1" y="-6" width="49" height="14" rx="8" fill="#83818a" stroke="#464862" stroke-width="1.8"/>
        <path d="M7 -4H42L13 -2Z" fill="#ddd6c7"/>
        <text x="26" y="28" text-anchor="middle" font-weight="700" font-family="monospace" font-size="11" fill="#485485" letter-spacing="1.4">${i?'START':'SELECT'}</text>
      </g>`)}
    </g>
    <g transform="translate(322 496) rotate(-26)">
      ${many(6,i=>`<path d="M${i*13} 0v40" stroke="#ffefd3" stroke-width="10" stroke-linecap="round"/><path d="M${i*13-1} -2v40" stroke="#424258" stroke-width="8" stroke-linecap="round"/><path d="M${i*13-1} 11v25" stroke="#928c91" stroke-width="5" stroke-linecap="round"/>`)}
    </g>
    ${screw(32,67,16)}${screw(424,66,-20)}${screw(32,530,55)}
    <path d="M18 186L22 130M417 101L426 114M424 125L433 138 M41 509l12 8M46 508l9 6M170 374L148 388M263 95L281 92" fill="none" stroke="#77748b" stroke-width="1.35" opacity=".65"/>
    <path d="M28 215L34 181L26 195M57 391l32 -4L63 392 M258 21L340 20 M141 539L247 543 M431 286L428 331" fill="#fff9dc"/>
  </svg>`;

  const shells={
    wonder:    ['#ece6d9','#a3a3ae','#fff7df','#cf5042',-1],
    court:     ['#6a6a7a','#363b56','#9b9bab','#bf583c',1],
    moderator: ['#b2c9bf','#728b90','#dee9cc','#288773',.5],
    magnets:   ['#d2c8bc','#8b8493','#fff3d1','#dc7460',-2],
    vere:      ['#aaa3c6','#635c82','#ddd3e5','#935c93',2],
    milk:      ['#d1d8de','#718399','#f6f5f1','#5386b2',-1.2],
    five:      ['#babbab','#737883','#e9dfbb','#b6974e',1],
    sushi:     ['#cabbb6','#857688','#fbe1cc','#d37154',-2],
    bitter:    ['#af6774','#5b3a5d','#ffb692','#bf3031',.7],
    evacuation:['#527478','#2a3a51','#aac4b8','#248479',1.4],
    zhuguang:  ['#daa374','#7b5161','#ffde98','#b45544',-.9]
  };
  const shell=(game,i,title)=>{
    const [paint,side,lit,dot,angle]=shells[game.id];
    const face=`<svg class="case-mould" aria-hidden="true" viewBox="0 0 240 204" stroke-linejoin="round">
    <path d="M5 14L11 5H204L232 30L237 49V182L228 198L220 201L14 202L4 194Z" fill="${side}" stroke="#242f50" stroke-width="4"/>
    <path d="M5 181L235 176V186L226 197L11 199Z" fill="#28365e" opacity=".5"/>
    <path d="M20 187H215L211 201H23Z" fill="#283048"/>
    ${many(22,j=>`<path d="M${31+j*8.3} 191v7" stroke="#e5b36d" stroke-width="4.3"/>`)}
    <path d="M4 13L11 4L203 4L231 31L230 177L221 190L9 190L3 183Z" fill="${paint}" stroke="#303754" stroke-width="3"/>
    <path d="M6 14L13 6L203 6L197 12L17 13L8 177Z" fill="${lit}"/>
    <path d="M203 5L230 32L227 181L220 188L9 188L17 183L220 180L222 34L202 32Z" fill="${side}"/>
    <path d="M208 8L229 30L208 28Z" fill="${lit}"/>
    <rect x="37" y="11" width="154" height="18" rx="8" fill="${lit}"/>
    <rect x="36" y="10" width="154" height="17" rx="9" fill="${side}"/>
    <path d="M45 12H183L188 15L40 16Z" fill="#202944" opacity=".43"/>
    <path d="M48 18H176L185 21L45 25Z" fill="${paint}"/>
    ${many(2,k=>many(8,j=>`<path d="M${k?209:7} ${43+j*9}h15" stroke="${lit}" stroke-width="5"/><path d="M${k?209:7} ${41+j*9}h15" stroke="${side}" stroke-width="4"/>`))}
    <path d="M27 38Q105 32 204 36L205 171H28Z" fill="${side}"/>
    <g transform="rotate(${angle} 116 102)">
      <path d="M31 41L201 39L203 165L30 166Z" fill="#fcf2d9" stroke="#66575b" stroke-width="1.3"/>
      <path d="M31 41H201L201 46L31 50Z" fill="${dot}"/>
      <path d="M33 52H198" stroke="${dot}" stroke-width="1.3"/>
      <path d="M29 166L45 166L30 154Z" fill="#d5c6ad"/>
      <path d="M33 60L36 84L31 103M196 54L200 68L198 80L196 62M201 127L201 156L193 159" fill="#d8c9ae"/>
      <path d="M38 128L196 126" fill="none" stroke="#b39a7c" stroke-width="1" stroke-dasharray="3 3"/>
    </g>
    <path d="M106 174H127L117 184Z" fill="${side}"/>
    <path d="M110 177L117 182L125 176" stroke="${lit}" stroke-width="1.2" fill="none"/>
    ${screw(17,164,i*23)}${screw(214,164,i*9)}
    <path d="M210 117l9 -5M211 123l5 -5M27 170L39 176M31 170L41 174" stroke="#273550" stroke-width="1.2" opacity=".4"/>
    </svg>`;
    return cartCast(i)+`<div class="cart-face" style="--skew:${angle}deg">${face}
      <div class="sticker">${window.labelInk(game.id)}<b class="cart-name" data-latin="${/^[A-Za-z]/.test(title)}" data-wide="${title.length>13}">${title}</b></div>
      <span class="cart-index">${String(i+1).padStart(2,'0')}</span>
    </div>`;
  };
  const pixels=[
   '...##........##...',
   '...#o#......#w#...',
   '...#oo######ww#...',
   '...#oowwwwwwww#...',
   '..#oowwwwwwggww#..',
   '..#wwwwwwwwwwww#..',
   '..#ww#wwwww#www#..',
   '..#ww#ww#ww#www#..',
   '..#ppwwwwwgwwpp#..',
   '...#wwwwwwwwww#...',
   '....##grrrrr##...#',
   '....#wwwwwwow#..#o#',
   '...#wwoowwwoww##oo#',
   '...#wwowwwwwwg#og#.',
   '...#wwggggwwwgg##..',
   '...############....'
  ];
  const colors={'#':'#171d3f',w:'#fff3cf',o:'#f3a954',r:'#f46355',p:'#fb9482',g:'#c4c7bd'};
  const cat=pixels.map((row,y)=>[...row].map((dot,x)=>dot==='.'?'':`<rect x="${x}" y="${y}" width="1" height="1" fill="${colors[dot]}"/>`).join('')).join('');
  function display(){
    return `<svg viewBox="0 0 330 185" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
    <defs><linearGradient id="midnight" x2="0" y2="1"><stop stop-color="#202353"/><stop stop-color="#464e9f" offset=".5"/><stop stop-color="#8483cb" offset=".86"/></linearGradient>
    <path id="cloud" d="M0 0v-6h8v-8h15v-6h10v-9h12v-7h23v6h9v10h15v7h11v7h17v6Z"/>
    <path id="glint" d="M-2 -9H2V-3H6V2H2V8H-2V2H-6V-3H-2Z"/></defs>
    <path fill="url(#midnight)" d="M0 0H330V185H0Z"/>
    ${many(30,i=>`<rect x="${(i*97+15)%322}" y="${(i*i*5+27*i+17)%120}" width="2.4" height="2.5" fill="#fff7cb" opacity="${.45+i%5/10}"/>`)}
    <g fill="#ffe68c" class="lcd-stars"><use href="#glint" x="77" y="68"/><use href="#glint" x="244" y="40"/><use href="#glint" x="298" y="92"/></g>
    <path d="M14 100H33V93H43V83H57V90H80V95H93V100H114V115H14Z" fill="#676bc3"/>
    <use href="#cloud" x="235" y="108" fill="#8e8bce"/>
    <use href="#cloud" x="-24" y="121" fill="#a6a0de"/>
    <use href="#cloud" x="204" y="139" fill="#b0a4df"/>
    <path d="M0 115H47V122H82V127H102V133H330V185H0Z" fill="#6466ae"/>
    <path d="M0 112H37V119H63V130H101V137H226V129H254V121H273V111H307V103H330V185H0Z" fill="#373f7f"/>
    <path d="M0 148H64V137H105V132H135V126H198V133H229V140H275V134H303V130H330V185H0Z" fill="#202751"/>
    <path d="M0 148H64V138H104V133H135V127H198V133H229V140H275" stroke="#a1a7e1" stroke-width="3" fill="none"/>
    <g class="lcd-kitty"><g transform="translate(102 20) scale(6.6)">${cat}</g></g>
    <path fill="#ffd96a" d="M210 63H221V52H230V63H242V73H234V85H222V79H211V72H205V64Z"/>
    </svg>`;
  }
  window.pocketArt={machine,shell,display};
})();

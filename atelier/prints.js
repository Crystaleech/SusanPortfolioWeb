// Flat colour plates for the project selector. All geometry is in an 800 × 660 space.
(() => {
  const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('');
  const path = (d,fill,extra='') => '<path fill="'+fill+'" d="'+d+'" '+extra+'/>';
  const line = (d,color,w=1,extra='') => path(d,'none','stroke="'+color+'" stroke-width="'+w+'" '+extra);
  const g = (transform,content,extra='') => '<g transform="'+transform+'" '+extra+'>'+content+'</g>';
  const circle = (x,y,r,fill,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+extra+'/>';
  const ring = (x,y,r,color,w=1,extra='') => circle(x,y,r,'none','stroke="'+color+'" stroke-width="'+w+'" '+extra);
  const quad = (x,y,w,h,r,fill,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" '+extra+'/>';
  const place = (x,y,rot,s,content,extra='') => g('translate('+x+' '+y+') rotate('+rot+') scale('+s+')',content,extra);
  const star = (x,y,s,color) => place(x,y,0,s,path('M0-24 Q2 -2 18 0 Q1 2 0 24 Q-1 2 -18 0 Q-2 -2 0 -24',color));
  const ink='#131e21', rice='#ffedc7', red='#dc412d', leaf='#92b49c', gold='#e0b673';
  const bloom=(x,y,s,r,c=rice)=>place(x,y,r,s,
    repeat(5,i=>g('rotate('+(72*i)+')',path('M-3 2 C-24 -7 -16 -24 -5 -20 Q2 -25 8 -19 C17 -10 7 -2 -3 2',c)))+
    circle(0,0,4.4,'#802219')+repeat(6,i=>g('rotate('+(60*i)+')',line('M0 0 -1 -9',ink,1.15)+circle(-1,-9,1.55,'#4b2821'))));
  const flowerSprig=path('M-297 31 Q-230 43 -183 22 L-149 17 Q-128 20 -102 2 L-58 -3 L-25 -30 L-45 -5 Q-56 4 -79 6 L-104 13 L-142 35 Q-166 29 -182 38 Q-210 60 -281 74 Z',ink)+
    path('M-193 35 Q-185 22 -152 -25 L-149 -46 L-146 -64 L-143 -48 L-116 -76 L-91 -80 L-114 -71 L-142 -37 L-144 -21 L-171 26 M-118 18 Q-51 42 -25 42 L8 29 L-21 48 L-51 49 L-15 75 L16 72 L-10 78 L8 93 L-20 78 L-55 57 L-127 28 Z',ink)+
    path('M-166 0 L-180 -35 L-203 -47 L-184 -34 L-172 4 M-56 -1 Q-55 -41 -91 -52 Q-68 -49 -64 -34 L-63 1 M-22 43 L-13 13 L-28 44 M-73 48 Q-62 76 -88 87 Q-54 80 -68 45',ink)+
    bloom(-141,-26,1.05,23)+bloom(-87,6,.84,44)+bloom(-35,42,.99,-12)+bloom(-195,36,.58,60)+bloom(-116,-73,.47,-15)+bloom(-78,76,.38,34)+bloom(-10,75,.52,6)+
    path('M-25 -28q11 -19 19 -11 q3 2 -3 8z M-171 5q-31 1 -34 -16 q19 -1 34 16 M-150 -44q-16 -5 -10 -26q13 4 10 26 M-41 37q-18 -24 -1 -28q8 9 1 28',ink)+
    path('M-70 -43q-17 -1 -15 -11 q13 -2 15 11 M-149 -54q-6 -19 7 -20 q6 9 -7 20M-63 85q-18 18 -21 4 Q-81 82 -63 85',rice);

  function parasol() {
    // Bamboo ribs radiate from a raised hub, with a lighter fold between each pair.
    const pt=i=>{
      const a=i*Math.PI/16;
      return [Math.round(284*Math.cos(a)),Math.round(159*Math.sin(a))].join(' ');
    };
    const rim='M'+repeat(32,i=>pt(i)+' ')+'Z';
    const colors=['#e34a31','#ec5635','#d83a26','#e7462e','#ce3425','#df422b'];
    const paper=path(rim,'#bc3525')+repeat(32,i=>{
      const lit=i<=7?'#ba2a20':i>22?'#ad2b21':colors[i%6];
      return path('M0 -115 L'+pt(i)+' '+pt(i+1)+'Z',lit)+
        path('M0 -115 L'+pt(i)+' '+pt(i+.43)+'Z','#ffad62','opacity=".17"')+
        line('M0 -115 L'+pt(i),'#5a221a',1.45,'opacity=".79"');
    });
    const frame=line(rim,'#371914',5)+g('translate(0 -6) scale(.973 .942)',line(rim,'#f2b975',2.3))+
        g('translate(0 -9) scale(.954 .92)',line(rim,'#8b221f',1.2))+
        repeat(32,i=>g('translate('+pt(i)+') rotate('+(i*11.25)+')',path('M-3 -2L6 -3L10 0L8 3L-4 3Z',ink)+line('M0 -1L6 -1',gold,1.6)));
    const hub=path('M-31 -116 Q0 -143 34 -113 L15 -107 L8 -96 L-9 -97 L-16 -110 Z',ink)+
        path('M-9 -113L-10 -163L-5 -175L7 -175L10 -164L9 -111Z','#141d1e')+
        line('M-6 -168L-4 -124',gold,3)+line('M-10 -133L10 -132M-10 -141L10 -140',gold,3)+
        g('translate(0 -117) scale(1 .46)',ring(0,0,24,'#edb373',3));
    const bamboo=path('M-10 90 L-7 331 L8 333 L11 90 Z','#b16a3c')+
      path('M2 119 L1 327 L7 326 L9 120Z','#4e2e21')+
      line('M-5 144L-4 302','#f2c487',2.1)+line('M-8 201L8 202M-8 205L8 206','#493126',3)+
      path('M-11 270 L11 270 L14 353 L6 359 L-10 357 L-14 350Z','#111d20','stroke="#dfa565" stroke-width="2"')+
      line('M-10 279L10 279 M-11 290L11 290 M-12 341L12 341 M-12 347 L12 347',gold,3);
    return g('translate(412 277) rotate(23)',bamboo+paper+
      '<clipPath id="paper-rim">'+path(rim,'white')+'</clipPath>'+
      '<g clip-path="url(#paper-rim)">'+flowerSprig+
      path('M250 -44Q233 31 195 63 Q214 42 214 20Q221 4 250 -44 M219 34 Q197 19 203 -16Q187 17 214 41 M214 42Q232 16 250 23Q232 44 214 42 M208 53Q225 44 237 52Q230 61 208 53 M215 23 Q182 -30 187 -40 Q198 -24 215 23 M185 71Q213 27 181 8 Q197 31 185 71',ink)+
      path('M-290 4 Q-272 164 54 148 Q119 142 191 107 Q70 168 -56 161 L-271 119 Z','#67201c','opacity=".35"')+
      '</g>'+frame+hub);
  }
  // A knotted cord with a carved jade ring.
  const pendant = line('M0 0 Q-7 22 1 40 Q14 23 2 0','#f2633f',2.7)+circle(1,32,7,gold)+
    ring(1,57,17,'#203531',16)+ring(1,57,17,leaf,12)+line('M-18 59 Q-17 39 0 37','#eee3b1',3)+
    path('M-2 34 L1 30 L4 35 L3 48 L-3 47Z M-4 69L3 69L6 95L-5 95Z',red)+circle(0,90,7,'#f4ca81')+
    path('M-5 94Q-3 133 -32 174 Q-17 172 -4 155 L-10 171 Q20 142 5 94Z','#a8211c')+
    path('M-2 95Q1 138 -29 171 Q-7 160 0 136 Q-2 154 -11 165 Q11 136 3 95Z','#f04d31')+
    line('M10 104 Q20 138 -6 163 M-6 100Q-9 142 -37 155',red,1.6);
  function wonder(){
    return circle(334,270,221,'#e8d4ae')+ring(334,270,232,'#ead5a3',1.1,'opacity=".68"')+
      path('M70 405 Q95 389 187 386 Q260 389 307 411 Q394 469 612 403 Q450 500 306 520 L130 485Z','#193437')+
      path('M4 405 Q100 353 252 400 Q304 419 330 411 Q226 405 197 414 C136 372 50 390 4 405M351 466 Q470 441 572 413 Q640 393 759 427 Q631 404 568 436 Q480 484 351 466','#2e4f4d')+
      line('M45 393 Q100 365 179 383 M551 411 Q655 379 729 411M586 177 Q694 156 773 206','#e4ca95',1.5)+
      path('M602 431Q655 395 741 440 Q660 418 602 431 M125 346 Q22 336 -8 374 Q55 345 125 346','#aeab88')+
      '<g class="print-drift">'+parasol()+
      '<g class="knot">'+place(608,440,3,.86,pendant)+'</g></g>'+
      '<g class="silk">'+
      path('M722 286 C732 393 591 439 472 481 C349 528 308 546 189 501 Q99 466 11 519 Q92 449 183 474 C343 524 344 502 468 470 C593 430 717 386 722 286',red)+
      path('M600 427 Q566 455 458 488 Q390 509 301 580 L334 540 L284 554 Q410 479 600 427','#9d2924')+
      path('M110 561 Q117 477 217 525 Q336 583 483 488 Q299 569 218 513 Q139 474 110 561','#dd3f2e')+
      line('M-32 538 C151 375 172 559 369 511 Q526 468 589 439','#fc8763',1.6)+
      line('M11 514Q103 471 206 519 Q282 544 348 526','#bd3828',2)+'</g>'+
      bloom(149,476,.47,45)+bloom(533,512,.32,-26)+
      path('M99 294q-16 -31 -39 -17q11 24 39 17 M191 101q25 5 37 24q-32 1 -37 -24 M666 510Q684 536 699 512Q690 505 666 510M183 561q-26 -8 -28 11Q171 574 183 561',red);
  }

  function court(){
    const black='#191820', glint='#423c43', ochre='#d29e52', shine='#f2d38b';
    const letter = quad(-138,-78,276,156,3,'#c1975c','stroke="#241820" stroke-width="6"')+
      path('M-132 -73 H132 V62 L82 75 H-131Z','#f0d4a0')+
      path('M-128 72 L-10 -14 L129 70 L-7 7Z','#ae7843')+
      path('M-135 -72 L-1 44 L136 -71 L131 -76 L-130 -76Z','#b37846')+
      path('M-135 -74L-4 32L136 -74Z','#f9e5b6')+
      line('M-111 -72L-4 17L106 -72M-120 61H117M-120 66H117','#c69154',2.2)+
      path('M-28 -3Q-30 -17 -11 -13Q8 -26 18 -11Q38 -1 27 18Q30 37 14 37Q-8 52 -22 36Q-37 31 -27 9Z','#9a201b')+
      circle(-1,12,23,'#bf3425')+ring(-1,12,19,'#762017',2)+
      path('M-17 11Q-3 -6 16 11 Q2 28 -17 11Z',shine)+circle(0,11,6,'#8a1916');
    const wing = path('M410 328 Q355 282 297 279 C234 273 188 313 125 266 Q193 288 243 244 Q137 265 66 194 Q166 230 217 186 Q130 184 51 109 Q140 145 228 128 Q156 116 96 47 Q202 97 327 95 Q259 65 242 17 Q332 81 415 94 Q466 111 490 191 Q508 292 565 312Z',black)+
      path('M115 116Q160 154 304 130Q238 153 196 168Q293 143 331 159Q257 160 191 192Q272 175 308 184Q224 197 221 216Q302 187 324 208Q284 214 238 247Q330 218 358 230L336 238Q385 237 420 277 Q395 207 370 179 Q399 188 421 224 Q399 167 367 143 Q405 156 436 190 Q424 145 400 127Q354 110 295 98L328 119Q260 105 203 94L249 122Z',glint)+
      path('M101 76 Q200 125 312 110L273 91Q348 111 392 117 Q304 120 275 138L296 122 Q189 131 101 76 M127 195 Q241 198 323 138Q242 181 127 195 M248 33 Q295 83 398 103L371 91Q288 70 248 33 M210 254Q284 205 359 212 Q286 191 210 254',ochre)+
      line('M55 112Q102 160 190 170 M65 194Q108 234 168 237M137 272 Q168 294 210 282 M343 109 Q470 122 460 239 M369 127 Q443 164 437 225',shine,1.6);
    return circle(411,281,240,ochre)+
       ring(411,281,249,shine,1)+ring(411,281,266,ochre,1,'opacity=".45"')+
       g('translate(411 281)',repeat(36,i=>g('rotate('+10*i+')',path('M0 -231L-4 -207 0 -183 4 -207Z',shine,'opacity=".65"'))))+
       path('M119 375Q182 420 325 389Q457 403 595 408L643 494L329 551L173 499Z','#963224')+
       path('M700 54 C638 201 580 169 501 293 L468 348 L480 378 Q571 317 596 271 L549 285 Q650 234 694 151 Q659 184 633 192Q691 137 700 54Z','#30242a')+
       '<g class="blackwing">'+wing+'</g>'+
       path('M376 285Q424 230 531 253Q556 198 616 218L647 243Q689 238 727 280 Q696 272 648 292 Q594 330 572 355 Q566 392 537 418L544 383L520 411L527 373Q463 411 362 404 L189 532 L205 495 L90 535 L137 486L35 537 L213 369Z',black)+
       path('M153 478L342 363L183 485L213 450L76 515L262 376L210 430L339 333Z',glint)+
       path('M370 327Q444 261 541 267Q520 283 502 286 L528 285 Q494 310 473 308 L501 312 Q450 345 393 347L412 329L326 375Z',glint)+
       path('M526 258Q567 213 606 231L633 246L594 241L612 249Q588 262 558 253L572 244Z',shine)+
       circle(596,251,9,'#b82b21')+circle(598,249,4,'#fbe8ad')+
       path('M638 250 Q680 246 713 274L650 263L627 269Z',ochre)+
       line('M109 491Q280 354 421 306 M218 444Q332 353 417 336M510 345Q493 372 412 388M451 400L459 432L441 453 M499 397L502 423L510 435',ochre,3)+
       line('M420 112Q500 172 525 227 M195 394Q306 317 399 304 M647 263L694 266',shine,1.5)+
       '<g class="missive">'+line('M652 280Q714 370 520 490L450 463Q705 381 652 280',red,5)+
       place(466,499,-14,1,letter)+'</g>'+
       path('M647 280C755 362 738 531 580 549 Q765 544 744 327 Q738 360 720 369 Q723 314 647 280M684 441 Q689 488 760 481 L731 470L766 456Q710 475 684 441','#d64128')+
       star(697,202,.7,shine)+star(236,575,.46,shine)+star(519,88,.36,shine);
  }
  function moderator(){
    const green='#99ebbb', coal='#101c22', mid='#357b6e', coral='#f6684f';
    const brackets=repeat(4,i=>g('translate('+(i%2?642:150)+' '+(i>1?507:143)+') scale('+(i%2?-1:1)+' '+(i>1?-1:1)+')',path('M0 0H45V6H6V45H0Z',green)));
    const eye=path('M182 326 C266 222 341 200 400 206 C482 200 537 229 611 312 Q536 259 455 237 Q557 281 606 342 Q516 432 400 434 Q271 433 182 326Z',green)+
      path('M183 304 Q271 161 419 186Q283 182 183 304 M239 409 Q318 485 463 454Q323 475 239 409 M603 345Q551 445 467 444Z',green)+
      '<g class="dial">'+circle(393,316,109,coal)+ring(393,316,94,mid,8,'stroke-dasharray="3 7"')+ring(393,316,79,green,2)+
      circle(393,316,54,coral)+circle(392,316,30,coal)+circle(363,292,14,rice)+circle(410,336,6,rice)+'</g>';
    const back=quad(116,136,562,422,60,'#294e47','stroke="#11191c" stroke-width="7"')+
      quad(129,110,555,416,55,'#768f76','stroke="#11191c" stroke-width="7"')+
      quad(104,119,567,421,51,'#bbc7a2','stroke="#11191c" stroke-width="6"')+
      quad(117,136,540,383,41,coal)+quad(131,148,510,352,32,'#183631')+
      line('M135 305V195Q138 151 186 152H441','#477f70',4)+
      line('M648 404V466Q636 515 592 511H291','#487063',3)+
      repeat(4,i=>circle(133+i%2*510,145+(i>1?367:0),5,coal));
    return path('M0 366 L785 152 L724 268 L800 253 L200 480 L42 502 L146 441Z','#1c483f')+
      line('M10 387L682 184M403 440 L743 339',mid,2)+
      g('rotate(-7 395 324)',back+g('translate(33 35) scale(.89)',brackets+eye)+
      repeat(38,i=>line('M145 '+(171+i*8.3)+'H629',coal,2.2,'opacity=".28"'))+
      line('M151 309H621',green,2.2,'class="sweep" opacity=".78"')+
      quad(300,521,170,12,5,coal)+quad(306,525,105,4,2,green)+
      circle(612,179,9,coral)+
      path('M149 177 L201 162 H352 Q178 175 149 214Z','#d9f9de','opacity=".31"'))+
      place(155,152,-13,1,path('M-65 -32 H78 L67 23 L-72 29Z',coral)+repeat(5,i=>path('M'+(-51+i*24)+' 14l21 -32 h10l-21 32Z',coal)))+
      place(596,473,-7,1.3,path('M-38 -66L-38 46L-12 24L7 67L30 55L11 14L49 13Z',rice,'stroke="#0c1b20" stroke-width="6"')+
      path('M-28 -45 V21L-12 8 L22 5Z',coral),'class="type-arrow"')+
      path('M574 90L540 58L522 68Z M569 70L556 24L577 28Z M583 80L599 45L617 57Z',coral);
  }
  function magnets(){
    const sun='#ffcf76', rose='#ee695b', mint='#81cee1', deep='#1b3151';
    const magnet=(base,low,bright,mirror=1)=>path('M-113 -106V28 C-113 182 115 183 115 28L115 -106H44V24 Q0 104 -45 24V-106Z',low,'stroke="'+deep+'" stroke-width="7"')+
      path('M-49 -104 L-47 9 Q-46 70 0 65 Q48 60 49 9V-104 H44V23 Q1 101 -42 23 L-43 -104Z','#183656')+
      path('M-114 -111 L-112 11 C-113 155 106 157 111 19 L110 -111 L45 -111 L45 10 Q42 57 0 58 Q-49 50 -46 11 L-45 -111Z',base,'stroke="'+deep+'" stroke-width="7"')+
      path('M-106 -30 Q-116 92 -11 113 Q-99 78 -99 -33Z M50 -30Q63 -21 61 5Q53 51 39 56 Q56 32 50 -30Z',bright)+
      path('M-111 -111 L-46 -112 L-47 -43L-111 -43Z M46 -111 L110 -111 L111 -43L45 -42Z','#fff0bd','stroke="'+deep+'" stroke-width="6"')+
      path('M-109 -100H-49V-88L-108 -82Z M49 -102H107V-93L49 -86Z','#fffce7')+
      g('scale('+mirror+' 1)',line('M-93 -77 H-64 M-78 -63V-91 M64 -77H92',deep,7));
    const field=repeat(3,i=>g('translate(392 327) rotate(-19) scale('+(1-i*.087)+')',line('M-311 23C-380 -136 -115 -248 101 -196 S377 -17 291 77 C169 240 -205 209 -295 70','#b5ddc9',2.5,'opacity="'+(.8-i*.25)+'"')));
    return circle(380,327,228,'#366378')+field+
       path('M577 119 Q690 145 680 247 Q713 133 577 119M137 531Q21 435 109 340 Q14 407 137 531','#b4dfd6')+
       '<g class="pull-red">'+place(228,387,67,1.05,magnet(rose,'#b63945','#ffa384'))+'</g>'+
       '<g class="pull-blue">'+place(558,266,-112,1.05,magnet(mint,'#3789ae','#e2fff3',-1))+'</g>'+
       '<g class="beat">'+place(389,324,-13,.94,
        path('M0 49 C-112 -30 -29 -75 0 -34 C40 -81 96 -10 0 49Z',sun,'stroke="#182b49" stroke-width="6"')+
        path('M-33 -14 Q-26 -34 -13 -25 Q-26 -22 -33 -14','#fff8bd'))+'</g>'+
       star(135,209,1.05,sun)+star(184,185,.45,rice)+star(662,427,1.3,sun)+star(709,392,.5,rice)+
       path('M350 216L319 145L299 169L255 94L320 138L335 122Z M478 428L507 475L531 450L568 537L515 479L496 498Z',sun)+
       circle(230,138,8,rose)+circle(704,324,11,mint)+circle(97,281,7,rice)+circle(409,544,8,rose);
  }
  function vere(){
    const black='#1d1834', lavender='#ba9de5', purple='#8262be', pink='#ff8eae', glow='#91ddd8';
    const disk=path('M-198 -210H144L209 -151V203H-204Z',purple,'stroke="'+black+'" stroke-width="8"')+
       path('M-193 -209H135L197 -151V190H-193Z',lavender,'stroke="'+black+'" stroke-width="5"')+
       path('M-185 -199H-146L-186 142Z M121 -200H133L181 -147Z','#e0cced')+
       quad(-120,-208,238,154,11,black)+quad(-97,-206,212,138,7,glow)+
       path('M-92 -203H68L-19 -74H-92ZM-1 -74L86 -204L102 -205L17 -74Z','#cdf0df')+
       quad(45,-187,45,100,3,black)+quad(-147,-17,288,203,11,black)+quad(-139,-8,272,197,5,'#f7e4d3')+
       quad(-139,153,272,34,3,pink)+
       line('M-118 105H103M-118 123H38','#7b5f94',3)+
       quad(-184,143,19,24,3,black)+quad(158,143,19,24,3,black)+
       path('M-34 18H-3V31H11V18H42V32H56V62H43V74H27V86H12V98H-4V86H-18V74H-33V60H-47V31H-34Z',pink)+
       line('M-31 42L-18 42',rice,8)+circle(63,164,4,black)+circle(80,164,4,black)+circle(97,164,4,black);
    return g('translate(400 320) rotate(12)',quad(-220,-207,442,408,7,'#53366d','stroke="#9569c2" stroke-width="3"')+line('M-220 -161H222','#9569c2',4)+
      circle(191,-184,7,pink)+circle(170,-184,7,glow))+
      g('translate(414 314) rotate(-12)','<g class="disk">'+disk+'</g>')+
      path('M260 373H139V395H237V404H281V413H151V428H242Z M442 169 H689 V194 H576 V182 H434Z',black)+
      line('M552 184 H731 M34 458 H207 M100 381H258 M513 424H662',glow,5)+
      line('M337 333 H553 M611 163 H697 M85 388 H197 M453 579 H594',pink,7)+
      place(620,424,-8,1.3,path('M-47 -78H-29V-60H-11V-42H7V-24H25V-6H44V13H11V32H27V69H-8V50H-26V29H-47Z',glow,'stroke="'+black+'" stroke-width="8"')+
      path('M-39 -57V14H-24V-6H16Z',rice))+
      star(138,126,1.45,pink)+star(98,165,.52,rice)+star(698,306,1.11,glow)+star(196,525,.8,pink)+
      quad(174,172,19,19,0,glow)+quad(154,186,9,9,0,glow)+quad(630,104,20,20,0,pink)+quad(606,90,13,13,0,pink);
  }

  // Small two-ink emblems stay readable at chapter-tab sizes.
  const icons={
    wonder:g('rotate(25 50 51)',
      path('M46 13H53V91L46 92Z',gold)+
      path('M4 57Q12 26 50 20Q85 27 96 57Q50 70 4 57Z','#de4935')+
      line('M17 56Q26 31 50 20 Q72 30 84 57 M36 58L50 20L65 59M50 20V58','#711f1a',2)+
      line('M4 54 Q50 65 96 54',rice,2)+bloom(29,46,.42,20)),
    court:place(51,53,-13,.29,path('M-143 -82H143V82H-143Z',gold)+
      path('M-134 -77H134L0 33Z',rice)+line('M-140 -72L0 38L140 -72M-140 77L-31 17M140 77L31 17','#763529',8)+circle(0,15,37,red)+
      path('M-28 15Q0 -10 28 15Q0 39 -28 15Z',rice)+circle(0,15,10,'#5e251e'))+star(69,18,.44,rice),
    moderator:quad(8,20,84,62,10,'#1d4140','stroke="#88c6a7" stroke-width="4"')+
      path('M15 51 Q51 9 85 51 Q52 90 15 51Z','#b6e7c5')+circle(50,51,16,ink)+circle(50,51,8,'#fa6852')+circle(86,24,5,'#fd7961'),
    magnets:g('rotate(29 50 50)',path('M14 36H36V56A14 14 0 0 0 64 56V36H86V56A36 36 0 0 1 14 56Z','#f47165')+
      path('M50 70A14 14 0 0 0 64 56V36H86V56A36 36 0 0 1 50 92Z','#82c8de')+path('M14 15H36V34H14ZM64 15H86V34H64Z',rice)),
    vere:g('rotate(-12 50 50)',path('M14 12H72L86 26V86H14Z','#b298e8')+path('M28 12H69V39H28ZM24 49H75V82H24Z',ink)+path('M39 12H67V36H39Z','#89d7cb')+path('M37 63 Q37 52 49 60 Q62 52 62 63L50 76Z','#f28eb6')),
    milk:g('rotate(13 50 50)',path('M23 92V32L35 12H74L83 32V92Z','#ffedc8')+path('M23 33H82L74 13H35ZM23 78H82V92H23Z','#e78160')+path('M62 32H83V92H62Z','#91b6c9')+path('M44 39Q64 70 43 70Q23 70 44 39Z','#5686bf')),
    five:repeat(5,i=>g('translate(50 50) rotate('+(72*i)+')',path('M0 -43Q25 -28 0 -10Q-25 -28 0 -43',['#de5b49','#d7b16a','#8aac96','#75aaca','#ecddc7'][i]))),
    bitter:place(47,47,-26,1,
      path('M-40 -9C-36 -37 35 -37 40 -9L40 9H18L13 -8Q0 -13 -14 -8L-18 9H-40Z','#ff594a')+
      line('M-38 -1H-16M18 -1H39','#902138',3)+line('M-31 -14Q-19 -22 2 -22','#ffce9b',2)+
      line('M31 9C31 30 53 28 48 10C43 -2 36 32 23 32','#ff997d',3)+
      place(-4,27,46,1,quad(-21,-10,42,20,10,rice)+path('M0 -10H-11A10 10 0 0 0 -11 10H0Z','#e35149'))),
    evacuation:place(50,50,9,1,
      path('M-26 -15V-45H-20V-15M-14 -25H1V-15H-14Z','#faf4cf')+
      quad(-31,-19,62,58,4,'#7ac6aa')+quad(-25,-13,50,24,3,'#182e33')+
      line('M-20 0H-11L-8 -6L0 6L6 -2L9 0H20',rice,3)+
      line('M-23 20H2M-23 28H2','#172e3e',4)+quad(9,17,14,14,7,'#ec6249')+
      line('M-39 -20Q-50 -9 -40 3M34 -30Q48 -20 40 -4',rice,3)),
    sushi:place(50,50,-17,1,quad(-36,-17,76,45,21,rice)+path('M-45 2Q-38 -37 2 -29 Q41 -31 46 -4 Q3 -8 -45 2Z','#f77b65')+line('M-32 -1L-17 -22 M32 -8L21 -25','#f6bf93',3)+path('M-9 -30L9 -29 L13 28H-7Z','#253e39'))
  };
  const plates = {wonder,court,moderator,magnets,vere};
  window.projectArt = {
    plate: id=>'<svg viewBox="0 0 800 660" fill="none" class="plate" aria-hidden="true">'+plates[id]()+'</svg>',
    mark: id=>'<svg viewBox="0 0 100 100" fill="none" class="insignia" aria-hidden="true">'+icons[id]+'</svg>'
  };
})();

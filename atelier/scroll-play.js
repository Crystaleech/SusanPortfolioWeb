/* Each spread has a single moving illustration. Leave text, reading order,
   chapter anchors and native scrolling alone. */
(() => {
  'use strict';
  const id=document.documentElement.dataset.edition;
  const $=s=>document.querySelector(s);
  const art={
    magnets:`
    <defs>
      <linearGradient id="sp-water" x2=".17" y2="1"><stop stop-color="#89d6d5"/><stop offset="1" stop-color="#477998"/></linearGradient>
      <linearGradient id="sp-hill" x2=".2" y2=".85"><stop stop-color="#a7b94a"/><stop offset="1" stop-color="#185961"/></linearGradient>
    </defs>
    <g filter="url(#sp-ink)">
      <path fill="#b9dddb" d="M46 196L135 132 152 134 228 63 274 119 293 114 372 181 406 152 484 201 412 254 99 231Z"/>
      <path fill="#fdfbe6" d="m166 122 63-62 43 58-25-21 3 14-27-28-8 15-1-10-12 17-6-5Z"/>
      <path fill="#8eb5bd" d="m167 130 61-26-16 12 17-5-13 18 17 3-33 4-66 4Z"/>
      <path fill="#73a99e" d="m42 197 88-23 34 10 56-30 68 32 39-21 22 5 40-27 95 57-105 39H91Z"/>
      <path fill="#457e78" d="M46 205Q93 223 217 194L265 202 332 178 369 192 485 199 406 245H96Z"/>
      <path fill="#b9ca53" d="M51 213L467 206 417 274 110 263Z"/>
      <path fill="url(#sp-water)" d="M310 211Q174 216 278 222T243 241Q185 250 319 264T212 371L118 279Q253 264 192 252T241 236Q319 225 258 226T310 211"/>
      <path fill="#f7f6ca" d="M170 265L250 257 218 265 246 267ZM243 289L313 284 274 291ZM196 311L300 302 235 311Z"/>
      <path fill="#13334b" d="M23 240L155 253 179 290 156 290 172 315 106 338 35 315ZM336 238L482 203 473 292 358 331 327 275 348 269Z"/>
      <path fill="url(#sp-hill)" d="M7 235L35 218 52 225 96 222 148 235 171 252 146 270 89 263 66 276 40 259ZM319 236L351 216 418 206 449 176 501 191 494 218 464 228 455 243 397 236 367 254Z"/>
      <path fill="#cfde58" d="M29 220L91 220 150 232 175 253 147 241 58 229ZM315 236L349 213 408 205 451 177 431 199 410 212 364 219Z"/>
      <path stroke="#223f57" stroke-width="3" d="m150 237 2-76m221 54-2-81"/>
      <path fill="#ec4a36" d="m150 162 51 12-51 12Z"/><path fill="#294c92" d="m370 134-46 16 46 9Z"/>
      <path fill="#f8cf65" d="M60 220l-9-9 14 4 4-10 2 14ZM87 222l-4-9 10 4 10-1-8 9ZM401 203l6-17 2 10 14-4-16 11Z"/>
      <path fill="#365777" d="M262 69q-9-11-22-9 16-7 23 3 2-10 16-14-11 9-17 20M96 142q-12-9-17-8 10-3 17 3 8-11 20-7-10 0-20 12"/>
    </g>
    <g class="sp-portal"><ellipse cx="410" cy="158" rx="45" ry="66" fill="#fffcc1" stroke="#efb735" stroke-width="5"/><ellipse cx="410" cy="158" rx="36" ry="59" stroke="#fff" fill="#ffe16a" stroke-width="4"/></g>
    <g class="sp-key" fill="#ffd452" stroke="#824128" stroke-width="3.4"><path fill-rule="evenodd" d="M291 76a18 18 0 1 1 10 5l-15 28-11-6 4-8-8-4 5-8 8 4ZM309 65a7 7 0 1 0-13-4 7 7 0 1 0 13 4Z"/></g>
    <path class="sp-arc" d="M84 178Q241 -23 403 160" stroke="#ffffff" stroke-width="4.5" stroke-dasharray="6 10" fill="none"/>
    <image class="sp-red" width="98" height="98" href="atelier/paint6/pole-left.svg"/>
    <image class="sp-blue" width="98" height="98" href="atelier/paint6/pole-right.svg"/>
    <path class="sp-force" d="M232 176L260 134 257 163 274 160 244 207 247 176Z" fill="#ffdf49" stroke="#ad542b" stroke-width="3"/>
    `,
    sushi:`
    <defs><linearGradient id="sp-belly" x2="0" y2="1"><stop stop-color="#ffab66"/><stop offset=".5" stop-color="#f26743"/><stop offset="1" stop-color="#ac2b33"/></linearGradient></defs>
    <g filter="url(#sp-ink)">
      <g class="sp-board">
        <path fill="#b15a36" d="M29 165L380 110 499 237 494 263 133 330 29 188Z"/>
        <path fill="#edac64" stroke="#80403b" stroke-width="3" d="M24 161L391 110 498 239 134 306Z"/>
        <path fill="#fed99a" d="M31 162L390 111 441 178 399 153 348 168 82 224Z"/>
        <path stroke="#b26240" fill="none" stroke-width="2" d="M50 183Q155 159 240 159L381 145M110 261Q173 237 284 238L405 213M147 287L472 228M154 313L478 251"/>
      </g>
      <g class="sp-dish">
        <ellipse cx="257" cy="251" rx="190" ry="69" fill="#5c2634"/>
        <ellipse cx="257" cy="233" rx="201" ry="73" fill="#be4330" stroke="#472033" stroke-width="4"/>
        <ellipse cx="257" cy="229" rx="184" ry="64" fill="#24394a" stroke="#fc9d50" stroke-width="3"/>
        <path fill="#487778" d="M94 226Q123 166 353 184L236 184 171 196ZM261 289Q414 268 422 240L363 271Z"/>
        <path fill="#5f9936" d="M277 244L308 181 336 155 341 126 359 138 407 102 404 157 419 168 357 215 341 216Z"/>
        <path stroke="#d3cb57" d="M310 215L404 108M371 146L367 123M355 163L396 163M335 187L359 188" stroke-width="3"/>
      </g>
      <g class="sp-rice">
        <path d="M162 229Q158 179 246 183T339 219Q344 253 316 261L197 268Q165 264 162 229" fill="#fff8da" stroke="#73373b" stroke-width="4"/>
        <path fill="#dcb3a2" d="M162 225L276 241 315 213 340 221 335 246 321 255 307 247 308 257 287 260 293 247 272 258 270 249 236 253 224 242 214 249 191 240 186 249 171 246Z"/>
        <path d="M190 246l7 5m18-2 9 7m38-12 7-4m28 14 7-5m12-11 9-9" stroke="#fff9c6" stroke-width="6"/>
      </g>
      <g class="sp-fillet">
        <path fill="url(#sp-belly)" stroke="#773031" stroke-width="4" d="M150 194Q162 158 215 147L315 133 410 163Q419 191 403 221L194 249 139 225Z"/>
        <path fill="#ffe6a1" d="M187 156L214 149 264 182 255 241 243 243 248 186ZM242 144L256 141 313 178 303 234 292 236 297 180ZM296 139L318 136 365 171 359 227 345 229 353 172Z"/>
      </g>
      <g class="sp-slice">
        <path fill="url(#sp-belly)" d="M128 245Q146 153 231 149C313 137 345 189 368 222Q362 238 316 228C258 218 197 222 157 248Z" stroke="#6b2735" stroke-width="4"/>
        <path fill="#ffdc89" d="M137 228Q184 156 219 153L197 156Q158 169 137 228M166 231Q198 167 248 150L262 152Q201 181 179 227ZM214 219Q242 169 284 157L295 162Q258 182 230 219ZM269 217Q303 178 321 179L329 190 304 204 281 218ZM329 221L345 206 351 214 339 222Z"/>
        <path fill="#ffbd73" d="M172 176Q237 120 324 173Q268 152 172 176"/>
      </g>
      <g class="sp-knife">
        <path d="M87 212L251 72 301 132Q141 233 87 212Z" fill="#94acbc" stroke-width="4" stroke="#4f3947"/>
        <path fill="#fff4d9" d="M96 211Q208 188 292 116L300 131Q166 222 96 211M161 151L181 133 225 159 208 173Z"/>
        <path fill="#284459" d="M113 194L255 71 261 79Z"/>
        <path d="M253 76L398 7 423 45 288 126Z" fill="#512537" stroke="#302343" stroke-width="4"/>
        <path fill="#e7653d" d="M259 80L398 11 404 21 276 91Z"/>
        <path fill="#f7bf6c" d="M249 75L277 62 304 116 286 132Z"/>
        <circle cx="320" cy="69" r="6" fill="#ffc770"/><circle cx="380" cy="39" r="5" fill="#ffc770"/>
      </g>
    </g>`,
    milk:`
    <defs><linearGradient id="sp-pool" x2=".25" y2="1"><stop stop-color="#7fe5e2"/><stop offset=".5" stop-color="#2aa6d0"/><stop offset="1" stop-color="#174280"/></linearGradient></defs>
    <g filter="url(#sp-ink)">
      <path fill="url(#sp-pool)" d="M14 245L152 195 252 211 462 172 494 234 459 262 482 273 347 325 215 315 112 344 19 289 75 280Z"/>
      <path fill="#fcf8d9" d="M22 244L136 213 75 238ZM260 311L454 251 427 270ZM66 264L136 250 145 254ZM97 309l105-26-38 18Z"/>
      <g class="sp-gun" stroke="#193a63" stroke-width="4" stroke-linejoin="round">
        <path fill="#235399" d="M330 194L400 183 455 266 408 278 359 215 335 222Z"/>
        <path fill="#ff7236" d="M395 273L456 252 465 269 402 289Z"/>
        <path fill="#fff8cf" d="M205 180L368 136 408 138 431 174 413 204 329 213 303 241 211 239Z"/>
        <path fill="#258fcb" d="M201 186L384 139 408 148 395 183 252 215 204 213Z"/>
        <path fill="#ef682b" d="M228 214L275 197 300 231 251 243Z"/>
        <path fill="#fff7df" d="M317 121L354 109 378 146 323 160Z"/>
        <g class="sp-tank">
          <path fill="#b8e7ee" d="M271 102L383 81Q402 81 411 112L407 143 269 166Q247 146 258 117Z"/>
          <path fill="#fffdf1" stroke="none" d="M259 130Q284 144 315 126T375 117L404 113 403 140 272 161Z"/>
          <path fill="#f08127" d="M397 86L421 82 431 122 409 128Z"/>
          <path fill="#153567" stroke="none" d="M271 112Q271 99 287 109T301 125L284 140ZM327 121Q344 101 359 115T349 140Z"/>
        </g>
        <circle cx="336" cy="181" r="23" fill="#ff7b32"/>
        <path fill="#fff7db" d="M335 162Q309 196 337 196T335 162Z" stroke-width="2.4"/>
        <path fill="#f67e29" d="M218 174L184 180 196 248 241 239 241 201Z"/>
        <ellipse cx="189" cy="215" rx="27" ry="35" fill="#f99e38"/>
        <ellipse cx="189" cy="215" rx="17" ry="23" fill="#1c5786"/>
        <path stroke="#ffdb74" d="M203 183L211 199 216 226M238 204L258 233M259 199L277 230" fill="none"/>
      </g>
      <path class="sp-jet" fill="#fffdf3" d="M186 219Q76 161 44 243L40 225 2 243 22 214 3 190 44 203Q92 141 185 211Z"/>
      <g class="sp-stun" fill="#ffad2d" stroke="#153567" stroke-width="3">
        <path d="M80 70L99 86 125 74 115 102 139 116 107 122 92 145 86 118 55 109 82 96Z"/>
        <path d="M24 133L44 138 56 121 56 146 71 159 46 158 34 173 34 151Z"/>
        <path d="M38 118Q-3 82 74 92M131 98Q168 120 94 128" fill="none"/>
      </g>
    </g>`
  };

  const program={
    magnets:{root:'.grid-container',steps:['#gameplay','.mechanic','.mechanic + .mechanic','.mechanic + .mechanic + .mechanic'],states:[1,2,3,4],end:'#media'},
    milk:{root:'main',steps:['#prototype','#iteration-1'],states:[0,1,3],end:'main > section:last-child'},
    sushi:{root:'.notebook',steps:['#manual','#workflow'],states:[0,1,2],end:'#reflection'}
  }[id];
  if(!program || !$(program.root))return;
  const root=$(program.root),chapters=program.steps.map($),ending=$(program.end);
  const make=cls=>Object.assign(document.createElement('div'),{className:cls});
  const spread=make('sp-acts'), prose=make('sp-prose'), stage=make('sp-stage');
  stage.setAttribute('aria-hidden','true');
  stage.innerHTML=`<svg viewBox="0 0 512 385" fill="none" stroke-linejoin="round">
     <defs><filter id="sp-ink" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency=".075" numOctaves="3" seed="17" result="fibres"/>
      <feDisplacementMap in="SourceGraphic" in2="fibres" scale="3.5" xChannelSelector="R" yChannelSelector="G"/>
     </filter></defs>${art[id]}</svg>`;
  if(chapters.some(n=>!n)||!ending)return;
  chapters[0].before(spread);
  spread.append(stage,prose);
  prose.append(...chapters);
  root.classList.add('sp-roll');
  ending.classList.add('sp-end');
  // These are interludes within the existing document. The scenes keep their own
  // anchors, and no extra copy is needed for the different language versions.
  const cues=[...chapters];
  if(id==='magnets'){
    const quote=$('.narrative-quote'),pass=make('sp-postcard');
    spread.before(pass);
    pass.append(quote);
    window.MagnetDusk?.(pass);
    const diagram=$('.mechanic svg');
    // The hand-drawn poles push outward. The original title and description stay intact.
    diagram.querySelectorAll('rect,path').forEach(node=>node.remove());
    diagram.insertAdjacentHTML('beforeend',`
      <g class="sp-pair">
        <image x="102" y="22" width="76" height="76" href="atelier/paint6/pole-left.svg"/>
        <path fill="#fb8364" d="M116 62Q80 59 34 66L50 75Q29 72 13 63Q31 60 49 47L33 60Q83 55 116 62Z"/>
      </g><g class="sp-pair">
        <image x="182" y="22" width="76" height="76" href="atelier/paint6/pole-right.svg"/>
        <path fill="#76caf3" d="M244 62Q280 59 326 66L310 75Q331 72 347 63Q329 60 311 47L327 60Q277 55 244 62Z"/>
      </g>`);
  }
  if(id==='sushi'){
    const alcove=make('sp-alcove');
    const scoring=$('#scoring');
    scoring.before(alcove);
    alcove.append(scoring);
    const charm=make('sp-charm');
    charm.setAttribute('aria-hidden','true');
    charm.innerHTML=`<svg viewBox="0 0 440 334">
      <defs>
        <linearGradient id="sp-sunset" x2=".3" y2="1"><stop stop-color="#ffd088"/><stop offset=".65" stop-color="#f8774a"/><stop offset="1" stop-color="#ab4542"/></linearGradient>
        <linearGradient id="sp-reflect" x2=".15" y2=".95"><stop stop-color="#8fc4cf" stop-opacity=".64"/><stop offset=".7" stop-color="#e99b84" stop-opacity=".15"/><stop offset="1" stop-color="#ef7d50"/></linearGradient>
      </defs>
      <g filter="url(#sp-ink)">
        <circle cx="182" cy="171" r="96" fill="url(#sp-sunset)"/>
        <path d="M69 203L111 190L147 198L201 163L226 179L280 158L331 184L303 255L169 278L87 257Z" fill="#c25d53"/>
        <path d="M68 209L145 204L219 189L236 193L268 177L322 184V272H76Z" fill="#8b414b"/>
        <path d="M47 223L146 210L231 223L288 191L353 212L324 276L257 272L87 286Z" fill="#48273a"/>
        <path d="M33 225L185 217L141 224L196 227L144 229L156 234L75 246L122 247L103 259L203 253L121 269L194 274L117 279L255 282L146 298L2 287Z" fill="#321e31"/>
        <path d="M35 238L204 224L179 230L252 227L307 207L326 219L431 211L414 275L292 302L119 284L157 278L122 272L240 260L135 264L206 249L106 253L122 246L85 246L130 237Z" fill="#291b2a"/>
        <path d="M76 218L193 213L169 218ZM124 234L188 224L167 232ZM121 238L155 235L134 240ZM115 245L140 243L124 248ZM29 149L142 144L116 150ZM79 106L142 100L131 106Z" fill="#ffc986"/>
        <path d="M44 53L326 24L393 32L370 43L40 58Z" fill="#703740"/>
        <path d="M68 57L332 35L299 41L233 45L176 53Z" fill="#ef9952"/>
        <g class="sp-glass">
          <path d="M226 41V105" stroke="#52223c" stroke-width="3"/>
          <path d="M226 71V101" stroke="#ffc26b" stroke-width="1.5"/>
          <circle cx="226" cy="45" r="6" fill="#d04d3a"/>
          <circle cx="226" cy="102" r="6" fill="#b94338"/>
          <path fill="url(#sp-reflect)" stroke="#66354d" stroke-width="3" d="M168 175Q162 100 226 103Q284 99 283 173Q231 194 168 175Z"/>
          <path d="M174 159Q181 115 217 110M177 175Q216 186 270 175" fill="none" stroke-width="3" stroke="#fff7c6"/>
          <path fill="#fff4ba" d="M254 115Q279 127 276 156L261 131ZM185 137L196 124L191 145Z"/>
          <path fill="#c83327" d="M199 146Q213 124 246 141L260 129L258 154L243 145Q219 162 199 146Z"/>
          <circle cx="211" cy="143" r="3" fill="#41233f"/>
          <path d="M226 102V198" stroke="#612544" stroke-width="2"/>
          <circle cx="226" cy="181" r="7" fill="#962940"/>
          <g class="sp-paper">
            <path d="M207 198L243 191Q243 243 258 299L219 308Q204 257 207 198Z" stroke="#341e32" stroke-width="3" fill="#287887"/>
            <path d="M209 201L219 198L223 232L218 268L222 299Z" fill="#7ac0b4"/>
            <path d="M222 210L235 208M223 216L239 214M233 287L248 282M228 297L245 292" fill="none" stroke="#fff0ba" stroke-width="2.9"/>
          </g>
        </g>
      </g>
    </svg>`;
    $('#future').prepend(charm);
  }
  if(id==='milk'){
    cues.push($('#iteration-1 .card:last-child'));
    const third=$('#iteration-3');
    const wake=make('sp-wake');
    wake.setAttribute('aria-hidden','true');
    // Sweeping the hand from the fifth mark back to the first echoes the playtest
    // change. A second helical stroke carries the silhouette into the pool.
    wake.innerHTML=`<svg viewBox="0 0 488 424" aria-hidden="true">
      <defs>
        <linearGradient id="sp-enamel" x2=".24" y2="1"><stop stop-color="#9bdfe8"/><stop offset=".46" stop-color="#e8edd9"/><stop offset="1" stop-color="#52a8bc"/></linearGradient>
        <linearGradient id="sp-face" x2="0" y2="1"><stop stop-color="#3b84ab"/><stop offset="1" stop-color="#164471"/></linearGradient>
      </defs>
      <g filter="url(#sp-ink)">
        <path fill="#125772" d="M-8 312Q165 280 467 282L409 305L475 312L249 387L144 372L39 395L93 345L4 352L47 327Z"/>
        <path fill="#3b9eb1" d="M19 293L141 250L442 236L395 273L482 271L439 301L349 313L156 356L33 337L113 316Z"/>
        <path fill="#9edcd3" d="M82 302L286 260L175 288L272 286L142 315ZM369 286L431 277L376 296L302 303Z"/>
        <ellipse cx="239" cy="314" rx="116" ry="24" fill="#145283" transform="rotate(-8 239 314)"/>
        <g transform="rotate(-11 252 194)" stroke="#123458" stroke-width="5" stroke-linejoin="round">
          <path fill="#6dafc7" d="M228 77V38H264V79Z"/>
          <path fill="#f57232" d="M213 26L281 25L284 52L212 56ZM141 84L118 55L154 32L173 61Z"/>
          <path stroke-width="4" stroke="#ffda73" d="M219 32H269M130 54L147 42"/>
          <circle cx="247" cy="196" r="140" fill="#165486"/>
          <circle cx="252" cy="186" r="139" fill="url(#sp-enamel)"/>
          <circle cx="252" cy="186" r="118" fill="url(#sp-face)"/>
          <path fill="#255279" stroke="none" d="M136 164C163 62 264 49 325 96Q222 36 136 164Z"/>
          <path fill="#edf6d8" stroke="none" opacity=".14" d="M136 192L261 71L307 85L148 237ZM163 257L326 98L338 111L174 270Z"/>
          <path stroke="#ffbe59" fill="none" stroke-width="10" d="M252 86A100 100 0 0 1 311 105"/>
          <path fill="none" stroke="#ff8541" stroke-width="10" opacity=".54" d="M311 105A100 100 0 0 1 252 286"/>
          <path d="M252 83V104M312 102L300 120M351 152L330 159M351 220L330 213M312 270L300 252M252 290V269M192 270L204 252M153 220L174 213M153 152L174 159M192 102L204 120" fill="none" stroke="#ffefd1" stroke-width="5"/>
          <path class="sp-hand" d="M243 184L252 98L261 184L253 220Z" fill="#ff7b3b" stroke-width="3"/>
          <circle cx="252" cy="186" r="13" fill="#ffe3a6"/>
          <path fill="none" stroke-width="3" stroke="#fffbdc" d="M125 161Q132 99 199 68M240 55Q273 51 294 61"/>
        </g>
        <path fill="#71d1d8" d="M23 261Q42 240 89 281Q122 315 172 325Q305 347 403 260Q434 226 474 255Q450 249 429 276Q319 391 131 338L75 327L94 320Z"/>
        <path fill="#fff6d9" d="M15 254Q34 208 87 272Q166 358 336 302Q371 291 400 256Q443 187 479 245Q460 218 427 266Q368 335 237 337Q364 317 386 285C291 355 125 349 65 276Q34 243 15 254ZM31 209Q-7 184 20 181Q39 181 31 209M432 212Q443 167 460 191Q466 204 432 212M411 340Q440 308 459 318Q443 337 411 340ZM122 371L222 349L162 367Z"/>
        <g class="sp-daze" fill="#ffb948" stroke="#173759" stroke-width="4">
           <path d="M363 42L390 60L419 36L414 74L443 91L405 95L390 125L379 93L344 83L369 68Z"/>
           <path d="M52 114L74 119L87 98L92 120L114 131L89 139L83 167L70 144L46 144L62 129Z"/>
        </g>
      </g>
    </svg>`;
    third.append(wake);

  }
  const sky=make('sp-sky');
  sky.setAttribute('aria-hidden','true');
  ending.after(sky);

  // Two banks of the river, the red lacquer line of a sushi tray, or the
  // current in the pool. Knots are computed against the real translated copy.
  const route=make('sp-route');
  route.setAttribute('aria-hidden','true');
  root.prepend(route);
  const dot=(n,t)=>n.getBoundingClientRect().top-root.getBoundingClientRect().top+n.offsetHeight*t;
  const compact=matchMedia('(max-width:820px), (max-height:470px)');
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  function routeArt(){
    const w=root.clientWidth,h=root.offsetHeight;
    if(!w||!h)return;
    const ox=root.getBoundingClientRect().left;
    const width=innerWidth;
    const mid=dot(spread,0),end=dot(spread,1);
    const left=id!=='magnets';
    const shore=left?-ox*.52:w+ox*.52;
    const inlet=id==='magnets' ? w*.58 : id==='sushi' ? w*.82 : w*.18;
    const lead=$('.ed-lead');
    const join=lead?dot(lead,0):0;
    route.style.top=join+'px';
    const marks=[[join,inlet,w*.084],[join+Math.min((mid-join)*.32,118),shore,ox*.26],
      [mid,shore,ox*.21],...chapters.map((n,i)=>[dot(n,.43),compact.matches?shore:left?w*(id==='milk' ? .18+i%2*.07 : .14+i%2*.16):w*(.7+i%2*.1),compact.matches ? ox*.17 : w*(i%2 ? .12 : .055)]),
      [end,shore,ox*.24],[end+(h-end)*.4,shore+(left?-1:1)*ox*.05,ox*.24],
      [dot(sky,.1),shore,ox*.16],[h,w*.51,0]];
    if(id==='magnets'){
      // Follow the reflected light through the gap in the near hills.
      // Use the measured postcard, since the quotation wraps differently on phones.
      const pass=$('.sp-postcard'), y=dot(pass,1), a=dot(pass,.71);
      const wide=!compact.matches, bend=Math.min(w*.18,195);
      marks.splice(2,1,[a,w*.49,w*.19],[y-16,w*.53,w*.074],
        [mid+Math.min(60,w*.04),wide?w*.68:w*.5,w*.048],
        [mid+Math.min(126,w*.10),wide?w*.77:w*.5-bend*.38,w*.036]);
      // An empty upstream margin lets the horizon disappear into the lake.
      route.style.setProperty('--cove-start',(dot(pass,.42)-join)+'px');
      route.style.setProperty('--cove-end',(a-join)+'px');
      route.style.setProperty('--stream-on',(dot(pass,.87)-join)+'px');
      route.style.setProperty('--stream-full',(y-join)+'px');
    }
    pathMarks=marks;
    function bank(k,reverse=false){
      const arr=reverse?[...marks].reverse():marks;
      let path='';
      for(let i=0;i<arr.length;i++){
        const [y,x,r]=arr[i];
        const X=x+r*k;
        if(!i)path=(reverse?'L':'M')+X+' '+y;
        else {
          const [u,v,s]=arr[i-1];
          path+='C'+(v+s*k)+' '+(u+(y-u)*.46)+' '+X+' '+(y-(y-u)*.46)+' '+X+' '+y;
        }
      }
      return path;
    }
    const river=`<svg viewBox="${-ox} ${join} ${width} ${h-join}" preserveAspectRatio="none"><path d="${bank(-1)+bank(1,true)}Z" fill="var(--flow)" opacity=".57"/><path d="${bank(-.71)+bank(-.45,true)}Z" fill="var(--sheet)" opacity=".64"/><path d="${bank(.78)}" stroke="var(--thread)" fill="none" opacity=".58" stroke-width="2"/><path d="${bank(-.97)}" stroke="var(--thread)" stroke-dasharray="22 7 4 5 8 25" opacity=".53" fill="none"/></svg>`;
    // The sushi counter is trimmed with curved, double gold lines. The
    // ropes floating in the pool alternate red and ivory buoys.
    if(id==='magnets'){
      // The river mouth narrows from reflected horizontal dashes into two
      // flowing painted edges. Keep brush marks registered to the same cubic.
      const ripples=[];
      for(let k=2;k<5;k++){
        const [y,x,r]=marks[k], [v,u,q]=marks[k+1];
        for(let i=1;i<=19;i++){
          const t=i/20, f=t*t*(3-2*t), width=r+(q-r)*f;
          const b=y+(v-y)*t*(1.38+t*(-1.14+.76*t));
          const a=x+(u-x)*f+width*.67*Math.sin(i*16+k);
          const s=Math.min(23,width*.38)*(.5+.46*Math.sin(i*12+k));
          ripples.push('<path d="M'+(a-s)+' '+b+'l'+s*2+' -1.3 -'+s*.8+' 1.8Z" fill="'+(i%5?'#9bdadd':'#ffcb88')+'" opacity=".55"/>')
        }
      }
      route.innerHTML=river.replace('</svg>',ripples.join('')+'</svg>');
    }
    else {
      const rails=id==='sushi'?
        `<path d="${bank(-.48)}" stroke="#bd5c37" opacity=".48" stroke-width="2"/>
        <path d="${bank(0)}" stroke="#ef9d54" opacity=".49" stroke-width="4"/>
        <path d="${bank(.71)}" stroke="#bd5c37" opacity=".3" stroke-width="1.5"/>`:
        `<path d="${bank(-1)+bank(1,true)}Z" fill="#95dbed" opacity=".39"/>
        <path d="${bank(-.63)}" stroke="#fffdf1" stroke-width="4"/>
        <path d="${bank(.48)}" stroke="#279db7" opacity=".52" stroke-width="1.7"/>
        <path d="${bank(.48)}" stroke="#f57936" stroke-linecap="round" opacity=".72" stroke-width="5" stroke-dasharray="12 66 12 212"/>`;
      route.innerHTML=`<svg viewBox="${-ox} ${join} ${width} ${h-join}" preserveAspectRatio="none" fill="none">${rails}</svg>`;
    }
  }
  // Travel with the existing hand-drawn river / pool lane / counter trim.
  // Only this small foreground object is repainted. In the action spread it
  // disappears behind the scene so that the props inherit the reader's focus.
  const pilot=make('sp-pilot');
  pilot.setAttribute('aria-hidden','true');
  const flight=make('sp-flight');
  root.append(flight);flight.append(pilot);
  const vehicle={
    magnets:'<path fill="#498e98" d="M-15 -11 0 -6 15 -11 0 15Z"/><path fill="#fdf6d7" d="M-15 -13 1 -7 15 -13 0 10Z"/><path fill="#d05b49" d="M0 10 1 -7 -4 -9Z"/>',
    milk:'<path fill="#fffcde" d="M0 -16Q-20 12 0 12Q20 12 0 -16"/><path fill="#8bc9e2" d="M-3 -4Q-8 7 5 7Q-11 14 -3 -4"/><circle fill="#bdeff2" cx="5" cy="-23" r="3"/>',
    sushi:'<path fill="#ffbb62" d="M0 -23Q1 -3 12 0Q1 2 0 21Q-1 3 -12 0Q-2 -2 0 -23"/><path fill="#fffbd0" d="M0 -11 3 0 0 10 -3 0Z"/>'
  };
  pilot.innerHTML='<svg viewBox="-32 -100 64 136"><defs><linearGradient id="sp-tail" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity="0"/><stop offset="1" stop-color="currentColor"/></linearGradient></defs><path fill="url(#sp-tail)" d="M0 -99L2 -10 -2 -10Z"/>'+vehicle[id]+'</svg>';
  let pathMarks=[],frame,timer,active=-1,queued=[],looping=false;
  const clamp=x=>Math.min(1,Math.max(0,x));
  function steer(){
    if(still.matches||!pathMarks.length)return;
    const y=innerHeight*.55-root.getBoundingClientRect().top;
    const start=pathMarks[1][0],finish=pathMarks.at(-2)[0];
    const opacity=clamp(Math.min(y-start,finish-y)/115);
    if(!opacity){pilot.style.opacity='0';return}
    let i=2;
    while(i<pathMarks.length-1&&pathMarks[i][0]<y)i++;
    const [a,ax,aw]=pathMarks[i-1],[b,bx,bw]=pathMarks[i];
    const u=clamp((y-a)/(b-a)),k=id==='milk'?-.63:id==='magnets'?.12:0;
    // Invert the bank's vertical cubic, whose two control points lie at .46/.54.
    let t=u;
    for(let j=0;j<3;j++)t-=(t*(1.38+t*(-1.14+.76*t))-u)/(1.38-2.28*t+2.28*t*t);
    const dx=bx-ax+(bw-aw)*k;
    const x=ax+aw*k+dx*t*t*(3-2*t);
    const aRad=Math.atan2(-6*t*(1-t)*dx,(b-a)*(1.38-2.28*t+2.28*t*t));
    const at=id==='magnets'?5:2;
    const inside=compact.matches?1:clamp(Math.max(pathMarks[at][0]-y,y-pathMarks[chapters.length+at+1][0])/110);
    const surface=id==='magnets'?1-clamp((y-pathMarks[1][0]-90)/150)*clamp((pathMarks[3][0]-y)/60):1;
    pilot.style.opacity=String(opacity*inside*surface);
    pilot.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+aRad+'rad)';
  }

  // Physical feedback belongs to the drawing, never to the scroll container.
  const prop=s=>stage.querySelector(s);
  const play=(el,frames,duration,delay=0,easing='cubic-bezier(.25,.68,.26,1)')=>{
    if(!still.matches&&el)el.animate(frames,{duration,delay,easing});
  };
  const pulse=(el,delay=0)=>play(el,[
    {transform:'scale(.7)',opacity:.22},{transform:'scale(1.17)',opacity:1},{transform:'scale(1)',opacity:1}
  ],580,delay);
  const emit=(svg,x,y,ink,n=7)=>{
    const group=document.createElementNS(svg.namespaceURI,'g');
    group.setAttribute('transform','translate('+x+' '+y+')');
    svg.append(group);
    for(let i=0;i<n;i++){
      const a=i*2*Math.PI/n+.5,r=46+15*(i%3);
      const speck=document.createElementNS(svg.namespaceURI,'path');
      speck.setAttribute('fill',i%2?ink:'#fff3be');
      speck.setAttribute('d',id==='milk'?'M-3 3 Q-6 -6 10 0 Q2 7 -3 3':'M-6 0L3 -3 21 0 3 2Z');
      group.append(speck);
      const angle='rotate('+a+'rad)';
      play(speck,[{opacity:0,transform:angle+' translateX(8px) scale(.25)'},{opacity:1,offset:.23},
        {opacity:0,transform:angle+' translateX('+r+'px) scale(.48)'}],430+i*29);
    }
    setTimeout(()=>group.remove(),890);
  };
  const soon=(fn,ms)=>queued.push(setTimeout(fn,ms));
  const cancel=()=>{for(const h of queued)clearTimeout(h);queued=[];looping=false};
  const nodeList=s=>[...document.querySelectorAll(s)];
  const lines=id==='sushi'?nodeList('#workflow li'):id==='milk'?nodeList('#iteration-1 .card'):chapters.slice(1);
  const poses=id==='sushi'?[0,1,3,2]:program.states;
  if(id==='milk')cues[1]=lines[2];
  function show(k,moving=true){
    const last=Number(stage.dataset.step);
    stage.dataset.step=k;
    if(!moving||still.matches||last===k)return;
    const canvas=prop('svg');
    if(id==='sushi'){
      for(const [i,line] of lines.entries())line.classList.toggle('sp-cut-now',k===poses[i+1]);
      if(k===1){
        play(prop('.sp-knife'),[{transform:'translate(14px,-34px) rotate(-6deg)'},{offset:.32,transform:'translate(32px,-52px) rotate(-2deg)'},{offset:.67,transform:'translate(-40px,46px) rotate(-15deg)'},{transform:'translate(-27px,44px) rotate(-13deg)'}],580,0,'linear');
        soon(()=>emit(canvas,187,205,'#ff9058'),330);
      }
      if(k===3)play(prop('.sp-slice'),[{transform:'translate(-69px,54px) scale(.83) rotate(-14deg)'},{transform:'translate(4px,-69px) rotate(6deg)'},{transform:'translate(0,0)'}],700);
      if(k===2){
        play(prop('.sp-dish'),[{transform:'translateX(98px) rotate(-7deg)'},{transform:'translateX(-6px)'},{transform:'none'}],650);
        soon(()=>emit(canvas,361,165,'#ffbc73',5),345);
      }
    }
    if(id==='milk'&&k){
      play(prop('.sp-gun'),[{transform:'none'},{transform:'translate(26px,-8px) rotate(10deg)',offset:.3},{transform:'translate(10px,-8px) rotate(6deg)'}],495);
      play(prop('.sp-jet'),[{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}],300);
      soon(()=>emit(canvas,42,215,'#8ce0ff',9),240);
      if(k===3)pulse(prop('.sp-stun'),240);
    }
    if(id==='magnets'){
      if(k===2){
        emit(canvas,254,167,'#eb773f');
        for(const [i,pair] of nodeList('.sp-pair').entries())play(pair,[{transform:'none'},{transform:'translateX('+(i?12:-12)+'px)'},{transform:'none'}],710);
      }
      if(k===3){
        play(prop('.sp-arc'),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],650);
        play(prop('.sp-red'),[{transform:'translate(71px,132px) rotate(7deg)'},{transform:'translate(128px,44px) rotate(-18deg)'},{transform:'translate(183px,22px) rotate(-23deg)'}],650);
        pulse(prop('.sp-key'),340);
      }
      if(k===4){
        pulse(prop('.sp-portal'),220);
        soon(()=>emit(canvas,410,142,'#ffae2d',9),410);
      }
    }
  }
  // Small screens play the whole illustrated sequence while the drawing is
  // still in view. A click, tap or keyboard activation also replays the sketch.
  function sequence(steps=poses){
    cancel();
    looping=true;
    steps.forEach((k,i)=>soon(()=>show(k),i*760));
    soon(()=>{looping=false},steps.length*760);
  }
  // A second visual rhyme in the later chapters. Hysteresis is provided
  // by rearming only after the entire illustration has gone off screen.
  function vignette(target,fn){
    const watch=new IntersectionObserver(entries=>{
      for(const row of entries){
        if(!row.isIntersecting){target.classList.remove('sp-arrived');continue}
        if(row.intersectionRatio>=.35&&!target.classList.contains('sp-arrived')){
          target.classList.add('sp-arrived');
          if(!still.matches)fn(target);
        }
      }
    },{threshold:[0,.35]});
    watch.observe(target);
  }
  if(id==='milk'){
    const dial=$('.sp-wake');
    const rewind=()=>{
      if(still.matches)return;
      play($('.sp-hand'),[{transform:'rotate(180deg)'},{transform:'rotate(29deg)',offset:.81},{transform:'rotate(36deg)'}],1220,0,'ease-in-out');
      play($('.sp-daze'),[{opacity:.3,transform:'rotate(-23deg)'},{opacity:1,transform:'rotate(0deg)'}],1200);
      const bar=dial.querySelector('path[stroke="#ff8541"]');
      play(bar,[{strokeDashoffset:0},{strokeDashoffset:252}],1090,0,'ease-in-out');
      setTimeout(()=>{if(!still.matches)emit(dial.querySelector('svg'),305,90,'#ffaf30',6)},980);
    };
    vignette(dial,rewind);
    dial.addEventListener('click',rewind);
  }else if(id==='sushi'){
    vignette($('#scoring'),panel=>{
      const points=panel.querySelectorAll('td:nth-child(2)');
      // Perfect slicing, assembly, plating, then the total.
      for(const [i,target] of [points[0],points[4],points[4],panel.lastElementChild].entries()){
        play(target,[{textShadow:'none'},{color:'#fffacc',textShadow:'0 0 11px #ff943c'},{textShadow:'none'}],620,i*500);
      }
    });
    const chime=()=>{
      play($('.sp-glass'),[{transform:'rotate(0deg)'},{transform:'rotate(10deg)'},{transform:'rotate(-7deg)'},{transform:'rotate(4deg)'},{transform:'rotate(0deg)'}],1900,0,'ease-in-out');
      play($('.sp-paper'),[{transform:'rotate(-10deg)'},{transform:'rotate(21deg)'},{transform:'rotate(-14deg)'},{transform:'rotate(8deg)'},{transform:'rotate(0deg)'}],1850,120,'ease-in-out');
    };
    vignette($('.sp-charm'),chime);
    $('.sp-charm').addEventListener('pointerenter',chime);
  }else{
    vignette($('#loop .loop-visual'),panel=>{
      [...panel.children].forEach((item,i)=>{
        play(item,[{color:'var(--accent)'},{color:'#d75032',textShadow:'0 0 14px #f6b13b'},{color:'var(--accent)'}],660,i*183);
      });
    });
  }
  function allowReplay(){
    cancel();active=-1;
    const zh=document.documentElement.lang.startsWith('zh');
    for(const target of [stage,$('.sp-wake')].filter(Boolean)){
      if(still.matches){
        target.setAttribute('aria-hidden','true');
        for(const attr of ['role','tabindex','aria-label','title'])target.removeAttribute(attr);
        show(poses.at(-1),false);
      }else{
        const title=target===stage?(zh?'重播玩法演示':'Replay the gameplay illustration'):(zh?'重播眩晕时长调整':'Replay the stun duration change');
        target.removeAttribute('aria-hidden');
        target.setAttribute('role','button');target.tabIndex=0;
        target.setAttribute('aria-label',title);target.title=title;
      }
    }
    schedule();
  }
  stage.onclick=()=>{if(!still.matches)sequence()};
  for(const target of [stage,$('.sp-wake')].filter(Boolean)){
    target.onkeydown=e=>{
      if(!still.matches&&(e.key==='Enter'||e.key===' ')){
        e.preventDefault();if(!e.repeat)target.click();
      }
    };
  }
  if(id==='sushi')lines.forEach((line,i)=>{
    line.addEventListener('pointerenter',e=>{
      if(e.pointerType!=='mouse'||compact.matches||still.matches||looping)return;
      cancel();show(poses[i+1]);
    });
  });
  function settle(){
    if(still.matches)return;
    const bounds=stage.getBoundingClientRect();
    if(bounds.bottom<0 || bounds.top>innerHeight){cancel();active=-1;return}
    if(looping)return;
    if(compact.matches){
      if(active<0&&bounds.top<innerHeight*.75&&bounds.bottom>0){
        active=0;sequence();
      }
      return;
    }
    const baseline=innerHeight*.56,buffer=active<0?0:Math.min(innerHeight*.045,38);
    let i=Math.max(0,active);
    while(i<cues.length-1&&cues[i+1].getBoundingClientRect().top<baseline-buffer)i++;
    while(i>0&&cues[i].getBoundingClientRect().top>baseline+buffer)i--;
    if(active===i)return;
    active=i;
    cancel();
    if(id==='sushi'&&i>0)sequence([1,3,2]);
    else show(program.states[i]);
  }
  const schedule=()=>{
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;steer()});
    clearTimeout(timer);timer=setTimeout(settle,105);
  };
  const size=new ResizeObserver(()=>{routeArt();schedule()});
  [root,spread,$('.ed-book'),...chapters].forEach(n=>size.observe(n));
  still.addEventListener('change',allowReplay);
  addEventListener('resize',schedule);
  addEventListener('pageshow',schedule);
  addEventListener('scroll',schedule,{passive:true});
  show(poses[0],false);
  allowReplay();
})();

// Radio artwork used only in the cartridge opening.
(() => {
'use strict';
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
const symbol = (width,height,art) => `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${art}</svg>`;
const metal = (name,colors,axis='')=>`<linearGradient id="ex-${name}" ${axis}>${colors.split(' ').map((color,i,list)=>`<stop stop-color="#${color}" offset="${i/(list.length-1)}"/>`).join('')}</linearGradient>`;
const alloy=`<defs>
 ${metal('rim','352f26 a29072 e8daba 897e68 5d5747 2a2521 625847 9a8871 322c24','x2="1" y2=".75"')}
 ${metal('bakelite','1b1c17 726d5a 45443a 33342c 22251f 141613 24251e 13140f','x2=".28" y2="1"')}
 ${metal('well','010201 191912 25251e 11100c','x2="0" y2="1"')}
 ${metal('tarnish','82765e 2b2b23 11120e 2a2920 171610 494436 161610 17150f 25211a')}
 ${metal('copper','4b2819 ad6433 ffc57d 9c532d 733921 452114 9a5627 301709','x2="0" y2="1"')}
 ${metal('cell','191914 797970 49473f 262721 191b15 171714 272621 110f0d','x2="0" y2="1"')}
 ${metal('gold','3e2914 dba158 eac388 9a6d39 51351c 3d2613 976636 452612','x2="0" y2="1"')}
 <pattern id="ex-grille" width="5" height="4" patternUnits="userSpaceOnUse" stroke="none"><rect width="5" height="4" fill="#3f3c33"/><circle cx="2" cy="2.3" r="1.8" fill="#928874"/><circle cx="2" cy="1.9" r="1.8" fill="#040503"/></pattern>
 <pattern id="ex-ridges" width="3" height="3" patternUnits="userSpaceOnUse" stroke="none"><rect width="3" height="3" fill="#161611"/><path d="M0 0h1v3H0z" fill="#837667"/></pattern>
 </defs>`;
const cell=`<g stroke="#100f0d">
 ${[12,44].map((y,i)=>`<g transform="translate(9,${y})"><g transform="${i?'translate(139) scale(-1 1)':''}">
 <rect x="0" y="1" width="139" height="31" rx="4" fill="#090909"/><rect x="8" y="0" width="125" height="29" rx="3" fill="url(#ex-cell)" stroke-width="1"/>
 <path d="M8 0h31v29H8Q6 16 8 0" fill="url(#ex-gold)"/><path d="M8 9H3v12h5" fill="url(#ex-rim)"/>
 <path d="M40 2v25M128 3v22" stroke="#b6a989" stroke-width="1"/>
 <path d="M22 9v9m-5-4.5h10" stroke="#1a130f"/><path d="M47 13h45m-45 4h29m-29 2h18m46-6h8" stroke="#cbc4a9" stroke-width="1.3"/>
 </g></g>`).join('')}</g>`;
const coil=`<g stroke="#100c08" stroke-width="1">
 <path d="M10 49V21l14-9h106l13 9v28l-13 12H25Z" fill="url(#ex-cell)"/>
 <path d="M58 54v20m34-20v20" stroke-width="6" stroke="#836e4b"/>
 <path d="M56 54v20m34-20v20" stroke="#dbb877"/>
 <path d="M27 5h8v61h-8zM118 5h8v61h-8z" fill="url(#ex-rim)"/>
 ${repeat(37,i=>`<path stroke="#321b0d" stroke-width=".55" fill="url(#ex-copper)" d="M${34+i*2.26} 8q6 25 0 55h3q6-30 0-55z"/>`)}
 <path d="M39 21h77" stroke="#ffffdd" opacity=".4"/></g>`;
const housing=`<g stroke-width="1.3" stroke="#100f0d">
 <path d="M56 16H404l20 23v178l-18 27-20 15H39l-22-19V44l20-18Z" fill="url(#ex-tarnish)"/>
 <path d="M58 13H399l22 15v190l-15 21H51l-20-14V34Z" fill="url(#ex-rim)"/>
 <path d="M64 2h35v12H64zm224-1h33v13h-33zm45 0h38v13h-38z" fill="url(#ex-ridges)"/>
 <rect x="34" y="16" width="384" height="220" rx="17" fill="url(#ex-bakelite)"/>
 <path d="M43 30q3-11 17-11h221m24 0h89M39 41v141" stroke="#dbd9bd" opacity=".53"/>
 <rect x="53" y="31" width="119" height="188" fill="url(#ex-grille)" rx="9"/>
 ${repeat(14,i=>`<path d="M55 ${40+i*13}h115" stroke-width="6" stroke="#0c0c0b"/><path d="M55 ${39+i*13}h115" stroke-width="4" stroke="url(#ex-bakelite)"/><path d="M56 ${37+i*13}h113" stroke="#b1a990" opacity=".49"/>`)}
 <rect x="181" y="33" width="164" height="185" rx="6" fill="url(#ex-well)" stroke="#8b806f"/>
 <rect x="184" y="36" width="158" height="179" rx="6" stroke="#050707" stroke-width="5"/>
 <path d="M185 131h156v5H185zM238 97h49v10h-49Z" fill="url(#ex-rim)"/>
 ${repeat(2,i=>`<path d="M${i%2?331:193} ${146+i%2*32}v27m6-27v27m-10-6h15m-15-3h15m-15-4h15m-15-4h15m-15-4h15" stroke="#846f52" stroke-width="1"/>`)}
 <rect x="356" y="29" width="46" height="190" rx="8" fill="url(#ex-well)"/>
 <circle cx="379" cy="64" r="24" fill="url(#ex-rim)"/>
 <circle cx="379" cy="62" r="20" fill="url(#ex-bakelite)"/>
 <path d="M381 53l7-10" stroke="#f9d5a1" stroke-width="3"/>
 <rect x="365" y="100" width="28" height="90" rx="4" fill="#181b17"/>
 ${repeat(23,i=>`<path d="M368 ${104+i*3.7}h${i%4?5:13}" stroke="#cbac75" stroke-width="1"/>`)}
 <path d="M365 145h28" stroke="#c66134" stroke-width="3"/><circle cx="379" cy="205" r="4" fill="#ac391b"/>
 ${[[45,27],[406,27],[46,225],[406,225]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.3" fill="url(#ex-rim)"/><path d="M${x-2} ${y+2}l4-4"/>`).join('')}
 <path d="M77 228h38m17 0h24m24 0h35m61 0h66" stroke="#aea996" opacity=".53"/>
 </g>`;
function object(w,h,art,key){
 return symbol(w,h,(alloy+art).replaceAll('id="ex-', 'id="ex-'+key+'-').replaceAll('#ex-', '#ex-'+key+'-'));
}
const components=[housing,cell,coil].map((part,i)=>object(i?158:445,i?84:269,part,'item'+i));
window.evacuationParts=components;
})();

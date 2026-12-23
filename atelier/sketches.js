// The cartridges print these two-tone sketches on uncoated ivory labels.
// Use solid, tapered silhouettes for the thick strokes and finer paths for pen marks.
(() => {
  const pen = '#1f2639', paper = '#fff2d8', red = '#e84b36';
  const slab = (color, d) => '<path fill="'+color+'" d="'+d+'"/>';
  const ink = d => slab(pen, d);
  const stroke = (w, d, color=pen) => '<path stroke="'+color+'" stroke-width="'+w+'" d="'+d+'"/>';
  const dot = (x,y,r,c=pen) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const pose = (t, body) => '<g transform="'+t+'">'+body+'</g>';
  const spark = (x,y,size=1,c=pen) => pose('translate('+x+' '+y+') scale('+size+')',
    slab(c,'M1 -12 Q1 -2 9 -1 Q1 2 -1 12 Q-2 2 -9 1 Q-1 -1 1 -12'));
  const bud = (x,y,r) => pose('translate('+x+' '+y+') rotate('+r+')',slab(paper,
    'M-2 -3 C-8 -9 0 -13 2 -5 C6 -12 12 -5 5 -2 C13 0 9 7 4 4 C4 12 -5 9 -4 4 C-11 8 -13 -2 -2 -3')+dot(0,0,2.4));

  const umbrella =
    ink('M76 12 L81 2 85 3 84 13 81 19ZM77 30 Q67 75 54 70 L51 68 Q41 61 50 57 Q56 65 57 60 L72 28Z')+
    slab(red,'M15 38 Q28 9 74 9 Q116 11 136 52 Q128 49 111 53 Q84 45 65 49 L49 42 Q34 45 27 40 L13 43Z')+
    ink('M12 43 Q17 25 37 14 Q61 3 84 10 Q32 10 16 43ZM83 10 C112 18 123 29 139 56 L133 55 Q119 25 83 10 M12 43 Q24 35 39 42 L46 40 Q61 39 69 46 Q82 43 92 49 Q102 47 112 52 Q125 48 138 56 Q126 53 112 56 Q90 49 71 50 Q51 42 41 45 Q29 39 12 43 M34 41Q44 19 81 10 Q47 26 40 43 M67 48Q70 21 81 12 L71 49 M110 52Q105 24 82 11 Q109 21 114 53')+
    stroke(1.6,'M88 12Q106 20 122 44M81 11Q92 20 91 46M52 43Q53 26 80 10M38 24Q23 32 21 39M10 37Q17 24 28 18M9 66Q24 63 39 66M105 70L137 72')+
    ink('M25 41 Q33 29 48 30 L56 23 L67 21 L48 33 Q39 32 32 42 M47 31 L42 21 L51 30 M119 53 Q120 65 113 68 L118 55Z')+
    bud(46,26,22)+pose('translate(60 28) scale(.64)',bud(0,0,-18))+
    slab(red,'M108 16Q113 4 125 10Q120 17 108 16 M86 60Q96 56 101 63 Q92 66 86 60 M123 54 L125 70 L117 74 L120 55')+
    stroke(1.4,'M15 44 Q32 45 37 42M72 51L93 54 M121 57 L121 62 M115 62 Q118 56 118 50 M75 29L70 44',paper);

  const raven =
    slab(red,'M37 61 C13 24 50 -2 80 11 Q115 33 85 65Z')+
    ink('M81 44 Q64 57 44 60 L8 76 L12 69 L6 70 L29 52 L43 41 C32 36 13 25 8 7 Q22 19 34 21 L24 7 Q40 18 58 21 Q69 24 69 27 Q64 12 80 2 Q79 13 89 17 Q103 16 107 25 Q120 24 128 37 L110 34 Q102 40 96 43 L94 50 L89 46 L84 52Z')+
    ink('M23 63L23 70 46 59 34 71 67 55 M47 24L44 14Q63 18 70 26 M82 20L89 7 91 17')+
    slab(paper,'M29 23Q42 28 51 29L42 25 Q56 25 63 32 Q47 32 29 23M17 13Q16 19 27 24 M43 49 L61 42L67 37Q65 44 43 49 M76 35Q80 22 99 24 L104 27 Q89 25 76 35 M101 30 Q99 36 90 30Z M104 29Q116 27 120 32Z')+
    dot(96,29,2.5)+stroke(1.3,'M17 65L37 52 M37 20 L54 25 M81 18L86 22 M67 44L49 52 M67 50L58 55',paper)+
    pose('translate(116 50) rotate(12)',
      slab(red,'M-25 -15 L28 -17L30 14 L-30 17Z')+
      stroke(3.8,'M-25 -14L-27 17L28 14L27 -17 L-25 -14 M-23 -12L-1 5L26 -15')+
      stroke(2,'M-26 15 L-9 1 M25 12 L10 0',paper)+dot(0,4,5,paper)+dot(-1,4,2.7))+
    ink('M104 32Q115 29 125 36L110 37Z M127 21L137 9 141 12Z M132 27 L152 21 L151 25Z')+
    stroke(1.5,'M80 64Q66 74 47 71 M122 74L139 77 M145 39L148 61');

  const green = '#4dbb84';
  const tv =
    ink('M37 15L113 7Q122 6 126 13L137 22L137 61 Q136 65 126 66 L112 69 L109 74L98 74L96 70L54 73L48 77L42 76L41 73 L27 69Q22 64 23 24Z')+
    slab(paper,'M35 16L111 11 Q119 10 121 16 L126 60Q126 64 117 64 L40 68L29 65L27 25Z')+
    ink('M41 21 Q64 15 95 17 Q101 17 102 25 L104 53 Q103 61 96 61 L42 63 Q34 64 34 57 L31 29 Q31 24 41 21')+
    slab(green,'M37 27 Q55 18 96 22 L99 55 Q92 59 41 58Z')+
    ink('M39 42 Q65 14 95 37 Q73 69 39 42Z M42 35Q60 16 83 28Q58 21 42 35')+
    slab(paper,'M45 42 Q63 24 90 38 Q69 59 45 42')+dot(68,39,11)+dot(64,35,3,paper)+
    dot(112,26,6)+dot(113,40,5)+stroke(1.6,'M109 26 L114 23 M110 41L115 38 M129 30L130 51M38 38L38 27 57 24',paper)+
    stroke(2.7,'M109 51L118 50M110 56L118 55M37 73L28 75M64 11L58 5M67 10L85 2')+
    ink('M5 31L19 34L4 36Z M9 20L13 15L21 27 M139 41L155 36L154 41ZM139 46L149 48L149 52Z')+
    slab(green,'M15 53L19 44L20 56 L9 64 M127 13L136 1L139 7Z');

  function magnet(c, s) {
    return ink('M18 -31 L-10 -32 C-54 -29 -50 32 -11 32 L21 32 L21 9 L-10 10 Q-25 2 -13 -8 L22 -9L20 -32Z')+
      slab(c,'M13 -26L-6 -28 C-44 -27 -44 28 -10 28L15 26 L14 15L-10 15 C-32 9 -29 -14 -12 -13L16 -14Z')+
      slab(paper,'M2 -26L16 -27L17 -13L2 -13Z M3 15 L17 14L17 27L2 26Z')+
      stroke(3.3,'M0 -29L2 -12 M0 11 L1 26 M5 -20L13 -20 M6 20L14 21'+s)+
      stroke(1.4,'M-31 -8Q-28 -21 -14 -22 M-33 -2L-33 4 M-3 -24L-10 -24',paper);
  }
  const magnets =
    pose('translate(43 44) rotate(-15)',magnet('#ed5b4f','M9 -24L9 -16'))+
    pose('translate(113 37) rotate(162)',magnet('#458dca','M10 17L9 25'))+
    slab(red,'M80 51Q57 38 69 30Q75 26 79 34 Q88 23 92 32 Q98 39 80 51')+
    ink('M73 17L66 7L72 5L77 18ZM81 18L83 2L89 4Z M80 59L86 70L81 72ZM75 58L71 74L66 71Z')+
    stroke(2,'M9 25L15 18L21 17 M139 63L145 59 M3 31L8 24 M150 54L153 49 M95 9L89 15 M34 76L25 74');

  const hot='#eb6481';
  const disk =
    pose('translate(80 40) rotate(-9)',
      ink('M-36 -36L27 -34L36 -23L35 35L-36 34L-39 12Z')+
      slab(hot,'M-33 -33L26 -30L31 -21 L32 30L-32 29Z')+
      ink('M-26 -34 L-26 -16 Q-26 -10 -19 -11 L23 -11L24 -32')+
      slab(paper,'M-12 -31 L20 -31L19 -15L-15 -16ZM-24 -6L24 -6L25 31L-26 30Z')+
      ink('M8 -30L15 -30 L14 -18 L8 -18ZM-28 31 L-26 -8 L27 -8 L27 31 L23 31 L23 -4L-23 -4 L-24 30 M-34 21L-29 21L-30 26 L-34 26')+
      slab(hot,'M-14 3 H-9 V0H-3V4H3V0H10V4H14V13H10V17H6V21H2V25H-2V21H-6V17H-10V13H-14Z')+
      stroke(2,'M-20 24L-8 25 M10 25L19 24')+
      stroke(2,'M-10 6 L-7 6 M-31 -28L-31 -20',paper))+
    spark(26,22,1.2,hot)+spark(127,52,1.1)+spark(138,34,.7,hot)+
    stroke(3.7,'M19 53L53 48 M130 15L101 19')+stroke(1.8,'M27 58 L54 54M9 46L28 43M142 12L153 11 M108 24L140 21M115 68L136 66')+
    stroke(3.4,'M26 64 L37 62 M97 49L144 44',hot);

  const sky='#559ed3';
  const milk =
    stroke(2,'M9 56L34 56M4 46L40 48M21 37 L31 39M22 73L55 74M137 29L146 20')+
    ink('M21 28 L40 32L18 33 M130 21L131 8L141 9 M36 52L32 57L62 54')+
    pose('translate(80 35) rotate(13)',
      ink('M-28 30 L-31 -6L-22 -20L-22 -28 L18 -31 L21 -23 L31 -10 L31 28Z')+
      slab(paper,'M-24 25L-26 -6L-18 -18 L16 -21L26 -10L27 23Z')+
      slab(sky,'M-27 -3L-9 -5 L-7 26L-25 27ZM-7 13 Q1 7 9 14 Q16 19 28 9L27 24L-6 24Z M-17 -25L15 -27L16 -23L-18 -22')+
      ink('M-29 -7L-9 -7L-19 -19L-4 -8L28 -11L27 -7 L-6 -3L-4 26 L-10 26L-10 -3L-30 -2 M-27 -6L-18 -10 L-13 -6 L-18 -21')+
      stroke(3.9,'M2 1 L2 5 M20 0L19 4 M8 5 Q11 10 14 5')+
      stroke(1.9,'M-22 0L-21 12 M-20 16L-20 19 M-3 -13 L10 -16',paper))+
    pathBoard()+
    slab(sky,'M40 17 Q13 22 16 10 Q20 2 40 17 M35 4Q46 0 46 14Z M113 5Q123 -1 116 13L106 19 M135 40Q141 29 149 36Q145 45 135 40');
  function pathBoard(){
    return ink('M32 57 Q59 71 127 44 Q134 43 128 49 Q120 57 100 60 Q35 78 32 57')+
      dot(56,72,6)+dot(108,62,7)+dot(56,71,2,paper)+dot(108,61,2,paper)+
      stroke(1.4,'M43 63Q67 69 115 52 M94 71L119 67');
  }

  const swirl = pose('translate(80 40) scale(1.16 1)',
    ['#d54e39','#dda42f','#2e3446','#398abc','#48976d'].map((c,i)=>
      pose('rotate('+(i*72-4)+')',
        slab(c,'M-13 -33 C6 -42 24 -32 28 -19 Q25 -21 20 -22 Q26 -11 20 -2 Q10 15 -7 7 C11 2 13 -15 6 -21 Q8 -18 6 -14 Q0 -27 -20 -29 L-8 -30Z')+
        stroke(1.6,'M-14 -36Q6 -43 22 -31 M9 -25Q25 -14 14 -2',i===2?paper:pen)+
        stroke(2,'M-3 -33Q6 -34 13 -29',paper)
      )).join('')+spark(0,1,.83,paper))+
    spark(29,24,.81)+spark(131,58,.9)+dot(21,38,2.3)+dot(140,40,2.7)+
    ink('M120 18 L133 5L135 12ZM41 63L30 73L28 68 M10 59L30 55L20 59Z');

  const fish = flipped =>
    ink('M-32 10Q-28 -3 -21 -3 L25 -6Q37 5 28 17Q24 24 -4 23Q-31 23 -32 10')+
    slab(paper,'M-28 12Q-28 2 -20 1L25 -2Q33 16 21 17 L-16 19 Q-25 20 -28 12')+
    ink('M-41 5C-36 -15 -11 -24 14 -18 Q34 -16 39 7 L23 3 L-15 2Z')+
    slab('#f07751','M-39 2 Q-22 -19 11 -16 Q28 -14 36 4 Q16 -5 -39 2')+
    stroke(3.2,'M-25 -1Q-23 -7 -13 -13 M-10 0 Q-10 -6 4 -16 M8 -1Q9 -10 17 -13',paper)+
    (flipped? ink('M-4 -19L9 -18Q2 -2 7 20 L-7 20Q-10 -6 -4 -19'):
      stroke(3.3,'M-12 8L-12 11M10 8L10 11 M-4 11Q-1 15 3 11')+
      stroke(2.9,'M-21 11L-17 11 M16 11L20 10',red));
  const sushi =
    pose('translate(105 27) rotate(12)',fish(true))+
    pose('translate(52 49) rotate(-11)',fish(false))+
    stroke(2.2,'M4 73Q20 78 57 74 M97 67Q135 64 153 52M112 55L126 54 M5 24L14 29')+
    ink('M22 24L17 6L24 7ZM35 22L41 5L46 9Z M128 54L148 44L144 51')+
    spark(56,16,.72,red)+spark(144,14,.68,red)+dot(98,60,2,red);

  // A cow-spotted milk reservoir and a squeeze trigger.
  const blaster=pose('rotate(-9 80 40)',
    ink('M24 32H39L43 24L102 23L108 29H128V49H114L110 54L98 53L104 72L82 73L75 55L54 54L51 50H24Z')+
    slab('#398acb','M28 36H46L49 28H99L105 33H123V44H105L102 49H91L98 68H85L78 49H56L54 45H28Z')+
    ink('M58 27V15L68 12L72 5L111 5Q125 8 121 24L117 30H63Z')+
    slab('#fffdf3','M64 24V17H71L76 10H111Q121 12 116 26Z')+
    ink('M75 10Q95 6 89 15Q81 15 83 26H75ZM98 26Q93 15 104 18L111 27M110 10Q109 18 118 19L114 11Z')+
    slab('#ff7a39','M38 30H46V51H38Z M85 37H117V41H85Z')+
    stroke(3,'M56 36L59 43M62 36L65 43M69 36L72 42 M67 52Q69 65 78 59')+
    stroke(4,'M19 38Q9 24 3 33','#3e98c4')+dot(11,47,3,'#3e98c4'))+
    spark(136,15,.66,red)+ink('M133 42L155 37L152 42ZM130 52L146 54L147 58Z');
  // Receiver, dangling cord, half a red capsule.
  const bitter=pose('translate(4 3) rotate(-19 75 38)',
    ink('M21 29Q26 7 77 9Q111 8 122 25L123 48L96 48L91 32Q67 26 53 32L48 48L20 47Z')+
    slab('#d13639','M26 29C37 9 96 8 117 28L118 42L100 42L95 29Q73 20 49 28L44 43H25Z')+
    stroke(4,'M22 36H45M97 36H119')+stroke(2,'M32 26Q42 17 71 16',paper)+
    stroke(2.6,'M113 46Q101 59 119 60C136 60 134 35 128 46S124 77 142 56'))+
    pose('translate(87 59) rotate(27)',ink('M-13 -10H10C24 -10 26 10 10 10H-13C-26 10 -26 -10 -13 -10')+
    slab(paper,'M0 -6H11C20 -6 20 6 11 6H0Z')+slab(red,'M-3 -6H-12C-20 -6 -21 6 -12 6H-3Z'))+
    spark(13,40,.8,red)+stroke(3,'M30 24L15 15M35 16L32 9 M115 6L109 12',red);
  const evacuation=pose('rotate(9 75 40)',
    ink('M53 5H62V23H67V16H84V23H108L109 71H43V23H53Z')+
    slab('#398e84','M48 27H103V66H48Z')+slab(paper,'M54 32H96V47H54Z')+
    stroke(3,'M55 41L65 40L70 35L76 44L81 38H94 M56 55H77M56 60H76')+
    dot(91,57,6)+dot(91,57,3,red)+stroke(2,'M49 69L100 68',pen))+
    stroke(3.6,'M39 29Q31 34 37 45M32 21Q16 34 26 52 M122 27Q132 40 120 48 M132 21Q146 37 129 58')+
    spark(94,10,.65,red)+spark(16,58,.72,'#398e84');
  // Porcelain under a pool of lamplight. The gold rays read even at thumbnail scale.
  const zhuguang=pose('translate(-2 0) rotate(-5 80 40)',
    slab('#ffd781','M77 -4L97 -2L143 71Q91 82 24 67Z')+
    stroke(2,'M16 68Q84 76 143 68M42 74L92 77')+
    stroke(6,'M111 34C144 1 151 65 108 55')+
    ink('M65 65Q51 62 47 53Q34 51 32 40Q29 31 19 31L24 26Q37 23 42 32Q46 40 55 37L66 29L63 23Q80 15 96 22L100 29C123 35 126 61 100 66L99 70H64Z')+
    slab('#25879a','M57 40Q44 48 35 34L29 29Q36 30 35 40L42 46L54 47Q57 66 90 63Q117 63 113 45L99 35Q83 39 62 34Z')+
    slab(paper,'M67 32L99 31Q113 34 110 43L102 53Q71 61 60 45Z')+
    stroke(2.8,'M79 53Q79 41 99 37 M87 45Q70 45 76 38L86 44 M85 46Q101 51 99 44Z','#195374')+
    ink('M57 26Q68 14 81 15L104 21L106 25Q82 31 57 26Z')+dot(81,14,6)+dot(82,12,2,'#fff6e1')+
    stroke(2,'M62 52Q67 58 78 59M68 23L82 20',paper))+
    spark(47,15,.85,'#de7732')+spark(29,58,.55)+spark(122,12,1.1,'#d87531');
  const drawings = {zhuguang,wonder:umbrella, court:raven, moderator:tv, magnets, vere:disk, milk:blaster, five:swirl, sushi, bitter, evacuation};
  window.labelInk = id => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 80" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">'+
    (drawings[id] || '') + '</svg>';
})();

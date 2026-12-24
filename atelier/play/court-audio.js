// Short, dry cues for the card table. Share the cartridge's master gain,
// including its mute switch, audio unlock and background-tab policy.
'use strict';
window.createCourtAudio = ({mix, tone}) => {
  const sounds = new Map(), active = new Set();
  let closed = false, lastHover = -Infinity;

  // Paper, a wooden table and a little gold inlay, as in the opening.
  // Each event becomes one cached mono sample rather than a graph per hover.
  function make(ctx, type) {
    const rate = 24000, data = new Float32Array(rate * .62);
    let end = 0;
    function layer(at, len, sample) {
      const first = Math.round(rate * at), size = Math.round(rate * len);
      end = Math.max(end, first + size);
      for (let i = 0; i < size; ++i) data[first+i] += sample(i/rate, i/size);
    }
    function ring(at, hz, amp, len, bend = 0) {
      layer(at, len, (t, x) => {
        const cycles = hz * (t + bend * .022 * (1 - Math.exp(-t/.022)));
        return Math.sin(2*Math.PI*cycles) * amp * Math.min(1,t/.002) * Math.exp(-6*x) * (1-x);
      });
    }
    function brush(at, len, amp) {
      let paper = 0, low = 0;
      layer(at, len, (t,x) => {
        paper += (Math.random()*2 - 1 - paper) * .66;
        low += (paper-low) * .24;
        const grain = 1 + .17*Math.sin(210*t) + .1*Math.sin(723*t);
        return (paper-low) * amp * 1.25 * grain * Math.sin(Math.PI*x) * (1-.52*x);
      });
    }
    function tap(at, pitch, amp) {
      brush(at,.011,amp);
      ring(at,257*pitch,amp,.123,.085);
      ring(at,454*pitch,amp*.58,.071);
      ring(at,1075*pitch,amp*.26,.036);
    }
    switch (type) {
      case 'hover':
        brush(0,.055,.019); brush(.032,.023,.009); break;
      case 'select':
        brush(0,.067,.036); tap(.036,1.34,.027); break;
      case 'target':
        tap(0,1.16,.025); ring(.008,880,.017,.17); break;
      case 'draw':
        brush(0,.11,.031); brush(.075,.12,.028); tap(.158,1.52,.016); break;
      case 'play':
        brush(0,.132,.038); tap(.13,1.28,.021); tap(.147,1,.054);
        ring(.147,123,.04,.21,.16); break;
      case 'counter':
        tap(0,1.92,.036); tap(.073,1.28,.045);
        ring(.073,1175,.024,.25); ring(.075,1847,.009,.13); break;
      case 'guard':
        tap(0,.85,.035); ring(.02,587,.024,.31); ring(.02,880,.015,.34); break;
      case 'up': case 'down': {
        const [a,b] = type === 'up' ? [440,587] : [587,440];
        ring(0,a,.022,.16); ring(.095,b,.027,.24); ring(.095,b*2,.006,.13); break;
      }
      case 'verdict':
        tap(0,.73,.04); ring(.006,146.83,.053,.6);
        ring(.008,294,.018,.41); ring(.011,688,.009,.21); break;
      case 'damage':
        brush(0,.08,.044); tap(.009,.83,.043);
        ring(.003,98,.073,.36,1.6); ring(.018,196,.026,.27,.58); break;
      case 'pass':
        brush(0,.092,.018); tap(.06,.85,.018); break;
      default: return;
    }
    const buffer = ctx.createBuffer(1,end,rate);
    const samples = buffer.getChannelData(0);
    for (let i=0; i<end; ++i) samples[i] = data[i] * 1.5;
    return buffer;
  }

  function play(type) {
    if (closed || document.hidden || window.PocketOpening?.busy) return;
    if (!mix) {
      if (type !== 'hover') tone?.(type === 'damage' ? 147 : 294, .09, .018);
      return;
    }
    const ctx = mix.context;
    if (!mix.enabled() || ctx?.state !== 'running') return;
    if (type === 'hover') {
      if (ctx.currentTime - lastHover < .074) return;
      lastHover = ctx.currentTime;
    }
    const buffer = sounds.get(type) || make(ctx,type);
    if (!buffer) return;
    sounds.set(type,buffer);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    if (['hover','draw','select','play'].includes(type)) source.playbackRate.value = .96 + Math.random()*.08;
    source.connect(mix.output);
    active.add(source);
    source.onended = () => { source.disconnect(); active.delete(source); };
    source.start();
  }
  function destroy() {
    closed = true;
    for (const source of active) { source.stop(); source.disconnect(); }
    active.clear();
    sounds.clear();
  }
  return {play, destroy};
};

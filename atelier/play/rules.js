// Shared game rules. The server replays the moves using the same geometry.
(function(global){
'use strict';
const decisions=['send','promote','limit','ban'];
function shift(posts,order,actions){
  if(actions.length>10)throw Error('shift');
  let safety=60,joy=60;
  for(const [i,key] of actions.entries()){
    if(!decisions.includes(key))throw Error('action');
    const d=posts[order[i]][key];
    safety=Math.min(100,Math.max(0,safety+d.infoSafety));
    joy=Math.min(100,Math.max(0,joy+d.happiness));
  }
  return {safety,joy,score:safety+joy,bonus:0};
}
function area(poly){
  let sum=0;
  poly.forEach(([x,y],i)=>{const q=poly[(i+1)%poly.length];sum+=x*q[1]-y*q[0]});
  return Math.abs(sum/2);
}
function bounds(poly){
  const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]);
  return [Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)];
}
// Split only when the stroke meets BOTH edges. A diagonal can cross two fillets.
function bisect(poly,x,y,u,v){
  const dx=u-x,dy=v-y,ll=dx*dx+dy*dy;
  if(ll<64)return;
  const left=[],right=[];
  const side=([a,b])=>dx*(b-y)-dy*(a-x);
  for(let i=0;i<poly.length;i++){
    const p=poly[i],q=poly[(i+1)%poly.length],s=side(p),t=side(q);
    if(s>=0)left.push(p);
    if(s<=0)right.push(p);
    if(s*t<0){
      const a=p[0]+(q[0]-p[0])*s/(s-t),b=p[1]+(q[1]-p[1])*s/(s-t);
      const dist=(a-x)*dx+(b-y)*dy;
      if(dist<-.001||dist>ll+.001)return;
      left.push([a,b]);right.push([a,b]);
    }else if(s===0&&((p[0]-x)*dx+(p[1]-y)*dy<0||(p[0]-x)*dx+(p[1]-y)*dy>ll))return;
  }
  if(Math.min(area(left),area(right))<620)return;
  return [left,right];
}
const fresh=()=>[128,263].map(x=>[[x,60],[x+108,60],[x+108,420],[x,420]]);
const kitchen=()=>({fish:fresh(),rice:null,score:0,bonus:0,paid:0});
function canPlate(poly){const a=area(poly);return a>=2850&&a<=14200}
function move(game,[ms,action,...args]){
  switch(action){
    case 'cut':{
      if(args.length!==4||args.some(n=>!Number.isInteger(n)||n<0||n>580))return false;
      const next=game.fish.flatMap(p=>bisect(p,...args)||[p]);
      if(next.length===game.fish.length)return false;
      game.fish=next;
      break;
    }
    case 'pick':{
      const i=args[0];
      if(game.rice||!Number.isInteger(i)||!game.fish[i]||!canPlate(game.fish[i]))return false;
      game.rice=game.fish.splice(i,1)[0];
      break;
    }
    case 'serve':{
      if(!game.rice)return false;
      const [w,h]=bounds(game.rice);
      // Original Unity evaluator, with the thickness fixed in the 2D version.
      const error=(Math.abs(w/108-1)+Math.abs(h/72-1))/3;
      game.paid=error<=.1?20:error<=.3?15:error<=.5?10:5;
      game.score++;game.bonus+=game.paid;game.rice=null;
      if(!game.fish.some(p=>area(p)>=2850))game.fish=fresh();
      break;
    }
    case 'stock':game.fish=fresh();break;
    default:return false;
  }
  return true;
}
function replay(actions){
  const k=kitchen();let last=-1;
  for(const event of actions){
    if(!Array.isArray(event)||event.length>6||!Number.isInteger(event[0])||event[0]<last||event[0]>=60000||!move(k,event))throw Error('move');
    last=event[0];
  }
  return k;
}
const rules={shift,decisions,kitchen,move,canPlate,area,replay};
if(typeof module!=='undefined')module.exports=rules;else global.PocketRules=rules;
})(globalThis);

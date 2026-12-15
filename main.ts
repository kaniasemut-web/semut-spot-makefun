// Semut Spot by Kania Semut (@kania-semut) — make.fun entry
// Help the ant colony find exactly 5 visual differences.
type Spot={x:number;y:number;label:string};
const diffs:Spot[]=[
 {x:18,y:28,label:'green leaf became brown'},
 {x:68,y:66,label:'pink flower disappeared'},
 {x:67,y:35,label:'extra ant appeared'},
 {x:81,y:72,label:'grey stone became blue'},
 {x:12,y:14,label:'sun became a moon'}];
let found=new Set<number>(),mistakes=0,hints=0,started=Date.now(),finished=false;
const root=document.getElementById('root')!;
root.innerHTML='<main style="font-family:system-ui;max-width:940px;margin:auto;padding:24px;color:#17351f"><h1>🐜 Semut Spot</h1><p>Find <b>5 differences</b> by clicking the right scene. Wrong clicks and hints reduce your score.</p><p id=hud aria-live=polite></p><div style="display:grid;grid-template-columns:1fr 1fr;gap:16px"><section id=left aria-label=Original style="position:relative;height:360px;overflow:hidden;background:linear-gradient(#bde7ff 55%,#8fd18b);border-radius:20px"></section><section id=right aria-label=Changed style="position:relative;height:360px;overflow:hidden;background:linear-gradient(#bde7ff 55%,#8fd18b);border-radius:20px;cursor:crosshair"></section></div><p><button id=hint>Hint (-100)</button> <button id=reset>Reset</button></p><p id=msg aria-live=polite></p></main>';
const L=document.getElementById('left')!,R=document.getElementById('right')!,H=document.getElementById('hud')!,M=document.getElementById('msg')!;
const item=(emoji:string,x:number,y:number,size=38)=>`<div style="position:absolute;left:${x}%;top:${y}%;font-size:${size}px;transform:translate(-50%,-50%)">${emoji}</div>`;
function scene(el:HTMLElement,changed:boolean){
 el.innerHTML=
  item(changed?'🌙':'☀️',12,14,54)+item(changed?'🍂':'🍃',18,28,36)+
  item('🌳',42,58,78)+item('🐜🐜🐜',25,80,34)+item('🏠',48,82,42)+
  (changed?'':item('🌸',68,66,44))+item(changed?'🐜':'☁️',67,35,36)+
  item(changed?'🔵':'🪨',81,72,36)+item('🦋',88,22,30);}
function score(){const secs=Math.floor((Date.now()-started)/1000);return Math.max(0,1000-secs*2-mistakes*50-hints*100);}
function render(){scene(L,false);scene(R,true);diffs.forEach((d,i)=>{if(found.has(i)){const m=document.createElement('div');m.textContent='⭕';m.style.cssText=`position:absolute;left:${d.x}%;top:${d.y}%;font-size:38px;transform:translate(-50%,-50%)`;R.appendChild(m);}});const secs=Math.floor((Date.now()-started)/1000);H.textContent=`Found ${found.size}/5 • Mistakes ${mistakes} • Hints ${hints} • Time ${secs}s • Score ${score()}`;}
R.onclick=e=>{if(finished)return;const r=R.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;const i=diffs.findIndex((d,j)=>!found.has(j)&&Math.hypot(d.x-x,d.y-y)<9);if(i>=0){found.add(i);M.textContent='✅ Found: '+diffs[i].label;}else{mistakes++;M.textContent='❌ Not there — keep looking.';}render();if(found.size===5){finished=true;M.textContent=`🎉 Colony saved! Final score ${score()}.`;}};
document.getElementById('hint')!.onclick=()=>{const d=diffs.find((_,i)=>!found.has(i));if(d){hints++;M.textContent='💡 Hint: '+d.label;render();}};
document.getElementById('reset')!.onclick=()=>{found.clear();mistakes=0;hints=0;started=Date.now();finished=false;M.textContent='';render();};
setInterval(()=>{if(!finished)render();},1000);render();

// Layout audit: loads synthetic data, opens every screen at three font sizes
// and lists any text that is clipped or sticks out of the screen.
(async()=>{
const sleep=t=>new Promise(r=>setTimeout(r,t));
const pad=n=>String(n).padStart(2,'0');let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
M={};for(let d=new Date(2025,8,1);d<new Date(2026,11,6);d.setDate(d.getDate()+1)){if(d.getDay()%6==0)continue;const m=d.getFullYear()+'-'+pad(d.getMonth()+1);M[m]=M[m]||{};const a=540+Math.floor(rnd()*90),dp=a+600+Math.floor(rnd()*300);M[m][pad(d.getDate())]={a:pad(Math.floor(a/60))+':'+pad(a%60),d:pad(Math.floor(dp/60)%24)+':'+pad(dp%60),l:true}}
LV={ent:15,bonus:0,items:[{s:'2026-10-06',e:'2026-10-08',t:'full',off:0.5,r:'Un motif de congé volontairement long pour tester le retour à la ligne'}]};
ST={sal:'9000000',net:'7600000',wage:''};
const res=[];const vw=()=>document.documentElement.clientWidth;
const scrollers='.chips,.heat';
for(const fs of [100,130,160]){
 document.documentElement.style.fontSize=fs+'%';
 for(const v of ['today','cal','stats','leave','set']){
  (v=='set'?document.getElementById('gear'):document.querySelector(`.tabs button[data-v=${v}]`)).click();await sleep(150);
  for(const g of (v=='stats'?['sum','money','red','ch']:[null])){
   if(g){document.querySelector(`#sg button[data-g=${g}]`).click()}
   document.querySelectorAll('details.fold').forEach(d=>d.open=true);
   await sleep(250);fitAll();await sleep(50);
   const bad=[...document.querySelectorAll(`#v-${v} *, header *, .tabs *`)].filter(e=>{if(!e.offsetParent||e.closest(scrollers)&&!e.matches('.chips button'))return false;if(e.tagName=='CANVAS'||e.closest('svg'))return false;const r=e.getBoundingClientRect();const clipped=e.children.length==0&&e.textContent.trim()&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow!='visible';const out=r.right>vw()+1||r.left<-1;return clipped||(out&&!e.closest(scrollers))}).map(e=>e.tagName+'.'+(e.className.baseVal??e.className)+':'+e.textContent.trim().slice(0,20)+'['+Math.round(e.getBoundingClientRect().right)+'/'+e.scrollWidth+'>'+e.clientWidth+']');
   const icons=document.querySelector('.tabs').classList.contains('icons');
   const kp=[...document.querySelectorAll(`#v-${v} .kpi b`)].filter(b=>b.offsetParent).map(b=>b.textContent+'@'+Math.round(parseFloat(getComputedStyle(b).fontSize)));
   res.push(`fs${fs} ${v}${g||''}: ${bad.length?'BAD '+bad.slice(0,6).join(' | '):'ok'}${icons?' [tabs icons]':''}${kp.length?' kpi '+kp.slice(0,3).join(','):''}`);
  }
 }
}
const txt='== W'+vw()+'\n'+res.join('\n');if(parent!==window)parent.postMessage({w:+new URLSearchParams(location.search).get('w'),txt},'*');else{const pre=document.createElement('pre');pre.id='probe';pre.textContent=txt;document.body.appendChild(pre)}
})();

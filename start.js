document.addEventListener('click',e=>{let b=e.target.closest('[data-a]');if(b&&!b.disabled)actions[b.dataset.a]?.(b.dataset.v,b)});
pop.addEventListener('click',e=>{if(e.target===pop&&e.clientX<pop.getBoundingClientRect().left)pop.close()});
function route(){
 let q=new URLSearchParams(location.hash.slice(1)),s=species.find(x=>x.id===q.get('id'));
 if(!s)return atlas();
 let num=(k,d,a,b)=>q.has(k)&&isFinite(+q.get(k))?Math.min(b,Math.max(a,+q.get(k))):d,sel=model(s.id).some(o=>o.k===q.get('k'))?q.get('k'):'';
 atlas(s.id,{yaw:num('y',-.28,-1e6,1e6),pitch:num('p',.29,-1e6,1e6),zoom:num('z',1,.42,3.6),split:num('s',0,0,1),opacity:num('a',1,.05,1),mode:q.get('m')||defaults(s).mode,cut:q.get('c')==='1',selected:sel,tab:sel?1:0})
}
let today=new Date();let localDay=Math.floor((Date.now()-today.getTimezoneOffset()*60000)/86400000);
if(db.date!==localDay){db.days=db.date===localDay-1?db.days+1:1;db.date=localDay;save()}
theme();route();window.addEventListener('hashchange',route);
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});

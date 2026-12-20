'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),app=$('#app'),pop=$('#popup');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
 atlas:'M10 3h4m-2 0v5m-3 1 5-2 3 8-5 2zM8 20a7 7 0 0 1 0-14m-5 15h18M5 17h6m6-2 2 3',
 book:'M12 6Q6 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14',
 lab:'M8 3h8M10 3v7l-7 10q0 1 2 1h14q2 0 2-1l-7-10V3M7 15h10',
 study:'M2 9 12 4l10 5-10 5-10-5ZM6 12v5q6 5 12 0v-5m4-3v8',
 progress:'M4 20V10m8 10V4m8 16v-7',
 gear:'M4 6h7m4 0h5M4 12h2m4 0h10M4 18h10m4 0h2M11 4h4v4h-4zM6 10h4v4H6zM14 16h4v4h-4z',
 help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 4 2.8q-1 .5-1 2.2m0 3v.2',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',reset:'M4 4v6h6M4 10a8 8 0 1 1 1 7',
 spin:'M18 9c7 3 3 8-6 8S-1 12 5 9m4-3 5 3-5 3V6Z',tag:'M3 4h10l8 8-9 9-9-9zM8 8h.1',
 stack:'m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
 cut:'M12 2v20M9 4a8 8 0 0 0 0 16M15 4a8 8 0 0 1 0 16M15 9l3-3m-3 8 5-5m-5 10 5-5',
 heart:'M12 21 3 12C-2 4 8 1 12 7c4-6 14-3 9 5z',share:'M12 15V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2',
 camera:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 compare:'M2 7h19l-4-4m5 14H3l4 4M12 4v16',
 bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
 arrow:'M20 12H4m7 7-7-7 7-7',
 dna:'M5 3c0 11 14 7 14 18M19 3C19 14 5 10 5 21M6 6h12M6 18h12M9 9h6m-6 6h6',
 air:'M2 8h11a3 3 0 1 0-3-3M2 12h17a2 2 0 1 0-2-2M4 16h11a3 3 0 1 1-3 3',
 eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 close:'M5 5l14 14M19 5 5 19',play:'M6 4v16l13-8z',pause:'M8 4v16m8-16v16',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 note:'M4 3h16v18H4zM8 8h8m-8 4h8m-8 4h4',check:'M4 12l5 5L20 6',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l4 2'
};
const I=k=>icons[k]?`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`:'';
function btn(a,t,k='',cl='',v='',tip=t){return `<button type="button" class="${cl}" data-a="${a}" data-v="${esc(v)}" title="${esc(tip)}" aria-label="${esc(tip)}">${I(k)}${t}</button>`}
const sq=(a,k,t,v='',on=false)=>btn(a,'',k,'square '+(on?'on':''),v,t),pick=(o,v)=>o===v?' selected':'',on=b=>b?' on':'',shuffle=a=>{let b=[...a];for(let i=b.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const title=(a,b='',c='')=>`<div class="pageTitle"><div><h1>${a}</h1>${b?`<p>${b}</p>`:''}</div>${c}</div>`;
let db={seen:[],done:[],fav:[],notes:{},wrong:[],correct:[],scores:[],theme:0,accent:'',size:16,quality:1,light:1,sound:false,names:false,master:[],streak:0,date:'',days:1};
try{Object.assign(db,JSON.parse(localStorage.getItem('bioverse-sa-1')||'{}'))}catch{}
let persistent=true;
const save=()=>{try{localStorage.setItem('bioverse-sa-1',JSON.stringify(db))}catch{persistent=false}};
function xp(){return db.seen.length*5+db.done.length*20+db.correct.length*10+db.master.length*3}
const themes=[['الزمرد','#071311','#0e211e','#132b26','#254039','#ebf7f1','#a1bdb2','#68efb5','#09231f'],['المحيط','#061423','#0e243a','#17344d','#2b455d','#edf8ff','#adc8e2','#68d6ff','#0b2540'],['الفضاء','#110f20','#201b33','#302749','#463e60','#fff4fc','#c3b5db','#d0acff','#211b39'],['المختبر','#eff6f3','#ffffff','#e2efea','#bfd4ce','#102623','#435e56','#1aa679','#153d34'],['أسود','#000','#0d0d0d','#171717','#333','#fff','#bcbcbc','#b3eb87','#0b1212']];
function theme(){
 let t=themes[db.theme],r=document.documentElement;
 ['bg','panel','shade','border','text','sub','mint','scene'].forEach((k,i)=>r.style.setProperty('--'+k,t[i+1]));
 r.style.colorScheme=db.theme===3?'light':'dark';r.style.setProperty('--base',db.size+'px');if(db.accent)r.style.setProperty('--mint',db.accent);
 let [a,b,c]=(db.accent||t[7]).match(/../g).map(x=>parseInt(x,16));r.style.setProperty('--ink',a*.299+b*.587+c*.114>143?'#051d16':'#ffffff')
}
let page='atlas',id='hopper',view={},timer,stop=()=>{},session=0;
const current=()=>species.find(s=>s.id===id),actions={},thumbs={};
function thumb(s){
 if(!thumbs[s.id]){let cv=document.createElement('canvas');cv.width=310;cv.height=180;render(cv,model(s.id),{mode:['para','euglena','amoeba','plant','animal','bact','virus','alga'].includes(s.id)?'all':'out',pitch:['butterfly','spider','crab','centi','milli','beetle','lady'].includes(s.id)?1.19:.35,yaw:-.21,zoom:s.id==='butterfly'?.81:1.06});thumbs[s.id]=cv.toDataURL()}
 return thumbs[s.id]
}
const tile=s=>`<button data-a="open" data-v="${s.id}" class="tile${on(s.id===id)}">${s.id===id?'<i class="led"></i>':''}<img loading="lazy" alt="" src="${thumb(s)}"><b>${db.names?s.en:s.name}</b><small>${s.group}</small></button>`;
const navs=[['atlas','الأطلس'],['book','المنهج'],['lab','المختبر'],['study','التدريب'],['progress','تقدّمي']];
function header(){
 $('#top').innerHTML=`<button class="brand" data-a="go" data-v="atlas" aria-label="BioVerse"><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#123b32"/><path transform="rotate(32 32 32)" stroke="var(--mint)" fill="none" stroke-width="4" stroke-linecap="round" d="M18 7c0 25 28 24 28 50M46 7c0 25-28 24-28 50M19 12h26M23 21h18M19 52h26M23 43h18"/></svg><span>Bio<span>Verse</span></span></button><nav>${navs.map(([k,v])=>btn('go',v,k,on(k===page),k)).join('')}</nav><div class="tools">${btn('go',xp()+' XP','bolt','score','progress','نقاط الخبرة')}${btn('shareQR','<span>باركود</span>','qr','edge qrTop','home','شارك بالباركود')}${sq('find','search','بحث في الأطلس والمنهج')}${sq('prefs','gear','الإعدادات')}${btn('guide','<span class="compact">الشرح</span>','help','edge','', 'الشرح · Read Me')}</div>`
}
function modal(t,html){silence();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});pop.innerHTML=`<div class="line"><h2>${t}</h2>${sq('close','close','إغلاق')}</div>${html}`;if(!pop.open)pop.showModal();pop.scrollTop=0}
function toast(t){let e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>e.classList.remove('show'),2400)}
function leave(p){silence();stop();stop=()=>{};session++;pop.close();page=p;header();window.scrollTo(0,0)}
function go(p){({atlas,book,lab,study,progress}[p]||atlas)()}
function unique(a,v){if(!a.includes(v))a.push(v)}
function tone(ok){if(!db.sound)return;try{let ctx=new AudioContext(),o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=ok?640:210;o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.054,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.2);o.start();o.stop(ctx.currentTime+.21);o.onended=()=>ctx.close()}catch{}}
function defaults(s){
 return {yaw:-.26,pitch:['butterfly','spider','crab','centi','milli','beetle','lady'].includes(s.id)?1.06:.27,zoom:s.id==='butterfly'?.84:1.02,dx:0,dy:0,mode:['para','amoeba','plant','animal','alga','euglena','bact','virus'].includes(s.id)?'all':'out',opacity:1,split:0,selected:'',labels:true,spin:false,run:false,cut:false,iso:false,hidden:[],tab:0}
}
function drag(canvas,m,refresh,click){
 let pts=new Map(),prev,dist,travel=0;
 function xy(e){let r=canvas.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);prev=pts.get(e.pointerId);travel=pts.size>1?99:0;dist=0};
 canvas.onpointermove=e=>{if(!pts.has(e.pointerId))return;let cur=[e.clientX,e.clientY];pts.set(e.pointerId,cur);
 if(pts.size>1){let [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(dist&&d)m.zoom=Math.min(3.6,Math.max(.42,m.zoom*d/dist));dist=d;travel=99}
 else{let x=cur[0]-prev[0],y=cur[1]-prev[1];travel+=Math.abs(x)+Math.abs(y);if(e.shiftKey){m.dx+=x/canvas.clientWidth;m.dy+=y/canvas.clientHeight}else{m.yaw+=x*.012;m.pitch+=y*.012}}
 prev=cur;refresh(true)};
 canvas.onpointerup=e=>{if(travel<5&&pts.size===1)click(...xy(e));pts.delete(e.pointerId);prev=[...pts.values()][0];refresh()};
 canvas.onpointercancel=()=>{pts.clear();refresh()};
 canvas.onwheel=e=>{e.preventDefault();m.zoom=Math.max(.42,Math.min(3.6,m.zoom*Math.exp(-e.deltaY*.0015)));refresh(true) };
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();m[/Up|Down/.test(e.key)?'pitch':'yaw']+=/Up|Right/.test(e.key)?.16:-.16;refresh()}}
}
const layers={out:'الخارج',all:'كل الطبقات',inside:'الأجزاء الداخلية',digest:'الهضم',nerve:'الأعصاب',blood:'الدوران',waste:'الإخراج',lung:'الرئة',muscle:'العضلات',breath:'التنفس'};
let scene,clickPart=null;
function atlas(spec=id,opts={},test=null){
 id=species.some(s=>s.id===spec)?spec:'hopper';let s=current();unique(db.seen,id);save();leave(test?'study':'atlas');view={...defaults(s),...opts};let m=view,items=model(id),keys=[...new Set(items.map(o=>o.k))],modes=[...new Set(items.map(o=>o.layer))];
 if(modes.length>1)modes=[...new Set(['out','all','inside',...modes])];
 if(!modes.includes(m.mode))m.mode=modes[0];
 let similar=species.filter(k=>k.group===s.group&&k.id!==id),featured=['hopper','bee','butterfly','spider','lobster','snail','para','mush','jelly','octo'].map(i=>species.find(k=>k.id===i));
 let shelf=[...new Set([s,...featured,...similar,...species])];
 clickPart=test;
 app.innerHTML=`<div class="pageTitle"><div><div class="bread">أحياء ١　 /　 ${s.group}</div><h1>${test?'تحدّي التشريح':'الأطلس ثلاثي الأبعاد'}</h1></div><div class="tools">${test?btn('go','إنهاء التدريب','close','secondary','study'):btn('compare','مقارنة','compare','secondary')+btn('library','الكائنات · '+species.length,'grid','primary')}</div></div>
 <div class="layout"><section class="stage" id="stage">
 <div class="space"><div class="orbit"></div><canvas id="world" tabindex="0" aria-label="مجسم ${s.name}، استخدم الأسهم لتدويره"></canvas><div class="callouts"></div>
 <div class="badge"><i class="led"></i>نموذج تعليمي　/　3D</div>
 <div class="stagebtns">${sq('zoom','plus','تكبير',1.19)}${sq('zoom','minus','تصغير',.84)}${sq('reset','reset','إعادة الضبط')}${sq('full','expand','ملء الشاشة')}${sq('snap','camera','حفظ صورة')}${test?'':sq('extra','grid','خيارات العرض والتصدير')}</div>
 <span class="axis" id="degree"></span><div class="hint">اسحب للتدوير　·　اضغط على جزء لاستكشافه</div></div>
 <div class="dock"><div class="line"><div class="tools">${btn('toggle','دوران','spin',on(m.spin),'spin')}${test?'':btn('toggle','أسماء','tag',on(m.labels),'labels')}${btn('toggle','مقطع','cut',on(m.cut),'cut')}${btn('toggle','حركة','play',on(m.run),'run')}</div>
 <select id="mode" aria-label="طبقة التشريح">${modes.map(k=>`<option value="${k}"${pick(k,m.mode)}>${layers[k]}</option>`).join('')}</select></div>
 <div class="line sliders"><label>${I('stack')} تفكيك<input id="split" type="range" min="0" max="1" step=".01" value="${m.split}"></label><label>${I('eye')} عتامة<input id="opacity" type="range" min=".05" max="1" step=".01" value="${m.opacity}"></label></div></div></section>
 <aside class="rail" id="rail"></aside></div>
 ${test?'':`<div class="line subhead"><h2>استكشف الكائنات</h2>${btn('library','عرض الكل','arrow')}</div><div class="strip">${shelf.slice(0,12).map(tile).join('')}</div>`}`;
 const cv=$('#world'),holder=$('.callouts');
 let phase=0,raf,snap,debounce,last=0,destroyed=false,queued=false;
 function draw(low=false){
  if(destroyed||!cv.clientWidth)return;
  let factor=Math.min(low?740:1300*db.quality,cv.clientWidth*(low?1:Math.min(2,devicePixelRatio+0.35)))/cv.clientWidth;
  let w=Math.round(cv.clientWidth*factor),h=Math.round(cv.clientHeight*factor);
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  snap=render(cv,items,{...m,light:db.light,mode:m.cut&&m.mode==='out'?'all':m.mode,flow:m.run?phase*.38:0});
  $('#degree').textContent=Math.round(m.zoom*100)+'%   /   '+((Math.round(m.yaw*57.296)%360+360)%360)+'°';
  if(m.labels&&!test&&!m.spin&&!m.run&&!m.iso&&!low)pins(snap.points);else holder.innerHTML='';
 }
 function pins(points){
  let W=cv.clientWidth,H=cv.clientHeight,all=Object.keys(points),want=([m.selected,...(hopPins[id]||['head','eye','legs','abd','wing','feel','body','foot','shell','nucleus','ceph','claw','stalk','cap','mycel']),...all]);
  if(m.mode!=='out'&&m.mode!=='all')want=[m.selected,...keys.filter(k=>items.find(o=>o.k===k).layer!=='out'),...want];
  let group=[...new Set(want)].filter(k=>points[k]&&points[k].x>.04&&points[k].x<.96&&points[k].y>.06&&points[k].y<.94).slice(0,W<520?3:5).sort((a,b)=>points[a].x-points[b].x);
  let labels='',lines='';
  group.forEach((k,i)=>{let p=points[k],x=p.x*W,y=p.y*H,X=W*(.156+.688*i/Math.max(1,group.length-1)),Y=i%2?(H-48):Math.max(64,H*.153);
   lines+=`<path d="M${x} ${y} L${X} ${Y}" stroke="#b2eed990" fill="none"/><circle cx="${x}" cy="${y}" r="3.8" stroke="#0a2421" fill="${m.selected===k?'#ffe991':'#a2ffda'}"/>`;
   labels+=`<button data-a="part" data-v="${k}" class="pin${on(k===m.selected)}" style="right:${W-X}px;top:${Y}px">${partText(id,k)[0]}</button>`});
   holder.innerHTML=`<svg class="arrows">${lines}</svg>`+labels
 }
 function refresh(low=false){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;draw(low)})}clearTimeout(debounce);if(low)debounce=setTimeout(()=>draw(),140)}
 function animate(t){if(destroyed)return;if(t-last>42&&(m.spin||m.run)&&!document.hidden&&!pop.open){if(m.spin)m.yaw+=.021*(db.speed||1);if(m.run){phase+=.16*(db.speed||1);items=model(id,phase)}draw(true);last=t}raf=requestAnimationFrame(animate)}
 function select(k){if(test){test.pick(k);return}silence();if(db.autoRead)guidePart(k);m.selected=k;m.tab=1;m.iso=false;m.hidden=m.hidden.filter(h=>h!==k);let layer=items.find(o=>o.k===k).layer;if(layer!=='out'&&m.mode!==layer&&m.mode!=='inside')m.mode=layer;if(layer==='out'&&!['out','all'].includes(m.mode))m.mode='out';$('#mode').value=m.mode;rail();refresh()}
 function rail(){
  if(test)return test.show();
  let k=m.selected,f=db.fav.includes(id),desc=partText(id,k),l=lessons[s.lesson-1];
  $('#rail').innerHTML=`<div class="line"><span class="tag">${s.group}</span><div class="tools">${sq('fav','heart','حفظ في المفضلة','',f)}${sq('note','note','ملاحظاتي')}${sq('share','share','مشاركة المشهد')}</div></div>
  <h2>${s.name}</h2><div class="en" style="text-align:right">${s.en}</div>
  <div class="tabs">${['نظرة عامة','الأجزاء','التكاثر'].map((v,i)=>btn('tab',v,'',on(m.tab===i),i)).join('')}</div>
  ${m.tab===0?`<div class="row">${btn('speakBio','▶ استمع','','secondary')}${btn('englishName','English','','edge')}${btn('voicePanel','الصوت','','edge')}</div><p class="bio">${s.info}</p>${stat('air','تبادل الغازات',s.gas)}${stat('dna','التكاثر ودورة الحياة',s.rep)}<div class="divider small">الأجزاء التفاعلية • ${keys.length}　·　${l.name}</div>`:m.tab===1?`<div class="parts">${keys.map(key=>btn('part',partText(id,key)[0],'',on(k===key),key)).join('')}</div>${k?`<div class="topic"><b class="accent">${desc[0]}</b><p>${desc[1]}</p><div class="row">${btn('speakPart','▶ استمع للوظيفة','','secondary')}${btn('voicePanel','الصوت','','edge')}</div><div class="row partactions">${btn('iso',m.iso?'إظهار الجسم':'عزل','eye','edge')}${btn('hide','إخفاء','cut','edge')}</div></div>`:'<p class="topgap">اختر اسم جزء أو اضغط عليه في المجسّم.</p>'}${m.hidden.length?btn('restore','إظهار المخفي','reset','secondary'):''}`:`<p>${s.rep}</p><div class="topic">${reproHint(s)}</div>${btn('life','دورات الحياة','play','tint wide')}`}
  <div class="actions">${btn('anatomy','اختبرني','study','primary wide')}${btn('lesson','شرح الدرس','book','secondary wide',s.lesson)}</div>`
 }
 $('#mode').onchange=e=>{silence();m.mode=e.target.value;m.iso=false;m.selected='';refresh();rail()};
 for(let k of ['opacity','split'])$('#'+k).oninput=e=>{m[k]=+e.target.value;refresh(true)};
 drag(cv,m,refresh,(x,y)=>{let k=snap?.pick(x,y);if(k)select(k)});
 let ro=new ResizeObserver(()=>refresh());ro.observe(cv);scene={refresh,cv,rail,select,keys,modes,draw};
 stop=()=>{destroyed=true;cancelAnimationFrame(raf);clearTimeout(debounce);ro.disconnect()};
 rail();draw();raf=requestAnimationFrame(animate)
}
const hopPins={hopper:['wing','jump','thorax','legs','eye'],para:['nucleus','micro','groove','pump','cilia'],euglena:['nucleus','plastid','spot','flag'],amoeba:['nucleus','pseudo','pump']};
function stat(icon,label,v){return `<div class="stat">${I(icon)}<div><small>${label}</small><b>${v}</b></div></div>`}
function reproHint(s){return s.group==='الفطريات'?'البوغ خلية قادرة على النمو في وسط مناسب. قد ينتج عن تكاثر جنسي أو لاجنسي.':s.group==='الحشرات'?'وجود طور العذراء يميّز التحول الكامل. في التحول غير الكامل تشبه الحورية البالغ وتنسلخ عدة مرات.':s.group==='الطلائعيات'||s.id==='bact'?'راقب عدد الأفراد. بعد الانقسام توجد خليتان، أما تبادل المادة الوراثية وحده فلا يزيد العدد.':s.id==='virus'?'لا يتكاثر الفيروس ذاتيًا، بل يعتمد على آليات الخلية المضيفة.':'التكاثر الجنسي يجمع أمشاجًا. التكاثر اللاجنسي لا يتطلب اندماج الأمشاج.'}
function library(){
 modal('مكتبة الكائنات',`<div class="stack"><input placeholder="ابحث بالاسم أو المجموعة" id="lookup"><div class="row" id="filters"></div><div class="tiles" id="found"></div></div>`);
 let group='الكل';function update(){let q=$('#lookup').value.trim().toLowerCase();
 $('#filters').innerHTML=['الكل','المفضلة',...new Set(species.map(s=>s.group))].map(g=>btn('filter',g,'','pill'+on(group===g),g)).join('');
 $('#found').innerHTML=species.filter(s=>(group==='الكل'||group===s.group||group==='المفضلة'&&db.fav.includes(s.id))&&[s.name,s.en,s.group].join(' ').toLowerCase().includes(q)).map(tile).join('')||'<p>لا توجد نماذج مطابقة.</p>'}
 actions.filter=v=>{group=v;update()};$('#lookup').oninput=update;update()
}
function normal(s){return s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[ً-ْ]/g,'').replace(/ة/g,'ه')}
function find(){
 modal('ابحث واسأل',`<div class="stack"><input type="search" id="query" placeholder="مثلاً خياشيم، أبواغ، كيف تتنفس الجرادة؟"><small>بحث محلي في الكائنات والمفردات، يحاول مطابقة الكلمات المهمة.</small><div id="res" class="stack"></div></div>`);
 const all=[...species.map(s=>[s.name,s.group+' • '+s.gas+' • '+s.rep,'open',s.id,s.en+' '+s.info]),...bank.map(b=>[b.term,b.desc,'lesson',b.l,lessons[b.l-1].name])];
 $('#query').oninput=()=>{let words=normal($('#query').value).replace(/[؟?،]/g,'').split(' ').map(w=>w.replace(/^ال/,'')).filter(w=>w.length>2);
 $('#res').innerHTML=all.map(([t,d,a,v,e])=>{let hay=normal(t+' '+d+' '+e);return {t,d,a,v,score:words.reduce((n,w)=>n+(normal(t).includes(w)?4:hay.includes(w)?1:0),0)}}).filter(b=>b.score).sort((a,b)=>b.score-a.score).slice(0,20).map(b=>btn(b.a,`<b>${b.t}</b><p>${b.d}</p>`,'','cardbtn',b.v,b.t)).join('')||'<p>اكتب اسمًا أو مصطلحًا من ثلاثة أحرف فأكثر.</p>'};$('#query').focus()
}
function prefs(){
 modal('تخصيص التجربة',`<div class="stack">${btn('voicePanel','صوت الشرح والتجربة','','secondary')}<b>المظهر</b><div class="row">${themes.map((t,i)=>btn('theme',`<i class="led" style="background:${t[7]}"></i>${t[0]}`,'','secondary'+on(i===db.theme),i,t[0])).join('')}</div><label class="line">لون التمييز<input type="color" id="accent" value="${db.accent||themes[db.theme][7]}"></label>
 ${[['size','حجم الخط',14,20,1],['light','إضاءة المجسم',.6,1.5,.05],['quality','جودة العرض',.45,1.35,.05]].map(([k,n,a,b,d])=>`<label class="line">${n}<input type="range" min="${a}" max="${b}" step="${d}" value="${db[k]}" id="pref-${k}"></label>`).join('')}
 <label><input id="names" type="checkbox" ${db.names?'checked':''}> الأسماء الإنجليزية في بطاقات الكائنات</label><label><input id="sound" type="checkbox" ${db.sound?'checked':''}> أصوات التصحيح</label><small>يُحفظ التقدّم على هذا المتصفح فقط. لا يتطلب تسجيل دخول.</small>${btn('close','تم','check','primary')}</div>`);
 ['size','light','quality','names','sound','accent'].forEach(k=>$('#'+(['size','light','quality'].includes(k)?'pref-':'')+k).oninput=e=>{db[k]=e.target.type==='checkbox'?e.target.checked:k==='accent'?e.target.value:+e.target.value;save();theme();if($('#world'))scene.refresh();if(k==='names'&&$('.strip'))$$('.tile').forEach(el=>{let s=species.find(x=>x.id===el.dataset.v);el.querySelector('b').textContent=db.names?s.en:s.name})})
}
function exportFile(url,filename){let a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove()}
Object.assign(actions,{go,library,find,prefs,open:v=>atlas(v),close:()=>pop.close(),part:k=>scene.select(k),tab:i=>{view.tab=+i;scene.rail()},
 theme:i=>{db.theme=+i;db.accent='';theme();save();prefs()},zoom:v=>{view.zoom=Math.max(.42,Math.min(3.6,view.zoom*v));scene.refresh()},
 toggle:(k,el)=>{view[k]=!view[k];el.classList.toggle('on',view[k]);scene.refresh()},
 reset:()=>{Object.assign(view,defaults(current()));if(clickPart)view.labels=false;for(let k of ['mode','split','opacity'])$('#'+k).value=view[k];$$('[data-a="toggle"]').forEach(e=>e.classList.toggle('on',!!view[e.dataset.v]));scene.rail();scene.refresh()},
 iso:()=>{view.iso=!view.iso;scene.rail();scene.refresh()},hide:()=>{unique(view.hidden,view.selected);view.selected='';view.iso=false;scene.rail();scene.refresh()},restore:()=>{view.hidden=[];scene.rail();scene.refresh()},
 full:async()=>{let el=$('#stage');try{if(document.fullscreenElement)await document.exitFullscreen();else await el.requestFullscreen()}catch{el.classList.toggle('maxed')}},
 snap:()=>{scene.draw();let c=document.createElement('canvas'),v=scene.cv;c.width=v.width;c.height=v.height;let g=c.getContext('2d');g.fillStyle='#0a221f';g.fillRect(0,0,c.width,c.height);g.drawImage(v,0,0);g.fillStyle='#80efbc';g.font='bold '+Math.max(14,c.width/40)+'px Arial';g.fillText('BioVerse  •  '+current().name+(view.selected?'  •  '+partText(id,view.selected)[0]:''),17,c.height-18);exportFile(c.toDataURL(),'BioVerse-'+id+'.png')},
 fav:()=>{db.fav=db.fav.includes(id)?db.fav.filter(x=>x!==id):[...db.fav,id];save();scene.rail()},
 note:()=>{let key=id+':'+view.selected;modal('ملاحظات • '+(view.selected?partText(id,view.selected)[0]:current().name),`<textarea maxlength="2000" id="memo" placeholder="اكتب ما تبي تتذكره…">${esc(db.notes[key])}</textarea>${btn('keep','حفظ','check','primary wide',key)}`)},
 keep:k=>{db.notes[k]=$('#memo').value.trim();save();pop.close();toast('حُفظت الملاحظة')},
 share:async()=>{let m=view,q=new URLSearchParams({id,k:m.selected,m:m.mode,y:m.yaw.toFixed(3),p:m.pitch.toFixed(3),z:m.zoom.toFixed(2),s:m.split,a:m.opacity,c:+m.cut});let src=location.href.split('#')[0]+'#'+q;
 if(location.protocol==='file:'){modal('المشهد المحلي',`<p>بعد نشر الموقع ستقدر ترسل رابط المشهد. الآن احفظ رمز المشهد وألصقه في نهاية عنوان النسخة نفسها.</p><input dir="ltr" class="wide" value="#${esc(q)}" readonly>`);return}
 try{await navigator.clipboard.writeText(src);toast('نُسخ رابط المشهد')}catch{modal('رابط المشهد',`<input class="wide" readonly value="${esc(src)}">`)}},
 guide:()=>modal('دليل الاستخدام · Read Me',`<div class="stack"><p>من زر الباركود شارك الموقع أو مشهد الأطلس مع الصف. اضغط «الصوت» لاختيار صوت الشرح وتجربته وتفعيل القراءة عند اختيار جزء. ابدأ بالأطلس، ثم جرّب نموذجًا من المكتبة.</p>${[['تدوير وتكبير','اسحب المجسم أو استخدم أسهم لوحة المفاتيح. كبّر بإصبعين أو بعجلة الفأرة. حرّك موضعه بالضغط على Shift مع السحب.'],['كشف الأجزاء','اختر طبقة من القائمة. التفكيك يباعد الأجزاء، والعتامة تغيّر وضوح السطح، والمقطع يخفي الجزء الأمامي من الغلاف.'],['ادرس عضوًا','اضغط على الجزء لقراءة وظيفته، ثم اعزله أو أخفه، أو احفظ ملاحظة. إعادة الضبط تعيد المشهد كما بدأ.'],['استعد للاختبار','في المنهج اقرأ ملخصًا ثم اختبر نفسك. في التدريب ستجد البطاقات ومراجعة الأخطاء واختبار التشريح. لإخفاء الحل عن الصف عطّل الأسماء واستخدم ملء الشاشة.'],['التجارب','من المختبر اختر العيون أو التوارث أو المقارنة أو دورات الحياة. المحاكاة للتوضيح وليست قياسات حقيقية.'],['التقدم والخصوصية','كل نموذج جديد ٥ نقاط والدرس ٢٠ والإجابة الصحيحة الأولى ١٠. البيانات محلية ولا تُرسل لأي حساب. تنزيل ملف التقدم يحفظ نسخة احتياطية.']].map(([a,b])=>`<div><b class="accent">${a}</b><p>${b}</p></div>`).join('')}${btn('sources','المصادر وحدود المحاكاة','book','secondary')}</div>`),
 sources:()=>modal('المصادر وحدود المحاكاة',`<div class="stack"><p>ملخص مستقل ومراجعة لأحياء ١ السعودي وفق ترتيب الفصول الثمانية في كراسة الأستاذ عبدالرحمن الثقفي، أوراق «الاكتشاف»، ومفردات الفصول ١–٨. أرقام صفحات الكتاب وفق الكراسة. التصنيفات المدرسية قد تختلف عن التصنيفات الحديثة.</p><p>النماذج مرسومة رياضيًا. الألوان والأحجام اصطلاحية. تظهر أجزاء مختارة فقط، والمسارات الداخلية توضح الوظيفة والموضع التقريبي ولا تصلح مرجعًا للتشريح الدقيق. الحركات توضيحية، ولا تمثل محاكاة فسيولوجية أو بصرية دقيقة.</p><a target="_blank" rel="noopener" href="https://openstax.org/books/biology-2e/pages/28-6-superphylum-ecdysozoa-arthropods">OpenStax · المفصليات</a><a target="_blank" rel="noopener" href="https://ask.ifas.ufl.edu/publication/4H419.pdf">جامعة فلوريدا · نحل العسل</a><a target="_blank" rel="noopener" href="https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits">OpenStax · الوراثة المندلية</a><p>الأسئلة تدريبية من صياغة المشروع ولا تمثل أسئلة رسمية من هيئة تقويم التعليم والتدريب.</p></div>`)
})

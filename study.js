const pct=(n,d)=>Math.round(n/Math.max(1,d)*100),bar=n=>`<div class="bar"><i style="width:${n}%"></i></div>`;
function book(){
 leave('book');app.innerHTML=title('منهج أحياء ١','٨ فصول　•　٢٠ درسًا　•　'+bank.length+' بطاقة مراجعة',btn('dictionary','قاموس المفردات','book','primary'))+
 `<div class="grid two">${units.map((u,i)=>{let list=lessons.filter(l=>l.u===i+1),n=list.filter(l=>db.done.includes(l.n)).length;
 return `<section class="chapter box"><div class="line"><div><small class="accent">الفصل ${i+1}　•　${n} من ${list.length}</small><h2>${u}</h2></div><img class="lessonPic" src="${thumb(species.find(s=>s.id===list[0].id))}" alt=""></div>${bar(pct(n,list.length))}${list.map(l=>btn('lesson',`<span>${l.name}</span><small>ص ${l.p}</small>`,db.done.includes(l.n)?'check':'','',l.n,l.name)).join('')}${btn('unit','اختبار الفصل · ٧ أسئلة','study','tint',i+1)}</section>`}).join('')}</div>`
}
function lesson(n){
 const l=lessons[+n-1];leave('book');
 app.innerHTML=`<div class="book">${title(l.name,'الفصل '+l.u+' • '+units[l.u-1]+'　/　ص '+l.p,btn('go','كل الدروس','book','secondary','book'))}
 <div class="box"><div class="row">${btn('open','استكشف المجسم','atlas','primary',l.id)}${btn('deck','راجع ببطاقات','stack','secondary',l.n)}${btn('readLesson','▶ استمع للدرس','','secondary',l.n)}${btn('voicePanel','الصوت','','edge')}${btn('lessonquiz','تدرّب','study','secondary',l.n)}</div>
 <p class="reading topgap">${l.body}</p><h2 class="divider">مصطلحات وأمثلة</h2>${l.facts.map(([t,d])=>`<div class="fact"><strong>${t}</strong><span>${d}</span></div>`).join('')}</div>
 <div class="line topgap">${btn('done',db.done.includes(l.n)?'مكتمل':'أتممت الدرس','check','primary',l.n)}${l.n<20?btn('lesson','الدرس التالي','arrow','secondary',l.n+1):btn('go','التدريب','study','secondary','study')}</div>
 <div class="strip topgap">${species.filter(s=>s.lesson===l.n||s.id===l.id).map(tile).join('')}</div></div>`
}
function dictionary(){
 leave('book');app.innerHTML=title('قاموس المفردات','ابحث بالاسم أو بجزء من التعريف.',btn('go','المنهج','book','secondary','book'))+`<div class="box"><input class="wide" id="word" placeholder="مثلاً الفجوة المنقبضة"><div id="defs"></div></div>`;
 let update=()=>$('#defs').innerHTML=bank.filter(f=>normal(f.term+f.desc).includes(normal($('#word').value))).map(f=>`<div class="fact"><strong>${f.term}</strong><span>${f.desc} ${btn('lesson','فصل '+f.u,'','pill',f.l)}</span></div>`).join('')||'ما لقينا نتيجة.';$('#word').oninput=update;update()
}
function saveScore(t,right,total){db.scores.unshift({t,right,total,date:new Date().toLocaleDateString('ar-SA')});db.scores=db.scores.slice(0,80);save();header()}
function study(){
 leave('study');app.innerHTML=title('استعدّ للاختبار','تدرّب على مفردات المنهج ورسوماته. تتغير الخيارات في كل جولة.')+`<div class="grid two"><div class="box stack"><h2>اختبار مخصّص</h2><label>النطاق　<select id="unit"><option value="0">كل المقرر</option><option value="47">الفصول ٤ إلى ٧</option>${units.map((u,i)=>`<option value="${i+1}">${i+1} · ${u}</option>`).join('')}</select></label><div class="row"><label>الأسئلة　<select id="count"><option>7</option><option>10</option><option>15</option><option>20</option></select></label><label>الصيغة　<select id="kind"><option value="mix">منوّع</option><option value="choice">اختيارات</option><option value="tf">صح وخطأ</option></select></label></div><label><input type="checkbox" id="timed"> مؤقت • ٤٥ ثانية لكل سؤال ضمن وقت إجمالي</label>${btn('custom','ابدأ الاختبار','study','primary')+btn('miss','راجع أخطائي ('+db.wrong.length+')','reset','secondary')}</div>
 <div class="box stack"><h2>مراجعة سريعة</h2><p>تبدأ بالمفردات التي لم تتقنها بعد. اختر مدة المراجعة وانتقل بين البطاقات على راحتك.</p><div class="row">${[5,15,30,60].map(v=>btn('minutes',v+' د','clock','secondary',v)).join('')}</div>${btn('deck','كل البطاقات','stack','secondary',0)+btn('identify','تحدي اكتشف الكائن','eye','secondary')+btn('anatomy','تحدي التشريح • '+current().name,'atlas','primary')+btn('assemble','أعد تركيب النموذج','grid','secondary')}</div></div>`
}
function report(t,right,total,again,errors=[]){
 saveScore(t,right,total);app.innerHTML=`<div class="book box center topgap"><div class="ratio">${pct(right,total)}%</div><h1>${right} من ${total}</h1><p>${t}</p>${bar(pct(right,total))}<div class="row center topgap">${btn('again','أعد التدريب','reset','primary')+btn('go','التدريب','study','secondary','study')+btn('go','تقدمي','progress','secondary','progress')}</div>${errors.map(f=>`<div class="topic"><b>${f.term}</b><p>${f.desc}</p>${f.l?btn('lesson','افتح الدرس','book','secondary',f.l):''}</div>`).join('')}</div>`;actions.again=again
}
function quiz(pool=bank,count=7,kind='mix',timed=false,t='تدريب تحصيلي'){
 if(!pool.length)return toast('ما عندك أخطاء محفوظة حاليًا');
 leave('study');let seq=shuffle(pool).slice(0,count),i=0,right=0,lock=false,errors=[],end=Date.now()+seq.length*45000,clock;
 function finish(){clearInterval(clock);report(t,right,seq.length,()=>quiz(pool,count,kind,timed,t),[...errors,...seq.slice(i+(lock?1:0))])}
 function tick(){let left=Math.ceil((end-Date.now())/1000);if(left<=0)return finish();if($('#time'))$('#time').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
 function question(){
 if(i>=seq.length)return finish();lock=false;let f=seq[i],options=shuffle(bank.filter(q=>q.l===f.l&&q.key!==f.key)).slice(0,3),tf=kind==='tf'||kind==='mix'&&i%3===2,truth=Math.random()<.5,values=tf?['صح','خطأ']:shuffle([f,...options]).map(q=>q.term),correct=tf?(truth?0:1):values.indexOf(f.term);
 app.innerHTML=`<div class="book">${title(t,'سؤال '+(i+1)+' من '+seq.length,`<div class="tools"><b id="time"></b>${btn('go','خروج','close','secondary','study')}</div>`)}<div class="box stack">${bar(pct(i,seq.length))}<small>${lessons[f.l-1].name}</small><h2 class="qa">${tf?(truth?f.term:options[0].term)+' — '+f.desc+'. صح أم خطأ؟':'ما المصطلح المناسب؟'}</h2>${tf?'':`<p class="reading">${f.desc}</p>`}<div class="grid two choices">${values.map((v,j)=>btn('answer',v,'','secondary',j)).join('')}</div><div id="feedback"></div></div></div>`;
 actions.answer=(v,el)=>{if(lock)return;lock=true;let ok=+v===correct;let choices=$$('.choices button');choices.forEach(e=>e.disabled=true);choices[correct].classList.add('correct');if(ok){right++;unique(db.correct,f.key);db.wrong=db.wrong.filter(k=>k!==f.key);db.streak++}else{el.classList.add('wrong');errors.push(f);unique(db.wrong,f.key);db.streak=0}tone(ok);save();header();$('#feedback').innerHTML=`<div class="topic"><b>${ok?'صحيح':'راجع الفرق'} · ${f.term}</b><p>${f.desc}</p>${!tf&&!ok?`<p>${values[v]} — ${options.find(o=>o.term===values[v])?.desc||''}</p>`:''}</div>${btn('next',i===seq.length-1?'اعرض النتيجة':'السؤال التالي','arrow','primary wide')}`};
 if(timed)tick()
 }
 actions.next=()=>{if(lock){i++;question()}};question();if(timed)clock=setInterval(tick,500);stop=()=>clearInterval(clock)
}
function deck(l=0,minutes=0){
 leave('study');let queue=shuffle(bank.filter(f=>!+l||f.l===+l)).sort((a,b)=>(db.master.includes(a.key)-db.master.includes(b.key))+(db.wrong.includes(b.key)-db.wrong.includes(a.key))),n=0,flipped=false,deadline=Date.now()+minutes*60000,handle;
 function draw(){
 if(!queue.length||minutes&&Date.now()>deadline){clearInterval(handle);app.innerHTML=title('انتهت المراجعة','راجعت '+n+' بطاقة.',btn('go','التدريب','arrow','primary','study'));return}
 let f=queue[0];app.innerHTML=`<div class="book">${title('بطاقات المراجعة',lessons[f.l-1].name,`<span id="time"></span>${btn('go','إنهاء','close','secondary','study')}`)}<button class="studyCard box wide" data-a="flip"><small>${flipped?f.term:'تذكّر التعريف'}</small><b>${flipped?f.desc:f.term}</b><small>اضغط لقلب البطاقة</small></button><div class="row center topgap">${btn('rate','أعدها قريبًا','reset','secondary',0)+btn('rate','أتقنتها','check','primary',1)}</div><p class="center topgap">باقي ${queue.length} بطاقة</p></div>`
 }
 actions.flip=()=>{flipped=!flipped;draw()};actions.rate=v=>{let f=queue.shift();if(+v)unique(db.master,f.key);else{db.master=db.master.filter(k=>k!==f.key);queue.splice(Math.min(4,queue.length),0,f)}n++;flipped=false;save();header();draw()};draw();
 if(minutes)handle=setInterval(()=>{let s=Math.ceil((deadline-Date.now())/1000);if(s<=0)draw();else if($('#time'))$('#time').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},500);stop=()=>clearInterval(handle)
}
function identify(){
 leave('study');let list=shuffle(species).slice(0,7),i=0,right=0,locked=false;
 function draw(){if(i===list.length)return report('اكتشف الكائن',right,i,identify);
 let s=list[i],a=shuffle([s,...shuffle(species.filter(v=>v.group!==s.group)).slice(0,3)]);
 locked=false;app.innerHTML=`<div class="book">${title('ما اسم هذا النموذج؟',(i+1)+' من ٧')}<div class="box"><canvas class="canvasLab" width="720" height="335" id="pic"></canvas><p>${s.info}</p><div class="grid two choices topgap">${a.map(v=>btn('guess',v.name,'','secondary',v.id)).join('')}</div><div id="continue"></div></div></div>`;
 render($('#pic'),model(s.id),defaults(s));actions.guess=(v,el)=>{if(locked)return;locked=true;let ok=s.id===v;tone(ok);if(ok)right++;else el.classList.add('wrong');$$('.choices button')[a.indexOf(s)].classList.add('correct');$('#continue').innerHTML=btn('another','التالي','arrow','primary wide topgap')}}
 actions.another=()=>{i++;draw()};draw()
}
function anatomy(){
 let s=current(),o=model(id),keys=[...new Set(o.filter(a=>a.layer==='out'||a.layer==='inside').map(a=>a.k))],seq=shuffle(keys).slice(0,5),i=0,right=0,msg='',bad=false;
 let test={show(){let f=seq[i];$('#rail').innerHTML=`<span class="tag">${i+1} من ${seq.length}</span><h2>حدّد ${partText(id,f)[0]}</h2><p class="topgap">اضغط على الجزء في نموذج ${s.name}، ودوّر المجسم عند الحاجة.</p><div class="topic">${msg||'تحسب الدرجة من أول محاولة.'}</div>${btn('skipPart','اكشف الإجابة','eye','secondary wide')}`},pick(k){if(k===seq[i]){if(!bad)right++;tone(true);advance()}else{bad=true;tone(false);msg='اخترت '+partText(id,k)[0]+'، جرّب مجددًا.';test.show()}}};
 function advance(){i++;bad=false;msg='';if(i===seq.length){leave('study');return report('تشريح '+s.name,right,i,anatomy)}setup()}
 function setup(){let inner=o.find(x=>x.k===seq[i]).layer==='inside';atlas(s.id,{labels:false,mode:inner?'inside':'out'},test)}
 actions.skipPart=()=>{bad=true;view.selected=seq[i];view.iso=true;scene.refresh();$('#rail').innerHTML=`<h2>${partText(id,seq[i])[0]}</h2><p>${partText(id,seq[i])[1]}</p>${btn('partNext','التالي','arrow','primary wide')}`};actions.partNext=advance;setup()
}
function assemble(){
 leave('study');let s=current(),objs=model(id),keys=shuffle([...new Set(objs.filter(o=>o.layer==='out').map(o=>o.k))]),seq=keys.slice(0,Math.min(5,keys.length)),i=0,right=0,bad=false;
 function step(){
 if(i===seq.length)return report('إعادة تركيب '+s.name,right,i,assemble);
 let k=seq[i];app.innerHTML=`<div class="book">${title('ركّب '+s.name,'اختر الجزء الذي يؤدي الوظيفة، أو اسحبه إلى المجسم.')}<div class="box stack"><canvas class="canvasLab" id="target" width="760" height="340"></canvas><h3>${partText(id,k)[1]}</h3><div class="row">${shuffle(seq.slice(i)).map(v=>`<button draggable="true" class="secondary" data-a="put" data-v="${v}">${partText(id,v)[0]}</button>`).join('')}</div><p id="status"></p></div></div>`;
 let c=$('#target');render(c,objs,{...defaults(s),hidden:seq.slice(i)});c.ondragover=e=>e.preventDefault();c.ondrop=e=>{e.preventDefault();actions.put(e.dataTransfer.getData('text/plain'))};$$('[draggable]').forEach(b=>b.ondragstart=e=>e.dataTransfer.setData('text/plain',b.dataset.v));
 actions.put=v=>{if(v!==k){bad=true;$('#status').textContent='راجع الوظيفة وجرّب جزءًا آخر.';return}if(!bad)right++;bad=false;i++;render(c,objs,{...defaults(s),hidden:seq.slice(i),selected:v});$('#status').textContent='صحيح، تم تركيب '+partText(id,v)[0];actions.put=()=>{};let stamp=session;setTimeout(()=>{if(stamp===session)step()},680)}
 }step()
}
function progress(){
 leave('progress');let sum=db.scores.reduce((n,v)=>n+v.right,0),total=db.scores.reduce((n,v)=>n+v.total,0);
 app.innerHTML=title('تقدّمي',persistent?'تُحفظ بياناتك على هذا الجهاز.':'التخزين غير متاح، صدّر تقدّمك قبل الإغلاق.',btn('backup','تنزيل التقدّم','note','secondary'))+
 `<div class="grid">${[[xp()+' XP','نقاط الخبرة'],[db.done.length+' / 20','الدروس المكتملة'],[db.seen.length+' / '+species.length,'نماذج استكشفتها'],[total?pct(sum,total)+'%':'—','دقة التدريبات']].map(([v,t])=>`<div class="box"><b dir="ltr" class="ratio">${v}</b><p>${t}</p></div>`).join('')}</div>
 <div class="grid two topgap"><div class="box stack"><h2>الإتقان حسب الإجابات</h2>${units.map((u,i)=>{let a=bank.filter(f=>f.u===i+1),n=a.filter(f=>db.correct.includes(f.key)&&!db.wrong.includes(f.key)).length;return `<div><div class="line"><span>${u}</span><small>${n} من ${a.length}</small></div>${bar(pct(n,a.length))}</div>`}).join('')}</div>
 <div class="box"><h2>الإنجازات</h2>${[['المستكشف',db.seen.length>0],['عشرة على التوالي',db.streak>=10],['مراجع نشيط',db.master.length>=10],['الدرجة الكاملة',db.scores.some(s=>s.total>=5&&s.total===s.right)],['قارئ المنهج',db.done.length===20]].map(([n,b])=>`<div class="stat ${b?'accent':'muted'}">${I(b?'check':'clock')}${n}</div>`).join('')}<p>تتابع الأيام • ${db.days}</p><h3 class="divider">آخر المحاولات</h3>${db.scores.slice(0,6).map(s=>`<p>${esc(s.t)} · ${s.right} من ${s.total}</p>`).join('')||'<p>ابدأ تدريبًا لتظهر نتيجتك هنا.</p>'}${btn('miss','أخطائي · '+db.wrong.length,'reset','secondary topgap')}</div></div>
 <h2 class="topgap">المفضلة والملاحظات</h2><div class="strip">${species.filter(s=>db.fav.includes(s.id)).map(tile).join('')||'<p>اضغط القلب في الأطلس لحفظ نموذج.</p>'}</div>${Object.entries(db.notes).filter(([k,v])=>v).map(([k,v])=>{let [s,p]=k.split(':');return `<div class="topic"><b>${species.find(x=>x.id===s).name} ${p?partText(s,p)[0]:''}</b><p>${esc(v)}</p></div>`}).join('')}`
}
Object.assign(actions,{dictionary,lesson,deck,anatomy,identify,assemble,done:n=>{if(db.done.includes(+n))db.done=db.done.filter(x=>x!==+n);else db.done.push(+n);save();lesson(n)},unit:u=>quiz(bank.filter(f=>f.u===+u),7,'mix',false,units[u-1]),lessonquiz:l=>quiz(bank.filter(f=>f.l===+l)),miss:()=>quiz(bank.filter(f=>db.wrong.includes(f.key)),20),minutes:m=>deck(0,+m),custom:()=>{let u=+$('#unit').value;quiz(bank.filter(f=>!u||f.u===u||u===47&&f.u>=4&&f.u<=7),+$('#count').value,$('#kind').value,$('#timed').checked)},backup:()=>{let url=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));exportFile(url,'BioVerse-progress.json');setTimeout(()=>URL.revokeObjectURL(url),2000)}})

const labList=[
 ['vision','كيف ترى الكائنات؟','eye','قارن مشهد الزهور وجرّب أدلة الرحيق فوق البنفسجية.'],
 ['life','التكاثر ودورات الحياة','dna','تتبّع التحول والأبواغ والتبرعم والانشطار.'],
 ['genetics','مختبر الوراثة','grid','غيّر الأليلات وتوقّع صفات الجيل التالي.'],
 ['compare','مقارنة مجسّمين','compare','دوّر كائنين معًا وقارن الوظائف والأعضاء.'],
 ['what','ماذا لو؟','bolt','غيّر شرطًا واحدًا وشاهد أثره المتوقع.'],
 ['journey','رحلة داخل الجسم','air','اتبع مسار الغذاء والهواء والإشارات في الجرادة.'],
 ['scope','مقياس الحياة','search','انتقل من الفيروسات المجهرية إلى الحيوانات.'],
 ['tree','شجرة التصنيف','stack','اكتشف المجموعات من صفاتها المشتركة.'],
 ['habitat','البيئات','atlas','اكتشف علاقة الكائن ببيئته وطريقة عيشه.']
];
function lab(){leave('lab');app.innerHTML=title('المختبر التفاعلي','غيّر متغيّرًا، لاحظ النتيجة، ثم فسّرها.')+`<div class="grid">${labList.map(([k,t,ico,d],i)=>`<button class="cardbtn" data-a="${k}"><div class="line wide">${I(ico)}<span class="en">0${i+1}</span></div><h2>${t}</h2><p>${d}</p></button>`).join('')}</div>`}
function startLab(k,content){leave('lab');let [,t,,d]=labList.find(v=>v[0]===k);app.innerHTML=title(t,d,btn('go','المختبر','arrow','secondary','lab'))+content}
function selectors(arr,act,i){return `<div class="row">${arr.map((t,j)=>btn(act,t,'','pill'+on(j===i),j)).join('')}</div>`}
function compare(){
 let a=id,b=id==='spider'?'hopper':'spider',m={yaw:-.25,pitch:.44,zoom:1,dx:0,dy:0},key='';
 startLab('compare',`<div id="cmp"></div>`);
 function draw(){let rows=[a,b].map(k=>species.find(s=>s.id===k));$('#cmp').innerHTML=`<div class="grid two">${rows.map((s,i)=>`<div class="box"><select aria-label="الكائن ${i+1}" id="s${i}" class="wide">${species.map(v=>`<option value="${v.id}"${pick(v.id,s.id)}>${v.name}</option>`).join('')}</select><canvas class="canvasLab" style="touch-action:none" width="650" height="390" tabindex="0"></canvas>${btn('open','افتح في الأطلس','atlas','tint',s.id)}</div>`).join('')}</div>
 <div class="row topgap">${[['','الجسم'],['legs','الأرجل'],['feel','الاستشعار'],['breath','التنفس'],['digest','الهضم'],['nerve','الأعصاب']].map(([v,t])=>btn('highlight',t,'','pill'+on(v===key),v)).join('')}</div><p class="small topgap" id="cmpNote"></p>
 <div class="box scroller topgap"><table><tbody>${[['group','المجموعة'],['info','علامة التمييز'],['gas','تبادل الغازات'],['rep','التكاثر']].map(([v,l])=>`<tr><th>${l}</th>${rows.map(s=>`<td style="width:41%">${s[v]}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 let models=rows.map(s=>model(s.id)),canvases=$$('#cmp canvas');
 function paint(){canvases.forEach((c,i)=>{let h=models[i].find(o=>o.k===key);render(c,models[i],{...m,mode:h?h.layer:defaults(rows[i]).mode,selected:key})})}
 $('#cmpNote').textContent='الحجمان غير متناسبين مع الواقع. '+(key?rows.map((s,i)=>s.name+' • '+(models[i].some(o=>o.k===key)?partText(s.id,key)[0]:'غير معروض في هذا النموذج')).join(' | '):'اسحب أي نموذج لتدوير الاثنين.');
 canvases.forEach(c=>drag(c,m,paint,()=>{}));paint();
 $('#s0').onchange=e=>{a=e.target.value;draw()};$('#s1').onchange=e=>{b=e.target.value;draw()}
 }
 actions.highlight=v=>{key=v;draw()};draw()
}
function vision(){
 let mode=0,time=0,play=true;
 let data=[['الإنسان','تعتمد رؤية الألوان المعتادة على ثلاثة أنواع من المخاريط. لا نرى فوق البنفسجي.'],['النحلة','تلتقط مستقبلات النحلة فوق البنفسجي والأزرق والأخضر. الحلقات البنفسجية هنا لون بديل لنمط افتراضي قد يقودها إلى الرحيق.'],['الذبابة','عينان مركبتان ومجال واسع وحساسية للحركة السريعة. غيّر سرعة الحشرة لترى تتبّع موقعها في المشهد.'],['العنكبوت القافز','عينان أماميتان بارزتان للتمييز الدقيق وعيون أخرى للرصد الجانبي. حرّك المؤشر لاختيار منطقة التركيز.']];
 startLab('vision',`<div class="book box stack"><div id="eyes"></div><canvas id="garden" class="canvasLab" width="940" height="438"></canvas><div class="row">${btn('moving','إيقاف الحركة','pause','secondary')}<label class="range">سرعة الطيران<input type="range" id="speed" min="0" max="3" step=".25" value="1"></label></div><p id="eyeInfo" class="reading"></p><div class="notice">تخيّل بصري ميسّر لفهم الحساسية الطيفية والحركة والتركيز. الألوان والدقة ومجال الرؤية تقريبية، والعيون المركبة لا تُنتج صورًا متكررة لكل زهرة.</div></div>`);
 let c=$('#garden'),g=c.getContext('2d'),pos=[470,220],frame,last=0;
 c.onpointermove=e=>{let r=c.getBoundingClientRect();pos=[(e.clientX-r.left)*940/r.width,(e.clientY-r.top)*438/r.height];if(!play)paint()};
 function paint(){
 let bee=mode===1;let grad=g.createLinearGradient(0,0,0,438);grad.addColorStop(0,bee?'#222055':'#69becf');grad.addColorStop(.6,bee?'#516574':'#cce6bf');grad.addColorStop(1,bee?'#24375d':'#09563f');g.fillStyle=grad;g.fillRect(0,0,940,438);
 const circle=(x,y,r,color)=>{g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 for(let j=0;j<42;j++)circle(j*27,302+Math.cos(j*.56)*23,57+(j%6)*5,bee?'#304879':j%2?'#4e974e':'#418943');
 for(let j=0;j<116;j++)circle((j*141)%940,275+(j*49%160),2+j%6,bee?'#6987cc':['#9fc660','#8bb469','#b6d485'][j%3]);
 for(let j=0;j<7;j++){let x=60+j*139,y=175+(j*113%155),r=27+(j%4)*4;
 g.save();g.translate(x,y);g.rotate(Math.sin(time*.56+j)*.035);
 g.fillStyle=bee?'#273658':'#246435';g.fillRect(-4,0,8,300);
 for(let i=0;i<11;i++){
 g.rotate(2*Math.PI/11);g.beginPath();g.ellipse(0,r,r*.44,r*1.04,0,0,7);
 g.fillStyle=(bee?['#7569ec','#282946','#47e9ba']:['#fff6e0','#f36151','#fce459'])[j%3];g.fill();
 if(bee){g.beginPath();g.ellipse(0,r*.69,r*.25,r*.51,0,0,7);g.fillStyle='#ab5cec';g.fill()}}
 circle(0,0,r*.53,bee?'#19143c':'#d48021');for(let i=0;i<18;i++)circle(Math.sin(i*2.4)*i*.76,Math.cos(i*2.4)*i*.76,2,bee?'#60e2ce':'#ffda5e');g.restore()
 }
 let x=465+350*Math.sin(time*.66),y=120+67*Math.sin(time*1.36);
 if(mode===2){for(let j=1;j<8;j++)circle(465+350*Math.sin((time-j*.07)*.66),120+67*Math.sin((time-j*.07)*1.36),12-j,'#fff9')}
 circle(x-4,y-10,9,'#eaffffcc');circle(x+6,y-8,8,'#f7ffffd0');circle(x,y,10,'#30302d');circle(x-8,y,8,'#ffa822');circle(x+8,y,6,'#0b2722');
 if(mode===3){let mask=g.createRadialGradient(...pos,64,...pos,226);mask.addColorStop(0,'#11132700');mask.addColorStop(1,'#061128cf');g.fillStyle=mask;g.fillRect(0,0,940,438)}
 }
 function label(){$('#eyes').innerHTML=selectors(data.map(d=>d[0]),'visionMode',mode);$('#eyeInfo').textContent=data[mode][1];paint()}
 function tick(t){if(t-last>36&&play&&!document.hidden){time+=.044*+$('#speed').value;paint();last=t}frame=requestAnimationFrame(tick)}
 actions.visionMode=v=>{mode=+v;label()};actions.moving=(v,el)=>{play=!play;el.textContent=play?'إيقاف الحركة':'تشغيل الحركة'};label();tick(0);stop=()=>cancelAnimationFrame(frame)
}
const cycles=[
 ['الفراشة','butterfly','بيضة|يرقة|عذراء|بالغة','تضع الأنثى البيوض على نبات مناسب.|تلتهم اليرقة النبات وتنمو وتنسلخ.|يعاد تنظيم كثير من الأنسجة داخل غلاف العذراء.|تخرج الفراشة ويمتد جناحاها. وجود العذراء يميز التحول الكامل.'],
 ['الجرادة','hopper','بيضة|حورية صغيرة|حورية أكبر|بالغة','يبدأ الجنين داخل البيضة.|تشبه الحورية البالغ بلا أجنحة مكتملة.|تكبر عبر انسلاخات وتظهر براعم الأجنحة.|اكتملت الأجنحة والنضج، دون طور عذراء.'],
 ['الأبواغ','mold','حافظة|انتشار الأبواغ|إنبات|غزل فطري','يُكوّن الفطر حافظة أبواغ لاجنسية في هذه الدورة.|تنتشر أبواغ دقيقة عند انفتاح الحافظة.|ينمو من البوغ خيط عند توافر ظروف مناسبة.|يتفرع الغزل ثم تتكون حوافظ جديدة. الأبواغ الفطرية تختلف عن البوغ البكتيري الداخلي المخصص للبقاء.'],
 ['التبرعم','yeast','خلية أم|تكوّن البرعم|نمو البرعم|انفصال','خلية خميرة واحدة.|يظهر بروز صغير على الخلية الأم.|تنقسم النواة وتنتقل نسخة إلى البرعم.|تنفصل الخلية الجديدة الأصغر. هذا تكاثر لاجنسي.'],
 ['الانشطار','bact','خلية واحدة|نسخ المادة الوراثية|تخصّر|خليتان','بكتيريا واحدة.|تتضاعف المادة الوراثية ويزداد طول الخلية.|يتكوّن حاجز بين النسختين.|تنفصل خليتان؛ أما الاقتران البكتيري فهو تبادل وراثي.'],
 ['الإخصاب','animal','أمشاج|إخصاب|زيجوت|انقسامات','يحمل كل مشيج نصف عدد الكروموسومات في هذا المثال الحيواني.|يلتقي المشيجان وقد يتم الإخصاب داخليًا أو في الوسط الخارجي.|يستعاد العدد الكامل في البويضة المخصبة.|تبدأ انقسامات مبكرة تزيد عدد الخلايا.']
];
function life(){
 let j=Math.max(0,cycles.findIndex(c=>c[1]===id)),i=0,h;
 startLab('life','<div class="book box stack" id="cycle"></div>');
 function paint(){let [name,sid,st,text]=cycles[j],steps=st.split('|');
 $('#cycle').innerHTML=selectors(cycles.map(v=>v[0]),'cyclePick',j)+`<canvas id="life" width="820" height="330" class="canvasLab"></canvas><div class="row center">${steps.map((n,x)=>btn('stage',x+1+' · '+n,'','pill'+on(i===x),x)).join('')}</div><input type="range" min="0" max="3" value="${i}" aria-label="المرحلة" id="step"><h2>${name} · ${steps[i]}</h2><p class="reading">${text.split('|')[i]}</p><div class="row">${btn('auto',h?'إيقاف':'تشغيل تلقائي',h?'pause':'play','primary')+btn('open','افتح النموذج','atlas','secondary',sid)}</div>`;
 $('#step').oninput=e=>actions.stage(e.target.value);
 let c=$('#life'),objs=[],s=model(sid);
 const ball=(x,y,r,col='e3cd8e',w=r)=>({p:[x,y,0],r:[w,r,r],axes:[[1,0,0],[0,1,0],[0,0,1]],rgb:col.match(/../g).map(h=>parseInt(h,16)),layer:'out',k:'body'});
 if(j<2){if(i===0)objs=[ball(0,0,1,'dce69e',.76)];else if(j===0&&i===1)objs=Array.from({length:10},(_,a)=>ball(a*.54-2.5,Math.sin(a*.8)*.4,.48,a===9?'c58333':'83c951'));else if(!j&&i===2)objs=[ball(0,0,1.83,'6a8b35',.8),ball(0,1.8,.23,'9c7859')];else objs=i===3?s:s.filter(o=>o.k!=='wing')}
 if(j===2){objs=i===0?s:i===1?Array.from({length:35},(_,a)=>ball(Math.sin(a*3.4)*a*.11,Math.cos(a*5.5)*a*.055,.09,'feb469')):i===2?[ball(-1,0,.35),ball(.32,.01,.12,'ead49f',1.24)]:s.filter(o=>o.k==='mycel')}
 if(j===3)objs=[ball(-.85,0,1.25),...i?[ball([0,.49,.94,1.85][i],.41,i===1?.28:.78)]:[]];
 if(j===4)objs=i<2?[ball(0,0,.82,'65baa2',i===0?1.51:2.18)]:[-1,1].map(d=>ball(d*(i===2?1.27:1.98),0,.82,'65baa2',1.42));
 if(j===5)objs=i<2?[ball(-1,0,1.29,'c97899'),ball(i? .3:2.14,0,.23,'b291e2')]:i===2?[ball(0,0,1.4,'d592b1')]:[-1,1].flatMap(d=>[-1,1].map(e=>ball(d*.72,e*.72,.83,'de9abb')));
 render(c,objs,{yaw:0,pitch:i===3&&j===0?1.2:0,zoom:j===1&&i<3?.36+i*.23:1,mode:'out'})
 }
 function halt(){clearInterval(h);h=null}
 actions.cyclePick=v=>{halt();j=+v;i=0;paint()};actions.stage=v=>{halt();i=+v;paint()};actions.auto=()=>{if(h)halt();else h=setInterval(()=>{i=(i+1)%4;paint()},2450);paint()};stop=halt;paint()
}
function genetics(){
 startLab('genetics',`<div class="book box stack"><h2>لون البذور في مثال مندلي</h2><p>الأليل A للأصفر سائد على a للأخضر. اختر الطراز الجيني لكل أب. يقدّم كل منهما أليلًا واحدًا لكل نسل.</p><div class="row center">${[1,2].map(i=>`<label>الأب ${i}　<select dir="ltr" id="parent${i}"><option>AA</option><option selected>Aa</option><option>aa</option></select></label>`).join('')}</div><div id="punnett"></div><div class="row center">${btn('sample','محاكاة ٢٠ بذرة','lab','primary')+btn('generation','جيل جديد من العينة','arrow','secondary')}</div><div id="sample"></div><div class="notice">كل مربع احتمال ٢٥٪ في هذا النموذج. نسب عينة صغيرة قد تختلف. المثال لجين واحد بسيادة تامة، ولا يتنبأ بتزاوج أنواع مختلفة.</div></div>`);
 let a=$('#parent1'),b=$('#parent2'),out=[],seeds=[],gen=1;
 function paint(){out=[...a.value].flatMap(x=>[...b.value].map(y=>[x,y].sort().join('')));seeds=[];$('#sample').innerHTML='';
 $('#punnett').innerHTML=`<table dir="ltr"><tr><th>×</th><th>${b.value[0]}</th><th>${b.value[1]}</th></tr>${[0,1].map(i=>`<tr><th>${a.value[i]}</th>${out.slice(i*2,i*2+2).map(v=>`<td style="background:${v==='aa'?'#237357':'#815809'};color:white">${v}　${v==='aa'?'أخضر':'أصفر'}</td>`).join('')}</tr>`).join('')}</table><p class="center topgap">الجيل ${gen}　•　أصفر ${out.filter(v=>v!=='aa').length*25}٪　•　أخضر ${out.filter(v=>v==='aa').length*25}٪</p><p dir="ltr" class="center">${['AA','Aa','aa'].map(v=>v+' '+out.filter(k=>k===v).length*25+'%').join('　')}</p>`}
 a.onchange=b.onchange=()=>{gen=1;paint()};paint();
 actions.sample=()=>{seeds=Array.from({length:20},()=>out[Math.floor(Math.random()*4)]);$('#sample').innerHTML=`<div class="row center">${seeds.map(v=>`<span style="color:#172521;background:${v==='aa'?'#77d594':'#ffd369'};border-radius:50%;padding:7px 9px">${v}</span>`).join('')}</div><p class="center">${seeds.filter(x=>x==='aa').length} خضراء من ٢٠</p>`};
 actions.generation=()=>{if(!seeds.length)actions.sample();let [x,y]=shuffle(seeds);a.value=x;b.value=y;gen++;paint()}
}
function what(){
 const rows=[
 ['para','توقفت الفجوة المنقبضة','pump','يتجمع الماء الزائد في الخلية ويُطرد دوريًا.','في المياه العذبة يستمر دخول الماء بالأسموزية فتنتفخ الخلية وقد تتمزق.'],
 ['hopper','تعطلت القصبات الهوائية','breath','يصل الأكسجين إلى الأنسجة عبر شبكة القصبات.','يقل إمداد الأنسجة بالأكسجين، فينخفض إنتاج الطاقة وتتأثر الحركة.'],
 ['bee','فقدت قرني الاستشعار','feel','تستشعر الروائح واللمس بزوائد الرأس.','تصعب ملاحظة الإشارات الكيميائية والوصول إلى مصادر الغذاء.'],
 ['spider','فقد العنكبوت رجلًا','legs','تتوزع الدعامة والحركة على ثماني أرجل.','يتغير توزيع الحمل وقد يعوّض العنكبوت باستعمال الأرجل المتبقية.'],
 ['snail','تضررت الصدفة','shell','تحمي الصدفة الأنسجة الطرية.','يزداد التعرض للإصابات وفقد الماء، ويتوقف الترميم على سلامة العباءة وحجم الضرر.'],
 ['hopper','تعذّر الانسلاخ','abd','تتخلص الحورية من هيكلها القديم لتكبر.','يعيق الهيكل الصلب تمدد الجسم فيتعطل النمو الطبيعي.'],
 ['plant','غابت البلاستيدات الخضراء','plastid','تمتص البلاستيدات الضوء وتستعمله في صنع الغذاء.','تتوقف هذه الخلية عن البناء الضوئي وتعتمد على غذاء من مصدر آخر.']
 ];
 startLab('what',`<div class="book box stack"><select aria-label="التجربة" id="experiment">${rows.map((r,i)=>`<option value="${i}">${r[1]}</option>`).join('')}</select><canvas id="sim" class="canvasLab" width="780" height="370"></canvas><div class="row center">${btn('before','قبل التغيير','reset','secondary')+btn('after','طبّق التغيير','bolt','primary')}</div><div class="topic" id="effect"></div></div>`);
 function run(after){let i=+$('#experiment').value,[sid,title,k,x,y]=rows[i],s=species.find(v=>v.id===sid),o=model(sid);
 if(after){
 if(i===0)o.forEach(p=>{if(p.k==='membrane')p.r[1]*=1.45});
 if(i===3)o=o.filter(p=>!(p.k===k&&p.p[0]<-.5&&p.p[2]>0));
 else if(i!==5)o=o.filter(p=>p.k!==k)
 }
 render($('#sim'),o,{...defaults(s),selected:after?'':k,mode:i===1?'breath':defaults(s).mode,opacity:i===4&&after?.9:1,zoom:i===5&&!after?.73:1});
 $('#effect').innerHTML=`<b>${s.name} • ${after?title:'الحالة المعتادة'}</b><p>${after?y:x}</p><small>التغيير في الرسم يرمز للأثر، ولا يتنبأ بدرجة الضرر.</small>`}
 actions.before=()=>run(false);actions.after=()=>run(true);$('#experiment').onchange=actions.before;run(false)
}
function journey(){
 const tracks=[['digest','مسار الغذاء','الفم يقطع الغذاء|تمر اللقمة بالمريء وتُخزّن مؤقتًا|يجري الهضم وامتصاص المغذيات|تخرج البقايا غير المهضومة'],['breath','مسار الهواء','الهواء يدخل من الثغور التنفسية|توزعه القصبات الهوائية|تصل القصيبات الدقيقة قرب الخلايا|ينتشر الأكسجين إلى الأنسجة'],['nerve','الإشارة العصبية','تلتقط المستقبلات مثيرًا|تنتقل الإشارة عبر عصب حسي|تعالج العقد العصبية الإشارات|تصل أوامر الحركة إلى العضلات'],['blood','الدوران المفتوح','يضخ الوعاء الظهري السائل|يتجه السائل نحو الأمام|يغمر الأعضاء في فراغات الجسم|يعود للوعاء الظهري. القصبات تنقل معظم الأكسجين']];
 startLab('journey','<div class="book box stack" id="track"></div>');let i=0,n=0,t;
 function draw(){let [k,name,steps]=tracks[i];$('#track').innerHTML=selectors(tracks.map(v=>v[1]),'track',i)+`<canvas class="canvasLab" id="trip" width="780" height="355"></canvas><h2>${n+1} / ٤　${steps.split('|')[n]}</h2>${bar((n+1)*25)}<div class="row">${btn('travel','المحطة التالية','arrow','primary')+btn('travelPlay',t?'إيقاف':'تشغيل',t?'pause':'play','secondary')+btn('open','الجرادة كاملة','atlas','secondary','hopper')}</div><small>مسار تعليمي مبسّط. النقطة تدل على المحطة التقريبية.</small>`;
 let c=$('#trip'),g=c.getContext('2d');render(c,model('hopper'),{mode:k,yaw:0,pitch:0,zoom:1.19});let xy=[[[1.94,-.2],[1,0],[0,0],[-2.5,0]],[[.48,0],[.19,.11],[-.6,.16],[-1.38,0]],[[1.8,.37],[1,-.25],[0,-.25],[-.96,-.31]],[[-1,.33],[1.2,.33],[0,0],[-1.22,.31]]][i][n];g.beginPath();g.arc(390+xy[0]*72,181-xy[1]*72,10,0,7);g.fillStyle='#fff';g.fill();g.strokeStyle='#10b785';g.lineWidth=4;g.stroke()}
 actions.track=v=>{i=+v;n=0;draw()};actions.travel=()=>{n=(n+1)%4;draw()};actions.travelPlay=()=>{if(t){clearInterval(t);t=null}else t=setInterval(actions.travel,2800);draw()};stop=()=>clearInterval(t);draw()
}
function scope(){
 let data=[['virus','١٠٠ نانومتر',.1],['bact','٢ ميكرومتر',2],['yeast','٥ ميكرومترات',5],['animal','٢٠ ميكرومترًا',20],['para','٢٠٠ ميكرومتر',200],['ant','٥ ملم',5000],['bee','١٥ ملم',15000],['hopper','٥ سم',50000],['worm','١٥ سم',150000]];
 startLab('scope',`<div class="book box stack"><div class="line"><h2 id="length"></h2><span class="tag" id="ratio"></span></div><canvas class="canvasLab" id="scope" width="800" height="360"></canvas><input aria-label="درجة التكبير" id="mag" type="range" min="0" max="8" value="4"><div class="line"><small>فيروس</small><small>دودة الأرض</small></div><p>الأطوال أمثلة تقريبية وليست ثابتة لكل نوع. نغيّر التكبير عند الانتقال لملاءمة الشاشة. المليمتر يساوي ١٠٠٠ ميكرومتر.</p></div>`);
 let move=()=>{let [v,len,n]=data[+$('#mag').value],s=species.find(s=>s.id===v);$('#length').textContent=s.name+' • '+len;$('#ratio').textContent=(n*10).toLocaleString('ar-SA')+' × طول الفيروس';render($('#scope'),model(v),defaults(s))};$('#mag').oninput=move;move()
}
function tree(){
 startLab('tree',`<div class="box"><h2>مفصليات الأرجل</h2><p>هيكل خارجي، زوائد مفصلية، وجسم مقسم. افتح أي فرع لمشاهدة نماذجه.</p><div class="stack topgap">${[...new Set(species.map(s=>s.group))].map((g,i)=>`<details ${i===0?'open':''}><summary>${g}　·　${species.filter(s=>s.group===g).length}</summary><p>${['ست أرجل وثلاث مناطق وزوج قرون استشعار.','أربع أزواج من الأرجل في البالغ ولا قرون استشعار.','زوجان من قرون الاستشعار.','قطع عديدة، بأرجل على امتداد الجسم.'][i]||''}</p><div class="strip">${species.filter(s=>s.group===g).map(tile).join('')}</div></details>${i===3?'<h2 class="divider">مجموعات أخرى ونماذج خلوية</h2>':''}`).join('')}</div></div>`)
}
function habitat(){
 let rows=[['البركة','الماء العذب أقل تركيزًا بالذائبات من داخل الخلية، لذا تحتاج بعض الطلائعيات فجوة منقبضة.','para amoeba euglena alga flat'],['البحر','تساعد الخياشيم على استخلاص الأكسجين الذائب. تتحرك بعض الرخويات بالدفع النفاث.','octo squid clam jelly sponge crab'],['التربة','تحتاج دودة الأرض جلدًا رطبًا لتبادل الغازات. تساعد المحللات في إعادة العناصر إلى التربة.','worm milli centi mush'],['المرج','تستفيد الحشرات من الأزهار والأوراق وتتغذى مفترسات على حشرات أخرى.','bee hopper butterfly lady spider ant']];
 startLab('habitat','<div class="box stack" id="hab"></div>');actions.env=v=>{let [n,d,ids]=rows[+v];$('#hab').innerHTML=selectors(rows.map(x=>x[0]),'env',+v)+`<p class="reading">${d}</p><div class="tiles">${ids.split(' ').map(k=>tile(species.find(s=>s.id===k))).join('')}</div>`};actions.env('0')
}
Object.assign(actions,{vision,life,genetics,compare,what,journey,scope,tree,habitat})

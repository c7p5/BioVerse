// Speech runs only after a user action. Keep individual utterances short.
const narrator=window.speechSynthesis;
let narration=0;
db.voiceType??='male';db.rate??=1;db.volume??=.85;
if(window.bioClips?.male?.hopper&&!db.saudiReady){
 if(db.voiceType==='male')db.voiceId='';
 db.saudiReady=true;save()
}
function arabicVoices(){return narrator?.getVoices().filter(v=>/^ar(-|_|$)/i.test(v.lang))||[]}
function voiceGroup(v){
 const n=v.name;
 if(/female|أنثى|هدى|زريّة|\b(hoda|huda|naayfah|salma|zira|zariyah|mouna|laila|layla|zeina|mageda|fatima|sana|amira|hala|ar-xa-standard-a)\b/i.test(n))return 'female';
 if(/ذكر|نايف|حامد|\b(male|naayf|nayef|maged|majed|hamed|hame[d]?|hamm?dan|shakir|tare[kq]|omar|ali|ar-xa-standard-[bc])\b/i.test(n))return 'male';
 return 'unknown'
}
function voiceChoice(){
 let list=arabicVoices().sort((a,b)=>Number(natural(b))-Number(natural(a))),match=list.filter(v=>voiceGroup(v)===db.voiceType);
 return list.find(v=>v.voiceURI===db.voiceId)||match.find(v=>natural(v)&&/^ar-SA/i.test(v.lang))||match.find(natural)||match.find(v=>/^ar-SA/i.test(v.lang))||match[0]||list.find(v=>voiceGroup(v)==='unknown')||list[0]
}
let speechTimer,spokenNow;
function silence(){
 narration++;clearTimeout(speechTimer);spokenNow=null;
 if(playingGuide){playingGuide.pause();playingGuide=null}
 try{narrator?.cancel()}catch{}
 $('#speaking')?.remove()
}
function readVoice(content,english=false){
 silence();
 const token=narration,parts=[];
 for(const phrase of content.replace(/[•؛]/g,'، ').replace(/\s+/g,' ').match(/[^.!؟\n]+[.!؟]*/gu)||[]){
 let line=phrase.trim();
 while(line.length>170){let j=line.lastIndexOf('،',166)+1;if(j<65)j=line.lastIndexOf(' ',166);if(j<1)j=166;parts.push(line.slice(0,j));line=line.slice(j).trim()}
 if(line)parts.push(line)
 }
 const target=pop.open?pop:document.fullscreenElement||document.body;
 target.insertAdjacentHTML('beforeend',`<section id="speaking"><div class="line"><small id="voiceMode">جارٍ تجهيز الشرح…</small>${btn('muteVoice','إيقاف ■','','edge')}</div><div id="caption" aria-live="polite"></div><div id="steps" class="row"></div></section>`);
 const box=$('#speaking'),label=$('#voiceMode'),line=$('#caption'),steps=$('#steps');
 let i=0,v;
 line.textContent=parts[0];
 function manual(){
 if(token!==narration)return;
 clearTimeout(speechTimer);spokenNow=null;
 try{narrator?.cancel()}catch{}
 label.textContent='شرح مكتوب · تعذّر الصوت';
 line.textContent=parts[i];
 steps.replaceChildren();
 for(const [name,delta] of [['السابق',-1],['التالي',1]]){
 if(!parts[i+delta])continue;
 let b=document.createElement('button');b.textContent=name;b.className='secondary';b.onclick=()=>{i+=delta;manual()};steps.append(b)
 }
 if(!pop.open){let b=document.createElement('button');b.className='edge';b.textContent='إعدادات الصوت';b.onclick=voicePanel;steps.append(b)}
 }
 function say(retry=false){
 if(token!==narration)return;
 clearTimeout(speechTimer);
 if(i>=parts.length){silence();return}
 line.textContent=parts[i];
 label.textContent='شرح صوتي · '+(i+1)+' / '+parts.length;
 const u=spokenNow=new SpeechSynthesisUtterance(parts[i]);
 u.lang=v?.lang||(english?'en-US':'ar-SA');if(v)u.voice=v;
 u.rate=db.rate;u.volume=db.volume;
 const alive=()=>token===narration&&spokenNow===u;
 function failed(){
 if(!alive())return;
 const alt=english?null:arabicVoices().find(x=>x!==v&&x.localService);
 if(!retry&&alt){spokenNow=null;narrator.cancel();v=alt;say(true)}else manual()
 }
 u.onstart=()=>{if(alive()){clearTimeout(speechTimer);speechTimer=setTimeout(failed,9000+parts[i].length*230/db.rate)}};
 u.onend=()=>{if(alive()){spokenNow=null;i++;say()}};
 u.onerror=failed;speechTimer=setTimeout(failed,5500);
 try{narrator.speak(u)}catch{failed()}
 }
 function begin(attempt=0){
 if(token!==narration)return;
 if(!narrator||!window.SpeechSynthesisUtterance)return manual();
 v=english?narrator.getVoices().find(x=>/^en/i.test(x.lang)):voiceChoice();
 if(!v&&attempt<10){speechTimer=setTimeout(()=>begin(attempt+1),100);return}
 if(!v&&narrator.getVoices().length)return manual();
 say()
 }
 begin()
}
pop.addEventListener('close',()=>{if(!pop.open&&pop.querySelector('#speaking'))silence()});

function refreshVoice(){
 const menu=$('#voiceMenu');if(!menu)return;
 const list=arabicVoices(),v=voiceChoice();
 menu.replaceChildren(new Option(window.bioClips?.male?.hopper&&db.voiceType==='male'?'الراوي السعودي':'تلقائي · يفضّل الصوت الطبيعي',''),...list.map(x=>new Option((natural(x)?'★ ':'')+x.name+' · '+x.lang,x.voiceURI)));
 menu.value=list.some(x=>x.voiceURI===db.voiceId)?db.voiceId:'';
 $('#voiceStatus').textContent=guideClip('hopper')?'الراوي السعودي · مقاطع صوتية مولّدة مسبقًا':!v?'لم يظهر صوت عربي بعد. عند تعذّر التشغيل يتوفر الشرح مكتوبًا.':(voiceGroup(v)===db.voiceType?'الصوت المختار':voiceGroup(v)==='unknown'?'نوع الصوت غير معروف، جرّبه للتأكد':'يُستخدم صوت بديل متاح')+' · '+v.name+(natural(v)?' · صوت محسّن':' · صوت جهاز عادي');
}
function voicePanel(){
 silence();
 modal('صوت الشرح',`<div class="stack"><label>الصوت المفضّل<select id="voiceType" class="wide"><option value="male">رجالي</option><option value="female">نسائي</option></select></label>
 <label>أصوات الجهاز العربية<select id="voiceMenu" class="wide" style="max-width:100%"></select></label><p id="voiceStatus" role="status"></p>
 <label class="line">السرعة <output id="rateValue">${db.rate}×</output><input type="range" dir="ltr" id="voiceRate" min=".6" max="1.6" step=".1" value="${db.rate}"></label>
 <label class="line">مستوى الصوت<input type="range" dir="ltr" id="voiceVolume" min="0" max="1" step=".05" value="${db.volume}"></label>
 <label class="line">اقرأ وظيفة الجزء عند اختياره<input id="voiceAuto" type="checkbox" ${db.autoRead?'checked':''}></label>
 <div class="row">${btn('tryVoice','تجربة الصوت','','primary')}${btn('muteVoice','إيقاف','','secondary')}${btn('close','تم','','secondary')}</div>
 <p>تُحفظ اختياراتك تلقائيًا. بعض الأصوات تحتاج اتصالًا بالإنترنت وقد تعالج النص لدى مزوّد الصوت.</p></div>`);
 $('#voiceType').value=db.voiceType;refreshVoice();
 $('#voiceType').onchange=e=>{silence();db.voiceType=e.target.value;db.voiceId='';save();refreshVoice()};
 $('#voiceMenu').onchange=e=>{silence();db.voiceId=e.target.value;save();refreshVoice()};
 $('#voiceRate').oninput=e=>{$('#rateValue').value=e.target.value+'×';db.rate=+e.target.value;save()};
 $('#voiceVolume').oninput=e=>{db.volume=+e.target.value;save()};
 $('#voiceAuto').onchange=e=>{db.autoRead=e.target.checked;save()};
}
narrator?.addEventListener?.('voiceschanged',refreshVoice);
window.addEventListener('pagehide',silence);
Object.assign(actions,{voicePanel,muteVoice:silence,englishName:()=>readVoice(current().en,true)});

let playingGuide;
function natural(v){return /neural|natural|premium|enhanced|طبيعي|hamed|zariyah/i.test(v.name)}
function guideClip(key){return !db.voiceId&&window.bioClips?.[db.voiceType]?.[key]}
function guideSay(key,text){
 silence();
 const path=guideClip(key);
 if(!path)return readVoice(text);
 const clip=playingGuide=new Audio(path),stamp=narration;
 clip.volume=db.volume;clip.playbackRate=db.rate;clip.preservesPitch=true;
 (pop.open?pop:document.fullscreenElement||document.body).insertAdjacentHTML('beforeend','<div id="speaking" ><div class="line"><span>الراوي السعودي</span>'+btn('muteVoice','إيقاف الشرح ■','','primary')+'</div></div>');
 clip.onended=()=>{if(stamp===narration)silence()};
 const retry=()=>{if(stamp===narration){toast('تعذّر فتح المقطع، سيتم استخدام صوت الجهاز');readVoice(text)}};
 clip.onerror=retry;
 clip.play().catch(retry);
 setTimeout(()=>{if(stamp===narration&&clip.readyState<2)retry()},12000)
}
function guidePart(k){guideSay('part-'+id+'-'+k,partTalk(id,k))}
Object.assign(actions,{tryVoice:()=>guideSay('hopper',stories.hopper),speakPart:()=>guidePart(view.selected),speakBio:()=>guideSay(id,stories[id]),readLesson:n=>guideSay('lesson-'+n,lessonTalk(lessons[n-1]))});

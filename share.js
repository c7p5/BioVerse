icons.qr='M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4v4m-7 0h2m5-7v.1M6.5 6.5h.1m10.9 0h.1m-11 11h.1';
function publicBase(raw){
 try{
 const u=new URL(raw),h=u.hostname;
 if(u.protocol!=='https:'||u.username||u.password||!h.includes('.')||/(^|\.)(localhost|local|internal|test|invalid)$|^\d+\.\d+\.\d+\.\d+$/i.test(h))return '';
 return u.origin+u.pathname
 }catch{return ''}
}
function shareQR(kind='home'){
 const hosted=publicBase(location.href),base=hosted||publicBase(db.published);
 const canShow=page==='atlas'&&view&&$('#world');
 let url=base;
 if(kind==='scene'&&canShow&&base){
 const m=view;
 url+='#'+new URLSearchParams({id,k:m.selected||'',m:m.mode,y:m.yaw.toFixed(3),p:m.pitch.toFixed(3),z:m.zoom.toFixed(2),s:m.split,a:m.opacity,c:+m.cut})
 }
 const settings=hosted?'':`<details ${base?'':'open'}><summary>رابط النسخة المنشورة</summary><p>بعد النشر، الصق رابط GitHub Pages هنا مرة واحدة. ملفات هذا الكمبيوتر ما تنفتح من جوالات الجمهور مباشرة.</p><input id="siteAddress" dir="ltr" type="url" class="wide" placeholder="https://username.github.io/BioVerse/" value="${esc(base)}"><p id="addressError" role="alert"></p>${btn('saveAddress','حفظ الرابط وعرض الرمز','','primary',kind)}</details>`;
 modal('شارك بالباركود',`<div class="stack" id="shareBox">${canShow?`<div class="row">${btn('shareQR','الموقع كاملًا','',kind==='home'?'primary':'secondary','home')}${btn('shareQR','المشهد الحالي','',kind==='scene'?'primary':'secondary','scene')}</div>`:''}
 ${base?`<div style="text-align:center"><h3>امسح بكاميرا جوالك ${kind==='scene'&&canShow?'لاستكشاف '+current().name:'لتجربة BioVerse'}</h3><canvas id="qrImage" aria-label="باركود الموقع" style="width:min(100%,55vh);height:auto;display:block;margin:12px auto;image-rendering:pixelated"></canvas>
 <input dir="ltr" readonly class="wide" id="shareUrl" aria-label="رابط المشاركة" value="${esc(url)}"></div><div class="row" id="qrActions">${btn('copyQR','نسخ الرابط','','secondary')}${btn('downloadQR','حفظ الصورة','','primary')}${btn('bigQR','تكبير','expand','secondary')}</div>`:''}${settings}</div>`);
 if(base)try{qrDraw($('#qrImage'),url)}catch{ $('#qrImage').replaceWith('الرابط طويل جدًا. انسخ الرابط أو اختر الموقع كاملًا.');$('#qrActions').innerHTML=btn('copyQR','نسخ الرابط','','secondary') }
}
Object.assign(actions,{shareQR,share:()=>shareQR('scene'),saveAddress:k=>{
 const base=publicBase($('#siteAddress').value.trim());
 if(!base||new URL(base).hostname==='github.com'){$('#addressError').textContent='أدخل رابط الموقع المنشور الذي يبدأ بـ https:// مثل اسمك.github.io/BioVerse/';return}
 db.published=base;save();shareQR(k)
},copyQR:async()=>{const f=$('#shareUrl');try{await navigator.clipboard.writeText(f.value);$('#qrActions [data-a=copyQR]').textContent='تم النسخ ✓'}catch{f.select()}},
 downloadQR:()=>exportFile($('#qrImage').toDataURL('image/png'),'BioVerse-QR.png'),
 bigQR:()=>{const url=$('#shareUrl').value;modal('BioVerse · امسح لتجربة الموقع','<canvas id="poster" style="width:min(85vw,75vh);height:auto;display:block;margin:auto;image-rendering:pixelated"></canvas>');qrDraw($('#poster'),url)}
});
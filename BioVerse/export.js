// Single geometry reused by nodes, preserving part names in glTF 2.0.
function toGLB(sid,exterior=true){
 let b=[],norm=[],indices=[],n=22,m=14;
 for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){let t=Math.PI*i/m,a=2*Math.PI*j/n;b.push(Math.sin(t)*Math.cos(a),Math.cos(t),Math.sin(t)*Math.sin(a));
 if(i<m&&j<n){let k=i*(n+1)+j;indices.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)}}
 let data=new Float32Array(b),ix=new Uint16Array(indices),payload=new Uint8Array(data.byteLength+ix.byteLength);payload.set(new Uint8Array(data.buffer));payload.set(new Uint8Array(ix.buffer),data.byteLength);
 let models=model(sid),obj={asset:{version:'2.0',generator:'BioVerse'},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],buffers:[{byteLength:payload.length}],bufferViews:[{buffer:0,byteLength:data.byteLength,target:34962},{buffer:0,byteOffset:data.byteLength,byteLength:ix.byteLength,target:34963}],accessors:[{bufferView:0,componentType:5126,type:'VEC3',count:b.length/3,min:[-1,-1,-1],max:[1,1,1]},{bufferView:1,componentType:5123,type:'SCALAR',count:indices.length}]},mats=new Map();
 const key=species.find(s=>s.id===sid),multi=['bact','virus','animal','plant','para','amoeba','euglena','alga'].includes(sid);
 for(let o of models){
 if(exterior&&o.layer!=='out'&&!multi)continue;
 let color=o.rgb.join('_');if(!mats.has(color)){let material=obj.materials.length;mats.set(color,material);obj.materials.push({pbrMetallicRoughness:{baseColorFactor:[...o.rgb.map(c=>(c/255)**2.2),1],metallicFactor:.06,roughnessFactor:.53},doubleSided:true});obj.meshes.push({primitives:[{attributes:{POSITION:0,NORMAL:0},indices:1,material}]})}
 let mat=[];o.axes.forEach((u,i)=>mat.push(...u.map(v=>v*o.r[i]*.042),0));mat.push(...o.p.map(v=>v*.042),1);
 obj.scenes[0].nodes.push(obj.nodes.length);obj.nodes.push({mesh:mats.get(color),name:key.en+' • '+o.k,matrix:mat.map(x=>Math.round(x*1e7)/1e7)})
 }
 let json=new TextEncoder().encode(JSON.stringify(obj)),L=(json.length+3)&~3,full=new Uint8Array(28+L+payload.length),v=new DataView(full.buffer);
 [[0,0x46546c67],[4,2],[8,full.length],[12,L],[16,0x4e4f534a],[20+L,payload.length],[24+L,0x004e4942]].forEach(([i,c])=>v.setUint32(i,c,true));full.fill(32,20,20+L);full.set(json,20);full.set(payload,L+28);return full
}
function extra(){
 let url=new URL('models/'+id+'.glb',location.href).href;
 let ar='intent://arvr.google.com/scene-viewer/1.0?file='+encodeURIComponent(url)+'&mode=ar_preferred#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url='+encodeURIComponent(location.href)+';end;';
 modal('خيارات العرض والتصدير',`<div class="stack"><h3>زاوية المشاهدة</h3><div class="row">${['جانبي','أمامي','علوي','مائل'].map((t,i)=>btn('angle',t,'','secondary',i)).join('')}</div><h3>خلفية المشهد</h3><div class="row">${['افتراضية','ليلية','مائية','رملية'].map((t,i)=>btn('backdrop',t,'','secondary',i)).join('')}</div><label class="line">سرعة الحركة<input id="motion" type="range" min=".1" max="2" value="${db.speed||1}" step=".1"></label>${btn('glb','تنزيل المجسم ثلاثي الأبعاد GLB','stack','primary')}
 <p>تنزيل النموذج الكامل يتيح تحرير أجزائه في برنامج يدعم glTF. حجمه الافتراضي للعرض فقط.</p>
 <h3>الواقع المعزز على Android</h3>${location.protocol==='https:'&&/Android/i.test(navigator.userAgent)?`<a class="primary center" style="border-radius:12px" href="${esc(ar)}">عرض النموذج الخارجي في Scene Viewer</a>`:'<p>يتوفر رابط العرض على جهاز Android متوافق بعد نشر حزمة الموقع الكاملة عبر HTTPS. لن يعمل من ملف محلي.</p>'}
 ${btn('present','وضع المعلم • أخفِ الأسماء وكبّر','expand','secondary')}</div>`);
 $('#motion').oninput=e=>{db.speed=+e.target.value;save()}
}
Object.assign(actions,{extra,angle:i=>{[view.yaw,view.pitch]=[[0,0],[-Math.PI/2,0],[0,Math.PI/2],[-.38,.4]][+i];view.spin=false;$('.dock [data-v="spin"]').classList.remove('on');scene.refresh();pop.close()},backdrop:i=>{$('#stage').style.background=['var(--scene)','#10101c','#07466a','#513b27'][i];pop.close()},glb:()=>{let u=URL.createObjectURL(new Blob([toGLB(id,false)],{type:'model/gltf-binary'}));exportFile(u,id+'.glb');setTimeout(()=>URL.revokeObjectURL(u),2000)},present:()=>{view.labels=false;$('.dock [data-v="labels"]')?.classList.remove('on');pop.close();scene.refresh();actions.full()}})

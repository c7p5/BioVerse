// BioVerse • orthographic analytic ellipsoid renderer, with a per-pixel depth and part buffer.
const V={
 dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cross:([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],
 unit:a=>a.map(v=>v/(Math.hypot(...a)||1)),
 sub:(a,b)=>a.map((v,i)=>v-b[i]),
 mix:(a,b,t)=>a.map((v,i)=>v*(1-t)+b[i]*t)
};
const PALETTE={shell:'80ad40',eye:'46281f',leg:'93bd45',wing:'bccc68',mouth:'cb8d36',feel:'d9aa58',digest:'ffa959',nerve:'ffe870',breath:'53ddf4',blood:'fc6b83',waste:'c8a4ff',muscle:'ff867e'};
function model(id,phase=0){
 const out=[];
 function part(k,c,p,r,u=[1,0,0],v=[0,1,0],layer='out'){
  u=V.unit(u);let w=V.unit(V.cross(u,v));if(!Math.hypot(...w))w=[0,0,1];v=V.cross(w,u);
  out.push({k,p,r,axes:[u,v,w],rgb:(PALETTE[c]||c).match(/../g).map(h=>parseInt(h,16)),layer})
 }
 function egg(k,c,x,y,z,a,b=a,d=b,t=0,layer='out'){part(k,c,[x,y,z],[a,b,d],[Math.cos(t),Math.sin(t),0],[-Math.sin(t),Math.cos(t),0],layer)}
 function rod(k,c,a,b,r,layer='out',flat=1){
  let d=V.sub(b,a),l=Math.hypot(...d);if(!l)return;
  part(k,c,V.mix(a,b,.5),[l*.53+r*.52,r,r*flat],d,Math.abs(d[1])<.85*l?[0,1,0]:[1,0,0],layer)
 }
 function path(k,c,pts,r,layer='out'){for(let j=1;j<pts.length;j++)rod(k,c,pts[j-1],pts[j],Array.isArray(r)?r[j-1]:r,layer)}
 const pair=fn=>[-1,1].forEach(fn),loop=(n,f)=>{for(let i=0;i<n;i++)f(i,i/n*Math.PI*2)};
 const insect=['hopper','bee','ant','fly','beetle','butterfly','mosquito','lady'].includes(id);
 const spider=['spider','scorpion','tick'].includes(id),crab=['lobster','crab'].includes(id),many=['centi','milli'].includes(id);
 const hop=id==='hopper',bee=id==='bee',fly=id==='fly',ant=id==='ant',bf=id==='butterfly',bug=id==='beetle'||id==='lady',m=id==='mosquito';
 const move=Math.sin(phase),S=hop?'84bd3f':bee?'f0ae2e':fly?'388e85':ant?'ad4421':bf?'5a394c':m?'746563':id==='lady'?'dc3020':'1ba086';
 if(insect){
  let dark=hop?'415f23':bee?'33211d':'291f29';
  if(ant||bug||bf)egg('abd',bug?'293d39':S,-1,.06,0,bug?1.32:1,bug?.75:bf?.26:.59,bug?1:bf?.24:.54);
  else loop(9,(j)=>{let f=1-j/10,r=(hop?.49:m?.22:.62)*Math.sqrt(1-(j/9)**2);egg('abd',bee?(j%2?dark:S):hop?(j%2?'759331':'94ac40'):S,-.06-j*(hop?.31:.235),.03-j*.03,0,hop?.41:.35,r,r*.9,.1)});
  egg('thorax',hop?'51882b':bee?'865127':S,.59,.13,0,.81,hop?.68:bf?.35:.64,bf?.29:.62,-.1);
  egg('head',hop?'a5cb44':bee?dark:S,1.57,.12,0,.65,hop?.75:.58,.57,-.35);
  egg('mouth',dark,1.88,-.27,0,.33,.26,.35);
  pair(s=>{
   let z=s*.5;
   egg('eye',fly?'ac211d':hop?'674225':'211c27',1.76,.35,z,fly?.48:.278,fly?.5:.35,.15,-.48);
   egg('eye','f9efb7',1.86,.51,s*.627,.052,.036,.025);
   if(hop){
    egg('thorax','bada4e',.6,.27,s*.47,.79,.42,.2,-.14);
    rod('thorax','304b1f',[.05,.5,s*.58],[1.1,.25,s*.67],.054);
    rod('thorax','eddd78',[.1,.43,s*.59],[1.1,.18,s*.68],.029);
    rod('head','75962d',[1.4,.03,s*.49],[1.64,-.38,s*.43],.08)
   }
   let f=fly?.27:hop?1.07:.68;
   path('feel',hop?'9e6e30':dark,[[1.94,.54,z*.49],[2.19,.88,z*.8],[2.2+.55*f,1.05+.32*f,z*1.1],[2.2+1.38*f,1.08+.68*f+move*.06,z*1.72]],[.046,.027,.015]);
   if(bf||m||bee||fly)path('mouth','553635',[[2,-.2,0],[2.42,-.45,0],m?[3.86,-.68,0]:bf?[2.52,-1,0]:[2.56,-.65,0]],m?.028:.053);
   else path('mouth','944e23',[[1.95,-.17,z*.43],[2.17,-.4,z*.48],[2.04,-.57,z*.28]],[.13,.06]);
   if(bf)loop(16,(i,t)=>rod('mouth','553635',[2.32+.2*Math.cos(t),-1+.2*Math.sin(t),0],[2.32+.2*Math.cos(t+.4),-1+.2*Math.sin(t+.4),0],.035));
   loop(3,i=>{
    let rear=hop&&i===0,k=rear?'jump':'legs',c=hop?'89b731':dark,h=move*s*(i===1?-1:1)*.09;
    let a=[.15+i*.42,-.1,z*.73],b=rear?[-1.91,1.12+h,s*.96]:[i*.83-.56,.04+h,s*(1.15+i*.07)],d=rear?[-.94,-1.37,s*1.32]:[i*1.54-1.52+h,-1.35,s*1.6],e=[d[0]+(i===2?.54:-.55),-1.39,d[2]+s*.24];
    rod(k,c,a,b,rear?.273:.105,'out',.81);rod(k,hop?'cf7430':dark,b,d,rear?.08:.052);
    egg(k,hop?'3c551b':'48342a',...b,rear?.12:.09);
    rod(k,c,d,e,.05);rod(k,dark,e,[e[0]+(i===2?.2:-.2),-1.42,e[2]],.025);
    if(rear){rod(k,'c6d745',[0,.05,s*.69],[-1.86,1.13,s*1.01],.109);
     loop(10,j=>{let p=V.mix(b,d,.12+j*.082);rod(k,'622813',p,[p[0]-.105,p[1]-.07,p[2]+s*.06],.019)});
     loop(8,j=>{let p=V.mix(a,b,.22+j*.075);rod(k,'597825',[p[0],p[1]-.08,p[2]+s*.215],[p[0]-.17,p[1]+.08,p[2]+s*.21],.04)})}
   });
   if(hop){
    egg('wing','729838',-1.28,.22,s*.438,2.02,.31,.105,.143);
    loop(6,i=>rod('wing',i%2?'476221':'b9ca63',[.51,.55-i*.064,s*.52],[-3.21,-.04,s*.456],.013));
    loop(11,i=>{let x=-.25-i*.21;egg('abd','352e14',x,-.23+.09*x,s*(.39-i*.012),.042,.054,.03)})
   }else if(bug){
    egg('wing',S,-1,.33,s*.4,1.38,.72,.66,.13);
    loop(4,j=>egg('wing',id==='lady'?'171d23':'b1d577',-.32-j*.43,.75,s*(.77-.12*(j%2)),.15,.13,.15))
   }else if(!ant){
    let r=bf?1.13:.57;
    for(let j=0;j<(fly||m?1:2);j++){
     let a=[.53,.42,s*.25],b=[bf?(j?-2.46:1.24):(-2.4+j*.45),bf?1.31+move*.32:1.09+move*.3,s*(bf?3.15:1.85-j*.6)];
     let u=V.sub(b,a),mid=V.mix(a,b,.52);
     part('wing',bf?'2d2433':'acdae3',mid,[Math.hypot(...u)*.53,r,.042],u,[1,0,0]);
     if(bf)part('wing',j?'e67b29':'ffa52b',[mid[0],mid[1]+.05,mid[2]],[Math.hypot(...u)*.43,.95,.065],u,[1,0,0]);
     loop(6,i=>{let e=V.mix(a,b,.72);e[0]+=(i-2.5)*r*.33;e[1]+=.12;rod('wing',bf?'302834':'5c898f',a,e,.014);if(bf)egg('wing','ffecac',e[0],e[1],e[2],.088)})
    }
   }
  })
 }
 if(spider||crab){
 const sc=id==='scorpion',lc=id==='lobster',c=crab?'d9502b':sc?'c68731':'675060',d=crab?'ef8a45':sc?'e2b448':'997065';
 egg('ceph',c,.48,.1,0,1.12,.71,id==='crab'?1.43:.85);
 if(lc||sc)loop(7,i=>egg('abd',i%2?c:d,-.45-i*.31,.04,0,.32,.46-i*.029,.68-i*.044));
 else egg('abd',d,-.99,.17,0,1.17,.84,.99);
 if(sc){let p=[-2.34,0,0];loop(7,i=>{let q=[-2.3-.95*Math.sin((i+1)*.59),1.05-1.02*Math.cos((i+1)*.49),.1];rod('sting',i%2?d:c,p,q,.22);p=q});rod('sting','462531',p,[-1.18,1.03,0],.12)}
 pair(s=>{
 if(lc)rod('tail',d,[-2.26,0,0],[-3.25,.1,s*.69],.29,'out',1.5);
 loop(4,i=>{let a=[i*.43-.44,0,.5*s],b=[i*.91-1.3,crab?.23:.8,s*1.91],e=[(i-1.32)*1.65+move*.12,-.9,s*(2.85-Math.abs(1.5-i)*.38)];path('legs',c,[a,b,e],[.147,.103]);egg('legs',d,...b,.15)});
 if(crab||sc){
 path('claw',c,[[1,0,s*.6],[1.38,.04,s*1.75],[2.5,.31,s*1.43]],.24);egg('claw',d,2.51,.27,s*1.47,.6,.34,.47);
 for(let j of [-1,1])rod('claw',c,[2.55,.34,s*(1.52+.31*j)],[3.48,.52,s*(1.5+.1*j)],.15)
 }else rod('fang','492a28',[1.28,0,.22*s],[1.64,-.52,.27*s],.17);
 if(crab)loop(2,i=>rod('feel','de872e',[1.22,.45,s*.27],[3.74-i*.96,.83,s*(i+.39)],.028));
 loop(spider?4:1,i=>egg('eye','241d2b',1.4-i*.11,.47+i*.05,s*(.16+i*.12),i?.087:.15))
 })
 }
 if(many||['worm','round','flat','leech'].includes(id)){
 let n=many?19:35;loop(n,(j,t)=>{
 let x=3.3-6.6*j/(n-1),z=.53*Math.sin(t*1.32+move*.42),y=.09*Math.cos(t),r=many?.31:id==='flat'?.47:id==='round'?.18*Math.pow(Math.sin(t/2)+.06,.45):.265;
 egg(j===0?'front':'body',many?(j?'a55229':'d78932'):id==='flat'?'dfa886':id==='leech'?'675357':id==='worm'&&j>6&&j<11?'ebae79':j%2?'be7062':'c98273',x,y,z,many?.245:.25,id==='flat'?.09:r,r);
 pair(s=>{if(many){
 if(!j)rod('feel','ffce55',[x,y,z],[x+.84,y+.21,z+s*.66],.034);
 else loop(id==='milli'?2:1,h=>path('legs','ffb746',[[x+h*.13,y,z],[x+h*.13-.25,y+.06,z+s*.64],[x+h*.13-.44,-.37,z+s*(id==='centi'?1.1:.74)]],.043))
 }else if(!j&&id==='flat')egg('eye','262333',x,.18,z+s*.22,.048)})
 })
 }
 if(id==='snail'||id==='clam'){
 egg('foot','f1b874',0,-.78,0,2.41,.51,.88);
 if(id==='snail'){
 egg('head','c19961',1.85,-.27,0,.6,.84,.58,-.5);
 pair(s=>{rod('feel','c19757',[2.15,.17,s*.33],[2.53,1.03,s*.56],.057);egg('eye','18192c',2.53,1.03,s*.56,.116)});
 egg('shell','ab542d',-.56,.48,0,1.61,1.53,1.04);
 pair(s=>loop(87,(j)=>{let t=j*.164,r=1.48-j*.016;egg('shell',j%8?'cd773b':'eab35b',-.56+Math.cos(t)*r,.45+Math.sin(t)*r,s*(.3+j*.011),.235)}))
 }else pair(s=>{egg('shell','745067',0,.3,s*.76,2.21,1.32,.59);loop(15,j=>rod('shell','c5a595',[0,-.82,s*1.14],[1.92*Math.cos(j*.22),.35+1.17*Math.sin(j*.22),s*1.02],.053))})
 }
 if(id==='octo'||id==='squid'){
 let sq=id==='squid';egg('mantle','b8516f',-1.44,.35,0,sq?1.89:1.41,1.04,1.03);
 egg('head','db7764',0,0,0,.97,.81,.86);
 pair(s=>{egg('eye','ffb347',.26,.23,s*.78,.26);egg('eye','271c2e',.31,.25,s*.97,.17,.064,.09)});
 loop(sq?10:8,(i,t)=>{let p=[.31,0,0];loop(12,(j)=>{let q=[.31+(j+1)*(sq&&i>7?.33:.218),Math.cos(t)*(.61+j*.11)+.3*Math.sin(j*.56+t+move),Math.sin(t)*(.84+j*.1)];rod('arms',j%2?'d76b5f':'bf4355',p,q,.26-j*.017);if(j<9)egg('suck','ffd7ae',q[0],q[1]-.17+j*.012,q[2],.082);p=q})})
 }
 if(['mush','mold','yeast'].includes(id)){
 if(id==='yeast'){egg('body','dec48c',-.61,-.32,0,1.54,1.24,1.24,.45);egg('bud','f2dbac',1.14,.76,0,.89,.88,.74);egg('nucleus','8c4748',-.4,-.31,1.16,.39)}
 else{
 loop(21,(i,t)=>path('mycel','e8ce9c',[[0,-1,0],[1.5*Math.cos(t),-1.2,Math.sin(t)],[2.75*Math.cos(t+.17),-1.46,2*Math.sin(t)]],.043));
 if(id==='mush'){egg('stalk','f6dfad',0,0,0,.56,1.64,.56);egg('cap','d96d33',0,1.1,0,2.18,.86,2.18);loop(36,(i,t)=>rod('gills','f4c989',[0,.51,0],[2*Math.cos(t),.78,2*Math.sin(t)],.1))}
 else loop(9,(i,t)=>{let x=1.99*Math.cos(t),z=1.09*Math.sin(t),y=.65+i*.12;rod('stalk','afb567',[x*.7,-1.16,z],[x,y,z],.073);egg('spores','754541',x,y,z,.36);loop(6,(n,t)=>egg('spores','cbbe83',x+.34*Math.cos(t),y+.34*Math.sin(t),z+.16,.063))})
 }}
 if(['para','amoeba','euglena','animal','plant','bact','virus','alga'].includes(id)){
 let eu=id==='euglena',pl=id==='plant'||id==='alga'||eu,vr=id==='virus',b=id==='bact',pr=id==='para',am=id==='amoeba',r=pr||eu||b?2.57:1.86;
 egg(vr?'capsid':pl&&!eu||b?'wall':'membrane',vr?'816cbe':pl?'53af65':'39969a',0,0,0,r,vr?1.85:1.3,.62);
 if(pr||vr||am)loop(vr?55:pr?108:11,(i,t)=>{let x=Math.cos(t),y=Math.sin(t),a=[x*r*.94,y*(vr?1.78:1.23),0],q=[x*(r+(am?.96*Math.abs(Math.cos(4*t))+.35:.34)),y*(vr?2.21:am?2.11:1.64),vr?.47*Math.sin(t*13):0];rod(vr?'spikes':am?'pseudo':'cilia',vr?'ffa758':'8bddbb',a,q,vr?.101:am?.38:.022);if(vr)egg('spikes','ef755c',...q,.15)});
 if(eu||b){let a=[2.3,0,0];loop(24,i=>{let q=[2.3+i*.079,.52*Math.sin(i*.33+move),.21];rod('flag','c7d86b',a,q,.038);a=q})}
 if(b||vr){loop(20,(j,t)=>egg('dna','ffda80',Math.sin(t)*1.12,Math.sin(3*t)*.51,.62,.155,.072,.08,t,'inside'))}
 else{
 egg('nucleus','835eae',-.55,0,.58,.62,.49,.26,0,'inside');
 if(pr){egg('micro','d7a4e9',.23,-.25,.65,.17,.17,.13,0,'inside');egg('groove','173a48',.66,.85,.43,.81,.17,.09,.23)}
 if(eu)egg('spot','fa4734',1.87,.22,.41,.21);
 loop(10,(j,t)=>egg(pl?'plastid':'food',pl?'cce950':'f2b558',r*.68*Math.cos(t),.91*Math.sin(t),.45,.23,.109,.115,t,'inside'));
 if(am||pr||eu){egg('pump','e8697c',1.13,0,.65,.29,.29,.23,0,'inside');loop(9,(i,t)=>rod('pump','ffa0af',[1.13,0,.65],[1.13+.58*Math.cos(t),.58*Math.sin(t),.68],.054,'inside'))}
 if(id==='animal'||id==='plant')egg('mito','fe794d',.79,.12,.6,.49,.21,.16,.5,'inside')
 }}
 if(id==='sponge'||id==='jelly'){
 if(id==='sponge'){loop(5,(i,t)=>{let x=1.3*Math.sin(t),z=Math.cos(t),y=.31+i*.25;rod('body','e09539',[x,-1.7,z],[x,y,z],.65);egg('opening','75392c',x,y+.22,z,.28,.08,.26);loop(7,(j,u)=>egg('pores','a65821',x+.45*Math.sin(u),-.9+j*.22,z+.48,.074))})}
 else {egg('bell','9e84ec',0,1,0,2,.87,2);egg('mouth','e8abdf',0,.14,0,.37);loop(17,(i,t)=>{let p=[1.63*Math.sin(t),.79,1.63*Math.cos(t)];loop(8,j=>{let q=[1.63*Math.sin(t)+.17*Math.sin(j+t+move),.6-j*.36,1.63*Math.cos(t)];rod('tentacle','bd9cff',p,q,.044);p=q})})}
 }
 if(id==='mite'){
 egg('body','b65126',0,0,0,1.56,1.05,1.21);
 pair(s=>{loop(4,i=>path('legs','cf7339',[[i*.48-.76,0,s*.69],[i*1.02-1.64,.21,s*1.39],[i*1.55-2.12,-.63,s*1.8]],.139));rod('fang','763626',[1.12,.14,s*.19],[2,.06,s*.19],.172)});
 loop(24,(i,t)=>rod('bristle','ffc476',[1.38*Math.cos(t),.4,Math.sin(t)],[1.78*Math.cos(t),1.08,1.47*Math.sin(t)],.017))
 }
 if(id==='barnacle'){
 egg('base','998b82',0,-1.51,0,2.7,.3,1.89);loop(12,(i,t)=>{
 rod('plates',i%2?'dfccad':'c79f7d',[1.58*Math.cos(t),-1.44,1.58*Math.sin(t)],[.67*Math.cos(t),.56,.67*Math.sin(t)],.43);
 let x=(i-6)*.105;path('cirri','ee984c',[[0,.16,0],[x,.92,0],[2*x,1.61,.1],[2*x+.41+move*.17,1.99,.19]],.049);
 loop(5,j=>rod('cirri','ffca8c',[x*(1+j/5),.92+j*.136,.08],[x*(1+j/5)-.21,1.18+j*.136,.19],.013))})
 }
 if(id==='squid'||id==='octo'||id==='clam'||id==='snail'){
 let mol=id==='squid'||id==='octo';
 egg('digest','digest',-.63,0,0,.6,.27,.34,0,'digest');rod('digest','digest',[-.46,0,0],[mol?.84:1.2,-.19,0],.11,'digest');
 egg('blood','blood',-.83,.53,0,.22,.26,.17,0,'blood');
 if(id==='snail')egg('lung','56c7ef',.2,.43,.51,.63,.23,.41,0,'lung');
 else pair(s=>loop(8,i=>egg('breath','breath',-1.52+i*.16,-.22,s*.47,.084,.4,.11,.32,'breath')));
 if(mol)rod('jet','efb076',[-.72,-.45,0],[.46,-.97,0],.21)
 }
 if(id==='worm'){
 egg('crop','efb66a',2.02,.01,.48,.24,.15,.15,0,'digest');
 egg('grind','cf713f',1.53,.02,.45,.29,.19,.21,0,'digest');
 loop(13,(j,t)=>{let x=2.95-j*.48;egg('kidney','c8a4ff',x,-.09,.53*Math.sin((3.3-x)/6.6*2*Math.PI*1.32)+.13,.082,.08,.07,0,'waste')});
 }
 if(insect||crab||spider||many||id==='worm'||id==='round'||id==='flat'||id==='leech'){
 let len=many||id==='worm'||id==='round'||id==='leech'||id==='flat'?3:insect?(hop?2.61:2):1.77,end=len===3?3:insect?1.94:1.28;
 let Z=x=>len===3?.53*Math.sin((3.3-x)/6.6*2*Math.PI*1.32+move*.42):0;
 const cord=(key,col,y,z,a,b,r)=>loop(14,j=>{let x=a+(b-a)*j/14,v=x+(b-a)/14;rod(key,col,[x,y,Z(x)+z],[v,y,Z(v)+z],r,key)});
 cord('digest','digest',0,0,id==='flat'?-.58:-len,end,.108);
 egg('digest','d87026',.03,.04,Z(0),.58,.21,.18,0,'digest');
 if(id!=='flat'&&id!=='round')cord('blood','blood',len===3?.16:.32,0,-len,end-.21,.054);
 cord('nerve','nerve',len===3?-.14:-.26,.03,-len,end,.042);
 loop(8,i=>{let x=-len+i*(len+end)/8;egg('nerve','ffe673',x,len===3?-.14:-.26,Z(x),.097,.069,.074,0,'nerve')});
 pair(s=>{
 if(insect||many)loop(8,i=>{let x=-len+.32+i*(len+.48)/8;path('breath','breath',[[x,0,Z(x)+s*.49],[x,.11,Z(x)+s*.2],[x+.3,.15,Z(x)+s*.22]],.042,'breath');egg('breath','88faff',x,0,Z(x)+s*.49,.072,.044,.06,0,'breath')});
 if(crab||spider&&id!=='tick')loop(7,i=>egg('breath','breath',crab?.01+i*.11:-1.3+i*.09,0,s*.51,.045,.32,.22,.32,'breath'));
 if(insect||spider)loop(5,i=>rod('waste','waste',[-.36,0,0],[-1.27,-.22+i*.11,s*.24],.032,'waste'));
 rod('muscle','muscle',[-.42,0,s*.31],[1,.18,s*.33],.142,'muscle')
 })
 }
 if(m){
  for(let p of out){
   if(['head','eye','mouth','thorax','abd','feel'].includes(p.k)){
    p.p[1]=p.p[1]*.64;p.p[2]*=.63;p.r=p.r.map(v=>v*.69)
   }
   if(p.k==='legs'){p.p[1]*=1.44;p.p[2]*=1.32;p.r[0]*=1.39;p.r[1]*=.51;p.r[2]*=.51}
  }
  rod('mouth','aa7162',[1.85,-.1,0],[3.78,-.77,0],.036);
  rod('abd','4f3938',[-2.91,.09,0],[1.51,.1,0],.154)
 }
 if(id==='lady'||id==='beetle'){
  pair(s=>{for(let j=0;j<4;j++){let x=-.42-j*.43;egg('wing',id==='lady'?'291822':'56d9b2',x,.98-.16*Math.abs(j-1.5),.58*s,.13,.08,.14)}})
 }
 if(id==='ant')egg('thorax','943816',-.14,.03,0,.42,.31,.27);
 if(id==='crab')for(let p of out)if(p.k==='abd'){p.p=[-.36,-.49,0];p.r=[.77,.24,.56]}
 if(id==='tick')for(let p of out){if(p.k==='eye')p.r=[.025,.025,.025];if(p.k==='abd'){p.p=[-.29,.06,0];p.r=[1.69,1.01,1.23];p.rgb=[109,74,58]}if(p.k==='legs')p.p[0]+=.48}
 if(id==='sponge')loop(5,(i,t)=>{let y=.31+i*.25;egg('opening','50261b',1.3*Math.sin(t),y+.39,Math.cos(t),.29,.1,.26)});
 if(id==='squid')pair(s=>rod('fin','c55f86',[-2.28,.23,0],[-3.06,.21,1.07*s],.19,'out',2.2))
 if(id==='leech')for(let s of [-1,1])egg('suck','be846e',s*3.28,.04,s>0?0:.48,.32,.13,.32);
 if(id==='plant')egg('vacuole','63cfe2',.4,-.36,.32,.76,.44,.32,0,'inside');
 if(id==='alga')egg('plastid','c2e868',.46,.07,.54,.74,.64,.21,0,'inside');
 if(id==='para')egg('pore','23504c',1.96,-.39,.41,.19,.09,.08);
 return out
}
// Rays through the projected quadric solve a quadratic in depth. The gradient gives its surface normal.
function render(cv,objects,opt={}){
 const {yaw=-.31,pitch=.29,zoom=1,split=0,mode='all',selected='',light=1,opacity=1,iso=false,hidden=[],cut=false,flow=0}=opt,W=cv.width,H=cv.height,ctx=cv.getContext('2d'),buf=ctx.createImageData(W,H),pix=buf.data,zbuf=new Float32Array(W*H).fill(-1e6),hit=new Uint16Array(W*H),points={};
 const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch);
 function rot([x,y,z]){let f=z*ca-x*sa;return [x*ca+z*sa,f*sb-y*cb,f*cb+y*sb]}
 let scale=Math.min(W/9.4,H/5.85)*zoom/(1+split*.45),ox=W*.5+(opt.dx||0)*W,oy=H*.51+(opt.dy||0)*H;
 let order=objects.map((o,i)=>[o,i]).sort(([a],[b])=>(a.layer==='out')-(b.layer==='out'));
 for(let [o,i] of order){
  const {p,k,layer,r,rgb,axes}=o,outer=layer==='out',focus=k===selected;
  if(hidden.includes(k)||iso&&!focus||!iso&&!outer&&mode!=='all'&&mode!=='inside'&&layer!==mode)continue;
  let alpha=iso?1:outer?(mode==='all'||mode==='out'?opacity:opacity*.105):1;
  if(!alpha)continue;
  let [x,y,z]=rot(p),off=split*(outer?1:.45);
  x=x*scale*(1+off*.35)+ox;y=(y*(1+off*.38)+off*(outer?(p[1]>.04?-1:1):0))*scale+oy;z=z*scale;
  let M=axes.map(rot),a=0,b=0,c=0,d=0,e=0,f=0,wx=0,wy=0;
  for(let j=0;j<3;j++){
   let [u,v,w]=M[j],h=r[j]*scale,q=1/(h*h);
   wx+=u*u*h*h;wy+=v*v*h*h;
   a+=u*u*q;b+=v*v*q;c+=w*w*q;d+=u*v*q;e+=u*w*q;f+=v*w*q
  }
  wx=Math.sqrt(wx);wy=Math.sqrt(wy);
  if(!points[k]||points[k].mass<r[0]*r[1]*r[2])points[k]={x:x/W,y:y/H,mass:r[0]*r[1]*r[2]};
  let x0=Math.max(0,Math.floor(x-wx)),x1=Math.min(W-1,Math.ceil(x+wx)),y0=Math.max(0,Math.floor(y-wy)),y1=Math.min(H-1,Math.ceil(y+wy));
  const [red,green,blue]=rgb,shine=k==='eye'?1.6:.51;
  for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
   let u=X-x,v=Y-y,index=Y*W+X,t=e*u+f*v,det=t*t-c*(a*u*u+2*d*u*v+b*v*v-1);
   if(det<0)continue;
   let root=Math.sqrt(det),w=(root-t)/c,D=z+w;
   if(cut&&D>0&&outer){if(z+(-root-t)/c>0)continue;w=-z;D=0;root=.18*(Math.abs(a*u)+Math.abs(b*v))}
   if(D<zbuf[index])continue;
   let nx=a*u+d*v+e*w,ny=d*u+b*v+f*w,nz=root,length=1/Math.sqrt(nx*nx+ny*ny+nz*nz);
   nx*=length;ny*=length;nz*=length;
   let diff=Math.max(0,-.33*nx-.81*ny+.49*nz),rim=(1-nz)**3;
   let spec=Math.max(0,-.24*nx-.49*ny+.838*nz)**28*shine,grain=((X*17+Y*47+X*Y)%23-11)*.002;
   let brightness=(.44+diff*.68+grain)*light,glow=focus?(18+rim*96):0;
   if(flow&&!outer)glow+=Math.max(0,Math.cos((X/W*13-flow)*2))**7*91;
   let j=index*4,al=alpha,old=pix[j+3]/255;
   if(alpha<1&&old>.98)al=alpha*.55;
   let A=al+old*(1-al),m=al/A,h=1-m;
   pix[j]=h*pix[j]+m*(red*brightness+spec*218+glow*.56+rim*39);
   pix[j+1]=h*pix[j+1]+m*(green*brightness+spec*235+glow+rim*72);
   pix[j+2]=h*pix[j+2]+m*(blue*brightness+spec*250+glow*.93+rim*59);
   pix[j+3]=255*A;
   if(alpha>.23||!hit[index]){hit[index]=i+1;zbuf[index]=D}
  }
 }
 ctx.putImageData(buf,0,0);
 return {points,pick:(x,y)=>objects[hit[Math.floor(y*H)*W+Math.floor(x*W)]-1]?.k}
}

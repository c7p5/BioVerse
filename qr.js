// QR Model 2, byte mode, L correction. URL strings are ASCII after URL serialization.
function qrMatrix(url,mask=0){
 const bytes=[...new TextEncoder().encode(url)];
 const spec=[[4,20,[80],[6,26]],[6,18,[68,68],[6,34]],[9,30,[116,116],[6,26,46]],[12,24,[92,92,93,93],[6,32,58]]].find(([v,e,l])=>bytes.length+(v<10?2:3)<=l.reduce((a,b)=>a+b));
 if(!spec)throw Error('long');
 const [v,e,l,centers]=spec,n=17+4*v,bits=[],data=[],blocks=[],parity=[];
 const put=(x,k)=>{while(k)bits.push(x>>--k&1)};
 put(4,4);put(bytes.length,v<10?8:16);bytes.forEach(x=>put(x,8));put(0,4);
 for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b));
 const mul=(a,b)=>{let z=0;while(b){if(b&1)z^=a;a=a<<1^(a&128?285:0);b>>=1}return z};
 let poly=[1],x=1;
 for(let i=0;i<e;i++){poly.push(0);for(let j=i+1;j;j--)poly[j]^=mul(poly[j-1],x);x=mul(x,2)}
 let pad=236;
 for(const len of l){
 const block=data.splice(0,len),r=Array(e).fill(0);
 while(block.length<len){block.push(pad);pad^=253}
 for(const b of block){let k=r.shift()^b;r.push(0);for(let j=0;j<e;j++)r[j]^=mul(poly[j+1],k)}
 blocks.push(block);parity.push(r)
 }
 bits.length=0;
 for(const set of [blocks,parity])for(let i=0;i<set.at(-1).length;i++)for(const arr of set)if(i<arr.length)put(arr[i],8);
 const a=Array.from({length:n},()=>Array(n).fill(null));
 for(const [y,x] of [[3,3],[n-4,3],[3,n-4]])for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)if(a[y+i]&&x+j>=0&&x+j<n)a[y+i][x+j]=+[0,1,3].includes(Math.max(Math.abs(i),Math.abs(j)));
 for(let y of centers)for(let x of centers)if(a[y][x]===null)for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)a[y+i][x+j]=+(Math.max(Math.abs(i),Math.abs(j))!==1);
 for(let i=8;i<n-8;i++){a[6][i]??=1-i%2;a[i][6]??=1-i%2}
 function code(x,k,g){let r=x<<k;for(let i=18;i>=k;i--)if(r>>i&1)r^=g<<(i-k);return x<<k|r}
 const format=code(8+mask,10,0x537)^0x5412;
 for(let i=0;i<15;i++){a[i<6?i:i<8?i+1:n-15+i][8]=a[8][i<8?n-i-1:i===8?7:14-i]=format>>i&1}
 a[n-8][8]=1;
 if(v>=7)for(let i=0;i<18;i++){let j=n-11+i%3,k=Math.floor(i/3);a[j][k]=a[k][j]=code(v,12,0x1f25)>>i&1}
 let up=true,t=0;
 for(let j=n-1;j>0;j-=2){if(j===6)j--;for(let r=0;r<n;r++){let y=up?n-1-r:r;for(let x of [j,j-1])if(a[y][x]===null)a[y][x]=(bits[t++]||0)^+([x+y,y,x,(x+y),Math.floor(y/2)+Math.floor(x/3),x*y%2+x*y%3,x*y%2+x*y%3,x*y%3+(x+y)%2][mask]%([2,3].includes(mask)?3:mask===5?6:2)===0)}up=!up}
 return a
}
function qrDraw(canvas,url){
 let best=Infinity,matrix;
 for(let mask=0;mask<8;mask++){
 const a=qrMatrix(url,mask);let score=0;
 for(const row of [...a,...a.map((_,i)=>a.map(r=>r[i]))]){
 const str=row.join('');
 for(let s of str.match(/0{5,}|1{5,}/g)||[])score+=s.length-2;
 score+=40*(str.match(/10111010000|00001011101/g)||[]).length
 }
 a.forEach((row,y)=>row.forEach((c,x)=>{if(x&&y&&row[x-1]===c&&a[y-1][x]===c&&a[y-1][x-1]===c)score+=3}));
 if(score<best){best=score;matrix=a}
 }
 const ctx=canvas.getContext('2d'),scale=18;
 canvas.width=canvas.height=(matrix.length+8)*scale;ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#061c17';
 matrix.forEach((row,y)=>row.forEach((b,x)=>{if(b)ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale)}))
}
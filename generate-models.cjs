const fs=require('fs'),actions={};
process.chdir(__dirname);
fs.mkdirSync('models',{recursive:true});
eval(['catalog','engine','export'].map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')+`
for(let s of species){
const data=Buffer.from(toGLB(s.id));
const model=JSON.parse(data.subarray(20,20+data.readUInt32LE(12)));
if(data.toString('ascii',0,4)!=='glTF'||data.readUInt32LE(8)!==data.length||!model.meshes.length)throw Error(s.id);
fs.writeFileSync('models/'+s.id+'.glb',data);
}console.log(species.length)`);
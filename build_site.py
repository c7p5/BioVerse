from pathlib import Path
import shutil,json,re,hashlib
site=Path('_site')
site.mkdir(exist_ok=True)
for p in Path('.').iterdir():
    if p.suffix in {'.js','.webmanifest','.svg','.png','.css','.html'} or p.name=='LICENSE':
        shutil.copyfile(p,site/p.name)
shutil.copytree('models',site/'models',dirs_exist_ok=True)
lines=json.loads(Path('spoken.json').read_text(encoding='utf-8-sig'))
if not lines or 'hopper' not in lines:raise ValueError('No voice scripts')
dest=site/'voice/male'
dest.mkdir(exist_ok=True,parents=True)
mapping={}
for key in lines:
    if not re.fullmatch('[a-zA-Z0-9_-]+',key):raise ValueError(key)
    path=Path('voice/male')/(key+'.mp3')
    raw=path.read_bytes()
    if path.is_symlink() or len(raw)<512 or not (raw.startswith(b'ID3') or raw[0]==255 and raw[1]&224==224):
        raise ValueError('Invalid MP3: '+key)
    name=key+'-'+hashlib.sha256(raw).hexdigest()[:12]+'.mp3'
    (dest/name).write_bytes(raw)
    mapping[key]='voice/male/'+name
(site/'voices.js').write_text('window.bioClips='+json.dumps({'male':mapping})+';',encoding='utf8')
sw=site/'sw.js'
stamp=hashlib.sha256(b''.join(p.read_bytes() for p in sorted(site.iterdir()) if p.is_file())).hexdigest()[:16]
sw.write_text(re.sub(r"cacheName=base\+'[^']+'","cacheName=base+'"+stamp+"'",sw.read_text(encoding='utf-8-sig')),encoding='utf8')
print('Verified MP3 files:',len(mapping))

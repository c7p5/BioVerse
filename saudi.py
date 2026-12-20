"""Generate MP3 assets before publication. See README for model attribution."""
import sys, json, re, math
from pathlib import Path
from huggingface_hub import snapshot_download
import torch, numpy as np, noisereduce as nr, soundfile as sf

torch.set_num_threads(2)
root=Path(snapshot_download("Messam174/tiny-voca-arabic-TTS-saudi"))
print("Model revision:",root.name,flush=True)
sys.path.insert(0,str(root/"code"))
from tiny_voca.infer import load_model, speak_text
model=load_model(str(root/"tiny-voca-arabic-saudi.pt"))
lines=json.loads(Path("spoken.json").read_text(encoding="utf-8-sig"))
out=Path("voice/male")
out.mkdir(exist_ok=True,parents=True)
cache={}
def sections(text):
    s=""
    for phrase in re.findall(r"[^.!؟]+[.!؟]*",text):
        if len(s)+len(phrase)>210 and s.strip():
            yield s.strip()
            s=""
        s+=phrase
        while len(s)>210:
            i=s.rfind(" ",0,205)
            if i<1:i=205
            yield s[:i]
            s=s[i:].strip()
    if s.strip():yield s.strip()
@torch.inference_mode()
def make(text):
    audio=[]
    for section in sections(text):
        wave,_=speak_text(model,section,"a000",pitch_smooth=5,case_endings=False)
        y=wave.detach().cpu().numpy().reshape(-1)
        if len(y)<2400 or not np.isfinite(y).all() or np.max(abs(y))<0.0001:
            raise RuntimeError("Empty audio: "+section)
        if len(y)>24000:
            clean=nr.reduce_noise(y=y,sr=24000,stationary=True,prop_decrease=.75)
            if np.isfinite(clean).all() and np.max(abs(clean))>.001:y=clean
        audio.extend([y,np.zeros(5400,dtype=np.float32)])
    a=np.concatenate(audio)
    return a*(.9/max(.001,np.max(abs(a))))
for idx,(key,text) in enumerate(lines.items(),1):
    if not re.fullmatch("[a-zA-Z0-9_-]+",key):raise ValueError(key)
    path=out/(key+".mp3")
    if text in cache:path.write_bytes(cache[text].read_bytes());continue
    print(idx,len(lines),key,flush=True)
    wave=make(text)
    sf.write(str(path),wave,24000,format="MP3")
    check,sr=sf.read(str(path),dtype="float32")
    if sr!=24000 or len(check)<7200 or not np.isfinite(check).all() or np.std(check)<.0001:
        raise RuntimeError("Audio verification failed: "+key)
    cache[text]=path

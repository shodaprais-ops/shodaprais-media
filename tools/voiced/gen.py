import sys, json, torch, numpy as np, soundfile as sf
from chatterbox.tts import ChatterboxTTS
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
import re
m=ChatterboxTTS.from_pretrained(device="cpu"); wm=WhisperModel('base.en',device='cpu',compute_type='int8')
S=json.load(open('scripts.json'))
def norm(s): return re.sub(r"[^a-z ]","",s.lower().replace("-"," ")).split()
for name in sys.argv[1:]:
    sr=m.sr; parts=[np.zeros(int(sr*.35))]; lines=[]; t=.35
    for k,(txt,p) in enumerate(S[name]):
        best=None
        for seed in (7,11,23,5):
            torch.manual_seed(seed)
            w=m.generate(txt,exaggeration=0.75,cfg_weight=0.4).squeeze().numpy()
            nz=np.where(np.abs(w)>0.01)[0]; w=w[max(0,nz[0]-200):nz[-1]+600]
            hyp=" ".join(s.text for s in wm.transcribe(resample_poly(w,16000,sr).astype(np.float32))[0])
            a,b=norm(txt),norm(hyp)
            ok = len(b)>=len(a)-1 and len(b)<=len(a)+1 and len(w)/sr < 0.55*len(txt.split())+1.2
            print(name,k,seed,ok,'|',hyp,flush=True)
            best=w
            if ok: break
        lines.append({"text":txt,"start":t,"end":t+len(best)/sr})
        parts+=[best,np.zeros(int(sr*p))]; t+=len(best)/sr+p
    y=np.concatenate(parts); sf.write(f'{name}.wav',y,sr); json.dump(lines,open(f'{name}_lines.json','w'),indent=1)
    print("DONE",name,round(len(y)/sr,2),flush=True)

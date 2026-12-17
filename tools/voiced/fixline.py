import sys, json, torch, numpy as np, soundfile as sf
from chatterbox.tts import ChatterboxTTS
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
name, k, txt, want = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4].lower()
m=ChatterboxTTS.from_pretrained(device="cpu"); wm=WhisperModel('base.en',device='cpu',compute_type='int8')
a,sr=sf.read(f'{name}.wav'); L=json.load(open(f'{name}_lines.json'))
for seed in (3,11,19,29,41):
    torch.manual_seed(seed); w=m.generate(txt,exaggeration=0.75,cfg_weight=0.4).squeeze().numpy()
    nz=np.where(np.abs(w)>0.01)[0]; w=w[max(0,nz[0]-200):nz[-1]+600]
    hyp=" ".join(s.text for s in wm.transcribe(resample_poly(w,16000,sr).astype(np.float32))[0]); print(seed,hyp,flush=True)
    if want in hyp.lower(): break
s0,e0=int(L[k]['start']*sr),int(L[k]['end']*sr); d=len(w)/sr-(L[k]['end']-L[k]['start'])
a=np.concatenate([a[:s0],w,a[e0:]]); L[k]['end']=L[k]['start']+len(w)/sr
for j in range(k+1,len(L)): L[j]['start']+=d; L[j]['end']+=d
sf.write(f'{name}.wav',a,sr); json.dump(L,open(f'{name}_lines.json','w'),indent=1)
import os; os.path.exists(f'{name}_words.json') and os.remove(f'{name}_words.json'); print('spliced',d)

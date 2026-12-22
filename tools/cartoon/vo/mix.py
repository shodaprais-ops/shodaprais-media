# mix.py EP spec.json START -> ../EP/v.wav + tl.json. rows: [file or [files], who, text, gapAfter, dB]
import sys,json,numpy as np,soundfile as sf,pyloudnorm as pl
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
SR=48000;ep=sys.argv[1];S=json.load(open(sys.argv[2]));t=float(sys.argv[3]);wm=WhisperModel('small',device='cpu',compute_type='int8');L=[];V=np.zeros(45*SR)
def rd(n):
    y,sr=sf.read(f'v/{n}.wav');e=np.abs(y)>.02;y=y[max(0,np.argmax(e)-int(.02*sr)):len(y)-np.argmax(e[::-1])+int(.07*sr)];return resample_poly(y,SR,sr)
for n,who,txt,gap,db in S:
    if isinstance(n,list):
        a=[rd(k) for k in n];m=max(map(len,a));x=sum(np.pad(k/np.sqrt((k**2).mean()),(0,m-len(k))) for k in a);x=x/np.abs(x).max()*.8
    else:x=rd(n)
    raw=x.copy();p=np.pad(x,(0,max(0,int(.6*SR)-len(x))));x=x*10**((-18+db-pl.Meter(SR,block_size=.4).integrated_loudness(p))/20);pk=np.abs(x).max();x=np.tanh(x/.8)*.8 if pk>.8 else x
    f=int(.03*SR);x[-f:]*=np.linspace(1,0,f);i=int(t*SR);V[i:i+len(x)]+=x;d=len(x)/SR;tk=txt.split()
    ws=[(w.start,w.end) for s in wm.transcribe(resample_poly(raw,1,3).astype(np.float32),language='en',word_timestamps=True)[0] for w in s.words]
    if len(ws)!=len(tk):c=np.cumsum([0]+[len(q)+2 for q in tk]);ws=[(a/c[-1]*d,b/c[-1]*d) for a,b in zip(c,c[1:])]
    L.append(dict(who=who,start=round(t,3),end=round(t+d,3),words=[[tk[j],round(t+min(a,d-.05),3),round(t+min(b,d),3)] for j,(a,b) in enumerate(ws)]));print(round(t,2),round(t+d,2),who,txt);t+=d+gap
E_=round(t,2);V=V[:int(E_*SR)];n=int(E_*30);env=np.array([np.sqrt((V[int(f/30*SR):int((f+1)/30*SR)]**2).mean()) for f in range(n)]);env=np.clip(env/np.percentile(env[env>.005],88),0,1);env[env<.09]=0
sf.write(f'../{ep}/v.wav',V,SR);json.dump(dict(lines=L,env=[round(float(x),3) for x in env],end=E_),open(f'../{ep}/tl.json','w'));print('END',E_)

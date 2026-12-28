import torch,numpy as np,soundfile as sf,gc,os
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
from qwen_tts import Qwen3TTSModel
from pit import pitch
torch.set_num_threads(2)
END=" Clear crisp close-mic studio recording, no reverb."
AC=" Speaks English with a light, natural Balkan accent, easy to understand."
REF={'vera':"So, tell us. Whose sarma is better?",'mira':"Careful, Zoran. Think before you answer.",'zoran':"Both! Both are the best! I swear!",'luka':"But Dad, you said hers is too salty!",'milan':"Tell her I'm not hungry. And tell her I was right."}
D={'zoran':("A big heavy Balkan man in his fifties with a very deep, low bass voice, gruff and rough. Nervous but trying to sound relaxed. Low pitch throughout, never shouting, never high."+AC+END,7),
'luka':("A young boy voiced by an adult cartoon voice actress, bright, high, bratty and energetic, playful sing-song delivery."+AC+END,7),
'mira':("A Balkan mother in her forties, sugary sweet and fake polite, smiling through her teeth, with menace underneath."+AC+END,7),
'vera':("A tough, bossy Balkan grandmother in her seventies, low raspy voice, dry humour, commanding, short firm phrases, amused with herself."+AC+END,7),
'milan':("A stubborn Balkan grandfather in his late seventies, dry gravelly old voice, slow and completely deadpan, bored, every word costs him effort. Low pitch."+" Speaks English with a light, natural Balkan accent, easy to understand. Clear crisp close-mic studio recording, no reverb.",11)}
wm=WhisperModel('small',device='cpu',compute_type='int8')
def save(f,w,sr,lang='en'):
    w=np.asarray(w,dtype=np.float32);k=np.where(np.abs(w)>.01)[0];w=w[max(0,k[0]-int(.01*sr)):k[-1]+int(.06*sr)]
    h=" ".join(x.text for x in wm.transcribe(resample_poly(w,16000,sr).astype(np.float32),language=lang)[0])
    sf.write(f,w/np.abs(w).max()*.9,sr);print(f,round(len(w)/sr,2),pitch(w,sr),'|',h,flush=True)
kw=dict(device_map="cpu",dtype=torch.bfloat16,attn_implementation="sdpa")
if not all(os.path.exists(f'locked/{k}.wav') for k in REF):
    m=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",**kw);print('design loaded',flush=True)
    for k,(d,s) in D.items():
        torch.manual_seed(s);w,sr=m.generate_voice_design(text=REF[k],language="English",instruct=d);save(f'locked/{k}.wav',w[0],sr)
    del m;gc.collect()
m=Qwen3TTSModel.from_pretrained("/root/.cache/huggingface/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-Base/snapshots/fd4b254389122332181a7c3db7f27e918eec64e3",**kw)
P={k:m.create_voice_clone_prompt(ref_audio=f'locked/{k}.wav',ref_text=REF[k]) for k in REF}


P['ratka']=m.create_voice_clone_prompt(ref_audio='locked/ratka.wav',ref_text="Oh. He didn't tell you? I don't want to get involved.")
LREF="Sorry! It is just my allergy. Why is everyone looking at me?"
J=lambda n,k,t,la='English',h='en':(n,k,t,la,h)
L=[J('n4c','zoran',"Не мърдай!",'Russian','sr'),J('n4d','zoran',"Нэ мрдай!",'Russian','sr'),J('n4e','zoran',"Nemrdai!",'Italian','sr'),J('n4f','zoran',"Немрдај!",'Russian','sr'),J('n4g','zoran',"Ne mrdaj!",'German','sr'),J('k1c','mira',"Койе?",'Russian','sr'),J('f1e','ratka',"Only one kafay!"),J('f1g','ratka',"Кафэ!",'Russian','sr'),J('k3','ratka',"I can see your feet."),J('r3','mira',"Eight!"),J('f4','mira',"WHICH divorce?!"),J('f2','ratka',"You look tired. Make another one."),J('k4','vera',"Why are you on the floor?")]
def go(LL,seeds):
    for s in seeds:
        for n,k,t,la,h in LL:
            try:
                torch.manual_seed(s);w,sr=m.generate_voice_clone(text=t,language=la,voice_clone_prompt=P[k]);save(f'v/{n}_{s}.wav',w[0],sr,h)
            except Exception as e:print('ERR',n,s,e,flush=True)
go(L[:5],(7,));go(L,(42,));print("S42DONE",flush=True);

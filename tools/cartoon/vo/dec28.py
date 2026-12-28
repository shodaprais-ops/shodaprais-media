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
m=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",**kw)
P={k:m.create_voice_clone_prompt(ref_audio=f'locked/{k}.wav',ref_text=REF[k]) for k in REF}


P['ratka']=m.create_voice_clone_prompt(ref_audio='locked/ratka.wav',ref_text="Oh. He didn't tell you? I don't want to get involved.")
LREF="Sorry! It is just my allergy. Why is everyone looking at me?"
J=lambda n,k,t,la='English',h='en':(n,k,t,la,h)
L=[J('r1a','mira',"Руска!",'Russian','sr'),J('r1b','mira',"¡Ruska!",'Spanish','sr'),J('r3','mira',"Eight."),J('r4','zoran',"It's even better today."),J('r5','luka',"It's GONE!"),J('r6','mira',"You liked it that much?"),
J('k1a','mira',"Кой э?",'Russian','sr'),J('k1b','mira',"¿Koy e?",'Spanish','sr'),J('k2','zoran',"Are we expecting someone?"),J('k3','ratka',"I can see your feet."),J('k4','vera',"Why are you on the floor?"),
J('n1','zoran',"The match is starting! Luka!"),J('n2','luka',"Here?"),J('n3','zoran',"Left. Up. More."),J('n4a','zoran',"Не мрдай!",'Russian','sr'),J('n4b','zoran',"¡Ne merdái!",'Spanish','sr'),J('n5','luka',"How long is the match?"),J('n6','zoran',"Ninety minutes."),J('n7','zoran',"Goal!"),J('n8','zoran',"Extra time."),
J('f1a','ratka',"Only one kafeh! I'm not even taking off my coat."),J('f1b','ratka',"¡Kafe!",'Spanish','sr'),J('f1c','ratka',"Only one!"),J('f1d','ratka',"I'm not even taking off my coat."),J('f2','ratka',"You look tired. Make another one."),J('f3','ratka',"So. The divorce at number twelve."),J('f4','mira',"WHICH divorce?!"),J('f5','ratka',"I really have to go."),J('f6','mira',"Wait. One coffee.")]

def go(LL,seeds):
    for s in seeds:
        for n,k,t,la,h in LL:
            try:
                torch.manual_seed(s);w,sr=m.generate_voice_clone(text=t,language=la,voice_clone_prompt=P[k]);save(f'v/{n}_{s}.wav',w[0],sr,h)
            except Exception as e:print('ERR',n,s,e,flush=True)
go(L,(7,));print('S7DONE',flush=True);

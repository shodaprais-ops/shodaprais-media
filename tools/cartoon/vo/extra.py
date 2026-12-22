import re
src=open('voices.py').read().split("L=[('p01'")[0]
exec(src)
for s in (7,42,11):
    for n,k,t,la,h in [('p02e','milan',"Пэтарда.",'Russian','sr'),('p02s','milan',"Petarda.",'Spanish','sr'),('p08b','zoran',"Yes. We had.",'English','en'),('p08c','zoran',"Had!",'English','en')]:
        torch.manual_seed(s);w,sr=m.generate_voice_clone(text=t,language=la,voice_clone_prompt=P[k]);save(f'v/{n}_{s}.wav',w[0],sr,h)
print('ALLDONE',flush=True)

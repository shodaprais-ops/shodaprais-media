import os
src=open('voices.py').read().split("L=[('p01'")[0]
src=src.replace("'milan':\"Tell her I'm not hungry. And tell her I was right.\"}","'ratka':\"Oh. He didn't tell you? I don't want to get involved.\"}",1)
src=src.replace("'milan':(\"A stubborn Balkan grandfather in his late seventies, dry gravelly old voice, slow and completely deadpan, bored, every word costs him effort. Low pitch.\"+","'ratka':(\"A nosy Balkan neighbour woman in her sixties with a husky smoker's voice, low and conspiratorial, dry, slow, enjoying every word like a secret. Low female pitch.\"+").replace("no reverb.\",11)}","no reverb.\",42)}")
src=src.replace("for k,(d,s) in D.items():","for k,(d,s) in [(a,b) for a,b in D.items() if a=='ratka']:")
exec(src)
L=[('g01','mira',"¡Gosti!",'Spanish','sr'),('g01b','mira',"TEN MINUTES!",'English','en'),('g02','mira',"Dishes!",'English','en'),('g03','luka',"Where?",'English','en'),('g04','mira',"Oven!",'English','en'),
('g05','luka',"Laundry?",'English','en'),('g06','mira',"Bedroom!",'English','en'),('g07','luka',"Ironing board?",'English','en'),('g08','mira',"BEDROOM!",'English','en'),('g09','zoran',"And me?",'English','en'),
('g10','mira',"Ratka! Sorry about the mess.",'English','en'),('g11','ratka',"Is something burning?",'English','en'),('g12','luka',"I turned on the oven. For the cake.",'English','en'),('g13','zoran',"Welcome.",'English','en')]
for s in (7,42,11):
    for n,k,t,la,h in L:
        torch.manual_seed(s);w,sr=m.generate_voice_clone(text=t,language=la,voice_clone_prompt=P[k]);save(f'v/{n}_{s}.wav',w[0],sr,h)
print('ALLDONE',flush=True)

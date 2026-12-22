import soundfile as sf,numpy as np,json,sys
from scipy.signal import butter,sosfilt
d=sys.argv[1];v,s=sf.read(d+'/v.wav');a,_=sf.read(d+'/v_audio.wav');f=butter(2,200,'high',fs=s,output='sos');o=[]
for l in json.load(open(d+'/tl.json'))['lines']:
    i,j=int(l['start']*s),int(l['end']*s);m=a[i:j].mean(1);x=v[i:j];g=(m@x)/(x@x);r=m-g*x;q=lambda z:sosfilt(f,z).var();o.append(round(float(10*np.log10(q(g*x)/q(r)))))
print(d,o)

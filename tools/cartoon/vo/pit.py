import numpy as np
def pitch(w,sr):
    w=np.asarray(w,dtype=float); n=int(.04*sr); r=[]
    for i in range(0,len(w)-n,n//2):
        x=w[i:i+n]-w[i:i+n].mean()
        if np.sqrt((x**2).mean())<.03*np.abs(w).max(): continue
        a=np.correlate(x,x,'full')[n-1:]; lo,hi=int(sr/450),int(sr/65); k=lo+np.argmax(a[lo:hi])
        if a[k]>.35*a[0]: r.append(sr/k)
    r=np.array(r) if r else np.array([0.]); return round(float(np.median(r))),round(float(np.percentile(r,10))),round(float(np.percentile(r,90))),len(r)

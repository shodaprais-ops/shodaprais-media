"""python3 sound.py EP DUR -> v_audio.wav (voice + swing bed + events from v_sfx.json)"""
import sys,os,json,numpy as np,soundfile as sf
from scipy.signal import butter,lfilter
os.chdir('/home/claude/'+sys.argv[1]);DUR=float(sys.argv[2]);SR=48000;N=int(SR*DUR);rng=np.random.default_rng(3);EV=json.load(open('v_sfx.json'))
L=np.zeros(N);R=np.zeros(N);FX=np.zeros((N,2))
def add(sig,t,gain=1.0,pan=0.0,fx=False):
    i=int(t*SR)
    if i>=N or i<0:return
    sig=sig[:N-i];l=gain*np.sqrt(1-pan);r=gain*np.sqrt(1+pan)
    if fx:FX[i:i+len(sig),0]+=sig*l;FX[i:i+len(sig),1]+=sig*r
    else:L[i:i+len(sig)]+=sig*l;R[i:i+len(sig)]+=sig*r
def env(n,a=.005,d=.3):t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t/d)
def tone(f,dur,d=.3,harm=(1,.3,.1),a=.004):n=int(dur*SR);t=np.arange(n)/SR;return sum(h*np.sin(2*np.pi*f*(k+1)*t) for k,h in enumerate(harm))*env(n,a,d)
def lp(x,fc,o=2):b,a=butter(o,fc/(SR/2));return lfilter(b,a,x)
def hp(x,fc,o=2):b,a=butter(o,fc/(SR/2),'high');return lfilter(b,a,x)
def nf(m):return 440*2**((m-69)/12)
def ph(f):return 2*np.pi*np.cumsum(f)/SR
def nz(n):return rng.standard_normal(n)
def X(d):n=int(d*SR);return n,np.arange(n)/SR
def whoosh(dur=.5):
    n=int(dur*SR);x=nz(n);o=np.zeros(n);g=n//20
    for k in range(20):s=slice(k*g,(k+1)*g);o[s]=lp(x,400+3500*k/19)[s]
    return o*np.sin(np.pi*np.arange(n)/n)**2
def tickp(n):x=np.zeros(n);m=int(.03*SR);x[:m]=hp(nz(m),2500)*env(m,.001,.006);return x
def thud(dur=.35):n,t=X(dur);return np.sin(ph(120*np.exp(-t*8)+50))*env(n,.002,.12)+.3*lp(nz(n),1500)*env(n,.001,.04)
def trombone(notes,dur=.3):
    out=[]
    for k,m in enumerate(notes):
        last=k==len(notes)-1;d=dur*(2.4 if last else 1);n,t=X(d);vib=1+(.012*np.sin(2*np.pi*5.5*t)*(t/d) if last else 0)
        p=ph(nf(m)*vib*np.where(t<.04,.96+t,1));out.append(lp(sum(h*np.sin((j+1)*p) for j,h in enumerate([1,.7,.5,.35,.2,.1]))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.08),1800))
    return np.concatenate(out)
bpm=EV.get('bpm',96);beat=60/bpm;sw=beat*.62;be=EV['end'];prog=[(48,[60,64,67]),(53,[65,69,72]),(55,[62,67,71]),(48,[60,64,67])];bar=0;t=.15
while t<be:
    root,ch=prog[bar%4]
    for b in range(4):
        tb=t+b*beat
        if tb>=be:break
        add(lp(tone(nf([root,root+7,root+12,root+7][b]-12),.5,.22,(1,.5,.2,.1)),900),tb,.30);add(tone(nf(ch[(b+bar)%3]+12),.4,.12,(1,0,.25,0,.08),.002),tb+sw,.085,.3*(1 if b%2 else -1))
        m=int(.07*SR);z=hp(nz(m),5000)*env(m,.004,.02);add(z,tb,.05,-.4);add(z,tb+sw,.035,-.4)
    t+=4*beat;bar+=1
VO=np.zeros(N);vo,_=sf.read('v.wav');VO[:min(N,len(vo))]=vo[:N]
ev=lp(np.abs(VO),6,1);duck=1-.45*np.clip(ev/(max(ev.max(),1e-9)*.35),0,1)
tt=np.arange(N)/SR;gate=np.clip((be+.3-tt)/.4,0,1)
for a,b in EV.get('mute',[]):gate*=1-np.clip(np.minimum((tt-a)/.15,(b-tt)/.3),0,1)
bg_=EV.get('bed',1);L*=duck*gate*bg_;R*=duck*gate*bg_
for e in EV['events']:
    k,t0=e[0],e[1];A=lambda s,g,p=0:add(s,t0,g,p,True)
    if k=='pop':n=int(.12*SR);A(np.sin(ph(np.linspace(500,950,n)))*env(n,.002,.04),.16)
    elif k=='whoosh':A(whoosh(),.2)
    elif k=='thud':A(thud(),.55)
    elif k=='step':A(thud(.16),e[2],.2)
    elif k=='creak':n,x=X(.7);A(lp(np.sign(np.sin(ph(300+120*np.sin(x*7)+80*x)))*.3,1800)*np.sin(np.pi*x/.7),.25,.2)
    elif k=='boing':n,x=X(.6);A(np.sin(ph(180+120*np.exp(-x*3)*np.sin(2*np.pi*9*x)+60*np.exp(-x*5)))*env(n,.002,.25),.3)
    elif k=='boom':
        n,x=X(1.5);low=np.sin(ph(95*np.exp(-x*4)+38))*env(n,.002,.34);cr=lp(nz(n),3200)*env(n,.0008,.13);sp=hp(nz(n),2500)*(rng.random(n)<.004)*np.exp(-x*2.6)*6;A(low+cr*.8+sp*.3,.62)
        m,y=X(.9);add(lp(nz(m),420)*np.sin(np.pi*y/.9)**2,t0+.18,.5,.2,True)
    elif k=='drip':n=int(.16*SR);x=np.arange(n)/SR;A(np.sin(ph(620+1500*(x/.16)**1.6))*env(n,.002,.045),e[2],-.1)
    elif k=='tock':n=int(.09*SR);x=np.arange(n)/SR;A(np.sin(2*np.pi*e[2]*x)*env(n,.0008,.014)+.4*tickp(n),.4,.1)
    elif k=='meow':
        n,x=X(.62);u=x/.62;p=ph((520+380*np.sin(np.pi*np.minimum(1,u*1.15))-60*u)*(1+.012*np.sin(2*np.pi*7*x)));A(lp(sum(h*np.sin((j+1)*p) for j,h in enumerate([1,.8,.55,.4,.22,.12])),1400,1)*np.minimum(1,x/.03)*np.clip((.62-x)/.22,0,1),.17,-.35)
    elif k=='wind':n,x=X(e[2]);w=nz(n);A((lp(hp(w,250),750)+.5*lp(hp(w,700),1300)*np.sin(2*np.pi*.8*x)**2)*np.sin(np.pi*x/e[2])**.8,e[3])
    elif k=='ding':A(np.concatenate([tone(nf(76),.55,.5,(1,.4,.15),.002)[:int(.45*SR)],tone(nf(72),1.,.7,(1,.4,.15),.002)]),.4)
    elif k=='slam':n,x=X(.45);A(np.sin(ph(150*np.exp(-x*9)+45))*env(n,.001,.1)+.7*lp(nz(n),1700)*env(n,.0008,.045),.95)
    elif k=='plate':
        for q in range(e[2]):n,x=X(.35);add(sum(a*np.sin(2*np.pi*f*rng.uniform(.9,1.2)*x)*np.exp(-x/d) for f,a,d in [(1650,.6,.07),(2740,.4,.05),(4100,.25,.03)])+tickp(n),t0+q*.07,.16,rng.uniform(-.3,.3),True)
    elif k=='shine':
        for q,mm in enumerate([84,88,91,96]):add(tone(nf(mm),.7,.3,(1,.2),.002),t0+q*.07,.07,.2,True)
    elif k=='crunch':
        n=int(.13*SR);s_=np.zeros(n)
        for _ in range(9):i=rng.integers(0,n-400);s_[i:i+400]+=nz(400)*np.exp(-np.arange(400)/90)*rng.uniform(.4,1)
        A(lp(hp(s_,700),5200),.6)
    elif k=='crash':
        n,x=X(1.5);A(lp(nz(n),900)*np.minimum(1,x/.004)*np.exp(-x/.32),.9);A(thud(),1.1)
        for q in range(16):add(thud(.12)+.5*tickp(int(.12*SR)),t0+.05+rng.uniform(0,.8),rng.uniform(.15,.45),rng.uniform(-.6,.6),True)
    elif k=='sniff':
        for q in (0,.2):n,x=X(.15);add(hp(nz(n),1500)*np.sin(np.pi*x/.15),t0+q,.1,-.2,True)
    elif k=='cork':n,x=X(.3);A(np.sin(ph(260+900*np.exp(-x*38)))*env(n,.0008,.05)+.5*tickp(n),.7);m,y=X(.9);add(hp(nz(m),4000)*np.exp(-y*4),t0+.04,.05,0,True)
add(trombone([58,57,56,55]),EV.get('trombone',DUR+5),.17,0,True)
mix=np.stack([L+VO*.95+FX[:,0],R+VO*.95+FX[:,1]],1);mix/=max(1e-9,np.abs(mix).max())/.89
sf.write('v_audio.wav',mix.astype(np.float32),SR);print('audio ok',DUR)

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
while t<be and not EV.get('theme'):
    root,ch=prog[bar%4]
    for b in range(4):
        tb=t+b*beat
        if tb>=be:break
        add(lp(tone(nf([root,root+7,root+12,root+7][b]-12),.5,.22,(1,.5,.2,.1)),900),tb,.30);add(tone(nf(ch[(b+bar)%3]+12),.4,.12,(1,0,.25,0,.08),.002),tb+sw,.085,.3*(1 if b%2 else -1))
        m=int(.07*SR);z=hp(nz(m),5000)*env(m,.004,.02);add(z,tb,.05,-.4);add(z,tb+sw,.035,-.4)
    t+=4*beat;bar+=1

if EV.get('theme')=='serija':
    def strn(m0,m1,d,vib=5.6,dep=.011,fc=2600):
        n,x=X(d);f=nf(m0)*2**((m1-m0)/12*np.clip(x/.09,0,1))*(1+dep*np.sin(2*np.pi*vib*x)*np.clip((x-.12)/.25,0,1));p=ph(f)
        return lp(sum(np.sin((j+1)*p+j)/(j+1)**1.05 for j in range(9)),fc)*np.minimum(1,x/.05)*np.minimum(1,(d-x)/.09)
    TH=np.zeros(N+SR*4);b=60/84
    def put(sig,t,g):i=int(t*SR);j=min(len(TH),i+len(sig));TH[i:j]+=sig[:j-i]*g if j>i else 0
    ch=[[50,57,62,65],[51,58,63,67],[48,55,63,67],[50,57,62,66]]
    mel=[(74,1.5),(75,.5),(78,1),(75,1),(79,1.5),(78,.5),(75,2),(72,.5),(74,.5),(75,1),(79,1),(75,1),(78,.75),(75,.25),(74,3)]
    t=0
    while t<DUR:
        for k,c_ in enumerate(ch):
            n,x=X(4*b+.05);trem=.6+.4*np.sin(2*np.pi*7*x)
            for q in c_:put(lp(sum(np.sin(2*np.pi*nf(q)*(1+e)*(j+1)*x)/(j+1) for j in range(6) for e in (-.002,.002)),1500)*trem*np.minimum(1,x/.12)*np.minimum(1,(x[-1]-x)/.12),t+k*4*b,.05)
            for h in range(4):put(tone(nf(c_[0]-12),.6,.25,(1,.5,.25)),t+(k*4+h)*b,.22);put(tone(nf(c_[1+h%3]+12),.5,.3,(1,.4,.1)),t+(k*4+h+.5)*b,.07)
        tm=t;pv=mel[0][0]
        for m_,d_ in mel:put(strn(pv,m_,d_*b+.05),tm,.2);tm+=d_*b;pv=m_
        t+=16*b
    TH=TH[:N];tt_=np.arange(N)/SR;lev=np.full(N,.2)
    for a,b_,g in EV['tv']:lev+=(g-lev)*np.clip(np.minimum((tt_-a)/.05,(b_-tt_)/.05),0,1)
    TH*=lev*2.0;L+=TH;R+=np.roll(TH,int(.011*SR))
    for k,t0 in enumerate(EV['stings']):
        n,x=X([.4,.4,.75][k]);r_=[38,41,44][k]
        sg=lp(sum(np.sin(2*np.pi*nf(r_+q)*(j+1)*x)/(j+1) for q in (0,12,15,18,24) for j in range(6)),2200)*np.minimum(1,x/.006)*np.exp(-x/[.2,.2,.22][k])
        add(sg,t0,.16,0,True);add(thud(.5),t0,.8,0,True)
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
    elif k in('ring','ringw'):
        n,x=X(e[2]);w=sum(np.sin(2*np.pi*f*x) for f in (988,1319))*(np.sin(2*np.pi*11*x)>0);w=lp(w,6000)*np.minimum(1,(e[2]-x)/.05)
        if k=='ringw':w=lp(w,500,3)*(1+.6*np.sin(2*np.pi*6*x))*2.2;[A(np.sin(ph(260+700*u_))*env(len(u_),.004,.05),.3) for u_ in []]
        A(w,.12 if k=='ring' else .2)
        if k=='ringw':
            for q in range(5):m=int(.1*SR);y=np.arange(m)/SR;add(np.sin(ph(260+3800*y))*env(m,.003,.04),t0+.08+q*.13,.25,0,True)
    elif k=='splash':n,x=X(.6);A(hp(lp(nz(n),4500),500)*np.minimum(1,x/.01)*np.exp(-x/.13),.5);A(np.sin(ph(420*np.exp(-x*9)+130))*env(n,.002,.12),.5)
    elif k=='honk':n,x=X(.55);p=ph(230+50*np.sin(np.pi*x/.55)+16*np.sin(2*np.pi*27*x));A(lp(sum(np.sin((j+1)*p)/(j+1)**.6 for j in range(8)),1700)*np.minimum(1,x/.03)*np.minimum(1,(.55-x)/.12),.13)
    elif k=='clap':n,x=X(.2);A(hp(lp(nz(n),3800),500)*np.exp(-x/.028),.75);A(thud(.15),.4)
    elif k=='splat':n,x=X(.4);A(lp(nz(n),1300)*np.minimum(1,x/.004)*np.exp(-x/.07),1.0);A(np.sin(ph(300*np.exp(-x*12)+60))*env(n,.002,.1),.6)
    elif k=='motor':n,x=X(e[2]);p=ph(48+26*np.minimum(1,x/.6)+3*np.sin(2*np.pi*9*x));A(lp(sum(np.sin((j+1)*p)/(j+1)**.7 for j in range(10))*(1+.3*nz(n)),900)*np.minimum(1,x/.3)*np.minimum(1,(e[2]-x)/.25),e[3] if len(e)>3 else .15)
    elif k=='beep':n,x=X(.12);A(np.sin(2*np.pi*1040*x)*np.minimum(1,np.minimum(x,.12-x)/.006),.08,.3)
    elif k=='snip':
        for q in (0,.07):n,x=X(.06);add(hp(nz(n),4000)*np.exp(-x/.012)+.5*np.sin(2*np.pi*3400*x)*np.exp(-x/.015),t0+q,.4,0,True)
    elif k=='scrub':n,x=X(.2);A(hp(lp(nz(n),6000),1800)*np.sin(np.pi*x/.2)*(.6+.4*np.sin(2*np.pi*60*x)),.09*e[2])
    elif k=='rooster':
        n,x=X(1.05);f=np.interp(x,[0,.1,.14,.26,.3,.42,.55,.85,1.05],[520,760,560,820,620,980,1080,900,560]);p=ph(f*(1+.02*np.sin(2*np.pi*22*x)));a_=np.interp(x,[0,.03,.12,.15,.25,.29,.33,.8,1.05],[0,1,.7,1,.6,.5,1,.8,0]);A(lp(hp(sum(np.sin((j+1)*p)/(j+1)**.6 for j in range(7)),500),4200)*a_,.1)
    elif k=='yawn':n,x=X(.95);f=np.interp(x,[0,.35,.95],[260,430,210]);p=ph(f*(1+.01*np.sin(2*np.pi*5*x)));A(lp(sum(np.sin((j+1)*p)/(j+1)**1.2 for j in range(6))+.25*nz(n),1100)*np.sin(np.pi*np.minimum(1,x/.95))**.8,.13)
    elif k=='static':n,x=X(e[2]);A(lp(hp(nz(n),900),7000)*np.minimum(1,np.minimum(x,e[2]-x)/.02)*(.8+.2*np.sin(2*np.pi*50*x)),e[3])
    elif k=='crowd':n,x=X(e[2]);A(lp(hp(nz(n),350),1500)*np.minimum(1,x/.12)*np.minimum(1,(e[2]-x)/.12)*(.75+.25*np.sin(2*np.pi*1.3*x)),e[3],0)
    elif k=='whistle':
        for q in (0,.16):n,x=X(.13);add(np.sin(2*np.pi*2350*x+3*np.sin(2*np.pi*38*x))*np.minimum(1,np.minimum(x,.13-x)/.01),t0+q,.07,.1,True)
    elif k=='zap':n,x=X(.18);A(lp(nz(n),6000)*np.exp(-x/.05)+np.sign(np.sin(2*np.pi*110*x))*.3*np.exp(-x/.04),.4)
    elif k=='snore':
        d_=e[2];n,x=X(d_);u=x/d_;am=.5+.5*np.sign(np.sin(ph(np.interp(u,[0,.7,1],[22,34,26]))));am=lp(am,300);f=np.interp(u,[0,.6,1],[62,96,70]);A((lp(sum(np.sin((j+1)*ph(f))/(j+1)**.5 for j in range(14)),1500)+.8*lp(hp(nz(n),200),1600))*am*np.minimum(1,x/.05)*np.minimum(1,(d_-x)/.06)*np.sin(np.pi*np.minimum(1,u*1.0+.02))**.4,e[3])
        n,x=X(.42);A(np.sin(ph(np.linspace(1500,820,n)+30*np.sin(2*np.pi*14*x)))*np.sin(np.pi*x/.42),.05)
    elif k=='screech':n,x=X(e[2]);f=np.interp(x/e[2],[0,.2,1],[1150,1320,780])*(1+.03*np.sin(2*np.pi*31*x));A(lp(np.sin(ph(f))+.6*np.sin(ph(f*1.51))+.8*hp(lp(nz(n),3800),900),4200)*np.minimum(1,x/.03)*np.minimum(1,(e[2]-x)/.12),.16)
    elif k=='shutter':
        for q in (0,.09):n,x=X(.05);add(hp(nz(n),2500)*np.exp(-x/.009),t0+q,.5,0,True)
    elif k=='sigh':n,x=X(.8);A(lp(hp(nz(n),500),2200)*np.sin(np.pi*np.minimum(1,x/.8))**1.5,.16)
    elif k=='cork':n,x=X(.3);A(np.sin(ph(260+900*np.exp(-x*38)))*env(n,.0008,.05)+.5*tickp(n),.7);m,y=X(.9);add(hp(nz(m),4000)*np.exp(-y*4),t0+.04,.05,0,True)
add(trombone([58,57,56,55]),EV.get('trombone',DUR+5),.17,0,True)
mix=np.stack([L+VO*.95+FX[:,0],R+VO*.95+FX[:,1]],1);mix/=max(1e-9,np.abs(mix).max())/.89
sf.write('v_audio.wav',mix.astype(np.float32),SR);print('audio ok',DUR)

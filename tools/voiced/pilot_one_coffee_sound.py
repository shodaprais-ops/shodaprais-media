import numpy as np, soundfile as sf, json
from scipy.signal import resample_poly, butter, lfilter
W = json.load(open('/home/claude/pilot/words_new.json')); MAP = json.load(open('/home/claude/pilot/map.json'))
T = lambda i: W[MAP[i]][1]; TE = lambda i: W[MAP[i]][2]
SR = 48000; DUR = round(TE(61) + 0.12 + 0.3*5.4 + 0.35, 2); N = int(SR * DUR); print('DUR', DUR)
rng = np.random.default_rng(3)
L = np.zeros(N); R = np.zeros(N)

def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR); sig = sig[:max(0, N - i)]
    l = gain * np.sqrt((1 - pan) / 2) * np.sqrt(2); r = gain * np.sqrt((1 + pan) / 2) * np.sqrt(2)
    L[i:i + len(sig)] += sig * l; R[i:i + len(sig)] += sig * r

def env(n, a=0.005, d=0.3):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / d)

def tone(f, dur, d=0.3, harm=(1, .3, .1), a=0.004):
    n = int(dur * SR); t = np.arange(n) / SR
    s = sum(h * np.sin(2 * np.pi * f * (k + 1) * t) for k, h in enumerate(harm))
    return s * env(n, a, d)

def lp(x, fc, o=2):
    b, a = butter(o, fc / (SR / 2)); return lfilter(b, a, x)
def hp(x, fc, o=2):
    b, a = butter(o, fc / (SR / 2), 'high'); return lfilter(b, a, x)
def nf(m): return 440 * 2 ** ((m - 69) / 12)

# ---------- music bed: lazy swing, 96 bpm ----------
bpm = 96; beat = 60 / bpm; sw = beat * 0.62  # swung 8th
bed_end = T(58) - 0.1
prog = [(48, [60, 64, 67]), (53, [65, 69, 72]), (55, [62, 67, 71]), (48, [60, 64, 67])]  # C F G C
bar = 0; t = 0.15
while t < bed_end:
    root, ch = prog[bar % 4]
    for b in range(4):
        tb = t + b * beat
        if tb >= bed_end: break
        # walking upright-ish bass
        bm = [root, root + 7, root + 12, root + 7][b]
        add(lp(tone(nf(bm - 12), 0.5, 0.22, (1, .5, .2, .1)), 900), tb, 0.30)
        # marimba on offbeats
        m = ch[(b + bar) % 3] + 12
        add(tone(nf(m), 0.4, 0.12, (1, 0, .25, 0, .08), 0.002), tb + sw, 0.085, pan=0.3 * (1 if b % 2 else -1))
        # shaker
        nz = hp(rng.standard_normal(int(0.07 * SR)), 5000) * env(int(0.07 * SR), 0.004, 0.02)
        add(nz, tb, 0.05, -0.4); add(nz, tb + sw, 0.035, -0.4)
    t += 4 * beat; bar += 1

# duck bed under voice slightly (simple sidechain from voice envelope)
vo, vsr = sf.read('/home/claude/vs/full_A.wav')
vo = resample_poly(vo, 2, 1)
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
envv = lp(np.abs(VO), 6, 1)
duck = 1 - 0.45 * np.clip(envv / (envv.max() * 0.35), 0, 1)
fade = np.clip((bed_end + 0.3 - np.arange(N) / SR) / 0.4, 0, 1)
L *= duck * fade; R *= duck * fade

# ---------- sfx ----------
def bloop(f0=500, f1=900, dur=0.12):
    n = int(dur * SR); t = np.arange(n) / SR
    f = np.linspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env(n, 0.002, dur / 3)
def whoosh(dur=0.5, up=True):
    n = int(dur * SR); x = rng.standard_normal(n)
    out = np.zeros(n); seg = n // 20
    for k in range(20):
        fc = 400 + 3500 * (k / 19 if up else 1 - k / 19)
        s = slice(k * seg, (k + 1) * seg); out[s] = lp(x, fc)[s]
    e = np.sin(np.pi * np.arange(n) / n) ** 2
    return out * e
def tick():
    n = int(0.03 * SR); return hp(rng.standard_normal(n), 2500) * env(n, 0.001, 0.006)
def thud(dur=0.35):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 120 * np.exp(-t * 8) + 50; s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.12)
    return s + 0.3 * lp(rng.standard_normal(n), 1500) * env(n, 0.001, 0.04)
def boing(dur=0.6):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 180 + 120 * np.exp(-t * 3) * np.sin(2 * np.pi * 9 * t) + 60 * np.exp(-t * 5)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.25)
def trombone(notes, dur=0.3):
    out = []
    for k, m in enumerate(notes):
        d = dur * (2.4 if k == len(notes) - 1 else 1); n = int(d * SR); t = np.arange(n) / SR
        vib = 1 + (0.012 * np.sin(2 * np.pi * 5.5 * t) * (t / d) if k == len(notes) - 1 else 0)
        f = nf(m) * vib * np.where(t < 0.04, 0.96 + t, 1)
        ph = 2 * np.pi * np.cumsum(f) / SR
        s = sum(h * np.sin((j + 1) * ph) for j, h in enumerate([1, .7, .5, .35, .2, .1]))
        e = np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.08)
        out.append(lp(s * e, 1800))
    return np.concatenate(out)

pops = [T(6), T(14), T(15), T(17), T(19) - .35, T(19) - .15, T(20), T(21) + .05, T(23), T(24) + .05, T(26) + .1]
for k, p in enumerate(pops):
    add(bloop(420 + 40 * (k % 4), 820 + 60 * (k % 3)), p, 0.16, pan=(-0.3 if k % 2 else 0.3))
# clock spins: ticking bursts before each hour
for (a, b) in [(T(11) - .5, T(11)), (T(15) - .4, T(15)), (T(19) - .4, T(19)), (T(28) - .6, T(28)), (T(38) - .9, T(38) - .4), (T(56) - .1, T(56) + .6)]:
    tt = a
    while tt < b:
        add(tick(), tt, 0.22, 0.2); tt += 0.045
    add(tone(nf(84), 0.4, 0.15, (1, .2), 0.001), b, 0.09, 0.2)  # little bell on the hour
add(thud(), T(10), 0.55)                                   # TRAP stamp
add(whoosh(0.3, True), T(29), 0.18)                         # tries to leave
add(boing(), T(33), 0.32); add(thud(0.25), T(33), 0.35)     # SIT!
add(whoosh(0.56, True), T(38) - 0.15 - 0.28, 0.28)          # whip to door
add(bloop(300, 700, 0.16), T(44), 0.18, -0.4)               # jar
add(bloop(350, 760, 0.16), T(49), 0.18, 0.4)                # plate
add(whoosh(0.5, True), T(54) - 0.1, 0.12)                   # zoom
add(whoosh(0.56, False), T(56) - 0.12 - 0.28, 0.28)         # whip back
add(bloop(500, 1000, 0.14), T(57) - .05, 0.18)              # the one coffee
add(whoosh(0.45, True), T(58) - 0.1, 0.15)                  # end card wipe
add(trombone([58, 57, 56, 55]), TE(61) + 0.12, 0.17)        # sad trombone signature

mix = np.stack([L + VO * 0.95, R + VO * 0.95], 1)
mix /= max(1e-9, np.abs(mix).max()) / 0.89
sf.write('/home/claude/pilot/audio.wav', mix.astype(np.float32), SR)
print('ok', round(len(mix) / SR, 2), 'trombone ends', round(TE(61) + 0.12 + 0.3 * 5.4, 2))

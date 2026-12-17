"""sound2.py NAME DUR -> NAME_audio.wav  (voice + swing bed + sfx events from NAME_sfx.json)"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, lfilter
name = sys.argv[1]; DUR = float(sys.argv[2])
SR = 48000; N = int(SR * DUR); rng = np.random.default_rng(3)
EV = json.load(open(f'{name}_sfx.json'))
L = np.zeros(N); R = np.zeros(N); FX = np.zeros((N, 2))
def add(sig, t, gain=1.0, pan=0.0, fx=False):
    i = int(t * SR)
    if i >= N or i < 0: return
    sig = sig[:N - i]; l = gain * np.sqrt(1 - pan); r = gain * np.sqrt(1 + pan)
    if fx: FX[i:i + len(sig), 0] += sig * l; FX[i:i + len(sig), 1] += sig * r
    else: L[i:i + len(sig)] += sig * l; R[i:i + len(sig)] += sig * r
def env(n, a=0.005, d=0.3):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def tone(f, dur, d=0.3, harm=(1, .3, .1), a=0.004):
    n = int(dur * SR); t = np.arange(n) / SR
    return sum(h * np.sin(2 * np.pi * f * (k + 1) * t) for k, h in enumerate(harm)) * env(n, a, d)
def lp(x, fc, o=2): b, a = butter(o, fc / (SR / 2)); return lfilter(b, a, x)
def hp(x, fc, o=2): b, a = butter(o, fc / (SR / 2), 'high'); return lfilter(b, a, x)
def nf(m): return 440 * 2 ** ((m - 69) / 12)
def sweep(f0, f1, dur, d=None):
    n = int(dur * SR); f = np.linspace(f0, f1, n); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, d or dur / 3)
def whoosh(dur=0.5, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); out = np.zeros(n); seg = n // 20
    for k in range(20):
        fc = 400 + 3500 * (k / 19 if up else 1 - k / 19); s = slice(k * seg, (k + 1) * seg); out[s] = lp(x, fc)[s]
    return out * np.sin(np.pi * np.arange(n) / n) ** 2
def tick(): n = int(0.03 * SR); return hp(rng.standard_normal(n), 2500) * env(n, 0.001, 0.006)
def thud(dur=0.35):
    n = int(dur * SR); t = np.arange(n) / SR; f = 120 * np.exp(-t * 8) + 50
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.12) + 0.3 * lp(rng.standard_normal(n), 1500) * env(n, 0.001, 0.04)
def boom(dur=1.4):
    n = int(dur * SR); t = np.arange(n) / SR
    low = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-t * 3) + 35) / SR) * env(n, .002, .35)
    crack = lp(rng.standard_normal(n), 3000) * env(n, .001, .25)
    crackle = hp(rng.standard_normal(n), 3000) * (rng.random(n) < .004) * np.exp(-t * 2) * 6
    return low * 1.0 + crack * .6 + crackle * .3
def fizzle(dur=1.6):
    n = int(dur * SR); t = np.arange(n) / SR; return hp(rng.standard_normal(n), 2000) * np.exp(-t * 2.2) * (0.6 + 0.4 * np.sin(t * 40)) * .6
def creak(dur=0.7):
    n = int(dur * SR); t = np.arange(n) / SR; f = 300 + 120 * np.sin(t * 7) + 80 * t
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .3; return lp(s, 1800) * np.sin(np.pi * t / dur)
def click(): n = int(.05 * SR); return hp(rng.standard_normal(n), 1500) * env(n, .001, .008) * 1.5
def ding():
    return np.concatenate([tone(nf(76), .55, .5, (1, .4, .15), .002)[:int(.45 * SR)], tone(nf(72), 1.0, .7, (1, .4, .15), .002)])
def trombone(notes, dur=0.3):
    out = []
    for k, m in enumerate(notes):
        d = dur * (2.4 if k == len(notes) - 1 else 1); n = int(d * SR); t = np.arange(n) / SR
        vib = 1 + (0.012 * np.sin(2 * np.pi * 5.5 * t) * (t / d) if k == len(notes) - 1 else 0)
        ph = 2 * np.pi * np.cumsum(nf(m) * vib * np.where(t < 0.04, 0.96 + t, 1)) / SR
        s = sum(h * np.sin((j + 1) * ph) for j, h in enumerate([1, .7, .5, .35, .2, .1]))
        out.append(lp(s * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.08), 1800))
    return np.concatenate(out)

# ---- bed ----
bpm = EV.get('bpm', 96); beat = 60 / bpm; sw = beat * 0.62; bed_end = EV['end']
prog = [(48, [60, 64, 67]), (53, [65, 69, 72]), (55, [62, 67, 71]), (48, [60, 64, 67])]
bar = 0; t = 0.15
while t < bed_end:
    root, ch = prog[bar % 4]
    for b in range(4):
        tb = t + b * beat
        if tb >= bed_end: break
        add(lp(tone(nf([root, root + 7, root + 12, root + 7][b] - 12), 0.5, 0.22, (1, .5, .2, .1)), 900), tb, 0.30)
        add(tone(nf(ch[(b + bar) % 3] + 12), 0.4, 0.12, (1, 0, .25, 0, .08), 0.002), tb + sw, 0.085, pan=0.3 * (1 if b % 2 else -1))
        nz = hp(rng.standard_normal(int(0.07 * SR)), 5000) * env(int(0.07 * SR), 0.004, 0.02)
        add(nz, tb, 0.05, -0.4); add(nz, tb + sw, 0.035, -0.4)
    t += 4 * beat; bar += 1
vo, vsr = sf.read(f'{name}.wav'); vo = resample_poly(vo, SR, vsr)
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
envv = lp(np.abs(VO), 6, 1); duck = 1 - 0.45 * np.clip(envv / (envv.max() * 0.35), 0, 1)
tt = np.arange(N) / SR; gate = np.clip((bed_end + 0.3 - tt) / 0.4, 0, 1)
for a, b in EV.get('mute', []): gate *= 1 - np.clip(np.minimum((tt - a) / .15, (b - tt) / .3), 0, 1)
L *= duck * gate; R *= duck * gate
# ---- events ----
for e in EV['events']:
    k, t0 = e[0], e[1]
    if k == 'pop': add(sweep(440 + rng.integers(0, 120), 860 + rng.integers(0, 160), .12), t0, .16, rng.uniform(-.3, .3), True)
    elif k == 'whoosh': add(whoosh(.5), t0, .22, 0, True)
    elif k == 'wipe': add(whoosh(.45), t0, .15, 0, True)
    elif k == 'thud': add(thud(), t0, .55, 0, True)
    elif k == 'click': add(click(), t0, .5, 0, True)
    elif k == 'key': add(click(), t0, .5, .2, True); add(click(), t0 + .18, .6, .2, True)
    elif k == 'creak': add(creak(), t0, .25, .2, True)
    elif k == 'ding': add(ding(), t0, .32, 0, True)
    elif k == 'boom': add(boom(), t0, .55, rng.uniform(-.4, .4), True)
    elif k == 'fizzle': add(fizzle(), t0, .3, 0, True)
    elif k == 'ticks':
        x = t0
        while x < e[2]: add(tick(), x, .22, .2, True); x += .045
    elif k == 'boing':
        n = int(.6 * SR); ts = np.arange(n) / SR; f = 180 + 120 * np.exp(-ts * 3) * np.sin(2 * np.pi * 9 * ts) + 60 * np.exp(-ts * 5)
        add(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .25), t0, .3, 0, True)
    elif k == 'snip': add(click(), t0, .5, 0, True); add(click(), t0 + .12, .5, 0, True)
    elif k == 'squish': add(lp(rng.standard_normal(int(.25 * SR)), 600) * env(int(.25 * SR), .01, .08), t0, .5, 0, True)
add(trombone([58, 57, 56, 55]), EV.get('trombone', EV['end'] + 1.3), 0.17, 0, True)
mix = np.stack([L + VO * 0.95 + FX[:, 0], R + VO * 0.95 + FX[:, 1]], 1)
mix /= max(1e-9, np.abs(mix).max()) / 0.89
sf.write(f'{name}_audio.wav', mix.astype(np.float32), SR); print('audio ok', name, DUR)

"""sound_b.py NAME DUR -> NAME_audio.wav — style B (cinematic): voice up front, string pad + taiko bed,
impacts/braam/reverse-swell risers through a hall reverb on the music & FX buses only (voice stays dry)."""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, lfilter, fftconvolve
name = sys.argv[1]; DUR = float(sys.argv[2])
SR = 48000; N = int(SR * DUR); rng = np.random.default_rng(5)
EV = json.load(open(f'{name}_sfx.json')); END = EV['end']
MUS = np.zeros((N, 2)); FX = np.zeros((N, 2)); DRY = np.zeros((N, 2))
def lp(x, fc, o=2): b, a = butter(o, fc / (SR / 2)); return lfilter(b, a, x)
def hp(x, fc, o=2): b, a = butter(o, fc / (SR / 2), 'high'); return lfilter(b, a, x)
def nf(m): return 440 * 2 ** ((m - 69) / 12)
def env(n, a=.005, d=.3): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def put(bus, sig, t, g=1., pan=0.):
    i = int(t * SR)
    if i >= N: return
    if i < 0: sig = sig[-i:]; i = 0
    sig = sig[:N - i]; bus[i:i + len(sig), 0] += sig * g * np.sqrt(1 - pan); bus[i:i + len(sig), 1] += sig * g * np.sqrt(1 + pan)
def saw(f, n, det=0.):
    t = np.arange(n) / SR; ph = 2 * np.pi * f * (1 + det) * t
    return sum(np.sin(k * ph) / k for k in range(1, 18) if f * k < 9000)
# ---- hall IR (stereo, 2.6 s) ----
nir = int(2.6 * SR); tir = np.arange(nir) / SR
IR = [lp(rng.standard_normal(nir), 5000) * np.exp(-tir / .55) for _ in range(2)]
for ir in IR: ir[:int(.012 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum())
def verb(bus, wet):
    out = bus.copy()
    for c in range(2): out[:, c] += wet * fftconvolve(bus[:, c], IR[c])[:N]
    return out
# ---- instruments ----
def impact():
    n = int(2.0 * SR); t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * np.cumsum(32 + 60 * np.exp(-t * 9)) / SR) * env(n, .002, .55)
    body = lp(rng.standard_normal(n), 900) * env(n, .001, .09)
    crack = hp(rng.standard_normal(n), 1800) * env(n, .001, .025) * .35
    return sub * 1.0 + body * .7 + crack
def taiko():
    n = int(1.0 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(62 + 55 * np.exp(-t * 22)) / SR) * env(n, .002, .28) + lp(rng.standard_normal(n), 400) * env(n, .001, .04) * .6
def braam(notes=(26, 38, 45), dur=2.2):
    n = int(dur * SR); t = np.arange(n) / SR; x = sum(saw(nf(m), n, d) for m in notes for d in (-.004, 0, .005))
    out = np.zeros(n); seg = n // 40
    for k in range(40):
        fc = 300 + 1500 * np.exp(-((k / 40 * dur) - .25) ** 2 / .08) ; s = slice(k * seg, (k + 1) * seg); out[s] = lp(x, fc)[s]
    return out * np.minimum(1, t / .06) * np.exp(-t / .9) / 9
def swell(dur=1.3):  # reverse-reverb swell leading into an impact
    y = np.concatenate([impact()[:int(.3 * SR)], np.zeros(int(dur * SR))]); y = fftconvolve(y, IR[0])[:int(dur * SR)][::-1]
    return y / np.abs(y).max()
def whoosh(dur=.55):
    n = int(dur * SR); x = rng.standard_normal(n); out = np.zeros(n); seg = n // 20
    for k in range(20): fc = 300 + 2200 * np.sin(np.pi * k / 19); s = slice(k * seg, (k + 1) * seg); out[s] = lp(x, fc)[s]
    return out * np.sin(np.pi * np.arange(n) / n) ** 2
def tick(): n = int(.04 * SR); return lp(hp(rng.standard_normal(n), 1500), 6000) * env(n, .001, .008)
def bell():
    n = int(2.2 * SR); t = np.arange(n) / SR; f = nf(81)
    return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in [(1, 1, .9), (2.76, .5, .5), (5.4, .25, .25), (.5, .4, 1.2)]) * np.minimum(1, t / .002)
def thud(): n = int(.5 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(90 * np.exp(-t * 6) + 45) / SR) * env(n, .002, .12)
def fizzle(dur=1.4):
    n = int(dur * SR); x = hp(rng.standard_normal(n), 2500) * (rng.random(n) < .02) * 3
    return lp(x, 7000) * np.linspace(1, 0, n) ** 2 + np.sin(2 * np.pi * np.cumsum(np.linspace(300, 60, n)) / SR) * env(n, .01, .3) * .3
def trombone(notes=(58, 57, 56, 55), dur=.3):
    out = []
    for k, m in enumerate(notes):
        d = dur * (2.4 if k == len(notes) - 1 else 1); n = int(d * SR); t = np.arange(n) / SR
        vib = 1 + (0.012 * np.sin(2 * np.pi * 5.5 * t) * (t / d) if k == len(notes) - 1 else 0)
        ph = 2 * np.pi * np.cumsum(nf(m) * vib) / SR
        s = sum(h * np.sin((j + 1) * ph) for j, h in enumerate([1, .7, .5, .35, .2, .1]))
        out.append(lp(s * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .08), 1800))
    return np.concatenate(out)
# ---- bed: per-genre (EV['bed']: 'epic' default | 'play' pizzicato | 'tense' pulse | 'show' bright game-show) ----
nb = int(END * SR); tb = np.arange(nb) / SR; BED = EV.get('bed', 'epic')
def pluck(f, d=.35):
    n = int(d * SR); t = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.5 for k in (1, 2, 3, 4)) * np.exp(-t / .09) * np.minimum(1, t / .002)
def kick(): n = int(.3 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(50 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t / .12)
def hat(): n = int(.06 * SR); return hp(rng.standard_normal(n), 7000) * env(n, .001, .015)
if BED == 'epic':
    pad = sum(saw(nf(m), nb, d) for m in (38, 45, 50, 53) for d in (-.003, .003))
    pad = lp(pad, 700) * (.85 + .15 * np.sin(2 * np.pi * .2 * tb)) * np.minimum(1, tb / 1.2) / 10
    MUS[:nb, 0] += pad * .9; MUS[:nb, 1] += pad
    beat = 60 / EV.get('bpm', 84); x = 0.
    while x < END - .5: put(MUS, taiko(), x, .55, -.2); put(MUS, taiko(), x + beat * 2.5, .35, .2); x += 4 * beat
elif BED in ('play', 'show'):
    beat = 60 / EV.get('bpm', 112); x = 0.; i = 0
    prog = [(60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62)] if BED == 'play' else [(62, 66, 69), (59, 62, 66), (55, 59, 62), (57, 61, 64)]
    while x < END - .3:
        ch = prog[(i // 8) % 4]; put(MUS, pluck(nf(ch[i % 3] + (12 if i % 4 == 3 else 0))), x, .35, (-.3, .3)[i % 2])
        if i % 2 == 0: put(MUS, pluck(nf(ch[0] - 24), .5), x, .4)
        if BED == 'show': put(MUS, hat(), x + beat / 2, .25, .3); (i % 4 == 0) and put(MUS, kick(), x, .5)
        x += beat / 2; i += 1
else:  # tense
    beat = 60 / EV.get('bpm', 96); x = 0.
    pad = lp(sum(saw(nf(m), nb, d) for m in (36, 43) for d in (-.004, .004)), 400) * np.minimum(1, tb / 1.5) / 8
    MUS[:nb, 0] += pad; MUS[:nb, 1] += pad
    while x < END - .3: put(MUS, kick(), x, .45); put(MUS, tick(), x + beat / 2, .3, .4); x += beat
tt = np.arange(N) / SR; gate = np.clip((END + .2 - tt) / .4, 0, 1)
for a, b in EV.get('mute', []): gate *= 1 - np.clip(np.minimum((tt - a) / .12, (b - tt) / .25), 0, 1)
MUS *= gate[:, None]
# ---- events ----
for e in EV['events']:
    k, t0 = e[0], e[1]
    if k == 'hit': put(FX, impact(), t0, .55)
    elif k == 'taiko': put(FX, taiko(), t0, .5)
    elif k == 'brass': put(FX, braam(), t0, .6); put(FX, impact(), t0, .5)
    elif k == 'riser': put(FX, swell(), t0, .35)
    elif k == 'ding': put(FX, bell(), t0, .12)
    elif k in ('pop',): put(FX, whoosh(.3), t0 - .1, .08, rng.uniform(-.3, .3))
    elif k in ('whoosh', 'wipe'): put(FX, whoosh(), t0, .18)
    elif k == 'click': put(DRY, tick(), t0, .35)
    elif k == 'ticks':
        x = t0
        while x < e[2]: put(DRY, tick(), x, .12, .2); x += .09
    elif k in ('boing', 'thud'): put(DRY, thud(), t0, .35)
    elif k == 'fizzle': put(DRY, fizzle(), t0, .25)
put(DRY, trombone(), EV.get('trombone', END + 1.3), .2)
# ---- voice (dry, up front) + ducking ----
vo, vsr = sf.read(f'{name}.wav'); vo = resample_poly(vo, SR, vsr); VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
VO = hp(VO, 70); VO /= np.abs(VO).max()
# gentle compressor (thr -18 dB, 3:1) + makeup so the narrator sits forward
ev = np.maximum(lp(np.abs(VO), 30, 1), 1e-6); thr = 10 ** (-18 / 20)
VO *= np.where(ev > thr, (ev / thr) ** (1 / 3 - 1), 1.); VO /= np.abs(VO).max() / .9
envv = lp(np.abs(VO), 8, 1); duck = 1 - .75 * np.clip(envv / (envv.max() * .25), 0, 1)
bus = verb(MUS * .5 + FX, .45)
bus /= max(1e-9, np.abs(bus).max()) / .2  # music+FX peaks ~1/5 of the voice peak (rule: voice clearly on top)
bus *= np.minimum(1, duck + .25)[:, None]
mix = bus + DRY * .4 + VO[:, None]
sp = envv > envv.max() * .15; r = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print('voice vs music+fx during speech: %.1f dB' % (r(VO[sp]) - r((bus + DRY * .4)[sp].mean(1))))
mix /= max(1e-9, np.abs(mix).max()) / .95
sf.write(f'{name}_audio.wav', mix.astype(np.float32), SR); print('audio ok', name, DUR)

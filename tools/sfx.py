import numpy as np, wave, sys
from scenes import SC, P
SR = 48000; DUR = 8.3
N = int(SR * DUR)
rng = np.random.default_rng(7)

def env(n, a=0.005, d=0.3):
    t = np.arange(n) / SR
    e = np.minimum(1, t / a) * np.exp(-t / d); return e

def tone(f, dur, kind='sine', d=0.3, a=0.005):
    n = int(SR * dur); t = np.arange(n) / SR
    if kind == 'sine': w = np.sin(2*np.pi*f*t)
    elif kind == 'mar': w = np.sin(2*np.pi*f*t) + 0.35*np.sin(2*np.pi*f*4*t)*np.exp(-t/0.05)
    elif kind == 'brass':
        w = sum(np.sin(2*np.pi*f*h*t + 0.2*np.sin(2*np.pi*5.5*t)) / h**0.9 for h in range(1, 9))
        w *= 0.35
    return w * env(n, a, d)

def noise(dur, d=0.1, hp=True):
    n = int(SR * dur); w = rng.standard_normal(n)
    if hp: w = np.diff(np.concatenate([[0], w]))
    return w * env(n, 0.002, d)

def add(buf, x, t, gain=1.0, pan=0.0):
    i = int(t * SR); x = x[:max(0, N - i)]
    if i >= N or len(x) == 0: return
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    buf[i:i+len(x), 0] += x * gain * l * 1.41; buf[i:i+len(x), 1] += x * gain * r * 1.41

def bed(key):
    b = np.zeros((N, 2))
    bpm = 116; beat = 60 / bpm; sw = beat * 0.66
    root = 110 * 2 ** (key / 12)
    prog = [0, 5, 7, 5]
    t = 0.0; k = 0
    while t < DUR:
        r = root * 2 ** (prog[(k // 4) % 4] / 12)
        add(b, tone(r / 2 if k % 2 == 0 else r, 0.4, 'sine', 0.18), t, 0.55)          # walking octave bass
        if k % 2 == 1: add(b, noise(0.08, 0.03), t, 0.10, 0.4)                          # snare-ish brush
        for sub, off in ((0, 0), (1, sw)):                                              # swung shaker
            add(b, noise(0.05, 0.012), t + off, 0.06 if sub else 0.09, -0.4)
        if k % 4 in (0, 3):                                                             # marimba
            for j, iv in enumerate((12, 16, 19) if k % 8 < 4 else (12, 15, 19)):
                add(b, tone(r * 2 ** (iv / 12), 0.35, 'mar', 0.16), t + (sw if k % 4 == 3 else 0) + j * 0.03, 0.16, 0.3 - j * 0.3)
        t += beat; k += 1
    return b

def sfx(name):
    ev = SC[name]['ev']; key = (hash(name) % 5)
    out = np.zeros((N, 2))
    b = bed(key)
    # duck bed around punch
    t = np.arange(N) / SR
    duck = 1 - 0.65 * np.clip(1 - np.abs(t - (P + 0.6)) / 1.1, 0, 1)
    out += b * duck[:, None] * 0.6
    for tt, kind in ev:
        if kind == 'pop':
            n = int(SR * 0.12); x = np.sin(2*np.pi*np.cumsum(np.linspace(500, 1100, n))/SR) * env(n, 0.002, 0.04)
            add(out, x, tt, 0.35, rng.uniform(-0.4, 0.4))
        elif kind == 'tick':
            add(out, tone(1800, 0.05, 'sine', 0.01), tt, 0.3, 0.2); add(out, noise(0.03, 0.005), tt, 0.2)
        elif kind == 'click':
            add(out, noise(0.03, 0.004), tt, 0.5); add(out, tone(900, 0.06, 'sine', 0.015), tt, 0.3)
        elif kind == 'buzz':
            n = int(SR * 0.5); tt_ = np.arange(n) / SR
            x = np.sign(np.sin(2*np.pi*95*tt_)) * 0.4 * np.minimum(1, tt_ / 0.02) * np.exp(-tt_ / 0.25)
            add(out, x, tt, 0.22)
        elif kind == 'whoosh':
            n = int(SR * 0.5); w = rng.standard_normal(n); w = np.convolve(w, np.ones(12) / 12, 'same')
            e = np.sin(np.linspace(0, np.pi, n)) ** 2; add(out, w * e, tt - 0.1, 0.5, -0.5)
        elif kind == 'ring':
            for j in range(4):
                add(out, tone(1320, 0.07, 'sine', 0.05) + tone(1650, 0.07, 'sine', 0.05), tt + j * 0.09, 0.18, 0.3)
        elif kind == 'kiss':
            n = int(SR * 0.08); x = noise(0.08, 0.01) * 0.5 + np.sin(2*np.pi*np.cumsum(np.linspace(1400, 600, n))/SR) * env(n, 0.001, 0.02)
            add(out, x, tt, 0.4, rng.uniform(-0.5, 0.5))
        elif kind == 'punch':
            # riser
            n = int(SR * 0.7); w = rng.standard_normal(n); w = w - np.convolve(w, np.ones(30) / 30, 'same')
            add(out, w * np.linspace(0, 1, n) ** 2.5, tt - 0.7, 0.22)
            # ta-daa
            r = 220 * 2 ** (key / 12)
            for iv in (0, 4, 7):
                add(out, tone(r * 2 ** (iv / 12), 0.14, 'brass', 0.1, 0.01), tt, 0.20, -0.3)
                add(out, tone(r * 2 ** ((iv + 12) / 12) if iv == 7 else r * 2 ** (iv / 12), 0.9, 'brass', 0.45, 0.02), tt + 0.16, 0.20, 0.3)
            # ba-dum-tss
            tom = lambda f: np.sin(2*np.pi*np.cumsum(np.linspace(f, f*0.6, int(SR*0.25)))/SR) * env(int(SR*0.25), 0.002, 0.09)
            add(out, tom(180), tt + 1.0, 0.5, -0.3); add(out, tom(130), tt + 1.18, 0.55, 0.2)
            add(out, noise(0.9, 0.35), tt + 1.36, 0.22, 0.4)
        elif kind == 'outro':
            # sad trombone
            base = 233
            for j, st in enumerate((0, -1, -2)):
                add(out, tone(base * 2 ** (st / 12), 0.3, 'brass', 0.25, 0.03), tt + j * 0.32, 0.17)
            n = int(SR * 1.0); tt_ = np.arange(n) / SR
            f = base * 2 ** (-3 / 12) * (1 + 0.03 * np.sin(2*np.pi*6*tt_))
            ph = 2*np.pi*np.cumsum(f)/SR
            x = sum(np.sin(ph*h)/h for h in range(1, 8)) * 0.35 * np.minimum(1, tt_/0.03) * np.exp(-tt_/0.6)
            add(out, x, tt + 0.96, 0.17)
    # fade ends for seamless loop
    f = int(SR * 0.25); out[:int(SR*0.02)] *= np.linspace(0, 1, int(SR*0.02))[:, None]; out[-f:] *= np.linspace(1, 0, f)[:, None]
    out /= max(1e-6, np.abs(out).max()); out *= 0.89
    pcm = (out * 32767).astype(np.int16)
    with wave.open(f'/home/claude/out/{name}.wav', 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())

if __name__ == '__main__':
    for nm in sys.argv[1:]: sfx(nm)

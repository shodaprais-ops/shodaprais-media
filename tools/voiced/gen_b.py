"""gen_b.py NAME — style-B narrator: slower trailer delivery, '|' = dramatic pause inside a line,
deeper voice (rubberband -2.5 st) + light hall; lines listed in PLAIN (e.g. PLAIN=6) stay normal (punchline contrast)."""
import sys, os, json, re, subprocess, torch, numpy as np, soundfile as sf
from chatterbox.tts import ChatterboxTTS
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
EX, CFG = float(os.environ.get('EXAG', .45)), float(os.environ.get('CFG', .3))
REF = os.environ.get('REF', 'ref_onyx.wav')  # narrator timbre: Kokoro am_onyx reference (Apache-2.0); '' = old voice A + pitch-down
PLAIN = {int(x) for x in os.environ.get('PLAIN', '').split(',') if x}
m = ChatterboxTTS.from_pretrained(device="cpu"); wm = WhisperModel('base.en', device='cpu', compute_type='int8')
S = json.load(open('scripts.json'))
NUM = {'80': 'eighty', '2': 'two', '1': 'one'}
from num2words import num2words
def _n(w):
    m_ = re.fullmatch(r"(\d+)(st|nd|rd|th)?", w)
    if not m_: return w
    n = int(m_.group(1)); r = num2words(n, to='ordinal') if m_.group(2) else (num2words(n, to='year') if 1900 < n < 2100 else num2words(n))
    return re.sub(r"[^a-z ]", " ", r.lower())
def norm(s): return " ".join(_n(w) for w in re.sub(r"[^a-z0-9 ]", "", s.lower().replace("-", " ").replace("%", " percent")).split()).replace(" and ", " ").split()
import difflib, hashlib
os.makedirs('cache_b', exist_ok=True)
def deep(w, sr):
    sf.write('/tmp/_i.wav', w, sr)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_i.wav', '-af', 'rubberband=pitch=0.866:formant=preserved', '/tmp/_o.wav'], check=True)
    o, _ = sf.read('/tmp/_o.wav'); return o
def clean(w, sr):
    from scipy.signal import butter, lfilter
    b, a = butter(2, 80 / (sr / 2), 'high'); w = lfilter(b, a, w)
    e = np.convolve(np.abs(w), np.ones(int(sr * .02)) / int(sr * .02), 'same'); return w * np.clip((e - .004) / .01, 0, 1)
def say(txt, ex, cfg, ref=None):
    sr = m.sr; key = 'cache_b/' + hashlib.md5(f'{txt}|{ex}|{cfg}|{ref}'.encode()).hexdigest() + '.wav'
    if os.path.exists(key): return sf.read(key)[0]
    best = (-1, None)
    for seed in (7, 11, 23, 5, 42, 99):
        torch.manual_seed(seed)
        w = m.generate(txt, exaggeration=ex, cfg_weight=cfg, **({'audio_prompt_path': ref} if ref else {})).squeeze().numpy()
        nz = np.where(np.abs(w) > 0.01)[0]; w = w[max(0, nz[0] - 200):nz[-1] + 600]
        hyp = " ".join(s.text for s in wm.transcribe(resample_poly(w, 16000, sr).astype(np.float32))[0])
        a, b = norm(txt), norm(hyp)
        sc = difflib.SequenceMatcher(None, a, b).ratio() * (len(w) / sr < 0.7 * len(txt.split()) + 1.4)
        print(seed, round(sc, 2), '|', txt, '->', hyp, flush=True)
        if sc > best[0]: best = (sc, w)
        if sc >= .99: break
    w = clean(best[1], m.sr); sf.write(key, w, sr); return w
name = sys.argv[1]; sr = m.sr; parts = [np.zeros(int(sr * .3))]; lines = []; t = .3
for k, (txt, p) in enumerate(S[name]):
    segs = [s.strip() for s in txt.split('|')]; chunk = []
    for j, s in enumerate(segs):
        w = say(s, .5, .4) if k in PLAIN else (say(s, EX, CFG, REF) if REF else deep(say(s, EX, CFG), sr))
        chunk += [w] + ([np.zeros(int(sr * .28))] if j < len(segs) - 1 else [])
    w = np.concatenate(chunk)
    lines.append({"text": " ".join(segs), "start": t, "end": t + len(w) / sr})
    parts += [w, np.zeros(int(sr * p))]; t += len(w) / sr + p
y = np.concatenate(parts); y /= np.abs(y).max() / .95
# tighten long silences by 45% (keeps line timings in sync)
q = np.abs(y) > 0.012; hop = int(sr * .01); act = np.array([q[i:i + hop].any() for i in range(0, len(y), hop)])
keep = np.ones(len(y), bool); i = 0
while i < len(act):
    if not act[i]:
        j = i
        while j < len(act) and not act[j]: j += 1
        n = j - i
        if n > 12: cut = int(n * .45); a = (i + (n - cut) // 2) * hop; keep[a:a + cut * hop] = False
        i = j
    else: i += 1
newpos = np.cumsum(keep) / sr
for l in lines: l['start'] = float(newpos[min(int(l['start'] * sr), len(y) - 1)]); l['end'] = float(newpos[min(int(l['end'] * sr), len(y) - 1)])
y = y[keep]
sf.write(f'{name}.wav', y, sr); json.dump(lines, open(f'{name}_lines.json', 'w'), indent=1)
print("DONE", name, round(len(y) / sr, 2), flush=True)

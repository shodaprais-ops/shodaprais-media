"""gen_q.py NAME — Qwen3-TTS VoiceDesign voices (approved 18.12: narrator 'dynA').
scripts.json entry: [text, pause_after, (optional) voice] ; voice in VOICES, default 'nar'. '|' in text = just a space now.
Each line: seeds tried until Whisper matches word-for-word (numbers normalised). Cached in cache_q/."""
import sys, os, re, json, difflib, hashlib, torch, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from num2words import num2words
from faster_whisper import WhisperModel
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2)
VOICES = {
 'nar': "A playful, warm male storyteller in his thirties, smiling while he talks, cheeky and fun, like telling a funny story to friends. Very dynamic delivery: lively pitch movement, punchy emphasis on key words, speeds up with excitement and slows down for a comic pause before each punchline. Clear crisp close-mic studio recording, no reverb.",
 'mom': "A Balkan mother in her fifties, completely unimpressed, flat deadpan delivery, slightly tired and matter-of-fact, with a light Eastern European accent. Clear crisp close-mic studio recording, no reverb.",
 'grandma': "A sweet Balkan grandmother in her seventies, warm, slightly raspy, surprised and innocent, with a light Eastern European accent. Clear crisp close-mic studio recording, no reverb.",
 'dad': "A Balkan father in his fifties, gruff deep voice, stubborn and completely sure of himself, deadpan, with a light Eastern European accent. Clear crisp close-mic studio recording, no reverb.",
 'aunt': "A loud, cheerful Balkan aunt in her fifties, theatrical and over-the-top delighted, with a light Eastern European accent. Clear crisp close-mic studio recording, no reverb.",
}
SEED0 = {'nar': 7, 'mom': 7, 'grandma': 7, 'aunt': 7, 'dad': 7}
def _n(w):
    m_ = re.fullmatch(r"(\d+)(st|nd|rd|th)?", w)
    if not m_: return w
    n = int(m_.group(1)); r = num2words(n, to='ordinal') if m_.group(2) else (num2words(n, to='year') if 1900 < n < 2100 else num2words(n))
    return re.sub(r"[^a-z ]", " ", r.lower())
def norm(s): s = re.sub(r"(\d+):(\d+)", r"\1 \2", s); return " ".join(_n(w) for w in re.sub(r"[^a-z0-9 ]", "", s.lower().replace("-", " ").replace("%", " percent").replace("vs.", "versus")).split()).replace(" and ", " ").split()
HOMO = {'not': 'knot', 'night': 'knight', 'flower': 'flour', 'raki': 'rakija', 'rakia': 'rakija', 'okay': 'okay', 'ok': 'okay', 'u': 'u', 'saarma': 'sarma', 'sharma': 'sarma', 'ivar': 'ajvar', 'aivar': 'ajvar', 'avar': 'ajvar'}
os.makedirs('cache_q', exist_ok=True)
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.bfloat16, attn_implementation="sdpa")
wm = WhisperModel('base.en', device='cpu', compute_type='int8')
def say(txt, voice):
    key = 'cache_q/' + hashlib.md5(f'{txt}|{voice}|{VOICES[voice]}'.encode()).hexdigest() + '.wav'
    if os.path.exists(key): y, sr = sf.read(key); return y, sr
    best = (-1, None, None)
    for seed in [SEED0[voice] + k for k in (0, 35, 4, 16)]:
        torch.manual_seed(seed); w, sr = m.generate_voice_design(text=txt, language="English", instruct=VOICES[voice]); w = w[0]
        nz = np.where(np.abs(w) > .01)[0]; w = w[max(0, nz[0] - int(.01 * sr)):nz[-1] + int(.03 * sr)]
        hyp = " ".join(s.text for s in wm.transcribe(resample_poly(w, 16000, sr).astype(np.float32))[0])
        a, b = norm(txt), [HOMO.get(x, x) for x in norm(hyp)]
        sc = difflib.SequenceMatcher(None, a, b).ratio() * (len(w) / sr < .55 * len(txt.split()) + 1.5)
        print(seed, round(sc, 2), '|', voice, '|', txt, '->', hyp.strip(), flush=True)
        if sc > best[0]: best = (sc, w, sr)
        if sc >= .99: break
    sf.write(key, best[1], best[2]); return best[1], best[2]
name = sys.argv[1]; S = json.load(open('scripts.json'))[name]
parts, lines, t, SR = [], [], .25, None
for e in S:
    txt, p = e[0].replace('|', ' '), e[1]; v = e[2] if len(e) > 2 else 'nar'
    w, sr = say(txt, v); SR = SR or sr
    if sr != SR: w = resample_poly(w, SR, sr)
    if not parts: parts.append(np.zeros(int(SR * .25)))
    lines.append({"text": txt, "start": t, "end": t + len(w) / SR, "voice": v}); parts += [w, np.zeros(int(SR * p))]; t += len(w) / SR + p
y = np.concatenate(parts); y /= np.abs(y).max() / .95
sf.write(f'{name}.wav', y, SR); json.dump(lines, open(f'{name}_lines.json', 'w'), indent=1)
print("DONE", name, round(len(y) / SR, 2), flush=True)

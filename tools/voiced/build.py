"""build.py NAME  -> NAME_built.html  (voice timings + captions + lib + scene)"""
import sys, json, re, numpy as np, soundfile as sf
from scipy.signal import resample_poly
name = sys.argv[1]
lines = json.load(open(f'{name}_lines.json'))
try:
    words = json.load(open(f'{name}_words.json'))
except FileNotFoundError:
    from faster_whisper import WhisperModel
    a, sr = sf.read(f'{name}.wav')
    m = WhisperModel('base.en', device='cpu', compute_type='int8')
    segs, _ = m.transcribe(resample_poly(a, 16000, sr).astype(np.float32), word_timestamps=True)
    words = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
    json.dump(words, open(f'{name}_words.json', 'w'))

DISPLAY = {}  # optional per-line display overrides
try: DISPLAY = json.load(open(f'{name}_display.json'))
except FileNotFoundError: pass

LINES = []
for k, ln in enumerate(lines):
    txt = DISPLAY.get(str(k), ln['text'])
    toks = txt.split()
    ws = [w for w in words if ln['start'] - .05 <= (w[1] + w[2]) / 2 <= ln['end'] + .05]
    if len(ws) == len(toks):
        tw = [[toks[i], round(ws[i][1], 3), round(ws[i][2], 3)] for i in range(len(toks))]
    else:  # proportional by characters over spoken span
        s0 = ws[0][1] if ws else ln['start'] + .05; s1 = ws[-1][2] if ws else ln['end'] - .05
        lens = np.array([len(re.sub(r'[^\w]', '', x)) + 2 for x in toks], float); c = np.concatenate([[0], np.cumsum(lens)]) / lens.sum()
        tw = [[toks[i], round(s0 + (s1 - s0) * c[i], 3), round(s0 + (s1 - s0) * c[i + 1], 3)] for i in range(len(toks))]
    LINES.append({'start': round(ln['start'], 3), 'end': round(ln['end'], 3), 'words': tw})

# captions: chunks of <=3 words / <=20 chars, never across lines
CAPS = []
for ln in LINES:
    cur = []
    for w in ln['words']:
        if cur and (len(cur) >= 3 or len(' '.join(x[0] for x in cur + [w])) > 20):
            CAPS.append(cur); cur = []
        cur.append(w)
        if w[0][-1] in '.!?:' and len(cur) >= 1 and w is not ln['words'][-1]:
            CAPS.append(cur); cur = []
    if cur: CAPS.append(cur)
CAPS = [{'start': c[0][1], 'end': c[-1][2], 'words': c} for c in CAPS]

scene = open(f'scene_{name}.js').read()
lib = open('lib.js').read() + '\n' + open('lib_b.js').read()
html = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Unbounded;src:url(/home/claude/fonts/Unbounded.ttf);font-weight:100 900}}
@font-face{{font-family:Inter;src:url(/home/claude/fonts/Inter.ttf);font-weight:100 900}}
html,body{{margin:0;background:#000}} .u8{{font-family:Unbounded;font-weight:800}} .u6{{font-family:Unbounded;font-weight:600}} .in{{font-family:Inter}}
</style></head><body><svg id="svg" width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"></svg>
<script>const LINES={json.dumps(LINES)};const CAPS={json.dumps(CAPS)};
{lib}
{scene}
initPage(); if(typeof sceneInit!=='undefined') sceneInit(); render(0);
</script></body></html>"""
open(f'{name}_built.html', 'w').write(html)
dur = round(LINES[-1]['end'], 2)
print('built', name, 'voice end', dur, 'caps', len(CAPS))

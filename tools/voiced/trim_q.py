"""trim_q.py NAME [TARGET=18.5] — shorten pauses >0.18s by 50%, then if still longer than TARGET speed up (rubberband tempo, pitch kept, max x1.10). Keeps NAME_lines.json in sync."""
import sys, json, subprocess, numpy as np, soundfile as sf
name = sys.argv[1]; target = float(sys.argv[2]) if len(sys.argv) > 2 else 18.5
y, sr = sf.read(f'{name}.wav'); L = json.load(open(f'{name}_lines.json'))
hop = int(sr * .01); act = np.array([(np.abs(y[i:i + hop]) > .015).any() for i in range(0, len(y), hop)])
keep = np.ones(len(y), bool); i = 0
while i < len(act):
    if not act[i]:
        j = i
        while j < len(act) and not act[j]: j += 1
        n = j - i
        if n > 18: cut = int(n * .5); a = (i + (n - cut) // 2) * hop; keep[a:a + cut * hop] = False
        i = j
    else: i += 1
pos = np.cumsum(keep) / sr
for l in L: l['start'] = float(pos[min(int(l['start'] * sr), len(y) - 1)]); l['end'] = float(pos[min(int(l['end'] * sr), len(y) - 1)])
y = y[keep]; d = len(y) / sr; f = min(1.10, max(1.0, d / target))
if f > 1.001:
    sf.write('/tmp/_t.wav', y, sr); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_t.wav', '-af', f'rubberband=tempo={f:.4f}:pitchq=quality', '/tmp/_t2.wav'], check=True)
    y, _ = sf.read('/tmp/_t2.wav')
    for l in L: l['start'] /= f; l['end'] /= f
sf.write(f'{name}.wav', y, sr); json.dump(L, open(f'{name}_lines.json', 'w'), indent=1)
print(name, round(d, 2), '-> tempo', round(f, 3), '->', round(len(y) / sr, 2))

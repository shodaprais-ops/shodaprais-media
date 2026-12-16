import sys, math, subprocess, numpy as np, cairocffi as cairo
from core import *
from scenes import SC, P

def bg_surface(pal):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(s)
    g = cairo.RadialGradient(540, 760, 60, 540, 900, 1250)
    g.add_color_stop_rgb(0, *pal['hi']); g.add_color_stop_rgb(1, *pal['bg'])
    c.set_source(g); c.paint(); return s

def frame(name, t, bg):
    sc = SC[name]; pal = PAL[sc['pal']]
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(surf)
    c.set_source_surface(bg); c.paint()
    # camera: slow float + punch bump
    bump = 0.035 * math.exp(-max(0, t - P) * 4) * (t >= P)
    z = 1.0 + 0.012 * math.sin(t * 0.8) + bump
    c.translate(540, 900); c.scale(z, z); c.translate(-540 + math.sin(t * 0.6) * 6, -900 + math.cos(t * 0.5) * 5)
    s = S(c, pal, t)
    tag(s)
    sc['draw'](s)
    if P <= t < P + 0.12:  # flash
        c.identity_matrix(); c.set_source_rgba(1, 1, 1, 0.18 * (1 - (t - P) / 0.12)); c.paint()
    return surf

def arr(surf):
    surf.flush()
    return np.ndarray((H, W, 4), np.uint8, surf.get_data()).copy()

def still(name, ts, out):
    from PIL import Image
    bg = bg_surface(PAL[SC[name]['pal']])
    ims = [Image.fromarray(arr(frame(name, t, bg))[:, :, [2, 1, 0]]).resize((360, 640)) for t in ts]
    sheet = Image.new('RGB', (360 * len(ims), 640))
    for i, im in enumerate(ims): sheet.paste(im, (i * 360, 0))
    sheet.save(out)

def video(name, out, wav):
    bg = bg_surface(PAL[SC[name]['pal']])
    n = int(round(DUR * FPS)); first = arr(frame(name, 0.0, bg))
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-i', wav, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p',
                          '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    for i in range(n):
        t = i / FPS
        a = arr(frame(name, t, bg))
        if t > DUR - 0.35:  # loop blend back to frame 0
            k = (t - (DUR - 0.35)) / 0.35
            a = (a * (1 - k) + first * k).astype(np.uint8)
        p.stdin.write(a.tobytes())
    p.stdin.close(); p.wait()

if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'still':
        for nm in sys.argv[2:]:
            still(nm, [0.0, 1.6, 2.9, 4.6, 7.0], f'/home/claude/prev/{nm}.png')
    else:
        for nm in sys.argv[2:]:
            video(nm, f'/home/claude/out/{nm}.mp4', f'/home/claude/out/{nm}.wav')

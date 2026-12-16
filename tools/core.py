import math, cairocffi as cairo

W, H, FPS, DUR = 1080, 1920, 30, 8.3
INK = (0.08, 0.08, 0.09)
WHITE = (1, 1, 1)
YEL = (1, 0.882, 0.302)
RED = (1, 0.353, 0.302)
BLUE = (0.302, 0.659, 1)
GREEN = (0.45, 0.78, 0.35)

def hexc(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16)/255 for i in (0, 2, 4))

# palettes: (bg, text, accent-text, punchbox, punchtext, light?)
PAL = {
 'orange': dict(bg=hexc('F6A833'), hi=hexc('FFD267'), fg=INK, sub=hexc('6B3A0A'), box=YEL, boxfg=INK, line=INK, dark=False),
 'navy':   dict(bg=hexc('121A2E'), hi=hexc('25314F'), fg=WHITE, sub=hexc('9AA3B8'), box=YEL, boxfg=INK, line=WHITE, dark=True),
 'mint':   dict(bg=hexc('DDEBD0'), hi=hexc('F3F9EC'), fg=INK, sub=hexc('5A6B50'), box=YEL, boxfg=INK, line=INK, dark=False),
 'grey':   dict(bg=hexc('E3E5E8'), hi=hexc('F7F8F9'), fg=INK, sub=hexc('60656D'), box=YEL, boxfg=INK, line=INK, dark=False),
 'coral':  dict(bg=hexc('EE5E50'), hi=hexc('FF8C7E'), fg=WHITE, sub=hexc('FFE3DE'), box=YEL, boxfg=INK, line=INK, dark=True),
 'char':   dict(bg=hexc('2A2C31'), hi=hexc('44474F'), fg=WHITE, sub=hexc('A9ADB5'), box=YEL, boxfg=INK, line=WHITE, dark=True),
 'cream':  dict(bg=hexc('EFE8D8'), hi=hexc('FBF7EE'), fg=INK, sub=hexc('7A6A4E'), box=YEL, boxfg=INK, line=INK, dark=False),
 'plum':   dict(bg=hexc('24142E'), hi=hexc('43284F'), fg=WHITE, sub=hexc('B9A6C4'), box=YEL, boxfg=INK, line=WHITE, dark=True),
 'teal':   dict(bg=hexc('0F3A3B'), hi=hexc('1D5E5E'), fg=WHITE, sub=hexc('9CC7C4'), box=YEL, boxfg=INK, line=WHITE, dark=True),
}

def clamp(x, a=0, b=1): return max(a, min(b, x))
def ease_out(x): x = clamp(x); return 1 - (1 - x) ** 3
def ease_io(x): x = clamp(x); return x * x * (3 - 2 * x)
def spring(t, t0, dur=0.55):
    """0 before t0, overshoots to ~1.12 then settles to 1"""
    if t0 <= 0.3: return 1.0
    x = (t - t0) / dur
    if x <= 0: return 0.0
    if x >= 1: return 1.0
    return 1 - math.exp(-6 * x) * math.cos(9 * x)
def alpha(t, t0, d=0.18): return clamp((t - t0) / d)

class S:
    """drawing context wrapper for one frame"""
    def __init__(self, ctx, pal, t):
        self.c, self.p, self.t = ctx, pal, t

    # ---------- text ----------
    def font(self, face, size):
        self.c.select_font_face(face); self.c.set_font_size(size)
    def tw(self, s, face, size):
        self.font(face, size); return self.c.text_extents(s)[4]
    def fit(self, s, face, size, maxw):
        while self.tw(s, face, size) > maxw and size > 20: size -= 2
        return size
    def text(self, s, x, y, face='UnbH', size=80, col=None, a=1, anchor='c', maxw=960, sc=1.0):
        c = self.c; col = col or self.p['fg']
        size = self.fit(s, face, size, maxw)
        self.font(face, size); w = c.text_extents(s)[4]
        c.save(); c.translate(x, y); c.scale(sc, sc)
        dx = {'c': -w/2, 'l': 0, 'r': -w}[anchor]
        c.move_to(dx, size * 0.36); c.set_source_rgba(*col, a); c.show_text(s); c.new_path(); c.restore()
        return w, size
    def pop_text(self, s, x, y, t0, **kw):
        k = spring(self.t, t0)
        if k <= 0: return
        self.text(s, x, y, a=clamp(k * 3), sc=0.6 + 0.4 * k, **kw)
    def box_text(self, s, x, y, t0, size=74, face='UnbH', bg=None, fg=None, rot=0, outline=False, maxw=1000):
        k = spring(self.t, t0, 0.6)
        if k <= 0: return
        c = self.c; bg = bg or self.p['box']; fg = fg or self.p['boxfg']
        size = self.fit(s, face, size, maxw - 40)
        self.font(face, size); w = c.text_extents(s)[4]
        pw, ph = w + 40, size * 1.25
        c.save(); c.translate(x, y); c.rotate(rot); s2 = 0.5 + 0.5 * k; c.scale(s2, s2)
        c.rectangle(-pw/2, -ph/2, pw, ph); c.set_source_rgb(*bg); c.fill_preserve()
        if outline: c.set_line_width(5); c.set_source_rgb(*INK); c.stroke()
        else: c.new_path()
        c.move_to(-w/2, size * 0.36); c.set_source_rgb(*fg); c.show_text(s); c.new_path(); c.restore()

    # ---------- shapes ----------
    def lw(self, w=8): self.c.set_line_width(w); self.c.set_line_cap(cairo.LINE_CAP_ROUND); self.c.set_line_join(cairo.LINE_JOIN_ROUND)
    def stroke(self, col=None, w=8, a=1):
        self.lw(w); self.c.set_source_rgba(*(col or self.p['line']), a); self.c.stroke()
    def fillstroke(self, fill, col=None, w=8, a=1):
        self.c.set_source_rgba(*fill, a); self.c.fill_preserve(); self.stroke(col, w, a)
    def rrect(self, x, y, w, h, r):
        c = self.c; c.new_sub_path()
        c.arc(x+w-r, y+r, r, -math.pi/2, 0); c.arc(x+w-r, y+h-r, r, 0, math.pi/2)
        c.arc(x+r, y+h-r, r, math.pi/2, math.pi); c.arc(x+r, y+r, r, math.pi, 1.5*math.pi); c.close_path()
    def circle(self, x, y, r): self.c.new_sub_path(); self.c.arc(x, y, r, 0, 2*math.pi)

    # ---------- characters ----------
    def you(self, x, y, expr='meh', sc=1.0, t0=0.0, col=None):
        """stick-figure mascot. y = head centre."""
        k = spring(self.t, t0)
        if k <= 0: return
        c = self.c; col = col or self.p['line']
        bob = math.sin(self.t * 3.1) * 4
        sc *= 1.3
        c.save(); c.translate(x, y + bob); c.scale(sc * k, sc * k)
        tilt = {'meh': -0.12, 'shock': 0.0, 'sweat': 0.08, 'roll': -0.15, 'happy': 0.05, 'tired': -0.2}[expr]
        c.save(); c.rotate(tilt)
        self.circle(0, 0, 44); self.stroke(col, 8)
        if expr == 'shock':
            self.circle(-16, -6, 8); self.stroke(col, 6); self.circle(16, -6, 8); self.stroke(col, 6)
            self.circle(0, 22, 9); self.stroke(col, 6)
        elif expr == 'roll':
            for ex in (-16, 16):
                self.circle(ex, -4, 10); self.stroke(col, 5); self.circle(ex + 3, -10, 4); c.set_source_rgb(*col); c.fill()
            c.move_to(-14, 22); c.line_to(14, 22); self.stroke(col, 6)
        elif expr == 'happy':
            for ex in (-16, 16):
                c.move_to(ex - 9, -2); c.curve_to(ex - 4, -12, ex + 4, -12, ex + 9, -2); self.stroke(col, 6)
            c.move_to(-18, 14); c.curve_to(-8, 30, 8, 30, 18, 14); self.stroke(col, 6)
        else:  # meh / sweat / tired : half-closed eyes, wavy mouth
            for ex in (-16, 16):
                c.move_to(ex - 10, -4); c.line_to(ex + 10, -4); self.stroke(col, 6)
                c.arc(ex, -4, 6, 0, math.pi); c.set_source_rgb(*col); c.fill()
            c.move_to(-14, 22); c.curve_to(-5, 16, 5, 28, 14, 20); self.stroke(col, 6)
            if expr == 'sweat':
                c.move_to(48, -22); c.curve_to(40, -6, 44, 4, 52, 4); c.curve_to(60, 4, 62, -6, 48, -22)
                self.fillstroke(BLUE, col, 4)
            if expr == 'tired':
                c.move_to(-30, 8); c.line_to(-22, 10); self.stroke(col, 4); c.move_to(30, 8); c.line_to(22, 10); self.stroke(col, 4)
        c.restore()
        # body + shrug arms
        c.move_to(0, 46); c.line_to(0, 120); self.stroke(col, 8)
        up = -12 if expr == 'shock' else 0
        c.move_to(0, 62); c.line_to(-40, 92 + up); c.line_to(-58, 64 + up); self.stroke(col, 8)
        c.move_to(0, 62); c.line_to(40, 92 + up); c.line_to(58, 64 + up); self.stroke(col, 8)
        c.move_to(0, 120); c.line_to(-22, 170); self.stroke(col, 8)
        c.move_to(0, 120); c.line_to(22, 170); self.stroke(col, 8)
        c.restore()

    def person(self, x, y, kind='mom', sc=1.0, t0=0.0, expr='calm'):
        """bust character: kind in grandma/mom/dad/aunt. y = head centre"""
        k = spring(self.t, t0)
        if k <= 0: return
        c = self.c
        c.save(); c.translate(x, y + math.sin(self.t * 2.6 + x) * 3); c.scale(sc * k, sc * k)
        body = {'grandma': hexc('8A6BB8'), 'mom': RED, 'dad': BLUE, 'aunt': hexc('E07BB0')}[kind]
        # body
        c.move_to(-95, 170); c.curve_to(-95, 90, -60, 62, 0, 62); c.curve_to(60, 62, 95, 90, 95, 170); c.close_path()
        self.fillstroke(body, INK, 8)
        if kind == 'grandma':  # headscarf
            c.move_to(-62, 10); c.curve_to(-70, -70, 70, -70, 62, 10); c.line_to(78, 58); c.line_to(-78, 58); c.close_path()
            self.fillstroke(hexc('3C3C46'), INK, 8)
        if kind in ('mom', 'aunt'):
            self.circle(0, -62, 26); self.fillstroke(hexc('5A3A28'), INK, 7)
        self.circle(0, 0, 54); self.fillstroke(WHITE, INK, 8)
        if kind in ('mom', 'aunt'):
            c.move_to(-54, -6); c.curve_to(-50, -60, 50, -60, 54, -6); c.curve_to(30, -30, -30, -30, -54, -6)
            self.fillstroke(hexc('5A3A28'), INK, 6)
        if kind == 'dad':
            c.move_to(-48, -20); c.curve_to(-40, -62, 40, -62, 48, -20); self.stroke(INK, 8)
            c.move_to(-26, 16); c.curve_to(-14, 6, 14, 6, 26, 16); c.curve_to(10, 24, -10, 24, -26, 16)
            self.fillstroke(INK, INK, 5)
        if kind == 'aunt':
            c.move_to(-14, 26); c.curve_to(-6, 34, 6, 34, 14, 26); self.fillstroke(RED, RED, 6)
        # eyes
        if expr == 'angry':
            for ex, s_ in ((-20, 1), (20, -1)):
                c.move_to(ex - 12, -18 - 6 * s_); c.line_to(ex + 12, -18 + 6 * s_); self.stroke(INK, 6)
                self.circle(ex, -4, 5); c.set_source_rgb(*INK); c.fill()
        elif expr == 'closed':
            for ex in (-20, 20):
                c.move_to(ex - 10, -4); c.curve_to(ex - 4, 2, ex + 4, 2, ex + 10, -4); self.stroke(INK, 6)
        else:
            for ex in (-20, 20):
                if kind == 'grandma':
                    self.circle(ex, -4, 13); self.stroke(INK, 5)
                self.circle(ex, -4, 5); c.set_source_rgb(*INK); c.fill()
        if kind != 'dad' and kind != 'aunt':
            if expr == 'angry':
                c.move_to(-14, 30); c.line_to(14, 30); self.stroke(INK, 6)
            else:
                c.move_to(-14, 24); c.curve_to(-6, 32, 6, 32, 14, 24); self.stroke(INK, 6)
        c.restore()

    def label(self, s, x, y, t0, size=40, col=None):
        k = alpha(self.t, t0)
        if k > 0: self.text(s, x, y, 'UnbH', size, col or self.p['sub'], a=k)

    def counter(self, x, y, label, v0, v1, t0, t1, fmt='{:.0f}', size=72, col=None, lab_col=None, anchor='c'):
        if self.t < t0 - 0.05 and v0 is None: return
        k = ease_io((self.t - t0) / max(1e-3, t1 - t0))
        v = v0 + (v1 - v0) * k
        s = label + fmt.format(v)
        return self.text(s, x, y, 'UnbH', size, col or self.p['fg'], anchor=anchor)


def tag(s):
    """THE BALKAN DICTIONARY tag"""
    c = s.c; txt = 'THE BALKAN DICTIONARY'
    s.font('IntB', 30); w = c.text_extents(txt)[4] + 8 * len(txt) * 0.5
    c.rectangle(540 - w/2 - 22, 300 - 26, w + 44, 52); c.set_source_rgb(*INK); c.fill()
    # letter-spaced
    x = 540 - w/2
    for ch in txt:
        c.move_to(x, 311); c.set_source_rgb(*YEL); c.show_text(ch); x += c.text_extents(ch)[4] + 4
        if ch == ' ': x += 6
    c.new_path()


def outro(s, t0=5.7):
    s.box_text('…what can you do.', 540, 1492, t0, size=46, face='UnbH', bg=YEL, fg=INK, rot=-0.06, outline=True)

import math
from core import *

P = 3.4   # punch time
O = 5.7   # outro time

def head(s, small, hook, hook2=None, size=84):
    if small: s.text(small, 540, 420, 'UnbH', 44, s.p['sub'])
    if hook: s.text(hook, 540, 530, 'UnbH', size)
    if hook2: s.text(hook2, 540, 635, 'UnbH', size)

def punch(s, txt, sub=None, y=1290):
    s.box_text(txt, 540, y, P, size=76)
    if sub: s.pop_text(sub, 540, y + 85, P + 0.6, face='UnbH', size=42, col=s.p['fg'])

SC = {}
def scene(n, pal, ev):
    def d(f): SC[n] = dict(pal=pal, draw=f, ev=ev); return f
    return d

# ---------------------------------------------------------------- 051
@scene('en-051', 'orange', [(0.7,'pop'),(1.1,'pop'),(1.5,'pop'),(1.9,'pop'),(2.5,'buzz'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Balkan mom, Saturday:', '“Just getting bread.”', size=78)
    c = s.c
    for i in range(4):
        k = spring(s.t, 0.7 + i*0.4)
        if k <= 0: continue
        x = 200 + i*150; y = 900
        c.save(); c.translate(x, y); c.scale(k, k)
        c.move_to(-55, -40); c.line_to(55, -40); c.line_to(45, 90); c.line_to(-45, 90); c.close_path()
        s.fillstroke([WHITE, BLUE, RED, WHITE][i], INK, 7)
        c.move_to(-28, -40); c.curve_to(-28, -95, 28, -95, 28, -40); s.stroke(INK, 7)
        c.restore()
    n = sum(1 for i in range(4) if s.t >= 0.7 + i*0.4)
    if n: s.text(f'Bags: {n}', 300, 1110, 'UnbH', 60, s.p['fg'])
    if s.t >= 2.5:
        k = spring(s.t, 2.5); s.text('Bread: 0', 300, 1190, 'UnbH', 60, RED, sc=0.7+0.3*k)
    s.you(880, 880, 'roll' if s.t > P else 'meh', 0.9, 0.2)
    punch(s, 'Forgot the bread.')
    outro(s, O)

# ---------------------------------------------------------------- 052
@scene('en-052', 'navy', [(0.6,'tick'),(1.2,'tick'),(1.8,'tick'),(2.4,'tick'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Balkan family:', '“Sunday lunch at 1.”', size=80)
    c = s.c; cx, cy, r = 540, 880, 190
    s.circle(cx, cy, r); s.fillstroke(WHITE, s.p['line'], 10)
    for i in range(12):
        a = i/12*2*math.pi
        c.move_to(cx+math.sin(a)*(r-28), cy-math.cos(a)*(r-28)); c.line_to(cx+math.sin(a)*(r-12), cy-math.cos(a)*(r-12)); s.stroke(INK, 6)
    k = ease_io((s.t-0.5)/2.6)
    mins = 60 + k*192  # 1:00 -> 4:12
    hh = (mins/60)
    ah = hh/12*2*math.pi; am = (mins % 60)/60*2*math.pi + k*0
    am = mins/60*2*math.pi
    c.move_to(cx, cy); c.line_to(cx+math.sin(ah)*95, cy-math.cos(ah)*95); s.stroke(INK, 14)
    c.move_to(cx, cy); c.line_to(cx+math.sin(am)*150, cy-math.cos(am)*150); s.stroke(RED, 9)
    s.circle(cx, cy, 12); c.set_source_rgb(*INK); c.fill()
    s.label('FOOD ON THE TABLE AT', 540, 1120, 0.3, 34)
    m = int(mins)
    s.text(f'{m//60}:{m%60:02d}', 540, 1200, 'UnbH', 96, YEL)
    s.you(905, 950, 'tired' if s.t > P else 'meh', 0.8, 0.3)
    punch(s, 'Breakfast was a mistake.', y=1310)
    outro(s, O)

# ---------------------------------------------------------------- 053
@scene('en-053', 'grey', [(0.5,'whoosh'),(1.6,'pop'),(2.0,'pop'),(2.4,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, None, 'The Balkan mom', 'slipper.', size=84)
    c = s.c
    k = ease_out((s.t-0.4)/1.0)
    x = 160 + k*560; y = 860 - math.sin(k*math.pi)*170
    c.save(); c.translate(x, y); c.rotate(k*6*math.pi)
    s.rrect(-80, -34, 160, 68, 34); s.fillstroke(BLUE, INK, 7)
    c.move_to(-20, -34); c.curve_to(-10, 10, 40, 10, 50, -34); s.stroke(INK, 7)
    c.restore()
    if s.t > 0.4 and s.t < 1.5:
        for i in range(3):
            c.move_to(x-120-i*40, y+(i-1)*30); c.line_to(x-80-i*40, y+(i-1)*30); s.stroke(s.p['sub'], 5)
    s.you(900, 830, 'shock' if s.t > 1.3 else 'meh', 0.8, 0.0)
    rows = [('Range:', '30 m'), ('Accuracy:', '100%'), ('Warning shots:', '0')]
    for i, (a, b) in enumerate(rows):
        tt = 1.6 + i*0.4
        if s.t >= tt:
            kk = alpha(s.t, tt)
            s.text(a, 140, 1110+i*70, 'UnbM', 48, s.p['sub'], a=kk, anchor='l')
            s.text(b, 940, 1110+i*70, 'UnbH', 52, RED if i == 1 else s.p['fg'], a=kk, anchor='r')
    punch(s, 'Never misses.', y=1360)
    outro(s, O)

# ---------------------------------------------------------------- 054
@scene('en-054', 'cream', [(1.4,'pop'),(2.1,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Grandma reads your coffee cup:', '“I see… a wedding.”', size=74)
    c = s.c; cx, cy = 400, 900
    c.move_to(cx-140, cy-90); c.line_to(cx+140, cy-90); c.curve_to(cx+130, cy+60, cx+80, cy+110, cx, cy+110)
    c.curve_to(cx-80, cy+110, cx-130, cy+60, cx-140, cy-90); c.close_path(); s.fillstroke(WHITE, INK, 8)
    c.move_to(cx+135, cy-50); c.curve_to(cx+220, cy-50, cx+210, cy+50, cx+115, cy+30); s.stroke(INK, 8)
    c.move_to(cx-210, cy+125); c.curve_to(cx-100, cy+165, cx+100, cy+165, cx+210, cy+125); s.stroke(INK, 8)
    # grounds pattern
    c.save(); c.rectangle(cx-140, cy-90, 280, 40); c.clip()
    s.c.set_source_rgb(0.35, 0.22, 0.12); c.rectangle(cx-140, cy-90, 280, 40); c.fill(); c.restore()
    for i in range(3):
        ph = s.t*1.4 + i
        c.move_to(cx-60+i*60, cy-120); c.curve_to(cx-80+i*60, cy-160-10*math.sin(ph), cx-40+i*60, cy-190, cx-60+i*60, cy-230)
        s.stroke(s.p['sub'], 6, 0.6)
    s.you(840, 890, 'sweat' if s.t > 1.4 else 'meh', 0.85, 0.2)
    if s.t > 1.4: s.text('You: single.', 540, 1140, 'UnbH', 54, s.p['fg'], a=alpha(s.t, 1.4))
    if s.t > 2.1: s.text('Last 9 cups: also a wedding.', 540, 1210, 'UnbM', 44, s.p['sub'], a=alpha(s.t, 2.1))
    punch(s, 'Every. Single. Cup.', y=1320)
    outro(s, O)

# ---------------------------------------------------------------- 055
@scene('en-055', 'mint', [(1.0,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Balkan host:', '“Don\'t bring anything.”', size=76)
    c = s.c
    k = spring(s.t, 1.0)
    if k > 0:
        c.save(); c.translate(400, 900); c.scale(k, k)
        c.move_to(-120, -110); c.line_to(120, -110); c.line_to(105, 150); c.line_to(-105, 150); c.close_path()
        s.fillstroke(RED, INK, 8)
        c.move_to(-50, -110); c.curve_to(-50, -190, 50, -190, 50, -110); s.stroke(INK, 8)
        c.rectangle(-105, 10, 210, 34); s.fillstroke(YEL, INK, 6)
        c.restore()
        s.text('?', 400, 900, 'UnbH', 120, WHITE, a=clamp(k))
    s.you(800, 880, 'sweat' if s.t > P else 'meh', 0.85, 0.2)
    punch(s, '= Bring something.', sub=None, y=1200)
    if s.t > P + 0.6:
        s.pop_text('Or they\'ll talk about it', 540, 1310, P+0.6, face='UnbH', size=46)
        s.pop_text('until 2031.', 540, 1370, P+0.75, face='UnbH', size=46)
    outro(s, O)

# ---------------------------------------------------------------- 056
@scene('en-056', 'char', [(0.6,'tick'),(1.0,'tick'),(1.4,'tick'),(1.8,'tick'),(2.2,'tick'),(2.6,'buzz'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Balkan dad:', '“I\'m watching the news.”', size=74)
    c = s.c
    shake = math.sin(s.t*60)*4 if s.t > 2.6 else 0
    s.rrect(200+shake, 700, 560, 360, 30); s.fillstroke(hexc('1B1C20'), s.p['line'], 10)
    s.rrect(235+shake, 735, 490, 290, 14); s.fillstroke(hexc('3E6FA8'), s.p['line'], 5)
    c.move_to(410, 1060); c.line_to(370, 1110); s.stroke(s.p['line'], 10); c.move_to(550, 1060); c.line_to(590, 1110); s.stroke(s.p['line'], 10)
    k = ease_io((s.t-0.5)/2.1); vol = int(k*87)
    for i in range(10):
        on = i < round(k*8.7)
        c.rectangle(270+i*43, 980-i*20, 30, 30+i*20); c.set_source_rgb(*(RED if (on and i >= 7) else YEL if on else (0.3, 0.32, 0.38))); c.fill()
    s.text(f'VOLUME {vol}', 480, 770, 'UnbH', 44, WHITE)
    s.you(920, 880, 'shock' if s.t > 2.6 else 'meh', 0.7, 0.3)
    punch(s, 'Whole building: informed.', y=1260)
    outro(s, O)

# ---------------------------------------------------------------- 057
@scene('en-057', 'cream', [(1.3,'pop'),(2.0,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Balkan living room:', 'The “new” sofa.', size=84)
    c = s.c
    c.save(); c.translate(540, 900)
    s.rrect(-330, -150, 660, 120, 40); s.fillstroke(hexc('B5523B'), INK, 8)
    s.rrect(-360, -50, 720, 130, 30); s.fillstroke(hexc('C9654C'), INK, 8)
    s.rrect(-400, -90, 90, 190, 30); s.fillstroke(hexc('B5523B'), INK, 8)
    s.rrect(310, -90, 90, 190, 30); s.fillstroke(hexc('B5523B'), INK, 8)
    c.move_to(-330, 80); c.line_to(-330, 130); s.stroke(INK, 10); c.move_to(330, 80); c.line_to(330, 130); s.stroke(INK, 10)
    # plastic wrap
    s.rrect(-420, -175, 840, 300, 50); c.set_source_rgba(0.85, 0.93, 1, 0.35); c.fill_preserve(); s.stroke((0.55, 0.75, 0.95), 5)
    for i in range(4):
        g = (s.t*0.5 + i*0.25) % 1
        c.move_to(-380+g*700, -160); c.line_to(-420+g*700, 100); s.stroke(WHITE, 10, 0.55)
    c.restore()
    if s.t > 1.3: s.text('Bought: 1998.', 540, 1130, 'UnbH', 56, s.p['fg'], a=alpha(s.t, 1.3))
    if s.t > 2.0: s.text('Plastic: still on.', 540, 1200, 'UnbH', 56, RED, a=alpha(s.t, 2.0))
    punch(s, 'Still “new”.', sub='Sit carefully. It squeaks.', y=1300)
    outro(s, O+0.2)

# ---------------------------------------------------------------- 058
@scene('en-058', 'navy', [(0.4,'ring'),(1.4,'pop'),(2.0,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Grandma on the phone:', '“HELLO?! CAN YOU', 'HEAR ME?!”', size=78)
    c = s.c
    c.save(); c.translate(420, 920); c.rotate(-0.25 + math.sin(s.t*30)*0.03*(s.t < 1.2))
    s.rrect(-85, -150, 170, 300, 26); s.fillstroke(hexc('2B3550'), s.p['line'], 8)
    s.rrect(-65, -115, 130, 220, 10); s.fillstroke(BLUE, s.p['line'], 5)
    c.restore()
    for i in range(4):
        ph = (s.t*1.6 - i*0.25) % 1
        r = 110 + ph*230
        c.arc(470, 880, r, -0.7, 0.7); s.stroke(YEL, 10, (1-ph)*clamp(s.t-0.3))
    if s.t > 1.4: s.text('Volume: MAX. Speaker: ON.', 540, 1140, 'UnbH', 46, s.p['fg'], a=alpha(s.t, 1.4))
    s.you(930, 860, 'sweat' if s.t > 2.0 else 'meh', 0.6, 0.2)
    punch(s, 'The whole bus can hear.', sub='She thinks it\'s long distance.', y=1270)
    outro(s, O+0.2)

# ---------------------------------------------------------------- 059
@scene('en-059', 'grey', [(0.8,'buzz'),(1.6,'buzz'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Saturday. 7:00 a.m.', 'Your mom:', size=84)
    c = s.c
    on = s.t > 0.8
    sh = math.sin(s.t*55)*5 if on else 0
    c.save(); c.translate(330+sh, 930)
    s.rrect(-130, -60, 260, 120, 50); s.fillstroke(RED, INK, 8)
    c.move_to(90, -50); c.line_to(170, -330); s.stroke(INK, 12)
    s.circle(-80, 70, 26); s.fillstroke(WHITE, INK, 7); s.circle(80, 70, 26); s.fillstroke(WHITE, INK, 7)
    c.restore()
    if on: s.text('VRRRRRRR', 330, 760, 'UnbH', 60, RED, sc=1+0.04*math.sin(s.t*40), a=alpha(s.t, 0.8))
    # you in bed
    c.rectangle(620, 1000, 360, 60); s.fillstroke(WHITE, INK, 7)
    s.you(800, 900, 'shock' if s.t > 0.9 else 'tired', 0.7, 0.0)
    if s.t < 0.8: s.text('z z z', 900, 780, 'UnbH', 50, s.p['sub'])
    punch(s, '“Oh, did I wake you?”', sub='Cleaning day. Nobody sleeps.', y=1250)
    outro(s, O+0.2)

# ---------------------------------------------------------------- 060
@scene('en-060', 'orange', [(1.3,'pop'),(2.0,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Mom gives you food', 'in a container.', size=72)
    c = s.c
    c.save(); c.translate(400, 920)
    s.rrect(-170, -60, 340, 170, 24); c.set_source_rgba(1, 1, 1, 0.75); c.fill_preserve(); s.stroke(INK, 8)
    for i, col in enumerate([RED, GREEN, YEL]):
        s.circle(-90+i*90, 30, 34); s.fillstroke(col, INK, 6)
    s.rrect(-185, -100, 370, 50, 16); s.fillstroke(BLUE, INK, 8)
    c.restore()
    s.you(840, 900, 'meh', 0.8, 0.2)
    if s.t > 1.3:
        s.text('Food: yours.', 540, 1140, 'UnbH', 56, s.p['fg'], a=alpha(s.t, 1.3))
    if s.t > 2.0:
        s.text('Container: NOT yours.', 540, 1210, 'UnbH', 56, hexc('B3261A'), a=alpha(s.t, 2.0))
    punch(s, 'Bring it back. Full.', y=1320)
    outro(s, O)

# ---------------------------------------------------------------- 061
@scene('en-061', 'mint', [(0.3,'ring'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Sunday. 7:02 a.m. Grandma:', '“Were you sleeping?”', size=76)
    c = s.c
    s.person(330, 860, 'grandma', 1.2, 0.0)
    c.save(); c.translate(470, 840); c.rotate(0.3)
    s.rrect(-30, -60, 60, 120, 12); s.fillstroke(INK, INK, 4); c.restore()
    s.you(810, 830, 'tired' if s.t < P else 'roll', 0.9, 0.0)
    for i in range(3):
        ph = (s.t*1.8 - i*0.3) % 1
        c.arc(560, 830, 40 + ph*90, -0.8, 0.8); s.stroke(s.p['sub'], 7, (1-ph) * (s.t < 2.6))
    punch(s, 'Yes. Not anymore.', y=1270)
    outro(s, O)

# ---------------------------------------------------------------- 062
@scene('en-062', 'coral', [(0.8,'tick'),(1.6,'tick'),(2.4,'buzz'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Balkan mom:', '“I\'m not angry.”', size=88)
    c = s.c; cx, cy = 540, 1050
    c.arc(cx, cy, 300, math.pi, 2*math.pi); c.line_to(cx, cy); c.close_path(); s.fillstroke(WHITE, INK, 9)
    for i, col in enumerate([GREEN, YEL, hexc('FF9A3D'), RED]):
        c.arc(cx, cy, 255, math.pi+i*math.pi/4, math.pi+(i+1)*math.pi/4); s.stroke(col, 46)
    k = ease_out((s.t-0.6)/2.0); a = math.pi + (0.15 + k*0.83)*math.pi + (math.sin(s.t*40)*0.03 if s.t > 2.4 else 0)
    c.move_to(cx, cy); c.line_to(cx+math.cos(a)*230, cy+math.sin(a)*230); s.stroke(INK, 12)
    s.circle(cx, cy, 18); c.set_source_rgb(*INK); c.fill()
    s.text('ANGER LEVEL', cx, cy+50, 'UnbH', 36, INK)
    punch(s, '= She\'s furious.', sub='The dishes are louder now.', y=1260)
    outro(s, O+0.2)

# ---------------------------------------------------------------- 063
@scene('en-063', 'cream', [(1.0,'pop'),(1.4,'pop'),(1.8,'pop'),(2.4,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, None, 'Inside grandma\'s handbag:', size=60)
    c = s.c
    c.save(); c.translate(540, 740)
    c.move_to(-200, -40); c.line_to(200, -40); c.line_to(230, 170); c.line_to(-230, 170); c.close_path(); s.fillstroke(hexc('6B4A9E'), INK, 8)
    c.move_to(-110, -40); c.curve_to(-110, -150, 110, -150, 110, -40); s.stroke(INK, 9)
    s.circle(0, 30, 16); s.fillstroke(YEL, INK, 5)
    c.restore()
    rows = [('Tissues:', '40'), ('Candies from 1997:', '12'), ('Plastic bags:', '9')]
    for i, (a, b) in enumerate(rows):
        tt = 1.0 + i*0.4
        if s.t >= tt:
            k = alpha(s.t, tt)
            s.text(a, 140, 990+i*72, 'UnbM', 48, s.p['sub'], a=k, anchor='l'); s.text(b, 940, 990+i*72, 'UnbH', 52, s.p['fg'], a=k, anchor='r')
    if s.t >= 2.4: s.text('Looking for: her glasses.', 540, 1220, 'UnbH', 50, s.p['fg'], a=alpha(s.t, 2.4))
    punch(s, 'They\'re on her head.', y=1320)
    outro(s, O)

# ---------------------------------------------------------------- 064
@scene('en-064', 'grey', [(1.0,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, None, 'You walk barefoot at home.', size=58)
    c = s.c
    for i in range(6):
        for j in range(2):
            c.rectangle(90+i*150, 1050+j*80, 150, 90); s.fillstroke((0.82, 0.9, 0.98), (0.6, 0.72, 0.85), 4)
    s.you(300, 850, 'meh' if s.t < 1.0 else 'shock', 0.95, 0.0)
    s.person(780, 850, 'mom', 1.05, 0.3, expr='angry' if s.t > 1.0 else 'calm')
    if s.t > 1.0:
        k = spring(s.t, 1.0)
        c.save(); c.translate(540, 660); c.scale(k, k)
        s.rrect(-430, -60, 860, 120, 30); s.fillstroke(WHITE, INK, 7)
        c.move_to(200, 56); c.line_to(240, 110); c.line_to(270, 56); c.set_source_rgb(*WHITE); c.fill_preserve(); s.stroke(INK, 7)
        c.rectangle(195, 46, 80, 14); c.set_source_rgb(*WHITE); c.fill()
        c.restore()
        s.text('“Your kidneys will freeze!”', 540, 660, 'UnbH', 50, INK, a=clamp(k), maxw=840)
    punch(s, '= Balkan science.', y=1300)
    outro(s, O)

# ---------------------------------------------------------------- 065
@scene('en-065', 'char', [(1.2,'tick'),(1.8,'tick'),(2.5,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, None, 'Balkan dad\'s car.', size=84)
    c = s.c
    c.save(); c.translate(540 + math.sin(s.t*20)*2, 860)
    c.move_to(-330, 40); c.line_to(-300, -40); c.line_to(-160, -60); c.line_to(-90, -150); c.line_to(140, -150); c.line_to(230, -60); c.line_to(330, -40); c.line_to(340, 60); c.line_to(-330, 60); c.close_path()
    s.fillstroke(hexc('C9C1A8'), s.p['line'], 9)
    c.move_to(-70, -135); c.line_to(0, -135); c.line_to(0, -65); c.line_to(-140, -65); c.close_path(); s.fillstroke(BLUE, s.p['line'], 6)
    c.move_to(25, -135); c.line_to(130, -135); c.line_to(200, -65); c.line_to(25, -65); c.close_path(); s.fillstroke(BLUE, s.p['line'], 6)
    for x in (-190, 200):
        s.circle(x, 65, 62); s.fillstroke(hexc('222222'), s.p['line'], 8); s.circle(x, 65, 22); s.fillstroke(WHITE, s.p['line'], 5)
    # tape
    c.save(); c.translate(-250, -10); c.rotate(0.5); c.rectangle(-60, -14, 120, 28); c.set_source_rgb(0.78, 0.78, 0.8); c.fill(); c.restore()
    c.save(); c.translate(90, 10); c.rotate(-0.4); c.rectangle(-50, -12, 100, 24); c.set_source_rgb(0.78, 0.78, 0.8); c.fill(); c.restore()
    c.restore()
    if s.t > 1.2: s.counter(540, 1060, 'Age: ', 0, 23, 1.2, 1.6, '{:.0f} years', 54)
    if s.t > 1.8: s.counter(540, 1130, 'Km: ', 0, 412000, 1.8, 2.3, '{:,.0f}', 54)
    if s.t > 2.5: s.pop_text('Dad: “It\'s like new.”', 540, 1210, 2.5, face='UnbH', size=54, col=YEL)
    punch(s, 'Never selling it.', y=1320)
    outro(s, O)

# ---------------------------------------------------------------- 066
@scene('en-066', 'navy', [(0.8,'pop'),(1.3,'tick'),(1.6,'tick'),(1.9,'tick'),(2.2,'tick'),(2.5,'tick'),(2.8,'tick'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, None, 'Sunday family lunch.', size=78)
    c = s.c
    s.rrect(190, 800, 700, 220, 110); s.fillstroke(WHITE, s.p['line'], 9)
    for i in range(5):
        s.circle(300+i*120, 910, 34); s.fillstroke(YEL if i % 2 else RED, INK, 5)
    seats = [(260, 740), (420, 740), (580, 740), (740, 740), (260, 1080), (420, 1080), (580, 1080), (740, 1080)]
    for x, y in seats:
        s.circle(x+40, y, 30); s.fillstroke(BLUE, s.p['line'], 6)
    extra = [(130, 830), (950, 830), (130, 1000), (950, 1000), (905, 1110), (175, 1110)]
    n = 0
    for i, (x, y) in enumerate(extra):
        if s.t >= 1.3 + i*0.3:
            n += 1; k = max(0.01, spring(s.t, 1.3+i*0.3)); s.circle(x, y, 30*k); s.fillstroke(RED, s.p['line'], 6)
    s.text('Chairs: 8', 300, 1210, 'UnbH', 50, s.p['fg'])
    s.text(f'People: {8+n}', 760, 1210, 'UnbH', 50, YEL)
    punch(s, 'Someone sits on a bucket.', y=1320)
    outro(s, O)

# ---------------------------------------------------------------- 067
@scene('en-067', 'mint', [(0.9,'pop'),(1.3,'pop'),(1.7,'pop'),(2.1,'pop'),(2.5,'buzz'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Grandma:', '“Take a few tomatoes.”', size=78)
    c = s.c
    k = ease_io((s.t-0.8)/1.8)
    n = 3 + int(k*18)
    pos = []
    for row in range(6):
        for col in range(6-row):
            pos.append((330 + col*100 + row*50, 1060 - row*80))
    for i in range(min(n, len(pos))):
        x, y = pos[i]; kk = spring(s.t, 0.8 + i*1.8/21, 0.4)
        s.circle(x, y, 46*kk); s.fillstroke(RED, INK, 6)
        c.move_to(x-12, y-44*kk); c.line_to(x, y-36*kk); c.line_to(x+12, y-44*kk); s.stroke(GREEN, 6)
    s.counter(540, 1180, '', 2, 12, 0.8, 2.6, '{:.0f} kg', 64, col=hexc('B3261A'))
    s.you(150, 880, 'sweat' if s.t > 2.0 else 'meh', 0.75, 0.2)
    punch(s, 'A few = 12 kg.', sub='Plus peppers. You didn\'t ask.', y=1290)
    outro(s, O+0.2)

# ---------------------------------------------------------------- 068
@scene('en-068', 'plum', [(0.9,'pop'),(1.6,'pop'),(2.3,'whoosh'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'You:', '“Can I go out?”', size=88)
    c = s.c
    s.person(240, 880, 'dad', 0.95, 0.2)
    s.person(840, 880, 'mom', 0.95, 0.3)
    if s.t > 0.9: s.pop_text('“Ask your mom.”', 260, 1110, 0.9, face='UnbH', size=38, maxw=420, col=s.p['fg'])
    if s.t > 1.6: s.pop_text('“Ask your dad.”', 820, 1110, 1.6, face='UnbH', size=38, maxw=420, col=s.p['fg'])
    if s.t > 2.2:
        a0 = (s.t-2.2)*5
        for sgn in (1, -1):
            c.arc(540, 880, 105, a0 + (0 if sgn > 0 else math.pi), a0 + (0 if sgn > 0 else math.pi) + 2.2)
            s.stroke(YEL, 12)
        loops = int((s.t-2.2)*3)
        s.text(f'#{loops+1}', 540, 880, 'UnbH', 44, YEL)
    punch(s, 'Infinite loop.', sub='You stay home.', y=1260)
    outro(s, O+0.2)

# ---------------------------------------------------------------- 069
@scene('en-069', 'orange', [(1.5,'click'),(1.7,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, 'Dad on the couch:', '“I\'m not sleeping.”', size=80)
    c = s.c
    s.rrect(110, 950, 560, 110, 34); s.fillstroke(hexc('3E6FA8'), INK, 8)
    s.rrect(80, 900, 80, 170, 30); s.fillstroke(hexc('3E6FA8'), INK, 8)
    s.person(330, 830, 'dad', 0.95, 0.0, expr='angry' if s.t > 1.6 else 'closed')
    if s.t < 1.6:
        for i in range(3):
            ph = (s.t*0.8 + i/3) % 1
            s.text('z', 470 + ph*80, 760 - ph*160, 'UnbH', 40 + i*12, s.p['sub'], a=1-ph)
    s.rrect(760, 760, 240, 170, 14); s.fillstroke(hexc('222222'), INK, 8)
    s.rrect(778, 778, 204, 134, 8); c.set_source_rgb(*((0.3, 0.66, 1) if s.t < 1.5 else (1, 0.35, 0.3))); c.fill()
    if s.t > 1.5: s.text('CH 7', 880, 845, 'UnbH', 36, WHITE)
    else: s.text('CH 3', 880, 845, 'UnbH', 36, WHITE)
    s.label('You change the channel.', 540, 1140, 1.2, 46, s.p['fg'])
    punch(s, '“I was watching that!”', y=1270)
    outro(s, O)

# ---------------------------------------------------------------- 070
@scene('en-070', 'cream', [(0.8,'kiss'),(1.3,'kiss'),(1.8,'kiss'),(2.6,'pop'),(P,'punch'),(O,'outro')])
def _(s):
    head(s, None, 'Hello kiss from your aunt.', size=64)
    c = s.c
    cx, cy = 540, 860
    s.circle(cx, cy, 200); s.fillstroke(WHITE, INK, 10)
    for ex in (-70, 70):
        c.move_to(cx+ex-34, cy-30); c.line_to(cx+ex+34, cy-30); s.stroke(INK, 9)
        c.arc(cx+ex, cy-30, 18, 0, math.pi); c.set_source_rgb(*INK); c.fill()
    c.move_to(cx-50, cy+90); c.curve_to(cx-15, cy+70, cx+15, cy+110, cx+50, cy+85); s.stroke(INK, 9)
    marks = [(cx-120, cy+30, -0.3), (cx+125, cy+20, 0.3), (cx-10, cy-130, 0.05)]
    n = 0
    for i, (x, y, r) in enumerate(marks):
        tt = 0.8 + i*0.5
        if s.t >= tt:
            n += 1; k = max(0.01, spring(s.t, tt))
            c.save(); c.translate(x, y); c.rotate(r); c.scale(k, k)
            c.move_to(-42, 0); c.curve_to(-25, -26, -8, -16, 0, -8); c.curve_to(8, -16, 25, -26, 42, 0); c.curve_to(20, 26, -20, 26, -42, 0)
            c.set_source_rgb(*RED); c.fill(); c.restore()
    s.text(f'Lipstick marks: {n}', 540, 1140, 'UnbH', 54, s.p['fg'])
    if s.t > 2.6: s.pop_text('Removal: her thumb.', 540, 1210, 2.6, face='UnbM', size=46, col=s.p['sub'])
    punch(s, 'Spit included.', y=1320)
    outro(s, O)

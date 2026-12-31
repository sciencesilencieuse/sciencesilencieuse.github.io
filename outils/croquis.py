# Croquis à l'encre des sommaires « aquarelle » (static/css/aquarelle.css), dans l'esprit des petits
# schémas des fiches de colle : une seule encre, traits fins d'épaisseur irrégulière, hachures, flèches.
# Chaque dessin tient dans un carré de 120 x 120 et s'écrit avec les outils ci-dessous.
# Usage : python3 outils/croquis.py                (réécrit static/aquarelle/croquis/tqc/*.svg)
#         python3 outils/croquis.py planche.svg    (planche de contrôle seulement)
import math, os, random, re, sys, zlib

ENCRE = '#26314D'
FIN, MOYEN, FORT = 1.0, 1.7, 2.4                      # épaisseurs


# ---------------------------------------------------------------- la main qui dessine
class Croquis:
    def __init__(self, nom):
        self.h = random.Random(zlib.crc32(nom.encode()))  # tremblé propre à chaque dessin, toujours le même
        self.traits = []

    def _bruit(self, ampl, lmin, lmax):
        ondes = [(self.h.uniform(lmin, lmax), self.h.uniform(0, 6.283), self.h.uniform(.5, 1)) for _ in range(3)]
        return lambda s: ampl * sum(a * math.sin(6.283 * s / l + p) for l, p, a in ondes) / 1.6

    def trait(self, pts, w=MOYEN, tremble=.55):
        """Une ligne passant par les points donnés, transformée en ruban d'épaisseur variable."""
        pts = [p for i, p in enumerate(pts) if i == 0 or math.dist(p, pts[i - 1]) > 1e-6]
        cum = [0]
        for a, b in zip(pts, pts[1:]): cum.append(cum[-1] + math.dist(a, b))
        long = cum[-1]
        if long < 14: tremble *= long / 14
        n = max(3, round(long / 2.2))
        bx, by = self._bruit(tremble, 18, 60), self._bruit(tremble, 18, 60)
        bw = self._bruit(.34, 14, 70)
        q, j = [], 0
        for i in range(n + 1):
            s = long * i / n
            while j < len(cum) - 2 and cum[j + 1] < s: j += 1
            t = (s - cum[j]) / (cum[j + 1] - cum[j])
            q.append((pts[j][0] + t * (pts[j + 1][0] - pts[j][0]) + bx(s),
                      pts[j][1] + t * (pts[j + 1][1] - pts[j][1]) + by(s), s))
        g, d = [], []
        for i, (x, y, s) in enumerate(q):
            a, b = q[max(0, i - 1)], q[min(n, i + 1)]
            l = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
            nx, ny = -(b[1] - a[1]) / l, (b[0] - a[0]) / l
            e = w / 2 * (1 + bw(s)) * (.45 + .55 * min(1, min(s, long - s) / 5))   # le trait s'effile aux bouts
            g.append((x + nx * e, y + ny * e)); d.append((x - nx * e, y - ny * e))
        self.traits.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in g + d[::-1]) + 'Z')

    # -------- formes
    def ligne(self, *c, w=MOYEN): self.trait(list(zip(c[::2], c[1::2])), w)

    def brise(self, *c, w=MOYEN):                     # ligne brisée : un trait par côté, comme à la main
        p = list(zip(c[::2], c[1::2]))
        for a, b in zip(p, p[1:]): self.trait([a, b], w)

    def rect(self, x, y, l, h, w=MOYEN): self.brise(x, y, x + l, y, x + l, y + h, x, y + h, x, y - .6, w=w)

    def courbe(self, d, w=MOYEN):                     # chemin SVG : M, L, C, Q en coordonnées absolues
        self.trait(chemin(d), w)

    def arc(self, x, y, rx, ry=None, a0=0, a1=372, w=MOYEN, rot=0):
        ry = ry or rx; n = max(12, int(abs(a1 - a0) / 6)); c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot)); p = []
        for i in range(n + 1):
            t = math.radians(a0 + (a1 - a0) * i / n); u, v = rx * math.cos(t), ry * math.sin(t)
            p.append((x + u * c - v * s, y + u * s + v * c))
        self.trait(p, w)

    def rond(self, x, y, r, w=MOYEN):                 # le cercle ne se referme jamais tout à fait
        a = self.h.uniform(180, 300); self.arc(x, y, r, a0=a, a1=a + 368, w=w)

    def point(self, x, y, r=2.2):
        k = [(r * self.h.uniform(.85, 1.15), i * math.pi / 5) for i in range(10)]
        self.traits.append('M' + 'L'.join(f'{x + a * math.cos(t):.1f} {y + a * math.sin(t):.1f}' for a, t in k) + 'Z')

    def f(self, pts, w=MOYEN, t=6):                   # trait terminé par une pointe ouverte
        self.trait(pts, w); self.pointe(pts, t)

    def pointe(self, pts, t=6):
        (x1, y1) = pts[-1]; k = len(pts) - 2
        while k > 0 and math.dist(pts[k], pts[-1]) < 3: k -= 1
        a = math.atan2(y1 - pts[k][1], x1 - pts[k][0])
        for e in (.5, -.5): self.trait([(x1 - t * math.cos(a + e), y1 - t * math.sin(a + e)), (x1, y1)], 1.4, .2)

    def fleche(self, x0, y0, x1, y1, w=MOYEN, t=6): self.f([(x0, y0), (x1, y1)], w, t)

    def tirets(self, pts, w=FIN, plein=4.5, vide=3.6):
        cum = [0]
        for a, b in zip(pts, pts[1:]): cum.append(cum[-1] + math.dist(a, b))
        def en(s):
            for i in range(len(pts) - 1):
                if s <= cum[i + 1]:
                    t = (s - cum[i]) / ((cum[i + 1] - cum[i]) or 1); a, b = pts[i], pts[i + 1]
                    return a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])
            return pts[-1]
        s = 0
        while s < cum[-1] - 1:
            e = min(cum[-1], s + plein); self.trait([en(s), en((s + e) / 2), en(e)], w, .2); s += plein + vide

    def hachures(self, x0, y0, x1, y1, dx=-5, dy=6, pas=6.5):   # le long d'un sol ou d'un mur
        n = round(math.dist((x0, y0), (x1, y1)) / pas)
        for i in range(n):
            t = (i + .6) / n; x, y = x0 + t * (x1 - x0), y0 + t * (y1 - y0)
            self.trait([(x, y), (x + dx, y + dy)], .9, .3)

    def sol(self, x0, x1, y): self.ligne(x0, y, x1, y, w=MOYEN); self.hachures(x0 + 2, y, x1, y)

    def onde(self, x0, y0, x1, y1, n=3, a=4, w=MOYEN):          # trait ondulé (photon)
        l = math.dist((x0, y0), (x1, y1)); ux, uy = (x1 - x0) / l, (y1 - y0) / l
        self.trait([(x0 + ux * l * k / 80 - uy * a * math.sin(6.283 * n * k / 80),
                     y0 + uy * l * k / 80 + ux * a * math.sin(6.283 * n * k / 80)) for k in range(81)], w, .3)

    def signe(self, x, y, s, r=3.2, w=1.5):
        self.ligne(x - r, y, x + r, y, w=w)
        if s == '+': self.ligne(x, y - r, x, y + r, w=w)

    def charge(self, x, y, r, s, w=MOYEN): self.rond(x, y, r, w); self.signe(x, y, s, r * .5)

    def sauf(self, pts, x, y, r, w=MOYEN):             # un trait interrompu par un rond posé dessus
        m = []
        for p in pts + [None]:
            if p and math.dist(p, (x, y)) > r: m.append(p)
            else:
                if len(m) > 1: self.trait(m, w)
                m = []

    def lettre(self, x, y, c, h=9):
        l = h * .62
        for tr in {'N': [(0, 1, 0, 0, 1, 1, 1, 0)], 'S': None}[c] or []:
            self.brise(*[v for k in range(0, 8, 2) for v in (x + (tr[k] - .5) * l, y + (tr[k + 1] - .5) * h)], w=1.4)
        if c == 'S':
            self.courbe(f'M{x+l*.5} {y-h*.36}C{x+l*.1} {y-h*.62} {x-l*.6} {y-h*.5} {x-l*.45} {y-h*.2}C{x-l*.3} {y+h*.05} {x+l*.5} {y-h*.05} {x+l*.5} {y+h*.25}C{x+l*.45} {y+h*.6} {x-l*.3} {y+h*.6} {x-l*.5} {y+h*.32}', 1.4)

    def corps(self): return ''.join(f'<path d="{t}"/>' for t in self.traits)


def chemin(d):
    j = re.findall(r'[MLCQ]|-?\d+\.?\d*(?:e-?\d+)?', d); i = 0; p = []; c = 'M'
    def lire(n):
        nonlocal i
        v = [float(x) for x in j[i:i + 2 * n]]; i += 2 * n; return list(zip(v[::2], v[1::2]))
    while i < len(j):
        if j[i] in 'MLCQ': c = j[i]; i += 1
        if c in 'ML': p += lire(1)
        else:
            b = [p[-1]] + lire(3 if c == 'C' else 2); n = len(b) - 1
            for k in range(1, 25):
                t = k / 24
                p.append(tuple(sum(math.comb(n, m) * t**m * (1 - t)**(n - m) * b[m][z] for m in range(n + 1)) for z in (0, 1)))
    return p


def fonction(f, x0, x1, n=60): return [(x0 + (x1 - x0) * k / n, f(x0 + (x1 - x0) * k / n)) for k in range(n + 1)]


DESSINS = {}
def dessin(nom):
    def deco(fn): DESSINS[nom] = fn; return fn
    return deco


# ---------------------------------------------------------------- Gifted Amateur
@dessin('tqc0')                                       # une balle lancée, et les chemins qu'elle n'a pas pris
def _(c):
    c.sol(8, 112, 100)
    c.sauf(chemin('M20 97C38 8 82 8 100 97'), 60, 30, 7, FORT)
    c.tirets(chemin('M20 97C40 52 80 52 100 97')); c.tirets(chemin('M20 97C32 30 46 50 60 56C76 62 90 40 100 97'))
    c.rond(60, 30, 7); c.arc(60, 30, 4, a0=190, a1=260, w=FIN)
    c.fleche(70, 28, 92, 28, FIN); c.point(20, 97, 2.6); c.point(100, 97, 2.6)

@dessin('tqc1')                                       # une masse au bout d'un ressort, et l'échelle de ses énergies
def _(c):
    c.ligne(12, 66, 12, 104, w=FORT); c.hachures(12, 68, 12, 104, -6, 5)
    c.ligne(12, 104, 112, 104)
    c.trait([(12, 90), (20, 90)] + [(22 + 5 * i, 81 if i % 2 else 99) for i in range(9)] + [(66, 90), (72, 90)], MOYEN, .3)
    c.rect(72, 77, 27, 26); c.fleche(77, 69, 95, 69, FIN, 5)
    for y in (18, 34, 50): c.ligne(34, y, 88, y)
    for x, y in ((52, 34), (69, 34), (60, 18)): c.point(x, y - 4.6, 3.6)

@dessin('espace-temps')                               # un écho radar entre deux horloges
def _(c):
    c.fleche(28, 106, 28, 10, FORT); c.fleche(18, 98, 112, 98)
    c.ligne(28, 98, 92, 14)
    c.f([(28, 84), (54.5, 62)], FIN, 5); c.f([(56, 61), (31, 34)], FIN, 5)
    c.point(55.5, 62, 3); c.point(28, 84, 2.8); c.point(28, 32, 2.8)
    c.rond(92, 66, 13); c.ligne(92, 66, 92, 57, w=1.4); c.ligne(92, 66, 98, 70, w=1.4)
    for a in range(0, 360, 90): c.ligne(92 + 11 * math.cos(math.radians(a)), 66 + 11 * math.sin(math.radians(a)), 92 + 13 * math.cos(math.radians(a)), 66 + 13 * math.sin(math.radians(a)), w=FIN)

@dessin('tqc2')                                       # le cône de lumière et une trajectoire
def _(c):
    c.arc(60, 18, 34, 7.5); c.arc(60, 102, 34, 7.5, a0=0, a1=180); c.tirets([(60 + 34 * math.cos(math.radians(a)), 102 + 7.5 * math.sin(math.radians(a))) for a in range(180, 361, 6)])
    c.ligne(26, 18, 94, 102); c.ligne(94, 18, 26, 102)
    c.f(chemin('M52 106C52 84 60 74 60 60C60 44 72 34 71 12'), FORT); c.point(60, 60, 3)
    c.fleche(104, 74, 104, 46, FIN, 5)

@dessin('tqc3')                                       # un triangle que l'on tourne sans que rien ne change
def _(c):
    s = [(60 + 27 * math.cos(math.radians(a)), 63 + 27 * math.sin(math.radians(a))) for a in (-90, 30, 150)]
    for a, b in ((0, 1), (1, 2), (2, 0)): c.trait([s[a], s[b]], FORT)
    c.tirets([(60, 30), (60, 84)])
    for x, y in s: c.point(x, y, 3)
    for a in (-75, 45, 165): c.f([(60 + 46 * math.cos(math.radians(a + k)), 61 + 46 * math.sin(math.radians(a + k))) for k in range(0, 91, 5)], MOYEN, 7)

@dessin('tqc4')                                       # un champ qui ondule, et les particules qui en sortent
def _(c):
    for dy, w in ((0, FORT), (13, FIN), (24, FIN)):
        c.trait(fonction(lambda x: 82 + dy - (9 - dy * .22) * math.cos(6.283 * (x - 28) / 32), 8, 112), w)
    for x in (28, 60, 92): c.fleche(x, 66, x, 44, FIN, 6); c.rond(x, 30, 9); c.arc(x, 30, 5.4, a0=190, a1=265, w=FIN)

@dessin('tqc5')                                       # chacun choisit sa phase, la lumière les accorde
def _(c):
    for x, a in ((22, -80), (60, -25), (98, -140)):
        c.rond(x, 34, 15); t = math.radians(a); c.fleche(x - 5 * math.cos(t), 34 - 5 * math.sin(t), x + 11 * math.cos(t), 34 + 11 * math.sin(t), MOYEN, 5)
        c.tirets([(x, 52), (x, 68)])
    c.trait(fonction(lambda x: 85 - 12 * math.sin(6.283 * (x - 8) / 33), 8, 102), FORT); c.fleche(100, 85, 114, 85, FIN, 6)

@dessin('tqc6')                                       # un marteau frappe, une oreille écoute
def _(c):
    c.brise(10, 42, 22, 30, 37, 45, 25, 57, 10, 42, w=FORT); c.brise(27, 35, 50, 10); c.brise(32, 40, 55, 15, 50, 10)
    c.ligne(6, 66, 50, 66, w=FORT); c.hachures(8, 66, 50, 66)
    c.ligne(20, 58, 14, 61, w=FIN); c.ligne(33, 57, 40, 60, w=FIN)
    for r, a in ((30, 34), (40, 31), (50, 27)): c.arc(27, 64, r, a0=-a, a1=a * .8, w=MOYEN if r < 35 else FIN)
    c.courbe('M86 50C82 26 114 24 112 50C111 64 101 66 101 80C100 94 86 92 87 81', FORT); c.courbe('M93 52C92 38 105 37 104 50C103 58 95 58 96 67', MOYEN)

@dessin('tqc7')                                       # un diagramme de Feynman et le crayon qui le trace
def _(c):
    for a, b, e in (((12, 12), (38, 46), 0), ((38, 46), (12, 82), 0), ((82, 46), (108, 12), 0)):
        c.trait([a, b], FORT); m = (a[0] + .58 * (b[0] - a[0]), a[1] + .58 * (b[1] - a[1])); c.pointe([a, m], 7)
    c.trait([(82, 46), (94, 63)], FORT)
    c.onde(38, 46, 82, 46, 3, 5); c.point(38, 46, 3); c.point(82, 46, 3)
    c.brise(95, 65, 98, 77, 88, 84, 95, 65); c.brise(98, 77, 116, 103, 106, 110, 88, 84); c.ligne(93, 81, 111, 107, w=FIN); c.point(95, 67, 1.8)
    c.ligne(14, 104, 74, 104, w=FIN); c.ligne(14, 95, 58, 95, w=FIN)

@dessin('tqc8')                                       # une plume chatouille le vide
def _(c):
    c.courbe('M50 82C58 62 74 38 104 12', MOYEN)
    c.courbe('M58 66C54 42 78 16 104 12', MOYEN); c.courbe('M60 66C86 68 106 42 104 12', MOYEN)
    for x, y, u, v in ((66, 55, 60, 47), (74, 44, 68, 33), (83, 33, 78, 22), (66, 57, 80, 60), (75, 45, 92, 47), (84, 34, 101, 32)): c.ligne(x, y, u, v, w=FIN)
    c.trait(fonction(lambda x: 92 + 9 * math.exp(-((x - 48) / 26) ** 2) * math.cos((x - 48) / 3.6), 6, 114, 110), FORT)
    c.arc(50, 82, 12, a0=165, a1=215, w=FIN); c.arc(50, 82, 19, a0=170, a1=212, w=FIN)
    c.ligne(20, 110, 100, 110, w=FIN)

@dessin('tqc9')                                       # tous les chemins d'un point à l'autre
def _(c):
    A, B = 'M14 66', '106 54'
    c.trait(chemin(A + 'L' + B), FORT); c.pointe([(14, 66), (64, 59.6)], 7)
    for d in ('C30 6 88 0 ', 'C34 34 76 22 ', 'C40 94 84 92 ', 'C30 126 96 124 '): c.trait(chemin(A + d + B), FIN)
    c.tirets(chemin('M14 66C40 10 52 112 72 74C84 50 92 32 106 54'))
    c.point(14, 66, 4); c.point(106, 54, 4)

@dessin('tqc10')                                      # un nœud de trèfle, en corde
def _(c):
    n = 720; P = lambda t: (60 + 15.5 * (math.sin(t) + 2 * math.sin(2 * t)), 64 - 15.5 * (math.cos(t) - 2 * math.cos(2 * t)))
    Q = [P(6.2832 * i / n) for i in range(n)]; z = [-math.sin(3 * 6.2832 * i / n) for i in range(n)]
    dessus = [i for i in range(n) if z[i] > .5]
    for s in (-1, 1):
        tr = []
        for i in range(n + 1):
            i %= n; a, b = Q[i - 1], Q[(i + 1) % n]; l = math.dist(a, b)
            p = (Q[i][0] - s * 4 * (b[1] - a[1]) / l, Q[i][1] + s * 4 * (b[0] - a[0]) / l)
            cache = z[i] < 0 and any(math.dist(p, Q[k]) < 5.4 for k in dessus)
            if not cache: tr.append(p)
            if cache or i == 0 and len(tr) > 1:
                if len(tr) > 4: c.trait(tr, MOYEN, .35)
                tr = [p] if not cache else []

@dessin('superfluides')                               # le liquide grimpe hors de son verre
def _(c):
    c.courbe('M24 22C25 50 24 74 26 92C27 98 74 98 75 92C76 70 75 46 76 22', FORT)
    c.trait(fonction(lambda x: 48 + 1.4 * math.sin(x / 5), 26, 74), MOYEN)
    c.f(chemin('M70 47C71 34 70 18 76 15C84 12 83 24 83 36C83 56 82 70 83 82'), MOYEN, 6)
    c.courbe('M83 90C76 100 77 108 83 108C90 108 90 100 83 90', MOYEN)
    c.trait([(50 + (2 + a / 48) * math.cos(math.radians(a)), 71 + (2 + a / 48) * .8 * math.sin(math.radians(a))) for a in range(0, 640, 10)], MOYEN, .3)
    c.ligne(14, 101, 74, 101, w=FIN); c.point(98, 106, 1.8); c.point(95, 98, 1.4)

@dessin('tqc11')                                      # à la loupe : le même réseau, en plus fin
def _(c):
    c.rond(50, 48, 35, FORT); c.arc(50, 48, 31.5, a0=150, a1=235, w=FIN)
    c.brise(74, 76, 80, 71, 108, 102, 101, 108, 74, 76)
    for k in (-1, 0, 1):
        e = 27 if k == 0 else 24
        c.ligne(50 + 16 * k, 48 - e, 50 + 16 * k, 48 + e, w=FIN); c.ligne(50 - e, 48 + 16 * k, 50 + e, 48 + 16 * k, w=FIN)
        for m in (-1, 0, 1): c.point(50 + 16 * k, 48 + 16 * m, 2.6)
    for i in range(5):
        for m in range(3): c.point(12 + 8 * i, 94 + 8 * m, 1.3)

@dessin('tqc12')                                      # un aimant que l'on chauffe
def _(c):
    c.courbe('M30 12C30 20 30 28 30 38C30 80 90 80 90 38C90 28 90 20 90 12', FORT)
    c.courbe('M46 12C46 20 46 28 46 38C46 58 74 58 74 38C74 28 74 20 74 12', FORT)
    for x in (30, 74): c.ligne(x, 12, x + 16, 12, w=FORT); c.ligne(x, 26, x + 16, 26)
    for x in (30, 74): [c.ligne(x + 2 + 5 * k, 25, x + 5 + 5 * k, 14, w=.9) for k in range(3)]
    c.courbe('M60 76C64 86 74 90 72 101C70 112 50 112 48 101C47 93 55 88 60 76', MOYEN); c.courbe('M60 92C63 97 66 100 63 106', FIN); c.courbe('M58 94C54 99 55 103 57 106', FIN)
    for x in (32, 86): c.courbe(f'M{x} 104C{x-5} 98 {x+5} 92 {x} 85', FIN)

@dessin('tqc13')                                      # sous la racine carrée, un électron qui tourne
def _(c):
    c.brise(8, 66, 16, 61, 28, 98, 42, 16, 112, 16, w=FORT)
    c.rond(76, 64, 17); c.signe(83, 70, '-', 3.4)
    c.fleche(66, 98, 87, 28, FORT, 7)
    c.f([(76 + 28 * math.cos(math.radians(a)), 66 + 9 * math.sin(math.radians(a))) for a in range(200, -20, -6)], FIN, 6)

@dessin('tqc14')                                      # la lumière heurte un électron
def _(c):
    c.charge(58, 62, 13, '-', FORT)
    c.onde(8, 28, 44, 52, 3.5, 4.5); c.pointe([(34, 45), (46, 53.5)], 6)
    c.onde(72, 54, 104, 20, 3, 4.5); c.pointe([(98, 27), (107, 17)], 6)
    c.tirets([(72, 70), (92, 84)]); c.fleche(92, 84, 106, 94, MOYEN, 7)
    c.tirets([(30, 62), (42, 62)]); c.arc(58, 62, 22, a0=-20, a1=8, w=FIN); c.arc(58, 62, 28, a0=-18, a1=6, w=FIN)

@dessin('tqc15')                                      # des projectiles déviés par un noyau
def _(c):
    c.rect(5, 44, 15, 30); c.brise(20, 54, 26, 54); c.brise(20, 64, 26, 64)
    c.charge(78, 59, 8, '+', FORT)
    c.f(chemin('M30 28C62 28 84 26 112 10'), FIN); c.f(chemin('M30 44C58 44 78 42 98 12'), FIN)
    c.f(chemin('M30 56C54 56 66 55 65 61C64 70 48 80 34 92'), MOYEN)
    c.f(chemin('M30 76C58 76 82 80 102 106'), FIN); c.f(chemin('M30 92C62 92 86 94 112 110'), FIN)

@dessin('tqc16')                                      # un électron entouré des paires du vide
def _(c):
    c.charge(60, 60, 12, '-', FORT)
    for k in range(6):
        a = math.radians(60 * k - 90); u, v = math.cos(a), math.sin(a); x, y = 60 + 38 * u, 60 + 38 * v
        c.arc(x, y, 12.5, 7, a0=20, a1=385, w=FIN, rot=60 * k - 90)
        c.signe(x - 5.5 * u, y - 5.5 * v, '+', 2.4, 1.3); c.signe(x + 6 * u, y + 6 * v, '-', 2.4, 1.3)

@dessin('tqc18')                                      # un cristal d'ions, les électrons entre eux
def _(c):
    c.rect(8, 32, 86, 74, FORT); c.brise(8, 32, 24, 14, 112, 14, 94, 32); c.brise(112, 14, 112, 88, 94, 106)
    for x in (24, 51, 78):
        for y in (51, 87): c.charge(x, y, 8, '+')
    for x, y, u, v in ((37, 44, 30, 40), (38, 69, 29, 71), (64, 66, 58, 71), (65, 94, 66, 100), (86, 69, 80, 70), (37, 96, 40, 100)): c.point(x, y, 2.4); c.ligne(u, v, (u + x) / 2, (v + y) / 2, w=FIN)

@dessin('supraconducteurs')                           # un aimant flotte au-dessus d'un disque froid
def _(c):
    c.rect(40, 32, 40, 17, FORT); c.ligne(60, 32, 60, 49); c.lettre(50, 40.5, 'N'); c.lettre(70, 40.5, 'S')
    c.fleche(60, 26, 60, 8, MOYEN, 7)
    c.arc(60, 82, 40, 9, w=MOYEN); c.ligne(20, 82, 20, 97); c.ligne(100, 82, 100, 97); c.arc(60, 97, 40, 9, a0=0, a1=180, w=FORT)
    c.f(chemin('M38 40C16 38 12 66 34 68C48 70 72 70 86 68C108 66 104 38 83 40'), FIN, 5)
    c.f(chemin('M38 45C28 46 28 60 40 61C52 62 70 62 80 61C92 60 92 46 83 45'), FIN, 5)
    for x in (12, 108): c.courbe(f'M{x} 108C{x-4} 103 {x+4} 98 {x} 92', FIN)

@dessin('tqc17')                                      # le chapeau mexicain et la bille qui a choisi
def _(c):
    c.arc(60, 24, 48, 9, w=MOYEN)
    c.courbe('M12 24C14 74 24 94 36 94C49 94 50 52 60 52C70 52 71 94 84 94C96 94 106 74 108 24', FORT)
    c.tirets([(60 + 24 * math.cos(math.radians(a)), 94 + 8 * math.sin(math.radians(a))) for a in range(0, 181, 6)])
    c.rond(84, 85, 7.5); c.arc(84, 85, 4, a0=190, a1=260, w=FIN)
    c.arc(60, 44, 6, w=FIN); c.f(chemin('M68 45C76 48 80 58 82 70'), FIN, 5)

@dessin('instantons')                                 # une bille passe sous la montagne
def _(c):
    c.courbe('M6 92C26 92 30 50 42 36C48 28 52 32 57 22C62 14 66 26 72 36C84 54 90 92 114 92', FORT)
    for x, y, l in ((52, 44, 12), (60, 38, 16), (68, 48, 12), (45, 58, 10), (76, 62, 10)): c.ligne(x, y, x - 5, y + l, w=FIN)
    c.rond(14, 82, 7); c.arc(14, 82, 4, a0=190, a1=260, w=FIN)
    c.tirets([(24, 82), (92, 82)], MOYEN, 5.5, 4); c.fleche(92, 82, 112, 82, MOYEN, 7)
    c.ligne(6, 92, 114, 92, w=FIN); c.hachures(8, 92, 114, 92)

@dessin('monopoles')                                  # un pôle nord tout seul
def _(c):
    c.rond(60, 60, 16, FORT); c.lettre(60, 60, 'N', 14)
    for k in range(8):
        a = math.radians(45 * k + 22.5); l = 50 if k % 2 else 45
        c.fleche(60 + 21 * math.cos(a), 60 + 21 * math.sin(a), 60 + l * math.cos(a), 60 + l * math.sin(a), MOYEN, 7)
        a += math.radians(22.5); c.ligne(60 + 25 * math.cos(a), 60 + 25 * math.sin(a), 60 + 35 * math.cos(a), 60 + 35 * math.sin(a), w=FIN)

@dessin('hall')                                       # l'escalier de Hall et un électron en trois parts
def _(c):
    c.fleche(14, 108, 14, 10); c.fleche(8, 102, 114, 102)
    c.courbe('M16 100C24 92 24 84 30 84L46 84C52 84 50 66 56 66L72 66C78 66 76 42 82 42L108 42', FORT)
    c.tirets([(16, 42), (78, 42)]); c.tirets([(16, 66), (52, 66)])
    for k in range(3):
        a = 120 * k - 90; m = math.radians(a + 60); x, y = 42 + 3 * math.cos(m), 24 + 3 * math.sin(m); p = lambda t: (x + 14 * math.cos(math.radians(t)), y + 14 * math.sin(math.radians(t)))
        c.trait([(x, y), p(a)], MOYEN); c.trait([p(a + 120 * i / 14) for i in range(15)], MOYEN, .3); c.trait([p(a + 120), (x, y)], MOYEN)
        c.signe(x + 8.5 * math.cos(m), y + 8.5 * math.sin(m), '-', 2.2, 1.2)

@dessin('majorana')                                   # une particule devant son miroir
def _(c):
    c.ligne(58, 10, 58, 110, w=FORT); c.ligne(63, 11, 63, 109, w=FIN); c.hachures(63, 14, 63, 110, 6, -5, 7.5)
    c.rond(30, 60, 14, FORT); c.arc(30, 60, 9.5, a0=185, a1=255, w=FIN); c.fleche(30, 40, 30, 20, MOYEN, 7)
    c.tirets([(94 + 14 * math.cos(math.radians(a)), 60 + 14 * math.sin(math.radians(a))) for a in range(0, 361, 6)], MOYEN)
    c.tirets([(94, 40), (94, 24)], MOYEN); c.pointe([(94, 40), (94, 20)], 7)
    c.f([(30 + 21 * math.cos(math.radians(a)), 72 + 9 * math.sin(math.radians(a))) for a in range(160, 20, -6)], FIN, 5)
    c.f([(94 - 21 * math.cos(math.radians(a)), 72 + 9 * math.sin(math.radians(a))) for a in range(160, 20, -6)], FIN, 5)

@dessin('bilan')                                      # la balle du début, six idées en chemin, et l'ampoule
def _(c):
    c.sol(6, 114, 104); T = chemin('M14 101C30 -14 90 -14 106 101'); c.sauf(T, 105, 95, 7)
    c.rond(105, 95, 7)
    for i in (4, 7, 10, 14, 17, 20): c.point(*T[i], 3.4)
    c.courbe('M53 78C52 70 44 68 44 57C44 36 76 36 76 57C76 68 68 70 67 78', FORT); c.ligne(53, 79, 67, 79); c.ligne(54, 84, 66, 84); c.ligne(56, 89, 64, 89)
    c.trait([(56, 77), (54, 60), (58, 65), (60, 59), (62, 65), (66, 60), (64, 77)], FIN, .2)


def svg(nom, attr=''):
    c = Croquis(nom); DESSINS[nom](c)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"{attr}><g fill="{ENCRE}">{c.corps()}</g></svg>'


if __name__ == '__main__':
    if len(sys.argv) > 1:
        W = 7; s = ''.join(svg(n, f' x="{i % W * 200 + 14}" y="{i // W * 200 + 14}" width="172" height="172"') for i, n in enumerate(DESSINS))
        h = 200 * -(-len(DESSINS) // W)
        open(sys.argv[1], 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W * 200}" height="{h}"><rect width="100%" height="100%" fill="#bccbea"/>{s}</svg>')
    else:
        d = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static/aquarelle/croquis/tqc'); os.makedirs(d, exist_ok=True)
        for n in DESSINS: open(os.path.join(d, n + '.svg'), 'w').write(svg(n))
        print(len(DESSINS), 'croquis')

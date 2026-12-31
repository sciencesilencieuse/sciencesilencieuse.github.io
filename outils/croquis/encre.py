# Les instruments des croquis : une main qui tremble un peu, des hachures, des flèches, des lettres.
# Chaque dessin tient dans un carré de 120 x 120. Voir __main__.py.
import math, random, re, zlib

ENCRE = '#26314D'
FIN, MOYEN, FORT = 1.0, 1.7, 2.4                      # épaisseurs


# ---------------------------------------------------------------- la main qui dessine
class Croquis:
    def __init__(self, nom):
        self.h = random.Random(zlib.crc32(nom.split('/')[-1].encode()))  # tremblé propre à chaque dessin, toujours le même
        self.traits, self.masques = [], []

    def _bruit(self, ampl, lmin, lmax):
        ondes = [(self.h.uniform(lmin, lmax), self.h.uniform(0, 6.283), self.h.uniform(.5, 1)) for _ in range(3)]
        return lambda s: ampl * sum(a * math.sin(6.283 * s / l + p) for l, p, a in ondes) / 1.6

    def trait(self, pts, w=MOYEN, tremble=.55):
        """Une ligne passant par les points donnés, transformée en ruban d'épaisseur variable."""
        pts = [p for i, p in enumerate(pts) if i == 0 or math.dist(p, pts[i - 1]) > 1e-6]
        if self.masques:                              # on ne garde que les parties visibles
            fin, m = [pts[0]], []
            for a, b in zip(pts, pts[1:]):
                n = max(1, int(math.dist(a, b) / .8)); fin += [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) for k in range(1, n + 1)]
            if any(self._cache(p) for p in fin):
                gardes, self.masques = self.masques, []
                for p in fin + [None]:
                    if p and not any(f(p) for f in gardes): m.append(p)
                    else:
                        if len(m) > 2: self.trait(m, w, tremble)
                        m = []
                self.masques = gardes; return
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

    # -------- ce qui est derrière un objet déjà dessiné ne se voit pas
    def _cache(self, p): return any(f(p) for f in self.masques)

    def devant(self, *c, disque=None, ellipse=None):
        """Masque les traits suivants à l'intérieur d'un polygone, d'un disque (x, y, r) ou d'une ellipse (x, y, rx, ry)."""
        if disque: ellipse = (*disque, disque[2])
        if ellipse:
            x, y, a, b = ellipse; self.masques.append(lambda p: ((p[0] - x) / a) ** 2 + ((p[1] - y) / b) ** 2 < 1)
        else:
            q = list(zip(c[::2], c[1::2]))
            def dedans(p):
                r = False
                for (a, b), (u, v) in zip(q, q[1:] + q[:1]):
                    if (b > p[1]) != (v > p[1]) and p[0] < (u - a) * (p[1] - b) / (v - b) + a: r = not r
                return r
            self.masques.append(dedans)

    def nu(self): self.masques = []                   # retire tous les masques

    # -------- raccourcis
    def poly(self, *c, w=MOYEN): self.brise(*c, *c[:2], w=w)
    def fn(self, f, x0, x1, w=MOYEN, n=80): self.trait(fonction(f, x0, x1, n), w, .35)
    def axes(self, ox, oy, x1, y1, w=MOYEN): self.fleche(ox, oy + 4, ox, y1, w); self.fleche(ox - 4, oy, x1, oy, w)
    def bille(self, x, y, r, w=MOYEN): self.rond(x, y, r, w); self.arc(x, y, r * .6, a0=190, a1=262, w=FIN)
    def courbef(self, d, w=MOYEN, t=6): self.f(chemin(d), w, t)

    def ressort(self, x0, y0, x1, y1, n=8, a=6, w=MOYEN):
        l = math.dist((x0, y0), (x1, y1)); u, v = (x1 - x0) / l, (y1 - y0) / l; b = l * .1
        p = [(b + (l - 2 * b) * (k + .5) / n, a if k % 2 else -a) for k in range(n)]
        self.trait([(x0 + u * s - v * e, y0 + v * s + u * e) for s, e in [(0, 0), (b, 0)] + p + [(l - b, 0), (l, 0)]], w, .3)

    def cylindre(self, x, y, rx, ry, h, w=MOYEN):     # (x, y) : centre de la face du haut
        self.arc(x, y, rx, ry, w=w); self.ligne(x - rx, y, x - rx, y + h, w=w); self.ligne(x + rx, y, x + rx, y + h, w=w); self.arc(x, y + h, rx, ry, a0=0, a1=180, w=w)

    def boite(self, x, y, l, h, p, w=MOYEN):          # pavé vu de trois quarts
        self.rect(x, y, l, h, w); self.brise(x, y, x + p, y - p * .7, x + l + p, y - p * .7, x + l, y, w=w); self.brise(x + l + p, y - p * .7, x + l + p, y + h - p * .7, x + l, y + h, w=w)

    def ampoule(self, x, y, r, w=FORT):               # (x, y) : centre du verre
        k = r / 16; self.trait([(x + k * a, y + k * b) for a, b in chemin('M-7 20C-8 12 -16 10 -16 -1C-16 -22 16 -22 16 -1C16 10 8 12 7 20')], w)
        for a, b in ((7, 21), (6, 26), (4, 31)): self.ligne(x - a * k, y + b * k, x + a * k, y + b * k)
        self.trait([(x + k * a, y + k * b) for a, b in ((-4, 19), (-6, 2), (-2, 7), (0, 1), (2, 7), (6, 2), (4, 19))], FIN, .2)

    def horloge(self, x, y, r, h, m, w=MOYEN):        # aiguilles : angles en degrés depuis midi
        self.rond(x, y, r, w)
        for a, l, e in ((h, .5, 1.7), (m, .74, 1.3)): t = math.radians(a - 90); self.ligne(x, y, x + l * r * math.cos(t), y + l * r * math.sin(t), w=e)
        for a in range(0, 360, 90): u, v = math.cos(math.radians(a)), math.sin(math.radians(a)); self.trait([(x + .84 * r * u, y + .84 * r * v), (x + r * u, y + r * v)], FIN, .1)

    def g(self, x, y, texte, h=14, w=None):           # lettres et chiffres tracés à la main, centrés en (x, y)
        k = h / 100; pas = 84 * k; x -= pas * (len(texte) - 1) / 2; w = w or (1.5 if h < 18 else 2.1)
        for i, car in enumerate(texte):
            if car == ' ': continue
            for d in GLYPHES[car]:
                if isinstance(d, tuple): self.point(x + i * pas + k * (d[0] - 31), y + k * (d[1] - 50), max(1.2, h * .08))
                else: self.trait([(x + i * pas + k * (a - 31), y + k * (b - 50)) for a, b in chemin(d)], w, .3)

    def lettre(self, x, y, c, h=9):
        l = h * .62
        for tr in [(0, 1, 0, 0, 1, 1, 1, 0)] if c == 'N' else []:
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


GLYPHES = {                                           # boîte de 62 x 100
    '0': ['M31 0C-10 0 -10 100 31 100C72 100 72 0 29 1'], '1': ['M12 22L36 0', 'M36 0L36 100'], '2': ['M4 24C6 -8 62 -10 56 28C52 50 10 78 2 100L60 99'],
    '3': ['M5 10C25 -10 62 0 52 28C48 44 34 48 22 48C44 46 66 58 56 84C46 108 14 102 2 88'], '4': ['M44 100L44 0L0 68L60 68'], '6': ['M50 0C22 14 2 44 4 72C6 108 58 108 58 72C58 42 14 42 5 66'], '7': ['M2 0L60 0L24 100'],
    '?': ['M6 24C8 -8 62 -8 56 28C52 48 30 48 30 72', (30, 98)], '!': ['M31 0L31 68', (31, 96)], 'A': ['M0 100L31 0L62 100', 'M12 64L50 64'], 'E': ['M58 0L6 0L6 100L58 100', 'M6 48L46 48'],
    'V': ['M0 0L31 100L62 0'], 'K': ['M8 0L8 100', 'M56 0L8 56L60 100'], 'N': ['M4 100L4 0L58 100L58 0'], 'Z': ['M4 0L58 0L4 100L60 100'], 'R': ['M8 100L8 0C70 -6 70 52 8 50', 'M28 50L60 100'],
    'Q': ['M31 0C-10 0 -10 100 31 100C72 100 72 0 29 1', 'M36 72L62 108'], 'B': ['M8 0L8 100', 'M8 0C62 -4 62 48 8 48C74 46 74 104 8 100'], 'S': ['M56 16C44 -8 4 -4 6 24C8 50 58 46 56 76C54 106 10 106 2 82'],
    'M': ['M0 100L6 0L31 60L56 0L62 100'], 'x': ['M4 36L56 100', 'M56 36L4 100'], 'v': ['M4 36L30 100L56 36'], 't': ['M26 8L26 84C28 102 44 100 52 92', 'M6 36L50 36'],
    'e': ['M6 66L56 62C54 26 8 24 6 66C6 106 42 106 56 88'], 'n': ['M8 100L8 36', 'M8 58C18 28 52 26 52 60L52 100'], 'p': ['M10 34L10 136', 'M10 48C24 24 60 30 57 66C54 106 20 104 10 86'],
    'q': ['M52 34L52 136', 'M52 48C38 24 2 30 5 66C8 106 42 104 52 86'], 'r': ['M12 36L12 100', 'M12 60C20 38 34 34 48 40'], 'i': ['M31 38L31 100', (31, 12)], 'π': ['M0 42C20 30 40 44 64 34', 'M20 38L12 100', 'M44 38C42 70 42 102 58 97'],
    '=': ['M4 36L58 36', 'M4 64L58 64'], '+': ['M31 22L31 78', 'M4 50L58 50'], '-': ['M4 50L58 50'], '≠': ['M4 36L58 36', 'M4 64L58 64', 'M44 14L18 86'], '¬': ['M4 44L56 44L56 74'],
    '∀': ['M0 0L31 100L62 0', 'M13 40L49 40'], '∃': ['M6 0L56 0L56 100L4 100', 'M56 48L16 48'], '□': ['M4 14L58 14L58 86L4 86L4 12'], '◇': ['M31 4L60 50L31 96L2 50L32 3'], '⊢': ['M8 6L8 94', 'M8 50L58 50'],
    '∧': ['M4 88L31 14L58 88'], '∨': ['M4 14L31 88L58 14'], '→': ['M0 50L62 50', 'M42 30L62 50L42 70'], '✓': ['M4 56L24 88L60 8'], '×': ['M8 22L54 78', 'M54 22L8 78'],
}


def integre(f, etat, dt, n):                          # Runge-Kutta 4, pour les trajectoires
    t = [etat]; som = lambda a, b, h: tuple(x + h * y for x, y in zip(a, b))
    for _ in range(n):
        a = f(etat); b = f(som(etat, a, dt / 2)); c = f(som(etat, b, dt / 2)); d = f(som(etat, c, dt))
        etat = tuple(x + dt / 6 * (p + 2 * q + 2 * r + s) for x, p, q, r, s in zip(etat, a, b, c, d)); t.append(etat)
    return t


def svg(nom, attr=''):
    c = Croquis(nom); DESSINS[nom](c)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"{attr}><g fill="{ENCRE}">{c.corps()}</g></svg>'

from encre import *

# ---------------------------------------------------------------- page Maths
@dessin('maths/fondements')                           # deux ensembles et leur intersection
def _(c):
    c.rond(44, 60, 30, FORT); c.rond(76, 60, 30, FORT)
    for y in range(38, 84, 6):
        a, b = 76 - math.sqrt(900 - (y - 60) ** 2), 44 + math.sqrt(900 - (y - 60) ** 2)
        if b - a > 5: c.ligne(a + 1, y + 3, b - 1, y - 3, w=FIN)
    c.rect(6, 18, 108, 84)

@dessin('maths/arithmetique')                         # un boulier
def _(c):
    c.rect(12, 14, 96, 92, FORT)
    for k, (a, b) in enumerate(((3, 2), (1, 4), (4, 1), (2, 3))):
        y = 28 + 21 * k; B = [22 + 11 * i for i in range(a)] + [98 - 11 * i for i in range(b)]
        for x in B: c.arc(x, y, 4.6, 7); c.devant(ellipse=(x, y, 5, 8))
        c.ligne(12, y, 108, y, w=FIN)

@dessin('maths/algebre')                              # une équation est une balance
def _(c):
    c.poly(60, 74, 74, 102, 46, 102, w=FORT); c.ligne(10, 72, 110, 72, w=FORT)
    c.rect(18, 44, 26, 26); c.g(31, 56, 'x', 20)
    for x, y in ((80, 61), (94, 61), (87, 47)): c.rond(x, y, 7)
    c.g(60, 48, '=', 20); c.ligne(30, 103, 90, 103)

@dessin('maths/geometrie')                            # un compas qui trace
def _(c):
    c.rond(60, 14, 4); c.brise(57, 18, 34, 84, 32, 92, w=FORT); c.brise(63, 18, 84, 78, w=FORT); c.brise(60, 20, 38, 84, w=FIN); c.ligne(60, 10, 60, 4)
    c.poly(82, 76, 88, 74, 92, 88, 88, 92); c.arc(56, 38, 26, 6, a0=25, a1=140, w=FIN)
    c.arc(32, 92, 57, 15, a0=2, a1=75, w=MOYEN); c.tirets([(32 + 57 * math.cos(math.radians(a)), 92 + 15 * math.sin(math.radians(a))) for a in range(75, 180, 5)]); c.point(32, 93, 2.2)

@dessin('maths/proba')                                # deux dés
def _(c):
    c.boite(14, 52, 40, 40, 16, FORT)
    for x, y in ((24, 62), (34, 72), (44, 82)): c.point(x, y, 3.2)
    c.point(34, 46.5, 2.6); c.point(58, 56, 2.2); c.point(66, 74, 2.2)
    q = [(92, 14), (113, 36), (91, 58), (70, 35)]; c.poly(*[v for p in q for v in p], w=FORT)
    for x, y in ((91, 24), (102, 36), (91, 47), (81, 36)): c.point(x, y, 2.8)
    c.courbe('M58 20C62 12 70 8 78 10', FIN); c.courbe('M100 66C108 64 112 58 113 52', FIN)

@dessin('maths/stat')                                 # un histogramme et sa cloche
def _(c):
    c.ligne(8, 102, 112, 102, w=FORT)
    G = lambda x: 102 - 74 * math.exp(-((x - 60) / 24) ** 2)
    for k in range(7): x = 11 + 14 * k; h = 102 - G(x + 7) - (5, 2, 7, 3, 6, 3, 1)[k]; c.rect(x, 102 - max(4, h), 14, max(4, h))
    c.fn(G, 8, 112, FORT)

@dessin('maths/jeux')                                 # attaque et défense
def _(c):
    c.poly(20, 94, 98, 12, 108, 8, 104, 19, 26, 100); c.brise(13, 91, 30, 107, w=FORT); c.ligne(21, 99, 12, 108, w=3.4); c.point(10, 110, 3.4); c.ligne(24, 96, 99, 17, w=FIN)
    c.devant(20, 94, 98, 12, 108, 8, 104, 19, 26, 100); c.devant(12, 92, 22, 88, 32, 100, 28, 110)
    c.courbe('M28 34C42 34 52 30 62 22C72 30 82 34 96 34C98 70 84 92 62 106C40 92 26 70 28 34', FORT); c.courbe('M36 41C46 40 55 37 62 32C69 37 78 40 88 41C88 66 78 84 62 95C46 84 36 66 36 41', FIN); c.ligne(62, 33, 62, 94, w=FIN)

# ---------------------------------------------------------------- Théorie des jeux
@dessin('maths/jeux/attaque')                         # un bouclier et une flèche
def _(c):
    c.courbe('M38 26C50 26 60 23 70 15C80 23 90 26 102 26C104 60 92 84 70 98C48 84 36 60 38 26', FORT); c.courbe('M46 33C55 32 63 29 70 24C77 29 85 32 94 33C94 58 85 76 70 87C55 76 46 58 46 33', FIN)
    c.fleche(8, 108, 58, 58, FORT, 10); c.ligne(8, 108, 8, 98); c.ligne(8, 108, 18, 108); c.ligne(13, 103, 13, 93); c.ligne(13, 103, 23, 103)

@dessin('maths/jeux/equilibres')                      # quatre cases, quatre flèches, une bille dans un coin
def _(c):
    c.rect(14, 14, 92, 92, FORT); c.ligne(60, 14, 60, 106); c.ligne(14, 60, 106, 60)
    c.fleche(42, 32, 78, 32, MOYEN, 7); c.fleche(32, 42, 32, 78, MOYEN, 7); c.fleche(42, 88, 72, 88, MOYEN, 7); c.fleche(88, 42, 88, 72, MOYEN, 7); c.rond(88, 88, 9, FORT); c.point(88, 88, 3)

@dessin('maths/jeux/cooperation')                     # deux anneaux passés l'un dans l'autre
def _(c):
    c.arc(44, 60, 30, w=FORT, a0=-20, a1=318); c.arc(44, 60, 22, w=FORT, a0=-26, a1=312); c.arc(76, 60, 30, w=FORT, a0=160, a1=498); c.arc(76, 60, 22, w=FORT, a0=154, a1=492)
    for a in range(200, 260, 12): t = math.radians(a); c.ligne(44 + 23 * math.cos(t), 60 + 23 * math.sin(t), 44 + 29 * math.cos(t), 60 + 29 * math.sin(t), w=FIN)

@dessin('maths/jeux/evolution')                       # un faucon au-dessus d'une colombe
def _(c):
    c.courbe('M60 30C74 12 92 12 112 24C96 24 86 32 72 44L66 58L60 52L54 58L48 44C34 32 24 24 8 24C28 12 46 12 60 30', FORT); c.courbe('M60 30L60 24', FORT)
    for k in (-1, 1): c.ligne(60 + k * 22, 24, 60 + k * 16, 36, w=FIN); c.ligne(60 + k * 32, 20, 60 + k * 26, 30, w=FIN)
    c.courbe('M22 92C32 90 38 84 46 84C52 76 66 74 74 82C82 82 92 78 102 70C98 86 84 98 66 100C48 102 34 98 22 92', FORT); c.courbe('M54 88C60 96 72 96 78 88', FIN); c.point(36, 89, 1.6)

@dessin('maths/jeux/culture')                         # un harpon barbelé et ses copies, de moins en moins fidèles
def _(c):
    for k, n in enumerate((5, 3, 1)):
        x = 26 + 34 * k; c.ligne(x, 108, x, 22, w=FORT); c.poly(x - 5, 24, x, 10, x + 5, 24)
        for i in range(n): y = 34 + 11 * i; c.ligne(x, y, x + 9, y + 9); c.ligne(x, y, x - 9, y + 9)
        if k < 2: c.fleche(x + 11, 98, x + 25, 98, FIN, 5)

# ---------------------------------------------------------------- Algèbre
@dessin('maths/algebre/equations')                    # une parabole et ses racines
def _(c):
    c.axes(26, 74, 112, 10); c.ligne(26, 74, 26, 108); c.fn(lambda x: 104 - .076 * (x - 68) ** 2, 34, 102, FORT)
    r = math.sqrt(30 / .076)
    for x in (68 - r, 68 + r): c.point(x, 74, 3.4); c.rond(x, 74, 7, FIN)
    c.tirets([(68, 74), (68, 104)])

@dessin('maths/algebre/lineaire')                     # une matrice qui déforme un quadrillage
def _(c):
    c.brise(18, 10, 10, 10, 10, 48, 18, 48, w=FORT); c.brise(44, 10, 52, 10, 52, 48, 44, 48, w=FORT)
    for x, y, t in ((22, 21, '1'), (40, 21, '1'), (22, 38, '0'), (40, 38, '1')): c.g(x, y, t, 12)
    P = lambda u, v: (18 + 17 * u + 13 * v, 108 - 16 * v)
    for k in range(4): c.trait([P(k, 0), P(k, 3)], FIN); c.trait([P(0, k), P(3, k)], FIN)
    c.f([P(0, 0), P(2, 0)], FORT, 7); c.f([P(0, 0), P(0, 2)], FORT, 7)
    c.rect(68, 14, 40, 34, FIN); c.ligne(81, 14, 81, 48, w=FIN); c.ligne(95, 14, 95, 48, w=FIN); c.ligne(68, 25, 108, 25, w=FIN); c.ligne(68, 37, 108, 37, w=FIN); c.courbef('M104 54C108 66 104 76 98 84', MOYEN, 6)

@dessin('maths/algebre/groupes')                      # les rotations d'un cube
def _(c):
    c.boite(28, 46, 42, 42, 22, FORT); c.tirets([(28, 88), (50, 72.6), (92, 72.6)]); c.tirets([(50, 72.6), (50, 32)])
    c.ligne(60, 6, 60, 36); c.tirets([(60, 40), (60, 80)]); c.ligne(60, 90, 60, 112)
    c.f([(60 + 20 * math.cos(math.radians(a)), 16 + 6 * math.sin(math.radians(a))) for a in range(-60, 230, 8)], MOYEN, 7)

@dessin('maths/algebre/graphes')                      # les sept ponts de Königsberg
def _(c):
    S = {'n': (30, 18), 's': (30, 102), 'k': (30, 60), 'e': (100, 60)}
    for p in S.values(): c.rond(*p, 8, FORT); c.devant(disque=(*p, 9))
    for d in ('M30 18C12 30 12 48 30 60', 'M30 18C48 30 48 48 30 60', 'M30 60C12 72 12 90 30 102', 'M30 60C48 72 48 90 30 102', 'M30 60L100 60', 'M30 18C64 16 90 30 100 60', 'M30 102C64 104 90 90 100 60'): c.trait(chemin(d), MOYEN)

@dessin('maths/algebre/fft')                          # un signal, et ce qu'il contient
def _(c):
    c.fn(lambda x: 30 - 12 * math.sin((x - 8) / 5.5) - 7 * math.sin((x - 8) / 1.9), 8, 112, MOYEN, 200)
    c.fleche(60, 54, 60, 68, FORT, 7); c.fleche(10, 108, 112, 108)
    for x, h in ((30, 30), (66, 18)): c.ligne(x, 108, x, 108 - h, w=3.4); c.point(x, 108 - h, 3)
    for x in range(20, 104, 9): c.ligne(x, 108, x, 105, w=FIN)

@dessin('maths/algebre/green')                        # une corde, un poids, et la tente qui lui répond
def _(c):
    c.ligne(12, 12, 12, 108, w=FORT); c.ligne(108, 12, 108, 108, w=FORT); c.hachures(4, 108, 22, 108, -5, 5); c.hachures(100, 108, 118, 108, -5, 5)
    c.tirets([(14, 24), (106, 24)]); c.tirets([(13, 24), (76, 46), (107, 24)]); c.brise(13, 24, 44, 66, 107, 24, w=FORT)
    c.ligne(44, 67, 44, 77); c.rect(33, 78, 22, 20, FORT); c.hachures(35, 98, 55, 98, 5, -6); c.fleche(76, 62, 76, 49, FIN, 5); c.point(44, 66, 2.6)

# ---------------------------------------------------------------- Arithmétique
@dessin('maths/arithmetique/numeration')              # une entaille par unité, puis des positions
def _(c):
    for g in (0, 1):
        for k in range(4): c.ligne(16 + 52 * g + 9 * k, 16, 15 + 52 * g + 9 * k, 48, w=FORT)
        c.ligne(9 + 52 * g, 42, 51 + 52 * g, 22, w=FORT)
    c.fleche(60, 56, 60, 70, t=6)
    for i, d in enumerate('101'): c.rect(33 + 18 * i, 78, 18, 26); c.g(42 + 18 * i, 91, d, 15)

@dessin('maths/arithmetique/nombresapart')            # la spirale d'or
def _(c):
    x, y, l = 8, 28, 104; f = 2 / (1 + math.sqrt(5)); h = l * f; c.rect(x, y, l, h, MOYEN)
    q = [(x, y, x + l, y + h)]; X0, Y0, X1, Y1 = q[0]
    for k in range(6):
        s = min(X1 - X0, Y1 - Y0)
        if k % 4 == 0: ce, a = (X0 + s, Y1), 180; X0 += s; seg = (X0, Y0, X0, Y1)
        elif k % 4 == 1: ce, a = (X0, Y0 + s), 270; Y0 += s; seg = (X0, Y0, X1, Y0)
        elif k % 4 == 2: ce, a = (X1 - s, Y0), 0; X1 -= s; seg = (X1, Y0, X1, Y1)
        else: ce, a = (X1, Y1 - s), 90; Y1 -= s; seg = (X0, Y1, X1, Y1)
        if s > 5: c.ligne(*seg, w=FIN)
        c.arc(*ce, s, a0=a, a1=a + 90, w=FORT)

@dessin('maths/arithmetique/exponentielle')           # une courbe égale à sa pente
def _(c):
    c.axes(22, 100, 112, 10); E = lambda x: 100 - 12 * math.exp((x - 22) / 34); c.fn(E, 8, 92, FORT)
    x = 74; m = -(100 - E(x)) / 34; c.ligne(x - 30, E(x) - 30 * m, x + 20, E(x) + 20 * m, w=FIN); c.point(x, E(x), 3); c.g(46, 38, 'e', 34)

@dessin('maths/arithmetique/pythagore')               # la corde à treize nœuds
def _(c):
    A, B, C = (20, 100), (20, 34), (108, 100); c.poly(*A, *B, *C, w=FORT); c.brise(20, 89, 31, 89, 31, 100, w=FIN)
    for (p, q, n) in ((A, B, 3), (A, C, 4), (B, C, 5)):
        for k in range(n + 1): c.point(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n, 3.6)

@dessin('maths/arithmetique/riemann')                 # des zéros alignés
def _(c):
    c.fleche(8, 96, 114, 96, FIN); c.fleche(34, 112, 34, 8, FIN); c.tirets([(90, 112), (90, 12)]); c.ligne(62, 112, 62, 10, w=FORT)
    for y in (84, 66, 55, 41, 31, 20): c.devant(disque=(62, y, 4.4))
    for y in (84, 66, 55, 41, 31, 20): c.nu(); c.rond(62, y, 4.4, FORT)
    c.hachures(36, 106, 88, 106, 5, -5)

# ---------------------------------------------------------------- Nombres complexes
@dessin('maths/complexes')                            # multiplier par i : un quart de tour
def _(c):
    c.fleche(8, 84, 114, 84, FIN); c.fleche(50, 114, 50, 6, FIN); c.f([(50, 84), (98, 58)], FORT, 9); c.f([(50, 84), (24, 36)], FORT, 9)
    c.f([(50 + 34 * math.cos(math.radians(a)), 84 - 34 * math.sin(math.radians(a))) for a in range(32, 112, 4)], MOYEN, 7); c.g(88, 30, '×', 15); c.g(102, 29, 'i', 22)

@dessin('maths/complexes/contours')                   # une boucle autour d'un clou, un autre dehors
def _(c):
    c.ligne(8, 90, 112, 90, w=FIN); c.f(chemin('M18 90L74 90'), FORT, 9); c.trait(chemin('M70 90L104 90'), FORT); c.trait([(61 + 43 * math.cos(math.radians(a)), 90 - 66 * math.sin(math.radians(a))) for a in range(0, 181, 5)], FORT)
    c.pointe([(61 + 43 * math.cos(math.radians(a)), 90 - 66 * math.sin(math.radians(a))) for a in range(20, 60, 5)], 9); c.point(61, 58, 3.2); c.point(61, 109, 3.2)
    for r in (10, 17): c.arc(61, 58, r, a0=200, a1=340 if r == 10 else 320, w=FIN)

@dessin('maths/complexes/racines')                    # les racines des polynômes à coefficients 1 ou -1
def _(c):
    c.ligne(6, 60, 114, 60, w=.8); c.ligne(60, 6, 60, 114, w=.8); vus = set()
    for m in range(64):
        co = [1] + [1 if m >> k & 1 else -1 for k in range(6)]; z = [(.4 + .9j) ** k for k in range(6)]
        for _ in range(90):
            for i in range(6):
                p = 0; d = 1
                for q in co: p = p * z[i] + q
                for j in range(6):
                    if j != i: d *= z[i] - z[j]
                z[i] -= p / d
        for w in z:
            k = (round(w.real, 2), round(w.imag, 2))
            if k not in vus: vus.add(k); c.point(60 + 29 * w.real, 60 - 29 * w.imag, 1.25)

@dessin('maths/complexes/mandelbrot')                 # la cardioïde et ses bulbes
def _(c):
    k, X, Y = 40, 84, 60; P = lambda x, y: (X + k * x, Y - k * y); car = lambda t: P(.5 * math.cos(t) - .25 * math.cos(2 * t), .5 * math.sin(t) - .25 * math.sin(2 * t))
    c.trait([car(math.radians(a)) for a in range(0, 361, 5)], FORT); B = [(-1, 0, .25), (-.123, .745, .095), (-.123, -.745, .095), (-1.31, 0, .06), (.28, .53, .045), (.28, -.53, .045), (-.5, .56, .04), (-.5, -.56, .04)]
    for x, y, r in B: c.rond(*P(x, y), max(2.2, k * r), FORT if r > .09 else MOYEN)
    c.ligne(*P(-1.37, 0), *P(-1.95, 0), w=MOYEN)
    for s in (1, -1): x, y = P(-.123, .84 * s); c.trait([(x, y), (x + 1, y - 7 * s), (x - 3, y - 13 * s)], FIN); c.trait([(x + 1, y - 7 * s), (x + 6, y - 11 * s)], FIN)
    for t in range(25, 180, 18):
        a, b = car(math.radians(t)), car(math.radians(-t)); c.ligne(a[0], a[1] + 3, b[0], b[1] - 3, w=FIN)

@dessin('maths/complexes/plan')                       # les racines de l'unité
def _(c):
    c.fleche(8, 62, 114, 62, FIN); c.fleche(60, 114, 60, 6, FIN); c.rond(60, 62, 38)
    R = [(60 + 38 * math.cos(math.radians(72 * k)), 62 - 38 * math.sin(math.radians(72 * k))) for k in range(5)]
    for k, p in enumerate(R): c.point(*p, 3.4); c.tirets([p, R[(k + 1) % 5]])
    c.f([(60, 62), R[1]], FORT, 7); c.arc(60, 62, 13, a0=-72, a1=0, w=FIN)

# ---------------------------------------------------------------- Fondements
@dessin('maths/fondements/boole')                     # une porte ET, une porte NON
def _(c):
    c.trait(chemin('M34 24L34 62'), FORT); c.courbe('M34 24L50 24C76 24 76 62 50 62L34 62', FORT); c.ligne(12, 34, 33, 34); c.ligne(12, 52, 33, 52); c.brise(70, 43, 92, 43, 92, 60)
    c.poly(80, 62, 104, 62, 92, 84, w=FORT); c.rond(92, 88, 3.6); c.brise(92, 92, 92, 104, 101, 104)
    c.g(7, 34, '1', 11); c.g(7, 52, '1', 11); c.g(110, 104, '0', 11)

@dessin('maths/fondements/ensembles')                 # des ensembles de nombres emboîtés
def _(c):
    for k, (r, t) in enumerate(((14, 'N'), (27, 'Z'), (40, 'Q'), (53, 'R'))):
        c.arc(8 + r, 62, r, r * .92, a0=200, a1=570, w=FORT if k == 0 else MOYEN); c.g(20 if k == 0 else 2 * r + 1, 62, t, 14)

@dessin('maths/fondements/infinis')                   # compter les fractions, en zigzag
def _(c):
    P = lambda i, j: (22 + 20 * i, 22 + 20 * j)
    for i in range(5):
        for j in range(5):
            if i + j < 6: c.point(*P(i, j), 2.6)
    T = [(0, 0), (1, 0), (0, 1), (0, 2), (1, 1), (2, 0), (3, 0), (2, 1), (1, 2), (0, 3), (0, 4), (1, 3), (2, 2), (3, 1), (4, 0)]
    for a, b in zip(T, T[1:]): p, q = P(*a), P(*b); d = math.dist(p, q); u = ((q[0] - p[0]) / d, (q[1] - p[1]) / d); c.f([(p[0] + 4 * u[0], p[1] + 4 * u[1]), (q[0] - 4 * u[0], q[1] - 4 * u[1])], MOYEN, 4)
    c.trait([(90 + 17 * math.sin(t / 10), 94 + 8 * math.sin(t / 5)) for t in range(0, 64)], FORT, .3)

# ---------------------------------------------------------------- Géométrie
@dessin('maths/geometrie/geo1')                       # Pythagore et ses trois carrés
def _(c):
    A, B, C = (44, 74), (44, 44), (84, 74); c.poly(*A, *B, *C, w=FORT)
    c.poly(44, 74, 84, 74, 84, 114, 44, 114); c.poly(44, 74, 44, 44, 14, 44, 14, 74); c.poly(*B, *C, 114, 34, 74, 4); c.brise(44, 68, 50, 68, 50, 74, w=FIN)
    c.hachures(46, 114, 82, 114, 10, -12, 9); c.hachures(16, 74, 42, 74, 9, -11, 9)

@dessin('maths/geometrie/geo2')                       # l'angle inscrit et l'angle au centre
def _(c):
    c.rond(60, 60, 46, FORT); p = lambda a: (60 + 46 * math.cos(math.radians(a)), 60 + 46 * math.sin(math.radians(a)))
    A, B, M = p(35), p(145), p(-105); c.trait([M, A]); c.trait([M, B]); c.trait([(60, 60), A], FIN); c.trait([(60, 60), B], FIN)
    for q in (A, B, M, (60, 60)): c.point(*q, 3)
    c.arc(*M, 16, a0=48, a1=104, w=FIN); c.arc(60, 60, 12, a0=35, a1=145, w=FIN); c.arc(60, 60, 15, a0=35, a1=145, w=FIN)

@dessin('maths/geometrie/geo3')                       # la sphère dans son cylindre
def _(c):
    c.cylindre(60, 20, 38, 9, 78, FORT); c.rond(60, 59, 37); c.arc(60, 59, 37, 9, a0=0, a1=180, w=FIN)
    c.tirets([(60 + 37 * math.cos(math.radians(a)), 59 + 9 * math.sin(math.radians(a))) for a in range(180, 361, 6)]); c.tirets([(60 + 38 * math.cos(math.radians(a)), 98 + 9 * math.sin(math.radians(a))) for a in range(180, 361, 6)])
    c.ligne(60, 59, 96, 59, w=FIN); c.point(60, 59, 2.4)

@dessin('maths/geometrie/geo4')                       # un cube de dimension quatre
def _(c):
    def cube(x, y, l, p): return [(x + i * l + k * p, y + j * l - k * p * .6) for i, j, k in ((0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0), (0, 0, 1), (1, 0, 1), (1, 1, 1), (0, 1, 1))]
    A, B = cube(10, 32, 74, 28), cube(41, 53, 28, 11); E = [(0, 1), (1, 2), (2, 3), (3, 0), (4, 5), (5, 6), (6, 7), (7, 4), (0, 4), (1, 5), (2, 6), (3, 7)]
    for a, b in E: c.trait([A[a], A[b]], FORT if 7 not in (a, b) else FIN); c.trait([B[a], B[b]], MOYEN)
    for a, b in zip(A, B): c.trait([a, b], FIN); c.point(*b, 2)

@dessin('maths/geometrie/geo5')                       # quatre poursuivants dans un carré
def _(c):
    P = [(12., 12.), (108., 12.), (108., 108.), (12., 108.)]; T = [[p] for p in P]; n = 0
    c.poly(*[v for p in P for v in p], w=FIN)
    while math.dist(P[0], P[1]) > 4:
        N = [(P[i][0] + .8 * (P[(i + 1) % 4][0] - P[i][0]) / math.dist(P[i], P[(i + 1) % 4]), P[i][1] + .8 * (P[(i + 1) % 4][1] - P[i][1]) / math.dist(P[i], P[(i + 1) % 4])) for i in range(4)]; P = N; n += 1
        for i in range(4): T[i].append(P[i])
        if n in (30, 60, 84): c.poly(*[v for p in P for v in p], w=.8)
    for t in T: c.trait(t, FORT); c.point(*t[0], 3.6); c.pointe(t[:44], 7)

@dessin('maths/geometrie/simplexes')                  # un tétraèdre et la flèche du temps
def _(c):
    A, B, C, D = (18, 74), (62, 94), (92, 66), (52, 12); c.poly(*A, *B, *D, w=FORT); c.brise(*B, *C, *D, w=FORT); c.tirets([A, C], MOYEN)
    for p in (A, B, C, D): c.point(*p, 3.2)
    c.hachures(66, 90, 88, 69, -9, -18, 6); c.fleche(12, 108, 108, 108, MOYEN, 8)

@dessin('maths/geometrie/projective')                 # des rails qui se rejoignent à l'horizon
def _(c):
    c.ligne(6, 40, 114, 40); c.ligne(14, 110, 59, 41, w=FORT); c.ligne(106, 110, 61, 41, w=FORT)
    for y in (46, 51, 58, 68, 82, 100): k = (y - 40) / 70; c.ligne(60 - 60 * k, y, 60 + 60 * k, y, w=1 + 1.8 * k)
    c.point(60, 40, 2.8); c.arc(60, 40, 14, a0=180, a1=360); [c.ligne(60 + 19 * math.cos(t), 40 + 19 * math.sin(t), 60 + 27 * math.cos(t), 40 + 27 * math.sin(t), w=FIN) for t in (-2.7, -2.1, -1.57, -1.04, -.44)]

@dessin('maths/geometrie/formes')                     # une flèche traverse des feuillets : on les compte
def _(c):
    for k in range(5): x = 22 + 17 * k; c.poly(x, 34, x + 12, 18, x + 12, 82, x, 98, w=MOYEN if k % 4 == 0 else FIN)
    c.fleche(8, 88, 112, 32, FORT, 10); c.point(8, 88, 3)
    for k in range(5): x = 28 + 17 * k; c.point(x, 88 - (x - 8) * 56 / 104, 2.4)

# ---------------------------------------------------------------- Probabilités
@dessin('maths/proba/lois')                           # la planche de Galton
def _(c):
    for i in range(5):
        for j in range(i + 1): c.point(60 + 16 * (j - i / 2), 24 + 11 * i, 2.4)
    c.rond(60, 10, 4.6); c.ligne(12, 110, 108, 110, w=FORT)
    for k in range(7): c.ligne(12 + 16 * k, 78, 12 + 16 * k, 110)
    for k, n in enumerate((0, 1, 3, 4, 2, 1)):
        for m in range(n): c.rond(20 + 16 * k, 105 - 8.4 * m, 3.6)
    c.tirets([(60, 16), (53, 28), (60, 40), (67, 51), (60, 62), (52, 74)])

@dessin('maths/proba/markov')                         # un jeton saute d'état en état
def _(c):
    M = ((26, 66), (94, 66), (60, 20))
    for p in M: c.rond(*p, 14, FORT)
    c.courbef('M40 60C52 52 68 52 80 59'); c.courbef('M80 74C68 82 52 82 40 74'); c.fleche(86, 52, 71, 33); c.fleche(49, 32, 34, 52)
    c.courbef('M18 80C2 104 48 110 34 82', FIN); c.point(26, 66, 5); c.courbef('M102 80C118 104 72 110 86 82', FIN)

@dessin('maths/proba/curiosites')                     # le problème des anniversaires
def _(c):
    c.cylindre(60, 62, 42, 11, 34, FORT); c.arc(60, 78, 42, 11, a0=0, a1=180, w=FIN); c.ligne(8, 108, 112, 108); c.trait([(18 + 84 * k / 60, 66 + 9.5 * math.sin(math.pi * k / 60) + 3 * abs(math.sin(k / 3.2))) for k in range(61)], FIN)
    for x, y in ((40, 58), (60, 62), (80, 58)): c.rect(x - 2.5, y - 24, 5, 23); c.courbe(f'M{x} {y-28}C{x-6} {y-34} {x-1} {y-38} {x} {y-44}C{x+2} {y-38} {x+6} {y-34} {x} {y-28}')

@dessin('maths/proba/simplexes_proba')                # une suite qui monte, puis se rompt
def _(c):
    c.axes(14, 98, 112, 12); P = [(26, 86), (44, 68), (62, 46), (80, 24), (98, 72)]
    c.trait(P[:4], FORT); c.tirets(P[3:], MOYEN)
    for x, y in P: c.point(x, y, 3.6); c.tirets([(x, y + 4), (x, 98)])
    c.rond(98, 72, 8); c.g(36, 28, 'e', 26, 2.6)

# ---------------------------------------------------------------- Statistiques
@dessin('maths/stat/moyennes')                        # la moyenne est le point d'équilibre
def _(c):
    c.poly(66, 74, 80, 100, 52, 100, w=FORT); c.ligne(8, 73, 112, 73, w=FORT); c.ligne(36, 101, 96, 101); c.hachures(38, 101, 96, 101)
    for x, y in ((18, 65), (52, 65), (82, 65), (98, 65), (90, 51)): c.rond(x, y, 7)
    c.tirets([(66, 70), (66, 28)]); c.fleche(66, 14, 66, 28, FORT, 7)

@dessin('maths/stat/montecarlo')                      # des points au hasard pour mesurer une aire
def _(c):
    c.rect(14, 14, 92, 92, FORT); c.arc(14, 106, 92, a0=-90, a1=0, w=FORT); h = random.Random(5); P = []
    while len(P) < 34:
        p = (h.uniform(20, 100), h.uniform(20, 100))
        if all(math.dist(p, q) > 10 for q in P) and abs(math.dist(p, (14, 106)) - 92) > 5: P.append(p)
    for p in P:
        if math.dist(p, (14, 106)) < 92: c.point(*p, 2.4)
        else: c.rond(*p, 2.6, FIN)

@dessin('maths/stat/simpson')                         # chaque groupe monte, l'ensemble descend
def _(c):
    c.axes(12, 106, 114, 10); h = random.Random(3)
    for x0, y0, f in ((22, 50, 1), (64, 86, 0)):
        for k in range(6): x, y = x0 + 6.5 * k, y0 - 4.6 * k + h.uniform(-6, 6); c.point(x, y, 2.6) if f else c.rond(x, y, 3)
        c.trait([(x0 - 3, y0 + 2), (x0 + 38, y0 - 27)], FORT)
    c.tirets([(18, 24), (110, 84)], MOYEN, 6, 4); c.pointe([(18, 24), (110, 84)], 7)

@dessin('maths/stat/testhyp')                         # la queue de la cloche et son seuil
def _(c):
    G = lambda x: 94 - 72 * math.exp(-((x - 50) / 21) ** 2); c.ligne(6, 95, 114, 95, w=FORT); c.fn(G, 6, 114, FORT)
    c.ligne(68, 95, 68, 26); c.poly(68, 26, 88, 33, 68, 40)
    for x in range(69, 96, 4): c.ligne(x, 94, x + 3, G(x + 3) + 1, w=FIN)
    c.fleche(97, 64, 80, 84, FIN, 5); c.g(102, 56, 'p', 15)

@dessin('maths/stat/acp')                             # un nuage de points et ses axes principaux
def _(c):
    h = random.Random(8); t = math.radians(-33); u, v = (math.cos(t), math.sin(t)), (-math.sin(t), math.cos(t)); n = 0
    while n < 30:
        a, b = h.gauss(0, 21), h.gauss(0, 7.5)
        if (a / 46) ** 2 + (b / 18) ** 2 < .85: c.point(60 + a * u[0] + b * v[0], 60 + a * u[1] + b * v[1], 1.9); n += 1
    c.arc(60, 60, 47, 19, rot=-33, w=FIN)
    c.f([(60 - 52 * u[0], 60 - 52 * u[1]), (60 + 56 * u[0], 60 + 56 * u[1])], FORT, 8); c.f([(60 + 28 * v[0], 60 + 28 * v[1]), (60 - 30 * v[0], 60 - 30 * v[1])], MOYEN, 7)

@dessin('maths/stat/bayes')                           # Monty Hall : trois portes
def _(c):
    c.ligne(4, 104, 116, 104, w=FORT)
    for k in (0, 2): x = 10 + 36 * k; c.rect(x, 26, 28, 78, FORT); c.point(x + 22, 68, 2.2); c.g(x + 14, 48, '?', 22)
    c.rect(46, 26, 28, 78, FORT); c.poly(46, 26, 36.5 + 3, 32, 39.5, 112, 46, 104)
    c.courbe('M53 72C54 84 56 96 60 97C64 96 66 84 67 72C62 68 58 68 53 72'); c.courbe('M55 69C54 60 52 56 49 54', MOYEN); c.courbe('M65 69C66 60 68 56 71 54', MOYEN)
    c.ligne(53, 74, 48, 78); c.ligne(67, 74, 72, 78); c.point(57, 77, 1.5); c.point(63, 77, 1.5); c.courbe('M58 98C59 102 60 103 61 98', FIN); c.ligne(58, 91, 62, 91, w=FIN)
    c.g(60, 14, '!', 13)

@dessin('maths/stat/ecarttype')                       # des impacts autour d'une cible
def _(c):
    for r, w in ((44, FORT), (29, MOYEN), (14, MOYEN)): c.rond(60, 60, r, w)
    c.ligne(60, 8, 60, 24, w=FIN); c.ligne(60, 96, 60, 112, w=FIN); c.ligne(8, 60, 24, 60, w=FIN); c.ligne(96, 60, 112, 60, w=FIN)
    P = ((74, 42), (84, 52), (70, 56), (80, 68), (66, 38))
    for x, y in P: c.ligne(x - 3.4, y - 3.4, x + 3.4, y + 3.4, w=FORT); c.ligne(x + 3.4, y - 3.4, x - 3.4, y + 3.4, w=FORT)
    c.point(60, 60, 2.2)

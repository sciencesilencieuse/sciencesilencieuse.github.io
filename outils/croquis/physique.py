from encre import *
cos, sin, pi, rad = math.cos, math.sin, math.pi, math.radians

def anneau(x, y, rx, ry, a, b, pas=6): return [(x + rx * cos(rad(t)), y + ry * sin(rad(t))) for t in range(a, b + (1 if b > a else -1), pas if b > a else -pas)]

# ---------------------------------------------------------------- page Physique
@dessin('physique/meca')                              # le berceau de Newton
def _(c):
    c.ligne(12, 16, 108, 16, w=FORT); c.hachures(14, 16, 108, 16, 5, -6)
    for x in (48, 62, 76, 90): c.ligne(x, 16, x, 82, w=FIN); c.bille(x, 89, 7)
    c.ligne(34, 16, 12, 72, w=FIN); c.bille(9.5, 78.5, 7); c.courbef('M18 92C24 97 30 98 36 97', FIN, 5); c.ligne(20, 107, 104, 107, w=FIN)

@dessin('physique/electromag')                        # une pile, une bobine, son champ
def _(c):
    for k in range(6): c.arc(34 + 10 * k, 50, 5.5, 17, a0=-100, a1=205, w=MOYEN)
    c.brise(28, 64, 28, 96, 50, 96); c.brise(90, 64, 90, 96, 60, 96); c.ligne(50, 88, 50, 104, w=MOYEN); c.ligne(58, 91, 58, 101, w=3); c.ligne(58, 96, 62, 96)
    c.courbef('M94 46C122 34 106 10 60 10C14 10 -2 34 22 46', MOYEN, 7); c.courbef('M94 50C116 50 116 50 114 50', FIN, 5); c.courbe('M92 40C100 28 84 20 60 20C36 20 20 28 26 40', FIN)

@dessin('physique/optique')                           # un prisme
def _(c):
    c.poly(58, 18, 92, 84, 24, 84, w=FORT); c.f([(4, 74), (41, 53)], MOYEN, 7); c.ligne(41, 53, 72, 47, w=FIN); c.ligne(41, 53, 76, 55, w=FIN)
    for k in range(5): c.ligne(72.5 + 1.2 * k, 46 + 2.4 * k, 114, 48 + 12 * k, w=MOYEN if k % 2 == 0 else FIN)
    c.ligne(16, 85, 100, 85, w=FIN)

@dessin('physique/relatres')                          # une fusée et une horloge
def _(c):
    R = lambda x, y: (46 + (x * .8 + y * .6), 62 + (-x * .6 + y * .8) * 1)
    t = lambda d, w=FORT: c.trait([R(*p) for p in chemin(d)], w)
    t('M48 0C36 -13 14 -14 -22 -11L-22 11C14 14 36 13 48 0'); t('M24 -13C20 -5 20 5 24 13', FIN); c.rond(*R(8, 0), 5.5)
    t('M-6 -12C-14 -24 -26 -24 -32 -20L-22 -11', MOYEN); t('M-6 12C-14 24 -26 24 -32 20L-22 11', MOYEN); t('M-23 -7C-34 -8 -36 -2 -46 0C-36 2 -34 8 -23 7', MOYEN); t('M-23 0L-34 0', FIN)
    c.horloge(96, 86, 16, 60, 0); c.tirets([(58, 104), (76, 96)])
    for x, y in ((18, 22), (34, 12), (108, 48)): c.ligne(x - 3, y, x + 3, y, w=FIN); c.ligne(x, y - 3, x, y + 3, w=FIN)

@dessin('physique/relatge')                           # une masse creuse la toile de l'espace-temps
def _(c):
    c.bille(60, 56, 14, FORT); c.devant(disque=(60, 56, 15))
    def P(u, v):
        x, y = u * 1.0, v * 1.0; r = math.hypot(x, y); return 60 + 48 * (x + .32 * y), 60 + 24 * y + 40 / (1 + 7 * r * r) - 8
    n = [k / 40 - 1 for k in range(81)]
    for k in range(-3, 4): c.trait([P(k / 3 * .86, t) for t in n], FORT if abs(k) == 3 else FIN); c.trait([P(t * .86, k / 3) for t in n], FORT if abs(k) == 3 else FIN)

@dessin('physique/quantique')                         # le chat dans sa boîte
def _(c):
    c.courbe('M42 58C40 48 40 42 42 34L38 18L51 27C57 25 63 25 69 27L82 18L78 34C80 42 80 48 78 58', FORT)
    c.point(52, 42, 2.4); c.ligne(65, 39, 71, 45); c.ligne(71, 39, 65, 45); c.courbe('M57 50C59 53 61 53 63 50', FIN)
    for s in (-1, 1): c.ligne(60 + 13 * s, 48, 60 + 27 * s, 45, w=FIN); c.ligne(60 + 13 * s, 51, 60 + 27 * s, 53, w=FIN)
    c.rect(24, 60, 72, 48, FORT); c.brise(24, 60, 6, 46, 20, 40, 36, 58); c.brise(96, 60, 114, 46, 100, 40, 84, 58); c.g(60, 84, '?', 26)

@dessin('physique/tqc')                               # un électron, un photon, une paire du vide
def _(c):
    c.trait([(10, 104), (34, 72)], FORT); c.pointe([(10, 104), (24, 85)], 7); c.trait([(34, 72), (10, 40)], FORT); c.pointe([(34, 72), (20, 53)], 7)
    c.onde(34, 72, 52, 66, 1.5, 4); c.rond(66, 60, 14, FORT); c.pointe([(60, 46.5), (69, 46)], 6); c.pointe([(72, 73.5), (63, 74)], 6); c.onde(80, 55, 98, 49, 1.5, 4)
    c.trait([(98, 49), (112, 82)], FORT); c.pointe([(112, 82), (104, 63)], 7); c.trait([(98, 49), (114, 14)], FORT); c.pointe([(98, 49), (107.5, 28)], 7)
    for p in ((34, 72), (52, 66), (80, 55), (98, 49)): c.point(*p, 2.8)

@dessin('physique/phistat')                           # un thermomètre dans un gaz
def _(c):
    c.rect(8, 36, 70, 70, FORT)
    for x, y, a in ((22, 52, 40), (46, 50, -60), (64, 66, 160), (28, 78, -20), (50, 86, 70), (66, 92, -130), (20, 95, 10), (44, 68, 200)): c.point(x, y, 3); c.fleche(x + 4 * cos(rad(a)), y + 4 * sin(rad(a)), x + 12 * cos(rad(a)), y + 12 * sin(rad(a)), FIN, 4)
    c.arc(98, 18, 6, a0=180, a1=360, w=FORT); c.ligne(92, 18, 92, 82, w=FORT); c.ligne(104, 18, 104, 82, w=FORT); c.arc(98, 92, 11.5, a0=-55, a1=236, w=FORT); c.point(98, 92, 6.5); c.ligne(98, 88, 98, 44, w=3.6)
    for y in range(26, 80, 9): c.ligne(104, y, 109, y, w=FIN)

@dessin('physique/chaos')                             # l'attracteur de Lorenz
def _(c):
    T = integre(lambda e: (10 * (e[1] - e[0]), e[0] * (28 - e[2]) - e[1], e[0] * e[1] - 8 / 3 * e[2]), (2., 4., 18.), .01, 1350)
    c.trait([(60 + 2.75 * x, 118 - 2.4 * z) for x, y, z in T[80:]], 1.25, .15); c.point(60 + 2.75 * T[-1][0], 118 - 2.4 * T[-1][2], 3)

@dessin('physique/fluides')                           # une allée de tourbillons derrière un cylindre
def _(c):
    c.rond(24, 60, 11, FORT); c.hachures(19, 66, 27, 51, 6, 3, 5); c.devant(disque=(24, 60, 12))
    for d in ('M4 36C22 32 40 34 58 30C78 26 94 28 114 24', 'M4 84C22 88 40 86 58 90C78 94 94 92 114 96'): c.trait(chemin(d), FIN)
    c.fleche(2, 60, 11, 60, FIN, 4)
    for k, (x, s) in enumerate(((48, -1), (66, 1), (84, -1), (103, 1))):
        r = 6 + k; c.trait([(x + (1.2 + a / 560 * r) * cos(rad(a * -s)), 60 + s * 12 + (1.2 + a / 560 * r) * .85 * sin(rad(a * -s))) for a in range(0, 600, 12)], MOYEN, .25)

@dessin('physique/jeux')                              # une toupie qui penche
def _(c):
    R = lambda x, y: (60 + x * cos(.3) - y * sin(.3), 98 + x * sin(.3) + y * cos(.3)); t = lambda d, w=FORT: c.trait([R(*p) for p in chemin(d)], w)
    t('M0 0C-6 -14 -36 -22 -36 -40C-36 -52 36 -52 36 -40C36 -22 6 -14 0 0'); t('M-36 -40C-34 -30 34 -30 36 -40', MOYEN); t('M-5 -48L-4 -76'); t('M5 -48L4 -76'); t('M-6 -77L6 -77'); t('M-24 -24C-10 -17 10 -17 24 -24', FIN)
    c.ligne(14, 101, 106, 101); c.f(anneau(84, 20, 20, 6, 200, -40), FIN, 6); c.arc(60, 104, 24, 4, a0=20, a1=160, w=FIN)

# ---------------------------------------------------------------- Chaos
@dessin('physique/chaos/dynamique')                   # un cycle limite
def _(c):
    f = lambda e: (e[1], 1.1 * (1 - e[0] ** 2) * e[1] - e[0]); P = lambda T: [(60 + 19 * x, 60 - 15 * y) for x, y in T]
    c.fleche(8, 60, 114, 60, FIN); c.fleche(60, 112, 60, 8, FIN)
    L = integre(f, (2., 0.), .02, 345); c.trait(P(L), 2.8); c.pointe(P(L[:40]), 7); c.pointe(P(L[:210]), 7)
    a = P(integre(f, (.15, .1), .02, 520)); c.trait(a, MOYEN)
    for e in ((2.7, 2.9), (-2.7, -2.9)): b = P(integre(f, e, .02, 70)); c.f(b, FIN, 5)

@dessin('physique/chaos/route')                       # le figuier : une branche qui se dédouble sans fin
def _(c):
    c.fleche(10, 110, 10, 10, FIN); c.fleche(6, 106, 114, 106, FIN); c.trait(chemin('M12 92C20 72 30 62 44 58'), FORT)
    c.courbe('M44 58C46 42 60 34 76 32', FORT); c.courbe('M44 58C46 74 60 80 76 82', FORT)
    for y, d in ((32, 11), (82, 12)):
        for s in (-1, 1): c.courbe(f'M76 {y}C77 {y + s * d * .7} 84 {y + s * d} 92 {y + s * d}', MOYEN); [c.courbe(f'M92 {y + s * d}C93 {y + s * d + t * 4} 96 {y + s * d + t * 5} 100 {y + s * d + t * 5.5}', FIN) for t in (-1, 1)]
    for x in (103, 107, 111): [c.point(x, y, .9) for y in range(16 + x % 3, 98, 7)]

@dessin('physique/chaos/attracteurs')                 # le ruban de Rössler, qui se dresse et se rabat
def _(c):
    T = integre(lambda e: (-e[1] - e[2], e[0] + .2 * e[1], .2 + e[2] * (e[0] - 5.7)), (-4., 0., 0.), .02, 5200)
    P = [(56 + 4.1 * x + .9 * y, 84 - 1.5 * y - 2.7 * z) for x, y, z in T[1500:]]; c.trait(P[:2700], 1.25, .15); c.point(*P[2700], 3)

@dessin('physique/chaos/morphogenese')                # un poisson à rayures
def _(c):
    c.courbe('M12 60C26 32 62 28 88 54C94 48 102 40 112 38C108 52 108 68 112 82C102 80 94 72 88 66C62 92 26 88 12 60', FORT); c.point(27, 54, 2.8); c.courbe('M34 44C40 54 40 66 34 77', MOYEN)
    c.courbe('M50 36C58 24 72 24 78 32L80 46', MOYEN); c.courbe('M54 84C60 94 70 94 72 86L74 77', MOYEN)
    for x, a, b in ((46, 39, 82), (54, 38, 83), (62, 39, 82), (70, 42, 78), (78, 47, 73)): c.trait([(x + 2.2 * sin(y / 5 + x), y) for y in range(a + 2, b - 1, 3)], 3)
    for x, y, r in ((14, 34, 3), (8, 22, 2.2), (17, 16, 3.6)): c.rond(x, y, r, FIN)

# ---------------------------------------------------------------- Électromagnétisme
@dessin('physique/electromag/rayonnement')            # une secousse court le long des lignes de champ
def _(c):
    c.charge(66, 60, 8, '+', FORT); c.fleche(40, 60, 54, 60, MOYEN, 6)
    for k in range(10):
        a = rad(36 * k + 18); p = [(66 + r * cos(a), 60 + r * sin(a)) for r in (11, 22)]; q = [(52 + r * cos(a), 60 + r * sin(a)) for r in (40, 56)]
        c.trait(p + q, MOYEN, .3)
    c.tirets(anneau(66, 60, 22, 22, 0, 360)); c.tirets(anneau(52, 60, 40, 40, 0, 360))

@dessin('physique/electromag/champmagnetique')        # un fil, son champ, une charge qui passe
def _(c):
    c.ligne(40, 6, 40, 114, w=3.4); c.fleche(50, 34, 50, 12, MOYEN, 7)
    for y, r in ((50, 16), (50, 30)): c.f(anneau(40, y, r, r * .36, 250, -70), MOYEN if r < 20 else FIN, 6)
    c.charge(94, 84, 9, '+', FORT); c.fleche(94, 72, 94, 48, MOYEN, 7); c.fleche(82, 84, 58, 84, FORT, 8)

@dessin('physique/electromag/poynting')               # l'énergie entre dans le fil par les côtés
def _(c):
    c.arc(18, 60, 7, 17, w=FORT); c.ligne(18, 43, 102, 43, w=FORT); c.ligne(18, 77, 102, 77, w=FORT); c.arc(102, 60, 7, 17, a0=-90, a1=90, w=FORT)
    for x in (36, 60, 84): c.fleche(x, 14, x, 38, MOYEN, 7); c.fleche(x, 106, x, 82, MOYEN, 7)
    c.fleche(34, 60, 86, 60, FIN, 7); c.g(66, 51, 'E', 9, 1.3)

@dessin('physique/electromag/ampoule')                # une pile, une ampoule, des fils sans fin
def _(c):
    c.ampoule(40, 78, 14); c.rect(74, 88, 28, 15, FORT); c.rect(102, 92, 4, 7); c.g(96, 95.5, '+', 9); c.g(81, 95.5, '-', 9)
    c.brise(44, 107, 58, 107, 58, 95.5, 74, 95.5); c.brise(36, 107, 14, 107, 14, 22); c.brise(106, 95.5, 113, 95.5, 113, 22)
    for x in (14, 113): c.tirets([(x, 20), (x, 5)])
    c.fleche(21, 60, 21, 30, FIN, 6); c.fleche(106, 60, 106, 30, FIN, 6); c.horloge(62, 36, 15, -60, 0)

@dessin('physique/electromag/arcs')                   # un éclair entre deux boules
def _(c):
    for s in (-1, 1): c.bille(60 + 42 * s, 42, 13, FORT); c.ligne(60 + 42 * s - 2, 56, 60 + 42 * s - 2, 100); c.ligne(60 + 42 * s + 2, 56, 60 + 42 * s + 2, 100); c.ligne(60 + 42 * s - 13, 101, 60 + 42 * s + 13, 101, w=FORT)
    c.brise(33, 42, 44, 34, 48, 46, 58, 36, 63, 48, 73, 37, 76, 45, 87, 42, w=FORT); c.brise(48, 46, 54, 56, 52, 64, w=FIN); c.brise(63, 48, 68, 58, w=FIN); c.brise(58, 36, 62, 26, 58, 20, w=FIN)
    c.brise(18, 101, 18, 111, 52, 111); c.brise(102, 101, 102, 111, 60, 111); c.ligne(52, 105, 52, 117); c.ligne(60, 107, 60, 115, w=3)

@dessin('physique/electromag/filetdeau')              # un ballon frotté dévie un filet d'eau
def _(c):
    c.courbe('M10 18L34 18C46 18 50 24 50 34', FORT); c.courbe('M10 32L30 32C35 32 36 33 36 36', FORT); c.ligne(33, 36, 53, 36, w=FORT); c.ligne(24, 17, 24, 8); c.ligne(16, 7, 32, 7, w=FORT)
    c.courbe('M39 38C39 62 44 86 66 112', MOYEN); c.courbe('M47 38C47 60 52 82 73 110', MOYEN); c.courbe('M43 46C43 66 47 84 60 102', FIN)
    c.arc(92, 52, 17, 21, w=FORT); c.poly(92, 73, 88, 79, 96, 79); c.courbe('M92 79C88 92 98 98 92 110', FIN)
    for y in (42, 52, 62): c.signe(82 if y != 52 else 80, y, '-', 3)
    c.arc(92, 52, 12, 15, a0=-70, a1=-20, w=FIN)

@dessin('physique/electromag/faroux')                 # un électroaimant, un petit-beurre, une masse
def _(c):
    c.brise(26, 66, 26, 12, 94, 12, 94, 66, 76, 66, 76, 30, 44, 30, 44, 66, 26, 66, w=FORT)
    for y in range(36, 62, 6): c.ligne(23, y + 2, 47, y - 2); c.ligne(73, y + 2, 97, y - 2)
    c.trait([(22 + 76 * k / 60, 71 + .9 * sin(k * 2)) for k in range(61)], MOYEN); c.trait([(22 + 76 * k / 60, 78 + .9 * sin(k * 2)) for k in range(61)], MOYEN); c.ligne(22, 71, 22, 78); c.ligne(98, 71, 98, 78)
    for x in range(30, 96, 9): c.point(x, 74.5, 1.1)
    c.rect(20, 82, 80, 9, FORT); c.ligne(60, 91, 60, 97); c.poly(50, 98, 70, 98, 74, 114, 46, 114)

@dessin('physique/electromag/voltmetre')              # deux voltmètres aux mêmes points, deux lectures
def _(c):
    c.rect(34, 30, 52, 60, MOYEN); c.brise(34, 30, 12, 30, 12, 48); c.brise(12, 72, 12, 90, 34, 90); c.brise(86, 30, 108, 30, 108, 48); c.brise(108, 72, 108, 90, 86, 90)
    for x, t in ((12, 'V'), (108, 'V')): c.rond(x, 60, 11, FORT); c.g(x, 60, t, 12)
    for x, y in ((50, 47), (70, 47), (60, 60), (50, 73), (70, 73)): c.rond(x, y, 5, FIN); c.point(x, y, 1.6)
    c.g(60, 14, '≠', 18)

# ---------------------------------------------------------------- Fluides
@dessin('physique/fluides/adimensionnes')             # du miel : la viscosité l'emporte
def _(c):
    c.courbe('M8 12C30 18 44 24 56 28', FORT); c.courbe('M10 7C32 12 48 18 60 23', MOYEN); c.courbe('M56 28C62 42 84 46 96 38C102 32 96 22 84 20C74 18 62 20 58 24', FORT); c.courbe('M62 28C70 34 84 36 95 32', FIN)
    c.courbe('M74 45C70 58 72 74 71 88', MOYEN); c.courbe('M82 45C80 58 78 74 77 88', MOYEN)
    for k, r in enumerate((10, 17, 25)): c.arc(74, 91 + 6 * k, r, 4 + k, a0=-60 if k else -70, a1=240 if k else 250, w=MOYEN)
    c.ligne(30, 112, 114, 112, w=FIN); c.fleche(92, 60, 92, 78, FIN, 5)

@dessin('physique/fluides/tuyeres')                   # une tuyère rétrécit, puis s'évase
def _(c):
    c.courbe('M36 8L36 24C38 36 52 40 52 48C52 58 34 70 28 88', FORT); c.courbe('M84 8L84 24C82 36 68 40 68 48C68 58 86 70 92 88', FORT); c.ligne(33, 8, 87, 8, w=FORT)
    c.hachures(36, 12, 36, 26, -7, 4); c.hachures(84, 12, 84, 26, 7, 4)
    c.fleche(60, 16, 60, 26, MOYEN, 5); c.fleche(60, 36, 60, 56, MOYEN, 6); c.fleche(60, 66, 60, 108, FORT, 9); c.fleche(50, 72, 42, 104, MOYEN, 7); c.fleche(70, 72, 78, 104, MOYEN, 7)
    for x in (26, 94): c.courbe(f'M{x} 94C{x-4} 100 {x+4} 104 {x} 112', FIN)

@dessin('physique/fluides/cellules')                  # la Terre et ses anneaux d'air
def _(c):
    c.rond(60, 60, 33, FORT); c.arc(60, 60, 33, 7, a0=0, a1=180, w=FIN)
    for la in (30, 60):
        y, r = 33 * sin(rad(la)), 33 * cos(rad(la)); c.arc(60, 60 - y, r, r * .2, a0=0, a1=180, w=FIN); c.arc(60, 60 + y, r, r * .2, a0=0, a1=180, w=FIN)
    for k, m in enumerate((15, 45, 75)):
        for s in (1, -1):
            for q in (0, 180):
                a = rad(q + s * m) ; x, y = 60 + 44 * cos(a), 60 + 44 * sin(a); g = [(x + 5 * cos(t) * cos(a) - 9 * sin(t) * sin(a), y + 5 * cos(t) * sin(a) + 9 * sin(t) * cos(a)) for t in [(-1) ** (k + (s < 0)) * u / 10 for u in range(0, 56, 4)]]
                c.f(g, MOYEN, 4.5)

# ---------------------------------------------------------------- Mécanique
@dessin('physique/meca/energie')                      # deux fois plus vite, quatre fois plus profond
def _(c):
    c.ligne(6, 78, 24, 78); c.ligne(42, 78, 72, 78); c.ligne(96, 78, 114, 78); c.ligne(6, 78, 6, 112); c.ligne(114, 78, 114, 112); c.ligne(6, 112, 114, 112)
    c.courbe('M24 78C25 88 41 88 42 78', FORT); c.courbe('M72 78C72 110 96 110 96 78', FORT)
    c.bille(33, 78, 7); c.bille(84, 94, 7); c.tirets([(84, 18), (84, 84)]); c.rond(33, 61, 6, FIN); c.rond(84, 10, 6, FIN)
    c.fleche(47, 58, 47, 73, FIN, 5); c.fleche(100, 14, 100, 70, FIN, 6)
    for x, y in ((14, 92), (54, 96), (60, 86), (26, 102), (106, 100), (64, 104), (44, 104)): c.point(x, y, 1)

@dessin('physique/meca/couple')                       # une clé sur un écrou
def _(c):
    H = [(32 + 11 * cos(rad(60 * k + 10)), 72 + 11 * sin(rad(60 * k + 10))) for k in range(6)]; c.poly(*[v for p in H for v in p], w=FORT); c.rond(32, 72, 4.5)
    c.courbe('M22 88C36 96 52 88 53 73L104 55C113 51 109 37 99 40L48 58C42 50 30 48 20 54', FORT); c.arc(100, 47.5, 3.6)
    c.fleche(100, 36, 88, 8, FORT, 9); c.f(anneau(32, 72, 32, 32, 140, 60), FIN, 6); c.tirets([(32, 72), (98, 48)])

@dessin('physique/meca/action')                       # la lumière prend le chemin le plus rapide
def _(c):
    c.trait([(6 + 108 * k / 60, 62 + 1.6 * sin(k / 2)) for k in range(61)], MOYEN)
    c.trait([(18, 14), (74, 62), (92, 108)], FORT); c.pointe([(18, 14), (52, 43)], 7); c.pointe([(74, 62), (85, 90)], 7)
    c.tirets([(18, 14), (55, 62), (92, 108)]); c.tirets([(18, 14), (96, 62), (92, 108)]); c.point(18, 14, 3.6); c.point(92, 108, 3.6); c.tirets([(74, 42), (74, 84)])
    for x, y in ((16, 76), (30, 90), (14, 102), (46, 104), (106, 78)): c.courbe(f'M{x-6} {y}C{x-3} {y-4} {x+3} {y+4} {x+6} {y}', FIN)

@dessin('physique/meca/hamilton')                     # le portrait de phase du pendule
def _(c):
    X = lambda q: 60 + 15.2 * q; Y = lambda p: 60 - 19 * p
    c.fleche(6, 60, 115, 60, FIN); c.fleche(60, 114, 60, 6, FIN)
    for E in (-.55, .35): m = math.acos(-E); q = [m * sin(t / 40 * 2 * pi) for t in range(41)]; c.trait([(X(a), Y((1 if cos(t / 40 * 2 * pi) >= 0 else -1) * math.sqrt(max(0, 2 * (E + cos(a)))))) for t, a in enumerate(q)], MOYEN)
    for s in (1, -1):
        c.trait([(X(-pi + 2 * pi * k / 50), Y(s * 2 * abs(cos((-pi + 2 * pi * k / 50) / 2)))) for k in range(51)], FORT); b = [(X(-pi + 2 * pi * k / 50), Y(s * math.sqrt(2 * (1.6 + cos(-pi + 2 * pi * k / 50))))) for k in range(51)]; b = b if s > 0 else b[::-1]; c.trait(b, FIN); c.pointe(b[:34], 6)
    c.point(60, 60, 2.8)

@dessin('physique/meca/paraboles')                    # un canon et sa parabole de sûreté
def _(c):
    c.sol(6, 114, 102); O = (24, 94)
    for a, w in ((75, FIN), (60, MOYEN), (45, FORT), (28, FIN)):
        t = rad(a); R = 84 * sin(2 * t); f = lambda x: O[1] - (x * math.tan(t) * (1 - x / R)); c.trait([(O[0] + x, f(x)) for x in [R * k / 40 for k in range(int(40 * 18 / R) if a > 40 else 6, 41)]], w)
    c.tirets([(O[0] + 86 * k / 40, O[1] - 43 * (1 - (k / 40) ** 2)) for k in range(0, 41)], MOYEN)
    c.poly(14, 92, 32, 74, 40, 82, 22, 100, w=FORT); c.rond(20, 97, 6.5)

@dessin('physique/meca/coriolis')                     # un cyclone
def _(c):
    for k in range(4):
        a0 = 90 * k; T = [(60 + (9 + 39 * (t / 200) ** 1.1) * cos(rad(a0 + t)), 60 + (9 + 39 * (t / 200) ** 1.1) * sin(rad(a0 + t))) for t in range(0, 201, 6)]
        c.f(T[::-1], FORT if k % 2 == 0 else MOYEN, 8)
        U = [(60 + (15 + 36 * (t / 160)) * cos(rad(a0 - 40 + t)), 60 + (15 + 36 * (t / 160)) * sin(rad(a0 - 40 + t))) for t in range(30, 150, 6)]; c.trait(U, FIN)
    c.rond(60, 60, 5)

@dessin('physique/meca/curiosites')                   # des tunnels à travers la Terre, et un satellite
def _(c):
    c.rond(54, 66, 40, FORT)
    for a, b in ((-60, 120), (-130, 20), (170, 80)):
        p, q = (54 + 40 * cos(rad(a)), 66 + 40 * sin(rad(a))), (54 + 40 * cos(rad(b)), 66 + 40 * sin(rad(b))); l = math.dist(p, q); u = (2.4 * (q[1] - p[1]) / l, -2.4 * (q[0] - p[0]) / l)
        for s in (-1, 1): c.trait([(p[0] + s * u[0], p[1] + s * u[1]), (q[0] + s * u[0], q[1] + s * u[1])], FIN)
        c.point(p[0] + .32 * (q[0] - p[0]), p[1] + .32 * (q[1] - p[1]), 3.6)
    c.tirets(anneau(54, 66, 53, 53, -100, 10)); x, y = 54 + 53 * cos(rad(-45)), 66 + 53 * sin(rad(-45))
    c.poly(x - 6, y - 1, x + 1, y - 7, x + 7, y, x, y + 6, w=FORT); c.poly(x + 5, y - 6, x + 16, y - 16, x + 21, y - 10, x + 9, y); c.poly(x - 6, y + 1, x - 17, y + 10, x - 12, y + 15, x - 2, y + 7)

# ---------------------------------------------------------------- Optique
@dessin('physique/optique/arcs-en-ciel')              # un rayon fait un tour dans une goutte
def _(c):
    c.rond(66, 56, 36, FORT); p = lambda a: (66 + 36 * cos(rad(a)), 56 + 36 * sin(rad(a)))
    A, B, D = p(-121), p(-19), p(83); c.trait([(4, A[1]), A], FORT); c.pointe([(4, A[1]), (30, A[1])], 7); c.trait([A, B]); c.trait([B, D]); c.pointe([A, ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)], 6); c.pointe([B, ((D[0] + B[0]) / 2, (D[1] + B[1]) / 2)], 6)
    for k in range(4): c.trait([(D[0] - 2 * k, D[1] + .2 * k), (22 + 11 * k - 14, 101 + 5 * k)], MOYEN if k % 3 == 0 else FIN)
    c.arc(66, 56, 29, a0=-60, a1=-32, w=FIN)

@dessin('physique/optique/lentilles')                 # une lentille et son foyer
def _(c):
    c.courbe('M50 12C63 40 63 80 50 108C37 80 37 40 50 12', FORT); c.tirets([(4, 60), (116, 60)])
    for y in (28, 44, 76, 92): c.trait([(4, y), (50, y), (110, 60 + (60 - y) * (110 - 94) / 44)], MOYEN); c.pointe([(4, y), (28, y)], 6)
    c.point(94, 60, 3.4); c.ligne(94, 66, 94, 72, w=FIN)

@dessin('physique/optique/polarisation')              # une vibration passe à travers une grille
def _(c):
    c.arc(56, 58, 14, 40, w=FORT)
    for x in (47, 53, 59, 65): h = 40 * math.sqrt(1 - ((x - 56) / 14) ** 2); c.ligne(x, 58 - h + 3, x, 58 + h - 3, w=FIN)
    c.devant(ellipse=(56, 58, 15, 41)); c.fleche(4, 58, 114, 58, FIN); c.fn(lambda x: 58 - 24 * sin((x - 4) / 5.8), 4, 45, FORT); c.fn(lambda x: 58 - 15 * sin((x - 4) / 5.8), 69, 106, FORT)
    for x in (10, 20, 30): c.ligne(x - 6, 64, x + 6, 52, w=FIN)

# ---------------------------------------------------------------- Physique statistique
@dessin('physique/phistat/phistat')                   # un piston porté par les chocs
def _(c):
    c.ligne(22, 10, 22, 110, w=FORT); c.ligne(98, 10, 98, 110, w=FORT); c.ligne(22, 110, 98, 110, w=FORT); c.rect(24, 46, 72, 7, MOYEN); c.rect(44, 34, 32, 11, MOYEN); c.rect(49, 23, 22, 10, MOYEN)
    for x, y, a in ((36, 72, -70), (58, 66, -110), (80, 74, 200), (34, 94, 20), (60, 90, -50), (84, 98, 130)): c.point(x, y, 3); c.fleche(x + 4 * cos(rad(a)), y + 4 * sin(rad(a)), x + 13 * cos(rad(a)), y + 13 * sin(rad(a)), FIN, 4)

@dessin('physique/phistat/boltzmann')                 # des niveaux de moins en moins peuplés
def _(c):
    c.fleche(16, 108, 16, 8)
    for y, n in ((98, 7), (78, 4), (58, 2), (38, 1), (18, 0)):
        c.ligne(26, y, 112, y, w=MOYEN)
        for k in range(n): c.rond(33 + 12 * k, y - 6, 4.4)
    c.tirets([(28 + 86 * math.exp(-(98 - y) / 34), y - 6) for y in range(98, 8, -3)], MOYEN)

@dessin('physique/phistat/planck')                    # la bosse de Planck et ses paquets
def _(c):
    c.axes(12, 106, 114, 8); f = lambda x: 106 - 128 * (x / 17) ** 2.2 * math.exp(-x / 17) * .6
    for x in range(12, 102, 15): c.brise(x + 1, 105, x + 1, f(x - 4), x + 14, f(x - 4), x + 14, 105, w=FIN)
    c.fn(lambda x: f(x - 12), 12, 112, FORT)
    c.courbe('M16 104C24 92 32 60 37 16', FIN)

@dessin('physique/phistat/entropie')                  # un gaz se répand quand on ôte la cloison
def _(c):
    c.rect(8, 34, 104, 66, FORT); c.ligne(60, 34, 60, 48, w=FORT); c.ligne(60, 86, 60, 100, w=FORT); c.tirets([(60, 50), (60, 84)])
    for x, y in ((17, 44), (28, 42), (40, 46), (50, 41), (20, 58), (32, 56), (45, 60), (16, 72), (27, 70), (39, 74), (20, 88), (34, 90), (48, 88), (50, 73)): c.point(x, y, 2.6)
    for x, y in ((74, 58), (88, 78), (100, 50), (78, 88)): c.point(x, y, 2.6)
    c.fleche(66, 67, 82, 67, MOYEN, 6); c.courbef('M40 26C52 12 72 12 84 26', FIN, 7)

@dessin('physique/phistat/landauer')                  # le démon garde la porte entre deux gaz
def _(c):
    c.rect(6, 44, 108, 62, FORT); c.ligne(60, 44, 60, 62, w=FORT); c.ligne(60, 88, 60, 106, w=FORT); c.ligne(60, 62, 76, 76, w=FORT)
    for x, y in ((16, 56), (30, 66), (18, 80), (42, 58), (32, 94), (48, 82), (16, 97)): c.rond(x, y, 3.4)
    for x, y, a in ((78, 58, 30), (98, 66, 200), (84, 92, -40), (102, 92, 240)): c.point(x, y, 3); c.fleche(x + 4 * cos(rad(a)), y + 4 * sin(rad(a)), x + 13 * cos(rad(a)), y + 13 * sin(rad(a)), FIN, 4)
    c.ligne(60, 41, 60, 10, w=FORT); c.courbe('M50 8C50 24 70 24 70 8', FORT); c.pointe([(50, 14), (50, 6)], 5); c.pointe([(70, 14), (70, 6)], 5); c.pointe([(60, 14), (60, 5)], 5); c.courbef('M61 38C76 40 84 32 92 36C98 40 104 32 108 26', FIN, 6)

@dessin('physique/phistat/chgt')                      # solide, liquide, gaz : le diagramme des phases
def _(c):
    c.axes(14, 106, 114, 8); c.courbe('M18 102C30 98 38 90 46 80', FORT); c.courbe('M46 80C68 72 84 58 92 40', FORT); c.courbe('M46 80C48 60 52 36 58 14', FORT); c.point(46, 80, 3.2); c.point(92, 40, 4.2); c.rond(92, 40, 9, FIN)
    for k in range(3): t = rad(60 * k); c.ligne(32 - 9 * cos(t), 42 - 9 * sin(t), 32 + 9 * cos(t), 42 + 9 * sin(t))
    c.courbe('M74 24C68 32 68 40 74 40C81 40 81 32 74 24')
    for x, y in ((74, 90), (88, 78), (98, 94), (84, 99), (102, 74)): c.rond(x, y, 2.4, FIN)

@dessin('physique/phistat/effu')                      # carrelage froid, moquette tiède
def _(c):
    c.ligne(60, 10, 60, 110)
    for y in (12, 44, 76, 108): c.ligne(6, y, 56, y, w=FIN)
    for x in (6, 31, 56): c.ligne(x, 12, x, 108, w=FIN)
    def pied(x, s):
        c.trait([(x + s * a, b) for a, b in chemin('M-2 90C-14 88 -10 72 -10 62C-10 48 -14 42 -10 34C-4 26 12 28 13 40C14 52 8 58 8 68C9 80 8 90 -2 90')], FORT)
        for a, b, r in ((-9, 25, 4.4), (-1, 21.5, 3.2), (5.5, 22.5, 2.8), (11, 26, 2.5), (15, 31, 2.2)): c.rond(x + s * a, b, r)
    pied(32, -1); pied(86, 1); h = random.Random(4)
    for k in range(60):
        x, y = h.uniform(66, 112), h.uniform(14, 108)
        if not (68 < x < 106 and 14 < y < 94): c.ligne(x, y, x + h.uniform(-2, 2), y - 5, w=FIN)

# ---------------------------------------------------------------- Mécanique quantique
@dessin('physique/quantique/fondations')              # la sphère de Bloch
def _(c):
    c.rond(60, 60, 42, FORT); c.arc(60, 60, 42, 11, a0=0, a1=180, w=FIN); c.tirets(anneau(60, 60, 42, 11, 180, 360)); c.fleche(60, 112, 60, 8, FIN)
    c.f([(60, 60), (86, 32)], FORT, 9); c.tirets([(86, 32), (86, 67), (60, 60)]); c.arc(60, 60, 18, a0=-90, a1=-48, w=FIN); c.point(60, 18, 3); c.point(60, 102, 3); c.g(74, 11, '0', 11); c.g(74, 110, '1', 11)

@dessin('physique/quantique/spekkens')                # deux bits-jouets corrélés
def _(c):
    for k in range(5): c.ligne(24 + 20 * k, 14, 24 + 20 * k, 94, w=FORT if k in (0, 4) else FIN); c.ligne(24, 14 + 20 * k, 104, 14 + 20 * k, w=FORT if k in (0, 4) else FIN)
    for k in range(4):
        x, y = 24 + 20 * k, 74 - 20 * k
        for m in range(4): c.ligne(x + 2 + 4.6 * m, y + 18, x + 5 + 4.6 * m, y + 2, w=1.3)
        c.point(34 + 20 * k, 104, 2.2); c.point(14, 24 + 20 * k, 2.2)

@dessin('physique/quantique/epistovsonto')            # deux états qui se recouvrent, ou non
def _(c):
    c.ligne(6, 96, 114, 96, w=FORT); f = lambda m: (lambda x: 95 - 66 * math.exp(-((x - m) / 18) ** 2)); a, b = f(42), f(78); c.fn(a, 6, 100, FORT); c.fn(b, 20, 114, FORT)
    for x in range(36, 88, 5): y = max(a(x + 3), b(x + 3)); c.ligne(x, 95, x + 3, y + 1, w=FIN)
    c.g(60, 26, '?', 20); c.fleche(60, 40, 60, 58, FIN, 5)

@dessin('physique/quantique/epr')                     # une source, deux particules, deux mesures
def _(c):
    c.rect(50, 50, 20, 20, FORT); c.point(60, 60, 3)
    for s in (-1, 1):
        c.onde(60 + 13 * s, 60, 60 + 28 * s, 60, 1.5, 3); c.fleche(60 + 28 * s, 60, 60 + 33 * s, 60, MOYEN, 5); x = 60 + 45 * s; c.rond(x, 60, 10.5, FORT); a = rad(-90 + 35 * s); c.fleche(x - 6 * cos(a), 60 - 6 * sin(a), x + 8 * cos(a), 60 + 8 * sin(a), MOYEN, 5); c.brise(x - 7, 80, x, 72, x + 7, 80); c.ligne(x, 80, x, 88, w=FIN)
        c.ligne(x - 9, 89, x + 9, 89)
    c.tirets(chemin('M15 44C30 14 90 14 105 44'), MOYEN); c.g(60, 12, '=', 13)

@dessin('physique/quantique/nonlocale')               # trois plafonds : classique, quantique, sans limite
def _(c):
    c.rect(16, 16, 88, 88, MOYEN); c.trait([(60 + 44 * abs(cos(rad(a))) ** .78 * (1 if cos(rad(a)) >= 0 else -1), 60 + 44 * abs(sin(rad(a))) ** .78 * (1 if sin(rad(a)) >= 0 else -1)) for a in range(0, 366, 5)], FORT); c.poly(60, 16, 104, 60, 60, 104, 16, 60, w=MOYEN)
    c.g(60, 60, '2', 18); c.fleche(70, 50, 91, 29, MOYEN, 6); c.point(104, 16, 3.4); c.point(93, 27, 2.6)

@dessin('physique/quantique/contextualite')           # le pentagramme de cinq mesures
def _(c):
    P = [(60 + 46 * cos(rad(72 * k - 90)), 63 + 46 * sin(rad(72 * k - 90))) for k in range(5)]
    for k, p in enumerate(P): c.rond(*p, 7.5, FORT); c.devant(disque=(*p, 8.4))
    for k in range(5): c.trait([P[k], P[(k + 2) % 5]], MOYEN)
    c.nu(); c.point(*P[0], 3.4); c.point(*P[2], 3.4); c.g(60, 64, '?', 15)

@dessin('physique/quantique/3ndimensions')            # deux particules dans l'espace, un point ailleurs
def _(c):
    def triade(x, y, l, w=MOYEN): c.fleche(x, y, x, y - l, w, 5); c.fleche(x, y, x + l * .95, y + l * .1, w, 5); c.fleche(x, y, x - l * .55, y + l * .55, w, 5)
    triade(30, 34, 24); c.point(43, 20, 3.2); c.point(20, 16, 3.2); c.g(58, 14, '3', 12)
    c.courbef('M54 48C62 54 66 58 70 64', MOYEN, 7); O = (74, 84)
    for k in range(6): a = rad(60 * k - 75); c.fleche(*O, O[0] + 30 * cos(a), O[1] + 28 * sin(a), FORT if k % 2 == 0 else MOYEN, 5)
    c.point(94, 74, 4); c.g(26, 92, '6', 16)

@dessin('physique/quantique/erepr')                   # deux particules reliées par un trou de ver
def _(c):
    for s in (-1, 1):
        c.arc(60 + 38 * s, 32, 21, 8, w=FORT); c.point(60 + 38 * s, 31, 3.2)
    c.courbe('M1 32C6 60 16 106 60 106C104 106 114 60 119 32', FORT); c.courbe('M43 32C46 52 48 74 60 74C72 74 74 52 77 32', FORT)
    c.arc(60, 90, 5, 16, a0=-90, a1=90, w=MOYEN); c.tirets(anneau(60, 90, 5, 16, 90, 270))
    for s in (-1, 1): c.trait([(60 + s * a, b) for a, b in chemin('M52 62C46 66 32 62 20 54')], FIN); c.trait([(60 + s * a, b) for a, b in chemin('M38 86C32 86 26 78 17 68')], FIN)

@dessin('physique/quantique/decoherence')             # l'environnement recopie, l'objet devient classique
def _(c):
    c.rond(60, 60, 15, FORT); c.fleche(60, 69, 60, 50, FORT, 7)
    for k in range(7):
        a = rad(360 / 7 * k - 90); u, v = cos(a), sin(a); c.onde(60 + 18 * u, 60 + 18 * v, 60 + 34 * u, 60 + 34 * v, 2, 2, FIN); x, y = 60 + 45 * u, 60 + 45 * v; c.rond(x, y, 8.6); c.fleche(x, y + 5, x, y - 5.5, MOYEN, 4)

# ---------------------------------------------------------------- Relativité générale
@dessin('physique/relatge/equivalence')               # une pomme dans une cabine, au bout d'une fusée
def _(c):
    c.rect(28, 14, 64, 70, FORT); c.brise(28, 14, 60, 2, 92, 14)
    c.courbe('M60 38C52 32 44 38 46 47C48 56 55 59 60 56C65 59 72 56 74 47C76 38 68 32 60 38', FORT); c.courbe('M60 38C60 33 62 30 64 28', MOYEN); c.courbe('M63 32C68 26 73 28 74 30C70 34 66 34 63 32', FIN)
    c.tirets([(60, 62), (60, 82)]); c.brise(44, 85, 40, 94, 80, 94, 76, 85); c.courbe('M44 96C42 104 48 106 50 114C54 106 56 108 60 116C64 108 66 106 70 114C72 106 78 104 76 96', MOYEN); c.fleche(106, 80, 106, 34, FORT, 9); c.fleche(14, 80, 14, 34, FORT, 9)

@dessin('physique/relatge/metrique')                  # une carte tordue et un petit pas
def _(c):
    P = lambda u, v: (12 + 94 * u + 8 * sin(3 * v + 1.5 * u), 16 + 88 * v + 13 * sin(3.4 * u - .5) * (1 - .5 * v)); n = [k / 24 for k in range(25)]
    for k in range(5): c.trait([P(k / 4, t) for t in n], FORT if k in (0, 4) else FIN); c.trait([P(t, k / 4) for t in n], FORT if k in (0, 4) else FIN)
    A, B, D = P(.25, .75), P(.5, .75), P(.5, .5); c.f([A, B], MOYEN, 6); c.f([B, D], MOYEN, 6); c.f([A, D], 3, 8); c.point(*A, 3.4)

@dessin('physique/relatge/courbure')                  # un triangle à trois angles droits
def _(c):
    c.rond(60, 60, 46, FORT); A = (60, 16); B, D = (29, 72), (95, 71.5)
    c.courbe('M60 16C38 28 28 50 29 72', FORT); c.courbe('M60 16C86 26 96 50 95 71.5', FORT); c.courbe('M29 72C48 82 78 82 95 71.5', FORT); c.arc(60, 60, 46, 15, a0=0, a1=42, w=FIN); c.arc(60, 60, 46, 15, a0=132, a1=180, w=FIN); c.tirets(anneau(60, 60, 46, 15, 180, 360))
    c.brise(34, 74, 35, 66, 30, 64, w=FIN); c.brise(88, 74.5, 88, 66, 94, 64, w=FIN); c.courbe('M54 20C57 25 63 25 67 20', FIN)
    for p in (A, B, D): c.point(*p, 2.8)

@dessin('physique/relatge/einstein')                  # une boule de marc de café au-dessus d'une masse
def _(c):
    c.arc(60, 118, 58, 24, a0=192, a1=348, w=FORT); c.hachures(18, 100, 102, 100, -4, 9, 9)
    c.arc(60, 48, 17, 30, w=FORT); c.tirets(anneau(60, 48, 25, 25, 0, 360)); h = random.Random(2); P = []
    while len(P) < 22:
        p = (h.uniform(44, 76), h.uniform(20, 76))
        if ((p[0] - 60) / 13) ** 2 + ((p[1] - 48) / 26) ** 2 < 1 and all(math.dist(p, q) > 5.5 for q in P): P.append(p); c.point(*p, 1.8)
    c.fleche(24, 48, 40, 48, MOYEN, 6); c.fleche(96, 48, 80, 48, MOYEN, 6); c.fleche(60, 80, 60, 90, MOYEN, 5); c.fleche(60, 16, 60, 5, MOYEN, 5)

@dessin('physique/relatge/tests')                     # l'ellipse de Mercure tourne
def _(c):
    T = []
    for k in range(0, 1081, 5): f = rad(k); r = 25 / (1 + .52 * cos(f * .9)); T.append((60 + r * cos(f), 60 + r * sin(f)))
    c.trait(T, MOYEN, .2); c.rond(60, 60, 6, FORT); c.point(*T[-1], 4)
    for a in range(0, 360, 60): c.ligne(60 + 8.5 * cos(rad(a)), 60 + 8.5 * sin(rad(a)), 60 + 12 * cos(rad(a)), 60 + 12 * sin(rad(a)), w=FIN)

@dessin('physique/relatge/trous-noirs')               # un trou noir et son disque
def _(c):
    c.arc(60, 58, 19, w=FORT)
    for k in range(-3, 4): x = 5 * k; h = math.sqrt(max(0, 17 ** 2 - x * x)); c.ligne(60 + x - 2, 58 + h * .9, 60 + x + 2, 58 - h, w=MOYEN)
    c.arc(60, 58, 25, a0=-168, a1=-12, w=MOYEN); c.arc(60, 58, 30, a0=-160, a1=-20, w=FIN)
    for a, b, w in ((54, 15, FORT), (44, 10.5, MOYEN), (34, 7, FIN)): c.trait(anneau(60, 62, a, b, -30, 210), w)
    for x, y in ((14, 20), (104, 16), (30, 104), (98, 100), (60, 10)): c.ligne(x - 3, y, x + 3, y, w=FIN); c.ligne(x, y - 3, x, y + 3, w=FIN)

@dessin('physique/relatge/derriere-horizon')          # la carte de Kruskal d'un trou noir
def _(c):
    c.ligne(14, 106, 106, 14, w=FORT); c.ligne(14, 14, 106, 106, w=FORT)
    for s in (1, -1): y = [60 - s * 40 + (3 if k % 2 else -3) for k in range(17)]; c.trait([(24 + 4.5 * k, v) for k, v in enumerate(y)], MOYEN, .2)
    c.trait([(60 + 26 * math.cosh(t / 10), 60 - 26 * math.sinh(t / 10)) for t in range(-11, 12)], FIN); c.trait([(60 - 26 * math.cosh(t / 10), 60 - 26 * math.sinh(t / 10)) for t in range(-11, 12)], FIN)
    c.f(chemin('M92 84C94 64 82 46 70 25'), FORT, 8); c.point(92, 84, 3.2)

@dessin('physique/relatge/ondes')                     # deux astres qui tournent secouent l'espace
def _(c):
    c.bille(48, 60, 6.5, FORT); c.bille(72, 60, 6.5, FORT)
    c.f(anneau(60, 60, 19, 19, 200, 330), FIN, 5); c.f(anneau(60, 60, 19, 19, 20, 150), FIN, 5)
    for k in (0, 180): c.trait([(60 + (25 + t / 13) * cos(rad(k + t)), 60 + (25 + t / 13) * sin(rad(k + t))) for t in range(0, 400, 7)], MOYEN if k else FORT, .3)

# ---------------------------------------------------------------- Relativité restreinte
@dessin('physique/relatres/geometrie')                # deux systèmes d'axes et la lumière entre les deux
def _(c):
    O = (18, 102); c.fleche(18, 110, 18, 8, FORT); c.fleche(10, 102, 114, 102, FORT); c.tirets([O, (108, 12)], MOYEN); u, v = (.32, -1), (1, -.32)
    c.fleche(*O, O[0] + 88 * u[0], O[1] + 88 * u[1]); c.fleche(*O, O[0] + 88 * v[0], O[1] + 88 * v[1])
    for k in (1, 2, 3):
        s = 19 * k; c.trait([(O[0] + s * u[0], O[1] + s * u[1]), (O[0] + s * u[0] + 62 * v[0], O[1] + s * u[1] + 62 * v[1])], FIN); c.trait([(O[0] + s * v[0], O[1] + s * v[1]), (O[0] + s * v[0] + 62 * u[0], O[1] + s * v[1] + 62 * u[1])], FIN)
    c.point(O[0] + 38 * (u[0] + v[0]), O[1] + 38 * (u[1] + v[1]), 3.6)

@dessin('physique/relatres/temps-propre')             # le quart de cercle d'Epstein
def _(c):
    O = (18, 100); c.fleche(18, 106, 18, 8); c.fleche(12, 100, 114, 100); c.arc(*O, 76, a0=-90, a1=0, w=FORT)
    for a, w in ((-82, FIN), (-55, FORT), (-25, FIN)): c.f([O, (O[0] + 75 * cos(rad(a)), O[1] + 75 * sin(rad(a)))], w, 7)
    p = (O[0] + 76 * cos(rad(-55)), O[1] + 76 * sin(rad(-55))); c.tirets([p, (18, p[1])]); c.tirets([p, (p[0], 100)]); c.horloge(98, 24, 14, 50, 0)

@dessin('physique/relatres/masse-photon')             # un photon sur une balance
def _(c):
    c.onde(12, 24, 94, 24, 4, 9, FORT); c.fleche(94, 24, 110, 24, FORT, 8)
    c.ligne(24, 50, 96, 50, w=FORT); c.courbe('M24 50C26 60 40 62 60 62C80 62 94 60 96 50', MOYEN); c.ligne(56, 62, 56, 69); c.ligne(64, 62, 64, 69)
    c.poly(36, 70, 84, 70, 96, 110, 24, 110, w=FORT); c.arc(60, 91, 14, w=MOYEN); c.fleche(60, 91, 60, 80, FORT, 4); c.g(60, 99, '0', 7, 1.2)

@dessin('physique/relatres/jumeaux')                  # deux chemins, deux durées
def _(c):
    c.trait([(36, 108), (36, 12)], FORT); c.trait([(36, 108), (68, 60), (36, 12)], FORT); c.pointe([(36, 108), (54, 81)], 7); c.pointe([(68, 60), (50, 33)], 7); c.pointe([(36, 108), (36, 52)], 7)
    for k in range(1, 8): c.ligne(32, 108 - 12 * k, 40, 108 - 12 * k, w=FIN)
    for t in (.25, .5, .75):
        for e in (-1, 1): x, y = 36 + 32 * t, 60 + e * 48 * (1 - t); c.ligne(x - 3.4, y + 2.2 * e, x + 3.4, y - 2.2 * e, w=FIN)
    c.point(36, 108, 3.6); c.point(36, 12, 3.6); c.horloge(15, 60, 11, 120, 0); c.horloge(92, 60, 11, 60, 0)

@dessin('physique/relatres/champ-magnetique')         # un fil neutre, sauf pour la charge qui bouge
def _(c):
    c.ligne(6, 26, 114, 26, w=FORT); c.ligne(6, 62, 114, 62, w=FORT); c.arc(6, 44, 4, 18, a0=90, a1=270, w=MOYEN); c.arc(114, 44, 4, 18, a0=-90, a1=90, w=MOYEN)
    for k in range(7): c.signe(17 + 14.5 * k, 36, '+', 3.6)
    for k in range(5): c.rond(20 + 20 * k, 52, 4.4, FIN); c.signe(20 + 20 * k, 52, '-', 2.2)
    c.charge(42, 80, 9, '+', FORT); c.fleche(54, 80, 80, 80, MOYEN, 7); c.fleche(42, 92, 42, 112, FORT, 7); c.fleche(44, 14, 74, 14, FIN, 6)

# ---------------------------------------------------------------- Théorie quantique des champs
@dessin('physique/tqc/oh')                            # les échelons de l'oscillateur
def _(c):
    c.fn(lambda x: 106 - .036 * (x - 60) ** 2, 8, 112, FORT)
    for n, y in enumerate((92, 70, 48, 26)):
        a = math.sqrt((106 - y) / .036); c.ligne(60 - a, y, 60 + a, y, w=FIN); H = (lambda s: 1, lambda s: 1.4 * s, lambda s: .7 * (2 * s * s - 1), lambda s: .58 * (2 * s ** 3 - 3 * s))[n]
        c.fn(lambda x: y - 11 * H((x - 60) / 13) * math.exp(-((x - 60) / 13) ** 2 / 2), 60 - a - 3, 60 + a + 3, MOYEN)

@dessin('physique/tqc/gifted_amateur')                # un livre ouvert sur un diagramme
def _(c):
    for s in (-1, 1): f = lambda x: 60 + s * x; c.trait([(f(a), b) for a, b in chemin('M0 34C12 24 34 24 52 30L52 98C34 92 12 92 0 102')], FORT)
    c.ligne(60, 34, 60, 102); c.brise(8, 34, 4, 36, 4, 106, 58, 108); c.brise(112, 34, 116, 36, 116, 106, 62, 108)
    for y, l in ((44, 36), (54, 36), (64, 26), (74, 34), (84, 20)): c.ligne(16, y, 16 + l, y - 1.5, w=FIN)
    c.trait([(68, 44), (78, 60)], MOYEN); c.trait([(78, 60), (68, 80)], MOYEN); c.onde(78, 60, 96, 60, 2, 3.4); c.trait([(96, 60), (106, 44)], MOYEN); c.trait([(96, 60), (106, 80)], MOYEN); c.point(78, 60, 2.4); c.point(96, 60, 2.4)

@dessin('physique/tqc/qed-light')                     # tous les reflets, et leurs flèches mises bout à bout
def _(c):
    c.ligne(8, 74, 112, 74, w=FORT); c.hachures(10, 74, 112, 74)
    S, D = (18, 18), (102, 18); c.rond(*S, 5, FORT); c.rect(96, 11, 12, 13, FORT)
    for x in (24, 42, 60, 78, 96): c.trait([(20, 23), (x, 73), (101, 25)], FORT if x == 60 else FIN)
    p = (20, 104)
    for a in (-60, -25, 0, 0, 25, 60): q = (p[0] + 14 * cos(rad(a)), p[1] + 14 * sin(rad(a)) * .9); c.f([p, q], MOYEN, 4.5); p = q

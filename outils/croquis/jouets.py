from encre import *
cos, sin, pi, rad = math.cos, math.sin, math.pi, math.radians

def ovale(x, y, a, b, rot, d0=0, d1=360, pas=6):      # arc d'ellipse incliné, de d0 à d1 degrés
    c, s = cos(rad(rot)), sin(rad(rot)); n = max(2, int(abs(d1 - d0) / pas)); p = []
    for k in range(n + 1):
        t = rad(d0 + (d1 - d0) * k / n); u, v = a * cos(t), b * sin(t); p.append((x + u * c - v * s, y + u * s + v * c))
    return p

# ---------------------------------------------------------------- page Curiosités
@dessin('physique/jeux/gyroscope')                    # une roue lancée, pendue par un bout de son axe
def _(c):
    c.ligne(8, 12, 50, 12, w=MOYEN); c.hachures(12, 12, 50, 12, 5, -6); c.ligne(28, 12, 28, 56, w=FIN); c.point(28, 57, 2.6)
    c.trait(ovale(74, 57, 12, 36, 0, -90, 280), FORT); c.trait(ovale(80, 57, 12, 36, 0, -88, 88), MOYEN)
    for a in range(20, 380, 60): c.trait([(74, 57), ovale(74, 57, 12, 36, 0, a, a + 6)[0]], FIN)
    c.ligne(28, 57, 73, 57, w=FORT); c.ligne(93, 57, 104, 57, w=FORT)
    c.f(ovale(60, 100, 40, 9, 0, 200, -20), MOYEN, 7)

@dessin('physique/jeux/tippe-top')                    # la toupie qui se met sur la tête
def _(c):
    def toupie(x, y, r, a, w):
        R = lambda u, v: (x + u * cos(a) - v * sin(a), y + u * sin(a) + v * cos(a)); T = lambda p, w: c.trait([R(*q) for q in p], w)
        T([(r * cos(rad(t)), r * sin(rad(t))) for t in range(-38, 219, 6)], w); T(ovale(0, -.62 * r, .79 * r, .17 * r, 0, 0, 366), MOYEN)
        T([(-.16 * r, -.62 * r), (-.16 * r, -1.42 * r)], MOYEN); T([(.16 * r, -.62 * r), (.16 * r, -1.42 * r)], MOYEN); T(ovale(0, -1.42 * r, .16 * r, .14 * r, 0, 180, 360), MOYEN)
        T(ovale(0, .15 * r, .95 * r, .25 * r, 0, 25, 155), FIN)
    toupie(32, 80, 21, .3, FORT); toupie(88, 71.5, 19, pi, FORT); c.ligne(8, 102, 112, 102, w=FIN)
    c.f([(40 + 40 * k / 20, 34 - 20 * sin(pi * k / 20)) for k in range(21)], MOYEN, 7)

@dessin('physique/jeux/anagyre')                      # une barque qui se balance et repart dans l'autre sens
def _(c):
    R = lambda p: [(60 + x * cos(-.12) - y * sin(-.12), 66 + x * sin(-.12) + y * cos(-.12)) for x, y in p]
    c.trait(R(ovale(0, 0, 46, 24, 0, 0, 180)), FORT); c.trait(R(ovale(0, 0, 46, 8, 0, 0, 366)), MOYEN)
    c.trait(R(ovale(-26, 1.5, 7, 2.6, 0, 0, 366)), MOYEN); c.trait(R(ovale(26, -1.5, 7, 2.6, 0, 0, 366)), MOYEN)
    c.trait(R(ovale(0, 0, 36, 16, 0, 40, 140)), FIN)
    c.ligne(8, 91, 112, 91, w=MOYEN); c.hachures(10, 91, 112, 91)
    c.f(ovale(60, 40, 42, 15, 0, 200, 335), MOYEN, 7); c.tirets(ovale(60, 52, 32, 12, 0, 335, 215)); c.pointe(ovale(60, 52, 32, 12, 0, 335, 205), 6)

@dessin('physique/jeux/disque-euler')                 # une pièce qui se couche en ronronnant
def _(c):
    c.trait(ovale(56, 58, 38, 19, -28, 0, 368), FORT); c.trait(ovale(58, 63, 38, 19, -28, -12, 170), MOYEN); c.trait(ovale(56, 58, 27, 12, -28, 0, 366), FIN)
    c.devant(ellipse=(56, 60, 32, 24)); c.trait(ovale(56, 84, 42, 14, 0, 0, 366), FIN); c.nu()
    c.f(ovale(56, 92, 46, 16, 0, 150, 35), MOYEN, 7)
    for r in (9, 16, 23): c.arc(92, 26, r, a0=-75, a1=5, w=FIN)

@dessin('physique/jeux/powerball')                    # le rotor, son axe et la gorge
def _(c):
    c.rond(58, 62, 42, FORT)
    c.trait(ovale(58, 62, 42, 12, 0, 0, 180), FIN); c.trait(ovale(58, 55, 41, 12, 0, 0, 180), FIN)
    c.devant(38, 34, 78, 34, 78, 88, 38, 88); c.ligne(20, 64, 96, 64, w=FORT); c.nu()
    c.courbe('M40 38C48 28 68 28 76 38', MOYEN); c.courbe('M40 86C48 96 68 96 76 86', MOYEN); c.ligne(40, 38, 40, 86, w=MOYEN); c.ligne(76, 38, 76, 86, w=MOYEN)
    for y in (46, 57, 68, 79): c.courbe(f'M40 {y}C50 {y + 4} 66 {y + 4} 76 {y}', FIN)
    c.f(ovale(58, 62, 53, 53, 0, -75, -15), MOYEN, 7); c.f(ovale(58, 62, 53, 53, 0, 105, 165), MOYEN, 7)

@dessin('physique/jeux/oiseau-buveur')                # le bec dans le verre
def _(c):
    a = 1.12; R = lambda u, v: (46 + u * cos(a) - v * sin(a), 60 + u * sin(a) + v * cos(a))   # v < 0 : vers la tête
    T = lambda p, w: c.trait([R(*q) for q in p], w)
    T(ovale(0, 26, 11, 11, 0, 0, 368), FORT); T([(-2.6, 15), (-2.6, -26)], MOYEN); T([(2.6, 15), (2.6, -26)], MOYEN)
    T(ovale(0, -34, 9, 9, 0, 0, 368), FORT); T([(5.5, -41), (19, -39), (8.5, -31)], MOYEN); c.point(*R(1.5, -36.5), 1.6)
    T([(-6, -41), (-9, -53), (-2, -47), (2, -55), (3.5, -43)], MOYEN); T([(-9, 30), (9, 30)], FIN)
    c.point(46, 60, 2.6); c.ligne(44, 64, 38, 106, w=MOYEN); c.ligne(48, 64, 54, 106, w=MOYEN); c.ligne(30, 107, 62, 107, w=MOYEN)
    c.brise(76, 58, 79, 107, 105, 107, 108, 58); c.ligne(77, 69, 107, 69, w=FIN); c.ligne(84, 78, 92, 78, w=FIN); c.ligne(93, 87, 101, 87, w=FIN)

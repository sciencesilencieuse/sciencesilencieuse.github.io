from encre import *
cos, sin, pi, rad = math.cos, math.sin, math.pi, math.radians

# ---------------------------------------------------------------- section Inférence bayésienne
@dessin('maths/stat/bayes/avis')                      # le carré des possibles
def _(c):
    c.rect(14, 14, 92, 92, FORT); c.ligne(44, 14, 44, 106, w=FORT); c.ligne(14, 38, 44, 38); c.ligne(44, 80, 106, 80)
    for k in range(8): y = 46 + 8 * k; c.ligne(17, y + 5, 41, y - 3, w=FIN)
    for k in range(9): x = 50 + 6.6 * k; c.ligne(x, 103, min(x + 9, 104), 84, w=FIN)
    c.fleche(66, 50, 92, 50, MOYEN, 6); c.fleche(66, 50, 54, 50, MOYEN, 6)

@dessin('maths/stat/bayes/jaynes')                    # le robot, une balance dans la tête
def _(c):
    c.rect(28, 34, 64, 50, FORT); c.ligne(60, 34, 60, 20); c.rond(60, 15, 5, MOYEN); c.rond(46, 54, 7, MOYEN); c.rond(74, 54, 7, MOYEN); c.point(47, 54, 2.4); c.point(75, 54, 2.4)
    c.rect(44, 69, 32, 8, FIN); [c.ligne(x, 69, x, 77, w=FIN) for x in (52, 60, 68)]
    c.rect(18, 50, 10, 16, MOYEN); c.rect(92, 50, 10, 16, MOYEN); c.ligne(52, 84, 52, 92); c.ligne(68, 84, 68, 92); c.courbe('M26 108C30 94 42 92 60 92C78 92 90 94 94 108', FORT); c.ligne(18, 108, 102, 108, w=FIN)

@dessin('maths/stat/bayes/paradoxes')                 # trois portes, celle du milieu s'ouvre
def _(c):
    c.ligne(4, 104, 116, 104, w=FORT)
    for x, n in ((8, '1'), (84, '3')): c.rect(x, 26, 28, 78, FORT); c.point(x + 22, 68, 2.2); c.g(x + 14, 48, n, 20)
    c.rect(46, 26, 28, 78, FORT); c.poly(46, 26, 38, 32, 38, 112, 46, 104)
    c.courbe('M53 72C54 84 56 96 60 97C64 96 66 84 67 72C62 68 58 68 53 72'); c.courbe('M55 69C54 60 52 56 49 54', MOYEN); c.courbe('M65 69C66 60 68 56 71 54', MOYEN); c.point(57, 77, 1.5); c.point(63, 77, 1.5); c.ligne(58, 91, 62, 91, w=FIN)

@dessin('maths/stat/bayes/diagnostic')                # une loupe sur une foule de points
def _(c):
    c.rond(50, 50, 34, FORT); c.ligne(75, 75, 106, 106, w=FORT); c.ligne(79, 71, 110, 102, w=MOYEN); c.ligne(106, 106, 110, 102, w=MOYEN)
    for y in range(5):
        for x in range(5):
            X, Y = 28 + 11 * x, 28 + 11 * y
            if (X - 50) ** 2 + (Y - 50) ** 2 < 28 ** 2:
                if (x, y) in ((3, 1), (1, 3)): c.point(X, Y, 3.6)
                else: c.rond(X, Y, 2.8, FIN)

@dessin('maths/stat/bayes/cerveau')                   # un œil qui voit une bosse
def _(c):
    c.courbe('M8 62C28 32 72 28 96 60', FORT); c.courbe('M8 62C30 88 72 90 96 60', FORT); c.rond(54, 59, 17, FORT); c.rond(54, 59, 7, MOYEN); c.point(54, 59, 5)
    for a in range(200, 345, 22): c.ligne(54 + 47 * cos(rad(a)), 62 + 34 * sin(rad(a)), 54 + 55 * cos(rad(a)), 62 + 43 * sin(rad(a)), w=FIN)
    c.g(106, 34, '?', 22); c.courbe('M40 100C50 106 62 106 72 100', FIN)

@dessin('maths/stat/bayes/apocalypse')                # la maison numéro 7 et la comète
def _(c):
    c.ligne(6, 106, 114, 106, w=FORT); c.rect(20, 62, 46, 44, FORT); c.brise(13, 64, 43, 36, 73, 64, w=FORT); c.g(43, 78, '7', 24); c.rect(37, 90, 12, 16, FIN)
    c.rect(82, 80, 22, 26, MOYEN); c.brise(78, 81, 93, 67, 108, 81, w=MOYEN); c.rect(89, 92, 8, 14, FIN)
    c.rond(82, 38, 7, FORT); c.courbe('M88 34C98 26 104 20 112 8', MOYEN); c.courbe('M85 31C92 22 96 16 101 6', FIN); c.courbe('M89 40C100 34 108 28 115 20', FIN)

from encre import *

@dessin('info/algorithmique')                         # un organigramme et sa boucle
def _(c):
    c.rect(38, 8, 44, 20); c.fleche(60, 29, 60, 41, t=5)
    c.poly(60, 42, 86, 60, 60, 78, 34, 60, w=FORT); c.g(60, 60, '?', 16)
    c.fleche(60, 79, 60, 91, t=5); c.rect(38, 92, 44, 18)
    c.brise(87, 60, 104, 60, 104, 18); c.fleche(104, 18, 84, 18, t=6)

@dessin('info/ordinateur')                            # un vieil écran, un clavier
def _(c):
    c.rect(20, 10, 80, 60, FORT); c.rect(28, 18, 64, 44, FIN)
    c.brise(36, 28, 44, 34, 36, 40, w=FORT); c.ligne(48, 42, 60, 42, w=FORT)
    for y, l in ((50, 34), (56, 22)): c.ligne(36, y, 36 + l, y, w=FIN)
    c.brise(48, 71, 45, 80, 75, 80, 72, 71)
    c.poly(18, 88, 102, 88, 112, 108, 8, 108)
    for y, a, b in ((93, 20, 100), (98, 17, 103), (103, 15, 105)): c.tirets([(a, y), (b, y)], MOYEN, 5, 3)

@dessin('info/ia')                                    # un réseau de neurones
def _(c):
    A = [(18, y) for y in (28, 60, 92)]; B = [(60, y) for y in (14, 44, 76, 106)]; D = [(102, y) for y in (42, 78)]
    for p in A + B + D: c.rond(*p, 8); c.devant(disque=(*p, 8.6))
    for a, b in ((A, B), (B, D)):
        for i, p in enumerate(a):
            for j, q in enumerate(b): c.trait([p, q], MOYEN if (i + j) % 3 == 0 else FIN)

@dessin('info/tsi')                                   # une page de code et un crayon
def _(c):
    c.brise(22, 10, 74, 10, 90, 26, 90, 58, w=FORT); c.brise(66, 110, 22, 110, 22, 10, w=FORT); c.brise(74, 10, 74, 26, 90, 26)
    for y, x, l in ((28, 30, 26), (40, 38, 34), (52, 46, 26), (64, 46, 18), (76, 38, 22), (88, 30, 30)): c.ligne(x, y, x + l, y, w=MOYEN)
    c.brise(70, 98, 72, 88, 100, 60, 108, 68, 80, 96, 70, 98); c.ligne(72, 88, 80, 96, w=FIN); c.ligne(95, 65, 103, 73, w=FIN); c.point(71, 97, 1.8)

@dessin('info/algorithmique/rechercher')              # une loupe sur une rangée de cases
def _(c):
    c.rond(66, 44, 26, FORT); c.arc(66, 44, 22, a0=195, a1=250, w=FIN); c.brise(83, 65, 89, 60, 112, 88, 105, 94, 83, 65)
    for x in (54, 78): c.ligne(x, 33, x, 57)
    c.ligne(46, 33, 86, 33); c.ligne(46, 57, 86, 57); c.g(66, 45, '7', 16)
    c.devant(disque=(66, 44, 27.5)); c.rect(6, 33, 108, 24)
    for x in (18, 30): c.ligne(x, 33, x, 57)
    c.fleche(10, 72, 36, 72, FIN, 5)
    for x in (12, 24): c.point(x, 45, 1.8)

@dessin('info/algorithmique/complexite')              # des coûts qui grandissent plus ou moins vite
def _(c):
    c.axes(16, 102, 112, 10)
    c.fn(lambda x: 100 - (x - 18) ** 2 / 20, 18, 58, FORT); c.fn(lambda x: 100 - 1.05 * (x - 18) * (.4 + (x - 18) / 150), 18, 102)
    c.fn(lambda x: 100 - 9 * math.log(1 + (x - 18) / 5), 18, 104); c.tirets([(18, 88), (106, 88)])
    c.point(44, 66, 3); c.tirets([(44, 66), (44, 102)])

@dessin('info/algorithmique/recursivite')             # les tours de Hanoï
def _(c):
    c.ligne(6, 98, 114, 98, w=FORT); c.hachures(8, 98, 114, 98)
    for y, l in ((90, 17), (82, 13), (74, 9)): c.rect(26 - l, y, 2 * l, 8)
    c.ligne(26, 74, 26, 42); c.ligne(62, 98, 62, 42); c.ligne(97, 98, 97, 42)
    c.rect(56, 90, 12, 8); c.courbef('M26 36C30 10 58 10 61 36', MOYEN, 7); c.tirets(chemin('M62 34C66 14 92 14 96 34'))

@dessin('info/algorithmique/trier')                   # des barres que l'on range
def _(c):
    c.ligne(8, 100, 112, 100)
    for i, h in enumerate((16, 28, 62, 50, 40, 72)): c.rect(12 + 17 * i, 100 - h, 11, h, FORT if i in (2, 4) else MOYEN)
    for i in (2, 4): c.hachures(12 + 17 * i, 102 - (62 if i == 2 else 40), 12 + 17 * i, 98, 11, -6, 9)
    c.courbef('M52 30C56 8 78 8 86 50', MOYEN, 7)

@dessin('info/algorithmique/graphes')                 # un graphe et un plus court chemin
def _(c):
    S = [(14, 60), (42, 22), (44, 94), (76, 50), (82, 102), (106, 24)]
    for k, p in enumerate(S): c.rond(*p, 7.5); c.devant(disque=(*p, 8.4))
    for a, b, f in ((0, 1, 0), (0, 2, 1), (1, 3, 0), (2, 3, 1), (2, 4, 0), (3, 4, 0), (1, 5, 0), (3, 5, 1)): c.trait([S[a], S[b]], 3.2 if f else FIN)
    c.nu(); c.point(14, 60, 3); c.point(106, 24, 3)

@dessin('info/algorithmique/gloutons-dynamique')      # des piles de pièces : rendre la monnaie
def _(c):
    for x, n, r in ((24, 2, 17), (60, 6, 15), (96, 4, 13)):
        y = 96 - 9 * n; c.arc(x, y, r, 5, w=FORT); c.ligne(x - r, y, x - r, 96); c.ligne(x + r, y, x + r, 96)
        for k in range(1, n + 1): c.arc(x, y + 9 * k, r, 5, a0=2, a1=178)
    c.g(24, 58, '7', 15); c.g(60, 22, '2', 15); c.g(96, 42, '1', 15); c.ligne(6, 107, 114, 107, w=FIN)

@dessin('info/algorithmique/explorer')                # une dame sur son échiquier
def _(c):
    c.brise(44, 74, 52, 48, 40, 22, 52, 34, 60, 14, 68, 34, 80, 22, 68, 48, 76, 74, w=FORT)
    for p in ((40, 19), (60, 11), (80, 19)): c.rond(*p, 3)
    c.ligne(50, 49, 70, 49); c.arc(60, 76, 19, 5, w=FORT); c.devant(ellipse=(60, 77, 20, 6)); c.devant(44, 74, 52, 48, 68, 48, 76, 74)
    c.poly(26, 64, 94, 64, 114, 108, 6, 108)
    P = lambda u, v: (26 - 20 * v + u * (68 + 40 * v), 64 + 44 * v)
    for k in (1, 2, 3): c.trait([P(k / 4, 0), P(k / 4, 1)], FIN)
    V = [0, .2, .43, .7, 1]
    for v in V[1:4]: c.trait([P(0, v), P(1, v)], FIN)
    for i in range(4):
        for j in range(4):
            if (i + j) % 2:
                for t in (.25, .5, .75): c.trait([P((i + t) / 4, V[j] + .02), P((i + t - .18) / 4, V[j + 1] - .02)], .9)

@dessin('info/algorithmique/prouver')                 # une boucle qui s'arrête et qui calcule juste
def _(c):
    c.f([(60 + 44 * math.cos(math.radians(a)), 62 + 44 * math.sin(math.radians(a))) for a in range(-60, 236, 6)], FORT, 10)
    c.g(60, 60, '✓', 48, 3.4);
    for a in (0, 90, 180): t = math.radians(a); c.ligne(60 + 36 * math.cos(t), 62 + 36 * math.sin(t), 60 + 40 * math.cos(t), 62 + 40 * math.sin(t), w=MOYEN)

@dessin('info/algorithmique/nombres')                 # une addition en base 2 qui déborde
def _(c):
    for y, t in ((34, '1011'), (62, '0110')):
        for i, d in enumerate(t): c.rect(32 + 19 * i, y - 12, 19, 24); c.g(41.5 + 19 * i, y, d, 14)
    c.g(18, 62, '+', 14); c.ligne(10, 82, 112, 82, w=FORT)
    for i, d in enumerate('10001'): c.g(22.5 + 19 * i, 98, d, 14)
    c.courbef('M50 18C46 6 30 6 26 16', FIN, 5); c.rond(22.5, 98, 11, FIN)

@dessin('info/algorithmique/images')                  # un noyau 3 x 3 glisse sur un tableau de pixels et remplit une case
def _(c):
    for k in range(6): c.ligne(8, 12 + 13 * k, 73, 12 + 13 * k, w=FIN); c.ligne(8 + 13 * k, 12, 8 + 13 * k, 77, w=FIN)
    for i, j in ((0, 3), (1, 3), (1, 2), (2, 2), (2, 1), (3, 1), (3, 0), (4, 0), (4, 1)): x, y = 8 + 13 * i, 12 + 13 * j; [c.ligne(x + 2 + d, y + 11, x + 5 + d, y + 2, w=FIN) for d in (0, 3, 6)]
    c.rect(21, 25, 39, 39, FORT); c.fleche(62, 58, 84, 84, t=7); c.rect(85, 85, 22, 22, FORT); [c.ligne(88 + d, 104, 94 + d, 88, w=FIN) for d in (0, 4, 8)]

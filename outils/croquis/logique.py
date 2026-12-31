from encre import *

def balance(c, d=8):
    c.ligne(60, 18, 60, 102, w=FORT); c.ligne(40, 104, 80, 104, w=FORT); c.point(60, 18, 3)
    c.ligne(18, 30 + d, 102, 30 - d, w=FORT)
    for x, y in ((18, 30 + d), (102, 30 - d)):
        c.ligne(x, y, x - 13, y + 36, w=FIN); c.ligne(x, y, x + 13, y + 36, w=FIN); c.arc(x, y + 36, 15, 8, a0=0, a1=180); c.ligne(x - 15, y + 36, x + 15, y + 36)

@dessin('logique/propositions')                       # deux interrupteurs en série : p et q
def _(c):
    c.ampoule(92, 30, 14); c.brise(92, 59, 92, 98, 14, 98, 14, 72); c.brise(14, 66, 14, 44, 26, 44)
    c.ligne(6, 72, 22, 72, w=FORT); c.ligne(9, 66, 19, 66)
    for x, t in ((28, 'p'), (56, 'q')): c.point(x, 44, 2.6); c.point(x + 16, 44, 2.6); c.ligne(x, 44, x + 15, 35, w=FORT); c.g(x + 8, 58, t, 13)
    c.ligne(44, 44, 56, 44); c.brise(72, 44, 78, 44, 78, 64, 92, 64)
    for a in (-150, -90, -30): t = math.radians(a); c.ligne(92 + 19 * math.cos(t), 29 + 19 * math.sin(t), 92 + 25 * math.cos(t), 29 + 25 * math.sin(t), w=FIN)

@dessin('logique/modale')                             # le nécessaire et le possible
def _(c):
    c.rect(10, 34, 40, 40, FORT); c.poly(88, 28, 111, 54, 88, 80, 65, 54, w=FORT)
    c.g(30, 54, 'p', 18); c.g(88, 54, 'p', 18)
    c.courbef('M30 28C40 8 76 6 86 22', MOYEN, 7); c.courbef('M86 86C76 104 42 104 31 81', FIN, 6)

@dessin('logique/predicats')
def _(c):
    c.g(34, 46, '∀', 52, 3); c.g(86, 46, '∃', 52, 3); c.g(34, 94, 'x', 20); c.g(86, 94, 'x', 20)

@dessin('logique/prouvabilite')                       # l'arithmétique qui parle d'elle-même
def _(c):
    A = [(a, 60 + 44 * math.cos(math.radians(a)), 60 + 44 * math.sin(math.radians(a))) for a in range(-52, 262, 4)]
    e = lambda a: 6.5 * min(1, (a + 60) / 90)
    for s in (-1, 1): c.trait([(60 + (44 + s * e(a)) * math.cos(math.radians(a)), 60 + (44 + s * e(a)) * math.sin(math.radians(a))) for a, _, _ in A], MOYEN)
    c.courbe('M47 8C56 2 72 6 82 18C88 24 82 28 76 26C68 22 58 26 48 24', FORT); c.point(66, 13, 2.2)
    for a in range(0, 250, 16): t = math.radians(a); c.trait([(60 + 40.5 * math.cos(t), 60 + 40.5 * math.sin(t)), (60 + 44 * math.cos(t + .1), 60 + 44 * math.sin(t + .1)), (60 + 47.5 * math.cos(t), 60 + 47.5 * math.sin(t))], .9, .2)
    c.rect(48, 48, 24, 24, FORT); c.rect(54, 54, 12, 12)

@dessin('logique/paradoxes')                          # le triangle de Penrose
def _(c):
    d = (0, 7, 18, 29); n = [(math.cos(math.radians(a)), math.sin(math.radians(a))) for a in (90, 210, 330)]
    def P(k, a, m, b):                                # rencontre du trait a du côté k et du trait b du côté m
        (p, q), (r, t) = n[k % 3], n[m % 3]; D = p * t - q * r
        return 60 + (d[a] * t - q * d[b]) / D, 66 + (p * d[b] - d[a] * r) / D
    for k in range(3):
        c.trait([P(k, 1, k + 1, 2), P(k, 1, k + 2, 1)], MOYEN); c.trait([P(k, 2, k + 2, 3), P(k, 2, k + 1, 2)], MOYEN)
        c.trait([P(k, 3, k + 2, 2), P(k, 3, k + 1, 2)], FORT); c.trait([P(k + 2, 3, k, 2), P(k, 3, k + 2, 2)], FORT)

@dessin('logique/bayesianisme')                       # les indices font pencher la balance
def _(c):
    balance(c)
    for x, y in ((11, 69), (20, 70), (27, 68), (15, 62), (23, 62), (19, 55)): c.rond(x, y, 3.6)
    c.rond(102, 53, 3.6); c.g(60, 8, '?', 13)

@dessin('logique/modale/syntaxe-semantique')          # des mondes possibles et leurs flèches
def _(c):
    M = ((28, 34, 'p'), (92, 34, '¬p'), (60, 90, 'p'))
    for x, y, t in M: c.rond(x, y, 17, FORT); c.g(x, y, t, 15)
    c.fleche(47, 30, 73, 30); c.fleche(73, 40, 47, 40, FIN); c.fleche(83, 52, 71, 72); c.fleche(37, 52, 49, 72)
    c.courbef('M46 102C28 116 22 92 41 89', FIN, 6)

@dessin('logique/modale/systemes')                    # des systèmes emboîtés, de K à S5
def _(c):
    for x, y, l, h, t in ((8, 12, 104, 96, 'S5'), (16, 38, 80, 62, 'S4'), (24, 64, 46, 30, 'K')): c.rect(x, y, l, h, FORT if t == 'K' else MOYEN)
    c.g(47, 79, 'K', 18); c.g(76, 52, 'S4', 14); c.g(92, 25, 'S', 14); c.brise(108, 18, 101, 18, 100, 24, w=1.5); c.courbe('M100 24C110 22 112 33 100 32', 1.5)

@dessin('logique/modale/logiques')                    # une boîte, cinq lectures
def _(c):
    c.rect(44, 44, 32, 32, FORT)
    for k in range(5):
        t = math.radians(72 * k - 90); u, v = math.cos(t), math.sin(t); x, y = 60 + 46 * u, 62 + 46 * v
        c.fleche(60 + 26 * u, 62 + 24 * v, 60 + 36 * u, 62 + 36 * v, t=5)
        if k == 0: c.g(x, y, '!', 14)
        if k == 1: c.horloge(x, y, 8, 0, 100)
        if k == 2: c.g(x, y, '?', 14)
        if k == 3: c.g(x, y, '⊢', 14)
        if k == 4: c.arc(x, y, 8, 4.5); c.point(x, y, 2.6)

@dessin('logique/paradoxes/berry')                    # un livre dont une phrase renvoie à elle-même
def _(c):
    for s in (-1, 1):
        f = lambda x: 60 + s * x
        c.trait([(f(a), b) for a, b in chemin('M0 40C12 30 34 30 50 36L50 96C34 90 12 90 0 100')], FORT)
        for y in (50, 60, 70, 80):
            if s < 0: c.trait([(f(8), y), (f(42), y - 3)], FIN)
    c.ligne(60, 40, 60, 100); c.trait([(68, 60), (100, 57)], FORT); c.courbef('M102 56C118 34 90 14 78 26C72 34 74 44 78 52', MOYEN, 7)
    c.ligne(68, 72, 90, 70, w=FIN); c.ligne(68, 82, 84, 80, w=FIN)

@dessin('logique/paradoxes/hempel')                   # un corbeau
def _(c):
    c.courbe('M22 34C30 18 50 18 54 34C60 48 82 56 112 86C96 84 88 86 78 86C54 88 36 76 36 52C36 44 32 40 22 34', FORT)
    c.courbe('M22 34C14 34 10 36 6 40C14 41 24 42 33 44', MOYEN); c.point(38, 32, 2.4)
    c.courbe('M50 50C58 72 74 78 94 80', MOYEN); c.courbe('M56 62C64 70 74 72 84 73', FIN); c.courbe('M44 56C46 66 52 74 58 78', FIN)
    c.ligne(58, 87, 54, 102); c.ligne(68, 87, 66, 102)
    for x in (54, 66): c.brise(x - 6, 104, x, 102, x + 6, 104, w=FIN)
    c.ligne(20, 106, 104, 104, w=FORT)

@dessin('logique/paradoxes/newcomb')                  # une boîte ouverte, une boîte fermée
def _(c):
    c.boite(66, 48, 34, 44, 12, FORT); c.g(83, 70, '?', 26)
    c.rect(10, 60, 36, 32, FORT); c.brise(10, 60, 2, 46); c.brise(46, 60, 54, 46); c.brise(10, 60, 18, 50, 38, 50, 46, 60, w=FIN)
    c.arc(28, 78, 9, 5); c.arc(28, 73, 9, 5, a0=0, a1=370); c.ligne(19, 73, 19, 78); c.ligne(37, 73, 37, 78)
    c.ligne(4, 93, 116, 93)
    for x in (22, 28, 34): c.ligne(x, 42, x, 34, w=FIN)

@dessin('logique/predicats/langage')                  # des objets et une relation entre eux
def _(c):
    c.arc(30, 60, 20, 42, w=FORT); c.arc(90, 60, 20, 42, w=FORT)
    A = [(30, 34), (28, 60), (32, 86)]; B = [(90, 44), (90, 74)]
    for p in A + B: c.point(*p, 3.2)
    for a, b in ((0, 0), (1, 0), (2, 1)): p, q = A[a], B[b]; c.trait([(p[0] + 5, p[1]), (q[0] - 6, q[1])], MOYEN); c.pointe([p, (q[0] - 5, q[1])], 6)

@dessin('logique/predicats/preuve')                   # un arbre de preuve
def _(c):
    c.ligne(12, 44, 52, 44); c.ligne(68, 44, 108, 44); c.ligne(24, 78, 96, 78, w=FORT)
    c.g(24, 30, '⊢', 14); c.ligne(33, 30, 44, 30, w=FIN); c.g(80, 30, '⊢', 14); c.ligne(89, 30, 100, 30, w=FIN)
    c.g(26, 62, '⊢', 14); c.g(42, 62, 'p', 13); c.g(82, 62, '⊢', 14); c.g(98, 62, 'q', 13)
    c.g(46, 97, '⊢', 18); c.g(66, 96, '∀', 18); c.g(82, 98, 'x', 16)

@dessin('logique/propositions/syntaxe')               # l'arbre d'une formule
def _(c):
    N = (((60, 22), '→'), ((34, 58), '∧'), ((88, 58), 'r'), ((16, 96), 'p'), ((52, 96), 'q'))
    for p, t in N: c.rond(*p, 12, FORT if t in '→∧' else MOYEN); c.g(p[0], p[1] - (1 if t in 'pq' else 0), t, 12); c.devant(disque=(*p, 13))
    for a, b in ((0, 1), (0, 2), (1, 3), (1, 4)): c.trait([N[a][0], N[b][0]], MOYEN)

@dessin('logique/propositions/semantique')            # une table de vérité
def _(c):
    c.ligne(14, 32, 106, 32, w=FORT); c.ligne(74, 10, 74, 110, w=FORT); c.ligne(44, 12, 44, 110, w=FIN)
    c.g(29, 19, 'p', 14); c.g(59, 19, 'q', 14); c.g(91, 21, '∧', 14)
    for i, (a, b) in enumerate(('00', '01', '10', '11')): c.g(29, 44 + 19 * i, a, 12); c.g(59, 44 + 19 * i, b, 12); c.g(91, 44 + 19 * i, str(int(a) * int(b)), 12)
    c.rond(91, 101, 11, MOYEN)

@dessin('logique/propositions/preuve')                # une implication en entraîne une autre
def _(c):
    c.ligne(6, 100, 114, 100)
    def domino(x, a, w=MOYEN):
        t = math.radians(a); u, v = (math.sin(t), -math.cos(t)), (math.cos(t), math.sin(t)); q = [(x, 99)]
        for k, d in ((48, 0), (48, -9), (0, -9)): q.append((x + u[0] * k + v[0] * d, 99 + u[1] * k + v[1] * d))
        c.poly(*[z for p in q for z in p], w=w); m = [((q[0][z] + q[1][z]) / 2, (q[2][z] + q[3][z]) / 2) for z in (0, 1)]; c.ligne(m[0][0], m[1][0], m[0][1], m[1][1], w=FIN)
    for x, a in ((24, 40), (45, 27), (66, 14), (88, 0), (108, 0)): domino(x, a)
    c.courbef('M14 40C22 24 40 20 58 26', FORT, 8)

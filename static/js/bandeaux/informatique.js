/* ==========================================================================
   bandeaux/informatique.js : diviser pour régner, en une seule branche.
   À gauche, l'arbre de la récursivité : chaque rameau se divise en deux, quatre fois de suite.
   Au milieu, les seize rameaux deviennent les fils d'un réseau de tri (tri bitonique) : à chaque
   étage, des paires se comparent et se croisent si elles sont dans le mauvais ordre.
   À droite, les feuilles sortent rangées, du vert au bleu en passant par l'automne.

   Les croisements sont ceux du tri d'un tirage au hasard, refait à chaque passage.
   L'épaisseur des branches suit la règle de Léonard de Vinci : à chaque fourche, la somme des
   sections se conserve, donc la largeur est divisée par √2.
   Les fils d'un tirage sont peints une fois hors écran ; on ne fait ensuite que les dévoiler.
   ========================================================================== */
(function () {
    'use strict';
    if (!window.Bandeau) return;

    var N = 16, NIV = 4, DUREE = 11, PAUSE = 2.6,
        BOIS = [84, 82, 104],
        TEINTES = [[82, 128, 106], [146, 166, 88], [216, 172, 78], [208, 126, 78], [182, 82, 92], [126, 86, 138], [72, 106, 158]];
    function melange(a, b, f) { return a.map(function (c, k) { return Math.round(c + (b[k] - c) * f); }); }
    function rgb(c, a) { return 'rgba(' + c.join(',') + ',' + (a === undefined ? 1 : a) + ')'; }
    function teinte(v) {
        var x = v / (N - 1) * (TEINTES.length - 1), i = Math.min(Math.floor(x), TEINTES.length - 2);
        return melange(TEINTES[i], TEINTES[i + 1], x - i);
    }
    function lisse(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }

    // étages du tri bitonique : listes de paires (haut, bas), toutes dans le même sens
    var E = (function () {
        var R = [], k, j, i, s;
        for (k = 2; k <= N; k *= 2) {
            for (s = [], i = 0; i < N; i++) if (i % k < k / 2) s.push([i, i - i % k + k - 1 - i % k]);
            R.push(s);
            for (j = k / 2; j >= 2; j /= 2) {
                for (s = [], i = 0; i < N; i++) if (i % j < j / 2) s.push([i, i + j / 2]);
                R.push(s);
            }
        }
        return R;
    })();

    var L, H, d, pas, haut, trait, XA, X, fin, fond, ancien, neuf, depart, folioles;

    function ligne(n) { return haut + (n + 0.5) * pas; }
    function noeud(k, n) {                          // ordonnée du rameau qui porte la ligne n, au niveau k
        var t = N >> k, i = Math.floor(n / t) * t;
        // l'arbre ondule un peu : ses premières fourches ne tombent pas pile au milieu
        return ligne(i + (t - 1) / 2) + (k < NIV ? pas * [0.9, -0.55, 0.3, 0][k] * (k ? Math.cos(i * 1.7 + k) : 1) : 0);
    }

    function tirage() {
        var p = [], i, j, t, pos, s;
        for (i = 0; i < N; i++) p.push(i);
        for (i = N - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = p[i]; p[i] = p[j]; p[j] = t; }
        // places[v] : la ligne du nombre v avant chaque étage
        var places = p.map(function () { return []; });
        for (s = 0; s <= E.length; s++) {
            for (pos = 0; pos < N; pos++) places[p[pos]].push(pos);
            if (s < E.length) E[s].forEach(function (c) { if (p[c[0]] > p[c[1]]) { t = p[c[0]]; p[c[0]] = p[c[1]]; p[c[1]] = t; } });
        }
        return places;
    }
    function hauteur(pl, x) {                       // ordonnée du nombre à l'abscisse x, de la racine à la feuille
        var k, s, a, b;
        for (k = 0; k < NIV; k++) if (x < XA[k + 1]) {
            a = noeud(k, pl[0]); b = noeud(k + 1, pl[0]);
            return a + (b - a) * lisse((x - XA[k]) / (XA[k + 1] - XA[k]));
        }
        for (s = 0; s < E.length; s++) if (x < X[s][1]) {
            return ligne(pl[s] + (pl[s + 1] - pl[s]) * lisse((x - X[s][0]) / (X[s][1] - X[s][0])));
        }
        return ligne(pl[E.length]);
    }
    function surface() {
        var c = document.createElement('canvas');
        c.width = Math.ceil(L * d); c.height = Math.ceil(H * d);
        var g = c.getContext('2d'); g.scale(d, d);
        return { c: c, g: g };
    }
    // branche effilée, de (x0, y0) à (x1, y1)
    function branche(g, x0, y0, x1, y1, e0, e1, style) {
        var i, u, n = 20, bas = [], x, y, e, p, q;
        g.beginPath();
        for (i = 0; i <= n; i++) {
            u = i / n; x = x0 + (x1 - x0) * u; y = y0 + (y1 - y0) * lisse(u); e = (e0 + (e1 - e0) * lisse(u * 1.25)) / 2;
            p = (y1 - y0) * 6 * u * (1 - u) / (x1 - x0); q = Math.hypot(1, p);
            g[i ? 'lineTo' : 'moveTo'](x + p / q * e, y - e / q); bas.push([x - p / q * e, y + e / q]);
        }
        bas.reverse().forEach(function (b) { g.lineTo(b[0], b[1]); });
        g.closePath(); g.fillStyle = style; g.fill();
    }
    function troncon(g, pl, s, x0, x1) {            // un fil, à l'étage s : droit, puis courbe, puis droit
        var a = ligne(pl[s]), b = ligne(pl[s + 1]), i, u;
        g.beginPath(); g.moveTo(x0, a); g.lineTo(X[s][0], a);
        if (a !== b) for (i = 1; i <= 20; i++) { u = i / 20; g.lineTo(X[s][0] + (X[s][1] - X[s][0]) * u, a + (b - a) * lisse(u)); }
        g.lineTo(x1, b);
    }
    function cabler() {
        var places = tirage(), A = surface(), g = A.g, s, v, t = NIV - 1;
        // dernier rameau : le bois prend peu à peu la couleur du fil
        for (v = 0; v < N; v++) {
            var n = places[v][0], q = g.createLinearGradient(XA[t] + (XA[NIV] - XA[t]) * 0.25, 0, XA[NIV], 0);
            q.addColorStop(0, rgb(BOIS)); q.addColorStop(1, rgb(teinte(v)));
            branche(g, XA[t], noeud(t, n), XA[NIV], ligne(n), trait * Math.SQRT2, trait, q);
        }
        for (s = 0; s < E.length; s++) {
            var x0 = s ? X[s - 1][1] : XA[NIV], x1 = s === E.length - 1 ? fin : X[s][1];
            // les fils droits dessous ; ceux qui se croisent dessus, détourés à la couleur du papier
            places.map(function (pl, v) { return [Math.abs(pl[s + 1] - pl[s]) * 100 + (pl[s + 1] > pl[s] ? 50 : 0), v]; })
                .sort(function (a, b) { return a[0] - b[0]; }).forEach(function (c) {
                    var pl = places[c[1]];
                    if (pl[s] !== pl[s + 1]) { troncon(g, pl, s, X[s][0], X[s][1]); g.strokeStyle = '#F5F0E5'; g.lineWidth = trait * 1.9; g.stroke(); }
                    troncon(g, pl, s, x0 - 0.5, x1); g.strokeStyle = rgb(teinte(c[1])); g.lineWidth = trait; g.stroke();
                });
        }
        return { places: places, c: A.c };
    }

    function feuille(g, x, y, l, ang, coul, ouv) {  // limbe en amande et nervure ; ouv : de 0 (bourgeon) à 1
        if (ouv <= 0.02) return;
        g.save(); g.translate(x, y); g.rotate(ang); g.scale(l * (0.35 + 0.65 * ouv), l * ouv * 0.8);
        g.fillStyle = rgb(coul); g.beginPath(); g.moveTo(0, 0);
        g.bezierCurveTo(0.22, -0.40, 0.68, -0.36, 1, 0); g.bezierCurveTo(0.68, 0.36, 0.22, 0.40, 0, 0); g.fill();
        g.fillStyle = 'rgba(255,255,255,.17)'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(0.22, -0.40, 0.68, -0.36, 1, 0); g.fill();
        g.strokeStyle = 'rgba(255,252,240,.55)'; g.lineWidth = 0.045; g.beginPath(); g.moveTo(0.04, 0); g.lineTo(0.86, 0); g.stroke();
        g.restore();
    }

    function peindreFond() {
        fond = surface();
        var g = fond.g, q = g.createLinearGradient(0, 0, L, H), k, i, s;
        q.addColorStop(0, '#F8F3E8'); q.addColorStop(0.55, '#F5F0E5'); q.addColorStop(1, '#EEF0EC');
        g.fillStyle = q; g.fillRect(0, 0, L, H);
        [[0.06, 0.95, '146,166,88', 0.16], [0.52, -0.05, '216,172,78', 0.13], [0.98, 0.9, '72,106,158', 0.13]].forEach(function (t) {
            var r = g.createRadialGradient(t[0] * L, t[1] * H, 0, t[0] * L, t[1] * H, H * 0.95);
            r.addColorStop(0, 'rgba(' + t[2] + ',' + t[3] + ')'); r.addColorStop(1, 'rgba(' + t[2] + ',0)');
            g.fillStyle = r; g.fillRect(0, 0, L, H);
        });
        // comparateurs, comme sur un schéma de réseau de tri : un trait fin entre deux points
        E.forEach(function (et, s) {
            var larg = et[0][1] - et[0][0] > 1 ? Math.min(et[0][1] - et[0][0] + 1 >> 1, 8) : 1;
            et.forEach(function (c) {
                var x = X[s][0] + (X[s][1] - X[s][0]) * (larg < 2 ? 0.5 : 0.2 + 0.6 * (c[0] % larg) / (larg - 1));
                g.strokeStyle = g.fillStyle = 'rgba(84,82,104,.16)'; g.lineWidth = 0.8;
                g.beginPath(); g.moveTo(x, ligne(c[0])); g.lineTo(x, ligne(c[1])); g.stroke();
            });
        });
        // l'arbre : le tronc, puis les branches jusqu'à l'avant-dernière fourche
        branche(g, -2, noeud(0, 0) + pas * 0.35, XA[0] + 1, noeud(0, 0), trait * 5.2, trait * 4, rgb(BOIS));
        for (k = 0; k < NIV - 1; k++) for (i = 0; i < 1 << k + 1; i++) {
            var n = i * (N >> k + 1), e = trait * Math.pow(Math.SQRT2, NIV - k);
            branche(g, XA[k], noeud(k, n), XA[k + 1], noeud(k + 1, n), e, e / Math.SQRT2, rgb(BOIS));
        }
        // petites feuilles le long des branches
        folioles = [];
        for (k = 0; k < NIV; k++) for (i = 0; i < 1 << k + 1; i++) {
            if (k === 3 && i % 3 || k === 2 && i % 2) continue;
            s = (i + k) % 2 ? 1 : -1;
            var u = 0.50 + 0.17 * Math.sin(i * 2.3 + k), m = i * (N >> k + 1), a = noeud(k, m), b = noeud(k + 1, m);
            folioles.push({ x: XA[k] + (XA[k + 1] - XA[k]) * u, y: a + (b - a) * lisse(u) + s * trait * 0.5 * Math.pow(Math.SQRT2, NIV - k - 1) * 0.8,
                l: pas * (1.15 - 0.13 * k), a: s * (0.85 + 0.25 * Math.sin(i * 3.1)), c: melange(TEINTES[0], TEINTES[1], 0.5 + 0.5 * Math.sin(i * 1.9 + k)) });
        }
    }

    function taille(e) {
        L = e.L; H = e.H; d = e.d;
        haut = H * 0.065; pas = (H - 2 * haut) / N; trait = pas * 0.25;
        XA = [0.03, 0.108, 0.174, 0.23, 0.276].map(function (x) { return x * L; });
        fin = L - pas * 2.9;
        // un étage est d'autant plus large que ses fils se croisent loin
        var poids = E.map(function (et) { return 1 + 0.9 * Math.sqrt(et[0][1] - et[0][0]); }),
            total = poids.reduce(function (a, b) { return a + b; }, 0), x = XA[NIV] + pas * 0.3, u = (fin - x) / total;
        X = poids.map(function (p) { var a = x; x += p * u; return [a + p * u * 0.10, a + p * u * 0.90]; });
        peindreFond();
        ancien = cabler(); neuf = cabler();
        depart = e.t - DUREE * 0.56;
    }

    function bande(ctx, img, a, b) {
        a = Math.max(0, a); b = Math.min(L, b);
        var sa = Math.round(a * d), sb = Math.min(img.width, Math.round(b * d));
        if (sb > sa) ctx.drawImage(img, sa, 0, sb - sa, img.height, sa / d, 0, (sb - sa) / d, img.height / d);
    }

    function dessine(ctx, e) {
        var s = e.t - depart, v, y;
        if (s > DUREE + PAUSE || s < 0) { ancien = neuf; neuf = cabler(); depart = e.t; s = 0; }
        var t = Math.min(1, s / DUREE), f = L * (-0.03 + 1.03 * t), arrive = fin / L / 1.03 + 0.03,
            efface = lisse(s / 1.4), reste = 1 - 0.74 * efface;
        ctx.drawImage(fond.c, 0, 0, L, H);
        ctx.globalAlpha = reste; bande(ctx, ancien.c, f, L);
        ctx.globalAlpha = 1; bande(ctx, neuf.c, 0, f);

        folioles.forEach(function (o, k) { feuille(ctx, o.x, o.y, o.l, o.a + 0.10 * Math.sin(e.t * 1.1 + k * 1.3), o.c, 1); });
        // feuilles du bout : repliées au départ d'un passage, elles s'ouvrent à l'arrivée de leur nombre
        for (v = 0; v < N; v++) {
            y = ligne(v);
            var ouv = Math.max(1 - 0.62 * efface, 0.38 + 0.62 * lisse((s / DUREE - arrive) * 7 - v * 0.05)),
                vent = 0.09 * Math.sin(e.t * 1.2 + v * 0.55), c = teinte(v);
            feuille(ctx, fin - pas * 0.25, y, pas * 1.05, -0.75 + vent, melange(c, [255, 255, 255], 0.16), ouv);
            feuille(ctx, fin - pas * 0.05, y, pas * 1.7, 0.06 + vent * 0.8, c, ouv);
        }
        // la sève : une goutte entre, se divise, et chaque nombre suit son fil
        if (f < fin && f > 0) {
            var r = trait * 1.12, g = lisse((f - XA[2]) / (XA[NIV] - XA[2]));
            for (v = 0; v < N; v++) {
                y = hauteur(neuf.places[v], f);
                ctx.fillStyle = rgb(melange(BOIS, teinte(v), g)); ctx.beginPath(); ctx.arc(f, y, r, 0, 7); ctx.fill();
                ctx.fillStyle = '#FFFDF6'; ctx.beginPath(); ctx.arc(f, y, r * 0.52, 0, 7); ctx.fill();
            }
        }
    }

    Bandeau.toile('bandeau-informatique', { taille: taille, dessine: dessine, debut: 0 });
})();

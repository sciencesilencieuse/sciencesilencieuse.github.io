/* ==========================================================================
   bandeaux/informatique.js : un réseau de tri bitonique, câblé en couleurs.
   32 nombres (16 sur un téléphone) entrent mélangés à gauche. Chaque étage compare
   des paires de fils et les croise si elles sont dans le mauvais ordre ; à droite,
   l'arc-en-ciel est rangé. Rien n'est truqué : les croisements dessinés sont ceux du
   tri d'un tirage au hasard, refait à chaque passage. Aux deux bouts, des voyants
   écrivent chaque nombre en binaire.
   Le câblage d'un tirage est peint une fois hors écran ; on ne fait ensuite que le dévoiler.
   ========================================================================== */
(function () {
    'use strict';
    if (!window.Bandeau) return;

    var TEINTES = [[255, 92, 92], [255, 150, 58], [255, 209, 64], [126, 217, 87], [38, 205, 170], [47, 169, 255], [112, 112, 255], [190, 92, 246], [255, 96, 190]];
    function teinte(v, clair) {
        var x = v * (TEINTES.length - 1), i = Math.min(Math.floor(x), TEINTES.length - 2), f = x - i, a = TEINTES[i], b = TEINTES[i + 1];
        return 'rgb(' + [0, 1, 2].map(function (k) {
            var c = a[k] + (b[k] - a[k]) * f;
            return Math.round(clair >= 0 ? c + (255 - c) * clair : c * (1 + clair));
        }).join(',') + ')';
    }

    // étages du tri bitonique : listes de paires (haut, bas), toutes dans le même sens
    function etages(N) {
        var E = [], k, j, i;
        for (k = 2; k <= N; k *= 2) {
            E.push([]);
            for (i = 0; i < N; i++) if (i % k < k / 2) E[E.length - 1].push([i, i - i % k + k - 1 - i % k]);
            for (j = k / 2; j >= 2; j /= 2) {
                E.push([]);
                for (i = 0; i < N; i++) if (i % j < j / 2) E[E.length - 1].push([i, i + j / 2]);
            }
        }
        return E;
    }

    var N, BITS, E, X, pas, haut, marge, L, H, d, fond, lueur, ancien, neuf, depart, duree, v0;

    function ligne(n) { return haut + (n + 0.5) * pas; }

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
    function hauteur(pl, x) {                      // ordonnée d'un fil à l'abscisse x
        if (x <= X[0][0]) return ligne(pl[0]);
        for (var s = 0; s < E.length; s++) {
            if (x < X[s][1]) {
                var u = Math.max(0, (x - X[s][0]) / (X[s][1] - X[s][0]));
                return ligne(pl[s] + (pl[s + 1] - pl[s]) * u * u * (3 - 2 * u));
            }
        }
        return ligne(pl[E.length]);
    }
    function surface() {
        var c = document.createElement('canvas');
        c.width = Math.ceil(L * d); c.height = Math.ceil(H * d);
        var g = c.getContext('2d'); g.scale(d, d);
        return { c: c, g: g };
    }
    function troncon(g, pl, s, x0, x1) {            // un fil, à l'étage s (droit avant, courbe pendant)
        var a = ligne(pl[s]), b = ligne(pl[s + 1]), i, u;
        g.beginPath(); g.moveTo(x0, a); g.lineTo(X[s][0], a);
        if (a !== b) for (i = 1; i <= 16; i++) { u = i / 16; g.lineTo(X[s][0] + (X[s][1] - X[s][0]) * u, a + (b - a) * u * u * (3 - 2 * u)); }
        g.lineTo(x1, b);
    }
    function voyants(g, pl, v, x, s) {
        for (var b = 0; b < BITS; b++) {
            var on = v >> (BITS - 1 - b) & 1, px = x + b * pas * 1.02, r = pas * 0.27;
            g.beginPath(); g.arc(px, ligne(pl[s]), r, 0, 7);
            if (on) { g.shadowColor = teinte(v / (N - 1), 0); g.shadowBlur = pas * d; g.fillStyle = teinte(v / (N - 1), 0.45); }
            else { g.shadowBlur = 0; g.fillStyle = 'rgba(120,140,200,.20)'; }
            g.fill(); g.shadowBlur = 0;
        }
    }
    function cabler() {
        var places = tirage(), A = surface(), B = surface(), g = A.g, k = B.g, ordre = [], v, s, fin = L - marge;
        for (v = 0; v < N; v++) ordre.push(v);
        ordre.sort(function (a, b) { return (a * 7 + 3) % N - (b * 7 + 3) % N; });      // qui passe dessus : mélangé, mais fixe
        g.lineJoin = k.lineJoin = 'round'; g.lineCap = k.lineCap = 'butt';      // les étages se raccordent bout à bout, sur une partie droite
        for (s = 0; s < E.length; s++) {
            var x0 = s ? X[s - 1][1] : marge, x1 = s === E.length - 1 ? fin : X[s][1];
            // les fils qui filent tout droit dessous, ceux qui se croisent dessus
            ordre.slice().sort(function (a, b) {
                return Math.abs(places[a][s + 1] - places[a][s]) - Math.abs(places[b][s + 1] - places[b][s]);
            }).forEach(function (v) {
                var pl = places[v], t = v / (N - 1), e = pas * 0.58;
                troncon(g, pl, s, x0, x1); g.strokeStyle = 'rgba(5,8,24,.85)'; g.lineWidth = e * 1.62; g.stroke();
                troncon(g, pl, s, x0 - 0.6, x1); g.strokeStyle = teinte(t, -0.38); g.lineWidth = e; g.stroke();
                g.strokeStyle = teinte(t, 0); g.lineWidth = e * 0.66; g.stroke();
                g.save(); g.translate(0, -e * 0.17); troncon(g, pl, s, x0 - 0.6, x1); g.strokeStyle = teinte(t, 0.62); g.lineWidth = e * 0.18; g.stroke(); g.restore();
                troncon(k, pl, s, x0, x1); k.strokeStyle = teinte(t, 0.1); k.globalAlpha = 0.35; k.lineWidth = e * 2.1; k.stroke();
                k.globalAlpha = 1; k.strokeStyle = teinte(t, 0.7); k.lineWidth = e * 0.5; k.stroke();
            });
        }
        for (v = 0; v < N; v++) {
            voyants(g, places[v], v, marge - pas * (BITS * 1.02 + 0.5), 0);
            voyants(g, places[v], v, fin + pas * 1.5, E.length);
        }
        return { places: places, fils: A.c, feu: B.c };
    }

    function peindreFond() {
        fond = surface();
        var g = fond.g, r = g.createLinearGradient(0, 0, L, H), i;
        r.addColorStop(0, '#0B1030'); r.addColorStop(0.5, '#141A48'); r.addColorStop(1, '#0A1B3A');
        g.fillStyle = r; g.fillRect(0, 0, L, H);
        [[0.2, 0.2, '90,60,220'], [0.62, 0.9, '10,140,170'], [0.95, 0.1, '200,50,140']].forEach(function (h) {
            var q = g.createRadialGradient(h[0] * L, h[1] * H, 0, h[0] * L, h[1] * H, H * 0.95);
            q.addColorStop(0, 'rgba(' + h[2] + ',.34)'); q.addColorStop(1, 'rgba(' + h[2] + ',0)');
            g.fillStyle = q; g.fillRect(0, 0, L, H);
        });
        // comparateurs : un trait vertical entre deux pastilles, comme sur les schémas de réseaux de tri
        E.forEach(function (et, s) {
            et.forEach(function (c, n) {
                var x = X[s][0] + (X[s][1] - X[s][0]) * (0.2 + 0.6 * (n % 8) / 7);
                g.strokeStyle = 'rgba(150,175,255,.13)'; g.lineWidth = 1;
                g.beginPath(); g.moveTo(x, ligne(c[0])); g.lineTo(x, ligne(c[1])); g.stroke();
            });
        });
    }

    function taille(e) {
        L = e.L; H = e.H; d = e.d;
        N = L > 560 ? 32 : 16; BITS = N === 32 ? 5 : 4;
        E = etages(N);
        haut = H * 0.05; pas = (H - 2 * haut) / N;
        marge = pas * (BITS * 1.02 + 2.2);
        // un étage est d'autant plus large que ses fils se croisent loin
        var poids = E.map(function (et) { return 1.1 + Math.sqrt(et[0][1] - et[0][0]); }),
            total = poids.reduce(function (a, b) { return a + b; }, 0), x = marge + pas, u = (L - 2 * marge - 2 * pas) / total;
        X = poids.map(function (p) { var a = x; x += p * u; return [a + p * u * 0.08, a + p * u * 0.92]; });
        peindreFond();
        // petite lueur ronde pour les têtes
        lueur = TEINTES.map(function (c) {
            var t = document.createElement('canvas'); t.width = t.height = 64;
            var g = t.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32), rgb = c.join(',');
            q.addColorStop(0, '#fff'); q.addColorStop(0.16, 'rgba(255,255,255,.95)'); q.addColorStop(0.34, 'rgba(' + rgb + ',.55)'); q.addColorStop(1, 'rgba(' + rgb + ',0)');
            g.fillStyle = q; g.fillRect(0, 0, 64, 64);
            return t;
        });
        duree = 7.5; v0 = null;
        ancien = cabler(); neuf = cabler();
        depart = e.t - duree * 0.52;
    }

    function bande(ctx, img, a, b) {
        a = Math.max(0, a); b = Math.min(L, b);
        if (b - a < 0.5) return;
        var sa = Math.round(a * d), sb = Math.min(img.width, Math.round(b * d));
        if (sb > sa) ctx.drawImage(img, sa, 0, sb - sa, img.height, sa / d, 0, (sb - sa) / d, img.height / d);
    }

    function dessine(ctx, e) {
        var t = (e.t - depart) / duree;
        if (t > 1.28 || t < 0) {                     // passage terminé : le nouveau tirage devient l'ancien
            ancien = neuf; neuf = cabler(); depart = e.t; t = 0;
        }
        var portee = L * 1.12, f = -0.04 * L + t * portee, v, i;
        ctx.drawImage(fond.c, 0, 0, L, H);
        ctx.globalAlpha = 0.62; bande(ctx, ancien.fils, f, L); ctx.globalAlpha = 1;
        bande(ctx, neuf.fils, 0, f);

        ctx.globalCompositeOperation = 'lighter';
        // traîne lumineuse derrière le front, puis des ondes qui parcourent les câbles déjà posés
        var n = 22, l = L * 0.2 / n;
        for (i = 0; i < n; i++) { ctx.globalAlpha = Math.pow(1 - i / n, 1.8) * 0.85; bande(ctx, neuf.feu, f - (i + 1) * l, f - i * l); }
        for (var o = 1; o < 4; o++) {
            var c = f - o * L * 0.33;
            for (i = -7; i <= 7; i++) { ctx.globalAlpha = 0.42 * Math.exp(-i * i / 14); bande(ctx, neuf.feu, c + i * L * 0.009, c + (i + 1) * L * 0.009); }
            c = f + o * L * 0.33 - L * 0.06;
            for (i = -7; i <= 7; i++) { ctx.globalAlpha = 0.24 * Math.exp(-i * i / 14); bande(ctx, ancien.feu, c + i * L * 0.009, c + (i + 1) * L * 0.009); }
        }
        // les nombres eux-mêmes, en tête
        if (f > marge && f < L - marge) {
            for (v = 0; v < N; v++) {
                var y = hauteur(neuf.places[v], f), r = pas * (1.45 + 0.25 * Math.sin(e.t * 9 + v * 1.7));
                ctx.globalAlpha = 1;
                ctx.drawImage(lueur[Math.round(v / (N - 1) * (TEINTES.length - 1))], f - r, y - r, 2 * r, 2 * r);
            }
        }
        ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }

    Bandeau.toile('bandeau-informatique', { taille: taille, dessine: dessine, debut: 0 });
})();

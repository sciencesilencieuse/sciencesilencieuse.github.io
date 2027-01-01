/* ==========================================================================
   bandeaux/logique.js : l'escalier de Penrose, au-dessus d'une mer de nuages.
   Chaque marche est plus basse que la précédente, et pourtant les billes reviennent
   à leur point de départ : des pas tous corrects, un ensemble impossible. C'est la
   forme même d'un paradoxe. Dans le ciel, un triangle impossible et l'un des dragons
   aux yeux bleus de la logique modale.

   Le truc : en perspective isométrique, (x+1, y+1, z+1) tombe au même point que (x, y, z).
   L'escalier monte de H en tout et s'avance de H vers nous, en x comme en y : sur le
   dessin, la boucle se referme. Avec 6, 6, 3 et 3 marches, H = 3 et chaque marche vaut 1/6.
   ========================================================================== */
(function () {
    'use strict';
    if (!window.Bandeau) return;

    var C = Math.sqrt(3) / 2, L, H, u, d, ox, oy, decor, ciel, nuages, marches, TAU = 2 * Math.PI;

    var CORAIL = { haut: '#FFEFD2', haut2: '#FFD9A8', droite: '#F58A6B', droite2: '#C04C78', gauche: '#C24C7E', gauche2: '#6B3A8C' },
        SARCELLE = { haut: '#D9F7E6', haut2: '#A5E6D2', droite: '#45BDAE', droite2: '#3A6DA6', gauche: '#1F8192', gauche2: '#4A3F8C' },
        OCRE = { haut: '#FFF2B8', haut2: '#FFE08A', droite: '#F6B53E', droite2: '#D8646A', gauche: '#D9772F', gauche2: '#8C3F80' };

    function P(x, y, z) { return [ox + (x - y) * C * u, oy + ((x + y) / 2 - z) * u]; }
    function poly(g, pts, style) {
        g.beginPath();
        pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); });
        g.closePath(); g.fillStyle = style; g.fill();
        g.strokeStyle = style; g.lineWidth = 0.6; g.lineJoin = 'round'; g.stroke();        // pas de filet entre deux faces voisines
    }
    function degrade(g, y0, y1, a, b) { var q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; }

    // un pavé droit vu en isométrie, de coin arrière (x, y), de dessus à la cote z
    function pave(g, x, y, z, dx, dy, dz, c, y1) {
        var a = P(x + dx, y, z), b = P(x + dx, y + dy, z), e = P(x, y + dy, z), o = P(x, y, z), h = dz * u,
            bas = function (p) { return [p[0], p[1] + h]; }, y0 = Math.min(a[1], e[1]);
        y1 = y1 || b[1] + h;
        poly(g, [e, b, bas(b), bas(e)], degrade(g, y0, y1, c.gauche, c.gauche2));
        poly(g, [b, a, bas(a), bas(b)], degrade(g, y0, y1, c.droite, c.droite2));
        poly(g, [o, a, b, e], degrade(g, o[1], b[1], c.haut, c.haut2));
    }
    // une baie en plein cintre : face 'd' (droite) ou 'g' (gauche), pied au point p, largeur l, hauteur h
    function baie(g, p, face, l, h, style) {
        g.save();
        if (face === 'd') g.transform(C * u, -0.5 * u, 0, -u, p[0], p[1]); else g.transform(C * u, 0.5 * u, 0, -u, p[0], p[1]);
        g.beginPath(); g.moveTo(0, 0); g.lineTo(0, h - l / 2); g.arc(l / 2, h - l / 2, l / 2, Math.PI, 0, true); g.lineTo(l, 0); g.closePath();
        g.fillStyle = style; g.fill(); g.restore();
    }
    function coupole(g, x, y, r, c, fleche) {
        var q = g.createRadialGradient(x - r * 0.35, y - r * 0.75, r * 0.1, x, y - r * 0.2, r * 1.25);
        q.addColorStop(0, c[0]); q.addColorStop(0.45, c[1]); q.addColorStop(1, c[2]);
        g.fillStyle = q; g.beginPath();
        g.moveTo(x - r, y); g.bezierCurveTo(x - r * 1.18, y - r * 0.95, x - r * 0.3, y - r * 1.15, x, y - r * 1.65);
        g.bezierCurveTo(x + r * 0.3, y - r * 1.15, x + r * 1.18, y - r * 0.95, x + r, y);
        g.ellipse(x, y, r, r * 0.42, 0, 0, Math.PI); g.fill();
        if (fleche) {
            g.strokeStyle = '#FFE08A'; g.lineWidth = Math.max(1, u * 0.06); g.beginPath(); g.moveTo(x, y - r * 1.6); g.lineTo(x, y - r * 2.15); g.stroke();
            g.fillStyle = '#FFE9A8'; g.beginPath(); g.arc(x, y - r * 1.85, u * 0.09, 0, 7); g.fill();
        }
    }
    // tour carrée coiffée d'une coupole ; (px, py) : centre du dessus, en pixels
    function tour(g, px, py, w, c, dome, baies) {
        var sx = ox, sy = oy; ox = px; oy = py;
        pave(g, -w / 2, -w / 2, 0, w, w, (H - py) / u + 1, c, H);
        pave(g, -w / 2 - 0.14, -w / 2 - 0.14, 0.12, w + 0.28, w + 0.28, 0.24, c);
        for (var i = 0; i < baies; i++) {
            var z = -1.25 - i * 1.5, a = P(w / 2, w / 2 - w * 0.3, z), b = P(-w / 2 + w * 0.3, w / 2, z);
            baie(g, a, 'd', w * 0.4, 0.85, i === 1 ? '#FFE9A0' : 'rgba(60,20,80,.55)');
            baie(g, b, 'g', w * 0.4, 0.85, i === 0 ? '#FFD98A' : 'rgba(40,14,66,.6)');
        }
        var o = P(0, 0, 0.14);
        coupole(g, o[0], o[1], w * 0.62 * u, dome, true);
        ox = sx; oy = sy;
        return [o[0], o[1] - w * 0.62 * u * 2.15];
    }

    function surface(l, h) {
        var c = document.createElement('canvas'); c.width = Math.ceil(l * d); c.height = Math.ceil(h * d);
        var g = c.getContext('2d'); g.scale(d, d); return { c: c, g: g, l: l, h: h };
    }

    // --- l'escalier : 18 marches, dans le sens de la montée
    (function () {
        marches = []; var x = 0, y = 0, n = 0;
        [[1, 0, 6], [0, 1, 6], [-1, 0, 3], [0, -1, 3]].forEach(function (c) {
            for (var i = 0; i < c[2]; i++) { marches.push({ x: x, y: y, z: n / 6, n: n }); x += c[0]; y += c[1]; n++; }
        });
    })();

    function peindreCiel() {
        ciel = surface(L, H); var g = ciel.g, q = g.createLinearGradient(0, 0, 0, H), i;
        [[0, '#2B2A78'], [0.22, '#6A3FA0'], [0.45, '#D9578F'], [0.66, '#FF9266'], [0.84, '#FFD08A'], [1, '#FFE9BE']].forEach(function (s) { q.addColorStop(s[0], s[1]); });
        g.fillStyle = q; g.fillRect(0, 0, L, H);
        for (i = 0; i < 70; i++) {
            var y = Math.pow(Math.random(), 1.6) * H * 0.42;
            g.fillStyle = 'rgba(255,245,225,' + (0.75 * (1 - y / (H * 0.45))).toFixed(2) + ')';
            g.beginPath(); g.arc(Math.random() * L, y, 0.4 + Math.random() * 0.8, 0, 7); g.fill();
        }
        // le grand soleil, derrière l'escalier
        var sx = L * 0.5, sy = H * 0.47, r = H * 0.43;
        q = g.createRadialGradient(sx, sy, r * 0.6, sx, sy, r * 2.4);
        q.addColorStop(0, 'rgba(255,226,150,.75)'); q.addColorStop(1, 'rgba(255,180,120,0)'); g.fillStyle = q; g.fillRect(0, 0, L, H);
        g.fillStyle = degrade(g, sy - r, sy + r, '#FFF6CF', '#FFB36B'); g.beginPath(); g.arc(sx, sy, r, 0, 7); g.fill();
        // tours lointaines, noyées dans la brume
        for (i = 0; i < 16; i++) {
            var x = (i + 0.5 + 0.5 * Math.sin(i * 5.3)) * L / 16, w = u * (0.5 + 0.35 * Math.abs(Math.sin(i * 2.1))), h = H * (0.2 + 0.17 * Math.abs(Math.sin(i * 3.7 + 1)));
            g.fillStyle = degrade(g, H - h, H, 'rgba(196,84,140,.55)', 'rgba(255,214,160,.1)');
            g.fillRect(x - w / 2, H - h, w, h);
            g.beginPath(); g.arc(x, H - h, w * 0.5, Math.PI, 0); g.fill(); g.fillRect(x - 0.7, H - h - w, 1.4, w);
        }
    }

    var fanions;
    function peindreDecor() {
        decor = surface(L, H); var g = decor.g, or = ['#FFF3BE', '#F7B33F', '#B4543F'], tq = ['#D6FFF0', '#2FB5A8', '#1E5C8A'], ro = ['#FFE0EA', '#EE5F8E', '#7C2E82'];
        fanions = [];
        var large = L / H > 2.2;
        ox = L / 2; oy = 0;
        fanions.push(tour(g, L * 0.5 - u * 8.6, H * 0.50, 1.5, OCRE, tq, 4));
        fanions.push(tour(g, L * 0.5 + u * 8.9, H * 0.60, 1.5, SARCELLE, or, 3));
        fanions.push(tour(g, L * 0.5 - u * 6.5, H * 0.72, 1.25, SARCELLE, ro, 2));
        if (large) { fanions.push(tour(g, L * 0.5 - u * 11.2, H * 0.70, 1.3, CORAIL, or, 2)); fanions.push(tour(g, L * 0.5 + u * 11.4, H * 0.74, 1.2, OCRE, ro, 2)); }
        // l'escalier et l'édifice qu'il couronne, du fond vers l'avant
        ox = L / 2 - 1.3 * C * u; oy = H * 0.245;
        marches.slice().sort(function (a, b) { return P(a.x, a.y, a.z)[1] - P(b.x, b.y, b.z)[1]; }).forEach(function (m) {
            pave(g, m.x, m.y, m.z, 1, 1, 12, CORAIL, H * 1.02);
            var a = P(m.x + 1, m.y, m.z), b = P(m.x + 1, m.y + 1, m.z), c = P(m.x, m.y + 1, m.z), o = P(m.x, m.y, m.z);
            g.strokeStyle = 'rgba(176,74,98,.5)'; g.lineWidth = Math.max(0.6, u * 0.03); g.lineJoin = 'round';
            g.beginPath(); g.moveTo(o[0], o[1]); g.lineTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.closePath(); g.stroke();
        });
        // baies : face droite (x = 7, montée en y) et face gauche (y = 7, montée en −x)
        marches.forEach(function (m) {
            var p;
            if (m.n >= 6 && m.n <= 12) {
                p = P(m.x + 1, m.y + 0.78, m.z - 1.35); baie(g, p, 'd', 0.56, 0.95, m.n % 3 === 1 ? '#FFE9A0' : 'rgba(92,24,84,.62)');
                p = P(m.x + 1, m.y + 1, m.z - 0.3); bandeauOr(g, p, 'd');
                p = P(m.x + 1, m.y + 0.78, m.z - 3.0); baie(g, p, 'd', 0.56, 0.95, m.n % 4 === 2 ? '#FFD98A' : 'rgba(92,24,84,.5)');
            }
            if (m.n >= 12 && m.n <= 15) {
                p = P(m.x + 0.22, m.y + 1, m.z - 1.35); baie(g, p, 'g', 0.56, 0.95, m.n % 2 ? 'rgba(50,14,70,.66)' : '#FFD27A');
                p = P(m.x, m.y + 1, m.z - 0.3); bandeauOr(g, p, 'g');
                p = P(m.x + 0.22, m.y + 1, m.z - 3.0); baie(g, p, 'g', 0.56, 0.95, 'rgba(50,14,70,.55)');
            }
        });
        // la brume qui monte du bas
        g.globalCompositeOperation = 'source-atop';
        var q = g.createLinearGradient(0, H * 0.62, 0, H);
        q.addColorStop(0, 'rgba(255,206,160,0)'); q.addColorStop(1, 'rgba(255,224,186,.95)');
        g.fillStyle = q; g.fillRect(0, 0, L, H);
        g.globalCompositeOperation = 'source-over';
    }
    function bandeauOr(g, p, face) {
        g.save();
        if (face === 'd') g.transform(C * u, -0.5 * u, 0, -u, p[0], p[1]); else g.transform(C * u, 0.5 * u, 0, -u, p[0], p[1]);
        g.fillStyle = face === 'd' ? 'rgba(255,224,150,.9)' : 'rgba(255,190,120,.75)'; g.fillRect(-0.01, 0, 1.02, 0.09); g.restore();
    }

    function peindreNuages() {
        nuages = [];
        [[0.58, 0.16, 5, 0.5, 'ciel'], [0.9, 0.34, 8, 0.75, 'ciel'], [0.12, 0.28, 6, 0.6, 'ciel'],
         [0.05, 1.0, 9, 0.95, 'bas'], [0.30, 1.04, 10, 0.95, 'bas'], [0.56, 1.01, 9, 0.95, 'bas'], [0.82, 1.03, 10, 0.95, 'bas']].forEach(function (n, k) {
            var l = u * (n[4] === 'bas' ? 7.6 : 4.2) * (0.85 + 0.3 * Math.abs(Math.sin(k * 2.3))), h = l * 0.42, s = surface(l, h), g = s.g, i, b = n[2];
            g.fillStyle = degrade(g, 0, h, n[4] === 'bas' ? '#FFFDF3' : '#FFE9E2', n[4] === 'bas' ? '#FFD9B8' : '#F79AA2');
            g.beginPath();
            for (i = 0; i < b; i++) {
                var f = (i + 0.5) / b, r = h * (0.17 + 0.25 * Math.sin(Math.PI * f) * (0.72 + 0.28 * Math.sin(i * 4.1 + k)));
                var x = h * 0.2 + f * (l - h * 0.4), y = h * 0.74 - r * 0.55;
                g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU);
            }
            g.fill();
            g.globalCompositeOperation = 'destination-out'; g.fillStyle = degrade(g, h * 0.5, h * 0.86, 'rgba(0,0,0,0)', 'rgba(0,0,0,1)'); g.fillRect(0, 0, l, h);
            nuages.push({ s: s, x: n[0] * L, y: n[1] * H, a: n[3], bas: n[4] === 'bas', v: u * (n[4] === 'bas' ? 0.16 + 0.05 * (k % 3) : 0.10 + 0.04 * k) });
        });
    }

    function nuage(ctx, n, t) {
        var tourL = L + n.s.l * 1.1, x = ((n.x + n.v * t) % tourL + tourL) % tourL - n.s.l;
        ctx.globalAlpha = n.a; ctx.drawImage(n.s.c, x, n.y - n.s.h * 0.6 + Math.sin(t * 0.4 + n.x) * u * 0.06, n.s.l, n.s.h); ctx.globalAlpha = 1;
    }

    // le triangle impossible : trois équerres identiques, à 120° l'une de l'autre
    function triangle(ctx, cx, cy, a) {
        var s = 2.1, e = [0, 1, 2].map(function (i) { var b = -Math.PI / 6 - i * TAU / 3; return [Math.cos(b), Math.sin(b)]; }),
            pl = function (p, v, k) { return [p[0] + v[0] * k, p[1] + v[1] * k]; },
            h0 = [0, 0], h1 = pl(h0, e[0], s), h2 = pl(h1, e[1], s), g = [(h0[0] + h1[0] + h2[0]) / 3, (h0[1] + h1[1] + h2[1]) / 3],
            h = [h0, h1, h2].map(function (p) { return [p[0] - g[0], p[1] - g[1]]; }),
            m = h.map(function (p, i) { return pl(pl(p, e[(i + 2) % 3], 1), e[i], -1); }),
            tons = [['#FFE9A6', '#F9B64B'], ['#5AD0C0', '#25819C'], ['#F67E8E', '#A83A86']];
        ctx.save(); ctx.translate(cx, cy);
        for (var i = 0; i < 3; i++) {
            var j = (i + 1) % 3, k = (i + 2) % 3;
            var f = [h[i], pl(h[j], e[i], 1), pl(m[k], e[j], 1), pl(m[k], e[k], -1), pl(m[j], e[i], 1), pl(h[i], e[k], 1)].map(function (p) { return [p[0] * a, p[1] * a]; });
            var q = ctx.createLinearGradient(f[0][0], f[0][1], f[3][0], f[3][1]); q.addColorStop(0, tons[i][0]); q.addColorStop(1, tons[i][1]);
            poly(ctx, f, q);
        }
        ctx.restore();
    }

    // le dragon aux yeux bleus : un ruban qui suit sa tête
    function triX() { return L * 0.5 + u * 7.7; }
    function triY(t) { return H * 0.26 + Math.sin(t * 0.7) * u * 0.07; }
    function courbe(s) {                           // s : abscisse le long du vol, de droite à gauche
        var per = L * 1.9 + u * 30, x = L + u * 4 - ((s % per) + per) % per, w = (x - triX()) / u;
        // après le triangle, il remonte au-dessus de l'escalier
        return [x, w > 0 ? H * 0.26 + u * 0.9 * Math.sin(w / 2.1)
            : H * 0.26 + (u * 0.55 * Math.cos(w / 1.9) - H * 0.14) * (1 - Math.exp(-w * w / 9)) + u * 0.43 * w * Math.exp(-w * w / 9)];
    }
    function dragon(ctx, t) {
        var s0 = t * u * 1.5 + L * 0.2, n = 64, lon = u * 11, i, p, r;
        var pts = [];
        for (i = 0; i <= n; i++) {
            p = courbe(s0 - i / n * lon);
            if (i && Math.abs(p[0] - pts[i - 1][0]) > L) p = null;       // l'autre bout du circuit
            if (!p) break;
            pts.push(p);
        }
        n = pts.length - 1; if (n < 3) return;
        function rayon(f) { return u * (0.34 * Math.pow(1 - f, 0.55) * (0.72 + 0.28 * Math.min(1, f * 9)) + 0.03); }
        function norm(i) { var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }
        // crête
        ctx.fillStyle = '#FFC857';
        for (i = 3; i < n - 2; i += 2) {
            r = rayon(i / 64); var v = norm(i), nx = v[1], ny = -v[0]; if (ny > 0) { nx = -nx; ny = -ny; }
            ctx.beginPath(); ctx.moveTo(pts[i][0] - v[0] * r * 0.7, pts[i][1] - v[1] * r * 0.7);
            ctx.lineTo(pts[i][0] + nx * r * 1.9 + v[0] * r * 0.9, pts[i][1] + ny * r * 1.9 + v[1] * r * 0.9);
            ctx.lineTo(pts[i][0] + v[0] * r * 0.7, pts[i][1] + v[1] * r * 0.7); ctx.fill();
        }
        // panache de la queue
        if (n === 64) {
            p = pts[n]; var w = norm(n);
            for (i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(p[0] - w[0] * u * 0.3, p[1] - w[1] * u * 0.3); ctx.quadraticCurveTo(p[0] + w[0] * u * 0.5 + w[1] * i * u * 0.5, p[1] + w[1] * u * 0.5 - w[0] * i * u * 0.5, p[0] + w[0] * u * 0.95, p[1] + w[1] * u * 0.95 + i * u * 0.34); ctx.lineTo(p[0], p[1]); ctx.fill(); }
        }
        // pattes
        ctx.strokeStyle = '#178F86'; ctx.lineCap = 'round'; ctx.lineWidth = u * 0.15;
        [12, 15, 36, 39].forEach(function (k, q) {
            if (k > n) return; var a = pts[k], b = Math.sin(t * 2.2 + q * 1.4) * u * 0.14;
            ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + u * 0.35, a[1] + u * 0.45, a[0] - u * 0.02 + b, a[1] + u * 0.72); ctx.stroke();
        });
        // corps : anneaux, du bout de la queue vers la tête
        for (i = n; i >= 0; i--) {
            r = rayon(i / 64); p = pts[i];
            var q = ctx.createLinearGradient(0, p[1] - r, 0, p[1] + r), c = i % 2;
            q.addColorStop(0, c ? '#7BF0CF' : '#55DDBE'); q.addColorStop(0.55, c ? '#1FA597' : '#178F86'); q.addColorStop(0.8, '#FFE3A0'); q.addColorStop(1, '#F2A65A');
            ctx.fillStyle = q; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill();
        }
        // tête, tournée vers la gauche
        var tg = norm(0), ang = Math.atan2(tg[1], tg[0]) * 0.7, z = u * 0.62;
        ctx.save(); ctx.translate(pts[0][0], pts[0][1]); ctx.rotate(ang); ctx.scale(z, z);
        ctx.fillStyle = '#FFC857';                               // crinière
        for (i = 0; i < 6; i++) { var am = -1.15 + i * 0.42; ctx.beginPath(); ctx.moveTo(0.05, -0.35 + i * 0.13); ctx.lineTo(0.35 + 0.85 * Math.cos(am), 0.9 * Math.sin(am) + 0.05 * Math.sin(t * 5 + i)); ctx.lineTo(0.05, -0.1 + i * 0.13); ctx.fill(); }
        ctx.strokeStyle = '#FFF0C4'; ctx.lineWidth = 0.13;        // cornes
        ctx.beginPath(); ctx.moveTo(-0.05, -0.4); ctx.quadraticCurveTo(0.35, -0.95, 0.95, -0.95); ctx.moveTo(0.42, -0.84); ctx.lineTo(0.62, -1.2); ctx.stroke();
        ctx.fillStyle = '#12776F';                               // mâchoire
        ctx.beginPath(); ctx.moveTo(0.1, 0.25); ctx.quadraticCurveTo(-0.6, 0.62, -1.15, 0.42); ctx.quadraticCurveTo(-0.7, 0.3, -0.35, 0.08); ctx.fill();
        q = ctx.createLinearGradient(0, -0.6, 0, 0.4); q.addColorStop(0, '#7BF0CF'); q.addColorStop(1, '#1FA597');
        ctx.fillStyle = q; ctx.beginPath(); ctx.moveTo(0.35, -0.3); ctx.bezierCurveTo(0.15, -0.72, -0.45, -0.6, -0.62, -0.3);
        ctx.bezierCurveTo(-0.95, -0.34, -1.4, -0.3, -1.42, -0.02); ctx.bezierCurveTo(-1.4, 0.24, -0.8, 0.16, -0.45, 0.2); ctx.bezierCurveTo(0, 0.5, 0.45, 0.3, 0.35, -0.3); ctx.fill();
        ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 0.06;        // moustaches
        [0, 1].forEach(function (k) { var o = Math.sin(t * 2.4 + k) * 0.14; ctx.beginPath(); ctx.moveTo(-1.28, -0.02); ctx.bezierCurveTo(-1.5, 0.35 + o, -0.8, 0.75 + k * 0.25, 0.1 + k * 0.2, 0.6 + o + k * 0.35); ctx.stroke(); });
        ctx.fillStyle = '#0B4F57'; ctx.beginPath(); ctx.arc(-1.24, -0.14, 0.05, 0, 7); ctx.fill();
        ctx.shadowColor = '#4FB4FF'; ctx.shadowBlur = 8 * d;
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(-0.36, -0.24, 0.19, 0.15, 0.2, 0, 7); ctx.fill();
        ctx.shadowBlur = 0; ctx.fillStyle = '#1577F2'; ctx.beginPath(); ctx.arc(-0.39, -0.23, 0.115, 0, 7); ctx.fill();
        ctx.fillStyle = '#08204F'; ctx.beginPath(); ctx.arc(-0.4, -0.23, 0.05, 0, 7); ctx.fill();
        ctx.restore();
    }

    function bille(ctx, k, t) {
        var TONS = [['#FFFFFF', '#3E8BFF', '#123A9C'], ['#FFFFFF', '#FFC531', '#B8610B'], ['#FFFFFF', '#2CCFA8', '#0B6B6E'], ['#FFFFFF', '#FF5470', '#8E1450'], ['#FFFFFF', '#A56BFF', '#48209A'], ['#FFFFFF', '#FF8A3D', '#A8321A']][k];
        var s = 18 - ((t * 1.15 + k * 3) % 18), n = Math.ceil(s), f = n - s;            // de la marche n à la marche n − 1
        var a = marches[n % 18], b = marches[(n - 1 + 18) % 18], A = P(a.x + 0.5, a.y + 0.5, a.z), B = P(b.x + 0.5, b.y + 0.5, b.z);
        var g = f * f * (3 - 2 * f) * 0.35 + f * 0.65, x = A[0] + (B[0] - A[0]) * g, y = A[1] + (B[1] - A[1]) * g, saut = 4 * f * (1 - f) * 0.5 * u, r = 0.29 * u;
        // l'ombre reste sur la marche, la bille rebondit
        ctx.fillStyle = 'rgba(120,40,70,' + (0.42 - 0.2 * 4 * f * (1 - f)) + ')';
        ctx.beginPath(); ctx.ellipse(x + r * 0.15, y + r * 0.1, r * 0.95, r * 0.5, 0, 0, 7); ctx.fill();
        y -= r * 0.85 + saut;
        var q = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r);
        q.addColorStop(0, TONS[0]); q.addColorStop(0.32, TONS[1]); q.addColorStop(1, TONS[2]);
        ctx.fillStyle = q; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }

    function fanion(ctx, p, k, t) {
        var l = u * 0.95, h = u * 0.4, i, x, y;
        ctx.fillStyle = ['#EF476F', '#2F7FE0', '#FFC531', '#1FA597', '#A3459C'][k % 5]; ctx.beginPath();
        for (i = 0; i <= 8; i++) { x = i / 8; y = Math.sin(t * 4 - x * 5 + k) * h * 0.28 * x; ctx[i ? 'lineTo' : 'moveTo'](p[0] + x * l, p[1] + y + x * h * 0.3); }
        for (i = 8; i >= 0; i--) { x = i / 8; y = Math.sin(t * 4 - x * 5 + k) * h * 0.28 * x; ctx.lineTo(p[0] + x * l, p[1] + y + h - x * h * 0.3); }
        ctx.fill();
    }

    function taille(e) {
        L = e.L; H = e.H; d = e.d; u = Math.min(H * 0.108, L * 0.047);
        peindreCiel(); peindreDecor(); peindreNuages();
    }
    function dessine(ctx, e) {
        var t = e.t, px = e.sx * u * 0.22, py = e.sy * u * 0.1;
        ctx.drawImage(ciel.c, 0, 0, L, H);
        ctx.save(); ctx.translate(-px * 0.5, -py * 0.5);
        nuages.forEach(function (n) { if (!n.bas) nuage(ctx, n, t); });
        // le dragon entre dans le triangle par-devant et en ressort par-derrière
        triangle(ctx, triX(), triY(t), u * 0.56);
        dragon(ctx, t);
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, triX() - u * 0.12, H); ctx.clip(); triangle(ctx, triX(), triY(t), u * 0.56); ctx.restore();
        ctx.restore();
        ctx.save(); ctx.translate(px, 0);
        fanions.forEach(function (p, k) { fanion(ctx, p, k, t); });
        ctx.drawImage(decor.c, 0, 0, L, H);
        for (var k = 0; k < 6; k++) bille(ctx, k, t);
        nuages.forEach(function (n) { if (n.bas) nuage(ctx, n, t); });
        ctx.restore();
    }

    Bandeau.toile('bandeau-logique', { taille: taille, dessine: dessine, debut: 4 });
})();

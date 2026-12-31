/* Épistémique ou ontique (physique/quantique/epistovsonto). Nécessite outils.js.
   on-lambda : deux préparations et leur recouvrement ; on-pbr : la preuve de Pusey, Barrett et Rudolph */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, b = Q.b, lam = Q.s('<i>λ</i>'), p1 = Q.s('<i>ψ</i><sub>1</sub>'), p2 = Q.s('<i>ψ</i><sub>2</sub>');

  /* ---------- quelle préparation a donné cet état physique ? ---------- */
  function Lambda(host) {
    var e = 50, pts = [], der = null, n = 0, amb = 0, L = 1, S = T.cadre(host, 0.42, [-2.6, 2.6, -0.62, 1.55], 'Deux distributions de probabilité sur les états physiques, qui se recouvrent plus ou moins.', 620), info = T.infos(host, 'Cet état physique a pu venir <b>des deux préparations</b>. Même en connaissant toute la réalité, on ne peut pas retrouver l\'état quantique.<br>000 tirages ambigus sur 0000.'), ctl = T.commandes(host);
    var e1 = T.etq(S, p1, 0, 0, null, C.bleu), e2 = T.etq(S, p2, 0, 0, null, C.rose), ed = T.etq(S, 'Δ', 0, 0, null, C.violet); T.etq(S, 'état physique ' + lam, 2.55, -0.5, 'e', C.doux);
    function c() { return L * (1 - e / 100) + 0.0; } function m(i) { return (i ? 1 : -1) * (c() + (e === 0 ? 0.04 : 0)); }
    function f(x, i) { var u = (x - m(i)) / L; return Math.abs(u) < 1 ? Math.pow(Math.cos(Math.PI * u / 2), 2) : 0; }
    function un() { var i = Math.random() < 0.5 ? 0 : 1, x; do { x = m(i) + L * (2 * Math.random() - 1); } while (Math.random() > f(x, i)); der = [x, f(x, 0) > 1e-9 && f(x, 1) > 1e-9, f(x, 0) > 1e-9 ? 0 : 1]; n++; amb += der[1]; pts.push(der); if (pts.length > 240) pts.shift(); }
    function dessiner() {
      T.effacer(S); T.trait(S, -2.5, 0, 2.5, 0, '#94A3B8', 1.5); [[0, C.bleu, 'rgba(11,79,124,.16)'], [1, C.rose, 'rgba(151,14,83,.16)']].forEach(function (o) { var P = [], k; for (k = 0; k <= 60; k++) { var x = m(o[0]) - L + 2 * L * k / 60; P.push([x, 1.15 * f(x, o[0])]); } Q.poly(S, P, o[2], o[1], 2.4); });
      var g = m(1) - L, d = m(0) + L; if (d > g) { Q.rect(S, g, -0.04, d, 0.04, C.violet); ed.voir(d - g > 0.15); ed.pose((g + d) / 2, 0.16); } else ed.voir(false);
      e1.pose(m(0) - 0.25, 1.32); e2.pose(m(1) + 0.25, 1.32); pts.forEach(function (p, k) { var co = p[1] ? C.violet : p[2] ? C.rose : C.bleu; T.rond(S, p[0], -0.16 - 0.055 * (k * 7 % 5), 2.6, co); }); if (der) { T.rond(S, der[0], 0, 8, der[1] ? C.violet : der[2] ? C.rose : C.bleu, '#fff'); }
      info.innerHTML = (!der ? (e ? 'Les deux distributions se recouvrent : modèle ψ-épistémique, au moins pour cette paire.' : 'Aucun recouvrement : modèle <b>ψ-ontique</b> pour cette paire.') : der[1] ? 'Cet état physique a pu venir <b>des deux préparations</b>. Même en connaissant toute la réalité, on ne peut pas retrouver l\'état quantique.' : 'Cet état physique ne peut venir que de ' + (der[2] ? p2 : p1) + ' : la réalité <b>détermine</b> l\'état quantique.') + (n ? '<br>' + amb + ' tirage' + (amb > 1 ? 's' : '') + ' ambigu' + (amb > 1 ? 's' : '') + ' sur ' + n + '.' : '');
    }
    var sl = D.slider(ctl, 'recouvrement', 0, 90, 1, e, function (x) { return Math.round(x) + ' %'; }, function (x) { e = x; raz(); dessiner(); }); function raz() { pts = []; der = null; n = amb = 0; }
    var g = T.boutons(ctl); D.bouton(g, 'Modèle ψ-ontique', function () { e = 0; sl.set(0); raz(); dessiner(); }); D.bouton(g, 'Préparer un système', function () { un(); dessiner(); }); D.bouton(g, '+ 100 systèmes', function () { for (var k = 0; k < 100; k++) un(); dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- la preuve ---------- */
  function Pbr(host) {
    var q = 0.4, st = null, n = 0, bl = 0, nom = ['|00⟩', '|0+⟩', '|+0⟩', '|++⟩'], S = T.cadre(host, 0.66, [-3.3, 3.3, -2.35, 2.0], 'Deux états physiques tirés indépendamment, les préparations compatibles, et les réponses encore permises à l\'appareil.', 640);
    var info = T.infos(host, 'Les deux états physiques sont tombés dans Δ. Les quatre préparations sont possibles, donc les quatre réponses sont <b>interdites</b>. L\'appareil est coincé.<br>Cas bloqués : 000 sur 0000, soit <b>00 %</b> (attendu : <i>q</i><sup>2</sup> = 00 %).'), ctl = T.commandes(host);
    T.etq(S, Q.s('<i>λ</i><sub>1</sub>'), -3.1, 1.55, null, C.encre); T.etq(S, Q.s('<i>λ</i><sub>2</sub>'), 0.2, 1.55, null, C.encre); T.etq(S, 'Préparations encore possibles', 0, 0.65, null, C.doux); T.etq(S, 'Réponses permises à l\'appareil', 0, -0.92, null, C.doux);
    var fi = [0, 1, 2, 3].map(function (k) { return T.etq(S, Q.s('<i>φ</i><sub>' + (k + 1) + '</sub>'), -2.25 + 1.5 * k, -1.35, null, C.encre); });
    function un() { var P = [0, 1].map(function () { var a = Math.random() < 0.5 ? 0 : 1, dl = Math.random() < q, u = Math.random(); return { a: a, d: dl, u: u }; }); st = P; n++; bl += P[0].d && P[1].d; }
    function piste(x0, s) { var w = 2.5, l = w * (1 - q * 0.6) / 2, a = x0 + l, c = x0 + w - l; if (q < 0.005) a = c = x0 + w / 2; Q.rect(S, x0, 1.42, a, 1.68, 'rgba(11,79,124,.25)'); Q.rect(S, c, 1.42, x0 + w, 1.68, 'rgba(151,14,83,.25)'); if (c > a) Q.rect(S, a, 1.42, c, 1.68, 'rgba(107,79,160,.55)'); Q.rect(S, x0, 1.42, x0 + w, 1.68, null, '#94A3B8', 1.2); var t = S.W * 0.021; Q.mot(S, '|0⟩ seul', x0 + l / 2, 1.24, t, C.bleu); Q.mot(S, '|+⟩ seul', x0 + w - l / 2, 1.24, t, C.rose); if (c - a > 0.12) Q.mot(S, 'Δ', (a + c) / 2, 1.84, t * 1.2, C.violet, true); if (s) { var X = s.d ? a + 0.05 + (c - a - 0.1) * s.u : s.a ? c + 0.08 + (l - 0.16) * s.u : x0 + 0.08 + (l - 0.16) * s.u; T.rond(S, X, 1.55, 7, C.encre, '#fff'); } }
    function dessiner() {
      T.effacer(S); piste(-2.85, st && st[0]); piste(0.45, st && st[1]); var nb = 0, t = S.W * 0.032;
      [0, 1, 2, 3].forEach(function (k) {
        var x = -2.25 + 1.5 * k, co = st ? (st[0].d || st[0].a === k >> 1) && (st[1].d || st[1].a === (k & 1)) : null; nb += !!co;
        Q.boite(S, x - 0.6, -0.12, x + 0.6, 0.38, 8, co ? '#F1ECF8' : '#F8FAFC', co ? C.violet : '#DCE4EC', co ? 2.2 : 1.3); Q.mot(S, nom[k], x, 0.12, t, co ? C.violet : co === null ? C.doux : '#B6C2CF', true); if (co) T.fleche(S, x, -0.2, x, -0.66, C.rouge, 2, 8);
        Q.boite(S, x - 0.6, -1.62, x + 0.6, -1.1, 8, co === null ? '#F8FAFC' : co ? '#FBEAE8' : '#E3F1EF', co === null ? '#DCE4EC' : co ? C.rouge : C.vert, 1.8); if (co) { T.trait(S, x - 0.5, -1.58, x + 0.5, -1.14, C.rouge, 2.4); } Q.mot(S, co === null ? '' : co ? 'interdite' : 'permise', x, -1.82, t * 0.72, co ? C.rouge : C.vert, true);
      });
      info.innerHTML = (!st ? 'Préparez une paire : chaque système reçoit un état physique, tiré au hasard de son côté.' : nb === 4 ? 'Les deux états physiques sont tombés dans Δ. Les quatre préparations sont possibles, donc les quatre réponses sont <b>interdites</b>. L\'appareil est coincé.' : (nb === 1 ? 'Une seule préparation possible : trois réponses restent permises.' : 'Deux préparations possibles : deux réponses restent permises. Tout va bien.')) + (n ? '<br>Cas bloqués : ' + bl + ' sur ' + n + ', soit ' + b(Q.pct(bl / n)) + ' (attendu : <i>q</i><sup>2</sup> = ' + Q.pct(q * q) + ').' : '');
    }
    D.slider(ctl, 'probabilité ' + Q.s('<i>q</i>') + ' de tomber dans Δ', 0, 100, 5, 40, function (x) { return Math.round(x) + ' %'; }, function (x) { q = x / 100; st = null; n = bl = 0; dessiner(); }); var g = T.boutons(ctl); D.bouton(g, 'Préparer une paire', function () { un(); dessiner(); });
    D.bouton(g, '+ 200 paires', function () { for (var k = 0; k < 200; k++) un(); dessiner(); }); D.bouton(g, 'Montrer un cas bloqué', function () { if (q < 0.01) return; var n0 = n, b0 = bl; do { un(); } while (!(st[0].d && st[1].d)); n = n0; bl = b0; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'on-lambda': Lambda, 'on-pbr': Pbr });
})();

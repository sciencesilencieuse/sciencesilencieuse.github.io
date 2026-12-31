/* Portes logiques, réversibles et quantiques : les animations de la page maths/fondements/boole.
   Conteneurs (remplis par ce script) :
     <div class="po-visages"></div>     une porte vue comme symbole, interrupteurs et ensembles
     <div class="po-addition"></div>    additionneur de deux nombres de 4 bits, retenue en cascade
     <div class="po-nonet"></div>       NON, ET, OU, XOR construits avec des NON-ET
     <div class="po-cube"></div>        portes à trois bits vues comme des mouvements sur les sommets d'un cube
     <div class="po-billard"></div>     la porte à boules de billard de Fredkin et Toffoli
     <div class="po-bandes"></div>      des bandes pour dévier, décaler, retarder, croiser et aiguiller les boules
     <div class="po-fredkin"></div>     la porte de Fredkin, vue comme un aiguillage qui conserve les 1
     <div class="po-bloch"></div>       portes à un qubit : rotations de la sphère de Bloch
     <div class="po-circuit"></div>     circuits à deux qubits, pas à pas
   Nécessite dynsys.js (utilitaires communs). */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf;
  var BLEU = '#004D80', MAG = '#970E53', OCRE = '#C2770B', VERT = '#006C65', ENCRE = '#334155', GRIS = '#94A3B8', PALE = '#64748B';
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var numero = 0;

  /* ---------------------------------------------------------------- outils communs */
  function planche(host, w, h, aria, maxW) {
    var wrap = el('div', 'dyn-stage');
    if (maxW) wrap.style.maxWidth = maxW + 'px';
    wrap.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" style="display:block;width:100%;height:auto"></svg>';
    host.appendChild(wrap);
    var svg = wrap.firstChild;
    svg.setAttribute('aria-label', aria);
    return { wrap: wrap, svg: svg, peindre: function (s) { svg.innerHTML = s; } };
  }
  function rangee(host) { var c = el('div', 'dyn-ctl'), p = el('p', 'dyn-btns'); c.appendChild(p); host.appendChild(c); return p; }
  function infos(host, textes) { var p = el('p', 'fig-val dyn-info'); host.appendChild(p); return D.reserver(p, textes); }
  function presse(b, oui) { b.setAttribute('aria-pressed', oui ? 'true' : 'false'); }
  /* groupe de boutons dont un seul est enfoncé ; liste = [[clé, texte], ...] */
  function choix(box, liste, depart, cb) {
    var bs = {};
    function fixer(k) { liste.forEach(function (q) { presse(bs[q[0]], q[0] === k); }); }
    liste.forEach(function (q) { bs[q[0]] = D.bouton(box, q[1], function () { fixer(q[0]); cb(q[0]); }); });
    fixer(depart);
    return fixer;
  }
  /* interrupteur « A = 0 / 1 » */
  function bascule(box, nom, val, cb) {
    var b = D.bouton(box, '', function () { val = 1 - val; maj(); cb(val); });
    b.className = 'po-bit';
    function maj() { b.innerHTML = nom + '&nbsp;=&nbsp;' + val; presse(b, val === 1); }
    maj();
    return b;
  }
  function texte(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + (+y + 0.343 * (o.t || 15)).toFixed(2) + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (o.t || 15) + '" fill="' + (o.c || ENCRE) + '"' + (o.g ? ' font-weight="bold"' : '') + (o.h ? ' stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"' : '') + '>' + s + '</text>';
  }
  function fil(d, v) { return '<path d="' + d + '" fill="none" stroke="' + (v ? OCRE : GRIS) + '" stroke-width="' + (v ? 3 : 2) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function point(x, y, v, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 3.5) + '" fill="' + (v ? OCRE : GRIS) + '"/>'; }
  function lampe(x, y, v) {
    var s = '';
    if (v) for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4 + 0.39; s += '<line x1="' + (x + 13 * Math.cos(a)).toFixed(1) + '" y1="' + (y + 13 * Math.sin(a)).toFixed(1) + '" x2="' + (x + 17 * Math.cos(a)).toFixed(1) + '" y2="' + (y + 17 * Math.sin(a)).toFixed(1) + '" stroke="' + OCRE + '" stroke-width="2" stroke-linecap="round"/>'; }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="9.5" fill="' + (v ? '#FBD46D' : '#fff') + '" stroke="' + (v ? OCRE : GRIS) + '" stroke-width="2"/>';
  }
  /* symbole d'une porte : corps de 50 x 40, coin supérieur gauche en (x, y) ; entrées à y + 10 et y + 30, sortie à y + 20 */
  var CORPS = {
    ET: 'M0,0 H30 A20,20 0 0 1 30,40 H0 Z',
    OU: 'M0,0 H14 Q38,2 50,20 Q38,38 14,40 H0 Q13,20 0,0 Z',
    NON: 'M4,2 L48,20 L4,38 Z'
  };
  function symbole(type, x, y) {
    var base = { ET: 'ET', NONET: 'ET', OU: 'OU', NONOU: 'OU', XOR: 'OU', NON: 'NON' }[type], inv = type === 'NONET' || type === 'NONOU' || type === 'NON';
    var s = '<g transform="translate(' + x + ',' + y + ')" fill="#EEF4FA" stroke="' + BLEU + '" stroke-width="2.2" stroke-linejoin="round"><path d="' + CORPS[base] + '"/>';
    if (type === 'XOR') s += '<path d="M-7,0 Q6,20 -7,40" fill="none"/>';
    if (inv) s += '<circle cx="54" cy="20" r="4.2" fill="#fff"/>';
    return s + '</g>';
  }
  function animer(duree, pas, fin) {
    if (calme) { pas(1); if (fin) fin(); return function () {}; }
    var t0 = null, vivant = true;
    requestAnimationFrame(function f(t) {
      if (!vivant) return;
      if (t0 === null) t0 = t;
      var u = Math.min(1, (t - t0) / duree);
      pas(u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u));
      if (u < 1) requestAnimationFrame(f); else { vivant = false; if (fin) fin(); }
    });
    return function () { vivant = false; };
  }

  /* ================================================================ LES TROIS VISAGES D'UNE PORTE */
  var FCT = {
    ET: function (a, b) { return a & b; }, OU: function (a, b) { return a | b; }, NON: function (a) { return 1 - a; },
    XOR: function (a, b) { return a ^ b; }, NONET: function (a, b) { return 1 - (a & b); }, NONOU: function (a, b) { return 1 - (a | b); }
  };
  function Visages(host) {
    var P = 'ET', A = 1, B = 0, id = 'pov' + (++numero);
    var MOT = {
      ET: '<b>ET</b>&nbsp;: deux interrupteurs en série. Il faut fermer les deux. Côté ensembles, c\'est l\'intersection.',
      OU: '<b>OU</b>&nbsp;: deux interrupteurs en parallèle. Un seul suffit, et les deux conviennent aussi. C\'est la réunion.',
      NON: '<b>NON</b>&nbsp;: un interrupteur qui s\'ouvre quand on l\'actionne. C\'est le complémentaire.',
      XOR: '<b>OU exclusif (XOR)</b>&nbsp;: l\'un ou l\'autre, mais pas les deux. C\'est le va-et-vient d\'un escalier&nbsp;: chaque interrupteur, à lui seul, change l\'état de la lampe.',
      NONET: '<b>NON-ET (NAND)</b>&nbsp;: allumé, sauf si les deux entrées valent 1. Le petit rond du symbole signifie «&nbsp;non&nbsp;».',
      NONOU: '<b>NON-OU (NOR)</b>&nbsp;: allumé seulement si aucune entrée ne vaut 1.'
    };
    var haut = rangee(host);
    choix(haut, [['ET', 'ET'], ['OU', 'OU'], ['NON', 'NON'], ['XOR', 'XOR'], ['NONET', 'NON-ET'], ['NONOU', 'NON-OU']], P, function (k) { P = k; dessiner(); });
    var duo = el('div', 'dyn-duo po-trio'); host.appendChild(duo);
    function panneau(titre, aria) { var d = el('div'); d.appendChild(el('p', 'po-sous', titre)); duo.appendChild(d); return planche(d, 200, 120, aria, 270); }
    var S1 = panneau('Le symbole', 'Symbole de la porte, avec ses fils d\'entrée et sa lampe en sortie.');
    var S2 = panneau('Les interrupteurs', 'Circuit d\'interrupteurs équivalent à la porte.');
    var S3 = panneau('Les ensembles', 'Diagramme de Venn : la région colorée est celle où la sortie vaut 1.');
    var bas = rangee(host);
    bascule(bas, 'A', A, function (v) { A = v; dessiner(); });
    var bB = bascule(bas, 'B', B, function (v) { B = v; dessiner(); });
    var cas = el('p', 'po-table'); host.appendChild(cas);
    var info = infos(host, [MOT.XOR]);

    function contact(x, y, ferme, nom, v) {
      return point(x - 15, y, v) + point(x + 15, y, v)
        + '<line x1="' + (x - 15) + '" y1="' + y + '" x2="' + (x + (ferme ? 15 : 11)) + '" y2="' + (ferme ? y : y - 15) + '" stroke="' + (v ? OCRE : ENCRE) + '" stroke-width="3" stroke-linecap="round"/>'
        + texte(x, y + 17, nom, { t: 13 });
    }
    function interrupteurs(v) {
      var s = '', a = A, b = B, na = 'A', nb = 'B';
      if (P === 'NON' || P === 'NONET' || P === 'NONOU') { a = 1 - A; b = 1 - B; na = 'non A'; nb = 'non B'; }
      if (P === 'NON') s = fil('M22,60 H80', v) + fil('M110,60 H174', v) + contact(95, 60, a, na, v);
      else if (P === 'ET' || P === 'NONOU') s = fil('M22,60 H50', a) + fil('M80,60 H110', v) + fil('M140,60 H174', v) + contact(65, 60, a, na, a) + contact(125, 60, b, nb, v);
      else if (P === 'OU' || P === 'NONET') {
        s = fil('M22,60 H45', v) + fil('M45,60 V32 H80', a) + fil('M45,60 V84 H80', b) + fil('M110,32 H145 V60', a) + fil('M110,84 H145 V60', b) + fil('M145,60 H174', v)
          + point(45, 60, v) + point(145, 60, v) + contact(95, 32, a, na, a) + contact(95, 84, b, nb, b);
      } else {
        var hA = A === 0, hB = B === 1, vh = hA && hB, vb = !hA && !hB;
        s = fil('M22,60 H45', v) + fil('M155,60 H174', v) + fil('M72,36 H128', vh) + fil('M72,84 H128', vb)
          + '<g stroke="' + (v ? OCRE : ENCRE) + '" stroke-width="3" stroke-linecap="round"><line x1="45" y1="60" x2="72" y2="' + (hA ? 36 : 84) + '"/><line x1="155" y1="60" x2="128" y2="' + (hB ? 36 : 84) + '"/></g>'
          + point(45, 60, v) + point(155, 60, v) + point(72, 36, vh) + point(72, 84, vb) + point(128, 36, vh) + point(128, 84, vb)
          + texte(40, 80, 'A', { t: 13 }) + texte(160, 80, 'B', { t: 13 });
      }
      return '<circle cx="14" cy="60" r="8.5" fill="#fff" stroke="' + ENCRE + '" stroke-width="1.8"/>' + texte(14, 60.5, '+', { t: 14 }) + s + lampe(180, 60, v);
    }
    function dessiner() {
      var f = FCT[P], seul = P === 'NON', v = f(A, B), g = '';
      bB.style.visibility = seul ? 'hidden' : '';
      if (seul) g = fil('M28,60 H82', A) + texte(15, 60, 'A');
      else g = fil('M28,50 H84', A) + fil('M28,70 H84', B) + texte(15, 48, 'A') + texte(15, 73, 'B');
      S1.peindre(g + fil('M122,60 H172', v) + symbole(P, 76, 40) + lampe(180, 60, v));
      S2.peindre(interrupteurs(v));
      var C = '#F3D3E1', N = '#fff', t = '<rect x="8" y="6" width="184" height="108" rx="6" fill="' + (f(0, 0) ? C : N) + '" stroke="' + GRIS + '" stroke-width="1.5"/>', pt;
      if (seul) {
        t += '<circle cx="100" cy="60" r="38" fill="' + (f(1) ? C : N) + '" stroke="' + MAG + '" stroke-width="2"/>' + texte(100, 36, 'A', { c: MAG, t: 14 });
        pt = A ? [100, 64] : [32, 92];
      } else {
        t += '<clipPath id="' + id + '"><circle cx="76" cy="60" r="38"/></clipPath>'
          + '<circle cx="76" cy="60" r="38" fill="' + (f(1, 0) ? C : N) + '"/><circle cx="124" cy="60" r="38" fill="' + (f(0, 1) ? C : N) + '"/>'
          + '<circle cx="124" cy="60" r="38" fill="' + (f(1, 1) ? C : N) + '" clip-path="url(#' + id + ')"/>'
          + '<g fill="none" stroke="' + MAG + '" stroke-width="2"><circle cx="76" cy="60" r="38"/><circle cx="124" cy="60" r="38"/></g>'
          + texte(58, 38, 'A', { c: MAG, t: 14 }) + texte(142, 38, 'B', { c: MAG, t: 14 });
        pt = A ? (B ? [100, 62] : [58, 64]) : (B ? [142, 64] : [24, 100]);
      }
      S3.peindre(t + '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="6" fill="' + (v ? OCRE : '#fff') + '" stroke="' + (v ? '#fff' : ENCRE) + '" stroke-width="2"/>');
      cas.innerHTML = (seul ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]]).map(function (q) {
        var ici = q[0] === A && (seul || q[1] === B);
        return '<span class="po-cas' + (ici ? ' ici' : '') + '">' + q.join('&#8239;') + ' → <b>' + f(q[0], q[1]) + '</b></span>';
      }).join('');
      info.innerHTML = MOT[P];
    }
    dessiner();
  }

  /* ================================================================ ADDITIONNEUR 4 BITS */
  function Addition(host) {
    var a = [1, 1, 1, 0], b = [1, 0, 0, 0], etape = 4, minuterie = null;   // indice 0 = unités
    var X = [350, 270, 190, 110];
    var S = planche(host, 420, 232, 'Quatre additionneurs en chaîne ; la retenue passe de l\'un à l\'autre, de droite à gauche.', 560);
    function calcul() { var c = [0], s = []; for (var i = 0; i < 4; i++) { var n = a[i] + b[i] + c[i]; s.push(n & 1); c.push(n >> 1); } return { c: c, s: s }; }
    function lire(t) { return t.reduce(function (n, x, i) { return n + (x << i); }, 0); }
    function case_(x, y, v, coul, cle) {
      return '<g ' + (cle ? 'data-c="' + cle + '" role="button" tabindex="0" aria-label="bit ' + cle + ', vaut ' + v + '" style="cursor:pointer"' : '') + '><rect x="' + (x - 17) + '" y="' + (y - 16) + '" width="34" height="32" rx="7" fill="' + (v === 1 ? coul : '#fff') + '" stroke="' + (v === null ? '#CBD5E1' : coul) + '" stroke-width="2"/>'
        + texte(x, y + 0.5, v === null ? '·' : v, { t: 18, c: v === 1 ? '#fff' : ENCRE }) + '</g>';
    }
    function dessiner() {
      var r = calcul(), s = texte(56, 24, 'A', { c: BLEU, g: 1, t: 17 }) + texte(56, 64, 'B', { c: MAG, g: 1, t: 17 });
      for (var i = 0; i < 4; i++) {
        var x = X[i], fait = i < etape, cs = fait && r.c[i + 1];
        s += fil('M' + (x - 9) + ',78 V104', b[i]) + fil('M' + (x + 23) + ',24 H' + (x + 26) + ' V92 H' + (x + 9) + ' V104', a[i]) + fil('M' + (x + 17) + ',24 H' + (x + 26), a[i]);
        s += fil('M' + x + ',146 V180', fait && r.s[i]);
        s += i < 3 ? fil('M' + (x - 24) + ',125 H' + (X[i + 1] + 24), cs) : fil('M' + (x - 24) + ',125 H30 V180', cs);
        if (cs) s += texte(i < 3 ? x - 40 : 46, 113, '1', { t: 13, c: OCRE, g: 1 });
        s += '<rect x="' + (x - 24) + '" y="104" width="48" height="42" rx="8" fill="' + (i === etape - 1 && minuterie ? '#FDF1DC' : '#EEF4FA') + '" stroke="' + BLEU + '" stroke-width="2.2"/>' + texte(x, 125, '+', { t: 22, c: BLEU });
        s += case_(x, 24, a[i], BLEU, 'A' + i) + case_(x, 62, b[i], MAG, 'B' + i) + case_(x, 198, fait ? r.s[i] : null, VERT);
      }
      s += case_(30, 198, etape === 4 ? r.c[4] : null, VERT);
      S.peindre(s);
      var bin = function (t) { return t.slice().reverse().join(''); };
      info.innerHTML = '<b style="color:' + BLEU + '">' + lire(a) + '</b> + <b style="color:' + MAG + '">' + lire(b) + '</b> = <b style="color:' + VERT + '">' + (etape === 4 ? lire(a) + lire(b) : '…') + '</b><br>en binaire&nbsp;: ' + bin(a) + ' + ' + bin(b) + ' = ' + (etape === 4 ? r.c[4] + bin(r.s) : '…');
    }
    function lancer() {
      clearInterval(minuterie); minuterie = null;
      if (calme) { etape = 4; dessiner(); return; }
      etape = 0;
      minuterie = setInterval(function () { etape++; if (etape >= 4) { clearInterval(minuterie); etape = 4; dessiner(); minuterie = null; setTimeout(dessiner, 450); return; } dessiner(); }, 450);
      dessiner();
    }
    function toucher(e) {
      var g = e.target.closest && e.target.closest('[data-c]');
      if (!g) return;
      var k = g.getAttribute('data-c'), t = k[0] === 'A' ? a : b;
      t[+k[1]] ^= 1; lancer();
      var n = S.svg.querySelector('[data-c="' + k + '"]'); if (n && e.type === 'keydown') n.focus();
    }
    S.svg.removeAttribute('role');
    S.svg.addEventListener('click', toucher);
    S.svg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toucher(e); } });
    var bt = rangee(host);
    D.bouton(bt, '▶ Refaire l\'addition', lancer);
    D.bouton(bt, 'Retenue en cascade', function () { a = [1, 1, 1, 1]; b = [1, 0, 0, 0]; lancer(); });
    D.bouton(bt, 'Au hasard', function () { for (var i = 0; i < 4; i++) { a[i] = Math.random() < 0.5 ? 1 : 0; b[i] = Math.random() < 0.5 ? 1 : 0; } lancer(); });
    var info = infos(host, 'en binaire&nbsp;: 1111 + 1111 = 11110<br>30');
    dessiner();
  }

  /* ================================================================ TOUT AVEC DES NON-ET
     portes : [x, y du centre, source 1, source 2, abscisse du coude 1, abscisse du coude 2] ; source = 'A', 'B' ou numéro de porte */
  function NonEt(host) {
    var MONT = {
      NON: { e: { A: 85 }, g: [[175, 85, 'A', 'A', 120, 120]], t: '<b>NON</b> avec une seule NON-ET&nbsp;: on lui donne deux fois la même entrée. «&nbsp;Pas (A et A)&nbsp;», c\'est «&nbsp;pas A&nbsp;».' },
      ET: { e: { A: 75, B: 95 }, g: [[110, 85, 'A', 'B', 70, 70], [250, 85, 0, 0, 205, 205]], t: '<b>ET</b> avec deux NON-ET&nbsp;: la seconde annule la négation de la première.' },
      OU: { e: { A: 40, B: 130 }, g: [[110, 40, 'A', 'A', 70, 70], [110, 130, 'B', 'B', 70, 70], [250, 85, 0, 1, 210, 210]], t: '<b>OU</b> avec trois NON-ET&nbsp;: c\'est une loi de De Morgan. «&nbsp;A ou B&nbsp;», c\'est «&nbsp;pas (non A et non B)&nbsp;».' },
      XOR: { e: { A: 40, B: 130 }, g: [[95, 85, 'A', 'B', 62, 62], [205, 50, 'A', 0, 62, 178], [205, 120, 0, 'B', 178, 62], [310, 85, 1, 2, 285, 285]], t: '<b>XOR</b> avec quatre NON-ET seulement, grâce à la première, dont la sortie sert deux fois. Avec un XOR et un ET, on sait additionner&nbsp;: tout un ordinateur est à portée.' }
    };
    var K = 'XOR', A = 1, B = 0;
    var haut = rangee(host);
    choix(haut, [['NON', 'NON'], ['ET', 'ET'], ['OU', 'OU'], ['XOR', 'XOR']], K, function (k) { K = k; dessiner(); });
    var S = planche(host, 430, 170, 'Circuit de portes NON-ET réalisant la porte choisie ; les fils parcourus par un 1 sont orange.', 600);
    var bas = rangee(host);
    bascule(bas, 'A', A, function (v) { A = v; dessiner(); });
    var bB = bascule(bas, 'B', B, function (v) { B = v; dessiner(); });
    var info = infos(host, [MONT.XOR.t]);
    function dessiner() {
      var M = MONT[K], out = [], fils = '', portes = '', noeuds = '', uses = {};
      function src(s) { return s === 'A' ? { x: 34, y: M.e.A, v: A } : s === 'B' ? { x: 34, y: M.e.B, v: B } : { x: M.g[s][0] + 58, y: M.g[s][1], v: out[s] }; }
      M.g.forEach(function (g) {
        [0, 1].forEach(function (k) {
          var s = src(g[2 + k]), y = g[1] + (k ? 10 : -10), xc = g[4 + k], cle = g[2 + k];
          var trait = fil('M' + s.x + ',' + s.y + ' H' + xc + ' V' + y + ' H' + (g[0] + 2), s.v);
          fils = s.v ? fils + trait : trait + fils;                    // les fils à 1 passent au-dessus
          (uses[cle] = uses[cle] || []).push([xc, s.y, s.v, y]);
        });
        out.push(1 - (src(g[2]).v & src(g[3]).v));
        portes += symbole('NONET', g[0], g[1] - 20);
      });
      Object.keys(uses).forEach(function (c) { if (uses[c].length > 1) noeuds += point(uses[c][0][0], uses[c][0][1], uses[c][0][2], 4); });
      var der = M.g[M.g.length - 1], v = out[out.length - 1];
      S.peindre(fils + noeuds + fil('M' + (der[0] + 58) + ',' + der[1] + ' H400', v) + portes + lampe(408, der[1], v)
        + texte(18, M.e.A, 'A', { t: 17 }) + (M.e.B ? texte(18, M.e.B, 'B', { t: 17 }) : ''));
      bB.style.visibility = M.e.B ? '' : 'hidden';
      info.innerHTML = M.t;
    }
    dessiner();
  }

  /* ================================================================ LE CUBE DES ÉTATS À TROIS BITS */
  function Cube(host) {
    var COUL = ['#64748B', '#0B6FA8', '#006C65', '#5B8C2A', '#6B4FA0', '#B3261E', '#C2770B', '#970E53'];
    var G = {
      non: { f: function (a, b, c) { return [a, b, 1 - c]; }, t: '<b>NON sur c</b>&nbsp;: chaque état saute à l\'autre bout de son arête verticale.' },
      cnot: { f: function (a, b, c) { return [a, b, c ^ b]; }, t: '<b>CNOT</b>&nbsp;: c n\'est retourné que si b vaut 1. Seule la face de droite bouge.' },
      tof: { f: function (a, b, c) { return [a, b, c ^ (a & b)]; }, t: '<b>Toffoli</b>&nbsp;: c n\'est retourné que si a et b valent 1. Seuls 110 et 111 échangent leurs places.' },
      fred: { f: function (a, b, c) { return a ? [a, c, b] : [a, b, c]; }, t: '<b>Fredkin</b>&nbsp;: si a vaut 1, b et c sont échangés. Seuls 101 et 110 échangent leurs places.' },
      et: { f: function (a, b) { return [a, b, a & b]; }, t: '<b>c&nbsp;←&nbsp;a&nbsp;ET&nbsp;b</b>&nbsp;: on écrase c par le résultat. Des états se rejoignent sur le même sommet.' }
    };
    var etat, cle = 'tof', compte = 0, perdu = false, stop = function () {};
    var duo = el('div', 'dyn-duo'), g1 = el('div'), g2 = el('div');
    g1.style.flex = '1 1 9rem'; g2.style.flex = '2 1 16rem'; duo.appendChild(g1); duo.appendChild(g2); host.appendChild(duo);
    var S1 = planche(g1, 170, 200, 'Schéma de la porte sur trois fils a, b, c.', 210), S2 = planche(g2, 300, 252, 'Cube dont les huit sommets sont les états de trois bits ; la porte déplace les boules d\'un sommet à l\'autre.', 400);
    function pos(q) { var a = q[0], b = q[1], c = q[2]; return [46 + 138 * b + 66 * a, 216 - 132 * c - 50 * a]; }
    function bits(n) { return [n >> 2 & 1, n >> 1 & 1, n & 1]; }
    function schema() {
      var Y = [40, 100, 160], s = '', x = 88;
      ['a', 'b', 'c'].forEach(function (n, i) { s += '<line x1="34" y1="' + Y[i] + '" x2="150" y2="' + Y[i] + '" stroke="' + ENCRE + '" stroke-width="2"/>' + texte(18, Y[i], '<tspan font-style="italic">' + n + '</tspan>', { t: 18 }); });
      function lien(y0, y1) { s += '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" stroke="' + BLEU + '" stroke-width="2.4"/>'; }
      function com(y) { s += '<circle cx="' + x + '" cy="' + y + '" r="6" fill="' + BLEU + '"/>'; }
      function cib(y) { s += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#fff" stroke="' + BLEU + '" stroke-width="2.4"/><path d="M' + (x - 13) + ',' + y + ' h26 M' + x + ',' + (y - 13) + ' v26" stroke="' + BLEU + '" stroke-width="2.4"/>'; }
      function croix(y) { s += '<path d="M' + (x - 8) + ',' + (y - 8) + ' l16,16 m0,-16 l-16,16" stroke="' + BLEU + '" stroke-width="2.6"/>'; }
      if (cle === 'non') cib(160);
      if (cle === 'cnot') { lien(100, 160); com(100); cib(160); }
      if (cle === 'tof') { lien(40, 160); com(40); com(100); cib(160); }
      if (cle === 'fred') { lien(40, 160); com(40); croix(100); croix(160); }
      if (cle === 'et') { lien(40, 160); com(40); com(100); s += '<rect x="' + (x - 21) + '" y="142" width="42" height="36" rx="6" fill="#FBF1F5" stroke="' + MAG + '" stroke-width="2.2"/>' + texte(x, 160.5, 'ET', { c: MAG, g: 1 }); }
      S1.peindre(s);
    }
    function dessiner(P) {
      var s = '', n;
      for (n = 0; n < 8; n++) {
        var q = bits(n), p = pos(q);
        [0, 1, 2].forEach(function (k) { if (!q[k]) { var r = q.slice(); r[k] = 1; var p2 = pos(r); s += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="#CBD5E1" stroke-width="2"' + ((q[0] && !q[1] && k === 2) || (q[0] && !q[2] && k === 1) || (!q[1] && !q[2] && k === 0) ? ' stroke-dasharray="4 4"' : '') + '/>'; } });
      }
      for (n = 0; n < 8; n++) { var qq = bits(n), pp = pos(qq); s += '<circle cx="' + pp[0] + '" cy="' + pp[1] + '" r="5" fill="#CBD5E1"/>' + texte(pp[0] + (qq[0] ? 25 : -24), pp[1] + (qq[0] ? -17 : 19), qq.join(''), { t: 12.5, c: PALE, h: 1 }); }
      P.forEach(function (p, i) { s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="14.5" fill="' + COUL[i] + '" stroke="#fff" stroke-width="2"/>' + texte(p[0].toFixed(1), (p[1] + 0.5).toFixed(1), bits(i).join(''), { t: 12, c: '#fff', g: 1 }); });
      S2.peindre(s);
    }
    /* position des boules, écartées quand elles partagent un sommet */
    function places() {
      var parSommet = {};
      etat.forEach(function (q, i) { (parSommet[q.join('')] = parSommet[q.join('')] || []).push(i); });
      return etat.map(function (q, i) { var l = parSommet[q.join('')], p = pos(q), k = l.indexOf(i) - (l.length - 1) / 2; return [p[0] + 25 * k, p[1] + 4 * k]; });
    }
    function distincts() { var s = {}; etat.forEach(function (q) { s[q.join('')] = 1; }); return Object.keys(s).length; }
    function dire() {
      var n = distincts(), m;
      if (!compte) m = 'Les huit états possibles, chacun sur son sommet. Choisissez une porte pour l\'appliquer.';
      else {
        m = G[cle].t + '<br>8 états de départ, <b>' + n + ' sommets occupés</b>&nbsp;: ';
        if (n < 8) m += 'on ne peut plus savoir d\'où l\'on vient, et aucune porte ne séparera les boules réunies.';
        else if (etat.every(function (q, i) { return q.join('') === bits(i).join(''); })) m += 'tout est revenu à sa place.';
        else m += 'rien n\'est perdu. Appliquez la même porte une seconde fois pour revenir en arrière.';
      }
      info.innerHTML = m;
    }
    function appliquer(k) {
      stop(); cle = k; compte++;
      var p0 = places(); etat = etat.map(function (q) { return G[k].f(q[0], q[1], q[2]); }); var p1 = places();
      schema(); dire();
      stop = animer(900, function (u) {
        dessiner(p0.map(function (p, i) {
          var dx = p1[i][0] - p[0], dy = p1[i][1] - p[1], b = 34 * Math.sin(Math.PI * u) * (Math.hypot(dx, dy) > 40 ? 1 : 0), L = Math.hypot(dx, dy) || 1;
          return [p[0] + dx * u - dy / L * b * 0.6, p[1] + dy * u + dx / L * b * 0.6];   // deux boules qui s'échangent se contournent
        }));
      });
    }
    function debut() { stop(); compte = 0; etat = []; for (var n = 0; n < 8; n++) etat.push(bits(n)); schema(); dessiner(places()); dire(); }
    var bt = rangee(host);
    [['non', 'NON'], ['cnot', 'CNOT'], ['tof', 'Toffoli'], ['fred', 'Fredkin'], ['et', 'c ← a ET b']].forEach(function (q) { D.bouton(bt, q[1], function () { appliquer(q[0]); }); });
    D.bouton(bt, '↺ Recommencer', debut);
    var info = infos(host, G.et.t + '<br>8 états de départ, <b>4 sommets occupés</b>&nbsp;: on ne peut plus savoir d\'où l\'on vient, et aucune porte ne séparera les boules réunies.');
    debut();
  }

  /* ================================================================ LA PORTE À BOULES DE BILLARD
     Deux boules de même masse, vitesses horizontales égales, verticales opposées. Si les deux sont là, elles se touchent en
     x = XC et échangent leurs vitesses verticales ; seule, chacune continue tout droit. */
  function Billard(host) {
    var A = 1, B = 1, W = 470, H = 256, Y = 128, R = 14, XC = 190, X0 = 34, X1 = 372, PENTE = 0.5, x = X0, pause = 0;
    var S = planche(host, W, H, 'Deux boules lancées l\'une vers l\'autre ; selon leur présence, elles sortent par quatre chemins différents.', 640);
    /* décalage vertical, compté vers le haut, de la boule partie du haut */
    function hA(x, choc) { var d = R + PENTE * (XC - x); return x <= XC || !choc ? d : R + PENTE * (x - XC); }
    function chemin(choc, sg, c, larg, tir) { var p = [[X0, Y - sg * hA(X0, choc)], [XC, Y - sg * hA(XC, choc)], [X1, Y - sg * hA(X1, choc)]]; return '<polyline points="' + p.map(function (q) { return q.join(','); }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="' + larg + '"' + (tir ? ' stroke-dasharray="5 6"' : '') + '/>'; }
    function boule(x, y, c, n) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + R + '" fill="' + c + '"/>' + '<circle cx="' + (x - 4.5).toFixed(1) + '" cy="' + (y - 5).toFixed(1) + '" r="3.4" fill="#fff" opacity="0.55"/>' + texte(x.toFixed(1), (y + 1).toFixed(1), n, { c: '#fff', t: 14, g: 1 }); }
    function dessiner() {
      var choc = A && B, s = '', arrive = x >= X1 - 1;
      s += chemin(true, 1, '#CBD5E1', 2, 1) + chemin(true, -1, '#CBD5E1', 2, 1) + chemin(false, 1, '#CBD5E1', 2, 1) + chemin(false, -1, '#CBD5E1', 2, 1);
      if (choc && Math.abs(x - XC) < 14) s += '<circle cx="' + XC + '" cy="' + Y + '" r="' + (10 + Math.abs(x - XC)) + '" fill="none" stroke="' + OCRE + '" stroke-width="2.5" opacity="' + (1 - Math.abs(x - XC) / 14).toFixed(2) + '"/>';
      [[true, 1, 'A et B', choc], [false, -1, 'B sans A', B && !A], [false, 1, 'A sans B', A && !B], [true, -1, 'A et B', choc]].forEach(function (q) {
        var y = Y - q[1] * hA(X1, q[0]), v = q[3] && arrive;
        s += texte(X1 + 22, y, q[2], { a: 'start', t: 16, c: v ? OCRE : PALE, g: v });
      });
      if (A) s += boule(x, Y - hA(x, choc), BLEU, 'A');
      if (B) s += boule(x, Y + hA(x, choc), MAG, 'B');
      S.peindre(s);
    }
    var bt = rangee(host);
    bascule(bt, 'A', A, function (v) { A = v; relancer(); });
    bascule(bt, 'B', B, function (v) { B = v; relancer(); });
    var bP = D.bouton(bt, calme ? '▶ Lancer' : '❚❚ Pause', function () { self.anime = !self.anime; bP.textContent = self.anime ? '❚❚ Pause' : '▶ Reprendre'; D.lancer(); });
    var info = infos(host, 'Les deux boules sont là&nbsp;: elles se heurtent et ressortent par les chemins extérieurs, qui signalent «&nbsp;A et B&nbsp;».');
    function dire() {
      info.innerHTML = A && B ? 'Les deux boules sont là&nbsp;: elles se heurtent et ressortent par les chemins extérieurs, qui signalent «&nbsp;A et B&nbsp;».'
        : A || B ? 'Une boule seule ne rencontre personne et file tout droit&nbsp;: elle sort par le chemin «&nbsp;' + (A ? 'A sans B' : 'B sans A') + '&nbsp;».'
          : 'Aucune boule en entrée, aucune en sortie&nbsp;: les boules, elles non plus, ne se perdent ni ne se créent.';
    }
    function relancer() { x = calme && !self.anime ? X1 : X0; pause = 0; dire(); dessiner(); }
    var self = { surveille: host, visible: true, anime: !calme };
    self.pas = function () { if (x < X1) x = Math.min(X1, x + 2.4); else if (++pause > 70) { pause = 0; x = X0; } dessiner(); };
    if (calme) x = X1;
    dire(); dessiner(); D.enregistrer(self);
  }

  /* ================================================================ DES BANDES POUR GUIDER LES BOULES
     Boules de rayon 1 qui avancent en diagonale d'une case par temps ; tout choc a lieu à un instant entier.
     m : bandes [x, y, 'h' ou 'v'] ; b : boules [x, y, vx, vy, couleur, nom] au temps 0 (y vers le haut) ; s : sorties */
  function Bandes(host) {
    var E = 19, W = 430, H = 310, CX = 146, CY = 155, R = E;
    var TOURS = {
      devier: { nom: 'Dévier', m: [[0, -1, 'h']], b: [[-5, 5, 1, -1, BLEU, '']], T: 12, s: [], t: 'Une seule bande suffit à faire tourner la boule d\'un quart de tour.' },
      decaler: { nom: 'Décaler', m: [[0, 1, 'h'], [2, -3, 'h']], b: [[-5, -5, 1, 1, BLEU, '']], T: 13, s: [], ombre: 1, t: 'Deux bandes font glisser la trajectoire sur le côté. En pointillé, la route qu\'elle aurait suivie.' },
      retarder: { nom: 'Retarder', m: [[0, 1, 'h'], [2, -3, 'h'], [5, 0, 'v'], [1, 2, 'v']], b: [[-5, -5, 1, 1, BLEU, '']], T: 16, s: [], ombre: 1, t: 'Quatre bandes imposent un détour. La boule reprend sa route au même endroit, mais quatre temps plus tard.' },
      croiser: { nom: 'Croiser', m: [[1, 3, 'h'], [1, -3, 'h']], b: [[-5, 6, 1, -1, BLEU, 'A'], [-5, -6, 1, 1, MAG, 'B']], T: 12, s: [[7, 6, 'B'], [7, -6, 'A']], t: '' },
      aiguiller: { nom: 'Aiguiller', m: [[1, 3, 'h'], [3, -5, 'h']], b: [[-5, 6, 1, -1, BLEU, 'C'], [-5, -6, 1, 1, MAG, 'X']], T: 12, s: [[7, 6, 'X sans C'], [7, 2, 'X et C'], [7, -6, 'C']], t: '' }
    };
    var K = 'aiguiller', V = [1, 1], t = 0, pause = 0, P, F;
    function calculer(b, m, T) {
      b = b.map(function (q) { return q.slice(); });
      var h = b.map(function () { return []; });
      for (var n = 0; n <= T; n++) {
        b.forEach(function (q, i) { h[i].push([q[0], q[1]]); });
        if (b.length > 1 && b[0][0] === b[1][0] && Math.abs(b[0][1] - b[1][1]) === 2 && (b[0][1] - b[1][1]) * (b[0][3] - b[1][3]) < 0) { var v = b[0][3]; b[0][3] = b[1][3]; b[1][3] = v; }
        b.forEach(function (q) {
          m.forEach(function (w) {
            if (w[2] === 'h' && q[0] === w[0] && q[1] + q[3] === w[1]) q[3] = -q[3];
            if (w[2] === 'v' && q[1] === w[1] && q[0] + q[2] === w[0]) q[2] = -q[2];
          });
          q[0] += q[2]; q[1] += q[3];
        });
      }
      return h;
    }
    function X(x) { return +(CX + E * x).toFixed(1); }
    function Y(y) { return +(CY - E * y).toFixed(1); }
    function route(h, c, l, o) { return '<polyline points="' + h.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="' + l + '" stroke-linejoin="round" ' + (o || '') + '/>'; }
    var haut = rangee(host);
    choix(haut, Object.keys(TOURS).map(function (k) { return [k, TOURS[k].nom]; }), K, function (k) { K = k; charger(); });
    var S = planche(host, W, H, 'Des boules de billard en mouvement diagonal, guidées par de courtes bandes.', 600);
    var bt = rangee(host), b0 = bascule(bt, 'A', 1, function (v) { V[0] = v; tracer(); }), b1 = bascule(bt, 'B', 1, function (v) { V[1] = v; tracer(); });
    var bP = D.bouton(bt, calme ? '▶ Lancer' : '❚❚ Pause', function () { self.anime = !self.anime; bP.textContent = self.anime ? '❚❚ Pause' : '▶ Reprendre'; D.lancer(); });
    var info = infos(host, ['<b>C est là&nbsp;:</b> les deux boules se heurtent deux fois. X ressort par la voie du milieu, et C reprend exactement sa route, comme si de rien n\'était.']);
    function noms(b, i) { b.innerHTML = TOURS[K].b[i][5] + '&nbsp;=&nbsp;' + V[i]; b.setAttribute('aria-pressed', V[i] ? 'true' : 'false'); }
    function charger() {
      var deux = TOURS[K].b.length > 1; V[0] = V[1] = 1;
      b0.style.display = b1.style.display = deux ? '' : 'none';
      tracer();
    }
    function tracer() {
      var J = TOURS[K], deux = J.b.length > 1;
      if (deux) { noms(b0, 0); noms(b1, 1); }
      P = J.b.filter(function (q, i) { return V[i]; });
      F = '';
      (deux ? [[1, 1], [1, 0], [0, 1]] : [[1]]).forEach(function (c) { calculer(J.b.filter(function (q, i) { return c[i]; }), J.m, J.T).forEach(function (h) { F += route(h, '#CBD5E1', 1.5); }); });
      if (J.ombre) F += route(calculer(J.b, [], J.T)[0], GRIS, 1.4, 'stroke-dasharray="4 5"');
      F = '<g>' + F + '</g>';
      J.m.forEach(function (w) {
        var h = w[2] === 'h', u = 0.8, dehors = h ? (w[1] > (K === 'devier' ? 0 : -1) ? 1 : -1) : (w[0] > 3 ? 1 : -1);
        F += h ? '<rect x="' + X(w[0] - u) + '" y="' + (Y(w[1]) - (dehors > 0 ? 6 : 0)) + '" width="' + 2 * u * E + '" height="6" rx="1.5" fill="' + VERT + '"/>' : '<rect x="' + (X(w[0]) - (dehors > 0 ? 0 : 6)) + '" y="' + Y(w[1] + u) + '" width="6" height="' + 2 * u * E + '" rx="1.5" fill="' + VERT + '"/>';
      });
      P = P.map(function (q) { return { c: q[4], n: q[5] }; });
      calculer(J.b.filter(function (q, i) { return V[i]; }), J.m, J.T).forEach(function (h, i) { P[i].h = h; });
      t = calme && !self.anime ? J.T : 0; pause = 0; dire(); dessiner();
    }
    function dessiner() {
      var J = TOURS[K], s = F, n = Math.min(Math.floor(t), J.T - 1), u = t - n;
      P.forEach(function (q) {
        var tr = q.h.slice(0, n + 1); tr.push([q.h[n][0] + u * (q.h[n + 1][0] - q.h[n][0]), q.h[n][1] + u * (q.h[n + 1][1] - q.h[n][1])]); q.p = tr[tr.length - 1];
        s += route(tr, q.c, 2, 'opacity="0.6"');
      });
      J.s.forEach(function (q) {
        var pres = P.some(function (b) { var f = b.h[J.T]; return t >= J.T - 0.01 && Math.abs(f[1] - q[1]) < 0.5; });
        s += texte(X(q[0]) + 28, Y(q[1]), q[2], { a: 'start', t: 16, c: pres ? OCRE : PALE, g: pres });
      });
      P.forEach(function (q) {
        var x = X(q.p[0]), y = Y(q.p[1]);
        s += '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="' + q.c + '" fill-opacity="0.93"/><circle cx="' + (x - 6) + '" cy="' + (y - 7) + '" r="4" fill="#fff" opacity="0.55"/>' + (q.n ? texte(x, y + 1, q.n, { c: '#fff', t: 15, g: 1 }) : '');
      });
      S.peindre(s);
    }
    function dire() {
      var J = TOURS[K], a = V[0], b = V[1];
      info.innerHTML = J.t || (!a && !b ? 'Aucune boule en entrée, aucune en sortie.'
        : K === 'croiser' ? (a && b ? 'Les boules se heurtent deux fois et échangent leurs routes. Comme elles sont identiques, tout se passe comme si les deux signaux s\'étaient traversés.' : 'Une boule seule passe tout droit, entre les bandes.')
          : a && b ? '<b>C est là&nbsp;:</b> les deux boules se heurtent deux fois. X ressort par la voie du milieu, et C reprend exactement sa route, comme si de rien n\'était.'
            : b ? '<b>C est absente&nbsp;:</b> X file tout droit et sort par la voie du haut.' : 'C seule traverse sans rien toucher, et sort en bas.');
    }
    var self = { surveille: host, visible: true, anime: !calme };
    self.pas = function () { var T = TOURS[K].T; if (t < T) t = Math.min(T, t + 0.065); else if (++pause > 70) { pause = 0; t = 0; } dessiner(); };
    charger(); D.enregistrer(self);
  }

  /* ================================================================ LA PORTE DE FREDKIN */
  function Fredkin(host) {
    var MODES = {
      libre: { nom: 'Trois entrées', fixe: {}, s: ['a', '', ''] },
      et: { nom: 'Un ET', fixe: { c: 0 }, s: ['a', '(NON a) ET b', 'a ET b'], r: [2] },
      ou: { nom: 'Un OU', fixe: { c: 1 }, s: ['a', 'a OU b', '(NON a) OU b'], r: [1] },
      non: { nom: 'Un NON', fixe: { b: 0, c: 1 }, s: ['a', 'a', 'NON a'], r: [2] }
    };
    var K = 'libre', V = { a: 1, b: 1, c: 0 }, Y = [38, 104, 164], u = 1, stop = function () {};
    choix(rangee(host), Object.keys(MODES).map(function (k) { return [k, MODES[k].nom]; }), K, function (k) { K = k; charger(); });
    var S = planche(host, 460, 204, 'Porte de Fredkin : le fil a traverse ; s\'il vaut 1, les fils b et c se croisent.', 640);
    var bt = rangee(host), B = {};
    ['a', 'b', 'c'].forEach(function (n) { B[n] = bascule(bt, '<i>' + n + '</i>', V[n], function (v) { V[n] = v; partir(); }); });
    var info = infos(host, ['<b><i>a</i> = 1&nbsp;: les fils <i>b</i> et <i>c</i> se croisent.</b> Il entre trois 1, il en sort trois.<br>On récupère NON <i>a</i> en bas, et une copie de <i>a</i> au milieu.']);
    function charger() {
      var f = MODES[K].fixe;
      ['a', 'b', 'c'].forEach(function (n) { if (n in f) V[n] = f[n]; B[n].style.display = n in f ? 'none' : ''; B[n].innerHTML = '<i>' + n + '</i>&nbsp;=&nbsp;' + V[n]; B[n].setAttribute('aria-pressed', V[n] ? 'true' : 'false'); });
      partir();
    }
    function pts(i) { var j = i && V.a ? 3 - i : i; return [[66, Y[i]], [150, Y[i]], [262, Y[j]], [330, Y[j]]]; }
    function ligne(p) { return 'M' + p.map(function (q) { return q.join(','); }).join(' L'); }
    function sur(p, w) {
      var L = [], T = 0, k; for (k = 0; k < 3; k++) { L[k] = Math.hypot(p[k + 1][0] - p[k][0], p[k + 1][1] - p[k][1]); T += L[k]; }
      w *= T; for (k = 0; k < 2 && w > L[k]; k++) w -= L[k];
      var r = Math.min(1, w / L[k]); return [p[k][0] + r * (p[k + 1][0] - p[k][0]), p[k][1] + r * (p[k + 1][1] - p[k][1])];
    }
    function dessiner() {
      var M = MODES[K], x = [V.a, V.b, V.c], o = [V.a, V.a ? V.c : V.b, V.a ? V.b : V.c], s = '', f = 'stroke="#CBD5E1" stroke-width="1.6" stroke-dasharray="4 5" fill="none"';
      s += '<rect x="136" y="74" width="140" height="120" rx="10" fill="#F6F9FC" stroke="' + BLEU + '" stroke-width="1.8"/>';
      s += V.a ? '<path d="M150,104 H262 M150,164 H262" ' + f + '/>' : '<path d="M150,104 L262,164 M150,164 L262,104" ' + f + '/>';
      s += '<path d="M206,38 V74" stroke="' + (V.a ? OCRE : GRIS) + '" stroke-width="' + (V.a ? 2.6 : 1.8) + '"/><circle cx="206" cy="38" r="5" fill="' + (V.a ? OCRE : GRIS) + '"/>';
      [0, 1, 2].forEach(function (i) { s += '<path d="' + ligne(pts(i)) + '" fill="none" stroke="' + (x[i] ? OCRE : GRIS) + '" stroke-width="' + (x[i] ? 2.6 : 1.8) + '" stroke-linejoin="round"/>'; });
      [0, 1, 2].forEach(function (i) {
        var n = 'abc'[i], fixe = n in M.fixe, res = M.r && M.r.indexOf(i) >= 0, vu = u >= 1;
        s += '<rect x="42" y="' + (Y[i] - 12) + '" width="24" height="24" rx="5" fill="' + (x[i] ? OCRE : '#fff') + '" stroke="' + (fixe ? ENCRE : OCRE) + '" stroke-width="1.6"/>' + texte(54, Y[i] + 1, x[i], { t: 15, c: x[i] ? '#fff' : ENCRE }) + texte(24, Y[i], '<tspan font-style="italic">' + n + '</tspan>', { t: 17 });
        s += '<rect x="330" y="' + (Y[i] - 12) + '" width="24" height="24" rx="5" fill="' + (vu && o[i] ? OCRE : '#fff') + '" stroke="' + (res ? VERT : OCRE) + '" stroke-width="' + (res ? 2.4 : 1.6) + '"/>' + (vu ? texte(342, Y[i] + 1, o[i], { t: 15, c: o[i] ? '#fff' : ENCRE }) : '');
        s += texte(364, Y[i], M.s[i], { a: 'start', t: 15, c: res ? VERT : PALE, g: res });
        if (u < 1 && x[i]) { var p = sur(pts(i), u); s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="8" fill="' + OCRE + '" stroke="#fff" stroke-width="1.5"/>'; }
      });
      S.peindre(s);
    }
    function dire() {
      var n = V.a + V.b + V.c, N = ['aucun', 'un seul', 'deux', 'trois'];
      info.innerHTML = (V.a ? '<b><i>a</i> = 1&nbsp;: les fils <i>b</i> et <i>c</i> se croisent.</b> ' : '<b><i>a</i> = 0&nbsp;: les fils <i>b</i> et <i>c</i> vont tout droit.</b> ')
        + (n ? 'Il entre ' + N[n] + ' 1, il en sort ' + N[n] + '.' : 'Aucun 1 en entrée, aucun en sortie.')
        + '<br>' + { libre: 'Aucun bit n\'est modifié&nbsp;: ils changent seulement de fil.', et: 'Avec <i>c</i> = 0, on lit <i>a</i> ET <i>b</i> en bas.', ou: 'Avec <i>c</i> = 1, on lit <i>a</i> OU <i>b</i> au milieu.', non: 'On récupère NON <i>a</i> en bas, et une copie de <i>a</i> au milieu.' }[K];
    }
    function partir() { stop(); dire(); u = 0; stop = animer(1100, function (w) { u = w; dessiner(); }, function () { u = 1; dessiner(); }); }
    dire(); dessiner();
  }

  /* ================================================================ LA SPHÈRE DE BLOCH */
  function Bloch(host) {
    var R = 100, CX = 150, CY = 138, F = Math.PI / 6, E = 0.32, r2 = Math.SQRT1_2;
    var G = {
      X: ['X (NON)', [1, 0, 0], Math.PI, 'demi-tour autour de l\'axe <i>x</i>'],
      V: ['√NON', [1, 0, 0], Math.PI / 2, 'quart de tour autour de l\'axe <i>x</i>, la moitié d\'un NON'],
      H: ['H', [r2, 0, r2], Math.PI, 'demi-tour autour de la bissectrice des axes <i>x</i> et <i>z</i>'],
      Z: ['Z', [0, 0, 1], Math.PI, 'demi-tour autour de l\'axe vertical'],
      S: ['S', [0, 0, 1], Math.PI / 2, 'quart de tour autour de l\'axe vertical, la moitié de Z'],
      T: ['T', [0, 0, 1], Math.PI / 4, 'huitième de tour autour de l\'axe vertical, la moitié de S']
    };
    var v = [0, 0, 1], trace = [], hist = [], axe = null, cible = null, stop = function () {};
    var duo = el('div', 'dyn-duo'), g1 = el('div'), g2 = el('div', 'po-lecture');
    g1.style.flex = '1 1 16rem'; g2.style.flex = '1 1 14rem'; duo.appendChild(g1); duo.appendChild(g2); host.appendChild(duo);
    var P = planche(g1, 300, 276, 'Sphère de Bloch : la flèche est l\'état du qubit, les portes la font tourner.', 380);
    function pr(q) { var d = q[0] * Math.cos(F) + q[1] * Math.sin(F); return [CX + R * (q[1] * Math.cos(F) - q[0] * Math.sin(F)), CY - R * (q[2] * Math.cos(E) - d * Math.sin(E)), d * Math.cos(E) + q[2] * Math.sin(E)]; }
    function tourner(q, n, a) {
      var c = Math.cos(a), s = Math.sin(a), p = (q[0] * n[0] + q[1] * n[1] + q[2] * n[2]) * (1 - c);
      return [q[0] * c + (n[1] * q[2] - n[2] * q[1]) * s + n[0] * p, q[1] * c + (n[2] * q[0] - n[0] * q[2]) * s + n[1] * p, q[2] * c + (n[0] * q[1] - n[1] * q[0]) * s + n[2] * p];
    }
    function ligne(pts, c, l, o) { return '<polyline points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="' + l + '" ' + (o || '') + '/>'; }
    var FOND = (function () {
      var av = [], ar = [], k, s = '<defs><radialGradient id="po-sph" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DCE8F4"/></radialGradient></defs><circle cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="url(#po-sph)" stroke="' + GRIS + '" stroke-width="1.5"/>';
      for (k = 0; k <= 60; k++) { var t = F - Math.PI / 2 + Math.PI * k / 60; av.push(pr([Math.cos(t), Math.sin(t), 0])); ar.push(pr([Math.cos(t + Math.PI), Math.sin(t + Math.PI), 0])); }
      s += ligne(av, GRIS, 1.4) + ligne(ar, GRIS, 1.2, 'stroke-dasharray="4 4"');
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function (a) { s += ligne([pr(a), pr(a.map(function (z) { return -z; }))], '#CBD5E1', 1.4); });
      [[[0, 0, 1], '|0⟩', 0, -15], [[0, 0, -1], '|1⟩', 0, 15], [[1, 0, 0], '|+⟩', -13, 15], [[-1, 0, 0], '|−⟩', 14, -13], [[0, 1, 0], '|+i⟩', 24, 5], [[0, -1, 0], '|−i⟩', -24, -5]].forEach(function (q) { var p = pr(q[0]); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.8" fill="' + PALE + '"/>' + texte((p[0] + q[2]).toFixed(1), (p[1] + q[3]).toFixed(1), q[1], { t: 15, h: 1 }); });
      return s;
    })();
    var NOMS = [[[0, 0, 1], '|0⟩'], [[0, 0, -1], '|1⟩'], [[1, 0, 0], '|+⟩'], [[-1, 0, 0], '|−⟩'], [[0, 1, 0], '|+i⟩'], [[0, -1, 0], '|−i⟩']];
    g2.innerHTML = '<p class="po-etat"></p><div class="po-barre"><span>0</span><i><b style="background:' + BLEU + '"></b></i><em></em></div><div class="po-barre"><span>1</span><i><b style="background:' + MAG + '"></b></i><em></em></div><p class="po-hist"></p>';
    var eEtat = g2.querySelector('.po-etat'), eB = g2.querySelectorAll('.po-barre b'), eP = g2.querySelectorAll('.po-barre em'), eH = g2.querySelector('.po-hist');
    function dessiner() {
      var s = FOND, p = pr(v), o = pr([0, 0, 0]), L = Math.hypot(p[0] - o[0], p[1] - o[1]);
      if (axe) s += ligne([pr(axe.map(function (z) { return 1.18 * z; })), pr(axe.map(function (z) { return -1.18 * z; }))], OCRE, 2, 'stroke-dasharray="6 5"');
      if (trace.length > 1) s += ligne(trace.map(pr), OCRE, 2.4, 'stroke-linecap="round" opacity="0.75"');
      s += ligne([o, p], MAG, 3.4, 'stroke-linecap="round"');
      if (L > 16) { var ux = (p[0] - o[0]) / L, uy = (p[1] - o[1]) / L; s += '<path d="M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' l' + (-13 * ux - 6 * uy).toFixed(1) + ',' + (-13 * uy + 6 * ux).toFixed(1) + ' l' + (12 * uy).toFixed(1) + ',' + (-12 * ux).toFixed(1) + ' Z" fill="' + MAG + '"/>'; }
      else s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5.5" fill="' + MAG + '"/>';
      P.peindre(s);
      var p0 = Math.max(0, Math.min(1, (1 + v[2]) / 2));
      [p0, 1 - p0].forEach(function (q, i) { eB[i].style.width = (100 * q).toFixed(1) + '%'; eP[i].textContent = Math.round(100 * q) + ' %'; });
      var nom = NOMS.filter(function (q) { return q[0][0] * v[0] + q[0][1] * v[1] + q[0][2] * v[2] > 0.9995; })[0];
      eEtat.innerHTML = 'État&nbsp;: <b>' + (nom ? nom[1] : 'intermédiaire') + '</b>';
      eH.innerHTML = 'Portes appliquées&nbsp;: ' + (hist.length ? (hist.length > 8 ? '… ' : '') + hist.slice(-8).join(', ') : 'aucune');
    }
    function finir() { stop(); if (cible) { v = cible; cible = null; } axe = null; }
    function porte(k) {
      finir();
      var g = G[k], v0 = v; cible = tourner(v0, g[1], g[2]); axe = g[1]; trace = [v0]; hist.push(k === 'V' ? '√NON' : k);
      info.innerHTML = '<b>' + g[0] + '</b>&nbsp;: ' + g[3] + '.';
      stop = animer(300 + 260 * g[2], function (u) { v = tourner(v0, g[1], g[2] * u); trace = []; for (var i = 0; i <= 40; i++) trace.push(tourner(v0, g[1], g[2] * u * i / 40)); dessiner(); }, function () { v = cible; cible = null; setTimeout(function () { if (!cible) { axe = null; dessiner(); } }, 500); dessiner(); });
    }
    var bt = rangee(host);
    ['X', 'V', 'H', 'Z', 'S', 'T'].forEach(function (k) { D.bouton(bt, G[k][0], function () { porte(k); }); });
    var b2 = rangee(host);
    D.bouton(b2, 'Mesurer', function () {
      finir(); var p0 = (1 + v[2]) / 2, r = Math.random() < p0 ? 0 : 1, q = Math.round(100 * (r ? 1 - p0 : p0));
      v = [0, 0, r ? -1 : 1]; trace = []; hist = [];
      info.innerHTML = '<b>Mesure&nbsp;: ' + r + '</b> (probabilité ' + q + '&nbsp;%). La flèche a sauté au pôle&nbsp;: ce n\'est plus une rotation, et rien ne permet de revenir en arrière.'; dessiner();
    });
    D.bouton(b2, '↺ Repartir de |0⟩', function () { finir(); v = [0, 0, 1]; trace = []; hist = []; info.innerHTML = DEPART; dessiner(); });
    var DEPART = 'Appliquez deux fois √NON&nbsp;: la flèche passe de |0⟩ à |1⟩ en deux étapes.';
    var info = infos(host, '<b>Mesure&nbsp;: 0</b> (probabilité 100&nbsp;%). La flèche a sauté au pôle&nbsp;: ce n\'est plus une rotation, et rien ne permet de revenir en arrière.');
    info.innerHTML = DEPART; dessiner();
  }

  /* ================================================================ CIRCUITS À DEUX QUBITS, PAS À PAS
     état = 4 amplitudes réelles dans l'ordre 00, 01, 10, 11 (premier qubit = bit de poids fort) */
  function Circuit(host) {
    var h = Math.SQRT1_2;
    var JEU = {
      bell: { d: 0, p: [['H1'], ['C12']], t: ['Les deux qubits partent de |00⟩.', '<b>H</b> met le premier qubit en superposition&nbsp;: 0 et 1 à parts égales.', '<b>CNOT</b> retourne le second seulement dans la branche où le premier vaut 1. Il ne reste que 00 et 11&nbsp;: les deux qubits sont <b>intriqués</b>. Mesurez l\'un, vous connaissez l\'autre.'] },
      hzh: { d: 0, p: [['H1'], ['Z1'], ['H1']], t: ['Seul le premier qubit va changer.', '<b>H</b> ouvre deux chemins, 00 et 10.', '<b>Z</b> change le signe du chemin où le premier qubit vaut 1. Les probabilités n\'ont pas bougé d\'un cheveu.', '<b>H</b> referme les chemins&nbsp;: ils s\'annulent sur 00 et s\'ajoutent sur 10. Le signe invisible a retourné le qubit&nbsp;: c\'est une <b>interférence</b>.'] },
      swap: { d: 2, p: [['C12'], ['C21'], ['C12']], t: ['Départ&nbsp;: le premier qubit vaut 1, le second 0.', 'Premier CNOT&nbsp;: le second devient 1.', 'Deuxième CNOT, à l\'envers&nbsp;: le second vaut 1, il retourne le premier, qui devient 0.', 'Troisième CNOT&nbsp;: le premier vaut 0, rien ne bouge. Les deux valeurs ont été <b>échangées</b>, sans fil de brouillon.'] },
      envers: { d: 1, p: [['H1', 'H2'], ['C12'], ['H1', 'H2']], t: ['Départ&nbsp;: 01. Le premier qubit, qui commande, vaut 0&nbsp;: un CNOT seul ne ferait rien.', '<b>H</b> sur les deux qubits&nbsp;: les quatre chemins sont ouverts, deux avec un signe moins.', '<b>CNOT</b> échange 10 et 11, donc leurs signes. C\'est dans les signes du premier qubit que le changement s\'est logé.', 'Après les <b>H</b> de sortie, on lit 11&nbsp;: c\'est le qubit de <b>commande</b> qui a été retourné. Vu à travers des H, un CNOT marche à l\'envers.'] }
    };
    var K = 'bell', n = 0, etats, vue, stop = function () {};
    function porte(e, g) {
      var r = [0, 0, 0, 0], i;
      for (i = 0; i < 4; i++) {
        var a = i >> 1, b = i & 1;
        if (g === 'H1') { r[b] += h * e[i]; r[2 + b] += (a ? -h : h) * e[i]; }
        else if (g === 'H2') { r[2 * a] += h * e[i]; r[2 * a + 1] += (b ? -h : h) * e[i]; }
        else if (g === 'Z1') r[i] += a ? -e[i] : e[i];
        else if (g === 'C12') r[2 * a + (b ^ a)] += e[i];
        else if (g === 'C21') r[2 * (a ^ b) + b] += e[i];
      }
      return r;
    }
    var haut = rangee(host);
    choix(haut, [['bell', 'Intriquer'], ['hzh', 'Interférer'], ['swap', 'Échanger'], ['envers', 'CNOT à l\'envers']], K, function (k) { K = k; charger(); });
    var duo = el('div', 'dyn-duo'), g1 = el('div'), g2 = el('div'); g1.style.flex = g2.style.flex = '1 1 16rem'; duo.appendChild(g1); duo.appendChild(g2); host.appendChild(duo);
    g1.appendChild(el('p', 'po-sous', 'Le circuit')); g2.appendChild(el('p', 'po-sous', 'Les quatre amplitudes'));
    var S1 = planche(g1, 300, 170, 'Circuit à deux qubits ; les portes déjà appliquées sont colorées.', 360), S2 = planche(g2, 300, 170, 'Amplitudes des états 00, 01, 10 et 11, positives vers le haut, négatives vers le bas.', 360);
    var ket = el('p', 'po-etat'); host.appendChild(ket);
    var bt = rangee(host), bS = D.bouton(bt, 'Étape suivante ▶', function () { aller(n < JEU[K].p.length ? n + 1 : 0); });
    D.bouton(bt, '↺ Début', function () { aller(0); });
    var info = infos(host, [JEU.bell.t[2], JEU.hzh.t[3], JEU.envers.t[3]]);
    function circuit() {
      var J = JEU[K], Y = [50, 118], s = '', dep = [J.d >> 1, J.d & 1], pas = 210 / (J.p.length + 0.2);
      Y.forEach(function (y, i) { s += '<line x1="50" y1="' + y + '" x2="288" y2="' + y + '" stroke="' + ENCRE + '" stroke-width="1.8"/>' + texte(26, y, '|' + dep[i] + '⟩', { t: 17 }); });
      J.p.forEach(function (gs, k) {
        var x = 62 + pas * (k + 0.5), c = k < n ? (k === n - 1 ? MAG : BLEU) : GRIS, f = k < n ? (k === n - 1 ? '#FBF1F5' : '#EEF4FA') : '#fff';
        gs.forEach(function (g) {
          if (g[0] === 'C') {
            var y0 = Y[+g[1] - 1], y1 = Y[+g[2] - 1];
            s += '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" stroke="' + c + '" stroke-width="2.4"/><circle cx="' + x + '" cy="' + y0 + '" r="6" fill="' + c + '"/><circle cx="' + x + '" cy="' + y1 + '" r="13" fill="' + f + '" stroke="' + c + '" stroke-width="2.4"/><path d="M' + (x - 13) + ',' + y1 + ' h26 M' + x + ',' + (y1 - 13) + ' v26" stroke="' + c + '" stroke-width="2.4"/>';
          } else { var y = Y[+g[1] - 1]; s += '<rect x="' + (x - 17) + '" y="' + (y - 17) + '" width="34" height="34" rx="6" fill="' + f + '" stroke="' + c + '" stroke-width="2.4"/>' + texte(x, y + 0.5, g[0], { t: 18, c: c, g: 1 }); }
        });
      });
      S1.peindre(s);
    }
    function barres(e) {
      var B = 80, U = 58, s = '<line x1="14" y1="' + B + '" x2="286" y2="' + B + '" stroke="' + GRIS + '" stroke-width="1.5"/>';
      ['00', '01', '10', '11'].forEach(function (q, i) {
        var x = 50 + 67 * i, a = e[i], H = U * Math.abs(a);
        if (H > 0.3) s += '<rect x="' + (x - 17) + '" y="' + (a > 0 ? B - H : B).toFixed(1) + '" width="34" height="' + H.toFixed(1) + '" rx="3" fill="' + (a > 0 ? BLEU : MAG) + '"/>';
        s += texte(x, 158, '|' + q + '⟩', { t: 16 });
      });
      S2.peindre(s);
    }
    function ecrire(e) {
      var t = [], m = 0;
      ['00', '01', '10', '11'].forEach(function (q, i) { if (Math.abs(e[i]) > 1e-6) { m++; t.push([e[i] < 0, '|' + q + '⟩']); } });
      var s = t.map(function (q, i) { return (i ? (q[0] ? ' − ' : ' + ') : (q[0] ? '−' : '')) + q[1]; }).join('');
      return m === 1 ? s : (m === 2 ? '<span class="po-frac">1/√2</span>' : '<span class="po-frac">½</span>') + '&nbsp;(' + s + ')';
    }
    function aller(k) {
      stop(); var e0 = vue || etats[k], e1 = etats[k]; n = k;
      circuit(); ket.innerHTML = 'État&nbsp;: <b>' + ecrire(e1) + '</b>'; info.innerHTML = JEU[K].t[k];
      bS.textContent = k < JEU[K].p.length ? 'Étape suivante ▶' : 'Rejouer ▶';
      stop = animer(550, function (u) { vue = e0.map(function (a, i) { return a + (e1[i] - a) * u; }); barres(vue); });
    }
    function charger() {
      var e = [0, 0, 0, 0]; e[JEU[K].d] = 1; etats = [e];
      JEU[K].p.forEach(function (gs) { gs.forEach(function (g) { e = porte(e, g); }); etats.push(e); });
      vue = null; aller(0);
    }
    charger();
  }

  function lancer() {
    [['po-visages', Visages], ['po-addition', Addition], ['po-nonet', NonEt], ['po-cube', Cube], ['po-billard', Billard], ['po-bandes', Bandes], ['po-fredkin', Fredkin], ['po-bloch', Bloch], ['po-circuit', Circuit]].forEach(function (q) {
      [].forEach.call(document.querySelectorAll('.' + q[0]), function (h) { q[1](h); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer); else lancer();
})();

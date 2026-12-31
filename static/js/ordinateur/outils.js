/* Page « Ordinateur » : outils communs (window.Ord), à charger après dynsys.js et tqc/commun.js.
   Les schémas sont des SVG dont les traits et les textes gardent leur taille à l'écran quelle que soit la largeur :
   on dessine en unités du viewBox, mais épaisseurs et corps de texte se donnent en pixels.
     Ord.planche(hote, [L, H] ou f(largeur) -> [L, H, forme], description, dessin, largeurMax)
     Ord.txt, fil, fils, bus, noeud, porte, boite, bit : fragments de SVG
     Ord.defis(hôte, [[énoncé, test, indice], ...]) : défis « À vous » qui se cochent tout seuls
     Ord.octet, bascule : commandes HTML ; un fil à 1 est orange, comme dans la page sur les portes. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var el = D.el, NS = 'http://www.w3.org/2000/svg', K = 1, PETIT = false;
  var C = {
    bleu: '#004D80', rose: '#970E53', vert: '#006C65', ocre: '#C2770B', violet: '#6B4FA0', rouge: '#B3261E',
    encre: '#334155', doux: '#64748B', gris: '#9AA9BC', pale: '#DDE4EC',
    fB: '#EEF4FA', fR: '#FBF1F5', fV: '#E9F5F3', fO: '#FDF1DC', fVi: '#F3F0FA'
  };
  var NSS = ' vector-effect="non-scaling-stroke"';

  function planche(host, fmt, aria, dessin, maxW) {
    var wrap = el('div', 'dyn-stage'), svg = document.createElementNS(NS, 'svg'), S = { wrap: wrap, svg: svg, w: 0 };
    if (maxW) wrap.style.maxWidth = maxW + 'px';
    svg.setAttribute('class', 'or-svg'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', aria);
    wrap.appendChild(svg); host.appendChild(wrap);
    S.mesurer = function () {
      var w = wrap.clientWidth || 600;
      if (w === S.w) return false;
      var f = typeof fmt === 'function' ? fmt(w) : fmt;
      S.w = w; S.W = f[0]; S.H = f[1]; S.forme = f[2]; S.k = f[0] / w;
      svg.setAttribute('viewBox', '0 0 ' + f[0] + ' ' + f[1]);
      return true;
    };
    S.dessiner = function () { K = S.k; PETIT = S.w < 430; svg.innerHTML = dessin(S); };
    /* cb(clé, élément) quand on clique sur un élément data-c, ou qu'on l'active au clavier */
    S.clic = function (cb) {
      svg.setAttribute('role', 'group');
      function agir(e) {
        var g = e.target.closest && e.target.closest('[data-c]');
        if (!g) return;
        var c = g.getAttribute('data-c');
        cb(c);
        if (e.type === 'keydown') { var n = svg.querySelector('[data-c="' + c + '"]'); if (n) n.focus(); }
      }
      svg.addEventListener('click', agir);
      svg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); agir(e); } });
    };
    S.mesurer();
    D.observer(wrap, function () { if (S.mesurer()) S.dessiner(); });
    return S;
  }

  /* o : t taille en px, c couleur, g gras, a ancre, h halo blanc, r rotation, m chasse fixe */
  function txt(x, y, s, o) {
    o = o || {};
    var t = o.t || 14; if (PETIT) t = Math.max(11, t * 0.86);
    /* centré en hauteur par le calcul : avec dominant-baseline, Safari décale les mots en italique (tspan) à l'intérieur d'un texte */
    return '<text x="' + x + '" y="' + (+y + 0.343 * t * K).toFixed(2) + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (t * K).toFixed(2) + '" fill="' + (o.c || C.encre) + '"'
      + (o.g ? ' font-weight="bold"' : '') + (o.h ? ' stroke="#fff" stroke-width="' + (4 * K).toFixed(2) + '" paint-order="stroke" stroke-linejoin="round"' : '')
      + (o.r ? ' transform="rotate(' + o.r + ' ' + x + ' ' + y + ')"' : '') + ' style="font-variant-numeric:tabular-nums;pointer-events:none">' + s + '</text>';
  }
  function trait(d, coul, ep, tirets) { return '<path d="' + d + '" fill="none" stroke="' + coul + '" stroke-width="' + (ep || 1.3) + '" stroke-linejoin="round" stroke-linecap="round"' + (tirets ? ' stroke-dasharray="' + tirets + '"' : '') + NSS + '/>'; }
  function fil(d, v, coul) { return trait(d, v ? (coul || C.ocre) : C.gris, v ? 2.1 : 1.25); }
  /* [[tracé, valeur, couleur], ...] : les fils à 1 passent au-dessus des autres */
  function fils(l) { var a = '', b = ''; l.forEach(function (q) { if (q[1]) b += fil(q[0], 1, q[2]); else a += fil(q[0], 0); }); return a + b; }
  /* faisceau de huit fils : un double trait, teinté quand il transporte quelque chose */
  function bus(d, v, coul) { return trait(d, v ? (coul || C.ocre) : C.gris, 6) + trait(d, v ? '#FCE7C3' : '#fff', 3.4); }
  function noeud(x, y, v, coul) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (2.7 * Math.min(K, 1.3)).toFixed(2) + '" fill="' + (v ? coul || C.ocre : C.gris) + '"/>'; }

  /* porte logique : bord gauche en x, milieu en y, échelle e. Corps de 50 x 40 (sortie en x + 50 e, ou x + 58 e s'il y a un rond) ;
     entrées à y - 10 e et y + 10 e. bas : la porte regarde vers le bas, (x, y) étant alors le milieu de son bord supérieur. */
  var CORPS = { ET: 'M0,0 H30 A20,20 0 0 1 30,40 H0 Z', OU: 'M0,0 H14 Q38,2 50,20 Q38,38 14,40 H0 Q13,20 0,0 Z', NON: 'M4,3 L48,20 L4,37 Z' };
  function porte(type, x, y, e, o) {
    o = o || {};
    var base = { ET: 'ET', NONET: 'ET', OU: 'OU', XOR: 'OU', NON: 'NON' }[type], inv = type === 'NONET' || type === 'NON', c = o.c || C.bleu;
    var tr = o.bas ? 'translate(' + (x + 20 * e) + ',' + y + ') rotate(90) scale(' + e + ')' : 'translate(' + x + ',' + (y - 20 * e) + ') scale(' + e + ')';
    var s = '<g transform="' + tr + '" fill="' + (o.f || C.fB) + '" stroke="' + c + '" stroke-width="' + (o.vif ? 2.4 : 1.5) + '" stroke-linejoin="round"><path d="' + CORPS[base] + '"' + NSS + '/>';
    if (type === 'XOR') s += '<path d="M-6,0 Q7,20 -6,40" fill="none"' + NSS + '/>';
    if (inv) s += '<circle cx="' + (type === 'NON' ? 53 : 54) + '" cy="20" r="4" fill="#fff"' + NSS + '/>';
    return s + '</g>';
  }
  /* boîte : coin supérieur gauche ; o : c trait, f fond, ep, r rayon, cle, nom, sel */
  function boite(x, y, w, h, o) {
    o = o || {};
    return '<rect class="or-cible" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r === undefined ? 5 : o.r) + '" fill="' + (o.f || C.fB) + '" stroke="' + (o.c || C.bleu) + '" stroke-width="' + (o.ep || 1.4) + '"' + (o.tirets ? ' stroke-dasharray="' + o.tirets + '"' : '') + NSS + '/>';
  }
  function touche(cle, nom, contenu) { return '<g data-c="' + cle + '" role="button" tabindex="0" aria-label="' + nom + '">' + contenu + '</g>'; }
  /* case d'un bit centrée en (x, y) ; cliquable si cle est donné */
  function bit(x, y, v, o) {
    o = o || {};
    var w = o.w || 20, h = o.h || w, c = o.c || C.ocre;
    var s = boite(x - w / 2, y - h / 2, w, h, { r: 4, c: v ? c : (o.cle ? '#C2A06B' : C.gris), f: v ? c : '#fff', ep: 1.2 }) + txt(x, y, v === null || v === undefined ? '' : v, { t: o.t || 13, c: v ? '#fff' : C.encre });
    return o.cle ? touche(o.cle, (o.nom || 'bit') + ', vaut ' + v, s) : s;
  }

  /* ---- commandes HTML ---- */
  function bin(v, sep) { var s = ('0000000' + (v & 255).toString(2)).slice(-8); return s.slice(0, 4) + (sep === undefined ? '&#8239;' : sep) + s.slice(4); }
  function bascule(box, nom, val, cb) {
    var b = D.bouton(box, '', function () { val = 1 - val; maj(); cb(val); });
    b.className = 'or-bit';
    function maj() { b.innerHTML = nom + '&nbsp;=&nbsp;' + val; b.setAttribute('aria-pressed', val ? 'true' : 'false'); }
    maj();
    return { b: b, set: function (v) { val = v; maj(); } };
  }
  function octets(host) { var d = el('div', 'or-octets'); host.appendChild(d); return d; }
  function octet(box, nom, val, cb, coul) {
    var d = el('div', 'or-octet'), n = el('span', 'or-nom', nom), g = el('span', 'or-bits'), t = el('span', 'or-dec'), bs = [];
    if (coul) n.style.color = coul;
    for (var i = 7; i >= 0; i--) (function (i) {
      var b = el('button'); b.type = 'button'; g.appendChild(b); bs[i] = b;
      b.addEventListener('click', function () { val ^= 1 << i; maj(); cb(val); });
    })(i);
    function maj() { for (var i = 0; i < 8; i++) { var v = val >> i & 1; bs[i].textContent = v; bs[i].setAttribute('aria-pressed', v ? 'true' : 'false'); bs[i].setAttribute('aria-label', 'bit de poids ' + (1 << i) + ', vaut ' + v); } t.textContent = '= ' + val; }
    d.appendChild(n); d.appendChild(g); d.appendChild(t); box.appendChild(d); maj();
    return { set: function (v) { val = v; maj(); } };
  }
  /* « À vous » : petits défis cochés d'eux-mêmes. liste = [[énoncé, test(), indice facultatif], ...].
     Renvoie la fonction à appeler après chaque changement ; elle attend que l'état soit à jour avant de tester. */
  function defis(host, liste) {
    var box = el('div', 'or-defis'), t = el('p', 'or-defis-titre'), ul = el('ul'), faits = 0;
    box.appendChild(t); box.appendChild(ul); host.appendChild(box);
    function titre() { t.textContent = faits === liste.length ? 'À vous : tout est réussi' : 'À vous' + (faits ? ' : ' + faits + ' sur ' + liste.length : ''); }
    var L = liste.map(function (q) {
      var li = el('li', '', '<span class="or-coche" aria-hidden="true"></span>'), d = el('div', '', '<span>' + q[0] + '</span>'); li.appendChild(d); ul.appendChild(li);
      if (q[2]) { var b = el('button', 'or-indice', 'indice'); b.type = 'button'; d.appendChild(document.createTextNode(' ')); d.appendChild(b); b.addEventListener('click', function () { d.replaceChild(el('span', 'or-aide', q[2]), b); }); }
      return { li: li, test: q[1], ok: false };
    });
    titre();
    function tester() { L.forEach(function (q) { if (!q.ok && q.test()) { q.ok = true; faits++; q.li.className = 'fait'; q.li.firstChild.textContent = '✓'; q.li.firstChild.removeAttribute('aria-hidden'); q.li.firstChild.setAttribute('aria-label', 'réussi'); titre(); } }); }
    return function () { setTimeout(tester, 0); };
  }
  function hasard() { return Math.floor(Math.random() * 256); }

  window.Ord = { C: C, planche: planche, txt: txt, trait: trait, fil: fil, fils: fils, bus: bus, noeud: noeud, porte: porte, boite: boite, touche: touche, bit: bit, bin: bin, bascule: bascule, octets: octets, octet: octet, defis: defis, hasard: hasard };
})();

+++
title = "Algèbre linéaire"
date = 2021-03-06T14:20:50+01:00
weight = 2
chapter = false
csscommun = ["maths.css", "maths-matrices.css"]
+++


# Algèbre linéaire

Le mot «&nbsp;linéaire&nbsp;» résume une idée très simple&nbsp;: **les effets s'additionnent**. Si une cause double, son effet double&nbsp;; si deux causes agissent ensemble, l'effet total est la somme des effets de chacune. Une application $f$ est linéaire quand $f(x + y) = f(x) + f(y)$ et $f(\lambda x) = \lambda f(x)$. Un ressort peu tendu, un circuit électrique, une corde qui vibre faiblement, deux ondes qui se croisent sans se gêner obéissent, au moins en première approximation, à cette règle.

L'algèbre linéaire est la théorie complète de ce cas favorable. Elle décrit les objets que l'on peut additionner et dilater (les **espaces vectoriels**&nbsp;: flèches, listes de nombres, fonctions, signaux), les applications qui respectent ces opérations (les **applications linéaires**) et l'outil qui permet de les calculer, la **matrice**, un tableau de nombres qui contient tout le comportement d'une application dès qu'on a choisi un repère. Changer de repère transforme souvent un problème enchevêtré en problèmes indépendants, que l'on résout un à un.

Sa force tient à deux faits. D'une part, les problèmes linéaires se résolvent par des algorithmes systématiques, ce qui est loin d'être le cas des problèmes non linéaires. D'autre part, on peut souvent ramener un problème non linéaire à un problème linéaire&nbsp;: la dérivée d'une fonction n'est rien d'autre que sa meilleure approximation linéaire autour d'un point. On retrouve donc l'algèbre linéaire dans toutes les sciences. En physique quantique, l'état d'un système est un vecteur, la superposition de deux états possibles est encore un état possible, et les grandeurs mesurables sont des matrices dont les valeurs propres sont les résultats possibles des mesures. Les rotations d'un objet en 3D à l'écran sont des produits de matrices, le classement des pages du web est un vecteur propre, et les réseaux de neurones multiplient des matrices des milliards de fois.

{{< youtube-plus id="zvwruVJF2qo" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="7INXFkU3dWE" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="tBDdkFSjVD4" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="85Cb2a-Jm8o" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="c4xctI-X-OY" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="g5wQe7yUj_M" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="xuXbbEMke1M" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="7NPVmh4ukNk" ratio="16x9" width="800px" rounded=true shadow=true >}}

## Moindres carrés

Un système de $m$ équations à $n$ inconnues avec $m > n$ n'a, en général, aucune solution. C'est pourtant la situation la plus courante en sciences&nbsp;: pour déterminer les deux paramètres d'une droite, on ne se contente pas de deux mesures, on en fait vingt, et elles ne sont jamais exactement alignées. Il faut alors renoncer à résoudre exactement le système, et chercher la «&nbsp;meilleure&nbsp;» solution approchée.

### Un système sans solution

<div class="bloc bloc-def">
<div class="bloc-titre">Système surdéterminé et résidu</div>

Soit $A \in \mathcal{M}\_{m,n}(\mathbb{R})$ et $b \in \mathbb{R}^m$, avec $m > n$. Le système $Ax = b$ a une solution si et seulement si $b$ est combinaison linéaire des colonnes de $A$, c'est-à-dire si $b \in \operatorname{Im}(A)$. Sinon, on appelle **résidu** du vecteur $x$ le vecteur $r(x) = b - Ax$, et l'on cherche l'$x$ qui rend sa longueur la plus petite possible, c'est-à-dire qui minimise la somme des carrés $\\|b - Ax\\|^2 = \sum\_{i=1}^m (b\_i - (Ax)\_i)^2$.

</div>

Par exemple, pour ajuster une droite $y = x\_1 + x\_2 t$ à $m$ points $(t\_i, y\_i)$, on écrit une équation par point&nbsp;: $x\_1 + x\_2 t\_i = y\_i$. La matrice $A$ a deux colonnes, le vecteur $(1, \dots, 1)^{\top}$ et le vecteur des $t\_i$&nbsp;; le vecteur $b$ est celui des $y\_i$. Le système a une solution seulement si les points sont alignés. Ici, $\operatorname{Im}(A)$ est un plan de $\mathbb{R}^m$ (de dimension $2$) et $b$ est un vecteur de $\mathbb{R}^m$ qui n'y est pas.

### La solution est une projection orthogonale

L'image $\operatorname{Im}(A)$ est un sous-espace, formé de tous les vecteurs que le modèle sait produire. Le vecteur de ce sous-espace le plus proche de $b$ est **la projection orthogonale** de $b$ sur $\operatorname{Im}(A)$&nbsp;: le résidu qui en résulte est perpendiculaire à tout le sous-espace.

<div class="bloc bloc-theo">
<div class="bloc-titre">Équations normales</div>

Un vecteur $x$ minimise $\\|b - Ax\\|$ si et seulement si le résidu $b - Ax$ est orthogonal à toutes les colonnes de $A$, c'est-à-dire si

<p style="text-align:center">$A^{\top}A\,x = A^{\top}b.$</p>

Si les colonnes de $A$ sont indépendantes (si $A$ est de rang $n$), la matrice $A^{\top}A$ est inversible, la solution est unique, $x = (A^{\top}A)^{-1}A^{\top}b$, et $Ax$ est la projection orthogonale de $b$ sur $\operatorname{Im}(A)$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Soit $p$ le point de $\operatorname{Im}(A)$ tel que $b - p$ soit orthogonal à $\operatorname{Im}(A)$ (il existe, car $\mathbb{R}^m$ est somme directe de $\operatorname{Im}(A)$ et de son orthogonal). Pour tout $y \in \operatorname{Im}(A)$, le théorème de Pythagore donne $\\|b - y\\|^2 = \\|b - p\\|^2 + \\|p - y\\|^2 \geq \\|b - p\\|^2$, avec égalité si et seulement si $y = p$&nbsp;: $p$ est l'unique point de $\operatorname{Im}(A)$ le plus proche de $b$. Écrire $p = Ax$ et dire que $b - Ax$ est orthogonal aux colonnes de $A$, c'est écrire $A^{\top}(b - Ax) = 0$, soit $A^{\top}Ax = A^{\top}b$.

Il reste à voir que $A^{\top}A$ est inversible quand $A$ est de rang $n$. Si $A^{\top}Ax = 0$, alors $x^{\top}A^{\top}Ax = \\|Ax\\|^2 = 0$, donc $Ax = 0$, et $x = 0$ puisque les colonnes de $A$ sont indépendantes. Le noyau de $A^{\top}A$ est réduit à $0$&nbsp;: la matrice carrée $A^{\top}A$ est inversible. $\square$

</div>

On retrouve plusieurs notions de l'algèbre linéaire. Le résidu appartient à $\ker(A^{\top}) = \operatorname{Im}(A)^{\perp}$, l'orthogonal de l'image. L'hypothèse de rang est ce qui garantit l'unicité&nbsp;: si les colonnes de $A$ sont dépendantes, plusieurs $x$ donnent la même projection. Dans la figure suivante, la colonne $a$ engendre une droite (le «&nbsp;modèle&nbsp;»), le vecteur $b$ n'y appartient pas, et sa projection sur la droite est la meilleure approximation possible&nbsp;; les deux points sont déplaçables.

<div class="fig la">
<div class="fig-titre">La meilleure approximation est une projection orthogonale</div>
<svg id="pj-svg" data-adapt="1" viewBox="0 0 480 300" role="img" aria-label="Un vecteur b, la droite engendrée par un vecteur a, et la projection orthogonale de b sur cette droite" style="touch-action:none;"></svg>
<p class="fig-val" id="pj-val"></p>
<p class="fig-val note">Déplacer les extrémités de <i>a</i> (bleu) et de <i>b</i> (orange). Les points gris sur la droite sont les multiples entiers de <i>a</i>&nbsp;: la position de <i>Ax</i> se lit en nombre de «&nbsp;pas&nbsp;» <i>a</i>.</p>
</div>
<script>
(function () {
  var svg = document.getElementById('pj-svg'), val = document.getElementById('pj-val'), BLEU = '#004D80', OR = '#C2770B', MAG = '#970E53', NS = 'http://www.w3.org/2000/svg';
  var a = [4.3, 1.5], b = [2.2, 3.3], drag = null, G = { OX: 70, OY: 205, S: 45 };
  function larg(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function f1(x) { return x.toFixed(1); }
  function dessiner() {
    var W = larg(svg), H = Math.round(Math.max(250, Math.min(440, W * 0.6))), m = 30, XMIN = -1, XMAX = 7.2, YMIN = -1, YMAX = 4.8;
    var S = Math.min((W - 2 * m) / (XMAX - XMIN), (H - 2 * m) / (YMAX - YMIN)), OX = (W - S * (XMAX - XMIN)) / 2 - XMIN * S, OY = H - (H - S * (YMAX - YMIN)) / 2 + YMIN * S;
    G.OX = OX; G.OY = OY; G.S = S;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    function q(p) { return [OX + p[0] * S, OY - p[1] * S]; }
    var aa = a[0] * a[0] + a[1] * a[1], x = (a[0] * b[0] + a[1] * b[1]) / aa, p = [x * a[0], x * a[1]], r = [b[0] - p[0], b[1] - p[1]], rl = Math.hypot(r[0], r[1]), L = Math.sqrt(aa), ux = a[0] / L, uy = a[1] / L, h = '', i;
    h += '<defs><clipPath id="pj-cl"><rect x="' + f1(OX + XMIN * S) + '" y="' + f1(OY - YMAX * S) + '" width="' + f1((XMAX - XMIN) * S) + '" height="' + f1((YMAX - YMIN) * S) + '"/></clipPath><filter id="pj-om" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.4" flood-color="#0F172A" flood-opacity="0.25"/></filter></defs>';
    h += '<rect x="' + f1(OX + XMIN * S) + '" y="' + f1(OY - YMAX * S) + '" width="' + f1((XMAX - XMIN) * S) + '" height="' + f1((YMAX - YMIN) * S) + '" rx="10" fill="#FCFDFF" stroke="#E2E8F0"/>';
    for (i = Math.ceil(XMIN); i <= XMAX; i++) { h += '<line x1="' + f1(OX + i * S) + '" y1="' + f1(OY - YMAX * S) + '" x2="' + f1(OX + i * S) + '" y2="' + f1(OY - YMIN * S) + '" stroke="' + (i === 0 ? '#94A3B8' : '#EEF2F7') + '"/>'; if (i !== 0 && i % 2 === 0) { h += '<text x="' + f1(OX + i * S) + '" y="' + f1(OY + 14) + '" text-anchor="middle" font-size="11" fill="#94A3B8">' + i + '</text>'; } }
    for (i = Math.ceil(YMIN); i <= YMAX; i++) { h += '<line x1="' + f1(OX + XMIN * S) + '" y1="' + f1(OY - i * S) + '" x2="' + f1(OX + XMAX * S) + '" y2="' + f1(OY - i * S) + '" stroke="' + (i === 0 ? '#94A3B8' : '#EEF2F7') + '"/>'; if (i !== 0 && i % 2 === 0) { h += '<text x="' + f1(OX - 6) + '" y="' + f1(OY - i * S + 4) + '" text-anchor="end" font-size="11" fill="#94A3B8">' + i + '</text>'; } }
    /* la droite Im(A) et les multiples de a */
    var e1 = q([-12 * ux, -12 * uy]), e2 = q([12 * ux, 12 * uy]);
    h += '<g clip-path="url(#pj-cl)"><line x1="' + f1(e1[0]) + '" y1="' + f1(e1[1]) + '" x2="' + f1(e2[0]) + '" y2="' + f1(e2[1]) + '" stroke="' + BLEU + '" stroke-opacity="0.3" stroke-width="7" stroke-linecap="round"/><line x1="' + f1(e1[0]) + '" y1="' + f1(e1[1]) + '" x2="' + f1(e2[0]) + '" y2="' + f1(e2[1]) + '" stroke="' + BLEU + '" stroke-opacity="0.55" stroke-dasharray="7 5" stroke-width="1.6"/></g>';
    for (i = -1; i <= 6; i++) { if (i === 0 || i === 1) { continue; } var z = q([i * a[0], i * a[1]]); if (z[0] > OX + XMIN * S && z[0] < OX + XMAX * S && z[1] > OY - YMAX * S && z[1] < OY - YMIN * S) { h += '<circle cx="' + f1(z[0]) + '" cy="' + f1(z[1]) + '" r="3.2" fill="#94A3B8"/><text x="' + f1(z[0] + 6) + '" y="' + f1(z[1] + 15) + '" font-size="10.5" fill="#94A3B8">' + i + '<tspan font-style="italic">a</tspan></text>'; } }
    /* résidu et angle droit */
    var qb = q(b), qp = q(p);
    h += '<line x1="' + f1(qb[0]) + '" y1="' + f1(qb[1]) + '" x2="' + f1(qp[0]) + '" y2="' + f1(qp[1]) + '" stroke="' + MAG + '" stroke-width="2.4" stroke-dasharray="5 4"/>';
    if (rl > 0.15) { var k = Math.min(12, S * 0.3), vx = ux * k, vy = -uy * k, wx = (r[0] / rl) * k, wy = -(r[1] / rl) * k; h += '<polyline points="' + f1(qp[0] + vx) + ',' + f1(qp[1] + vy) + ' ' + f1(qp[0] + vx + wx) + ',' + f1(qp[1] + vy + wy) + ' ' + f1(qp[0] + wx) + ',' + f1(qp[1] + wy) + '" fill="none" stroke="' + MAG + '" stroke-width="1.6"/>'; }
    /* flèches */
    function fleche(pt, col, w) { var e = q(pt), dx = e[0] - OX, dy = e[1] - OY, Ln = Math.hypot(dx, dy) || 1, uxx = dx / Ln, uyy = dy / Ln, hd = Math.min(12, Ln * 0.5), tx = e[0] - uxx * hd, ty = e[1] - uyy * hd, hw = hd * 0.42; return '<line x1="' + f1(OX) + '" y1="' + f1(OY) + '" x2="' + f1(tx) + '" y2="' + f1(ty) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/><polygon points="' + f1(e[0]) + ',' + f1(e[1]) + ' ' + f1(tx - uyy * hw) + ',' + f1(ty + uxx * hw) + ' ' + f1(tx + uyy * hw) + ',' + f1(ty - uxx * hw) + '" fill="' + col + '"/>'; }
    h += fleche(p, MAG, 3.4) + fleche(a, BLEU, 2.6) + fleche(b, OR, 2.6);
    h += '<circle cx="' + f1(qp[0]) + '" cy="' + f1(qp[1]) + '" r="4.8" fill="' + MAG + '" stroke="#fff" stroke-width="1.5"/>';
    h += '<circle cx="' + f1(OX) + '" cy="' + f1(OY) + '" r="3.4" fill="#334155"/>';
    h += '<g data-p="a" style="cursor:grab"><circle cx="' + f1(q(a)[0]) + '" cy="' + f1(q(a)[1]) + '" r="17" fill="#fff" fill-opacity="0.01"/><circle cx="' + f1(q(a)[0]) + '" cy="' + f1(q(a)[1]) + '" r="7.5" fill="' + BLEU + '" stroke="#fff" stroke-width="2" filter="url(#pj-om)"/></g>';
    h += '<g data-p="b" style="cursor:grab"><circle cx="' + f1(qb[0]) + '" cy="' + f1(qb[1]) + '" r="17" fill="#fff" fill-opacity="0.01"/><circle cx="' + f1(qb[0]) + '" cy="' + f1(qb[1]) + '" r="7.5" fill="' + OR + '" stroke="#fff" stroke-width="2" filter="url(#pj-om)"/></g>';
    function t(pt, s, col, dx, dy, sz) { var z = q(pt); return '<text x="' + f1(z[0] + dx) + '" y="' + f1(z[1] + dy) + '" font-size="' + (sz || 15) + '" font-style="italic" font-family="Georgia,serif" fill="' + col + '" paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round">' + s + '</text>'; }
    h += t(a, 'a', BLEU, 12, 18) + t(b, 'b', OR, 12, -10) + t(p, 'Ax', MAG, 10, 22) + t([(b[0] + p[0]) / 2, (b[1] + p[1]) / 2], 'résidu', '#64748B', 9, 4, 12.5);
    h += '<text x="' + f1(OX + XMAX * S - 8) + '" y="' + f1(OY - YMAX * S + 20) + '" text-anchor="end" font-size="12.5" font-style="italic" fill="' + BLEU + '" font-family="Georgia,serif">droite Im(A) = Vect(a)</text>';
    svg.innerHTML = h;
    val.innerHTML = 'La droite est l\'image de <i>A</i> = (<i>a</i>) (une seule colonne).<br>Équation normale&nbsp;: <i>a</i>ᵀ<i>a</i> <i>x</i> = <i>a</i>ᵀ<i>b</i>, donc <i>x</i> = ' + fr(x, 2) + '.<br>Longueur du résidu ‖<i>b</i> − <i>Ax</i>‖ = ' + fr(rl, 2) + ' &nbsp;·&nbsp; produit scalaire (<i>b</i> − <i>Ax</i>)·<i>a</i> = ' + fr(r[0] * a[0] + r[1] * a[1], 2);
  }
  function vers(e) { var m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; var z = pt.matrixTransform(m), p = [(z.x - G.OX) / G.S, (G.OY - z.y) / G.S]; p[0] = Math.max(-0.8, Math.min(7, p[0])); p[1] = Math.max(-0.8, Math.min(4.5, p[1])); return p; }
  svg.addEventListener('pointerdown', function (e) { var g = e.target.closest ? e.target.closest('g[data-p]') : null; if (!g) { return; } drag = g.getAttribute('data-p'); svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener('pointermove', function (e) { if (!drag) { return; } var p = vers(e); if (drag === 'a') { if (Math.hypot(p[0], p[1]) > 0.4) { a = p; } } else { b = p; } dessiner(); });
  function fin() { drag = null; } svg.addEventListener('pointerup', fin); svg.addEventListener('pointercancel', fin);
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; dessiner(); } }); })(window.innerWidth);
  dessiner();
})();
</script>

<p>La même figure en dimension trois montre mieux ce que veut dire «&nbsp;projeter sur $\operatorname{Im}(A)$&nbsp;». Avec deux colonnes $a_1$ et $a_2$, $\operatorname{Im}(A)$ est un <b>plan</b> de $\mathbb{R}^3$&nbsp;; le résidu est perpendiculaire à tout le plan, donc à $a_1$ et à $a_2$ (c'est le contenu des deux équations normales). Pour les colonnes $(1,1,1)$ et $(1,2,3)$, le vecteur $b = (y_1, y_2, y_3)$ est formé de trois mesures aux instants $t = 1, 2, 3$, et le plan est l'ensemble des trois valeurs que peut prendre une droite $y = x_1 + x_2 t$&nbsp;: la meilleure droite est le point du plan le plus proche des mesures.</p>

<div class="fig la">
<div class="fig-titre">La projection dans l'espace&nbsp;: trois mesures, deux paramètres</div>
<div id="p3-ctl">
<p class="fig-ctl"><label>Plan&nbsp;: <select id="p3-p" class="sel-seul"><option value="0">colonnes (1, 1, 1) et (1, 2, 3) : droite à trois points</option><option value="1">colonnes (1, 0, 0) et (0, 1, 0) : plan horizontal</option><option value="2">colonnes (1, 0, 1) et (0, 1, 2) : plan incliné</option></select></label></p>
<div class="ctl-grid2">
<p class="fig-ctl"><label for="p3-b1">$b_1 = y_1$&nbsp;: <span id="p3-b1v" class="badge"></span></label><input type="range" id="p3-b1" min="-3.5" max="3.5" step="0.1" value="0.5"></p>
<p class="fig-ctl"><label for="p3-b2">$b_2 = y_2$&nbsp;: <span id="p3-b2v" class="badge"></span></label><input type="range" id="p3-b2" min="-3.5" max="3.5" step="0.1" value="3.2"></p>
<p class="fig-ctl"><label for="p3-b3">$b_3 = y_3$&nbsp;: <span id="p3-b3v" class="badge"></span></label><input type="range" id="p3-b3" min="-3.5" max="3.5" step="0.1" value="1.2"></p>
</div>
</div>
<div class="scene3d" id="p3-scene"></div>
<p class="fig-ctl"><button type="button" data-p3-vue="depart">Vue de départ</button><button type="button" data-p3-vue="profil">Plan de profil</button><button type="button" data-p3-vue="face">Plan de face</button></p>
<div class="reserve"><p class="fig-val" id="p3-val"></p><p class="fig-val" aria-hidden="true">Plan engendré par <i>a</i><sub>1</sub> = (1 ; 1 ; 1) et <i>a</i><sub>2</sub> = (1 ; 2 ; 3).<br>Équations normales&nbsp;: <i>x</i> = (−0,00 ; −0,00), <i>Ax</i> = (−0,00 ; −0,00 ; −0,00), résidu <i>b</i> − <i>Ax</i> = (−0,00 ; −0,00 ; −0,00), longueur 0,00.<br>Orthogonalité&nbsp;: <i>r</i>·<i>a</i><sub>1</sub> = 0,00 et <i>r</i>·<i>a</i><sub>2</sub> = 0,00.<br>Ajustement d'une droite <i>y</i> = <i>x</i><sub>1</sub> + <i>x</i><sub>2</sub><i>t</i> à trois mesures (<i>t</i> = 1, 2, 3)&nbsp;: <i>y</i> = −0,00 + 0,00 <i>t</i>.</p></div>
<p class="fig-val note"><span style="color:#004D80">●</span> <i>a</i><sub>1</sub> &nbsp; <span style="color:#006C65">●</span> <i>a</i><sub>2</sub> &nbsp; <span style="color:#C2770B">●</span> <i>b</i> &nbsp; <span style="color:#970E53">●</span> <i>Ax</i> et résidu. <span id="p3-note"></span> Vu de profil, le plan devient une droite et l'on voit le résidu perpendiculaire&nbsp;; vu de face, on voit le plan en vraie grandeur.</p>
</div>
{{< script "js/projection3d.js" "module" >}}

### Ajuster une droite

Pour la droite $y = x\_1 + x\_2 t$, les équations normales sont un système de deux équations à deux inconnues&nbsp;:

<p style="text-align:center">$\begin{pmatrix} m & \sum t_i \\ \sum t_i & \sum t_i^2 \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} \sum y_i \\ \sum t_i y_i \end{pmatrix},$</p>

dont la solution s'écrit avec les moyennes $\bar{t}$ et $\bar{y}$&nbsp;:

<p style="text-align:center">$x_2 = \dfrac{\sum (t_i - \bar{t})(y_i - \bar{y})}{\sum (t_i - \bar{t})^2}, \qquad x_1 = \bar{y} - x_2\,\bar{t}.$</p>

La droite passe donc par le point moyen $(\bar{t}, \bar{y})$, et sa pente est le rapport de la covariance de $t$ et de $y$ à la variance de $t$. Dans le cas particulier le plus simple, où le modèle est une constante ($A$ est la colonne de $1$), les équations normales se réduisent à $m\\,x = \sum y\_i$&nbsp;: la valeur qui minimise la somme des carrés des écarts est la **moyenne arithmétique** (voir la page sur les [moyennes](../../stat/moyennes/)).

Dans la figure suivante, on voit les carrés dont la somme des aires est minimisée. On peut déplacer les points, en ajouter, et chercher à la main une droite dont la somme soit plus petite que celle des moindres carrés&nbsp;: c'est impossible. On peut aussi essayer des courbes plus souples (une parabole, une cubique), qui s'obtiennent avec les mêmes équations normales en ajoutant des colonnes $t^2$, $t^3$ à la matrice $A$.

<div class="fig la">
<div class="fig-titre">Les moindres carrés</div>
<svg id="ls-svg" data-adapt="1" viewBox="0 0 480 330" role="img" aria-label="Un nuage de points, la droite des moindres carrés, une droite réglable, et les carrés des écarts verticaux" style="touch-action:none;"></svg>
<p class="fig-ctl"><label for="ls-a">Votre droite&nbsp;: pente <span id="ls-av" class="badge"></span></label><input type="range" id="ls-a" min="-0.5" max="1.5" step="0.05" value="0.3"></p>
<p class="fig-ctl"><label for="ls-b">ordonnée à l'origine <span id="ls-bv" class="badge"></span></label><input type="range" id="ls-b" min="-2" max="10" step="0.1" value="4"></p>
<p class="fig-ctl"><label for="ls-d">Courbe des moindres carrés&nbsp;:</label><select id="ls-d" class="sel-seul"><option value="1">droite (degré 1)</option><option value="2">parabole (degré 2)</option><option value="3">cubique (degré 3)</option></select></p>
<p class="fig-ctl"><label for="ls-m">Carrés affichés&nbsp;:</label><select id="ls-m" class="sel-seul"><option value="u">ceux de votre droite</option><option value="l">ceux des moindres carrés</option><option value="n">aucun</option></select></p>
<p class="fig-ctl"><button type="button" data-ls="nuage">Nuage</button><button type="button" data-ls="aberrant">Point aberrant</button><button type="button" data-ls="a1">Anscombe I</button><button type="button" data-ls="a2">II</button><button type="button" data-ls="a3">III</button><button type="button" data-ls="a4">IV</button><button type="button" id="ls-moins">Retirer un point</button></p>
<p class="fig-val" id="ls-val"></p>
<p class="fig-val note">Déplacer les points, ou cliquer dans le graphique pour en ajouter. <span class="la-sw" style="background:#004D80"></span> moindres carrés &nbsp; <span class="la-sw" style="background:#C2770B"></span> votre droite.</p>
</div>
<script>
(function () {
  var svg = document.getElementById('ls-svg'), val = document.getElementById('ls-val');
  var X0 = 44, Y0 = 12, Sx = 15.8, Sy = 15.8, XM = 20, YM = 14, BLEU = '#004D80', OR = '#C2770B';
  var P = [[2, 3.1], [4, 4.2], [6, 5.3], [8, 7.4], [10, 7.7], [12, 9.6], [14, 10.1], [16, 11.9]], drag = -1;
  var AX = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
  var PRE = {
    nuage: [[2, 3.1], [4, 4.2], [6, 5.3], [8, 7.4], [10, 7.7], [12, 9.6], [14, 10.1], [16, 11.9]],
    aberrant: [[2, 3.1], [4, 4.2], [6, 5.3], [8, 7.4], [10, 7.7], [12, 9.6], [14, 10.1], [16, 2.5]],
    a1: AX.map(function (x, i) { return [x, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68][i]]; }),
    a2: AX.map(function (x, i) { return [x, [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74][i]]; }),
    a3: AX.map(function (x, i) { return [x, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73][i]]; }),
    a4: [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8].map(function (x, i) { return [x, [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89][i]]; })
  };
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function larg(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function px(x) { return X0 + x * Sx; }
  function py(y) { return Y0 + (YM - y) * Sy; }
  /* équations normales de degré d, résolues par élimination de Gauss */
  function ajuster(d) {
    var n = P.length, k = Math.min(d, n - 1) + 1, i, j, l, A = [], bb = [];
    for (i = 0; i < k; i++) { A.push([]); for (j = 0; j < k; j++) { var s = 0; for (l = 0; l < n; l++) { s += Math.pow(P[l][0], i + j); } A[i].push(s); } var t = 0; for (l = 0; l < n; l++) { t += Math.pow(P[l][0], i) * P[l][1]; } bb.push(t); }
    for (i = 0; i < k; i++) {
      var p = i; for (j = i + 1; j < k; j++) { if (Math.abs(A[j][i]) > Math.abs(A[p][i])) { p = j; } }
      var tmp = A[i]; A[i] = A[p]; A[p] = tmp; var tb = bb[i]; bb[i] = bb[p]; bb[p] = tb;
      if (Math.abs(A[i][i]) < 1e-12) { continue; }
      for (j = i + 1; j < k; j++) { var f = A[j][i] / A[i][i]; for (l = i; l < k; l++) { A[j][l] -= f * A[i][l]; } bb[j] -= f * bb[i]; }
    }
    var c = []; for (i = k - 1; i >= 0; i--) { var s2 = bb[i]; for (j = i + 1; j < k; j++) { s2 -= A[i][j] * c[j]; } c[i] = Math.abs(A[i][i]) < 1e-12 ? 0 : s2 / A[i][i]; }
    return c;
  }
  function ev(c, x) { var s = 0, i; for (i = c.length - 1; i >= 0; i--) { s = s * x + c[i]; } return s; }
  function somme(f) { return P.reduce(function (s, p) { var r = p[1] - f(p[0]); return s + r * r; }, 0); }
  function dessiner() {
    var a = parseFloat(document.getElementById('ls-a').value), b = parseFloat(document.getElementById('ls-b').value), d = parseInt(document.getElementById('ls-d').value, 10), mode = document.getElementById('ls-m').value;
    document.getElementById('ls-av').textContent = fr(a, 2); document.getElementById('ls-bv').textContent = fr(b, 1);
    var W = larg(svg), Wp = W - X0 - 16, Hp = Math.round(Math.max(190, Math.min(380, Wp * 0.6)));
    Sx = Wp / XM; Sy = Hp / YM; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + (Y0 + Hp + 36));
    var c = ajuster(d), fu = function (x) { return a * x + b; }, fl = function (x) { return ev(c, x); }, h = '', i, x;
    h += '<defs><clipPath id="ls-cl"><rect x="' + X0 + '" y="' + Y0 + '" width="' + (XM * Sx) + '" height="' + (YM * Sy) + '"/></clipPath></defs>';
    h += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + (XM * Sx) + '" height="' + (YM * Sy) + '" rx="8" fill="#FCFDFF" stroke="#D5DFEA"/>';
    for (i = 2; i < XM; i += 2) { h += '<line x1="' + px(i) + '" y1="' + Y0 + '" x2="' + px(i) + '" y2="' + py(0) + '" stroke="#EEF2F7"/><text x="' + px(i) + '" y="' + (py(0) + 12) + '" font-size="10" text-anchor="middle" fill="#64748B" font-family="Georgia,serif">' + i + '</text>'; }
    for (i = 2; i < YM; i += 2) { h += '<line x1="' + X0 + '" y1="' + py(i) + '" x2="' + px(XM) + '" y2="' + py(i) + '" stroke="#EEF2F7"/><text x="' + (X0 - 5) + '" y="' + (py(i) + 3.5) + '" font-size="10" text-anchor="end" fill="#64748B" font-family="Georgia,serif">' + i + '</text>'; }
    if (mode !== 'n') {
      var f = mode === 'u' ? fu : fl, col = mode === 'u' ? OR : BLEU;
      P.forEach(function (p) { var m = f(p[0]), r = p[1] - m, side = Math.abs(r) * Sy, ya = Math.min(py(m), py(p[1])); h += '<rect x="' + px(p[0]).toFixed(1) + '" y="' + ya.toFixed(1) + '" width="' + side.toFixed(1) + '" height="' + side.toFixed(1) + '" fill="' + col + '" fill-opacity="0.18" stroke="' + col + '" stroke-opacity="0.6" clip-path="url(#ls-cl)"/>'; });
    }
    var dd = ''; for (x = 0; x <= XM; x += 0.25) { dd += (x ? 'L' : 'M') + px(x).toFixed(1) + ',' + py(fl(x)).toFixed(1); }
    h += '<path d="' + dd + '" fill="none" stroke="' + BLEU + '" stroke-width="2.6" clip-path="url(#ls-cl)"/>';
    h += '<line x1="' + px(0) + '" y1="' + py(fu(0)).toFixed(1) + '" x2="' + px(XM) + '" y2="' + py(fu(XM)).toFixed(1) + '" stroke="' + OR + '" stroke-width="2.2" stroke-dasharray="6 4" clip-path="url(#ls-cl)"/>';
    P.forEach(function (p, k) { var m = fl(p[0]); h += '<line x1="' + px(p[0]).toFixed(1) + '" y1="' + py(p[1]).toFixed(1) + '" x2="' + px(p[0]).toFixed(1) + '" y2="' + py(m).toFixed(1) + '" stroke="#64748B" stroke-width="1" opacity="0.7" clip-path="url(#ls-cl)"/>'; });
    P.forEach(function (p, k) { h += '<g data-p="' + k + '" style="cursor:grab"><circle cx="' + px(p[0]).toFixed(1) + '" cy="' + py(p[1]).toFixed(1) + '" r="16" fill="#fff" fill-opacity="0.01"/><circle cx="' + px(p[0]).toFixed(1) + '" cy="' + py(p[1]).toFixed(1) + '" r="6" fill="#1E293B" stroke="#fff" stroke-width="2"/></g>'; });
    h += '<text x="' + (X0 + XM * Sx / 2) + '" y="' + (py(0) + 30) + '" text-anchor="middle" font-size="12.5" font-style="italic" fill="#334155" font-family="Georgia,serif">t</text><text transform="translate(13 ' + (Y0 + YM * Sy / 2) + ') rotate(-90)" text-anchor="middle" font-size="12.5" font-style="italic" fill="#334155" font-family="Georgia,serif">y</text>';
    svg.innerHTML = h;
    var su = somme(fu), sl = somme(fl), ym = P.reduce(function (s, p) { return s + p[1]; }, 0) / P.length, st = P.reduce(function (s, p) { return s + (p[1] - ym) * (p[1] - ym); }, 0), r2 = st > 0 ? 1 - sl / st : 1;
    var eq = d === 1 ? 'y = ' + fr(c[1] || 0, 3) + ' x ' + ((c[0] || 0) < 0 ? '− ' : '+ ') + fr(Math.abs(c[0] || 0), 3) : d === 2 ? 'y = ' + fr(c[2] || 0, 3) + ' x² ' + ((c[1] || 0) < 0 ? '− ' : '+ ') + fr(Math.abs(c[1] || 0), 3) + ' x ' + ((c[0] || 0) < 0 ? '− ' : '+ ') + fr(Math.abs(c[0] || 0), 3) : 'polynôme de degré 3';
    val.innerHTML = '<span style="color:' + OR + '">Votre droite&nbsp;: somme des aires des carrés = <b>' + fr(su, 2) + '</b></span><br><span style="color:' + BLEU + '">Moindres carrés&nbsp;: <b>' + fr(sl, 2) + '</b> &nbsp;·&nbsp; ' + eq + ' &nbsp;·&nbsp; R² = ' + fr(r2, 2) + '</span>';
  }
  function vers(e) { var m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; var q = pt.matrixTransform(m); return [Math.max(0, Math.min(XM, (q.x - X0) / Sx)), Math.max(0, Math.min(YM, YM - (q.y - Y0) / Sy))]; }
  svg.addEventListener('pointerdown', function (e) {
    var g = e.target.closest ? e.target.closest('g[data-p]') : null;
    if (g) { drag = parseInt(g.getAttribute('data-p'), 10); svg.setPointerCapture(e.pointerId); e.preventDefault(); return; }
    var p = vers(e), r = svg.getBoundingClientRect(); if (P.length < 14) { P.push(p); dessiner(); }
  });
  svg.addEventListener('pointermove', function (e) { if (drag < 0) { return; } P[drag] = vers(e); dessiner(); });
  function fin() { drag = -1; } svg.addEventListener('pointerup', fin); svg.addEventListener('pointercancel', fin);
  ['ls-a', 'ls-b'].forEach(function (id) { document.getElementById(id).addEventListener('input', dessiner); });
  ['ls-d', 'ls-m'].forEach(function (id) { document.getElementById(id).addEventListener('change', dessiner); });
  Array.prototype.forEach.call(document.querySelectorAll('button[data-ls]'), function (b) { b.addEventListener('click', function () { P = PRE[b.getAttribute('data-ls')].map(function (p) { return p.slice(); }); dessiner(); }); });
  document.getElementById('ls-moins').addEventListener('click', function () { if (P.length > 2) { P.pop(); dessiner(); } });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; dessiner(); } }); })(window.innerWidth);
  dessiner();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">Les quatre jeux de données d'Anscombe</summary>
<p>En 1973, le statisticien Francis Anscombe construit quatre jeux de onze points qui ont la même moyenne, la même variance et la même droite de régression, $y = 3 + 0{,}5\,x$, avec le même coefficient de détermination $R^2 \approx 0{,}67$. Pourtant, le premier est un nuage ordinaire, le deuxième suit une parabole, le troisième est une droite parfaite gâchée par un seul point aberrant, et dans le quatrième tous les points ont la même abscisse sauf un, qui fixe à lui seul la pente. Les boutons de la figure affichent les quatre. Les nombres résumés ne remplacent pas un dessin&nbsp;; et, comme les écarts sont élevés au carré, un point aberrant pèse bien plus que les autres sur la droite.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Gauss et la planète perdue</summary>
<p>Dans la nuit du 1<sup>er</sup> janvier 1801, l'astronome Giuseppe Piazzi découvre un astre qu'il observe pendant six semaines avant que le Soleil ne l'éblouisse&nbsp;: Cérès, le premier astéroïde connu. On ne sait plus où regarder quand il réapparaîtra. À partir des positions relevées par Piazzi, peu nombreuses et imprécises, Carl Friedrich Gauss, 23 ans, calcule l'orbite&nbsp;; Franz von Zach retrouve Cérès en décembre 1801, à l'endroit annoncé.</p>
<p>La méthode, les <b>moindres carrés</b>, que Gauss publiera en 1809, est celle de cette section.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Pourquoi des carrés&nbsp;? Legendre, Gauss et la loi normale</summary>
<p>Adrien-Marie Legendre publie la méthode en 1805, en annexe d'un ouvrage sur les orbites des comètes. Gauss, qui la publie en 1809, affirme l'avoir utilisée dès 1795, d'où une dispute de priorité. Mais Gauss va plus loin que Legendre&nbsp;: il cherche pourquoi on doit minimiser des carrés plutôt que des valeurs absolues ou toute autre puissance. Il se demande quelle loi d'erreur rend la moyenne arithmétique des mesures la valeur la plus probable, et trouve une loi en cloche, la loi normale (dite aussi «&nbsp;de Gauss&nbsp;»).</p>
<p>La réponse reste valable à l'envers&nbsp;: si les erreurs de mesure sont indépendantes et suivent une loi normale, la solution des moindres carrés est exactement l'estimation la plus vraisemblable des paramètres. Elle n'a rien d'arbitraire dans ce cadre. La valeur absolue conduirait à d'autres résultats (la médiane plutôt que la moyenne, pour une constante), plus robustes face aux points aberrants mais sans formule aussi simple&nbsp;: le choix des carrés est aussi celui du calcul algébrique, puisqu'il ramène le problème à un système linéaire.</p>
</details>

### Dictionnaire

<table class="dico">
<thead><tr><th>Moindres carrés</th><th>Algèbre linéaire</th></tr></thead>
<tbody>
<tr><td data-l="Moindres carrés">les $m$ mesures</td><td data-l="Algèbre linéaire">un vecteur $b$ de $\mathbb{R}^m$</td></tr>
<tr><td data-l="Moindres carrés">le modèle, à $n$ paramètres</td><td data-l="Algèbre linéaire">une matrice $A$&nbsp;; les prédictions possibles forment le sous-espace $\operatorname{Im}(A)$</td></tr>
<tr><td data-l="Moindres carrés">l'ajustement $Ax$</td><td data-l="Algèbre linéaire">la projection orthogonale de $b$ sur $\operatorname{Im}(A)$</td></tr>
<tr><td data-l="Moindres carrés">le résidu $b - Ax$</td><td data-l="Algèbre linéaire">un vecteur de $\ker(A^{\top}) = \operatorname{Im}(A)^{\perp}$</td></tr>
<tr><td data-l="Moindres carrés">les équations normales</td><td data-l="Algèbre linéaire">$A^{\top}(b - Ax) = 0$ (résidu orthogonal aux colonnes)</td></tr>
<tr><td data-l="Moindres carrés">l'unicité de la solution</td><td data-l="Algèbre linéaire">$A$ de rang $n$, c'est-à-dire $A^{\top}A$ inversible</td></tr>
<tr><td data-l="Moindres carrés">la moyenne arithmétique</td><td data-l="Algèbre linéaire">le cas d'un modèle constant ($A$ est la colonne de $1$)</td></tr>
<tr><td data-l="Moindres carrés">la somme minimale des carrés</td><td data-l="Algèbre linéaire">le carré de la distance de $b$ au sous-espace $\operatorname{Im}(A)$</td></tr>
</tbody>
</table>


## Codes correcteurs

<p>Un message traverse un canal imparfait&nbsp;: un disque rayé, un signal radio brouillé, une mémoire frappée par un rayon cosmique. De temps en temps, un bit est inversé. Comment détecter et corriger ces erreurs sans redemander le message&nbsp;? En ajoutant de la <b>redondance</b>, mais de façon structurée. Cette structure est celle de l'algèbre linéaire&nbsp;: les mots valides forment un sous-espace vectoriel, la correction d'erreurs revient à résoudre des systèmes d'équations linéaires, et les notions de base (combinaison linéaire, rang, noyau, dimension) y prennent un sens très concret.</p>

<div class="schema"><div class="la-ill la" style="--s:17px"><div class="la-bloc"><div class="la-titre">message</div><div class="la-lg"><span class="c c-d u"></span><span class="c c-d"></span><span class="c c-d u"></span><span class="c c-d u"></span></div></div><div class="la-fl2"><span>→</span><small>codage</small></div><div class="la-bloc"><div class="la-titre">mot envoyé</div><div class="la-lg"><span class="c c-p"></span><span class="c c-p u"></span><span class="c c-d u"></span><span class="c c-p"></span><span class="c c-d"></span><span class="c c-d u"></span><span class="c c-d u"></span></div></div><div class="la-fl2"><span>→</span><small>canal bruité</small></div><div class="la-bloc"><div class="la-titre">mot reçu</div><div class="la-lg"><span class="c c-p"></span><span class="c c-p u"></span><span class="c c-d u"></span><span class="c c-p"></span><span class="c c-d"></span><span class="c c-d err"></span><span class="c c-d u"></span></div></div><div class="la-fl2"><span>→</span><small>décodage</small></div><div class="la-bloc"><div class="la-titre">message retrouvé</div><div class="la-lg"><span class="c c-d u"></span><span class="c c-d"></span><span class="c c-d u"></span><span class="c c-d u"></span></div></div></div><p class="schema-cap">Le trajet d'un message. Le codage ajoute des cases de redondance (orange) aux données (bleu). Le canal en inverse une (cadre rouge). Le décodage s'appuie sur la redondance pour retrouver ce qui a été envoyé.</p></div>

<p>Dans cette section, les nombres sont des bits. Dans les figures, une case <b>foncée</b> vaut $1$ et une case <b>claire</b> vaut $0$&nbsp;; les chiffres ne servent qu'à numéroter les positions.</p>

<details class="encadre">
<summary class="encadre-titre">Hamming et les week-ends</summary>
<p>En 1947, Richard Hamming travaille aux laboratoires Bell sur un calculateur à relais qui lit des cartes perforées. En semaine, un opérateur relance le calcul quand la machine détecte une erreur. Le week-end, sans surveillance, elle abandonnait simplement le programme, et Hamming retrouvait le lundi son travail à la poubelle. Il se demande alors pourquoi une machine capable de détecter une erreur ne saurait pas la localiser, donc la corriger.</p>
</details>

{{< youtube-plus id="VQ4JQrs-8X8" ratio="16x9" width="800px" rounded=true shadow=true >}}

### Les mots sont des vecteurs

Pour additionner des bits, on utilise la règle $1 + 1 = 0$ (le «&nbsp;ou exclusif&nbsp;»)&nbsp;: la somme de deux bits est le bit de parité de leur nombre de $1$. Avec cette addition et la multiplication habituelle, $\\{0, 1\\}$ est un **corps**, noté $\mathbb{F}\_2$&nbsp;: on peut y additionner, soustraire (c'est la même opération, puisque $-1 = 1$), multiplier et diviser par tout élément non nul (il n'y en a qu'un, $1$).

<div class="bloc bloc-def">
<div class="bloc-titre">L'espace des mots binaires</div>

Un **mot** de longueur $n$ est une suite de $n$ bits, c'est-à-dire un vecteur de $\mathbb{F}\_2^n$, que l'on écrit en colonne. L'addition se fait case par case, et la multiplication par un scalaire ne peut être que par $0$ ou par $1$. L'ensemble $\mathbb{F}\_2^n$ est un espace vectoriel de dimension $n$ sur $\mathbb{F}\_2$, qui compte $2^n$ éléments.

</div>

Dans la figure suivante, on additionne deux mots en cliquant sur leurs cases. Une case de la somme est foncée quand les deux cases du dessus sont différentes&nbsp;: la somme $a + b$ montre **où les deux mots diffèrent**.

<div class="fig la">
<div class="fig-titre">Additionner des mots</div>
<div id="w0-zone"></div>
<p class="fig-val" id="w0-val"></p>
<p class="fig-val note">Cliquer sur les cases des mots <i>a</i> et <i>b</i>. Case foncée&nbsp;: 1&nbsp;; case claire&nbsp;: 0.</p>
</div>
<script>
(function () {
  var zone = document.getElementById('w0-zone'), val = document.getElementById('w0-val'), N = 6, a = [1, 0, 1, 1, 0, 0], b = [1, 1, 0, 1, 0, 1];
  function c(v, k, d) { return '<span class="c c-d' + (v ? ' u' : '') + (k ? ' clic' : '') + '"' + (k ? ' data-k="' + k + '" data-i="' + d + '"' : '') + '></span>'; }
  function poids(x) { return x.reduce(function (s, v) { return s + v; }, 0); }
  function dessiner() {
    var s = a.map(function (v, i) { return v ^ b[i]; }), h = '', i;
    h += '<div class="la-lg"><span class="la-lab">a</span>' + a.map(function (v, i) { return c(v, 'a', i); }).join('') + '</div>';
    h += '<div class="la-lg"><span class="la-lab">+ b</span>' + b.map(function (v, i) { return c(v, 'b', i); }).join('') + '</div>';
    h += '<div class="la-trait"></div>';
    h += '<div class="la-lg"><span class="la-lab">= a + b</span>' + s.map(function (v) { return c(v); }).join('') + '</div>';
    zone.innerHTML = h;
    val.innerHTML = 'poids de <i>a</i> : ' + poids(a) + ' &nbsp;·&nbsp; poids de <i>b</i> : ' + poids(b) + ' &nbsp;·&nbsp; distance <i>d</i>(<i>a</i>, <i>b</i>) = poids de <i>a</i> + <i>b</i> = ' + poids(s);
  }
  zone.addEventListener('click', function (e) { var t = e.target; if (!t.getAttribute || !t.getAttribute('data-k')) { return; } var i = parseInt(t.getAttribute('data-i'), 10); if (t.getAttribute('data-k') === 'a') { a[i] ^= 1; } else { b[i] ^= 1; } dessiner(); });
  dessiner();
})();
</script>

<div class="bloc bloc-def">
<div class="bloc-titre">Poids et distance de Hamming</div>

Le **poids** $w(x)$ d'un mot $x$ est son nombre de cases foncées. La **distance de Hamming** entre deux mots est le nombre de positions où ils diffèrent&nbsp;: $d(x, y) = w(x + y)$.

</div>

Une erreur de transmission est elle-même un mot&nbsp;: si le mot envoyé est $x$ et le mot reçu $y$, le **vecteur d'erreur** est $e = y - x = y + x$, dont les cases foncées marquent les bits inversés. Le nombre d'erreurs est le poids de $e$.

### Répéter pour se protéger

<p>La façon la plus simple de se protéger du bruit est de répéter. Pour envoyer un bit, on en envoie trois&nbsp;: $0$ devient $000$ et $1$ devient $111$. Si l'on envoie $1$ (donc $111$) et que le bruit inverse le deuxième bit, on reçoit $101$. Les seuls mots valides sont $000$ et $111$&nbsp;; le mot reçu diffère de $111$ en une position et de $000$ en deux. Il est «&nbsp;plus près&nbsp;» de $111$, et le receveur conclut que le bit envoyé était $1$&nbsp;: c'est le vote à la majorité.</p>

<p>Cette règle de décision a une forme géométrique. Les huit mots de trois bits sont les huit sommets d'un cube, deux mots voisins ne différant que d'un bit&nbsp;; la distance de Hamming est le nombre d'arêtes à parcourir pour aller de l'un à l'autre. Les deux mots valides sont deux sommets opposés, et chaque mot reçu est décodé en le mot valide le plus proche.</p>

<div class="fig la">
<div class="fig-titre">Le cube des mots de trois bits</div>
<svg id="cb-svg" data-adapt="1" viewBox="0 0 480 300" role="img" aria-label="Le cube dont les sommets sont les huit mots de trois bits, avec les deux mots du code de répétition et leurs voisins"></svg>
<p class="fig-val" id="cb-val"></p>
<p class="fig-val note">Cliquer sur un sommet pour choisir le mot reçu. Gros disques&nbsp;: les deux mots valides. Bleu&nbsp;: la boule du mot 000 (lui et ses trois voisins)&nbsp;; orange&nbsp;: celle du mot 111. Le trait épais montre le chemin le plus court vers le mot valide le plus proche.</p>
</div>
<script>
(function () {
  var svg = document.getElementById('cb-svg'), val = document.getElementById('cb-val'), V = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], sel = 5, G = { s: 90 };
  function larg(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function f1(x) { return x.toFixed(1); }
  function dist(a, b) { return (a[0] ^ b[0]) + (a[1] ^ b[1]) + (a[2] ^ b[2]); }
  function mini(v) { return '<span class="la" style="--s:13px;display:inline-flex;gap:2px;vertical-align:middle">' + v.map(function (b) { return '<span class="c c-d' + (b ? ' u' : '') + '" style="width:13px;height:13px;border-radius:4px"></span>'; }).join('') + '</span>'; }
  function dessiner() {
    var W = larg(svg), H = Math.round(Math.max(240, Math.min(340, W * 0.52))), s = Math.min(W * 0.26, H * 0.5), i, j, h = '';
    var ox = W / 2 - 0.75 * s, oy = H / 2 + 0.72 * s;
    function P(v) { return [ox + v[0] * s + v[1] * 0.5 * s, oy - v[2] * s - v[1] * 0.42 * s]; }
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var d0 = dist(V[sel], V[0]), d1 = dist(V[sel], V[7]), cible = d0 <= d1 ? 0 : 7, col = cible === 0 ? '#004D80' : '#C2770B';
    h += '<defs><filter id="cb-om" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.4" flood-color="#0F172A" flood-opacity="0.25"/></filter></defs>';
    /* arêtes */
    for (i = 0; i < 8; i++) { for (j = i + 1; j < 8; j++) { if (dist(V[i], V[j]) === 1) { var a = P(V[i]), b = P(V[j]), cache = (i === 2 || j === 2); h += '<line x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '" stroke="#94A3B8" stroke-width="1.5"' + (cache ? ' stroke-dasharray="4 4" opacity="0.6"' : '') + '/>'; } } }
    /* chemin vers le mot valide le plus proche */
    var cur = V[sel].slice(), t;
    for (t = 0; t < 3; t++) { if (cur[t] !== V[cible][t]) { var nx = cur.slice(); nx[t] = V[cible][t]; var p1 = P(cur), p2 = P(nx); h += '<line x1="' + f1(p1[0]) + '" y1="' + f1(p1[1]) + '" x2="' + f1(p2[0]) + '" y2="' + f1(p2[1]) + '" stroke="' + col + '" stroke-width="5" stroke-linecap="round" opacity="0.85"/>'; cur = nx; } }
    /* sommets */
    V.forEach(function (v, k) {
      var p = P(v), boule0 = dist(v, V[0]) <= 1, code = (k === 0 || k === 7), r = code ? 15 : 12, c = boule0 ? '#004D80' : '#C2770B';
      h += '<g data-v="' + k + '" style="cursor:pointer"><circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="22" fill="#fff" fill-opacity="0.01"/>';
      h += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + r + '" fill="' + (code ? c : (boule0 ? '#DCEAF7' : '#FBE9CB')) + '" stroke="' + c + '" stroke-width="2"' + (code ? ' filter="url(#cb-om)"' : '') + '/>';
      if (k === sel) { h += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + (r + 6) + '" fill="none" stroke="#970E53" stroke-width="2.4"/>'; }
      /* étiquette : trois petites cases */
      var side = (k === 2) ? 'g' : (k === 3 || k === 7) ? 'd' : (k === 6) ? 'h' : (k === 4) ? 'g' : (k === 5) ? 'd' : 'b', lx = p[0] - 20, ly = p[1] + r + 6;
      if (side === 'g') { lx = p[0] - r - 50; ly = p[1] - 6; } else if (side === 'd') { lx = p[0] + r + 8; ly = p[1] - 6; } else if (side === 'h') { ly = p[1] - r - 20; }
      v.forEach(function (b, q) { h += '<rect x="' + f1(lx + q * 14) + '" y="' + f1(ly) + '" width="12" height="12" rx="3.5" fill="' + (b ? '#0F2A44' : '#E3EAF2') + '"/>'; });
      h += '</g>';
    });
    svg.innerHTML = h;
    val.innerHTML = 'Mot reçu&nbsp;: ' + mini(V[sel]) + ' &nbsp;·&nbsp; <span class="lg-nb">distance à ' + mini(V[0]) + ' = <b>' + d0 + '</b></span>, <span class="lg-nb">distance à ' + mini(V[7]) + ' = <b>' + d1 + '</b></span> &nbsp;⇒&nbsp; <span class="lg-nb">décodé en ' + mini(V[cible]) + '</span>, soit le bit <b>' + (cible ? 1 : 0) + '</b>' + (Math.min(d0, d1) === 0 ? ' (aucune erreur)' : ' (' + Math.min(d0, d1) + ' bit' + (Math.min(d0, d1) > 1 ? 's' : '') + ' corrigé' + (Math.min(d0, d1) > 1 ? 's' : '') + ')') + '.' + (d0 === 2 || d1 === 2 ? '<br>Ce mot est à distance 2 du mot valide le plus proche&nbsp;: si le mot envoyé était l\'autre, le décodage est faux (deux erreurs ne sont pas corrigées).' : '');
  }
  svg.addEventListener('click', function (e) { var t = e.target; while (t && t !== svg && !(t.getAttribute && t.getAttribute('data-v') !== null)) { t = t.parentNode; } if (t && t !== svg) { sel = +t.getAttribute('data-v'); dessiner(); } });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; dessiner(); } }); })(window.innerWidth);
  dessiner();
})();
</script>

<p>Le cube est partagé en deux «&nbsp;boules&nbsp;» de quatre sommets, chacune formée d'un mot valide et de ses trois voisins&nbsp;: un mot reçu avec au plus une erreur est dans la boule de son mot d'origine, et ne peut pas être confondu avec l'autre. C'est pourquoi une erreur est corrigée, mais pas deux&nbsp;: deux erreurs font passer dans l'autre boule, et le vote livre un mot faux.</p>

<p>Le prix est lourd&nbsp;: pour un bit utile, on en envoie trois, un <b>rendement</b> de $\frac{1}{3}$. Peut-on protéger autant en répétant moins&nbsp;? Pour le savoir, il faut comprendre ce que fait vraiment la répétition en termes d'algèbre linéaire.</p>

### Un code est un sous-espace&nbsp;: la matrice génératrice

<p>Les deux mots $000$ et $111$ forment une <b>droite</b> de $\mathbb{F}_2^3$&nbsp;: le mot nul est l'origine, $111$ est la direction, et la somme de deux mots du code est encore un mot du code ($111 + 111 = 000$). Cette droite est engendrée par une seule colonne, $G = (1, 1, 1)^{\top}$&nbsp;: le message $m$ (un bit) devient le mot $x = Gm$.</p>

<div class="bloc bloc-def">
<div class="bloc-titre">Code linéaire et matrice génératrice</div>

Un **code linéaire** de longueur $n$ et de dimension $k$ est un sous-espace vectoriel $C$ de $\mathbb{F}\_2^n$ de dimension $k$. Ses éléments sont les **mots de code**. Une **matrice génératrice** de $C$ est une matrice $G$ à $n$ lignes et $k$ colonnes dont les colonnes forment une base de $C$. Le **codage** d'un message $m \in \mathbb{F}\_2^k$ est le mot de code

<p style="text-align:center">$x = G\,m = m_1 g_1 + m_2 g_2 + \dots + m_k g_k,$</p>

où $g\_1, \dots, g\_k$ sont les colonnes de $G$.

</div>

<p>Le produit d'une matrice par un vecteur est une <b>combinaison linéaire de ses colonnes</b>&nbsp;: les cases foncées du message désignent les colonnes de $G$ que l'on additionne. Les mots du code sont donc exactement les sommes de colonnes de $G$.</p>

<div class="schema"><div class="la" style="--s:24px"><div class="la-eq"><div class="la-col"><span class="c c-d u"></span><span class="c c-p u"></span><span class="c c-p u"></span></div><span class="la-op">×</span><div class="la-col"><span class="c c-d"></span></div><span class="la-op">=</span><div class="la-col"><span class="c c-d"></span><span class="c c-p"></span><span class="c c-p"></span></div></div></div><div class="la" style="--s:24px"><div class="la-eq"><div class="la-col"><span class="c c-d u"></span><span class="c c-p u"></span><span class="c c-p u"></span></div><span class="la-op">×</span><div class="la-col"><span class="c c-d u"></span></div><span class="la-op">=</span><div class="la-col"><span class="c c-d u"></span><span class="c c-p u"></span><span class="c c-p u"></span></div></div></div><p class="schema-cap">Le code de répétition vu par sa matrice génératrice $G$ (à gauche). La colonne de $G$ est un mot du code&nbsp;; le message $m$ choisit combien de fois on l'ajoute (zéro fois ou une fois). Première case (bleu)&nbsp;: la donnée, recopiée&nbsp;; cases orange&nbsp;: la redondance, ici deux copies.</p></div>

<p>Tous les codes ont cette structure&nbsp;: une partie du mot est le message lui-même, recopié, et le reste est calculé à partir de lui par des sommes. Le premier bloc de $G$ est une matrice identité (les données sont conservées), le second, que l'on notera $P$, produit la redondance. Pour le code de répétition, $P$ est une colonne de deux $1$&nbsp;: chaque bit de redondance est une copie de la donnée.</p>

<div class="bloc bloc-prop">
<div class="bloc-titre">Un message ne se perd pas</div>

Le codage $m \mapsto Gm$ est une application linéaire **injective** si et seulement si $G$ est de rang $k$ (ses colonnes sont indépendantes). Dans ce cas, $C = \operatorname{Im}(G)$ compte $2^k$ mots, et la **redondance** du code est $n - k$. Son **rendement** est $k/n$.

</div>

Si deux messages différents donnaient le même mot de code, on ne pourrait pas les distinguer à l'arrivée&nbsp;: l'injectivité est la condition minimale. Le code de répétition a un rendement de $\frac{1}{3}$.

### Les équations de contrôle&nbsp;: matrice de parité et noyau

<p>Il y a une seconde façon de décrire un sous-espace&nbsp;: non plus par des vecteurs qui l'engendrent, mais par des <b>équations</b> qu'il vérifie. La droite $\{000, 111\}$ est définie par deux équations, $x_1 + x_2 = 0$ et $x_2 + x_3 = 0$&nbsp;: un mot est valide si ses trois bits sont égaux. C'est comme une droite de l'espace usuel, qui est l'intersection de deux plans, donc définie par deux équations. Une équation $x_1 + x_2 + \dots + x_n = 0$ seule définit le code «&nbsp;de parité&nbsp;» (le nombre de cases foncées est pair)&nbsp;: si un seul bit est inversé, l'équation n'est plus vérifiée, et l'erreur est détectée, sans être localisée.</p>

<div class="bloc bloc-def">
<div class="bloc-titre">Matrice de contrôle</div>
<p>Une <b>matrice de contrôle</b> (ou de parité) du code $C$ est une matrice $H$ à $n - k$ lignes et $n$ colonnes telle que</p>
<p style="text-align:center">$C = \ker H = \{x \in \mathbb{F}_2^n \;:\; Hx = 0\}.$</p>
<p>Chaque ligne de $H$ est une équation que doivent vérifier les mots de code. On a $HG = 0$&nbsp;: les colonnes de $G$ sont des solutions du système.</p>
</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Syndrome</div>
<p>Le <b>syndrome</b> d'un mot reçu $y$ est $s = Hy \in \mathbb{F}_2^{\,n-k}$.</p>
</div>

<div class="schema"><div class="la" style="--s:24px"><div class="la-eq"><div class="la-gk" style="grid-template-columns:repeat(3,var(--s))"><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span></div><span class="la-op">×</span><div class="la-col"><span class="c c-d u"></span><span class="c c-d u"></span><span class="c c-d u"></span></div><span class="la-op">=</span><div class="la-col"><span class="c c-s"></span><span class="c c-s"></span></div></div></div><div class="la" style="--s:24px"><div class="la-eq"><div class="la-gk" style="grid-template-columns:repeat(3,var(--s))"><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span></div><span class="la-op">×</span><div class="la-col"><span class="c c-d u"></span><span class="c c-d"></span><span class="c c-d u"></span></div><span class="la-op">=</span><div class="la-col"><span class="c c-s u"></span><span class="c c-s"></span></div></div></div><p class="schema-cap">Chaque ligne de $H$ est un test de parité sur certaines cases. Le mot 111 les passe tous (syndrome nul, cases claires). Le mot 101 échoue au premier test seulement&nbsp;: son syndrome est la deuxième colonne de $H$, qui désigne la deuxième case.</p></div>

<p>Les matrices $G$ et $H$ ont des structures complémentaires. Si l'on écrit $G = \begin{pmatrix} I \\ P \end{pmatrix}$ (données puis redondance), les équations «&nbsp;chaque bit de redondance est la somme des données qui le déterminent&nbsp;» s'écrivent $H = \begin{pmatrix} P & I \end{pmatrix}$, et l'on vérifie que $HG = P + P = 0$, car $1 + 1 = 0$.</p>

<div class="schema"><svg id="blk-svg" viewBox="0 0 562 350" role="img" aria-label="Dimensions des matrices G et H : G a n lignes et k colonnes, H a n moins k lignes et n colonnes, et les deux contiennent le même bloc P" style="max-width:100%"><text x="116.0" y="18" text-anchor="middle" font-size="18" fill="#334155" font-style="italic" font-family="Georgia,serif">G</text><path d="M40 51 V46 H192 V51" fill="none" stroke="#94A3B8" stroke-width="1.4"/><text x="116.0" y="40" text-anchor="middle" font-size="13" fill="#334155">k colonnes</text><path d="M33 64 H28 V330 H33" fill="none" stroke="#94A3B8" stroke-width="1.4"/><text x="18" y="201.5" text-anchor="middle" font-size="13" fill="#334155" transform="rotate(-90 18 201.5)">n lignes</text><rect x="40" y="64" width="152" height="152" rx="6" fill="#DCE8F4" stroke="#004D80" stroke-width="1.6"/><rect x="40" y="216" width="152" height="114" rx="6" fill="#FBE9CB" stroke="#C2770B" stroke-width="1.6"/><text x="116.0" y="106" text-anchor="middle" font-size="22" fill="#004D80" font-style="italic" font-family="Georgia,serif">I</text><text x="116.0" y="130" text-anchor="middle" font-size="12" fill="#004D80">recopie les k bits</text><text x="116.0" y="145" text-anchor="middle" font-size="12" fill="#004D80">du message</text><text x="116.0" y="160" text-anchor="middle" font-size="12" fill="#004D80">(k lignes)</text><text x="116.0" y="252" text-anchor="middle" font-size="22" fill="#8A5208" font-style="italic" font-family="Georgia,serif">P</text><text x="116.0" y="272" text-anchor="middle" font-size="12" fill="#8A5208">n − k bits de contrôle,</text><text x="116.0" y="287" text-anchor="middle" font-size="12" fill="#8A5208">chacun somme de</text><text x="116.0" y="302" text-anchor="middle" font-size="12" fill="#8A5208">certains bits du message</text><text x="381.0" y="18" text-anchor="middle" font-size="18" fill="#334155" font-style="italic" font-family="Georgia,serif">H</text><path d="M248 51 V46 H514 V51" fill="none" stroke="#94A3B8" stroke-width="1.4"/><text x="381.0" y="40" text-anchor="middle" font-size="12.5" fill="#334155">n colonnes (autant que G a de lignes)</text><path d="M248 131 V126 H400 V131" fill="none" stroke="#94A3B8" stroke-width="1.4"/><text x="324.0" y="120" text-anchor="middle" font-size="12" fill="#334155">k</text><path d="M400 131 V126 H514 V131" fill="none" stroke="#94A3B8" stroke-width="1.4"/><text x="457.0" y="120" text-anchor="middle" font-size="12" fill="#334155">n − k</text><path d="M521 140 H526 V254 H521" fill="none" stroke="#94A3B8" stroke-width="1.4"/><text x="543" y="201.5" text-anchor="middle" font-size="13" fill="#334155" transform="rotate(-90 543 201.5)">n − k lignes (tests)</text><rect x="248" y="140" width="152" height="114" rx="6" fill="#FBE9CB" stroke="#C2770B" stroke-width="1.6"/><rect x="400" y="140" width="114" height="114" rx="6" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="324.0" y="176" text-anchor="middle" font-size="22" fill="#8A5208" font-style="italic" font-family="Georgia,serif">P</text><text x="324.0" y="196" text-anchor="middle" font-size="12" fill="#8A5208">lit les k bits</text><text x="324.0" y="211" text-anchor="middle" font-size="12" fill="#8A5208">de données du mot</text><text x="457.0" y="176" text-anchor="middle" font-size="22" fill="#970E53" font-style="italic" font-family="Georgia,serif">I</text><text x="457.0" y="196" text-anchor="middle" font-size="12" fill="#970E53">lit un seul bit</text><text x="457.0" y="211" text-anchor="middle" font-size="12" fill="#970E53">de contrôle</text><text x="457.0" y="226" text-anchor="middle" font-size="12" fill="#970E53">par test</text><text x="381.0" y="298" text-anchor="middle" font-size="15" fill="#334155" font-style="italic" font-family="Georgia,serif">H G = P + P = 0</text></svg><p class="schema-cap">Plan des deux matrices. $G$ a $n$ lignes et $k$ colonnes&nbsp;: elle envoie un message de $k$ bits sur un mot de $n$ bits. $H$ a $n - k$ lignes et $n$ colonnes (autant de colonnes que $G$ a de lignes)&nbsp;: elle prend un mot de $n$ bits et fabrique $n - k$ tests. Le même bloc $P$ apparaît dans les deux, ce qui garantit que les mots fabriqués par $G$ passent les tests de $H$.</p></div>

<p>Trois espaces interviennent donc, et la matrice $H$ envoie tous les mots sur leurs <b>syndromes</b>. Les mots de syndrome nul sont les mots du code. Deux mots ont le même syndrome lorsqu'ils diffèrent par un mot du code.</p>

<div class="schema"><svg id="esp-svg" viewBox="0 0 700 330" role="img" aria-label="Schéma des trois espaces : messages, mots et syndromes, pour le code de répétition de longueur 3" style="max-width:100%"><defs><marker id="esp-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#475569"/></marker></defs><rect x="8" y="30" width="118" height="298" rx="12" fill="#FAFCFE" stroke="#D5DFEA"/><rect x="228" y="30" width="250" height="298" rx="12" fill="#FAFCFE" stroke="#D5DFEA"/><rect x="580" y="30" width="112" height="298" rx="12" fill="#FAFCFE" stroke="#D5DFEA"/><text x="67" y="20" text-anchor="middle" font-size="13" fill="#334155" font-weight="bold">messages</text><text x="353" y="20" text-anchor="middle" font-size="13" fill="#334155" font-weight="bold">tous les mots de 3 bits</text><text x="636" y="20" text-anchor="middle" font-size="13" fill="#334155" font-weight="bold">syndromes</text><rect x="236" y="32" width="234" height="66" rx="9" fill="#DCEAF7"/><rect x="236" y="104" width="234" height="66" rx="9" fill="#FBE9CB"/><rect x="236" y="176" width="234" height="66" rx="9" fill="#F6DCE8"/><rect x="236" y="248" width="234" height="66" rx="9" fill="#DDEFE5"/><rect x="262.0" y="37.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><rect x="280.0" y="37.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><rect x="298.0" y="37.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><text x="330" y="48" font-size="11" fill="#004D80"></text><rect x="262.0" y="73.0" width="15" height="15" rx="3.5" fill="#004D80"/><rect x="280.0" y="73.0" width="15" height="15" rx="3.5" fill="#004D80"/><rect x="298.0" y="73.0" width="15" height="15" rx="3.5" fill="#004D80"/><text x="330" y="84" font-size="11" fill="#004D80"></text><rect x="262.0" y="109.0" width="15" height="15" rx="3.5" fill="#C2770B"/><rect x="280.0" y="109.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><rect x="298.0" y="109.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><text x="330" y="120" font-size="11" fill="#C2770B"></text><rect x="262.0" y="145.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><rect x="280.0" y="145.0" width="15" height="15" rx="3.5" fill="#C2770B"/><rect x="298.0" y="145.0" width="15" height="15" rx="3.5" fill="#C2770B"/><text x="330" y="156" font-size="11" fill="#C2770B"></text><rect x="262.0" y="181.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><rect x="280.0" y="181.0" width="15" height="15" rx="3.5" fill="#970E53"/><rect x="298.0" y="181.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><text x="330" y="192" font-size="11" fill="#970E53"></text><rect x="262.0" y="217.0" width="15" height="15" rx="3.5" fill="#970E53"/><rect x="280.0" y="217.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><rect x="298.0" y="217.0" width="15" height="15" rx="3.5" fill="#970E53"/><text x="330" y="228" font-size="11" fill="#970E53"></text><rect x="262.0" y="253.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><rect x="280.0" y="253.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><rect x="298.0" y="253.0" width="15" height="15" rx="3.5" fill="#006C65"/><text x="330" y="264" font-size="11" fill="#006C65"></text><rect x="262.0" y="289.0" width="15" height="15" rx="3.5" fill="#006C65"/><rect x="280.0" y="289.0" width="15" height="15" rx="3.5" fill="#006C65"/><rect x="298.0" y="289.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><text x="330" y="300" font-size="11" fill="#006C65"></text><rect x="50.0" y="37.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><line x1="76" y1="44" x2="256" y2="44" stroke="#475569" stroke-width="1.6" marker-end="url(#esp-a)"/><rect x="50.0" y="73.0" width="15" height="15" rx="3.5" fill="#004D80"/><line x1="76" y1="80" x2="256" y2="80" stroke="#475569" stroke-width="1.6" marker-end="url(#esp-a)"/><text x="166" y="36" text-anchor="middle" font-size="14" fill="#334155" font-style="italic">G</text><rect x="612.0" y="55.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><rect x="630.0" y="55.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><line x1="326" y1="44" x2="603" y2="62.0" stroke="#004D80" stroke-width="1.4" marker-end="url(#esp-a)" opacity="0.8"/><line x1="326" y1="80" x2="603" y2="62.0" stroke="#004D80" stroke-width="1.4" marker-end="url(#esp-a)" opacity="0.8"/><rect x="612.0" y="127.0" width="15" height="15" rx="3.5" fill="#C2770B"/><rect x="630.0" y="127.0" width="15" height="15" rx="3.5" fill="#C2770B"/><line x1="326" y1="116" x2="603" y2="134.0" stroke="#C2770B" stroke-width="1.4" marker-end="url(#esp-a)" opacity="0.8"/><line x1="326" y1="152" x2="603" y2="134.0" stroke="#C2770B" stroke-width="1.4" marker-end="url(#esp-a)" opacity="0.8"/><rect x="612.0" y="199.0" width="15" height="15" rx="3.5" fill="#970E53"/><rect x="630.0" y="199.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><line x1="326" y1="188" x2="603" y2="206.0" stroke="#970E53" stroke-width="1.4" marker-end="url(#esp-a)" opacity="0.8"/><line x1="326" y1="224" x2="603" y2="206.0" stroke="#970E53" stroke-width="1.4" marker-end="url(#esp-a)" opacity="0.8"/><rect x="612.0" y="271.0" width="15" height="15" rx="3.5" fill="#FFFFFF" stroke="#B7C4D3"/><rect x="630.0" y="271.0" width="15" height="15" rx="3.5" fill="#006C65"/><line x1="326" y1="260" x2="603" y2="278.0" stroke="#006C65" stroke-width="1.4" marker-end="url(#esp-a)" opacity="0.8"/><line x1="326" y1="296" x2="603" y2="278.0" stroke="#006C65" stroke-width="1.4" marker-end="url(#esp-a)" opacity="0.8"/><text x="520" y="36" font-size="14" fill="#334155" font-style="italic">H</text><text x="353" y="338" text-anchor="middle" font-size="11.5" fill="#004D80">le code = les deux mots de syndrome nul</text><text x="353" y="356" text-anchor="middle" font-size="11.5" fill="#64748B">deux mots ont le même syndrome s’ils diffèrent par un mot du code</text></svg><p class="schema-cap">Le code de répétition. $G$ envoie les deux messages sur les deux mots du code (bande bleue). $H$ envoie chacun des huit mots sur son syndrome&nbsp;: les huit mots se rangent en quatre paires (une par syndrome), et chaque paire est une «&nbsp;translatée&nbsp;» du code.</p></div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Le syndrome ne voit que l'erreur</div>
<p>Si $y = x + e$ avec $x \in C$, alors $s = Hy = He$. Le syndrome ne dépend que de l'erreur, pas du mot envoyé. En particulier, $s = 0$ si et seulement si $y \in C$.</p>
</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>
<p>Par linéarité, $Hy = Hx + He$, et $Hx = 0$ puisque $x$ est dans le noyau de $H$. $\square$</p>
</div>

<p>Si une seule case a été inversée, en position $j$, le vecteur d'erreur $e$ n'a qu'une case foncée, et $He$ est la <b>$j$-ième colonne de $H$</b>. Pour le code de répétition, les trois erreurs possibles ont trois syndromes distincts&nbsp;:</p>

<div class="schema"><div class="la-ill la" style="--s:22px"><div class="la-bloc"><div class="la-titre">erreur en case 1</div><div class="la-lg"><span class="c c-d u err"></span><span class="c c-d"></span><span class="c c-d"></span></div><div class="la-lg" style="margin-top:4px"><span class="c c-s u"></span><span class="c c-s u"></span></div></div><div class="la-bloc"><div class="la-titre">erreur en case 2</div><div class="la-lg"><span class="c c-d"></span><span class="c c-d u err"></span><span class="c c-d"></span></div><div class="la-lg" style="margin-top:4px"><span class="c c-s u"></span><span class="c c-s"></span></div></div><div class="la-bloc"><div class="la-titre">erreur en case 3</div><div class="la-lg"><span class="c c-d"></span><span class="c c-d"></span><span class="c c-d u err"></span></div><div class="la-lg" style="margin-top:4px"><span class="c c-s"></span><span class="c c-s u"></span></div></div></div><p class="fig-val note">Les trois erreurs possibles d'un seul bit (en haut) et leurs syndromes (en bas, cases roses) : ce sont les trois colonnes de $H$. Les trois syndromes sont différents et non nuls, donc le receveur sait laquelle a eu lieu.</p></div>

<p>Le receveur calcule $Hy$ et lit dans cette table la case fautive. C'est exactement le vote à la majorité, mais exprimé par un calcul linéaire qui se généralise&nbsp;:</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Correction d'une erreur</div>
<p>Si les colonnes de $H$ sont toutes non nulles et deux à deux distinctes, le code corrige toute erreur d'un seul bit.</p>
</div>

<p>En effet, les syndromes des $n$ erreurs simples sont alors les $n$ colonnes de $H$, tous différents, et le syndrome désigne sans ambiguïté la position fautive. Construire un bon code revient donc à <b>choisir de bonnes colonnes</b>.</p>

### Faire mieux que répéter&nbsp;: le code de Hamming

<p>Le code de répétition dépense deux bits de redondance pour un bit de donnée. Que faut-il, au minimum, pour corriger une erreur&nbsp;? Le receveur doit pouvoir distinguer $n + 1$ situations&nbsp;: aucune erreur, ou une erreur dans l'une des $n$ cases. Chacune doit produire son propre syndrome, et un syndrome de $r$ bits ne peut prendre que $2^r$ valeurs. Il faut donc $2^r \geq n + 1$, soit $n \leq 2^r - 1$.</p>

<table class="tbl">
<tr><th>équations $r$</th><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td></tr>
<tr><th>longueur maximale $n = 2^r - 1$</th><td>$3$</td><td>$7$</td><td>$15$</td><td>$31$</td></tr>
<tr><th>données $k = n - r$</th><td>$1$</td><td>$4$</td><td>$11$</td><td>$26$</td></tr>
<tr><th>rendement $k / n$</th><td>$0{,}33$</td><td>$0{,}57$</td><td>$0{,}73$</td><td>$0{,}84$</td></tr>
</table>

<p>Pour $r = 2$, la limite est $n = 3$&nbsp;: le code de répétition l'atteint, aucun syndrome n'est gaspillé, et l'on ne peut rien faire de mieux avec deux équations. Avec trois équations, en revanche, on peut protéger <b>sept</b> bits, dont quatre de données, au lieu de trois bits pour une donnée.</p>

<p>Comment atteindre la limite&nbsp;? Il faut que les $n$ colonnes de $H$ soient exactement les $2^r - 1$ syndromes non nuls possibles, chacun une fois. Pour $r = 3$, ce sont les sept colonnes non nulles de trois bits. Une idée simplifie tout le décodage&nbsp;: les ranger dans l'ordre où l'on compte en binaire, de $1$ à $7$. Alors le syndrome d'une erreur en position $j$ est <b>l'écriture binaire de $j$</b>&nbsp;: le receveur n'a rien à chercher, il lit le numéro de la case fautive.</p>

<div class="schema"><div class="la" style="--s:26px"><div class="la-bloc"><div class="la-titre">numéro de la colonne</div><div class="la-gk la-nums" style="grid-template-columns:repeat(7,var(--s))"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span></div><div class="la-gk" style="grid-template-columns:repeat(7,var(--s))"><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s u"></span></div></div></div><p class="schema-cap">Les sept colonnes de $H$, de gauche à droite, sont les nombres de 1 à 7 écrits en binaire (de haut en bas&nbsp;: le bit des unités, celui des deux, celui des quatre). Sur la colonne numéro 6, on lit «&nbsp;case claire, foncée, foncée&nbsp;», soit $0 + 2 + 4 = 6$.</p></div>

<p>Chaque ligne de $H$ est une règle de parité sur certaines cases. La première porte sur les positions dont l'écriture binaire contient le chiffre des unités (1, 3, 5, 7), la deuxième sur celles qui contiennent le chiffre des deux (2, 3, 6, 7), la troisième sur celles qui contiennent le chiffre des quatre (4, 5, 6, 7). On peut les dessiner comme trois cercles&nbsp;: chaque case du mot est dans les cercles dont elle dépend, et son numéro est la somme des poids $1$, $2$, $4$ de ses cercles. Une règle est vraie quand son cercle contient un nombre pair de cases foncées.</p>

<div class="fig la">
<div class="fig-titre">Trois règles de parité, trois cercles</div>
<p class="fig-ctl"><button type="button" id="vn-c" class="on">Coder (changer les données)</button><button type="button" id="vn-p">Perturber (inverser un bit)</button><button type="button" id="vn-k">Corriger</button><button type="button" id="vn-e">Effacer les erreurs</button></p>
<div id="vn-mots" aria-live="polite"></div>
<svg id="vn-svg" data-adapt="1" viewBox="0 0 400 340" role="img" aria-label="Trois cercles qui se recoupent en sept régions, une par bit du mot de Hamming"></svg>
<p class="fig-val" id="vn-val"></p>
<p class="fig-val note">Chaque région est une position du mot (son numéro est écrit dedans). Pour placer une erreur où l'on veut, on clique sur un bit du mot reçu, ou sur une région de la figure en mode «&nbsp;Perturber&nbsp;». Bordure bleue&nbsp;: bit de donnée&nbsp;; bordure orange&nbsp;: bit de redondance&nbsp;; disque foncé&nbsp;: 1. Un cercle est <b style="color:#006C65">vert</b> si le nombre de cases foncées qu'il contient est pair, <b style="color:#DC2626">rouge</b> sinon.</p>
</div>
<script>
(function () {
  var svg = document.getElementById('vn-svg'), val = document.getElementById('vn-val'), m = [1, 0, 1, 1], e = [0, 0, 0, 0, 0, 0, 0], mode = 'c';
  var REG = { 1: [100, 112], 2: [300, 112], 4: [200, 266], 3: [200, 79], 5: [139, 190], 6: [261, 190], 7: [200, 163] }, CEN = [[150, 135], [250, 135], [200, 207]], R = 100, NOM = ['A', 'B', 'C'], COL = ['#004D80', '#C2770B', '#970E53'];
  function larg(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function mot() { var x = [0, 0, 0, 0, 0, 0, 0]; x[2] = m[0]; x[4] = m[1]; x[5] = m[2]; x[6] = m[3]; x[0] = x[2] ^ x[4] ^ x[6]; x[1] = x[2] ^ x[5] ^ x[6]; x[3] = x[4] ^ x[5] ^ x[6]; return x; }
  function dessiner() {
    var x = mot(), y = x.map(function (v, i) { return v ^ e[i]; }), p = [0, 0, 0], j, pos, h = '', faux = [];
    for (pos = 1; pos <= 7; pos++) { for (j = 0; j < 3; j++) { if (pos & (1 << j)) { p[j] ^= y[pos - 1]; } } }
    var syn = p[0] + 2 * p[1] + 4 * p[2];
    var W = larg(svg), k0 = Math.min(1.05, W / 400), large = W >= 600, H = Math.round(340 * k0), tx = large ? W * 0.44 + (W * 0.56 - 400 * k0) / 2 : (W - 400 * k0) / 2;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    h += '<g transform="translate(' + tx.toFixed(1) + ' 0) scale(' + k0.toFixed(3) + ')">';
    CEN.forEach(function (c, k) { h += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + R + '" fill="' + COL[k] + '" fill-opacity="0.1" stroke="' + (p[k] ? '#DC2626' : '#2E8B80') + '" stroke-width="' + (p[k] ? 2 : 1.5) + '"/>'; });
    h += '<text x="74" y="58" text-anchor="end" font-size="13" fill="' + COL[0] + '" font-family="Georgia,serif" font-style="italic">règle 1</text><text x="326" y="58" font-size="13" fill="' + COL[1] + '" font-family="Georgia,serif" font-style="italic">règle 2</text><text x="200" y="324" text-anchor="middle" font-size="13" fill="' + COL[2] + '" font-family="Georgia,serif" font-style="italic">règle 3</text>';
    h += '<defs><filter id="vn-om" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#0F172A" flood-opacity="0.28"/></filter></defs>';
    for (pos = 1; pos <= 7; pos++) {
      var c = REG[pos], donnee = [3, 5, 6, 7].indexOf(pos) >= 0, v = y[pos - 1];
      h += '<g data-p="' + pos + '" style="cursor:pointer"><circle cx="' + c[0] + '" cy="' + c[1] + '" r="24" fill="#fff" fill-opacity="0.01"/>';
      if (syn === pos) { h += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="27" fill="none" stroke="#970E53" stroke-width="1.6" stroke-dasharray="5 3.5"/>'; }
      h += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="17" fill="' + (v ? '#0F2A44' : '#FFFFFF') + '" stroke="' + (donnee ? '#2F6DB5' : '#D98E1F') + '" stroke-width="2" filter="url(#vn-om)"/>';
      if (e[pos - 1]) { h += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="22.5" fill="none" stroke="#DC2626" stroke-width="1.8"/>'; }
      h += '<text x="' + c[0] + '" y="' + (c[1] + 5.4) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + (v ? '#FFFFFF' : '#475569') + '" font-family="system-ui,Arial,Helvetica,sans-serif" pointer-events="none">' + pos + '</text></g>';
    }
    h += '</g>';
    if (large) {
      var lx = 18, yy = 52;
      for (j = 0; j < 3; j++) {
        var cov = [], nb2 = 0;
        for (pos = 1; pos <= 7; pos++) { if (pos & (1 << j)) { cov.push(pos); nb2 += y[pos - 1]; } }
        h += '<circle cx="' + (lx + 8) + '" cy="' + (yy - 5) + '" r="8" fill="' + COL[j] + '" fill-opacity="0.25" stroke="' + (p[j] ? '#DC2626' : '#006C65') + '" stroke-width="1.6"/>';
        h += '<text x="' + (lx + 24) + '" y="' + yy + '" font-size="14" fill="' + COL[j] + '" font-family="Georgia,serif" font-style="italic">règle ' + (j + 1) + '</text>';
        h += '<text x="' + (lx + 24) + '" y="' + (yy + 19) + '" font-size="12.5" fill="#475569">positions ' + cov.join(', ') + '</text>';
        h += '<text x="' + (lx + 24) + '" y="' + (yy + 37) + '" font-size="12.5" fill="' + (p[j] ? '#DC2626' : '#006C65') + '" font-weight="bold">' + nb2 + ' case' + (nb2 > 1 ? 's' : '') + ' foncée' + (nb2 > 1 ? 's' : '') + ' : ' + (p[j] ? 'impair, règle fausse' : 'pair, règle vraie') + '</text>';
        yy += 78;
      }
      h += '<text x="' + (lx) + '" y="' + (yy + 4) + '" font-size="12.5" fill="#334155">syndrome (règle 3, 2, 1 en binaire) : <tspan font-weight="bold">' + p[2] + p[1] + p[0] + '</tspan> = ' + syn + '</text>';
    }
    svg.innerHTML = h;
    function rangee(titre, w, err, clic) {
      var r = '<div style="font-size:0.9em;color:#334155;margin:0.5em 0 0.2em"><b>' + titre + '</b></div><div style="display:flex;justify-content:center;gap:4px">';
      w.forEach(function (b, i) {
        var don = [2, 4, 5, 6].indexOf(i) >= 0;
        r += '<div style="text-align:center"' + (clic ? ' data-q="' + (i + 1) + '"' : '') + '><div style="font-size:0.7em;color:#64748B;line-height:1.3">' + (i + 1) + '</div><div style="width:2em;height:2em;line-height:calc(2em - 4px);box-sizing:border-box;border-radius:6px;border:2px solid ' + (don ? '#2F6DB5' : '#D98E1F') + ';font-weight:bold;font-family:system-ui,Arial,sans-serif' + (clic ? ';cursor:pointer' : '') + ';background:' + (b ? '#0F2A44' : '#fff') + ';color:' + (b ? '#fff' : '#475569') + (err && err[i] ? ';box-shadow:0 0 0 2px #fff,0 0 0 4px #DC2626' : '') + '">' + b + '</div></div>';
      });
      return r + '</div>';
    }
    var recu = e.some(function (v) { return v; });
    document.getElementById('vn-mots').innerHTML = '<div style="text-align:center;padding:2px 0 10px">' + rangee('Mot envoyé', x, null, false) + rangee('Mot reçu (cliquer sur un bit pour le changer' + (recu ? ' ; bits inversés cerclés en rouge' : '') + ')', y, e, true) + '</div>';
    var nb = e.reduce(function (a, b) { return a + b; }, 0), msg;
    for (j = 0; j < 3; j++) { if (p[j]) { faux.push(NOM[j]); } }
    if (!faux.length) { msg = nb ? '<b style="color:#DC2626">Les trois cercles sont justes malgré ' + nb + ' erreurs</b>&nbsp;: le mot reçu est un autre mot valide, l\'erreur est invisible.' : 'Les trois règles sont vraies&nbsp;: ce mot est un mot du code. Changer une donnée recalcule les trois bits de redondance, pour que chaque cercle contienne un nombre pair de cases foncées.'; }
    else { msg = 'Cercle' + (faux.length > 1 ? 's' : '') + ' faux&nbsp;: <b style="color:#DC2626">' + faux.join(' et ') + '</b>. ' + (faux.length === 1 ? 'La seule case située dans ce cercle et dans aucun autre est la position ' + syn + '' : (faux.length === 2 ? 'La seule case située dans ces deux cercles et dans aucun autre est la position ' + syn : 'La case commune aux trois cercles est la position 7')) + ' (cercle en pointillés)&nbsp;: c\'est là que le bit a été inversé' + (nb > 1 ? ' — mais il y a ' + nb + ' erreurs, et cette case n\'est pas la bonne.' : '.'); }
    val.innerHTML = msg;
    document.getElementById('vn-c').className = mode === 'c' ? 'on' : ''; document.getElementById('vn-p').className = mode === 'p' ? 'on' : '';
  }
  document.getElementById('vn-mots').addEventListener('click', function (ev) {
    var t = ev.target; while (t && t !== this && !(t.getAttribute && t.getAttribute('data-q'))) { t = t.parentNode; }
    if (!t || t === this) { return; }
    e[+t.getAttribute('data-q') - 1] ^= 1; mode = 'p'; dessiner();
  });
  svg.addEventListener('click', function (ev) {
    var t = ev.target; while (t && t !== svg && !(t.getAttribute && t.getAttribute('data-p'))) { t = t.parentNode; }
    if (!t || t === svg) { return; }
    var pos = +t.getAttribute('data-p'), di = [3, 5, 6, 7].indexOf(pos);
    if (mode === 'c' && di >= 0) { m[di] ^= 1; } else if (mode === 'p') { e[pos - 1] ^= 1; } else if (mode === 'c') { return; }
    dessiner();
  });
  function syndrome() { var x = mot(), y = x.map(function (v, i) { return v ^ e[i]; }), p = [0, 0, 0], pos, j; for (pos = 1; pos <= 7; pos++) { for (j = 0; j < 3; j++) { if (pos & (1 << j)) { p[j] ^= y[pos - 1]; } } } return p[0] + 2 * p[1] + 4 * p[2]; }
  document.getElementById('vn-c').addEventListener('click', function () { mode = 'c'; dessiner(); });
  document.getElementById('vn-p').addEventListener('click', function () { mode = 'p'; if (!e.some(function (v) { return v; })) { e[5] = 1; } dessiner(); });
  document.getElementById('vn-k').addEventListener('click', function () { var s = syndrome(); if (s) { e[s - 1] ^= 1; } dessiner(); });
  document.getElementById('vn-e').addEventListener('click', function () { e = [0, 0, 0, 0, 0, 0, 0]; dessiner(); });
  dessiner();
})();
</script>

<p>Où mettre les bits de redondance&nbsp;? Une case qui n'appartient qu'à un seul cercle permet de régler la parité de ce cercle sans toucher aux deux autres. Il y en a exactement trois&nbsp;: les positions $1$, $2$ et $4$, c'est-à-dire les puissances de $2$. Ce sont les bits de redondance&nbsp;; les quatre autres positions, $3$, $5$, $6$ et $7$, portent les données. Pour coder, on place les données, puis on règle chaque cercle&nbsp;: $x_1 = x_3 + x_5 + x_7$, $x_2 = x_3 + x_6 + x_7$ et $x_4 = x_5 + x_6 + x_7$.</p>

<p>Ces formules sont linéaires&nbsp;: le mot de code est une combinaison de quatre mots, ceux que l'on obtient en mettant à $1$ une seule des données. Ces quatre mots sont les colonnes de la matrice génératrice $G$&nbsp;; la colonne de la position $3$, par exemple, est le mot $(1,1,1,0,0,0,0)$&nbsp;: la donnée seule, et les trois cases de redondance qu'elle déclenche.</p>

<div class="fig la">
<div class="fig-titre">Coder avec la matrice génératrice de Hamming</div>
<div id="w1-zone"></div>
<p class="fig-ctl"><button type="button" id="w1-h">Message au hasard</button><button type="button" id="w1-z">Message nul</button></p>
<p class="fig-val" id="w1-val"></p>
<p class="fig-val note">Cliquer sur les cases du message.<br><span class="c c-d u mini"></span> données &nbsp; <span class="c c-p u mini"></span> redondance.<br>Les colonnes de <i>G</i> choisies par le message s'additionnent&nbsp;: une case foncée qui se superpose à une autre case foncée s'éteint (1 + 1 = 0).</p>
</div>
<script>
(function () {
  var zone = document.getElementById('w1-zone'), val = document.getElementById('w1-val');
  var G = [[1, 1, 0, 1], [1, 0, 1, 1], [1, 0, 0, 0], [0, 1, 1, 1], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], T = ['p', 'p', 'd', 'p', 'd', 'd', 'd'], NOM = ['p₁', 'p₂', 'd₁', 'p₃', 'd₂', 'd₃', 'd₄'], m = [1, 0, 1, 1];
  function c(v, t, k, d, x) { return '<span class="c c-' + t + (v ? ' u' : '') + (k ? ' clic' : '') + (x ? ' ' + x : '') + '"' + (k ? ' data-i="' + d + '"' : '') + '></span>'; }
  function dessiner() {
    var x = [], i, j, h, actifs = [];
    for (i = 0; i < 7; i++) { var s = 0; for (j = 0; j < 4; j++) { s ^= G[i][j] & m[j]; } x.push(s); }
    for (j = 0; j < 4; j++) { if (m[j]) { actifs.push('g<sub>' + (j + 1) + '</sub>'); } }
    h = '<div class="la-eq"><div><div class="la-ent">' + [1, 2, 3, 4].map(function (j) { return '<span class="la-colh' + (m[j - 1] ? ' on' : '') + '">g<sub>' + j + '</sub></span>'; }).join('') + '</div><div class="la-g4">';
    for (i = 0; i < 7; i++) { for (j = 0; j < 4; j++) { h += c(G[i][j], T[i], 0, 0, m[j] ? '' : 'dim'); } }
    h += '</div></div><span class="la-op">×</span><div class="la-col">';
    for (j = 0; j < 4; j++) { h += c(m[j], 'd', 1, j); }
    h += '</div><span class="la-op">=</span><div class="la-col7">';
    for (i = 0; i < 7; i++) { h += '<div class="la-lg">' + c(x[i], T[i]) + '<span class="la-nom">' + NOM[i] + '</span></div>'; }
    h += '</div></div>';
    zone.innerHTML = h;
    var w = x.reduce(function (s, v) { return s + v; }, 0);
    val.innerHTML = 'x = ' + (actifs.length ? actifs.join(' + ') : '0 (aucune colonne)') + ' &nbsp;·&nbsp; poids du mot de code : ' + w + '<br>16 messages possibles ↔ 16 mots de code parmi les 128 mots de 7 bits';
  }
  zone.addEventListener('click', function (e) { var t = e.target; if (!t.getAttribute || t.getAttribute('data-i') === null) { return; } var j = parseInt(t.getAttribute('data-i'), 10); m[j] ^= 1; dessiner(); });
  document.getElementById('w1-h').addEventListener('click', function () { m = m.map(function () { return Math.random() < 0.5 ? 1 : 0; }); dessiner(); });
  document.getElementById('w1-z').addEventListener('click', function () { m = [0, 0, 0, 0]; dessiner(); });
  dessiner();
})();
</script>

Comme $G$ envoie $2^4 = 16$ messages sur $16$ mots de code distincts parmi les $2^7 = 128$ mots de longueur $7$, le code n'occupe qu'une petite partie de l'espace&nbsp;: c'est ce vide entre les mots valides qui permet de détecter qu'un mot reçu n'en est pas un. Les trois bits de redondance sont le prix de cette protection.

<p>Les sept colonnes de $H$ sont aussi les sept points du plan de Fano, étudié dans la page <a href="../../geometrie/projective/#un-plan-à-sept-points-le-plan-de-fano">Géométrie projective</a>.</p>

### Décoder pas à pas

<p>Voici le trajet complet d'un message, comme dans le schéma d'ouverture de la section&nbsp;: le codage place les données et règle les trois cercles, le canal inverse un bit, et le receveur teste les trois règles sur le mot reçu. Les résultats des tests, lus comme un nombre binaire, donnent la position à corriger.</p>

<div class="fig la">
<div class="fig-titre">Coder, perturber, décoder : un message pas à pas</div>
<div id="ds-zone"></div>
<p class="fig-ctl"><button type="button" id="ds-pr">Étape précédente</button><button type="button" id="ds-su">Étape suivante</button><button type="button" id="ds-z">Recommencer</button><button type="button" id="ds-m">Autre message</button></p>
<p class="fig-ctl gj-row"><span class="gj-lab">Erreurs du canal</span><span id="ds-err" class="gj-pills"></span></p>
<p class="fig-val" id="ds-val"></p>
<p class="fig-val note">À l'étape 0, cliquer sur les données pour changer le message. Cases bleues&nbsp;: données&nbsp;; cases orange&nbsp;: redondance&nbsp;; case foncée&nbsp;: 1&nbsp;; cadre rouge&nbsp;: bit inversé par le canal. Les boutons du bas choisissent les positions inversées (aucune, une, deux…).</p>
</div>
<script>
(function () {
  var zone = document.getElementById('ds-zone'), val = document.getElementById('ds-val'), pills = document.getElementById('ds-err');
  var m = [1, 0, 1, 1], e = [0, 0, 0, 0, 0, 1, 0], st = 0, LAST = 12;
  var COV = [[0, 2, 4, 6], [1, 2, 5, 6], [3, 4, 5, 6]], POS = ['1', '2', '3', '4', '5', '6', '7'], T = ['p', 'p', 'd', 'p', 'd', 'd', 'd'];
  function mot(mm) { var x = [0, 0, 0, 0, 0, 0, 0]; x[2] = mm[0]; x[4] = mm[1]; x[5] = mm[2]; x[6] = mm[3]; x[0] = x[2] ^ x[4] ^ x[6]; x[1] = x[2] ^ x[5] ^ x[6]; x[3] = x[4] ^ x[5] ^ x[6]; return x; }
  function nums(arr) { return arr.map(function (i) { return i + 1; }).join(', '); }
  function cel(v, t, x, k, i, lab) { return '<div class="ws-c"><span class="c c-' + t + (v ? ' u' : '') + (x ? ' ' + x : '') + (k ? ' clic' : '') + '"' + (k ? ' data-k="' + k + '" data-i="' + i + '"' : '') + '></span><small>' + (lab === undefined ? '' : lab) + '</small></div>'; }
  function bandeau(titre, cells) { return '<div class="la-bloc"><div class="la-titre">' + titre + '</div><div class="ws-strip">' + cells + '</div></div>'; }
  function dessiner() {
    var x = mot(m), y = x.map(function (v, i) { return v ^ e[i]; }), s = COV.map(function (c) { return c.reduce(function (a, i) { return a ^ y[i]; }, 0); }), pos = s[0] + 2 * s[1] + 4 * s[2];
    var z = y.slice(); if (pos > 0) { z[pos - 1] ^= 1; }
    var md = [z[2], z[4], z[5], z[6]], ok = md.join('') === m.join(''), nb = e.reduce(function (a, b) { return a + b; }, 0), h = '', txt = '', i, j;
    function msg() { return bandeau('Message à envoyer', m.map(function (v, k) { return cel(v, 'd', '', st === 0 ? 'm' : '', k, ''); }).join('')); }
    function cnt(c, arr) { return c.filter(function (i) { return arr[i]; }).length; }
    if (st === 0) { h += msg(); txt = 'On veut envoyer ces quatre bits. Le canal peut en inverser, et le receveur ne connaît pas le message&nbsp;: il faut ajouter de la redondance.'; }
    if (st >= 1 && st <= 5) {
      var cells = '', k, calc = st === 1 ? [] : (st === 2 ? [0] : (st === 3 ? [0, 1] : [0, 1, 2]));
      for (k = 0; k < 7; k++) {
        var estChk = T[k] === 'p', chkIdx = [0, 1, 3].indexOf(k), fait = estChk && calc.indexOf(chkIdx) >= 0, cur = (st >= 2 && st <= 4 && COV[st - 2].indexOf(k) >= 0);
        if (estChk && !fait) { cells += cel(0, 'p', 'q' + (cur ? ' pv' : ''), '', 0, POS[k]); } else { cells += cel(x[k], T[k], cur ? 'pv' : (st >= 2 && st <= 4 ? 'dim' : ''), '', 0, POS[k]); }
      }
      h += bandeau(st === 5 ? 'Mot envoyé' : 'Mot à envoyer (positions 1 à 7)', cells);
      if (st === 1) { txt = 'On range les quatre bits aux positions <b>3, 5, 6, 7</b>. Les positions <b>1, 2, 4</b> (les puissances de 2) sont réservées à la redondance, pour l\'instant vides (cases pointillées).'; }
      if (st >= 2 && st <= 4) {
        var q = st - 2, cov = COV[q], chk = [0, 1, 3][q], rest = cov.filter(function (i) { return i !== chk; }), c = cnt(rest, x);
        txt = '<b>Règle ' + (q + 1) + '</b>&nbsp;: le nombre de cases foncées aux positions ' + nums(cov) + ' doit être <b>pair</b>. Parmi les positions ' + nums(rest) + ', il y en a ' + c + '&nbsp;; la position ' + (chk + 1) + ' reçoit donc ' + (x[chk] ? 'une case <b>foncée</b>' : 'une case <b>claire</b>') + ' pour que le total soit pair.';
      }
      if (st === 5) { txt = 'Les trois règles sont vraies. Les 16 mots qui vérifient ces trois règles forment le <b>code de Hamming</b>&nbsp;; on vient de fabriquer celui qui porte le message.'; }
    }
    if (st >= 6) {
      var cy = '', cur2 = (st >= 7 && st <= 9) ? COV[st - 7] : null;
      for (i = 0; i < 7; i++) {
        var xtra = (e[i] ? 'err ' : '') + (cur2 ? (cur2.indexOf(i) >= 0 ? 'pv' : 'dim') : '') + ((st === 10 && pos === i + 1) ? 'pv' : '') + ((st === 11 && pos === i + 1) ? 'corr' : '');
        var v = st >= 11 ? z[i] : y[i];
        cy += cel(v, T[i], xtra, '', 0, POS[i]);
      }
      h += bandeau(st === 6 ? 'Mot reçu (le canal a inversé les bits cerclés de rouge)' : (st >= 11 ? 'Mot corrigé' : 'Mot reçu'), cy);
      if (st >= 7 && st <= 10) {
        var sc = '';
        for (j = 0; j < 3; j++) { sc += cel(st >= 7 + j + 0 && j <= st - 7 ? s[j] : 0, 's', j <= st - 7 ? '' : 'q', '', 0, String(j + 1)); }
        h += bandeau('Résultat des règles 1, 2, 3 (case foncée&nbsp;: la règle est <b>fausse</b>)', sc);
      }
    }
    if (st === 6) { txt = nb ? 'Le canal inverse ' + (nb > 1 ? 'les bits ' : 'le bit ') + nums(e.map(function (v, k) { return v ? k : -1; }).filter(function (k) { return k >= 0; })) + '. Le receveur ne le sait pas&nbsp;: il voit seulement un mot de sept bits.' : 'Cette fois, le canal ne se trompe pas.'; }
    if (st >= 7 && st <= 9) {
      var q2 = st - 7, c2 = cnt(COV[q2], y);
      txt = '<b>Le receveur teste la règle ' + (q2 + 1) + '</b> sur le mot reçu&nbsp;: positions ' + nums(COV[q2]) + ', ' + c2 + ' case' + (c2 > 1 ? 's' : '') + ' foncée' + (c2 > 1 ? 's' : '') + '. Ce nombre est ' + (c2 % 2 ? '<b style="color:#DC2626">impair</b>&nbsp;: la règle est fausse.' : '<b style="color:#006C65">pair</b>&nbsp;: la règle est vraie.');
    }
    if (st === 10) {
      txt = 'Les trois résultats (règle 3, règle 2, règle 1, cases foncées = 1) forment un nombre en binaire&nbsp;: <b>' + s[2] + s[1] + s[0] + '</b>, soit <b>' + pos + '</b>. ' + (pos ? 'Le syndrome est le numéro de la position où se trouve l\'erreur&nbsp;: le bit cerclé en rose est celui à corriger.' : 'Il est nul&nbsp;: toutes les règles sont vraies, le receveur ne corrige rien.');
    }
    if (st === 11) { txt = pos ? 'On inverse le bit ' + pos + '.' + (nb === 1 ? ' Le mot corrigé est exactement le mot envoyé.' : ' Le mot corrigé n\'est pas le mot envoyé&nbsp;: avec ' + nb + ' erreurs, le syndrome désigne une position où il n\'y avait pas d\'erreur.') : 'Rien à corriger.' + (nb ? ' Le canal a pourtant inversé ' + nb + ' bits&nbsp;: le mot reçu est un autre mot valide, et l\'erreur reste invisible.' : ''); }
    if (st === 12) {
      var cz = '';
      for (i = 0; i < 7; i++) { cz += cel(z[i], T[i], T[i] === 'd' ? 'pv' : 'dim', '', 0, POS[i]); }
      h += bandeau('Mot corrigé&nbsp;: on lit les données aux positions 3, 5, 6, 7', cz);
      h += bandeau('Message retrouvé', md.map(function (v) { return cel(v, 'd'); }).join('')) + bandeau('Message envoyé', m.map(function (v) { return cel(v, 'd'); }).join(''));
      txt = ok ? '<b style="color:#006C65">Le message est retrouvé.</b>' : '<b style="color:#DC2626">Le message décodé est faux.</b> Avec deux erreurs ou plus, le code ne peut plus tout corriger&nbsp;: il livre un autre mot valide.';
    }
    zone.innerHTML = '<div class="ws-wrap">' + h + '</div>';
    val.innerHTML = '<b>Étape ' + st + ' / ' + LAST + '</b><br>' + txt;
    document.getElementById('ds-pr').disabled = st === 0; document.getElementById('ds-su').disabled = st === LAST;
    var p = '', k2;
    for (k2 = 0; k2 < 7; k2++) { p += '<button type="button" class="gj-pill" data-k="' + k2 + '" style="' + (e[k2] ? 'background:#DC2626;border-color:#DC2626;color:#fff' : 'color:#B91C1C;border-color:#F1B7B7') + '">' + (k2 + 1) + '</button>'; }
    pills.innerHTML = p;
  }
  zone.addEventListener('click', function (ev) { var t = ev.target; if (!t.getAttribute || t.getAttribute('data-k') !== 'm') { return; } m[+t.getAttribute('data-i')] ^= 1; dessiner(); });
  pills.addEventListener('click', function (ev) { var t = ev.target; if (!t.getAttribute || t.getAttribute('data-k') === null) { return; } e[+t.getAttribute('data-k')] ^= 1; dessiner(); });
  document.getElementById('ds-su').addEventListener('click', function () { if (st < LAST) { st++; dessiner(); } });
  document.getElementById('ds-pr').addEventListener('click', function () { if (st > 0) { st--; dessiner(); } });
  document.getElementById('ds-z').addEventListener('click', function () { st = 0; dessiner(); });
  document.getElementById('ds-m').addEventListener('click', function () { m = m.map(function () { return Math.random() < 0.5 ? 1 : 0; }); st = 0; dessiner(); });
  dessiner();
})();
</script>

<p>La figure montre aussi la limite du procédé. Avec une erreur, la correction réussit toujours. Avec deux erreurs, le syndrome désigne une troisième position, que le décodeur inverse à tort&nbsp;: il livre un autre mot de code, et le message décodé est faux. Avec trois erreurs ou plus, tout est possible. Savoir jusqu'où le code protège est l'objet de la section sur la distance minimale.</p>

### Le syndrome, un élément du quotient

<p>Le receveur ne voit que $y$. Il ne sait ni quel mot $x$ a été envoyé, ni quelle erreur $e$ s'est produite&nbsp;: il sait seulement que $y = x + e$. Le syndrome $Hy = He$ est ce que l'on peut tirer de $y$ sans dépendre du mot envoyé. Pour voir ce qu'il range, calculons les syndromes de <i>tous</i> les mots d'un petit code.</p>

<p>Prenons le code de répétition de longueur $3$, avec $H = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$. Les huit mots de $\mathbb{F}_2^3$ ont pour syndromes&nbsp;:</p>

<table class="tbl">
<tr><th>mot $y$</th><td>$000$</td><td>$111$</td><td>$100$</td><td>$011$</td><td>$010$</td><td>$101$</td><td>$001$</td><td>$110$</td></tr>
<tr><th>syndrome $Hy$</th><td>$00$</td><td>$00$</td><td>$10$</td><td>$10$</td><td>$11$</td><td>$11$</td><td>$01$</td><td>$01$</td></tr>
</table>

<div class="schema"><svg viewBox="0 0 700 262" role="img" aria-label="Les huit mots de trois bits, sommets d'un cube, rangés par syndrome : quatre grandes diagonales"><line x1="50" y1="238" x2="185" y2="238" stroke="#CBD5E1" stroke-width="1.3" /><line x1="50" y1="238" x2="50" y2="113" stroke="#CBD5E1" stroke-width="1.3" /><line x1="50" y1="238" x2="138" y2="204" stroke="#CBD5E1" stroke-width="1.3" /><line x1="138" y1="204" x2="273" y2="204" stroke="#CBD5E1" stroke-width="1.3" /><line x1="138" y1="204" x2="138" y2="79" stroke="#CBD5E1" stroke-width="1.3" /><line x1="50" y1="113" x2="185" y2="113" stroke="#CBD5E1" stroke-width="1.3" /><line x1="50" y1="113" x2="138" y2="79" stroke="#CBD5E1" stroke-width="1.3" /><line x1="138" y1="79" x2="273" y2="79" stroke="#CBD5E1" stroke-width="1.3" /><line x1="185" y1="238" x2="185" y2="113" stroke="#CBD5E1" stroke-width="1.3" /><line x1="185" y1="238" x2="273" y2="204" stroke="#CBD5E1" stroke-width="1.3" /><line x1="273" y1="204" x2="273" y2="79" stroke="#CBD5E1" stroke-width="1.3" /><line x1="185" y1="113" x2="273" y2="79" stroke="#CBD5E1" stroke-width="1.3" /><line x1="50" y1="238" x2="273" y2="79" stroke="#2E8B80" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/><line x1="185" y1="238" x2="138" y2="79" stroke="#2F6DB5" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/><line x1="50" y1="113" x2="273" y2="204" stroke="#D98E1F" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/><line x1="138" y1="204" x2="185" y2="113" stroke="#B5457F" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/><rect x="29" y="227" width="42" height="22" rx="7" fill="#DDF0EC" stroke="#1E293B" stroke-width="2.4"/><text x="50" y="243" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="bold" >000</text><rect x="252" y="68" width="42" height="22" rx="7" fill="#DDF0EC" stroke="#2E8B80" stroke-width="1.6"/><text x="273" y="84" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="bold" >111</text><rect x="164" y="227" width="42" height="22" rx="7" fill="#DCE8F4" stroke="#1E293B" stroke-width="2.4"/><text x="185" y="243" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="bold" >100</text><rect x="117" y="68" width="42" height="22" rx="7" fill="#DCE8F4" stroke="#2F6DB5" stroke-width="1.6"/><text x="138" y="84" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="bold" >011</text><rect x="29" y="102" width="42" height="22" rx="7" fill="#FBE9CB" stroke="#1E293B" stroke-width="2.4"/><text x="50" y="118" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="bold" >010</text><rect x="252" y="193" width="42" height="22" rx="7" fill="#FBE9CB" stroke="#D98E1F" stroke-width="1.6"/><text x="273" y="209" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="bold" >101</text><rect x="117" y="193" width="42" height="22" rx="7" fill="#F6DCE8" stroke="#1E293B" stroke-width="2.4"/><text x="138" y="209" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="bold" >001</text><rect x="164" y="102" width="42" height="22" rx="7" fill="#F6DCE8" stroke="#B5457F" stroke-width="1.6"/><text x="185" y="118" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="bold" >110</text><text x="372" y="36" font-size="14" fill="#334155" text-anchor="start" font-weight="bold" >mots de même syndrome (même couleur)</text><rect x="372" y="56" width="22" height="22" rx="6" fill="#DDF0EC" stroke="#2E8B80" stroke-width="1.6"/><text x="406" y="73" font-size="14" fill="#1E293B" text-anchor="start" font-weight="bold" >syndrome 00</text><text x="502" y="73" font-size="14" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">000, 111</tspan></text><text x="607" y="73" font-size="13" fill="#64748B" text-anchor="start" >le code C</text><rect x="372" y="94" width="22" height="22" rx="6" fill="#DCE8F4" stroke="#2F6DB5" stroke-width="1.6"/><text x="406" y="111" font-size="14" fill="#1E293B" text-anchor="start" font-weight="bold" >syndrome 10</text><text x="502" y="111" font-size="14" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">100, 011</tspan></text><rect x="372" y="132" width="22" height="22" rx="6" fill="#FBE9CB" stroke="#D98E1F" stroke-width="1.6"/><text x="406" y="149" font-size="14" fill="#1E293B" text-anchor="start" font-weight="bold" >syndrome 11</text><text x="502" y="149" font-size="14" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">010, 101</tspan></text><rect x="372" y="170" width="22" height="22" rx="6" fill="#F6DCE8" stroke="#B5457F" stroke-width="1.6"/><text x="406" y="187" font-size="14" fill="#1E293B" text-anchor="start" font-weight="bold" >syndrome 01</text><text x="502" y="187" font-size="14" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">001, 110</tspan></text><rect x="372" y="218" width="42" height="22" rx="7" fill="#fff" stroke="#1E293B" stroke-width="2.4"/><text x="428" y="235" font-size="13" fill="#64748B" text-anchor="start" >chef de classe : le mot de plus petit poids</text></svg><p class="schema-cap">Les $8$ mots de $\mathbb{F}_2^3$ sont les sommets d'un cube. Les mots de même syndrome sont les deux extrémités d'une grande diagonale, c'est-à-dire deux mots qui diffèrent par $111$, le mot non nul du code.</p></div>

<p>Huit mots, quatre syndromes, et chaque syndrome est partagé par exactement deux mots&nbsp;: deux mots qui diffèrent par $111$, le mot non nul du code. Les mots se rangent en quatre paquets, les grandes diagonales du cube, et le syndrome est l'étiquette du paquet. Cette idée se formule ainsi.</p>

<div class="bloc bloc-def">
<div class="bloc-titre">Classe modulo un code, espace quotient</div>
<p>La <b>classe</b> d'un mot $y$ modulo $C$ est l'ensemble $y + C = \{y + x \;:\; x \in C\}$ des mots obtenus en ajoutant à $y$ un mot du code&nbsp;: c'est le code «&nbsp;déplacé&nbsp;» au point $y$. On la note $\overline{y}$. L'ensemble des classes est l'<b>espace quotient</b> $\mathbb{F}_2^n / C$.</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Le syndrome étiquette les classes</div>
<p>Deux mots $y$ et $y'$ ont le même syndrome si et seulement s'ils sont dans la même classe, c'est-à-dire si $y + y' \in C$. Il y a $2^{n-k}$ classes, de $2^k$ mots chacune, et $H$ induit un isomorphisme
$$\mathbb{F}_2^n / C \;\longrightarrow\; \mathbb{F}_2^{\,n-k}, \qquad \overline{y} \longmapsto Hy.$$</p>
</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>
<p>$Hy = Hy'$ équivaut à $H(y + y') = 0$, c'est-à-dire $y + y' \in \ker H = C$, c'est-à-dire $y' \in y + C$. Le syndrome est donc constant sur chaque classe et prend des valeurs différentes sur deux classes différentes&nbsp;: l'application $\overline{y} \mapsto Hy$ est bien définie et injective, et elle est linéaire comme $H$. Chaque classe est un translaté de $C$, donc a $2^k$ éléments&nbsp;; les classes partitionnent les $2^n$ mots, il y en a donc $2^{n-k}$, autant que de syndromes possibles. Une injection entre deux ensembles de même cardinal est une bijection&nbsp;: tout syndrome est atteint. $\square$</p>
</div>

<div class="schema"><svg viewBox="0 0 700 300" role="img" aria-label="La matrice H envoie chaque classe de 16 mots sur un seul syndrome"><defs><marker id="fb0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><rect x="30" y="52" width="270" height="22" rx="6" fill="#DDF0EC" stroke="#2E8B80" stroke-width="2"/><circle cx="44" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="60.3" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="76.6" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="92.9" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="109.2" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="125.5" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="141.8" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="158.1" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="174.4" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="190.7" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="207" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="223.3" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="239.6" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="255.9" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="272.2" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><circle cx="288.5" cy="63" r="3.2" fill="#2E8B80" stroke="#DDF0EC" stroke-width="0.6"/><line x1="306" y1="63" x2="500" y2="63" stroke="#2E8B80" stroke-width="1.4" marker-end="url(#fb0)" /><circle cx="522" cy="63" r="9" fill="#DDF0EC" stroke="#2E8B80" stroke-width="1.8"/><text x="542" y="68" font-size="14" fill="#1E293B" text-anchor="start" font-weight="bold" >000</text><rect x="30" y="79" width="270" height="22" rx="6" fill="#DCE8F4" stroke="#2F6DB5" stroke-width="1.2"/><circle cx="44" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="60.3" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="76.6" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="92.9" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="109.2" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="125.5" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="141.8" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="158.1" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="174.4" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="190.7" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="207" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="223.3" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="239.6" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="255.9" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="272.2" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><circle cx="288.5" cy="90" r="3.2" fill="#2F6DB5" stroke="#DCE8F4" stroke-width="0.6"/><line x1="306" y1="90" x2="500" y2="90" stroke="#2F6DB5" stroke-width="1.4" marker-end="url(#fb0)" /><circle cx="522" cy="90" r="9" fill="#DCE8F4" stroke="#2F6DB5" stroke-width="1.8"/><text x="542" y="95" font-size="14" fill="#1E293B" text-anchor="start" >001</text><rect x="30" y="106" width="270" height="22" rx="6" fill="#FBE9CB" stroke="#D98E1F" stroke-width="1.2"/><circle cx="44" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="60.3" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="76.6" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="92.9" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="109.2" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="125.5" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="141.8" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="158.1" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="174.4" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="190.7" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="207" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="223.3" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="239.6" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="255.9" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="272.2" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><circle cx="288.5" cy="117" r="3.2" fill="#D98E1F" stroke="#FBE9CB" stroke-width="0.6"/><line x1="306" y1="117" x2="500" y2="117" stroke="#D98E1F" stroke-width="1.4" marker-end="url(#fb0)" /><circle cx="522" cy="117" r="9" fill="#FBE9CB" stroke="#D98E1F" stroke-width="1.8"/><text x="542" y="122" font-size="14" fill="#1E293B" text-anchor="start" >010</text><rect x="30" y="133" width="270" height="22" rx="6" fill="#F6DCE8" stroke="#B5457F" stroke-width="1.2"/><circle cx="44" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="60.3" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="76.6" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="92.9" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="109.2" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="125.5" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="141.8" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="158.1" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="174.4" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="190.7" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="207" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="223.3" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="239.6" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="255.9" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="272.2" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><circle cx="288.5" cy="144" r="3.2" fill="#B5457F" stroke="#F6DCE8" stroke-width="0.6"/><line x1="306" y1="144" x2="500" y2="144" stroke="#B5457F" stroke-width="1.4" marker-end="url(#fb0)" /><circle cx="522" cy="144" r="9" fill="#F6DCE8" stroke="#B5457F" stroke-width="1.8"/><text x="542" y="149" font-size="14" fill="#1E293B" text-anchor="start" >011</text><rect x="30" y="160" width="270" height="22" rx="6" fill="#E7E0F5" stroke="#7C5CBF" stroke-width="1.2"/><circle cx="44" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="60.3" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="76.6" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="92.9" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="109.2" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="125.5" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="141.8" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="158.1" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="174.4" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="190.7" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="207" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="223.3" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="239.6" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="255.9" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="272.2" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><circle cx="288.5" cy="171" r="3.2" fill="#7C5CBF" stroke="#E7E0F5" stroke-width="0.6"/><line x1="306" y1="171" x2="500" y2="171" stroke="#7C5CBF" stroke-width="1.4" marker-end="url(#fb0)" /><circle cx="522" cy="171" r="9" fill="#E7E0F5" stroke="#7C5CBF" stroke-width="1.8"/><text x="542" y="176" font-size="14" fill="#1E293B" text-anchor="start" >100</text><rect x="30" y="187" width="270" height="22" rx="6" fill="#E1F0D5" stroke="#6BA04A" stroke-width="1.2"/><circle cx="44" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="60.3" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="76.6" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="92.9" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="109.2" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="125.5" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="141.8" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="158.1" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="174.4" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="190.7" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="207" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="223.3" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="239.6" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="255.9" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="272.2" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><circle cx="288.5" cy="198" r="3.2" fill="#6BA04A" stroke="#E1F0D5" stroke-width="0.6"/><line x1="306" y1="198" x2="500" y2="198" stroke="#6BA04A" stroke-width="1.4" marker-end="url(#fb0)" /><circle cx="522" cy="198" r="9" fill="#E1F0D5" stroke="#6BA04A" stroke-width="1.8"/><text x="542" y="203" font-size="14" fill="#1E293B" text-anchor="start" >101</text><rect x="30" y="214" width="270" height="22" rx="6" fill="#FCE3D6" stroke="#D6703A" stroke-width="1.2"/><circle cx="44" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="60.3" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="76.6" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="92.9" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="109.2" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="125.5" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="141.8" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="158.1" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="174.4" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="190.7" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="207" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="223.3" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="239.6" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="255.9" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="272.2" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><circle cx="288.5" cy="225" r="3.2" fill="#D6703A" stroke="#FCE3D6" stroke-width="0.6"/><line x1="306" y1="225" x2="500" y2="225" stroke="#D6703A" stroke-width="1.4" marker-end="url(#fb0)" /><circle cx="522" cy="225" r="9" fill="#FCE3D6" stroke="#D6703A" stroke-width="1.8"/><text x="542" y="230" font-size="14" fill="#1E293B" text-anchor="start" >110</text><rect x="30" y="241" width="270" height="22" rx="6" fill="#DCEEF0" stroke="#3A9BAA" stroke-width="1.2"/><circle cx="44" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="60.3" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="76.6" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="92.9" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="109.2" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="125.5" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="141.8" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="158.1" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="174.4" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="190.7" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="207" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="223.3" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="239.6" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="255.9" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="272.2" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><circle cx="288.5" cy="252" r="3.2" fill="#3A9BAA" stroke="#DCEEF0" stroke-width="0.6"/><line x1="306" y1="252" x2="500" y2="252" stroke="#3A9BAA" stroke-width="1.4" marker-end="url(#fb0)" /><circle cx="522" cy="252" r="9" fill="#DCEEF0" stroke="#3A9BAA" stroke-width="1.8"/><text x="542" y="257" font-size="14" fill="#1E293B" text-anchor="start" >111</text><text x="165" y="30" font-size="14" fill="#334155" text-anchor="middle" font-weight="bold" >les 128 mots de 7 bits</text><text x="560" y="30" font-size="14" fill="#334155" text-anchor="middle" font-weight="bold" >les 8 syndromes</text><text x="400" y="46" font-size="17" fill="#64748B" text-anchor="middle" font-weight="bold" font-family="Georgia,serif"><tspan font-style="italic">H</tspan></text><text x="33" y="282" font-size="13" fill="#64748B" text-anchor="start" >chaque bande est une classe de 16 mots, envoyée sur un seul syndrome</text></svg><p class="schema-cap">L'application $y \mapsto Hy$ range les $128$ mots en $8$ bandes, les classes. Tous les mots d'une même bande ont le même syndrome, et deux bandes différentes ont des syndromes différents. La première bande est le noyau de $H$&nbsp;: le code.</p></div>

<p>C'est le mécanisme des restes. Les entiers se rangent en cinq classes $a + 5\mathbb{Z}$ selon leur reste dans la division par $5$&nbsp;; deux entiers ont le même reste exactement quand leur différence est dans $5\mathbb{Z}$, comme deux mots ont le même syndrome exactement quand leur différence est dans $C$. Le syndrome est le «&nbsp;reste&nbsp;» de $y$ dans la division par le code, et $\mathbb{Z}/5\mathbb{Z}$ joue le rôle de $\mathbb{F}_2^n / C$. Pour retrouver une valeur proche de $0$, on choisit dans chaque classe le représentant de plus petite valeur absolue&nbsp;: $-1$ plutôt que $4$. Le décodage fera la même chose.</p>

<div class="schema"><svg viewBox="0 0 700 195" role="img" aria-label="Les entiers de −7 à 7 colorés selon leur reste modulo 5"><text x="350" y="24" font-size="14" fill="#334155" text-anchor="middle" font-weight="bold" >les entiers rangés selon leur reste dans la division par 5</text><rect x="35" y="62" width="38" height="38" rx="7" fill="#F6DCE8" stroke="#B5457F" stroke-width="1.5"/><text x="54" y="87" font-size="15" fill="#1E293B" text-anchor="middle" >−7</text><rect x="77" y="62" width="38" height="38" rx="7" fill="#E7E0F5" stroke="#7C5CBF" stroke-width="1.5"/><text x="96" y="87" font-size="15" fill="#1E293B" text-anchor="middle" >−6</text><rect x="119" y="62" width="38" height="38" rx="7" fill="#DDF0EC" stroke="#2E8B80" stroke-width="1.5"/><text x="138" y="87" font-size="15" fill="#1E293B" text-anchor="middle" >−5</text><rect x="161" y="62" width="38" height="38" rx="7" fill="#DCE8F4" stroke="#2F6DB5" stroke-width="1.5"/><text x="180" y="87" font-size="15" fill="#1E293B" text-anchor="middle" >−4</text><rect x="203" y="62" width="38" height="38" rx="7" fill="#FBE9CB" stroke="#D98E1F" stroke-width="1.5"/><text x="222" y="87" font-size="15" fill="#1E293B" text-anchor="middle" >−3</text><rect x="245" y="62" width="38" height="38" rx="7" fill="#F6DCE8" stroke="#1E293B" stroke-width="2.4"/><text x="264" y="87" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="bold" >−2</text><rect x="287" y="62" width="38" height="38" rx="7" fill="#E7E0F5" stroke="#1E293B" stroke-width="2.4"/><text x="306" y="87" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="bold" >−1</text><rect x="329" y="62" width="38" height="38" rx="7" fill="#DDF0EC" stroke="#1E293B" stroke-width="2.4"/><text x="348" y="87" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="bold" >0</text><rect x="371" y="62" width="38" height="38" rx="7" fill="#DCE8F4" stroke="#1E293B" stroke-width="2.4"/><text x="390" y="87" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="bold" >1</text><rect x="413" y="62" width="38" height="38" rx="7" fill="#FBE9CB" stroke="#1E293B" stroke-width="2.4"/><text x="432" y="87" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="bold" >2</text><rect x="455" y="62" width="38" height="38" rx="7" fill="#F6DCE8" stroke="#B5457F" stroke-width="1.5"/><text x="474" y="87" font-size="15" fill="#1E293B" text-anchor="middle" >3</text><rect x="497" y="62" width="38" height="38" rx="7" fill="#E7E0F5" stroke="#7C5CBF" stroke-width="1.5"/><text x="516" y="87" font-size="15" fill="#1E293B" text-anchor="middle" >4</text><rect x="539" y="62" width="38" height="38" rx="7" fill="#DDF0EC" stroke="#2E8B80" stroke-width="1.5"/><text x="558" y="87" font-size="15" fill="#1E293B" text-anchor="middle" >5</text><rect x="581" y="62" width="38" height="38" rx="7" fill="#DCE8F4" stroke="#2F6DB5" stroke-width="1.5"/><text x="600" y="87" font-size="15" fill="#1E293B" text-anchor="middle" >6</text><rect x="623" y="62" width="38" height="38" rx="7" fill="#FBE9CB" stroke="#D98E1F" stroke-width="1.5"/><text x="642" y="87" font-size="15" fill="#1E293B" text-anchor="middle" >7</text><rect x="55" y="124" width="20" height="20" rx="6" fill="#DDF0EC" stroke="#2E8B80" stroke-width="1.5"/><text x="85" y="139" font-size="14" fill="#1E293B" text-anchor="start" >reste 0</text><rect x="180" y="124" width="20" height="20" rx="6" fill="#DCE8F4" stroke="#2F6DB5" stroke-width="1.5"/><text x="210" y="139" font-size="14" fill="#1E293B" text-anchor="start" >reste 1</text><rect x="305" y="124" width="20" height="20" rx="6" fill="#FBE9CB" stroke="#D98E1F" stroke-width="1.5"/><text x="335" y="139" font-size="14" fill="#1E293B" text-anchor="start" >reste 2</text><rect x="430" y="124" width="20" height="20" rx="6" fill="#F6DCE8" stroke="#B5457F" stroke-width="1.5"/><text x="460" y="139" font-size="14" fill="#1E293B" text-anchor="start" >reste 3</text><rect x="555" y="124" width="20" height="20" rx="6" fill="#E7E0F5" stroke="#7C5CBF" stroke-width="1.5"/><text x="585" y="139" font-size="14" fill="#1E293B" text-anchor="start" >reste 4</text><rect x="55" y="160" width="36" height="20" rx="6" fill="#fff" stroke="#1E293B" stroke-width="2.4"/><text x="100" y="175" font-size="13" fill="#64748B" text-anchor="start" >représentant de plus petite valeur absolue (le « chef » de la classe)</text></svg><p class="schema-cap">Deux entiers ont le même reste modulo $5$ quand leur différence est un multiple de $5$. Le syndrome joue pour un code le rôle du reste&nbsp;: deux mots ont le même syndrome quand leur différence est un mot du code.</p></div>

<p>Décoder, c'est donc choisir, dans la classe du mot reçu, le représentant le plus plausible. Si chaque bit est inversé indépendamment avec une probabilité $p < \frac{1}{2}$, une erreur de petit poids est plus probable qu'une erreur de grand poids&nbsp;: on retient dans chaque classe un mot de <b>plus petit poids</b>, son <b>chef de classe</b>. Pour le code de répétition, le tableau des classes (le chef, puis le chef plus chaque mot du code) est&nbsp;:</p>

<table class="tbl">
<tr><th>syndrome</th><th>chef $e$</th><th>classe $e + C$</th></tr>
<tr><td>$00$</td><td>$000$</td><td>$\{000,\ 111\}$</td></tr>
<tr><td>$10$</td><td>$100$</td><td>$\{100,\ 011\}$</td></tr>
<tr><td>$11$</td><td>$010$</td><td>$\{010,\ 101\}$</td></tr>
<tr><td>$01$</td><td>$001$</td><td>$\{001,\ 110\}$</td></tr>
</table>

<p>Pour décoder $y$, on calcule $s = Hy$, on lit dans le tableau le chef $e$ de la classe $s$, et l'on renvoie $y + e$. Par exemple, $y = 011$ a pour syndrome $10$, de chef $100$&nbsp;; on renvoie $011 + 100 = 111$. Ce tableau a $2^{n-k}$ lignes, alors qu'une table donnant le mot corrigé de chaque mot reçu en aurait $2^n$&nbsp;: pour $n = 100$ et $k = 80$, un million de lignes au lieu de $2^{100}$.</p>

<p>Une classe peut avoir plusieurs chefs. Le code de parité de longueur $3$, $C = \{000, 011, 101, 110\}$, a pour matrice de contrôle $H = (1 \ 1 \ 1)$ et seulement deux classes&nbsp;:</p>

<table class="tbl">
<tr><th>syndrome</th><th>classe</th><th>chefs (poids minimal)</th></tr>
<tr><td>$0$</td><td>$\{000,\ 011,\ 101,\ 110\}$</td><td>$000$</td></tr>
<tr><td>$1$</td><td>$\{001,\ 010,\ 100,\ 111\}$</td><td>$001$, $010$ et $100$</td></tr>
</table>

<p>Pour le syndrome $1$, trois mots de poids $1$ se disputent le rôle de chef&nbsp;: on détecte l'erreur sans pouvoir dire où elle est. C'est le phénomène déjà vu avec les colonnes de $H$&nbsp;: ici les trois colonnes sont égales, donc les trois erreurs simples tombent dans la même classe. Corriger toute erreur d'un seul bit revient à exiger que les $n + 1$ mots de poids au plus $1$ soient dans des classes deux à deux différentes.</p>

<p>Le code de Hamming y parvient sans gaspiller une seule classe. Ses $128$ mots se rangent en $8$ classes de $16$ mots, et les $8 = 1 + 7$ mots de poids au plus $1$ sont chacun le chef d'une classe. Comme la $j$-ième colonne de $H$ est $j$ écrit en binaire, la classe de syndrome $j$ a pour chef $e_j$, le mot dont seul le bit $j$ vaut $1$&nbsp;; la classe $0$ est le code. Voici le tableau complet&nbsp;: une ligne par classe, une colonne par mot du code, et dans la case de la ligne $s$ et de la colonne $x$ le mot $x + e_s$.</p>

<div class="fig">
<div class="fig-titre">Les 128 mots de 7 bits rangés par syndrome</div>
<p class="fig-ctl"><button type="button" id="qt-h">Mot reçu au hasard</button></p>
<svg id="qt-svg" data-adapt="1" viewBox="0 0 700 330" role="img" aria-label="Tableau des 128 mots de 7 bits : une ligne par syndrome, une colonne par mot du code de Hamming"></svg>
<p class="fig-val" id="qt-val"></p>
<p class="fig-val note">Chaque case est un mot de 7 bits&nbsp;: la case de la ligne $s$ et de la colonne $x$ contient $x + e_s$. On choisit un mot reçu en cliquant sur une case. La ligne cerclée de rose est sa classe (les 16 mots de même syndrome), la colonne cerclée d'orange est la boule de rayon 1 autour du mot de code le plus proche, et la case de la première colonne de la ligne est le chef de classe.</p>
</div>
<script>
(function () {
  var svg = document.getElementById('qt-svg'), val = document.getElementById('qt-val');
  var CL = ['#2E8B80', '#2F6DB5', '#D98E1F', '#B5457F', '#7C5CBF', '#6BA04A', '#D6703A', '#3A9BAA'], CLF = ['#DDF0EC', '#DCE8F4', '#FBE9CB', '#F6DCE8', '#E7E0F5', '#E1F0D5', '#FCE3D6', '#DCEEF0'];
  var sr = 6, sc = 11, geo = null, CW = [], m;
  function larg(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function bit(w, i) { return (w >> i) & 1; }
  function mot(m) { var x = [0, 0, 0, 0, 0, 0, 0]; x[2] = (m >> 3) & 1; x[4] = (m >> 2) & 1; x[5] = (m >> 1) & 1; x[6] = m & 1; x[0] = x[2] ^ x[4] ^ x[6]; x[1] = x[2] ^ x[5] ^ x[6]; x[3] = x[4] ^ x[5] ^ x[6]; var w = 0, i; for (i = 0; i < 7; i++) { w |= x[i] << i; } return w; }
  for (m = 0; m < 16; m++) { CW.push(mot(m)); }
  function chef(r) { return r ? 1 << (r - 1) : 0; }
  function mot_(r, c) { return CW[c] ^ chef(r); }
  function str(w) { var s = '', i; for (i = 0; i < 7; i++) { s += bit(w, i); } return s; }
  function bin3(r) { return ('00' + r.toString(2)).slice(-3); }
  function dessiner() {
    var W = larg(svg), LM = W >= 560 ? 132 : 44, g = W >= 560 ? 2 : 1.5, top = 34, cw = (W - LM - 6) / 16, ch = Math.max(20, Math.min(32, cw * 0.9)), H = Math.round(top + 8 * (ch + g) + 8), r, c, h = '';
    geo = { W: W, LM: LM, g: g, top: top, cw: cw, ch: ch };
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    h += '<text x="' + (LM + (16 * cw) / 2) + '" y="14" text-anchor="middle" font-size="' + (W >= 560 ? 13 : 11) + '" font-weight="bold" fill="#334155">' + (W >= 560 ? 'les 16 mots du code (une colonne chacun)' : 'les 16 mots du code') + '</text>';
    h += '<text x="' + (LM - 8) + '" y="' + (top - 8) + '" text-anchor="end" font-size="' + (W >= 560 ? 12 : 10.5) + '" fill="#64748B">' + (W >= 560 ? 'syndrome · chef' : 's') + '</text>';
    for (r = 0; r < 8; r++) {
      var y = top + r * (ch + g);
      h += '<text x="' + (LM - 8) + '" y="' + (y + ch / 2 + 4.5) + '" text-anchor="end" font-size="' + (W >= 560 ? 12.5 : 11) + '" fill="' + CL[r] + '" font-weight="bold">' + bin3(r) + (W >= 560 ? ' · ' + (r ? 'bit ' + r : 'le code') : '') + '</text>';
      for (c = 0; c < 16; c++) {
        var x = LM + c * cw, w = mot_(r, c), sel = (r === sr && c === sc), lead = (c === 0);
        h += '<rect x="' + (x + g / 2).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (cw - g).toFixed(1) + '" height="' + ch.toFixed(1) + '" rx="3" fill="' + (sel ? '#0F2A44' : CLF[r]) + '" stroke="' + (lead ? CL[r] : 'none') + '" stroke-width="1.5"><title>' + str(w) + '</title></rect>';
        if (sel) { h += '<text x="' + (x + cw / 2).toFixed(1) + '" y="' + (y + ch / 2 + 4).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff" pointer-events="none">y</text>'; }
      }
    }
    h += '<rect x="' + (LM - 1) + '" y="' + (top + sr * (ch + g) - 1.5).toFixed(1) + '" width="' + (16 * cw + 2).toFixed(1) + '" height="' + (ch + 3).toFixed(1) + '" rx="4" fill="none" stroke="#970E53" stroke-width="2" pointer-events="none"/>';
    h += '<rect x="' + (LM + sc * cw - 0.5).toFixed(1) + '" y="' + (top - 2) + '" width="' + (cw + 1).toFixed(1) + '" height="' + (8 * (ch + g) + 2).toFixed(1) + '" rx="4" fill="none" stroke="#C2770B" stroke-width="2" pointer-events="none"/>';
    svg.innerHTML = h;
    var y_ = mot_(sr, sc), x_ = CW[sc], e = chef(sr), md = [bit(x_, 2), bit(x_, 4), bit(x_, 5), bit(x_, 6)].join('');
    var mono = function (t) { return '<span style="font-family:monospace;font-weight:bold">' + t + '</span>'; };
    val.innerHTML = 'Mot reçu $y = $ ' + mono(str(y_)) + '. Son syndrome est ' + mono(bin3(sr)) + ' (ligne cerclée de rose)&nbsp;: $y$ est dans la classe $e + C$ de ' + (sr ? 'chef ' + mono(str(e)) + ' (bit ' + sr + ' inversé)' : 'chef nul, le code lui-même') + '. ' +
      (sr ? 'On retranche le chef&nbsp;: $y + e = $ ' + mono(str(x_)) + ', le mot du code de la colonne cerclée d\'orange, qui porte le message ' + mono(md) + '.' : '$y$ est déjà un mot du code, de message ' + mono(md) + '&nbsp;: rien à corriger.');
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  svg.addEventListener('click', function (ev) {
    if (!geo) { return; }
    var rc = svg.getBoundingClientRect(), X = (ev.clientX - rc.left) * geo.W / rc.width, Y = (ev.clientY - rc.top) * geo.W / rc.width;
    var c = Math.floor((X - geo.LM) / geo.cw), r = Math.floor((Y - geo.top) / (geo.ch + geo.g));
    if (c >= 0 && c < 16 && r >= 0 && r < 8) { sc = c; sr = r; dessiner(); }
  });
  document.getElementById('qt-h').addEventListener('click', function () { sr = Math.floor(Math.random() * 8); sc = Math.floor(Math.random() * 16); dessiner(); });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; dessiner(); } }); })(window.innerWidth);
  dessiner();
})();
</script>

<p>Chaque ligne est une classe $e + C$&nbsp;: les $16$ mots d'un même syndrome. Chaque colonne est un mot $x$ du code accompagné de ses $7$ voisins $x + e_1, \dots, x + e_7$&nbsp;: la boule de rayon $1$ centrée en $x$. Les $16$ boules de $8$ mots recouvrent les $16 \times 8 = 128$ mots sans se chevaucher. Un code dont les boules pavent ainsi l'espace est dit <b>parfait</b>&nbsp;: pour tout mot reçu, le décodage par chef de classe retrouve le mot de code dont il est dans la boule.</p>

### Retrouver les mots d'un code à partir de ses équations&nbsp;: le pivot de Gauss

<p>Pour le code de Hamming, nous avons résolu les équations en réglant les cercles un à un. Pour un code défini par des équations quelconques, il faut une méthode systématique, et c'est le pivot de Gauss. Elle repose sur le théorème du rang.</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème du rang</div>

Pour une matrice $H$ à $n$ colonnes, $\dim \ker H + \operatorname{rang} H = n$.

</div>

Si les $n - k$ équations de $H$ sont indépendantes (si $H$ est de rang $n - k$), alors le noyau est de dimension $n - (n - k) = k$&nbsp;: on retrouve la dimension du code. Pour Hamming, $3$ équations indépendantes sur $7$ inconnues laissent $4$ degrés de liberté, d'où $2^4 = 16$ solutions. On passe de l'une des descriptions à l'autre en **résolvant le système $Hx = 0$**, ce que fait la méthode du pivot de Gauss.

<div class="bloc bloc-prop">
<div class="bloc-titre">Pivot de Gauss sur $\mathbb{F}_2$</div>

On résout $Hx = 0$ avec deux opérations sur les lignes, qui ne changent pas l'ensemble des solutions&nbsp;: échanger deux lignes, et ajouter une ligne à une autre (aucune multiplication n'est nécessaire, puisqu'il n'y a que deux scalaires). Le **rang** est le nombre de pivots obtenus. Les colonnes sans pivot sont les inconnues **libres**&nbsp;: on les choisit à volonté, et les inconnues à pivot s'en déduisent. En faisant tour à tour valoir $1$ à une seule inconnue libre, on obtient $k = n - \operatorname{rang} H$ solutions indépendantes, qui forment une base du noyau, c'est-à-dire une matrice génératrice.

</div>

Dans la figure suivante, on réduit pas à pas une matrice, que l'on peut modifier en cliquant sur ses cases. Pour la matrice de départ (qui a les mêmes solutions que $H$, avec ses lignes mélangées), les trois colonnes à pivot sont les positions $1$, $2$ et $4$ (les bits de redondance), et les colonnes libres sont les positions $3$, $5$, $6$ et $7$ (les bits de données)&nbsp;: le noyau est exactement le code de Hamming. Une fois la réduction terminée, les étapes suivantes **lisent le noyau** dans la matrice réduite&nbsp;: les équations, les paramètres, une solution par inconnue libre, la vérification, puis le tableau de toutes les solutions et la preuve qu'il n'y en a pas d'autres.

<div class="fig la">
<div class="fig-titre">Pivot de Gauss sur 𝔽₂ : rang et noyau</div>
<div id="w3-zone"></div>
<p class="fig-ctl"><button type="button" id="w3-p">Étape précédente</button><button type="button" id="w3-s">Étape suivante</button><button type="button" id="w3-t">Aller plus vite</button><button type="button" id="w3-r">Recommencer</button><button type="button" id="w3-a">Matrice au hasard</button></p>
<p class="fig-val" id="w3-val"></p>
<p class="fig-val note">Cliquer sur les cases de la matrice de départ pour la modifier. Cadre rose&nbsp;: pivot. Barre rose sous une colonne&nbsp;: inconnue à pivot&nbsp;; barre bleue&nbsp;: inconnue libre. Après la réduction, les étapes suivantes lisent le noyau&nbsp;: équations, paramètres, une solution par inconnue libre, vérification, tableau de toutes les solutions.</p>
</div>
<script>
(function () {
  var zone = document.getElementById('w3-zone'), val = document.getElementById('w3-val'), R = 3, N = 7;
  var M0 = [[1, 1, 0, 0, 1, 1, 0], [0, 1, 1, 0, 0, 1, 1], [1, 1, 0, 1, 0, 0, 1]], etapes = [], idx = 0;
  function copie(M) { return M.map(function (r) { return r.slice(); }); }
  function X(j) { return 'x<sub>' + (j + 1) + '</sub>'; }
  function Xp(j) { return '<b style="color:#970E53">' + X(j) + '</b>'; }
  function Xl(j) { return '<span style="color:#004D80">' + X(j) + '</span>'; }
  function vec(v) { return '(' + v.join(', ') + ')'; }
  function calculer() {
    var M = copie(M0), r = 0, c, i, k, piv = [], lib = [];
    etapes = [{ M: copie(M), txt: 'Matrice de départ. Chaque ligne est une équation, chaque colonne une inconnue.', cur: null, piv: [], lib: [] }];
    for (c = 0; c < N; c++) {
      var p = -1;
      for (i = r; i < R; i++) { if (M[i][c]) { p = i; break; } }
      if (p < 0 || r >= R) { lib.push(c); etapes.push({ M: copie(M), txt: 'Colonne ' + (c + 1) + ' : aucune case foncée sous les pivots déjà trouvés, donc pas de pivot. L\'inconnue ' + (c + 1) + ' est libre.', cur: null, piv: piv.slice(), lib: lib.slice() }); continue; }
      if (p !== r) { var t = M[p]; M[p] = M[r]; M[r] = t; etapes.push({ M: copie(M), txt: 'Colonne ' + (c + 1) + ' : on échange les lignes ' + (r + 1) + ' et ' + (p + 1) + ' pour amener un pivot en ligne ' + (r + 1) + '.', cur: [r, c], piv: piv.slice(), lib: lib.slice() }); }
      piv.push([r, c]);
      var fait = false;
      for (i = 0; i < R; i++) {
        if (i !== r && M[i][c]) { for (k = 0; k < N; k++) { M[i][k] ^= M[r][k]; } fait = true; etapes.push({ M: copie(M), txt: 'Colonne ' + (c + 1) + ' : ligne ' + (i + 1) + ' ← ligne ' + (i + 1) + ' + ligne ' + (r + 1) + ' (on fait disparaître la case foncée au-dessus ou au-dessous du pivot).', cur: [r, c], piv: piv.slice(), lib: lib.slice() }); }
      }
      if (!fait && p === r) { etapes.push({ M: copie(M), txt: 'Colonne ' + (c + 1) + ' : pivot en ligne ' + (r + 1) + ', rien à éliminer.', cur: [r, c], piv: piv.slice(), lib: lib.slice() }); }
      r++;
    }
    /* colonnes libres situées après la dernière ligne pivot */
    var libs = []; for (c = 0; c < N; c++) { if (!piv.some(function (q) { return q[1] === c; })) { libs.push(c); } }
    lib = libs;
    var rang = piv.length, kk = N - rang, base = [];
    lib.forEach(function (f) { var v = []; for (var j = 0; j < N; j++) { v.push(0); } v[f] = 1; piv.forEach(function (q) { v[q[1]] = M[q[0]][f]; }); base.push(v); });
    var fin = { M: copie(M), piv: piv.slice(), lib: lib.slice(), cur: null, base: base };
    function pas(kind, txt, extra) { var o = { M: fin.M, piv: fin.piv, lib: fin.lib, cur: null, base: base, kind: kind, txt: txt }; for (var q in (extra || {})) { o[q] = extra[q]; } etapes.push(o); }
    pas('fin', 'Fin de la réduction. La matrice est <b>échelonnée réduite</b>&nbsp;: chaque colonne à pivot ne contient qu\'une case foncée, celle du pivot. <b>Rang = nombre de pivots = ' + rang + '.</b>');
    pas('eq', 'On lit les <b>équations</b> de la matrice réduite. Chaque ligne non nulle dit&nbsp;: «&nbsp;l\'inconnue à pivot est la somme des inconnues libres qui ont une case foncée dans cette ligne&nbsp;» (sur 𝔽₂, retrancher revient à ajouter). Les équations redondantes sont devenues des lignes nulles et ont disparu.');
    if (kk > 0) {
      pas('lib', 'Les inconnues libres (' + lib.map(function (j) { return X(j); }).join(', ') + ') sont des <b>paramètres</b>&nbsp;: on les choisit à volonté, et les inconnues à pivot s\'en déduisent. Chaque choix de valeurs donne une solution, donc il y en a 2<sup>' + kk + '</sup> = ' + Math.pow(2, kk) + '.');
      lib.forEach(function (f, q) { pas('vec', '<b>Solution n°' + (q + 1) + '</b>&nbsp;: on prend ' + X(f) + ' = 1 et les autres inconnues libres égales à 0, puis on calcule les inconnues à pivot avec les équations.', { q: q, f: f }); });
      pas('base', 'Ces ' + kk + ' solutions sont <b>indépendantes</b> (chacune a un 1 sur sa propre inconnue libre, où les autres ont un 0) et toute solution est une somme d\'entre elles, avec pour coefficients les valeurs des paramètres. C\'est une <b>base du noyau</b>&nbsp;: dim ker = ' + N + ' − ' + rang + ' = ' + kk + ' (théorème du rang).');
      pas('verif', '<b>Vérification</b>&nbsp;: on multiplie la matrice de départ par chaque colonne de la base. Les équations de départ sont vérifiées, le résultat est le vecteur nul.');
      if (kk <= 5) {
        pas('all', 'Voici <b>d\'où sortent les ' + Math.pow(2, kk) + ' solutions</b>. Chaque ligne du tableau choisit une valeur, 0 ou 1, pour chacune des ' + kk + ' inconnues libres&nbsp;: ' + Array(kk + 1).join('2 × ').slice(0, -3) + ' = ' + Math.pow(2, kk) + ' choix, donc ' + Math.pow(2, kk) + ' solutions. La solution associée est la <b>somme des colonnes de la base</b> dont le paramètre vaut 1&nbsp;: si chaque colonne vérifie les équations, leur somme aussi (linéarité). On retrouve dans les inconnues libres (barres bleues) exactement les paramètres choisis&nbsp;; les inconnues à pivot (barres roses) sont calculées par les équations.');
        pas('only', '<b>Il n\'y en a pas d\'autres.</b> Soit <i>x</i> une solution quelconque, et <i>d</i> ses valeurs sur les ' + kk + ' inconnues libres. Le mot <i>x</i> + (somme des colonnes de la base de paramètres <i>d</i>) est encore une solution (somme de deux solutions), et toutes ses inconnues libres valent 0. Mais avec des inconnues libres nulles, les équations donnent des inconnues à pivot nulles&nbsp;: c\'est le mot nul. Donc <i>x</i> est exactement cette somme de colonnes, et figure dans le tableau.');
      }
    } else {
      pas('base', 'Il n\'y a aucune inconnue libre&nbsp;: la seule solution est le vecteur nul. Le noyau est réduit à {0} (dim ker = ' + N + ' − ' + rang + ' = 0).');
    }
    idx = 0;
  }
  function c(v, k, i, j, x) { return '<span class="c c-s' + (v ? ' u' : '') + (k ? ' clic' : '') + (x ? ' ' + x : '') + '"' + (k ? ' data-i="' + i + '" data-j="' + j + '"' : '') + '></span>'; }
  function colonnes(cols, hl) {
    var k = cols.length, h = '<div class="la-gk" style="grid-template-columns:repeat(' + k + ',var(--s))">', i, b;
    for (i = 0; i < N; i++) { for (b = 0; b < k; b++) { h += '<span class="c c-d' + (cols[b][i] ? ' u' : '') + (hl === b ? ' pv' : '') + '"></span>'; } }
    return h + '</div>';
  }
  function equations(e, fv) {
    var h = '<div class="la-eqs">';
    e.piv.forEach(function (q) {
      var r = q[0], fr = e.lib.filter(function (f) { return e.M[r][f]; }), s = Xp(q[1]) + ' = ' + (fr.length ? fr.map(Xl).join(' + ') : '0');
      if (fv !== undefined) {
        var vals = fr.map(function (f) { return f === fv ? 1 : 0; }), tot = 0; vals.forEach(function (x) { tot ^= x; });
        s += (fr.length ? ' = ' + vals.join(' + ') : '') + ' = <b>' + tot + '</b>';
      }
      h += '<div>' + s + '</div>';
    });
    if (!e.piv.length) { h += '<div><i>aucune équation&nbsp;: toutes les inconnues sont libres</i></div>'; }
    return h + '</div>';
  }
  function dessiner() {
    var e = etapes[idx], h = '', i, j, pivCols = e.piv.map(function (p) { return p[1]; }), kind = e.kind || '';
    h += '<div class="la-bloc"><div class="la-g7 la-barres">';
    for (j = 0; j < N; j++) { h += '<span class="la-barre' + (pivCols.indexOf(j) >= 0 ? ' pv' : e.lib.indexOf(j) >= 0 ? ' lb' : '') + '"></span>'; }
    h += '</div><div class="la-g7">';
    for (i = 0; i < R; i++) { for (j = 0; j < N; j++) { h += c(e.M[i][j], idx === 0, i, j, e.cur && e.cur[0] === i && e.cur[1] === j ? 'pv' : ''); } }
    h += '</div></div>';
    if (kind === 'eq' || kind === 'lib') { h += '<div class="la-bloc"><div class="la-titre">Équations lues dans la matrice réduite</div>' + equations(e) + '</div>'; }
    if (kind === 'vec') {
      var b = e.base[e.q];
      h += '<div class="la-bloc"><div class="la-titre">Calcul des inconnues à pivot pour ' + X(e.f) + ' = 1</div>' + equations(e, e.f) + '<div class="la-eqs" style="margin-top:0.4em">Solution&nbsp;: ' + vec(b) + '</div></div>';
      h += '<div class="la-bloc"><div class="la-titre">Colonnes obtenues (' + (e.q + 1) + ' sur ' + e.lib.length + ')</div>' + colonnes(e.base.slice(0, e.q + 1), e.q) + '</div>';
    }
    if (kind === 'base') { h += '<div class="la-bloc"><div class="la-titre">Base du noyau (' + e.base.length + ' colonne' + (e.base.length > 1 ? 's' : '') + ')</div>' + (e.base.length ? colonnes(e.base) : '<i>le noyau est réduit au mot nul</i>') + '</div>'; }
    if (kind === 'verif') {
      h += '<div class="la-bloc"><div class="la-titre">Matrice de départ × chaque colonne de la base</div><div class="la-eqs">';
      e.base.forEach(function (v, q) {
        var res = M0.map(function (row) { var s = 0; for (var jj = 0; jj < N; jj++) { s ^= row[jj] & v[jj]; } return s; });
        h += '<div>H · ' + vec(v) + ' = ' + vec(res) + (res.every(function (x) { return !x; }) ? ' <b style="color:#006C65">✓</b>' : '') + '</div>';
      });
      h += '</div></div>';
    }
    if (kind === 'all' || kind === 'only') {
      var kk = e.base.length, m, q2, bars = '', pcol = e.piv.map(function (p2) { return p2[1]; });
      for (j = 0; j < N; j++) { bars += '<span class="la-barre' + (pcol.indexOf(j) >= 0 ? ' pv' : ' lb') + '"></span>'; }
      h += '<div class="la-bloc" style="--s:clamp(11px,3.3vw,20px)"><div class="la-titre">Les ' + (1 << kk) + ' choix de paramètres et les solutions</div><table class="tbl" style="font-size:0.8em;max-width:100%"><tr><th style="padding:0.2em 0.3em">paramètres<br>' + e.lib.map(Xl).join(' ') + '</th><th style="padding:0.2em 0.3em">combinaison</th><th style="padding:0.2em 0.3em"><div style="margin-bottom:3px">solution</div><div class="la-g7 la-barres" style="justify-content:center">' + bars + '</div></th></tr>';
      for (m = 0; m < (1 << kk); m++) {
        var v = [0, 0, 0, 0, 0, 0, 0], pr = '', lab = [];
        for (q2 = 0; q2 < kk; q2++) {
          var d = (m >> (kk - 1 - q2)) & 1;
          pr += '<span class="c c-d' + (d ? ' u' : '') + '"></span>';
          if (d) { lab.push('b<sub>' + (q2 + 1) + '</sub>'); for (j = 0; j < N; j++) { v[j] ^= e.base[q2][j]; } }
        }
        var sol = '';
        for (j = 0; j < N; j++) { sol += '<span class="c c-d' + (v[j] ? ' u' : '') + '"></span>'; }
        h += '<tr><td style="padding:0.2em 0.3em"><div style="display:grid;grid-template-columns:repeat(' + kk + ',var(--s));gap:3px;justify-content:center">' + pr + '</div></td><td style="padding:0.2em 0.3em;white-space:nowrap">' + (lab.length ? lab.join('+') : '0') + '</td><td style="padding:0.2em 0.3em"><div class="la-g7" style="justify-content:center">' + sol + '</div></td></tr>';
      }
      h += '</table></div>';
    }
    zone.innerHTML = h;
    val.innerHTML = '<b>Étape ' + idx + ' / ' + (etapes.length - 1) + '</b><br>' + e.txt;
    document.getElementById('w3-p').disabled = idx <= 0;
    document.getElementById('w3-s').disabled = idx >= etapes.length - 1;
    document.getElementById('w3-t').disabled = idx >= etapes.length - 1;
  }
  zone.addEventListener('click', function (ev) { var t = ev.target; if (idx !== 0 || !t.getAttribute || t.getAttribute('data-i') === null) { return; } M0[parseInt(t.getAttribute('data-i'), 10)][parseInt(t.getAttribute('data-j'), 10)] ^= 1; calculer(); dessiner(); });
  document.getElementById('w3-p').addEventListener('click', function () { if (idx > 0) { idx--; dessiner(); } });
  document.getElementById('w3-s').addEventListener('click', function () { if (idx < etapes.length - 1) { idx++; dessiner(); } });
  document.getElementById('w3-t').addEventListener('click', function () { var f = -1, q; for (q = 0; q < etapes.length; q++) { if (etapes[q].kind === 'fin') { f = q; break; } } idx = (f > idx) ? f : etapes.length - 1; dessiner(); });
  document.getElementById('w3-r').addEventListener('click', function () { idx = 0; dessiner(); });
  document.getElementById('w3-a').addEventListener('click', function () { M0 = M0.map(function (r) { return r.map(function () { return Math.random() < 0.5 ? 1 : 0; }); }); calculer(); dessiner(); });
  calculer(); dessiner();
})();
</script>

### Dualité&nbsp;: engendrer ou contraindre

<p>Un sous-espace se décrit toujours de deux façons. On peut donner des vecteurs qui l'<b>engendrent</b> (description paramétrique), ou des équations qu'il <b>vérifie</b> (description implicite). Un plan de l'espace en est l'image la plus nette&nbsp;: «&nbsp;l'ensemble des $s\vec{u} + t\vec{v}$&nbsp;» d'un côté, «&nbsp;l'ensemble des points $x$ tels que $\vec{n}\cdot x = 0$&nbsp;» de l'autre, où $\vec{n}$ est un vecteur perpendiculaire au plan. La première description est une matrice $G$ dont les <b>colonnes</b> sont $\vec{u}$ et $\vec{v}$, la seconde une matrice $H$ dont la <b>ligne</b> est $\vec{n}$.</p>

<div class="fig">
<div class="fig-titre">Un plan, deux descriptions</div>
<p class="fig-ctl"><label>Plan&nbsp;: <select id="pd-p" class="sel-seul"><option value="0">engendré par (1, 0, 1) et (0, 1, 2)</option><option value="1">engendré par (1, 1, 0) et (0, 0, 1)</option><option value="2">engendré par (1, 0, 0) et (0, 1, 0)</option></select></label></p>
<div class="ctl-grid2">
<p class="fig-ctl"><label for="pd-s">Coefficient $s$ de $\vec{u}$&nbsp;: <span id="pd-sv" class="badge"></span></label><input type="range" id="pd-s" min="-1" max="1" step="0.1" value="0.6"></p>
<p class="fig-ctl"><label for="pd-t">Coefficient $t$ de $\vec{v}$&nbsp;: <span id="pd-tv" class="badge"></span></label><input type="range" id="pd-t" min="-1" max="1" step="0.1" value="0.5"></p>
</div>
<svg id="pd-svg" data-adapt="1" viewBox="0 0 480 300" role="img" aria-label="Un plan de l'espace engendré par deux vecteurs, et le vecteur normal qui lui est orthogonal ; on le fait tourner à la souris ou au doigt" style="touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none"></svg>
<div class="reserve fixe"><p class="fig-val" id="pd-val"></p><p class="fig-val" aria-hidden="true">$G = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 2 \end{pmatrix}, \qquad H = \begin{pmatrix} -1 & -2 & 1 \end{pmatrix}, \qquad HG = 0.$<br>Le point $x = s\vec{u} + t\vec{v} = (-0,0 ; -0,0 ; -0,0)$ vérifie $\vec{n} \cdot x = 0$ (équation du plan&nbsp;: $-x-2y+z = 0$).</p></div>
<p class="fig-val note">On fait tourner la figure en la faisant glisser à la souris ou au doigt (un double clic rétablit la vue de départ). Les colonnes de $G$ ($\vec{u}$ en bleu, $\vec{v}$ en orange) <b>engendrent</b> le plan&nbsp;: tout point est $s\vec{u} + t\vec{v}$. La ligne de $H$ ($\vec{n}$ en vert) <b>définit</b> le plan par l'équation $\vec{n}\cdot x = 0$&nbsp;: c'est le vecteur orthogonal au plan. Ici $\vec{n} = \vec{u} \times \vec{v}$.</p>
</div>
<script>
(function () {
  var PL = [[[1, 0, 1], [0, 1, 2]], [[1, 1, 0], [0, 0, 1]], [[1, 0, 0], [0, 1, 0]]];
  var sp = document.getElementById('pd-p'), ss = document.getElementById('pd-s'), st = document.getElementById('pd-t'), az = -35, tilt = -62, cleVal = '', svg = document.getElementById('pd-svg'), val = document.getElementById('pd-val');
  function larg(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function mul(A, B) { var C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], i, j, k; for (i = 0; i < 3; i++) { for (j = 0; j < 3; j++) { for (k = 0; k < 3; k++) { C[i][j] += A[i][k] * B[k][j]; } } } return C; }
  function rx(d) { var t = d * Math.PI / 180, c = Math.cos(t), s_ = Math.sin(t); return [[1, 0, 0], [0, c, -s_], [0, s_, c]]; }
  function rz(d) { var t = d * Math.PI / 180, c = Math.cos(t), s_ = Math.sin(t); return [[c, -s_, 0], [s_, c, 0], [0, 0, 1]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function nb(x) { return String(Math.round(x * 100) / 100).replace('.', ',').replace('-', '−'); }
  function maj() {
    var u = PL[+sp.value][0], v = PL[+sp.value][1], n = cross(u, v), s = +ss.value, t = +st.value, W = larg(svg), H = Math.round(Math.max(280, Math.min(420, W * 0.62))), k = H * 0.15, cx = W / 2, cy = H * 0.52, V = mul(rx(tilt), rz(az));
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    document.getElementById('pd-sv').textContent = nb(s); document.getElementById('pd-tv').textContent = nb(t);
    function P(p) { var r = [0, 1, 2].map(function (i) { return V[i][0] * p[0] + V[i][1] * p[1] + V[i][2] * p[2]; }); return [cx + k * r[0], cy - k * r[1]]; }
    function f(a) { return a[0].toFixed(1) + ',' + a[1].toFixed(1); }
    function comb(a, x, b, y) { return [a[0] * x + b[0] * y, a[1] * x + b[1] * y, a[2] * x + b[2] * y]; }
    var h = '<defs>' + ['#004D80', '#C2770B', '#006C65', '#970E53'].map(function (c, i) { return '<marker id="pd-m' + i + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="' + c + '"/></marker>'; }).join('') + '</defs>';
    ['x', 'y', 'z'].forEach(function (nm, i) { var e = [0, 0, 0], e2 = [0, 0, 0]; e[i] = -1.7; e2[i] = 1.7; var a = P(e), b = P(e2); h += '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="#CBD5E1" stroke-width="1.2"/><text x="' + (b[0] + 6).toFixed(1) + '" y="' + (b[1] + 4).toFixed(1) + '" font-size="12" fill="#94A3B8" font-style="italic" font-family="Georgia,serif">' + nm + '</text>'; });
    /* plan : quadrillage des combinaisons s u + t v */
    var cor = [comb(u, -1, v, -1), comb(u, 1, v, -1), comb(u, 1, v, 1), comb(u, -1, v, 1)].map(P);
    h += '<polygon points="' + cor.map(f).join(' ') + '" fill="#004D80" fill-opacity="0.14" stroke="#004D80" stroke-width="1.4" stroke-linejoin="round"/>';
    [-0.5, 0, 0.5].forEach(function (q) { var a = P(comb(u, q, v, -1)), b = P(comb(u, q, v, 1)), c = P(comb(u, -1, v, q)), d = P(comb(u, 1, v, q)); h += '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="#004D80" stroke-opacity="0.25"/><line x1="' + c[0].toFixed(1) + '" y1="' + c[1].toFixed(1) + '" x2="' + d[0].toFixed(1) + '" y2="' + d[1].toFixed(1) + '" stroke="#004D80" stroke-opacity="0.25"/>'; });
    /* vecteur normal */
    var ln = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]) || 1, nn = n.map(function (x) { return 1.35 * x / ln; }), O = P([0, 0, 0]), pn = P(nn), pnb = P(nn.map(function (x) { return -x; }));
    h += '<line x1="' + O[0].toFixed(1) + '" y1="' + O[1].toFixed(1) + '" x2="' + pnb[0].toFixed(1) + '" y2="' + pnb[1].toFixed(1) + '" stroke="#006C65" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.6"/>';
    h += '<line x1="' + O[0].toFixed(1) + '" y1="' + O[1].toFixed(1) + '" x2="' + pn[0].toFixed(1) + '" y2="' + pn[1].toFixed(1) + '" stroke="#006C65" stroke-width="3" marker-end="url(#pd-m2)"/>';
    h += '<text x="' + (pn[0] + 8).toFixed(1) + '" y="' + (pn[1] + 2).toFixed(1) + '" font-size="14" fill="#006C65" font-weight="bold" font-style="italic" font-family="Georgia,serif">n</text>';
    /* u, v, point */
    var pu = P(u), pv = P(v), pp = P(comb(u, s, v, t)), ps = P(comb(u, s, v, 0));
    h += '<line x1="' + O[0].toFixed(1) + '" y1="' + O[1].toFixed(1) + '" x2="' + pu[0].toFixed(1) + '" y2="' + pu[1].toFixed(1) + '" stroke="#004D80" stroke-width="3" marker-end="url(#pd-m0)"/><line x1="' + O[0].toFixed(1) + '" y1="' + O[1].toFixed(1) + '" x2="' + pv[0].toFixed(1) + '" y2="' + pv[1].toFixed(1) + '" stroke="#C2770B" stroke-width="3" marker-end="url(#pd-m1)"/>';
    h += '<text x="' + (pu[0] + 6).toFixed(1) + '" y="' + (pu[1] + 14).toFixed(1) + '" font-size="14" fill="#004D80" font-weight="bold" font-style="italic" font-family="Georgia,serif">u</text><text x="' + (pv[0] + 6).toFixed(1) + '" y="' + (pv[1] + 14).toFixed(1) + '" font-size="14" fill="#C2770B" font-weight="bold" font-style="italic" font-family="Georgia,serif">v</text>';
    h += '<line x1="' + O[0].toFixed(1) + '" y1="' + O[1].toFixed(1) + '" x2="' + ps[0].toFixed(1) + '" y2="' + ps[1].toFixed(1) + '" stroke="#004D80" stroke-width="2" opacity="0.8"/><line x1="' + ps[0].toFixed(1) + '" y1="' + ps[1].toFixed(1) + '" x2="' + pp[0].toFixed(1) + '" y2="' + pp[1].toFixed(1) + '" stroke="#C2770B" stroke-width="2" opacity="0.8"/>';
    h += '<circle cx="' + pp[0].toFixed(1) + '" cy="' + pp[1].toFixed(1) + '" r="6" fill="#970E53" stroke="#fff" stroke-width="2"/><text x="' + (pp[0] + 9).toFixed(1) + '" y="' + (pp[1] - 8).toFixed(1) + '" font-size="13" fill="#970E53" font-weight="bold" font-style="italic" font-family="Georgia,serif">x</text>';
    svg.innerHTML = h;
    var x = comb(u, s, v, t), dot = n[0] * x[0] + n[1] * x[1] + n[2] * x[2];
    var cle = sp.value + '|' + ss.value + '|' + st.value;
    if (cle === cleVal) { return; }
    cleVal = cle;
    val.innerHTML = '$G = \\begin{pmatrix} ' + [0, 1, 2].map(function (i) { return u[i] + ' & ' + v[i]; }).join(' \\\\ ') + ' \\end{pmatrix}, \\qquad H = \\begin{pmatrix} ' + n.join(' & ') + ' \\end{pmatrix}, \\qquad HG = 0.$<br>Le point $x = s\\vec{u} + t\\vec{v} = (' + x.map(nb).join(' ; ') + ')$ vérifie $\\vec{n} \\cdot x = ' + nb(dot) + '$ (équation du plan&nbsp;: $' + n.map(function (c, i) { return c ? (c < 0 ? '-' : '+') + (Math.abs(c) === 1 ? '' : Math.abs(c)) + ['x', 'y', 'z'][i] : ''; }).join('').replace(/^\+/, '') + ' = 0$).';
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  [sp, ss, st].forEach(function (e) { e.addEventListener('input', maj); e.addEventListener('change', maj); });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  var drag = null;
  svg.addEventListener('pointerdown', function (ev) { drag = { x: ev.clientX, y: ev.clientY, az: az, tilt: tilt }; svg.style.cursor = 'grabbing'; try { svg.setPointerCapture(ev.pointerId); } catch (err) {} });
  svg.addEventListener('pointermove', function (ev) {
    if (!drag) { return; }
    az = drag.az + (ev.clientX - drag.x) * 0.5; tilt = Math.max(-90, Math.min(-5, drag.tilt + (ev.clientY - drag.y) * 0.4)); maj();
  });
  function fin() { drag = null; svg.style.cursor = 'grab'; }
  svg.addEventListener('pointerup', fin); svg.addEventListener('pointercancel', fin);
  svg.addEventListener('dblclick', function () { az = -35; tilt = -62; maj(); });
  maj();
})();
</script>

<p>Le plan engendré par $\vec{u} = (1, 0, 1)$ et $\vec{v} = (0, 1, 2)$ en est un exemple. Le vecteur $\vec{n} = \vec{u} \times \vec{v} = (-1, -2, 1)$ est orthogonal à $\vec{u}$ ($-1 + 0 + 1 = 0$) et à $\vec{v}$ ($0 - 2 + 2 = 0$), et le plan est $-x - 2y + z = 0$, soit $z = x + 2y$. Une <b>droite</b> de l'espace se décrit de même, soit par un vecteur directeur (une colonne de $G$, trois lignes), soit par deux équations (deux lignes de $H$)&nbsp;: la droite engendrée par $(1, 2, 3)$ est aussi $\{2x - y = 0,\ 3x - z = 0\}$. Dans les deux cas, <b>les dimensions se complètent</b>&nbsp;: $\dim\operatorname{Im} G + \operatorname{rang} H = 2 + 1 = 3 = 1 + 2$, comme $k + (n - k) = n$.</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Dualité entre matrice génératrice et matrice de contrôle</div>
<p>Soit $C \subset \mathbb{F}^n$ un sous-espace de dimension $k$, $G$ ($n \times k$, de rang $k$) une matrice génératrice et $H$ ($(n-k) \times n$, de rang $n-k$) une matrice de contrôle de $C$. Alors</p>
<p style="text-align:center">$C = \operatorname{Im} G = \ker H, \qquad HG = 0.$</p>
<p>De plus, les <b>lignes de $H$</b> forment une base de l'orthogonal $C^{\perp} = \{y : y \cdot x = 0 \text{ pour tout } x \in C\}$ et les <b>colonnes de $G$</b> une base de $(C^{\perp})^{\perp} = C$&nbsp;: $H^{\top}$ est une matrice génératrice de $C^{\perp}$, et $G^{\top}$ en est une matrice de contrôle. Le dual d'un dual est le sous-espace de départ.</p>
</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>
<p>$HG = 0$ dit que chaque ligne de $H$ est orthogonale à chaque colonne de $G$, donc à $C = \operatorname{Im} G$&nbsp;: les lignes de $H$ sont dans $C^{\perp}$. Elles sont indépendantes (rang $n - k$) et $\dim C^{\perp} = n - k$ (c'est le théorème du rang appliqué à $x \mapsto G^{\top} x$, de noyau $C^{\perp}$). Elles forment donc une base de $C^{\perp}$. $\square$</p>
</div>

<p>Les deux conversions sont donc <b>la même opération</b>, le calcul d'un noyau&nbsp;:</p>
<table class="tbl">
<tr><th></th><th>description paramétrique</th><th>description implicite</th></tr>
<tr><th>on donne</th><td>$k$ colonnes qui engendrent&nbsp;: $G$</td><td>$n - k$ équations indépendantes&nbsp;: $H$</td></tr>
<tr><th>le sous-espace est</th><td>l'image $\{Gm\}$</td><td>le noyau $\{x : Hx = 0\}$</td></tr>
<tr><th>pour tester un vecteur</th><td>résoudre $Gm = x$ (long)</td><td>calculer $Hx$ (immédiat)</td></tr>
<tr><th>pour fabriquer un vecteur</th><td>calculer $Gm$ (immédiat)</td><td>résoudre $Hx = 0$ (long)</td></tr>
<tr><th>passage à l'autre</th><td>$H$&nbsp;: les lignes sont une base du noyau de $G^{\top}$</td><td>$G$&nbsp;: les colonnes sont une base du noyau de $H$</td></tr>
</table>
<p>Géométriquement, <b>décrire par des vecteurs, c'est dire où le sous-espace va</b>, et <b>décrire par des équations, c'est dire d'où il est interdit de s'écarter</b>. Pour un code, la première description sert à <b>coder</b> (fabriquer des mots valides), la seconde à <b>vérifier</b> (détecter qu'un mot reçu ne l'est pas), et c'est pourquoi le décodage s'écrit avec $H$.</p>

<div class="bloc bloc-ex">
<div class="bloc-titre">Le code de répétition vu des deux côtés</div>
<p>Le code de répétition est engendré par $G = (1, 1, 1)^{\top}$ et défini par les deux équations $x_1 + x_2 = 0$ et $x_2 + x_3 = 0$, soit $H = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$. Les deux lignes $h_1 = (1,1,0)$ et $h_2 = (0,1,1)$ de $H$ engendrent un autre code, son <b>dual</b>. Il est formé des quatre combinaisons $a\,h_1 + b\,h_2$ avec $a, b \in \{0, 1\}$&nbsp;: $0\,h_1 + 0\,h_2 = 000$ (le mot nul), $h_1 = 110$, $h_2 = 011$ et $h_1 + h_2 = 101$. Ce sont les mots orthogonaux à $(1,1,1)$, c'est-à-dire les mots de <b>poids pair</b>&nbsp;: le «&nbsp;code de parité&nbsp;». Inversement, la colonne de $G$ couchée en ligne, $G^{\top} = (1, 1, 1)$, est l'unique équation qui définit ce code de parité&nbsp;: les deux codes sont duaux l'un de l'autre.</p>
<div class="la-ill la" style="--s:24px"><div class="la-bloc"><div class="la-titre">$G^{\top}$&nbsp;: un test</div><div class="la-gk" style="grid-template-columns:repeat(3,var(--s))"><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s u"></span></div></div><div class="la-fl2"><span>→</span><small>définit</small></div><div class="la-bloc"><div class="la-titre">le code de parité (4 mots)</div><div class="la-gk" style="grid-template-columns:repeat(4,var(--s))"><span class="c c-d"></span><span class="c c-d u"></span><span class="c c-d"></span><span class="c c-d u"></span><span class="c c-d"></span><span class="c c-d u"></span><span class="c c-d u"></span><span class="c c-d"></span><span class="c c-d"></span><span class="c c-d"></span><span class="c c-d u"></span><span class="c c-d u"></span></div></div><div class="la-fl2"><span>→</span><small>engendré par</small></div><div class="la-bloc"><div class="la-titre">$H$</div><div class="la-gk" style="grid-template-columns:repeat(3,var(--s))"><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span></div></div></div><p class="fig-val note">À gauche, un seul test de parité&nbsp;; au milieu, les quatre mots qui le passent&nbsp;; à droite, $H$ dont les deux lignes engendrent ces quatre mots (le mot nul est la combinaison de coefficients $0$ et $0$).</p>
</div>

<div class="bloc bloc-ex">
<div class="bloc-titre">Sur $\mathbb{F}_2$, un sous-espace peut contenir son orthogonal</div>
<p>Sur les réels, un sous-espace $C$ et son orthogonal $C^{\perp}$ sont en somme directe, parce que $x \cdot x = 0$ force $x = 0$. Sur $\mathbb{F}_2$, ce n'est plus vrai&nbsp;: $x \cdot x$ est la parité du poids de $x$, donc <b>tout mot de poids pair est orthogonal à lui-même</b>. Pour le code de Hamming, les trois lignes de $H$, comme $(1,0,1,0,1,0,1)$, ont pour poids $4$, et leurs sommes aussi. Le dual $C^{\perp}$ est formé du mot nul et de <b>sept mots de poids $4$</b> (les compléments des sept droites du plan de Fano), et ces mots sont eux-mêmes des mots du code de Hamming&nbsp;: $C^{\perp} \subset C$, de dimensions $3$ et $4$. On le vérifie en calculant $H$ appliquée à $(1,0,1,0,1,0,1)$&nbsp;: $4$, $2$ et $2$ sont pairs. Ce phénomène n'a aucun analogue géométrique dans $\mathbb{R}^3$, où un plan ne contient jamais sa normale.</p>
<div class="la-ill la" style="--s:24px"><div class="la-bloc"><div class="la-titre">les 8 mots de $C^{\perp}$</div><div class="la-gk" style="grid-template-columns:repeat(8,var(--s))"><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s u"></span><span class="c c-s"></span><span class="c c-s"></span><span class="c c-s u"></span></div></div><div class="la-fl">⊂</div><div class="la-bloc"><div class="la-titre">code de Hamming $C$ (16 mots, dont ces 8)</div><div class="la-info" style="min-height:0;margin:0;max-width:16em">$H$ appliquée à chacun de ces mots donne $(0,0,0)$&nbsp;: ils sont dans le noyau de $H$, donc dans $C$.</div></div></div><p class="fig-val note">À gauche, les colonnes sont le mot nul et les sept mots de poids $4$ (compléments des droites du plan de Fano).</p>
</div>

### Distance minimale&nbsp;: combien d'erreurs peut-on corriger&nbsp;?

<div class="bloc bloc-def">
<div class="bloc-titre">Distance minimale</div>

La **distance minimale** $d$ d'un code est la plus petite distance entre deux mots de code distincts. Comme le code est un sous-espace, la différence de deux mots de code est encore un mot de code, et $d$ est aussi le **plus petit poids d'un mot de code non nul**.

</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Capacité de correction</div>

Un code de distance minimale $d$ détecte toutes les erreurs de poids au plus $d - 1$ et corrige toutes celles de poids au plus $t$ dès que $d \geq 2t + 1$.

</div>

L'idée est géométrique. Entourons chaque mot de code d'une «&nbsp;boule&nbsp;» formée des mots situés à une distance au plus $t$. Si $d \geq 2t + 1$, deux boules ne se touchent pas&nbsp;: un mot reçu avec au plus $t$ erreurs est dans la boule de son mot d'origine, et dans aucune autre. Le décodeur choisit le mot de code le plus proche.

<div class="bloc bloc-prop">
<div class="bloc-titre">La distance se lit dans la matrice de contrôle</div>

La distance minimale du code $\ker H$ est le plus petit nombre de colonnes de $H$ **linéairement dépendantes** (dont la somme est nulle).

</div>

En effet, $Hx = 0$ signifie que la somme des colonnes de $H$ aux positions où $x$ a une case foncée est nulle&nbsp;: un mot de code de poids $w$ est une relation de dépendance entre $w$ colonnes. Pour Hamming, aucune colonne n'est nulle (pas de mot de poids $1$) et deux colonnes ne sont jamais égales (pas de mot de poids $2$), donc $d \geq 3$&nbsp;; les trois colonnes $001$, $010$ et $011$ ont pour somme zéro, donc $d = 3$. Le code détecte deux erreurs et en corrige une, ce qui est exactement ce que montre la figure du syndrome.

Le dénombrement des mots de code de Hamming selon leur poids est remarquablement simple&nbsp;: un mot de poids $0$, sept de poids $3$, sept de poids $4$ et un de poids $7$ (le mot dont toutes les cases sont foncées), soit $1 + 7 + 7 + 1 = 16$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Un code parfait</div>

Pour $r$ équations, le code de Hamming a pour longueur $n = 2^r - 1$ et pour dimension $k = n - r$. Les boules de rayon $1$ autour de ses $2^k$ mots de code, de $1 + n = 2^r$ mots chacune, **recouvrent exactement l'espace $\mathbb{F}\_2^n$, sans se chevaucher**&nbsp;: $2^k \times 2^r = 2^n$.

</div>

Tout mot de $\mathbb{F}\_2^n$ est donc soit un mot de code, soit à distance $1$ d'un unique mot de code&nbsp;: un tel code est dit **parfait**. Dans la figure suivante, les $128$ mots de longueur $7$ sont rangés en $16$ boules de $8$ mots. Chaque colonne est une boule, dont la première case est le mot de code, et les sept suivantes les mots obtenus en inversant un bit. Aucun mot n'est oublié, aucun n'est compté deux fois.

<div class="fig la">
<div class="fig-titre">128 mots, 16 boules de 8 mots</div>
<div class="la-boules" id="w4-zone"></div>
<div id="w4-info" class="la-info"></div>
<p class="fig-val note">Chaque colonne est une boule&nbsp;: la case foncée du haut est le mot de code, les sept cases claires dessous sont les mots à distance 1. Cliquer sur une case pour voir son mot.</p>
</div>
<script>
(function () {
  var zone = document.getElementById('w4-zone'), info = document.getElementById('w4-info');
  var G = [[1, 1, 0, 1], [1, 0, 1, 1], [1, 0, 0, 0], [0, 1, 1, 1], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], T = ['p', 'p', 'd', 'p', 'd', 'd', 'd'];
  var codes = [], b, i, j, sel = null;
  for (b = 0; b < 16; b++) { var m = [b & 1, (b >> 1) & 1, (b >> 2) & 1, (b >> 3) & 1], x = []; for (i = 0; i < 7; i++) { var s = 0; for (j = 0; j < 4; j++) { s ^= G[i][j] & m[j]; } x.push(s); } codes.push(x); }
  function mot(b, r) { var x = codes[b].slice(); if (r > 0) { x[r - 1] ^= 1; } return x; }
  function c(v, t) { return '<span class="c c-' + t + (v ? ' u' : '') + ' mini2"></span>'; }
  function dessiner() {
    var h = '';
    for (var r = 0; r < 8; r++) { for (b = 0; b < 16; b++) {
      var hue = Math.round(360 * b / 16), fond = r === 0 ? 'hsl(' + hue + ',55%,36%)' : 'hsl(' + hue + ',60%,82%)';
      h += '<span class="la-bc' + (sel && sel[0] === b && sel[1] === r ? ' sel' : '') + '" data-b="' + b + '" data-r="' + r + '" style="background:' + fond + '"></span>';
    } }
    zone.innerHTML = h;
    if (!sel) { info.innerHTML = '<span class="la-aide">Aucun mot ne figure dans deux boules, et aucun n\'est absent&nbsp;: 16 × 8 = 128.</span>'; return; }
    var w = mot(sel[0], sel[1]), cw = codes[sel[0]];
    info.innerHTML = '<div class="la-lg">' + w.map(function (v, k) { return c(v, T[k]); }).join('') + '</div>' + (sel[1] === 0 ? 'C\'est un mot de code.' : 'À distance 1 du mot de code <span class="la-lg inl">' + cw.map(function (v, k) { return c(v, T[k]); }).join('') + '</span> (bit ' + sel[1] + ' inversé).');
  }
  zone.addEventListener('click', function (e) { var t = e.target; if (!t.getAttribute || t.getAttribute('data-b') === null) { return; } sel = [parseInt(t.getAttribute('data-b'), 10), parseInt(t.getAttribute('data-r'), 10)]; dessiner(); });
  var vus = {}, ok = true; for (b = 0; b < 16; b++) { for (var r2 = 0; r2 < 8; r2++) { var k2 = mot(b, r2).join(''); if (vus[k2]) { ok = false; } vus[k2] = 1; } }
  if (!ok) { console.error('recouvrement non parfait'); }
  dessiner();
})();
</script>

Le nombre de bits de redondance croît très lentement avec la longueur, ce qui améliore le rendement&nbsp;:

<table class="tbl">
<tr><th>équations $r$</th><td>$3$</td><td>$4$</td><td>$5$</td><td>$8$</td></tr>
<tr><th>longueur $n$</th><td>$7$</td><td>$15$</td><td>$31$</td><td>$255$</td></tr>
<tr><th>données $k$</th><td>$4$</td><td>$11$</td><td>$26$</td><td>$247$</td></tr>
<tr><th>rendement $k/n$</th><td>$0{,}57$</td><td>$0{,}73$</td><td>$0{,}84$</td><td>$0{,}97$</td></tr>
</table>

Le prix à payer est que le code ne corrige toujours qu'**une** erreur par bloc, qu'il soit de $7$ ou de $255$ bits. Plus le bloc est long, plus il est probable qu'il contienne deux erreurs. Pour protéger davantage, il faut une distance minimale plus grande, donc plus de redondance&nbsp;: c'est le compromis fondamental des codes correcteurs.

### Redondance, rendement et au-delà

Le code de Hamming à $7$ bits est le plus petit exemple d'une famille immense. Les autres codes ne travaillent plus sur des bits, mais sur des éléments d'un corps plus grand, avec la même algèbre linéaire.

<details class="encadre">
<summary class="encadre-titre">Un bit de plus, et l'on détecte deux erreurs</summary>
<p>Si l'on ajoute à chaque mot du code de Hamming un bit de parité globale (qui rend le poids total pair), on obtient un code de longueur $8$, de dimension $4$ et de distance minimale $4$&nbsp;: il corrige une erreur <i>et</i> en détecte deux (syndrome non nul avec parité globale correcte). Les mémoires «&nbsp;ECC&nbsp;» des serveurs fonctionnent selon ce principe, avec des blocs de $64$ bits de données protégés par $8$ bits de contrôle, soit $72$ bits stockés. Pour protéger $64$ bits d'un code de Hamming, il faut $7$ équations, car $2^7 \geq 64 + 7 + 1$ alors que $2^6 < 64 + 6 + 1$&nbsp;; le huitième bit est la parité globale. Ce code de longueur $8$ est son propre dual. Il est engendré par $11110000$, $11001100$, $10101010$ et $11111111$&nbsp;: chacun a un poids pair (donc est orthogonal à lui-même) et deux d'entre eux ont toujours un nombre pair de $1$ en commun ($2$ ou $4$), donc sont orthogonaux. On a ainsi $C \subset C^{\perp}$, et les deux espaces ont la même dimension $4 = \frac{8}{2}$, donc $C = C^{\perp}$.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Shannon et le théorème du codage de canal</summary>
<p>En 1948, Claude Shannon démontre qu'il existe, pour un canal où chaque bit est inversé avec une probabilité $p$, une quantité $C = 1 - H_2(p)$ (avec $H_2(p) = -p\log_2 p - (1 - p)\log_2(1 - p)$) telle que l'on peut transmettre avec une probabilité d'erreur aussi petite qu'on veut, à tout rendement inférieur à $C$, et que c'est impossible au-delà. Pour $p = 0{,}1$, $C \approx 0{,}53$&nbsp;: aucun code de rendement $\frac{4}{7} \approx 0{,}57$ ne peut rendre l'erreur arbitrairement faible. La démonstration de Shannon ne construit aucun code&nbsp;; elle montre qu'ils existent, en tirant des codes au hasard. Il a fallu près d'un demi-siècle pour trouver des codes pratiques proches de cette limite (les codes «&nbsp;turbo&nbsp;» dans les années 1990, et les codes LDPC de Robert Gallager, inventés en 1960 et oubliés pendant trente ans).</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Reed-Solomon&nbsp;: les CD, les codes QR et les sondes spatiales</summary>
<p>Les codes de Reed et Solomon (1960) travaillent sur un corps à $256$ éléments, où chaque «&nbsp;symbole&nbsp;» est un octet, et la matrice de contrôle est construite à partir des puissances d'un élément du corps. Ils corrigent des paquets d'erreurs consécutives, ce qui convient aux rayures&nbsp;: le code d'un disque compact corrige des défauts de plusieurs milliers de bits consécutifs, soit environ $2{,}5$ mm de piste. Les codes QR en utilisent aussi, avec quatre niveaux de redondance (L, M, Q, H) qui permettent de reconstituer environ $7$, $15$, $25$ ou $30$&nbsp;% des données, d'où la possibilité d'y placer un logo. Quant aux sondes spatiales, Mariner 9 (1971) envoyait $6$ bits utiles dans des mots de $32$ bits, avec un code qui corrige jusqu'à $7$ erreurs par mot, et Voyager a utilisé le code de Golay pour ses images en couleur de Jupiter et de Saturne.</p>
</details>

### Le dictionnaire

Chaque notion des codes correcteurs est une notion d'algèbre linéaire.

<table class="dico">
<thead><tr><th>Codes correcteurs</th><th>Algèbre linéaire</th></tr></thead>
<tbody>
<tr><td data-l="Codes">un mot de longueur $n$</td><td data-l="Algèbre linéaire">un vecteur de $\mathbb{F}_2^n$</td></tr>
<tr><td data-l="Codes">la somme de deux mots, un vecteur d'erreur</td><td data-l="Algèbre linéaire">l'addition de vecteurs, avec $1 + 1 = 0$</td></tr>
<tr><td data-l="Codes">un code de dimension $k$</td><td data-l="Algèbre linéaire">un sous-espace vectoriel de dimension $k$</td></tr>
<tr><td data-l="Codes">la matrice génératrice $G$</td><td data-l="Algèbre linéaire">une base du code, rangée en colonnes</td></tr>
<tr><td data-l="Codes">le codage $m \mapsto Gm$</td><td data-l="Algèbre linéaire">une application linéaire&nbsp;; image = combinaison linéaire des colonnes</td></tr>
<tr><td data-l="Codes">aucun message n'est perdu</td><td data-l="Algèbre linéaire">$G$ injective, de rang $k$ (colonnes indépendantes)</td></tr>
<tr><td data-l="Codes">le nombre de mots de code, $2^k$</td><td data-l="Algèbre linéaire">le cardinal d'un espace de dimension $k$ sur $\mathbb{F}_2$</td></tr>
<tr><td data-l="Codes">la redondance $n - k$</td><td data-l="Algèbre linéaire">la codimension du sous-espace</td></tr>
<tr><td data-l="Codes">les équations de contrôle, la matrice $H$</td><td data-l="Algèbre linéaire">un système linéaire homogène&nbsp;; le code est le noyau de $H$</td></tr>
<tr><td data-l="Codes">$HG = 0$, et la dimension du code</td><td data-l="Algèbre linéaire">image $\subset$ noyau, égalité par le théorème du rang</td></tr>
<tr><td data-l="Codes">construire $G$ à partir de $H$</td><td data-l="Algèbre linéaire">résoudre $Hx = 0$ par le pivot de Gauss&nbsp;: base du noyau</td></tr>
<tr><td data-l="Codes">le syndrome $s = Hy$</td><td data-l="Algèbre linéaire">l'image par une application surjective&nbsp;; un élément du quotient $\mathbb{F}_2^n / C$</td></tr>
<tr><td data-l="Codes">le décodage</td><td data-l="Algèbre linéaire">chercher, dans la classe d'un syndrome, le vecteur de plus petit poids (résoudre $He = s$)</td></tr>
<tr><td data-l="Codes">la distance minimale</td><td data-l="Algèbre linéaire">le plus petit nombre de colonnes de $H$ linéairement dépendantes</td></tr>
<tr><td data-l="Codes">le code dual</td><td data-l="Algèbre linéaire">le sous-espace engendré par les lignes de $H$, orthogonal du code</td></tr>
</tbody>
</table>

## Exercices

<details class="exercice">
<summary class="exercice-titre">Moindres carrés&nbsp;: trois exercices</summary>
<p><b>1.</b> Déterminer la droite des moindres carrés passant au plus près des points $(1, 1)$, $(2, 2)$ et $(3, 2)$, et vérifier que le résidu est orthogonal aux colonnes de $A$.</p>
<details class="solution">
<summary>Solution</summary>
<p>On a $\bar{t} = 2$ et $\bar{y} = \frac{5}{3}$. Alors $\sum (t_i - \bar{t})(y_i - \bar{y}) = (-1)\left(-\frac{2}{3}\right) + 0 + 1 \times \frac{1}{3} = 1$ et $\sum (t_i - \bar{t})^2 = 2$, donc la pente vaut $\frac{1}{2}$ et l'ordonnée à l'origine $\frac{5}{3} - \frac{1}{2} \times 2 = \frac{2}{3}$&nbsp;: $y = \frac{x}{2} + \frac{2}{3}$. Les résidus sont $1 - \frac{7}{6} = -\frac{1}{6}$, $2 - \frac{5}{3} = \frac{1}{3}$ et $2 - \frac{13}{6} = -\frac{1}{6}$. Leur somme est nulle (orthogonalité à la colonne $(1, 1, 1)^{\top}$) et $-\frac{1}{6} \times 1 + \frac{1}{3} \times 2 - \frac{1}{6} \times 3 = 0$ (orthogonalité à la colonne $(1, 2, 3)^{\top}$). La somme des carrés vaut $\frac{1}{36} + \frac{4}{36} + \frac{1}{36} = \frac{1}{6}$.</p>
</details>
<p><b>2.</b> Retrouver, avec les équations normales, que la moyenne $\bar{x}$ de $m$ nombres $x_1, \dots, x_m$ minimise $\sum (x_i - c)^2$.</p>
<details class="solution">
<summary>Solution</summary>
<p>Le modèle est une constante $c$&nbsp;: $A$ est la colonne $(1, \dots, 1)^{\top}$ et $b = (x_1, \dots, x_m)^{\top}$. Alors $A^{\top}A = m$ et $A^{\top}b = \sum x_i$, donc l'équation normale $m\,c = \sum x_i$ donne $c = \bar{x}$.</p>
</details>
<p><b>3.</b> Si $A$ est de rang $n$, montrer que $P = A(A^{\top}A)^{-1}A^{\top}$ vérifie $P^2 = P$, $P^{\top} = P$ et $PA = A$. Que représente $P$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>$PA = A(A^{\top}A)^{-1}A^{\top}A = A$, donc $P^2 = PA(A^{\top}A)^{-1}A^{\top} = A(A^{\top}A)^{-1}A^{\top} = P$, et $P^{\top} = P$ car $(A^{\top}A)^{-1}$ est symétrique. $P$ est la matrice de la projection orthogonale sur $\operatorname{Im}(A)$&nbsp;: $Pb = Ax$, où $x$ est la solution des moindres carrés.</p>
</details>
</details>

<details class="exercice">
<summary class="exercice-titre">Codes correcteurs&nbsp;: huit exercices</summary>
<p><b>1.</b> Pour le code de répétition de longueur $3$, donner une matrice génératrice, une matrice de contrôle, la distance minimale et les syndromes des trois erreurs simples.</p>
<details class="solution">
<summary>Solution</summary>
<p>$G = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ et $H = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$ (les équations $x_1 + x_2 = 0$ et $x_2 + x_3 = 0$), avec $HG = 0$. Les mots de code sont $000$ et $111$&nbsp;: $d = 3$. Les syndromes des erreurs en position $1$, $2$ et $3$ sont les colonnes de $H$, soit $(1, 0)$, $(1, 1)$ et $(0, 1)$, deux à deux distincts&nbsp;: toute erreur simple est localisée.</p>
</details>
<p><b>2.</b> Coder le message $m = (d_1, d_2, d_3, d_4) = (1, 0, 1, 1)$ avec le code de Hamming, puis vérifier le résultat avec les équations de contrôle.</p>
<details class="solution">
<summary>Solution</summary>
<p>Les bits de données occupent les positions $3$, $5$, $6$ et $7$&nbsp;: $x_3 = 1$, $x_5 = 0$, $x_6 = 1$, $x_7 = 1$. Les bits de redondance sont $x_1 = d_1 + d_2 + d_4 = 1 + 0 + 1 = 0$, $x_2 = d_1 + d_3 + d_4 = 1 + 1 + 1 = 1$ et $x_4 = d_2 + d_3 + d_4 = 0 + 1 + 1 = 0$. Le mot de code est $x = (0, 1, 1, 0, 0, 1, 1)$. Vérification&nbsp;: $x_1 + x_3 + x_5 + x_7 = 0 + 1 + 0 + 1 = 0$, $x_2 + x_3 + x_6 + x_7 = 1 + 1 + 1 + 1 = 0$ et $x_4 + x_5 + x_6 + x_7 = 0 + 0 + 1 + 1 = 0$.</p>
</details>
<p><b>3.</b> On reçoit $y = (0, 1, 1, 0, 1, 1, 1)$. Calculer le syndrome, corriger l'erreur et retrouver le message.</p>
<details class="solution">
<summary>Solution</summary>
<p>$y_1 + y_3 + y_5 + y_7 = 0 + 1 + 1 + 1 = 1$, $y_2 + y_3 + y_6 + y_7 = 1 + 1 + 1 + 1 = 0$ et $y_4 + y_5 + y_6 + y_7 = 0 + 1 + 1 + 1 = 1$. Le syndrome est $(1, 0, 1)$, soit $1 \times 1 + 0 \times 2 + 1 \times 4 = 5$&nbsp;: le bit fautif est le cinquième. En l'inversant, on obtient $(0, 1, 1, 0, 0, 1, 1)$, le mot de l'exercice précédent, et le message $(x_3, x_5, x_6, x_7) = (1, 0, 1, 1)$.</p>
</details>
<p><b>4.</b> Montrer que la distance minimale du code de Hamming de longueur $7$ vaut $3$.</p>
<details class="solution">
<summary>Solution</summary>
<p>Un mot de code de poids $1$ serait une colonne nulle de $H$, et un mot de poids $2$ serait une somme de deux colonnes égales&nbsp;: aucune des deux situations ne se produit, puisque les colonnes de $H$ (les nombres $1$ à $7$ en binaire) sont non nulles et distinctes. Donc $d \geq 3$. Les colonnes $001$, $010$ et $011$ ont pour somme zéro&nbsp;: le mot dont les cases foncées sont aux positions $1$, $2$ et $3$ est un mot de code de poids $3$. Donc $d = 3$.</p>
</details>
<p><b>5.</b> Combien de bits de contrôle faut-il pour protéger $11$ bits de données avec un code de Hamming&nbsp;? Et que valent la longueur et le rendement&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Il faut $r$ équations avec $2^r - 1 \geq 11 + r$. Pour $r = 3$, $7 < 14$&nbsp;; pour $r = 4$, $15 \geq 15$&nbsp;: $r = 4$ convient, et c'est un code de Hamming <i>complet</i>, de longueur $n = 2^4 - 1 = 15$ et de dimension $k = 11$. Son rendement est $\frac{11}{15} \approx 0{,}73$.</p>
</details>
<p><b>6.</b> Le code $C \subset \mathbb{F}_2^4$ est engendré par $(1,1,0,0)$ et $(0,0,1,1)$. Donner une matrice de contrôle. Que remarque-t-on&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Un mot $x = (x_1, x_2, x_3, x_4)$ est dans $C$ si et seulement si $x_1 = x_2$ et $x_3 = x_4$, soit les équations $x_1 + x_2 = 0$ et $x_3 + x_4 = 0$&nbsp;: $H = \begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \end{pmatrix}$. Les lignes de $H$ sont <b>les générateurs de $C$</b>&nbsp;: $C^{\perp} = C$, le code est <b>auto-dual</b> (la dimension est $2 = 4/2$). Géométriquement, c'est un sous-espace égal à son orthogonal, ce qui n'arrive jamais sur les réels.</p>
</details>
<p><b>7.</b> Le code $C \subset \mathbb{F}_2^5$ a pour matrice de contrôle $H = \begin{pmatrix} 1 & 0 & 1 & 1 & 0 \\ 0 & 1 & 0 & 1 & 1 \end{pmatrix}$. Trouver une matrice génératrice, puis retrouver $H$ à partir d'elle.</p>
<details class="solution">
<summary>Solution</summary>
<p>$H$ est déjà réduite&nbsp;: pivots en colonnes $1$ et $2$, inconnues libres $x_3$, $x_4$, $x_5$, avec $x_1 = x_3 + x_4$ et $x_2 = x_4 + x_5$. Les trois solutions sont $(1,0,1,0,0)$ pour $x_3 = 1$, $(1,1,0,1,0)$ pour $x_4 = 1$ et $(0,1,0,0,1)$ pour $x_5 = 1$&nbsp;: ce sont les colonnes de $G$. Inversement, le noyau de la matrice dont les lignes sont ces trois vecteurs (par pivot) a pour base $(1,0,1,1,0)$ et $(0,1,0,1,1)$, les lignes de $H$&nbsp;: les deux conversions se compensent.</p>
</details>
<p><b>8.</b> Le code de répétition de longueur $5$ a pour matrice de contrôle $H$ à $4$ lignes (les équations $x_1 = x_2 = x_3 = x_4 = x_5$). Combien a-t-il de classes&nbsp;? Montrer que chaque classe a un chef unique, de poids au plus $2$.</p>
<details class="solution">
<summary>Solution</summary>
<p>Le code a $2$ mots, donc $2^5 / 2 = 16 = 2^4$ classes de $2$ mots&nbsp;: le syndrome a $4$ bits. Un mot de poids au plus $2$ est de la forme $0$, $e_i$ ($5$ mots) ou $e_i + e_j$ ($10$ mots)&nbsp;; cela fait $1 + 5 + 10 = 16$ mots, autant que de classes. Deux mots de poids au plus $2$, $a$ et $b$, ne sont dans la même classe que si $a + b \in \{00000, 11111\}$, ce qui est impossible car $a + b$ est de poids au plus $4$ et non nul. Les $16$ mots sont donc dans $16$ classes différentes, une dans chaque. Chaque classe a ainsi un chef unique de poids au plus $2$&nbsp;: le code corrige deux erreurs, et c'est un code parfait.</p>
</details>
</details>


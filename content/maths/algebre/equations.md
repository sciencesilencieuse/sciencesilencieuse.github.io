+++
title = "Équations"
date = 2021-03-06T14:20:50+01:00
weight = 1
chapter = false
csscommun = ["maths.css"]
+++


<script>
window.grilleSvg = function (x0, y0, w, h, cx, cy, dx, dy) {
  var s = '', k, p;
  if (dx >= 6) { for (k = Math.ceil((x0 - cx) / dx); cx + k * dx <= x0 + w + 0.01; k++) { p = (cx + k * dx).toFixed(1); s += '<line x1="' + p + '" y1="' + y0 + '" x2="' + p + '" y2="' + (y0 + h) + '" stroke="#E6ECF3"/>'; } }
  if (dy >= 6) { for (k = Math.ceil((y0 - cy) / dy); cy + k * dy <= y0 + h + 0.01; k++) { p = (cy + k * dy).toFixed(1); s += '<line x1="' + x0 + '" y1="' + p + '" x2="' + (x0 + w) + '" y2="' + p + '" stroke="#E6ECF3"/>'; } }
  return s;
};
</script>

# Équations

Résoudre une équation polynomiale, c'est trouver les nombres qui annulent un polynôme. On a su le faire pour le premier et le second degré dès l'Antiquité, pour les degrés trois et quatre à la Renaissance, avant de se heurter au cinquième degré, puis de passer au calcul approché. 

<div class="bloc bloc-def">
<div class="bloc-titre">Équation polynomiale et racine</div>

Un **polynôme** de degré $n$ est une expression $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ où $a_n \neq 0$. Une **racine** de $P$ est un nombre $r$ tel que $P(r) = 0$. Résoudre l'**équation** $P(x) = 0$, c'est trouver toutes ses racines. On distingue les racines réelles et les racines complexes, et l'on compte une racine **multiple** autant de fois que sa multiplicité.

</div>

## Le premier degré

### Équations du premier degré

Une équation du premier degré décrit une suite d'opérations appliquées à l'inconnue. Dans $3x + 6 = 0$, on multiplie $x$ par $3$, puis on ajoute $6$, et l'on obtient $0$. Pour retrouver $x$, on part de $0$ et l'on défait chaque opération en remontant la chaîne&nbsp;: on retranche $6$, puis on divise par $3$.

<div class="schema"><div class="sch-rt">construire</div><div class="sch-row"><span class="sch-box ">$x$</span><span class="sch-arr">$\times 3$<span>→</span></span><span class="sch-box ">$3x$</span><span class="sch-arr">$+ 6$<span>→</span></span><span class="sch-box ">$3x + 6$</span></div><div class="sch-rt">défaire</div><div class="sch-row"><span class="sch-box g">$-2$</span><span class="sch-arr">$\div 3$<span>←</span></span><span class="sch-box g">$-6$</span><span class="sch-arr">$- 6$<span>←</span></span><span class="sch-box g">$0$</span></div><div class="sch-n" style="text-align:center">on sait que cela vaut $0$</div><p class="schema-cap">L'équation $3x + 6 = 0$ est la chaîne « multiplier par $3$, puis ajouter $6$ » qui aboutit à $0$. On trouve $x$ en repartant de $0$ et en défaisant chaque opération dans l'ordre inverse.</p></div>

C'est le sens de l'image de la balance&nbsp;: retirer la même masse des deux plateaux, ou diviser les deux côtés par un même nombre, remonte la chaîne en gardant l'égalité. Avec des lettres, le même chemin donne le résultat général.

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation du premier degré</div>

Soit $a x + b = 0$ avec $a \neq 0$. Elle a une unique solution&nbsp;:
$$x = -\frac{b}{a}.$$
(Si $a = 0$, l'équation n'a aucune solution quand $b \neq 0$, et tous les réels pour solutions quand $b = 0$.)

</div>

{{< youtube-plus id="WPc-Hj2O_Os" ratio="16x9" width="800px" rounded=true shadow=true >}}

### Inéquations du premier degré

Une inéquation remplace l'égalité par un ordre ($<$, $\le$, $>$, $\ge$). On ne cherche plus un nombre, mais un ensemble de nombres, le plus souvent un intervalle. On procède comme pour l'équation, avec une précaution&nbsp;: **multiplier ou diviser par un nombre négatif renverse le sens de l'inégalité**.

<div class="bloc bloc-prop">
<div class="bloc-titre">Signe de ax + b</div>

Pour $a \neq 0$, le nombre $a x + b$ s'annule en $x = -\frac{b}{a}$, il a le signe de $a$ à droite de cette valeur, et le signe opposé à gauche.

<table class="tbl">
<caption>signe de $a x + b$</caption>
<tr><th>$x$</th><td>$-\infty$</td><td>$-\frac{b}{a}$</td><td>$+\infty$</td></tr>
<tr><th>si $a > 0$</th><td>$-$</td><td>$0$</td><td>$+$</td></tr>
<tr><th>si $a < 0$</th><td>$+$</td><td>$0$</td><td>$-$</td></tr>
</table>

</div>

En effet, $a x + b > 0$ équivaut à $a x > -b$, puis à $x > -\frac{b}{a}$ si $a > 0$ ou à $x < -\frac{b}{a}$ si $a < 0$ (on a divisé par un nombre négatif). Par exemple, $-2x + 6 \ge 0$ équivaut à $-2x \ge -6$, donc à $x \le 3$, soit l'intervalle $]-\infty\ ; 3]$.

Dans la figure suivante, on règle $a$ et $b$ et l'on choisit l'inégalité. La droite $y = a x + b$ est tracée et l'ensemble des solutions apparaît en vert sur l'axe des abscisses.

<div class="fig">
<div class="fig-titre">Signe de $a x + b$</div>
<p class="fig-ctl"><label for="in-a">$a$ = <span id="in-av" class="badge"></span></label><input type="range" id="in-a" min="-3" max="3" step="0.5" value="-2"></p>
<p class="fig-ctl"><label for="in-b">$b$ = <span id="in-bv" class="badge"></span></label><input type="range" id="in-b" min="-6" max="6" step="0.5" value="6"></p>
<p class="fig-ctl"><label for="in-s">Inégalité&nbsp;:</label><select id="in-s" class="sel-seul"><option value="gt">a x + b &gt; 0</option><option value="ge" selected>a x + b ≥ 0</option><option value="lt">a x + b &lt; 0</option><option value="le">a x + b ≤ 0</option></select></p>
<svg id="in-svg" viewBox="0 0 460 205" role="img" aria-label="Une droite et l'ensemble des x où elle est positive ou négative"></svg>
<div class="reserve"><p class="fig-val" id="in-val"></p><p class="fig-val" aria-hidden="true">Solutions de −0,0x + 0,0 ≥ 0 : x ≤ −00,00, soit ]−∞ ; −00,00]</p></div>
</div>
<script>
(function () {
  var sa = document.getElementById('in-a'), sb = document.getElementById('in-b'), ss = document.getElementById('in-s'), svg = document.getElementById('in-svg'), out = document.getElementById('in-val');
  var X0 = 30, X1 = 440, Y0 = 15, Y1 = 185, U = (X1 - X0) / 12, cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2, V = 14;
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function dessiner() {
    var a = parseFloat(sa.value), b = parseFloat(sb.value), s = ss.value, i, h = '';
    document.getElementById('in-av').textContent = fr(a, 1); document.getElementById('in-bv').textContent = fr(b, 1);
    h += '<defs><clipPath id="in-cl"><rect x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - Y0) + '"/></clipPath></defs><rect x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - Y0) + '" fill="#F8FAFC" stroke="#CBD5E1"/>' + grilleSvg(X0, Y0, X1 - X0, Y1 - Y0, cx, cy, U, V);
    h += '<line x1="' + X0 + '" y1="' + cy + '" x2="' + X1 + '" y2="' + cy + '" stroke="#64748B"/><line x1="' + cx + '" y1="' + Y0 + '" x2="' + cx + '" y2="' + Y1 + '" stroke="#64748B"/>';
    for (i = -6; i <= 6; i++) { h += '<line x1="' + (cx + i * U) + '" y1="' + (cy - 3) + '" x2="' + (cx + i * U) + '" y2="' + (cy + 3) + '" stroke="#64748B"/>'; if (i !== 0 && i % 2 === 0) { h += '<text x="' + (cx + i * U) + '" y="' + (cy + 15) + '" font-size="11" text-anchor="middle" fill="#475569" font-family="Georgia,serif">' + i + '</text>'; } }
    var pos = s === 'gt' || s === 'ge', large = s === 'ge' || s === 'le', txt, r = null;
    function nt(x) { return fr(x, 2).replace(',00', '').replace(/(,\d)0$/, '$1'); }
    var SYMS = { gt: '&gt;', ge: '≥', lt: '&lt;', le: '≤' };
    var expr = a === 0 ? nt(b) : (a === 1 ? '' : a === -1 ? '−' : nt(a)) + 'x' + (b === 0 ? '' : (b < 0 ? ' − ' : ' + ') + nt(Math.abs(b)));
    if (Math.abs(a) > 1e-9) {
      r = -b / a;
      var vers = (a > 0) === pos ? 'droite' : 'gauche', xa = Math.max(-6, Math.min(6, r)), ex = vers === 'droite' ? 6 : -6;
      h += '<line x1="' + (cx + xa * U) + '" y1="' + cy + '" x2="' + (cx + ex * U) + '" y2="' + cy + '" stroke="#006C65" stroke-width="7" stroke-linecap="butt" opacity="0.75"/>';
      var rr = fr(r, 2).replace(',00', '').replace(/(,\d)0$/, '$1');
      txt = vers === 'droite' ? 'x ' + (large ? '≥' : '>') + ' ' + rr + ', soit ' + (large ? '[' : ']') + rr + ' ; +∞[' : 'x ' + (large ? '≤' : '<') + ' ' + rr + ', soit ]−∞ ; ' + rr + (large ? ']' : '[');
    } else {
      var vrai = pos ? (large ? b >= 0 : b > 0) : (large ? b <= 0 : b < 0);
      if (vrai) { h += '<line x1="' + X0 + '" y1="' + cy + '" x2="' + X1 + '" y2="' + cy + '" stroke="#006C65" stroke-width="7" opacity="0.75"/>'; }
      txt = a === 0 ? (vrai ? 'a = 0, et ' + nt(b) + ' ' + SYMS[s] + ' 0 est vraie : tous les réels sont solutions' : 'a = 0, et ' + nt(b) + ' ' + SYMS[s] + ' 0 est fausse : aucune solution') : '';
    }
    var d = '';
    for (i = 0; i <= 200; i++) { var x = -6 + 12 * i / 200; d += (i ? 'L' : 'M') + (cx + x * U).toFixed(1) + ',' + (cy - (a * x + b) * V / 2).toFixed(1); }
    h += '<path d="' + d + '" fill="none" stroke="#004D80" stroke-width="2.4" clip-path="url(#in-cl)"/>';
    if (r !== null && Math.abs(r) <= 6) { h += '<circle cx="' + (cx + r * U).toFixed(1) + '" cy="' + cy + '" r="5" fill="' + (large ? '#006C65' : '#fff') + '" stroke="#006C65" stroke-width="2"/>'; }
    svg.innerHTML = h;
    out.innerHTML = (a !== 0 ? 'Solutions de ' + expr + ' ' + SYMS[s] + ' 0 : ' : '') + txt;
  }
  [sa, sb, ss].forEach(function (e) { e.addEventListener('input', dessiner); e.addEventListener('change', dessiner); });
  dessiner();
})();
</script>

### Systèmes de deux équations ou inéquations linéaires

Avec deux inconnues $x$ et $y$, une équation linéaire $a x + b y = c$ est l'équation d'une **droite** du plan. Résoudre un système de deux telles équations, c'est chercher les points communs aux deux droites. Une inéquation $a x + b y \le c$ décrit au contraire un **demi-plan**&nbsp;: tout un côté d'une droite.

Deux droites du plan ont trois positions possibles l'une par rapport à l'autre. Elles se coupent en un point, ou bien elles sont parallèles sans se toucher, ou bien elles sont confondues. Les droites $a_1 x + b_1 y = c_1$ et $a_2 x + b_2 y = c_2$ sont parallèles ou confondues quand leurs directions le sont, c'est-à-dire quand les couples $(a_1, b_1)$ et $(a_2, b_2)$ sont proportionnels&nbsp;: $a_1 b_2 - a_2 b_1 = 0$. Cette quantité $D$, le déterminant, sépare donc le cas général du cas particulier.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:190px"><div class="sch-fig" style="--w:180px"><svg viewBox="0 0 180 180" role="img" aria-label="Deux droites du plan"><rect x="0" y="0" width="180" height="180" rx="4" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><line x1="0" y1="0" x2="0" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="180" x2="180" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="30" y1="0" x2="30" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="150" x2="180" y2="150" stroke="#E2E8F0" stroke-width="1"/><line x1="60" y1="0" x2="60" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="120" x2="180" y2="120" stroke="#E2E8F0" stroke-width="1"/><line x1="90" y1="0" x2="90" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="90" x2="180" y2="90" stroke="#E2E8F0" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="60" x2="180" y2="60" stroke="#E2E8F0" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="30" x2="180" y2="30" stroke="#E2E8F0" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="0" x2="180" y2="0" stroke="#E2E8F0" stroke-width="1"/><line x1="30" y1="0" x2="30" y2="180" stroke="#94A3B8" stroke-width="1.2"/><line x1="0" y1="150" x2="180" y2="150" stroke="#94A3B8" stroke-width="1.2"/><line x1="0" y1="30" x2="150" y2="180" stroke="#1D4ED8" stroke-width="2.4" stroke-linecap="round"/><line x1="30" y1="180" x2="180" y2="30" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round"/><circle cx="90" cy="120" r="5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l s" style="left:54.44%;top:60.00%">$(2\,;\,1)$</span></div><p>$x + y = 3$<br>et $x - y = 1$</p><p style="color:#0B4F7C">$D = -2 \neq 0$</p><p class="sch-n">un seul point commun</p></div><div class="sch-card" style="--w:190px"><div class="sch-fig" style="--w:180px"><svg viewBox="0 0 180 180" role="img" aria-label="Deux droites du plan"><rect x="0" y="0" width="180" height="180" rx="4" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><line x1="0" y1="0" x2="0" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="180" x2="180" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="30" y1="0" x2="30" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="150" x2="180" y2="150" stroke="#E2E8F0" stroke-width="1"/><line x1="60" y1="0" x2="60" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="120" x2="180" y2="120" stroke="#E2E8F0" stroke-width="1"/><line x1="90" y1="0" x2="90" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="90" x2="180" y2="90" stroke="#E2E8F0" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="60" x2="180" y2="60" stroke="#E2E8F0" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="30" x2="180" y2="30" stroke="#E2E8F0" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="0" x2="180" y2="0" stroke="#E2E8F0" stroke-width="1"/><line x1="30" y1="0" x2="30" y2="180" stroke="#94A3B8" stroke-width="1.2"/><line x1="0" y1="150" x2="180" y2="150" stroke="#94A3B8" stroke-width="1.2"/><line x1="0" y1="30" x2="150" y2="180" stroke="#1D4ED8" stroke-width="2.4" stroke-linecap="round"/><line x1="30" y1="0" x2="180" y2="150" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round"/></svg></div><p>$x + y = 3$<br>et $x + y = 5$</p><p style="color:#0B4F7C">$D = 0$</p><p class="sch-n">aucun point commun</p></div><div class="sch-card" style="--w:190px"><div class="sch-fig" style="--w:180px"><svg viewBox="0 0 180 180" role="img" aria-label="Deux droites du plan"><rect x="0" y="0" width="180" height="180" rx="4" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><line x1="0" y1="0" x2="0" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="180" x2="180" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="30" y1="0" x2="30" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="150" x2="180" y2="150" stroke="#E2E8F0" stroke-width="1"/><line x1="60" y1="0" x2="60" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="120" x2="180" y2="120" stroke="#E2E8F0" stroke-width="1"/><line x1="90" y1="0" x2="90" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="90" x2="180" y2="90" stroke="#E2E8F0" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="60" x2="180" y2="60" stroke="#E2E8F0" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="30" x2="180" y2="30" stroke="#E2E8F0" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="180" stroke="#E2E8F0" stroke-width="1"/><line x1="0" y1="0" x2="180" y2="0" stroke="#E2E8F0" stroke-width="1"/><line x1="30" y1="0" x2="30" y2="180" stroke="#94A3B8" stroke-width="1.2"/><line x1="0" y1="150" x2="180" y2="150" stroke="#94A3B8" stroke-width="1.2"/><line x1="0" y1="30" x2="150" y2="180" stroke="#93B4F0" stroke-width="5" stroke-linecap="round"/><line x1="0" y1="30" x2="150" y2="180" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/></svg></div><p>$x + y = 3$<br>et $2x + 2y = 6$</p><p style="color:#0B4F7C">$D = 0$</p><p class="sch-n">tous les points de la droite</p></div></div><p class="schema-cap">Deux droites du plan sont sécantes, parallèles ou confondues. Le déterminant $D = a_1b_2 - a_2b_1$ s'annule exactement quand les directions $(a_1, b_1)$ et $(a_2, b_2)$ sont proportionnelles.</p></div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Système de deux équations linéaires</div>

Soit le système
$$\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \end{cases}$$
et $D = a_1 b_2 - a_2 b_1$ son **déterminant**.

- Si $D \neq 0$, les deux droites se coupent en un point, et le système a une **unique solution**&nbsp;: $x = \dfrac{c_1 b_2 - c_2 b_1}{D}$ et $y = \dfrac{a_1 c_2 - a_2 c_1}{D}$ (formules de Cramer).
- Si $D = 0$, les droites sont parallèles. Elles sont soit distinctes, et le système n'a **aucune solution**, soit confondues, et il en a **une infinité**.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration (combinaison linéaire)</div>

On multiplie la première équation par $b_2$ et la seconde par $b_1$, puis on soustrait pour éliminer $y$&nbsp;: $(a_1 b_2 - a_2 b_1)x = c_1 b_2 - c_2 b_1$. De même, en éliminant $x$, on trouve $(a_1 b_2 - a_2 b_1)y = a_1 c_2 - a_2 c_1$. Quand $D \neq 0$, on divise par $D$&nbsp;; quand $D = 0$, les membres de gauche sont nuls&nbsp;: le système est impossible si l'un des membres de droite n'est pas nul, et indéterminé si les deux le sont (les droites sont alors confondues).

</div>

On résout en pratique par **substitution** (on exprime $y$ en fonction de $x$ dans une équation, puis on remplace dans l'autre) ou par **combinaison linéaire** (comme ci-dessus). Par exemple, $x + y = 3$ et $x - y = 1$ donnent en les additionnant $2x = 4$, soit $x = 2$ puis $y = 1$ (la formule de Cramer confirme&nbsp;: $D = -2$, $x = \frac{-4}{-2} = 2$). Ces opérations sont celles de la méthode du pivot de Gauss, qui traite de la même façon des systèmes de $n$ équations (voir <a href="../lineaire/">l'algèbre linéaire</a>).

<div class="bloc bloc-prop">
<div class="bloc-titre">Système d'inéquations</div>

Chaque inéquation $a x + b y \le c$ (ou $\ge$, $<$, $>$) a pour solutions un **demi-plan**, délimité par la droite $a x + b y = c$ (qui lui appartient si l'inégalité est large, et non si elle est stricte). L'ensemble des solutions d'un système d'inéquations est l'**intersection** des demi-plans&nbsp;: une région du plan, convexe, qui peut être un polygone, une région non bornée, ou être vide.

</div>

Pour savoir de quel côté de la droite est le demi-plan, on teste un point, par exemple l'origine (si $c \neq 0$)&nbsp;: elle vérifie $a x + b y \le c$ quand $0 \le c$. Par exemple, $x + y \le 3$ et $x - y \ge 1$ définissent la région située en dessous de chacune des deux droites, dont le sommet est le point $(2 ; 1)$ solution du système d'équations correspondant.

Dans la figure suivante, on entre les coefficients de deux relations $a x + b y \mathrel{\square} c$ et l'on choisit le symbole $=$, $\le$, $<$, $\ge$ ou $>$. Les droites sont tracées (en pointillés quand l'inégalité est stricte). Pour des équations, le point d'intersection est marqué&nbsp;; pour des inéquations, chaque demi-plan est teinté (en bleu et en rouge, comme les droites) et leur intersection, l'ensemble des solutions, apparaît en vert.

<div class="fig">
<div class="fig-titre">Systèmes de deux relations linéaires</div>
<div class="sysaff" id="sy-aff" aria-live="polite"></div>
<p class="rel" style="--c:#1D4ED8"><span class="relnum">(1)</span><span class="coef"><input type="number" step="0.5" value="1" id="sy-a1" aria-label="a1"> <i>x</i></span> +<span class="coef"><input type="number" step="0.5" value="1" id="sy-b1" aria-label="b1"> <i>y</i></span><select id="sy-o1" aria-label="symbole de la première relation"><option value="eq" selected>=</option><option value="le">≤</option><option value="lt">&lt;</option><option value="ge">≥</option><option value="gt">&gt;</option></select><span class="coef"><input type="number" step="0.5" value="3" id="sy-c1" aria-label="c1"></span></p>
<p class="rel" style="--c:#DC2626"><span class="relnum">(2)</span><span class="coef"><input type="number" step="0.5" value="1" id="sy-a2" aria-label="a2"> <i>x</i></span> +<span class="coef"><input type="number" step="0.5" value="-1" id="sy-b2" aria-label="b2"> <i>y</i></span><select id="sy-o2" aria-label="symbole de la seconde relation"><option value="eq" selected>=</option><option value="le">≤</option><option value="lt">&lt;</option><option value="ge">≥</option><option value="gt">&gt;</option></select><span class="coef"><input type="number" step="0.5" value="1" id="sy-c2" aria-label="c2"></span></p>
<p class="fig-ctl"><button type="button" data-sy="1,1,eq,3,1,-1,eq,1">solution unique</button><button type="button" data-sy="1,1,eq,3,1,1,eq,5">droites parallèles</button><button type="button" data-sy="1,1,eq,3,2,2,eq,6">droites confondues</button><button type="button" data-sy="1,1,le,3,1,-1,ge,1">deux demi-plans</button><button type="button" data-sy="1,1,le,1,1,1,ge,3">région vide</button><button type="button" data-sy="1,1,eq,3,1,-1,le,1">équation et inéquation</button></p>
<svg id="sy-svg" viewBox="0 0 330 320" role="img" aria-label="Deux droites, ou deux demi-plans, et leur intersection" style="max-width:340px;"></svg>
<p class="fig-val" id="sy-val"></p>
</div>
<script>
(function () {
  var ids = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'], el = {}, svg = document.getElementById('sy-svg'), out = document.getElementById('sy-val');
  ids.forEach(function (k) { el[k] = document.getElementById('sy-' + k); });
  var o1 = document.getElementById('sy-o1'), o2 = document.getElementById('sy-o2');
  var M = 6, S = 300, X0 = 15, Y0 = 10, U = S / (2 * M);
  var SYM = { eq: '=', le: '≤', lt: '<', ge: '≥', gt: '>' };
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } var s = x.toFixed(d); if (s.indexOf('.') >= 0) { s = s.replace(/0+$/, '').replace(/\.$/, ''); } return s.replace('.', ',').replace('-', '−'); }
  var aff = document.getElementById('sy-aff');
  function cf(v, lettre, premier) {
    var s = v < 0 ? '−' : '+', a = Math.abs(v), nombre = Math.abs(a - 1) < 1e-9 ? '' : fr(a, 3);
    if (a < 1e-12) { return premier ? ['', ''] : ['', '']; }
    return [premier ? (v < 0 ? '−' : '') : s, nombre + '<i>' + lettre + '</i>'];
  }
  function afficher(a1, b1, c1, s1, a2, b2, c2, s2) {
    var h = '<span class="acc">{</span>';
    [[a1, b1, c1, s1, '#1D4ED8'], [a2, b2, c2, s2, '#DC2626']].forEach(function (L) {
      var ta = cf(L[0], 'x', true), tb, sig = '', terme;
      if (ta[1] === '') { tb = cf(L[1], 'y', true); if (tb[1] === '') { tb = ['', '0']; } h += '<span class="a tr" style="color:' + L[4] + '"></span><span class="tr" style="color:' + L[4] + '"></span><span class="tr" style="color:' + L[4] + '">' + (tb[0] ? tb[0] : '') + tb[1] + '</span>'; }
      else { tb = cf(L[1], 'y', false); h += '<span class="a tr" style="color:' + L[4] + '">' + ta[0] + ta[1] + '</span><span class="tr" style="color:' + L[4] + '">' + tb[0] + '</span><span class="tr" style="color:' + L[4] + '">' + tb[1] + '</span>'; }
      h += '<span class="tr" style="color:' + L[4] + '">' + SYM[L[3]] + '</span><span class="c tr" style="color:' + L[4] + '">' + fr(L[2], 3) + '</span>';
    });
    aff.innerHTML = h;
  }
  function px(x) { return X0 + (x + M) * U; }
  function py(y) { return Y0 + (M - y) * U; }
  function bon(a, b, c, op, p) { var v = a * p[0] + b * p[1] - c; return op === 'le' || op === 'lt' ? c - a * p[0] - b * p[1] : v; }
  function coupe(P, a, b, c, op) {
    if (Math.abs(a) + Math.abs(b) < 1e-12) { return (op === 'le' || op === 'lt' ? 0 <= c : 0 >= c) ? P : []; }
    var R = [], i, n = P.length;
    for (i = 0; i < n; i++) {
      var A = P[i], B = P[(i + 1) % n], ga = bon(a, b, c, op, A), gb = bon(a, b, c, op, B);
      if (ga >= -1e-12) { R.push(A); }
      if ((ga > 1e-12 && gb < -1e-12) || (ga < -1e-12 && gb > 1e-12)) { var t = ga / (ga - gb); R.push([A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]); }
    }
    return R;
  }
  function aire(P) { var s = 0, i; for (i = 0; i < P.length; i++) { var A = P[i], B = P[(i + 1) % P.length]; s += A[0] * B[1] - B[0] * A[1]; } return Math.abs(s) / 2; }
  function pts(P) { return P.map(function (p) { return px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1); }).join(' '); }
  function segDroite(a, b, c) {
    if (Math.abs(a) + Math.abs(b) < 1e-12) { return null; }
    var n2 = a * a + b * b, p = [a * c / n2, b * c / n2], d = [-b, a], T = 40;
    return [[p[0] - T * d[0], p[1] - T * d[1]], [p[0] + T * d[0], p[1] + T * d[1]]];
  }
  function droiteDansCarre(a, b, c) {
    var s = segDroite(a, b, c); if (!s) { return null; }
    var P = [[-M, -M], [M, -M], [M, M], [-M, M]], t0 = -1e9, t1 = 1e9, n2 = a * a + b * b, p = [a * c / n2, b * c / n2], d = [-b, a], k;
    for (k = 0; k < 2; k++) {
      if (Math.abs(d[k]) < 1e-12) { if (p[k] < -M || p[k] > M) { return null; } continue; }
      var ta = (-M - p[k]) / d[k], tb = (M - p[k]) / d[k]; t0 = Math.max(t0, Math.min(ta, tb)); t1 = Math.min(t1, Math.max(ta, tb));
    }
    if (t0 > t1) { return null; }
    return [[p[0] + t0 * d[0], p[1] + t0 * d[1]], [p[0] + t1 * d[0], p[1] + t1 * d[1]]];
  }
  function dessiner() {
    var a1 = parseFloat(el.a1.value) || 0, b1 = parseFloat(el.b1.value) || 0, c1 = parseFloat(el.c1.value) || 0, a2 = parseFloat(el.a2.value) || 0, b2 = parseFloat(el.b2.value) || 0, c2 = parseFloat(el.c2.value) || 0;
    var s1 = o1.value, s2 = o2.value, h = '', i, carre = [[-M, -M], [M, -M], [M, M], [-M, M]];
    h += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + S + '" height="' + S + '" fill="#F8FAFC" stroke="#CBD5E1"/>' + grilleSvg(X0, Y0, S, S, X0 + S / 2, Y0 + S / 2, U, U);
    var ineq1 = s1 !== 'eq', ineq2 = s2 !== 'eq', H1 = ineq1 ? coupe(carre, a1, b1, c1, s1) : null, H2 = ineq2 ? coupe(carre, a2, b2, c2, s2) : null;
    if (H1 && H1.length) { h += '<polygon points="' + pts(H1) + '" fill="#1D4ED8" fill-opacity="0.12"/>'; }
    if (H2 && H2.length) { h += '<polygon points="' + pts(H2) + '" fill="#DC2626" fill-opacity="0.12"/>'; }
    var inter = null;
    if (ineq1 && ineq2) { inter = coupe(coupe(carre, a1, b1, c1, s1), a2, b2, c2, s2); if (inter.length) { h += '<polygon points="' + pts(inter) + '" fill="#006C65" fill-opacity="0.4"/>'; } }
    h += '<line x1="' + px(-M) + '" y1="' + py(0) + '" x2="' + px(M) + '" y2="' + py(0) + '" stroke="#64748B"/><line x1="' + px(0) + '" y1="' + py(-M) + '" x2="' + px(0) + '" y2="' + py(M) + '" stroke="#64748B"/>';
    for (i = -M + 1; i < M; i++) { if (i !== 0) { h += '<line x1="' + px(i) + '" y1="' + (py(0) - 3) + '" x2="' + px(i) + '" y2="' + (py(0) + 3) + '" stroke="#64748B"/><line x1="' + (px(0) - 3) + '" y1="' + py(i) + '" x2="' + (px(0) + 3) + '" y2="' + py(i) + '" stroke="#64748B"/>'; if (i % 2 === 0) { h += '<text x="' + px(i) + '" y="' + (py(0) + 15) + '" font-size="10" text-anchor="middle" fill="#475569" font-family="Georgia,serif">' + i + '</text><text x="' + (px(0) + 6) + '" y="' + (py(i) + 3) + '" font-size="10" fill="#475569" font-family="Georgia,serif">' + i + '</text>'; } } }
    function trait(a, b, c, op, col) {
      var d = droiteDansCarre(a, b, c); if (!d) { return ''; }
      return '<line x1="' + px(d[0][0]).toFixed(1) + '" y1="' + py(d[0][1]).toFixed(1) + '" x2="' + px(d[1][0]).toFixed(1) + '" y2="' + py(d[1][1]).toFixed(1) + '" stroke="' + col + '" stroke-width="2.4"' + (op === 'lt' || op === 'gt' ? ' stroke-dasharray="6 5"' : '') + '/>';
    }
    h += trait(a1, b1, c1, s1, '#1D4ED8') + trait(a2, b2, c2, s2, '#DC2626');
    var D = a1 * b2 - a2 * b1, txt = '', sol = null;
    if (Math.abs(D) > 1e-9) { sol = [(c1 * b2 - c2 * b1) / D, (a1 * c2 - a2 * c1) / D]; }
    if (sol && Math.abs(sol[0]) <= M && Math.abs(sol[1]) <= M) { h += '<circle cx="' + px(sol[0]).toFixed(1) + '" cy="' + py(sol[1]).toFixed(1) + '" r="5" fill="' + (!ineq1 && !ineq2 ? '#006C65' : '#fff') + '" stroke="#006C65" stroke-width="2"/>'; }
    /* ensemble des solutions */
    if (!ineq1 && !ineq2) {
      var deg1 = Math.abs(a1) + Math.abs(b1) < 1e-12, deg2 = Math.abs(a2) + Math.abs(b2) < 1e-12;
      if (sol) { txt = 'D = ' + fr(D, 2) + ' ≠ 0 : une unique solution, (x ; y) = (' + fr(sol[0], 3) + ' ; ' + fr(sol[1], 3) + ')'; }
      else if (deg1 && deg2) { txt = (Math.abs(c1) < 1e-12 && Math.abs(c2) < 1e-12) ? 'tout le plan est solution' : 'aucune solution'; }
      else if (deg1 || deg2) { var okc = deg1 ? Math.abs(c1) < 1e-12 : Math.abs(c2) < 1e-12; txt = okc ? 'une relation est toujours vraie : les solutions sont tous les points de la droite de l\'autre relation (une infinité)' : 'une relation est impossible : aucune solution'; }
      else if (Math.abs(a1 * c2 - a2 * c1) < 1e-9 && Math.abs(b1 * c2 - b2 * c1) < 1e-9) { txt = 'D = 0, droites confondues : une infinité de solutions (tous les points de la droite)'; h += '<g opacity="0.45">' + trait(a1, b1, c1, 'eq', '#006C65').replace('stroke-width="2.4"', 'stroke-width="9"') + '</g>'; }
      else { txt = 'D = 0, droites parallèles et distinctes : aucune solution'; }
    } else if (ineq1 && ineq2) {
      var A = inter.length > 2 ? aire(inter) : 0;
      txt = A > 1e-6 ? 'intersection des deux demi-plans : région non vide' + (sol ? ', de sommet (' + fr(sol[0], 3) + ' ; ' + fr(sol[1], 3) + ')' : '') + (inter.some(function (p) { return Math.abs(p[0]) >= M - 1e-9 || Math.abs(p[1]) >= M - 1e-9; }) ? ' (elle sort de la fenêtre : région non bornée)' : '') : (inter.length ? 'les demi-plans ne se rencontrent que le long d\'une droite ou en un point' : 'les demi-plans n\'ont aucun point commun : aucune solution');
    } else {
      var e = ineq1 ? [a2, b2, c2] : [a1, b1, c1], q = ineq1 ? [a1, b1, c1, s1] : [a2, b2, c2, s2], dd = droiteDansCarre(e[0], e[1], e[2]);
      if (Math.abs(e[0]) + Math.abs(e[1]) < 1e-12) { txt = 'l\'équation 0 = c est ' + (Math.abs(e[2]) < 1e-12 ? 'toujours vraie : les solutions forment le demi-plan' : 'impossible : aucune solution'); }
      else {
        var n2 = e[0] * e[0] + e[1] * e[1], p0 = [e[0] * e[2] / n2, e[1] * e[2] / n2], dv = [-e[1], e[0]], g0 = bon(q[0], q[1], q[2], q[3], p0), g1 = q[3] === 'le' || q[3] === 'lt' ? -(q[0] * dv[0] + q[1] * dv[1]) : q[0] * dv[0] + q[1] * dv[1], t0 = -1e9, t1 = 1e9;
        if (Math.abs(g1) < 1e-12) { if (g0 < 0) { t0 = 1; t1 = 0; } } else { var t = -g0 / g1; if (g1 > 0) { t0 = t; } else { t1 = t; } }
        if (t0 > t1) { txt = 'aucune solution : la droite est entièrement hors du demi-plan'; }
        else {
          var seg = [[p0[0] + Math.max(t0, -40) * dv[0], p0[1] + Math.max(t0, -40) * dv[1]], [p0[0] + Math.min(t1, 40) * dv[0], p0[1] + Math.min(t1, 40) * dv[1]]];
          h += '<line x1="' + px(seg[0][0]).toFixed(1) + '" y1="' + py(seg[0][1]).toFixed(1) + '" x2="' + px(seg[1][0]).toFixed(1) + '" y2="' + py(seg[1][1]).toFixed(1) + '" stroke="#006C65" stroke-width="7" opacity="0.6" clip-path="url(#sy-cl)"/>';
          txt = 'les solutions sont les points de la droite (' + (ineq1 ? '2' : '1') + ') qui sont dans le demi-plan (' + (ineq1 ? '1' : '2') + ') : une demi-droite ou toute la droite';
        }
      }
    }
    afficher(a1, b1, c1, s1, a2, b2, c2, s2);
    svg.innerHTML = '<defs><clipPath id="sy-cl"><rect x="' + X0 + '" y="' + Y0 + '" width="' + S + '" height="' + S + '"/></clipPath></defs>' + h;
    out.innerHTML = txt;
  }
  ids.forEach(function (k) { el[k].addEventListener('input', dessiner); });
  [o1, o2].forEach(function (s) { s.addEventListener('change', dessiner); });
  Array.prototype.forEach.call(document.querySelectorAll('button[data-sy]'), function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-sy').split(',');
      el.a1.value = v[0]; el.b1.value = v[1]; o1.value = v[2]; el.c1.value = v[3]; el.a2.value = v[4]; el.b2.value = v[5]; o2.value = v[6]; el.c2.value = v[7]; dessiner();
    });
  });
  dessiner();
})();
</script>

{{< youtube-plus id="tLwoouhIXyM" ratio="16x9" width="800px" rounded=true shadow=true >}}

## Le second degré

### Dans les réels : le discriminant

Dans $a x^2 + b x + c = 0$, l'inconnue apparaît deux fois, en $x$ et en $x^2$&nbsp;: on ne peut plus la défaire opération par opération. L'idée des scribes babyloniens est géométrique. Le nombre $x^2 + b x$ est l'aire d'un carré de côté $x$ à laquelle s'ajoutent deux rectangles de côtés $x$ et $\frac{b}{2}$. Il manque un petit carré de côté $\frac{b}{2}$ pour former un grand carré de côté $x + \frac{b}{2}$&nbsp;: on «&nbsp;complète le carré&nbsp;». Voici l'équation $x^2 + 6x = 16$.

<div class="schema"><div class="sch-wrap" style="align-items:center"><div class="sch-sq"><span></span><span class="t">$x$</span><span class="t">$3 = \tfrac{b}{2}$</span><span class="t">$x$</span><span class="cell" style="background:#DCE8F4;border-color:#0B4F7C;color:#0B4F7C">$x^2$<small>$= 4$</small></span><span class="cell" style="background:#FBE9CB;border-color:#B8680A;color:#B8680A">$3x$<small>$= 6$</small></span><span class="t">$3$</span><span class="cell" style="background:#FBE9CB;border-color:#B8680A;color:#B8680A">$3x$<small>$= 6$</small></span><span class="cell" style="background:#F6DCE8;border:1.6px dashed #970E53;color:#970E53">$3^2$<small>$= 9$ à ajouter</small></span></div><div class="sch-txt"><p>$x^2 + 6x = 16$<br><span class="sch-n">le carré et les deux rectangles : $4 + 6 + 6$</span></p><p>$x^2 + 6x + 9 = 16 + 9$<br><span class="sch-n">on complète le carré de côté $x + 3$</span></p><p>$(x + 3)^2 = 25$</p><p style="color:#970E53">$x + 3 = 5$, donc $x = 2$</p></div></div><p class="schema-cap">Le dessin est à l'échelle pour $x = 2$, la solution. Les aires $x^2$ et $3x + 3x$ forment l'expression $x^2 + 6x$ ; le carré de côté $3$ qui manque pour obtenir un grand carré de côté $x + 3$ a pour aire $9$.</p></div>

On ajoute $9$ aux deux membres&nbsp;: $(x + 3)^2 = 25$, donc $x + 3 = 5$ et $x = 2$ (si l'on admet les nombres négatifs, $x + 3 = -5$ donne aussi $x = -8$). Pour une équation quelconque, on divise par $a$ puis on ajoute $\left(\frac{b}{2a}\right)^2$ aux deux membres, et le nombre $\Delta = b^2 - 4ac$ apparaît. Le membre de droite vaut $\frac{\Delta}{4a^2}$, et un carré de réel n'est jamais négatif&nbsp;: deux solutions si ce nombre est positif, une s'il est nul, aucune dans les réels s'il est négatif.

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation du second degré dans les réels</div>

Soit $a x^2 + b x + c = 0$ avec $a \neq 0$, et $\Delta = b^2 - 4ac$ son **discriminant**.

- Si $\Delta > 0$, il y a deux solutions réelles $x_{\pm} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$.
- Si $\Delta = 0$, il y a une solution double $x = -\dfrac{b}{2a}$.
- Si $\Delta < 0$, il n'y a aucune solution réelle.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration (forme canonique)</div>

On met $a$ en facteur et l'on complète le carré&nbsp;:
$$a x^2 + b x + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right].$$
L'équation s'écrit alors $\left(x + \frac{b}{2a}\right)^2 = \frac{\Delta}{4a^2}$. Un carré de réel est positif ou nul&nbsp;: si $\Delta > 0$, on extrait la racine carrée et l'on obtient deux solutions&nbsp;; si $\Delta = 0$, il n'y en a qu'une&nbsp;; si $\Delta < 0$, le membre de droite est négatif et aucun réel ne convient.

</div>

{{< youtube-plus id="_Hk1F35MLr4" ratio="16x9" width="800px" rounded=true shadow=true >}}

La forme canonique donne aussi le signe du trinôme, donc la solution des inéquations du second degré.

<div class="bloc bloc-prop">
<div class="bloc-titre">Signe d'un trinôme du second degré</div>

Soit $T(x) = a x^2 + b x + c$ avec $a \neq 0$.

- Si $\Delta > 0$, de racines $x_1 < x_2$, $T(x)$ a le signe de $a$ à l'extérieur de $[x_1 ; x_2]$ et le signe opposé à l'intérieur.
- Si $\Delta = 0$, $T(x)$ a le signe de $a$ partout, sauf en la racine double où il s'annule.
- Si $\Delta < 0$, $T(x)$ a le signe de $a$ pour tout réel $x$.

</div>

On le voit sur la parabole $y = T(x)$, tournée vers le haut si $a > 0$ et vers le bas si $a < 0$&nbsp;: elle est au-dessus de l'axe des abscisses là où $T > 0$. Par exemple, $x^2 - 3x + 2 < 0$ a pour discriminant $1$ et pour racines $1$ et $2$, avec $a = 1 > 0$&nbsp;: le trinôme est négatif entre les racines, d'où la solution $]1 ; 2[$.

<div class="schema"><div class="sch-grid3"><div class="sch-card" style="--w:160px"><p class="sch-n">$a > 0$, $\Delta > 0$</p><div class="sch-fig" style="--w:160px"><svg viewBox="0 0 160 100" role="img" aria-label="Signe du trinôme"><line x1="2" y1="56" x2="158" y2="56" stroke="#94A3B8" stroke-width="1.2"/><line x1="5" y1="56" x2="43.3" y2="56" stroke="#006C65" stroke-width="5" opacity="0.85"/><line x1="43.3" y1="56" x2="116.7" y2="56" stroke="#970E53" stroke-width="5" opacity="0.85"/><line x1="116.7" y1="56" x2="155" y2="56" stroke="#006C65" stroke-width="5" opacity="0.85"/><polyline points="8,21.9 9.5,23.8 11,25.7 12.5,27.5 14,29.3 15.5,31 17,32.7 18.5,34.4 20,36 21.5,37.6 23,39.1 24.5,40.6 26,42.1 27.5,43.5 29,44.9 30.5,46.2 32,47.5 33.5,48.8 35,50 36.5,51.2 38,52.3 39.5,53.4 41,54.5 42.5,55.5 44,56.5 45.5,57.4 47,58.3 48.5,59.2 50,60 51.5,60.8 53,61.5 54.5,62.2 56,62.9 57.5,63.5 59,64.1 60.5,64.6 62,65.1 63.5,65.6 65,66 66.5,66.4 68,66.7 69.5,67 71,67.3 72.5,67.5 74,67.7 75.5,67.8 77,67.9 78.5,68 80,68 81.5,68 83,67.9 84.5,67.8 86,67.7 87.5,67.5 89,67.3 90.5,67 92,66.7 93.5,66.4 95,66 96.5,65.6 98,65.1 99.5,64.6 101,64.1 102.5,63.5 104,62.9 105.5,62.2 107,61.5 108.5,60.8 110,60 111.5,59.2 113,58.3 114.5,57.4 116,56.5 117.5,55.5 119,54.5 120.5,53.4 122,52.3 123.5,51.2 125,50 126.5,48.8 128,47.5 129.5,46.2 131,44.9 132.5,43.5 134,42.1 135.5,40.6 137,39.1 138.5,37.6 140,36 141.5,34.4 143,32.7 144.5,31 146,29.3 147.5,27.5 149,25.7 150.5,23.8 152,21.9" fill="none" stroke="#0B4F7C" stroke-width="2.2"/><circle cx="43.3" cy="56" r="4" fill="#fff" stroke="#1E293B" stroke-width="1.6"/><circle cx="116.7" cy="56" r="4" fill="#fff" stroke="#1E293B" stroke-width="1.6"/></svg><span class="sch-l" style="left:14.38%;top:73.00%;color:#006C65">$+$</span><span class="sch-l" style="left:50.00%;top:39.00%;color:#970E53">$-$</span><span class="sch-l" style="left:85.62%;top:73.00%;color:#006C65">$+$</span></div></div><div class="sch-card" style="--w:160px"><p class="sch-n">$a > 0$, $\Delta = 0$</p><div class="sch-fig" style="--w:160px"><svg viewBox="0 0 160 100" role="img" aria-label="Signe du trinôme"><line x1="2" y1="56" x2="158" y2="56" stroke="#94A3B8" stroke-width="1.2"/><line x1="5" y1="56" x2="155" y2="56" stroke="#006C65" stroke-width="5" opacity="0.85"/><polyline points="8,9.9 9.5,11.8 11,13.7 12.5,15.5 14,17.3 15.5,19 17,20.7 18.5,22.4 20,24 21.5,25.6 23,27.1 24.5,28.6 26,30.1 27.5,31.5 29,32.9 30.5,34.2 32,35.5 33.5,36.8 35,38 36.5,39.2 38,40.3 39.5,41.4 41,42.5 42.5,43.5 44,44.5 45.5,45.4 47,46.3 48.5,47.2 50,48 51.5,48.8 53,49.5 54.5,50.2 56,50.9 57.5,51.5 59,52.1 60.5,52.6 62,53.1 63.5,53.6 65,54 66.5,54.4 68,54.7 69.5,55 71,55.3 72.5,55.5 74,55.7 75.5,55.8 77,55.9 78.5,56 80,56 81.5,56 83,55.9 84.5,55.8 86,55.7 87.5,55.5 89,55.3 90.5,55 92,54.7 93.5,54.4 95,54 96.5,53.6 98,53.1 99.5,52.6 101,52.1 102.5,51.5 104,50.9 105.5,50.2 107,49.5 108.5,48.8 110,48 111.5,47.2 113,46.3 114.5,45.4 116,44.5 117.5,43.5 119,42.5 120.5,41.4 122,40.3 123.5,39.2 125,38 126.5,36.8 128,35.5 129.5,34.2 131,32.9 132.5,31.5 134,30.1 135.5,28.6 137,27.1 138.5,25.6 140,24 141.5,22.4 143,20.7 144.5,19 146,17.3 147.5,15.5 149,13.7 150.5,11.8 152,9.9" fill="none" stroke="#0B4F7C" stroke-width="2.2"/><circle cx="80" cy="56" r="4" fill="#fff" stroke="#1E293B" stroke-width="1.6"/></svg><span class="sch-l" style="left:20.00%;top:73.00%;color:#006C65">$+$</span><span class="sch-l" style="left:80.00%;top:73.00%;color:#006C65">$+$</span></div></div><div class="sch-card" style="--w:160px"><p class="sch-n">$a > 0$, $\Delta < 0$</p><div class="sch-fig" style="--w:160px"><svg viewBox="0 0 160 100" role="img" aria-label="Signe du trinôme"><line x1="2" y1="56" x2="158" y2="56" stroke="#94A3B8" stroke-width="1.2"/><line x1="5" y1="56" x2="155" y2="56" stroke="#006C65" stroke-width="5" opacity="0.85"/><polyline points="8,-2.1 9.5,-0.2 11,1.7 12.5,3.5 14,5.3 15.5,7 17,8.7 18.5,10.4 20,12 21.5,13.6 23,15.1 24.5,16.6 26,18.1 27.5,19.5 29,20.9 30.5,22.2 32,23.5 33.5,24.8 35,26 36.5,27.2 38,28.3 39.5,29.4 41,30.5 42.5,31.5 44,32.5 45.5,33.4 47,34.3 48.5,35.2 50,36 51.5,36.8 53,37.5 54.5,38.2 56,38.9 57.5,39.5 59,40.1 60.5,40.6 62,41.1 63.5,41.6 65,42 66.5,42.4 68,42.7 69.5,43 71,43.3 72.5,43.5 74,43.7 75.5,43.8 77,43.9 78.5,44 80,44 81.5,44 83,43.9 84.5,43.8 86,43.7 87.5,43.5 89,43.3 90.5,43 92,42.7 93.5,42.4 95,42 96.5,41.6 98,41.1 99.5,40.6 101,40.1 102.5,39.5 104,38.9 105.5,38.2 107,37.5 108.5,36.8 110,36 111.5,35.2 113,34.3 114.5,33.4 116,32.5 117.5,31.5 119,30.5 120.5,29.4 122,28.3 123.5,27.2 125,26 126.5,24.8 128,23.5 129.5,22.2 131,20.9 132.5,19.5 134,18.1 135.5,16.6 137,15.1 138.5,13.6 140,12 141.5,10.4 143,8.7 144.5,7 146,5.3 147.5,3.5 149,1.7 150.5,-0.2 152,-2.1" fill="none" stroke="#0B4F7C" stroke-width="2.2"/></svg><span class="sch-l" style="left:20.00%;top:73.00%;color:#006C65">$+$</span><span class="sch-l" style="left:80.00%;top:73.00%;color:#006C65">$+$</span></div></div><div class="sch-card" style="--w:160px"><p class="sch-n">$a < 0$, $\Delta > 0$</p><div class="sch-fig" style="--w:160px"><svg viewBox="0 0 160 100" role="img" aria-label="Signe du trinôme"><line x1="2" y1="44" x2="158" y2="44" stroke="#94A3B8" stroke-width="1.2"/><line x1="5" y1="44" x2="43.3" y2="44" stroke="#970E53" stroke-width="5" opacity="0.85"/><line x1="43.3" y1="44" x2="116.7" y2="44" stroke="#006C65" stroke-width="5" opacity="0.85"/><line x1="116.7" y1="44" x2="155" y2="44" stroke="#970E53" stroke-width="5" opacity="0.85"/><polyline points="8,78.1 9.5,76.2 11,74.3 12.5,72.5 14,70.7 15.5,69 17,67.3 18.5,65.6 20,64 21.5,62.4 23,60.9 24.5,59.4 26,57.9 27.5,56.5 29,55.1 30.5,53.8 32,52.5 33.5,51.2 35,50 36.5,48.8 38,47.7 39.5,46.6 41,45.5 42.5,44.5 44,43.5 45.5,42.6 47,41.7 48.5,40.8 50,40 51.5,39.2 53,38.5 54.5,37.8 56,37.1 57.5,36.5 59,35.9 60.5,35.4 62,34.9 63.5,34.4 65,34 66.5,33.6 68,33.3 69.5,33 71,32.7 72.5,32.5 74,32.3 75.5,32.2 77,32.1 78.5,32 80,32 81.5,32 83,32.1 84.5,32.2 86,32.3 87.5,32.5 89,32.7 90.5,33 92,33.3 93.5,33.6 95,34 96.5,34.4 98,34.9 99.5,35.4 101,35.9 102.5,36.5 104,37.1 105.5,37.8 107,38.5 108.5,39.2 110,40 111.5,40.8 113,41.7 114.5,42.6 116,43.5 117.5,44.5 119,45.5 120.5,46.6 122,47.7 123.5,48.8 125,50 126.5,51.2 128,52.5 129.5,53.8 131,55.1 132.5,56.5 134,57.9 135.5,59.4 137,60.9 138.5,62.4 140,64 141.5,65.6 143,67.3 144.5,69 146,70.7 147.5,72.5 149,74.3 150.5,76.2 152,78.1" fill="none" stroke="#0B4F7C" stroke-width="2.2"/><circle cx="43.3" cy="44" r="4" fill="#fff" stroke="#1E293B" stroke-width="1.6"/><circle cx="116.7" cy="44" r="4" fill="#fff" stroke="#1E293B" stroke-width="1.6"/></svg><span class="sch-l" style="left:14.38%;top:27.00%;color:#970E53">$-$</span><span class="sch-l" style="left:50.00%;top:61.00%;color:#006C65">$+$</span><span class="sch-l" style="left:85.62%;top:27.00%;color:#970E53">$-$</span></div></div><div class="sch-card" style="--w:160px"><p class="sch-n">$a < 0$, $\Delta = 0$</p><div class="sch-fig" style="--w:160px"><svg viewBox="0 0 160 100" role="img" aria-label="Signe du trinôme"><line x1="2" y1="44" x2="158" y2="44" stroke="#94A3B8" stroke-width="1.2"/><line x1="5" y1="44" x2="155" y2="44" stroke="#970E53" stroke-width="5" opacity="0.85"/><polyline points="8,90.1 9.5,88.2 11,86.3 12.5,84.5 14,82.7 15.5,81 17,79.3 18.5,77.6 20,76 21.5,74.4 23,72.9 24.5,71.4 26,69.9 27.5,68.5 29,67.1 30.5,65.8 32,64.5 33.5,63.2 35,62 36.5,60.8 38,59.7 39.5,58.6 41,57.5 42.5,56.5 44,55.5 45.5,54.6 47,53.7 48.5,52.8 50,52 51.5,51.2 53,50.5 54.5,49.8 56,49.1 57.5,48.5 59,47.9 60.5,47.4 62,46.9 63.5,46.4 65,46 66.5,45.6 68,45.3 69.5,45 71,44.7 72.5,44.5 74,44.3 75.5,44.2 77,44.1 78.5,44 80,44 81.5,44 83,44.1 84.5,44.2 86,44.3 87.5,44.5 89,44.7 90.5,45 92,45.3 93.5,45.6 95,46 96.5,46.4 98,46.9 99.5,47.4 101,47.9 102.5,48.5 104,49.1 105.5,49.8 107,50.5 108.5,51.2 110,52 111.5,52.8 113,53.7 114.5,54.6 116,55.5 117.5,56.5 119,57.5 120.5,58.6 122,59.7 123.5,60.8 125,62 126.5,63.2 128,64.5 129.5,65.8 131,67.1 132.5,68.5 134,69.9 135.5,71.4 137,72.9 138.5,74.4 140,76 141.5,77.6 143,79.3 144.5,81 146,82.7 147.5,84.5 149,86.3 150.5,88.2 152,90.1" fill="none" stroke="#0B4F7C" stroke-width="2.2"/><circle cx="80" cy="44" r="4" fill="#fff" stroke="#1E293B" stroke-width="1.6"/></svg><span class="sch-l" style="left:20.00%;top:27.00%;color:#970E53">$-$</span><span class="sch-l" style="left:80.00%;top:27.00%;color:#970E53">$-$</span></div></div><div class="sch-card" style="--w:160px"><p class="sch-n">$a < 0$, $\Delta < 0$</p><div class="sch-fig" style="--w:160px"><svg viewBox="0 0 160 100" role="img" aria-label="Signe du trinôme"><line x1="2" y1="44" x2="158" y2="44" stroke="#94A3B8" stroke-width="1.2"/><line x1="5" y1="44" x2="155" y2="44" stroke="#970E53" stroke-width="5" opacity="0.85"/><polyline points="8,102.1 9.5,100.2 11,98.3 12.5,96.5 14,94.7 15.5,93 17,91.3 18.5,89.6 20,88 21.5,86.4 23,84.9 24.5,83.4 26,81.9 27.5,80.5 29,79.1 30.5,77.8 32,76.5 33.5,75.2 35,74 36.5,72.8 38,71.7 39.5,70.6 41,69.5 42.5,68.5 44,67.5 45.5,66.6 47,65.7 48.5,64.8 50,64 51.5,63.2 53,62.5 54.5,61.8 56,61.1 57.5,60.5 59,59.9 60.5,59.4 62,58.9 63.5,58.4 65,58 66.5,57.6 68,57.3 69.5,57 71,56.7 72.5,56.5 74,56.3 75.5,56.2 77,56.1 78.5,56 80,56 81.5,56 83,56.1 84.5,56.2 86,56.3 87.5,56.5 89,56.7 90.5,57 92,57.3 93.5,57.6 95,58 96.5,58.4 98,58.9 99.5,59.4 101,59.9 102.5,60.5 104,61.1 105.5,61.8 107,62.5 108.5,63.2 110,64 111.5,64.8 113,65.7 114.5,66.6 116,67.5 117.5,68.5 119,69.5 120.5,70.6 122,71.7 123.5,72.8 125,74 126.5,75.2 128,76.5 129.5,77.8 131,79.1 132.5,80.5 134,81.9 135.5,83.4 137,84.9 138.5,86.4 140,88 141.5,89.6 143,91.3 144.5,93 146,94.7 147.5,96.5 149,98.3 150.5,100.2 152,102.1" fill="none" stroke="#0B4F7C" stroke-width="2.2"/></svg><span class="sch-l" style="left:20.00%;top:27.00%;color:#970E53">$-$</span><span class="sch-l" style="left:80.00%;top:27.00%;color:#970E53">$-$</span></div></div></div><p class="schema-cap">Signe de $T(x) = ax^2 + bx + c$ : en vert là où $T > 0$, en rose là où $T < 0$. Les points blancs sont les racines.</p></div>

<details class="encadre">
<summary class="encadre-titre">Babylone, al-Khwârizmî, Viète</summary>
<p>Des tablettes mésopotamiennes d'environ $1800$ av. J.-C. (comme BM 13901) contiennent des problèmes équivalents à des équations du second degré, résolus en complétant le carré, sans notation littérale. Vers $825$, al-Khwârizmî a écrit à Bagdad un traité sur la résolution des équations, <i>al-jabr wa-l-muqābala</i> («&nbsp;la restauration et la réduction&nbsp;»), qui a donné son nom à l'algèbre (et le sien à l'algorithme). Il ne disposait pas des nombres négatifs&nbsp;: il traitait séparément les différents cas d'équations. François Viète a introduit en $1591$ l'usage de lettres pour les inconnues et pour les coefficients, ce qui a permis d'écrire des formules générales et de découvrir des relations comme celles qui portent son nom.</p>
</details>

### Dans les complexes : quand le discriminant est négatif

Jusque-là, rien de bien folichon... Mais si l'on libère la variable de nos polynômes en lui permettant de se balader dans l'espace des complexes, tout devient plus sympa. Déjà, plus d'histoires de $0$, $1$ ou $2$ solutions pour un polynôme de degré $2$&nbsp;: dans $\mathbb{C}$, il en a toujours deux, comptées avec leur multiplicité. C'est quand même plus propre comme ça. Et ce n'est pas propre au degré $2$&nbsp;: un polynôme de degré $n$ a toujours $n$ racines, et se factorise donc en $n$ polynômes de degré $1$. C'est le [théorème fondamental de l'algèbre](#le-théorème-fondamental-de-lalgèbre), qui a sa section plus bas.

{{% notice type="note" round="true" %}}
[Jolie série de vidéos](https://www.youtube.com/playlist?list=PLiaHhY2iBX9g6KIvZ_703G3KJXapKkNaF) sur les complexes.

Le plan complexe, le module et l'argument sont présentés dans la page [Le plan complexe](../../complexes/plan/#plan).
{{% /notice %}}

<details class="encadre">
<summary class="encadre-titre">Diviser dix en deux parties dont le produit vaut quarante</summary>
<p>Dans l'<i>Ars Magna</i> (1545), Cardan pose le problème suivant&nbsp;: partager $10$ en deux parties dont le produit vaut $40$. Si les parties sont $x$ et $10 - x$, il faut $x(10 - x) = 40$, soit $x^2 - 10x + 40 = 0$, de discriminant $100 - 160 = -60 < 0$&nbsp;: aucune solution réelle, puisque le produit de deux parties de $10$ ne dépasse jamais $25$.</p>
<p>Cardan donne pourtant la réponse $5 + \sqrt{-15}$ et $5 - \sqrt{-15}$, dont la somme vaut bien $10$ et le produit $25 - (-15) = 40$. Il vérifie le calcul en laissant de côté, dit-il, les tortures de l'esprit qu'il impose, et conclut que la subtilité de l'arithmétique va ainsi jusqu'à un point aussi raffiné qu'inutile. Quelques décennies plus tard, Bombelli montre que ces nombres, qu'on prenait pour un artifice, sont indispensables dès le troisième degré (voir plus bas).</p>
</details>

Pour comprendre où se placent les deux racines, on part de la factorisation $a x^2 + b x + c = a(x - x_1)(x - x_2)$. En développant, on lit $x_1 + x_2 = -\frac{b}{a}$ et $x_1 x_2 = \frac{c}{a}$. La somme fixe le milieu des deux racines, $x_0 = -\frac{b}{2a}$, et l'on peut écrire $x_{1,2} = x_0 \mp d$. Le produit donne alors $x_0^2 - d^2 = \frac{c}{a}$, soit $d^2 = \frac{b^2 - 4ac}{4a^2} = \frac{\Delta}{4a^2}$. Quand $\Delta > 0$, $d$ est réel&nbsp;: les racines sont de part et d'autre du milieu, sur l'axe réel. Quand $\Delta < 0$, il faut un nombre dont le carré est négatif&nbsp;: $d$ est imaginaire pur, et les racines quittent l'axe réel à la verticale du milieu.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:300px"><p class="sch-h" style="color:#0B4F7C">$\Delta > 0$ : $d$ est réel</p><div class="sch-fig" style="--w:300px"><svg viewBox="0 0 300 110" role="img" aria-label="Deux racines réelles symétriques"><defs><marker id="s4m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="8" y1="64" x2="292" y2="64" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#s4m)"/><line x1="150" y1="57" x2="150" y2="71" stroke="#1E293B" stroke-width="1.8"/><circle cx="80" cy="64" r="6" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="220" cy="64" r="6" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><line x1="150" y1="34" x2="218" y2="34" stroke="#64748B" stroke-width="1.3" marker-end="url(#s4m)"/><line x1="150" y1="34" x2="82" y2="34" stroke="#64748B" stroke-width="1.3" marker-end="url(#s4m)"/></svg><span class="sch-l" style="left:61.67%;top:16.36%;color:#64748B">$d$</span><span class="sch-l" style="left:38.33%;top:16.36%;color:#64748B">$d$</span><span class="sch-l" style="left:26.67%;top:80.00%;color:#B8680A">$x_1$</span><span class="sch-l" style="left:73.33%;top:80.00%;color:#B8680A">$x_2$</span><span class="sch-l" style="left:50.00%;top:80.00%;color:#1E293B">$x_0$</span></div><p class="sch-n">$x_1 + x_2 = -\tfrac{b}{a}$ fixe le milieu $x_0 = -\tfrac{b}{2a}$<br>$x_1 x_2 = \tfrac{c}{a}$ fixe la distance $d$</p></div><div class="sch-card" style="--w:300px"><p class="sch-h" style="color:#970E53">$\Delta < 0$ : $d$ est imaginaire pur</p><div class="sch-fig" style="--w:300px"><svg viewBox="0 0 300 190" role="img" aria-label="Deux racines complexes conjuguées"><defs><marker id="s4n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="8" y1="100" x2="292" y2="100" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#s4n)"/><line x1="150" y1="184" x2="150" y2="14" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#s4n)"/><line x1="150" y1="93" x2="150" y2="107" stroke="#1E293B" stroke-width="1.8"/><circle cx="150" cy="48" r="6" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="150" cy="152" r="6" fill="#970E53" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l e" style="left:96.67%;top:44.21%;color:#64748B">$\mathrm{Re}$</span><span class="sch-l s" style="left:53.33%;top:7.37%;color:#64748B">$\mathrm{Im}$</span><span class="sch-l e" style="left:47.33%;top:61.05%;color:#1E293B">$x_0$</span><span class="sch-l s" style="left:54.00%;top:25.26%;color:#970E53">$x_0 + \mathrm{i}|d|$</span><span class="sch-l s" style="left:54.00%;top:80.00%;color:#970E53">$x_0 - \mathrm{i}|d|$</span></div><p class="sch-n">les racines quittent l'axe réel, à la verticale du milieu</p></div></div><p class="schema-cap">Les racines $x_{1,2} = x_0 \mp d$ sont symétriques par rapport à $x_0 = -\frac{b}{2a}$, avec $d^2 = \frac{\Delta}{4a^2}$. Le signe de $\Delta$ décide si $d$ est réel ou imaginaire.</p></div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation du second degré dans les complexes</div>

Soit $a x^2 + b x + c = 0$ avec $a \neq 0$ et $\Delta = b^2 - 4ac$. Dans $\mathbb{C}$, l'équation a toujours deux racines (confondues si $\Delta = 0$)&nbsp;:
$$x_{\pm} = \frac{-b \pm \delta}{2a}, \qquad \text{où } \delta^2 = \Delta.$$
Si les coefficients sont réels et $\Delta < 0$, on prend $\delta = \mathrm{i}\sqrt{-\Delta}$, et les deux racines sont **complexes conjuguées**&nbsp;: $x_{\pm} = \dfrac{-b \pm \mathrm{i}\sqrt{-\Delta}}{2a}$.

</div>

La démonstration est la même, avec une racine carrée complexe quand $\Delta$ est négatif&nbsp;: le nombre $\mathrm{i}\sqrt{-\Delta}$ a pour carré $-(-\Delta) = \Delta$. Dans la figure suivante, on fait varier les coefficients. À gauche, la parabole $y = ax^2 + bx + c$&nbsp;; à droite, le plan complexe où se placent les racines. Quand la parabole ne coupe plus l'axe des abscisses, les deux racines quittent l'axe réel et se placent de part et d'autre, à des positions conjuguées.

<div class="fig">
<div class="fig-titre">Les racines de $a x^2 + b x + c$</div>
<p class="fig-ctl"><label for="sd-a">$a$ = <span id="sd-av" class="badge"></span></label><input type="range" id="sd-a" min="-2" max="2" step="0.1" value="1"></p>
<p class="fig-ctl"><label for="sd-b">$b$ = <span id="sd-bv" class="badge"></span></label><input type="range" id="sd-b" min="-6" max="6" step="0.1" value="1"></p>
<p class="fig-ctl"><label for="sd-c">$c$ = <span id="sd-cv" class="badge"></span></label><input type="range" id="sd-c" min="-6" max="6" step="0.1" value="2"></p>
<svg id="sd-svg" viewBox="0 0 460 250" role="img" aria-label="Une parabole et, à côté, les racines de l'équation dans le plan complexe"></svg>
<div class="reserve"><p class="fig-val" id="sd-val"></p><p class="fig-val" aria-hidden="true">Δ = −00,00 &lt; 0 : pas de racine réelle, deux racines complexes −0,000 ± 0,000 i</p></div>
</div>
<script>
(function () {
  var sa = document.getElementById('sd-a'), sb = document.getElementById('sd-b'), sc = document.getElementById('sd-c');
  var svg = document.getElementById('sd-svg'), out = document.getElementById('sd-val');
  var LX = 10, LY = 20, RX = 250, S = 200, U = 20;
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function T(x, y, t, col, anc, sz) { return '<text x="' + x + '" y="' + y + '" font-size="' + (sz || 12) + '" text-anchor="' + (anc || 'middle') + '" fill="' + col + '" font-family="Georgia,serif" font-style="italic">' + t + '</text>'; }
  function dessiner() {
    var a = parseFloat(sa.value); if (Math.abs(a) < 0.05) { a = 0.1; }
    var b = parseFloat(sb.value), c = parseFloat(sc.value), D = b * b - 4 * a * c;
    document.getElementById('sd-av').textContent = fr(a, 1); document.getElementById('sd-bv').textContent = fr(b, 1); document.getElementById('sd-cv').textContent = fr(c, 1);
    var h = '<defs><clipPath id="sd-cl"><rect x="' + LX + '" y="' + LY + '" width="' + S + '" height="' + S + '"/></clipPath></defs>';
    h += '<rect x="' + LX + '" y="' + LY + '" width="' + S + '" height="' + S + '" fill="#F8FAFC" stroke="#CBD5E1"/>' + grilleSvg(LX, LY, S, S, LX + S / 2, LY + S / 2, U, U);
    h += '<rect x="' + RX + '" y="' + LY + '" width="' + S + '" height="' + S + '" fill="#F8FAFC" stroke="#CBD5E1"/>' + grilleSvg(RX, LY, S, S, RX + S / 2, LY + S / 2, U, U);
    var cx = LX + S / 2, cy = LY + S / 2, rx = RX + S / 2;
    h += '<line x1="' + LX + '" y1="' + cy + '" x2="' + (LX + S) + '" y2="' + cy + '" stroke="#94A3B8"/><line x1="' + cx + '" y1="' + LY + '" x2="' + cx + '" y2="' + (LY + S) + '" stroke="#94A3B8"/>';
    h += '<line x1="' + RX + '" y1="' + cy + '" x2="' + (RX + S) + '" y2="' + cy + '" stroke="#94A3B8"/><line x1="' + rx + '" y1="' + LY + '" x2="' + rx + '" y2="' + (LY + S) + '" stroke="#94A3B8"/>';
    var i, d = '';
    for (i = -5; i <= 5; i++) {
      h += '<line x1="' + (cx + i * U) + '" y1="' + (cy - 3) + '" x2="' + (cx + i * U) + '" y2="' + (cy + 3) + '" stroke="#94A3B8"/><line x1="' + (rx + i * U) + '" y1="' + (cy - 3) + '" x2="' + (rx + i * U) + '" y2="' + (cy + 3) + '" stroke="#94A3B8"/><line x1="' + (rx - 3) + '" y1="' + (cy + i * U) + '" x2="' + (rx + 3) + '" y2="' + (cy + i * U) + '" stroke="#94A3B8"/>';
      if (i !== 0 && i % 2 === 0) { h += T(cx + i * U, cy + 15, i, '#64748B', 'middle', 10) + T(rx + i * U, cy + 15, i, '#64748B', 'middle', 10); }
    }
    for (i = 0; i <= 200; i++) { var x = -5 + i * 0.05, y = a * x * x + b * x + c; d += (i ? 'L' : 'M') + (cx + x * U).toFixed(1) + ',' + (cy - y * 10).toFixed(1); }
    h += '<path d="' + d + '" fill="none" stroke="#004D80" stroke-width="2.4" clip-path="url(#sd-cl)"/>';
    h += T(LX + 4, LY + S - 6, 'y = ax² + bx + c', '#004D80', 'start', 11) + T(RX + S - 4, LY + 12, 'plan complexe', '#475569', 'end', 11) + T(RX + S - 4, cy - 4, 'Re', '#64748B', 'end', 10) + T(rx + 4, LY + 22, 'Im', '#64748B', 'start', 10);
    var txt;
    function pt(re, im, col) {
      var X = rx + re * U, Y = cy - im * U;
      if (Math.abs(re) <= 5.2 && Math.abs(im) <= 5.2) { return '<circle cx="' + X.toFixed(1) + '" cy="' + Y.toFixed(1) + '" r="5" fill="' + col + '" stroke="#fff" stroke-width="1.2"/>'; }
      return '';
    }
    if (D >= 0) {
      var r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a);
      [r1, r2].forEach(function (r) { if (Math.abs(r) <= 5.2) { h += '<circle cx="' + (cx + r * U).toFixed(1) + '" cy="' + cy + '" r="5" fill="#C2770B" stroke="#fff" stroke-width="1.2"/>'; } h += pt(r, 0, '#C2770B'); });
      txt = D > 0 ? 'Δ = ' + fr(D, 2) + ' &gt; 0 : deux racines réelles, x = ' + fr(r1, 3) + ' et x = ' + fr(r2, 3) : 'Δ = 0 : une racine double, x = ' + fr(r1, 3);
    } else {
      var re = -b / (2 * a), im = Math.sqrt(-D) / (2 * Math.abs(a));
      h += pt(re, im, '#970E53') + pt(re, -im, '#970E53');
      txt = 'Δ = ' + fr(D, 2) + ' &lt; 0 : pas de racine réelle, deux racines complexes ' + fr(re, 3) + ' ± ' + fr(im, 3) + ' i';
    }
    svg.innerHTML = h;
    out.innerHTML = txt;
  }
  [sa, sb, sc].forEach(function (e) { e.addEventListener('input', dessiner); });
  dessiner();
})();
</script>

<div class="bloc bloc-prop">
<div class="bloc-titre">Relations de Viète</div>

Si $x_1$ et $x_2$ sont les racines (réelles ou complexes) de $a x^2 + b x + c = 0$, alors
$$x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}.$$
Plus généralement, pour un polynôme $P(x) = a_n (x - x_1)(x - x_2)\cdots(x - x_n)$, la somme des racines vaut $-\frac{a_{n-1}}{a_n}$ et leur produit $(-1)^n\frac{a_0}{a_n}$.

</div>

En effet, $a(x - x_1)(x - x_2) = a x^2 - a(x_1 + x_2)x + a x_1 x_2$, et l'on identifie les coefficients. Ces relations permettent de trouver deux nombres à partir de leur somme $s$ et de leur produit $p$&nbsp;: ce sont les racines de $x^2 - s x + p = 0$.

Pour le degré $3$, développer $(x - x_1)(x - x_2)(x - x_3)$ fait apparaître les mêmes combinaisons de racines. Avec les racines $1$, $2$ et $3$&nbsp;:

<table class="tbl">
<tr><th>terme</th><th>coefficient</th><th>en fonction des racines</th><th>avec $1$, $2$, $3$</th></tr>
<tr><td>$x^3$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr>
<tr><td>$x^2$</td><td>$-6$</td><td>$-(x_1 + x_2 + x_3)$</td><td>$-(1 + 2 + 3)$</td></tr>
<tr><td>$x$</td><td>$11$</td><td>$x_1 x_2 + x_1 x_3 + x_2 x_3$</td><td>$2 + 3 + 6$</td></tr>
<tr><td>$1$</td><td>$-6$</td><td>$-x_1 x_2 x_3$</td><td>$-(1 \times 2 \times 3)$</td></tr>
</table>

On retrouve $(x - 1)(x - 2)(x - 3) = x^3 - 6x^2 + 11x - 6$.

### Où se cachent les racines complexes d'une parabole ? {#racines-cachees}

Quand la parabole $y = a x^2 + b x + c$ ne touche pas l'axe des abscisses, l'équation n'a pas de racine réelle, et pourtant elle en a deux dans $\mathbb{C}$. Où se cachent-elles&nbsp;? Un dessin plat ne peut pas le dire&nbsp;: placer un nombre complexe $x = u + \mathrm{i}v$ demande déjà deux dimensions. En ajoutant la valeur du polynôme comme troisième, on obtient une scène en 3D où l'on voit ce que la parabole réelle laisse de côté.

Le point de départ est la forme canonique $P(x) = a(x - x_0)^2 + k$, où $x_0 = -\frac{b}{2a}$ est l'abscisse du sommet et $k = P(x_0) = -\frac{\Delta}{4a}$ son ordonnée.

<div class="bloc bloc-prop">
<div class="bloc-titre">La parabole cachée</div>

Pour tout réel $v$, $P(x_0 + \mathrm{i}v) = k - a v^2$.

Sur la droite verticale $\mathrm{Re}(z) = x_0$ du plan complexe, le polynôme ne prend donc que des valeurs réelles, et elles dessinent une parabole d'équation $y = k - a v^2$&nbsp;: la **parabole cachée**. Elle a le même sommet que la parabole réelle, mais vit dans le plan perpendiculaire et s'ouvre dans l'autre sens. Elle coupe l'axe quand $k$ et $a$ ont le même signe, c'est-à-dire quand $\Delta < 0$, en $v = \pm\sqrt{k/a} = \pm\frac{\sqrt{-\Delta}}{2|a|}$&nbsp;: ce sont exactement les parties imaginaires des racines complexes $x_0 \pm \mathrm{i}\frac{\sqrt{-\Delta}}{2|a|}$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

D'après la forme canonique, $P(x_0 + \mathrm{i}v) = a(\mathrm{i}v)^2 + k = k - a v^2$, puisque $\mathrm{i}^2 = -1$. Cette valeur est nulle si et seulement si $v^2 = k/a$, ce qui n'a de solution réelle que si $k/a > 0$, soit $-\Delta / (4a^2) > 0$. $\square$

</div>

Dans la scène suivante, le plan horizontal est le plan complexe (l'axe réel en bleu, la droite $\mathrm{Re}(z) = x_0$ en rose) et la hauteur est la valeur du polynôme. La parabole réelle (bleue) s'élève au-dessus de l'axe réel, la parabole cachée (rose) au-dessus de la droite rose. Les boutons donnent trois points de vue&nbsp;: de face, on voit la parabole habituelle&nbsp;; de côté, la parabole cachée&nbsp;; de dessus, le plan complexe et ses racines. La surface facultative est celle de la partie réelle $\mathrm{Re}\,P(u + \mathrm{i}v) = a(u^2 - v^2) + b u + c$, une selle dont les deux paraboles sont les coupes principales.

<div class="fig" style="max-width:46rem">
<div class="fig-titre">Les racines cachées d'une parabole</div>
<div id="r3-ctl" class="ctl-grid2">
<p class="fig-ctl"><label for="r3-a">$a$ = <span id="r3-av" class="badge"></span></label><input type="range" id="r3-a" min="-1.5" max="1.5" step="0.05" value="0.5"></p>
<p class="fig-ctl"><label for="r3-b">$b$ = <span id="r3-bv" class="badge"></span></label><input type="range" id="r3-b" min="-5" max="5" step="0.1" value="-2"></p>
<p class="fig-ctl"><label for="r3-c">$c$ = <span id="r3-cv" class="badge"></span></label><input type="range" id="r3-c" min="-6" max="6" step="0.1" value="3"></p>
</div>
<div class="scene3d" id="r3-scene"></div>
<p class="fig-ctl"><button type="button" data-r3-vue="face">Vue de face</button><button type="button" data-r3-vue="cote">Vue de côté</button><button type="button" data-r3-vue="dessus">Vue de dessus</button><button type="button" data-r3-vue="depart">Vue de départ</button></p>
<p class="fig-ctl"><label><input type="checkbox" id="r3-surf"> afficher la selle $y = \mathrm{Re}\,P(u + \mathrm{i}v)$</label></p>
<div class="reserve"><p class="fig-val" id="r3-val"></p><p class="fig-val" aria-hidden="true">Δ = 00,00 &gt; 0&nbsp;: la parabole coupe l'axe, aux deux racines réelles −0,00 et −0,00. La parabole cachée, d'équation y = −0,00 − 0,00 v², reste du même côté de l'axe que le sommet&nbsp;: elle ne donne pas d'autre racine.</p></div>
<p class="fig-val note"><span style="color:#004D80">●</span> parabole réelle $y = P(x)$ &nbsp; <span style="color:#970E53">●</span> parabole cachée $y = P(x_0 + \mathrm{i}v)$ &nbsp; <span style="color:#C2770B">●</span> racines réelles &nbsp; <span style="color:#970E53">●</span> racines complexes. <span id="r3-note"></span></p>
</div>
{{< script "js/racines3d.js" "module" >}}

On peut y suivre le sort de la parabole quand on soulève son sommet en augmentant $c$ (avec $a > 0$). La parabole réelle s'éloigne de l'axe, mais la parabole cachée, qui s'ouvre vers le bas, le traverse en deux points de plus en plus écartés&nbsp;: les racines s'éloignent de l'axe réel, de $\sqrt{k/a}$ de part et d'autre. Quand le sommet touche l'axe ($k = 0$), les deux paraboles se touchent en la racine double. Quand le sommet passe sous l'axe ($k < 0$), c'est la parabole réelle qui traverse l'axe, et la parabole cachée plonge sous lui&nbsp;: il n'y a plus de racine complexe à chercher.

La page [Paysages de racines](../../complexes/racines/#trinômes-à-coefficients-entiers) dessine les racines de tous les trinômes à coefficients entiers&nbsp;: les droites verticales que l'on y voit sont les droites $\operatorname{Re}(z) = x_0$ au-dessus desquelles vit la parabole cachée.

## Le troisième et le quatrième degré : Cardan et Ferrari

Pour le second degré, la formule ne mobilise que des racines carrées. Pour le troisième degré, il faut des racines cubiques, et la formule met en jeu des nombres complexes dans un cas où toutes les racines sont réelles.

Pour trouver une racine de $t^3 + p t + q = 0$ (on se ramène toujours à cette forme sans terme en $t^2$, voir plus bas), on cherche à la fabriquer comme une somme de deux nombres, $t = u + v$. Le cube d'une somme se développe&nbsp;: $(u + v)^3 = u^3 + v^3 + 3uv(u + v)$. Autrement dit, $t = u + v$ vérifie, quels que soient $u$ et $v$,
$$t^3 - 3uv\,t - (u^3 + v^3) = 0.$$
Cette équation a la forme de la nôtre. Il suffit de choisir $u$ et $v$ pour que ses coefficients coïncident avec ceux de $t^3 + p t + q = 0$, c'est-à-dire $-3uv = p$ et $-(u^3 + v^3) = q$. On a remplacé une inconnue par deux, avec deux conditions, et ces conditions portent sur $u^3$ et $v^3$&nbsp;: leur somme $-q$ et leur produit $-\frac{p^3}{27}$ sont connus. Ce sont donc les racines d'une équation du second degré.

<div class="schema"><div class="sch-flow"><div class="sch-box wide ">$t^3 + p\,t + q = 0$</div><div class="sch-down"><span>↓</span><span class="sch-n">l'équation à résoudre, d'inconnue $t$</span></div><div class="sch-box wide ">$t = u + v \;\Longrightarrow$<span class="sch-br"></span>$t^3 - 3uv\,t - (u^3 + v^3) = 0$</div><div class="sch-down"><span>↓</span><span class="sch-n">vrai pour tous $u$ et $v$, car $(u + v)^3 = u^3 + v^3 + 3uv(u + v)$</span></div><div class="sch-box wide ">$3uv = -p \quad\text{et}\quad u^3 + v^3 = -q$</div><div class="sch-down"><span>↓</span><span class="sch-n">on choisit $u$ et $v$ pour que les coefficients coïncident</span></div><div class="sch-box wide ">$u^3$ et $v^3$ sont les racines de<span class="sch-br"></span>$Z^2 + q\,Z - \tfrac{p^3}{27} = 0$</div><div class="sch-down"><span>↓</span><span class="sch-n">leur somme $-q$ et leur produit $-\tfrac{p^3}{27}$ sont connus</span></div><div class="sch-box wide p">$t = u + v$</div></div><p class="schema-cap">La méthode de Cardan : on remplace l'inconnue $t$ par deux inconnues $u$ et $v$, ce qui laisse une liberté que l'on utilise pour retomber sur une équation du second degré.</p></div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Formule de Cardan</div>

Soit l'équation $t^3 + p t + q = 0$ avec $p$ et $q$ réels, et $D = \dfrac{q^2}{4} + \dfrac{p^3}{27}$. On pose
$$u^3 = -\frac{q}{2} + \sqrt{D}, \qquad v = -\frac{p}{3u}.$$
(si $u = 0$, on change le signe de la racine carrée&nbsp;; si $p = q = 0$, la seule racine est $0$.)
Alors les trois racines sont $t_0 = u + v$, $t_1 = \omega u + \omega^2 v$ et $t_2 = \omega^2 u + \omega v$, où $\omega = \mathrm{e}^{2\mathrm{i}\pi/3}$. Si $D > 0$, il y a une racine réelle et deux complexes conjuguées&nbsp;; si $D = 0$, une racine est multiple&nbsp;; si $D < 0$, il y a trois racines réelles distinctes.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration de la formule de Cardan</div>

Posons $u^3 = -\frac{q}{2} + \sqrt{D}$ et $v = -\frac{p}{3u}$. Alors $uv = -\frac{p}{3}$, donc $u^3 v^3 = -\frac{p^3}{27}$&nbsp;; comme $u^3$ est une racine de $z^2 + q z - \frac{p^3}{27} = 0$, la somme de ses deux racines vaut $-q$ et $v^3 = -\frac{q}{2} - \sqrt{D}$ est l'autre racine, de sorte que $u^3 + v^3 = -q$. D'après l'identité $(u + v)^3 = u^3 + v^3 + 3uv(u + v)$, $t = u + v$ est racine de $t^3 + p t + q = 0$. Les deux autres racines cubiques de $u^3$ sont $\omega u$ et $\omega^2 u$&nbsp;; pour que $uv$ reste égal à $-\frac{p}{3}$, elles s'accompagnent de $\omega^2 v$ et $\omega v$, ce qui donne $\omega u + \omega^2 v$ et $\omega^2 u + \omega v$. On obtient ainsi trois racines, et un polynôme de degré $3$ n'en a pas davantage.

</div>

Une équation générale $a x^3 + b x^2 + c x + d = 0$ se ramène à ce cas par le changement de variable $x = t - \frac{b}{3a}$, qui supprime le terme en $x^2$ (on obtient $p = \frac{3ac - b^2}{3a^2}$ et $q = \frac{2b^3 - 9abc + 27a^2 d}{27a^3}$).

Dans la figure suivante, on choisit $p$ et $q$. À gauche, la courbe $y = t^3 + pt + q$&nbsp;; à droite, les trois racines dans le plan complexe. Le texte donne les valeurs intermédiaires de la formule.

<div class="fig">
<div class="fig-titre">Les racines de $t^3 + p t + q$</div>
<p class="fig-ctl"><label for="cd-p">$p$ = <span id="cd-pv" class="badge"></span></label><input type="range" id="cd-p" min="-20" max="20" step="0.5" value="-15"></p>
<p class="fig-ctl"><label for="cd-q">$q$ = <span id="cd-qv" class="badge"></span></label><input type="range" id="cd-q" min="-20" max="20" step="0.5" value="-4"></p>
<p class="fig-ctl"><button type="button" data-cd="-15,-4">t³ = 15t + 4 (Bombelli)</button><button type="button" data-cd="3,-4">t³ + 3t = 4</button><button type="button" data-cd="1,1">t³ + t + 1 = 0</button><button type="button" data-cd="-3,2">t³ − 3t + 2 = 0 (racine double)</button></p>
<svg id="cd-svg" viewBox="0 0 460 250" role="img" aria-label="Courbe d'un polynôme de degré 3 et ses trois racines dans le plan complexe"></svg>
<p class="fig-val" id="cd-val"></p>
</div>
<script>
(function () {
  var sp = document.getElementById('cd-p'), sq = document.getElementById('cd-q'), svg = document.getElementById('cd-svg'), out = document.getElementById('cd-val');
  var LX = 10, LY = 20, RX = 250, S = 200, U = 20;
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function cx(z, d) { var r = fr(z[0], d), i = fr(Math.abs(z[1]), d); if (Math.abs(z[1]) < 0.5 * Math.pow(10, -d)) { return r; } return r + (z[1] < 0 ? ' − ' : ' + ') + i + ' i'; }
  function mul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function div(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
  function cbrt(z) {
    if (Math.abs(z[1]) < 1e-12) { return [Math.cbrt(z[0]), 0]; }
    var r = Math.cbrt(Math.hypot(z[0], z[1])), th = Math.atan2(z[1], z[0]) / 3;
    return [r * Math.cos(th), r * Math.sin(th)];
  }
  function T(x, y, t, col, anc, sz) { return '<text x="' + x + '" y="' + y + '" font-size="' + (sz || 12) + '" text-anchor="' + (anc || 'middle') + '" fill="' + col + '" font-family="Georgia,serif" font-style="italic">' + t + '</text>'; }
  function dessiner() {
    var p = parseFloat(sp.value), q = parseFloat(sq.value), D = q * q / 4 + p * p * p / 27;
    document.getElementById('cd-pv').textContent = fr(p, 1); document.getElementById('cd-qv').textContent = fr(q, 1);
    var sD = D >= 0 ? [Math.sqrt(D), 0] : [0, Math.sqrt(-D)];
    var u3 = [-q / 2 + sD[0], sD[1]];
    if (Math.hypot(u3[0], u3[1]) < 1e-9) { u3 = [-q / 2 - sD[0], -sD[1]]; }
    var u = cbrt(u3), v = Math.hypot(u[0], u[1]) < 1e-9 ? [0, 0] : div([-p / 3, 0], u);
    var w = [-0.5, Math.sqrt(3) / 2], w2 = [-0.5, -Math.sqrt(3) / 2];
    var roots = [add(u, v), add(mul(w, u), mul(w2, v)), add(mul(w2, u), mul(w, v))];
    var h = '<defs><clipPath id="cd-cl"><rect x="' + LX + '" y="' + LY + '" width="' + S + '" height="' + S + '"/></clipPath></defs>';
    h += '<rect x="' + LX + '" y="' + LY + '" width="' + S + '" height="' + S + '" fill="#F8FAFC" stroke="#CBD5E1"/><rect x="' + RX + '" y="' + LY + '" width="' + S + '" height="' + S + '" fill="#F8FAFC" stroke="#CBD5E1"/>' + grilleSvg(LX, LY, S, S, LX + S / 2, LY + S / 2, U, U) + grilleSvg(RX, LY, S, S, RX + S / 2, LY + S / 2, U, U);
    var cx0 = LX + S / 2, cy = LY + S / 2, rx = RX + S / 2, i, d = '';
    h += '<line x1="' + LX + '" y1="' + cy + '" x2="' + (LX + S) + '" y2="' + cy + '" stroke="#94A3B8"/><line x1="' + cx0 + '" y1="' + LY + '" x2="' + cx0 + '" y2="' + (LY + S) + '" stroke="#94A3B8"/><line x1="' + RX + '" y1="' + cy + '" x2="' + (RX + S) + '" y2="' + cy + '" stroke="#94A3B8"/><line x1="' + rx + '" y1="' + LY + '" x2="' + rx + '" y2="' + (LY + S) + '" stroke="#94A3B8"/>';
    for (i = -5; i <= 5; i++) { h += '<line x1="' + (cx0 + i * U) + '" y1="' + (cy - 3) + '" x2="' + (cx0 + i * U) + '" y2="' + (cy + 3) + '" stroke="#94A3B8"/><line x1="' + (rx + i * U) + '" y1="' + (cy - 3) + '" x2="' + (rx + i * U) + '" y2="' + (cy + 3) + '" stroke="#94A3B8"/><line x1="' + (rx - 3) + '" y1="' + (cy + i * U) + '" x2="' + (rx + 3) + '" y2="' + (cy + i * U) + '" stroke="#94A3B8"/>'; if (i !== 0 && i % 2 === 0) { h += T(cx0 + i * U, cy + 15, i, '#64748B', 'middle', 10) + T(rx + i * U, cy + 15, i, '#64748B', 'middle', 10); } }
    for (i = 0; i <= 200; i++) { var x = -5 + i * 0.05, y = x * x * x + p * x + q; d += (i ? 'L' : 'M') + (cx0 + x * U).toFixed(1) + ',' + (cy - y * 3).toFixed(1); }
    h += '<path d="' + d + '" fill="none" stroke="#004D80" stroke-width="2.4" clip-path="url(#cd-cl)"/>';
    h += T(LX + 4, LY + S - 6, 'y = t³ + pt + q', '#004D80', 'start', 11) + T(RX + S - 4, LY + 12, 'plan complexe', '#475569', 'end', 11);
    roots.forEach(function (z) {
      var reel = Math.abs(z[1]) < 1e-6;
      if (reel && Math.abs(z[0]) <= 5.2) { h += '<circle cx="' + (cx0 + z[0] * U).toFixed(1) + '" cy="' + cy + '" r="5" fill="#C2770B" stroke="#fff" stroke-width="1.2"/>'; }
      if (Math.abs(z[0]) <= 5.2 && Math.abs(z[1]) <= 5.2) { h += '<circle cx="' + (rx + z[0] * U).toFixed(1) + '" cy="' + (cy - z[1] * U).toFixed(1) + '" r="5" fill="' + (reel ? '#C2770B' : '#970E53') + '" stroke="#fff" stroke-width="1.2"/>'; }
    });
    svg.innerHTML = h;
    out.innerHTML = 'D = ' + fr(D, 2) + (D > 1e-9 ? ' &gt; 0 : une racine réelle' : D < -1e-9 ? ' &lt; 0 : trois racines réelles' : ' = 0 : racine multiple') + '<br>u³ = ' + cx(u3, 3) + ' &nbsp; u = ' + cx(u, 3) + ' &nbsp; v = ' + cx(v, 3) + '<br>racines : ' + roots.map(function (z) { return cx(z, 3); }).join(' &nbsp;;&nbsp; ');
  }
  [sp, sq].forEach(function (e) { e.addEventListener('input', dessiner); });
  Array.prototype.forEach.call(document.querySelectorAll('button[data-cd]'), function (b) {
    b.addEventListener('click', function () { var v = b.getAttribute('data-cd').split(','); sp.value = v[0]; sq.value = v[1]; dessiner(); });
  });
  dessiner();
})();
</script>

Le cas $t^3 = 15t + 4$ est celui de Bombelli (1572). On vérifie à la main que $t = 4$ est une racine ($64 = 60 + 4$), et pourtant la formule donne $D = 2^2 + \frac{(-15)^3}{27} = -121 < 0$, donc $u^3 = 2 + \sqrt{-121} = 2 + 11\mathrm{i}$. Bombelli a remarqué que $(2 + \mathrm{i})^3 = 2 + 11\mathrm{i}$, donc $u = 2 + \mathrm{i}$ et $v = 2 - \mathrm{i}$, et $t = u + v = 4$&nbsp;: les parties imaginaires se compensent. C'est le <b>casus irreducibilis</b>&nbsp;: pour obtenir un résultat réel avec la formule, il faut passer par les nombres complexes, ce qui est l'une des raisons historiques de leur acceptation.

<details class="encadre">
<summary class="encadre-titre">Del Ferro, Tartaglia, Cardan et Ferrari : une querelle de priorité</summary>
<p>Scipione del Ferro, à Bologne, a résolu vers $1515$ les équations du type $x^3 + px = q$, et a gardé le secret. Niccolò Tartaglia l'a retrouvée en $1535$, à l'occasion d'un défi public. Girolamo Cardan lui a arraché la formule en lui promettant de ne pas la divulguer, puis l'a publiée en $1545$ dans l'<i>Ars Magna</i>, en citant ses sources, ce qui a déclenché une longue querelle. Dans le même livre figure la résolution du quatrième degré, due à Lodovico Ferrari, l'élève de Cardan. Les nombres négatifs n'étaient pas encore acceptés, ce qui obligeait à distinguer une douzaine de cas pour le troisième degré.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Ferrari : ramener le quatrième degré au troisième</summary>
<p>Une équation du quatrième degré se ramène à $x^4 + p x^2 + q x + r = 0$ par un changement de variable. Ferrari l'écrit $x^4 = -p x^2 - q x - r$ et ajoute un paramètre $y$ des deux côtés&nbsp;:
$$\left(x^2 + \frac{p}{2} + y\right)^2 = 2y\,x^2 - q x + \left(\frac{p}{2} + y\right)^2 - r.$$
Le membre de droite est un polynôme du second degré en $x$&nbsp;; c'est un carré parfait quand son discriminant est nul, ce qui donne l'équation $q^2 = 8y\left[\left(\frac{p}{2} + y\right)^2 - r\right]$, du troisième degré en $y$ (la «&nbsp;résolvante&nbsp;»). On la résout par la formule de Cardan, puis l'équation de départ devient $(\text{carré})^2 = (\text{carré})^2$, c'est-à-dire deux équations du second degré.</p>
</details>

<table class="tbl">
<tr><th>degré</th><th>formule en radicaux</th><th>date</th></tr>
<tr><td>1</td><td>$x = -\frac{b}{a}$</td><td>Antiquité</td></tr>
<tr><td>2</td><td>discriminant</td><td>Antiquité, ~1800 av. J.-C.</td></tr>
<tr><td>3</td><td>Cardan</td><td>1545</td></tr>
<tr><td>4</td><td>Ferrari</td><td>1545</td></tr>
<tr><td>$\ge 5$</td><td>aucune en général</td><td>Abel, 1824</td></tr>
</table>

Les méthodes de Cardan et de Ferrari ont le même principe&nbsp;: on ramène le degré $n$ à un degré plus petit par un changement d'inconnue astucieux, jusqu'à retomber sur des équations que l'on sait défaire.

<div class="schema"><div class="sch-wrap" style="align-items:flex-start;gap:1em 3em"><div class="sch-col"><p class="sch-h" style="color:#0B4F7C">on descend</p><span class="sch-box ">degré $4$</span><div class="sch-down"><span>↓</span><span class="sch-n">Ferrari (résolvante)</span></div><span class="sch-box ">degré $3$</span><div class="sch-down"><span>↓</span><span class="sch-n">Cardan ($u^3$ et $v^3$)</span></div><span class="sch-box ">degré $2$</span><div class="sch-down"><span>↓</span><span class="sch-n">carré complété</span></div><span class="sch-box ">degré $1$</span><div class="sch-down"><span>↓</span><span class="sch-n">défaire les opérations</span></div><span class="sch-box ">$x$</span></div><div class="sch-col"><p class="sch-h" style="color:#970E53">on monte</p><span class="sch-box p">degré $5$</span><div class="sch-down"><span>↓</span><span class="sch-n">Lagrange (1770) : la résolvante</span></div><span class="sch-box p">degré $6$</span><p class="sch-n" style="color:#970E53">du degré $5$ est de degré $6$ : la méthode ne descend plus, elle monte</p></div></div><p class="schema-cap">Chaque méthode ramène le degré $n$ à un degré inférieur par un changement d'inconnue astucieux.</p></div>

## Le cinquième degré : Abel, Ruffini et Galois

Après les degrés trois et quatre, on a cherché pendant près de trois siècles une formule pour le degré cinq. La réponse a été négative.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème d'Abel-Ruffini</div>

Il n'existe pas de formule générale qui exprime les racines d'une équation polynomiale de degré $n \ge 5$ à partir de ses coefficients avec les seules opérations $+$, $-$, $\times$, $\div$ et les extractions de racines (les «&nbsp;radicaux&nbsp;»).

</div>

Paolo Ruffini en a proposé une preuve en 1799, jugée incomplète, et Niels Henrik Abel en a donné une preuve complète en 1824. Ce théorème ne dit pas que les équations de degré cinq n'ont pas de racines (le théorème fondamental de l'algèbre en garantit cinq), ni qu'aucune n'est exprimable avec des radicaux&nbsp;: $x^5 - 1 = 0$ ou $x^5 - 2 = 0$ le sont. Il dit qu'aucune formule ne vaut pour toutes.

Pour comprendre pourquoi le degré $5$ est différent, il faut regarder les symétries des racines. Extraire une racine $n$-ième ajoute des symétries cycliques, qui commutent entre elles. Une formule en radicaux correspond donc à une chaîne de groupes, chacun distingué dans le précédent, dont tous les quotients successifs sont commutatifs. Pour les $24$ permutations de quatre racines, cette chaîne existe. Pour les $120$ permutations de cinq racines, elle s'arrête sur $A_5$, qui n'est pas commutatif et ne se décompose plus.

<div class="schema"><div class="sch-wrap" style="align-items:flex-start;gap:1em 3em"><div class="sch-col"><p class="sch-h" style="color:#006C65">équation de degré $4$</p><span class="sch-box g">$S_4$ $(24)$</span><div class="sch-down"><span>↓</span><span class="sch-n">$\mathbb{Z}/2$ <b style="color:#006C65">✓</b></span></div><span class="sch-box g">$A_4$ $(12)$</span><div class="sch-down"><span>↓</span><span class="sch-n">$\mathbb{Z}/3$ <b style="color:#006C65">✓</b></span></div><span class="sch-box g">$V_4$ $(4)$</span><div class="sch-down"><span>↓</span><span class="sch-n">$V_4$ <b style="color:#006C65">✓</b></span></div><span class="sch-box g">$\{e\}$ $(1)$</span><p class="sch-n" style="color:#006C65">tous les quotients sont commutatifs</p></div><div class="sch-col"><p class="sch-h" style="color:#970E53">équation de degré $5$</p><span class="sch-box p">$S_5$ $(120)$</span><div class="sch-down"><span>↓</span><span class="sch-n">$\mathbb{Z}/2$ <b style="color:#006C65">✓</b></span></div><span class="sch-box p">$A_5$ $(60)$</span><div class="sch-down"><span>↓</span><span class="sch-n">$A_5$ <b style="color:#970E53">✗</b></span></div><span class="sch-box p">$\{e\}$ $(1)$</span><p class="sch-n" style="color:#970E53">$A_5$ n'a aucun sous-groupe distingué autre que $\{e\}$ et lui-même, et n'est pas commutatif : la chaîne ne peut pas descendre</p></div></div><p class="schema-cap">Une formule en radicaux correspond à une chaîne de sous-groupes dont chaque quotient est commutatif. Elle existe pour $S_4$ et s'arrête à $A_5$ pour $S_5$.</p></div>

<div class="bloc bloc-def">
<div class="bloc-titre">Résolubilité par radicaux (Galois)</div>

Évariste Galois (1830-1832) a associé à chaque équation un groupe fini de permutations de ses racines, son **groupe de Galois**. L'équation est résoluble par radicaux si et seulement si ce groupe est **résoluble** (on peut le construire par une suite de groupes dont les quotients successifs sont commutatifs). Le groupe de toutes les permutations de $n$ objets, $S_n$, est résoluble pour $n \le 4$ et ne l'est plus pour $n \ge 5$.

</div>

Le groupe de Galois d'une équation «&nbsp;générique&nbsp;» de degré $n$ est $S_n$, d'où l'impossibilité pour $n \ge 5$. Un exemple concret est $x^5 - x - 1 = 0$, dont le groupe de Galois est $S_5$&nbsp;: aucune expression à base de radicaux ne donne sa racine réelle, qui vaut environ $1{,}1673$. Le groupe $A_5$ des permutations paires de cinq objets, de $60$ éléments, est le plus petit groupe non commutatif sans sous-groupe distingué non trivial («&nbsp;simple&nbsp;»)&nbsp;; c'est aussi le groupe des rotations de l'icosaèdre. Voir la page sur les <a href="../groupes/">groupes</a>.

<details class="encadre">
<summary class="encadre-titre">Résoudre le cinquième degré malgré tout</summary>
<p>L'impossibilité ne concerne que les radicaux. En 1858, Charles Hermite a montré qu'on peut résoudre l'équation générale du cinquième degré avec des fonctions elliptiques, après l'avoir ramenée à la forme $x^5 - x + a = 0$ (forme de Bring-Jerrard). Et l'on peut toujours calculer les racines avec autant de décimales qu'on veut, par des méthodes numériques comme celle de la section suivante. Le théorème d'Abel est aussi une réussite de la méthode de Galois&nbsp;: pour comprendre une équation, on étudie la symétrie de ses racines, ce qui est à l'origine de la théorie des groupes.</p>
</details>

## Le théorème fondamental de l'algèbre

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de d'Alembert-Gauss</div>

Tout polynôme non constant à coefficients complexes admet au moins une racine complexe. Par conséquent, un polynôme de degré $n$ s'écrit
$$P(z) = a_n (z - z_1)(z - z_2)\cdots(z - z_n),$$
où $z_1, \dots, z_n$ sont ses $n$ racines complexes, comptées avec leur multiplicité.

</div>

Le résultat a été énoncé par d'Alembert en 1746, et démontré avec une rigueur croissante par Gauss, dont la thèse de 1799 donne la première preuve, et par Argand en 1806. Il fait des nombres complexes un corps «&nbsp;algébriquement clos&nbsp;»&nbsp;: aucune équation polynomiale n'oblige à inventer de nouveaux nombres. On peut aussi le démontrer en [comptant des tours](../../complexes/contours/#tours).

<details class="encadre">
<summary class="encadre-titre">Pourquoi y a-t-il toujours une racine&nbsp;?</summary>
<p>Voici l'idée de la preuve d'Argand. Quand $|z|$ est grand, $|P(z)|$ est grand (c'est le terme de plus haut degré qui domine), donc la fonction $z \mapsto |P(z)|$ atteint un minimum en un point $z_0$. Supposons $P(z_0) \neq 0$. Au voisinage de $z_0$, $P(z) \approx P(z_0) + c\,(z - z_0)^k$, où $c \neq 0$ et $k \ge 1$ est le premier degré non nul du développement. Pour $z = z_0 + h\,\mathrm{e}^{\mathrm{i}\theta}$ avec $h$ petit, le terme correctif $c\,h^k \mathrm{e}^{\mathrm{i}k\theta}$ a pour argument $\arg c + k\theta$, qui parcourt toutes les directions quand $\theta$ varie. On peut donc le diriger vers l'origine, à l'opposé de $P(z_0)$&nbsp;: $|P|$ descend alors en dessous de son minimum. Cette contradiction montre que $P(z_0) = 0$.</p>
<div class="schema"><div class="sch-wrap" style="align-items:center"><div class="sch-card" style="--w:270px"><p class="sch-h">plan des $z$</p><div class="sch-fig" style="--w:270px"><svg viewBox="0 0 280 190" role="img" aria-label="Petit cercle autour de z0"><rect x="0" y="0" width="280" height="190" rx="6" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><circle cx="140" cy="95" r="62" fill="#fff" stroke="#0B4F7C" stroke-width="2" stroke-dasharray="5 4"/><defs><marker id="s9m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0B4F7C"/></marker></defs><line x1="140" y1="95" x2="184.5" y2="58.1" stroke="#0B4F7C" stroke-width="1.8" marker-end="url(#s9m)"/><circle cx="140" cy="95" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><circle cx="187.5" cy="55.1" r="4" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l e" style="left:47.86%;top:58.42%">$z_0$</span><span class="sch-l s" style="left:69.82%;top:24.81%;color:#0B4F7C">$z$</span></div><p class="sch-n">petit cercle de rayon $h$ autour de $z_0$</p></div><span class="sch-arr2" style="font-size:1.2em">→<span class="sch-n">$P$</span></span><div class="sch-card" style="--w:300px"><p class="sch-h">plan des valeurs $P(z)$</p><div class="sch-fig" style="--w:300px"><svg viewBox="0 0 300 220" role="img" aria-label="Image du petit cercle"><rect x="0" y="0" width="300" height="220" rx="6" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><line x1="30" y1="192" x2="200" y2="102" stroke="#64748B" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="200" cy="102" r="80.8" fill="none" stroke="#970E53" stroke-width="2.2" stroke-dasharray="5 4"/><circle cx="30" cy="192" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><circle cx="200" cy="102" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><circle cx="128.6" cy="139.8" r="5.5" fill="#970E53" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:10.00%;top:93.64%">$0$</span><span class="sch-l s" style="left:69.33%;top:40.91%">$P(z_0)$</span><span class="sch-l e" style="left:40.20%;top:57.18%;color:#970E53">plus près de $0$</span><span class="sch-l s" style="left:58.10%;top:62.23%;color:#64748B">$|P(z_0)|$</span></div><p class="sch-n" style="color:#970E53">image : le cercle, parcouru $k$ fois</p></div></div><p class="schema-cap">Près de $z_0$, $P(z) \approx P(z_0) + c\,(z - z_0)^k$ : quand $z$ fait un tour sur un petit cercle, $P(z)$ fait $k$ tours autour de $P(z_0)$, et passe donc en un point plus proche de $0$ que $P(z_0)$.</p></div>
</details>

<div class="bloc bloc-prop">
<div class="bloc-titre">Racines conjuguées</div>

Si les coefficients de $P$ sont réels et si $z$ est une racine, alors son conjugué $\overline{z}$ est aussi une racine, avec la même multiplicité. Ainsi, les racines non réelles d'un polynôme réel vont par paires conjuguées, et un polynôme réel de degré impair a au moins une racine réelle.

</div>

La raison est que $P(\overline{z}) = \overline{P(z)}$ quand les coefficients sont réels. Il en résulte que tout polynôme réel se factorise en polynômes réels de degré $1$ et $2$ (un facteur du second degré $(z - w)(z - \overline{w})$ pour chaque paire de racines conjuguées).

Les racines de $z^n - 1$, les **racines $n$-ièmes de l'unité**, sont les sommets d'un polygone régulier inscrit dans le cercle unité, et leur somme est nulle (c'est une relation de Viète, puisque $z^n - 1$ n'a pas de terme en $z^{n-1}$). La page [Le plan complexe](../../complexes/plan/#racines-de-lunité) les étudie, avec leurs puissances, leurs racines primitives, la constructibilité des polygones et le lien avec la transformée de Fourier rapide.

### Explorateur de racines

Dans la figure suivante, on choisit un polynôme à coefficients réels, de degré au plus $6$. Le plan complexe montre ses racines, calculées numériquement (méthode de Durand-Kerner). Les racines réelles sont en orange, les autres en rose, et le cercle pointillé est le cercle unité. En changeant un coefficient, on voit les racines bouger&nbsp;: elles se rencontrent sur l'axe réel puis quittent l'axe par paires conjuguées.

<div class="fig">
<div class="fig-titre">Explorateur de racines</div>
<p class="fig-ctl"><label>Degré&nbsp;: <select id="ex-deg"><option>1</option><option>2</option><option selected>3</option><option>4</option><option>5</option><option>6</option></select></label></p>
<p class="fig-ctl" id="ex-coef"></p>
<p class="fig-ctl"><button type="button" data-ex="1,0,1">x²+1</button><button type="button" data-ex="1,0,0,-1">x³−1</button><button type="button" data-ex="1,0,0,0,1">x⁴+1</button><button type="button" data-ex="1,0,0,0,-1,-1">x⁵−x−1</button><button type="button" data-ex="1,-6,11,-6">(x−1)(x−2)(x−3)</button><button type="button" data-ex="1,0,0,0,0,0,-1">x⁶−1</button></p>
<svg id="ex-svg" viewBox="0 0 460 330" role="img" aria-label="Racines complexes d'un polynôme à coefficients réels"></svg>
<p class="fig-val" id="ex-val"></p>
</div>
<script>
(function () {
  var sel = document.getElementById('ex-deg'), box = document.getElementById('ex-coef'), svg = document.getElementById('ex-svg'), out = document.getElementById('ex-val');
  var coefs = [1, 0, 0, -1], ins = [];
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function sup(n) { return n === 0 ? '' : n === 1 ? 'x' : 'x<sup>' + n + '</sup>'; }
  function construire() {
    var d = parseInt(sel.value, 10), i; box.innerHTML = ''; ins = [];
    for (i = 0; i <= d; i++) {
      var lab = document.createElement('label'); lab.className = 'coef';
      lab.innerHTML = (sup(d - i) || '1') + ' <input type="number" step="0.5" value="' + (coefs[i] !== undefined ? coefs[i] : 0) + '">';
      box.appendChild(lab); ins.push(lab.querySelector('input'));
      lab.querySelector('input').addEventListener('input', dessiner);
    }
  }
  function racines(c) {
    var n = c.length - 1; if (n < 1) { return []; }
    var a = c.map(function (v) { return v / c[0]; }), R = 1 + Math.max.apply(null, a.slice(1).map(Math.abs)), z = [], k, it, i, j;
    for (k = 0; k < n; k++) { var th = 2 * Math.PI * k / n + 0.4; z.push([0.5 * Math.min(R, 3) * Math.cos(th), 0.5 * Math.min(R, 3) * Math.sin(th)]); }
    for (it = 0; it < 600; it++) {
      var md = 0;
      for (i = 0; i < n; i++) {
        var pr = 1, pi = 0, nr, ni;
        for (j = 1; j <= n; j++) { nr = pr * z[i][0] - pi * z[i][1] + a[j]; ni = pr * z[i][1] + pi * z[i][0]; pr = nr; pi = ni; }
        var dr = 1, di = 0;
        for (j = 0; j < n; j++) { if (j === i) { continue; } var xr = z[i][0] - z[j][0], xi = z[i][1] - z[j][1]; nr = dr * xr - di * xi; ni = dr * xi + di * xr; dr = nr; di = ni; }
        var den = dr * dr + di * di; if (den < 1e-300) { continue; }
        var qr = (pr * dr + pi * di) / den, qi = (pi * dr - pr * di) / den;
        z[i][0] -= qr; z[i][1] -= qi; md = Math.max(md, Math.hypot(qr, qi));
      }
      if (md < 1e-15) { break; }
    }
    return z.map(function (w) { return [Math.abs(w[0]) < 1e-7 ? 0 : w[0], Math.abs(w[1]) < 1e-6 ? 0 : w[1]]; });
  }
  function cx(z) { var r = fr(z[0], 3); if (z[1] === 0) { return r; } return r + (z[1] < 0 ? ' − ' : ' + ') + fr(Math.abs(z[1]), 3) + ' i'; }
  function dessiner() {
    var c = ins.map(function (e) { var v = parseFloat(e.value); return isFinite(v) ? v : 0; });
    coefs = c.slice();
    while (c.length > 1 && c[0] === 0) { c.shift(); }
    var z = racines(c), m = 1.5, i;
    z.forEach(function (w) { m = Math.max(m, 1.25 * Math.hypot(w[0], w[1])); });
    m = Math.min(m, 40);
    var X0 = 80, Y0 = 15, S = 300, sc = S / (2 * m), cxp = X0 + S / 2, cyp = Y0 + S / 2, h = '<rect x="' + X0 + '" y="' + Y0 + '" width="' + S + '" height="' + S + '" fill="#F8FAFC" stroke="#CBD5E1"/>' + grilleSvg(X0, Y0, S, S, X0 + S / 2, Y0 + S / 2, sc * (m > 12 ? 10 : m > 6 ? 5 : m > 3 ? 2 : 1), sc * (m > 12 ? 10 : m > 6 ? 5 : m > 3 ? 2 : 1));
    h += '<line x1="' + X0 + '" y1="' + cyp + '" x2="' + (X0 + S) + '" y2="' + cyp + '" stroke="#94A3B8"/><line x1="' + cxp + '" y1="' + Y0 + '" x2="' + cxp + '" y2="' + (Y0 + S) + '" stroke="#94A3B8"/>';
    h += '<circle cx="' + cxp + '" cy="' + cyp + '" r="' + sc + '" fill="none" stroke="#94A3B8" stroke-dasharray="4 4"/>';
    var step = m > 12 ? 10 : m > 6 ? 5 : m > 3 ? 2 : 1;
    for (i = -Math.floor(m / step) * step; i <= m; i += step) { if (i !== 0) { h += '<line x1="' + (cxp + i * sc) + '" y1="' + (cyp - 3) + '" x2="' + (cxp + i * sc) + '" y2="' + (cyp + 3) + '" stroke="#94A3B8"/><text x="' + (cxp + i * sc) + '" y="' + (cyp + 15) + '" font-size="10" text-anchor="middle" fill="#64748B" font-family="Georgia,serif">' + i + '</text><line x1="' + (cxp - 3) + '" y1="' + (cyp - i * sc) + '" x2="' + (cxp + 3) + '" y2="' + (cyp - i * sc) + '" stroke="#94A3B8"/><text x="' + (cxp + 8) + '" y="' + (cyp - i * sc + 3) + '" font-size="10" fill="#64748B" font-family="Georgia,serif">' + i + 'i</text>'; } }
    h += '<text x="' + (X0 + S - 4) + '" y="' + (cyp - 5) + '" font-size="11" text-anchor="end" fill="#64748B" font-family="Georgia,serif" font-style="italic">Re</text><text x="' + (cxp - 6) + '" y="' + (Y0 + 12) + '" font-size="11" text-anchor="end" fill="#64748B" font-family="Georgia,serif" font-style="italic">Im</text>';
    z.forEach(function (w) { h += '<circle cx="' + (cxp + w[0] * sc).toFixed(1) + '" cy="' + (cyp - w[1] * sc).toFixed(1) + '" r="5.5" fill="' + (w[1] === 0 ? '#C2770B' : '#970E53') + '" stroke="#fff" stroke-width="1.4"/>'; });
    svg.innerHTML = h;
    if (c.length < 2) { out.textContent = 'Polynôme constant : pas de racine.'; return; }
    var n = c.length - 1, s = [0, 0], p = [1, 0];
    z.forEach(function (w) { s[0] += w[0]; s[1] += w[1]; p = [p[0] * w[0] - p[1] * w[1], p[0] * w[1] + p[1] * w[0]]; });
    out.innerHTML = 'degré ' + n + ', racines : ' + z.map(cx).join(' &nbsp;;&nbsp; ') + '<br>somme = ' + fr(s[0], 3) + ' &nbsp; −a<sub>n−1</sub>/a<sub>n</sub> = ' + fr(-(c[1] || 0) / c[0], 3) + ' &nbsp; produit = ' + fr(p[0], 3) + ' &nbsp; (−1)<sup>n</sup>a<sub>0</sub>/a<sub>n</sub> = ' + fr((n % 2 ? -1 : 1) * c[n] / c[0], 3);
  }
  sel.addEventListener('change', function () { construire(); dessiner(); });
  Array.prototype.forEach.call(document.querySelectorAll('button[data-ex]'), function (b) {
    b.addEventListener('click', function () { coefs = b.getAttribute('data-ex').split(',').map(Number); sel.value = coefs.length - 1; construire(); dessiner(); });
  });
  construire(); dessiner();
})();
</script>

## Calculer quand les formules ne suffisent plus : la méthode de Newton

Même quand une formule existe, elle est souvent peu pratique, et pour le degré cinq ou plus elle n'existe pas. On calcule alors les racines par approximations successives.

Près d'un point, une courbe ressemble à sa tangente, et une droite est un objet dont on sait trouver le zéro. L'idée est de remplacer $f$ par sa tangente en $x_n$, de chercher où cette tangente coupe l'axe, puis de recommencer. La tangente en $x_n$ a pour équation $y = f(x_n) + f'(x_n)(x - x_n)$&nbsp;; elle s'annule en $x = x_n - \frac{f(x_n)}{f'(x_n)}$.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:460px"><svg viewBox="0 0 460 290" role="img" aria-label="Un pas de la méthode de Newton"><defs><marker id="s12m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="10" y1="200" x2="450" y2="200" stroke="#94A3B8" stroke-width="1.4" marker-end="url(#s12m)"/><polyline points="40,240 46,238.4 52,236.7 58,235.1 64,233.3 70,231.6 76,229.8 82,228 88,226.2 94,224.3 100,222.4 106,220.5 112,218.5 118,216.5 124,214.5 130,212.4 136,210.3 142,208.2 148,206 154,203.8 160,201.6 166,199.3 172,197.1 178,194.7 184,192.4 190,190 196,187.6 202,185.1 208,182.7 214,180.1 220,177.6 226,175 232,172.4 238,169.8 244,167.1 250,164.4 256,161.7 262,158.9 268,156.1 274,153.3 280,150.4 286,147.5 292,144.6 298,141.6 304,138.6 310,135.6 316,132.5 322,129.5 328,126.3 334,123.2 340,120 346,116.8 352,113.5 358,110.3 364,106.9 370,103.6 376,100.2 382,96.8 388,93.4 394,89.9 400,86.4 406,82.9 412,79.3 418,75.7 424,72.1 430,68.4" fill="none" stroke="#0B4F7C" stroke-width="2.6"/><line x1="160" y1="216" x2="400" y2="88" stroke="#970E53" stroke-width="2.2"/><line x1="145" y1="208" x2="226" y2="175.6" stroke="#D9A0BE" stroke-width="1.8"/><line x1="340" y1="200" x2="340" y2="120" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="190" y1="200" x2="190" y2="190" stroke="#B7C0CC" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="340" cy="120" r="5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="190" cy="190" r="4" fill="#D9A0BE" stroke="#fff" stroke-width="1.5"/><circle cx="340" cy="200" r="5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><circle cx="190" cy="200" r="5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="164.3" cy="200" r="4" fill="#fff" stroke="#006C65" stroke-width="2"/><line x1="337" y1="252" x2="193" y2="252" stroke="#64748B" stroke-width="1.4" marker-end="url(#s12m)"/></svg><span class="sch-l s" style="left:75.65%;top:55.17%;color:#64748B">$f(x_n)$</span><span class="sch-l" style="left:73.91%;top:74.48%">$x_n$</span><span class="sch-l" style="left:43.04%;top:74.48%;color:#970E53">$x_{n+1}$</span><span class="sch-l" style="left:32.23%;top:80.69%;color:#006C65">$\sqrt{2}$</span><span class="sch-l e" style="left:71.30%;top:33.79%;color:#970E53">tangente en $x_n$</span><span class="sch-l e" style="left:97.39%;top:17.24%;color:#0B4F7C">$y \mathord{=} f(x)$</span><span class="sch-l" style="left:57.61%;top:93.79%;color:#64748B">$\dfrac{f(x_n)}{f'(x_n)}$</span></div></div><div class="sch-txt" style="--w:420px"><p>la tangente en $x_n$ a pour pente $f'(x_n)$ et coupe l'axe en $x_n - \dfrac{f(x_n)}{f'(x_n)}$</p><p class="sch-n">ici $f(x) = x^2 - 2$ : $x_n = 2$ donne $x_{n+1} = 1{,}5$</p></div><p class="schema-cap">Un pas de la méthode de Newton pour $f(x) = x^2 - 2$ : on remplace la courbe par sa tangente, dont on sait trouver le zéro, puis on recommence à partir de ce zéro.</p></div>

<div class="bloc bloc-def">
<div class="bloc-titre">Méthode de Newton</div>

Pour résoudre $f(x) = 0$, on part d'une valeur $x_0$ proche d'une racine et l'on construit
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
Géométriquement, $x_{n+1}$ est l'abscisse du point où la **tangente** à la courbe en $x_n$ coupe l'axe des abscisses.

</div>

<div class="bloc bloc-prop">
<div class="bloc-titre">Convergence quadratique</div>

Si $r$ est une racine simple de $f$ ($f(r) = 0$ et $f'(r) \neq 0$), et si $x_0$ est assez proche de $r$, alors la suite $(x_n)$ converge vers $r$, et l'erreur est élevée au carré à chaque pas&nbsp;: $|x_{n+1} - r| \le C|x_n - r|^2$.

</div>

Le nombre de décimales exactes double environ à chaque itération. Pour $f(x) = x^2 - 2$, la méthode donne $x_{n+1} = \frac{1}{2}\left(x_n + \frac{2}{x_n}\right)$, la méthode de Héron (ou «&nbsp;babylonienne&nbsp;») pour $\sqrt{2}$&nbsp;:

<table class="tbl">
<tr><th>$n$</th><th>$x_n$</th><th>valeur approchée</th><th>erreur $x_n - \sqrt{2}$</th></tr>
<tr><td>$0$</td><td>$1$</td><td>$1{,}0000000$</td><td>$-4 \times 10^{-1}$</td></tr>
<tr><td>$1$</td><td>$\frac{3}{2}$</td><td>$1{,}5000000$</td><td>$9 \times 10^{-2}$</td></tr>
<tr><td>$2$</td><td>$\frac{17}{12}$</td><td>$1{,}4166667$</td><td>$2{,}5 \times 10^{-3}$</td></tr>
<tr><td>$3$</td><td>$\frac{577}{408}$</td><td>$1{,}4142157$</td><td>$2{,}1 \times 10^{-6}$</td></tr>
<tr><td>$4$</td><td>$\frac{665857}{470832}$</td><td>$1{,}4142136$</td><td>$1{,}6 \times 10^{-12}$</td></tr>
</table>

L'exposant de l'erreur double à chaque ligne, comme le dit le théorème&nbsp;: ici $x_{n+1} - \sqrt{2} \approx \frac{(x_n - \sqrt{2})^2}{2\sqrt{2}}$. Dans la figure suivante, on choisit une équation et un point de départ, puis on déroule les itérations&nbsp;: chaque tangente (en rose) donne le point suivant.

<div class="fig">
<div class="fig-titre">La méthode de Newton pas à pas</div>
<p class="fig-ctl"><label for="nw-p">Équation&nbsp;:</label><select id="nw-p" class="sel-seul"><option value="0">x³ − 2x − 5 = 0 (l'exemple de Newton, 1669)</option><option value="1">x² − 2 = 0</option><option value="2">x³ − x − 1 = 0</option></select></p>
<p class="fig-ctl"><label for="nw-x">Point de départ x₀ = <span id="nw-xv" class="badge"></span></label><input type="range" id="nw-x" min="1" max="3.4" step="0.1" value="3"></p>
<p class="fig-ctl"><button type="button" id="nw-1">Itération suivante</button><button type="button" id="nw-5">+ 5 itérations</button><button type="button" id="nw-0">Recommencer</button></p>
<svg id="nw-svg" viewBox="0 0 460 260" role="img" aria-label="La méthode de Newton : tangentes successives à la courbe"></svg>
<p class="fig-val" id="nw-val"></p>
</div>
<script>
(function () {
  var P = [
    { f: function (x) { return x * x * x - 2 * x - 5; }, d: function (x) { return 3 * x * x - 2; }, x0: 1, x1: 3.4, y0: -8, y1: 32, dep: 3, pas: 0.1, nom: 'x³ − 2x − 5' },
    { f: function (x) { return x * x - 2; }, d: function (x) { return 2 * x; }, x0: 0.3, x1: 3, y0: -2.5, y1: 7, dep: 3, pas: 0.1, nom: 'x² − 2' },
    { f: function (x) { return x * x * x - x - 1; }, d: function (x) { return 3 * x * x - 1; }, x0: 0.7, x1: 2.2, y0: -2, y1: 8, dep: 2, pas: 0.1, nom: 'x³ − x − 1' }
  ];
  var sp = document.getElementById('nw-p'), sx = document.getElementById('nw-x'), svg = document.getElementById('nw-svg'), out = document.getElementById('nw-val'), xv = document.getElementById('nw-xv');
  var it = [];
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function cur() { return P[parseInt(sp.value, 10)]; }
  function racine(p) { var x = p.dep, i; for (i = 0; i < 80; i++) { x -= p.f(x) / p.d(x); } return x; }
  function reset() { var p = cur(); it = [parseFloat(sx.value)]; dessiner(); }
  function regler() { var p = cur(); sx.min = p.x0; sx.max = p.x1; sx.step = p.pas; sx.value = p.dep; reset(); }
  function suivant() { var p = cur(), x = it[it.length - 1], d = p.d(x); if (!isFinite(d) || Math.abs(d) < 1e-12 || it.length > 40) { return; } it.push(x - p.f(x) / d); }
  function dessiner() {
    var p = cur(), X0 = 40, X1 = 450, Y0 = 20, Y1 = 225, i, h = '';
    xv.textContent = fr(parseFloat(sx.value), 1);
    function px(x) { return X0 + (x - p.x0) / (p.x1 - p.x0) * (X1 - X0); }
    function py(y) { return Y1 - (y - p.y0) / (p.y1 - p.y0) * (Y1 - Y0); }
    h += '<defs><clipPath id="nw-cl"><rect x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - Y0) + '"/></clipPath></defs><rect x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - Y0) + '" fill="#F8FAFC" stroke="#CBD5E1"/>' + grilleSvg(X0, Y0, X1 - X0, Y1 - Y0, px(0), py(0), px(1) - px(0), (py(0) - py((p.y1 - p.y0) / 8))) ;
    h += '<g clip-path="url(#nw-cl)"><line x1="' + X0 + '" y1="' + py(0).toFixed(1) + '" x2="' + X1 + '" y2="' + py(0).toFixed(1) + '" stroke="#64748B" stroke-width="1.2"/>';
    var d = '';
    for (i = 0; i <= 200; i++) { var x = p.x0 + (p.x1 - p.x0) * i / 200; d += (i ? 'L' : 'M') + px(x).toFixed(1) + ',' + py(p.f(x)).toFixed(1); }
    h += '<path d="' + d + '" fill="none" stroke="#004D80" stroke-width="2.4"/>';
    var r = racine(p);
    for (i = 0; i < it.length; i++) {
      var xi = it[i], yi = p.f(xi), last = i === it.length - 1, col = last ? '#970E53' : '#E2A8C2';
      h += '<line x1="' + px(xi).toFixed(1) + '" y1="' + py(0).toFixed(1) + '" x2="' + px(xi).toFixed(1) + '" y2="' + py(yi).toFixed(1) + '" stroke="#94A3B8" stroke-dasharray="3 3"/>';
      if (!last) { h += '<line x1="' + px(xi).toFixed(1) + '" y1="' + py(yi).toFixed(1) + '" x2="' + px(it[i + 1]).toFixed(1) + '" y2="' + py(0).toFixed(1) + '" stroke="' + col + '" stroke-width="1.6"/>'; }
      h += '<circle cx="' + px(xi).toFixed(1) + '" cy="' + py(0).toFixed(1) + '" r="' + (last ? 5 : 3.5) + '" fill="' + (last ? '#970E53' : '#C2770B') + '" stroke="#fff"/>';
    }
    h += '</g>';
    h += '<circle cx="' + px(r).toFixed(1) + '" cy="' + py(0).toFixed(1) + '" r="4" fill="none" stroke="#006C65" stroke-width="2"/>';
    [Math.ceil(p.x0), Math.ceil(p.x0) + 1, Math.ceil(p.x0) + 2].forEach(function (t) { if (t <= p.x1) { h += '<text x="' + px(t).toFixed(1) + '" y="' + (Y1 + 15) + '" font-size="11" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + t + '</text>'; } });
    svg.innerHTML = h;
    var rows = it.slice(0, 9).map(function (x, k) { return 'x<sub>' + k + '</sub> = ' + fr(x, 10) + ' (erreur ' + Math.abs(x - r).toExponential(1).replace('.', ',').replace('e-', ' × 10⁻').replace('e+', ' × 10') + ')'; });
    out.innerHTML = 'racine ≈ ' + fr(r, 10) + (it.length > 9 ? '<br>… ' : '<br>') + rows.slice(Math.max(0, rows.length - 3)).join('<br>');
  }
  sp.addEventListener('change', regler);
  sx.addEventListener('input', reset);
  document.getElementById('nw-1').addEventListener('click', function () { suivant(); dessiner(); });
  document.getElementById('nw-5').addEventListener('click', function () { for (var k = 0; k < 5; k++) { suivant(); } dessiner(); });
  document.getElementById('nw-0').addEventListener('click', reset);
  regler();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">Newton, Raphson et l'équation du cinquième degré</summary>
<p>Isaac Newton a présenté la méthode vers $1669$ sur l'équation $y^3 - 2y - 5 = 0$, qui est devenue l'exemple classique, et John Wallis l'a publiée en $1685$. Joseph Raphson en a donné en $1690$ une version simplifiée, la forme itérative que l'on utilise aujourd'hui. Cette méthode calcule sans difficulté les racines du quintique $x^5 - x - 1 = 0$, dont le théorème d'Abel dit qu'aucune formule n'exprime la racine&nbsp;: le calcul numérique ne se soucie pas de la résolubilité par radicaux.</p>
</details>

### Quand Newton hésite : les bassins fractals

Dans le plan complexe, la méthode de Newton s'applique au même titre. Chaque racine attire les points de départ qui convergent vers elle, son **bassin d'attraction**. Pour $z^2 - 1$, la frontière entre les deux bassins est une droite. Pour le troisième degré, Arthur Cayley a posé en 1879 la question de la forme des bassins, et c'est à partir des années 1980 que les ordinateurs en ont révélé la structure fractale&nbsp;: la frontière est une courbe infiniment découpée, où les trois bassins se touchent en chaque point.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:240px"><p class="sch-h">$z^2 - 1$</p><div class="sch-fig" style="--w:240px"><svg viewBox="0 0 240 150" role="img" aria-label="Deux demi-plans"><clipPath id="s13a"><rect x="0" y="0" width="240" height="150"/></clipPath><rect x="0" y="0" width="120" height="150" fill="#FBE9CB"/><rect x="120" y="0" width="120" height="150" fill="#DCE8F4"/><line x1="0" y1="75" x2="240" y2="75" stroke="#94A3B8" stroke-width="1.2"/><line x1="120" y1="0" x2="120" y2="150" stroke="#970E53" stroke-width="2" stroke-dasharray="5 4"/><circle cx="60" cy="75" r="5.5" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="180" cy="75" r="5.5" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:25.00%;top:65.33%;color:#B8680A">$-1$</span><span class="sch-l" style="left:75.00%;top:65.33%;color:#0B4F7C">$1$</span></div><p class="sch-n" style="color:#970E53">frontière : une droite</p></div><div class="sch-card" style="--w:240px"><p class="sch-h">$z^3 - 1$</p><div class="sch-fig" style="--w:240px"><svg viewBox="0 0 240 150" role="img" aria-label="Trois secteurs"><clipPath id="s13b"><rect x="0" y="0" width="240" height="150"/></clipPath><g clip-path="url(#s13b)"><polygon points="120,75 270,334.8 312.8,304.8 349.8,267.8 379.8,225 401.9,177.6 415.4,127.1 420,75 415.4,22.9 401.9,-27.6 379.8,-75 349.8,-117.8 312.8,-154.8 270,-184.8" fill="#DCE8F4"/><polygon points="120,75 270,-184.8 222.6,-206.9 172.1,-220.4 120,-225 67.9,-220.4 17.4,-206.9 -30,-184.8 -72.8,-154.8 -109.8,-117.8 -139.8,-75 -161.9,-27.6 -175.4,22.9 -180,75" fill="#FBE9CB"/><polygon points="120,75 -180,75 -175.4,127.1 -161.9,177.6 -139.8,225 -109.8,267.8 -72.8,304.8 -30,334.8 17.4,356.9 67.9,370.4 120,375 172.1,370.4 222.6,356.9 270,334.8" fill="#F6DCE8"/></g><line x1="120" y1="75" x2="185" y2="-37.6" stroke="#970E53" stroke-width="2" stroke-dasharray="5 4"/><line x1="120" y1="75" x2="-10" y2="75" stroke="#970E53" stroke-width="2" stroke-dasharray="5 4"/><line x1="120" y1="75" x2="185" y2="187.6" stroke="#970E53" stroke-width="2" stroke-dasharray="5 4"/><circle cx="172" cy="75" r="5.5" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="30" r="5.5" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="120" r="5.5" fill="#970E53" stroke="#fff" stroke-width="1.5"/></svg></div><p class="sch-n" style="color:#970E53">trois secteurs de $120^\circ$ ?</p></div></div><p class="schema-cap">Chaque couleur est l'ensemble des points qui conduisent à la racine de même couleur. Pour $z^2 - 1$, la symétrie fixe la frontière. Pour $z^3 - 1$, les trois secteurs de $120^\circ$ sont ce que la symétrie suggère.</p></div>

Dans la figure suivante, chaque point du plan est coloré selon la racine vers laquelle la méthode de Newton converge quand on part de ce point, et plus pâle quand la convergence est lente. Les points en gris ardoise ne convergent pas&nbsp;: pour $z^3 - 2z + 2$, le point $0$ est attiré par un cycle $0 \to 1 \to 0$ et n'atteint jamais de racine.

<div class="fig" style="max-width:46rem">
<div class="fig-titre">Bassins d'attraction de la méthode de Newton</div>
<p class="fig-ctl"><label for="nf-p">Polynôme&nbsp;:</label><select id="nf-p" class="sel-seul"><option value="0">z³ − 1</option><option value="1">z⁴ − 1</option><option value="2">z⁵ − 1</option><option value="3">z³ − 2z + 2 (un cycle de période 2)</option><option value="4">z⁵ − z − 1 (aucune formule)</option></select></p>
<canvas id="nf-cv" width="420" height="420" role="img" aria-label="Bassins d'attraction de la méthode de Newton dans le plan complexe, que l'on peut déplacer et agrandir à volonté" style="touch-action:none;cursor:grab;width:min(100%,680px,86vh);max-width:none;"></canvas>
<p class="fig-ctl"><button type="button" id="nf-pl">Plonger ▶</button><button type="button" id="nf-zp">Zoom +</button><button type="button" id="nf-zm">Zoom −</button><button type="button" id="nf-r">Vue initiale</button></p>
<p class="fig-val" id="nf-val"></p>
<p class="fig-val note">La limite de zoom correspond à la limite de précision des nombres à virgule flottante (environ 16 chiffres significatifs, soit un grossissement de l'ordre de 10¹² à 10¹⁴).</p>
</div>
<script>
(function () {
  var cv = document.getElementById('nf-cv'), sel = document.getElementById('nf-p'), ctx = cv.getContext('2d'), out = document.getElementById('nf-val'), btnPl = document.getElementById('nf-pl');
  var T = 128, R0 = 3, LMAX = 50, W = 420;
  var POL = [[1, 0, 0, -1], [1, 0, 0, 0, -1], [1, 0, 0, 0, 0, -1], [1, 0, -2, 2], [1, 0, 0, 0, -1, -1]];
  var CIBLE = [[0, 0], [0, 0], [0, 0], [Math.sqrt(2 / 3), 0], [Math.pow(0.2, 0.25), 0]];
  var PAL = [[26, 105, 150], [168, 48, 110], [206, 142, 40], [38, 128, 120], [128, 100, 180]], GRIS = [100, 116, 139];
  /* calcul d'une tuile : même code dans un Worker (fil séparé, pour que le glissé reste fluide) ou, à défaut, dans la page */
  var SRC = 'function tile(m){var T=m.T,side=m.side,x0=m.x0,y0=m.y0,data=new Uint8ClampedArray(T*T*4),c=m.c,dc=m.dc,n=c.length-1,roots=m.roots,pal=m.pal,gris=m.gris,maxit=m.maxit,x,y,it,k,t;' +
    'for(y=0;y<T;y++){for(x=0;x<T;x++){var zr=x0+side*(x+0.5)/T,zi=y0-side*(y+0.5)/T,col=gris;' +
    'for(it=0;it<maxit;it++){var pr=c[0],pi=0,qr=dc[0],qi=0;' +
    'for(k=1;k<=n;k++){t=pr*zr-pi*zi+c[k];pi=pr*zi+pi*zr;pr=t;}' +
    'for(k=1;k<n;k++){t=qr*zr-qi*zi+dc[k];qi=qr*zi+qi*zr;qr=t;}' +
    'var den=qr*qr+qi*qi;if(den<1e-30){break;}' +
    'var sr=(pr*qr+pi*qi)/den,si=(pi*qr-pr*qi)/den;zr-=sr;zi-=si;' +
    'if(sr*sr+si*si<1e-18){var best=1e18,b=0;for(k=0;k<n;k++){var dd=(zr-roots[k][0])*(zr-roots[k][0])+(zi-roots[k][1])*(zi-roots[k][1]);if(dd<best){best=dd;b=k;}}' +
    'var f=1-0.42*Math.min(1,it/18),p=pal[b%pal.length];col=[p[0]*f+255*(1-f),p[1]*f+255*(1-f),p[2]*f+255*(1-f)];break;}}' +
    'var o=4*(y*T+x);data[o]=col[0];data[o+1]=col[1];data[o+2]=col[2];data[o+3]=255;}}return data;}';
  var tileLocal = new Function(SRC + ';return tile;')();
  var workers = [], nW = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1));
  try {
    var url = URL.createObjectURL(new Blob([SRC + ';onmessage=function(e){var d=tile(e.data.m);postMessage({key:e.data.key,data:d},[d.buffer]);};'], { type: 'text/javascript' }));
    for (var w = 0; w < nW; w++) { var wk = new Worker(url); wk.onmessage = recu; wk.onerror = function () { workers = []; }; workers.push(wk); }
  } catch (err) { workers = []; }
  var c, dc, n, roots, pid = 0, cache = new Map(), enVol = {}, nVol = 0, file = [];
  var cx = 0, cy = 0, R = R0, tR = R0, anc = null, vx = 0, vy = 0, go = null, plonge = false, sale = true, dernier = 0, derLegende = 0, ptrs = {}, dtmp = 0;
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function racines(p) {
    var m = p.length - 1, a = p.map(function (v) { return v / p[0]; }), z = [], k, it, i, j;
    for (k = 0; k < m; k++) { var th = 2 * Math.PI * k / m + 0.4; z.push([1.2 * Math.cos(th), 1.2 * Math.sin(th)]); }
    for (it = 0; it < 500; it++) {
      for (i = 0; i < m; i++) {
        var pr = 1, pi = 0, nr, ni;
        for (j = 1; j <= m; j++) { nr = pr * z[i][0] - pi * z[i][1] + a[j]; ni = pr * z[i][1] + pi * z[i][0]; pr = nr; pi = ni; }
        var dr = 1, di = 0;
        for (j = 0; j < m; j++) { if (j === i) { continue; } var xr = z[i][0] - z[j][0], xi = z[i][1] - z[j][1]; nr = dr * xr - di * xi; ni = dr * xi + di * xr; dr = nr; di = ni; }
        var den = dr * dr + di * di; if (den < 1e-300) { continue; }
        z[i][0] -= (pr * dr + pi * di) / den; z[i][1] -= (pi * dr - pr * di) / den;
      }
    }
    return z;
  }
  function choisir() {
    pid = parseInt(sel.value, 10); c = POL[pid]; n = c.length - 1; dc = []; for (var k = 0; k < n; k++) { dc.push(c[k] * (n - k)); }
    roots = racines(c); cache.clear(); file = []; plonge = false; btnPl.textContent = 'Plonger ▶';
    cx = 0; cy = 0; R = R0; tR = R0; anc = null; vx = vy = 0; go = null; sale = true; demander(); planifier();
  }
  function cle(L, i, j) { return pid + '|' + L + '|' + i + '|' + j; }
  function recu(e) {
    var d = e.data, parts = d.key.split('|'); delete enVol[d.key]; nVol--;
    if (parseInt(parts[0], 10) === pid) { var cc = document.createElement('canvas'); cc.width = T; cc.height = T; cc.getContext('2d').putImageData(new ImageData(d.data, T, T), 0, 0); cache.set(d.key, cc); sale = true; }
    pomper(); planifier();
  }
  function envoyer(t) {
    var key = cle(t.L, t.i, t.j), side = 2 * R0 / Math.pow(2, t.L);
    var m = { T: T, side: side, x0: -R0 + t.i * side, y0: R0 - t.j * side, c: c, dc: dc, roots: roots, pal: PAL, gris: GRIS, maxit: Math.min(220, 60 + 4 * t.L) };
    enVol[key] = true; nVol++;
    if (workers.length) { workers[nVol % workers.length].postMessage({ key: key, m: m }); }
    else { setTimeout(function () { recu({ data: { key: key, data: tileLocal(m) } }); }, 0); }
  }
  function pomper() { var cap = Math.max(2, workers.length * 2); while (nVol < cap && file.length) { var t = file.shift(), key = cle(t.L, t.i, t.j); if (!cache.has(key) && !enVol[key]) { envoyer(t); } } }
  function niveau() { var l = Math.ceil(Math.log2((W / (2 * R)) * (2 * R0 / T))); return Math.max(0, Math.min(LMAX, l)); }
  function plage(L, marge) {
    var side = 2 * R0 / Math.pow(2, L), N = Math.pow(2, L) - 1;
    var i0 = Math.floor((cx - R + R0) / side) - marge, i1 = Math.floor((cx + R + R0) / side) + marge, j0 = Math.floor((R0 - (cy + R)) / side) - marge, j1 = Math.floor((R0 - (cy - R)) / side) + marge;
    return [Math.max(0, i0), Math.min(N, i1), Math.max(0, j0), Math.min(N, j1)];
  }
  /* quelles tuiles faut-il ? la vue au niveau L, et des niveaux plus grossiers (avec une marge) pour qu'aucun bord ne soit jamais vide */
  function demander() {
    var L = niveau(), liste = [], l, i, j, pr;
    for (l = Math.max(0, L - 6); l <= L; l++) {
      pr = plage(l, l < L ? 1 : 0);
      for (i = pr[0]; i <= pr[1]; i++) {
        for (j = pr[2]; j <= pr[3]; j++) {
          if (!cache.has(cle(l, i, j)) && !enVol[cle(l, i, j)]) {
            var side = 2 * R0 / Math.pow(2, l), dx = -R0 + (i + 0.5) * side - cx, dy = R0 - (j + 0.5) * side - cy;
            liste.push({ L: l, i: i, j: j, d: l * 1e3 + Math.hypot(dx, dy) / side });
          }
        }
      }
    }
    liste.sort(function (a, b) { return a.d - b.d; }); file = liste; pomper();
  }
  function purger() {
    if (cache.size < 900) { return; }
    var it = cache.keys(), k, g = 0;
    while (cache.size > 700 && (k = it.next()).done === false) { if (parseInt(k.value.split('|')[1], 10) > 3) { cache.delete(k.value); g++; } }
  }
  function dessiner() {
    var L = niveau(), l, i, j, pr, k, tcv;
    ctx.fillStyle = '#EEF2F7'; ctx.fillRect(0, 0, W, W); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    for (l = 0; l <= L; l++) {
      pr = plage(l, 0);
      var side = 2 * R0 / Math.pow(2, l), ds = side / (2 * R) * W;
      for (i = pr[0]; i <= pr[1]; i++) {
        for (j = pr[2]; j <= pr[3]; j++) {
          tcv = cache.get(cle(l, i, j)); if (!tcv) { continue; }
          ctx.drawImage(tcv, ((-R0 + i * side) - (cx - R)) / (2 * R) * W, ((cy + R) - (R0 - j * side)) / (2 * R) * W, ds + 0.7, ds + 0.7);
        }
      }
    }
  }
  function sci(x) {
    if (x === 0) { return '0'; }
    var e = Math.floor(Math.log10(Math.abs(x)));
    if (e >= -3 && e < 4) { return String(Number(x.toPrecision(3))).replace('.', ','); }
    var m = x / Math.pow(10, e), s = String(Math.abs(e)).split('').map(function (d) { return SUP[d]; }).join('');
    return m.toPrecision(2).replace('.', ',') + ' × 10' + (e < 0 ? '⁻' : '') + s;
  }
  function legende() { out.innerHTML = 'zoom × ' + sci(R0 / R) + ' &nbsp; centre ' + sci(cx) + ' ' + (cy < 0 ? '−' : '+') + ' ' + sci(Math.abs(cy)) + ' i' + (R <= rmin() * 1.01 ? '<br>Limite atteinte : les nombres à virgule flottante (64 bits) ne distinguent plus deux pixels voisins.' : ''); }
  /* plus petit rayon utilisable : en dessous, deux pixels voisins correspondent à des nombres flottants (64 bits) presque identiques */
  function rmin() { return Math.max(1e-14, 1.7e-15 * W * Math.max(Math.abs(cx), Math.abs(cy))); }
  function borner() {
    var m = rmin(); R = Math.max(m, Math.min(R0, R)); tR = Math.max(m, Math.min(R0, tR));
    cx = Math.max(-R0 + R, Math.min(R0 - R, cx)); cy = Math.max(-R0 + R, Math.min(R0 - R, cy));
  }
  function planifier() { if (!dtmp) { dtmp = requestAnimationFrame(image); } }
  /* une image : on fait avancer le zoom lissé, l'inertie, le plongeon, puis on dessine ce qu'on a (jamais de vide : les tuiles grossières servent d'aperçu) */
  function image(t) {
    dtmp = 0;
    var dt = dernier ? Math.min(0.05, (t - dernier) / 1000) : 0.016, k = dt * 60, vivant = false, avant = cx + '|' + cy + '|' + R;
    dernier = t;
    if (plonge) {
      var cb = CIBLE[pid]; cx += (cb[0] - cx) * (1 - Math.pow(0.93, k)); cy += (cb[1] - cy) * (1 - Math.pow(0.93, k)); R *= Math.pow(0.985, k); tR = R; vivant = true;
      if (R <= rmin() * 1.001) { plonge = false; btnPl.textContent = 'Plonger ▶'; }
    } else if (go) {
      var f = 1 - Math.pow(0.88, k);
      R *= Math.exp(Math.log(go.R / R) * f); cx += (go.cx - cx) * f; cy += (go.cy - cy) * f; tR = R; vivant = true;
      if (Math.abs(Math.log(go.R / R)) < 1e-3 && Math.hypot(go.cx - cx, go.cy - cy) < 1e-4 * R) { R = go.R; cx = go.cx; cy = go.cy; go = null; }
    } else {
      if (anc && Math.abs(Math.log(tR / R)) > 1e-4) {
        R *= Math.exp(Math.log(tR / R) * (1 - Math.pow(0.78, k))); cx = anc.zr - R * anc.ux; cy = anc.zi + R * anc.uy; vivant = true;
      } else { anc = null; }
      if (Math.abs(vx) + Math.abs(vy) > 1e-4 * R && !Object.keys(ptrs).length) { cx += vx * k; cy += vy * k; var fr = Math.pow(0.92, k); vx *= fr; vy *= fr; vivant = true; } else if (!Object.keys(ptrs).length) { vx = vy = 0; }
    }
    borner();
    if (avant !== cx + '|' + cy + '|' + R) { sale = true; demander(); }
    purger();
    if (sale) { dessiner(); sale = false; if (t - derLegende > 120) { legende(); derLegende = t; } }
    if (vivant || nVol > 0 || file.length) { planifier(); } else { dernier = 0; legende(); }
  }
  function zoomerVers(s, ux, uy) {
    if (!anc || Math.abs(anc.ux - ux) > 0.02 || Math.abs(anc.uy - uy) > 0.02 || Math.abs(Math.log(tR / R)) < 1e-3) { anc = { ux: ux, uy: uy, zr: cx + R * ux, zi: cy - R * uy }; tR = R; }
    tR = Math.max(rmin(), Math.min(R0, tR * s)); go = null; plonge = false; btnPl.textContent = 'Plonger ▶'; planifier();
  }
  function rel(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; }
  cv.addEventListener('wheel', function (e) { e.preventDefault(); var u = rel(e); zoomerVers(e.deltaY < 0 ? 1 / 1.3 : 1.3, u[0], u[1]); }, { passive: false });
  cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); ptrs[e.pointerId] = [e.clientX, e.clientY]; cv.style.cursor = 'grabbing'; vx = vy = 0; go = null; anc = null; tR = R; plonge = false; btnPl.textContent = 'Plonger ▶'; });
  cv.addEventListener('pointermove', function (e) {
    if (!ptrs[e.pointerId]) { return; }
    var ids = Object.keys(ptrs), old = ptrs[e.pointerId], nw = [e.clientX, e.clientY], r = cv.getBoundingClientRect();
    if (ids.length === 1) {
      var dx = -(nw[0] - old[0]) / r.width * 2 * R, dy = (nw[1] - old[1]) / r.height * 2 * R;
      cx += dx; cy += dy; vx = 0.6 * vx + 0.4 * dx; vy = 0.6 * vy + 0.4 * dy; borner(); sale = true; demander(); planifier();
    } else {
      var oid = ids.filter(function (k) { return k !== String(e.pointerId); })[0], o = ptrs[oid];
      var d0 = Math.hypot(old[0] - o[0], old[1] - o[1]), d1 = Math.hypot(nw[0] - o[0], nw[1] - o[1]);
      var m0 = [(old[0] + o[0]) / 2, (old[1] + o[1]) / 2], m1 = [(nw[0] + o[0]) / 2, (nw[1] + o[1]) / 2];
      cx -= (m1[0] - m0[0]) / r.width * 2 * R; cy += (m1[1] - m0[1]) / r.height * 2 * R;
      if (d1 > 5 && d0 > 5) {
        var ux = (m1[0] - r.left) / r.width * 2 - 1, uy = (m1[1] - r.top) / r.height * 2 - 1, zr = cx + R * ux, zi = cy - R * uy;
        R = Math.max(rmin(), Math.min(R0, R * d0 / d1)); cx = zr - R * ux; cy = zi + R * uy; tR = R;
      }
      borner(); sale = true; demander(); planifier();
    }
    ptrs[e.pointerId] = nw;
  });
  function fin(e) { delete ptrs[e.pointerId]; cv.style.cursor = 'grab'; planifier(); }
  cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
  cv.addEventListener('dblclick', function (e) { var u = rel(e); zoomerVers(0.2, u[0], u[1]); });
  document.getElementById('nf-zp').addEventListener('click', function () { zoomerVers(0.4, 0, 0); });
  document.getElementById('nf-zm').addEventListener('click', function () { zoomerVers(2.5, 0, 0); });
  document.getElementById('nf-r').addEventListener('click', function () { plonge = false; btnPl.textContent = 'Plonger ▶'; anc = null; go = { cx: 0, cy: 0, R: R0 }; planifier(); });
  btnPl.addEventListener('click', function () { plonge = !plonge; go = null; anc = null; btnPl.textContent = plonge ? 'Arrêter ■' : 'Plonger ▶'; planifier(); });
  sel.addEventListener('change', choisir);
  function taille() {
    var cw = cv.clientWidth || 420, dpr = Math.min(2, window.devicePixelRatio || 1), nw = Math.round(cw * dpr);
    if (nw !== W) { W = nw; cv.width = W; cv.height = W; sale = true; demander(); planifier(); }
  }
  if (window.ResizeObserver) { new ResizeObserver(taille).observe(cv); }
  W = Math.round((cv.clientWidth || 420) * Math.min(2, window.devicePixelRatio || 1)); cv.width = W; cv.height = W;
  choisir(); demander();
})();
</script>

Sur un exemple aussi simple que $z^3 - 1$, trois bassins se partagent le plan et leurs frontières, très découpées, signifient qu'un point de départ à peine différent peut conduire à une autre racine. C'est un exemple de **sensibilité aux conditions initiales** dans un système pourtant très simple (voir la page sur le <a href="../../../physique/chaos/">chaos</a>).

## Exercices

<details class="exercice">
<summary class="exercice-titre">Cinq exercices</summary>
<p><b>1.</b> Résoudre le système $2x + 3y = 7$, $x - y = 1$, puis dire à quoi correspond géométriquement la solution.</p>
<details class="solution">
<summary>Solution</summary>
<p>De la seconde équation, $x = y + 1$. En remplaçant dans la première, $2(y + 1) + 3y = 7$, soit $5y = 5$, donc $y = 1$ et $x = 2$. Le déterminant vaut $D = 2 \times (-1) - 1 \times 3 = -5 \neq 0$&nbsp;: les deux droites sont sécantes, et la solution $(2 ; 1)$ est leur point d'intersection. Vérification&nbsp;: $2 \times 2 + 3 \times 1 = 7$ et $2 - 1 = 1$.</p>
</details>
<p><b>2.</b> Résoudre dans $\mathbb{C}$ l'équation $2x^2 - 3x + 5 = 0$. Vérifier avec les relations de Viète.</p>
<details class="solution">
<summary>Solution</summary>
<p>$\Delta = 9 - 40 = -31 < 0$, donc $x_{\pm} = \frac{3 \pm \mathrm{i}\sqrt{31}}{4}$. La somme des racines vaut $\frac{6}{4} = \frac{3}{2} = -\frac{b}{a}$ et le produit $\frac{9 + 31}{16} = \frac{40}{16} = \frac{5}{2} = \frac{c}{a}$.</p>
</details>
<p><b>3.</b> Trouver deux nombres dont la somme vaut $10$ et le produit $24$.</p>
<details class="solution">
<summary>Solution</summary>
<p>Ce sont les racines de $x^2 - 10x + 24 = 0$, de discriminant $100 - 96 = 4$, soit $x = \frac{10 \pm 2}{2}$&nbsp;: $4$ et $6$.</p>
</details>
<p><b>4.</b> Montrer que $\sqrt[3]{2 + \sqrt{5}} + \sqrt[3]{2 - \sqrt{5}} = 1$.</p>
<details class="solution">
<summary>Solution</summary>
<p>Posons $t = u + v$ avec $u = \sqrt[3]{2 + \sqrt{5}}$ et $v = \sqrt[3]{2 - \sqrt{5}}$. On a $u^3 + v^3 = 4$ et $uv = \sqrt[3]{4 - 5} = -1$, donc $t^3 = u^3 + v^3 + 3uv\,t = 4 - 3t$, c'est-à-dire $t^3 + 3t - 4 = 0$, soit $(t - 1)(t^2 + t + 4) = 0$. Le second facteur a pour discriminant $-15 < 0$, donc la seule racine réelle est $t = 1$. (On reconnaît la formule de Cardan pour $p = 3$ et $q = -4$.)</p>
</details>
<p><b>5.</b> Appliquer deux itérations de la méthode de Newton à $f(x) = x^2 - 3$ en partant de $x_0 = 2$.</p>
<details class="solution">
<summary>Solution</summary>
<p>$x_{n+1} = x_n - \frac{x_n^2 - 3}{2x_n} = \frac{1}{2}\left(x_n + \frac{3}{x_n}\right)$. Donc $x_1 = \frac{1}{2}\left(2 + \frac{3}{2}\right) = \frac{7}{4} = 1{,}75$ et $x_2 = \frac{1}{2}\left(\frac{7}{4} + \frac{12}{7}\right) = \frac{97}{56} \approx 1{,}7321429$. On a $\sqrt{3} \approx 1{,}7320508$&nbsp;: l'erreur passe de $0{,}27$ à $0{,}018$ puis à $9{,}2 \times 10^{-5}$.</p>
</details>
</details>

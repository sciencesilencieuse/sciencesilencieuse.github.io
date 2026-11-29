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

<div class="schema"><svg class="sv-w" viewBox="0 0 700 200" role="img" aria-label="Une équation du premier degré comme chaîne d'opérations, que l'on remonte en sens inverse"><defs><marker id="s1a0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><text x="8" y="65" font-size="14" fill="#64748B" text-anchor="start" >construire</text><text x="8" y="145" font-size="14" fill="#64748B" text-anchor="start" >défaire</text><rect x="102" y="42" width="96" height="40" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="150" y="68" font-size="16.6" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">x</tspan></text><rect x="102" y="122" width="96" height="40" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="150" y="148" font-size="16.6" fill="#006C65" text-anchor="middle" >−2</text><rect x="302" y="42" width="96" height="40" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="350" y="68" font-size="16.6" fill="#0B4F7C" text-anchor="middle" >3<tspan font-style="italic">x</tspan></text><rect x="302" y="122" width="96" height="40" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="350" y="148" font-size="16.6" fill="#006C65" text-anchor="middle" >−6</text><rect x="502" y="42" width="96" height="40" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="550" y="68" font-size="16.6" fill="#0B4F7C" text-anchor="middle" >3<tspan font-style="italic">x</tspan> + 6</text><rect x="502" y="122" width="96" height="40" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="550" y="148" font-size="16.6" fill="#006C65" text-anchor="middle" >0</text><line x1="204" y1="62" x2="296" y2="62" stroke="#64748B" stroke-width="1.8" marker-end="url(#s1a0)" /><text x="250" y="52" font-size="14" fill="#64748B" text-anchor="middle" >× 3</text><line x1="404" y1="62" x2="496" y2="62" stroke="#64748B" stroke-width="1.8" marker-end="url(#s1a0)" /><text x="450" y="52" font-size="14" fill="#64748B" text-anchor="middle" >+ 6</text><line x1="296" y1="142" x2="204" y2="142" stroke="#64748B" stroke-width="1.8" marker-end="url(#s1a0)" /><text x="250" y="133" font-size="14" fill="#64748B" text-anchor="middle" >÷ 3</text><line x1="496" y1="142" x2="404" y2="142" stroke="#64748B" stroke-width="1.8" marker-end="url(#s1a0)" /><text x="450" y="133" font-size="14" fill="#64748B" text-anchor="middle" >− 6</text><text x="550" y="188" font-size="14" fill="#64748B" text-anchor="middle" >on sait que cela vaut 0</text></svg><svg class="sv-n" viewBox="0 0 360 176" role="img" aria-label="Une équation du premier degré comme chaîne d'opérations"><defs><marker id="s1n0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><text x="8" y="18" font-size="13.0" fill="#64748B" text-anchor="start" >construire</text><text x="8" y="98" font-size="13.0" fill="#64748B" text-anchor="start" >défaire</text><rect x="14" y="28" width="84" height="36" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="56" y="52" font-size="15.0" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">x</tspan></text><rect x="14" y="108" width="84" height="36" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="56" y="132" font-size="15.0" fill="#006C65" text-anchor="middle" >−2</text><rect x="138" y="28" width="84" height="36" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="180" y="52" font-size="15.0" fill="#0B4F7C" text-anchor="middle" >3<tspan font-style="italic">x</tspan></text><rect x="138" y="108" width="84" height="36" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="180" y="132" font-size="15.0" fill="#006C65" text-anchor="middle" >−6</text><rect x="262" y="28" width="84" height="36" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="304" y="52" font-size="15.0" fill="#0B4F7C" text-anchor="middle" >3<tspan font-style="italic">x</tspan> + 6</text><rect x="262" y="108" width="84" height="36" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="304" y="132" font-size="15.0" fill="#006C65" text-anchor="middle" >0</text><line x1="102" y1="52" x2="134" y2="52" stroke="#64748B" stroke-width="1.6" marker-end="url(#s1n0)" /><text x="118" y="44" font-size="13.0" fill="#64748B" text-anchor="middle" >× 3</text><line x1="226" y1="52" x2="258" y2="52" stroke="#64748B" stroke-width="1.6" marker-end="url(#s1n0)" /><text x="242" y="44" font-size="13.0" fill="#64748B" text-anchor="middle" >+ 6</text><line x1="134" y1="132" x2="102" y2="132" stroke="#64748B" stroke-width="1.6" marker-end="url(#s1n0)" /><text x="118" y="124" font-size="13.0" fill="#64748B" text-anchor="middle" >÷ 3</text><line x1="258" y1="132" x2="226" y2="132" stroke="#64748B" stroke-width="1.6" marker-end="url(#s1n0)" /><text x="242" y="124" font-size="13.0" fill="#64748B" text-anchor="middle" >− 6</text><text x="354" y="162" font-size="13.0" fill="#64748B" text-anchor="end" >on sait que cela vaut 0</text></svg><p class="schema-cap">L'équation $3x + 6 = 0$ est la chaîne « multiplier par $3$, puis ajouter $6$ » qui aboutit à $0$. On trouve $x$ en repartant de $0$ et en défaisant chaque opération dans l'ordre inverse.</p></div>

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
<p class="fig-val" id="in-val"></p>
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

<div class="schema"><svg class="sv-w" viewBox="0 0 700 262" role="img" aria-label="Trois positions relatives de deux droites du plan"><rect x="22" y="8" width="180" height="180" rx="4" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><line x1="22" y1="188" x2="22" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="22" y1="188" x2="202" y2="188" stroke="#E2E8F0" stroke-width="1" /><line x1="52" y1="188" x2="52" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="22" y1="158" x2="202" y2="158" stroke="#E2E8F0" stroke-width="1" /><line x1="82" y1="188" x2="82" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="22" y1="128" x2="202" y2="128" stroke="#E2E8F0" stroke-width="1" /><line x1="112" y1="188" x2="112" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="22" y1="98" x2="202" y2="98" stroke="#E2E8F0" stroke-width="1" /><line x1="142" y1="188" x2="142" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="22" y1="68" x2="202" y2="68" stroke="#E2E8F0" stroke-width="1" /><line x1="172" y1="188" x2="172" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="22" y1="38" x2="202" y2="38" stroke="#E2E8F0" stroke-width="1" /><line x1="202" y1="188" x2="202" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="22" y1="8" x2="202" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="52" y1="188" x2="52" y2="8" stroke="#94A3B8" stroke-width="1.2" /><line x1="22" y1="158" x2="202" y2="158" stroke="#94A3B8" stroke-width="1.2" /><line x1="22" y1="38" x2="172" y2="188" stroke="#1D4ED8" stroke-width="2.4" stroke-linecap="round"/><line x1="52" y1="188" x2="202" y2="38" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round"/><circle cx="112" cy="128" r="5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><text x="120" y="120" font-size="14" fill="#1E293B" text-anchor="start" >(2 ; 1)</text><text x="112" y="212" font-size="14" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 3  et  <tspan font-style="italic">x</tspan> − <tspan font-style="italic">y</tspan> = 1</text><text x="112" y="234" font-size="14" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">D</tspan> = −2 ≠ 0</text><text x="112" y="254" font-size="14" fill="#64748B" text-anchor="middle" >un seul point commun</text><rect x="254" y="8" width="180" height="180" rx="4" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><line x1="254" y1="188" x2="254" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="254" y1="188" x2="434" y2="188" stroke="#E2E8F0" stroke-width="1" /><line x1="284" y1="188" x2="284" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="254" y1="158" x2="434" y2="158" stroke="#E2E8F0" stroke-width="1" /><line x1="314" y1="188" x2="314" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="254" y1="128" x2="434" y2="128" stroke="#E2E8F0" stroke-width="1" /><line x1="344" y1="188" x2="344" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="254" y1="98" x2="434" y2="98" stroke="#E2E8F0" stroke-width="1" /><line x1="374" y1="188" x2="374" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="254" y1="68" x2="434" y2="68" stroke="#E2E8F0" stroke-width="1" /><line x1="404" y1="188" x2="404" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="254" y1="38" x2="434" y2="38" stroke="#E2E8F0" stroke-width="1" /><line x1="434" y1="188" x2="434" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="254" y1="8" x2="434" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="284" y1="188" x2="284" y2="8" stroke="#94A3B8" stroke-width="1.2" /><line x1="254" y1="158" x2="434" y2="158" stroke="#94A3B8" stroke-width="1.2" /><line x1="254" y1="38" x2="404" y2="188" stroke="#1D4ED8" stroke-width="2.4" stroke-linecap="round"/><line x1="284" y1="8" x2="434" y2="158" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round"/><text x="344" y="212" font-size="14" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 3  et  <tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 5</text><text x="344" y="234" font-size="14" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">D</tspan> = 0</text><text x="344" y="254" font-size="14" fill="#64748B" text-anchor="middle" >aucun point commun</text><rect x="486" y="8" width="180" height="180" rx="4" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><line x1="486" y1="188" x2="486" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="486" y1="188" x2="666" y2="188" stroke="#E2E8F0" stroke-width="1" /><line x1="516" y1="188" x2="516" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="486" y1="158" x2="666" y2="158" stroke="#E2E8F0" stroke-width="1" /><line x1="546" y1="188" x2="546" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="486" y1="128" x2="666" y2="128" stroke="#E2E8F0" stroke-width="1" /><line x1="576" y1="188" x2="576" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="486" y1="98" x2="666" y2="98" stroke="#E2E8F0" stroke-width="1" /><line x1="606" y1="188" x2="606" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="486" y1="68" x2="666" y2="68" stroke="#E2E8F0" stroke-width="1" /><line x1="636" y1="188" x2="636" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="486" y1="38" x2="666" y2="38" stroke="#E2E8F0" stroke-width="1" /><line x1="666" y1="188" x2="666" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="486" y1="8" x2="666" y2="8" stroke="#E2E8F0" stroke-width="1" /><line x1="516" y1="188" x2="516" y2="8" stroke="#94A3B8" stroke-width="1.2" /><line x1="486" y1="158" x2="666" y2="158" stroke="#94A3B8" stroke-width="1.2" /><line x1="486" y1="38" x2="636" y2="188" stroke="#93B4F0" stroke-width="5" stroke-linecap="round"/><line x1="486" y1="38" x2="636" y2="188" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/><text x="576" y="212" font-size="14" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 3  et  2<tspan font-style="italic">x</tspan> + 2<tspan font-style="italic">y</tspan> = 6</text><text x="576" y="234" font-size="14" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">D</tspan> = 0</text><text x="576" y="254" font-size="14" fill="#64748B" text-anchor="middle" >tous les points de la droite</text></svg><svg class="sv-n" viewBox="0 0 360 524" role="img" aria-label="Trois positions relatives de deux droites du plan"><rect x="8" y="6" width="156" height="156" rx="4" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><line x1="8" y1="162" x2="8" y2="6" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="162" x2="164" y2="162" stroke="#E2E8F0" stroke-width="1" /><line x1="34" y1="162" x2="34" y2="6" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="136" x2="164" y2="136" stroke="#E2E8F0" stroke-width="1" /><line x1="60" y1="162" x2="60" y2="6" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="110" x2="164" y2="110" stroke="#E2E8F0" stroke-width="1" /><line x1="86" y1="162" x2="86" y2="6" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="84" x2="164" y2="84" stroke="#E2E8F0" stroke-width="1" /><line x1="112" y1="162" x2="112" y2="6" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="58" x2="164" y2="58" stroke="#E2E8F0" stroke-width="1" /><line x1="138" y1="162" x2="138" y2="6" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="32" x2="164" y2="32" stroke="#E2E8F0" stroke-width="1" /><line x1="164" y1="162" x2="164" y2="6" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="6" x2="164" y2="6" stroke="#E2E8F0" stroke-width="1" /><line x1="34" y1="162" x2="34" y2="6" stroke="#94A3B8" stroke-width="1.2" /><line x1="8" y1="136" x2="164" y2="136" stroke="#94A3B8" stroke-width="1.2" /><line x1="8" y1="32" x2="138" y2="162" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/><line x1="34" y1="162" x2="164" y2="32" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/><circle cx="86" cy="110" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><text x="93" y="103" font-size="12.5" fill="#1E293B" text-anchor="start" >(2 ; 1)</text><text x="186" y="34" font-size="14.0" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 3</text><text x="186" y="54" font-size="14.0" fill="#1E293B" text-anchor="start" >et <tspan font-style="italic">x</tspan> − <tspan font-style="italic">y</tspan> = 1</text><text x="186" y="90" font-size="15.0" fill="#0B4F7C" text-anchor="start" ><tspan font-style="italic">D</tspan> = −2 ≠ 0</text><text x="186" y="118" font-size="13.5" fill="#64748B" text-anchor="start" >un seul point</text><text x="186" y="136" font-size="13.5" fill="#64748B" text-anchor="start" >commun</text><rect x="8" y="178" width="156" height="156" rx="4" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><line x1="8" y1="334" x2="8" y2="178" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="334" x2="164" y2="334" stroke="#E2E8F0" stroke-width="1" /><line x1="34" y1="334" x2="34" y2="178" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="308" x2="164" y2="308" stroke="#E2E8F0" stroke-width="1" /><line x1="60" y1="334" x2="60" y2="178" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="282" x2="164" y2="282" stroke="#E2E8F0" stroke-width="1" /><line x1="86" y1="334" x2="86" y2="178" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="256" x2="164" y2="256" stroke="#E2E8F0" stroke-width="1" /><line x1="112" y1="334" x2="112" y2="178" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="230" x2="164" y2="230" stroke="#E2E8F0" stroke-width="1" /><line x1="138" y1="334" x2="138" y2="178" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="204" x2="164" y2="204" stroke="#E2E8F0" stroke-width="1" /><line x1="164" y1="334" x2="164" y2="178" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="178" x2="164" y2="178" stroke="#E2E8F0" stroke-width="1" /><line x1="34" y1="334" x2="34" y2="178" stroke="#94A3B8" stroke-width="1.2" /><line x1="8" y1="308" x2="164" y2="308" stroke="#94A3B8" stroke-width="1.2" /><line x1="8" y1="204" x2="138" y2="334" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/><line x1="34" y1="178" x2="164" y2="308" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/><text x="186" y="206" font-size="14.0" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 3</text><text x="186" y="226" font-size="14.0" fill="#1E293B" text-anchor="start" >et <tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 5</text><text x="186" y="262" font-size="15.0" fill="#0B4F7C" text-anchor="start" ><tspan font-style="italic">D</tspan> = 0</text><text x="186" y="290" font-size="13.5" fill="#64748B" text-anchor="start" >aucun point</text><text x="186" y="308" font-size="13.5" fill="#64748B" text-anchor="start" >commun</text><rect x="8" y="350" width="156" height="156" rx="4" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><line x1="8" y1="506" x2="8" y2="350" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="506" x2="164" y2="506" stroke="#E2E8F0" stroke-width="1" /><line x1="34" y1="506" x2="34" y2="350" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="480" x2="164" y2="480" stroke="#E2E8F0" stroke-width="1" /><line x1="60" y1="506" x2="60" y2="350" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="454" x2="164" y2="454" stroke="#E2E8F0" stroke-width="1" /><line x1="86" y1="506" x2="86" y2="350" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="428" x2="164" y2="428" stroke="#E2E8F0" stroke-width="1" /><line x1="112" y1="506" x2="112" y2="350" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="402" x2="164" y2="402" stroke="#E2E8F0" stroke-width="1" /><line x1="138" y1="506" x2="138" y2="350" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="376" x2="164" y2="376" stroke="#E2E8F0" stroke-width="1" /><line x1="164" y1="506" x2="164" y2="350" stroke="#E2E8F0" stroke-width="1" /><line x1="8" y1="350" x2="164" y2="350" stroke="#E2E8F0" stroke-width="1" /><line x1="34" y1="506" x2="34" y2="350" stroke="#94A3B8" stroke-width="1.2" /><line x1="8" y1="480" x2="164" y2="480" stroke="#94A3B8" stroke-width="1.2" /><line x1="8" y1="376" x2="138" y2="506" stroke="#93B4F0" stroke-width="5" stroke-linecap="round"/><line x1="8" y1="376" x2="138" y2="506" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/><text x="186" y="378" font-size="14.0" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 3</text><text x="186" y="398" font-size="14.0" fill="#1E293B" text-anchor="start" >et 2<tspan font-style="italic">x</tspan> + 2<tspan font-style="italic">y</tspan> = 6</text><text x="186" y="434" font-size="15.0" fill="#0B4F7C" text-anchor="start" ><tspan font-style="italic">D</tspan> = 0</text><text x="186" y="462" font-size="13.5" fill="#64748B" text-anchor="start" >tous les points</text><text x="186" y="480" font-size="13.5" fill="#64748B" text-anchor="start" >de la droite</text></svg><p class="schema-cap">Deux droites du plan sont sécantes, parallèles ou confondues. Le déterminant $D = a_1b_2 - a_2b_1$ s'annule exactement quand les directions $(a_1, b_1)$ et $(a_2, b_2)$ sont proportionnelles.</p></div>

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

<div class="schema"><svg class="sv-w" viewBox="0 0 700 282" role="img" aria-label="Compléter le carré : l'aire de x² + 6x et le petit carré manquant"><rect x="50" y="56" width="80" height="80" rx="3" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.8"/><text x="90" y="94" font-size="20.2" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">x</tspan>²</text><text x="90" y="116" font-size="14" fill="#0B4F7C" text-anchor="middle" >= 4</text><rect x="130" y="56" width="120" height="80" rx="3" fill="#FBE9CB" stroke="#B8680A" stroke-width="1.8"/><text x="190" y="94" font-size="20.2" fill="#B8680A" text-anchor="middle" >3<tspan font-style="italic">x</tspan></text><text x="190" y="116" font-size="14" fill="#B8680A" text-anchor="middle" >= 6</text><rect x="50" y="136" width="80" height="120" rx="3" fill="#FBE9CB" stroke="#B8680A" stroke-width="1.8"/><text x="90" y="194" font-size="20.2" fill="#B8680A" text-anchor="middle" >3<tspan font-style="italic">x</tspan></text><text x="90" y="216" font-size="14" fill="#B8680A" text-anchor="middle" >= 6</text><rect x="130" y="136" width="120" height="120" rx="3" fill="#F6DCE8" stroke="#970E53" stroke-width="1.8" stroke-dasharray="6 4"/><text x="190" y="194" font-size="20.2" fill="#970E53" text-anchor="middle" >3² </text><text x="190" y="216" font-size="14" fill="#970E53" text-anchor="middle" >= 9  (à ajouter)</text><text x="90" y="44" font-size="15.6" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan></text><text x="190" y="44" font-size="14.7" fill="#1E293B" text-anchor="middle" >3 = <tspan font-style="italic">b</tspan>/2</text><text x="36" y="102" font-size="15.6" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan></text><text x="36" y="202" font-size="14.7" fill="#1E293B" text-anchor="middle" >3</text><text x="330" y="84" font-size="18.4" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">x</tspan>² + 6<tspan font-style="italic">x</tspan> = 16</text><text x="330" y="106" font-size="14" fill="#64748B" text-anchor="start" >le carré et les deux rectangles : 4 + 6 + 6</text><text x="330" y="150" font-size="18.4" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">x</tspan>² + 6<tspan font-style="italic">x</tspan> + 9 = 16 + 9</text><text x="330" y="172" font-size="14" fill="#64748B" text-anchor="start" >on complète le carré de côté <tspan font-style="italic">x</tspan> + 3</text><text x="330" y="216" font-size="18.4" fill="#1E293B" text-anchor="start" >(<tspan font-style="italic">x</tspan> + 3)² = 25</text><text x="330" y="258" font-size="18.4" fill="#970E53" text-anchor="start" ><tspan font-style="italic">x</tspan> + 3 = 5,   donc   <tspan font-style="italic">x</tspan> = 2</text></svg><svg class="sv-n" viewBox="0 0 360 356" role="img" aria-label="Compléter le carré : l'aire de x² + 6x et le petit carré manquant"><rect x="120" y="44" width="48" height="48" rx="3" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="144" y="74" font-size="15.0" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">x</tspan>²</text><rect x="168" y="44" width="72" height="48" rx="3" fill="#FBE9CB" stroke="#B8680A" stroke-width="1.6"/><text x="204" y="66" font-size="15.0" fill="#B8680A" text-anchor="middle" >3<tspan font-style="italic">x</tspan></text><text x="204" y="82" font-size="12.5" fill="#B8680A" text-anchor="middle" >= 6</text><rect x="120" y="92" width="48" height="72" rx="3" fill="#FBE9CB" stroke="#B8680A" stroke-width="1.6"/><text x="144" y="126" font-size="15.0" fill="#B8680A" text-anchor="middle" >3<tspan font-style="italic">x</tspan></text><text x="144" y="142" font-size="12.5" fill="#B8680A" text-anchor="middle" >= 6</text><rect x="168" y="92" width="72" height="72" rx="3" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6" stroke-dasharray="6 4"/><text x="204" y="122" font-size="15.0" fill="#970E53" text-anchor="middle" >3² = 9</text><text x="204" y="140" font-size="12.5" fill="#970E53" text-anchor="middle" >à ajouter</text><text x="144" y="34" font-size="15.0" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan></text><text x="204" y="34" font-size="14.0" fill="#1E293B" text-anchor="middle" >3 = <tspan font-style="italic">b</tspan>/2</text><text x="108" y="73" font-size="15.0" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan></text><text x="108" y="133" font-size="14.0" fill="#1E293B" text-anchor="middle" >3</text><text x="180" y="206" font-size="17.0" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan>² + 6<tspan font-style="italic">x</tspan> = 16</text><text x="180" y="225" font-size="12.5" fill="#64748B" text-anchor="middle" >le carré et les deux rectangles : 4 + 6 + 6</text><text x="180" y="258" font-size="17.0" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan>² + 6<tspan font-style="italic">x</tspan> + 9 = 16 + 9</text><text x="180" y="277" font-size="12.5" fill="#64748B" text-anchor="middle" >on complète le carré de côté <tspan font-style="italic">x</tspan> + 3</text><text x="180" y="310" font-size="17.0" fill="#1E293B" text-anchor="middle" >(<tspan font-style="italic">x</tspan> + 3)² = 25</text><text x="180" y="342" font-size="17.0" fill="#970E53" text-anchor="middle" ><tspan font-style="italic">x</tspan> + 3 = 5, donc <tspan font-style="italic">x</tspan> = 2</text></svg><p class="schema-cap">Le dessin est à l'échelle pour $x = 2$, la solution. Les aires $x^2$ et $3x + 3x$ forment l'expression $x^2 + 6x$ ; le carré de côté $3$ qui manque pour obtenir un grand carré de côté $x + 3$ a pour aire $9$.</p></div>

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

<div class="schema"><svg class="sv-w" viewBox="0 0 700 276" role="img" aria-label="Signe d'un trinôme du second degré selon le signe de a et de Δ"><text x="165" y="22" font-size="18.4" fill="#1E293B" text-anchor="middle" >Δ > 0</text><text x="385" y="22" font-size="18.4" fill="#1E293B" text-anchor="middle" >Δ = 0</text><text x="605" y="22" font-size="18.4" fill="#1E293B" text-anchor="middle" >Δ < 0</text><text x="8" y="95" font-size="16.6" fill="#1E293B" text-anchor="start" >a > 0</text><line x1="73" y1="90" x2="257" y2="90" stroke="#94A3B8" stroke-width="1.2" /><line x1="73.8" y1="90" x2="118.5" y2="90" stroke="#006C65" stroke-width="6" stroke-linecap="butt" opacity="0.85"/><line x1="118.5" y1="90" x2="211.5" y2="90" stroke="#970E53" stroke-width="6" stroke-linecap="butt" opacity="0.85"/><line x1="211.5" y1="90" x2="256.2" y2="90" stroke="#006C65" stroke-width="6" stroke-linecap="butt" opacity="0.85"/><polyline points="81.4,63.3 83.3,65 85.2,66.7 87.1,68.4 89,70 90.9,71.6 92.8,73.1 94.7,74.6 96.6,76.1 98.5,77.5 100.4,78.9 102.3,80.2 104.2,81.5 106.1,82.8 108,84 109.9,85.2 111.8,86.3 113.7,87.4 115.6,88.5 117.5,89.5 119.4,90.5 121.3,91.4 123.2,92.3 125.1,93.2 127,94 128.9,94.8 130.8,95.5 132.7,96.2 134.6,96.9 136.5,97.5 138.4,98.1 140.3,98.6 142.2,99.1 144.1,99.6 146,100 147.9,100.4 149.8,100.7 151.7,101 153.6,101.3 155.5,101.5 157.4,101.7 159.3,101.8 161.2,101.9 163.1,102 165,102 166.9,102 168.8,101.9 170.7,101.8 172.6,101.7 174.5,101.5 176.4,101.3 178.3,101 180.2,100.7 182.1,100.4 184,100 185.9,99.6 187.8,99.1 189.7,98.6 191.6,98.1 193.5,97.5 195.4,96.9 197.3,96.2 199.2,95.5 201.1,94.8 203,94 204.9,93.2 206.8,92.3 208.7,91.4 210.6,90.5 212.5,89.5 214.4,88.5 216.3,87.4 218.2,86.3 220.1,85.2 222,84 223.9,82.8 225.8,81.5 227.7,80.2 229.6,78.9 231.5,77.5 233.4,76.1 235.3,74.6 237.2,73.1 239.1,71.6 241,70 242.9,68.4 244.8,66.7 246.7,65 248.6,63.3" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><circle cx="118.5" cy="90" r="4.5" fill="#fff" stroke="#1E293B" stroke-width="1.8"/><circle cx="211.5" cy="90" r="4.5" fill="#fff" stroke="#1E293B" stroke-width="1.8"/><text x="92.8" y="114" font-size="20.2" fill="#006C65" text-anchor="middle" >+</text><text x="165" y="114" font-size="20.2" fill="#970E53" text-anchor="middle" >−</text><text x="237.2" y="114" font-size="20.2" fill="#006C65" text-anchor="middle" >+</text><line x1="293" y1="90" x2="477" y2="90" stroke="#94A3B8" stroke-width="1.2" /><line x1="293.8" y1="90" x2="476.2" y2="90" stroke="#006C65" stroke-width="6" stroke-linecap="butt" opacity="0.85"/><polyline points="301.4,51.3 303.3,53 305.2,54.7 307.1,56.4 309,58 310.9,59.6 312.8,61.1 314.7,62.6 316.6,64.1 318.5,65.5 320.4,66.9 322.3,68.2 324.2,69.5 326.1,70.8 328,72 329.9,73.2 331.8,74.3 333.7,75.4 335.6,76.5 337.5,77.5 339.4,78.5 341.3,79.4 343.2,80.3 345.1,81.2 347,82 348.9,82.8 350.8,83.5 352.7,84.2 354.6,84.9 356.5,85.5 358.4,86.1 360.3,86.6 362.2,87.1 364.1,87.6 366,88 367.9,88.4 369.8,88.7 371.7,89 373.6,89.3 375.5,89.5 377.4,89.7 379.3,89.8 381.2,89.9 383.1,90 385,90 386.9,90 388.8,89.9 390.7,89.8 392.6,89.7 394.5,89.5 396.4,89.3 398.3,89 400.2,88.7 402.1,88.4 404,88 405.9,87.6 407.8,87.1 409.7,86.6 411.6,86.1 413.5,85.5 415.4,84.9 417.3,84.2 419.2,83.5 421.1,82.8 423,82 424.9,81.2 426.8,80.3 428.7,79.4 430.6,78.5 432.5,77.5 434.4,76.5 436.3,75.4 438.2,74.3 440.1,73.2 442,72 443.9,70.8 445.8,69.5 447.7,68.2 449.6,66.9 451.5,65.5 453.4,64.1 455.3,62.6 457.2,61.1 459.1,59.6 461,58 462.9,56.4 464.8,54.7 466.7,53 468.6,51.3" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><circle cx="385" cy="90" r="4.5" fill="#fff" stroke="#1E293B" stroke-width="1.8"/><text x="328" y="114" font-size="20.2" fill="#006C65" text-anchor="middle" >+</text><text x="442" y="114" font-size="20.2" fill="#006C65" text-anchor="middle" >+</text><line x1="513" y1="90" x2="697" y2="90" stroke="#94A3B8" stroke-width="1.2" /><line x1="513.8" y1="90" x2="696.2" y2="90" stroke="#006C65" stroke-width="6" stroke-linecap="butt" opacity="0.85"/><polyline points="521.4,39.3 523.3,41 525.2,42.7 527.1,44.4 529,46 530.9,47.6 532.8,49.1 534.7,50.6 536.6,52.1 538.5,53.5 540.4,54.9 542.3,56.2 544.2,57.5 546.1,58.8 548,60 549.9,61.2 551.8,62.3 553.7,63.4 555.6,64.5 557.5,65.5 559.4,66.5 561.3,67.4 563.2,68.3 565.1,69.2 567,70 568.9,70.8 570.8,71.5 572.7,72.2 574.6,72.9 576.5,73.5 578.4,74.1 580.3,74.6 582.2,75.1 584.1,75.6 586,76 587.9,76.4 589.8,76.7 591.7,77 593.6,77.3 595.5,77.5 597.4,77.7 599.3,77.8 601.2,77.9 603.1,78 605,78 606.9,78 608.8,77.9 610.7,77.8 612.6,77.7 614.5,77.5 616.4,77.3 618.3,77 620.2,76.7 622.1,76.4 624,76 625.9,75.6 627.8,75.1 629.7,74.6 631.6,74.1 633.5,73.5 635.4,72.9 637.3,72.2 639.2,71.5 641.1,70.8 643,70 644.9,69.2 646.8,68.3 648.7,67.4 650.6,66.5 652.5,65.5 654.4,64.5 656.3,63.4 658.2,62.3 660.1,61.2 662,60 663.9,58.8 665.8,57.5 667.7,56.2 669.6,54.9 671.5,53.5 673.4,52.1 675.3,50.6 677.2,49.1 679.1,47.6 681,46 682.9,44.4 684.8,42.7 686.7,41 688.6,39.3" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><text x="548" y="114" font-size="20.2" fill="#006C65" text-anchor="middle" >+</text><text x="662" y="114" font-size="20.2" fill="#006C65" text-anchor="middle" >+</text><text x="8" y="215" font-size="16.6" fill="#1E293B" text-anchor="start" >a < 0</text><line x1="73" y1="210" x2="257" y2="210" stroke="#94A3B8" stroke-width="1.2" /><line x1="73.8" y1="210" x2="118.5" y2="210" stroke="#970E53" stroke-width="6" stroke-linecap="butt" opacity="0.85"/><line x1="118.5" y1="210" x2="211.5" y2="210" stroke="#006C65" stroke-width="6" stroke-linecap="butt" opacity="0.85"/><line x1="211.5" y1="210" x2="256.2" y2="210" stroke="#970E53" stroke-width="6" stroke-linecap="butt" opacity="0.85"/><polyline points="81.4,236.7 83.3,235 85.2,233.3 87.1,231.6 89,230 90.9,228.4 92.8,226.9 94.7,225.4 96.6,223.9 98.5,222.5 100.4,221.1 102.3,219.8 104.2,218.5 106.1,217.2 108,216 109.9,214.8 111.8,213.7 113.7,212.6 115.6,211.5 117.5,210.5 119.4,209.5 121.3,208.6 123.2,207.7 125.1,206.8 127,206 128.9,205.2 130.8,204.5 132.7,203.8 134.6,203.1 136.5,202.5 138.4,201.9 140.3,201.4 142.2,200.9 144.1,200.4 146,200 147.9,199.6 149.8,199.3 151.7,199 153.6,198.7 155.5,198.5 157.4,198.3 159.3,198.2 161.2,198.1 163.1,198 165,198 166.9,198 168.8,198.1 170.7,198.2 172.6,198.3 174.5,198.5 176.4,198.7 178.3,199 180.2,199.3 182.1,199.6 184,200 185.9,200.4 187.8,200.9 189.7,201.4 191.6,201.9 193.5,202.5 195.4,203.1 197.3,203.8 199.2,204.5 201.1,205.2 203,206 204.9,206.8 206.8,207.7 208.7,208.6 210.6,209.5 212.5,210.5 214.4,211.5 216.3,212.6 218.2,213.7 220.1,214.8 222,216 223.9,217.2 225.8,218.5 227.7,219.8 229.6,221.1 231.5,222.5 233.4,223.9 235.3,225.4 237.2,226.9 239.1,228.4 241,230 242.9,231.6 244.8,233.3 246.7,235 248.6,236.7" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><circle cx="118.5" cy="210" r="4.5" fill="#fff" stroke="#1E293B" stroke-width="1.8"/><circle cx="211.5" cy="210" r="4.5" fill="#fff" stroke="#1E293B" stroke-width="1.8"/><text x="92.8" y="193" font-size="20.2" fill="#970E53" text-anchor="middle" >−</text><text x="165" y="193" font-size="20.2" fill="#006C65" text-anchor="middle" >+</text><text x="237.2" y="193" font-size="20.2" fill="#970E53" text-anchor="middle" >−</text><line x1="293" y1="210" x2="477" y2="210" stroke="#94A3B8" stroke-width="1.2" /><line x1="293.8" y1="210" x2="476.2" y2="210" stroke="#970E53" stroke-width="6" stroke-linecap="butt" opacity="0.85"/><polyline points="301.4,248.7 303.3,247 305.2,245.3 307.1,243.6 309,242 310.9,240.4 312.8,238.9 314.7,237.4 316.6,235.9 318.5,234.5 320.4,233.1 322.3,231.8 324.2,230.5 326.1,229.2 328,228 329.9,226.8 331.8,225.7 333.7,224.6 335.6,223.5 337.5,222.5 339.4,221.5 341.3,220.6 343.2,219.7 345.1,218.8 347,218 348.9,217.2 350.8,216.5 352.7,215.8 354.6,215.1 356.5,214.5 358.4,213.9 360.3,213.4 362.2,212.9 364.1,212.4 366,212 367.9,211.6 369.8,211.3 371.7,211 373.6,210.7 375.5,210.5 377.4,210.3 379.3,210.2 381.2,210.1 383.1,210 385,210 386.9,210 388.8,210.1 390.7,210.2 392.6,210.3 394.5,210.5 396.4,210.7 398.3,211 400.2,211.3 402.1,211.6 404,212 405.9,212.4 407.8,212.9 409.7,213.4 411.6,213.9 413.5,214.5 415.4,215.1 417.3,215.8 419.2,216.5 421.1,217.2 423,218 424.9,218.8 426.8,219.7 428.7,220.6 430.6,221.5 432.5,222.5 434.4,223.5 436.3,224.6 438.2,225.7 440.1,226.8 442,228 443.9,229.2 445.8,230.5 447.7,231.8 449.6,233.1 451.5,234.5 453.4,235.9 455.3,237.4 457.2,238.9 459.1,240.4 461,242 462.9,243.6 464.8,245.3 466.7,247 468.6,248.7" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><circle cx="385" cy="210" r="4.5" fill="#fff" stroke="#1E293B" stroke-width="1.8"/><text x="328" y="193" font-size="20.2" fill="#970E53" text-anchor="middle" >−</text><text x="442" y="193" font-size="20.2" fill="#970E53" text-anchor="middle" >−</text><line x1="513" y1="210" x2="697" y2="210" stroke="#94A3B8" stroke-width="1.2" /><line x1="513.8" y1="210" x2="696.2" y2="210" stroke="#970E53" stroke-width="6" stroke-linecap="butt" opacity="0.85"/><polyline points="521.4,260.7 523.3,259 525.2,257.3 527.1,255.6 529,254 530.9,252.4 532.8,250.9 534.7,249.4 536.6,247.9 538.5,246.5 540.4,245.1 542.3,243.8 544.2,242.5 546.1,241.2 548,240 549.9,238.8 551.8,237.7 553.7,236.6 555.6,235.5 557.5,234.5 559.4,233.5 561.3,232.6 563.2,231.7 565.1,230.8 567,230 568.9,229.2 570.8,228.5 572.7,227.8 574.6,227.1 576.5,226.5 578.4,225.9 580.3,225.4 582.2,224.9 584.1,224.4 586,224 587.9,223.6 589.8,223.3 591.7,223 593.6,222.7 595.5,222.5 597.4,222.3 599.3,222.2 601.2,222.1 603.1,222 605,222 606.9,222 608.8,222.1 610.7,222.2 612.6,222.3 614.5,222.5 616.4,222.7 618.3,223 620.2,223.3 622.1,223.6 624,224 625.9,224.4 627.8,224.9 629.7,225.4 631.6,225.9 633.5,226.5 635.4,227.1 637.3,227.8 639.2,228.5 641.1,229.2 643,230 644.9,230.8 646.8,231.7 648.7,232.6 650.6,233.5 652.5,234.5 654.4,235.5 656.3,236.6 658.2,237.7 660.1,238.8 662,240 663.9,241.2 665.8,242.5 667.7,243.8 669.6,245.1 671.5,246.5 673.4,247.9 675.3,249.4 677.2,250.9 679.1,252.4 681,254 682.9,255.6 684.8,257.3 686.7,259 688.6,260.7" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><text x="548" y="193" font-size="20.2" fill="#970E53" text-anchor="middle" >−</text><text x="662" y="193" font-size="20.2" fill="#970E53" text-anchor="middle" >−</text></svg><svg class="sv-n" viewBox="0 0 360 244" role="img" aria-label="Signe d'un trinôme du second degré selon le signe de a et de Δ"><text x="88" y="20" font-size="14.0" fill="#1E293B" text-anchor="middle" >Δ > 0</text><text x="196" y="20" font-size="14.0" fill="#1E293B" text-anchor="middle" >Δ = 0</text><text x="304" y="20" font-size="14.0" fill="#1E293B" text-anchor="middle" >Δ < 0</text><text x="3" y="83" font-size="13.0" fill="#1E293B" text-anchor="start" >a > 0</text><line x1="36" y1="78" x2="140" y2="78" stroke="#94A3B8" stroke-width="1.2" /><line x1="37.6" y1="78" x2="62.3" y2="78" stroke="#006C65" stroke-width="5" opacity="0.85"/><line x1="62.3" y1="78" x2="113.7" y2="78" stroke="#970E53" stroke-width="5" opacity="0.85"/><line x1="113.7" y1="78" x2="138.4" y2="78" stroke="#006C65" stroke-width="5" opacity="0.85"/><polyline points="41.8,54.6 42.9,56.1 43.9,57.6 45,59.1 46,60.5 47,61.9 48.1,63.2 49.1,64.5 50.2,65.8 51.2,67.1 52.3,68.3 53.4,69.4 54.4,70.6 55.5,71.7 56.5,72.8 57.5,73.8 58.6,74.8 59.6,75.7 60.7,76.7 61.8,77.6 62.8,78.4 63.9,79.2 64.9,80 66,80.8 67,81.5 68,82.2 69.1,82.8 70.2,83.4 71.2,84 72.2,84.6 73.3,85.1 74.3,85.5 75.4,86 76.5,86.4 77.5,86.8 78.5,87.1 79.6,87.4 80.7,87.6 81.7,87.9 82.8,88.1 83.8,88.2 84.8,88.3 85.9,88.4 87,88.5 88,88.5 89,88.5 90.1,88.4 91.2,88.3 92.2,88.2 93.2,88.1 94.3,87.9 95.3,87.6 96.4,87.4 97.5,87.1 98.5,86.8 99.5,86.4 100.6,86 101.7,85.5 102.7,85.1 103.8,84.6 104.8,84 105.8,83.4 106.9,82.8 108,82.2 109,81.5 110,80.8 111.1,80 112.2,79.2 113.2,78.4 114.2,77.6 115.3,76.7 116.3,75.7 117.4,74.8 118.5,73.8 119.5,72.8 120.5,71.7 121.6,70.6 122.7,69.4 123.7,68.3 124.8,67.1 125.8,65.8 126.8,64.5 127.9,63.2 128.9,61.9 130,60.5 131.1,59.1 132.1,57.6 133.2,56.1 134.2,54.6" fill="none" stroke="#0B4F7C" stroke-width="2"/><circle cx="62.3" cy="78" r="3.8" fill="#fff" stroke="#1E293B" stroke-width="1.6"/><circle cx="113.7" cy="78" r="3.8" fill="#fff" stroke="#1E293B" stroke-width="1.6"/><text x="48.1" y="99" font-size="17.0" fill="#006C65" text-anchor="middle" >+</text><text x="88" y="99" font-size="17.0" fill="#970E53" text-anchor="middle" >−</text><text x="127.9" y="99" font-size="17.0" fill="#006C65" text-anchor="middle" >+</text><line x1="144" y1="78" x2="248" y2="78" stroke="#94A3B8" stroke-width="1.2" /><line x1="145.6" y1="78" x2="246.4" y2="78" stroke="#006C65" stroke-width="5" opacity="0.85"/><polyline points="149.8,44.1 150.8,45.6 151.9,47.1 152.9,48.6 154,50 155.1,51.4 156.1,52.7 157.2,54 158.2,55.3 159.2,56.6 160.3,57.8 161.3,58.9 162.4,60.1 163.4,61.2 164.5,62.2 165.6,63.3 166.6,64.3 167.7,65.2 168.7,66.2 169.8,67.1 170.8,67.9 171.8,68.7 172.9,69.5 173.9,70.3 175,71 176.1,71.7 177.1,72.3 178.2,72.9 179.2,73.5 180.2,74.1 181.3,74.6 182.3,75 183.4,75.5 184.4,75.9 185.5,76.2 186.6,76.6 187.6,76.9 188.7,77.1 189.7,77.4 190.8,77.6 191.8,77.7 192.8,77.8 193.9,77.9 194.9,78 196,78 197.1,78 198.1,77.9 199.2,77.8 200.2,77.7 201.2,77.6 202.3,77.4 203.3,77.1 204.4,76.9 205.4,76.6 206.5,76.2 207.6,75.9 208.6,75.5 209.7,75 210.7,74.6 211.8,74.1 212.8,73.5 213.8,72.9 214.9,72.3 215.9,71.7 217,71 218.1,70.3 219.1,69.5 220.2,68.7 221.2,67.9 222.2,67.1 223.3,66.2 224.3,65.2 225.4,64.3 226.4,63.3 227.5,62.2 228.6,61.2 229.6,60.1 230.7,58.9 231.7,57.8 232.8,56.6 233.8,55.3 234.8,54 235.9,52.7 236.9,51.4 238,50 239.1,48.6 240.1,47.1 241.2,45.6 242.2,44.1" fill="none" stroke="#0B4F7C" stroke-width="2"/><circle cx="196" cy="78" r="3.8" fill="#fff" stroke="#1E293B" stroke-width="1.6"/><text x="164.5" y="99" font-size="17.0" fill="#006C65" text-anchor="middle" >+</text><text x="227.5" y="99" font-size="17.0" fill="#006C65" text-anchor="middle" >+</text><line x1="252" y1="78" x2="356" y2="78" stroke="#94A3B8" stroke-width="1.2" /><line x1="253.6" y1="78" x2="354.4" y2="78" stroke="#006C65" stroke-width="5" opacity="0.85"/><polyline points="257.8,33.6 258.9,35.1 259.9,36.6 260.9,38.1 262,39.5 263.1,40.9 264.1,42.2 265.1,43.5 266.2,44.8 267.2,46.1 268.3,47.3 269.4,48.4 270.4,49.6 271.4,50.7 272.5,51.8 273.6,52.8 274.6,53.8 275.6,54.7 276.7,55.7 277.8,56.6 278.8,57.4 279.9,58.2 280.9,59 281.9,59.8 283,60.5 284.1,61.2 285.1,61.8 286.1,62.4 287.2,63 288.2,63.6 289.3,64.1 290.4,64.5 291.4,65 292.4,65.4 293.5,65.8 294.6,66.1 295.6,66.4 296.6,66.6 297.7,66.9 298.8,67.1 299.8,67.2 300.9,67.3 301.9,67.4 302.9,67.5 304,67.5 305.1,67.5 306.1,67.4 307.1,67.3 308.2,67.2 309.2,67.1 310.3,66.9 311.4,66.6 312.4,66.4 313.4,66.1 314.5,65.8 315.6,65.4 316.6,65 317.6,64.5 318.7,64.1 319.8,63.6 320.8,63 321.9,62.4 322.9,61.8 323.9,61.2 325,60.5 326.1,59.8 327.1,59 328.1,58.2 329.2,57.4 330.2,56.6 331.3,55.7 332.4,54.7 333.4,53.8 334.4,52.8 335.5,51.8 336.6,50.7 337.6,49.6 338.6,48.4 339.7,47.3 340.8,46.1 341.8,44.8 342.9,43.5 343.9,42.2 344.9,40.9 346,39.5 347.1,38.1 348.1,36.6 349.1,35.1 350.2,33.6" fill="none" stroke="#0B4F7C" stroke-width="2"/><text x="272.5" y="99" font-size="17.0" fill="#006C65" text-anchor="middle" >+</text><text x="335.5" y="99" font-size="17.0" fill="#006C65" text-anchor="middle" >+</text><text x="3" y="195" font-size="13.0" fill="#1E293B" text-anchor="start" >a < 0</text><line x1="36" y1="190" x2="140" y2="190" stroke="#94A3B8" stroke-width="1.2" /><line x1="37.6" y1="190" x2="62.3" y2="190" stroke="#970E53" stroke-width="5" opacity="0.85"/><line x1="62.3" y1="190" x2="113.7" y2="190" stroke="#006C65" stroke-width="5" opacity="0.85"/><line x1="113.7" y1="190" x2="138.4" y2="190" stroke="#970E53" stroke-width="5" opacity="0.85"/><polyline points="41.8,213.4 42.9,211.9 43.9,210.4 45,208.9 46,207.5 47,206.1 48.1,204.8 49.1,203.5 50.2,202.2 51.2,200.9 52.3,199.7 53.4,198.6 54.4,197.4 55.5,196.3 56.5,195.2 57.5,194.2 58.6,193.2 59.6,192.3 60.7,191.3 61.8,190.4 62.8,189.6 63.9,188.8 64.9,188 66,187.2 67,186.5 68,185.8 69.1,185.2 70.2,184.6 71.2,184 72.2,183.4 73.3,182.9 74.3,182.5 75.4,182 76.5,181.6 77.5,181.2 78.5,180.9 79.6,180.6 80.7,180.4 81.7,180.1 82.8,179.9 83.8,179.8 84.8,179.7 85.9,179.6 87,179.5 88,179.5 89,179.5 90.1,179.6 91.2,179.7 92.2,179.8 93.2,179.9 94.3,180.1 95.3,180.4 96.4,180.6 97.5,180.9 98.5,181.2 99.5,181.6 100.6,182 101.7,182.5 102.7,182.9 103.8,183.4 104.8,184 105.8,184.6 106.9,185.2 108,185.8 109,186.5 110,187.2 111.1,188 112.2,188.8 113.2,189.6 114.2,190.4 115.3,191.3 116.3,192.3 117.4,193.2 118.5,194.2 119.5,195.2 120.5,196.3 121.6,197.4 122.7,198.6 123.7,199.7 124.8,200.9 125.8,202.2 126.8,203.5 127.9,204.8 128.9,206.1 130,207.5 131.1,208.9 132.1,210.4 133.2,211.9 134.2,213.4" fill="none" stroke="#0B4F7C" stroke-width="2"/><circle cx="62.3" cy="190" r="3.8" fill="#fff" stroke="#1E293B" stroke-width="1.6"/><circle cx="113.7" cy="190" r="3.8" fill="#fff" stroke="#1E293B" stroke-width="1.6"/><text x="48.1" y="177" font-size="17.0" fill="#970E53" text-anchor="middle" >−</text><text x="88" y="177" font-size="17.0" fill="#006C65" text-anchor="middle" >+</text><text x="127.9" y="177" font-size="17.0" fill="#970E53" text-anchor="middle" >−</text><line x1="144" y1="190" x2="248" y2="190" stroke="#94A3B8" stroke-width="1.2" /><line x1="145.6" y1="190" x2="246.4" y2="190" stroke="#970E53" stroke-width="5" opacity="0.85"/><polyline points="149.8,223.9 150.8,222.4 151.9,220.9 152.9,219.4 154,218 155.1,216.6 156.1,215.3 157.2,214 158.2,212.7 159.2,211.4 160.3,210.2 161.3,209.1 162.4,207.9 163.4,206.8 164.5,205.8 165.6,204.7 166.6,203.7 167.7,202.8 168.7,201.8 169.8,200.9 170.8,200.1 171.8,199.3 172.9,198.5 173.9,197.7 175,197 176.1,196.3 177.1,195.7 178.2,195.1 179.2,194.5 180.2,193.9 181.3,193.4 182.3,193 183.4,192.5 184.4,192.1 185.5,191.8 186.6,191.4 187.6,191.1 188.7,190.9 189.7,190.6 190.8,190.4 191.8,190.3 192.8,190.2 193.9,190.1 194.9,190 196,190 197.1,190 198.1,190.1 199.2,190.2 200.2,190.3 201.2,190.4 202.3,190.6 203.3,190.9 204.4,191.1 205.4,191.4 206.5,191.8 207.6,192.1 208.6,192.5 209.7,193 210.7,193.4 211.8,193.9 212.8,194.5 213.8,195.1 214.9,195.7 215.9,196.3 217,197 218.1,197.7 219.1,198.5 220.2,199.3 221.2,200.1 222.2,200.9 223.3,201.8 224.3,202.8 225.4,203.7 226.4,204.7 227.5,205.8 228.6,206.8 229.6,207.9 230.7,209.1 231.7,210.2 232.8,211.4 233.8,212.7 234.8,214 235.9,215.3 236.9,216.6 238,218 239.1,219.4 240.1,220.9 241.2,222.4 242.2,223.9" fill="none" stroke="#0B4F7C" stroke-width="2"/><circle cx="196" cy="190" r="3.8" fill="#fff" stroke="#1E293B" stroke-width="1.6"/><text x="164.5" y="177" font-size="17.0" fill="#970E53" text-anchor="middle" >−</text><text x="227.5" y="177" font-size="17.0" fill="#970E53" text-anchor="middle" >−</text><line x1="252" y1="190" x2="356" y2="190" stroke="#94A3B8" stroke-width="1.2" /><line x1="253.6" y1="190" x2="354.4" y2="190" stroke="#970E53" stroke-width="5" opacity="0.85"/><polyline points="257.8,234.4 258.9,232.9 259.9,231.4 260.9,229.9 262,228.5 263.1,227.1 264.1,225.8 265.1,224.5 266.2,223.2 267.2,221.9 268.3,220.7 269.4,219.6 270.4,218.4 271.4,217.3 272.5,216.2 273.6,215.2 274.6,214.2 275.6,213.3 276.7,212.3 277.8,211.4 278.8,210.6 279.9,209.8 280.9,209 281.9,208.2 283,207.5 284.1,206.8 285.1,206.2 286.1,205.6 287.2,205 288.2,204.4 289.3,203.9 290.4,203.5 291.4,203 292.4,202.6 293.5,202.2 294.6,201.9 295.6,201.6 296.6,201.4 297.7,201.1 298.8,200.9 299.8,200.8 300.9,200.7 301.9,200.6 302.9,200.5 304,200.5 305.1,200.5 306.1,200.6 307.1,200.7 308.2,200.8 309.2,200.9 310.3,201.1 311.4,201.4 312.4,201.6 313.4,201.9 314.5,202.2 315.6,202.6 316.6,203 317.6,203.5 318.7,203.9 319.8,204.4 320.8,205 321.9,205.6 322.9,206.2 323.9,206.8 325,207.5 326.1,208.2 327.1,209 328.1,209.8 329.2,210.6 330.2,211.4 331.3,212.3 332.4,213.3 333.4,214.2 334.4,215.2 335.5,216.2 336.6,217.3 337.6,218.4 338.6,219.6 339.7,220.7 340.8,221.9 341.8,223.2 342.9,224.5 343.9,225.8 344.9,227.1 346,228.5 347.1,229.9 348.1,231.4 349.1,232.9 350.2,234.4" fill="none" stroke="#0B4F7C" stroke-width="2"/><text x="272.5" y="177" font-size="17.0" fill="#970E53" text-anchor="middle" >−</text><text x="335.5" y="177" font-size="17.0" fill="#970E53" text-anchor="middle" >−</text></svg><p class="schema-cap">Signe de $T(x) = ax^2 + bx + c$ : en vert là où $T > 0$, en rose là où $T < 0$. Les points blancs sont les racines.</p></div>

<details class="encadre">
<summary class="encadre-titre">Babylone, al-Khwârizmî, Viète</summary>
<p>Des tablettes mésopotamiennes d'environ $1800$ av. J.-C. (comme BM 13901) contiennent des problèmes équivalents à des équations du second degré, résolus en complétant le carré, sans notation littérale. Vers $825$, al-Khwârizmî a écrit à Bagdad un traité sur la résolution des équations, <i>al-jabr wa-l-muqābala</i> («&nbsp;la restauration et la réduction&nbsp;»), qui a donné son nom à l'algèbre (et le sien à l'algorithme). Il ne disposait pas des nombres négatifs&nbsp;: il traitait séparément les différents cas d'équations. François Viète a introduit en $1591$ l'usage de lettres pour les inconnues et pour les coefficients, ce qui a permis d'écrire des formules générales et de découvrir des relations comme celles qui portent son nom.</p>
</details>

### Dans les complexes : quand le discriminant est négatif

Jusque-là, rien de bien folichon... Mais si l'on libère la variable de nos polynômes en lui permettant de se balader dans l'espace des complexes, tout devient plus sympa. Déjà, plus d'histoires de $0$, $1$ ou $2$ solutions pour un polynôme de degré $2$&nbsp;: dans $\mathbb{C}$, il en a toujours deux, comptées avec leur multiplicité. C'est quand même plus propre comme ça. Et ce n'est pas propre au degré $2$&nbsp;: un polynôme de degré $n$ a toujours $n$ racines, et se factorise donc en $n$ polynômes de degré $1$. C'est le [théorème fondamental de l'algèbre](#le-théorème-fondamental-de-lalgèbre), qui a sa section plus bas.

{{% notice type="note" round="true" %}}
[Jolie série de vidéos](https://www.youtube.com/playlist?list=PLiaHhY2iBX9g6KIvZ_703G3KJXapKkNaF) sur les complexes.

Le plan complexe, le module et l'argument sont présentés dans la page [Nombres complexes](../../arithmetique/complexes/#plan).
{{% /notice %}}

<details class="encadre">
<summary class="encadre-titre">Diviser dix en deux parties dont le produit vaut quarante</summary>
<p>Dans l'<i>Ars Magna</i> (1545), Cardan pose le problème suivant&nbsp;: partager $10$ en deux parties dont le produit vaut $40$. Si les parties sont $x$ et $10 - x$, il faut $x(10 - x) = 40$, soit $x^2 - 10x + 40 = 0$, de discriminant $100 - 160 = -60 < 0$&nbsp;: aucune solution réelle, puisque le produit de deux parties de $10$ ne dépasse jamais $25$.</p>
<p>Cardan donne pourtant la réponse $5 + \sqrt{-15}$ et $5 - \sqrt{-15}$, dont la somme vaut bien $10$ et le produit $25 - (-15) = 40$. Il vérifie le calcul en laissant de côté, dit-il, les tortures de l'esprit qu'il impose, et conclut que la subtilité de l'arithmétique va ainsi jusqu'à un point aussi raffiné qu'inutile. Quelques décennies plus tard, Bombelli montre que ces nombres, qu'on prenait pour un artifice, sont indispensables dès le troisième degré (voir plus bas).</p>
</details>

Pour comprendre où se placent les deux racines, on part de la factorisation $a x^2 + b x + c = a(x - x_1)(x - x_2)$. En développant, on lit $x_1 + x_2 = -\frac{b}{a}$ et $x_1 x_2 = \frac{c}{a}$. La somme fixe le milieu des deux racines, $x_0 = -\frac{b}{2a}$, et l'on peut écrire $x_{1,2} = x_0 \mp d$. Le produit donne alors $x_0^2 - d^2 = \frac{c}{a}$, soit $d^2 = \frac{b^2 - 4ac}{4a^2} = \frac{\Delta}{4a^2}$. Quand $\Delta > 0$, $d$ est réel&nbsp;: les racines sont de part et d'autre du milieu, sur l'axe réel. Quand $\Delta < 0$, il faut un nombre dont le carré est négatif&nbsp;: $d$ est imaginaire pur, et les racines quittent l'axe réel à la verticale du milieu.

<div class="schema"><svg class="sv-w" viewBox="0 0 700 230" role="img" aria-label="Les deux racines sont symétriques par rapport au milieu x₀ : sur l'axe réel ou à la verticale"><defs><marker id="s4a0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="350" y1="14" x2="350" y2="218" stroke="#E2E8F0" stroke-width="1.2" /><text x="175" y="28" font-size="14.7" fill="#0B4F7C" text-anchor="middle" >Δ > 0 : <tspan font-style="italic">d</tspan> est réel</text><line x1="24" y1="125" x2="330" y2="125" stroke="#94A3B8" stroke-width="1.6" marker-end="url(#s4a0)" /><line x1="175" y1="117" x2="175" y2="133" stroke="#1E293B" stroke-width="1.8" /><text x="175" y="155" font-size="14" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan>₀ = −<tspan font-style="italic">b</tspan>/2<tspan font-style="italic">a</tspan></text><circle cx="105" cy="125" r="6" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="245" cy="125" r="6" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><text x="105" y="155" font-size="14" fill="#B8680A" text-anchor="middle" ><tspan font-style="italic">x</tspan>₁</text><text x="245" y="155" font-size="14" fill="#B8680A" text-anchor="middle" ><tspan font-style="italic">x</tspan>₂</text><line x1="175" y1="85" x2="243" y2="85" stroke="#64748B" stroke-width="1.4" marker-end="url(#s4a0)" /><line x1="175" y1="85" x2="107" y2="85" stroke="#64748B" stroke-width="1.4" marker-end="url(#s4a0)" /><text x="210" y="76" font-size="14" fill="#64748B" text-anchor="middle" ><tspan font-style="italic">d</tspan></text><text x="140" y="76" font-size="14" fill="#64748B" text-anchor="middle" ><tspan font-style="italic">d</tspan></text><text x="175" y="190" font-size="14" fill="#64748B" text-anchor="middle" >somme <tspan font-style="italic">x</tspan>₁ + <tspan font-style="italic">x</tspan>₂ = −<tspan font-style="italic">b</tspan>/<tspan font-style="italic">a</tspan> : le milieu</text><text x="175" y="208" font-size="14" fill="#64748B" text-anchor="middle" >produit <tspan font-style="italic">x</tspan>₁<tspan font-style="italic">x</tspan>₂ = <tspan font-style="italic">c</tspan>/<tspan font-style="italic">a</tspan> : la distance <tspan font-style="italic">d</tspan></text><text x="525" y="28" font-size="14.7" fill="#970E53" text-anchor="middle" >Δ < 0 : <tspan font-style="italic">d</tspan> est imaginaire pur</text><line x1="374" y1="125" x2="676" y2="125" stroke="#94A3B8" stroke-width="1.6" marker-end="url(#s4a0)" /><line x1="525" y1="205" x2="525" y2="44" stroke="#94A3B8" stroke-width="1.6" marker-end="url(#s4a0)" /><text x="672" y="143" font-size="14" fill="#64748B" text-anchor="end" >Re</text><text x="535" y="54" font-size="14" fill="#64748B" text-anchor="start" >Im</text><line x1="525" y1="117" x2="525" y2="133" stroke="#1E293B" stroke-width="1.8" /><text x="517" y="147" font-size="14" fill="#1E293B" text-anchor="end" ><tspan font-style="italic">x</tspan>₀</text><circle cx="525" cy="70" r="6" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="525" cy="180" r="6" fill="#970E53" stroke="#fff" stroke-width="1.5"/><text x="537" y="74" font-size="14" fill="#970E53" text-anchor="start" ><tspan font-style="italic">x</tspan>₀ + i|<tspan font-style="italic">d</tspan>|</text><text x="537" y="184" font-size="14" fill="#970E53" text-anchor="start" ><tspan font-style="italic">x</tspan>₀ − i|<tspan font-style="italic">d</tspan>|</text><text x="525" y="218" font-size="14" fill="#64748B" text-anchor="middle" >les racines quittent l'axe réel, à la verticale du milieu</text></svg><svg class="sv-n" viewBox="0 0 360 452" role="img" aria-label="Les deux racines symétriques par rapport au milieu x₀"><defs><marker id="s4n0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><text x="180" y="24" font-size="15.0" fill="#0B4F7C" text-anchor="middle" >Δ > 0 : <tspan font-style="italic">d</tspan> est réel</text><line x1="14" y1="112" x2="346" y2="112" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#s4n0)" /><line x1="180" y1="105" x2="180" y2="119" stroke="#1E293B" stroke-width="1.8" /><text x="180" y="138" font-size="13.5" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan>₀ = −<tspan font-style="italic">b</tspan>/2<tspan font-style="italic">a</tspan></text><circle cx="114" cy="112" r="6" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="246" cy="112" r="6" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><text x="114" y="138" font-size="14.0" fill="#B8680A" text-anchor="middle" ><tspan font-style="italic">x</tspan>₁</text><text x="246" y="138" font-size="14.0" fill="#B8680A" text-anchor="middle" ><tspan font-style="italic">x</tspan>₂</text><line x1="180" y1="80" x2="244" y2="80" stroke="#64748B" stroke-width="1.3" marker-end="url(#s4n0)" /><line x1="180" y1="80" x2="116" y2="80" stroke="#64748B" stroke-width="1.3" marker-end="url(#s4n0)" /><text x="213" y="72" font-size="14.0" fill="#64748B" text-anchor="middle" ><tspan font-style="italic">d</tspan></text><text x="147" y="72" font-size="14.0" fill="#64748B" text-anchor="middle" ><tspan font-style="italic">d</tspan></text><text x="180" y="164" font-size="13.0" fill="#64748B" text-anchor="middle" >somme <tspan font-style="italic">x</tspan>₁ + <tspan font-style="italic">x</tspan>₂ = −<tspan font-style="italic">b</tspan>/<tspan font-style="italic">a</tspan> : le milieu</text><text x="180" y="182" font-size="13.0" fill="#64748B" text-anchor="middle" >produit <tspan font-style="italic">x</tspan>₁<tspan font-style="italic">x</tspan>₂ = <tspan font-style="italic">c</tspan>/<tspan font-style="italic">a</tspan> : la distance <tspan font-style="italic">d</tspan></text><line x1="20" y1="200" x2="340" y2="200" stroke="#E2E8F0" stroke-width="1.2" /><text x="180" y="232" font-size="15.0" fill="#970E53" text-anchor="middle" >Δ < 0 : <tspan font-style="italic">d</tspan> est imaginaire pur</text><line x1="14" y1="322" x2="346" y2="322" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#s4n0)" /><line x1="180" y1="398" x2="180" y2="250" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#s4n0)" /><text x="344" y="340" font-size="13.0" fill="#64748B" text-anchor="end" >Re</text><text x="188" y="260" font-size="13.0" fill="#64748B" text-anchor="start" >Im</text><line x1="180" y1="315" x2="180" y2="329" stroke="#1E293B" stroke-width="1.8" /><text x="172" y="338" font-size="13.5" fill="#1E293B" text-anchor="end" ><tspan font-style="italic">x</tspan>₀</text><circle cx="180" cy="270" r="6" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="180" cy="374" r="6" fill="#970E53" stroke="#fff" stroke-width="1.5"/><text x="192" y="274" font-size="13.5" fill="#970E53" text-anchor="start" ><tspan font-style="italic">x</tspan>₀ + i|<tspan font-style="italic">d</tspan>|</text><text x="192" y="378" font-size="13.5" fill="#970E53" text-anchor="start" ><tspan font-style="italic">x</tspan>₀ − i|<tspan font-style="italic">d</tspan>|</text><text x="180" y="416" font-size="13.0" fill="#64748B" text-anchor="middle" >les racines quittent l'axe réel,</text><text x="180" y="434" font-size="13.0" fill="#64748B" text-anchor="middle" >à la verticale du milieu</text></svg><p class="schema-cap">Les racines $x_{1,2} = x_0 \mp d$ sont symétriques par rapport à $x_0 = -\frac{b}{2a}$, avec $d^2 = \frac{\Delta}{4a^2}$. Le signe de $\Delta$ décide si $d$ est réel ou imaginaire.</p></div>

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
<p class="fig-val" id="sd-val"></p>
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
<p class="fig-val" id="r3-val"></p>
<p class="fig-val note"><span style="color:#004D80">●</span> parabole réelle $y = P(x)$ &nbsp; <span style="color:#970E53">●</span> parabole cachée $y = P(x_0 + \mathrm{i}v)$ &nbsp; <span style="color:#C2770B">●</span> racines réelles &nbsp; <span style="color:#970E53">●</span> racines complexes. <span id="r3-note"></span></p>
</div>
{{< script "js/racines3d.js" "module" >}}

On peut y suivre le sort de la parabole quand on soulève son sommet en augmentant $c$ (avec $a > 0$). La parabole réelle s'éloigne de l'axe, mais la parabole cachée, qui s'ouvre vers le bas, le traverse en deux points de plus en plus écartés&nbsp;: les racines s'éloignent de l'axe réel, de $\sqrt{k/a}$ de part et d'autre. Quand le sommet touche l'axe ($k = 0$), les deux paraboles se touchent en la racine double. Quand le sommet passe sous l'axe ($k < 0$), c'est la parabole réelle qui traverse l'axe, et la parabole cachée plonge sous lui&nbsp;: il n'y a plus de racine complexe à chercher.

La page [Nombres complexes](../../arithmetique/complexes/#entiers-algébriques) dessine les racines de tous les trinômes à coefficients entiers&nbsp;: les droites verticales que l'on y voit sont les droites $\operatorname{Re}(z) = x_0$ au-dessus desquelles vit la parabole cachée.

## Le troisième et le quatrième degré : Cardan et Ferrari

Pour le second degré, la formule ne mobilise que des racines carrées. Pour le troisième degré, il faut des racines cubiques, et la formule met en jeu des nombres complexes dans un cas où toutes les racines sont réelles.

Pour trouver une racine de $t^3 + p t + q = 0$ (on se ramène toujours à cette forme sans terme en $t^2$, voir plus bas), on cherche à la fabriquer comme une somme de deux nombres, $t = u + v$. Le cube d'une somme se développe&nbsp;: $(u + v)^3 = u^3 + v^3 + 3uv(u + v)$. Autrement dit, $t = u + v$ vérifie, quels que soient $u$ et $v$,
$$t^3 - 3uv\,t - (u^3 + v^3) = 0.$$
Cette équation a la forme de la nôtre. Il suffit de choisir $u$ et $v$ pour que ses coefficients coïncident avec ceux de $t^3 + p t + q = 0$, c'est-à-dire $-3uv = p$ et $-(u^3 + v^3) = q$. On a remplacé une inconnue par deux, avec deux conditions, et ces conditions portent sur $u^3$ et $v^3$&nbsp;: leur somme $-q$ et leur produit $-\frac{p^3}{27}$ sont connus. Ce sont donc les racines d'une équation du second degré.

<div class="schema"><svg class="sv-w" viewBox="0 0 700 348" role="img" aria-label="Méthode de Cardan : deux inconnues u et v au lieu d'une, jusqu'à une équation du second degré"><defs><marker id="s6a0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><rect x="30" y="8" width="640" height="44" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="350" y="36" font-size="15.6" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">t</tspan>³ + <tspan font-style="italic">p</tspan><tspan font-style="italic">t</tspan> + <tspan font-style="italic">q</tspan> = 0</text><line x1="60" y1="54" x2="60" y2="78" stroke="#64748B" stroke-width="1.8" marker-end="url(#s6a0)" /><text x="76" y="70" font-size="14" fill="#64748B" text-anchor="start" >l'équation à résoudre, d'inconnue <tspan font-style="italic">t</tspan></text><rect x="30" y="80" width="640" height="44" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="350" y="108" font-size="15.6" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">t</tspan> = <tspan font-style="italic">u</tspan> + <tspan font-style="italic">v</tspan>   ⟹   <tspan font-style="italic">t</tspan>³ − 3<tspan font-style="italic">uv</tspan>·<tspan font-style="italic">t</tspan> − (<tspan font-style="italic">u</tspan>³ + <tspan font-style="italic">v</tspan>³) = 0</text><line x1="60" y1="126" x2="60" y2="150" stroke="#64748B" stroke-width="1.8" marker-end="url(#s6a0)" /><text x="76" y="142" font-size="14" fill="#64748B" text-anchor="start" >vrai pour tous <tspan font-style="italic">u</tspan> et <tspan font-style="italic">v</tspan>, car (<tspan font-style="italic">u</tspan> + <tspan font-style="italic">v</tspan>)³ = <tspan font-style="italic">u</tspan>³ + <tspan font-style="italic">v</tspan>³ + 3<tspan font-style="italic">uv</tspan>(<tspan font-style="italic">u</tspan> + <tspan font-style="italic">v</tspan>)</text><rect x="30" y="152" width="640" height="44" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="350" y="180" font-size="15.6" fill="#0B4F7C" text-anchor="middle" >3<tspan font-style="italic">uv</tspan> = −<tspan font-style="italic">p</tspan>   et   <tspan font-style="italic">u</tspan>³ + <tspan font-style="italic">v</tspan>³ = −<tspan font-style="italic">q</tspan></text><line x1="60" y1="198" x2="60" y2="222" stroke="#64748B" stroke-width="1.8" marker-end="url(#s6a0)" /><text x="76" y="214" font-size="14" fill="#64748B" text-anchor="start" >on choisit <tspan font-style="italic">u</tspan> et <tspan font-style="italic">v</tspan> pour que les coefficients coïncident</text><rect x="30" y="224" width="640" height="44" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="350" y="252" font-size="15.6" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">u</tspan>³ et <tspan font-style="italic">v</tspan>³ sont les racines de   <tspan font-style="italic">Z</tspan>² + <tspan font-style="italic">q</tspan><tspan font-style="italic">Z</tspan> − <tspan font-style="italic">p</tspan>³/27 = 0</text><line x1="60" y1="270" x2="60" y2="294" stroke="#64748B" stroke-width="1.8" marker-end="url(#s6a0)" /><text x="76" y="286" font-size="14" fill="#64748B" text-anchor="start" >leur somme −<tspan font-style="italic">q</tspan> et leur produit −<tspan font-style="italic">p</tspan>³/27 sont connus</text><rect x="30" y="296" width="640" height="44" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="350" y="324" font-size="15.6" fill="#970E53" text-anchor="middle" ><tspan font-style="italic">t</tspan> = <tspan font-style="italic">u</tspan> + <tspan font-style="italic">v</tspan></text></svg><svg class="sv-n" viewBox="0 0 360 380" role="img" aria-label="Méthode de Cardan"><defs><marker id="s6n0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><rect x="8" y="6" width="344" height="38" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="180" y="30" font-size="15.0" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">t</tspan>³ + <tspan font-style="italic">p</tspan><tspan font-style="italic">t</tspan> + <tspan font-style="italic">q</tspan> = 0</text><line x1="34" y1="47" x2="34" y2="84" stroke="#64748B" stroke-width="1.6" marker-end="url(#s6n0)" /><text x="48" y="72" font-size="12.5" fill="#64748B" text-anchor="start" >l'équation à résoudre, d'inconnue <tspan font-style="italic">t</tspan></text><rect x="8" y="88" width="344" height="38" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="180" y="112" font-size="12.5" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">t</tspan> = <tspan font-style="italic">u</tspan> + <tspan font-style="italic">v</tspan>   ⟹   <tspan font-style="italic">t</tspan>³ − 3<tspan font-style="italic">uv</tspan>·<tspan font-style="italic">t</tspan> − (<tspan font-style="italic">u</tspan>³ + <tspan font-style="italic">v</tspan>³) = 0</text><line x1="34" y1="129" x2="34" y2="166" stroke="#64748B" stroke-width="1.6" marker-end="url(#s6n0)" /><text x="48" y="144" font-size="12.5" fill="#64748B" text-anchor="start" >vrai pour tous <tspan font-style="italic">u</tspan> et <tspan font-style="italic">v</tspan>, car</text><text x="48" y="160" font-size="12.5" fill="#64748B" text-anchor="start" >(<tspan font-style="italic">u</tspan> + <tspan font-style="italic">v</tspan>)³ = <tspan font-style="italic">u</tspan>³ + <tspan font-style="italic">v</tspan>³ + 3<tspan font-style="italic">uv</tspan>(<tspan font-style="italic">u</tspan> + <tspan font-style="italic">v</tspan>)</text><rect x="8" y="170" width="344" height="38" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="180" y="194" font-size="15.0" fill="#0B4F7C" text-anchor="middle" >3<tspan font-style="italic">uv</tspan> = −<tspan font-style="italic">p</tspan>   et   <tspan font-style="italic">u</tspan>³ + <tspan font-style="italic">v</tspan>³ = −<tspan font-style="italic">q</tspan></text><line x1="34" y1="211" x2="34" y2="248" stroke="#64748B" stroke-width="1.6" marker-end="url(#s6n0)" /><text x="48" y="226" font-size="12.5" fill="#64748B" text-anchor="start" >on choisit <tspan font-style="italic">u</tspan> et <tspan font-style="italic">v</tspan> pour que</text><text x="48" y="242" font-size="12.5" fill="#64748B" text-anchor="start" >les coefficients coïncident</text><rect x="8" y="252" width="344" height="38" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="180" y="276" font-size="12.5" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">u</tspan>³ et <tspan font-style="italic">v</tspan>³ sont les racines de <tspan font-style="italic">Z</tspan>² + <tspan font-style="italic">q</tspan><tspan font-style="italic">Z</tspan> − <tspan font-style="italic">p</tspan>³/27 = 0</text><line x1="34" y1="293" x2="34" y2="330" stroke="#64748B" stroke-width="1.6" marker-end="url(#s6n0)" /><text x="48" y="308" font-size="12.5" fill="#64748B" text-anchor="start" >leur somme −<tspan font-style="italic">q</tspan> et leur produit −<tspan font-style="italic">p</tspan>³/27</text><text x="48" y="324" font-size="12.5" fill="#64748B" text-anchor="start" >sont connus</text><rect x="8" y="334" width="344" height="38" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="180" y="358" font-size="15.0" fill="#970E53" text-anchor="middle" ><tspan font-style="italic">t</tspan> = <tspan font-style="italic">u</tspan> + <tspan font-style="italic">v</tspan></text></svg><p class="schema-cap">La méthode de Cardan : on remplace l'inconnue $t$ par deux inconnues $u$ et $v$, ce qui laisse une liberté que l'on utilise pour retomber sur une équation du second degré.</p></div>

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

<div class="schema"><svg class="sv-w" viewBox="0 0 700 182" role="img" aria-label="Chaîne de réductions du degré 4 au degré 1, et obstruction au degré 5"><defs><marker id="s7a0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker><marker id="s7a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker></defs><rect x="18" y="16" width="84" height="36" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="60" y="40" font-size="14.7" fill="#0B4F7C" text-anchor="middle" >degré 4</text><rect x="153" y="16" width="84" height="36" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="195" y="40" font-size="14.7" fill="#0B4F7C" text-anchor="middle" >degré 3</text><rect x="288" y="16" width="84" height="36" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="330" y="40" font-size="14.7" fill="#0B4F7C" text-anchor="middle" >degré 2</text><rect x="423" y="16" width="84" height="36" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="465" y="40" font-size="14.7" fill="#0B4F7C" text-anchor="middle" >degré 1</text><rect x="558" y="16" width="84" height="36" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="600" y="40" font-size="14.7" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">x</tspan></text><line x1="106" y1="34" x2="149" y2="34" stroke="#64748B" stroke-width="1.8" marker-end="url(#s7a0)" /><text x="127.5" y="72" font-size="14" fill="#64748B" text-anchor="middle" >Ferrari</text><text x="127.5" y="88" font-size="14" fill="#64748B" text-anchor="middle" >(résolvante)</text><line x1="241" y1="34" x2="284" y2="34" stroke="#64748B" stroke-width="1.8" marker-end="url(#s7a0)" /><text x="262.5" y="72" font-size="14" fill="#64748B" text-anchor="middle" >Cardan</text><text x="262.5" y="88" font-size="14" fill="#64748B" text-anchor="middle" >(<tspan font-style="italic">u</tspan>³ et <tspan font-style="italic">v</tspan>³)</text><line x1="376" y1="34" x2="419" y2="34" stroke="#64748B" stroke-width="1.8" marker-end="url(#s7a0)" /><text x="397.5" y="72" font-size="14" fill="#64748B" text-anchor="middle" >carré complété</text><text x="397.5" y="88" font-size="14" fill="#64748B" text-anchor="middle" ></text><line x1="511" y1="34" x2="554" y2="34" stroke="#64748B" stroke-width="1.8" marker-end="url(#s7a0)" /><text x="532.5" y="72" font-size="14" fill="#64748B" text-anchor="middle" >défaire</text><text x="532.5" y="88" font-size="14" fill="#64748B" text-anchor="middle" >les opérations</text><rect x="18" y="128" width="84" height="36" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="60" y="152" font-size="14.7" fill="#970E53" text-anchor="middle" >degré 5</text><line x1="108" y1="146" x2="148" y2="146" stroke="#970E53" stroke-width="1.8" marker-end="url(#s7a1)" /><rect x="154" y="128" width="84" height="36" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="196" y="152" font-size="14.7" fill="#970E53" text-anchor="middle" >degré 6</text><text x="256" y="142" font-size="14" fill="#970E53" text-anchor="start" >Lagrange (1770) : la résolvante du degré 5 est de degré 6.</text><text x="256" y="160" font-size="14" fill="#970E53" text-anchor="start" >La méthode ne descend plus : elle monte.</text></svg><svg class="sv-n" viewBox="0 0 360 220" role="img" aria-label="Chaîne de réductions du degré 4 au degré 1, et obstruction au degré 5"><defs><marker id="s7n0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker><marker id="s7n1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker></defs><rect x="7" y="10" width="58" height="32" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="36" y="31" font-size="13.0" fill="#0B4F7C" text-anchor="middle" >degré 4</text><rect x="79" y="10" width="58" height="32" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="108" y="31" font-size="13.0" fill="#0B4F7C" text-anchor="middle" >degré 3</text><rect x="151" y="10" width="58" height="32" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="180" y="31" font-size="13.0" fill="#0B4F7C" text-anchor="middle" >degré 2</text><rect x="223" y="10" width="58" height="32" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="252" y="31" font-size="13.0" fill="#0B4F7C" text-anchor="middle" >degré 1</text><rect x="295" y="10" width="58" height="32" rx="8" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><text x="324" y="31" font-size="13.0" fill="#0B4F7C" text-anchor="middle" ><tspan font-style="italic">x</tspan></text><line x1="67" y1="26" x2="77" y2="26" stroke="#64748B" stroke-width="1.6" marker-end="url(#s7n0)" /><text x="72" y="62" font-size="12.5" fill="#64748B" text-anchor="middle" >Ferrari</text><text x="72" y="78" font-size="12.5" fill="#64748B" text-anchor="middle" >résolvante</text><line x1="139" y1="26" x2="149" y2="26" stroke="#64748B" stroke-width="1.6" marker-end="url(#s7n0)" /><text x="144" y="62" font-size="12.5" fill="#64748B" text-anchor="middle" >Cardan</text><text x="144" y="78" font-size="12.5" fill="#64748B" text-anchor="middle" ><tspan font-style="italic">u</tspan>³ et <tspan font-style="italic">v</tspan>³</text><line x1="211" y1="26" x2="221" y2="26" stroke="#64748B" stroke-width="1.6" marker-end="url(#s7n0)" /><text x="216" y="62" font-size="12.5" fill="#64748B" text-anchor="middle" >carré</text><text x="216" y="78" font-size="12.5" fill="#64748B" text-anchor="middle" >complété</text><line x1="283" y1="26" x2="293" y2="26" stroke="#64748B" stroke-width="1.6" marker-end="url(#s7n0)" /><text x="288" y="62" font-size="12.5" fill="#64748B" text-anchor="middle" >défaire</text><text x="288" y="78" font-size="12.5" fill="#64748B" text-anchor="middle" ></text><rect x="8" y="112" width="62" height="32" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="39" y="133" font-size="13.0" fill="#970E53" text-anchor="middle" >degré 5</text><line x1="76" y1="128" x2="100" y2="128" stroke="#970E53" stroke-width="1.6" marker-end="url(#s7n1)" /><rect x="106" y="112" width="62" height="32" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="137" y="133" font-size="13.0" fill="#970E53" text-anchor="middle" >degré 6</text><text x="180" y="172" font-size="13.0" fill="#970E53" text-anchor="middle" >Lagrange (1770) : la résolvante du</text><text x="180" y="190" font-size="13.0" fill="#970E53" text-anchor="middle" >degré 5 est de degré 6. La méthode</text><text x="180" y="208" font-size="13.0" fill="#970E53" text-anchor="middle" >ne descend plus : elle monte.</text></svg><p class="schema-cap">Chaque méthode ramène le degré $n$ à un degré inférieur par un changement d'inconnue astucieux.</p></div>

## Le cinquième degré : Abel, Ruffini et Galois

Après les degrés trois et quatre, on a cherché pendant près de trois siècles une formule pour le degré cinq. La réponse a été négative.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème d'Abel-Ruffini</div>

Il n'existe pas de formule générale qui exprime les racines d'une équation polynomiale de degré $n \ge 5$ à partir de ses coefficients avec les seules opérations $+$, $-$, $\times$, $\div$ et les extractions de racines (les «&nbsp;radicaux&nbsp;»).

</div>

Paolo Ruffini en a proposé une preuve en 1799, jugée incomplète, et Niels Henrik Abel en a donné une preuve complète en 1824. Ce théorème ne dit pas que les équations de degré cinq n'ont pas de racines (le théorème fondamental de l'algèbre en garantit cinq), ni qu'aucune n'est exprimable avec des radicaux&nbsp;: $x^5 - 1 = 0$ ou $x^5 - 2 = 0$ le sont. Il dit qu'aucune formule ne vaut pour toutes.

Pour comprendre pourquoi le degré $5$ est différent, il faut regarder les symétries des racines. Extraire une racine $n$-ième ajoute des symétries cycliques, qui commutent entre elles. Une formule en radicaux correspond donc à une chaîne de groupes, chacun distingué dans le précédent, dont tous les quotients successifs sont commutatifs. Pour les $24$ permutations de quatre racines, cette chaîne existe. Pour les $120$ permutations de cinq racines, elle s'arrête sur $A_5$, qui n'est pas commutatif et ne se décompose plus.

<div class="schema"><svg class="sv-w" viewBox="0 0 700 270" role="img" aria-label="Chaîne de sous-groupes distingués à quotients commutatifs pour S4, impossible pour S5"><defs><marker id="s8a0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="350" y1="12" x2="350" y2="262" stroke="#E2E8F0" stroke-width="1.2" /><text x="175" y="22" font-size="14.7" fill="#006C65" text-anchor="middle" >équation de degré 4</text><text x="525" y="22" font-size="14.7" fill="#970E53" text-anchor="middle" >équation de degré 5</text><rect x="75" y="40" width="110" height="34" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="130" y="62" font-size="14.7" fill="#006C65" text-anchor="middle" >S₄  (24)</text><rect x="75" y="95" width="110" height="34" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="130" y="117" font-size="14.7" fill="#006C65" text-anchor="middle" >A₄  (12)</text><rect x="75" y="150" width="110" height="34" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="130" y="172" font-size="14.7" fill="#006C65" text-anchor="middle" >V₄  (4)</text><rect x="75" y="205" width="110" height="34" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="130" y="227" font-size="14.7" fill="#006C65" text-anchor="middle" ><tspan font-style="italic">e</tspan>  (1)</text><line x1="130" y1="76" x2="130" y2="93" stroke="#64748B" stroke-width="1.6" marker-end="url(#s8a0)" /><text x="196" y="89" font-size="14" fill="#64748B" text-anchor="start" >quotient ℤ/2</text><text x="310" y="89" font-size="14" fill="#006C65" text-anchor="end" >✓</text><line x1="130" y1="131" x2="130" y2="148" stroke="#64748B" stroke-width="1.6" marker-end="url(#s8a0)" /><text x="196" y="144" font-size="14" fill="#64748B" text-anchor="start" >quotient ℤ/3</text><text x="310" y="144" font-size="14" fill="#006C65" text-anchor="end" >✓</text><line x1="130" y1="186" x2="130" y2="203" stroke="#64748B" stroke-width="1.6" marker-end="url(#s8a0)" /><text x="196" y="199" font-size="14" fill="#64748B" text-anchor="start" >quotient V₄</text><text x="310" y="199" font-size="14" fill="#006C65" text-anchor="end" >✓</text><text x="175" y="258" font-size="14" fill="#006C65" text-anchor="middle" >tous les quotients sont commutatifs</text><rect x="425" y="40" width="110" height="34" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="480" y="62" font-size="14.7" fill="#970E53" text-anchor="middle" >S₅  (120)</text><rect x="425" y="95" width="110" height="34" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="480" y="117" font-size="14.7" fill="#970E53" text-anchor="middle" >A₅  (60)</text><rect x="425" y="150" width="110" height="34" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="480" y="172" font-size="14.7" fill="#970E53" text-anchor="middle" ><tspan font-style="italic">e</tspan>  (1)</text><line x1="480" y1="76" x2="480" y2="93" stroke="#64748B" stroke-width="1.6" marker-end="url(#s8a0)" /><text x="546" y="89" font-size="14" fill="#64748B" text-anchor="start" >quotient ℤ/2</text><text x="670" y="89" font-size="14" fill="#006C65" text-anchor="end" >✓</text><line x1="480" y1="131" x2="480" y2="148" stroke="#64748B" stroke-width="1.6" marker-end="url(#s8a0)" /><text x="546" y="144" font-size="14" fill="#64748B" text-anchor="start" >quotient A₅</text><text x="670" y="144" font-size="14" fill="#970E53" text-anchor="end" >✗</text><text x="525" y="205" font-size="14" fill="#970E53" text-anchor="middle" >A₅ n'a aucun sous-groupe distingué</text><text x="525" y="223" font-size="14" fill="#970E53" text-anchor="middle" >autre que <tspan font-style="italic">e</tspan> et lui-même, et n'est pas</text><text x="525" y="241" font-size="14" fill="#970E53" text-anchor="middle" >commutatif : la chaîne ne peut pas descendre</text></svg><svg class="sv-n" viewBox="0 0 360 292" role="img" aria-label="Chaîne de sous-groupes distingués à quotients commutatifs pour S4, impossible pour S5"><defs><marker id="s8n0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="180" y1="10" x2="180" y2="300" stroke="#E2E8F0" stroke-width="1.2" /><text x="90" y="20" font-size="14.0" fill="#006C65" text-anchor="middle" >degré 4</text><text x="270" y="20" font-size="14.0" fill="#970E53" text-anchor="middle" >degré 5</text><rect x="38" y="34" width="84" height="30" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="80" y="54" font-size="14.0" fill="#006C65" text-anchor="middle" >S₄ (24)</text><rect x="38" y="82" width="84" height="30" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="80" y="102" font-size="14.0" fill="#006C65" text-anchor="middle" >A₄ (12)</text><rect x="38" y="130" width="84" height="30" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="80" y="150" font-size="14.0" fill="#006C65" text-anchor="middle" >V₄ (4)</text><rect x="38" y="178" width="84" height="30" rx="8" fill="#DDF0EC" stroke="#006C65" stroke-width="1.6"/><text x="80" y="198" font-size="14.0" fill="#006C65" text-anchor="middle" ><tspan font-style="italic">e</tspan> (1)</text><line x1="80" y1="66" x2="80" y2="80" stroke="#64748B" stroke-width="1.5" marker-end="url(#s8n0)" /><text x="92" y="78" font-size="13.0" fill="#006C65" text-anchor="start" >ℤ/2 ✓</text><line x1="80" y1="114" x2="80" y2="128" stroke="#64748B" stroke-width="1.5" marker-end="url(#s8n0)" /><text x="92" y="126" font-size="13.0" fill="#006C65" text-anchor="start" >ℤ/3 ✓</text><line x1="80" y1="162" x2="80" y2="176" stroke="#64748B" stroke-width="1.5" marker-end="url(#s8n0)" /><text x="92" y="174" font-size="13.0" fill="#006C65" text-anchor="start" >V₄ ✓</text><text x="90" y="236" font-size="13.0" fill="#006C65" text-anchor="middle" >tous les quotients</text><text x="90" y="253" font-size="13.0" fill="#006C65" text-anchor="middle" >sont commutatifs</text><rect x="218" y="34" width="84" height="30" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="260" y="54" font-size="14.0" fill="#970E53" text-anchor="middle" >S₅ (120)</text><rect x="218" y="82" width="84" height="30" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="260" y="102" font-size="14.0" fill="#970E53" text-anchor="middle" >A₅ (60)</text><rect x="218" y="130" width="84" height="30" rx="8" fill="#F6DCE8" stroke="#970E53" stroke-width="1.6"/><text x="260" y="150" font-size="14.0" fill="#970E53" text-anchor="middle" ><tspan font-style="italic">e</tspan> (1)</text><line x1="260" y1="66" x2="260" y2="80" stroke="#64748B" stroke-width="1.5" marker-end="url(#s8n0)" /><text x="272" y="78" font-size="13.0" fill="#006C65" text-anchor="start" >ℤ/2 ✓</text><line x1="260" y1="114" x2="260" y2="128" stroke="#64748B" stroke-width="1.5" marker-end="url(#s8n0)" /><text x="272" y="126" font-size="13.0" fill="#970E53" text-anchor="start" >A₅ ✗</text><text x="270" y="190" font-size="12.5" fill="#970E53" text-anchor="middle" >A₅ n'a aucun sous-groupe</text><text x="270" y="207" font-size="12.5" fill="#970E53" text-anchor="middle" >distingué autre que <tspan font-style="italic">e</tspan></text><text x="270" y="224" font-size="12.5" fill="#970E53" text-anchor="middle" >et lui-même, et n'est pas</text><text x="270" y="241" font-size="12.5" fill="#970E53" text-anchor="middle" >commutatif : la chaîne</text><text x="270" y="258" font-size="12.5" fill="#970E53" text-anchor="middle" >ne peut pas descendre</text></svg><p class="schema-cap">Une formule en radicaux correspond à une chaîne de sous-groupes dont chaque quotient est commutatif. Elle existe pour $S_4$ et s'arrête à $A_5$ pour $S_5$.</p></div>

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

Le résultat a été énoncé par d'Alembert en 1746, et démontré avec une rigueur croissante par Gauss, dont la thèse de 1799 donne la première preuve, et par Argand en 1806. Il fait des nombres complexes un corps «&nbsp;algébriquement clos&nbsp;»&nbsp;: aucune équation polynomiale n'oblige à inventer de nouveaux nombres.

<details class="encadre">
<summary class="encadre-titre">Pourquoi y a-t-il toujours une racine&nbsp;?</summary>
<p>Voici l'idée de la preuve d'Argand. Quand $|z|$ est grand, $|P(z)|$ est grand (c'est le terme de plus haut degré qui domine), donc la fonction $z \mapsto |P(z)|$ atteint un minimum en un point $z_0$. Supposons $P(z_0) \neq 0$. Au voisinage de $z_0$, $P(z) \approx P(z_0) + c\,(z - z_0)^k$, où $c \neq 0$ et $k \ge 1$ est le premier degré non nul du développement. Pour $z = z_0 + h\,\mathrm{e}^{\mathrm{i}\theta}$ avec $h$ petit, le terme correctif $c\,h^k \mathrm{e}^{\mathrm{i}k\theta}$ a pour argument $\arg c + k\theta$, qui parcourt toutes les directions quand $\theta$ varie. On peut donc le diriger vers l'origine, à l'opposé de $P(z_0)$&nbsp;: $|P|$ descend alors en dessous de son minimum. Cette contradiction montre que $P(z_0) = 0$.</p>
<div class="schema"><svg class="sv-w" viewBox="0 0 700 270" role="img" aria-label="L'image d'un petit cercle autour de z₀ tourne k fois autour de P(z₀) et passe donc plus près de 0"><defs><marker id="s9a0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><rect x="14" y="30" width="312" height="230" rx="6" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><rect x="374" y="30" width="312" height="230" rx="6" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><text x="170" y="22" font-size="14" fill="#1E293B" text-anchor="middle" >plan des <tspan font-style="italic">z</tspan></text><text x="530" y="22" font-size="14" fill="#1E293B" text-anchor="middle" >plan des valeurs <tspan font-style="italic">P</tspan>(<tspan font-style="italic">z</tspan>)</text><circle cx="150" cy="150" r="52" fill="#fff" stroke="#0B4F7C" stroke-width="2" stroke-dasharray="5 4"/><circle cx="150" cy="150" r="5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><text x="140" y="172" font-size="14" fill="#1E293B" text-anchor="end" ><tspan font-style="italic">z</tspan>₀</text><line x1="150" y1="150" x2="186.8" y2="118.6" stroke="#0B4F7C" stroke-width="1.8" marker-end="url(#s9a0)" /><circle cx="189.8" cy="116.6" r="4" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><text x="197.8" y="110.6" font-size="14" fill="#0B4F7C" text-anchor="start" ><tspan font-style="italic">z</tspan></text><text x="170" y="246" font-size="14" fill="#64748B" text-anchor="middle" >petit cercle de rayon <tspan font-style="italic">h</tspan> autour de <tspan font-style="italic">z</tspan>₀</text><line x1="425" y1="205" x2="570" y2="120" stroke="#64748B" stroke-width="1.4" stroke-dasharray="5 4" /><circle cx="570" cy="120" r="70.6" fill="none" stroke="#970E53" stroke-width="2.2" stroke-dasharray="5 4"/><circle cx="425" cy="205" r="5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><text x="425" y="227" font-size="14" fill="#1E293B" text-anchor="middle" >0</text><circle cx="570" cy="120" r="5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><text x="578" y="110" font-size="14" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">P</tspan>(<tspan font-style="italic">z</tspan>₀)</text><circle cx="509.1" cy="155.7" r="5.5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><text x="499.1" y="141.7" font-size="14" fill="#970E53" text-anchor="end" >plus près de 0</text><text x="570" y="212.6" font-size="14" fill="#970E53" text-anchor="middle" >image : le cercle, parcouru <tspan font-style="italic">k</tspan> fois</text><text x="547.5" y="157.8" font-size="14" fill="#64748B" text-anchor="start" >|<tspan font-style="italic">P</tspan>(<tspan font-style="italic">z</tspan>₀)|</text><line x1="336" y1="144" x2="364" y2="144" stroke="#64748B" stroke-width="1.8" marker-end="url(#s9a0)" /><text x="350" y="134" font-size="14" fill="#64748B" text-anchor="middle" ><tspan font-style="italic">P</tspan></text></svg><svg class="sv-n" viewBox="0 0 360 486" role="img" aria-label="L'image d'un petit cercle autour de z₀ tourne k fois autour de P(z₀)"><defs><marker id="s9n0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><rect x="10" y="28" width="340" height="170" rx="6" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><text x="180" y="19" font-size="14.0" fill="#1E293B" text-anchor="middle" >plan des <tspan font-style="italic">z</tspan></text><circle cx="150" cy="104" r="44" fill="#fff" stroke="#0B4F7C" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="150" cy="104" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><text x="142" y="124" font-size="13.5" fill="#1E293B" text-anchor="end" ><tspan font-style="italic">z</tspan>₀</text><line x1="150" y1="104" x2="180.7" y2="77.7" stroke="#0B4F7C" stroke-width="1.6" marker-end="url(#s9n0)" /><circle cx="183.7" cy="75.7" r="3.8" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><text x="190.7" y="70.7" font-size="14.0" fill="#0B4F7C" text-anchor="start" ><tspan font-style="italic">z</tspan></text><text x="180" y="186" font-size="12.5" fill="#64748B" text-anchor="middle" >petit cercle de rayon <tspan font-style="italic">h</tspan> autour de <tspan font-style="italic">z</tspan>₀</text><line x1="180" y1="202" x2="180" y2="224" stroke="#64748B" stroke-width="1.6" marker-end="url(#s9n0)" /><text x="192" y="218" font-size="14.0" fill="#64748B" text-anchor="start" ><tspan font-style="italic">P</tspan></text><rect x="10" y="254" width="340" height="222" rx="6" fill="#FBFCFE" stroke="#CBD5E1" stroke-width="1"/><text x="180" y="246" font-size="14.0" fill="#1E293B" text-anchor="middle" >plan des valeurs <tspan font-style="italic">P</tspan>(<tspan font-style="italic">z</tspan>)</text><line x1="70" y1="444" x2="250" y2="358" stroke="#64748B" stroke-width="1.3" stroke-dasharray="5 4" /><circle cx="250" cy="358" r="83.8" fill="none" stroke="#970E53" stroke-width="2" stroke-dasharray="5 4"/><circle cx="70" cy="444" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><text x="70" y="464" font-size="14.0" fill="#1E293B" text-anchor="middle" >0</text><circle cx="250" cy="358" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><text x="258" y="350" font-size="13.5" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">P</tspan>(<tspan font-style="italic">z</tspan>₀)</text><circle cx="174.4" cy="394.1" r="5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><text x="165.4" y="384.1" font-size="12.5" fill="#970E53" text-anchor="end" >plus près de 0</text><text x="236" y="463.8" font-size="12.5" fill="#970E53" text-anchor="middle" >image : le cercle, parcouru <tspan font-style="italic">k</tspan> fois</text><text x="220.2" y="396.1" font-size="13.0" fill="#64748B" text-anchor="start" >|<tspan font-style="italic">P</tspan>(<tspan font-style="italic">z</tspan>₀)|</text></svg><p class="schema-cap">Près de $z_0$, $P(z) \approx P(z_0) + c\,(z - z_0)^k$ : quand $z$ fait un tour sur un petit cercle, $P(z)$ fait $k$ tours autour de $P(z_0)$, et passe donc en un point plus proche de $0$ que $P(z_0)$.</p></div>
</details>

<div class="bloc bloc-prop">
<div class="bloc-titre">Racines conjuguées</div>

Si les coefficients de $P$ sont réels et si $z$ est une racine, alors son conjugué $\overline{z}$ est aussi une racine, avec la même multiplicité. Ainsi, les racines non réelles d'un polynôme réel vont par paires conjuguées, et un polynôme réel de degré impair a au moins une racine réelle.

</div>

La raison est que $P(\overline{z}) = \overline{P(z)}$ quand les coefficients sont réels. Il en résulte que tout polynôme réel se factorise en polynômes réels de degré $1$ et $2$ (un facteur du second degré $(z - w)(z - \overline{w})$ pour chaque paire de racines conjuguées).

Les racines de $z^n - 1$, les **racines $n$-ièmes de l'unité**, sont les sommets d'un polygone régulier inscrit dans le cercle unité, et leur somme est nulle (c'est une relation de Viète, puisque $z^n - 1$ n'a pas de terme en $z^{n-1}$). La page [Nombres complexes](../../arithmetique/complexes/#racines-de-lunité) les étudie, avec leurs puissances, leurs racines primitives, la constructibilité des polygones et le lien avec la transformée de Fourier rapide.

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

<div class="schema"><svg class="sv-w" viewBox="0 0 700 330" role="img" aria-label="Un pas de la méthode de Newton : la tangente en x_n coupe l'axe en x_(n+1)"><defs><marker id="s12a0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="40" y1="250" x2="520" y2="250" stroke="#94A3B8" stroke-width="1.4" marker-end="url(#s12a0)" /><polyline points="60,295 66.6,293.2 73.2,291.3 79.8,289.4 86.4,287.5 93,285.6 99.6,283.6 106.2,281.5 112.8,279.4 119.4,277.3 126,275.2 132.6,273 139.2,270.8 145.8,268.6 152.4,266.3 159,263.9 165.6,261.6 172.2,259.2 178.8,256.8 185.4,254.3 192,251.8 198.6,249.3 205.2,246.7 211.8,244.1 218.4,241.4 225,238.8 231.6,236 238.2,233.3 244.8,230.5 251.4,227.7 258,224.8 264.6,221.9 271.2,219 277.8,216 284.4,213 291,209.9 297.6,206.9 304.2,203.8 310.8,200.6 317.4,197.4 324,194.2 330.6,190.9 337.2,187.6 343.8,184.3 350.4,181 357,177.6 363.6,174.1 370.2,170.6 376.8,167.1 383.4,163.6 390,160 396.6,156.4 403.2,152.7 409.8,149 416.4,145.3 423,141.6 429.6,137.8 436.2,133.9 442.8,130 449.4,126.1 456,122.2 462.6,118.2 469.2,114.2 475.8,110.2 482.4,106.1 489,102" fill="none" stroke="#0B4F7C" stroke-width="2.6"/><text x="495" y="105.9" font-size="14" fill="#0B4F7C" text-anchor="start" ><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="192" y1="268" x2="456" y2="124" stroke="#970E53" stroke-width="2.2" /><line x1="175.5" y1="259" x2="264.6" y2="222.5" stroke="#D9A0BE" stroke-width="1.8" /><line x1="390" y1="250" x2="390" y2="160" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4 3" /><line x1="225" y1="250" x2="225" y2="238.8" stroke="#B7C0CC" stroke-width="1.2" stroke-dasharray="3 3" /><circle cx="390" cy="160" r="5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="225" cy="238.8" r="4" fill="#D9A0BE" stroke="#fff" stroke-width="1.5"/><circle cx="390" cy="250" r="5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><circle cx="225" cy="250" r="5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="196.7" cy="250" r="4" fill="#fff" stroke="#006C65" stroke-width="2"/><text x="398" y="209" font-size="14" fill="#64748B" text-anchor="start" ><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>ₙ)</text><text x="390" y="272" font-size="14" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan>ₙ</text><text x="227" y="272" font-size="14" fill="#970E53" text-anchor="middle" ><tspan font-style="italic">x</tspan>ₙ₊₁</text><text x="182.7" y="290" font-size="14" fill="#006C65" text-anchor="middle" >√2</text><text x="380" y="134" font-size="14" fill="#970E53" text-anchor="end" >tangente en <tspan font-style="italic">x</tspan>ₙ</text><line x1="387" y1="306" x2="228" y2="306" stroke="#64748B" stroke-width="1.4" marker-end="url(#s12a0)" /><text x="307.5" y="324" font-size="14" fill="#64748B" text-anchor="middle" ><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>ₙ) / <tspan font-style="italic">f</tspan>′(<tspan font-style="italic">x</tspan>ₙ)</text><text x="530" y="70" font-size="14" fill="#64748B" text-anchor="start" >pente de la tangente :</text><text x="530" y="92" font-size="15.6" fill="#1E293B" text-anchor="start" ><tspan font-style="italic">f</tspan>′(<tspan font-style="italic">x</tspan>ₙ)</text><text x="530" y="130" font-size="14" fill="#64748B" text-anchor="start" >elle coupe l'axe en</text><text x="530" y="152" font-size="14.7" fill="#970E53" text-anchor="start" ><tspan font-style="italic">x</tspan>ₙ − <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>ₙ)/<tspan font-style="italic">f</tspan>′(<tspan font-style="italic">x</tspan>ₙ)</text><text x="530" y="196" font-size="14" fill="#64748B" text-anchor="start" >ici <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>) = <tspan font-style="italic">x</tspan>² − 2,</text><text x="530" y="216" font-size="14" fill="#64748B" text-anchor="start" ><tspan font-style="italic">x</tspan>ₙ = 2 donne <tspan font-style="italic">x</tspan>ₙ₊₁ = 1,5</text></svg><svg class="sv-n" viewBox="0 0 360 338" role="img" aria-label="Un pas de la méthode de Newton"><defs><marker id="s12n0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="8" y1="186" x2="350" y2="186" stroke="#94A3B8" stroke-width="1.3" marker-end="url(#s12n0)" /><polyline points="24,216 28.3,214.8 32.6,213.6 36.9,212.3 41.2,211 45.5,209.7 49.8,208.4 54.1,207 58.4,205.6 62.7,204.2 67,202.8 71.3,201.3 75.6,199.9 79.9,198.4 84.2,196.8 88.5,195.3 92.8,193.7 97.1,192.1 101.4,190.5 105.7,188.9 110,187.2 114.3,185.5 118.6,183.8 122.9,182.1 127.2,180.3 131.5,178.5 135.8,176.7 140.1,174.9 144.4,173 148.7,171.1 153,169.2 157.3,167.3 161.6,165.3 165.9,163.3 170.2,161.3 174.5,159.3 178.8,157.2 183.1,155.2 187.4,153.1 191.7,150.9 196,148.8 200.3,146.6 204.6,144.4 208.9,142.2 213.2,140 217.5,137.7 221.8,135.4 226.1,133.1 230.4,130.8 234.7,128.4 239,126 243.3,123.6 247.6,121.2 251.9,118.7 256.2,116.2 260.5,113.7 264.8,111.2 269.1,108.6 273.4,106 277.7,103.4 282,100.8 286.3,98.1 290.6,95.5 294.9,92.8 299.2,90 303.5,87.3" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><text x="307.5" y="89.3" font-size="13.0" fill="#0B4F7C" text-anchor="start" ><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="110" y1="198" x2="282" y2="102" stroke="#970E53" stroke-width="2" /><line x1="99.3" y1="192" x2="157.3" y2="167.7" stroke="#D9A0BE" stroke-width="1.6" /><line x1="239" y1="186" x2="239" y2="126" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3" /><line x1="131.5" y1="186" x2="131.5" y2="178.5" stroke="#B7C0CC" stroke-width="1.2" stroke-dasharray="3 3" /><circle cx="239" cy="126" r="4.5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="131.5" cy="178.5" r="3.5" fill="#D9A0BE" stroke="#fff" stroke-width="1.5"/><circle cx="239" cy="186" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><circle cx="131.5" cy="186" r="4.5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="113.1" cy="186" r="3.5" fill="#fff" stroke="#006C65" stroke-width="2"/><text x="246" y="160" font-size="13.0" fill="#64748B" text-anchor="start" ><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>ₙ)</text><text x="239" y="206" font-size="14.0" fill="#1E293B" text-anchor="middle" ><tspan font-style="italic">x</tspan>ₙ</text><text x="137.5" y="206" font-size="14.0" fill="#970E53" text-anchor="middle" ><tspan font-style="italic">x</tspan>ₙ₊₁</text><text x="99.1" y="224" font-size="13.0" fill="#006C65" text-anchor="middle" >√2</text><text x="229" y="104" font-size="13.0" fill="#970E53" text-anchor="end" >tangente en <tspan font-style="italic">x</tspan>ₙ</text><line x1="236" y1="238" x2="134.5" y2="238" stroke="#64748B" stroke-width="1.3" marker-end="url(#s12n0)" /><text x="185.2" y="256" font-size="13.0" fill="#64748B" text-anchor="middle" ><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>ₙ) / <tspan font-style="italic">f</tspan>′(<tspan font-style="italic">x</tspan>ₙ)</text><text x="180" y="286" font-size="13.5" fill="#334155" text-anchor="middle" >pente de la tangente : <tspan font-style="italic">f</tspan>′(<tspan font-style="italic">x</tspan>ₙ)</text><text x="180" y="306" font-size="13.5" fill="#970E53" text-anchor="middle" >elle coupe l'axe en <tspan font-style="italic">x</tspan>ₙ − <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>ₙ)/<tspan font-style="italic">f</tspan>′(<tspan font-style="italic">x</tspan>ₙ)</text><text x="180" y="326" font-size="13.0" fill="#64748B" text-anchor="middle" >ici <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>) = <tspan font-style="italic">x</tspan>² − 2 ; <tspan font-style="italic">x</tspan>ₙ = 2 donne <tspan font-style="italic">x</tspan>ₙ₊₁ = 1,5</text></svg><p class="schema-cap">Un pas de la méthode de Newton pour $f(x) = x^2 - 2$ : on remplace la courbe par sa tangente, dont on sait trouver le zéro, puis on recommence à partir de ce zéro.</p></div>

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

<div class="schema"><svg class="sv-w" viewBox="0 0 700 256" role="img" aria-label="Les bassins attendus pour z²−1 (deux demi-plans) et pour z³−1 (trois secteurs)"><text x="170" y="20" font-size="14.7" fill="#1E293B" text-anchor="middle" >z² − 1</text><text x="530" y="20" font-size="14.7" fill="#1E293B" text-anchor="middle" >z³ − 1</text><defs><clipPath id="s13c1"><rect x="50" y="32" width="240" height="190"/></clipPath><clipPath id="s13c2"><rect x="410" y="32" width="240" height="190"/></clipPath></defs><g clip-path="url(#s13c1)"><rect x="50" y="32" width="120" height="190" fill="#FBE9CB"/><rect x="170" y="32" width="120" height="190" fill="#DCE8F4"/></g><line x1="50" y1="127" x2="290" y2="127" stroke="#94A3B8" stroke-width="1.2" /><line x1="170" y1="32" x2="170" y2="222" stroke="#970E53" stroke-width="2" stroke-dasharray="5 4" /><circle cx="110" cy="127" r="6" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="230" cy="127" r="6" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><text x="110" y="151" font-size="14" fill="#B8680A" text-anchor="middle" >−1</text><text x="230" y="151" font-size="14" fill="#0B4F7C" text-anchor="middle" >1</text><text x="170" y="244" font-size="14" fill="#970E53" text-anchor="middle" >frontière : une droite</text><g clip-path="url(#s13c2)"><polygon points="530,127 680,386.8 722.8,356.8 759.8,319.8 789.8,277 811.9,229.6 825.4,179.1 830,127 825.4,74.9 811.9,24.4 789.8,-23 759.8,-65.8 722.8,-102.8 680,-132.8" fill="#DCE8F4"/><polygon points="530,127 680,-132.8 632.6,-154.9 582.1,-168.4 530,-173 477.9,-168.4 427.4,-154.9 380,-132.8 337.2,-102.8 300.2,-65.8 270.2,-23 248.1,24.4 234.6,74.9 230,127" fill="#FBE9CB"/><polygon points="530,127 230,127 234.6,179.1 248.1,229.6 270.2,277 300.2,319.8 337.2,356.8 380,386.8 427.4,408.9 477.9,422.4 530,427 582.1,422.4 632.6,408.9 680,386.8" fill="#F6DCE8"/></g><line x1="530" y1="127" x2="592.5" y2="18.7" stroke="#970E53" stroke-width="2" stroke-dasharray="5 4" /><line x1="530" y1="127" x2="405" y2="127" stroke="#970E53" stroke-width="2" stroke-dasharray="5 4" /><line x1="530" y1="127" x2="592.5" y2="235.3" stroke="#970E53" stroke-width="2" stroke-dasharray="5 4" /><circle cx="592" cy="127" r="6" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><circle cx="499" cy="73.3" r="6" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="499" cy="180.7" r="6" fill="#970E53" stroke="#fff" stroke-width="1.5"/><text x="530" y="244" font-size="14" fill="#970E53" text-anchor="middle" >trois secteurs de 120° ?</text></svg><svg class="sv-n" viewBox="0 0 360 206" role="img" aria-label="Bassins attendus pour z²−1 et z³−1"><text x="90" y="20" font-size="14.0" fill="#1E293B" text-anchor="middle" >z² − 1</text><text x="270" y="20" font-size="14.0" fill="#1E293B" text-anchor="middle" >z³ − 1</text><defs><clipPath id="s13n1"><rect x="10" y="30" width="160" height="140"/></clipPath><clipPath id="s13n2"><rect x="190" y="30" width="160" height="140"/></clipPath></defs><g clip-path="url(#s13n1)"><rect x="10" y="30" width="80" height="140" fill="#FBE9CB"/><rect x="90" y="30" width="80" height="140" fill="#DCE8F4"/></g><line x1="10" y1="100" x2="170" y2="100" stroke="#94A3B8" stroke-width="1.2" /><line x1="90" y1="30" x2="90" y2="170" stroke="#970E53" stroke-width="1.8" stroke-dasharray="5 4" /><circle cx="50" cy="100" r="5" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="130" cy="100" r="5" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><text x="50" y="120" font-size="13.0" fill="#B8680A" text-anchor="middle" >−1</text><text x="130" y="120" font-size="13.0" fill="#0B4F7C" text-anchor="middle" >1</text><text x="90" y="192" font-size="13.0" fill="#970E53" text-anchor="middle" >frontière : une droite</text><g clip-path="url(#s13n2)"><polygon points="270,100 395,316.5 430.7,291.5 461.5,260.7 486.5,225 504.9,185.5 516.2,143.4 520,100 516.2,56.6 504.9,14.5 486.5,-25 461.5,-60.7 430.7,-91.5 395,-116.5" fill="#DCE8F4"/><polygon points="270,100 395,-116.5 355.5,-134.9 313.4,-146.2 270,-150 226.6,-146.2 184.5,-134.9 145,-116.5 109.3,-91.5 78.5,-60.7 53.5,-25 35.1,14.5 23.8,56.6 20,100" fill="#FBE9CB"/><polygon points="270,100 20,100 23.8,143.4 35.1,185.5 53.5,225 78.5,260.7 109.3,291.5 145,316.5 184.5,334.9 226.6,346.2 270,350 313.4,346.2 355.5,334.9 395,316.5" fill="#F6DCE8"/></g><line x1="270" y1="100" x2="312.5" y2="26.4" stroke="#970E53" stroke-width="1.8" stroke-dasharray="5 4" /><line x1="270" y1="100" x2="185" y2="100" stroke="#970E53" stroke-width="1.8" stroke-dasharray="5 4" /><line x1="270" y1="100" x2="312.5" y2="173.6" stroke="#970E53" stroke-width="1.8" stroke-dasharray="5 4" /><circle cx="312" cy="100" r="5" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><circle cx="249" cy="63.6" r="5" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="249" cy="136.4" r="5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><text x="270" y="192" font-size="13.0" fill="#970E53" text-anchor="middle" >trois secteurs de 120° ?</text></svg><p class="schema-cap">Chaque couleur est l'ensemble des points qui conduisent à la racine de même couleur. Pour $z^2 - 1$, la symétrie fixe la frontière. Pour $z^3 - 1$, les trois secteurs de $120^\circ$ sont ce que la symétrie suggère.</p></div>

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

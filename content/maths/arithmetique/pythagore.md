+++
title = "Triplets pythagoriciens"
date = 2021-03-06T14:20:50+01:00
weight = 5
csscommun = ["maths.css"]
+++

# Triplets pythagoriciens

Une corde à treize nœuds, tendue en triangle $3$, $4$, $5$, donne un angle droit parfait. Existe-t-il d'autres triangles rectangles dont les trois côtés sont entiers&nbsp;? Lesquels&nbsp;? Les [nombres complexes](../../complexes/plan/) vont nous aider à mettre la main sur tous les triplets pythagoriciens, ces triplets d'entiers $(a,b,c)$ tels que $a^2+b^2=c^2$.

{{< youtube-plus id="cQ2N0CX7a-4" ratio="16x9" width="800px" rounded=true shadow=true >}}

Le principe tient en une ligne&nbsp;: si $z = m + \mathrm{i}n$ avec $m$ et $n$ entiers, alors $z^2 = (m^2 - n^2) + 2mn\\,\mathrm{i}$ et $|z^2| = |z|^2 = m^2 + n^2$, donc la partie réelle, la partie imaginaire et le module de $z^2$ sont trois entiers qui vérifient le théorème de Pythagore.

<div class="bloc bloc-theo">
<div class="bloc-titre">Triplets pythagoriciens</div>

Pour tous entiers $m > n > 0$, $\\;(m^2 - n^2)^2 + (2mn)^2 = (m^2 + n^2)^2$. Les triplets **primitifs** ($a$, $b$, $c$ premiers entre eux dans leur ensemble) s'obtiennent tous ainsi, avec $m$ et $n$ premiers entre eux et de parités différentes, à l'ordre de $a$ et de $b$ près. Tous les autres triplets en sont des multiples.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration (idée)</div>

L'identité est celle de $|z^2|^2 = (|z|^2)^2$ pour $z = m + \mathrm{i}n$. Réciproquement, si $a^2 + b^2 = c^2$, alors $\left(\frac{a}{c}\right)^2 + \left(\frac{b}{c}\right)^2 = 1$&nbsp;: le nombre $\frac{a}{c} + \mathrm{i}\frac{b}{c}$ est un point du cercle unité à coordonnées rationnelles. En l'écrivant $\mathrm{e}^{\mathrm{i}\alpha}$ et en posant $t = \tan\frac{\alpha}{2}$, qui est rationnel, $t = \frac{n}{m}$, les formules de l'angle moitié donnent $\frac{a}{c} = \frac{m^2 - n^2}{m^2 + n^2}$ et $\frac{b}{c} = \frac{2mn}{m^2 + n^2}$. Les conditions sur $m$ et $n$ assurent que la fraction est irréductible. $\square$

</div>

## Doubler l'angle

Le nombre $\frac{z^2}{|z|^2} = \mathrm{e}^{2\mathrm{i}\arg z}$ est le point du cercle unité obtenu en doublant l'angle de $z$&nbsp;: c'est la multiplication des complexes (les angles s'ajoutent) qui fabrique tous les points rationnels du cercle.

<div class="fig">
<div class="fig-titre">Un triplet pythagoricien avec un nombre complexe</div>
<p class="fig-ctl"><label for="py-m">$m$ = <span id="py-mv" class="badge"></span></label><input type="range" id="py-m" min="2" max="12" step="1" value="4"></p>
<p class="fig-ctl"><label for="py-n">$n$ = <span id="py-nv" class="badge"></span></label><input type="range" id="py-n" min="1" max="11" step="1" value="1"></p>
<svg id="py-svg" viewBox="0 0 340 230" role="img" aria-label="Le carré du nombre complexe m + in et le triangle rectangle dont les côtés sont la partie réelle, la partie imaginaire et le module" style="max-width:400px;"></svg>
<div class="reserve"><p class="fig-val" id="py-val"></p><p class="fig-val" aria-hidden="true">z = 00 + 0 i &nbsp;→&nbsp; z² = 000 + 00 i, |z²| = 000<br>000² + 00² = 00000 + 000 = 00000 = 000²<br>triplet non primitif&nbsp;: multiple de (00, 00, 00), angle 2θ où θ = arg z</p></div>
</div>
<script>
(function () {
  var svg = document.getElementById('py-svg'), val = document.getElementById('py-val'), sm = document.getElementById('py-m'), sn = document.getElementById('py-n');
  var BLEU = '#004D80', MAG = '#970E53', OR = '#C2770B';
  function pgcd(a, b) { return b === 0 ? a : pgcd(b, a % b); }
  function dessiner() {
    var m = parseInt(sm.value, 10), n = parseInt(sn.value, 10);
    if (n >= m) { n = m - 1; sn.value = n; }
    document.getElementById('py-mv').textContent = m; document.getElementById('py-nv').textContent = n;
    var a = m * m - n * n, b = 2 * m * n, c = m * m + n * n, s = Math.min(250 / a, 150 / b), X0 = 40, Y0 = 195;
    var A = [X0, Y0], B = [X0 + a * s, Y0], C = [X0 + a * s, Y0 - b * s], h = '';
    h += '<line x1="20" y1="' + Y0 + '" x2="330" y2="' + Y0 + '" stroke="#CBD5E1"/><line x1="' + X0 + '" y1="20" x2="' + X0 + '" y2="215" stroke="#CBD5E1"/>';
    h += '<polygon points="' + A + ' ' + B + ' ' + C + '" fill="' + BLEU + '" fill-opacity="0.08" stroke="' + BLEU + '" stroke-width="2"/>';
    var q = 12; h += '<polyline points="' + (B[0] - q) + ',' + Y0 + ' ' + (B[0] - q) + ',' + (Y0 - q) + ' ' + B[0] + ',' + (Y0 - q) + '" fill="none" stroke="' + BLEU + '"/>';
    var ang = Math.atan2(b, a), r = 30;
    h += '<path d="M' + (X0 + r) + ',' + Y0 + ' A' + r + ',' + r + ' 0 0 0 ' + (X0 + r * Math.cos(ang)).toFixed(1) + ',' + (Y0 - r * Math.sin(ang)).toFixed(1) + '" fill="none" stroke="' + MAG + '" stroke-width="1.8"/>';
    h += '<circle cx="' + C[0].toFixed(1) + '" cy="' + C[1].toFixed(1) + '" r="5.5" fill="' + MAG + '" stroke="#fff" stroke-width="1.5"/>';
    function t(x, y, s, col, anc) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (anc || 'middle') + '" font-size="13" font-family="Georgia,serif" fill="' + col + '" paint-order="stroke" stroke="#fff" stroke-width="3">' + s + '</text>'; }
    h += t((A[0] + B[0]) / 2, Y0 + 16, 'a = m² − n² = ' + a, BLEU) + t(B[0] - 8, (B[1] + C[1]) / 2 + 4, 'b = 2mn = ' + b, BLEU, 'end') + t((A[0] + C[0]) / 2 - 6, (A[1] + C[1]) / 2 - 10, 'c = m² + n² = ' + c, MAG, 'end') + t(X0 + r + 24, Y0 - 6, '2θ', MAG, 'start');
    svg.innerHTML = h;
    var g = pgcd(pgcd(a, b), c), prim = g === 1;
    val.innerHTML = 'z = ' + m + ' + ' + n + ' i &nbsp;→&nbsp; z² = ' + a + ' + ' + b + ' i, |z²| = ' + c + '<br>' + a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + (c * c) + ' = ' + c + '²<br>' + (prim ? 'triplet primitif' : 'triplet non primitif&nbsp;: multiple de (' + (a / g) + ', ' + (b / g) + ', ' + (c / g) + ')') + ', angle 2θ où θ = arg z';
  }
  sm.addEventListener('input', dessiner); sn.addEventListener('input', dessiner);
  dessiner();
})();
</script>

## Exercice

<details class="exercice">
<summary class="exercice-titre">Un exercice</summary>
<p>Quel triplet pythagoricien obtient-on avec $(m, n) = (6, 1)$&nbsp;? et avec $(m, n) = (7, 4)$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Pour $(6, 1)$&nbsp;: $m^2 - n^2 = 35$, $2mn = 12$, $m^2 + n^2 = 37$, et $35^2 + 12^2 = 1225 + 144 = 1369 = 37^2$. Pour $(7, 4)$&nbsp;: $33$, $56$, $65$, et $33^2 + 56^2 = 1089 + 3136 = 4225 = 65^2$.</p>
</details>
</details>

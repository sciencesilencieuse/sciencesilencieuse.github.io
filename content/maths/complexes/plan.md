+++
title = "Le plan complexe"
date = 2021-03-06T14:20:50+01:00
weight = 1
csscommun = ["maths.css"]
+++

# Le plan complexe

{{% notice type="note" round="true" %}}
[Très belle série de vidéos](https://www.youtube.com/playlist?list=PLiaHhY2iBX9g6KIvZ_703G3KJXapKkNaF) présentant les complexes.
{{% /notice %}}

Les nombres complexes sont la clôture algébrique des réels ([on l'a vu ici](../../fondements/ensembles/))&nbsp;: une extension dans laquelle tout polynôme a ses racines. On les croit donc nés de l'algèbre, et c'est vrai. Mais leur force vient d'ailleurs&nbsp;: ce sont des points du plan, et calculer avec eux, c'est **bouger**. Ajouter déplace, multiplier fait tourner.

Cette page installe ces deux gestes, puis s'en sert pour découper le cercle en parts égales. Le rôle des complexes dans la résolution des équations (formule de Cardan, théorème de d'Alembert-Gauss, racines conjuguées) est traité dans la page [Équations](../../algebre/equations/).

## Le plan complexe {#plan}

Aucun nombre réel n'a un carré égal à $-1$. On en invente donc un, noté $\mathrm{i}$, et l'on s'autorise à calculer avec les nombres $a + \mathrm{i}b$ comme avec des polynômes en $\mathrm{i}$, en remplaçant $\mathrm{i}^2$ par $-1$. Un tel nombre a deux composantes, $a$ et $b$&nbsp;: c'est un point du plan. Les opérations deviennent alors des gestes géométriques.

<div class="bloc bloc-def">
<div class="bloc-titre">Nombre complexe</div>

Un **nombre complexe** s'écrit $z = a + \mathrm{i}b$ avec $a$ et $b$ réels et $\mathrm{i}^2 = -1$. On note $a = \operatorname{Re}(z)$ sa **partie réelle** et $b = \operatorname{Im}(z)$ sa **partie imaginaire**. Le nombre $z$ est représenté par le point $M(a, b)$ du plan, son **image**. L'ensemble des complexes est noté $\mathbb{C}$.

Le **conjugué** de $z$ est $\overline{z} = a - \mathrm{i}b$ (le symétrique de $z$ par rapport à l'axe réel). Le **module** de $z$ est $|z| = \sqrt{a^2 + b^2}$, la distance de $M$ à l'origine. Si $z \neq 0$, un **argument** de $z$ est un angle $\theta$ tel que $z = |z|(\cos\theta + \mathrm{i}\sin\theta)$, défini à un multiple de $2\pi$ près.

</div>

L'addition de deux complexes est l'addition des vecteurs. Pour la multiplication, on calcule $z\overline{z} = a^2 + b^2 = |z|^2$, ce qui permet de diviser&nbsp;: $\dfrac{1}{z} = \dfrac{\overline{z}}{|z|^2}$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Multiplier, c'est tourner et dilater</div>

Pour deux complexes non nuls $z$ et $w$,

<p style="text-align:center">$|zw| = |z|\,|w| \qquad \text{et} \qquad \arg(zw) = \arg z + \arg w \pmod{2\pi}.$</p>

Les modules se multiplient et les arguments s'ajoutent&nbsp;: multiplier par $w$ est une rotation d'angle $\arg w$ combinée à une dilatation de rapport $|w|$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Écrivons $z = r(\cos\theta + \mathrm{i}\sin\theta)$ et $w = s(\cos\varphi + \mathrm{i}\sin\varphi)$. En développant et en utilisant les formules d'addition du cosinus et du sinus,

<p style="text-align:center">$zw = rs\big[(\cos\theta\cos\varphi - \sin\theta\sin\varphi) + \mathrm{i}(\sin\theta\cos\varphi + \cos\theta\sin\varphi)\big] = rs\big[\cos(\theta + \varphi) + \mathrm{i}\sin(\theta + \varphi)\big].$</p>

Le module de $zw$ est donc $rs$ et un argument est $\theta + \varphi$. $\square$

</div>

Dans la figure suivante, on déplace les points $z$ et $w$ (à la souris ou au doigt) et l'on choisit l'opération. Avec le produit, les angles s'ajoutent et les longueurs se multiplient&nbsp;; avec le quotient, les angles se soustraient et les longueurs se divisent.

<div class="fig">
<div class="fig-titre">Opérations dans le plan complexe</div>
<p class="fig-ctl"><label for="cm-op">Opération&nbsp;:</label><select id="cm-op" class="sel-seul"><option value="prod">produit z × w</option><option value="quo">quotient z / w</option><option value="som">somme z + w</option></select></p>
<svg id="cm-svg" viewBox="0 0 360 300" role="img" aria-label="Le plan complexe, avec deux points z et w que l'on peut déplacer, et le résultat de l'opération choisie" style="max-width:420px;touch-action:none;"></svg>
<p class="fig-val" id="cm-val"></p>
<p class="fig-val note">Déplacer les points <i>z</i> (bleu) et <i>w</i> (orange). Les arcs montrent les arguments.</p>
</div>
<script>
(function () {
  var svg = document.getElementById('cm-svg'), val = document.getElementById('cm-val'), sel = document.getElementById('cm-op');
  var W = 360, H = 300, S = 30, OX = 180, OY = 150, BLEU = '#004D80', OR = '#C2770B', MAG = '#970E53', RMAX = 2.4;
  var z = [1.4, 0.9], w = [1.0, -0.6], drag = null;
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function cx(p) { return fr(p[0], 2) + (p[1] < 0 ? ' − ' : ' + ') + fr(Math.abs(p[1]), 2) + ' i'; }
  function mod(p) { return Math.hypot(p[0], p[1]); }
  function arg(p) { return Math.atan2(p[1], p[0]) * 180 / Math.PI; }
  function px(p) { return [OX + p[0] * S, OY - p[1] * S]; }
  function resultat() {
    var o = sel.value;
    if (o === 'prod') { return [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]]; }
    if (o === 'quo') { var d = w[0] * w[0] + w[1] * w[1]; return d < 1e-6 ? [0, 0] : [(z[0] * w[0] + z[1] * w[1]) / d, (z[1] * w[0] - z[0] * w[1]) / d]; }
    return [z[0] + w[0], z[1] + w[1]];
  }
  function arc(p, r, col) {
    var a = Math.atan2(p[1], p[0]); if (mod(p) < 1e-6) { return ''; }
    var x1 = OX + r, y1 = OY, x2 = OX + r * Math.cos(a), y2 = OY - r * Math.sin(a), grand = Math.abs(a) > Math.PI ? 1 : 0, sens = a >= 0 ? 0 : 1;
    return '<path d="M' + x1 + ',' + y1 + ' A' + r + ',' + r + ' 0 ' + grand + ' ' + sens + ' ' + x2.toFixed(1) + ',' + y2.toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="1.6" opacity="0.8"/>';
  }
  function fleche(p, col, n) {
    var q = px(p), dx = q[0] - OX, dy = q[1] - OY, L = Math.hypot(dx, dy);
    if (L < 1) { return ''; }
    var ux = dx / L, uy = dy / L, tx = q[0] - ux * 9, ty = q[1] - uy * 9;
    return '<line x1="' + OX + '" y1="' + OY + '" x2="' + tx.toFixed(1) + '" y2="' + ty.toFixed(1) + '" stroke="' + col + '" stroke-width="2.2"/><polygon points="' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + ' ' + (tx - uy * 4).toFixed(1) + ',' + (ty + ux * 4).toFixed(1) + ' ' + (tx + uy * 4).toFixed(1) + ',' + (ty - ux * 4).toFixed(1) + '" fill="' + col + '"/>';
  }
  function dessiner() {
    var h = '', i, r = resultat(), op = sel.value, qz = px(z), qw = px(w), qr = px(r);
    for (i = -6; i <= 6; i++) { h += '<line x1="' + (OX + i * S) + '" y1="0" x2="' + (OX + i * S) + '" y2="' + H + '" stroke="' + (i === 0 ? '#64748B' : '#E6ECF3') + '"/>'; }
    for (i = -5; i <= 5; i++) { h += '<line x1="0" y1="' + (OY + i * S) + '" x2="' + W + '" y2="' + (OY + i * S) + '" stroke="' + (i === 0 ? '#64748B' : '#E6ECF3') + '"/>'; }
    h += '<circle cx="' + OX + '" cy="' + OY + '" r="' + S + '" fill="none" stroke="#94A3B8" stroke-dasharray="4 3"/>';
    h += '<text x="' + (OX + S + 3) + '" y="' + (OY + 13) + '" font-size="10" fill="#64748B" font-family="Georgia,serif">1</text><text x="' + (OX + 5) + '" y="' + (OY - S - 3) + '" font-size="10" fill="#64748B" font-family="Georgia,serif">i</text>';
    if (op !== 'som') { h += arc(z, 22, BLEU) + arc(w, 30, OR) + arc(r, 38, MAG); }
    if (op === 'som') { h += '<polygon points="' + OX + ',' + OY + ' ' + qz[0] + ',' + qz[1] + ' ' + qr[0] + ',' + qr[1] + ' ' + qw[0] + ',' + qw[1] + '" fill="#970E53" fill-opacity="0.07" stroke="#970E53" stroke-opacity="0.35" stroke-dasharray="4 3"/>'; }
    h += fleche(r, MAG, 'r') + fleche(z, BLEU, 'z') + fleche(w, OR, 'w');
    h += '<circle cx="' + qr[0].toFixed(1) + '" cy="' + qr[1].toFixed(1) + '" r="6" fill="' + MAG + '" stroke="#fff" stroke-width="1.5"/>';
    h += '<g data-p="z" style="cursor:grab"><circle cx="' + qz[0].toFixed(1) + '" cy="' + qz[1].toFixed(1) + '" r="16" fill="#fff" fill-opacity="0.01"/><circle cx="' + qz[0].toFixed(1) + '" cy="' + qz[1].toFixed(1) + '" r="8" fill="' + BLEU + '" stroke="#fff" stroke-width="2"/></g>';
    h += '<g data-p="w" style="cursor:grab"><circle cx="' + qw[0].toFixed(1) + '" cy="' + qw[1].toFixed(1) + '" r="16" fill="#fff" fill-opacity="0.01"/><circle cx="' + qw[0].toFixed(1) + '" cy="' + qw[1].toFixed(1) + '" r="8" fill="' + OR + '" stroke="#fff" stroke-width="2"/></g>';
    function t(p, s, col) { var q = px(p); return '<text x="' + (q[0] + 10).toFixed(1) + '" y="' + (q[1] - 9).toFixed(1) + '" font-size="14" font-style="italic" font-family="Georgia,serif" fill="' + col + '" paint-order="stroke" stroke="#fff" stroke-width="3">' + s + '</text>'; }
    h += t(z, 'z', BLEU) + t(w, 'w', OR) + t(r, op === 'prod' ? 'zw' : op === 'quo' ? 'z/w' : 'z + w', MAG);
    svg.innerHTML = h;
    var l1 = '<span style="color:' + BLEU + '">z = ' + cx(z) + '</span> &nbsp; |z| = ' + fr(mod(z), 2) + ', arg = ' + fr(arg(z), 0) + '°';
    var l2 = '<span style="color:' + OR + '">w = ' + cx(w) + '</span> &nbsp; |w| = ' + fr(mod(w), 2) + ', arg = ' + fr(arg(w), 0) + '°';
    var l3 = '<span style="color:' + MAG + '">' + (op === 'prod' ? 'zw' : op === 'quo' ? 'z/w' : 'z + w') + ' = ' + cx(r) + '</span> &nbsp; module ' + fr(mod(r), 2) + ', arg = ' + fr(arg(r), 0) + '°';
    var l4 = op === 'prod' ? '|z|·|w| = ' + fr(mod(z) * mod(w), 2) + ' &nbsp; arg z + arg w = ' + fr(arg(z) + arg(w), 0) + '° (à 360° près)' : op === 'quo' ? '|z|/|w| = ' + fr(mod(w) > 1e-6 ? mod(z) / mod(w) : 0, 2) + ' &nbsp; arg z − arg w = ' + fr(arg(z) - arg(w), 0) + '° (à 360° près)' : 'addition des vecteurs : parallélogramme';
    val.innerHTML = l1 + '<br>' + l2 + '<br>' + l3 + '<br>' + l4;
  }
  function vers(e) { var m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; var q = pt.matrixTransform(m), p = [(q.x - OX) / S, (OY - q.y) / S], n = Math.hypot(p[0], p[1]); if (n > RMAX) { p = [p[0] * RMAX / n, p[1] * RMAX / n]; } return p; }
  svg.addEventListener('pointerdown', function (e) { var g = e.target.closest ? e.target.closest('g[data-p]') : null; if (!g) { return; } drag = g.getAttribute('data-p'); svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener('pointermove', function (e) { if (!drag) { return; } var p = vers(e); if (drag === 'z') { z = p; } else { w = p; } dessiner(); });
  function fin() { drag = null; }
  svg.addEventListener('pointerup', fin); svg.addEventListener('pointercancel', fin);
  sel.addEventListener('change', dessiner);
  dessiner();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">Des nombres «&nbsp;imaginaires&nbsp;»</summary>
<p>C'est Descartes qui, en 1637, baptise «&nbsp;imaginaires&nbsp;» les racines carrées de nombres négatifs&nbsp;; le mot est une moquerie, et il est resté. Longtemps, on a utilisé ces nombres comme un échafaudage dont on espérait ne rien retrouver dans le résultat. Leur représentation par des points du plan est proposée en 1797 par un arpenteur danois, Caspar Wessel, dans une revue de l'Académie de Copenhague que personne ne lit, puis redécouverte en 1806 par Jean-Robert Argand, un employé de bureau parisien, et popularisée par Gauss à partir de 1831.</p>
</details>

<div class="bloc bloc-def">
<div class="bloc-titre">Forme exponentielle</div>

La **formule d'Euler** pose $\mathrm{e}^{\mathrm{i}\theta} = \cos\theta + \mathrm{i}\sin\theta$. Tout complexe non nul s'écrit alors $z = r\\,\mathrm{e}^{\mathrm{i}\theta}$, avec $r = |z|$ et $\theta = \arg z$.

</div>

Avec cette écriture, le théorème précédent n'est plus qu'une règle sur les exposants&nbsp;: $r\mathrm{e}^{\mathrm{i}\theta} \times s\mathrm{e}^{\mathrm{i}\varphi} = rs\\,\mathrm{e}^{\mathrm{i}(\theta + \varphi)}$. On en tire la formule de Moivre, $(\cos\theta + \mathrm{i}\sin\theta)^n = \cos(n\theta) + \mathrm{i}\sin(n\theta)$, et l'identité $\mathrm{e}^{\mathrm{i}\pi} + 1 = 0$, qui relie $\mathrm{e}$, $\mathrm{i}$, $\pi$, $1$ et $0$.

<details class="encadre">
<summary class="encadre-titre">Pourquoi $\mathrm{e}^{\mathrm{i}\theta} = \cos\theta + \mathrm{i}\sin\theta$&nbsp;?</summary>
<p>La fonction exponentielle réelle est la somme de la série $\mathrm{e}^x = \sum_{k \ge 0} \frac{x^k}{k!}$, et c'est cette série qui sert de définition pour un exposant complexe. En remplaçant $x$ par $\mathrm{i}\theta$ et en séparant les termes pairs et les termes impairs (les puissances de $\mathrm{i}$ valent successivement $1$, $\mathrm{i}$, $-1$, $-\mathrm{i}$), on obtient $\mathrm{e}^{\mathrm{i}\theta} = \Big(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \dots\Big) + \mathrm{i}\Big(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \dots\Big)$, c'est-à-dire les séries de $\cos\theta$ et de $\sin\theta$. Voir aussi la page sur le <a href="../../arithmetique/exponentielle/">nombre e</a>.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Le plus beau théorème</summary>
<p>Dans son cours de physique, Richard Feynman présente la formule d'Euler, dont $\mathrm{e}^{\mathrm{i}\pi} + 1 = 0$ est un cas particulier, comme «&nbsp;la formule la plus remarquable des mathématiques&nbsp;». On raconte que le mathématicien Benjamin Peirce, la démontrant au tableau devant ses étudiants de Harvard, aurait conclu&nbsp;: «&nbsp;Messieurs, cela est absolument paradoxal, nous ne pouvons le comprendre, et nous ne savons pas ce que cela signifie, mais nous l'avons démontré, et donc nous savons que cela doit être la vérité.&nbsp;»</p>
<p>Une façon de se représenter la formule&nbsp;: multiplier par $\mathrm{e}^{\mathrm{i}\theta}$ fait tourner d'un angle $\theta$ dans le plan, et un demi-tour, d'angle $\pi$, change tout nombre en son opposé.</p>
</details>

## Racines de l'unité {#racines-de-lunité}

Si multiplier par $\mathrm{e}^{\mathrm{i}\alpha}$ fait tourner d'un angle $\alpha$, quels nombres reviennent à $1$ après $n$ multiplications&nbsp;? Ceux qui tournent d'un multiple de $\frac{2\pi}{n}$.

<div class="bloc bloc-def">
<div class="bloc-titre">Racines de l'unité</div>

Les solutions de $z^n = 1$ sont les $n$ nombres $\mathrm{e}^{2\mathrm{i}k\pi/n}$ pour $k = 0, 1, \dots, n - 1$, les **racines $n$-ièmes de l'unité**. Ce sont les sommets d'un polygone régulier à $n$ côtés inscrit dans le cercle unité, et leur somme est nulle pour $n \ge 2$.

</div>

En notant $\omega = \mathrm{e}^{2\mathrm{i}\pi/n}$, les racines sont les puissances $1, \omega, \omega^2, \dots, \omega^{n-1}$&nbsp;: multiplier par $\omega$ fait tourner d'un cran. Leur somme est nulle d'après les relations de Viète (voir la page [Équations](../../algebre/equations/#dans-les-complexes--quand-le-discriminant-est-négatif)), puisque le polynôme $z^n - 1$ n'a pas de terme en $z^{n-1}$&nbsp;; géométriquement, le polygone est en équilibre autour de son centre.

Les racines $n$-ièmes de l'unité qui ne sont des racines $m$-ièmes pour aucun $m < n$ sont dites **primitives**&nbsp;: ce sont les $\omega^k$ avec $k$ premier avec $n$, au nombre de $\varphi(n)$ (l'indicatrice d'Euler). Les puissances d'une racine primitive parcourent toutes les racines&nbsp;; les puissances d'une racine non primitive ne parcourent qu'un sous-polygone (ou une étoile).

<div class="fig">
<div class="fig-titre">Les racines <i>n</i>-ièmes de l'unité</div>
<p class="fig-ctl"><label for="ru-n">$n$ = <span id="ru-nv" class="badge"></span></label><input type="range" id="ru-n" min="1" max="24" step="1" value="12"></p>
<svg id="ru-svg" viewBox="0 0 340 300" role="img" aria-label="Les racines n-ièmes de l'unité sur le cercle unité, et la ligne polygonale formée par les puissances de la racine choisie" style="max-width:380px;touch-action:manipulation;"></svg>
<div class="reserve"><p class="fig-val" id="ru-val"></p><p class="fig-val" aria-hidden="true"><b>ω<sup>0</sup></b> = e<sup>2iπ·0/00</sup> = −0,000 + 0,000 i &nbsp;·&nbsp; ordre 00 (racine primitive)<br>00 racines primitives (φ(00) = 00)</p></div>
<p class="fig-val note">Cliquer sur une racine pour voir ses puissances successives (le polygone ou l'étoile qu'elles dessinent). Les racines primitives sont en rose.</p>
</div>
<script>
(function () {
  var svg = document.getElementById('ru-svg'), val = document.getElementById('ru-val'), sn = document.getElementById('ru-n'), nv = document.getElementById('ru-nv');
  var CX = 170, CY = 150, R = 115, BLEU = '#004D80', MAG = '#970E53', k = 1;
  function pgcd(a, b) { return b === 0 ? a : pgcd(b, a % b); }
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function pt(j, n) { var a = 2 * Math.PI * j / n; return [CX + R * Math.cos(a), CY - R * Math.sin(a), Math.cos(a), Math.sin(a)]; }
  function dessiner() {
    var n = parseInt(sn.value, 10), h = '', j, p, q;
    nv.textContent = n; if (k >= n) { k = n > 1 ? 1 : 0; }
    h += '<line x1="' + (CX - R - 18) + '" y1="' + CY + '" x2="' + (CX + R + 18) + '" y2="' + CY + '" stroke="#CBD5E1"/><line x1="' + CX + '" y1="' + (CY - R - 18) + '" x2="' + CX + '" y2="' + (CY + R + 18) + '" stroke="#CBD5E1"/>';
    h += '<circle cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="#F8FAFC" stroke="#94A3B8"/>';
    if (n >= 3) { var poly = []; for (j = 0; j < n; j++) { p = pt(j, n); poly.push(p[0].toFixed(1) + ',' + p[1].toFixed(1)); } h += '<polygon points="' + poly.join(' ') + '" fill="#004D80" fill-opacity="0.06" stroke="#004D80" stroke-opacity="0.35"/>'; }
    var ord = k === 0 ? 1 : n / pgcd(k, n), orb = [];
    for (j = 0; j <= ord; j++) { p = pt((k * j) % n, n); orb.push(p[0].toFixed(1) + ',' + p[1].toFixed(1)); }
    if (ord >= 2) { h += '<polyline points="' + orb.join(' ') + '" fill="none" stroke="' + MAG + '" stroke-width="2" stroke-linejoin="round"/>'; }
    for (j = 0; j < n; j++) {
      p = pt(j, n); var prim = pgcd(j, n) === 1 && n > 1 || n === 1 && j === 0, on = j === k;
      h += '<g data-k="' + j + '" style="cursor:pointer"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="15" fill="#fff" fill-opacity="0.01"/><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (on ? 8 : 6) + '" fill="' + (prim ? MAG : BLEU) + '" stroke="#fff" stroke-width="1.6"/></g>';
      if (n <= 16) { var a = 2 * Math.PI * j / n; h += '<text x="' + (CX + (R + 16) * Math.cos(a)).toFixed(1) + '" y="' + (CY - (R + 16) * Math.sin(a) + 4).toFixed(1) + '" text-anchor="middle" font-size="11" font-family="Georgia,serif" fill="#475569" pointer-events="none">' + j + '</text>'; }
    }
    svg.innerHTML = h;
    var phi = 0; for (j = 1; j <= n; j++) { if (pgcd(j, n) === 1) { phi++; } }
    var s = pt(k, n), ordre = k === 0 ? 1 : n / pgcd(k, n);
    val.innerHTML = '<b>ω<sup>' + k + '</sup></b> = e<sup>2iπ·' + k + '/' + n + '</sup> = ' + fr(s[2], 3) + (s[3] < 0 ? ' − ' : ' + ') + fr(Math.abs(s[3]), 3) + ' i &nbsp;·&nbsp; ordre ' + ordre + (ordre === n ? ' (racine primitive)' : '') + '<br>' + phi + ' racine' + (phi > 1 ? 's' : '') + ' primitive' + (phi > 1 ? 's' : '') + ' (φ(' + n + ') = ' + phi + ')';
  }
  svg.addEventListener('click', function (e) { var g = e.target.closest ? e.target.closest('g[data-k]') : null; if (!g) { return; } k = parseInt(g.getAttribute('data-k'), 10); dessiner(); });
  sn.addEventListener('input', dessiner);
  dessiner();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">Gauss et le polygone à dix-sept côtés</summary>
<p>En 1796, à dix-huit ans, Carl Friedrich Gauss a montré que le polygone régulier à $17$ côtés se construit à la règle et au compas. Construire ce polygone revient à construire le nombre $\cos\frac{2\pi}{17}$, et Gauss y parvient en ramenant l'équation $z^{17} = 1$ à une suite d'équations du second degré, dont les racines carrées se construisent. Il a ensuite établi que le polygone à $n$ côtés est constructible si $n$ est un produit d'une puissance de $2$ et de nombres premiers de Fermat distincts (les nombres premiers de la forme $2^{2^j} + 1$&nbsp;: $3$, $5$, $17$, $257$, $65\,537$), et Wantzel a montré en 1837 que la condition est aussi nécessaire. Le lien avec les équations est celui de la théorie de Galois (voir la page <a href="../../algebre/equations/#le-cinquième-degré--abel-ruffini-et-galois">Équations</a>).</p>
</details>

Les racines de l'unité sont aussi le matériau de la transformée de Fourier rapide (voir la page [FFT et polynômes](../../algebre/fft/)), et ce sont des exemples d'[entiers algébriques](../racines/#entiers-algébriques), ces nombres qui dessinent de si jolies figures.

## Et ensuite&nbsp;?

Un nombre qui tourne finit par faire le tour de quelque chose. C'est l'idée des [intégrales de contour](../contours/), un des outils préférés des physiciens. On peut aussi aller voir ce que dessinent [les racines de millions de polynômes](../racines/), ou ce que devient un point que l'on élève au carré [encore et encore](../mandelbrot/).

## Exercices

<details class="exercice">
<summary class="exercice-titre">Deux exercices</summary>
<p><b>1.</b> Écrire $1 + \mathrm{i}$ sous forme exponentielle et calculer $(1 + \mathrm{i})^8$.</p>
<details class="solution">
<summary>Solution</summary>
<p>$|1 + \mathrm{i}| = \sqrt{2}$ et $\arg(1 + \mathrm{i}) = \frac{\pi}{4}$, donc $1 + \mathrm{i} = \sqrt{2}\,\mathrm{e}^{\mathrm{i}\pi/4}$. Alors $(1 + \mathrm{i})^8 = (\sqrt{2})^8\,\mathrm{e}^{2\mathrm{i}\pi} = 16$.</p>
</details>
<p><b>2.</b> Écrire les racines sixièmes de l'unité, vérifier que leur somme est nulle et déterminer lesquelles sont primitives.</p>
<details class="solution">
<summary>Solution</summary>
<p>Ce sont $\mathrm{e}^{\mathrm{i}k\pi/3}$ pour $k = 0, \dots, 5$&nbsp;: $1$, $\frac{1 + \mathrm{i}\sqrt{3}}{2}$, $\frac{-1 + \mathrm{i}\sqrt{3}}{2}$, $-1$, $\frac{-1 - \mathrm{i}\sqrt{3}}{2}$, $\frac{1 - \mathrm{i}\sqrt{3}}{2}$. Les parties réelles s'annulent deux à deux ($1 + (-1)$ et $\frac12 - \frac12 - \frac12 + \frac12$), ainsi que les parties imaginaires, donc la somme est nulle. Les racines primitives sont celles pour lesquelles $k$ est premier avec $6$, soit $k = 1$ et $k = 5$ ($\varphi(6) = 2$).</p>
</details>
</details>

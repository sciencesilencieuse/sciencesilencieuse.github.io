+++
title = "Complexes"
date = 2021-03-06T14:20:50+01:00
weight = 4
+++

<style>
mjx-container[display="true"] { max-width:100%; overflow-x:auto; overflow-y:hidden; }
h2
{
color:#970E53 !important;
}
h3
{
color:#004D80 !important;
}
.bloc
{
    max-width: 40rem;
    margin: 1.4em auto;
    border: 2px solid;
    border-radius: 12px;
    padding: 0.6em 1.3em 0.4em 1.3em;
}
.bloc-titre
{
    font-weight: bold;
    margin-bottom: 0.3em;
}
.bloc-def { border-color: #004D80; background: #EEF4FA; }
.bloc-prop { border-color: #C2770B; background: #FDF6EC; }
.bloc-theo { border-color: #970E53; background: #FBF1F5; }
.bloc-preuve { border-color: #64748B; background: #F1F5F9; }
.bloc-def > .bloc-titre { color: #004D80; }
.bloc-prop > .bloc-titre { color: #C2770B; }
.bloc-theo > .bloc-titre { color: #970E53; }
.bloc-preuve > .bloc-titre { color: #475569; }
.encadre
{
    max-width: 40rem;
    margin: 1.4em auto;
    border: 2px solid #006C65;
    border-radius: 12px;
    background: #F3F8F7;
    padding: 0.6em 1.3em 0.4em 1.3em;
}
.encadre-titre
{
    font-weight: bold;
    color: #006C65;
    margin-bottom: 0.3em;
}
details.encadre > summary
{
    display: block;
    cursor: pointer;
    list-style: none;
}
details.encadre > summary::-webkit-details-marker
{
    display: none;
}
details.encadre > summary::before
{
    content: "\25B8\00A0";
}
details.encadre[open] > summary::before
{
    content: "\25BE\00A0";
}
.exercice
{
    max-width: 40rem;
    margin: 1.4em auto;
    border: 2px solid #6B4FA0;
    border-radius: 12px;
    background: #F6F3FA;
    padding: 0.6em 1.3em 0.4em 1.3em;
}
.exercice-titre
{
    font-weight: bold;
    color: #6B4FA0;
    margin-bottom: 0.3em;
}
details.exercice > summary
{
    display: block;
    cursor: pointer;
    list-style: none;
}
details.exercice > summary::-webkit-details-marker
{
    display: none;
}
details.exercice > summary::before
{
    content: "\25B8\00A0";
}
details.exercice[open] > summary::before
{
    content: "\25BE\00A0";
}
details.solution > summary
{
    cursor: pointer;
    color: #6B4FA0;
    font-style: italic;
}
.fig
{
    max-width: 40rem;
    margin: 1.4em auto;
    text-align: center;
}
.fig > svg
{
    display: block;
    margin: 0 auto;
    width: 100%;
    max-width: 460px;
    height: auto;
}
.fig canvas
{
    display: block;
    margin: 0.4em auto;
    width: 100%;
    max-width: 420px;
    height: auto;
    border-radius: 8px;
}
.fig .scene3d canvas
{
    display: block;
    width: 100%;
    max-width: none;
    margin: 0.4em auto;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
    background: #fff;
}
.scene3d-erreur
{
    color: #970E53;
}
.fig-ctl
{
    margin: 0.4em 0 0.2em;
    text-align: center;
}
.fig-ctl label
{
    display: block;
}
.fig-ctl input[type="range"]
{
    display: block;
    margin: 0.3em auto;
    width: min(16em, 100%);
    accent-color: #004D80;
}
.fig-ctl select
{
    font-size: 1em;
    padding: 0.1em 0.4em;
    max-width: 100%;
}
.fig-ctl button
{
    font-size: 0.9em;
    padding: 0.1em 0.7em;
    margin: 0.15em 0.1em;
    border: 2px solid #004D80;
    border-radius: 8px;
    background: #EEF4FA;
    color: #004D80;
    cursor: pointer;
}
.fig-ctl select.sel-seul
{
    display: block;
    margin: 0.3em auto;
    text-align-last: center;
}
.fig-val.note
{
    font-size: 0.85em;
    color: #64748B;
}
.fig-ctl .coef
{
    display: inline-block;
    margin: 0.1em 0.25em;
}
.fig-ctl .coef input
{
    width: 3.8em;
    font-size: 0.95em;
    text-align: center;
}
.fig-val
{
    font-size: 0.95em;
    color: #334155;
    margin: 0.2em 0;
}
.tbl
{
    border-collapse: collapse;
    border: none;
    margin: 0.8em auto;
    font-size: 0.95em;
    max-width: 100%;
}
.tbl td, .tbl th
{
    border: 1px solid #C7DDDC;
    padding: 0.3em 0.7em;
    text-align: center;
}
.tbl th
{
    background: #EEF4FA;
}
.bloc-prop .tbl
{
    border-collapse: separate;
    border-spacing: 0;
    margin: 0.7em auto 0.9em;
    background: #fff;
    border: 1px solid #E3C48F;
    border-radius: 8px;
    overflow: hidden;
}
.bloc-prop .tbl th, .bloc-prop .tbl td
{
    border: none;
    border-bottom: 1px solid #F0DDBE;
    padding: 0.4em 0.9em;
    background: #fff;
}
.bloc-prop .tbl tr:last-child th, .bloc-prop .tbl tr:last-child td
{
    border-bottom: none;
}
.bloc-prop .tbl th
{
    background: #F8E8CE;
    color: #8A5208;
    text-align: left;
    white-space: nowrap;
    border-right: 2px solid #E3C48F;
}
.bloc-prop .tbl tr:first-child td
{
    background: #FDF3E1;
    color: #8A5208;
}
.bloc-prop .tbl td
{
    min-width: 3.2em;
}
@media (max-width: 480px)
{
    .bloc-prop .tbl th, .bloc-prop .tbl td
    {
        padding: 0.35em 0.45em;
        font-size: 0.92em;
    }
    .bloc-prop .tbl td
    {
        min-width: 0;
    }
    .bloc-prop .tbl mjx-container, .bloc-prop .tbl mjx-math
    {
        white-space: nowrap !important;
    }
}
.bloc-prop .tbl caption
{
    caption-side: top;
    color: #8A5208;
    font-size: 0.9em;
    font-style: italic;
    padding-bottom: 0.3em;
}
.bloc-prop .tbl td:nth-child(3)
{
    font-weight: bold;
    border-left: 1px dashed #E3C48F;
    border-right: 1px dashed #E3C48F;
}
.fig
{
    background: #FAFCFE;
    border: 1px solid #D5DFEA;
    border-radius: 14px;
    padding: 0.7em 0.9em 0.8em;
    box-shadow: 0 1px 3px rgba(15, 40, 80, 0.08);
}
.fig-titre
{
    font-weight: bold;
    color: #004D80;
    font-size: 0.95em;
    letter-spacing: 0.01em;
    margin: 0 0 0.35em;
    padding-bottom: 0.3em;
    border-bottom: 1px solid #E3EAF2;
}
.fig > svg
{
    background: #fff;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
    box-sizing: border-box;
}
.fig canvas
{
    border: 1px solid #E2E8F0;
    box-sizing: border-box;
}
.fig-ctl label
{
    color: #334155;
}
.fig-ctl .badge, .badge
{
    display: inline-block;
    min-width: 2.6em;
    padding: 0 0.55em;
    border-radius: 999px;
    background: #E2EEF9;
    color: #004D80;
    font-weight: bold;
    font-variant-numeric: tabular-nums;
}
.fig-ctl input[type="range"]
{
    height: 1.4em;
    cursor: pointer;
}
.fig-ctl input[type="number"], .fig-ctl select
{
    border: 1px solid #B6C4D4;
    border-radius: 8px;
    background: #fff;
    color: #1E293B;
    padding: 0.2em 0.4em;
    box-shadow: inset 0 1px 2px rgba(15, 40, 80, 0.06);
}
.fig-ctl input[type="number"]:focus, .fig-ctl select:focus
{
    outline: 2px solid #7FB0DB;
    outline-offset: 1px;
}
.fig-ctl button
{
    border: 1px solid #9DB8D3;
    border-radius: 999px;
    background: #fff;
    color: #004D80;
    padding: 0.2em 0.9em;
    margin: 0.2em 0.15em;
    box-shadow: 0 1px 2px rgba(15, 40, 80, 0.1);
    transition: background 0.15s, border-color 0.15s, transform 0.05s;
}
.fig-ctl button:hover
{
    background: #E8F1FA;
    border-color: #004D80;
}
.fig-ctl button:active
{
    transform: translateY(1px);
    box-shadow: none;
}
.fig-ctl button:focus-visible
{
    outline: 2px solid #7FB0DB;
    outline-offset: 2px;
}
.fig-val
{
    background: #fff;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
    padding: 0.4em 0.8em;
    margin: 0.55em auto 0.2em;
    max-width: 34rem;
}
.fig-val:empty
{
    display: none;
}
.fig-val.note
{
    background: none;
    border: none;
    padding: 0.1em 0.4em;
}
.sysaff
{
    display: grid;
    grid-template-columns: auto auto auto auto auto auto;
    align-items: center;
    justify-content: center;
    justify-items: center;
    column-gap: 0.28em;
    row-gap: 0.15em;
    margin: 0.5em auto 0.7em;
    padding: 0.35em 0.9em;
    width: fit-content;
    max-width: 100%;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.3em;
    background: #fff;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
}
.sysaff .acc
{
    grid-row: 1 / span 2;
    font-size: 2.9em;
    font-weight: 100;
    line-height: 1;
    color: #94A3B8;
    margin-right: 0.1em;
}
.sysaff i
{
    font-style: italic;
}
.sysaff .tr
{
    white-space: nowrap;
}
.sysaff .a { justify-self: end; }
.sysaff .c { justify-self: start; }
.rel
{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.25em 0.3em;
    max-width: 30rem;
    margin: 0.35em auto;
    padding: 0.3em 0.6em;
    border-left: 5px solid var(--c);
    border-radius: 8px;
    background: #fff;
    border-top: 1px solid #E2E8F0;
    border-right: 1px solid #E2E8F0;
    border-bottom: 1px solid #E2E8F0;
}
.rel .relnum
{
    font-weight: bold;
    color: var(--c);
    margin-right: 0.3em;
}
.rel .coef
{
    display: inline-flex;
    align-items: center;
    gap: 0.25em;
    margin: 0;
    line-height: 1;
}
.rel .coef input, .rel select
{
    box-sizing: border-box;
    height: 2.1em;
    margin: 0;
    font-size: 1em;
    line-height: 1.2;
    vertical-align: middle;
}
.rel .coef input
{
    width: 3.8em;
}
.rel select
{
    padding: 0 0.3em;
}
#grosseformule
{
    overflow-x: auto;
    margin-top: -0.5em;
    margin-bottom: -0.5em;
}
.mj-grille
{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.6em;
}
.mj-grille canvas
{
    max-width: 100%;
    width: 100%;
    height: auto;
    margin: 0.2em auto;
    border: 1px solid #E2E8F0;
}
@media (max-width: 640px)
{
    .mj-grille
    {
        grid-template-columns: 1fr;
    }
}
</style>

# Nombres complexes

{{% notice type="note" round="true" %}}
[Très belle série de vidéos](https://www.youtube.com/playlist?list=PLiaHhY2iBX9g6KIvZ_703G3KJXapKkNaF) présentant les complexes.
{{% /notice %}}

Comme on l'a vu [ici](../../fondements/ensembles/), les complexes sont la clôture algébrique des réels, une extension permettant à tout polynôme d'avoir ses racines dans l'ensemble.

Et chez les complexes, ces racines peuvent tracer de jolies figures comme on va le voir dans la suite.

Cette page présente d'abord les nombres complexes eux-mêmes (le plan complexe, le module et l'argument, les racines de l'unité), puis ce que dessinent les racines de polynômes à coefficients entiers, avant de visiter quelques endroits où ils apparaissent là où on ne les attend pas&nbsp;: une fractale, les triplets pythagoriciens, la répartition des nombres premiers. Leur rôle dans la résolution des équations (formule de Cardan, théorème de d'Alembert-Gauss, racines conjuguées) est traité dans la page [Équations](../../algebre/equations/).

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
<p>La fonction exponentielle réelle est la somme de la série $\mathrm{e}^x = \sum_{k \ge 0} \frac{x^k}{k!}$, et c'est cette série qui sert de définition pour un exposant complexe. En remplaçant $x$ par $\mathrm{i}\theta$ et en séparant les termes pairs et les termes impairs (les puissances de $\mathrm{i}$ valent successivement $1$, $\mathrm{i}$, $-1$, $-\mathrm{i}$), on obtient $\mathrm{e}^{\mathrm{i}\theta} = \Big(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \dots\Big) + \mathrm{i}\Big(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \dots\Big)$, c'est-à-dire les séries de $\cos\theta$ et de $\sin\theta$. Voir aussi la page sur le <a href="../exponentielle/">nombre e</a>.</p>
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
<p class="fig-val" id="ru-val"></p>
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

Les racines de l'unité sont aussi le matériau de la transformée de Fourier rapide (voir la page [FFT et polynômes](../../algebre/fft/)), et ce sont des exemples d'entiers algébriques, objet de la section suivante.

## Entiers algébriques

<div class="bloc bloc-def">
<div class="bloc-titre">Nombre algébrique, entier algébrique</div>

Un **nombre algébrique** est un nombre réel ou complexe solution d'une équation polynomiale à coefficients dans le corps $\mathbb{Q}$ des rationnels. Si le polynôme peut être choisi **unitaire** (de coefficient dominant $1$) et à coefficients entiers, on parle d'**entier algébrique**.

</div>

Les entiers relatifs, $\sqrt{2}$ (racine de $x^2 - 2$), le nombre d'or $\frac{1 + \sqrt{5}}{2}$ (racine de $x^2 - x - 1$) et les racines de l'unité (racines de $z^n - 1$) sont des entiers algébriques. Le nombre $\frac{1}{2}$ est algébrique (racine de $2x - 1$) sans être un entier algébrique. Les nombres comme $\pi$ ou $\mathrm{e}$ ne sont racines d'aucun polynôme à coefficients rationnels&nbsp;: on les dit **transcendants**.

### Polynômes à coefficients égaux à 1 ou −1

Traçons l'ensemble des racines des $2^{21}$ (≈ 2 millions) polynômes de degré 20 possibles si chacun des coefficients vaut soit 1, soit -1.<br>
Exemple d'un de ces polynômes&nbsp;: $-x^{20}+x^{19}+x^{18}+x^{17}-x^{16}-x^{15}-x^{14}-x^{13}+x^{12}-x^{11}+x^{10}-x^{9}+x^{8}+x^{7}+x^{6}-x^{5}-x^{4}-x^{3}-x^{2}+x+1$<br>
Un polynôme de degré 20 a 20 racines complexes. On se retrouve donc avec 40 millions de points (dont beaucoup sont aux mêmes endroits)... Et cela donne ça&nbsp;:

![](/racine0.png)

Dans la figure suivante, on choisit le degré $n$&nbsp;: sont tracées les racines des $2^n$ polynômes de degré $n$ dont les coefficients valent $1$ ou $-1$ (le coefficient dominant est pris égal à $1$, puisque $P$ et $-P$ ont les mêmes racines).

<div class="fig" style="max-width:46rem">
<div class="fig-titre">Les racines des polynômes à coefficients 1 ou −1</div>
<p class="fig-ctl"><label for="rp-n">Degré $n$ = <span id="rp-nv" class="badge"></span></label><input type="range" id="rp-n" min="1" max="16" step="1" value="10"></p>
<canvas id="rp-cv" width="600" height="600" role="img" aria-label="Les racines de tous les polynômes de degré n dont les coefficients valent 1 ou −1, dans le plan complexe, que l'on peut déplacer et agrandir" style="touch-action:none;cursor:grab;width:min(100%,560px);max-width:none;"></canvas>
<p class="fig-ctl"><button type="button" id="rp-go">Animer ▶</button><button type="button" id="rp-zp">Zoom +</button><button type="button" id="rp-zm">Zoom −</button><button type="button" id="rp-r">Vue initiale</button><button type="button" id="rp-z1">Près de 1</button><button type="button" id="rp-zi">Près de i</button></p>
<p class="fig-val" id="rp-val"></p>
<p class="fig-val note">Le calcul se fait dans la page, en arrière-plan. Glisser pour déplacer, molette ou boutons pour zoomer. Cercle en pointillés&nbsp;: le cercle unité.</p>
</div>
<script>
(function () {
  var cv = document.getElementById('rp-cv'), ctx = cv.getContext('2d'), sn = document.getElementById('rp-n'), nv = document.getElementById('rp-nv'), val = document.getElementById('rp-val'), bGo = document.getElementById('rp-go');
  var W = 600, H = 600, R0 = 1.8, cx = 0, cy = 0, R = R0, n = 10, morceaux = [], total = 0, avance = 0, travail = null, worker = null, cache = {}, auto = null, sale = false, ptr = null;
  /* calcul : pour chaque polynôme x^n + x^(n-1) + a_(n-2) x^(n-2) + ... + a_0 (a_k = ±1), racines par la méthode de Durand-Kerner ;
     les polynômes dont le coefficient de x^(n-1) vaut −1 ont les racines opposées, d'où les 2n points par polynôme */
  var SRC = 'function calc(n,m0,m1){var c=new Float64Array(n+1),zr=new Float64Array(n),zi=new Float64Array(n),out=new Float32Array((m1-m0)*2*n*2),o=0,m,k,i,j,it;' +
    'for(m=m0;m<m1;m++){c[n]=1;c[n-1]=1;for(k=0;k<n-1;k++){c[k]=((m>>k)&1)?1:-1;}' +
    'for(k=0;k<n;k++){var a=6.283185307179586*k/n+0.35;zr[k]=Math.cos(a);zi[k]=Math.sin(a);}' +
    'for(it=0;it<120;it++){var dm=0;for(i=0;i<n;i++){var pr=1,pi=0,t;for(j=n-1;j>=0;j--){t=pr*zr[i]-pi*zi[i]+c[j];pi=pr*zi[i]+pi*zr[i];pr=t;}' +
    'var qr=1,qi=0;for(j=0;j<n;j++){if(j!==i){var xr=zr[i]-zr[j],xi=zi[i]-zi[j];t=qr*xr-qi*xi;qi=qr*xi+qi*xr;qr=t;}}' +
    'var d=qr*qr+qi*qi;if(d<1e-300){continue;}var sr=(pr*qr+pi*qi)/d,si=(pi*qr-pr*qi)/d;zr[i]-=sr;zi[i]-=si;var e=Math.abs(sr)+Math.abs(si);if(e>dm){dm=e;}}if(dm<1e-11){break;}}' +
    'for(k=0;k<n;k++){out[o++]=zr[k];out[o++]=zi[k];out[o++]=-zr[k];out[o++]=-zi[k];}}return out;}';
  var calc = new Function(SRC + ';return calc;')();
  try {
    var url = URL.createObjectURL(new Blob([SRC + ';onmessage=function(e){var d=e.data;postMessage({id:d.id,pts:calc(d.n,d.a,d.b),a:d.a,b:d.b},[]);};'], { type: 'text/javascript' }));
    worker = new Worker(url);
    worker.onmessage = recu;
    worker.onerror = function () { worker = null; };
  } catch (err) { worker = null; }
  var idCalc = 0, TAILLE = 1500;
  function demarrer() {
    idCalc++; morceaux = []; avance = 0; total = Math.pow(2, n - 1); travail = { n: n, id: idCalc };
    suite();
  }
  function suite() {
    if (!travail || travail.n !== n) { return; }
    if (avance >= total) { travail = null; cache[n] = morceaux; legende(); return; }
    var b = Math.min(total, avance + Math.max(1, Math.round(TAILLE * 12 / n)));
    if (worker) { worker.postMessage({ id: idCalc, n: n, a: avance, b: b }); }
    else { var id = idCalc, a = avance; setTimeout(function () { if (id === idCalc) { recu({ data: { id: id, pts: calc(n, a, b), a: a, b: b } }); } }, 0); }
  }
  function recu(e) {
    var d = e.data; if (d.id !== idCalc || !travail) { return; }
    morceaux.push(d.pts); avance = d.b; sale = true; planifier(); legende(); suite();
  }
  function legende() {
    var pts = 0, i; for (i = 0; i < morceaux.length; i++) { pts += morceaux[i].length / 2; }
    nv.textContent = n;
    val.innerHTML = 'Degré <b>' + n + '</b>&nbsp;: ' + Math.pow(2, n).toLocaleString('fr-FR') + ' polynômes, ' + (n * Math.pow(2, n)).toLocaleString('fr-FR') + ' racines' + (travail ? ' &nbsp;·&nbsp; calcul en cours (' + Math.round(100 * avance / total) + '&nbsp;%)' : '');
  }
  var grille = new Float32Array(W * H), img = ctx.createImageData(W, H);
  var STOPS = [[0, [255, 255, 255]], [0.3, [172, 202, 228]], [0.62, [0, 77, 128]], [1, [151, 14, 83]]];
  function couleur(t) { var i; for (i = 1; i < STOPS.length; i++) { if (t <= STOPS[i][0]) { var a = STOPS[i - 1], b = STOPS[i], u = (t - a[0]) / (b[0] - a[0]); return [a[1][0] + (b[1][0] - a[1][0]) * u, a[1][1] + (b[1][1] - a[1][1]) * u, a[1][2] + (b[1][2] - a[1][2]) * u]; } } return STOPS[STOPS.length - 1][1]; }
  function dessiner() {
    var r = n <= 8 ? 3 : (R < 0.5 ? 3 : R < 1.2 ? 2 : 1), k, i, x, y, dx, dy, p, w, s = W / (2 * R), mx = 0, c, v, o;
    grille.fill(0);
    for (k = 0; k < morceaux.length; k++) {
      var a = morceaux[k];
      for (i = 0; i < a.length; i += 2) {
        x = Math.round((a[i] - cx) * s + W / 2); y = Math.round(H / 2 - (a[i + 1] - cy) * s);
        if (x < r || y < r || x >= W - r || y >= H - r) { continue; }
        for (dy = -r; dy <= r; dy++) { for (dx = -r; dx <= r; dx++) { w = r === 1 ? (dx === 0 && dy === 0 ? 1 : 0.35) : Math.exp(-(dx * dx + dy * dy) / (0.55 * r * r)); grille[(y + dy) * W + x + dx] += w; } }
      }
    }
    for (p = 0; p < grille.length; p++) { if (grille[p] > mx) { mx = grille[p]; } }
    var ech = [], q99; for (p = 0; p < grille.length; p += 5) { if (grille[p] > 0) { ech.push(grille[p]); } }
    ech.sort(function (u, v) { return u - v; }); q99 = ech.length ? ech[Math.floor(0.985 * (ech.length - 1))] : 1;
    var ref = Math.log(1 + Math.max(n <= 8 ? mx * 0.9 : q99 * 1.4, 1));
    for (p = 0; p < grille.length; p++) {
      v = grille[p]; o = 4 * p;
      if (v <= 0) { img.data[o] = 255; img.data[o + 1] = 255; img.data[o + 2] = 255; img.data[o + 3] = 255; continue; }
      c = couleur(Math.min(1, Math.pow(Math.log(1 + v) / ref, 0.85)));
      img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    ctx.strokeStyle = 'rgba(100,116,139,0.4)'; ctx.lineWidth = 1; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.arc(W / 2 - cx * s, H / 2 + cy * s, s, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(0, H / 2 + cy * s); ctx.lineTo(W, H / 2 + cy * s); ctx.moveTo(W / 2 - cx * s, 0); ctx.lineTo(W / 2 - cx * s, H); ctx.stroke();
    ctx.fillStyle = '#475569'; ctx.font = '13px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText('1', W / 2 - cx * s + s + 4, H / 2 + cy * s - 5); ctx.fillText('i', W / 2 - cx * s + 5, H / 2 + cy * s - s - 4);
  }
  var dtmp = 0;
  function planifier() { if (!dtmp) { dtmp = requestAnimationFrame(function () { dtmp = 0; dessiner(); }); } }
  function zoomer(f, ux, uy) { var nR = Math.max(0.01, Math.min(R0, R * f)), zr = cx + R * ux, zi = cy - R * uy; R = nR; cx = zr - R * ux; cy = zi + R * uy; borner(); planifier(); }
  function borner() { cx = Math.max(-2.5, Math.min(2.5, cx)); cy = Math.max(-2.5, Math.min(2.5, cy)); }
  function rel(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; }
  cv.addEventListener('wheel', function (e) { e.preventDefault(); var u = rel(e); zoomer(e.deltaY < 0 ? 0.8 : 1.25, u[0], u[1]); }, { passive: false });
  cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); ptr = [e.clientX, e.clientY]; cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', function (e) { if (!ptr) { return; } var r = cv.getBoundingClientRect(); cx -= (e.clientX - ptr[0]) / r.width * 2 * R; cy += (e.clientY - ptr[1]) / r.height * 2 * R; ptr = [e.clientX, e.clientY]; borner(); planifier(); });
  function lache() { ptr = null; cv.style.cursor = 'grab'; }
  cv.addEventListener('pointerup', lache); cv.addEventListener('pointercancel', lache);
  cv.addEventListener('dblclick', function (e) { var u = rel(e); zoomer(0.5, u[0], u[1]); });
  document.getElementById('rp-zp').addEventListener('click', function () { zoomer(0.5, 0, 0); });
  document.getElementById('rp-zm').addEventListener('click', function () { zoomer(2, 0, 0); });
  document.getElementById('rp-r').addEventListener('click', function () { cx = 0; cy = 0; R = R0; planifier(); });
  document.getElementById('rp-z1').addEventListener('click', function () { cx = 1; cy = 0; R = 0.4; planifier(); });
  document.getElementById('rp-zi').addEventListener('click', function () { cx = 0; cy = 1; R = 0.4; planifier(); });
  function choisir(m) {
    n = m; sn.value = m; nv.textContent = m;
    if (cache[m]) { morceaux = cache[m]; travail = null; idCalc++; avance = total = 1; sale = true; legende(); planifier(); }
    else { demarrer(); legende(); }
  }
  sn.addEventListener('input', function () { arreter(); choisir(parseInt(sn.value, 10)); });
  function arreter() { if (auto) { clearInterval(auto); auto = null; bGo.textContent = 'Animer ▶'; } }
  bGo.addEventListener('click', function () {
    if (auto) { arreter(); return; }
    bGo.textContent = 'Pause ❚❚'; var m = 1; choisir(m);
    auto = setInterval(function () { if (travail) { return; } m++; if (m > 16) { arreter(); return; } choisir(m); }, 1100);
  });
  choisir(10);
})();
</script>

{{% notice type="note" round="true" %}}
[Cette page](https://math.ucr.edu/home/baez/roots/) pour en savoir plus. Ça parle même de dragons&nbsp;!
{{% /notice %}}

### Trinômes à coefficients entiers

En représentant dans le plan complexe les racines d'un polynôme de degré 2 dont on fait varier chacun des trois coefficients entiers entre -100 et 100, on obtient la jolie figure suivante (ici dans une zone centrée sur zéro et de rayon 1,7)&nbsp;:

![](/racinarithm.png?width=800px)

D'après la page [Équations](../../algebre/equations/#dans-les-complexes--quand-le-discriminant-est-négatif), pour avoir des racines ailleurs que sur l'axe des abscisses, il faut un discriminant négatif. On obtient alors des solutions complexes conjuguées&nbsp;: $z\_\pm = \frac{-b \pm i\sqrt{4ac - b^2}}{2a}$, c'est-à-dire $z = x \pm \mathrm{i}y$ avec $x = -\frac{b}{2a}$ et $y = \frac{\sqrt{4ac - b^2}}{2a}$ (on suppose $a > 0$, quitte à changer tous les signes).

**Qu'obtient-on si on fixe $a$ et $b$ et qu'on fait varier $c$&nbsp;?**

On obtient des droites verticales plantées aux abscisses $-\frac{b}{2a}$. Ce sont les droites $\operatorname{Re}(z) = x\_0$ au-dessus desquelles vit la «&nbsp;parabole cachée&nbsp;» de la section [Où se cachent les racines complexes d'une parabole&nbsp;?](../../algebre/equations/#racines-cachees)&nbsp;: quand $c$ augmente, la hauteur $y$ des racines au-dessus de l'axe réel augmente aussi.

**Qu'obtient-on si on fixe $a$ et $c$ et qu'on fait varier $b$&nbsp;?**

Prenons le module au carré de nos racines complexes&nbsp;:

<div id="grosseformule">

$$|z|^2 = \left(-\frac{b}{2a}\right)^2 + \left(\frac{\sqrt{4ac - b^2}}{2a}\right)^2 = \frac{b^2 + 4ac - b^2}{4a^2} = \frac{c}{a}$$

</div>

Le module est donc $|z| = \sqrt{\frac{c}{a}}$. Cela signifie que pour un couple $(a, c)$ fixé, toutes les racines obtenues en faisant varier $b$ se trouvent sur un cercle centré à l'origine. Les rayons visibles sont donc des racines carrées de nombres rationnels ($\sqrt{1}$, $\sqrt{2}$, $\sqrt{1/2}$, etc.).

Cette valeur est aussi celle que donnent les relations de Viète (page [Équations](../../algebre/equations/#dans-les-complexes--quand-le-discriminant-est-négatif))&nbsp;: les deux racines étant conjuguées, leur produit $z\overline{z} = |z|^2$ vaut $\frac{c}{a}$.

**Et si on fixe $b$ et $c$ et qu'on fait varier $a$&nbsp;?**

En injectant $z = x + iy$ dans $az^2+bz+c=0$, on obtient&nbsp;:

<div id="grosseformule">

$$a(x + iy)^2 + b(x + iy) + c = 0$$

</div>

<div id="grosseformule">

$$a(x^2 - y^2 + 2ixy) + bx + iby + c = 0$$

</div>

En séparant les parties réelle et imaginaire, on aboutit au système suivant&nbsp;:

<div id="grosseformule">

$$
\begin{cases}
a(x^2 - y^2) + bx + c = 0 & \text{(partie réelle)} \\\\
2axy + by = 0 \implies y(2ax + b) = 0 & \text{(partie imaginaire)} 
\end{cases}
$$

</div>

Comme on étudie les racines complexes, $y ≠ 0$, ce qui impose la condition&nbsp;:

$$2ax + b = 0 \implies a = -\frac{b}{2x}$$

On retrouve que les racines non réelles sont sur la droite $x = -\frac{b}{2a}$&nbsp;: la partie imaginaire de $az^2 + bz + c$ s'annule sur l'axe réel ($y = 0$) ou sur cette droite, les deux lignes tracées dans le plan de la scène 3D de la page [Équations](../../algebre/equations/#racines-cachees).

Substituons cette expression de $a$ dans l'équation de la partie réelle&nbsp;:

$$\left(-\frac{b}{2x}\right)(x^2 - y^2) + bx + c = 0$$

Multiplions toute l'équation par $-2x$ (pour $x \neq 0$)&nbsp;:

$$b(x^2 - y^2) - 2bx^2 - 2cx = 0$$
$$-bx^2 - by^2 - 2cx = 0$$

En multipliant par $-1/b$ (pour $b ≠ 0$), on obtient une équation de cercle caractéristique&nbsp;:

$$x^2 + y^2 + \frac{2c}{b}x = 0$$
En mettant sous forme canonique (complétion du carré)&nbsp;:

$$\left(x + \frac{c}{b}\right)^2 + y^2 = \left(\frac{c}{b}\right)^2$$

Équation de cercles dont le centre est situé sur l'axe des réels à la coordonnée $\left(-\frac{c}{b}, 0\right)$ et de rayon $R = \left|\frac{c}{b}\right|$.<br>
Puisque la distance du centre à l'origine est égale au rayon, tous ces cercles sont tangents à l'axe imaginaire à l'origine $(0,0)$.

**Quid des zones d'exclusion&nbsp;?**

Autour de chaque fraction $\frac{p}{q}$ de l'axe réel, il y a un disque dans lequel aucune racine non réelle ne tombe. Le calcul suivant donne son rayon.

Calculons la distance au carré entre une racine complexe $z = x + iy$ et un point rationnel quelconque $\frac{p}{q}$ situé sur l'axe des abscisses (où $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$).

$$\left|z - \frac{p}{q}\right|^2 = \left(x - \frac{p}{q}\right)^2 + y^2$$

Nous savons d'autre part que $x = -\frac{b}{2a}$ et $y^2 = \frac{4ac - b^2}{4a^2}$. Injectons ces expressions&nbsp;:

<div id="grosseformule">

$$
\begin{aligned}
\left|z - \frac{p}{q}\right|^2 &= \left(-\frac{b}{2a} - \frac{p}{q}\right)^2 + \frac{4ac - b^2}{4a^2}\\\\
& =\frac{(bq + 2ap)^2 + q^2(4ac - b^2)}{4a^2q^2}
\end{aligned}
$$

</div>


Développons le numérateur&nbsp;:

<div id="grosseformule">

$$b^2q^2 + 4abpq + 4a^2p^2 + 4acq^2 - b^2q^2 = 4a^2p^2 + 4abpq + 4acq^2$$

</div>

En simplifiant par $4a^2$ au numérateur et au dénominateur, on obtient&nbsp;:

$$\left|z - \frac{p}{q}\right|^2 = \frac{ap^2 + bpq + cq^2}{aq^2}$$

Posons $I = ap^2 + bpq + cq^2$. Puisque $a, b, c, p, q$     sont tous des entiers, $I$ est obligatoirement un entier.<br>
De plus, si $I = 0$, cela signifierait que le nombre rationnel $\frac{p}{q}$ est une solution exacte de l'équation $at^2 + bt + c = 0$. Or, nous avons posé comme condition initiale que l'équation possède des racines strictement complexes ($\Delta < 0$). Le polynôme n'admet donc aucune racine réelle. Par conséquent, $I$ ne peut pas être nul&nbsp;:

$$I \in \mathbb{Z}^* \implies |I| \ge 1$$ 

On en déduit l'inégalité fondamentale suivante&nbsp;:

$$\left|z - \frac{p}{q}\right|^2 \ge \frac{1}{a q^2}$$

Comme les coefficients de la figure sont bornés par $N = 100$, la valeur maximale de $a$ est $100$. On obtient donc le rayon d'exclusion minimal théorique autour de n'importe quelle fraction $\frac{p}{q}$ :

$$\left|z - \frac{p}{q}\right| \ge \frac{1}{q\sqrt{100}} = \frac{1}{10q}$$

Conclusion :

Autour de $0$ ($\frac{0}{1}$)&nbsp;: le rayon d'exclusion est de $\frac{1}{10 \times 1} = 0,1$. C'est le grand trou central.<br>
Autour de $1$ et $-1$ ($\frac{1}{1}$ et $\frac{-1}{1}$)&nbsp;: le rayon d'exclusion minimum est également de $\frac{1}{10 \times 1} = 0,1$, mais en pratique, le fait que la partie réelle vale $-\frac{b}{2a}=\pm 1$ impose $|b|=2|a|$ et donc $a$ se balade jusqu'à 50 seulement rendant le trou $\sqrt{2}$ fois plus gros.<br>

Cette loi en $\frac{1}{10q}$ explique pourquoi la taille des zones d'exclusion décroît de manière fractale à mesure que le dénominateur de la fraction augmente.

<details class="encadre">
<summary class="encadre-titre">Liouville et les approximations rationnelles</summary>
<p>L'inégalité $\big|z - \frac{p}{q}\big| \ge \frac{1}{q\sqrt{a}}$ est un cas particulier d'un principe que Joseph Liouville a exploité en 1844&nbsp;: un nombre algébrique irrationnel de degré $d$ ne peut pas être approché par des fractions de dénominateur $q$ à mieux que $\frac{C}{q^d}$ près, pour une constante $C > 0$ qui dépend du nombre. Pour $\sqrt{2}$ ($d = 2$), les meilleures approximations rationnelles sont donc celles des <a href="../nombresapart/#fractions-continues">fractions continues</a> (page Nombres particuliers), qui atteignent cette vitesse. Liouville a renversé l'argument pour fabriquer des nombres transcendants&nbsp;: un réel qui s'approche des fractions plus vite que toute puissance de $\frac{1}{q}$ n'est racine d'aucun polynôme à coefficients entiers. L'exemple $\sum_{k \ge 1} 10^{-k!}$ est la constante de Liouville.</p>
</details>

## Ensemble de Mandelbrot

L'ensemble de Mandelbrot est une des fractales les plus célèbres.

<div class="bloc bloc-def">
<div class="bloc-titre">Ensemble de Mandelbrot</div>

L'**ensemble de Mandelbrot** est l'ensemble des nombres complexes $c$ pour lesquels la suite définie par

<p style="text-align:center">$z_0 = 0, \qquad z_{n+1} = z_n^2 + c$</p>

reste bornée. On montre que la suite diverge dès que $|z\_n| > 2$.

</div>

Pour chaque point $c$ du plan complexe (qui correspond à un pixel de l'image)&nbsp;:
<ol style="margin-top:0;">
<li>si la suite ne diverge pas, le point appartient à l'ensemble&nbsp;;</li>
<li>si la suite diverge, la couleur correspond à la vitesse de divergence (le nombre d'itérations nécessaires pour que le module de $z\_n$ dépasse une certaine valeur seuil, 2 ici). Plus la divergence sera rapide, plus le point sera blanc.</li>
</ol>

Dans la figure suivante, on choisit $c$ en cliquant (ou en glissant) sur l'ensemble de Mandelbrot. La ligne rose en pointillés relie les premiers termes de la suite $z\_0 = 0$, $z\_1 = c$, $z\_2 = c^2 + c$, etc., et la figure de droite montre l'ensemble de Julia associé à $c$.

<div class="fig" style="max-width:46rem">
<div class="fig-titre">Ensemble de Mandelbrot et ensemble de Julia</div>
<div class="mj-grille">
<div><canvas id="mj-m" width="360" height="288" role="img" aria-label="L'ensemble de Mandelbrot : cliquer ou glisser pour choisir le nombre complexe c" style="touch-action:none;cursor:crosshair;"></canvas></div>
<div><canvas id="mj-j" width="360" height="288" role="img" aria-label="L'ensemble de Julia associé au nombre c choisi"></canvas></div>
</div>
<p class="fig-ctl"><button type="button" data-mj="-0.3,0">cardioïde principale</button><button type="button" data-mj="-1,0">bulbe de période 2</button><button type="button" data-mj="-0.1226,0.7449">lapin (période 3)</button><button type="button" data-mj="0,1">dendrite (c = i)</button><button type="button" data-mj="-1.7549,0">avion</button><button type="button" data-mj="0.5,0.5">hors de l'ensemble</button></p>
<p class="fig-val" id="mj-val"></p>
<p class="fig-val note">À gauche, l'ensemble de Mandelbrot (en bleu foncé) et la suite des premiers termes pour le <i>c</i> choisi (en rose). À droite, l'ensemble de Julia de ce <i>c</i>.</p>
</div>
<script>
(function () {
  var cm = document.getElementById('mj-m'), cj = document.getElementById('mj-j'), val = document.getElementById('mj-val'), mx = cm.getContext('2d'), jx = cj.getContext('2d');
  var W = 360, H = 288, MR0 = -2.2, MI1 = 1.2, MS = 120, JS = 100, MAG = '#970E53', c = [-0.1226, 0.7449], ITM = 90, ITJ = 90, fond = null, plan = false;
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function teinte(it, max) {
    if (it >= max) { return [0, 58, 98]; }
    var t = Math.pow(it / max, 0.45);
    return [Math.round(255 - t * 150), Math.round(255 - t * 110), Math.round(255 - t * 60)];
  }
  function fondM() {
    var img = mx.createImageData(W, H), x, y, o, zr, zi, cr, ci, it, t, col;
    for (y = 0; y < H; y++) { for (x = 0; x < W; x++) {
      cr = MR0 + x / MS; ci = MI1 - y / MS; zr = 0; zi = 0;
      for (it = 0; it < ITM; it++) { t = zr * zr - zi * zi + cr; zi = 2 * zr * zi + ci; zr = t; if (zr * zr + zi * zi > 4) { break; } }
      col = teinte(it, ITM); o = 4 * (y * W + x); img.data[o] = col[0]; img.data[o + 1] = col[1]; img.data[o + 2] = col[2]; img.data[o + 3] = 255;
    } }
    fond = img;
  }
  function julia() {
    var w = 240, h = 192, img = jx.createImageData(w, h), x, y, o, zr, zi, it, t, col, s = JS * 360 / w;
    for (y = 0; y < h; y++) { for (x = 0; x < w; x++) {
      zr = (x - w / 2) / (JS * w / 360 * 1); zi = (h / 2 - y) / (JS * w / 360 * 1);
      for (it = 0; it < ITJ; it++) { t = zr * zr - zi * zi + c[0]; zi = 2 * zr * zi + c[1]; zr = t; if (zr * zr + zi * zi > 4) { break; } }
      col = teinte(it, ITJ); o = 4 * (y * w + x); img.data[o] = col[0]; img.data[o + 1] = col[1]; img.data[o + 2] = col[2]; img.data[o + 3] = 255;
    } }
    var tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h; tmp.getContext('2d').putImageData(img, 0, 0);
    jx.imageSmoothingEnabled = true; jx.clearRect(0, 0, W, H); jx.drawImage(tmp, 0, 0, W, H);
  }
  function orbite() {
    var zr = 0, zi = 0, k, t, pts = [[0, 0]], sorti = -1;
    for (k = 0; k < 400; k++) { t = zr * zr - zi * zi + c[0]; zi = 2 * zr * zi + c[1]; zr = t; if (k < 40) { pts.push([zr, zi]); } if (zr * zr + zi * zi > 4 && sorti < 0) { sorti = k + 1; } if (zr * zr + zi * zi > 1e12) { break; } }
    return { pts: pts, sorti: sorti, zr: zr, zi: zi };
  }
  function dessinerM() {
    mx.putImageData(fond, 0, 0);
    var o = orbite(), i, X = function (p) { return (p[0] - MR0) * MS; }, Y = function (p) { return (MI1 - p[1]) * MS; };
    mx.strokeStyle = MAG; mx.lineWidth = 1.6; mx.setLineDash([4, 3]); mx.beginPath();
    for (i = 0; i < o.pts.length; i++) { if (i === 0) { mx.moveTo(X(o.pts[i]), Y(o.pts[i])); } else { mx.lineTo(X(o.pts[i]), Y(o.pts[i])); } }
    mx.stroke(); mx.setLineDash([]);
    mx.fillStyle = MAG; for (i = 1; i < o.pts.length && i < 12; i++) { mx.beginPath(); mx.arc(X(o.pts[i]), Y(o.pts[i]), 2.4, 0, 6.2832); mx.fill(); }
    mx.fillStyle = '#fff'; mx.strokeStyle = MAG; mx.lineWidth = 2; mx.beginPath(); mx.arc(X(c), Y(c), 5.5, 0, 6.2832); mx.fill(); mx.stroke();
    val.innerHTML = '<b>c = ' + fr(c[0], 4) + (c[1] < 0 ? ' − ' : ' + ') + fr(Math.abs(c[1]), 4) + ' i</b> &nbsp;:&nbsp; ' + (o.sorti < 0 ? 'la suite reste bornée sur les 400 premiers termes, <i>c</i> appartient (probablement) à l\'ensemble de Mandelbrot&nbsp;: l\'ensemble de Julia est d\'un seul tenant.' : 'la suite dépasse 2 en module au terme <i>n</i> = ' + o.sorti + ', <i>c</i> n\'appartient pas à l\'ensemble&nbsp;: l\'ensemble de Julia est une poussière de points.');
  }
  function choisir(re, im) { c = [re, im]; if (!plan) { plan = true; requestAnimationFrame(function () { plan = false; dessinerM(); julia(); }); } }
  function depuis(e) { var r = cm.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H; return [MR0 + x / MS, MI1 - y / MS]; }
  var glisse = false;
  cm.addEventListener('pointerdown', function (e) { glisse = true; cm.setPointerCapture(e.pointerId); var p = depuis(e); choisir(p[0], p[1]); e.preventDefault(); });
  cm.addEventListener('pointermove', function (e) { if (!glisse) { return; } var p = depuis(e); choisir(p[0], p[1]); });
  cm.addEventListener('pointerup', function () { glisse = false; }); cm.addEventListener('pointercancel', function () { glisse = false; });
  Array.prototype.forEach.call(document.querySelectorAll('button[data-mj]'), function (b) { b.addEventListener('click', function () { var v = b.getAttribute('data-mj').split(','); choisir(parseFloat(v[0]), parseFloat(v[1])); }); });
  fondM(); dessinerM(); julia();
})();
</script>

L'**ensemble de Julia** $J\_c$ est la frontière de l'ensemble des points $z$ dont l'orbite $z \mapsto z^2 + c$ reste bornée. L'ensemble de Mandelbrot en est le catalogue&nbsp;: $J\_c$ est d'un seul tenant si et seulement si $c$ appartient à l'ensemble de Mandelbrot, et il se pulvérise en poussière sinon. La cardioïde principale contient les $c$ pour lesquels la suite converge vers un point fixe&nbsp;; chaque bulbe correspond à une orbite périodique, de période $2$, $3$, $4$, etc.

<video width="1200" poster="/mandelposter.png" controls style="display:block; max-width:100%; position:relative; margin-left:auto; margin-right: auto; border-radius:5px;">
  <source src="/mandelbrot.mp4" type="video/mp4">
</video>


La vidéo montre une zone à la frontière de l'ensemble appelée vallée des hippocampes pour un nombre d'itérations croissant.

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt
    
def mandelbrot(c, max_iter):
    z = complex(0, 0)
    for n in range(max_iter):
        if abs(z) > 2.0:
            # Calcul pour lisser la couleur
            log_zn = np.log(z.real*z.real + z.imag*z.imag) / 2.0
            nu = np.log(log_zn / np.log(2)) / np.log(2) if log_zn > 0 else 0
            n = n + 1 - nu
            break
        z = z*z + c
    return n / max_iter  # Normalisation pour assurer une transition douce

centre = (-0.06783611264225832-0.0025,0.6617460391250546+0.0005)

# Paramètres de l'image
width, height = 2000, 1000
x_min, x_max = centre[0]-0.004, centre[0]+0.004
y_min, y_max = centre[1]-0.002, centre[1]+0.002

# Création de l'image
for i in range(27,301):  # Générer 20 images avec des itérations croissantes
    img = np.zeros((height, width))
    for x in range(width):
        for y in range(height):
            c = complex(x_min + (x / width) * (x_max - x_min),
                        y_min + (y / height) * (y_max - y_min))
            m = mandelbrot(c, i)
            img[y, x] = m
    #img = (img - np.min(img)) / (np.max(img) - np.min(img))  # Normalisation
    plt.imsave(f'mandelbrot/mandelbrot_{i:03d}.png', img, cmap='Blues')
    print(i)
</code></pre>

<details class="encadre">
<summary class="encadre-titre">Les centres des bulbes sont des entiers algébriques</summary>
<p>Un point $c$ est le centre d'un bulbe de période $n$ lorsque $z_n = 0$. Or $z_n$ est un polynôme en $c$, $P_n(c)$, défini par $P_1(c) = c$ et $P_{k+1}(c) = P_k(c)^2 + c$. Ces polynômes sont unitaires, à coefficients entiers, de degré $2^{n-1}$&nbsp;: leurs racines sont des entiers algébriques. Ainsi $P_2(c) = c^2 + c$ a pour racines $0$ (le centre du bulbe principal) et $-1$ (celui du bulbe de période $2$), et $P_3(c) = c\,(c^3 + 2c^2 + c + 1)$ donne, outre $0$, les trois racines de $c^3 + 2c^2 + c + 1$&nbsp;: le nombre réel $-1{,}7549\ldots$ (le centre de l'«&nbsp;avion&nbsp;», sur l'axe réel) et les deux nombres complexes conjugués $-0{,}1226 \pm 0{,}7449\,\mathrm{i}$, centres des deux «&nbsp;lapins&nbsp;» de période $3$.</p>
</details>

La méthode de Newton de la page [Équations](../../algebre/equations/) est elle aussi une itération dans le plan complexe, $z \mapsto z - \frac{P(z)}{P'(z)}$. Ses [bassins d'attraction](../../algebre/equations/#quand-newton-hésite--les-bassins-fractals) sont des fractales de la même famille&nbsp;: on regarde où l'orbite de chaque point finit par aller.

## Triplets pythagoriciens

Les nombres complexes vont nous aider à mettre la main sur tous les triplets pythagoriciens, ces triplets d'entiers $(a,b,c)$ tels que $a^2+b^2=c^2$.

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

Le nombre $\frac{z^2}{|z|^2} = \mathrm{e}^{2\mathrm{i}\arg z}$ est le point du cercle unité obtenu en doublant l'angle de $z$&nbsp;: c'est la multiplication des complexes (les angles s'ajoutent) qui fabrique tous les points rationnels du cercle.

<div class="fig">
<div class="fig-titre">Un triplet pythagoricien avec un nombre complexe</div>
<p class="fig-ctl"><label for="py-m">$m$ = <span id="py-mv" class="badge"></span></label><input type="range" id="py-m" min="2" max="12" step="1" value="4"></p>
<p class="fig-ctl"><label for="py-n">$n$ = <span id="py-nv" class="badge"></span></label><input type="range" id="py-n" min="1" max="11" step="1" value="1"></p>
<svg id="py-svg" viewBox="0 0 340 230" role="img" aria-label="Le carré du nombre complexe m + in et le triangle rectangle dont les côtés sont la partie réelle, la partie imaginaire et le module" style="max-width:400px;"></svg>
<p class="fig-val" id="py-val"></p>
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

## L'hypothèse de Riemann

Les nombres complexes servent aussi à comprendre comment les nombres premiers se répartissent. La série $\sum n^{-s}$, qui n'a de sens que pour $\operatorname{Re}(s) > 1$, se prolonge au plan complexe tout entier (privé de $s = 1$)&nbsp;: c'est la fonction $\zeta$ de Riemann. Elle s'écrit aussi comme un produit sur les nombres premiers, et ses zéros commandent les écarts entre le nombre de premiers et sa valeur moyenne. L'hypothèse de Riemann affirme que tous ses zéros non triviaux sont alignés sur la droite $\operatorname{Re}(s) = \frac{1}{2}$.

Une page entière lui est consacrée, avec des figures interactives sur le crible d'Euler, le prolongement analytique, les zéros et la formule explicite&nbsp;: [L'hypothèse de Riemann](../riemann/).

## Exercices

<details class="exercice">
<summary class="exercice-titre">Cinq exercices</summary>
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
<p><b>3.</b> Quel triplet pythagoricien obtient-on avec $(m, n) = (6, 1)$&nbsp;? et avec $(m, n) = (7, 4)$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Pour $(6, 1)$&nbsp;: $m^2 - n^2 = 35$, $2mn = 12$, $m^2 + n^2 = 37$, et $35^2 + 12^2 = 1225 + 144 = 1369 = 37^2$. Pour $(7, 4)$&nbsp;: $33$, $56$, $65$, et $33^2 + 56^2 = 1089 + 3136 = 4225 = 65^2$.</p>
</details>
<p><b>4.</b> Vérifier l'inégalité $\left|z - \frac{p}{q}\right| \ge \frac{1}{q\sqrt{a}}$ pour les racines de $x^2 + x + 1$ et la fraction $\frac{0}{1}$, puis $-\frac{1}{2}$.</p>
<details class="solution">
<summary>Solution</summary>
<p>Les racines sont $z = \frac{-1 \pm \mathrm{i}\sqrt{3}}{2}$, de module $1$, et $a = 1$. Pour $\frac{p}{q} = 0$ ($q = 1$), $|z| = 1 \ge 1$&nbsp;: l'inégalité est une égalité. Pour $-\frac{1}{2}$ ($q = 2$), $\left|z + \frac{1}{2}\right| = \frac{\sqrt{3}}{2} \approx 0{,}87 \ge \frac{1}{2}$.</p>
</details>
<p><b>5.</b> Le complexe $c = \mathrm{i}$ appartient-il à l'ensemble de Mandelbrot&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>On calcule $z_0 = 0$, $z_1 = \mathrm{i}$, $z_2 = \mathrm{i}^2 + \mathrm{i} = -1 + \mathrm{i}$, $z_3 = (-1 + \mathrm{i})^2 + \mathrm{i} = -2\mathrm{i} + \mathrm{i} = -\mathrm{i}$, $z_4 = (-\mathrm{i})^2 + \mathrm{i} = -1 + \mathrm{i}$. On retrouve $z_2$&nbsp;: la suite est ensuite périodique, de période $2$, donc bornée. Le point $\mathrm{i}$ appartient à l'ensemble de Mandelbrot.</p>
</details>
</details>


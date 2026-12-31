+++
title = "Groupes"
date = 2021-03-06T14:20:50+01:00
weight = 3
chapter = false
csscommun = ["maths.css", "maths-matrices.css", "dyn.css", "tqc.css"]
+++

<style>
#body-inner h2, #body-inner h3 { scroll-margin-top: 5rem; }
.gd-tbl td
{
    cursor: pointer;
    min-width: 2.6em;
}
.gd-tbl td, .gd-tbl th, .gc-tbl td, .gc-tbl th
{
    padding: 0.25em 0.6em;
}
.gd-sel
{
    display: inline-block;
    margin: 0.1em 0.6em;
}
.ctl-grid3
{
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr));
    gap: 0.2em 1em;
    max-width: 24rem;
    margin: 0 auto;
}
.ctl-grid3 input[type="number"]
{
    width: 5em;
}
.gj-row
{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.3em 0.6em;
    margin: 0.35em 0;
}
@media (max-width: 600px)
{
    .gj-row { flex-direction: column; }                      /* de 1 à 6 boutons : toujours une seule rangée */
    .gj-row .gj-pills { flex-wrap: nowrap; }
    .fig-ctl .gj-row .gj-pill, .gj-row .gj-pill { min-width: 0; padding-left: 0.4em; padding-right: 0.4em; }
}
.gj-lab
{
    color: #475569;
    min-width: 8em;
    text-align: right;
}
.gj-pills
{
    display: inline-flex;
    flex-wrap: wrap;
    gap: 0.3em;
}
.fig-ctl .gj-pill
{
    min-width: 2.7em;
    margin: 0;
    padding: 0.12em 0.7em;
    font: inherit;
    border-width: 1.5px;
    background: #fff;
}
#gj-svg circle[data-m], #gj-svg rect[data-j]
{
    cursor: pointer;
}
</style>

# Miettes de théorie des groupes pour physicien


<div style="position:relative;margin-left:auto;margin-right:auto;width:600px;max-width:100%;margin-bottom:-3em;margin-top:-1em;">
<img src="/couvgroupe.png" style="box-shadow:none;background:none;border-radius:10px;">
</div>

<br>

La théorie des groupes est le langage des symétries. En physique, elle sert à deux choses&nbsp;: dire ce qu'une symétrie interdit ou impose (un cristal ne peut pas avoir de symétrie d'ordre $5$, un niveau d'énergie est dégénéré, une transition est interdite), et classer les objets selon la façon dont ils se transforment (scalaires, vecteurs, spineurs, particules).

La page suit cet ordre&nbsp;: les groupes finis et leurs propriétés, puis leurs représentations, c'est-à-dire la façon dont ils agissent sur les états d'un système, puis les groupes continus, des rotations au spin et au modèle standard. Elle suppose connues les bases de l'algèbre linéaire&nbsp;: matrices, changement de base, trace, valeurs propres (voir la page [Algèbre linéaire](../lineaire/)).

Les démonstrations détaillées des deux premières parties se trouvent dans deux chapitres annexes&nbsp;: [les groupes discrets](./groupe1/) et [leurs représentations](./groupe2/).

## Symétries et groupes

Un système physique est symétrique quand certaines transformations le laissent inchangé&nbsp;: tourner un triangle équilatéral d'un tiers de tour, retourner une molécule, translater un cristal d'une maille. Ces transformations ont trois propriétés évidentes. On peut en enchaîner deux, ce qui donne encore une symétrie. On peut ne rien faire. On peut défaire ce qu'on a fait. Un **groupe** est la mise en forme de ces trois propriétés.

<div class="bloc bloc-def">
<div class="bloc-titre">Groupe</div>

Un **groupe** est un ensemble $G$ muni d'une loi de composition interne $(a, b) \mapsto a \cdot b$ telle que

1. la loi est **associative**&nbsp;: $(a \cdot b) \cdot c = a \cdot (b \cdot c)$&nbsp;;
2. il existe un **élément neutre** $e$ vérifiant $e \cdot a = a \cdot e = a$ pour tout $a \in G$&nbsp;;
3. tout $a \in G$ possède un **symétrique** (ou inverse) $a^{-1}$ vérifiant $a \cdot a^{-1} = a^{-1} \cdot a = e$.

Le groupe est **abélien** (ou commutatif) si $a \cdot b = b \cdot a$ pour tous $a, b$. Son **ordre** est son nombre d'éléments.

</div>

L'exemple le plus petit est $\mathrm{C}\_2 = \\{1, -1\\}$ avec la multiplication ordinaire. La permutation de deux objets (qui ne change rien ou qui les échange) forme un groupe de même structure, tout comme l'inversion spatiale $x \mapsto -x$ (l'identité et la parité). Un même groupe abstrait peut donc décrire des situations physiques très différentes.

Dire que deux groupes ont la même structure, c'est dire qu'il existe entre eux un **isomorphisme**&nbsp;: une bijection $f$ qui respecte la loi, $f(a \cdot b) = f(a) \cdot f(b)$. On écrit alors $G \simeq G^{\prime}$. Pour les permutations de deux objets, $f(1)$ est «&nbsp;ne rien faire&nbsp;» et $f(-1)$ est «&nbsp;échanger&nbsp;»&nbsp;: échanger deux fois revient à ne rien faire, comme $(-1)^2 = 1$. Une application qui respecte la loi sans être bijective est un **homomorphisme**.

**Les opérations de symétrie d'un système forment toujours un groupe.** L'enchaînement de deux symétries est une symétrie, l'inaction est l'élément neutre, chaque symétrie s'annule par la transformation inverse, et l'associativité est celle de l'enchaînement d'opérations. Les groupes sont donc le langage des symétries.

### Le groupe diédral D₃

<p>Étiquetons les sommets d'un triangle équilatéral $A$ (en haut), $B$ (en bas à gauche) et $C$ (en bas à droite). Une symétrie est un déplacement qui superpose le triangle à lui-même&nbsp;: elle est entièrement connue par l'endroit où elle envoie chaque sommet. Le sommet $A$ a trois places possibles, il en reste deux pour $B$, et $C$ prend la dernière&nbsp;: cela fait au plus $3 \times 2 \times 1 = 6$ symétries. Elles existent toutes les six, les voici.</p>

<div class="schema"><div class="sch-wrap" style="gap:0.8em 1em"><div class="sch-card" style="--w:100px"><div class="sch-fig" style="--w:100px"><svg viewBox="0 0 110 100" role="img" aria-label="Position du triangle après e"><polygon points="55,14 16,82 94,82" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><circle cx="55" cy="14" r="13" fill="#004D80" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="82" r="13" fill="#C2770B" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="82" r="13" fill="#970E53" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.00%;color:#fff">A</span><span class="sch-l" style="left:14.55%;top:83.00%;color:#fff">B</span><span class="sch-l" style="left:85.45%;top:83.00%;color:#fff">C</span></div><p style="color:#64748B;margin:0">$e$</p></div><div class="sch-card" style="--w:100px"><div class="sch-fig" style="--w:100px"><svg viewBox="0 0 110 100" role="img" aria-label="Position du triangle après r"><polygon points="55,14 16,82 94,82" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><circle cx="55" cy="14" r="13" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="82" r="13" fill="#004D80" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="82" r="13" fill="#C2770B" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.00%;color:#fff">C</span><span class="sch-l" style="left:14.55%;top:83.00%;color:#fff">A</span><span class="sch-l" style="left:85.45%;top:83.00%;color:#fff">B</span></div><p style="color:#0B4F7C;margin:0">$r$</p></div><div class="sch-card" style="--w:100px"><div class="sch-fig" style="--w:100px"><svg viewBox="0 0 110 100" role="img" aria-label="Position du triangle après r^2"><polygon points="55,14 16,82 94,82" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><circle cx="55" cy="14" r="13" fill="#C2770B" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="82" r="13" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="82" r="13" fill="#004D80" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.00%;color:#fff">B</span><span class="sch-l" style="left:14.55%;top:83.00%;color:#fff">C</span><span class="sch-l" style="left:85.45%;top:83.00%;color:#fff">A</span></div><p style="color:#0B4F7C;margin:0">$r^2$</p></div><div class="sch-card" style="--w:100px"><div class="sch-fig" style="--w:100px"><svg viewBox="0 0 110 100" role="img" aria-label="Position du triangle après \sigma_1"><polygon points="55,14 16,82 94,82" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><circle cx="55" cy="14" r="13" fill="#004D80" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="82" r="13" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="82" r="13" fill="#C2770B" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.00%;color:#fff">A</span><span class="sch-l" style="left:14.55%;top:83.00%;color:#fff">C</span><span class="sch-l" style="left:85.45%;top:83.00%;color:#fff">B</span></div><p style="color:#970E53;margin:0">$\sigma_1$</p></div><div class="sch-card" style="--w:100px"><div class="sch-fig" style="--w:100px"><svg viewBox="0 0 110 100" role="img" aria-label="Position du triangle après \sigma_2"><polygon points="55,14 16,82 94,82" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><circle cx="55" cy="14" r="13" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="82" r="13" fill="#C2770B" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="82" r="13" fill="#004D80" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.00%;color:#fff">C</span><span class="sch-l" style="left:14.55%;top:83.00%;color:#fff">B</span><span class="sch-l" style="left:85.45%;top:83.00%;color:#fff">A</span></div><p style="color:#970E53;margin:0">$\sigma_2$</p></div><div class="sch-card" style="--w:100px"><div class="sch-fig" style="--w:100px"><svg viewBox="0 0 110 100" role="img" aria-label="Position du triangle après \sigma_3"><polygon points="55,14 16,82 94,82" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><circle cx="55" cy="14" r="13" fill="#C2770B" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="82" r="13" fill="#004D80" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="82" r="13" fill="#970E53" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.00%;color:#fff">B</span><span class="sch-l" style="left:14.55%;top:83.00%;color:#fff">A</span><span class="sch-l" style="left:85.45%;top:83.00%;color:#fff">C</span></div><p style="color:#970E53;margin:0">$\sigma_3$</p></div></div><p class="schema-cap">Les six positions du triangle. L'identité $e$ ne change rien&nbsp;; $r$ et $r^2$ sont les rotations d'un tiers et de deux tiers de tour&nbsp;; $\sigma_1$, $\sigma_2$, $\sigma_3$ sont les réflexions qui fixent respectivement $A$, $B$ et $C$ et échangent les deux autres sommets.</p></div>

<p>Ce groupe, noté $\mathrm{D}_3$, est le plus petit groupe <b>non abélien</b> (on verra pourquoi un peu plus bas, avec le théorème de Lagrange)&nbsp;: tourner puis réfléchir n'est pas réfléchir puis tourner. La figure suivante compose deux opérations dans les deux ordres sur un triangle dont on a étiqueté les sommets, et construit la table du groupe.</p>

<div class="fig">
<div class="fig-titre">Composer les symétries du triangle équilatéral</div>
<p class="fig-ctl"><span class="gd-sel"><label for="gd-g">Première opération $g$&nbsp;:</label> <select id="gd-g"></select></span> <span class="gd-sel"><label for="gd-h">puis $h$&nbsp;:</label> <select id="gd-h"></select></span></p>
<svg id="gd-svg" data-adapt="1" viewBox="0 0 480 260" role="img" aria-label="Le triangle étiqueté après deux symétries appliquées dans un ordre puis dans l'autre"></svg>
<p class="fig-val" id="gd-val"></p>
<div style="overflow-x:auto"><table class="tbl gd-tbl" id="gd-tbl"></table></div>
<p class="fig-val note">Table de composition&nbsp;: la ligne est $h$, la colonne est $g$, la case est $h \circ g$ (on applique $g$ en premier). Un clic sur une case sélectionne le couple. Les rotations sont en bleu, les réflexions en rose.</p>
</div>
<script>
(function () {
  var NOM = ['e', 'r', 'r²', 'σ₁', 'σ₂', 'σ₃'], P = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]], COL = ['#E2E8F0', '#C9DDF2', '#A9C6EA', '#F7CDDA', '#F0B1C6', '#E597B3'], ETI = ['A', 'B', 'C'], CE = ['#004D80', '#C2770B', '#970E53'];
  var sg = document.getElementById('gd-g'), sh = document.getElementById('gd-h'), svg = document.getElementById('gd-svg'), val = document.getElementById('gd-val'), tbl = document.getElementById('gd-tbl');
  function larg(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function idx(p) { var i, k; for (i = 0; i < 6; i++) { for (k = 0; k < 3; k++) { if (P[i][k] !== p[k]) { break; } } if (k === 3) { return i; } } return -1; }
  function comp(h, g) { return idx([P[h][P[g][0]], P[h][P[g][1]], P[h][P[g][2]]]); }
  function ar(p) { var a = [], i; for (i = 0; i < 3; i++) { a[P[p][i]] = ETI[i]; } return a; }
  function arrDe(p, base) { var a = [], i; for (i = 0; i < 3; i++) { a[P[p][i]] = base[i]; } return a; }
  function cl(i) { return i === 0 ? '#64748B' : (i < 3 ? '#004D80' : '#970E53'); }
  var i, o;
  for (i = 0; i < 6; i++) { o = '<option value="' + i + '">' + NOM[i] + '</option>'; sg.innerHTML += o; sh.innerHTML += o; }
  sg.value = '1'; sh.value = '3';
  function triangle(cx, cy, s, arr, titre) {
    var pts = [[0, -1], [-0.866, 0.5], [0.866, 0.5]], h = '', k;
    h += '<polygon points="' + pts.map(function (p) { return (cx + s * p[0]).toFixed(1) + ',' + (cy + s * p[1]).toFixed(1); }).join(' ') + '" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.4" stroke-linejoin="round"/>';
    for (k = 0; k < 3; k++) {
      var lab = arr[k], c = CE[ETI.indexOf(lab)], x = cx + s * pts[k][0] * 1.0, y = cy + s * pts[k][1];
      h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (s * 0.2).toFixed(1) + '" fill="' + c + '"/><text x="' + x.toFixed(1) + '" y="' + (y + s * 0.07).toFixed(1) + '" text-anchor="middle" font-size="' + (s * 0.22).toFixed(1) + '" fill="#fff" font-weight="bold" font-family="Georgia,serif">' + lab + '</text>';
    }
    return h + '<text x="' + cx + '" y="' + (cy + s * 1.42).toFixed(1) + '" text-anchor="middle" font-size="11.5" fill="#475569">' + titre + '</text>';
  }
  function fleche(x1, x2, y, txt) { return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#64748B" stroke-width="1.6" marker-end="url(#gd-pt)"/><text x="' + ((x1 + x2) / 2) + '" y="' + (y - 7) + '" text-anchor="middle" font-size="13" fill="#334155" font-family="Georgia,serif" font-style="italic">' + txt + '</text>'; }
  function maj() {
    var g = +sg.value, hh = +sh.value, W = larg(svg), cw = W / 3, s = Math.max(30, Math.min(52, cw * 0.28)), H = Math.round(2 * (s * 2.7) + 26), o2 = '<defs><marker id="gd-pt" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#64748B"/></marker></defs>';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var init = ETI.slice(), r1 = comp(hh, g), r2 = comp(g, hh);
    function rangee(a, b, y, lab) {
      var m1 = arrDe(a, init), m2 = arrDe(b, m1), q = '';
      q += triangle(cw * 0.5, y, s, init, 'départ') + triangle(cw * 1.5, y, s, m1, 'après ' + NOM[a]) + triangle(cw * 2.5, y, s, m2, 'après ' + NOM[b] + ' ∘ ' + NOM[a] + ' = ' + NOM[comp(b, a)]);
      q += fleche(cw * 0.5 + s * 1.15, cw * 1.5 - s * 1.15, y, NOM[a]) + fleche(cw * 1.5 + s * 1.15, cw * 2.5 - s * 1.15, y, NOM[b]);
      return q;
    }
    o2 += rangee(g, hh, s * 1.25 + 8, '') + '<line x1="14" y1="' + (H / 2) + '" x2="' + (W - 14) + '" y2="' + (H / 2) + '" stroke="#E2E8F0"/>' + rangee(hh, g, s * 1.25 + H / 2, '');
    svg.innerHTML = o2;
    val.innerHTML = '$h \\circ g = ' + NOM[r1].replace('r²', 'r^2') + '$ et $g \\circ h = ' + NOM[r2].replace('r²', 'r^2') + '$&nbsp;: ' + (r1 === r2 ? 'ces deux opérations <b>commutent</b>.' : '<b style="color:#970E53">elles ne commutent pas</b> (l\'ordre compte, $\\mathrm{D}_3$ n\'est pas abélien).');
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
    var t = '<tr><th></th>', a, b;
    for (a = 0; a < 6; a++) { t += '<th style="color:' + cl(a) + '">' + NOM[a] + '</th>'; }
    t += '</tr>';
    for (b = 0; b < 6; b++) {
      t += '<tr><th style="color:' + cl(b) + '">' + NOM[b] + '</th>';
      for (a = 0; a < 6; a++) { var c = comp(b, a); t += '<td data-g="' + a + '" data-h="' + b + '" style="background:' + COL[c] + ';color:' + cl(c) + (a === g && b === hh ? ';outline:3px solid #C2770B;outline-offset:-3px;font-weight:bold' : '') + '">' + NOM[c] + '</td>'; }
      t += '</tr>';
    }
    tbl.innerHTML = t;
  }
  tbl.addEventListener('click', function (e) { var t = e.target; if (t.getAttribute && t.getAttribute('data-g') !== null) { sg.value = t.getAttribute('data-g'); sh.value = t.getAttribute('data-h'); maj(); } });
  sg.addEventListener('change', maj); sh.addEventListener('change', maj);
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  maj();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">Galois, la nuit d'avant</summary>
<p>Évariste Galois est celui qui, vers 1830, utilise le mot «&nbsp;groupe&nbsp;» au sens moderne pour comprendre quand une équation est résoluble par radicaux. Ses mémoires ont pourtant eu de la malchance&nbsp;: celui de 1829 est confié à Cauchy, celui de 1830 est perdu à la mort de Fourier, celui de 1831 est jugé incompréhensible par Poisson.</p>
<p>Dans la nuit du 29 au 30 mai 1832, Galois écrit à son ami Auguste Chevalier une lettre où il résume ses idées, avant un duel dont les circonstances restent mal connues. Blessé à l'abdomen le 30 mai, il meurt le lendemain, à 20 ans. Ses travaux ne seront publiés qu'en 1846 par Liouville.</p>
</details>

### Deux grandes familles

- Les **groupes cycliques** $\mathrm{C}\_n = \\{e, a, a^2, \dots, a^{n-1}\\}$ avec $a^n = e$ sont engendrés par un seul élément. Les racines $n$-ièmes de l'unité, munies de la multiplication, en sont le modèle (voir la page [Nombres complexes](../../arithmetique/complexes/#racines-de-lunité)), et $\mathbb{Z}/n\mathbb{Z}$ (l'addition des restes dans la division par $n$) leur est isomorphe. Ils sont abéliens.
- Les **groupes symétriques** $\mathfrak{S}\_n$ sont formés de toutes les permutations de $n$ objets, et sont d'ordre $n!$. On les note par cycles&nbsp;: $(123)$ envoie $1$ sur $2$, $2$ sur $3$, $3$ sur $1$. Le groupe $\mathfrak{S}\_3$ se confond avec $\mathrm{D}\_3$, puisque chaque permutation des trois sommets est réalisée par une symétrie du triangle, et une seule, les rotations étant les 3-cycles et les réflexions les échanges de deux sommets&nbsp;: $\mathfrak{S}\_3 \simeq \mathrm{D}\_3$.

Les permutations jouent un rôle à part, car tout groupe fini se retrouve parmi elles. Une partie d'un groupe qui est elle-même un groupe pour la même loi est un **sous-groupe**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Cayley</div>

Tout groupe $G$ d'ordre $n$ est isomorphe à un sous-groupe de $\mathfrak{S}\_n$.

</div>


<p>Écrivons la liste complète des éléments de $G$, et multiplions-les tous à gauche par $a$. Deux éléments distincts restent distincts, puisqu'on les retrouve en multipliant par $a^{-1}$. La nouvelle liste contient donc les mêmes $n$ éléments, dans un autre ordre&nbsp;: <b>multiplier par $a$, c'est permuter le groupe</b>. Multiplier par $b$ puis par $a$ revient à multiplier par $ab$, donc les permutations se composent comme les éléments. Enfin, deux éléments différents donnent deux permutations différentes, car $a$ se reconnaît à l'endroit où il envoie $e$&nbsp;: sur $a \cdot e = a$. On a ainsi une copie fidèle de $G$ parmi les permutations.</p>


<p>Pour $\mathrm{C}_3 = \{e, a, a^2\}$, multiplier par $a$ envoie $e$ sur $a$, $a$ sur $a^2$ et $a^2$ sur $e$&nbsp;: c'est la permutation circulaire des trois éléments, un $3$-cycle de $\mathfrak{S}_3$.</p>

<div class="schema"><div class="sch-row"><span class="sch-box ">$e$</span><span class="sch-arr">$\times a$<span>→</span></span><span class="sch-box ">$a$</span><span class="sch-arr">$\times a$<span>→</span></span><span class="sch-box ">$a^2$</span><span class="sch-arr">$\times a$<span>→</span></span><span class="sch-box ">$e$</span></div><p class="schema-cap">La multiplication par $a$ dans $\mathrm{C}_3$ permute les trois éléments en cercle. Chaque élément du groupe donne ainsi une permutation de ses éléments.</p></div>

<details class="encadre">
<summary class="encadre-titre">Le Rubik's Cube et ses 43 trillions de positions</summary>
<p>Ernő Rubik, professeur d'architecture à Budapest, construit son cube en 1974 pour faire sentir les rotations dans l'espace à ses étudiants. Il lui faut un mois pour remettre en ordre son propre cube. Les six rotations de face engendrent un groupe fini, dont l'ordre est $43\,252\,003\,274\,489\,856\,000$, soit environ $4{,}3 \times 10^{19}$ positions. À une position par seconde, il faudrait plus de mille milliards d'années pour toutes les parcourir.</p>
<p>Malgré ce nombre, toute position se résout en $20$ quarts ou demi-tours de face au plus&nbsp;: ce «&nbsp;nombre de Dieu&nbsp;» a été établi en 2010 par Tomas Rokicki, Herbert Kociemba, Morley Davidson et John Dethridge, grâce à environ $35$ années de calcul offertes par Google.</p>
</details>

### Sous-groupes, classes et quotients

Dans un groupe fini, les puissances $a, a^2, a^3, \dots$ d'un élément ne peuvent pas être toutes distinctes&nbsp;: si $a^i = a^j$ avec $i < j$, alors $a^{j-i} = e$. Le plus petit $m \geq 1$ tel que $a^m = e$ est l'**ordre** de $a$, et $\\{e, a, \dots, a^{m-1}\\}$ est un sous-groupe cyclique, le sous-groupe **engendré** par $a$ (l'inverse de $a$ s'y trouve, c'est $a^{m-1}$). Dans $\mathrm{D}\_3$, la rotation $r$ est d'ordre $3$ et chaque réflexion est d'ordre $2$.

<p>Rangeons les éléments de $\mathrm{D}_3$ en paquets à l'aide d'un sous-groupe. Pour $H = \{e, r, r^2\}$, composer à gauche chaque élément de $H$ avec $\sigma_1$ donne $\sigma_1 H = \{\sigma_1, \sigma_2, \sigma_3\}$, l'autre moitié du groupe&nbsp;: les six éléments se partagent en deux paquets de trois, sans recouvrement. Pour $K = \{e, \sigma_1\}$, ce sont trois paquets de deux. C'est un carrelage&nbsp;: $H$ est un premier carreau, et $pH$ est ce même carreau posé à partir de $p$. Tous les carreaux ont la même taille, ils ne se chevauchent pas et ils couvrent le groupe. La taille du sous-groupe divise donc celle du groupe.</p>

<div class="schema"><div class="sch-lrow"><div class="sch-lab">$H = \{e, r, r^2\}$ (les rotations)</div><span class="sch-n">classes à gauche</span><span class="sch-grp" style="border-color:#0B4F7C;background:#DCE8F4"><span class="sch-chip">$e$</span><span class="sch-chip">$r$</span><span class="sch-chip">$r^2$</span></span><span class="sch-grp" style="border-color:#970E53;background:#F6DCE8"><span class="sch-chip">$\sigma_1$</span><span class="sch-chip">$\sigma_2$</span><span class="sch-chip">$\sigma_3$</span></span></div><div class="sch-lrow"><span class="sch-n">classes à droite</span><span class="sch-grp" style="border-color:#0B4F7C;background:#DCE8F4"><span class="sch-chip">$e$</span><span class="sch-chip">$r$</span><span class="sch-chip">$r^2$</span></span><span class="sch-grp" style="border-color:#970E53;background:#F6DCE8"><span class="sch-chip">$\sigma_1$</span><span class="sch-chip">$\sigma_2$</span><span class="sch-chip">$\sigma_3$</span></span></div><div class="sch-lrow" style="margin-top:1em"><div class="sch-lab">$K = \{e, \sigma_1\}$</div><span class="sch-n">classes à gauche</span><span class="sch-grp" style="border-color:#006C65;background:#DDF0EC"><span class="sch-chip">$e$</span><span class="sch-chip">$\sigma_1$</span></span><span class="sch-grp" style="border-color:#0B4F7C;background:#DCE8F4"><span class="sch-chip">$r$</span><span class="sch-chip">$\sigma_3$</span></span><span class="sch-grp" style="border-color:#970E53;background:#F6DCE8"><span class="sch-chip">$r^2$</span><span class="sch-chip">$\sigma_2$</span></span></div><div class="sch-lrow"><span class="sch-n">classes à droite</span><span class="sch-grp" style="border-color:#006C65;background:#DDF0EC"><span class="sch-chip">$e$</span><span class="sch-chip">$\sigma_1$</span></span><span class="sch-grp" style="border-color:#0B4F7C;background:#DCE8F4"><span class="sch-chip">$r$</span><span class="sch-chip">$\sigma_2$</span></span><span class="sch-grp" style="border-color:#970E53;background:#F6DCE8"><span class="sch-chip">$r^2$</span><span class="sch-chip">$\sigma_3$</span></span></div><p class="schema-cap">Les éléments de $\mathrm{D}_3$ rangés en paquets. Pour les rotations, les classes à gauche et à droite sont les mêmes&nbsp;: deux paquets, les rotations et les réflexions. Pour $K = \{e, \sigma_1\}$, elles diffèrent (par exemple $\{r, \sigma_3\}$ à gauche, $\{r, \sigma_2\}$ à droite).</p></div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Lagrange</div>

L'ordre d'un sous-groupe $H$ d'un groupe fini $G$ divise l'ordre de $G$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Pour $p \in G$, la **classe à gauche** $pH = \\{ph \mid h \in H\\}$ a autant d'éléments que $H$ (multiplier par $p$ est injectif). Deux classes à gauche $pH$ et $qH$ sont soit égales, soit disjointes&nbsp;: si $ph = qh^{\prime}$, alors $q^{-1}p = h^{\prime} h^{-1} \in H$ et donc $pH = qH$. Les classes à gauche partitionnent $G$ en paquets de $|H|$ éléments, d'où $|G| = |H| \times (\text{nombre de classes})$. $\square$

</div>


<p>Appliqué au sous-groupe engendré par un élément, le théorème dit que <b>l'ordre d'un élément divise l'ordre du groupe</b>. Dans un groupe d'ordre premier $p$, un élément $a \neq e$ est donc forcément d'ordre $p$, et ses puissances remplissent tout le groupe&nbsp;: un groupe d'ordre premier est cyclique, donc abélien.</p>

<p>Voilà pourquoi aucun groupe non abélien n'est plus petit que $\mathrm{D}_3$. Les ordres $2$, $3$ et $5$ sont premiers. À l'ordre $4$, si un élément est d'ordre $4$, le groupe est cyclique. Sinon, tous les éléments vérifient $a^2 = e$, y compris les produits&nbsp;: $abab = e$. En multipliant par $a$ à gauche et par $b$ à droite, il reste $ba = ab$.</p>



<p>Dans la table de $\mathrm{D}_3$, les trois réflexions jouent visiblement le même rôle. Comment dire que deux opérations sont «&nbsp;la même&nbsp;» à un changement de point de vue près&nbsp;? Imaginons une amie qui regarde le même triangle, mais assise à un tiers de tour de vous. Elle annonce&nbsp;: «&nbsp;je fais la réflexion qui fixe le sommet du haut&nbsp;». Son haut est votre bas à gauche. Pour refaire son geste avec vos repères, il faut aller chez elle, faire l'opération, puis revenir.</p>

<div class="schema"><div class="sch-wrap" style="gap:0.8em 1.6em"><div class="sch-card" style="--w:100px"><div class="sch-fig" style="--w:100px"><svg viewBox="0 0 110 100" role="img" aria-label="Triangle étiqueté A B C"><polygon points="55,14 16,82 94,82" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><line x1="16.0" y1="82.0" x2="83.1" y2="43.0" stroke="#970E53" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="55" cy="14" r="13" fill="#004D80" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="82" r="13" fill="#C2770B" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="82" r="13" fill="#970E53" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.00%;color:#fff">A</span><span class="sch-l" style="left:14.55%;top:83.00%;color:#fff">B</span><span class="sch-l" style="left:85.45%;top:83.00%;color:#fff">C</span></div><p style="color:#64748B;margin:0">départ</p></div><div class="sch-card" style="--w:100px"><div class="sch-fig" style="--w:100px"><svg viewBox="0 0 110 100" role="img" aria-label="Triangle étiqueté B C A"><polygon points="55,14 16,82 94,82" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><line x1="55.0" y1="14.0" x2="55.0" y2="91.9" stroke="#970E53" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="55" cy="14" r="13" fill="#C2770B" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="82" r="13" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="82" r="13" fill="#004D80" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.00%;color:#fff">B</span><span class="sch-l" style="left:14.55%;top:83.00%;color:#fff">C</span><span class="sch-l" style="left:85.45%;top:83.00%;color:#fff">A</span></div><p style="color:#0B4F7C;margin:0">$r^{-1}$&nbsp;: aller chez elle</p></div><div class="sch-card" style="--w:100px"><div class="sch-fig" style="--w:100px"><svg viewBox="0 0 110 100" role="img" aria-label="Triangle étiqueté B A C"><polygon points="55,14 16,82 94,82" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><line x1="55.0" y1="14.0" x2="55.0" y2="91.9" stroke="#970E53" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="55" cy="14" r="13" fill="#C2770B" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="82" r="13" fill="#004D80" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="82" r="13" fill="#970E53" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.00%;color:#fff">B</span><span class="sch-l" style="left:14.55%;top:83.00%;color:#fff">A</span><span class="sch-l" style="left:85.45%;top:83.00%;color:#fff">C</span></div><p style="color:#970E53;margin:0">$\sigma_1$&nbsp;: refléter</p></div><div class="sch-card" style="--w:100px"><div class="sch-fig" style="--w:100px"><svg viewBox="0 0 110 100" role="img" aria-label="Triangle étiqueté C B A"><polygon points="55,14 16,82 94,82" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><line x1="16.0" y1="82.0" x2="83.1" y2="43.0" stroke="#970E53" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="55" cy="14" r="13" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="82" r="13" fill="#C2770B" stroke="#fff" stroke-width="1.5"/><circle cx="94" cy="82" r="13" fill="#004D80" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.00%;color:#fff">C</span><span class="sch-l" style="left:14.55%;top:83.00%;color:#fff">B</span><span class="sch-l" style="left:85.45%;top:83.00%;color:#fff">A</span></div><p style="color:#0B4F7C;margin:0">$r$&nbsp;: revenir</p></div></div><p class="schema-cap">Conjuguer $\sigma_1$ par $r$. On amène le bas à gauche en haut, on fait la réflexion qui fixe le haut, on ramène. Au total, $B$ n'a pas bougé, $A$ et $C$ sont échangés&nbsp;: c'est $\sigma_2$, la réflexion qui fixe le bas à gauche.</p></div>

<p>En général, si $p$ mène de votre place à la sienne, son opération $a$ s'écrit pour vous $pap^{-1}$ (on lit de droite à gauche). Deux éléments $a$ et $b$ sont <b>conjugués</b> s'il existe $p \in G$ tel que $b = pap^{-1}$, et les éléments conjugués entre eux forment une <b>classe de conjugaison</b>. Dans le groupe des rotations de l'espace, conjuguer une rotation d'axe $\vec n$ par $p$ donne la rotation de même angle autour de l'axe déplacé $p(\vec n)$&nbsp;: toutes les rotations de même angle sont conjuguées. Dans $\mathfrak{S}_n$, conjuguer revient à renuméroter les objets&nbsp;: si $a = (123)$, alors $pap^{-1}$ envoie $p(1)$ sur $p(2)$, $p(2)$ sur $p(3)$ et $p(3)$ sur $p(1)$. La longueur des cycles ne change pas, et c'est la seule chose qu'une renumérotation conserve&nbsp;: elle caractérise la classe.</p>


<p>Dans $\mathrm{D}_3$, conjuguer la rotation $r$ par la réflexion $\sigma_1$ donne $\sigma_1 r \sigma_1^{-1} = r^2$&nbsp;: vue dans un miroir, une rotation dans un sens devient une rotation dans l'autre sens. Les rotations $r$ et $r^2$ sont donc conjuguées, de même que les trois réflexions entre elles, tandis que l'identité est seule dans sa classe.</p>

<div class="schema"><div class="sch-wrap" style="gap:0.6em 1.2em"><div style="text-align:center"><span class="sch-grp" style="border-color:#64748B;background:#EEF2F7"><span class="sch-chip">$e$</span></span><div class="sch-n">l'identité</div></div><div style="text-align:center"><span class="sch-grp" style="border-color:#0B4F7C;background:#DCE8F4"><span class="sch-chip">$r$</span><span class="sch-chip">$r^2$</span></span><div class="sch-n">les rotations</div></div><div style="text-align:center"><span class="sch-grp" style="border-color:#970E53;background:#F6DCE8"><span class="sch-chip">$\sigma_1$</span><span class="sch-chip">$\sigma_2$</span><span class="sch-chip">$\sigma_3$</span></span><div class="sch-n">les réflexions</div></div></div><p class="schema-cap">Les trois classes de conjugaison de $\mathrm{D}_3$.</p></div>

Revenons aux paquets. Dans $\mathrm{D}\_3$, «&nbsp;une rotation suivie d'une réflexion est une réflexion&nbsp;» est une phrase juste, quelles que soient la rotation et la réflexion&nbsp;: on a multiplié des paquets sans regarder dedans. Est-ce toujours possible&nbsp;? La règle naturelle est $(pH)(qH) = pqH$. Prenons un élément dans chaque paquet, $ph$ et $qh^{\prime}$. Leur produit s'écrit $ph\\,qh^{\prime} = pq\\,(q^{-1}hq)\\,h^{\prime}$&nbsp;: il tombe dans le paquet $pqH$ à condition que $q^{-1}hq$ soit dans $H$. Il faut donc que $H$ contienne tous les conjugués de ses éléments, ce que l'on écrit $pHp^{-1} = H$ pour tout $p$. On dit alors que $H$ est **distingué** (ou invariant)&nbsp;: tous les points de vue s'accordent sur lui. Les classes à gauche forment ainsi un groupe, le **groupe quotient** $G/H$, d'ordre $|G|/|H|$. L'exemple type est $\mathbb{Z}/n\mathbb{Z}$, quotient de $\mathbb{Z}$ par $n\mathbb{Z}$&nbsp;: on ne retient d'un entier que son reste dans la division par $n$. Dans $\mathrm{D}\_3$, le sous-groupe des rotations $\\{e, r, r^2\\}$ est distingué (la conjuguée d'une rotation est une rotation), et le quotient est $\mathrm{C}\_2$&nbsp;: on ne retient d'une symétrie que le fait d'être une rotation ou une réflexion. Ce quotient réapparaît plus bas sous la forme de la représentation «&nbsp;signature&nbsp;». En revanche, $K = \\{e, \sigma\_1\\}$ n'est pas distingué&nbsp;: conjuguer $\sigma\_1$ par $r$ donne une autre réflexion.

### Pourquoi pas de cristal à symétrie d'ordre 5&nbsp;?

<p>Un cristal est invariant par un <b>réseau de translations</b>&nbsp;: dans le plan, l'ensemble des points $n_1 \vec e_1 + n_2 \vec e_2$ avec $n_1$ et $n_2$ entiers, pour deux vecteurs de base $\vec e_1$ et $\vec e_2$ (les «&nbsp;nœuds&nbsp;»). Une rotation $R$ de centre un nœud, que l'on prend pour origine, est une symétrie du cristal si elle envoie le réseau sur lui-même. Quels angles sont possibles&nbsp;? Le réseau carré admet les quarts de tour, le réseau en nid d'abeilles les sixièmes de tour&nbsp;: dans chaque cas, $R$ envoie $\vec e_1$ et $\vec e_2$ sur des nœuds.</p>

<div class="schema"><div class="sch-wrap" style="align-items:flex-start"><div class="sch-card" style="--w:210px"><div class="sch-fig" style="--w:200px"><svg viewBox="0 0 200 190" role="img" aria-label="Réseau plan et rotation de 90 degrés"><defs><marker id="rsc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><circle cx="6" cy="182" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="6" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="6" cy="102" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="6" cy="62" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="6" cy="22" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="46" cy="182" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="46" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="46" cy="102" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="46" cy="62" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="46" cy="22" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="182" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="102" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="62" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="22" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="126" cy="182" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="126" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="126" cy="102" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="126" cy="62" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="126" cy="22" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="166" cy="182" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="166" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="166" cy="102" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="166" cy="62" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="166" cy="22" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><path d="M126 142 A40 40 0 0 0 86 102" fill="none" stroke="#970E53" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="86" y1="142" x2="122" y2="142" stroke="#0B4F7C" stroke-width="2.4" marker-end="url(#rsc)"/><line x1="86" y1="142" x2="86" y2="107" stroke="#B8680A" stroke-width="2.4" marker-end="url(#rsc)"/><circle cx="86" cy="142" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:53.00%;top:82.11%;color:#0B4F7C">$\vec e_1$</span><span class="sch-l e" style="left:37.00%;top:63.16%;color:#B8680A">$\vec e_2 = R\vec e_1$</span><span class="sch-l s" style="left:61.14%;top:58.80%;color:#970E53">$90^\circ$</span></div><p>$R\vec e_1 = \vec e_2$, $R\vec e_2 = -\vec e_1$</p><p>$M = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $\operatorname{tr} M = 0$</p></div><div class="sch-card" style="--w:210px"><div class="sch-fig" style="--w:200px"><svg viewBox="0 0 200 190" role="img" aria-label="Réseau plan et rotation de 60 degrés"><defs><marker id="rsh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><circle cx="23" cy="105.6" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="44" cy="69.3" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="65" cy="32.9" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="23" cy="178.4" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="44" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="65" cy="105.6" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="69.3" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="107" cy="32.9" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="65" cy="178.4" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="107" cy="105.6" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="128" cy="69.3" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="149" cy="32.9" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="107" cy="178.4" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="128" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="149" cy="105.6" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="170" cy="69.3" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="191" cy="32.9" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="149" cy="178.4" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="170" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="191" cy="105.6" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="191" cy="178.4" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><path d="M128 142 A42 42 0 0 0 107 105.6" fill="none" stroke="#970E53" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="86" y1="142" x2="124" y2="142" stroke="#0B4F7C" stroke-width="2.4" marker-end="url(#rsh)"/><line x1="86" y1="142" x2="107" y2="110.6" stroke="#B8680A" stroke-width="2.4" marker-end="url(#rsh)"/><circle cx="86" cy="142" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:53.50%;top:82.11%;color:#0B4F7C">$\vec e_1$</span><span class="sch-l e" style="left:47.50%;top:64.11%;color:#B8680A">$\vec e_2 = R\vec e_1$</span><span class="sch-l s" style="left:65.19%;top:62.63%;color:#970E53">$60^\circ$</span></div><p>$R\vec e_1 = \vec e_2$, $R\vec e_2 = \vec e_2 - \vec e_1$</p><p>$M = \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}$, $\operatorname{tr} M = 1$</p></div><div class="sch-card" style="--w:210px"><div class="sch-fig" style="--w:200px"><svg viewBox="0 0 200 190" role="img" aria-label="Réseau plan et rotation de 72 degrés"><defs><marker id="rsc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><circle cx="6" cy="182" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="6" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="6" cy="102" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="6" cy="62" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="6" cy="22" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="46" cy="182" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="46" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="46" cy="102" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="46" cy="62" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="46" cy="22" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="182" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="102" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="62" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="86" cy="22" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="126" cy="182" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="126" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="126" cy="102" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="126" cy="62" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="126" cy="22" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="166" cy="182" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="166" cy="142" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="166" cy="102" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="166" cy="62" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><circle cx="166" cy="22" r="3" fill="#94A3B8" stroke="#fff" stroke-width="0"/><path d="M126 142 A40 40 0 0 0 98.4 104" fill="none" stroke="#970E53" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="86" y1="142" x2="122" y2="142" stroke="#0B4F7C" stroke-width="2.4" marker-end="url(#rsc)"/><line x1="86" y1="142" x2="97.1" y2="107.8" stroke="#970E53" stroke-width="2.4" marker-end="url(#rsc)"/><circle cx="86" cy="142" r="4.5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><circle cx="98.4" cy="104" r="5" fill="#fff" stroke="#970E53" stroke-width="2"/></svg><span class="sch-l" style="left:53.00%;top:82.11%;color:#0B4F7C">$\vec e_1$</span><span class="sch-l s" style="left:63.18%;top:61.31%;color:#970E53">$72^\circ$</span><span class="sch-l s" style="left:54.18%;top:50.50%;color:#970E53">$R\vec e_1$</span></div><p>$R\vec e_1$ n'est pas un nœud</p><p class="sch-n" style="color:#970E53">pas de matrice à coefficients entiers</p></div></div><p class="schema-cap">Rotations d'un réseau plan. À gauche et au centre, la rotation envoie chaque vecteur de base sur un nœud&nbsp;: sa matrice dans la base du réseau est entière. À droite, une rotation de $72^\circ$ envoie $\vec e_1$ entre les nœuds du réseau carré.</p></div>

<p>Le dessin suggère que le tour de $72^\circ$ échoue, mais seulement pour le réseau carré. Voici pourquoi aucun réseau ne peut l'accepter. Prenons deux nœuds $A$ et $B$ <b>aussi proches que possible</b>&nbsp;: aucun couple de nœuds n'est plus serré. Tous les nœuds se valent, donc si le réseau supporte la rotation d'angle $\theta$ autour de $A$, il la supporte aussi autour de $B$. Tournons $B$ autour de $A$, et $A$ autour de $B$ dans l'autre sens. Les points $B'$ et $A'$ obtenus sont encore des nœuds.</p>

<div class="dyn-fig"><div class="fig-titre">Deux nœuds trop proches</div><div class="gg-reseau"></div><p class="dyn-cap">Chaque nœud tourne autour de l'autre. Si les deux nœuds obtenus sont plus proches que $A$ et $B$, c'est une contradiction.</p></div>

<p>En prenant $AB$ pour unité, $B'$ est à l'abscisse $\cos\theta$ et $A'$ à l'abscisse $1 - \cos\theta$, à la même hauteur. Leur distance est $|1 - 2\cos\theta|$. Pour un cinquième de tour, elle vaut $0{,}38$&nbsp;: deux nœuds plus proches que les plus proches, c'est absurde. À partir de l'ordre $7$, l'angle est plus petit que $60^\circ$ et la distance tombe entre $0$ et $1$, même impossibilité. Restent les ordres $2$, $3$, $4$ et $6$ (pour ce dernier, $A'$ et $B'$ se confondent).</p>

<p>Une seconde preuve mérite le détour, car elle s'étend à l'espace et met en scène un personnage essentiel de la suite, la trace.</p>

<p>Les images des vecteurs de base sont des nœuds, donc des combinaisons <b>à coefficients entiers</b> de $\vec e_1$ et $\vec e_2$&nbsp;: $R\vec e_1 = a\,\vec e_1 + c\,\vec e_2$ et $R\vec e_2 = b\,\vec e_1 + d\,\vec e_2$ avec $a, b, c, d \in \mathbb{Z}$. La matrice de $R$ dans la base $(\vec e_1, \vec e_2)$ est ainsi $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, à coefficients entiers, et sa trace $a + d$ est un entier. Le carré donne $M = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ de trace $0$, et le nid d'abeilles $M = \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}$ de trace $1$.</p>

<p>D'un autre côté, la rotation $R$ a un angle $\theta$ et, dans une base orthonormée, sa matrice est $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$, de trace $2\cos\theta$. La base du réseau n'est pas orthonormée en général&nbsp;; cela ne change pas la trace.</p>

<div class="bloc bloc-prop">
<div class="bloc-titre">La trace ne dépend pas de la base</div>
<p>Si $M$ et $R^{\prime}$ sont les matrices d'un même opérateur dans deux bases, alors il existe une matrice inversible $P$ (la matrice de passage) telle que $M = P^{-1} R^{\prime} P$, et $\operatorname{tr} M = \operatorname{tr} R^{\prime}$.</p>
</div>

<p>En effet, $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ pour deux matrices carrées (les deux sommes valent $\sum_{i,j} A_{ij} B_{ji}$), donc $\operatorname{tr}\big(P^{-1}(R^{\prime}P)\big) = \operatorname{tr}\big((R^{\prime}P)P^{-1}\big) = \operatorname{tr} R^{\prime}$. Les deux calculs de la trace donnent donc le même nombre, et $2\cos\theta$ est un entier.</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Restriction cristallographique</div>
<p>Si une rotation d'angle $\theta$ est une symétrie d'un réseau plan, alors $2\cos\theta \in \mathbb{Z}$. Les seules rotations possibles sont d'ordre $1$, $2$, $3$, $4$ ou $6$.</p>
</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>
<p>On vient de voir que $2\cos\theta$ est la trace d'une matrice à coefficients entiers, donc un entier. Comme $-2 \leq 2\cos\theta \leq 2$, il y a cinq valeurs possibles&nbsp;:</p>
<div style="overflow-x:auto"><table class="tbl">
<tr><th>$2\cos\theta$</th><td>$2$</td><td>$1$</td><td>$0$</td><td>$-1$</td><td>$-2$</td></tr>
<tr><th>$\theta$ (à un signe près)</th><td>$0^\circ$</td><td>$60^\circ$</td><td>$90^\circ$</td><td>$120^\circ$</td><td>$180^\circ$</td></tr>
<tr><th>ordre de la rotation</th><td>$1$</td><td>$6$</td><td>$4$</td><td>$3$</td><td>$2$</td></tr>
</table></div>
<p>L'ordre de la rotation, c'est-à-dire le plus petit $n \geq 1$ tel que $R^n$ soit l'identité, est donné par la dernière ligne&nbsp;: $n \in \{1, 2, 3, 4, 6\}$. $\square$</p>
</div>

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:420px"><svg viewBox="0 0 420 220" role="img" aria-label="La courbe 2 cos théta et ses valeurs entières"><line x1="40" y1="190" x2="400" y2="190" stroke="#E2E8F0" stroke-width="1.2"/><line x1="40" y1="150" x2="400" y2="150" stroke="#E2E8F0" stroke-width="1.2"/><line x1="40" y1="110" x2="400" y2="110" stroke="#94A3B8" stroke-width="1.2"/><line x1="40" y1="70" x2="400" y2="70" stroke="#E2E8F0" stroke-width="1.2"/><line x1="40" y1="30" x2="400" y2="30" stroke="#E2E8F0" stroke-width="1.2"/><polyline points="40,30 43,30 46,30.1 49,30.2 52,30.4 55,30.7 58,31 61,31.3 64,31.7 67,32.2 70,32.7 73,33.3 76,33.9 79,34.6 82,35.3 85,36.1 88,36.9 91,37.8 94,38.7 97,39.7 100,40.7 103,41.8 106,42.9 109,44.1 112,45.3 115,46.5 118,47.8 121,49.2 124,50.5 127,52 130,53.4 133,54.9 136,56.5 139,58 142,59.7 145,61.3 148,63 151,64.7 154,66.4 157,68.2 160,70 163,71.8 166,73.7 169,75.6 172,77.5 175,79.4 178,81.3 181,83.3 184,85.3 187,87.3 190,89.3 193,91.3 196,93.4 199,95.4 202,97.5 205,99.6 208,101.6 211,103.7 214,105.8 217,107.9 220,110 223,112.1 226,114.2 229,116.3 232,118.4 235,120.4 238,122.5 241,124.6 244,126.6 247,128.7 250,130.7 253,132.7 256,134.7 259,136.7 262,138.7 265,140.6 268,142.5 271,144.4 274,146.3 277,148.2 280,150 283,151.8 286,153.6 289,155.3 292,157 295,158.7 298,160.3 301,162 304,163.5 307,165.1 310,166.6 313,168 316,169.5 319,170.8 322,172.2 325,173.5 328,174.7 331,175.9 334,177.1 337,178.2 340,179.3 343,180.3 346,181.3 349,182.2 352,183.1 355,183.9 358,184.7 361,185.4 364,186.1 367,186.7 370,187.3 373,187.8 376,188.3 379,188.7 382,189 385,189.3 388,189.6 391,189.8 394,189.9 397,190 400,190" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><circle cx="40" cy="30" r="5.5" fill="#006C65" stroke="#fff" stroke-width="1.5"/><circle cx="160" cy="70" r="5.5" fill="#006C65" stroke="#fff" stroke-width="1.5"/><circle cx="220" cy="110" r="5.5" fill="#006C65" stroke="#fff" stroke-width="1.5"/><circle cx="280" cy="150" r="5.5" fill="#006C65" stroke="#fff" stroke-width="1.5"/><circle cx="400" cy="190" r="5.5" fill="#006C65" stroke="#fff" stroke-width="1.5"/><circle cx="184" cy="85.3" r="5.5" fill="#fff" stroke="#970E53" stroke-width="2.4"/></svg><span class="sch-l e" style="left:7.14%;top:86.36%;color:#64748B">$-2$</span><span class="sch-l e" style="left:7.14%;top:68.18%;color:#64748B">$-1$</span><span class="sch-l e" style="left:7.14%;top:50.00%;color:#64748B">$0$</span><span class="sch-l e" style="left:7.14%;top:31.82%;color:#64748B">$1$</span><span class="sch-l e" style="left:7.14%;top:13.64%;color:#64748B">$2$</span><span class="sch-l" style="left:9.52%;top:5.91%;color:#006C65">$n {=} 1$</span><span class="sch-l" style="left:38.10%;top:24.09%;color:#006C65">$n {=} 6$</span><span class="sch-l" style="left:52.38%;top:42.27%;color:#006C65">$n {=} 4$</span><span class="sch-l" style="left:66.67%;top:60.45%;color:#006C65">$n {=} 3$</span><span class="sch-l" style="left:93.81%;top:78.64%;color:#006C65">$n {=} 2$</span><span class="sch-l e" style="left:41.43%;top:49.67%;color:#970E53">$n {=} 5$</span><span class="sch-l" style="left:9.52%;top:93.18%;color:#64748B;font-size:.85em">$0^\circ$</span><span class="sch-l" style="left:38.10%;top:93.18%;color:#64748B;font-size:.85em">$60^\circ$</span><span class="sch-l" style="left:52.38%;top:93.18%;color:#64748B;font-size:.85em">$90^\circ$</span><span class="sch-l" style="left:66.67%;top:93.18%;color:#64748B;font-size:.85em">$120^\circ$</span><span class="sch-l" style="left:95.24%;top:93.18%;color:#64748B;font-size:.85em">$180^\circ$</span><span class="sch-l" style="left:45.24%;top:86.36%"></span><span class="sch-l" style="left:98.10%;top:49.09%;color:#64748B">$\theta$</span></div></div><p class="schema-cap">La courbe $2\cos\theta$. Les angles pour lesquels elle prend une valeur entière sont $0^\circ$, $60^\circ$, $90^\circ$, $120^\circ$ et $180^\circ$, c'est-à-dire les rotations d'ordre $1$, $6$, $4$, $3$ et $2$. L'angle $72^\circ$ de l'ordre $5$ donne $0{,}618$.</p></div>

<p>L'ordre $5$ est exclu. Une rotation d'ordre $5$ a pour angle $72^\circ$, $144^\circ$, $216^\circ$ ou $288^\circ$, et $2\cos 72^\circ = \frac{\sqrt{5} - 1}{2} \approx 0{,}618$ comme $2\cos 144^\circ = -\frac{\sqrt{5} + 1}{2} \approx -1{,}618$ ne sont pas des entiers. Sur le dessin, une rotation de $72^\circ$ envoie le vecteur $\vec e_1$ entre les nœuds. Un pavage du plan par des pentagones réguliers laisse de même des trous, car l'angle de $108^\circ$ de leur sommet ne divise pas $360^\circ$.</p>

<p>Dans l'espace, une rotation d'angle $\theta$ autour d'un axe a, dans une base orthonormée dont un vecteur est sur l'axe, la matrice $\begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}$ de trace $1 + 2\cos\theta$. Dans une base du réseau tridimensionnel, la matrice est encore à coefficients entiers et la trace est encore invariante&nbsp;: $1 + 2\cos\theta$ est un entier, donc $2\cos\theta$ aussi, et l'on retrouve les mêmes ordres $1$, $2$, $3$, $4$ et $6$.</p>

<details class="encadre">
<summary class="encadre-titre">Les quasi-cristaux</summary>
<p>En 1982, Dan Shechtman observe dans un alliage d'aluminium et de manganèse une figure de diffraction à symétrie d'ordre $10$. Sa découverte est accueillie avec scepticisme (Linus Pauling la rejette longtemps), puis reconnue&nbsp;: ces <b>quasi-cristaux</b> sont ordonnés mais non périodiques, comme les pavages de Penrose, et ne possèdent donc pas de réseau de translations auquel le théorème s'applique. Shechtman reçoit le prix Nobel de chimie en 2011.</p>
<div class="schema"><div style="max-width:380px;margin:0.6em auto"><img src="/penrose.svg" alt="Pavage de Penrose par deux sortes de losanges" style="box-shadow:none;background:none;border-radius:0"></div><p class="schema-cap">Un pavage de Penrose&nbsp;: deux losanges, l'un large (orange) et l'autre étroit (bleu), recouvrent le plan sans trou et ne se répètent jamais par translation. Dans un pavage infini, les losanges larges sont $\varphi \approx 1{,}618$ fois plus nombreux que les étroits. Cette portion est invariante par une rotation de $72^\circ$ autour du centre.</p></div>
</details>

## Représentations&nbsp;: les symétries agissent sur des états

On ne manipule pas «&nbsp;la physique&nbsp;» mais des objets mathématiques, états, fonctions d'onde, champs, qui vivent dans des **espaces vectoriels**&nbsp;: on peut les additionner et les multiplier par des nombres (en mécanique quantique, c'est le principe de superposition). Une symétrie doit respecter cette structure, l'image d'une superposition étant la superposition des images. Elle agit donc par un opérateur linéaire, c'est-à-dire par une matrice dès que l'on choisit une base, et l'enchaînement de deux symétries doit correspondre au produit de leurs matrices.

<div class="bloc bloc-def">
<div class="bloc-titre">Représentation</div>

Une **représentation** d'un groupe $G$ sur un espace vectoriel $V$ est un homomorphisme $U : G \to \mathrm{GL}(V)$ vers le groupe des opérateurs linéaires inversibles&nbsp;:

<p style="text-align:center">$U(g_1 \cdot g_2) = U(g_1)\,U(g_2).$</p>

Dans une base, $U(g)$ devient une matrice $D(g)$. La représentation est **unitaire** si chaque $U(g)$ conserve le produit scalaire, ce qui est le cas des symétries de la physique quantique (elles préservent les probabilités).

</div>

Un même groupe a beaucoup de représentations. Pour $\mathrm{D}\_3$, on peut associer à chaque élément le nombre $1$ (représentation triviale), ou $+1$ pour les rotations et $-1$ pour les réflexions (la «&nbsp;signature&nbsp;»). Plus parlant&nbsp;: plaçons le centre du triangle à l'origine et le sommet $A$ sur l'axe $y$. La rotation $r$ et la réflexion $\sigma\_1$, qui change $x$ en $-x$, ont pour matrices

<p style="text-align:center">$D(r) = \begin{pmatrix} -\frac{1}{2} & -\frac{\sqrt 3}{2} \\ \frac{\sqrt 3}{2} & -\frac{1}{2} \end{pmatrix}, \qquad D(\sigma_1) = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix},$</p>

<p>car $\cos\frac{2\pi}{3} = -\frac{1}{2}$ et $\sin\frac{2\pi}{3} = \frac{\sqrt 3}{2}$. Les quatre autres s'en déduisent par produit. Par exemple, la table donne $\sigma_1 \circ r = \sigma_2$, et le produit $D(\sigma_1)\,D(r) = \begin{pmatrix} \frac{1}{2} & \frac{\sqrt 3}{2} \\ \frac{\sqrt 3}{2} & -\frac{1}{2} \end{pmatrix}$ est bien la matrice de la réflexion qui fixe $B$. C'est une représentation de dimension $2$&nbsp;: celle qui agit sur les flèches du plan.</p>

La molécule d'ammoniac $\mathrm{NH}\_3$ est une pyramide dont les trois hydrogènes forment un triangle équilatéral, l'azote au sommet. Ses symétries (les rotations d'un tiers de tour autour de l'axe de la pyramide et les réflexions par les trois plans qui contiennent cet axe et une liaison N–H) forment un groupe isomorphe à $\mathrm{D}\_3$. Elles permutent les orbitales $1s$ des trois hydrogènes et laissent invariante l'orbitale $2s$ de l'azote&nbsp;: ces quatre orbitales portent une représentation de dimension $4$.

On cherche à ranger toutes ces représentations en pièces élémentaires. Le but est de trouver une base où toutes les matrices $D(g)$ se découpent en blocs de même forme&nbsp;: un problème physique invariant par le groupe se découpera alors de la même façon, en problèmes plus petits.

### Irréductibles et caractères

<p>Commençons par un exemple que l'on peut tenir en main. Posons un nombre sur chaque sommet du triangle&nbsp;: les hauteurs de trois ressorts, ou les coefficients d'un électron réparti sur les trois hydrogènes. Une symétrie déplace ces nombres d'un sommet à l'autre. Elle agit sur des triplets $(a, b, c)$, c'est une représentation de dimension $3$. Mais ces trois nombres cachent deux choses qui ne se mélangent jamais.</p>

<div class="dyn-fig"><div class="fig-titre">Trois nombres, ou plutôt un plus deux</div><div class="gg-trois"></div><p class="dyn-cap">Un disque bleu est un nombre positif, un disque rose un nombre négatif, l'aire donne la valeur. Dans le triangle de gauche, on peut tirer chaque disque vers le haut ou vers le bas.</p></div>

<p>La première est la <b>moyenne</b>. Permuter trois nombres ne change pas leur moyenne, et la symétrie ne la voit pas. La seconde est formée des <b>écarts à la moyenne</b>. Leur somme est nulle, elle le reste, et ils ne redonnent jamais de moyenne. Trois écarts de somme nulle, cela ne fait que deux nombres libres, et on peut les dessiner&nbsp;: ce sont les projections d'une même flèche du plan sur les trois directions des sommets. Quand on tourne le triangle, la flèche tourne avec lui. L'espace de dimension $3$ s'est donc séparé en $1 + 2$, et le morceau de dimension $2$ est la représentation par les flèches du plan rencontrée plus haut.</p>

<p>Peut-on couper encore&nbsp;? Il faudrait trouver dans le plan une droite que toutes les symétries conservent. Or un tiers de tour déplace toutes les droites. Le morceau de dimension $2$ est insécable.</p>

Une représentation est **réductible** si l'espace $V$ contient un sous-espace stable par tous les $U(g)$, autre que $\\{0\\}$ et $V$, et **irréductible** sinon. Dans une base qui commence par une base de ce sous-espace, toutes les matrices $D(g)$ ont un bloc de zéros sous la diagonale. Les irréductibles sont les atomes de la théorie.

<div class="bloc bloc-theo">
<div class="bloc-titre">Décomposition en irréductibles</div>

Toute représentation unitaire d'un groupe fini est somme directe de représentations irréductibles&nbsp;: dans une base adaptée, les matrices $D(g)$ sont diagonales par blocs.

</div>

La preuve tient en une ligne&nbsp;: si $V\_1$ est stable, son orthogonal $V\_2$ l'est aussi, car pour $x \in V\_1$ et $y \in V\_2$, $\langle x, U(g) y\rangle = \langle U(g^{-1}) x, y\rangle = 0$ puisque $U(g^{-1})x \in V\_1$ (on a utilisé $U(g)^\dagger = U(g)^{-1} = U(g^{-1})$, qui traduit l'unitarité). On recommence avec $V\_1$ et $V\_2$ jusqu'à n'avoir que des irréductibles. L'unitarité n'est pas une restriction pour un groupe fini&nbsp;: la moyenne $\langle x, y\rangle^{\prime} = \frac{1}{|G|}\sum\_g \langle U(g)x, U(g)y\rangle$ d'un produit scalaire quelconque en donne un que toutes les $U(g)$ conservent.

<p>Concrètement, la décomposition revient à choisir une base où toutes les matrices $D(g)$ ont en même temps la même forme par blocs. Pour les orbitales de la molécule d'ammoniac, on passe d'une matrice pleine de taille $4$ à des blocs de tailles $1$, $1$ et $2$.</p>

<div class="schema"><div class="sch-wrap" style="align-items:center"><div class="sch-card" style="--w:120px"><div class="sch-fig" style="--w:120px"><svg viewBox="0 0 112 112" role="img" aria-label="Matrice pleine"><rect x="1" y="1" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="29" y="1" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="57" y="1" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="85" y="1" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="1" y="29" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="29" y="29" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="57" y="29" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="85" y="29" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="1" y="57" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="29" y="57" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="57" y="57" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="85" y="57" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="1" y="85" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="29" y="85" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="57" y="85" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/><rect x="85" y="85" width="26" height="26" rx="4" fill="#F6DCE8" stroke="#E6BDD0" stroke-width="1"/></svg></div><p class="sch-n">base de départ</p></div><span class="sch-arr2" style="font-size:1.1em">→<span class="sch-n">changement de base</span></span><div class="sch-card" style="--w:120px"><div class="sch-fig" style="--w:120px"><svg viewBox="0 0 112 112" role="img" aria-label="Matrice par blocs"><rect x="1" y="1" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="29" y="1" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="57" y="1" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="85" y="1" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="1" y="29" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="29" y="29" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="57" y="29" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="85" y="29" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="1" y="57" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="29" y="57" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="57" y="57" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="85" y="57" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="1" y="85" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="29" y="85" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="57" y="85" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="85" y="85" width="26" height="26" rx="4" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><rect x="1" y="1" width="26" height="26" rx="4" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><rect x="29" y="29" width="26" height="26" rx="4" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="1.6"/><rect x="57" y="57" width="54" height="54" rx="5" fill="#FBE9CB" stroke="#B8680A" stroke-width="1.6"/></svg><span class="sch-l" style="left:12.50%;top:12.50%;color:#0B4F7C">$A_1$</span><span class="sch-l" style="left:37.50%;top:37.50%;color:#0B4F7C">$A_1$</span><span class="sch-l" style="left:75.00%;top:75.00%;color:#B8680A">$E$</span></div><p class="sch-n">base adaptée : des blocs, des zéros ailleurs</p></div></div><p class="schema-cap">Un changement de base rend toutes les matrices $D(g)$ diagonales par blocs. Chaque bloc est une représentation irréductible&nbsp;: ici deux blocs de taille $1$ (de type $A_1$) et un bloc de taille $2$ (de type $E$).</p></div>

Pour reconnaître une représentation sans chercher de base, on utilise son **caractère** $\chi(g) = \operatorname{tr} U(g)$, une liste de nombres, un par élément du groupe. La trace ne dépend pas de la base (on l'a vu pour la restriction cristallographique)&nbsp;: deux représentations qui ne diffèrent que par un changement de base, dites **équivalentes**, ont le même caractère. Le caractère est de plus constant sur chaque classe de conjugaison, puisque $\operatorname{tr}\big(U(p)\\,U(a)\\,U(p)^{-1}\big) = \operatorname{tr} U(a)$&nbsp;: il suffit de le donner classe par classe.

<p>Que mesure cette trace&nbsp;? Quand les symétries permutent des objets, chaque objet qui reste en place met un $1$ sur la diagonale, chaque objet déplacé y met un $0$&nbsp;: <b>le caractère compte les objets immobiles</b>. En général, il mesure ce que l'opération laisse sur place, et $\chi(e)$ est la dimension de l'espace, puisque l'identité ne déplace rien.</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Orthogonalité des caractères</div>

Pour un groupe fini $G$, les caractères $\chi\_\mu$ des représentations irréductibles vérifient

<p style="text-align:center">$\dfrac{1}{|G|} \displaystyle\sum_{g \in G} \overline{\chi_\mu(g)}\,\chi_\nu(g) = \delta_{\mu\nu}.$</p>

Il y a autant de représentations irréductibles (non équivalentes) que de classes de conjugaison, et leurs dimensions $d\_\mu$ vérifient $\sum\_\mu d\_\mu^2 = |G|$.

</div>

<p>Ces formules semblent tomber du ciel. Elles viennent toutes d'un seul geste&nbsp;: <b>faire la moyenne sur le groupe</b>. Prenons un vecteur $x$ et moyennons toutes ses images, $Px = \frac{1}{|G|}\sum_g U(g)\,x$. Le résultat est invariant, car lui appliquer une symétrie de plus ne fait que réordonner la somme. Et si $x$ était déjà invariant, la moyenne le laisse tel quel. $P$ est donc la projection sur les vecteurs invariants, et la trace d'une projection est la dimension de l'espace d'arrivée&nbsp;:</p>

<p style="text-align:center">$\dfrac{1}{|G|}\displaystyle\sum_{g \in G} \chi(g) = \text{nombre d'invariants indépendants}.$</p>

<p>Pour les trois nombres posés sur le triangle, les objets immobiles sont au nombre de $3$ pour l'identité, $0$ pour les deux rotations, $1$ pour les trois réflexions. La moyenne vaut $\frac{1}{6}(3 + 0 + 3) = 1$&nbsp;: un seul invariant, la moyenne des trois nombres. La relation d'orthogonalité s'obtient en appliquant ce même comptage à des matrices au lieu de vecteurs.</p>

<details class="encadre calcul">
<summary class="encadre-titre">De la moyenne à l'orthogonalité</summary>
<p>Soit $U_\mu$ et $U_\nu$ deux irréductibles. Cherchons les matrices $M$ qui font passer de l'espace de la première à celui de la seconde. Une symétrie agit sur elles par $M \mapsto U_\nu(g)MU_\mu(g)^{-1}$&nbsp;: on défait la symétrie au départ, on la refait à l'arrivée. C'est encore une représentation, et son caractère est $\chi_\nu(g)\,\overline{\chi_\mu(g)}$. En effet, dans $AMB$, le coefficient $M_{ij}$ revient sur lui-même avec le facteur $A_{ii}B_{jj}$, et la somme de ces facteurs est $\operatorname{tr} A\,\operatorname{tr} B$. De plus, $U_\mu(g)^{-1}$ est la transposée conjuguée de $U_\mu(g)$, sa trace est donc $\overline{\chi_\mu(g)}$.</p>
<p>La moyenne de $\overline{\chi_\mu}\,\chi_\nu$ compte alors les $M$ invariantes, celles qui vérifient $U_\nu(g)M = MU_\mu(g)$. Le lemme de Schur, démontré un peu plus bas, dit qu'il n'y en a aucune (sauf $0$) si les deux irréductibles sont différentes, et une seule, l'identité à un facteur près, si elles sont les mêmes. La moyenne vaut donc $0$ ou $1$&nbsp;: c'est $\delta_{\mu\nu}$.</p>
<p>Reste le nombre d'irréductibles. Leurs caractères sont des vecteurs orthogonaux dans l'espace des fonctions constantes sur chaque classe, dont la dimension est le nombre de classes&nbsp;: il ne peut pas y en avoir davantage. Il n'y en a pas moins non plus, et le chapitre <a href="./groupe2/">Représentations</a> le démontre.</p>
</details>

<p>Quant à $\sum_\mu d_\mu^2 = |G|$, c'est encore un comptage. Faisons agir le groupe sur lui-même, comme dans le théorème de Cayley&nbsp;: c'est la représentation <b>régulière</b>, de dimension $|G|$. Multiplier par $g \neq e$ ne laisse aucun élément en place. Le caractère vaut donc $|G|$ pour l'identité et $0$ ailleurs. Une irréductible $\mu$ y apparaît $\frac{1}{|G|}\,d_\mu\,|G| = d_\mu$ fois (par la formule de comptage établie plus bas), autant que sa dimension. Elle occupe ainsi $d_\mu \times d_\mu$ dimensions, et le total doit faire $|G|$.</p>

Pour $\mathrm{D}\_3$, il y a trois classes donc trois irréductibles, de dimensions $1$, $1$ et $2$, et on a bien $1^2 + 1^2 + 2^2 = 6$. On note $A\_1$ la triviale, $A\_2$ la signature et $E$ celle de dimension $2$. Leurs caractères se lisent directement&nbsp;: pour $E$, la trace vaut $2$ pour l'identité, $-\frac{1}{2} - \frac{1}{2} = -1$ pour une rotation d'un tiers de tour et $-1 + 1 = 0$ pour une réflexion. Le chapitre [Représentations](./groupe2/) reprend ces démonstrations en détail.

<table class="tbl">
<tr><th>classe</th><th>$\{e\}$</th><th>$\{r, r^2\}$</th><th>$\{\sigma_1, \sigma_2, \sigma_3\}$</th></tr>
<tr><th>$\chi_{A_1}$</th><td>$1$</td><td>$1$</td><td>$1$</td></tr>
<tr><th>$\chi_{A_2}$</th><td>$1$</td><td>$1$</td><td>$-1$</td></tr>
<tr><th>$\chi_E$</th><td>$2$</td><td>$-1$</td><td>$0$</td></tr>
</table>

Ces relations permettent de décomposer une représentation quelconque. La trace d'une matrice diagonale par blocs est la somme des traces des blocs&nbsp;: si l'irréductible $\nu$ apparaît $a\_\nu$ fois, le caractère est $\chi = \sum\_\nu a\_\nu \chi\_\nu$. Le produit scalaire avec $\chi\_\mu$ isole alors $a\_\mu$&nbsp;:

$$a\_\mu = \frac{1}{|G|}\sum\_{g \in G} \overline{\chi\_\mu(g)}\\,\chi(g).$$

Pour $\mathrm{D}\_3$, on regroupe les termes par classes&nbsp;: une identité, deux rotations, trois réflexions.

<p>Exemple. Les trois orbitales $1s$ des hydrogènes sont permutées par les symétries&nbsp;: $\chi(e) = 3$, $\chi(r) = 0$ (aucun sommet n'est fixé) et $\chi(\sigma) = 1$ (un sommet est fixé). Alors
$$\begin{aligned} a_{A_1} &= \tfrac{1}{6}(3 + 2 \cdot 0 + 3 \cdot 1) = 1,\\ a_{A_2} &= \tfrac{1}{6}(3 + 0 - 3) = 0,\\ a_E &= \tfrac{1}{6}(2 \cdot 3 + 0 + 0) = 1,\end{aligned}$$
c'est-à-dire que ces trois orbitales forment $A_1 \oplus E$&nbsp;: un état invariant (la somme des trois) et un doublet, exactement le $1 + 2$ de l'animation. On vérifie $1 + 2 = 3$. Avec l'orbitale $2s$ de l'azote, invariante, on obtient $A_1 \oplus A_1 \oplus E$.</p>

La figure suivante calcule cette décomposition pour plusieurs représentations de $\mathrm{D}\_3$, dont la représentation régulière et celle de la molécule d'ammoniac.

<div class="fig">
<div class="fig-titre">Décomposer une représentation de D₃ en irréductibles</div>
<p class="fig-ctl"><label for="gc-p">Représentation&nbsp;:</label><select id="gc-p" class="sel-seul"><option value="0">Fonctions sur les 3 sommets (permutation des orbitales 1s de H)</option><option value="1">NH₃ : 1s(H) ×3 et 2s(N)</option><option value="2">Représentation régulière (6 éléments)</option><option value="3">Produit tensoriel E ⊗ E</option><option value="4">Produit tensoriel E ⊗ E ⊗ E</option><option value="5">Représentation par les matrices 2×2 du plan</option><option value="6">Personnalisée</option></select></p>
<div class="ctl-grid3" id="gc-perso" style="display:none">
<p class="fig-ctl"><label for="gc-c1">χ(e)</label><input type="number" id="gc-c1" value="3" step="1"></p>
<p class="fig-ctl"><label for="gc-c2">χ(r)</label><input type="number" id="gc-c2" value="0" step="1"></p>
<p class="fig-ctl"><label for="gc-c3">χ(σ)</label><input type="number" id="gc-c3" value="1" step="1"></p>
</div>
<div style="overflow-x:auto"><table class="tbl gc-tbl" id="gc-tbl"></table></div>
<p class="fig-val" id="gc-val"></p>
<p class="fig-val note">Le nombre de fois $a_\mu$ où l'irréductible $\mu$ apparaît est $a_\mu = \frac{1}{6}\sum_{\text{classes}} |C|\,\chi(C)\,\chi_\mu(C)$ (les caractères de $\mathrm{D}_3$ sont réels).</p>
</div>
<script>
(function () {
  var CL = [1, 2, 3], IRR = [['A₁', 'A_1', [1, 1, 1], 1], ['A₂', 'A_2', [1, 1, -1], 1], ['E', 'E', [2, -1, 0], 2]];
  var PRE = [[3, 0, 1], [4, 1, 2], [6, 0, 0], [4, 1, 0], [8, -1, 0], [2, -1, 0]];
  var sp = document.getElementById('gc-p'), perso = document.getElementById('gc-perso'), tbl = document.getElementById('gc-tbl'), val = document.getElementById('gc-val'), ci = ['gc-c1', 'gc-c2', 'gc-c3'].map(function (i) { return document.getElementById(i); });
  function sg(x) { return String(x).replace('-', '−'); }
  function maj() {
    var k = +sp.value, chi = k === 6 ? ci.map(function (e) { var v = parseFloat(e.value); return isFinite(v) ? v : 0; }) : PRE[k], a = [], i, j, t, ok = true, dim = 0, nrm = 0;
    perso.style.display = k === 6 ? 'grid' : 'none';
    for (i = 0; i < 3; i++) { var s = 0; for (j = 0; j < 3; j++) { s += CL[j] * chi[j] * IRR[i][2][j]; } a.push(s / 6); if (Math.abs(a[i] - Math.round(a[i])) > 1e-9 || a[i] < -1e-9) { ok = false; } dim += a[i] * IRR[i][3]; nrm += a[i] * a[i]; }
    t = '<tr><th>classe</th><th>{e}</th><th>{r, r²}</th><th>{σ₁, σ₂, σ₃}</th><th>$a_\\mu$</th></tr><tr><th>taille $|C|$</th><td>1</td><td>2</td><td>3</td><td></td></tr>';
    for (i = 0; i < 3; i++) { t += '<tr><th>$\\chi_{' + IRR[i][1] + '}$</th><td>' + sg(IRR[i][2][0]) + '</td><td>' + sg(IRR[i][2][1]) + '</td><td>' + sg(IRR[i][2][2]) + '</td><td style="font-weight:bold;color:#004D80">' + (ok || true ? sg(+a[i].toFixed(3)).replace('.', ',') : '') + '</td></tr>'; }
    t += '<tr style="background:#FDF3E1"><th>$\\chi$ de la représentation</th><td>' + sg(chi[0]) + '</td><td>' + sg(chi[1]) + '</td><td>' + sg(chi[2]) + '</td><td></td></tr>';
    tbl.innerHTML = t;
    var dec = [], names = ['A_1', 'A_2', 'E'];
    for (i = 0; i < 3; i++) { if (Math.round(a[i]) > 0 && ok) { dec.push((Math.round(a[i]) === 1 ? '' : Math.round(a[i]) + '\\,') + names[i]); } }
    if (ok) { val.innerHTML = 'Dimension $' + sg(chi[0]) + '$ $=$ ' + dec.map(function (d, q) { return ''; }).join('') + '$' + dec.join(' \\oplus ') + '$ (dimensions $' + [0, 1, 2].filter(function (q) { return Math.round(a[q]) > 0; }).map(function (q) { return Math.round(a[q]) + '\\times ' + IRR[q][3]; }).join(' + ') + ' = ' + Math.round(dim) + '$). ' + (Math.abs(nrm - 1) < 1e-9 ? '<b>Irréductible</b> ($\\langle\\chi,\\chi\\rangle = 1$).' : 'Réductible&nbsp;: $\\langle\\chi,\\chi\\rangle = ' + Math.round(nrm) + '$.'); }
    else { val.innerHTML = '<b style="color:#970E53">Ces trois nombres ne sont pas le caractère d\'une représentation de $\\mathrm{D}_3$</b>&nbsp;: les multiplicités $a_\\mu$ ne sont pas des entiers positifs ou nuls.'; }
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([tbl, val]).catch(function () {}); }
  }
  sp.addEventListener('change', maj); ci.forEach(function (e) { e.addEventListener('input', maj); });
  maj();
})();
</script>

### Ce que la symétrie impose à la physique

Les grandeurs qui décrivent un système de symétrie $\mathrm{D}\_3$ se classent selon les irréductibles&nbsp;: celles qui se transforment comme $A\_1$ sont des **scalaires** (une énergie, une température), comme $A\_2$ des **pseudo-scalaires** (un sens de rotation dans le plan, que les rotations conservent et que le miroir inverse), comme $E$ des **vecteurs** du plan (un champ électrique, un déplacement). Il n'y a pas d'autre possibilité, puisque toute représentation se décompose en ces trois-là&nbsp;: **le groupe dicte la liste des types de grandeurs qui peuvent décrire le système.**

<div class="bloc bloc-prop">
<div class="bloc-titre">Symétrie et dégénérescence</div>

Si l'opérateur d'énergie $H$ commute avec toutes les symétries, $U(g)\\,H\\,U(g)^{-1} = H$, alors les états propres d'une même énergie forment une représentation de $G$. Quand cette représentation est irréductible, l'énergie est dégénérée avec une dégénérescence égale à la **dimension** de l'irréductible.

</div>

<p>La première moitié est immédiate. Si $H\psi = E\psi$, alors $H\,U(g)\psi = U(g)\,H\psi = E\,U(g)\psi$&nbsp;: une symétrie envoie un état propre sur un état propre de même énergie. La seconde repose sur un lemme aussi court que puissant.</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Lemme de Schur</div>
<p>Un opérateur qui commute avec toutes les matrices d'une représentation irréductible est un multiple de l'identité. Un opérateur qui commute avec les symétries ne relie jamais deux irréductibles non équivalentes.</p>
</div>

<p>Soit $M$ un tel opérateur. Il a au moins une valeur propre $\lambda$ (dans les complexes, une matrice en a toujours une). Regardons l'ensemble des vecteurs $x$ tels que $Mx = \lambda x$. Une symétrie ne peut pas en faire sortir&nbsp;: $M\,U(g)x = U(g)\,Mx = \lambda\,U(g)x$. C'est donc un sous-espace stable. Mais une irréductible n'a pas de sous-espace stable, hormis elle-même et $\{0\}$&nbsp;: c'est l'espace entier, et $M = \lambda$ partout. <b>Pour distinguer deux directions, $M$ devrait en choisir une, et la symétrie l'interdit.</b> Le second énoncé se montre de la même façon. Le noyau et l'image d'un opérateur $M$ allant d'une irréductible à une autre sont stables, donc $M$ est nul, ou bien c'est une bijection qui rend les deux représentations équivalentes.</p>

<p>Appliqué à l'hamiltonien, le lemme dit que tous les états d'un bloc irréductible ont la même énergie. <b>Les dégénérescences ne sont pas accidentelles</b>&nbsp;: elles révèlent la symétrie. Voyons-le sur les trois hydrogènes. Un électron a l'énergie $\varepsilon$ sur chaque site, et peut sauter d'un site à l'autre, ce qu'on décrit par un coefficient $-t$ (avec $t > 0$). L'hamiltonien transforme $(a, b, c)$ en un triplet dont le premier nombre est $\varepsilon a - t\,(b + c)$, soit</p>

<p style="text-align:center">$(\varepsilon + t)\,a - t\,(a + b + c),$</p>

<p>et de même pour les deux autres. Si les trois nombres sont égaux, on lit l'énergie $\varepsilon - 2t$&nbsp;: c'est le niveau $A_1$. Si leur somme est nulle, on lit $\varepsilon + t$, quels que soient les écarts&nbsp;: c'est le doublet $E$. Aucune matrice à diagonaliser, la symétrie a fait le travail. Avec l'azote, $\mathrm{NH}_3$ contient deux fois $A_1$. La symétrie n'interdit pas à ces deux états de se mélanger, et il reste une petite matrice $2 \times 2$ à diagonaliser, au lieu d'une $4 \times 4$&nbsp;: deux niveaux simples et un niveau double.</p>

<p>Une perturbation qui brise la symétrie, un champ électrique ou une déformation, lève la dégénérescence. Si l'on écarte par exemple le sommet $A$, il ne reste que les symétries $e$ et $\sigma_1$. Ce groupe n'a plus que des irréductibles de dimension $1$, et le doublet se coupe en deux&nbsp;: les écarts pairs dans le miroir, du type $(2, -1, -1)$, et les impairs, du type $(0, 1, -1)$. Plus rien ne les oblige à avoir la même énergie.</p>

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:340px"><svg viewBox="0 0 340 190" role="img" aria-label="Niveaux d'énergie avant et après brisure de symétrie"><defs><marker id="g6m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="24" y1="176" x2="24" y2="16" stroke="#64748B" stroke-width="1.5" marker-end="url(#g6m)"/><line x1="56" y1="124" x2="140" y2="124" stroke="#0B4F7C" stroke-width="3"/><line x1="56" y1="62" x2="140" y2="62" stroke="#B8680A" stroke-width="3"/><line x1="56" y1="67" x2="140" y2="67" stroke="#B8680A" stroke-width="3"/><line x1="210" y1="128" x2="300" y2="128" stroke="#0B4F7C" stroke-width="3"/><line x1="210" y1="44" x2="300" y2="44" stroke="#B8680A" stroke-width="3"/><line x1="210" y1="80" x2="300" y2="80" stroke="#B8680A" stroke-width="3"/><line x1="140" y1="64" x2="210" y2="44" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="140" y1="66" x2="210" y2="80" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="140" y1="124" x2="210" y2="128" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/></svg><span class="sch-l s" style="left:10.59%;top:6.32%;color:#64748B">énergie</span><span class="sch-l" style="left:28.82%;top:73.68%;color:#0B4F7C">$A_1$</span><span class="sch-l" style="left:28.82%;top:43.16%;color:#B8680A">$E$ : doublet</span><span class="sch-l" style="left:28.82%;top:88.42%;color:#1E293B">symétrie $\mathrm{D}_3$</span><span class="sch-l" style="left:75.00%;top:75.79%;color:#0B4F7C">$A_1$</span><span class="sch-l" style="left:75.00%;top:13.16%;color:#B8680A">$E_+$</span><span class="sch-l" style="left:75.00%;top:50.53%;color:#B8680A">$E_-$</span><span class="sch-l" style="left:75.00%;top:88.42%;color:#1E293B">symétrie brisée</span></div></div><p class="schema-cap">Un niveau d'énergie d'un système de symétrie $\mathrm{D}_3$ est de type $A_1$ (non dégénéré) ou de type $E$ (deux états de même énergie). Une perturbation qui brise la symétrie sépare le doublet $E$ en deux niveaux.</p></div>

Le lemme de Schur a un corollaire immédiat&nbsp;: **les irréductibles d'un groupe abélien sont de dimension un**. En effet, chaque $U(g)$ commute alors avec tous les $U(h)$&nbsp;: sur une irréductible, il agit comme un multiple de l'identité, toute droite est stable, et une irréductible ne peut être qu'une droite. Chaque opération agit par un nombre complexe de module $1$, une phase. Pour les translations, ce sont les ondes planes&nbsp;: translater $\mathrm e^{\mathrm ikx}$ de $a$ la multiplie par $\mathrm e^{-\mathrm ika}$.

<details class="encadre">
<summary class="encadre-titre">Le maser à ammoniac</summary>
<p>Dans la molécule $\mathrm{NH}_3$, l'azote peut passer d'un côté à l'autre du plan des trois hydrogènes par effet tunnel, ce qui dédouble les niveaux d'énergie. L'écart entre les deux niveaux correspond à une fréquence d'environ $23{,}87$ GHz, une longueur d'onde de $1{,}26$ cm. En 1954, Charles Townes, James Gordon et Herbert Zeiger trient les molécules du niveau haut et les envoient dans une cavité résonante, où elles émettent en phase&nbsp;: c'est le premier <b>maser</b>, ancêtre du laser, qui valut le prix Nobel de physique à Townes en 1964 (avec Basov et Prokhorov).</p>
</details>

### Produit tensoriel et coefficients de Clebsch-Gordan

Dès qu'un système compte plusieurs degrés de liberté, son espace est un produit tensoriel d'espaces, et les représentations se multiplient. Si $D^\mu$ et $D^\nu$ sont deux représentations, la représentation produit $D^\mu \otimes D^\nu$ fait agir chaque symétrie sur les deux parties à la fois, $u \otimes v \mapsto D^\mu(g)u \otimes D^\nu(g)v$. Elle a pour caractère le produit $\chi\_\mu\chi\_\nu$ (sur la diagonale, le coefficient de $u\_i \otimes v\_j$ est $A\_{ii}B\_{jj}$, et la somme de ces produits est le produit des traces). On la décompose avec l'orthogonalité des caractères. Pour $\mathrm{D}\_3$, la figure de décomposition donne $E \otimes E = A\_1 \oplus A\_2 \oplus E$.

<p>Ce résultat est une vieille connaissance. Avec deux flèches du plan $\vec u$ et $\vec v$, on forme quatre produits $u_x v_x$, $u_x v_y$, $u_y v_x$ et $u_y v_y$. Rangeons-les autrement&nbsp;:</p>

<ul>
<li>$u_x v_x + u_y v_y$ est le <b>produit scalaire</b>. Aucune symétrie ne le change&nbsp;: c'est $A_1$&nbsp;;</li>
<li>$u_x v_y - u_y v_x$ est l'<b>aire orientée</b> du parallélogramme bâti sur $\vec u$ et $\vec v$. Une rotation la conserve, un miroir change son signe&nbsp;: c'est $A_2$&nbsp;;</li>
<li>les deux combinaisons restantes, $u_x v_x - u_y v_y$ et $u_x v_y + u_y v_x$, tournent ensemble de deux fois l'angle. Or deux tiers de tour dans un sens font un tiers de tour dans l'autre&nbsp;: c'est encore le doublet $E$.</li>
</ul>

Décomposer, c'est changer de base&nbsp;: on passe de la base produit, formée des $u\_i \otimes v\_j$, à une base adaptée aux irréductibles. Les coefficients de ce changement de base sont les **coefficients de Clebsch-Gordan**. Dans l'exemple, ce sont les $1$ et $-1$ que l'on vient d'écrire, divisés par $\sqrt 2$ pour que les nouveaux vecteurs soient de longueur $1$. Ils ne dépendent que du groupe, pas de la physique. Ils réapparaissent plus bas dans le groupe des rotations, où ils permettent d'additionner des moments cinétiques.

## Les groupes de Lie&nbsp;: symétries continues

Jusqu'ici, les symétries étaient en nombre fini. Mais les symétries de l'espace se font aussi par pas arbitrairement petits&nbsp;: on peut translater d'une distance quelconque, tourner d'un angle quelconque, changer la phase d'une fonction d'onde d'une quantité quelconque. L'ensemble de ces transformations est un groupe avec une infinité d'éléments, que l'on peut **paramétrer par des nombres réels** (des angles, des distances). C'est un groupe de Lie.

<div class="bloc bloc-def">
<div class="bloc-titre">Groupe de Lie</div>

Un **groupe de Lie** est un groupe qui est aussi une **variété différentiable** (un espace qui ressemble localement à $\mathbb{R}^n$ et où l'on sait dériver), de sorte que la loi $(a, b) \mapsto ab$ et l'inversion $a \mapsto a^{-1}$ soient des applications différentiables. Sa **dimension** est le nombre de paramètres réels nécessaires pour repérer un élément.

</div>

<p>La définition dit deux choses simples. On peut dresser une carte du groupe autour de chaque élément, avec quelques nombres pour coordonnées. Et si l'on change un peu deux transformations, leur enchaînement ne change qu'un peu, sans saut ni point anguleux.</p>

Les groupes de Lie portent le nom du mathématicien norvégien Sophus Lie (1842-1899), qui les introduit pour étudier la résolution des équations différentielles par symétries, comme Galois l'avait fait pour les équations algébriques. Lie travaille avec Felix Klein, dont le programme d'Erlangen (1872) définit les géométries par leurs groupes de symétries.

### Un bestiaire

<table class="dico">
<thead><tr><th>groupe</th><th>éléments</th><th>dim.</th><th>exemple physique</th></tr></thead>
<tbody>
<tr><td data-l="Groupe">$\mathrm{U}(1)$</td><td data-l="Éléments">nombres $\mathrm{e}^{\mathrm{i}\theta}$ de module $1$</td><td data-l="Dimension">$1$</td><td data-l="Exemple physique">phase de la fonction d'onde, jauge électromagnétique</td></tr>
<tr><td data-l="Groupe">$\mathrm{SO}(2)$</td><td data-l="Éléments">rotations du plan</td><td data-l="Dimension">$1$</td><td data-l="Exemple physique">symétrie d'un potentiel central en dimension $2$ ($\mathrm{SO}(2) \simeq \mathrm{U}(1)$)</td></tr>
<tr><td data-l="Groupe">$\mathbb{R}^n$</td><td data-l="Éléments">translations</td><td data-l="Dimension">$n$</td><td data-l="Exemple physique">translations de l'espace et du temps</td></tr>
<tr><td data-l="Groupe">$\mathrm{SO}(3)$</td><td data-l="Éléments">rotations de l'espace</td><td data-l="Dimension">$3$</td><td data-l="Exemple physique">moment cinétique, atome</td></tr>
<tr><td data-l="Groupe">$\mathrm{SU}(2)$</td><td data-l="Éléments">matrices $2 \times 2$ unitaires de déterminant $1$</td><td data-l="Dimension">$3$</td><td data-l="Exemple physique">spin, isospin, interaction faible</td></tr>
<tr><td data-l="Groupe">$\mathrm{SU}(3)$</td><td data-l="Éléments">matrices $3 \times 3$ unitaires de déterminant $1$</td><td data-l="Dimension">$8$</td><td data-l="Exemple physique">couleur des quarks, saveur</td></tr>
<tr><td data-l="Groupe">$\mathrm{SO}(1, 3)$</td><td data-l="Éléments">rotations et changements de référentiel (boosts)</td><td data-l="Dimension">$6$</td><td data-l="Exemple physique">relativité restreinte (groupe de Lorentz)</td></tr>
<tr><td data-l="Groupe">$\mathrm{GL}_n(\mathbb{R})$</td><td data-l="Éléments">matrices $n \times n$ inversibles</td><td data-l="Dimension">$n^2$</td><td data-l="Exemple physique">changements de base</td></tr>
</tbody>
</table>

Les noms se lisent ainsi&nbsp;: $\mathrm{O}$ pour orthogonal (matrices réelles qui conservent les longueurs), $\mathrm{U}$ pour unitaire (leur version complexe), $\mathrm{S}$ pour spécial (déterminant $1$, ce qui exclut les symétries miroir), $\mathrm{GL}$ pour général linéaire&nbsp;; le nombre est la taille des matrices. La dimension compte les paramètres&nbsp;: trois angles pour une rotation de l'espace, trois angles et trois composantes de vitesse pour le groupe de Lorentz. Pour $\mathrm{SU}(2)$ et $\mathrm{SU}(3)$, le compte se fera sans effort dans la section suivante.

Quelques remarques de géométrie. $\mathrm{U}(1)$ est un **cercle**. Tout élément de $\mathrm{SU}(2)$ s'écrit $\begin{pmatrix} a & -\bar{b} \\\\ b & \bar{a} \end{pmatrix}$ avec $|a|^2 + |b|^2 = 1$ ($a$ et $b$ complexes). En effet, les colonnes d'une matrice unitaire sont orthogonales et de longueur $1$&nbsp;: la première, $(a, b)$, est libre, la seconde est forcément proportionnelle à $(-\bar b, \bar a)$, et le déterminant $1$ fixe le facteur. En séparant parties réelles et imaginaires, $|a|^2 + |b|^2 = 1$ est une somme de quatre carrés, l'équation de la sphère $S^3$ de dimension $3$ dans $\mathbb{R}^4$&nbsp;: $\mathrm{SU}(2)$ est une **sphère** en dimension $3$. Ces groupes sont **compacts** (bornés et fermés, comme un cercle ou une sphère). Le groupe de Lorentz ne l'est pas, car on peut enchaîner les boosts dans une même direction sans jamais revenir ni atteindre la vitesse de la lumière, ni le groupe de Poincaré, qui lui ajoute les translations de l'espace et du temps.

### L'exponentielle et l'algèbre de Lie

Un groupe continu contient des transformations aussi proches qu'on veut de l'identité, et une transformation quelconque s'obtient en enchaînant beaucoup de petites. C'est donc près de l'identité que tout se joue. Pour un groupe de matrices, un élément proche de l'identité s'écrit «&nbsp;$1 + \varepsilon X$&nbsp;» avec $\varepsilon$ petit. Enchaînons deux de ces petits pas&nbsp;: $(1 + \varepsilon X)(1 + \varepsilon Y) = 1 + \varepsilon\\,(X + Y) + \varepsilon^2 XY$, et le dernier terme est négligeable. **Tout près de l'identité, composer revient à additionner.** Les «&nbsp;$X$&nbsp;» forment donc un espace vectoriel, l'**espace tangent** au groupe en l'identité, de dimension égale à celle du groupe. On l'appelle l'**algèbre de Lie** $\mathfrak{g}$, et ses éléments sont les **générateurs infinitésimaux**. Pour retrouver une transformation finie, on répète $N$ fois le petit pas $\theta/N$ et on fait tendre $N$ vers l'infini, ce qui donne l'**exponentielle**

<p style="text-align:center">$\exp(\theta X) = \lim_{N \to \infty} \left(1 + \dfrac{\theta X}{N}\right)^N = \displaystyle\sum_{k \geq 0} \dfrac{\theta^k X^k}{k!}.$</p>

<p>La série vient du binôme de Newton. Le terme en $X^k$ de $\left(1 + \frac{\theta X}{N}\right)^N$ a pour coefficient $\frac{N(N-1)\cdots(N-k+1)}{k!}\,\frac{\theta^k}{N^k}$. Quand $N$ est immense, les $k$ facteurs du numérateur valent presque tous $N$, et il reste $\frac{\theta^k}{k!}$.</p>

<p>Pour $\mathrm{U}(1)$, le cercle des nombres $\mathrm{e}^{\mathrm{i}\theta}$, l'espace tangent en $1$ est la droite $\mathrm{i}\mathbb{R}$ et l'exponentielle enroule cette droite sur le cercle.</p>

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:300px"><svg viewBox="0 0 300 210" role="img" aria-label="Le cercle U(1) et sa tangente en 1"><circle cx="84" cy="100" r="70" fill="#F4F8FC" stroke="#0B4F7C" stroke-width="2.4"/><line x1="154" y1="10" x2="154" y2="200" stroke="#970E53" stroke-width="2.2"/><path d="M154 100 A70 70 0 0 0 124.2 42.7" fill="none" stroke="#006C65" stroke-width="4"/><circle cx="154" cy="100" r="5" fill="#1E293B" stroke="#fff" stroke-width="1.5"/><circle cx="124.2" cy="42.7" r="5" fill="#006C65" stroke="#fff" stroke-width="1.5"/><circle cx="154" cy="32.8" r="4.5" fill="#970E53" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l s" style="left:54.67%;top:54.29%">$1$</span><span class="sch-l" style="left:42.05%;top:9.84%;color:#006C65">$\mathrm{e}^{\mathrm{i}\theta}$</span><span class="sch-l s" style="left:54.67%;top:15.62%;color:#970E53">$\mathrm{i}\theta$</span><span class="sch-l s" style="left:54.67%;top:80.00%;color:#970E53">espace tangent</span><span class="sch-l s" style="left:54.67%;top:90.48%;color:#970E53">$\mathrm{i}\mathbb{R}$</span><span class="sch-l" style="left:28.00%;top:47.62%;color:#0B4F7C">$\mathrm{U}(1)$</span></div></div><p class="schema-cap">L'exponentielle enroule la droite tangente $\mathrm{i}\mathbb{R}$ sur le cercle $\mathrm{U}(1)$&nbsp;: le point $\mathrm{i}\theta$ de la tangente est envoyé sur $\mathrm{e}^{\mathrm{i}\theta}$.</p></div>

<p>On peut voir l'enroulement se faire. Multiplier un nombre complexe par $1 + \mathrm i\frac{\theta}{N}$, c'est lui ajouter un petit pas perpendiculaire à lui-même, puisque $\mathrm i$ fait tourner d'un quart de tour. Un seul grand pas reste sur la tangente et quitte le cercle. Beaucoup de petits pas, dont la direction est corrigée à chaque fois, le suivent.</p>

<div class="dyn-fig"><div class="fig-titre">Beaucoup de petits pas font une rotation</div><div class="gg-pas"></div><p class="dyn-cap">En ocre, $N$ pas de longueur voisine de $\frac{\theta}{N}$ pour $\theta = 120^\circ$. En vert, l'arc de cercle visé.</p></div>

<p>Chaque pas s'écarte du cercle d'environ $\frac{1}{2}\left(\frac{\theta}{N}\right)^2$. Il y en a $N$, l'écart total est de l'ordre de $\frac{\theta^2}{2N}$&nbsp;: il disparaît quand $N$ grandit.</p>

Pour $\mathrm{U}(1)$, le générateur est $\mathrm{i}$ et $\exp(\mathrm{i}\theta) = \mathrm{e}^{\mathrm{i}\theta}$. Pour les rotations du plan, c'est la matrice $T = \begin{pmatrix} 0 & -1 \\\\ 1 & 0 \end{pmatrix}$, dont les puissances successives sont $T, -1, -T, 1, \dots$&nbsp;: la série donne $\exp(\theta T) = \cos\theta + T\sin\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\\\ \sin\theta & \cos\theta \end{pmatrix}$, la rotation d'angle $\theta$. 

<p>Pour les rotations de l'espace, regardons ce que fait un angle $\theta$ minuscule autour d'un axe $\vec n$. Un point $\vec x$ avance un peu sur son cercle. Son déplacement est perpendiculaire à l'axe et à $\vec x$, et proportionnel à $\theta$ et à la distance à l'axe&nbsp;: c'est exactement le produit vectoriel $\theta\,\vec n \times \vec x$.</p>

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:300px"><svg viewBox="0 0 300 230" role="img" aria-label="Un point tourne d'un petit angle autour d'un axe : il se déplace perpendiculairement à l'axe et au vecteur position"><defs><marker id="gx1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0B4F7C"/></marker><marker id="gx2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#334155"/></marker><marker id="gx3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#B8680A"/></marker></defs><ellipse cx="130" cy="90" rx="100" ry="30" fill="#F4F8FC" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="130" y1="205" x2="130" y2="18" stroke="#0B4F7C" stroke-width="2.4" marker-end="url(#gx1)"/><line x1="130" y1="90" x2="200.7" y2="111.2" stroke="#94A3B8" stroke-width="1.4"/><line x1="130" y1="205" x2="198" y2="114.5" stroke="#334155" stroke-width="2.2" marker-end="url(#gx2)"/><line x1="200.7" y1="111.2" x2="243" y2="98.5" stroke="#B8680A" stroke-width="3" marker-end="url(#gx3)"/><circle cx="200.7" cy="111.2" r="4" fill="#334155"/></svg><span class="sch-l s" style="left:46.5%;top:9%;color:#0B4F7C">$\vec n$</span><span class="sch-l s" style="left:58%;top:73%;color:#334155">$\vec x$</span><span class="sch-l s" style="left:77%;top:52%;color:#B8680A">$\theta\,\vec n \times \vec x$</span></div></div><p class="schema-cap">Une petite rotation d'axe $\vec n$. Le point $\vec x$ se déplace le long de son cercle, perpendiculairement à l'axe et à $\vec x$, d'une longueur égale à $\theta$ fois sa distance à l'axe.</p></div>

<p>Autour de l'axe $z$, ce produit vectoriel envoie $(x, y, z)$ sur $(-y, x, 0)$, ce qui se lit comme une matrice. On fait de même pour les deux autres axes, et l'on obtient trois générateurs&nbsp;:</p>

$$T\_x = \begin{pmatrix} 0 & 0 & 0 \\\\ 0 & 0 & -1 \\\\ 0 & 1 & 0 \end{pmatrix}, \quad T\_y = \begin{pmatrix} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ -1 & 0 & 0 \end{pmatrix}, \quad T\_z = \begin{pmatrix} 0 & -1 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 0 \end{pmatrix},$$

et la rotation d'angle $\theta$ autour de l'axe unitaire $\vec{n}$ est $\exp(\theta\\,\vec{n}\cdot\vec{T})$, où $\vec{n}\cdot\vec{T} = n\_xT\_x + n\_yT\_y + n\_zT\_z$, puisque les petites rotations s'additionnent.

<p>Ce raisonnement donne aussi la dimension des groupes du bestiaire. Une rotation conserve les longueurs&nbsp;: $(1 + \varepsilon X)^{\mathsf T}(1 + \varepsilon X) = 1$ impose $X^{\mathsf T} = -X$ au premier ordre. Une matrice ${3 \times 3}$ antisymétrique a trois coefficients libres, d'où les trois dimensions de $\mathrm{SO}(3)$. Pour une matrice unitaire, la condition devient $X^\dagger = -X$&nbsp;: des nombres imaginaires purs sur la diagonale ($n$ réels) et des nombres complexes au-dessus ($n(n-1)$ réels), soit $n^2$ en tout. Le déterminant, qui vaut $1 + \varepsilon\operatorname{tr} X$ au premier ordre, reste égal à $1$ si la trace est nulle&nbsp;: une condition de plus. $\mathrm{SU}(n)$ est donc de dimension $n^2 - 1$&nbsp;: $3$ pour $\mathrm{SU}(2)$, $8$ pour $\mathrm{SU}(3)$.</p>

En mécanique quantique, une grandeur mesurable est un opérateur hermitien, dont les valeurs propres sont réelles. Un générateur $T\_k$ antisymétrique réel ne l'est pas, mais il suffit de le multiplier par $\mathrm i$. On pose $J\_k = \mathrm{i}\hbar\\,T\_k$, où $\hbar$ donne l'unité, de sorte que la rotation s'écrit $U = \exp(-\mathrm{i}\theta\\,\vec{n}\cdot\vec{J}/\hbar)$. Ces générateurs sont les **composantes du moment cinétique**. On le voit sur une fonction d'onde. Tournons-la d'un petit angle $\theta$ autour de $z$. Sa nouvelle valeur en un point est l'ancienne valeur au point d'où l'on vient, $(x + \theta y, y - \theta x, z)$&nbsp;: $\psi(x + \theta y, y - \theta x, z) \approx \psi - \theta\\,(x\\,\partial\_y - y\\,\partial\_x)\psi = (1 - \mathrm i\theta L\_z/\hbar)\\,\psi$, où $L\_z = -\mathrm i\hbar\\,(x\\,\partial\_y - y\\,\partial\_x)$ est l'opérateur moment cinétique orbital.

Les $X$ ne commutent pas entre eux dès que le groupe n'est pas abélien. Cette non-commutativité est capturée par le **crochet de Lie** (le commutateur) $[X, Y] = XY - YX$.

<div class="bloc bloc-def">
<div class="bloc-titre">Algèbre de Lie</div>

L'algèbre de Lie d'un groupe de Lie est son espace tangent en $e$ muni du crochet $[X, Y] = XY - YX$, qui est bilinéaire, antisymétrique et vérifie l'**identité de Jacobi**&nbsp;: $[X, [Y, Z]] + [Y, [Z, X]] + [Z, [X, Y]] = 0$. Dans une base $(X\_a)$, les **constantes de structure** $f\_{ab}^{\ \ c}$ définies par $[X\_a, X\_b] = f\_{ab}^{\ \ c} X\_c$ la déterminent entièrement.

</div>

Pour les rotations, un calcul direct de produits de matrices donne $[T\_x, T\_y] = T\_z$ et ses permutations circulaires, c'est-à-dire $[T\_i, T\_j] = \varepsilon\_{ijk}\\,T\_k$ (en notation hermitienne, $[J\_i, J\_j] = \mathrm{i}\hbar\\,\varepsilon\_{ijk} J\_k$, la relation fondatrice du moment cinétique). Le crochet a une signification géométrique simple&nbsp;: pour $\varepsilon$ petit,

<p style="text-align:center">$\mathrm{e}^{\varepsilon X}\,\mathrm{e}^{\varepsilon Y}\,\mathrm{e}^{-\varepsilon X}\,\mathrm{e}^{-\varepsilon Y} = \exp\!\big(\varepsilon^2 [X, Y] + O(\varepsilon^3)\big),$</p>

comme le montre un développement à l'ordre deux.

<details class="encadre calcul">
<summary class="encadre-titre">Le développement à l'ordre deux</summary>
<p>Chaque exponentielle s'écrit $1 \pm \varepsilon X + \frac{\varepsilon^2}{2}X^2$. À l'ordre $\varepsilon$, tout s'annule&nbsp;: $X + Y - X - Y = 0$. À l'ordre $\varepsilon^2$, les carrés de $X$ donnent $\frac{1}{2}X^2 + \frac{1}{2}X^2$ (un par exponentielle) et $-X^2$ (en prenant $X$ dans la première et $-X$ dans la troisième), donc $0$. Il en va de même pour $Y$. Restent les produits croisés, en gardant l'ordre des facteurs&nbsp;: $XY$ (première et deuxième), $-XY$ (première et quatrième), $-YX$ (deuxième et troisième), $XY$ (troisième et quatrième). Leur somme est $XY - YX = [X, Y]$.</p>
</details>

**Faire un petit tour avant, un tour de côté, puis les mêmes tours à l'envers ne ramène pas au point de départ&nbsp;: le défaut de fermeture est une rotation d'axe perpendiculaire.** C'est ce que montre la figure suivante, qui compare aussi deux rotations d'angles finis appliquées dans les deux ordres.

<div class="fig">
<div class="fig-titre">Les rotations dans l'espace ne commutent pas</div>
<p class="fig-ctl"><label for="gr-m">Expérience&nbsp;:</label><select id="gr-m" class="sel-seul"><option value="a">Deux rotations, dans les deux ordres</option><option value="b">Le commutateur : R<sub>x</sub>(ε) R<sub>y</sub>(ε) R<sub>x</sub>(−ε) R<sub>y</sub>(−ε)</option></select></p>
<div id="gr-ca">
<div class="ctl-grid2">
<p class="fig-ctl"><label for="gr-a1">Axe de la 1<sup>re</sup> rotation&nbsp;: <select id="gr-x1"><option value="0">x</option><option value="1">y</option><option value="2" selected>z</option></select> angle <span id="gr-v1" class="badge"></span></label><input type="range" id="gr-a1" min="-180" max="180" step="5" value="90"></p>
<p class="fig-ctl"><label for="gr-a2">Axe de la 2<sup>e</sup> rotation&nbsp;: <select id="gr-x2"><option value="0" selected>x</option><option value="1">y</option><option value="2">z</option></select> angle <span id="gr-v2" class="badge"></span></label><input type="range" id="gr-a2" min="-180" max="180" step="5" value="90"></p>
</div>
</div>
<div id="gr-cb" style="display:none">
<p class="fig-ctl"><label for="gr-e">Angle $\varepsilon$&nbsp;: <span id="gr-ev" class="badge"></span></label><input type="range" id="gr-e" min="5" max="90" step="1" value="25"></p>
</div>
<svg id="gr-svg" data-adapt="1" viewBox="0 0 480 300" role="img" aria-label="Orientation d'un cube après une suite de rotations"></svg>
<div class="reserve"><p class="fig-val" id="gr-val"></p><p class="fig-val" aria-hidden="true">Après les quatre rotations, il reste une rotation d'angle <b>000,0°</b> autour de l'axe (0,00 ; −0,00 ; −0,00), proche de l'axe <i>z</i> (exactement <i>z</i> à la limite ε → 0). Pour ε petit, l'angle vaut ε<sup>2</sup>&nbsp;: ici ε<sup>2</sup> = 000,0°. C'est la relation [<i>T</i><sub>x</sub>, <i>T</i><sub>y</sub>] = <i>T</i><sub>z</sub>.</p></div>
</div>
<script>
(function () {
  var sm = document.getElementById('gr-m'), ca = document.getElementById('gr-ca'), cb = document.getElementById('gr-cb'), svg = document.getElementById('gr-svg'), val = document.getElementById('gr-val');
  var x1 = document.getElementById('gr-x1'), x2 = document.getElementById('gr-x2'), a1 = document.getElementById('gr-a1'), a2 = document.getElementById('gr-a2'), se = document.getElementById('gr-e');
  function larg(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function mul(A, B) { var C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], i, j, k; for (i = 0; i < 3; i++) { for (j = 0; j < 3; j++) { for (k = 0; k < 3; k++) { C[i][j] += A[i][k] * B[k][j]; } } } return C; }
  function rot(ax, deg) {
    var t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t);
    if (ax === 0) { return [[1, 0, 0], [0, c, -s], [0, s, c]]; }
    if (ax === 1) { return [[c, 0, s], [0, 1, 0], [-s, 0, c]]; }
    return [[c, -s, 0], [s, c, 0], [0, 0, 1]];
  }
  var ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], VUE = mul(rot(0, -60), rot(2, -30));
  var FC = [['#D1495B', '#F2A7B0'], ['#3C9D5A', '#A5D8B5'], ['#2F6DB5', '#A9C6EA']];
  function cube(M, cx, cy, s) {
    var faces = [], ax, sg;
    for (ax = 0; ax < 3; ax++) {
      for (sg = -1; sg <= 1; sg += 2) {
        var pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (uv) { var v = [0, 0, 0], o = [0, 1, 2].filter(function (q) { return q !== ax; }); v[ax] = sg; v[o[0]] = uv[0]; v[o[1]] = uv[1]; return v; });
        var tp = pts.map(function (v) { var r = [0, 1, 2].map(function (i) { return 0.62 * (M[i][0] * v[0] + M[i][1] * v[1] + M[i][2] * v[2]); }); return [0, 1, 2].map(function (i) { return VUE[i][0] * r[0] + VUE[i][1] * r[1] + VUE[i][2] * r[2]; }); });
        var d = (tp[0][2] + tp[1][2] + tp[2][2] + tp[3][2]) / 4;
        faces.push({ d: d, p: tp, c: FC[ax][sg > 0 ? 0 : 1] });
      }
    }
    faces.sort(function (a, b) { return a.d - b.d; });
    return faces.map(function (f) { return '<polygon points="' + f.p.map(function (q) { return (cx + s * q[0]).toFixed(1) + ',' + (cy - s * q[1]).toFixed(1); }).join(' ') + '" fill="' + f.c + '" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>'; }).join('');
  }
  function aa(M) {
    var c = Math.max(-1, Math.min(1, (M[0][0] + M[1][1] + M[2][2] - 1) / 2)), an = Math.acos(c), s = Math.sin(an), ax = [M[2][1] - M[1][2], M[0][2] - M[2][0], M[1][0] - M[0][1]];
    if (s > 1e-6) { ax = ax.map(function (x) { return x / (2 * s); }); } else { ax = [0, 0, 0]; }
    return { ang: an * 180 / Math.PI, ax: ax };
  }
  function fl(x1_, x2_, y, txt) { return '<line x1="' + x1_ + '" y1="' + y + '" x2="' + x2_ + '" y2="' + y + '" stroke="#64748B" stroke-width="1.5" marker-end="url(#gr-pt)"/><text x="' + ((x1_ + x2_) / 2) + '" y="' + (y - 6) + '" text-anchor="middle" font-size="11.5" fill="#334155" font-family="Georgia,serif" font-style="italic">' + txt + '</text>'; }
  function lib(ax) { return ['x', 'y', 'z'][ax]; }
  function nb(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function maj() {
    var mode = sm.value, W = larg(svg), h = '<defs><marker id="gr-pt" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#64748B"/></marker></defs>', i;
    ca.style.display = mode === 'a' ? 'block' : 'none'; cb.style.display = mode === 'b' ? 'block' : 'none';
    document.getElementById('gr-v1').textContent = a1.value + '°'; document.getElementById('gr-v2').textContent = a2.value + '°'; document.getElementById('gr-ev').textContent = se.value + '°';
    if (mode === 'a') {
      var R1 = rot(+x1.value, +a1.value), R2 = rot(+x2.value, +a2.value), cw = W / 3, s = Math.max(22, Math.min(60, cw * (W < 520 ? 0.27 : 0.36))), H = Math.round(2 * (s * 2.7) + 34);
      var rows = [[R1, R2, 'R₁', 'R₂'], [R2, R1, 'R₂', 'R₁']], fin = [];
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      rows.forEach(function (r, q) {
        var y = s * 1.15 + 6 + q * (H / 2), M1 = mul(r[0], ID), M2 = mul(r[1], M1);
        fin.push(M2);
        h += cube(ID, cw * 0.5, y, s) + cube(M1, cw * 1.5, y, s) + cube(M2, cw * 2.5, y, s);
        h += fl(cw * 0.5 + s * 1.1, cw * 1.5 - s * 1.1, y, r[2]) + fl(cw * 1.5 + s * 1.1, cw * 2.5 - s * 1.1, y, r[3]);
        h += '<text x="' + (cw * 2.5) + '" y="' + (y + s * 1.2 + 4) + '" text-anchor="middle" font-size="11.5" fill="#475569">' + (q === 0 ? 'R₂ ∘ R₁' : 'R₁ ∘ R₂') + '</text>';
      });
      h += '<line x1="12" y1="' + (H / 2) + '" x2="' + (W - 12) + '" y2="' + (H / 2) + '" stroke="#E2E8F0"/>';
      svg.innerHTML = h;
      var dm = mul([[fin[0][0][0], fin[0][1][0], fin[0][2][0]], [fin[0][0][1], fin[0][1][1], fin[0][2][1]], [fin[0][0][2], fin[0][1][2], fin[0][2][2]]], fin[1]), d = aa(dm).ang;
      val.innerHTML = d < 0.5 ? 'Les deux ordres donnent la <b>même orientation</b>&nbsp;: ces rotations commutent (même axe, ou angles particuliers).' : 'Les deux orientations finales diffèrent d\'une rotation de <b style="color:#970E53">' + nb(d, 0) + '°</b>&nbsp;: <i>R</i><sub>2</sub><i>R</i><sub>1</sub> ≠ <i>R</i><sub>1</sub><i>R</i><sub>2</sub>.';
    } else {
      var e = +se.value, seq = [rot(0, e), rot(1, e), rot(0, -e), rot(1, -e)], lab = ['Rx(ε)', 'Ry(ε)', 'Rx(−ε)', 'Ry(−ε)'], cw2 = W / 5, s2 = Math.max(20, Math.min(56, cw2 * 0.32)), M = ID, y2 = s2 * 1.2 + 8, Ms = [ID];
      for (i = 0; i < 4; i++) { M = mul(seq[i], M); Ms.push(M); }
      if (W >= 520) {
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.round(s2 * 2.8 + 26));
        for (i = 0; i < 5; i++) { h += cube(Ms[i], cw2 * (i + 0.5), y2, s2); if (i < 4) { h += fl(cw2 * (i + 0.5) + s2 * 1.05, cw2 * (i + 1.5) - s2 * 1.05, y2, lab[i]); } }
        h += '<text x="' + (cw2 * 4.5) + '" y="' + (y2 + s2 * 1.3 + 12) + '" text-anchor="middle" font-size="11.5" fill="#970E53">arrivée ≠ départ</text>';
      } else {
        var cwn = W / 3, sn = Math.max(22, Math.min(60, cwn * 0.27)), Hn = Math.round(2 * (sn * 2.7) + 34), rowsb = [[0, 1, 2], [2, 3, 4]];
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Hn);
        rowsb.forEach(function (rw, q) {
          var yq = sn * 1.15 + 6 + q * (Hn / 2);
          rw.forEach(function (ix, c) {
            h += cube(Ms[ix], cwn * (c + 0.5), yq, sn);
            if (c < 2) { h += fl(cwn * (c + 0.5) + sn * 1.1, cwn * (c + 1.5) - sn * 1.1, yq, lab[rw[0] + c]); }
          });
        });
        h += '<line x1="12" y1="' + (Hn / 2) + '" x2="' + (W - 12) + '" y2="' + (Hn / 2) + '" stroke="#E2E8F0"/>';
        h += '<text x="' + (cwn * 2.5) + '" y="' + (sn * 1.15 + 6 + Hn / 2 + sn * 1.2 + 4) + '" text-anchor="middle" font-size="11.5" fill="#970E53">arrivée ≠ départ</text>';
      }
      svg.innerHTML = h;
      var r = aa(M), eps2 = e * Math.PI / 180, a2d = eps2 * eps2 * 180 / Math.PI;
      val.innerHTML = 'Après les quatre rotations, il reste une rotation d\'angle <b style="color:#970E53">' + nb(r.ang, 1) + '°</b> autour de l\'axe (' + r.ax.map(function (x) { return nb(Math.abs(x) < 0.005 ? 0 : x, 2); }).join(' ; ') + '), proche de l\'axe <i>z</i> (exactement <i>z</i> à la limite ε → 0). Pour ε petit, l\'angle vaut ε<sup>2</sup>&nbsp;: ici ε<sup>2</sup> = ' + nb(a2d, 1) + '°. C\'est la relation [<i>T</i><sub>x</sub>, <i>T</i><sub>y</sub>] = <i>T</i><sub>z</sub>.';
    }
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  [sm, x1, x2, a1, a2, se].forEach(function (e) { e.addEventListener('input', maj); e.addEventListener('change', maj); });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  maj();
})();
</script>

Un groupe de Lie **connexe** (d'un seul tenant) est entièrement déterminé, au voisinage de l'identité, par son algèbre de Lie. Un groupe, c'est une règle de composition, et celle-ci se lit dans les crochets&nbsp;:

<p style="text-align:center">$\mathrm e^{X}\,\mathrm e^{Y} = \exp\!\big(X + Y + \tfrac{1}{2}[X, Y] + \cdots\big),$</p>

où les termes suivants ne contiennent que des crochets de crochets (formule de Baker-Campbell-Hausdorff, que nous admettrons). Les constantes de structure suffisent donc pour composer deux éléments proches de l'identité, et les autres s'obtiennent en enchaînant ceux-là.

L'algèbre ignore en revanche la forme d'ensemble du groupe. La droite $\mathbb{R}$ (les translations) et le cercle $\mathrm{U}(1)$ ont la même algèbre, une simple droite&nbsp;: vus de près, rien ne les distingue, mais sur le cercle on finit par revenir au départ. Les rotations de l'espace réservent une surprise du même genre.

### Rotations, spineurs et SU(2)

Les algèbres de $\mathrm{SO}(3)$ et de $\mathrm{SU}(2)$ sont les mêmes (mêmes constantes de structure, comme le montrent plus bas les matrices de Pauli), alors que les groupes diffèrent. Le lien se construit ainsi. À un vecteur $\vec x = (x, y, z)$, on associe la matrice hermitienne de trace nulle $X = \begin{pmatrix} z & x - \mathrm iy \\\\ x + \mathrm iy & -z\end{pmatrix}$, de déterminant $-|\vec x|^2$. Pour $U \in \mathrm{SU}(2)$, la matrice $UXU^{-1}$ est encore hermitienne, de trace nulle et de même déterminant. Elle correspond donc à un vecteur de même longueur, et l'application linéaire qui envoie $\vec x$ sur ce vecteur est une rotation ou une symétrie miroir. Or $\mathrm{SU}(2)$ est une sphère, donc d'un seul tenant&nbsp;: on peut glisser continûment de $1$ jusqu'à $U$. En chemin, le déterminant de l'application, qui vaut $1$ ou $-1$, ne peut pas sauter, et il vaut $1$ au départ. **C'est toujours une rotation.**

Quelle rotation pour quelle matrice&nbsp;? Écrivons $X = x\\,\sigma\_x + y\\,\sigma\_y + z\\,\sigma\_z$, avec les trois matrices de Pauli

$$\begin{gathered}\sigma\_x = \begin{pmatrix} 0 & 1 \\\\ 1 & 0 \end{pmatrix}, \quad \sigma\_y = \begin{pmatrix} 0 & -\mathrm{i} \\\\ \mathrm{i} & 0 \end{pmatrix},\\\\ \sigma\_z = \begin{pmatrix} 1 & 0 \\\\ 0 & -1 \end{pmatrix},\end{gathered}$$

Prenons $U = \exp(-\mathrm{i}\theta\\,\sigma\_z/2) = \begin{pmatrix} \mathrm e^{-\mathrm i\theta/2} & 0 \\\\ 0 & \mathrm e^{\mathrm i\theta/2} \end{pmatrix}$ et calculons $UXU^{-1}$. Le coefficient $z$ ne change pas, et $x + \mathrm iy$ est multiplié par $\mathrm e^{\mathrm i\theta/2}$ à gauche, puis encore par $\mathrm e^{\mathrm i\theta/2}$ à droite, soit $\mathrm e^{\mathrm i\theta}$ en tout. C'est la rotation d'angle $\theta$ autour de l'axe $z$. **Voilà d'où vient le demi-angle&nbsp;: $U$ agit deux fois, une fois de chaque côté.** Aucun axe n'étant privilégié, $\exp(-\mathrm{i}\theta\\,\vec{n}\cdot\vec{\sigma}/2)$ donne de même la rotation d'angle $\theta$ autour de $\vec n$, et toutes les rotations sont atteintes. Au passage, on vérifie que les générateurs $J\_k = \sigma\_k/2$ obéissent aux relations du moment cinétique.

Combien de matrices donnent la même rotation&nbsp;? Au moins deux, car les signes se compensent dans $UXU^{-1}$&nbsp;: $U$ et $-U$ ont le même effet. Et pas davantage. Si $U$ et $V$ donnent la même rotation, alors $V^{-1}U$ laisse tous les $X$ inchangés, donc commute avec les trois matrices de Pauli. Seuls les multiples de l'identité le font, et la condition de déterminant $1$ ne laisse que $1$ et $-1$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Double recouvrement</div>

Chaque rotation de l'espace correspond à exactement deux matrices de $\mathrm{SU}(2)$, opposées l'une de l'autre&nbsp;:

<p>$$\mathrm{SO}(3) \simeq \mathrm{SU}(2)/\{1, -1\}.$$</p>

On dit que $\mathrm{SU}(2)$ est le **double recouvrement**, ou revêtement double, de $\mathrm{SO}(3)$.

</div>

Une rotation d'angle $2\pi$ correspond à $\exp(-\mathrm{i}\pi\\,\vec{n}\cdot\vec{\sigma}) = -1$&nbsp;: **pour un objet décrit par la représentation à deux dimensions de $\mathrm{SU}(2)$ (un spineur), un tour complet change le signe, et il faut deux tours pour revenir à l'état initial**. La mécanique quantique tolère ce signe, car un état n'y est défini qu'à une phase près. C'est le comportement de l'électron, et il a été mesuré (voir l'encadré plus bas).

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:320px"><svg viewBox="0 0 320 170" role="img" aria-label="Chaque rotation correspond à deux matrices de SU(2)"><defs><marker id="g8m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><circle cx="80" cy="90" r="56" fill="#F4F8FC" stroke="#0B4F7C" stroke-width="2"/><line x1="122.9" y1="54" x2="37.1" y2="126" stroke="#970E53" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="122.9" cy="54" r="5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="37.1" cy="126" r="5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><line x1="155" y1="90" x2="215" y2="90" stroke="#64748B" stroke-width="1.6" marker-end="url(#g8m)"/><circle cx="270" cy="90" r="30" fill="#F4F8FC" stroke="#0B4F7C" stroke-width="2"/><circle cx="270" cy="90" r="5" fill="#970E53" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l s" style="left:40.91%;top:27.06%;color:#970E53">$U$</span><span class="sch-l e" style="left:9.09%;top:78.82%;color:#970E53">$-U$</span><span class="sch-l" style="left:25.00%;top:11.76%;color:#1E293B">$\mathrm{SU}(2)$ : sphère $S^3$</span><span class="sch-l" style="left:57.81%;top:43.53%;color:#64748B">deux</span><span class="sch-l" style="left:57.81%;top:63.53%;color:#64748B">pour un</span><span class="sch-l s" style="left:87.50%;top:47.06%;color:#970E53">$R$</span><span class="sch-l" style="left:84.38%;top:11.76%;color:#1E293B">$\mathrm{SO}(3)$</span></div></div><p class="schema-cap">Une rotation de $\mathrm{SO}(3)$ correspond à deux éléments opposés $U$ et $-U$ de $\mathrm{SU}(2)$, les deux extrémités d'un diamètre de la sphère $S^3$.</p></div>

<div class="schema"><p style="text-align:center;margin:.2em 0"><span style="color:#0B4F7C;white-space:nowrap">━ vecteur : $\cos\theta$</span> &nbsp; <span style="color:#970E53;white-space:nowrap">━ spineur : $\cos\frac{\theta}{2}$</span></p><div class="sch-wrap"><div class="sch-fig" style="--w:420px"><svg viewBox="0 0 420 200" role="img" aria-label="Un vecteur revient après un tour, un spineur après deux"><line x1="36" y1="100" x2="408" y2="100" stroke="#94A3B8" stroke-width="1.4"/><line x1="36" y1="95" x2="36" y2="105" stroke="#94A3B8" stroke-width="1.4"/><line x1="218" y1="95" x2="218" y2="105" stroke="#94A3B8" stroke-width="1.4"/><line x1="400" y1="95" x2="400" y2="105" stroke="#94A3B8" stroke-width="1.4"/><line x1="218" y1="14" x2="218" y2="186" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/><polyline points="36,38 38.3,38.2 40.5,38.8 42.8,39.7 45.1,41 47.4,42.7 49.6,44.8 51.9,47.1 54.2,49.8 56.5,52.9 58.8,56.2 61,59.7 63.3,63.6 65.6,67.6 67.8,71.9 70.1,76.3 72.4,80.8 74.7,85.5 76.9,90.3 79.2,95.1 81.5,100 83.8,104.9 86,109.7 88.3,114.5 90.6,119.2 92.9,123.7 95.2,128.1 97.4,132.4 99.7,136.4 102,140.3 104.2,143.8 106.5,147.1 108.8,150.2 111.1,152.9 113.3,155.2 115.6,157.3 117.9,159 120.2,160.3 122.5,161.2 124.7,161.8 127,162 129.3,161.8 131.6,161.2 133.8,160.3 136.1,159 138.4,157.3 140.7,155.2 142.9,152.9 145.2,150.2 147.5,147.1 149.8,143.8 152,140.3 154.3,136.4 156.6,132.4 158.9,128.1 161.1,123.7 163.4,119.2 165.7,114.5 168,109.7 170.2,104.9 172.5,100 174.8,95.1 177.1,90.3 179.3,85.5 181.6,80.8 183.9,76.3 186.2,71.9 188.4,67.6 190.7,63.6 193,59.7 195.2,56.2 197.5,52.9 199.8,49.8 202.1,47.1 204.3,44.8 206.6,42.7 208.9,41 211.2,39.7 213.4,38.8 215.7,38.2 218,38 220.3,38.2 222.5,38.8 224.8,39.7 227.1,41 229.4,42.7 231.7,44.8 233.9,47.1 236.2,49.8 238.5,52.9 240.8,56.2 243,59.7 245.3,63.6 247.6,67.6 249.9,71.9 252.1,76.3 254.4,80.8 256.7,85.5 258.9,90.3 261.2,95.1 263.5,100 265.8,104.9 268,109.7 270.3,114.5 272.6,119.2 274.9,123.7 277.1,128.1 279.4,132.4 281.7,136.4 284,140.3 286.2,143.8 288.5,147.1 290.8,150.2 293.1,152.9 295.3,155.2 297.6,157.3 299.9,159 302.2,160.3 304.4,161.2 306.7,161.8 309,162 311.3,161.8 313.6,161.2 315.8,160.3 318.1,159 320.4,157.3 322.7,155.2 324.9,152.9 327.2,150.2 329.5,147.1 331.8,143.8 334,140.3 336.3,136.4 338.6,132.4 340.8,128.1 343.1,123.7 345.4,119.2 347.7,114.5 350,109.7 352.2,104.9 354.5,100 356.8,95.1 359.1,90.3 361.3,85.5 363.6,80.8 365.9,76.3 368.1,71.9 370.4,67.6 372.7,63.6 375,59.7 377.2,56.2 379.5,52.9 381.8,49.8 384.1,47.1 386.3,44.8 388.6,42.7 390.9,41 393.2,39.7 395.4,38.8 397.7,38.2 400,38" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><polyline points="36,38 38.3,38 40.5,38.2 42.8,38.4 45.1,38.8 47.4,39.2 49.6,39.7 51.9,40.3 54.2,41 56.5,41.8 58.8,42.7 61,43.7 63.3,44.8 65.6,45.9 67.8,47.1 70.1,48.4 72.4,49.8 74.7,51.3 76.9,52.9 79.2,54.5 81.5,56.2 83.8,57.9 86,59.7 88.3,61.6 90.6,63.6 92.9,65.6 95.2,67.6 97.4,69.7 99.7,71.9 102,74 104.2,76.3 106.5,78.5 108.8,80.8 111.1,83.2 113.3,85.5 115.6,87.9 117.9,90.3 120.2,92.7 122.5,95.1 124.7,97.6 127,100 129.3,102.4 131.6,104.9 133.8,107.3 136.1,109.7 138.4,112.1 140.7,114.5 142.9,116.8 145.2,119.2 147.5,121.5 149.8,123.7 152,126 154.3,128.1 156.6,130.3 158.9,132.4 161.1,134.4 163.4,136.4 165.7,138.4 168,140.3 170.2,142.1 172.5,143.8 174.8,145.5 177.1,147.1 179.3,148.7 181.6,150.2 183.9,151.6 186.2,152.9 188.4,154.1 190.7,155.2 193,156.3 195.2,157.3 197.5,158.2 199.8,159 202.1,159.7 204.3,160.3 206.6,160.8 208.9,161.2 211.2,161.6 213.4,161.8 215.7,162 218,162 220.3,162 222.5,161.8 224.8,161.6 227.1,161.2 229.4,160.8 231.7,160.3 233.9,159.7 236.2,159 238.5,158.2 240.8,157.3 243,156.3 245.3,155.2 247.6,154.1 249.9,152.9 252.1,151.6 254.4,150.2 256.7,148.7 258.9,147.1 261.2,145.5 263.5,143.8 265.8,142.1 268,140.3 270.3,138.4 272.6,136.4 274.9,134.4 277.1,132.4 279.4,130.3 281.7,128.1 284,126 286.2,123.7 288.5,121.5 290.8,119.2 293.1,116.8 295.3,114.5 297.6,112.1 299.9,109.7 302.2,107.3 304.4,104.9 306.7,102.4 309,100 311.3,97.6 313.6,95.1 315.8,92.7 318.1,90.3 320.4,87.9 322.7,85.5 324.9,83.2 327.2,80.8 329.5,78.5 331.8,76.3 334,74 336.3,71.9 338.6,69.7 340.8,67.6 343.1,65.6 345.4,63.6 347.7,61.6 350,59.7 352.2,57.9 354.5,56.2 356.8,54.5 359.1,52.9 361.3,51.3 363.6,49.8 365.9,48.4 368.1,47.1 370.4,45.9 372.7,44.8 375,43.7 377.2,42.7 379.5,41.8 381.8,41 384.1,40.3 386.3,39.7 388.6,39.2 390.9,38.8 393.2,38.4 395.4,38.2 397.7,38 400,38" fill="none" stroke="#970E53" stroke-width="2.4"/><circle cx="218" cy="38" r="5" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><circle cx="218" cy="162" r="5" fill="#970E53" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:8.57%;top:59.00%;color:#64748B">$0$</span><span class="sch-l" style="left:51.90%;top:59.00%;color:#64748B">$2\pi$</span><span class="sch-l" style="left:95.24%;top:59.00%;color:#64748B">$4\pi$</span><span class="sch-l s" style="left:96.19%;top:43.00%;color:#64748B">$\theta$</span><span class="sch-l s" style="left:54.29%;top:16.00%;color:#0B4F7C">$+1$</span><span class="sch-l s" style="left:54.29%;top:86.00%;color:#970E53">$-1$</span></div></div><p class="schema-cap">Quand l'angle de rotation $\theta$ augmente, une composante de vecteur ($\cos\theta$) revient à sa valeur après $2\pi$, alors que celle d'un spineur ($\cos\frac{\theta}{2}$) change de signe et ne revient qu'après $4\pi$.</p></div>

### Pourquoi un tour ne se défait pas, et deux tours si

Le double recouvrement répond à une question de pure géométrie. Tournons un objet peu à peu, d'un tour complet&nbsp;: la rotation part de l'identité et y revient, elle décrit une boucle dans $\mathrm{SO}(3)$. Peut-on déformer cette boucle petit à petit, sans la couper, jusqu'à ne plus bouger du tout&nbsp;?

Suivons le même mouvement sur la sphère $\mathrm{SU}(2)$. À chaque instant, deux matrices opposées sont possibles. Mais si l'on part de $1$ et que l'on avance continûment, il n'y a plus de choix&nbsp;: on ne peut pas sauter d'un point à son opposé. Pour des rotations autour d'un axe $\vec n$, ce chemin est $U = \cos\frac{\theta}{2} - \mathrm i\\,\vec n\cdot\vec\sigma\\,\sin\frac{\theta}{2}$, un grand cercle parcouru à demi-vitesse.

- **Après un tour**, on n'est qu'au point opposé, $-1$. Déformons la boucle&nbsp;: le chemin sur la sphère se déforme aussi, mais son arrivée doit rester l'une des deux matrices de l'identité, $1$ ou $-1$. Elle ne peut pas sauter de l'une à l'autre, donc elle reste en $-1$. Un chemin qui joint deux pôles ne se réduit jamais à un point.
- **Après deux tours**, on est revenu en $1$. Le chemin est une vraie boucle, et sur une sphère toute boucle se rétrécit, comme un élastique qui glisse sur un ballon.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:440px"><svg viewBox="0 0 440 236" role="img" aria-label="Sur la sphère SU(2), un tour devient un chemin entre deux points opposés, deux tours deviennent une boucle qui se rétrécit"><circle cx="110" cy="125" r="80" fill="#F4F8FC" stroke="#0B4F7C" stroke-width="2"/><path d="M30 125 A80 22 0 0 0 190 125" fill="none" stroke="#94A3B8" stroke-width="1.3"/><path d="M30 125 A80 22 0 0 1 190 125" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="4 4"/><path d="M110 45C40 65 60 185 110 205" fill="none" stroke="#970E53" stroke-width="1.8" stroke-opacity=".5" stroke-dasharray="6 5"/><path d="M110 45C125 95 95 150 110 205" fill="none" stroke="#970E53" stroke-width="1.8" stroke-opacity=".5" stroke-dasharray="6 5"/><path d="M110 45C172 70 172 180 110 205" fill="none" stroke="#970E53" stroke-width="3"/><circle cx="110" cy="45" r="5.5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="110" cy="205" r="5.5" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="330" cy="125" r="80" fill="#F4F8FC" stroke="#0B4F7C" stroke-width="2"/><path d="M250 125 A80 22 0 0 0 410 125" fill="none" stroke="#94A3B8" stroke-width="1.3"/><path d="M250 125 A80 22 0 0 1 410 125" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="4 4"/><path d="M330 45C258 64 258 189 330 205C402 189 402 64 330 45Z" fill="none" stroke="#006C65" stroke-width="3" stroke-opacity="1"/><path d="M330 45C278 58 278 146 330 157C382 146 382 58 330 45Z" fill="none" stroke="#006C65" stroke-width="2" stroke-opacity="0.6"/><path d="M330 45C294 53 294 108 330 115C366 108 366 53 330 45Z" fill="none" stroke="#006C65" stroke-width="2" stroke-opacity="0.45"/><path d="M330 45C310 49 310 76 330 79C350 76 350 49 330 45Z" fill="none" stroke="#006C65" stroke-width="2" stroke-opacity="0.35"/><circle cx="330" cy="45" r="5.5" fill="#006C65" stroke="#fff" stroke-width="1.5"/><circle cx="330" cy="205" r="5.5" fill="#006C65" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l" style="left:25.00%;top:5.08%;color:#970E53">un tour</span><span class="sch-l" style="left:75.00%;top:5.08%;color:#006C65">deux tours</span><span class="sch-l s" style="left:27.27%;top:13.98%;color:#970E53">$1$</span><span class="sch-l s" style="left:27.27%;top:93.64%;color:#970E53">$-1$</span><span class="sch-l s" style="left:77.27%;top:13.98%;color:#006C65">$1$</span><span class="sch-l s" style="left:77.27%;top:93.64%;color:#006C65">$-1$</span></div></div><p class="schema-cap" style="text-wrap:balance">La sphère $\mathrm{SU}(2)$, dessinée avec une dimension de moins. À&nbsp;gauche, un tour&nbsp;: on peut déformer le chemin (en tirets), mais il va toujours d'un pôle à l'autre. À&nbsp;droite, deux tours&nbsp;: la boucle se referme, et rien ne l'empêche de rétrécir jusqu'à un&nbsp;point.</p></div>

Un espace où toute boucle peut se réduire à un point est dit **simplement connexe**. La sphère $\mathrm{SU}(2)$ l'est, $\mathrm{SO}(3)$ ne l'est pas. On appelle $\mathrm{SU}(2)$ le **revêtement universel** de $\mathrm{SO}(3)$&nbsp;: on ne peut pas le dérouler davantage.

On peut aussi voir $\mathrm{SO}(3)$ directement. Pour chaque rotation, gardons celle des deux matrices qui est dans l'hémisphère de $1$. Cet hémisphère, aplati, est une boule pleine&nbsp;: la direction donne l'axe et la distance au centre donne l'angle, de $0$ à $\pi$. Seul le bord pose problème, car pour un demi-tour les deux matrices y sont, face à face. Il faut donc considérer que **deux points opposés du bord n'en font qu'un**. C'est avec cette boule que la [partie&nbsp;5 des notes de théorie quantique des champs](../../../physique/tqc/gifted_amateur/tqc5/#combinaisons-de-transformations-discrètes-et-continues) raconte la même histoire, dessins et vidéo à l'appui.

<details class="encadre">
<summary class="encadre-titre">Le tour de 360° qui ne ramène pas à l'identité</summary>
<p>Une expérience de salon illustre l'asymétrie entre $\mathrm{SO}(3)$ et $\mathrm{SU}(2)$&nbsp;: la ceinture de Dirac, ou le tour de l'assiette. Si l'on tient un verre d'eau dans la paume et qu'on le fait tourner de $720^\circ$ sans le lâcher, en gardant le coude libre, le bras se retrouve dans sa position initiale, alors qu'après $360^\circ$ il est vrillé. De l'épaule, immobile, à la main, qui a tourné, le bras dessine le chemin suivi dans $\mathrm{SO}(3)$&nbsp;: deux tours se défont, un seul non.</p>
<p>Le signe $-1$ d'une rotation de $2\pi$ sur un spin $1/2$ a été mesuré en 1975 par deux équipes indépendantes (Helmut Rauch et collaborateurs à Vienne, Samuel Werner et collaborateurs aux États-Unis) à l'aide d'interféromètres à neutrons&nbsp;: en faisant tourner le spin des neutrons dans un seul des deux bras de l'interféromètre, la figure d'interférence se répète avec une période de $4\pi$, non de $2\pi$.</p>
</details>

### Les représentations de SU(2) et le moment cinétique

La théorie des représentations des groupes de Lie compacts ressemble beaucoup à celle des groupes finis, parce que l'outil principal survit&nbsp;: un groupe compact a un volume fini, et l'on peut encore faire la moyenne sur le groupe, avec une intégrale au lieu d'une somme. Les représentations unitaires se décomposent donc en irréductibles, qui sont de dimension finie (nous l'admettrons). Pour $\mathrm{SU}(2)$, la liste est explicite.

<div class="bloc bloc-theo">
<div class="bloc-titre">Représentations irréductibles de SU(2)</div>

Pour chaque $j \in \\{0, \tfrac{1}{2}, 1, \tfrac{3}{2}, 2, \dots\\}$, il existe une unique représentation irréductible de $\mathrm{SU}(2)$ de dimension $2j + 1$, et il n'y en a pas d'autre. Une base $\\{|j, m\rangle\\}$ est formée des états propres de $J\_z$ de valeurs propres $m = -j, -j+1, \dots, j$, et de $\vec{J}^{\\,2}$ de valeur propre $j(j+1)$ (en unités de $\hbar$). Les représentations de $\mathrm{SO}(3)$ sont celles pour lesquelles $j$ est entier.

</div>

<p>Tout tient dans les relations $[J_i, J_j] = \mathrm i\hbar\,\varepsilon_{ijk}J_k$. Prenons $\hbar = 1$ et formons $J_\pm = J_x \pm \mathrm iJ_y$. Comme $[J_z, J_x] = \mathrm iJ_y$ et $[J_z, J_y] = -\mathrm iJ_x$, on obtient $[J_z, J_\pm] = \pm J_\pm$. Si $|m\rangle$ est un état propre de $J_z$ de valeur propre $m$, alors</p>

<p style="text-align:center">$J_z\,J_+|m\rangle = J_+\,(J_z + 1)|m\rangle = (m + 1)\,J_+|m\rangle.$</p>

<p>$J_+$ fait donc monter $m$ d'une unité, et $J_-$ le fait descendre, comme sur les barreaux d'une échelle. L'espace étant de dimension finie, l'échelle s'arrête en haut, en un barreau que l'on appelle $j$&nbsp;: $J_+|j\rangle = 0$.</p>

<p>Regardons maintenant $\vec J^{\,2}$. Il commute avec les trois générateurs, et le lemme de Schur en fait un simple nombre. On le lit en haut de l'échelle&nbsp;: $\vec J^{\,2} = J_-J_+ + J_z^2 + J_z$, d'où $j^2 + j = j(j+1)$. Du coup, descendre d'un barreau puis remonter ramène au même état, à un facteur près. L'échelle issue de $|j\rangle$ se suffit à elle-même, et une irréductible n'en contient pas d'autre.</p>

<p>Où s'arrête-t-elle en bas&nbsp;? En $-j$, car aucun sens de l'axe $z$ n'est privilégié&nbsp;: un demi-tour autour de $x$ le renverse et change chaque $m$ en $-m$. On passe de $-j$ à $j$ par pas de $1$, donc <b>$2j$ est un entier</b>, et il y a $2j + 1$ barreaux. Voilà les demi-entiers, sans autre hypothèse que la façon dont les petites rotations se composent.</p>

<p>Enfin, une rotation de $2\pi$ autour de $z$ multiplie $|j, m\rangle$ par $\mathrm e^{-2\mathrm i\pi m} = (-1)^{2j}$&nbsp;: elle est l'identité, comme l'exige $\mathrm{SO}(3)$, seulement si $j$ est entier.</p>

<p>Un multiplet de moment cinétique $j$ compte $2j + 1$ états, repérés par la valeur $m$ de $J_z$, qui va de $-j$ à $j$ par pas de $1$.</p>

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:400px"><svg viewBox="0 0 400 190" role="img" aria-label="Les états des multiplets j = 0, 1/2, 1, 3/2, repérés par m"><line x1="150" y1="14" x2="150" y2="146" stroke="#E2E8F0" stroke-width="1"/><line x1="190" y1="14" x2="190" y2="146" stroke="#E2E8F0" stroke-width="1"/><line x1="230" y1="14" x2="230" y2="146" stroke="#E2E8F0" stroke-width="1"/><line x1="270" y1="14" x2="270" y2="146" stroke="#E2E8F0" stroke-width="1"/><line x1="310" y1="14" x2="310" y2="146" stroke="#E2E8F0" stroke-width="1"/><line x1="350" y1="14" x2="350" y2="146" stroke="#E2E8F0" stroke-width="1"/><line x1="390" y1="14" x2="390" y2="146" stroke="#E2E8F0" stroke-width="1"/><circle cx="270" cy="30" r="8" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><circle cx="230" cy="64" r="8" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="310" cy="64" r="8" fill="#B8680A" stroke="#fff" stroke-width="1.5"/><circle cx="190" cy="98" r="8" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="270" cy="98" r="8" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="350" cy="98" r="8" fill="#970E53" stroke="#fff" stroke-width="1.5"/><circle cx="150" cy="132" r="8" fill="#006C65" stroke="#fff" stroke-width="1.5"/><circle cx="230" cy="132" r="8" fill="#006C65" stroke="#fff" stroke-width="1.5"/><circle cx="310" cy="132" r="8" fill="#006C65" stroke="#fff" stroke-width="1.5"/><circle cx="390" cy="132" r="8" fill="#006C65" stroke="#fff" stroke-width="1.5"/></svg><span class="sch-l s" style="left:2.00%;top:15.79%;color:#1E293B">$j = 0$</span><span class="sch-l s" style="left:2.00%;top:33.68%;color:#1E293B">$j = \frac{1}{2}$</span><span class="sch-l s" style="left:2.00%;top:51.58%;color:#1E293B">$j = 1$</span><span class="sch-l s" style="left:2.00%;top:69.47%;color:#1E293B">$j = \frac{3}{2}$</span><span class="sch-l" style="left:37.50%;top:84.21%;color:#64748B;font-size:.85em">$-\frac{3}{2}$</span><span class="sch-l" style="left:47.50%;top:84.21%;color:#64748B;font-size:.85em">$-1$</span><span class="sch-l" style="left:57.50%;top:84.21%;color:#64748B;font-size:.85em">$-\frac{1}{2}$</span><span class="sch-l" style="left:67.50%;top:84.21%;color:#64748B;font-size:.85em">$0$</span><span class="sch-l" style="left:77.50%;top:84.21%;color:#64748B;font-size:.85em">$\frac{1}{2}$</span><span class="sch-l" style="left:87.50%;top:84.21%;color:#64748B;font-size:.85em">$1$</span><span class="sch-l" style="left:97.50%;top:84.21%;color:#64748B;font-size:.85em">$\frac{3}{2}$</span><span class="sch-l e" style="left:98.50%;top:96.84%;color:#64748B">$m$</span></div></div><p class="schema-cap">Les états des multiplets $j = 0$, $\frac{1}{2}$, $1$ et $\frac{3}{2}$, placés selon leur valeur de $m$.</p></div>

Les $j$ entiers décrivent le moment cinétique orbital, car une fonction de la position reprend sa valeur après un tour complet (les harmoniques sphériques $Y\_\ell^m$ forment la représentation $\ell$). Les $j$ demi-entiers sont réservés aux spins des fermions. Le lemme de Schur s'applique&nbsp;: **un système invariant par rotation a des niveaux d'énergie $(2j+1)$ fois dégénérés**. Dans l'atome d'hydrogène, un niveau de moment cinétique $\ell$ est $(2\ell+1)$ fois dégénéré, et un champ magnétique, qui brise l'invariance par rotation, lève cette dégénérescence (effet Zeeman).

<details class="encadre">
<summary class="encadre-titre">L'atome d'hydrogène, une symétrie cachée</summary>
<p>Dans l'atome d'hydrogène, les niveaux d'énergie ne dépendent que du nombre quantique principal $n$, et sont dégénérés $n^2$ fois (sans compter le spin)&nbsp;: pour $n = 1, 2, 3, \dots$, ce sont $1, 4, 9, \dots$ états. L'invariance par rotation n'explique que la dégénérescence $2\ell + 1$ à $\ell$ fixé, et il y a $n$ valeurs de $\ell$ pour un $n$ donné, avec $\sum_{\ell=0}^{n-1}(2\ell+1) = n^2$. Que l'énergie ne dépende pas de $\ell$ est une dégénérescence «&nbsp;accidentelle&nbsp;».</p>
<p>En 1926, Wolfgang Pauli montre qu'elle n'a rien d'accidentel&nbsp;: le potentiel de Coulomb $1/r$ possède une symétrie supplémentaire. En mécanique classique, elle se voit&nbsp;: l'orbite de Kepler est une ellipse fermée, dont le grand axe ne tourne pas. Un vecteur fixe, dit de Runge-Lenz, pointe donc toujours vers le périhélie. Trois composantes conservées de plus, ce sont trois générateurs de plus, et le groupe de symétrie complet est $\mathrm{SO}(4)$, de dimension $6$ (trois rotations et trois «&nbsp;rotations cachées&nbsp;»). Son algèbre est celle de deux copies indépendantes de $\mathrm{SU}(2)$, qui portent ici le même moment $j$. Un niveau compte donc $(2j+1)^2$ états, et voilà le carré&nbsp;: $n = 2j + 1$. Vladimir Fock en donne une démonstration en 1935. Cette symétrie est brisée dès qu'on s'écarte du potentiel de Coulomb pur, ce qui explique que la dégénérescence en $\ell$ soit levée dans les atomes à plusieurs électrons.</p>
</details>

Quand deux systèmes de moments cinétiques $j\_1$ et $j\_2$ sont couplés, l'espace total est le produit tensoriel, de dimension $(2j\_1 + 1)(2j\_2 + 1)$, et le groupe des rotations agit sur lui par le produit $D^{j\_1} \otimes D^{j\_2}$. On sait le décomposer&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Règle de Clebsch-Gordan</div>

$D^{j\_1} \otimes D^{j\_2} = D^{|j\_1 - j\_2|} \oplus D^{|j\_1 - j\_2| + 1} \oplus \cdots \oplus D^{j\_1 + j\_2}.$

</div>

<p>On retrouve la règle en comptant les états selon la valeur $M = m_1 + m_2$ du moment total. Pour $j_1 = j_2 = 1$, le produit compte $9$ états, avec une seule façon d'obtenir $M = \pm 2$, deux d'obtenir $M = \pm 1$ et trois d'obtenir $M = 0$. La valeur maximale $M = 2$ n'apparaît qu'une fois&nbsp;: elle appartient à un multiplet $J = 2$, qui occupe une fois chaque $M$ de $-2$ à $2$. En le retirant, il reste une fois $M = \pm 1$ et deux fois $M = 0$&nbsp;: un multiplet $J = 1$, puis il reste un état $M = 0$, un multiplet $J = 0$. D'où $1 \otimes 1 = 2 \oplus 1 \oplus 0$ et $9 = 5 + 3 + 1$.</p>

<p>Le cas général suit le même chemin. En descendant depuis $M = j_1 + j_2$, on gagne à chaque pas une façon de plus d'obtenir $M$, donc un nouveau multiplet. Cela dure jusqu'à $M = |j_1 - j_2|$, où le plus petit des deux moments a épuisé toutes ses valeurs. Ensuite le nombre de façons ne croît plus, et aucun multiplet nouveau n'apparaît.</p>

<div class="schema"><div class="sch-hist"><div class="col"><div class="stack"><span style="background:#DCE8F4;border-color:#0B4F7C"></span></div><div class="mm">$-2$</div></div><div class="col"><div class="stack"><span style="background:#DCE8F4;border-color:#0B4F7C"></span><span style="background:#FBE9CB;border-color:#B8680A"></span></div><div class="mm">$-1$</div></div><div class="col"><div class="stack"><span style="background:#DCE8F4;border-color:#0B4F7C"></span><span style="background:#FBE9CB;border-color:#B8680A"></span><span style="background:#F6DCE8;border-color:#970E53"></span></div><div class="mm">$0$</div></div><div class="col"><div class="stack"><span style="background:#DCE8F4;border-color:#0B4F7C"></span><span style="background:#FBE9CB;border-color:#B8680A"></span></div><div class="mm">$1$</div></div><div class="col"><div class="stack"><span style="background:#DCE8F4;border-color:#0B4F7C"></span></div><div class="mm">$2$</div></div></div><p style="text-align:center;margin:.3em 0"><span style="color:#0B4F7C;white-space:nowrap">■ $J = 2$ (5 états)</span> &nbsp; <span style="color:#B8680A;white-space:nowrap">■ $J = 1$ (3 états)</span> &nbsp; <span style="color:#970E53;white-space:nowrap">■ $J = 0$ (1 état)</span></p><p class="schema-cap">Les $9$ états du produit $1 \otimes 1$ empilés selon leur valeur de $M$. On retire d'abord un multiplet $J = 2$ (un état par colonne), puis un multiplet $J = 1$, puis il reste un état $J = 0$.</p></div>

Les dimensions s'additionnent bien&nbsp;: $(2j\_1+1)(2j\_2+1) = \sum\_{J = |j\_1 - j\_2|}^{j\_1 + j\_2} (2J + 1)$. Les coefficients $\langle j\_1 m\_1; j\_2 m\_2 \mid J M\rangle$ qui relient la base produit $|j\_1 m\_1\rangle|j\_2 m\_2\rangle$ à la base $|J M\rangle$ du moment total sont les coefficients de Clebsch-Gordan. La figure suivante les calcule et les représente dans le plan $(m\_1, m\_2)$.

<div class="fig">
<div class="fig-titre">Addition de deux moments cinétiques</div>
<p class="fig-ctl"><label>Cas&nbsp;: <select id="gj-pre" class="sel-seul"><option value="0">Deux spins 1/2 (singulet et triplet)</option><option value="1">Orbite l = 1 et spin 1/2</option><option value="2">Deux moments j = 1</option><option value="3">Hyperfin de l'hydrogène (proton, électron)</option><option value="4">Personnalisé</option></select></label></p>
<div class="ctl-grid2">
<p class="fig-ctl"><label for="gj-j1">Premier moment $j_1$&nbsp;: <span id="gj-j1v" class="badge"></span></label><input type="range" id="gj-j1" min="0" max="6" step="1" value="2"></p>
<p class="fig-ctl"><label for="gj-j2">Second moment $j_2$&nbsp;: <span id="gj-j2v" class="badge"></span></label><input type="range" id="gj-j2" min="0" max="6" step="1" value="2"></p>
</div>
<p class="fig-ctl gj-row"><span class="gj-lab">Moment total $J$</span><span id="gj-Jb" class="gj-pills"></span></p>
<p class="fig-ctl gj-row"><span class="gj-lab">Projection $M$</span><span id="gj-Mb" class="gj-pills"></span></p>
<svg id="gj-svg" data-adapt="1" viewBox="0 0 480 300" role="img" aria-label="À gauche, les états de la base produit dans le plan m1, m2 ; à droite, les multiplets de moment total J avec leurs projections M"></svg>
<div class="reserve fixe"><p class="fig-val" id="gj-val"></p><p class="fig-val" aria-hidden="true">$3/2 \otimes 1 = 1/2 \oplus 3/2 \oplus 5/2$&nbsp;: les dimensions s'additionnent, $4 \times 3 = 12 = 2 + 4 + 6$.</p></div>
<div class="reserve fixe"><p class="fig-val" id="gj-ket"></p><p class="fig-val" aria-hidden="true">$|\tfrac{5}{2}, \tfrac{1}{2}\rangle = \sqrt{\tfrac{3}{10}}\,|-\tfrac{1}{2}, 1\rangle + \sqrt{\tfrac{3}{5}}\,|\tfrac{1}{2}, 0\rangle + \sqrt{\tfrac{1}{10}}\,|\tfrac{3}{2}, -1\rangle$ (somme des carrés&nbsp;: $1$).</p></div>
<p class="fig-val note">Les deux schémas décrivent le même espace. À gauche, les $(2j_1+1)(2j_2+1)$ états $|m_1, m_2\rangle$&nbsp;; à droite, les mêmes états regroupés en multiplets de moment total $J$. La bande orange relie les états de même projection $M = m_1 + m_2$. Sur la diagonale choisie, la surface d'un disque est proportionnelle au carré du coefficient de Clebsch-Gordan (bleu pour un signe $+$, orange pour un signe $-$). Un clic sur un niveau ou sur un point change $(J, M)$.</p>
</div>
<script>
(function () {
  var el = {}, svg = document.getElementById('gj-svg'), val = document.getElementById('gj-val'), ket = document.getElementById('gj-ket'), Jb = document.getElementById('gj-Jb'), Mb = document.getElementById('gj-Mb'), F = [1], i, NS = 'http://www.w3.org/2000/svg';
  ['pre', 'j1', 'j2'].forEach(function (k) { el[k] = document.getElementById('gj-' + k); });
  var COLJ = ['#004D80', '#C2770B', '#970E53', '#006C65', '#6B4FA0', '#8A5208', '#475569'], st = { n1: 4, n2: 4, nJ: 4, nM: 0 };
  for (i = 1; i < 60; i++) { F[i] = F[i - 1] * i; }
  function larg(e) { var w = e.getBoundingClientRect().width || (e.parentNode && e.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function f(n) { n = Math.round(n); return n < 0 ? NaN : F[n]; }
  function cg(j1, m1, j2, m2, J, M) {
    if (Math.abs(m1 + m2 - M) > 1e-9 || J < Math.abs(j1 - j2) - 1e-9 || J > j1 + j2 + 1e-9 || Math.abs(m1) > j1 + 1e-9 || Math.abs(m2) > j2 + 1e-9 || Math.abs(M) > J + 1e-9) { return 0; }
    var pre = Math.sqrt((2 * J + 1) * f(J + j1 - j2) * f(J - j1 + j2) * f(j1 + j2 - J) / f(j1 + j2 + J + 1)) * Math.sqrt(f(J + M) * f(J - M) * f(j1 - m1) * f(j1 + m1) * f(j2 - m2) * f(j2 + m2)), s = 0, k;
    for (k = 0; k <= 60; k++) {
      var a = [k, j1 + j2 - J - k, j1 - m1 - k, j2 + m2 - k, J - j2 + m1 + k, J - j1 - m2 + k];
      if (a.some(function (x) { return x < -1e-9; })) { continue; }
      s += (k % 2 ? -1 : 1) / a.reduce(function (p, x) { return p * f(x); }, 1);
    }
    return pre * s;
  }
  function demi(n) { var a = Math.abs(n), t = a % 2 === 0 ? String(a / 2) : a + '/2'; return (n < 0 ? '−' : '') + t; }
  function demiT(n) { var a = Math.abs(n), t = a % 2 === 0 ? String(a / 2) : '\\tfrac{' + a + '}{2}'; return (n < 0 ? '-' : '') + t; }
  function fracP(x) { var q, p; for (q = 1; q <= 72; q++) { p = Math.round(x * q); if (Math.abs(p / q - x) < 1e-9) { return [p, q]; } } return [Math.round(x * 1000), 1000]; }
  function fr(x) { var r = fracP(x); return r[1] === 1 ? String(r[0]) : r[0] + '/' + r[1]; }
  function js() { var a = [], q; for (q = Math.abs(st.n1 - st.n2); q <= st.n1 + st.n2; q += 2) { a.push(q); } return a; }
  function valider() {
    var L = js();
    if (L.indexOf(st.nJ) < 0) { st.nJ = L[L.length - 1]; }
    if (Math.abs(st.nM) > st.nJ || (st.nJ - st.nM) % 2) { st.nM = st.nJ % 2 ? 1 : 0; }
  }
  function pills() {
    var L = js(), h = '', q;
    L.forEach(function (J, ix) { var on = J === st.nJ; h += '<button type="button" class="gj-pill" data-k="J" data-v="' + J + '" style="' + (on ? 'background:' + COLJ[ix % 7] + ';border-color:' + COLJ[ix % 7] + ';color:#fff' : 'color:' + COLJ[ix % 7] + ';border-color:' + COLJ[ix % 7]) + '">' + demi(J) + '</button>'; });
    Jb.innerHTML = h; h = '';
    for (q = -st.nJ; q <= st.nJ; q += 2) { var on2 = q === st.nM; h += '<button type="button" class="gj-pill" data-k="M" data-v="' + q + '" style="' + (on2 ? 'background:#C2770B;border-color:#C2770B;color:#fff' : 'color:#8A5208;border-color:#E3C48F') + '">' + demi(q) + '</button>'; }
    Mb.innerHTML = h;
  }
  function T(x, y, txt, col, anc, sz, extra) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (anc || 'middle') + '" font-size="' + (sz || 11.5) + '" fill="' + col + '"' + (extra || '') + '>' + txt + '</text>'; }
  function dessiner() {
    var n1 = st.n1, n2 = st.n2, nJ = st.nJ, nM = st.nM, j1 = n1 / 2, j2 = n2 / 2, J = nJ / 2, M = nM / 2, L = js(), jx = L.indexOf(nJ), CJ = COLJ[jx % 7], W = larg(svg), side = W >= 560, h = '';
    var nx = n1 + 1, ny = n2 + 1, gw = side ? Math.round(W * 0.55) : W;
    var cell = Math.max(24, Math.min(80, (gw - 64) / nx, 300 / ny)), gridW = cell * (nx - 1), gridH = cell * (ny - 1), gx = (gw - gridW) / 2 + 12, gy = 36 + cell * 0.5, gh = gridH + gy + cell * 0.5 + 50;
    var Jmax = (n1 + n2) / 2, step = Math.max(10, Math.min(26, (gh - 96) / Math.max(2 * Jmax, 1))), llh = 2 * Jmax * step + 104, lh = side ? Math.max(gh, llh) : llh, PH = side ? lh : gh, lx0 = side ? gw + 8 : 0, lw = side ? W - gw - 8 : W, ly0 = side ? 0 : gh + 12;
    var H = side ? PH : ly0 + lh;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.round(H));
    function X(m) { return gx + cell * (m + j1); }
    function Y(m) { return gy + cell * (j2 - m); }
    h += '<defs><radialGradient id="gj-gp" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#4D8FC4"/><stop offset="1" stop-color="#004D80"/></radialGradient><radialGradient id="gj-gn" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#E8A94F"/><stop offset="1" stop-color="#B26A06"/></radialGradient><clipPath id="gj-cl"><rect x="' + (gx - cell * 0.5).toFixed(1) + '" y="' + (gy - cell * 0.5).toFixed(1) + '" width="' + (gridW + cell).toFixed(1) + '" height="' + (gridH + cell).toFixed(1) + '"/></clipPath></defs>';
    /* panneau de gauche : base produit */
    h += '<rect x="2" y="2" width="' + (gw - 4) + '" height="' + (gh - 4) + '" rx="12" fill="#FAFCFE" stroke="#E2E8F0"/>';
    h += T(gw / 2, 22, 'Base produit &nbsp;|m₁, m₂⟩'.replace('&nbsp;', ' '), '#334155', 'middle', 12.5, ' font-weight="bold"');
    h += '<rect x="' + (gx - cell * 0.5).toFixed(1) + '" y="' + (gy - cell * 0.5).toFixed(1) + '" width="' + (gridW + cell).toFixed(1) + '" height="' + (gridH + cell).toFixed(1) + '" rx="8" fill="#F4F8FC"/>';
    var mm, mp;
    for (mm = -j1; mm <= j1 + 1e-9; mm += 1) { h += '<line x1="' + X(mm).toFixed(1) + '" y1="' + (gy - cell * 0.5).toFixed(1) + '" x2="' + X(mm).toFixed(1) + '" y2="' + (gy + gridH + cell * 0.5).toFixed(1) + '" stroke="#E6EDF4"/>'; }
    for (mp = -j2; mp <= j2 + 1e-9; mp += 1) { h += '<line x1="' + (gx - cell * 0.5).toFixed(1) + '" y1="' + Y(mp).toFixed(1) + '" x2="' + (gx + gridW + cell * 0.5).toFixed(1) + '" y2="' + Y(mp).toFixed(1) + '" stroke="#E6EDF4"/>'; }
    /* bande de projection M */
    h += '<g clip-path="url(#gj-cl)"><line x1="' + X(-j1 - 1).toFixed(1) + '" y1="' + Y(M + j1 + 1).toFixed(1) + '" x2="' + X(j1 + 1).toFixed(1) + '" y2="' + Y(M - j1 - 1).toFixed(1) + '" stroke="#F3C77C" stroke-opacity="0.45" stroke-width="' + (cell * 0.78).toFixed(1) + '" stroke-linecap="butt"/><line x1="' + X(-j1 - 1).toFixed(1) + '" y1="' + Y(M + j1 + 1).toFixed(1) + '" x2="' + X(j1 + 1).toFixed(1) + '" y2="' + Y(M - j1 - 1).toFixed(1) + '" stroke="#C2770B" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.7"/></g>';
    for (mm = -j1; mm <= j1 + 1e-9; mm += 1) { h += T(X(mm), gy + gridH + cell * 0.5 + 15, demi(Math.round(2 * mm)), '#64748B', 'middle', 11.5); }
    for (mp = -j2; mp <= j2 + 1e-9; mp += 1) { h += T(gx - cell * 0.5 - 7, Y(mp) + 4, demi(Math.round(2 * mp)), '#64748B', 'end', 11.5); }
    h += T(gx + gridW / 2, gh - 10, 'm₁', '#334155', 'middle', 12.5, ' font-style="italic"') + '<text transform="translate(14 ' + (gy + gridH / 2).toFixed(1) + ') rotate(-90)" text-anchor="middle" font-size="12.5" fill="#334155" font-style="italic">m₂</text>';
    var rmax = cell * 0.44, tot = 0, terms = [];
    for (mm = -j1; mm <= j1 + 1e-9; mm += 1) {
      for (mp = -j2; mp <= j2 + 1e-9; mp += 1) {
        var x = X(mm), y = Y(mp), on = Math.abs(mm + mp - M) < 1e-9, c = on ? cg(j1, mm, j2, mp, J, M) : 0, hit = ' data-m="' + Math.round(2 * (mm + mp)) + '" style="cursor:pointer"';
        if (on) {
          tot += c * c; terms.push([mm, mp, c]);
          var r = Math.max(3, rmax * Math.abs(c));
          if (Math.abs(c) < 1e-9) { h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (cell * 0.12).toFixed(1) + '" fill="none" stroke="#94A3B8" stroke-dasharray="2 2"' + hit + '/>'; }
          else {
            h += '<circle cx="' + (x + 1.2).toFixed(1) + '" cy="' + (y + 1.8).toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#0F172A" opacity="0.13"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="url(#' + (c > 0 ? 'gj-gp' : 'gj-gn') + ')" stroke="#fff" stroke-width="1.5"' + hit + '/>';
            var lab = (c < 0 ? '−' : '') + 'p', fq = fr(c * c);
            h += T(x, y + (r > 14 ? 4 : -r - 5), fq, r > 14 ? '#fff' : (c > 0 ? '#004D80' : '#8A5208'), 'middle', Math.min(13, Math.max(10.5, r * 0.5)), ' font-weight="bold" pointer-events="none"');
          }
        } else { h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.2" fill="#CBD5E1" stroke="#fff" stroke-width="1"' + hit + '/>'; }
      }
    }
    /* panneau de droite : base couplée */
    h += '<rect x="' + (lx0 + 2) + '" y="' + (ly0 + 2) + '" width="' + (lw - 4) + '" height="' + (lh - 4) + '" rx="12" fill="#FAFCFE" stroke="#E2E8F0"/>';
    h += T(lx0 + lw / 2, ly0 + 22, 'Base couplée &nbsp;|J, M⟩'.replace('&nbsp;', ' '), '#334155', 'middle', 12.5, ' font-weight="bold"');
    var nc = L.length, ax = lx0 + 40, colw = (lw - 60) / nc, barw = Math.min(colw * 0.72, 54), cyM = ly0 + 52 + step * Jmax;
    function YL(m) { return cyM - step * m; }
    h += '<rect x="' + (lx0 + 12) + '" y="' + (YL(M) - step / 2 - 1).toFixed(1) + '" width="' + (lw - 24) + '" height="' + (step + 2).toFixed(1) + '" rx="6" fill="#F3C77C" fill-opacity="0.45"/>';
    for (i = -(n1 + n2); i <= n1 + n2; i += 2) { h += T(lx0 + 30, YL(i / 2) + 4, demi(i), '#64748B', 'end', 11); }
    L.forEach(function (Jv, ix) {
      var cx = ax + colw * (ix + 0.5), colr = COLJ[ix % 7], q;
      h += T(cx, ly0 + 40, (nc > 4 ? '' : 'J = ') + demi(Jv), colr, 'middle', 12, ' font-weight="bold"');
      for (q = -Jv; q <= Jv; q += 2) {
        var y2 = YL(q / 2), sel = Jv === nJ && q === nM, same = q === nM;
        h += '<rect x="' + (cx - barw / 2).toFixed(1) + '" y="' + (y2 - (sel ? 5 : 3.5)).toFixed(1) + '" width="' + barw.toFixed(1) + '" height="' + (sel ? 10 : 7) + '" rx="' + (sel ? 5 : 3.5) + '" fill="' + colr + '" opacity="' + (sel ? 1 : (same ? 0.9 : 0.5)) + '"' + (sel ? ' stroke="#0F172A" stroke-width="1.5"' : '') + ' data-j="' + Jv + '" data-m="' + q + '" style="cursor:pointer"/>';
        h += '<rect x="' + (cx - barw / 2 - 3).toFixed(1) + '" y="' + (y2 - step / 2).toFixed(1) + '" width="' + (barw + 6).toFixed(1) + '" height="' + step.toFixed(1) + '" fill="transparent" data-j="' + Jv + '" data-m="' + q + '" style="cursor:pointer"/>';
      }
      h += T(cx, YL(-Jmax) + step * 0.5 + 18, '×' + (Jv + 1), colr, 'middle', 11, ' opacity="0.8"');
    });
    svg.innerHTML = h;
    pills();
    var Jtxt = L.map(function (x) { return demi(x); }).join(' \\oplus ');
    val.innerHTML = '$' + demi(n1) + ' \\otimes ' + demi(n2) + ' = ' + Jtxt + '$&nbsp;: les dimensions s\'additionnent, $' + (n1 + 1) + ' \\times ' + (n2 + 1) + ' = ' + (n1 + 1) * (n2 + 1) + ' = ' + L.map(function (x) { return x + 1; }).join(' + ') + '$.';
    var parts = terms.filter(function (t) { return Math.abs(t[2]) > 1e-9; }).map(function (t, ix) {
      var p = fracP(t[2] * t[2]), rac = (p[0] === 1 && p[1] === 1) ? '1' : '\\sqrt{\\tfrac{' + p[0] + '}{' + p[1] + '}}';
      return (t[2] < 0 ? '-' : (ix ? '+' : '')) + ' ' + rac + '\\,|' + demiT(Math.round(2 * t[0])) + ', ' + demiT(Math.round(2 * t[1])) + '\\rangle';
    });
    ket.innerHTML = '$|' + demiT(nJ).replace('-', '-') + ', ' + demiT(nM) + '\\rangle = ' + parts.join(' ') + '$ (somme des carrés&nbsp;: $' + fr(tot) + '$).';
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val, ket]).catch(function () {}); }
  }
  function maj(evt) {
    if (evt && evt.target === el.pre) { var p = +el.pre.value; if (p < 4) { el.j1.value = [1, 2, 2, 1][p]; el.j2.value = [1, 1, 2, 1][p]; } }
    else if (evt && (evt.target === el.j1 || evt.target === el.j2)) { el.pre.value = '4'; }
    st.n1 = +el.j1.value; st.n2 = +el.j2.value;
    document.getElementById('gj-j1v').textContent = demi(st.n1); document.getElementById('gj-j2v').textContent = demi(st.n2);
    valider(); dessiner();
  }
  svg.addEventListener('click', function (e) {
    var t = e.target; if (!t.getAttribute) { return; }
    var j = t.getAttribute('data-j'), m = t.getAttribute('data-m');
    if (j !== null && m !== null) { st.nJ = +j; st.nM = +m; dessiner(); return; }
    if (m !== null) { var mm = +m, L = js(), cand = L.filter(function (x) { return x >= Math.abs(mm); }); st.nM = mm; if (Math.abs(mm) > st.nJ) { st.nJ = cand[0]; } dessiner(); }
  });
  [Jb, Mb].forEach(function (c) { c.addEventListener('click', function (e) { var t = e.target; if (!t.getAttribute || t.getAttribute('data-k') === null) { return; } if (t.getAttribute('data-k') === 'J') { st.nJ = +t.getAttribute('data-v'); valider(); } else { st.nM = +t.getAttribute('data-v'); } dessiner(); }); });
  ['pre', 'j1', 'j2'].forEach(function (k) { el[k].addEventListener('input', maj); el[k].addEventListener('change', maj); });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; dessiner(); } }); })(window.innerWidth);
  el.pre.value = '2'; el.j1.value = 2; el.j2.value = 2; st.n1 = 2; st.n2 = 2; st.nJ = 4; st.nM = 0;
  document.getElementById('gj-j1v').textContent = demi(2); document.getElementById('gj-j2v').textContent = demi(2);
  dessiner();
})();
</script>

<p>Les deux spins $\frac{1}{2}$ d'un électron et d'un proton dans l'atome d'hydrogène donnent un exemple physique remarquable, que l'on peut mener à la main. Partons du haut de l'échelle, $\lvert{\uparrow\uparrow}\rangle$, où $M = 1$. L'opérateur $J_-$ abaisse un spin ou l'autre, sans préférence&nbsp;: il donne $\lvert{\downarrow\uparrow}\rangle + \lvert{\uparrow\downarrow}\rangle$, puis $\lvert{\downarrow\downarrow}\rangle$. Voilà les trois états du <b>triplet</b>, de moment total $1$. Quatre états moins trois, il en reste un, orthogonal aux précédents&nbsp;: $\lvert{\uparrow\downarrow}\rangle - \lvert{\downarrow\uparrow}\rangle$. Seul dans sa représentation, il ne change pas quand on tourne&nbsp;: c'est le <b>singulet</b>, de moment total $0$. On a bien $\frac{1}{2} \otimes \frac{1}{2} = 0 \oplus 1$.</p>

<p>L'interaction magnétique entre les deux spins est proportionnelle à $\vec S_e \cdot \vec S_p$. En développant $\vec J^{\,2} = (\vec S_e + \vec S_p)^2$, on trouve $\vec S_e \cdot \vec S_p = \frac{1}{2}\big(\vec J^{\,2} - \vec S_e^{\,2} - \vec S_p^{\,2}\big)$, soit $\frac{1}{4}$ pour le triplet et $-\frac{3}{4}$ pour le singulet, en unités de $\hbar^2$. Les deux niveaux sont légèrement séparés.</p>

 La transition entre le triplet et le singulet émet un photon à $1420{,}4$ MHz, la fameuse **raie de $21$ cm**, que l'on observe dans tout l'Univers et qui cartographie l'hydrogène neutre des galaxies.

### Opérateurs tensoriels et théorème de Wigner-Eckart

Les opérateurs, comme les états, se classent selon les représentations. Un ensemble d'opérateurs $T^k\_q$ ($q = -k, \dots, k$) est un **opérateur tensoriel irréductible d'ordre $k$** s'il se transforme sous rotation comme les états $|k, q\rangle$. L'idée est de traiter un opérateur comme un état de plus&nbsp;: la position $\vec r$, par exemple, a trois composantes que les rotations mélangent comme les trois états $j = 1$, avec $z$ pour $q = 0$ et, à un facteur près, $x \pm \mathrm iy$ pour $q = \pm 1$. Un scalaire est d'ordre $0$, un vecteur (la position, l'impulsion, le moment dipolaire) d'ordre $1$, un tenseur symétrique de trace nulle (le moment quadrupolaire) d'ordre $2$. L'état $T^k\_q|j, m\rangle$ se transforme alors comme le produit $|k, q\rangle \otimes |j, m\rangle$&nbsp;: il ne contient que des moments $j^{\prime}$ permis par la règle de Clebsch-Gordan, et des projections $m^{\prime} = m + q$. Les éléments de matrice de $T^k\_q$ sont ainsi presque entièrement fixés par la géométrie.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Wigner-Eckart</div>

Il existe un nombre $\langle j^{\prime} \\| T^k \\| j \rangle$, indépendant de $m$, $q$ et $m^{\prime}$ (l'**élément de matrice réduit**), tel que

<p style="text-align:center">$\langle j^{\prime}, m^{\prime} \mid T^k_q \mid j, m \rangle = \langle j, m; k, q \mid j^{\prime}, m^{\prime} \rangle\ \langle j^{\prime} \| T^k \| j \rangle$</p>

(à un facteur de normalisation près selon les conventions).

</div>

<p>D'où vient ce nombre unique&nbsp;? Encore du lemme de Schur. Le produit $|k, q\rangle \otimes |j, m\rangle$ contient le moment $j^{\prime}$ une seule fois au plus, et les coefficients de Clebsch-Gordan disent comment l'en extraire. Reste à comparer ce multiplet $j^{\prime}$ au multiplet $j^{\prime}$ du système. L'opération qui passe de l'un à l'autre commute avec les rotations, entre deux copies d'une même irréductible&nbsp;: c'est un multiple de l'identité, donc un seul nombre.</p>

Le coefficient de Clebsch-Gordan contient toute la dépendance angulaire et ne dépend que de la géométrie, le nombre réduit contient la physique du système. Les conséquences sont de deux sortes. Les **règles de sélection** tout d'abord&nbsp;: l'élément de matrice est nul sauf si $m^{\prime} = m + q$ et $|j - k| \leq j^{\prime} \leq j + k$. Pour une transition dipolaire électrique, $k = 1$, donc $j^{\prime} = j$ ou $j \pm 1$ (le passage de $j = 0$ à $j^{\prime} = 0$ est exclu, car $1 \otimes 0$ ne contient que $1$). Les **rapports d'intensité** ensuite&nbsp;: les transitions entre les sous-niveaux Zeeman $m \to m^{\prime}$ d'une raie ont des intensités proportionnelles au carré des coefficients de Clebsch-Gordan, qu'il suffit de lire dans une table, ou dans la figure d'addition des moments cinétiques. Un seul nombre, l'élément de matrice réduit, fixe tout le spectre d'une raie.

### La physique, c'est les symétries

Le fil rouge de la physique du siècle dernier est que **les symétries déterminent les lois**.

<table class="tbl">
<tr><th>symétrie continue</th><th>groupe</th><th>grandeur conservée</th></tr>
<tr><td>translation dans le temps</td><td>$\mathbb{R}$</td><td>énergie</td></tr>
<tr><td>translations dans l'espace</td><td>$\mathbb{R}^3$</td><td>impulsion</td></tr>
<tr><td>rotations de l'espace</td><td>$\mathrm{SO}(3)$</td><td>moment cinétique</td></tr>
<tr><td>changement de phase</td><td>$\mathrm{U}(1)$</td><td>charge électrique</td></tr>
</table>

Cette correspondance est le **théorème de Noether** (1918)&nbsp;: à toute symétrie continue de l'action (l'intégrale qui, dans la formulation lagrangienne, résume les lois du mouvement) correspond une grandeur conservée. Il est démontré dans la [partie&nbsp;3 des notes de théorie quantique des champs](../../../physique/tqc/gifted_amateur/tqc3/#théorème-de-noether).

En mécanique quantique, il tient en une ligne, parce que la grandeur conservée est le générateur de la symétrie. La relation $[H, J\_k] = 0$ se lit de deux façons. $J\_k$ engendre les rotations, donc elle dit que tourner ne change pas $H$&nbsp;: c'est la symétrie. $H$ engendre l'évolution dans le temps, donc elle dit aussi que le temps qui passe ne change pas $J\_k$&nbsp;: c'est la conservation. **Une seule équation, lue dans les deux sens.**

Mais les groupes de Lie font plus que fournir des lois de conservation&nbsp;:

- **Les particules sont des représentations.** En 1939, Eugene Wigner classe les représentations unitaires irréductibles du groupe de Poincaré (le groupe des translations et des transformations de Lorentz). L'idée est de demander comment l'état d'une particule change quand l'observateur se déplace, tourne ou change de vitesse&nbsp;: ses états forment une représentation, et si la particule est élémentaire, on ne peut pas en isoler une partie qui se suffise, la représentation est irréductible. Ces représentations sont repérées par deux nombres, la **masse** $m$ et le **spin** $s$, qui sont les deux **invariants de Casimir** du groupe, des combinaisons des générateurs qui commutent avec tous, comme $\vec J^{\\,2}$ pour les rotations. Par le lemme de Schur, chacun est un simple nombre sur une irréductible, le même pour tous les observateurs. Une particule élémentaire n'est donc pas un petit objet pourvu de propriétés&nbsp;: c'est, pour l'essentiel, une représentation irréductible de la symétrie de l'espace-temps.
- **Les interactions sont des symétries locales**, dont la transformation peut varier d'un point à l'autre de l'espace-temps. L'électromagnétisme correspond à l'invariance par $\mathrm{U}(1)$ de jauge, l'interaction faible à $\mathrm{SU}(2)$, l'interaction forte à $\mathrm{SU}(3)$ (le groupe des «&nbsp;couleurs&nbsp;» des quarks). Le **modèle standard** a pour groupe de jauge $\mathrm{SU}(3) \times \mathrm{SU}(2) \times \mathrm{U}(1)$, de dimension $8 + 3 + 1 = 12$, et le nombre de bosons vecteurs (huit gluons, $W^+$, $W^-$, $Z$ et le photon) est égal à la dimension du groupe. Ce n'est pas un hasard&nbsp;: laisser chacun choisir sa convention en chaque point oblige à indiquer comment passer d'un point à son voisin, donc à donner un petit élément du groupe, et il faut un champ par générateur (c'est l'histoire que raconte la [partie&nbsp;5](../../../physique/tqc/gifted_amateur/tqc5/) pour la lumière).
- **Les familles de particules sont des multiplets.** Le proton et le neutron, de masses presque égales, forment un doublet d'**isospin** ($\mathrm{SU}(2)$, Heisenberg 1932). L'interaction forte ne distingue pas l'un de l'autre, et le lemme de Schur leur donne alors la même masse. Le petit écart mesuré, environ $0{,}1\\,\%$, vient de ce que la symétrie n'est pas exacte&nbsp;: les deux quarks légers n'ont pas la même masse, et la charge électrique les distingue.

<details class="encadre">
<summary class="encadre-titre">La voie octuple et la prédiction de l'oméga moins</summary>
<p>Dans les années 1950, les accélérateurs découvrent des dizaines de particules «&nbsp;élémentaires&nbsp;» et personne ne s'y retrouve. En 1961, Murray Gell-Mann et, indépendamment, Yuval Ne'eman remarquent que les hadrons se rangent par familles de $1$, $8$ ou $10$ particules, qui sont les représentations irréductibles de $\mathrm{SU}(3)$ de dimension $1$, $8$ et $10$. Gell-Mann appelle cela la «&nbsp;voie octuple&nbsp;», par allusion au Bouddha.</p>
<p>Le décuplet de baryons était complet sauf pour un sommet&nbsp;: il manquait une particule de charge $-1$ et d'étrangeté $-3$. En 1962, Gell-Mann annonce qu'elle doit exister et prédit sa masse. Cette particule, l'<b>oméga moins</b>, est découverte en février 1964 au Brookhaven National Laboratory, avec la masse prévue. La même symétrie suggère ensuite que les hadrons sont composés de trois sortes de quarks, ce qui conduit à la chromodynamique quantique.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">«&nbsp;La déraisonnable efficacité des mathématiques&nbsp;»</summary>
<p>En 1960, le physicien Eugene Wigner, qui recevra en 1963 le prix Nobel de physique pour ses travaux sur les principes de symétrie en physique nucléaire et des particules, publie un article célèbre sur «&nbsp;la déraisonnable efficacité des mathématiques dans les sciences de la nature&nbsp;». Il y évoque la théorie des groupes comme l'exemple d'une construction mathématique née de questions purement abstraites (la résolution des équations de degré cinq, la classification des symétries) qui s'est révélée être le langage naturel de la mécanique quantique.</p>
</details>

## Exercices

<details class="exercice">
<summary class="exercice-titre">Six exercices</summary>
<p><b>1.</b> Dans $\mathrm{D}_3$, calculer $\sigma_1 \circ r$ et $r \circ \sigma_1$ avec la figure de composition, et conclure sur la commutativité.</p>
<details class="solution">
<summary>Solution</summary>
<p>La figure (avec $g = r$ et $h = \sigma_1$) donne $\sigma_1 \circ r = \sigma_2$ et $r \circ \sigma_1 = \sigma_3$. Comme $r\,\sigma_1 \neq \sigma_1\,r$, le groupe $\mathrm{D}_3$ n'est pas abélien.</p>
</details>
<p><b>2.</b> Montrer qu'un groupe d'ordre $15$ ne peut pas contenir d'élément d'ordre $2$.</p>
<details class="solution">
<summary>Solution</summary>
<p>Un élément d'ordre $2$ engendrerait un sous-groupe d'ordre $2$, et le théorème de Lagrange imposerait que $2$ divise $15$, ce qui est faux.</p>
</details>
<p><b>3.</b> Quelle est la décomposition en irréductibles de $\mathrm{D}_3$ de la représentation de caractère $(\chi(e), \chi(r), \chi(\sigma)) = (3, 0, 1)$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Avec $a_\mu = \frac{1}{6}\sum_C |C|\,\chi_\mu(C)\chi(C)$ et les tailles de classes $1$, $2$, $3$&nbsp;: $a_{A_1} = \frac{1}{6}(3 + 0 + 3) = 1$, $a_{A_2} = \frac{1}{6}(3 + 0 - 3) = 0$, $a_E = \frac{1}{6}(6 + 0 + 0) = 1$. C'est $A_1 \oplus E$ (dimension $1 + 2 = 3$), la représentation par permutation des trois sommets.</p>
</details>
<p><b>4.</b> Vérifier que $[T_x, T_y] = T_z$ avec les trois matrices $3 \times 3$ de la section sur l'algèbre de Lie.</p>
<details class="solution">
<summary>Solution</summary>
<p>$T_x T_y = \begin{pmatrix} 0&0&0\\0&0&-1\\0&1&0 \end{pmatrix}\begin{pmatrix} 0&0&1\\0&0&0\\-1&0&0 \end{pmatrix} = \begin{pmatrix} 0&0&0\\1&0&0\\0&0&0 \end{pmatrix}$ et $T_y T_x = \begin{pmatrix} 0&0&1\\0&0&0\\-1&0&0 \end{pmatrix}\begin{pmatrix} 0&0&0\\0&0&-1\\0&1&0 \end{pmatrix} = \begin{pmatrix} 0&1&0\\0&0&0\\0&0&0 \end{pmatrix}$, d'où $[T_x, T_y] = \begin{pmatrix} 0&-1&0\\1&0&0\\0&0&0 \end{pmatrix} = T_z$.</p>
</details>
<p><b>5.</b> Déterminer la décomposition de $1 \otimes \frac{1}{2}$ et vérifier les dimensions. À quoi correspond ce couplage pour un électron d'orbite $\ell = 1$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>$1 \otimes \frac{1}{2} = \frac{1}{2} \oplus \frac{3}{2}$, et $3 \times 2 = 6 = 2 + 4$. C'est le couplage spin-orbite d'un électron $p$ ($\ell = 1$, $s = \frac{1}{2}$)&nbsp;: les niveaux $j = \frac{1}{2}$ (deux états) et $j = \frac{3}{2}$ (quatre états) sont séparés en énergie, ce qui donne par exemple le doublet jaune du sodium.</p>
</details>
<p><b>6.</b> Une rotation du plan de $2\pi/5$ peut-elle laisser invariant un réseau plan&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Dans une base du réseau, la matrice de la rotation est à coefficients entiers, de trace $2\cos(2\pi/5) = \frac{\sqrt{5} - 1}{2} \approx 0{,}618$, qui n'est pas entière. Une telle rotation ne peut donc pas préserver un réseau.</p>
</details>
</details>

## Pour aller plus loin

Les démonstrations de la théorie des groupes finis et de leurs représentations (théorème de Cayley, classes, quotients, lemme de Schur, relations d'orthonormalité, représentation régulière, produit tensoriel et théorème de Wigner-Eckart) sont détaillées dans les deux chapitres suivants.

<div class="sch-wrap cartes-liens">
<a class="carte-lien" href="./groupe1/"><b>Les groupes discrets</b><span>Cayley, classes, quotients, conjugaison</span></a>
<a class="carte-lien" href="./groupe2/"><b>Leurs représentations</b><span>irréductibles, caractères, Schur, produit tensoriel</span></a>
</div>

## Sources

 - le précieux livre de Wu-Ki Tung «Group Theory in Physics»
- [le fabuleux cours en ligne de Bertrand Delamotte :](https://cel.hal.science/cel-00092924v1/file/DEA-TH-GROUPES-2efinal.pdf)
«&nbsp;Un soupçon de théorie des groupes: groupe des rotations et groupe de Poincaré&nbsp;»
- [les très clairs et fournis cours en ligne de Jean-Bernard Zuber :](https://www.lpthe.jussieu.fr/~zuber/Cours/grL2023.pdf)
«&nbsp;Invariances en physique et théorie des groupes» et «Introduction à la théorie des groupes et de leurs représentations&nbsp;» 

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/groupes.js"></script>

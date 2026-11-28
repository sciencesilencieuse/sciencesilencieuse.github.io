+++
title = "Graphes"
date = 2021-03-06T14:20:50+01:00
weight = 3
chapter = false
css = "algo.css"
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
.mat-wrap
{
    overflow-x: auto;
    margin: 0.4em auto;
    text-align: center;
}
.mat-titre
{
    margin: 0.2em 0;
    color: #334155;
}
.fig table.mat
{
    border-collapse: separate;
    border-spacing: 2px;
    border: none;
    margin: 0 auto;
    width: auto;
    font-variant-numeric: tabular-nums;
}
.fig table.mat td, .fig table.mat th
{
    min-width: 2.2em;
    height: 1.9em;
    padding: 0;
    text-align: center;
    vertical-align: middle;
    border: none;
    border-radius: 5px;
    font-size: 0.9em;
}
.fig table.mat th
{
    background: transparent;
    color: #64748B;
    font-weight: normal;
}
.fig table.mat td
{
    cursor: pointer;
    color: #0F172A;
}
.fig table.mat td.nul
{
    color: #94A3B8;
}
.fig table.mat td.sel
{
    background: #970E53;
    color: #fff;
    font-weight: bold;
}
label.case
{
    display: inline-block;
    max-width: 100%;
    cursor: pointer;
}
table.dico
{
    border-collapse: collapse;
    border: none;
    margin: 1em auto;
    font-size: 0.92em;
    width: 100%;
    max-width: 44rem;
}
.dico th
{
    background: #EEF4FA;
    color: #004D80;
    border: none;
    border-bottom: 2px solid #004D80;
    padding: 0.35em 0.6em;
    text-align: left;
}
.dico td
{
    border: none;
    border-bottom: 1px solid #E2E8F0;
    padding: 0.4em 0.6em;
    vertical-align: top;
    text-align: left;
}
@media (max-width: 640px)
{
    .dico thead
    {
        display: none;
    }
    table.dico, .dico tbody, .dico tr, .dico td
    {
        display: block;
        width: 100%;
        box-sizing: border-box;
    }
    .dico tr
    {
        border: 1px solid #D5DFEA;
        border-radius: 10px;
        margin: 0.6em 0;
        padding: 0.3em 0.7em;
        background: #FAFCFE;
    }
    .dico td
    {
        border: none;
        padding: 0.15em 0;
    }
    .dico td::before
    {
        content: attr(data-l) " : ";
        font-weight: bold;
        color: #004D80;
    }
}
</style>

<script>
window.GR = (function () {
  function cercle(n, r, cx, cy, dec) {
    var p = [], k, th; r = r || 0.42; cx = cx === undefined ? 0.5 : cx; cy = cy === undefined ? 0.5 : cy;
    for (k = 0; k < n; k++) { th = -Math.PI / 2 + 2 * Math.PI * k / n + (dec || 0); p.push([cx + r * Math.cos(th), cy + r * Math.sin(th)]); }
    return p;
  }
  function cycle(n) { var e = [], i; for (i = 0; i < n; i++) { e.push([i, (i + 1) % n]); } return { n: n, xy: cercle(n), edges: e }; }
  function complet(n) { var e = [], i, j; for (i = 0; i < n; i++) { for (j = i + 1; j < n; j++) { e.push([i, j]); } } return { n: n, xy: cercle(n), edges: e }; }
  var G = {
    cycle6: cycle(6),
    cycle5: cycle(5),
    k4: { n: 4, xy: cercle(4, 0.38, 0.5, 0.5, Math.PI / 4), edges: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]] },
    chemin6: { n: 6, xy: [[0.1, 0.35], [0.26, 0.65], [0.42, 0.35], [0.58, 0.65], [0.74, 0.35], [0.9, 0.65]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] },
    halteres: { n: 6, xy: [[0.14, 0.22], [0.14, 0.78], [0.36, 0.5], [0.64, 0.5], [0.86, 0.22], [0.86, 0.78]], edges: [[0, 1], [0, 2], [1, 2], [2, 3], [3, 4], [3, 5], [4, 5]] },
    etoile: { n: 6, xy: [[0.5, 0.5]].concat(cercle(5, 0.4)), edges: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]] },
    roue5: { n: 6, xy: [[0.5, 0.5]].concat(cercle(5, 0.42)), edges: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [2, 3], [3, 4], [4, 5], [5, 1]] },
    petersen: (function () {
      var xy = cercle(5, 0.43).concat(cercle(5, 0.2)), e = [], i;
      for (i = 0; i < 5; i++) { e.push([i, (i + 1) % 5]); e.push([i, i + 5]); e.push([i + 5, (i + 2) % 5 + 5]); }
      return { n: 10, xy: xy, edges: e };
    })()
  };
  function matriceAdj(g) { var M = [], i, j; for (i = 0; i < g.n; i++) { M.push([]); for (j = 0; j < g.n; j++) { M[i].push(0); } } g.edges.forEach(function (e) { M[e[0]][e[1]] = 1; M[e[1]][e[0]] = 1; }); return M; }
  /* valeurs propres d'une matrice symétrique (méthode de Jacobi), rangées par ordre décroissant */
  function valeursPropres(A0) {
    var n = A0.length, a = A0.map(function (r) { return r.slice(); }), sweep, p, q, k, off, th, t, c, s, akp, akq, apk, aqk;
    for (sweep = 0; sweep < 80; sweep++) {
      off = 0; for (p = 0; p < n; p++) { for (q = p + 1; q < n; q++) { off += a[p][q] * a[p][q]; } }
      if (off < 1e-24) { break; }
      for (p = 0; p < n; p++) {
        for (q = p + 1; q < n; q++) {
          if (Math.abs(a[p][q]) < 1e-14) { continue; }
          th = (a[q][q] - a[p][p]) / (2 * a[p][q]); t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)); c = 1 / Math.sqrt(t * t + 1); s = t * c;
          for (k = 0; k < n; k++) { akp = a[k][p]; akq = a[k][q]; a[k][p] = c * akp - s * akq; a[k][q] = s * akp + c * akq; }
          for (k = 0; k < n; k++) { apk = a[p][k]; aqk = a[q][k]; a[p][k] = c * apk - s * aqk; a[q][k] = s * apk + c * aqk; }
        }
      }
    }
    var v = []; for (k = 0; k < n; k++) { v.push(a[k][k]); } v.sort(function (x, y) { return y - x; }); return v;
  }
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  return { graphes: G, cercle: cercle, matriceAdj: matriceAdj, valeursPropres: valeursPropres, fr: fr };
})();
</script>


# Graphes

Un **graphe**, c'est la structure la plus simple qu'on puisse imaginer&nbsp;: des points, et des traits qui en relient certains. On n'en retient que *qui est relié à qui*. La forme des traits, les distances et la position des points sur la page n'ont aucune importance. Cette pauvreté est une force&nbsp;: le même objet décrit un réseau de métro, les amitiés d'un réseau social, les atomes d'une molécule, les pages du web et leurs liens, les positions d'un jeu et les coups qui les relient, ou les tâches d'un chantier et leurs dépendances.

La théorie naît en 1736 avec le problème des ponts de Königsberg, qu'Euler résout en le ramenant à ce que l'on appelle aujourd'hui un graphe. Cette page commence par le vocabulaire et ce premier théorème, puis montre qu'un graphe est aussi une **matrice**, dont les puissances comptent les chemins. La même matrice, normalisée, décrit une **chaîne de Markov**&nbsp;: c'est le pont entre trois mondes, les graphes, l'algèbre linéaire et les probabilités. Viennent ensuite des jeux (Nim, le jeu icosien) et quelques prolongements&nbsp;: arbres, graphes planaires, coloriage et théorème de Ramsey.

{{%notice type="tip" round="true"%}}
Une [page plus fournie](../../../info/algorithmique/graphes) sur les graphes se trouve dans la partie informatique.
{{%/notice%}}

## Le vocabulaire

<div class="bloc bloc-def">
<div class="bloc-titre">Graphe</div>

Un **graphe** $G = (S, A)$ est formé d'un ensemble fini $S$ de **sommets** et d'un ensemble $A$ de paires de sommets, les **arêtes**. Deux sommets reliés par une arête sont **adjacents** (ou voisins). Lorsque les liens ont un sens, on parle de **graphe orienté**&nbsp;: les arêtes sont alors des couples $(s, t)$, appelés **arcs**. Lorsqu'on attache un nombre à chaque arête (une distance, un coût, une probabilité), le graphe est **pondéré**. Sauf mention contraire, les graphes de cette page sont *simples*&nbsp;: ni boucle, ni arête multiple.

</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Degré</div>

Le **degré** $d(s)$ d'un sommet $s$ est le nombre d'arêtes qui en partent, c'est-à-dire le nombre de ses voisins.

</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Marche, chemin, cycle, connexité</div>

Une **marche** de longueur $k$ est une suite de sommets $s\_0, s\_1, \dots, s\_k$ où $s\_{i-1}$ et $s\_i$ sont adjacents pour tout $i$ (les répétitions sont permises). Un **chemin** est une marche qui ne passe jamais deux fois par le même sommet. Un **cycle** est une marche fermée ($s\_k = s\_0$) de longueur au moins $3$ dont les autres sommets sont tous distincts. Un graphe est **connexe** si deux sommets quelconques sont reliés par un chemin. Un **arbre** est un graphe connexe sans cycle.

</div>

Certains manuels français emploient «&nbsp;chaîne&nbsp;» pour une marche dans un graphe non orienté, et réservent «&nbsp;chemin&nbsp;» aux graphes orientés. Ici, une *marche* peut repasser par les mêmes sommets, et un *chemin* jamais.

### Un premier théorème : compter les poignées de main

À une soirée, chacun serre la main de certains invités. Additionnons, pour chaque invité, le nombre de mains qu'il a serrées&nbsp;: chaque poignée de main est comptée deux fois, une fois par chacune des deux personnes qui la partagent. Le total est donc pair, et le nombre de personnes qui ont serré un nombre *impair* de mains l'est aussi.

<div class="bloc bloc-theo">
<div class="bloc-titre">Lemme des poignées de main</div>

Dans un graphe $G = (S, A)$,

<p style="text-align:center">$\displaystyle \sum_{s \in S} d(s) = 2\,|A|.$</p>

En particulier, le nombre de sommets de degré impair est pair.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Comptons de deux façons les couples $(s, a)$ où $a$ est une arête dont $s$ est une extrémité. Pour chaque sommet $s$, il y en a $d(s)$, ce qui donne $\sum\_s d(s)$. Pour chaque arête $a$, il y en a exactement deux (ses deux extrémités), ce qui donne $2\\,|A|$. Une somme d'entiers qui est paire contient un nombre pair de termes impairs&nbsp;; d'où la seconde affirmation.

</div>

### Euler et les ponts de Königsberg

La ville de Königsberg comptait sept ponts, et ses habitants cherchaient une promenade qui les traverse chacun **une seule fois**. Euler remplace la carte par un graphe (quatre sommets, les zones de terre, et sept arêtes, les ponts) et ramène la question à un simple compte de degrés.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème d'Euler</div>

Un graphe connexe admet un parcours qui emprunte chaque arête **exactement une fois** si et seulement si le nombre de sommets de degré impair vaut $0$ ou $2$. Dans le premier cas, le parcours peut être fermé (c'est un **cycle eulérien**)&nbsp;; dans le second, il part de l'un des deux sommets de degré impair et arrive à l'autre.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

*Condition nécessaire.* Chaque fois que le parcours traverse un sommet sans y commencer ni s'y arrêter, il y entre par une arête et en sort par une autre&nbsp;: les arêtes de ce sommet sont consommées par paires, donc son degré est pair. Seuls le départ et l'arrivée peuvent être de degré impair, et ils le sont s'ils sont distincts. Le lemme des poignées de main interdit qu'il n'y en ait qu'un seul.

*Condition suffisante.* On part d'un sommet de degré impair s'il y en a (sinon, de n'importe lequel) et l'on avance en effaçant chaque arête empruntée. Un sommet de degré pair où l'on entre possède toujours une arête non encore utilisée par laquelle sortir&nbsp;: on ne peut donc être bloqué qu'à l'arrivée. S'il reste des arêtes, elles forment des morceaux dont tous les degrés sont pairs, que l'on parcourt de la même façon en cycles fermés, et que l'on greffe sur le parcours en un sommet commun (la connexité garantit qu'il y en a un). On obtient ainsi un seul parcours, qui contient toutes les arêtes. $\square$

</div>

À Königsberg, les quatre zones de terre ont pour degrés $5$, $3$, $3$ et $3$&nbsp;: quatre sommets impairs, donc aucune promenade n'existe. L'animation de la page [Graphes](/info/algorithmique/graphes/#les-sept-ponts-de-königsberg) de la partie algorithmique permet d'essayer, et de vérifier par ordinateur le critère d'Euler.

## Un graphe, c'est une matrice

Pour confier un graphe à un ordinateur, ou pour le manipuler avec les outils de l'algèbre linéaire, le plus simple est de le ranger dans un tableau carré. On numérote les sommets de $1$ à $n$, et l'on place un $1$ dans la case $(i, j)$ lorsque les sommets $i$ et $j$ sont reliés, un $0$ sinon.

<div class="bloc bloc-def">
<div class="bloc-titre">Matrice d'adjacence</div>

La **matrice d'adjacence** d'un graphe à $n$ sommets numérotés $1, \dots, n$ est la matrice $M = (m\_{ij})$ de $\mathcal{M}\_n(\mathbb{R})$ définie par $m\_{ij} = 1$ si $i$ et $j$ sont adjacents, et $m\_{ij} = 0$ sinon (pour un graphe orienté, $m\_{ij} = 1$ s'il existe un arc de $i$ vers $j$). Pour un graphe simple non orienté, $M$ est **symétrique** et sa diagonale est nulle.

</div>

La somme des coefficients de la ligne $i$ est le nombre de voisins de $i$&nbsp;: en notant $\mathbf{1}$ le vecteur colonne dont tous les coefficients valent $1$, le vecteur des degrés est $M\mathbf{1}$. Le lemme des poignées de main devient $\mathbf{1}^{\top} M\\,\mathbf{1} = 2\\,|A|$&nbsp;: la somme de tous les coefficients de $M$ vaut deux fois le nombre d'arêtes.

L'intérêt de cette écriture apparaît quand on multiplie la matrice par elle-même. Le coefficient $(i, j)$ de $M^2$ vaut $\sum\_{l} m\_{il}\\,m\_{lj}$, et chaque terme de cette somme vaut $1$ exactement quand $l$ est un voisin commun de $i$ et de $j$&nbsp;: c'est le nombre de façons d'aller de $i$ à $j$ en deux pas, en passant par un sommet intermédiaire.

<div class="bloc bloc-theo">
<div class="bloc-titre">Puissances de la matrice d'adjacence</div>

Pour tout entier $k \geq 0$, le coefficient $(i, j)$ de $M^k$ est le **nombre de marches de longueur $k$** de $i$ vers $j$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Par récurrence sur $k$. Pour $k = 0$, $M^0 = I$&nbsp;: la seule marche de longueur $0$ de $i$ vers $j$ est la marche réduite à $i$, qui existe si et seulement si $i = j$. Supposons le résultat vrai au rang $k$. Une marche de longueur $k + 1$ de $i$ vers $j$ se décompose de façon unique en une marche de longueur $k$ de $i$ vers un sommet $l$, suivie d'une arête de $l$ vers $j$. Le nombre de telles marches est donc $\sum\_{l} (M^k)\_{il}\\,m\_{lj} = (M^{k+1})\_{ij}$. $\square$

</div>

L'animation suivante permet de construire un graphe (cliquer sur deux sommets pour ajouter ou retirer l'arête qui les relie) et de lire les puissances de sa matrice. Cliquer sur un coefficient de $M^k$ en affiche les marches correspondantes.

<div class="fig">
<div class="fig-titre">Matrice d'adjacence et marches</div>
<svg id="ma-svg" viewBox="0 0 300 240" role="img" aria-label="Un graphe à six sommets dont on peut modifier les arêtes en cliquant sur deux sommets" style="max-width:340px;touch-action:manipulation;"></svg>
<p class="fig-ctl"><button type="button" data-ma="cycle">cycle</button><button type="button" data-ma="complet">graphe complet</button><button type="button" data-ma="etoile">étoile</button><button type="button" data-ma="chemin">chemin</button><button type="button" data-ma="vide">sans arête</button></p>
<p class="fig-ctl"><label for="ma-k">Puissance $k$ = <span id="ma-kv" class="badge"></span></label><input type="range" id="ma-k" min="1" max="6" step="1" value="2"></p>
<div class="mat-wrap" id="ma-mat"></div>
<p class="fig-val" id="ma-val"></p>
<p class="fig-val" id="ma-bilan"></p>
<p class="fig-val note">Cliquer sur deux sommets pour relier ou séparer. Cliquer sur un coefficient de la matrice pour voir les marches qu'il compte.</p>
</div>
<script>
(function () {
  var svg = document.getElementById('ma-svg'), box = document.getElementById('ma-mat'), val = document.getElementById('ma-val'), bil = document.getElementById('ma-bilan'), sk = document.getElementById('ma-k'), kv = document.getElementById('ma-kv');
  var n = 6, W = 300, H = 240, xy = GR.cercle(n, 0.4, 0.5, 0.5), M, sel = null, cell = [0, 3], BLEU = '#004D80', MAG = '#970E53';
  function fr(x) { return GR.fr(x, 0); }
  function preset(nom) {
    var i, j; M = []; for (i = 0; i < n; i++) { M.push([]); for (j = 0; j < n; j++) { M[i].push(0); } }
    function lier(a, b) { M[a][b] = 1; M[b][a] = 1; }
    if (nom === 'cycle') { for (i = 0; i < n; i++) { lier(i, (i + 1) % n); } lier(0, 2); }
    else if (nom === 'complet') { for (i = 0; i < n; i++) { for (j = i + 1; j < n; j++) { lier(i, j); } } }
    else if (nom === 'etoile') { for (i = 1; i < n; i++) { lier(0, i); } }
    else if (nom === 'chemin') { for (i = 0; i < n - 1; i++) { lier(i, i + 1); } }
    sel = null; afficher();
  }
  function produit(A, B) { var C = [], i, j, k, s; for (i = 0; i < n; i++) { C.push([]); for (j = 0; j < n; j++) { s = 0; for (k = 0; k < n; k++) { s += A[i][k] * B[k][j]; } C[i].push(s); } } return C; }
  function puissance(k) { var R = [], i, j; for (i = 0; i < n; i++) { R.push([]); for (j = 0; j < n; j++) { R[i].push(i === j ? 1 : 0); } } while (k-- > 0) { R = produit(R, M); } return R; }
  function marches(i, j, k) {
    var res = [], suite = [i];
    (function rec(s, r) { if (res.length > 12) { return; } if (r === 0) { if (s === j) { res.push(suite.slice()); } return; } for (var t = 0; t < n; t++) { if (M[s][t]) { suite.push(t); rec(t, r - 1); suite.pop(); } } })(i, k);
    return res;
  }
  function connexe() { var vu = [0], pile = [0], s, t; while (pile.length) { s = pile.pop(); for (t = 0; t < n; t++) { if (M[s][t] && vu.indexOf(t) < 0) { vu.push(t); pile.push(t); } } } return vu.length === n; }
  function afficher() {
    var k = parseInt(sk.value, 10), P = puissance(k), i, j, h = '', mx = 1, nA = 0, tr3 = 0;
    kv.textContent = k;
    for (i = 0; i < n; i++) { for (j = 0; j < n; j++) { mx = Math.max(mx, P[i][j]); if (j > i && M[i][j]) { nA++; } } }
    /* dessin */
    for (i = 0; i < n; i++) { for (j = i + 1; j < n; j++) { if (M[i][j]) { h += '<line x1="' + (xy[i][0] * W).toFixed(1) + '" y1="' + (xy[i][1] * H).toFixed(1) + '" x2="' + (xy[j][0] * W).toFixed(1) + '" y2="' + (xy[j][1] * H).toFixed(1) + '" stroke="#64748B" stroke-width="2.4"/>'; } } }
    for (i = 0; i < n; i++) {
      var on = sel === i, cur = i === cell[0] || i === cell[1];
      h += '<g data-v="' + i + '" style="cursor:pointer"><circle cx="' + (xy[i][0] * W).toFixed(1) + '" cy="' + (xy[i][1] * H).toFixed(1) + '" r="17" fill="' + (on ? MAG : cur ? '#E3EEF8' : '#fff') + '" stroke="' + (on ? MAG : BLEU) + '" stroke-width="2.2"/><text x="' + (xy[i][0] * W).toFixed(1) + '" y="' + (xy[i][1] * H + 5).toFixed(1) + '" text-anchor="middle" font-size="15" font-family="Georgia,serif" fill="' + (on ? '#fff' : BLEU) + '" pointer-events="none">' + (i + 1) + '</text></g>';
    }
    svg.innerHTML = h;
    /* matrice */
    var t = '<table class="mat"><tbody><tr><th></th>';
    for (j = 0; j < n; j++) { t += '<th>' + (j + 1) + '</th>'; }
    t += '</tr>';
    for (i = 0; i < n; i++) {
      t += '<tr><th>' + (i + 1) + '</th>';
      for (j = 0; j < n; j++) {
        var a = Math.min(0.55, 0.55 * P[i][j] / mx), s2 = i === cell[0] && j === cell[1];
        t += '<td data-i="' + i + '" data-j="' + j + '" class="' + (s2 ? 'sel' : '') + (P[i][j] === 0 ? ' nul' : '') + '" style="background:' + (s2 ? '' : 'rgba(0,77,128,' + a.toFixed(2) + ')') + '">' + P[i][j] + '</td>';
      }
      t += '</tr>';
    }
    box.innerHTML = '<p class="mat-titre"><i>M</i><sup>' + k + '</sup></p>' + t + '</tbody></table>';
    var w = marches(cell[0], cell[1], k), c = P[cell[0]][cell[1]];
    val.innerHTML = c === 0 ? 'Aucune marche de longueur ' + k + ' de ' + (cell[0] + 1) + ' vers ' + (cell[1] + 1) + '.' : 'Marches de longueur ' + k + ' de ' + (cell[0] + 1) + ' vers ' + (cell[1] + 1) + ' : <b>' + c + '</b>' + (c <= 12 ? '<br>' + w.map(function (s) { return s.map(function (x) { return x + 1; }).join(' – '); }).join(' &nbsp;;&nbsp; ') : '.');
    var P3 = puissance(3), P2 = puissance(2); for (i = 0; i < n; i++) { tr3 += P3[i][i]; }
    var tr2 = 0; for (i = 0; i < n; i++) { tr2 += P2[i][i]; }
    bil.innerHTML = nA + ' arête' + (nA > 1 ? 's' : '') + ' &nbsp;·&nbsp; tr(M²) = ' + tr2 + ' = 2 × ' + nA + ' &nbsp;·&nbsp; tr(M³) = ' + tr3 + ' = 6 × ' + (tr3 / 6) + ' triangle' + (tr3 / 6 > 1 ? 's' : '') + ' &nbsp;·&nbsp; ' + (connexe() ? 'graphe connexe' : 'graphe non connexe');
  }
  svg.addEventListener('click', function (e) {
    var g = e.target.closest ? e.target.closest('g[data-v]') : null; if (!g) { sel = null; afficher(); return; }
    var v = parseInt(g.getAttribute('data-v'), 10);
    if (sel === null) { sel = v; } else if (sel === v) { sel = null; } else { M[sel][v] = 1 - M[sel][v]; M[v][sel] = M[sel][v]; cell = [sel, v]; sel = null; }
    afficher();
  });
  box.addEventListener('click', function (e) { var td = e.target.closest ? e.target.closest('td') : null; if (!td) { return; } cell = [parseInt(td.getAttribute('data-i'), 10), parseInt(td.getAttribute('data-j'), 10)]; afficher(); });
  sk.addEventListener('input', afficher);
  Array.prototype.forEach.call(document.querySelectorAll('button[data-ma]'), function (b) { b.addEventListener('click', function () { preset(b.getAttribute('data-ma')); }); });
  preset('cycle');
})();
</script>

<div class="bloc bloc-prop">
<div class="bloc-titre">Ce que les puissances de $M$ révèlent</div>

Pour un graphe simple non orienté à $n$ sommets et $|A|$ arêtes&nbsp;:

1. $\operatorname{tr}(M^2) = \sum\_s d(s) = 2\\,|A|$&nbsp;;
2. $\operatorname{tr}(M^3) = 6 \times (\text{nombre de triangles})$&nbsp;;
3. le graphe est connexe si et seulement si tous les coefficients de $(I + M)^{n-1}$ sont strictement positifs.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

(1) $\operatorname{tr}(M^2)$ compte les marches fermées de longueur $2$, c'est-à-dire les allers-retours $s \to t \to s$&nbsp;: il y en a $d(s)$ à partir de $s$. (2) $\operatorname{tr}(M^3)$ compte les marches fermées de longueur $3$. Sans boucle, elles sont forcément de la forme $s \to t \to u \to s$ avec trois sommets distincts, donc ce sont les triangles, chacun étant compté $3 \times 2 = 6$ fois (trois points de départ, deux sens de parcours). (3) Par la formule du binôme, $(I + M)^{n-1} = \sum\_{k=0}^{n-1} \binom{n-1}{k} M^k$, dont les termes sont positifs&nbsp;: le coefficient $(i, j)$ est strictement positif si et seulement s'il existe une marche de longueur au plus $n - 1$ de $i$ vers $j$. Or une marche la plus courte entre deux sommets est un chemin, qui compte au plus $n$ sommets, donc au plus $n - 1$ arêtes. Il y a donc un chemin entre $i$ et $j$ si et seulement si ce coefficient est positif. $\square$

</div>

<details class="encadre">
<summary class="encadre-titre">Le spectre d'un graphe</summary>
<p>La matrice $M$ est symétrique et réelle&nbsp;: d'après le théorème spectral, elle est diagonalisable dans une base orthonormée, avec $n$ valeurs propres réelles $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n$, le <b>spectre</b> du graphe. Comme $\operatorname{tr}(M^k) = \sum_i \lambda_i^k$, ces nombres comptent les marches fermées de toute longueur&nbsp;: le spectre contient donc, par exemple, le nombre de triangles ($\sum_i \lambda_i^3 = 6 \times$ triangles) et le nombre d'arêtes ($\sum_i \lambda_i^2 = 2\,|A|$).</p>
<p>Pour $k$ grand, $M^k$ est dominée par le terme $\lambda_1^k$&nbsp;: le nombre de marches de longueur $k$ croît comme $\lambda_1^k$. La plus grande valeur propre $\lambda_1$ est comprise entre le degré moyen et le degré maximal, et mesure le «&nbsp;taux de croissance&nbsp;» du graphe.</p>
<p>Deux exemples. Le graphe complet $K_n$ (tous les sommets sont reliés) a pour spectre $n - 1$ (une fois) et $-1$ ($n - 1$ fois)&nbsp;; pour $K_4$, $\operatorname{tr}(M^3) = 3^3 + 3 \times (-1)^3 = 24$, soit bien $6 \times 4$ triangles. Le cycle $C_n$ a pour valeurs propres $2\cos(2\pi j / n)$, pour $j = 0, \dots, n - 1$&nbsp;; elles sont toutes comprises entre $-2$ et $2$, comme pour tout graphe de degré maximal $2$.</p>
<p>Enfin, un graphe connexe est <b>biparti</b> (ses sommets se répartissent en deux groupes, toute arête reliant les deux groupes) si et seulement si son spectre est symétrique par rapport à $0$, c'est-à-dire si $-\lambda_1$ est aussi valeur propre. Cette propriété jouera un rôle ci-dessous.</p>
</details>

## Graphes, matrices et chaînes de Markov

Un graphe est un dessin, une matrice est un tableau de nombres, une chaîne de Markov est un jeton qui saute au hasard de case en case. Ce sont trois façons de regarder le même objet, et chacune rend facile ce que les autres cachent. Le dessin donne l'intuition, la matrice donne le calcul, le jeton donne le sens probabiliste. Le passage de l'un à l'autre tient en une phrase&nbsp;: **suivre un marcheur au hasard sur un graphe, c'est multiplier par une matrice** (la matrice d'adjacence, divisée par les degrés).

### Marcher au hasard sur un graphe

Posons un marcheur sur un sommet d'un graphe connexe. À chaque pas, il choisit au hasard l'une des arêtes qui en partent, toutes avec la même probabilité, et la traverse. Depuis un sommet de degré $d(s)$, il va donc vers chacun de ses voisins avec la probabilité $1 / d(s)$. Le marcheur n'a pas de mémoire&nbsp;: sa position à l'instant suivant ne dépend que de sa position actuelle. C'est la définition d'une chaîne de Markov (voir la page [Chaînes de Markov](/maths/proba/markov/)), dont les états sont les sommets du graphe.

<div class="bloc bloc-def">
<div class="bloc-titre">Matrice de transition d'un graphe</div>

Soit $G$ un graphe sans sommet isolé, de matrice d'adjacence $M$, et $D$ la matrice diagonale des degrés, $D = \operatorname{diag}\big(d(1), \dots, d(n)\big)$. La **matrice de transition** de la marche aléatoire sur $G$ est

<p style="text-align:center">$\displaystyle P = D^{-1} M, \qquad p_{st} = \frac{m_{st}}{d(s)}.$</p>

C'est une matrice **stochastique**&nbsp;: ses coefficients sont positifs et la somme de chaque ligne vaut $1$.

</div>

Diviser la ligne $s$ de $M$ par $d(s)$ transforme une ligne de $0$ et de $1$ en une loi de probabilité&nbsp;: c'est exactement la normalisation qui rend la somme égale à $1$. Voici l'exemple du chemin à trois sommets, $1 - 2 - 3$&nbsp;:

<p style="text-align:center">$\displaystyle M = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}, \quad D = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \quad P = D^{-1} M = \begin{pmatrix} 0 & 1 & 0 \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} \\ 0 & 1 & 0 \end{pmatrix}.$</p>

Depuis les extrémités, le marcheur n'a qu'un choix&nbsp;; depuis le sommet central, il tire à pile ou face.

<div class="bloc bloc-theo">
<div class="bloc-titre">Probabilités d'une marche</div>

Pour tout $k \geq 0$, le coefficient $(s, t)$ de $P^k$ est la probabilité que le marcheur parti de $s$ soit en $t$ après $k$ pas. Si $\mu\_0$ est la loi de la position initiale, écrite en vecteur ligne, la loi après $k$ pas est

<p style="text-align:center">$\displaystyle \mu_k = \mu_0\, P^k, \qquad \text{soit} \qquad \mu_{k+1} = \mu_k\, P.$</p>

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Si $\mu\_k(s)$ désigne la probabilité d'être en $s$ à l'instant $k$, la formule des probabilités totales donne $\mu\_{k+1}(t) = \sum\_s \mu\_k(s)\\,p\_{st}$, c'est-à-dire $\mu\_{k+1} = \mu\_k P$. Une récurrence immédiate conduit à $\mu\_k = \mu\_0 P^k$. En prenant pour $\mu\_0$ la loi qui vaut $1$ en $s$ et $0$ ailleurs, on obtient que la ligne $s$ de $P^k$ est la loi de la position après $k$ pas. $\square$

</div>

La démonstration est la même que pour $M^k$&nbsp;: dans les deux cas, on décompose une marche de longueur $k + 1$ en une marche de longueur $k$ suivie d'un pas. La différence est dans ce que l'on additionne. Le coefficient de $M^k$ **compte** les marches. Celui de $P^k$ les **pèse**&nbsp;: chaque marche $s\_0 \to s\_1 \to \dots \to s\_k$ vaut $\dfrac{1}{d(s\_0)\\,d(s\_1) \cdots d(s\_{k-1})}$, la probabilité de faire exactement ces choix, et le coefficient est la somme de ces poids.

Voici le dictionnaire qui relie les trois langages.

<table class="dico">
<thead><tr><th>Graphe</th><th>Algèbre linéaire</th><th>Chaîne de Markov</th></tr></thead>
<tbody>
<tr><td data-l="Graphe">un sommet</td><td data-l="Algèbre linéaire">un indice de ligne et de colonne</td><td data-l="Chaîne de Markov">un état</td></tr>
<tr><td data-l="Graphe">une arête entre $s$ et $t$</td><td data-l="Algèbre linéaire">$m_{st} = m_{ts} = 1$</td><td data-l="Chaîne de Markov">un saut possible de $s$ vers $t$, et de $t$ vers $s$</td></tr>
<tr><td data-l="Graphe">le degré $d(s)$</td><td data-l="Algèbre linéaire">la somme de la ligne $s$ de $M$</td><td data-l="Chaîne de Markov">le nombre de choix du marcheur, chacun de probabilité $1 / d(s)$</td></tr>
<tr><td data-l="Graphe">une marche de longueur $k$</td><td data-l="Algèbre linéaire">un terme du produit $M^k$</td><td data-l="Chaîne de Markov">une trajectoire de $k$ pas</td></tr>
<tr><td data-l="Graphe">le nombre de marches de $s$ à $t$</td><td data-l="Algèbre linéaire">le coefficient $(M^k)_{st}$</td><td data-l="Chaîne de Markov">la probabilité $(P^k)_{st}$, somme des marches pondérées</td></tr>
<tr><td data-l="Graphe">un graphe connexe</td><td data-l="Algèbre linéaire">$1$ est valeur propre simple de $P$</td><td data-l="Chaîne de Markov">une chaîne irréductible (tous les états communiquent)</td></tr>
<tr><td data-l="Graphe">un graphe biparti</td><td data-l="Algèbre linéaire">$-1$ est valeur propre de $P$</td><td data-l="Chaîne de Markov">une chaîne périodique (de période $2$)</td></tr>
<tr><td data-l="Graphe">les degrés</td><td data-l="Algèbre linéaire">un vecteur propre à gauche de $P$ pour la valeur propre $1$</td><td data-l="Chaîne de Markov">la loi stationnaire $\pi$</td></tr>
<tr><td data-l="Graphe">un goulot d'étranglement</td><td data-l="Algèbre linéaire">$\lambda_2$ proche de $1$ (petit trou spectral)</td><td data-l="Chaîne de Markov">un mélange lent</td></tr>
</tbody>
</table>

Dans les ouvrages de probabilités, la loi est écrite en vecteur ligne et la matrice agit à droite, comme ici. En algèbre linéaire, on écrit plutôt les vecteurs en colonne et la matrice agit à gauche&nbsp;; il suffit alors de transposer, et $P^{\top}$ remplace $P$.

### Où la marche se stabilise

Laissons le marcheur errer longtemps. Sa position devient de moins en moins prévisible, mais pas uniforme&nbsp;: un sommet d'où partent beaucoup d'arêtes est aussi un sommet où l'on arrive par beaucoup d'arêtes, et le marcheur y passe plus de temps. Le calcul est étonnamment simple.

<div class="bloc bloc-theo">
<div class="bloc-titre">Loi stationnaire d'une marche sur un graphe</div>

Sur un graphe connexe, la loi de probabilité $\pi$ définie par

<p style="text-align:center">$\displaystyle \pi(s) = \frac{d(s)}{2\,|A|}$</p>

est **stationnaire**&nbsp;: $\pi P = \pi$. Si le marcheur est réparti selon $\pi$ à un instant, il l'est encore à tous les instants suivants.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Le nombre $\pi(s)$ est positif et $\sum\_s \pi(s) = 1$ d'après le lemme des poignées de main. Pour un sommet $t$,

<p style="text-align:center">$\displaystyle (\pi P)(t) = \sum_{s} \frac{d(s)}{2\,|A|}\cdot\frac{m_{st}}{d(s)} = \frac{1}{2\,|A|} \sum_{s} m_{st} = \frac{d(t)}{2\,|A|} = \pi(t).$</p>

La troisième égalité utilise la symétrie de $M$&nbsp;: la somme de la colonne $t$ est le degré de $t$. $\square$

</div>

Le calcul montre aussi que $\pi(s)\\,p\_{st} = \dfrac{m\_{st}}{2\\,|A|} = \pi(t)\\,p\_{ts}$&nbsp;: à l'équilibre, chaque arête est empruntée aussi souvent dans un sens que dans l'autre. Cette propriété, appelée **réversibilité**, tient à ce que le graphe n'est pas orienté. Elle entraîne que le temps moyen mis par un marcheur pour revenir à son point de départ $s$ vaut $1 / \pi(s) = 2\\,|A| / d(s)$&nbsp;: plus un sommet est isolé, plus ses visites sont rares et espacées (voir la section [Revenir chez soi](/maths/proba/markov/#revenir-chez-soi) de la page sur les chaînes de Markov).

Reste à savoir si la loi du marcheur *converge* vers $\pi$, et à quelle vitesse. Pour cela, il faut regarder le spectre de $P$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Convergence vers la loi stationnaire</div>

Les valeurs propres de $P$ sont réelles, comprises entre $-1$ et $1$&nbsp;: $1 = \lambda\_1 \geq \lambda\_2 \geq \dots \geq \lambda\_n \geq -1$. Pour un graphe connexe, $\lambda\_2 < 1$, et

- si le graphe n'est **pas biparti**, alors $\lambda\_n > -1$, et pour toute loi initiale $\mu\_0$, $\mu\_k$ tend vers $\pi$ à vitesse géométrique&nbsp;: la distance entre $\mu\_k$ et $\pi$ est majorée par $C\\,\lambda\_\*^{\\,k}$, où $\lambda\_\* = \max(|\lambda\_2|, |\lambda\_n|) < 1$ et $C$ est une constante qui dépend du graphe&nbsp;;
- si le graphe est **biparti**, alors $\lambda\_n = -1$&nbsp;: le marcheur alterne entre les deux groupes de sommets, et $\mu\_k$ n'a pas de limite (sauf si $\mu\_0$ place exactement la moitié de la masse dans chacun des deux groupes).

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration (idée)</div>

La matrice $S = D^{-1/2} M D^{-1/2}$ est symétrique réelle, donc diagonalisable dans une base orthonormée $(v\_1, \dots, v\_n)$, avec des valeurs propres réelles $\lambda\_i$. Comme $P = D^{-1/2}\\, S\\, D^{1/2}$, la matrice $P$ a les mêmes valeurs propres, et

<p style="text-align:center">$\displaystyle P^k = \sum_{i=1}^{n} \lambda_i^{\,k}\; D^{-1/2} v_i v_i^{\top} D^{1/2}.$</p>

Pour $\lambda\_1 = 1$, on vérifie que $v\_1 = D^{1/2}\mathbf{1} / \sqrt{2|A|}$ convient, et le terme correspondant est la matrice dont toutes les lignes valent $\pi$. Les autres termes sont multipliés par $\lambda\_i^k$&nbsp;: ils s'éteignent comme $\lambda\_\*^k$ si $|\lambda\_i| < 1$ pour tout $i \ge 2$. La connexité équivaut à $\lambda\_2 < 1$, et pour un graphe connexe on a $\lambda\_n = -1$ si et seulement si le graphe est biparti&nbsp;: un vecteur propre pour $-1$ vaut $+1$ sur un groupe de sommets et $-1$ sur l'autre. $\square$

</div>

L'animation suivante fait marcher au hasard un grand nombre de marcheurs sur un petit graphe. Chaque disque est proportionnel à la proportion de marcheurs présents, et le cercle en pointillés indique la valeur de $\pi$. Le graphique du bas montre la distance à la loi stationnaire, en échelle logarithmique&nbsp;: elle décroît selon une droite, de pente $\log \lambda\_\*$.

<div class="fig">
<div class="fig-titre">Une marche aléatoire sur un graphe</div>
<p class="fig-ctl"><label for="mk-g">Graphe&nbsp;:</label><select id="mk-g" class="sel-seul"><option value="halteres">haltère (deux triangles)</option><option value="chemin6">chemin à six sommets</option><option value="cycle6">cycle à six sommets</option><option value="cycle5">cycle à cinq sommets</option><option value="etoile">étoile</option><option value="petersen">graphe de Petersen</option></select></p>
<p class="fig-ctl"><label class="case"><input type="checkbox" id="mk-lazy"> marche paresseuse (on reste sur place une fois sur deux)</label></p>
<svg id="mk-svg" viewBox="0 0 320 230" role="img" aria-label="Un graphe sur lequel une population de marcheurs se répartit : chaque disque est proportionnel à la proportion de marcheurs présents, le cercle en pointillés indique la loi stationnaire" style="max-width:380px;touch-action:manipulation;"></svg>
<svg id="mk-plot" viewBox="0 0 320 162" role="img" aria-label="Distance à la loi stationnaire en fonction du nombre de pas, en échelle logarithmique" style="max-width:380px;"></svg>
<p class="fig-ctl"><button type="button" id="mk-1">+ 1 pas</button><button type="button" id="mk-go">▶ Lancer</button><button type="button" id="mk-r">Recommencer</button></p>
<p class="fig-val" id="mk-val"></p>
<p class="fig-val note">Cliquer sur un sommet pour y placer tous les marcheurs au départ.</p>
</div>
<script>
(function () {
  var sel = document.getElementById('mk-g'), lazy = document.getElementById('mk-lazy'), svg = document.getElementById('mk-svg'), plot = document.getElementById('mk-plot'), val = document.getElementById('mk-val'), bGo = document.getElementById('mk-go');
  var W = 320, H = 230, BLEU = '#004D80', MAG = '#970E53', g, n, deg, M, P, pi, mu, hist, start = 0, lam = [], minuteur = null, NMAX = 40;
  function construire() {
    g = GR.graphes[sel.value]; n = g.n; M = GR.matriceAdj(g); deg = M.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); });
    var tot = deg.reduce(function (a, b) { return a + b; }, 0), i, j, z = lazy.checked;
    P = []; pi = [];
    for (i = 0; i < n; i++) { pi.push(deg[i] / tot); P.push([]); for (j = 0; j < n; j++) { P[i].push((z ? 0.5 : 1) * M[i][j] / deg[i] + (z && i === j ? 0.5 : 0)); } }
    var S = [], x; for (i = 0; i < n; i++) { S.push([]); for (j = 0; j < n; j++) { S[i].push(M[i][j] / Math.sqrt(deg[i] * deg[j])); } }
    lam = GR.valeursPropres(S).map(function (v) { return z ? (1 + v) / 2 : v; });
    start = Math.min(start, n - 1); remise();
  }
  function remise() { arreter(); mu = []; for (var i = 0; i < n; i++) { mu.push(i === start ? 1 : 0); } hist = [tv()]; dessiner(); }
  function tv() { var s = 0, i; for (i = 0; i < n; i++) { s += Math.abs(mu[i] - pi[i]); } return s / 2; }
  function pas() { var m = [], i, j, s; for (j = 0; j < n; j++) { s = 0; for (i = 0; i < n; i++) { s += mu[i] * P[i][j]; } m.push(s); } mu = m; hist.push(tv()); dessiner(); }
  function arreter() { if (minuteur) { clearInterval(minuteur); minuteur = null; } bGo.textContent = '▶ Lancer'; }
  function rayon(p) { return 3 + 22 * Math.sqrt(p); }
  function dessiner() {
    var h = '', i, j, k = hist.length - 1;
    for (i = 0; i < n; i++) { for (j = i + 1; j < n; j++) { if (M[i][j]) { h += '<line x1="' + (g.xy[i][0] * W).toFixed(1) + '" y1="' + (g.xy[i][1] * H).toFixed(1) + '" x2="' + (g.xy[j][0] * W).toFixed(1) + '" y2="' + (g.xy[j][1] * H).toFixed(1) + '" stroke="#94A3B8" stroke-width="2"/>'; } } }
    for (i = 0; i < n; i++) {
      var x = g.xy[i][0] * W, y = g.xy[i][1] * H;
      h += '<g data-v="' + i + '" style="cursor:pointer"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="24" fill="#fff" fill-opacity="0.01"/>';
      h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rayon(pi[i]).toFixed(1) + '" fill="none" stroke="' + MAG + '" stroke-width="1.6" stroke-dasharray="3 3"/>';
      h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rayon(mu[i]).toFixed(1) + '" fill="' + BLEU + '" fill-opacity="0.8"/>';
      h += '<text x="' + x.toFixed(1) + '" y="' + (y + Math.max(rayon(pi[i]), rayon(mu[i])) + 11).toFixed(1) + '" text-anchor="middle" font-size="10" font-family="Georgia,serif" fill="#334155" paint-order="stroke" stroke="#fff" stroke-width="3">' + Math.round(100 * mu[i]) + ' %</text></g>';
    }
    svg.innerHTML = h;
    /* graphique : distance à pi, échelle logarithmique */
    var X0 = 38, X1 = 310, Y0 = 12, Y1 = 125, d = '', ref = '', ls = Math.max(Math.abs(lam[1]), Math.abs(lam[n - 1])), t = '', e;
    function px(s) { return X0 + (X1 - X0) * s / NMAX; }
    function py(v) { return Y1 - (Y1 - Y0) * Math.max(0, Math.min(1, (Math.log10(Math.max(v, 1e-6)) + 6) / 6)); }
    t += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - Y0) + '" fill="#F8FAFC" stroke="#CBD5E1"/>';
    for (e = 0; e <= 6; e += 2) { t += '<line x1="' + X0 + '" y1="' + py(Math.pow(10, -e)) + '" x2="' + X1 + '" y2="' + py(Math.pow(10, -e)) + '" stroke="#E6ECF3"/><text x="' + (X0 - 4) + '" y="' + (py(Math.pow(10, -e)) + 3.5) + '" text-anchor="end" font-size="10" font-family="Georgia,serif" fill="#64748B">' + (e === 0 ? '1' : '10<tspan baseline-shift="super" font-size="7">−' + e + '</tspan>') + '</text>'; }
    for (e = 0; e <= NMAX; e += 10) { t += '<text x="' + px(e) + '" y="' + (Y1 + 13) + '" text-anchor="middle" font-size="10" font-family="Georgia,serif" fill="#64748B">' + e + '</text>'; }
    t += '<text x="' + X1 + '" y="' + (Y1 + 26) + '" text-anchor="end" font-size="10" font-family="Georgia,serif" fill="#64748B" font-style="italic">nombre de pas</text><text x="' + (X1 - 4) + '" y="' + (Y0 + 12) + '" text-anchor="end" font-size="10" font-family="Georgia,serif" fill="#64748B" font-style="italic">distance à π</text>';
    for (e = 0; e <= NMAX; e++) { ref += (e ? 'L' : 'M') + px(e).toFixed(1) + ',' + py(hist[0] * Math.pow(ls, e)).toFixed(1); }
    t += '<path d="' + ref + '" fill="none" stroke="' + MAG + '" stroke-width="1.6" stroke-dasharray="4 3"/>';
    for (e = 0; e < hist.length && e <= NMAX; e++) { d += (e ? 'L' : 'M') + px(e).toFixed(1) + ',' + py(hist[e]).toFixed(1); }
    t += '<path d="' + d + '" fill="none" stroke="' + BLEU + '" stroke-width="2.4"/><circle cx="' + px(Math.min(k, NMAX)).toFixed(1) + '" cy="' + py(hist[Math.min(k, NMAX)]).toFixed(1) + '" r="3.5" fill="' + BLEU + '"/>';
    plot.innerHTML = t;
    var fr = GR.fr;
    val.innerHTML = 'Pas ' + k + ' &nbsp;·&nbsp; distance à π : ' + (hist[k] < 1e-6 ? '< 10<sup>−6</sup>' : fr(hist[k], 4)) + '<br>λ₂ = ' + fr(lam[1], 3) + ', λ<sub>n</sub> = ' + fr(lam[n - 1], 3) + ' &nbsp;·&nbsp; λ* = ' + fr(ls, 3) + (ls > 0.9999 ? ' : pas de convergence' : ' (tirets : distance initiale × λ*<sup>k</sup>)');
  }
  svg.addEventListener('click', function (e) { var gg = e.target.closest ? e.target.closest('g[data-v]') : null; if (!gg) { return; } start = parseInt(gg.getAttribute('data-v'), 10); remise(); });
  document.getElementById('mk-1').addEventListener('click', function () { arreter(); if (hist.length <= NMAX) { pas(); } });
  bGo.addEventListener('click', function () { if (minuteur) { arreter(); return; } if (hist.length > NMAX) { remise(); } bGo.textContent = '❚❚ Pause'; minuteur = setInterval(function () { if (hist.length > NMAX) { arreter(); return; } pas(); }, 300); });
  document.getElementById('mk-r').addEventListener('click', remise);
  sel.addEventListener('change', function () { start = 0; construire(); });
  lazy.addEventListener('change', construire);
  construire();
})();
</script>

Trois observations à faire avec l'animation. Sur le **cycle à six sommets** (biparti), la distance ne décroît jamais&nbsp;: la loi oscille. La case «&nbsp;marche paresseuse&nbsp;» corrige cela en imposant au marcheur de rester sur place une fois sur deux, ce qui remplace $P$ par $(I + P)/2$ et ses valeurs propres $\lambda$ par $(1 + \lambda)/2$, toutes positives. Sur l'**haltère** (deux triangles reliés par un seul pont), la convergence est lente, parce que le pont est un goulot d'étranglement&nbsp;: $\lambda\_2$ est proche de $1$. Enfin, sur l'**étoile**, la loi stationnaire donne la moitié du temps au centre, qui possède à lui seul la moitié des arêtes.

<details class="encadre">
<summary class="encadre-titre">Le laplacien&nbsp;: la chaleur sur un graphe</summary>
<p>À la matrice d'adjacence s'ajoute une autre matrice naturelle, le <b>laplacien</b> $L = D - M$. Pour un vecteur $x$ (une valeur $x_s$ attachée à chaque sommet, par exemple une température), $x^{\top} L\, x = \sum_{\{s,t\} \in A} (x_s - x_t)^2$&nbsp;: c'est la somme des carrés des écarts le long des arêtes. Elle ne s'annule que si $x$ est constant sur chaque composante connexe, de sorte que la multiplicité de la valeur propre $0$ de $L$ est le <b>nombre de composantes connexes</b> du graphe.</p>
<p>L'équation $\dot{x} = -L x$ est l'équation de la chaleur sur le graphe&nbsp;: chaque sommet se réchauffe ou se refroidit selon l'écart avec ses voisins, et les températures s'égalisent. C'est la version discrète de $\partial_t u = \Delta u$, d'où le nom de laplacien. La marche aléatoire en est l'incarnation probabiliste&nbsp;: $I - P = D^{-1} L$.</p>
<p>Enfin, le théorème de Kirchhoff (ou «&nbsp;théorème de l'arbre couvrant matriciel&nbsp;») affirme que le nombre d'arbres couvrants d'un graphe est le déterminant de $L$ privée d'une ligne et de la colonne de même indice. Pour $K_4$, ce déterminant vaut $16$, ce que l'on retrouve ci-dessous avec la formule de Cayley.</p>
</details>

### PageRank : un graphe orienté

Le web est un graphe orienté gigantesque&nbsp;: les pages en sont les sommets, et un lien de la page $i$ vers la page $j$ est un arc. Comment classer les pages par importance&nbsp;? Sergey Brin et Larry Page proposent en 1998 une idée de marche aléatoire&nbsp;: un internaute suit au hasard les liens d'une page à l'autre, et l'importance d'une page est la proportion du temps qu'il y passe, c'est-à-dire sa probabilité stationnaire.

Il y a deux obstacles. Une page sans lien sortant bloque l'internaute, et un groupe de pages qui ne se renvoient qu'entre elles le piège. Brin et Page les contournent ainsi&nbsp;: avec probabilité $d$ (en pratique $0{,}85$), l'internaute suit un lien au hasard&nbsp;; avec probabilité $1 - d$, il s'ennuie et saute vers une page quelconque, tirée uniformément parmi les $n$ pages. Si $P$ est la matrice de transition du web (une page sans lien sortant est reliée à toutes les pages), la **matrice de Google** est

<p style="text-align:center">$\displaystyle G = d\,P + \frac{1 - d}{n}\,\mathbf{1}\mathbf{1}^{\top}.$</p>

Tous ses coefficients sont strictement positifs&nbsp;: d'après le théorème de Perron-Frobenius, $G$ admet une unique loi stationnaire $\pi$, vers laquelle la loi de l'internaute converge à vitesse au moins $d^k$, quelle que soit sa page de départ. Ce vecteur $\pi$ est le **PageRank**. Il se calcule en itérant la multiplication par $G$, une cinquantaine de fois suffisent&nbsp;: $0{,}85^{50} \approx 3 \times 10^{-4}$.

Dans l'animation suivante, cliquer sur deux pages permet d'ajouter ou de supprimer un lien. Les pages D et E se renvoient l'une à l'autre sans jamais ressortir&nbsp;: sans téléportation ($d = 1$), elles absorbent tout le PageRank.

<div class="fig">
<div class="fig-titre">PageRank sur un petit web</div>
<svg id="pr-svg" viewBox="0 0 320 250" role="img" aria-label="Un petit web de six pages reliées par des liens orientés ; la taille de chaque page est proportionnelle à son PageRank" style="max-width:380px;touch-action:manipulation;"></svg>
<p class="fig-ctl"><label for="pr-d">Probabilité de suivre un lien $d$ = <span id="pr-dv" class="badge"></span></label><input type="range" id="pr-d" min="0" max="1" step="0.05" value="0.85"></p>
<p class="fig-ctl"><button type="button" id="pr-r">Remettre le web initial</button></p>
<p class="fig-val" id="pr-val"></p>
<p class="fig-val note">Cliquer sur une page puis sur une autre pour ajouter ou supprimer un lien de la première vers la seconde.</p>
</div>
<script>
(function () {
  var svg = document.getElementById('pr-svg'), val = document.getElementById('pr-val'), sd = document.getElementById('pr-d'), dv = document.getElementById('pr-dv');
  var n = 6, W = 320, H = 250, xy = GR.cercle(n, 0.36, 0.5, 0.5), NOM = 'ABCDEF', L, sel = null, BLEU = '#004D80', MAG = '#970E53', rang = [];
  var INIT = [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 3], [5, 0], [5, 2]];
  function init() { var i, j; L = []; for (i = 0; i < n; i++) { L.push([]); for (j = 0; j < n; j++) { L[i].push(0); } } INIT.forEach(function (e) { L[e[0]][e[1]] = 1; }); sel = null; calculer(); }
  function calculer() {
    var d = parseFloat(sd.value), p = [], i, j, it, nv, sortie = L.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); }), prec;
    for (i = 0; i < n; i++) { p.push(1 / n); }
    for (it = 0; it < 300; it++) {
      prec = p; nv = []; var vide = 0;
      for (i = 0; i < n; i++) { if (sortie[i] === 0) { vide += prec[i]; } }
      for (j = 0; j < n; j++) { var s = vide / n; for (i = 0; i < n; i++) { if (L[i][j]) { s += prec[i] / sortie[i]; } } nv.push(d * s + (1 - d) / n); }
      p = nv;
    }
    var q = []; for (i = 0; i < n; i++) { q.push((p[i] + prec[i]) / 2); }
    rang = q; dessiner(); legende();
  }
  function legende() {
    var ordre = rang.map(function (v, i) { return i; }).sort(function (a, b) { return rang[b] - rang[a]; });
    dv.textContent = GR.fr(parseFloat(sd.value), 2);
    val.innerHTML = 'Classement&nbsp;: ' + ordre.map(function (i) { return '<b>' + NOM[i] + '</b> ' + GR.fr(100 * rang[i], 1) + '&nbsp;%'; }).join(' &nbsp;>&nbsp; ');
  }
  function rayon(p) { return 9 + 30 * Math.sqrt(p); }
  function dessiner() {
    var h = '<defs><marker id="pr-fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#64748B"/></marker></defs>', i, j;
    for (i = 0; i < n; i++) {
      for (j = 0; j < n; j++) {
        if (!L[i][j]) { continue; }
        var x1 = xy[i][0] * W, y1 = xy[i][1] * H, x2 = xy[j][0] * W, y2 = xy[j][1] * H, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux, b = 14;
        var r1 = rayon(rang[i]) + 2, r2 = rayon(rang[j]) + 5;
        var ax = x1 + ux * r1 + nx * 4, ay = y1 + uy * r1 + ny * 4, bx = x2 - ux * r2 + nx * 4, by = y2 - uy * r2 + ny * 4, cx = (x1 + x2) / 2 + nx * b, cy = (y1 + y2) / 2 + ny * b;
        h += '<path d="M' + ax.toFixed(1) + ',' + ay.toFixed(1) + ' Q' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + bx.toFixed(1) + ',' + by.toFixed(1) + '" fill="none" stroke="#64748B" stroke-width="1.8" marker-end="url(#pr-fl)"/>';
      }
    }
    for (i = 0; i < n; i++) {
      var x = xy[i][0] * W, y = xy[i][1] * H, on = sel === i;
      h += '<g data-v="' + i + '" style="cursor:pointer"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rayon(rang[i]).toFixed(1) + '" fill="' + (on ? MAG : BLEU) + '" fill-opacity="' + (on ? 1 : 0.82) + '" stroke="' + (on ? MAG : BLEU) + '" stroke-width="2"/><text x="' + x.toFixed(1) + '" y="' + (y + 5).toFixed(1) + '" text-anchor="middle" font-size="15" font-weight="bold" font-family="Georgia,serif" fill="#fff" pointer-events="none">' + NOM[i] + '</text></g>';
    }
    svg.innerHTML = h;
  }
  svg.addEventListener('click', function (e) {
    var g = e.target.closest ? e.target.closest('g[data-v]') : null; if (!g) { sel = null; dessiner(); return; }
    var v = parseInt(g.getAttribute('data-v'), 10);
    if (sel === null) { sel = v; dessiner(); } else if (sel === v) { sel = null; dessiner(); } else { L[sel][v] = 1 - L[sel][v]; sel = null; calculer(); }
  });
  sd.addEventListener('input', calculer);
  document.getElementById('pr-r').addEventListener('click', init);
  init();
})();
</script>

## Jeu de Nim

Un jeu à deux joueurs, sans hasard, où l'on joue à tour de rôle, avec les mêmes coups permis aux deux adversaires, se dessine comme un graphe orienté&nbsp;: les **sommets** sont les positions, et un **arc** relie deux positions quand un coup permet de passer de l'une à l'autre. Celui qui ne peut plus jouer a perdu. Dans le **jeu de Nim**, on dispose plusieurs tas d'allumettes&nbsp;; à son tour, on retire autant d'allumettes que l'on veut, mais dans un seul tas. Celui qui prend la dernière allumette gagne.

Si le graphe n'a pas de cycle (la partie finit forcément), on classe les positions de proche en proche, en partant de celles où l'on ne peut plus jouer. Une position est **perdante** (pour celui qui doit jouer) si tous les coups mènent à une position gagnante, ce qui est vrai à vide s'il n'y a aucun coup&nbsp;; elle est **gagnante** s'il existe un coup menant à une position perdante. La stratégie gagnante consiste donc à toujours jouer vers une position perdante.

Pour Nim, le classement est étonnamment simple. L'**addition de Nim** $a \oplus b$ de deux entiers est l'addition en base $2$ sans retenue (le «&nbsp;ou exclusif&nbsp;»)&nbsp;: $3 \oplus 5 = 011\_2 \oplus 101\_2 = 110\_2 = 6$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Bouton</div>

Une position de Nim à tas de tailles $n\_1, \dots, n\_k$ est perdante pour le joueur qui doit jouer si et seulement si $n\_1 \oplus n\_2 \oplus \dots \oplus n\_k = 0$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Notons $s = n\_1 \oplus \dots \oplus n\_k$. Il suffit de vérifier deux choses. (i) Depuis une position avec $s = 0$, tout coup donne $s \neq 0$&nbsp;: changer la taille d'un seul tas change son écriture binaire, donc change $s$. (ii) Depuis une position avec $s \neq 0$, il existe un coup vers $s = 0$&nbsp;: on repère le bit de poids le plus fort de $s$, on choisit un tas $n\_i$ dont l'écriture binaire contient ce bit (il y en a un, sinon le bit ne figurerait pas dans $s$), et on le remplace par $n\_i \oplus s$, qui est strictement plus petit que $n\_i$ puisque le bit le plus fort modifié passe de $1$ à $0$. Les positions terminales (tous les tas vides) ont $s = 0$, donc les positions avec $s = 0$ sont bien les perdantes. $\square$

</div>

Par exemple, la position $(3, 4, 5)$ a pour somme de Nim $011\_2 \oplus 100\_2 \oplus 101\_2 = 010\_2 = 2 \neq 0$&nbsp;: elle est gagnante. Pour la quitter, on remplace $3$ par $3 \oplus 2 = 1$, ce qui donne $(1, 4, 5)$, de somme $001\_2 \oplus 100\_2 \oplus 101\_2 = 0$.

Utilisation des graphes dans la théorie des jeux de Nim.

{{< youtube-plus id="2jahbr5wMHk" ratio="16x9" width="800px" rounded=true shadow=true >}}

<details class="encadre">
<summary class="encadre-titre">Sprague et Grundy&nbsp;: tout jeu impartial est un tas de Nim</summary>
<p>Roland Sprague (1935) et Patrick Grundy (1939) ont montré que Nim est le modèle universel des jeux impartiaux (mêmes coups pour les deux joueurs, la dernière personne à jouer gagne). On attache à chaque position $p$ son <b>nombre de Grundy</b> $g(p)$, défini de proche en proche par $g(p) = \operatorname{mex}\{g(q) : q \text{ successeur de } p\}$, où $\operatorname{mex}$ est le plus petit entier naturel absent de l'ensemble. Une position est perdante si et seulement si $g(p) = 0$, et tout jeu impartial est équivalent à un tas de Nim de $g(p)$ allumettes.</p>
<p>Si l'on joue simultanément à deux jeux, en choisissant à chaque tour dans lequel jouer, le nombre de Grundy de l'ensemble est $g_1 \oplus g_2$. C'est pourquoi la somme de Nim gouverne tous les jeux de ce type, jusqu'aux jeux à l'allure bien plus compliquée (Kayles, jeux de cueillette de cases, etc.).</p>
</details>

## Combinatoire

Graphes et combinatoire

{{< youtube-plus id="U2ClKgKEoyo" ratio="16x9" width="800px" rounded=true shadow=true >}}

Le dénombrement des arbres (formule de Cayley et codage de Prüfer) est repris dans les prolongements ci-dessous.

## Chemin hamiltonien

Petit jeu sur un graphe inventé par Hamilton en 1857, le «&nbsp;jeu icosien&nbsp;». Le but est de trouver un <i>cycle hamiltonien</i>&nbsp;: visiter une seule fois chaque ville avant de revenir à la ville de départ. Les vingt villes sont les sommets d'un dodécaèdre régulier&nbsp;: le plateau de Hamilton n'est autre que ce solide vu en perspective à travers l'une de ses faces, comme le montre le bouton «&nbsp;Gonfler en dodécaèdre&nbsp;». Si le défi n'est pas suffisant, laissez l'ordinateur imposer les cinq premières villes, comme le proposait Hamilton.

<div class="anim" data-anim="icosien"></div>
{{< script "js/fin-partie.js" >}}
{{< script "js/icosien3d.js" "module" >}}

Le jeu est repris sur la page [Graphes](/info/algorithmique/graphes/#euler-facile-hamilton-difficile) de la partie algorithmique.

Contrairement au critère d'Euler, qui se vérifie en comptant les degrés, on ne connaît aucune condition simple et nécessaire pour qu'un graphe possède un cycle hamiltonien&nbsp;: décider s'il en existe un est un problème NP-complet. Il existe en revanche des conditions *suffisantes*.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Dirac</div>

Soit $G$ un graphe simple à $n \geq 3$ sommets. Si tout sommet a un degré supérieur ou égal à $n / 2$, alors $G$ possède un cycle hamiltonien.

</div>

Le théorème (démontré par Gabriel Dirac en 1952) dit qu'un graphe suffisamment dense est forcément hamiltonien. Le dodécaèdre ne le vérifie pas, puisque ses sommets sont de degré $3$ pour $n = 20$&nbsp;: la condition est suffisante, pas nécessaire.

## Prolongements

### Les arbres

Un **arbre** est un graphe connexe sans cycle&nbsp;: un réseau minimal, où l'on peut aller d'un point à un autre d'une seule façon. Les arbres sont les squelettes de tous les graphes connexes (un *arbre couvrant* est un arbre qui touche tous les sommets) et l'on en croise partout&nbsp;: arborescences de fichiers, arbres généalogiques, arbres de décision.

<div class="bloc bloc-prop">
<div class="bloc-titre">Arbres et nombre d'arêtes</div>

Un arbre à $n$ sommets a exactement $n - 1$ arêtes. Réciproquement, un graphe connexe à $n$ sommets et $n - 1$ arêtes est un arbre.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Un arbre à au moins deux sommets possède une **feuille** (un sommet de degré $1$)&nbsp;: les deux extrémités d'un chemin de longueur maximale en sont, car tout autre voisin créerait un chemin plus long ou un cycle. Retirer une feuille et son arête donne encore un arbre, à un sommet de moins. Par récurrence, comme l'arbre réduit à un sommet n'a aucune arête, un arbre à $n$ sommets a $n - 1$ arêtes. Réciproquement, si un graphe connexe à $n$ sommets avait un cycle, on pourrait retirer une arête du cycle en gardant la connexité, et répéter jusqu'à n'avoir plus de cycle&nbsp;: on obtiendrait un arbre à strictement moins de $n - 1$ arêtes, ce qui est impossible. $\square$

</div>

Combien y a-t-il d'arbres sur $n$ sommets numérotés&nbsp;? Pour $n = 3$, il y en a $3$ (le sommet central du chemin peut être l'un des trois). Pour $n = 4$, on compte $12$ chemins et $4$ étoiles, soit $16$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Formule de Cayley</div>

Le nombre d'arbres à $n$ sommets numérotés est $n^{\\,n-2}$.

</div>

On vérifie $3^1 = 3$ et $4^2 = 16$. Le résultat est attribué à Arthur Cayley (1889), et l'une de ses plus belles démonstrations est due à Heinz Prüfer (1918).

<details class="encadre">
<summary class="encadre-titre">Le code de Prüfer</summary>
<p>À un arbre dont les sommets sont numérotés de $1$ à $n$, on associe une suite de $n - 2$ nombres&nbsp;: on retire la feuille de plus petit numéro, on note le numéro de son unique voisin, et l'on recommence jusqu'à ce qu'il ne reste que deux sommets. Par exemple, dans l'arbre à cinq sommets dont les arêtes sont $1\text{–}4$, $2\text{–}4$, $3\text{–}5$, $4\text{–}5$, on retire d'abord $1$ (voisin $4$), puis $2$ (voisin $4$), puis $3$ (voisin $5$)&nbsp;: le code est $(4, 4, 5)$.</p>
<p>L'application est une bijection entre les arbres à $n$ sommets et les suites de $n - 2$ nombres pris dans $\{1, \dots, n\}$&nbsp;: on reconstruit l'arbre en reliant, à chaque étape, le plus petit numéro qui n'apparaît plus dans la suite restante au premier terme de la suite. Il y a $n^{n-2}$ telles suites, d'où la formule de Cayley.</p>
<p>La formule se retrouve aussi avec le théorème de Kirchhoff, évoqué plus haut&nbsp;: pour le graphe complet $K_n$, le laplacien $L = nI - J$ (où $J$ est la matrice remplie de $1$) a pour valeurs propres $0$ et $n$ ($n - 1$ fois), et le nombre d'arbres couvrants est $\frac{1}{n} \times n^{n-1} = n^{n-2}$.</p>
</details>

### Dessiner sans croisement : les graphes planaires

On veut tracer un graphe sur une feuille sans que deux arêtes se croisent&nbsp;: c'est le problème du concepteur d'un circuit imprimé, ou d'un réseau de canalisations. Un graphe est **planaire** s'il admet un tel dessin. Les arêtes découpent alors le plan en régions, les **faces**, la région extérieure comprise.

<div class="bloc bloc-theo">
<div class="bloc-titre">Formule d'Euler</div>

Pour un graphe planaire connexe à $s$ sommets, $a$ arêtes et $f$ faces (la face extérieure comprise),

<p style="text-align:center">$\displaystyle s - a + f = 2.$</p>

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Par récurrence sur $a$. Si le graphe est un arbre, on a $a = s - 1$ et une seule face, d'où $s - (s - 1) + 1 = 2$. Sinon, il contient un cycle&nbsp;; retirer une arête de ce cycle ne déconnecte pas le graphe, diminue $a$ de $1$ et fusionne deux faces en une seule (celles qui bordaient l'arête, de part et d'autre), donc diminue $f$ de $1$. La quantité $s - a + f$ ne change pas, et l'hypothèse de récurrence conclut. $\square$

</div>

La formule est celle des polyèdres convexes, dont les sommets, arêtes et faces forment un graphe planaire (on l'obtient en écrasant le polyèdre sur le plan). Les cinq solides de Platon la vérifient&nbsp;:

<table class="tbl">
<thead><tr><th>solide</th><th>$s$</th><th>$a$</th><th>$f$</th><th>$s - a + f$</th></tr></thead>
<tbody>
<tr><td>tétraèdre</td><td>4</td><td>6</td><td>4</td><td>2</td></tr>
<tr><td>cube</td><td>8</td><td>12</td><td>6</td><td>2</td></tr>
<tr><td>octaèdre</td><td>6</td><td>12</td><td>8</td><td>2</td></tr>
<tr><td>dodécaèdre</td><td>20</td><td>30</td><td>12</td><td>2</td></tr>
<tr><td>icosaèdre</td><td>12</td><td>30</td><td>20</td><td>2</td></tr>
</tbody>
</table>

La formule d'Euler borne le nombre d'arêtes d'un graphe planaire, ce qui permet de prouver que certains graphes n'ont aucun dessin sans croisement.

<div class="bloc bloc-prop">
<div class="bloc-titre">Un graphe planaire est clairsemé</div>

Un graphe planaire simple à $s \geq 3$ sommets a au plus $3s - 6$ arêtes, et au plus $2s - 4$ si l'on n'y trouve aucun triangle. Par conséquent, le graphe complet $K\_5$ et le graphe biparti complet $K\_{3,3}$ ne sont pas planaires.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

On peut supposer le graphe connexe. Chaque face est bordée par au moins $3$ arêtes (au moins $4$ en l'absence de triangle), et chaque arête borde au plus deux faces, d'où $3f \leq 2a$ (respectivement $4f \leq 2a$). La formule d'Euler donne alors $2 = s - a + f \leq s - a + \tfrac{2a}{3}$, soit $a \leq 3s - 6$ (respectivement $2 \leq s - a + \tfrac{a}{2}$, soit $a \leq 2s - 4$). Or $K\_5$ a $s = 5$ et $a = 10 > 3 \times 5 - 6 = 9$&nbsp;; et $K\_{3,3}$, qui est biparti donc sans triangle, a $s = 6$ et $a = 9 > 2 \times 6 - 4 = 8$. $\square$

</div>

Le graphe $K\_{3,3}$ est celui du casse-tête classique des trois maisons et des trois usines (eau, gaz, électricité)&nbsp;: relier chaque maison à chaque usine sans qu'aucun tuyau n'en croise un autre est impossible. Le théorème de Kuratowski (1930, admis) montre que ces deux graphes sont les seuls obstacles&nbsp;: un graphe est planaire si et seulement s'il ne contient ni $K\_5$ ni $K\_{3,3}$ «&nbsp;déformé&nbsp;» (obtenu en remplaçant des arêtes par des chemins).

### Colorier un graphe

<div class="bloc bloc-def">
<div class="bloc-titre">Coloriage et nombre chromatique</div>

Un **coloriage** d'un graphe est une attribution d'une couleur à chaque sommet telle que deux sommets adjacents n'aient jamais la même couleur. Le **nombre chromatique** $\chi(G)$ est le plus petit nombre de couleurs d'un coloriage de $G$.

</div>

Les coloriages modélisent des problèmes d'**incompatibilité**. Pour organiser un examen, on prend pour sommets les épreuves, on relie deux épreuves quand un étudiant doit passer les deux, et les couleurs sont les créneaux horaires&nbsp;: $\chi(G)$ est le nombre minimal de créneaux. Une grille de sudoku est un coloriage partiel, déjà imposé en partie, d'un graphe à $81$ sommets avec $9$ couleurs. Les allocations de fréquences, de registres dans un compilateur ou de salles de cours se posent de la même façon.

Quelques faits simples. Un arbre a pour nombre chromatique $2$ (on alterne les couleurs d'une génération à l'autre). Plus généralement, $\chi(G) \leq 2$ si et seulement si $G$ est biparti, c'est-à-dire sans cycle de longueur impaire&nbsp;; un cycle impair demande trois couleurs. Un algorithme glouton (colorier les sommets l'un après l'autre avec la première couleur libre) utilise au plus $\Delta + 1$ couleurs, où $\Delta$ est le degré maximal. À l'inverse, $K\_n$ en exige $n$.

<div class="fig">
<div class="fig-titre">Colorier un graphe</div>
<p class="fig-ctl"><label for="co-g">Graphe&nbsp;:</label><select id="co-g" class="sel-seul"><option value="cycle5">cycle à cinq sommets</option><option value="cycle6">cycle à six sommets</option><option value="roue5">roue à cinq rayons</option><option value="petersen">graphe de Petersen</option><option value="halteres">haltère (deux triangles)</option><option value="k4">graphe complet à quatre sommets</option></select></p>
<p class="fig-ctl"><label for="co-k">Couleurs disponibles&nbsp;: <span id="co-kv" class="badge"></span></label><input type="range" id="co-k" min="2" max="5" step="1" value="3"></p>
<svg id="co-svg" viewBox="0 0 320 250" role="img" aria-label="Un graphe dont on colorie les sommets en cliquant dessus, sans que deux sommets reliés aient la même couleur" style="max-width:380px;touch-action:manipulation;"></svg>
<p class="fig-ctl"><button type="button" id="co-r">Effacer</button><button type="button" id="co-a">Algorithme glouton</button></p>
<p class="fig-val" id="co-val"></p>
<p class="fig-val note">Cliquer sur un sommet pour changer sa couleur. Les arêtes en rouge relient deux sommets de même couleur.</p>
</div>
<script>
(function () {
  var sel = document.getElementById('co-g'), sk = document.getElementById('co-k'), kv = document.getElementById('co-kv'), svg = document.getElementById('co-svg'), val = document.getElementById('co-val');
  var W = 320, H = 250, PAL = ['#FFFFFF', '#004D80', '#C2770B', '#006C65', '#970E53', '#6B4FA0'], TXT = ['#334155', '#fff', '#fff', '#fff', '#fff', '#fff'];
  var CHI = { cycle5: 3, cycle6: 2, roue5: 4, petersen: 3, halteres: 3, k4: 4 }, g, n, voisins, col;
  function construire() {
    g = GR.graphes[sel.value]; n = g.n; voisins = []; var i; for (i = 0; i < n; i++) { voisins.push([]); }
    g.edges.forEach(function (e) { voisins[e[0]].push(e[1]); voisins[e[1]].push(e[0]); });
    col = []; for (i = 0; i < n; i++) { col.push(0); } dessiner();
  }
  function dessiner() {
    var K = parseInt(sk.value, 10), h = '', i, conflits = 0, vides = 0, utilise = {};
    kv.textContent = K;
    g.edges.forEach(function (e) {
      var mauvais = col[e[0]] > 0 && col[e[0]] === col[e[1]]; if (mauvais) { conflits++; }
      h += '<line x1="' + (g.xy[e[0]][0] * W).toFixed(1) + '" y1="' + (g.xy[e[0]][1] * H).toFixed(1) + '" x2="' + (g.xy[e[1]][0] * W).toFixed(1) + '" y2="' + (g.xy[e[1]][1] * H).toFixed(1) + '" stroke="' + (mauvais ? '#DC2626' : '#94A3B8') + '" stroke-width="' + (mauvais ? 4 : 2) + '"/>';
    });
    for (i = 0; i < n; i++) {
      if (col[i] === 0) { vides++; } else { utilise[col[i]] = true; }
      h += '<g data-v="' + i + '" style="cursor:pointer"><circle cx="' + (g.xy[i][0] * W).toFixed(1) + '" cy="' + (g.xy[i][1] * H).toFixed(1) + '" r="17" fill="' + PAL[col[i]] + '" stroke="' + (col[i] ? PAL[col[i]] : '#64748B') + '" stroke-width="2.2"/><text x="' + (g.xy[i][0] * W).toFixed(1) + '" y="' + (g.xy[i][1] * H + 5).toFixed(1) + '" text-anchor="middle" font-size="14" font-family="Georgia,serif" fill="' + TXT[col[i]] + '" pointer-events="none">' + (i + 1) + '</text></g>';
    }
    svg.innerHTML = h;
    var u = Object.keys(utilise).length, chi = CHI[sel.value], m;
    if (conflits > 0) { m = conflits + ' arête' + (conflits > 1 ? 's' : '') + ' relie' + (conflits > 1 ? 'nt' : '') + ' deux sommets de même couleur.'; }
    else if (vides > 0) { m = vides + ' sommet' + (vides > 1 ? 's' : '') + ' à colorier. Aucun conflit pour l\'instant.'; }
    else if (u === chi) { m = 'Coloriage valide avec ' + u + ' couleurs. Le nombre chromatique de ce graphe est χ = ' + chi + ' : on ne peut pas faire mieux.'; }
    else { m = 'Coloriage valide avec ' + u + ' couleurs. Mais χ = ' + chi + ' : il existe un coloriage avec seulement ' + chi + ' couleurs.'; }
    val.innerHTML = m;
  }
  function glouton() {
    var i, k, K = 5, pris, c; col = []; for (i = 0; i < n; i++) { col.push(0); }
    for (i = 0; i < n; i++) { pris = {}; voisins[i].forEach(function (v) { if (col[v]) { pris[col[v]] = true; } }); for (c = 1; c <= K && pris[c]; c++) { } col[i] = c <= K ? c : 0; }
    if (parseInt(sk.value, 10) < Math.max.apply(null, col)) { sk.value = Math.max.apply(null, col); }
    dessiner();
  }
  svg.addEventListener('click', function (e) {
    var gg = e.target.closest ? e.target.closest('g[data-v]') : null; if (!gg) { return; }
    var v = parseInt(gg.getAttribute('data-v'), 10), K = parseInt(sk.value, 10); col[v] = (col[v] + 1) % (K + 1); dessiner();
  });
  sk.addEventListener('input', function () { var K = parseInt(sk.value, 10); col = col.map(function (c) { return c > K ? 0 : c; }); dessiner(); });
  sel.addEventListener('change', construire);
  document.getElementById('co-r').addEventListener('click', function () { col = col.map(function () { return 0; }); dessiner(); });
  document.getElementById('co-a').addEventListener('click', glouton);
  construire();
})();
</script>

Quand les sommets sont des pays, que l'on relie deux pays voisins, on obtient un graphe planaire. En 1852, Francis Guthrie remarque qu'il suffit de quatre couleurs pour colorier la carte des comtés d'Angleterre, et se demande si c'est toujours vrai.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème des quatre couleurs</div>

Tout graphe planaire est coloriable avec au plus quatre couleurs.

</div>

La preuve a mis plus d'un siècle à venir. La majoration par cinq couleurs est facile (Heawood, 1890)&nbsp;: d'après la formule d'Euler, un graphe planaire a toujours un sommet de degré au plus $5$, ce que l'on exploite par récurrence. Pour quatre, Kenneth Appel et Wolfgang Haken ont établi en 1976 qu'il suffit de vérifier une liste de configurations, qu'ils ont traitées par ordinateur, ce qui a été l'un des premiers grands théorèmes démontrés avec l'aide d'une machine. La démonstration a été simplifiée en 1997 par Robertson, Sanders, Seymour et Thomas, puis entièrement vérifiée avec l'assistant de preuve Coq par Georges Gonthier en 2005.

### Ramsey : l'ordre inévitable

Dans une soirée de six personnes, certaines se connaissent et d'autres non. Peut-on éviter qu'il y ait trois personnes qui se connaissent toutes deux à deux, ou trois qui ne se connaissent pas du tout&nbsp;?

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème des six personnes</div>

Dans tout groupe de six personnes, il y en a trois qui se connaissent mutuellement, ou trois qui sont mutuellement étrangères. Ce n'est plus vrai avec cinq personnes.

</div>

Reformulé avec des graphes, colorions en rouge (se connaissent) ou en bleu (ne se connaissent pas) chacune des $15$ arêtes du graphe complet $K\_6$&nbsp;: on trouve toujours un **triangle monochrome**.

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Fixons une personne $v$. Elle a cinq relations avec les autres, chacune rouge ou bleue, donc au moins trois de la même couleur (principe des tiroirs), disons trois relations rouges vers $a$, $b$ et $c$. Si deux de ces trois personnes se connaissent, par exemple $a$ et $b$, alors $v$, $a$ et $b$ forment un triangle rouge. Sinon, $a$, $b$ et $c$ sont deux à deux étrangers et forment un triangle bleu. Le cas de trois relations bleues est symétrique. Pour cinq personnes, le contre-exemple est un pentagone&nbsp;: les cinq arêtes du bord sont rouges et les cinq diagonales bleues, sans triangle monochrome. $\square$

</div>

<div class="fig">
<div class="fig-titre">Le jeu de Ramsey : éviter le triangle monochrome</div>
<p class="fig-ctl"><label for="rm-n">Nombre de personnes&nbsp;:</label><select id="rm-n" class="sel-seul"><option value="5">5 personnes</option><option value="6" selected>6 personnes</option></select></p>
<svg id="rm-svg" viewBox="0 0 300 270" role="img" aria-label="Le graphe complet sur cinq ou six sommets : chaque arête se colorie en rouge (les personnes se connaissent) ou en bleu (elles ne se connaissent pas)" style="max-width:360px;touch-action:manipulation;"></svg>
<p class="fig-ctl"><button type="button" id="rm-e">Effacer</button><button type="button" id="rm-h">Au hasard</button><button type="button" id="rm-p">Pentagone</button></p>
<p class="fig-val" id="rm-val"></p>
<p class="fig-val note">Cliquer sur une arête pour la colorier en rouge (elles se connaissent), en bleu (elles ne se connaissent pas), puis la remettre en gris. Un triangle dont les trois arêtes ont la même couleur est surligné.</p>
</div>
<script>
(function () {
  var sel = document.getElementById('rm-n'), svg = document.getElementById('rm-svg'), val = document.getElementById('rm-val'), bP = document.getElementById('rm-p');
  var W = 300, H = 270, n, xy, E, etat, ROUGE = '#970E53', BLEU = '#004D80';
  function cle(i, j) { return i < j ? i + '-' + j : j + '-' + i; }
  function construire() {
    n = parseInt(sel.value, 10); xy = GR.cercle(n, 0.4, 0.5, 0.5); E = []; etat = {}; var i, j;
    for (i = 0; i < n; i++) { for (j = i + 1; j < n; j++) { E.push([i, j]); etat[cle(i, j)] = 0; } }
    bP.style.display = n === 5 ? '' : 'none'; dessiner();
  }
  function dessiner() {
    var h = '', i, j, k, e, mono = [], restantes = 0, hit = '';
    for (i = 0; i < n; i++) { for (j = i + 1; j < n; j++) { for (k = j + 1; k < n; k++) { var a = etat[cle(i, j)]; if (a && a === etat[cle(j, k)] && a === etat[cle(i, k)]) { mono.push([i, j, k, a]); } } } }
    mono.forEach(function (t) { h += '<polygon points="' + t.slice(0, 3).map(function (v) { return (xy[v][0] * W).toFixed(1) + ',' + (xy[v][1] * H).toFixed(1); }).join(' ') + '" fill="' + (t[3] === 1 ? ROUGE : BLEU) + '" fill-opacity="0.18"/>'; });
    E.forEach(function (ed) {
      var s = etat[cle(ed[0], ed[1])], x1 = (xy[ed[0]][0] * W).toFixed(1), y1 = (xy[ed[0]][1] * H).toFixed(1), x2 = (xy[ed[1]][0] * W).toFixed(1), y2 = (xy[ed[1]][1] * H).toFixed(1);
      if (!s) { restantes++; }
      h += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (s === 1 ? ROUGE : s === 2 ? BLEU : '#CBD5E1') + '" stroke-width="' + (s ? 3 : 2) + '"' + (s === 2 ? ' stroke-dasharray="7 4"' : '') + '/>';
      hit += '<line data-e="' + ed[0] + '-' + ed[1] + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#fff" stroke-opacity="0.01" stroke-width="16" style="cursor:pointer"/>';
    });
    h += hit;
    for (i = 0; i < n; i++) { h += '<circle cx="' + (xy[i][0] * W).toFixed(1) + '" cy="' + (xy[i][1] * H).toFixed(1) + '" r="15" fill="#fff" stroke="#334155" stroke-width="2" pointer-events="none"/><text x="' + (xy[i][0] * W).toFixed(1) + '" y="' + (xy[i][1] * H + 5).toFixed(1) + '" text-anchor="middle" font-size="14" font-family="Georgia,serif" fill="#334155" pointer-events="none">' + (i + 1) + '</text>'; }
    svg.innerHTML = h;
    var m;
    if (mono.length) { m = mono.length + ' triangle' + (mono.length > 1 ? 's' : '') + ' monochrome' + (mono.length > 1 ? 's' : '') + (restantes ? ' (et ' + restantes + ' arête' + (restantes > 1 ? 's' : '') + ' encore grise' + (restantes > 1 ? 's' : '') + ')' : (n === 6 ? ' : c\'était inévitable, c\'est le théorème.' : '.')); }
    else if (restantes) { m = restantes + ' arête' + (restantes > 1 ? 's' : '') + ' à colorier. Aucun triangle monochrome pour l\'instant.'; }
    else { m = 'Aucun triangle monochrome&nbsp;! C\'est possible avec cinq personnes, mais plus avec six.'; }
    val.innerHTML = m;
  }
  svg.addEventListener('click', function (ev) { var t = ev.target; if (!t.getAttribute || !t.getAttribute('data-e')) { return; } var k = t.getAttribute('data-e'); etat[k] = (etat[k] + 1) % 3; dessiner(); });
  document.getElementById('rm-e').addEventListener('click', function () { Object.keys(etat).forEach(function (k) { etat[k] = 0; }); dessiner(); });
  document.getElementById('rm-h').addEventListener('click', function () { Object.keys(etat).forEach(function (k) { etat[k] = 1 + (Math.random() < 0.5 ? 0 : 1); }); dessiner(); });
  bP.addEventListener('click', function () { Object.keys(etat).forEach(function (k) { var p = k.split('-'), d = Math.abs(p[0] - p[1]); etat[k] = (d === 1 || d === 4) ? 1 : 2; }); dessiner(); });
  sel.addEventListener('change', construire);
  construire();
})();
</script>

Le théorème de Ramsey (1930) généralise ce résultat&nbsp;: pour tout entier $k$, il existe un nombre $R(k, k)$ tel que toute coloration des arêtes en deux couleurs d'un graphe complet à $R(k, k)$ sommets contient un sous-graphe complet monochrome à $k$ sommets. On a $R(3, 3) = 6$, $R(4, 4) = 18$, mais $R(5, 5)$ n'est connu qu'à quelques unités près (entre $43$ et $46$ d'après les résultats publiés en 2024). Le moindre ordre est inévitable dans un grand désordre, mais le trouver exactement est d'une difficulté redoutable.

<details class="encadre">
<summary class="encadre-titre">Erdős et les extraterrestres</summary>
<p>Paul Erdős racontait qu'une armée d'extraterrestres, plus puissante que nous, menacerait de détruire la Terre si nous ne lui donnions pas $R(5, 5)$ dans un an. Il faudrait alors, disait-il, mobiliser tous les mathématiciens et tous les ordinateurs. Mais s'ils demandaient $R(6, 6)$, mieux vaudrait rassembler toutes nos forces pour les détruire.</p>
<p>Le même Erdős a montré en 1947, par une méthode probabiliste (on colorie au hasard et l'on calcule l'espérance du nombre de sous-graphes monochromes), que $R(k, k)$ croît au moins comme $2^{k/2}$&nbsp;: l'ordre inévitable n'apparaît que pour de très grands graphes.</p>
</details>

## Exercices

<details class="exercice">
<summary class="exercice-titre">Cinq exercices</summary>
<p><b>1.</b> Lors d'une réunion de $15$ personnes, chacune connaît exactement $3$ autres personnes. Est-ce possible&nbsp;? Et avec $16$ personnes&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Avec $15$ personnes, la somme des degrés vaudrait $15 \times 3 = 45$, un nombre impair, alors que le lemme des poignées de main impose $2\,|A|$ pair&nbsp;: c'est impossible. Avec $16$ personnes, la somme vaut $48 = 2 \times 24$, et c'est possible&nbsp;: placées sur un cercle numérotées de $0$ à $15$, chacune connaît ses deux voisines et la personne diamétralement opposée (le numéro augmenté de $8$).</p>
</details>
<p><b>2.</b> Écrire la matrice d'adjacence $M$ du cycle à quatre sommets $1 - 2 - 3 - 4 - 1$, calculer $M^2$, et interpréter les coefficients.</p>
<details class="solution">
<summary>Solution</summary>
<p>$M = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}$ et $M^2 = \begin{pmatrix} 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \\ 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \end{pmatrix}$. Les coefficients diagonaux valent $2$&nbsp;: ce sont les degrés (les allers-retours vers chacun des deux voisins). Le coefficient $(1, 3) = 2$ compte les deux marches de longueur $2$ de $1$ à $3$, par $2$ ou par $4$. Les coefficients $(1, 2)$ et $(1, 4)$ sont nuls&nbsp;: en deux pas, on ne peut pas aller vers un voisin (le graphe est biparti, les marches de longueur paire ramènent dans le même groupe). On vérifie $\operatorname{tr}(M^2) = 8 = 2 \times 4$ arêtes.</p>
</details>
<p><b>3.</b> On marche au hasard sur le chemin $1 - 2 - 3$. Déterminer la loi stationnaire. Si l'on part de $1$, la loi de la position converge-t-elle&nbsp;? Que change la marche paresseuse&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Les degrés sont $1$, $2$ et $1$ et il y a $2$ arêtes, donc $\pi = \left(\tfrac{1}{4}, \tfrac{1}{2}, \tfrac{1}{4}\right)$. Partant de $1$, on a $\mu_1 = (0, 1, 0)$, $\mu_2 = \left(\tfrac{1}{2}, 0, \tfrac{1}{2}\right)$, $\mu_3 = (0, 1, 0)$, et ainsi de suite&nbsp;: la loi oscille et ne converge pas, parce que le graphe est biparti (groupes $\{1, 3\}$ et $\{2\}$). Avec la marche paresseuse, de matrice $\frac{1}{2}(I + P)$, les valeurs propres $1, 0, -1$ deviennent $1, \tfrac{1}{2}, 0$&nbsp;: la loi converge vers $\pi$, comme $\left(\tfrac{1}{2}\right)^k$.</p>
</details>
<p><b>4.</b> Pour quelles valeurs de $n$ le graphe complet $K_n$ admet-il un cycle eulérien&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Tous les sommets de $K_n$ ont pour degré $n - 1$. D'après le théorème d'Euler (le graphe est connexe), il y a un cycle eulérien si et seulement si tous les degrés sont pairs, donc si et seulement si $n$ est impair. Ainsi $K_5$ en a un, mais pas $K_4$ (quatre sommets de degré $3$).</p>
</details>
<p><b>5.</b> Montrer que $K_5$ n'est pas planaire en utilisant la formule d'Euler.</p>
<details class="solution">
<summary>Solution</summary>
<p>Supposons $K_5$ dessiné sans croisement. Il a $s = 5$ sommets et $a = 10$ arêtes, donc la formule d'Euler donne $f = 2 - s + a = 7$ faces. Chaque face est bordée par au moins $3$ arêtes et chaque arête borde au plus deux faces, donc $3f \leq 2a$, c'est-à-dire $21 \leq 20$, ce qui est absurde.</p>
</details>
</details>


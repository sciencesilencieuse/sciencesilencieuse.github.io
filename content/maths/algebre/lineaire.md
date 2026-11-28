+++
title = "Algèbre linéaire"
date = 2021-03-06T14:20:50+01:00
weight = 2
chapter = false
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
.la
{
    --s: 32px;
}
@media (max-width: 420px)
{
    .la
    {
        --s: 27px;
    }
}
.c
{
    display: inline-block;
    width: var(--s);
    height: var(--s);
    border-radius: 7px;
    box-sizing: border-box;
    border: 1.5px solid transparent;
    flex: none;
}
.c-d { background: #E3EEF8; border-color: #C5D9EA; }
.c-d.u { background: #004D80; border-color: #004D80; }
.c-p { background: #FBF0DD; border-color: #EDD3A8; }
.c-p.u { background: #C2770B; border-color: #C2770B; }
.c-s { background: #F6E3EC; border-color: #E6BDD0; }
.c-s.u { background: #970E53; border-color: #970E53; }
.c.clic { cursor: pointer; }
.c.clic:hover { filter: brightness(0.9); }
.c.err { box-shadow: 0 0 0 3px #DC2626; }
.c.pv { box-shadow: 0 0 0 3px #970E53; }
.c.corr { box-shadow: 0 0 0 3px #006C65; }
.c.dim { opacity: 0.28; }
.c.mini { width: 13px; height: 13px; border-radius: 4px; vertical-align: middle; }
.c.mini2 { width: 20px; height: 20px; border-radius: 5px; }
.la-lg
{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3px;
    margin: 3px 0;
}
.la-lg.inl
{
    display: inline-flex;
    margin: 0 0.2em;
    vertical-align: middle;
}
.la-lab
{
    width: 4.6em;
    text-align: right;
    padding-right: 0.5em;
    color: #475569;
    font-style: italic;
}
.la-trait
{
    height: 2px;
    margin: 4px auto;
    width: calc(6 * (var(--s) + 3px) + 4.6em);
    max-width: 100%;
    background: #94A3B8;
}
.la-eq
{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5em;
    margin: 0.4em 0;
}
.la-op
{
    font-size: 1.5em;
    color: #475569;
}
.la-ent
{
    display: grid;
    grid-template-columns: repeat(4, var(--s));
    gap: 3px;
    margin-bottom: 4px;
    text-align: center;
    font-size: 0.85em;
    color: #94A3B8;
}
.la-colh.on
{
    color: #970E53;
    font-weight: bold;
}
.la-g4
{
    display: grid;
    grid-template-columns: repeat(4, var(--s));
    gap: 3px;
}
.la-col
{
    display: grid;
    gap: 3px;
}
.la-col7
{
    display: grid;
    gap: 0;
}
.la-nom
{
    font-size: 0.8em;
    color: #64748B;
    width: 1.8em;
    text-align: left;
    font-style: italic;
}
.la-bloc
{
    margin: 0.5em 0;
    text-align: center;
}
.la-titre
{
    font-size: 0.85em;
    color: #475569;
    margin-bottom: 2px;
}
.la-g7
{
    display: grid;
    grid-template-columns: repeat(7, var(--s));
    gap: 3px;
    justify-content: center;
}
.la-gk
{
    display: grid;
    gap: 3px;
    justify-content: center;
}
.la-barres
{
    margin-bottom: 3px;
}
.la-barre
{
    height: 6px;
    border-radius: 3px;
}
.la-barre.pv { background: #970E53; }
.la-barre.lb { background: #004D80; }
.la-boules
{
    display: grid;
    grid-template-columns: repeat(16, 1fr);
    gap: 2px;
    max-width: 440px;
    margin: 0.4em auto;
}
.la-bc
{
    aspect-ratio: 1;
    border-radius: 3px;
    cursor: pointer;
}
.la-bc.sel
{
    outline: 3px solid #0F172A;
    outline-offset: -1px;
}
.la-info
{
    text-align: center;
    min-height: 3.4em;
    margin: 0.3em 0;
}
.la-aide
{
    color: #64748B;
    font-size: 0.92em;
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

# Algèbre linéaire

L'algèbre linéaire est un outil fondamental pour la physique et en particulier pour la **physique quantique** dont c'est la base même.

<details class="encadre">
<summary class="encadre-titre">Gauss et la planète perdue</summary>
<p>Dans la nuit du 1<sup>er</sup> janvier 1801, l'astronome Giuseppe Piazzi découvre un astre qu'il observe pendant six semaines avant que le Soleil ne l'éblouisse&nbsp;: Cérès, le premier astéroïde connu. On ne sait plus où regarder quand il réapparaîtra. À partir des positions relevées par Piazzi, peu nombreuses et imprécises, Carl Friedrich Gauss, 23 ans, calcule l'orbite&nbsp;; Franz von Zach retrouve Cérès en décembre 1801, à l'endroit annoncé.</p>
<p>La méthode, les <b>moindres carrés</b>, que Gauss publiera en 1809, traite un système qui a plus d'équations que d'inconnues et n'a donc en général pas de solution exacte&nbsp;: on cherche l'$x$ qui rend l'erreur $\|Ax - b\|$ la plus petite possible, c'est-à-dire la solution du système $A^{\top}A\,x = A^{\top}b$. C'est aujourd'hui la méthode de base de tout ajustement de données.</p>
</details>

{{< youtube-plus id="zvwruVJF2qo" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="7INXFkU3dWE" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="tBDdkFSjVD4" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="85Cb2a-Jm8o" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="c4xctI-X-OY" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="g5wQe7yUj_M" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="xuXbbEMke1M" ratio="16x9" width="800px" rounded=true shadow=true >}}

{{< youtube-plus id="7NPVmh4ukNk" ratio="16x9" width="800px" rounded=true shadow=true >}}

## Codes correcteurs

Un message traverse un canal imparfait&nbsp;: un disque rayé, un signal radio brouillé, une mémoire frappée par un rayon cosmique. De temps en temps, un bit est inversé. Comment détecter et corriger ces erreurs sans redemander le message&nbsp;? En ajoutant de la **redondance**, mais de façon structurée. Cette structure est celle de l'algèbre linéaire&nbsp;: les mots valides forment un sous-espace vectoriel, la correction d'erreurs revient à résoudre des systèmes d'équations linéaires, et les notions de base (combinaison linéaire, rang, noyau, dimension) y prennent un sens très concret.

Dans toute cette section, les nombres sont des bits. Dans les figures, une case **foncée** vaut $1$ et une case **claire** vaut $0$&nbsp;; il n'y aura pas un seul chiffre à lire.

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

### Un code est un sous-espace&nbsp;: la matrice génératrice

Le plus simple des codes répète chaque bit trois fois&nbsp;: $0$ devient $000$ et $1$ devient $111$. Les deux mots valides, $000$ et $111$, forment une droite de $\mathbb{F}\_2^3$. Si un seul bit est inversé, on retrouve le message par un vote à la majorité. Le prix&nbsp;: pour un bit utile, on en envoie trois.

<div class="bloc bloc-def">
<div class="bloc-titre">Code linéaire et matrice génératrice</div>

Un **code linéaire** de longueur $n$ et de dimension $k$ est un sous-espace vectoriel $C$ de $\mathbb{F}\_2^n$ de dimension $k$. Ses éléments sont les **mots de code**. Une **matrice génératrice** de $C$ est une matrice $G$ à $n$ lignes et $k$ colonnes dont les colonnes forment une base de $C$. Le **codage** d'un message $m \in \mathbb{F}\_2^k$ est le mot de code

<p style="text-align:center">$x = G\,m = m_1 g_1 + m_2 g_2 + \dots + m_k g_k,$</p>

où $g\_1, \dots, g\_k$ sont les colonnes de $G$.

</div>

Le produit d'une matrice par un vecteur est une **combinaison linéaire de ses colonnes**&nbsp;: les cases foncées du message désignent les colonnes de $G$ que l'on additionne. Ici, la matrice génératrice du code de répétition est une unique colonne foncée, $G = (1, 1, 1)^{\top}$.

Le code de Hamming, que l'on rencontre dans l'encadré ci-dessus, protège $4$ bits de données par $3$ bits de redondance, soit $7$ bits en tout. Sa matrice génératrice a $7$ lignes et $4$ colonnes. Les lignes des cases bleues sont les bits de données, que l'on retrouve tels quels dans le mot de code&nbsp;; les lignes des cases orange sont les bits de redondance, des sommes de bits de données.

<div class="fig la">
<div class="fig-titre">Coder avec la matrice génératrice de Hamming</div>
<div id="w1-zone"></div>
<p class="fig-ctl"><button type="button" id="w1-h">Message au hasard</button><button type="button" id="w1-z">Message nul</button></p>
<p class="fig-val" id="w1-val"></p>
<p class="fig-val note">Cliquer sur les cases du message. <span class="c c-d u mini"></span> données &nbsp; <span class="c c-p u mini"></span> redondance. Les colonnes de <i>G</i> choisies par le message s'additionnent&nbsp;: une case foncée qui se superpose à une autre case foncée s'éteint (1 + 1 = 0).</p>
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

<div class="bloc bloc-prop">
<div class="bloc-titre">Un message ne se perd pas</div>

Le codage $m \mapsto Gm$ est une application linéaire **injective** si et seulement si $G$ est de rang $k$ (ses colonnes sont indépendantes). Dans ce cas, $C = \operatorname{Im}(G)$ compte $2^k$ mots, et la **redondance** du code est $n - k$. Son **rendement** est $k/n$.

</div>

Si deux messages différents donnaient le même mot de code, on ne pourrait pas les distinguer à l'arrivée&nbsp;: l'injectivité est la condition minimale. Le code de répétition a un rendement de $\frac{1}{3}$, celui de Hamming de $\frac{4}{7} \approx 0{,}57$.

### Les équations de contrôle&nbsp;: matrice de parité et noyau

Il y a une seconde façon de décrire un sous-espace&nbsp;: non plus par des vecteurs qui l'engendrent, mais par des **équations** qu'il vérifie. Le code «&nbsp;de parité&nbsp;» ajoute à un mot de $n - 1$ bits un bit qui rend le nombre de cases foncées pair, c'est-à-dire l'équation $x\_1 + x\_2 + \dots + x\_n = 0$. Un mot valide est un mot qui vérifie cette équation&nbsp;; si un seul bit est inversé, l'équation n'est plus vérifiée, et l'erreur est détectée (sans être localisée).

<div class="bloc bloc-def">
<div class="bloc-titre">Matrice de contrôle</div>

Une **matrice de contrôle** (ou de parité) du code $C$ est une matrice $H$ à $n - k$ lignes et $n$ colonnes telle que

<p style="text-align:center">$C = \ker H = \{x \in \mathbb{F}_2^n \;:\; Hx = 0\}.$</p>

Chaque ligne de $H$ est une équation que doivent vérifier les mots de code. On a $HG = 0$&nbsp;: les colonnes de $G$ sont des solutions du système.

</div>

Pour le code de Hamming, les trois lignes de $H$ sont les équations
$x\_1 + x\_3 + x\_5 + x\_7 = 0$, $x\_2 + x\_3 + x\_6 + x\_7 = 0$ et $x\_4 + x\_5 + x\_6 + x\_7 = 0$. Les sept colonnes de $H$, lues de haut en bas, sont les écritures binaires des nombres de $1$ à $7$&nbsp;: la première colonne est $(1, 0, 0)$, soit $1$, la troisième $(1, 1, 0)$, soit $3$, la septième $(1, 1, 1)$, soit $7$. Cet arrangement paraît anecdotique&nbsp;; il rend le décodage presque immédiat, comme on le verra.

C'est ici que le théorème du rang entre en jeu.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème du rang</div>

Pour une matrice $H$ à $n$ colonnes, $\dim \ker H + \operatorname{rang} H = n$.

</div>

Si les $n - k$ équations de $H$ sont indépendantes (si $H$ est de rang $n - k$), alors le noyau est de dimension $n - (n - k) = k$&nbsp;: on retrouve la dimension du code. Pour Hamming, $3$ équations indépendantes sur $7$ inconnues laissent $4$ degrés de liberté, d'où $2^4 = 16$ solutions. On passe de l'une des descriptions à l'autre en **résolvant le système $Hx = 0$**, ce que fait la méthode du pivot de Gauss.

<div class="bloc bloc-prop">
<div class="bloc-titre">Pivot de Gauss sur $\mathbb{F}_2$</div>

On résout $Hx = 0$ avec deux opérations sur les lignes, qui ne changent pas l'ensemble des solutions&nbsp;: échanger deux lignes, et ajouter une ligne à une autre (aucune multiplication n'est nécessaire, puisqu'il n'y a que deux scalaires). Le **rang** est le nombre de pivots obtenus. Les colonnes sans pivot sont les inconnues **libres**&nbsp;: on les choisit à volonté, et les inconnues à pivot s'en déduisent. En faisant tour à tour valoir $1$ à une seule inconnue libre, on obtient $k = n - \operatorname{rang} H$ solutions indépendantes, qui forment une base du noyau, c'est-à-dire une matrice génératrice.

</div>

Dans la figure suivante, on réduit pas à pas une matrice, que l'on peut modifier en cliquant sur ses cases. Pour la matrice de départ (qui a les mêmes solutions que $H$, avec ses lignes mélangées), les trois colonnes à pivot sont les positions $1$, $2$ et $4$ (les bits de redondance), et les colonnes libres sont les positions $3$, $5$, $6$ et $7$ (les bits de données)&nbsp;: le noyau est exactement le code de Hamming.

<div class="fig la">
<div class="fig-titre">Pivot de Gauss sur 𝔽₂ : rang et noyau</div>
<div id="w3-zone"></div>
<p class="fig-ctl"><button type="button" id="w3-s">Étape suivante</button><button type="button" id="w3-t">Tout réduire</button><button type="button" id="w3-r">Recommencer</button><button type="button" id="w3-a">Matrice au hasard</button></p>
<p class="fig-val" id="w3-val"></p>
<p class="fig-val note">Cliquer sur les cases de la matrice de départ pour la modifier. Cadre rose&nbsp;: pivot. Barre rose sous une colonne&nbsp;: inconnue à pivot&nbsp;; barre bleue&nbsp;: inconnue libre.</p>
</div>
<script>
(function () {
  var zone = document.getElementById('w3-zone'), val = document.getElementById('w3-val'), R = 3, N = 7;
  var M0 = [[1, 1, 0, 0, 1, 1, 0], [0, 1, 1, 0, 0, 1, 1], [1, 1, 0, 1, 0, 0, 1]], etapes = [], idx = 0;
  function copie(M) { return M.map(function (r) { return r.slice(); }); }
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
    etapes.push({ M: copie(M), txt: 'Fin de la réduction.', cur: null, piv: piv.slice(), lib: lib.slice(), fin: true });
    idx = 0;
  }
  function c(v, k, i, j, x) { return '<span class="c c-s' + (v ? ' u' : '') + (k ? ' clic' : '') + (x ? ' ' + x : '') + '"' + (k ? ' data-i="' + i + '" data-j="' + j + '"' : '') + '></span>'; }
  function dessiner() {
    var e = etapes[idx], h = '', i, j, pivCols = e.piv.map(function (p) { return p[1]; });
    h += '<div class="la-bloc"><div class="la-g7 la-barres">';
    for (j = 0; j < N; j++) { h += '<span class="la-barre' + (pivCols.indexOf(j) >= 0 ? ' pv' : e.lib.indexOf(j) >= 0 ? ' lb' : '') + '"></span>'; }
    h += '</div><div class="la-g7">';
    for (i = 0; i < R; i++) { for (j = 0; j < N; j++) { h += c(e.M[i][j], idx === 0, i, j, e.cur && e.cur[0] === i && e.cur[1] === j ? 'pv' : ''); } }
    h += '</div></div>';
    var txt = e.txt;
    if (e.fin) {
      var rang = e.piv.length, k = N - rang, base = [];
      e.lib.forEach(function (f) { var v = []; for (j = 0; j < N; j++) { v.push(0); } v[f] = 1; e.piv.forEach(function (p) { v[p[1]] = e.M[p[0]][f]; }); base.push(v); });
      h += '<div class="la-bloc"><div class="la-titre">Base du noyau (' + k + ' colonne' + (k > 1 ? 's' : '') + ')</div>' + (k ? '<div class="la-gk" style="grid-template-columns:repeat(' + k + ',var(--s))">' : '<div>');
      if (k) { for (i = 0; i < N; i++) { for (var b = 0; b < k; b++) { h += '<span class="c c-d' + (base[b][i] ? ' u' : '') + '"></span>'; } } }
      else { h += '<i>le noyau est réduit au mot nul</i>'; }
      h += '</div></div>';
      txt = 'Rang = nombre de pivots = ' + rang + '. Théorème du rang : dim ker = ' + N + ' − ' + rang + ' = ' + k + ', donc ' + Math.pow(2, k) + ' solutions (colonnes de la base et leurs sommes).';
    }
    zone.innerHTML = h;
    val.innerHTML = '<b>Étape ' + idx + ' / ' + (etapes.length - 1) + '</b><br>' + txt;
    document.getElementById('w3-s').disabled = idx >= etapes.length - 1;
    document.getElementById('w3-t').disabled = idx >= etapes.length - 1;
  }
  zone.addEventListener('click', function (ev) { var t = ev.target; if (idx !== 0 || !t.getAttribute || t.getAttribute('data-i') === null) { return; } M0[parseInt(t.getAttribute('data-i'), 10)][parseInt(t.getAttribute('data-j'), 10)] ^= 1; calculer(); dessiner(); });
  document.getElementById('w3-s').addEventListener('click', function () { if (idx < etapes.length - 1) { idx++; dessiner(); } });
  document.getElementById('w3-t').addEventListener('click', function () { idx = etapes.length - 1; dessiner(); });
  document.getElementById('w3-r').addEventListener('click', function () { idx = 0; dessiner(); });
  document.getElementById('w3-a').addEventListener('click', function () { M0 = M0.map(function (r) { return r.map(function () { return Math.random() < 0.5 ? 1 : 0; }); }); calculer(); dessiner(); });
  calculer(); dessiner();
})();
</script>

### Le syndrome&nbsp;: détecter, localiser, corriger

Le mot reçu $y$ est le mot envoyé $x$ auquel s'ajoute une erreur&nbsp;: $y = x + e$. Pour savoir si $y$ est un mot de code, on teste les équations de contrôle.

<div class="bloc bloc-def">
<div class="bloc-titre">Syndrome</div>

Le **syndrome** d'un mot reçu $y$ est $s = Hy \in \mathbb{F}\_2^{\\,n-k}$.

</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Le syndrome ne voit que l'erreur</div>

Si $y = x + e$ avec $x \in C$, alors $s = Hy = He$. Le syndrome ne dépend que de l'erreur, pas du mot envoyé. En particulier, $s = 0$ si et seulement si $y \in C$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Par linéarité, $Hy = Hx + He$, et $Hx = 0$ puisque $x$ est dans le noyau de $H$. $\square$

</div>

Si une seule case a été inversée, en position $j$, le vecteur d'erreur $e$ n'a qu'une case foncée, et $He$ est la **$j$-ième colonne de $H$**. Pour le code de Hamming, cette colonne est l'écriture binaire de $j$&nbsp;: le syndrome **donne le numéro du bit fautif**, il suffit de l'inverser. Dans la figure, on choisit un message, on provoque des erreurs en cliquant sur les cases du mot reçu, et l'on suit le calcul du syndrome et la correction.

<div class="fig la">
<div class="fig-titre">Du bruit, un syndrome, une correction</div>
<div id="w2-zone"></div>
<p class="fig-ctl"><button type="button" id="w2-m">Autre message</button><button type="button" id="w2-1">Une erreur</button><button type="button" id="w2-2">Deux erreurs</button><button type="button" id="w2-0">Effacer les erreurs</button></p>
<p class="fig-val" id="w2-val"></p>
<p class="fig-val note">Cliquer sur les cases du message pour le changer, et sur celles du mot reçu pour y inverser un bit (cadre rouge&nbsp;: bit inversé). <span class="c c-d u mini"></span> données &nbsp; <span class="c c-p u mini"></span> redondance &nbsp; <span class="c c-s u mini"></span> contrôle et syndrome.</p>
</div>
<script>
(function () {
  var zone = document.getElementById('w2-zone'), val = document.getElementById('w2-val');
  var G = [[1, 1, 0, 1], [1, 0, 1, 1], [1, 0, 0, 0], [0, 1, 1, 1], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], H = [[1, 0, 1, 0, 1, 0, 1], [0, 1, 1, 0, 0, 1, 1], [0, 0, 0, 1, 1, 1, 1]], T = ['p', 'p', 'd', 'p', 'd', 'd', 'd'];
  var m = [1, 0, 1, 1], e = [0, 0, 0, 0, 0, 0, 0];
  function c(v, t, k, d, x) { return '<span class="c c-' + t + (v ? ' u' : '') + (k ? ' clic' : '') + (x ? ' ' + x : '') + '"' + (k ? ' data-k="' + k + '" data-i="' + d + '"' : '') + '></span>'; }
  function coder(m) { var x = [], i, j, s; for (i = 0; i < 7; i++) { s = 0; for (j = 0; j < 4; j++) { s ^= G[i][j] & m[j]; } x.push(s); } return x; }
  function dessiner() {
    var x = coder(m), y = x.map(function (v, i) { return v ^ e[i]; }), s = [0, 0, 0], i, j, h = '';
    for (i = 0; i < 3; i++) { for (j = 0; j < 7; j++) { s[i] ^= H[i][j] & y[j]; } }
    var pos = s[0] + 2 * s[1] + 4 * s[2], z = y.slice(); if (pos > 0) { z[pos - 1] ^= 1; }
    var md = [z[2], z[4], z[5], z[6]], ok = md.join('') === m.join(''), egal = z.join('') === x.join('');
    function ligne(titre, cells) { return '<div class="la-bloc"><div class="la-titre">' + titre + '</div><div class="la-g7">' + cells + '</div></div>'; }
    h += '<div class="la-bloc"><div class="la-titre">Message</div><div class="la-lg">' + m.map(function (v, k) { return c(v, 'd', 'm', k); }).join('') + '</div></div>';
    h += ligne('Mot envoyé <i>x</i> = <i>Gm</i>', x.map(function (v, k) { return c(v, T[k]); }).join(''));
    h += ligne('Mot reçu <i>y</i> = <i>x</i> + <i>e</i>', y.map(function (v, k) { return c(v, T[k], 'y', k, e[k] ? 'err' : ''); }).join(''));
    var Hh = ''; for (i = 0; i < 3; i++) { for (j = 0; j < 7; j++) { Hh += c(H[i][j], 's', 0, 0, pos === j + 1 ? 'pv' : (pos ? 'dim' : '')); } }
    h += ligne('Matrice de contrôle <i>H</i>', Hh);
    h += '<div class="la-bloc"><div class="la-titre">Syndrome <i>s</i> = <i>Hy</i></div><div class="la-lg">' + s.map(function (v) { return c(v, 's'); }).join('') + '</div></div>';
    h += ligne('Mot corrigé', z.map(function (v, k) { return c(v, T[k], 0, 0, pos === k + 1 ? 'corr' : ''); }).join(''));
    h += '<div class="la-bloc"><div class="la-titre">Message décodé</div><div class="la-lg">' + md.map(function (v) { return c(v, 'd'); }).join('') + '</div></div>';
    zone.innerHTML = h;
    var nb = e.reduce(function (a, v) { return a + v; }, 0), msg;
    if (nb === 0) { msg = 'Aucune erreur&nbsp;: le syndrome est nul, le mot reçu est un mot de code.'; }
    else if (pos === 0) { msg = '<span style="color:#DC2626"><b>Erreur non détectée.</b></span> Le syndrome est nul&nbsp;: le mot reçu est un autre mot de code, que le décodeur croit juste.'; }
    else if (ok && egal) { msg = '<span style="color:#006C65"><b>Correction réussie.</b></span> Le syndrome est la colonne ' + pos + ' de <i>H</i> (' + pos + ' en binaire)&nbsp;: le décodeur inverse le bit ' + pos + '.'; }
    else { msg = '<span style="color:#DC2626"><b>Erreur de décodage.</b></span> Avec ' + nb + ' erreurs, le syndrome désigne la position ' + pos + ', que le décodeur inverse à tort&nbsp;: le message décodé est faux.'; }
    val.innerHTML = msg;
  }
  zone.addEventListener('click', function (ev) {
    var t = ev.target; if (!t.getAttribute || !t.getAttribute('data-k')) { return; }
    var i = parseInt(t.getAttribute('data-i'), 10);
    if (t.getAttribute('data-k') === 'm') { m[i] ^= 1; } else { e[i] ^= 1; }
    dessiner();
  });
  function alea(n) { var k = 0; e = [0, 0, 0, 0, 0, 0, 0]; while (k < n) { var p = Math.floor(Math.random() * 7); if (!e[p]) { e[p] = 1; k++; } } dessiner(); }
  document.getElementById('w2-1').addEventListener('click', function () { alea(1); });
  document.getElementById('w2-2').addEventListener('click', function () { alea(2); });
  document.getElementById('w2-0').addEventListener('click', function () { e = [0, 0, 0, 0, 0, 0, 0]; dessiner(); });
  document.getElementById('w2-m').addEventListener('click', function () { m = m.map(function () { return Math.random() < 0.5 ? 1 : 0; }); dessiner(); });
  e[4] = 1; dessiner();
})();
</script>

La figure montre aussi la limite du procédé. Avec une erreur, la correction réussit toujours. Avec deux erreurs, le syndrome désigne une troisième position, que le décodeur inverse à tort&nbsp;: il livre un autre mot de code, et le message décodé est faux. Avec trois erreurs ou plus, tout est possible. Savoir jusqu'où le code protège est l'objet de la section suivante.

<div class="bloc bloc-theo">
<div class="bloc-titre">Correction d'une erreur</div>

Si les colonnes de $H$ sont toutes non nulles et deux à deux distinctes, le code corrige toute erreur d'un seul bit.

</div>

En effet, les syndromes des $n$ erreurs simples sont alors les $n$ colonnes de $H$, tous différents, et le syndrome désigne sans ambiguïté la position fautive. Avec $r = n - k$ équations, il y a $2^r - 1$ colonnes non nulles possibles&nbsp;: la longueur maximale d'un tel code est donc $2^r - 1$, et c'est le code de Hamming qui l'atteint.

<details class="encadre">
<summary class="encadre-titre">Le syndrome, un élément du quotient</summary>
<p>L'application $H : \mathbb{F}_2^n \to \mathbb{F}_2^{\,n-k}$ est linéaire, surjective, et de noyau $C$. Elle induit un isomorphisme entre l'espace quotient $\mathbb{F}_2^n / C$ et $\mathbb{F}_2^{\,n-k}$&nbsp;: deux mots ont le même syndrome si et seulement s'ils diffèrent par un mot de code, c'est-à-dire s'ils sont dans la même classe $y + C$. Pour Hamming, l'espace des $128$ mots se partage en $2^3 = 8$ classes de $2^4 = 16$ mots&nbsp;: la classe du syndrome $0$ est le code, et chacune des sept autres contient un unique mot de poids $1$, son «&nbsp;représentant&nbsp;». Décoder, c'est retrouver ce représentant, l'erreur la plus plausible dans la classe, et le retrancher.</p>
</details>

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

<details class="encadre">
<summary class="encadre-titre">Orthogonalité et code dual</summary>
<p>Les lignes de $H$ engendrent elles aussi un sous-espace de $\mathbb{F}_2^n$, de dimension $n - k$&nbsp;: c'est le <b>code dual</b> $C^{\perp}$. Chaque ligne de $H$ est orthogonale à tous les mots de $C$, pour le produit scalaire $x \cdot y = \sum x_i y_i$ calculé modulo $2$, ce qui s'écrit $HG = 0$. Le dual du code de Hamming de longueur $7$ est un code de dimension $3$, dont les sept mots non nuls ont tous le poids $4$.</p>
<p>Une particularité de $\mathbb{F}_2$&nbsp;: un vecteur peut être orthogonal à lui-même, sans être nul. Le mot $(1, 1)$ vérifie $(1, 1) \cdot (1, 1) = 1 + 1 = 0$. Plus généralement, un mot est orthogonal à lui-même si et seulement si son poids est pair. En algèbre linéaire sur $\mathbb{R}$, ce phénomène n'existe pas&nbsp;: un vecteur non nul n'est jamais orthogonal à lui-même, et un sous-espace est toujours supplémentaire de son orthogonal. Sur $\mathbb{F}_2$, un code peut même être contenu dans son dual (le code de Hamming étendu à $8$ bits est son propre dual).</p>
</details>

### Redondance, rendement et au-delà

Le code de Hamming à $7$ bits est le plus petit exemple d'une famille immense. Les autres codes ne travaillent plus sur des bits, mais sur des éléments d'un corps plus grand, avec la même algèbre linéaire.

<details class="encadre">
<summary class="encadre-titre">Un bit de plus, et l'on détecte deux erreurs</summary>
<p>Si l'on ajoute à chaque mot du code de Hamming un bit de parité globale (qui rend le poids total pair), on obtient un code de longueur $8$, de dimension $4$ et de distance minimale $4$&nbsp;: il corrige une erreur <i>et</i> en détecte deux (syndrome non nul avec parité globale correcte). Les mémoires «&nbsp;ECC&nbsp;» des serveurs fonctionnent selon ce principe, avec des blocs de $64$ bits de données protégés par $8$ bits de contrôle, soit $72$ bits stockés. Pour protéger $64$ bits d'un code de Hamming, il faut $7$ équations, car $2^7 \geq 64 + 7 + 1$ alors que $2^6 < 64 + 6 + 1$&nbsp;; le huitième bit est la parité globale.</p>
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
<summary class="exercice-titre">Cinq exercices</summary>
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
</details>


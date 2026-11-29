+++
title = "FFT et polynômes"
date = 2021-03-06T14:20:50+01:00
weight = 4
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
.la-sw
{
    display: inline-block;
    width: 22px;
    height: 4px;
    border-radius: 2px;
    vertical-align: middle;
}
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
.fa-tbl
{
    font-size: 0.82em;
    margin: 0.6em auto;
}
.fa-tbl td, .fa-tbl th
{
    padding: 0.25em 0.5em;
    white-space: nowrap;
}
.fa-tbl tr[data-k]
{
    cursor: pointer;
}
.fa-tbl tr.sel td
{
    background: #FDF3E1;
    color: #8A5208;
    font-weight: bold;
}
.fb-row
{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.35em;
    margin: 0.5em auto 0.7em;
}
.fb-g
{
    display: flex;
    gap: 2px;
    padding: 2px;
    border: 2px solid;
    border-radius: 8px;
    background: #fff;
}
.fb-c
{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 2.3em;
    padding: 0.15em 0.1em;
    border-radius: 5px;
    color: #fff;
    line-height: 1.15;
}
.fb-c span
{
    font-size: 0.68em;
    opacity: 0.9;
    letter-spacing: 0.04em;
}
</style>

# Multiplication de polynômes et FFT

Comment multiplier efficacement deux polynômes&nbsp;? La question paraît élémentaire, et sa réponse a transformé le calcul numérique&nbsp;: elle est à l'origine de la transformée de Fourier rapide (FFT), l'un des algorithmes les plus utilisés au monde, présente dans les téléphones, l'imagerie médicale, la compression des sons et des images ou le calcul des décimales de $\pi$.

{{< youtube-plus id="wAfE1aXbq1I" ratio="16x9" width="800px" rounded=true shadow=true >}}

## Multiplier comme à l'école

Pour multiplier $123$ par $456$, chaque chiffre du premier multiplie chaque chiffre du second&nbsp;: $3 \times 3 = 9$ produits. L'algorithme appris à l'école est, sans le dire, une multiplication de polynômes. Écrivons $123 = 3 + 2 \times 10 + 1 \times 10^2$ et $456 = 6 + 5 \times 10 + 4 \times 10^2$, c'est-à-dire $A(10)$ et $B(10)$ avec $A(x) = 3 + 2x + x^2$ et $B(x) = 6 + 5x + 4x^2$. Le produit des polynômes est

<p style="text-align:center">$A(x)B(x) = 18 + 27x + 28x^2 + 13x^3 + 4x^4,$</p>

et sa valeur en $10$ est $18 + 270 + 2800 + 13\\,000 + 40\\,000 = 56\\,088$, le produit cherché. Les retenues de l'école ne sont que la façon d'évaluer le polynôme en $10$.

<div class="bloc bloc-def">
<div class="bloc-titre">Produit de polynômes et convolution</div>

Soit $A(x) = \sum\_{j=0}^{n-1} a\_j x^j$ et $B(x) = \sum\_{k=0}^{n-1} b\_k x^k$. Le produit $A(x)B(x) = \sum\_{m=0}^{2n-2} c\_m x^m$ a pour coefficients

<p style="text-align:center">$c_m = \sum_{j + k = m} a_j b_k.$</p>

La suite $(c\_m)$ est la **convolution** des suites $(a\_j)$ et $(b\_k)$, notée $a \* b$.

</div>

Chaque coefficient de $A$ rencontre chaque coefficient de $B$ une fois&nbsp;: il faut $n^2$ multiplications. Pour deux polynômes de $1\\,000$ coefficients, un million&nbsp;; pour deux nombres de un million de chiffres, mille milliards. La méthode des polynômes va permettre de descendre à environ $n \log n$.

## Deux façons de décrire un polynôme

Un polynôme de degré inférieur à $N$ est donné par ses $N$ coefficients. Il l'est aussi par ses **valeurs** en $N$ points distincts $x\_0, \dots, x\_{N-1}$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Un polynôme est déterminé par ses valeurs</div>

Soit $x\_0, \dots, x\_{N-1}$ des nombres complexes distincts. L'application qui à $(a\_0, \dots, a\_{N-1})$ associe les valeurs $\big(A(x\_0), \dots, A(x\_{N-1})\big)$ est bijective, de matrice la matrice de Vandermonde $V = (x\_j^{\\,k})\_{j,k}$, de déterminant $\prod\_{j < k}(x\_k - x\_j) \neq 0$.

</div>

C'est un résultat d'algèbre linéaire&nbsp;: une matrice carrée inversible envoie une base sur une base, et on peut passer d'une description à l'autre. Dans la représentation par valeurs, le produit devient trivial&nbsp;: $(AB)(x\_j) = A(x\_j)\\,B(x\_j)$, soit **une seule multiplication par point**. Pour représenter $AB$, de degré au plus $2n - 2$, il faut $N \geq 2n - 1$ points. D'où l'idée&nbsp;:

1. **évaluer** $A$ et $B$ en $N$ points&nbsp;;
2. **multiplier** les valeurs deux à deux ($N$ produits)&nbsp;;
3. **interpoler** pour retrouver les coefficients de $AB$.

Le piège est le coût des étapes 1 et 3. Évaluer un polynôme en un point coûte $N$ opérations (méthode de Horner), donc en $N$ points $N^2$, ce qui ne gagne rien. L'astuce consiste à choisir des points très particuliers.

## Les racines de l'unité

Prenons pour points les $N$ racines $N$-ièmes de l'unité $1, \omega, \omega^2, \dots, \omega^{N-1}$, avec $\omega = \mathrm{e}^{2\mathrm{i}\pi/N}$ (voir la page [Nombres complexes](../../arithmetique/complexes/#racines-de-lunité)).

<div class="bloc bloc-def">
<div class="bloc-titre">Transformée de Fourier discrète</div>

La **transformée de Fourier discrète** (TFD) du vecteur $a = (a\_0, \dots, a\_{N-1})$ est le vecteur $\hat{a}$ de coordonnées

<p style="text-align:center">$\hat{a}_k = A(\omega^k) = \sum_{j=0}^{N-1} a_j\,\omega^{jk}, \qquad \hat{a} = F_N\,a, \quad F_N = (\omega^{jk})_{0 \leq j, k \leq N-1}.$</p>

</div>

La matrice $F\_N$ est une matrice de Vandermonde dont les points sont les racines de l'unité. Elle a une propriété remarquable&nbsp;: son inverse s'écrit presque comme elle-même.

<div class="bloc bloc-theo">
<div class="bloc-titre">Inversion de la TFD</div>

$F\_N^{-1} = \dfrac{1}{N}\\,\overline{F\_N}$, c'est-à-dire $a\_j = \dfrac{1}{N} \sum\_{k=0}^{N-1} \hat{a}\_k\\,\omega^{-jk}$. La matrice $F\_N / \sqrt{N}$ est **unitaire**.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Le coefficient $(j, l)$ du produit $\overline{F\_N} F\_N$ est $\sum\_{k} \omega^{-jk}\omega^{kl} = \sum\_{k=0}^{N-1} \left(\omega^{l - j}\right)^k$. Si $l = j$, c'est $N$. Sinon, $q = \omega^{l-j} \neq 1$ vérifie $q^N = 1$, et la somme géométrique vaut $\frac{q^N - 1}{q - 1} = 0$. Donc $\overline{F\_N} F\_N = N\\,I$. $\square$

</div>

Interpoler (étape 3) est donc aussi simple qu'évaluer&nbsp;: on applique la même transformation, avec $\overline{\omega}$ à la place de $\omega$, puis on divise par $N$. Dans la figure suivante, on multiplie deux polynômes de degré au plus $3$ en passant par les $8$ racines huitièmes de l'unité, et l'on compare avec le produit direct.

<div class="fig" style="max-width:42rem">
<div class="fig-titre">Multiplier par évaluation aux racines huitièmes de l'unité</div>
<p class="fig-ctl">Coefficients de $A$ ($a_0$, $a_1$, $a_2$, $a_3$)&nbsp;:<br><span class="coef"><input type="number" id="fa-a0" value="3" step="1" aria-label="a0"></span><span class="coef"><input type="number" id="fa-a1" value="2" step="1" aria-label="a1"></span><span class="coef"><input type="number" id="fa-a2" value="1" step="1" aria-label="a2"></span><span class="coef"><input type="number" id="fa-a3" value="0" step="1" aria-label="a3"></span></p>
<p class="fig-ctl">Coefficients de $B$ ($b_0$, $b_1$, $b_2$, $b_3$)&nbsp;:<br><span class="coef"><input type="number" id="fa-b0" value="6" step="1" aria-label="b0"></span><span class="coef"><input type="number" id="fa-b1" value="5" step="1" aria-label="b1"></span><span class="coef"><input type="number" id="fa-b2" value="4" step="1" aria-label="b2"></span><span class="coef"><input type="number" id="fa-b3" value="0" step="1" aria-label="b3"></span></p>
<div class="duo"><svg id="fa-svg" viewBox="0 0 240 200" role="img" aria-label="Les huit racines huitièmes de l'unité sur le cercle unité"></svg>
<div style="overflow-x:auto"><table class="tbl fa-tbl" id="fa-tbl"></table></div></div>
<p class="fig-val" id="fa-val"></p>
<p class="fig-val note">Cliquer sur une ligne du tableau pour repérer le point correspondant sur le cercle.</p>
</div>
<script>
window.FFTJS = (function () {
  var plans = {};
  function plan(n) { var c = new Float64Array(n / 2), s = new Float64Array(n / 2), k; for (k = 0; k < n / 2; k++) { c[k] = Math.cos(2 * Math.PI * k / n); s[k] = Math.sin(2 * Math.PI * k / n); } return { c: c, s: s }; }
  function fft(re, im, inv) {
    var n = re.length, i, j, bit, t, k, p = plans[n] || (plans[n] = plan(n)), sg = inv ? -1 : 1;
    for (i = 1, j = 0; i < n; i++) { bit = n >> 1; for (; j & bit; bit >>= 1) { j ^= bit; } j ^= bit; if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (var len = 2; len <= n; len <<= 1) {
      var h = len >> 1, st = n / len;
      for (i = 0; i < n; i += len) {
        for (k = 0; k < h; k++) {
          var wr = p.c[k * st], wi = sg * p.s[k * st], u = i + k, v = u + h, xr = re[v] * wr - im[v] * wi, xi = re[v] * wi + im[v] * wr;
          re[v] = re[u] - xr; im[v] = im[u] - xi; re[u] += xr; im[u] += xi;
        }
      }
    }
    if (inv) { for (i = 0; i < n; i++) { re[i] /= n; im[i] /= n; } }
  }
  function naif(a, b) { var c = new Float64Array(a.length + b.length - 1), i, j; for (i = 0; i < a.length; i++) { for (j = 0; j < b.length; j++) { c[i + j] += a[i] * b[j]; } } return c; }
  function rapide(a, b) {
    var m = a.length + b.length - 1, n = 1, i; while (n < m) { n *= 2; }
    var ar = new Float64Array(n), ai = new Float64Array(n), br = new Float64Array(n), bi = new Float64Array(n);
    ar.set(a); br.set(b); fft(ar, ai, false); fft(br, bi, false);
    for (i = 0; i < n; i++) { var r = ar[i] * br[i] - ai[i] * bi[i]; ai[i] = ar[i] * bi[i] + ai[i] * br[i]; ar[i] = r; }
    fft(ar, ai, true); return ar.subarray(0, m);
  }
  function inverseBits(j, m) { var r = 0, i; for (i = 0; i < m; i++) { r = (r << 1) | ((j >> i) & 1); } return r; }
  function nb(x, d) { var s = (Math.abs(x) < Math.pow(10, -d) / 2 ? 0 : x).toFixed(d); if (/^-0(\.0+)?$/.test(s)) { s = s.slice(1); } return s.replace('.', ','); }
  function cx(re, im) {
    var r = nb(re, 2), i = nb(Math.abs(im), 2), zr = /^0(,0+)?$/.test(r), zi = /^0(,0+)?$/.test(i);
    if (zi) { return r.replace('-', '−'); }
    if (zr) { return (im < 0 ? '−' : '') + i + 'i'; }
    return r.replace('-', '−') + (im < 0 ? ' − ' : ' + ') + i + 'i';
  }
  function largeur(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  return { larg: largeur, fft: fft, naif: naif, rapide: rapide, rev: inverseBits, nb: nb, cx: cx };
})();
(function () {
  var F = window.FFTJS, N = 8, svg = document.getElementById('fa-svg'), tbl = document.getElementById('fa-tbl'), val = document.getElementById('fa-val'), sel = 1, ids = ['a0', 'a1', 'a2', 'a3', 'b0', 'b1', 'b2', 'b3'], el = {}, NS = 'http://www.w3.org/2000/svg';
  ids.forEach(function (k) { el[k] = document.getElementById('fa-' + k); });
  function lire(p) { var r = [], i, v; for (i = 0; i < 4; i++) { v = parseFloat(el[p + i].value); r.push(isFinite(v) ? v : 0); } return r; }
  function poly(c) { var s = '', i, ent = c.every(function (x) { return Math.abs(x - Math.round(x)) < 1e-9; }); for (i = 0; i < c.length; i++) { s += (i ? (ent ? ', ' : ' ; ') : '') + F.nb(c[i], 2).replace(/,00$/, '').replace(/(,\d)0$/, '$1').replace('-', '−'); } return '(' + s + ')'; }
  function horner(c, x) { var r = 0, i; for (i = c.length - 1; i >= 0; i--) { r = r * x + c[i]; } return r; }
  function cercle() {
    var h = '<circle cx="120" cy="100" r="72" fill="#fff" stroke="#94A3B8" stroke-width="1.2"/><line x1="30" y1="100" x2="210" y2="100" stroke="#E2E8F0"/><line x1="120" y1="18" x2="120" y2="182" stroke="#E2E8F0"/>', k;
    for (k = 0; k < N; k++) {
      var t = 2 * Math.PI * k / N, x = 120 + 72 * Math.cos(t), y = 100 - 72 * Math.sin(t), on = k === sel;
      if (on) { h += '<line x1="120" y1="100" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#C2770B" stroke-width="1.6"/>'; }
      h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (on ? 7 : 5) + '" fill="' + (on ? '#C2770B' : '#004D80') + '"/>';
      h += '<text x="' + (120 + 90 * Math.cos(t)).toFixed(1) + '" y="' + (100 - 90 * Math.sin(t) + 4).toFixed(1) + '" text-anchor="middle" font-size="12" fill="' + (on ? '#C2770B' : '#334155') + '" font-weight="' + (on ? 'bold' : 'normal') + '">' + k + '</text>';
    }
    svg.innerHTML = h;
  }
  function maj() {
    var a = lire('a'), b = lire('b'), ar = new Float64Array(N), ai = new Float64Array(N), br = new Float64Array(N), bi = new Float64Array(N), i, k;
    ar.set(a); br.set(b); F.fft(ar, ai, false); F.fft(br, bi, false);
    var pr = new Float64Array(N), pi = new Float64Array(N);
    for (k = 0; k < N; k++) { pr[k] = ar[k] * br[k] - ai[k] * bi[k]; pi[k] = ar[k] * bi[k] + ai[k] * br[k]; }
    var cr = Float64Array.from(pr), ci = Float64Array.from(pi); F.fft(cr, ci, true);
    var d = F.naif(a, b), ecart = 0;
    for (k = 0; k < N; k++) { ecart = Math.max(ecart, Math.abs(cr[k] - (k < d.length ? d[k] : 0)), Math.abs(ci[k])); }
    var h = '<tr><th><i>k</i></th><th><i>A</i>(ω<sup><i>k</i></sup>)</th><th><i>B</i>(ω<sup><i>k</i></sup>)</th><th><i>A</i>(ω<sup><i>k</i></sup>)·<i>B</i>(ω<sup><i>k</i></sup>)</th></tr>';
    for (k = 0; k < N; k++) { h += '<tr data-k="' + k + '"' + (k === sel ? ' class="sel"' : '') + '><td>' + k + '</td><td>' + F.cx(ar[k], ai[k]) + '</td><td>' + F.cx(br[k], bi[k]) + '</td><td>' + F.cx(pr[k], pi[k]) + '</td></tr>'; }
    tbl.innerHTML = h;
    var res = Array.prototype.slice.call(cr, 0, d.length).map(function (x) { return Math.abs(x) < 5e-10 ? 0 : x; });
    var ex = '<b>Transformée inverse</b> (divisée par $8$)&nbsp;: $C = ' + poly(res) + '$ sur la base $1, x, x^2, \\dots$<br><b>Produit direct</b> (convolution)&nbsp;: $' + poly(Array.prototype.slice.call(d)) + '$<br>Écart maximal&nbsp;: ' + (ecart < 1e-9 ? 'inférieur à $10^{-9}$' : ecart.toExponential(1).replace('.', ',')) + '. ';
    var A10 = horner(a, 10), B10 = horner(b, 10), C10 = horner(Array.prototype.slice.call(d), 10);
    ex += '<br>En $x = 10$&nbsp;: $A(10) \\times B(10) = ' + F.nb(A10, 0) + ' \\times ' + F.nb(B10, 0) + ' = ' + F.nb(A10 * B10, 0) + '$, et $C(10) = ' + F.nb(C10, 0) + '$ (valable pour des coefficients entiers).';
    val.innerHTML = ex;
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
    cercle();
  }
  function choisir(k) { sel = k; var rows = tbl.querySelectorAll('tr[data-k]'), i; for (i = 0; i < rows.length; i++) { rows[i].className = (+rows[i].getAttribute('data-k') === sel) ? 'sel' : ''; } cercle(); }
  tbl.addEventListener('click', function (e) { var t = e.target; while (t && t !== tbl && !(t.getAttribute && t.getAttribute('data-k') !== null)) { t = t.parentNode; } if (t && t !== tbl) { choisir(+t.getAttribute('data-k')); } });
  ids.forEach(function (k) { el[k].addEventListener('input', maj); });
  maj();
})();
</script>

Reste à rendre l'évaluation rapide. Les racines de l'unité ont des symétries très fortes que la FFT exploite.

## Le découpage pair-impair

Séparons les coefficients d'indice pair et impair&nbsp;: $A(x) = A\_p(x^2) + x\\,A\_i(x^2)$, où $A\_p(y) = a\_0 + a\_2 y + a\_4 y^2 + \dots$ et $A\_i(y) = a\_1 + a\_3 y + a\_5 y^2 + \dots$ sont de degré moitié moindre. Prenons $N$ pair et évaluons en $x = \omega^k$. Alors $x^2 = \omega^{2k}$ est une racine $N/2$-ième de l'unité, et les points $\omega^k$ et $\omega^{k + N/2} = -\omega^k$ ont le **même carré**. Pour $k < N/2$,

<p style="text-align:center">$A(\omega^k) = A_p(\omega^{2k}) + \omega^k A_i(\omega^{2k}), \qquad A(\omega^{k + N/2}) = A_p(\omega^{2k}) - \omega^k A_i(\omega^{2k}).$</p>

Deux évaluations d'un polynôme de degré $N - 1$ se déduisent donc d'**une** évaluation de $A\_p$ et d'**une** de $A\_i$ aux racines $N/2$-ièmes de l'unité, plus une multiplication et une addition (le «&nbsp;papillon&nbsp;»). Or $A\_p$ et $A\_i$ s'évaluent de la même façon, en coupant de nouveau en deux.

<div class="bloc bloc-theo">
<div class="bloc-titre">Coût de la FFT</div>

La transformée de Fourier rapide calcule la TFD de $N = 2^m$ valeurs avec environ $\frac{N}{2}\log\_2 N$ multiplications et $N \log\_2 N$ additions, au lieu de $N^2$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Notons $T(N)$ le nombre d'opérations. Le découpage donne deux transformées de taille $N/2$, puis $N/2$ papillons, d'où $T(N) = 2\\,T(N/2) + cN$. En déroulant, $T(N) = 2^m T(1) + m\\,cN$, avec $m = \log\_2 N$ niveaux, chacun coûtant $cN$. Donc $T(N) = O(N \log N)$. $\square$

</div>

Le découpage tient aussi en une identité de matrices. Si $\Pi$ est la permutation qui range les indices pairs avant les impairs, et $D = \operatorname{diag}(1, \omega, \dots, \omega^{N/2 - 1})$,

<p style="text-align:center">$F_N\,\Pi^{\top} = \begin{pmatrix} I & D \\ I & -D \end{pmatrix}\begin{pmatrix} F_{N/2} & 0 \\ 0 & F_{N/2} \end{pmatrix}.$</p>

En répétant, $F\_N$ se factorise en $\log\_2 N$ matrices creuses (deux coefficients non nuls par ligne) et une permutation. Un produit de $\log\_2 N$ matrices creuses se calcule en $N \log N$ opérations, alors que le produit par une matrice pleine en demande $N^2$&nbsp;: le gain est celui d'une bonne factorisation. Dans la figure suivante, on voit comment les indices se répartissent à chaque niveau de découpage. À la fin, ils sont rangés dans l'ordre où l'on a «&nbsp;renversé&nbsp;» leur écriture en binaire (l'indice $1 = 001\_2$ passe en position $4 = 100\_2$), ce qui permet de faire le calcul sur place.

<div class="fig" style="max-width:42rem">
<div class="fig-titre">Couper en pairs et impairs, jusqu'aux papillons</div>
<p class="fig-ctl"><label for="fb-n">Nombre de points $N$&nbsp;: </label><select id="fb-n" class="sel-seul"><option value="4">4</option><option value="8" selected>8</option><option value="16">16</option></select></p>
<p class="fig-ctl"><label for="fb-l">Niveau de découpage $\ell$&nbsp;: <span id="fb-lv" class="badge"></span></label><input type="range" id="fb-l" min="0" max="3" step="1" value="1"></p>
<div id="fb-row" class="fb-row" aria-label="Indices regroupés par parité à chaque niveau"></div>
<svg id="fb-svg" data-adapt="1" viewBox="0 0 400 200" role="img" aria-label="Schéma en papillons de la FFT"></svg>
<p class="fig-val" id="fb-val"></p>
</div>
<script>
(function () {
  var F = window.FFTJS, sn = document.getElementById('fb-n'), sl = document.getElementById('fb-l'), lv = document.getElementById('fb-lv'), row = document.getElementById('fb-row'), svg = document.getElementById('fb-svg'), val = document.getElementById('fb-val');
  function sup(n) { return String(n).replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(+d); }); }
  function sub(n) { return String(n).replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'.charAt(+d); }); }
  var COUL = ['#004D80', '#C2770B', '#970E53', '#006C65', '#6B4FA0', '#8A5208', '#475569', '#B4234B'];
  function groupes(N, niveau) {
    var gs = [[]], i, l;
    for (i = 0; i < N; i++) { gs[0].push(i); }
    for (l = 0; l < niveau; l++) {
      var nv = [];
      gs.forEach(function (g) { var p = [], q = [], k; for (k = 0; k < g.length; k++) { (k % 2 ? q : p).push(g[k]); } nv.push(p, q); });
      gs = nv;
    }
    return gs;
  }
  function bin(j, m) { var s = j.toString(2); while (s.length < m) { s = '0' + s; } return s; }
  function maj() {
    var N = +sn.value, m = Math.round(Math.log(N) / Math.LN2), niveau = Math.min(+sl.value, m), i;
    sl.max = m; if (+sl.value > m) { sl.value = m; niveau = m; }
    lv.textContent = niveau;
    var gs = groupes(N, niveau), h = '';
    gs.forEach(function (g, gi) {
      h += '<div class="fb-g" style="border-color:' + COUL[gi % COUL.length] + '">';
      g.forEach(function (j) { h += '<div class="fb-c" style="background:' + COUL[gi % COUL.length] + '"><b>' + j + '</b><span>' + bin(j, m) + '</span></div>'; });
      h += '</div>';
    });
    row.innerHTML = h;
    /* papillons : on range les entrées dans l'ordre obtenu au dernier niveau (inversion des bits) */
    var stage = niveau === 0 ? 0 : m - niveau + 1, W = F.larg(svg), X0 = 56, X1 = W - 56, step = Math.min(24, 190 / N), H = 14 + step * N + 8, s, b, k, o = '';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    function xs(c) { return X0 + (X1 - X0) * c / m; }
    function ys(r) { return 14 + step * (r + 0.5); }
    for (s = 1; s <= m; s++) {
      var len = 1 << s, hf = len >> 1, on = (s === stage), col = on ? COUL[(s - 1) % COUL.length] : '#CBD5E1', sw = on ? 1.8 : 1;
      for (b = 0; b < N; b += len) {
        for (k = 0; k < hf; k++) {
          var u = b + k, v = u + hf;
          o += '<g stroke="' + col + '" stroke-width="' + sw + '"><line x1="' + xs(s - 1) + '" y1="' + ys(u) + '" x2="' + xs(s) + '" y2="' + ys(u) + '"/><line x1="' + xs(s - 1) + '" y1="' + ys(v) + '" x2="' + xs(s) + '" y2="' + ys(v) + '"/><line x1="' + xs(s - 1) + '" y1="' + ys(u) + '" x2="' + xs(s) + '" y2="' + ys(v) + '"/><line x1="' + xs(s - 1) + '" y1="' + ys(v) + '" x2="' + xs(s) + '" y2="' + ys(u) + '"/></g>';
          if (on && hf <= 2) { o += '<text x="' + (xs(s - 1) + (xs(s) - xs(s - 1)) * 0.22) + '" y="' + (ys(v) - 3) + '" font-size="9.5" fill="' + col + '" font-weight="bold">ω' + sup(k * N / len) + '</text>'; }
        }
      }
    }
    for (i = 0; i <= m; i++) { for (k = 0; k < N; k++) { o += '<circle cx="' + xs(i) + '" cy="' + ys(k) + '" r="2.6" fill="#334155"/>'; } }
    for (k = 0; k < N; k++) {
      o += '<text x="' + (X0 - 9) + '" y="' + (ys(k) + 3.5) + '" text-anchor="end" font-size="10.5" fill="#004D80">a' + sub(F.rev(k, m)) + '</text>';
      o += '<text x="' + (X1 + 9) + '" y="' + (ys(k) + 3.5) + '" text-anchor="start" font-size="10.5" fill="#970E53">Â' + sub(k) + '</text>';
    }
    svg.innerHTML = o;
    var txt;
    if (niveau === 0) { txt = 'Niveau $0$&nbsp;: un seul groupe de $' + N + '$ indices. Le schéma en papillons montre le calcul complet, de gauche à droite.'; }
    else if (niveau < m) { txt = 'Niveau $' + niveau + '$&nbsp;: $' + (1 << niveau) + '$ groupes de $' + (N >> niveau) + '$ indices. Dans chaque groupe, les indices de rang pair passent à gauche, ceux de rang impair à droite. L\'étape $' + stage + '$ des papillons (en couleur) recompose des transformées de taille $' + (1 << (stage - 1)) + '$ en transformées de taille $' + (1 << stage) + '$&nbsp;: chaque papillon calcule $u + \\omega^{j} v$ et $u - \\omega^{j} v$ à partir de deux valeurs $u$ et $v$, avec $\\omega = \\mathrm{e}^{2\\mathrm{i}\\pi/' + (1 << stage) + '}$ et $j$ le rang dans le bloc.'; }
    else { txt = 'Niveau $' + m + '$&nbsp;: tous les groupes sont réduits à un indice, et la transformée d\'un seul nombre est ce nombre. L\'ordre obtenu est celui des écritures binaires lues à l\'envers&nbsp;: sous chaque indice, son écriture binaire&nbsp;; par exemple $1 = ' + bin(1, m) + '_2$ se retrouve en position $' + F.rev(1, m) + ' = ' + bin(F.rev(1, m), m) + '_2$. Les papillons de l\'étape $1$ (en couleur) combinent ces indices deux par deux.'; }
    val.innerHTML = txt;
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  sn.addEventListener('change', function () { sl.value = Math.min(+sl.value, Math.round(Math.log(+sn.value) / Math.LN2)); maj(); });
  sl.addEventListener('input', maj);
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  maj();
})();
</script>

L'algorithme tient en quelques lignes. Le code ci-dessous multiplie deux polynômes comme décrit plus haut (il retrouve $(1 + 2x)(3 + x + x^2) = 3 + 7x + 3x^2 + 2x^3$).

{{< runpython lang="pyodide" mode="toggle" default="code" height="460" width="800" >}}
from cmath import exp, pi

def fft(a, inverse=False):
    n = len(a)
    if n == 1:
        return a[:]
    pair = fft(a[0::2], inverse)      # coefficients d'indice pair
    impair = fft(a[1::2], inverse)    # coefficients d'indice impair
    sens = -1 if inverse else 1
    w = [exp(sens * 2j * pi * k / n) for k in range(n // 2)]
    haut = [pair[k] + w[k] * impair[k] for k in range(n // 2)]
    bas = [pair[k] - w[k] * impair[k] for k in range(n // 2)]
    return haut + bas

def multiplier(a, b):
    n = 1
    while n < len(a) + len(b) - 1:    # taille : puissance de 2 assez grande
        n *= 2
    A = fft(a + [0] * (n - len(a)))
    B = fft(b + [0] * (n - len(b)))
    C = fft([x * y for x, y in zip(A, B)], inverse=True)
    return [round((c / n).real) for c in C][:len(a) + len(b) - 1]

print(multiplier([1, 2], [3, 1, 1]))
print(multiplier([3, 2, 1], [6, 5, 4]))   # 123 x 456, coefficients de 3 + 2x + x^2 et 6 + 5x + 4x^2
{{< /runpython >}}

## Combien de temps gagne-t-on&nbsp;?

<table class="tbl">
<tr><th>coefficients $n$</th><td>$10^3$</td><td>$10^6$</td><td>$10^9$</td></tr>
<tr><th>produit direct ($n^2$)</th><td>$10^6$</td><td>$10^{12}$</td><td>$10^{18}$</td></tr>
<tr><th>FFT ($n \log_2 n$)</th><td>$10^4$</td><td>$2 \times 10^7$</td><td>$3 \times 10^{10}$</td></tr>
<tr><th>gain</th><td>$\times 100$</td><td>$\times 50\,000$</td><td>$\times 3 \times 10^7$</td></tr>
</table>

Dans la figure suivante, le navigateur chronomètre en direct les deux méthodes sur des polynômes aléatoires dont on double à chaque fois la taille. Les durées dépendent de l'ordinateur, mais la forme des courbes non&nbsp;: la méthode directe quadruple quand la taille double, la FFT fait un peu plus que doubler. (Pour les petites tailles, la méthode directe, plus simple, est la plus rapide.)

<div class="fig" style="max-width:42rem">
<div class="fig-titre">Produit direct contre FFT, chronométrés dans votre navigateur</div>
<p class="fig-ctl"><label for="fc-max">Taille maximale $n$ (nombre de coefficients de chaque polynôme)&nbsp;:</label><select id="fc-max" class="sel-seul"><option value="10">1 024</option><option value="12">4 096</option><option value="13" selected>8 192</option><option value="14">16 384</option></select></p>
<p class="fig-ctl"><button type="button" id="fc-go">Lancer le chronométrage ▶</button></p>
<svg id="fc-svg" data-adapt="1" viewBox="0 0 400 270" role="img" aria-label="Temps de calcul du produit direct et par FFT selon la taille, en échelles logarithmiques"></svg>
<p class="fig-val" id="fc-val"></p>
<p class="fig-val note"><span class="la-sw" style="background:#004D80"></span> produit direct &nbsp; <span class="la-sw" style="background:#C2770B"></span> produit par FFT &nbsp; Échelles logarithmiques sur les deux axes&nbsp;: une droite de pente $p$ correspond à un temps proportionnel à $n^p$.</p>
</div>
<script>
(function () {
  var F = window.FFTJS, bt = document.getElementById('fc-go'), sm = document.getElementById('fc-max'), svg = document.getElementById('fc-svg'), val = document.getElementById('fc-val'), pts = { n: [], t: [], f: [] }, enCours = false, jeton = 0;
  var L = 54, R = 386, T = 14, B = 232, Wv = 400, Hv = 270;
  function unite(ms) { if (ms >= 1000) { return F.nb(ms / 1000, 0) + ' s'; } if (ms >= 1) { return F.nb(ms, 0) + ' ms'; } if (ms >= 0.001) { return F.nb(ms * 1000, 0) + ' µs'; } return F.nb(ms * 1e6, 0) + ' ns'; }
  function duree(f, mini, chaud) { if (chaud) { f(); } var t0 = performance.now(), reps = 0, t1; do { f(); reps++; t1 = performance.now(); } while (t1 - t0 < mini || t1 <= t0); return (t1 - t0) / reps; }
  function pente(xs, ys) {
    var n = xs.length, i, sx = 0, sy = 0, sxx = 0, sxy = 0; if (n < 3) { return NaN; }
    for (i = 0; i < n; i++) { var x = Math.log(xs[i]), y = Math.log(ys[i]); sx += x; sy += y; sxx += x * x; sxy += x * y; }
    return (n * sxy - sx * sy) / (n * sxx - sx * sx);
  }
  function dessiner() {
    Wv = F.larg(svg); Hv = Math.round(Math.max(230, Math.min(320, Wv * 0.58))); R = Wv - 14; B = Hv - 38; svg.setAttribute('viewBox', '0 0 ' + Wv + ' ' + Hv);
    var o = '', i, mx = +sm.value, ymin = Infinity, ymax = -Infinity;
    pts.t.concat(pts.f).forEach(function (v) { ymin = Math.min(ymin, v); ymax = Math.max(ymax, v); });
    if (!isFinite(ymin)) { ymin = 1e-4; ymax = 1e3; }
    var lo = Math.floor(Math.log(ymin) / Math.LN10) - 0, hi = Math.ceil(Math.log(ymax) / Math.LN10);
    if (mx >= 13) { hi = Math.max(hi, 2); lo = Math.min(lo, -4); } else { hi = Math.max(hi, 1); lo = Math.min(lo, -4); }
    function X(e) { return L + (R - L) * (e - 4) / (mx - 4); }
    function Y(v) { return B - (B - T) * (Math.log(v) / Math.LN10 - lo) / (hi - lo); }
    for (i = lo; i <= hi; i++) { o += '<line x1="' + L + '" y1="' + Y(Math.pow(10, i)) + '" x2="' + R + '" y2="' + Y(Math.pow(10, i)) + '" stroke="#E2E8F0"/><text x="' + (L - 5) + '" y="' + (Y(Math.pow(10, i)) + 3.5) + '" text-anchor="end" font-size="9.5" fill="#64748B">' + unite(Math.pow(10, i)) + '</text>'; }
    for (i = 4; i <= mx; i += (mx > 11 ? 2 : 1)) { o += '<line x1="' + X(i) + '" y1="' + T + '" x2="' + X(i) + '" y2="' + B + '" stroke="#F1F5F9"/><text x="' + X(i) + '" y="' + (B + 14) + '" text-anchor="middle" font-size="9.5" fill="#64748B">' + (1 << i).toLocaleString('fr-FR').replace(/ /g, ' ') + '</text>'; }
    o += '<text x="' + ((L + R) / 2) + '" y="' + (B + 30) + '" text-anchor="middle" font-size="10.5" fill="#334155">nombre de coefficients n</text>';
    o += '<text transform="translate(12 ' + ((T + B) / 2) + ') rotate(-90)" text-anchor="middle" font-size="10.5" fill="#334155">temps de calcul</text>';
    o += '<rect x="' + L + '" y="' + T + '" width="' + (R - L) + '" height="' + (B - T) + '" fill="none" stroke="#94A3B8"/>';
    [['t', '#004D80'], ['f', '#C2770B']].forEach(function (s) {
      var d = '', j;
      for (j = 0; j < pts.n.length; j++) { d += (j ? 'L' : 'M') + X(Math.log(pts.n[j]) / Math.LN2).toFixed(1) + ' ' + Y(pts[s[0]][j]).toFixed(1); }
      if (d) { o += '<path d="' + d + '" fill="none" stroke="' + s[1] + '" stroke-width="2"/>'; }
      for (j = 0; j < pts.n.length; j++) { o += '<circle cx="' + X(Math.log(pts.n[j]) / Math.LN2).toFixed(1) + '" cy="' + Y(pts[s[0]][j]).toFixed(1) + '" r="3.2" fill="' + s[1] + '"/>'; }
    });
    svg.innerHTML = o;
  }
  function resume(fin, ok) {
    var k = pts.n.length, ptxt = '', pt = pente(pts.n, pts.t), pf = pente(pts.n, pts.f);
    if (!k) { val.innerHTML = ''; return; }
    var s = 'Pour $n = ' + pts.n[k - 1].toLocaleString('fr-FR').replace(/ /g, '\\,') + '$&nbsp;: produit direct ' + unite(pts.t[k - 1]) + ', produit par FFT ' + unite(pts.f[k - 1]) + ' (rapport ' + F.nb(pts.t[k - 1] / pts.f[k - 1], 1) + ').';
    if (fin) { s += ' Pente moyenne sur la courbe&nbsp;: ' + F.nb(pt, 2) + ' pour le produit direct (théorie&nbsp;: $2$), ' + F.nb(pf, 2) + ' pour la FFT (théorie&nbsp;: $1$, à un facteur logarithmique près, que les petites tailles brouillent). ' + (ok ? 'Les deux produits coïncident.' : 'Attention&nbsp;: écart entre les deux produits.'); }
    val.innerHTML = s;
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  function lancer() {
    if (enCours) { jeton++; }
    var mon = ++jeton, mx = +sm.value, e = 4, ok = true;
    pts = { n: [], t: [], f: [] }; enCours = true; bt.textContent = 'Arrêter ■'; dessiner(); val.innerHTML = 'Chronométrage en cours…';
    function pas() {
      if (mon !== jeton) { return; }
      if (e > mx) { enCours = false; bt.textContent = 'Relancer le chronométrage ▶'; dessiner(); resume(true, ok); return; }
      var n = 1 << e, a = new Float64Array(n), b = new Float64Array(n), i;
      for (i = 0; i < n; i++) { a[i] = Math.floor(Math.random() * 10); b[i] = Math.floor(Math.random() * 10); }
      var c1 = F.naif(a, b), c2 = F.rapide(a, b), mxe = 0;
      for (i = 0; i < c1.length; i++) { mxe = Math.max(mxe, Math.abs(c1[i] - c2[i])); }
      if (mxe > 0.01) { ok = false; }
      var tn = duree(function () { F.naif(a, b); }, 30, n <= 2048), tf = duree(function () { F.rapide(a, b); }, 30, true);
      pts.n.push(n); pts.t.push(Math.max(tn, 1e-5)); pts.f.push(Math.max(tf, 1e-5));
      dessiner(); resume(false, ok); e++; setTimeout(pas, 20);
    }
    setTimeout(pas, 30);
  }
  bt.addEventListener('click', function () { if (enCours) { jeton++; enCours = false; bt.textContent = 'Relancer le chronométrage ▶'; resume(false, true); } else { lancer(); } });
  sm.addEventListener('change', function () { jeton++; enCours = false; bt.textContent = 'Lancer le chronométrage ▶'; pts = { n: [], t: [], f: [] }; dessiner(); val.innerHTML = ''; });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; dessiner(); } }); })(window.innerWidth);
  dessiner();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">Une découverte faite deux fois (et oubliée une fois)</summary>
<p>La transformée de Fourier rapide est publiée en 1965 par James Cooley (IBM) et John Tukey (Princeton). Elle fait passer le calcul d'une transformée sur $N$ points de $N^2$ opérations à environ $N\log_2 N$&nbsp;: pour un million de points, $10^{12}$ opérations deviennent $2 \times 10^7$, soit $50\,000$ fois moins. Richard Garwin, conseiller scientifique du président Kennedy, y voit un moyen de traiter plus vite des signaux sismiques pour détecter des essais nucléaires, et presse Cooley de la programmer.</p>
<p>Le principe est pourtant plus ancien. Gauss l'avait trouvé vers 1805 pour calculer l'orbite d'astéroïdes à partir d'observations (c'est le même Gauss que celui de Cérès), mais son calcul est resté dans ses papiers, en latin, et n'a été publié qu'après sa mort.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Kolmogorov, Karatsuba et la semaine qui a tout changé</summary>
<p>En 1960, Andreï Kolmogorov, l'un des plus grands mathématiciens du XX<sup>e</sup> siècle, est persuadé qu'il faut de l'ordre de $n^2$ opérations pour multiplier deux nombres à $n$ chiffres. Il le dit dans un séminaire à l'université de Moscou. Dans la semaine, l'un de ses étudiants, Anatoli Karatsuba, 23 ans, trouve un algorithme plus rapide, en $n^{\log_2 3} \approx n^{1{,}585}$. Il consiste à calculer $(a + bx)(c + dx)$ avec trois multiplications au lieu de quatre, en remarquant que $ad + bc = (a + b)(c + d) - ac - bd$. Kolmogorov, fort impressionné, abandonne sa conjecture.</p>
<p>La FFT va beaucoup plus loin. En 1971, Arnold Schönhage et Volker Strassen l'utilisent pour multiplier des entiers en $O(n \log n \log\log n)$, un algorithme que l'on retrouve dans la bibliothèque GMP. Il faudra attendre 2019 pour que David Harvey et Joris van der Hoeven établissent qu'on peut multiplier en $O(n \log n)$, et l'on conjecture que c'est optimal.</p>
</details>

## Fourier&nbsp;: convolution et filtrage

Les colonnes de $F\_N$ sont des suites de la forme $\left(\mathrm{e}^{2\mathrm{i}\pi jk/N}\right)\_j$, des **sinusoïdes** de fréquence $k$. Comme $F\_N/\sqrt{N}$ est unitaire, ces $N$ sinusoïdes forment une base orthonormée de $\mathbb{C}^N$, et la formule d'inversion dit que **tout signal est une somme de sinusoïdes pures**, dont $\hat{a}\_k$ donne l'amplitude et la phase. Calculer une TFD, c'est changer de base orthonormée.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de convolution</div>

La TFD transforme la convolution en produit terme à terme&nbsp;: $\widehat{a \* b} = \hat{a} \cdot \hat{b}$ (pour la convolution circulaire de $N$ points, ou la convolution ordinaire si l'on a complété les suites par des zéros).

</div>

C'est exactement ce que fait la multiplication de polynômes par FFT. Elle a un sens physique&nbsp;: **filtrer** un signal (lui appliquer un système linéaire, comme un amplificateur ou une cavité) revient à le convoluer avec la réponse du système, c'est-à-dire à multiplier chacune de ses fréquences par un facteur. Pour supprimer les hautes fréquences (le souffle d'un enregistrement), on met à zéro les coefficients de grande fréquence. Dans la figure suivante, un signal est la somme de quatre notes pures et d'un bruit. Le spectre montre ses fréquences&nbsp;; en coupant celles qui dépassent un seuil et en revenant au signal, on retire le bruit.

<div class="fig" style="max-width:42rem">
<div class="fig-titre">Spectre d'un signal et filtrage passe-bas</div>
<p class="fig-ctl"><label for="fd-a1">Note de fréquence $3$&nbsp;: <span id="fd-a1v" class="badge"></span></label><input type="range" id="fd-a1" min="0" max="1" step="0.05" value="1"></p>
<p class="fig-ctl"><label for="fd-a2">Note de fréquence $7$&nbsp;: <span id="fd-a2v" class="badge"></span></label><input type="range" id="fd-a2" min="0" max="1" step="0.05" value="0.7"></p>
<p class="fig-ctl"><label for="fd-a3">Note de fréquence $12$&nbsp;: <span id="fd-a3v" class="badge"></span></label><input type="range" id="fd-a3" min="0" max="1" step="0.05" value="0.5"></p>
<p class="fig-ctl"><label for="fd-a4">Note de fréquence $19$&nbsp;: <span id="fd-a4v" class="badge"></span></label><input type="range" id="fd-a4" min="0" max="1" step="0.05" value="0.35"></p>
<p class="fig-ctl"><label for="fd-b">Bruit&nbsp;: <span id="fd-bv" class="badge"></span></label><input type="range" id="fd-b" min="0" max="1.5" step="0.05" value="0.6"></p>
<p class="fig-ctl"><button type="button" id="fd-nb">Nouveau bruit</button></p>
<p class="fig-ctl"><label for="fd-c">Fréquence de coupure&nbsp;: <span id="fd-cv" class="badge"></span></label><input type="range" id="fd-c" min="1" max="64" step="1" value="24"></p>
<svg id="fd-sig" data-adapt="1" viewBox="0 0 400 150" role="img" aria-label="Le signal bruité et le signal filtré"></svg>
<svg id="fd-spec" data-adapt="1" viewBox="0 0 400 140" role="img" aria-label="Le spectre du signal" style="margin-top:0.5em"></svg>
<p class="fig-val" id="fd-val"></p>
<p class="fig-val note"><span class="la-sw" style="background:#CBD5E1"></span> signal bruité &nbsp; <span class="la-sw" style="background:#004D80"></span> signal filtré &nbsp; <span class="la-sw" style="background:#C2770B"></span> fréquences conservées du spectre. Le signal est échantillonné en $128$ points&nbsp;; le spectre s'arrête à la fréquence $64$.</p>
</div>
<script>
(function () {
  var F = window.FFTJS, N = 128, FREQ = [3, 7, 12, 19], graine = 7, bruit = [], A = [], i;
  var sig = document.getElementById('fd-sig'), spec = document.getElementById('fd-spec'), val = document.getElementById('fd-val'), sb = document.getElementById('fd-b'), sc = document.getElementById('fd-c');
  for (i = 1; i <= 4; i++) { A.push(document.getElementById('fd-a' + i)); }
  function alea() { graine = (graine * 1664525 + 1013904223) % 4294967296; return graine / 4294967296; }
  function nouveau() { bruit = []; var k; for (k = 0; k < N; k++) { bruit.push((alea() + alea() + alea() + alea() - 2) * 1.73); } }
  function maj() {
    var amp = A.map(function (e) { return parseFloat(e.value); }), sg = parseFloat(sb.value), cp = +sc.value, t, k, j;
    A.forEach(function (e, j2) { document.getElementById('fd-a' + (j2 + 1) + 'v').textContent = F.nb(amp[j2], 2); });
    document.getElementById('fd-bv').textContent = F.nb(sg, 2); document.getElementById('fd-cv').textContent = cp;
    var pur = [], x = new Float64Array(N), xi = new Float64Array(N);
    for (t = 0; t < N; t++) { var s = 0; for (j = 0; j < 4; j++) { s += amp[j] * Math.sin(2 * Math.PI * FREQ[j] * t / N); } pur.push(s); x[t] = s + sg * bruit[t]; }
    var bru = Float64Array.from(x);
    F.fft(x, xi, false);
    var mod = [], y = Float64Array.from(x), yi = Float64Array.from(xi);
    for (k = 0; k <= N / 2; k++) { mod.push((k === 0 || k === N / 2 ? 1 : 2) * Math.hypot(x[k], xi[k]) / N); }
    for (k = 0; k < N; k++) { var kk = Math.min(k, N - k); if (kk > cp) { y[k] = 0; yi[k] = 0; } }
    F.fft(y, yi, true);
    var e0 = 0, e1 = 0;
    for (t = 0; t < N; t++) { e0 += Math.pow(bru[t] - pur[t], 2); e1 += Math.pow(y[t] - pur[t], 2); }
    e0 = Math.sqrt(e0 / N); e1 = Math.sqrt(e1 / N);
    /* signal */
    var W = F.larg(sig), H = Math.round(Math.max(120, Math.min(210, W * 0.34))), o = '', YM = 3.2;
    sig.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    function X(t2) { return 8 + (W - 16) * t2 / (N - 1); }
    function Y(v) { return H / 2 - (H / 2 - 8) * Math.max(-YM, Math.min(YM, v)) / YM; }
    o += '<line x1="8" y1="' + H / 2 + '" x2="' + (W - 8) + '" y2="' + H / 2 + '" stroke="#E2E8F0"/>';
    var d1 = '', d2 = '';
    for (t = 0; t < N; t++) { d1 += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(bru[t]).toFixed(1); d2 += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(y[t]).toFixed(1); }
    o += '<path d="' + d1 + '" fill="none" stroke="#CBD5E1" stroke-width="1.4"/><path d="' + d2 + '" fill="none" stroke="#004D80" stroke-width="2.2"/>';
    sig.innerHTML = o;
    /* spectre */
    var HS = Math.round(Math.max(120, Math.min(190, W * 0.3))), B2 = HS - 36, o2 = '', M = 1.2, bw = (W - 16) / (N / 2 + 1);
    function YS(v) { return B2 - (B2 - 8) * Math.min(v, M) / M; }
    for (k = 0; k <= N / 2; k++) {
      var on = k <= cp, xb = 8 + k * bw;
      o2 += '<rect x="' + xb.toFixed(1) + '" y="' + YS(mod[k]).toFixed(1) + '" width="' + (bw * 0.78).toFixed(1) + '" height="' + (B2 - YS(mod[k])).toFixed(1) + '" fill="' + (on ? '#C2770B' : '#CBD5E1') + '"/>';
    }
    o2 += '<line x1="8" y1="' + B2 + '" x2="' + (W - 8) + '" y2="' + B2 + '" stroke="#94A3B8"/>';
    for (k = 0; k <= 64; k += 16) { o2 += '<text x="' + (8 + k * bw + bw * 0.4).toFixed(1) + '" y="' + (B2 + 12) + '" text-anchor="middle" font-size="9.5" fill="#64748B">' + k + '</text>'; }
    FREQ.forEach(function (f) { o2 += '<circle cx="' + (8 + f * bw + bw * 0.39).toFixed(1) + '" cy="' + (B2 + 19) + '" r="2.6" fill="#970E53"/>'; });
    o2 += '<text x="' + (W - 8) + '" y="' + (B2 + 28) + '" text-anchor="end" font-size="9.5" fill="#970E53">● fréquences des quatre notes</text>';
    var xc = 8 + (cp + 1) * bw;
    o2 += '<line x1="' + xc.toFixed(1) + '" y1="6" x2="' + xc.toFixed(1) + '" y2="' + B2 + '" stroke="#970E53" stroke-dasharray="4 3"/>';
    o2 += '<text x="10" y="14" font-size="9.5" fill="#64748B">amplitude</text><text x="' + (W - 8) + '" y="14" text-anchor="end" font-size="9.5" fill="#64748B">fréquence</text>';
    spec.setAttribute('viewBox', '0 0 ' + W + ' ' + HS); spec.innerHTML = o2;
    val.innerHTML = 'Écart quadratique moyen au signal pur&nbsp;: <b>' + F.nb(e0, 2) + '</b> avant filtrage, <b>' + F.nb(e1, 2) + '</b> après.' + (cp < 19 && amp[3] > 0 ? ' Une coupure sous $19$ supprime aussi la quatrième note&nbsp;: l\'écart remonte.' : '');
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  nouveau();
  A.concat([sb, sc]).forEach(function (e) { e.addEventListener('input', maj); });
  document.getElementById('fd-nb').addEventListener('click', function () { nouveau(); maj(); });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  maj();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">La FFT dans la vie courante</summary>
<p><b>Imagerie.</b> Un appareil d'IRM ne mesure pas l'image, mais sa transformée de Fourier (l'«&nbsp;espace de Fourier&nbsp;» des fréquences spatiales), que l'ordinateur ramène à l'image par FFT inverse. <b>Compression.</b> Les formats JPEG (images) et MP3 (sons) découpent le signal en blocs et utilisent des cousins de la TFD (transformées en cosinus), qui séparent les fréquences utiles de celles que l'œil et l'oreille perçoivent à peine. <b>Reconnaissance musicale.</b> Une application qui identifie un morceau calcule le spectrogramme de l'extrait (une FFT sur des fenêtres successives) et compare les crêtes du spectre à une base de données. <b>Calcul exact.</b> Les records de décimales de $\pi$ reposent sur des multiplications de nombres de milliards de chiffres, effectuées par des FFT. <b>Corps finis.</b> Le même découpage fonctionne avec des racines de l'unité dans un corps fini, ce qui permet de calculer sans erreur d'arrondi, et sert aux codes correcteurs (voir la page [Algèbre linéaire](../lineaire/)).</p>
</details>

## Exercices

<details class="exercice">
<summary class="exercice-titre">Cinq exercices</summary>
<p><b>1.</b> Calculer $(1 + 2x)(3 + x + x^2)$ par convolution, puis retrouver le résultat en évaluant en $x = 10$ ($21 \times 113$).</p>
<details class="solution">
<summary>Solution</summary>
<p>$c_0 = 1 \times 3 = 3$, $c_1 = 1 \times 1 + 2 \times 3 = 7$, $c_2 = 1 \times 1 + 2 \times 1 = 3$, $c_3 = 2 \times 1 = 2$&nbsp;: $3 + 7x + 3x^2 + 2x^3$. En $x = 10$, on trouve $3 + 70 + 300 + 2000 = 2373 = 21 \times 113$.</p>
</details>
<p><b>2.</b> Calculer la TFD de $a = (1, 2, 3, 0)$ avec $N = 4$ ($\omega = \mathrm{i}$).</p>
<details class="solution">
<summary>Solution</summary>
<p>On évalue $A(x) = 1 + 2x + 3x^2$ en $1$, $\mathrm{i}$, $-1$, $-\mathrm{i}$&nbsp;: $A(1) = 6$, $A(\mathrm{i}) = 1 + 2\mathrm{i} - 3 = -2 + 2\mathrm{i}$, $A(-1) = 1 - 2 + 3 = 2$ et $A(-\mathrm{i}) = 1 - 2\mathrm{i} - 3 = -2 - 2\mathrm{i}$. Donc $\hat{a} = (6, -2 + 2\mathrm{i}, 2, -2 - 2\mathrm{i})$.</p>
</details>
<p><b>3.</b> Quelle est la TFD de $(1, 0, 0, 0)$&nbsp;? Et celle de $(1, 1, 1, 1)$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Pour $a = (1, 0, 0, 0)$, $A(x) = 1$ et toutes les valeurs valent $1$&nbsp;: $\hat{a} = (1, 1, 1, 1)$. Pour $a = (1, 1, 1, 1)$, $A(x) = 1 + x + x^2 + x^3$ vaut $4$ en $1$ et $0$ aux trois autres racines quatrièmes de l'unité (somme géométrique)&nbsp;: $\hat{a} = (4, 0, 0, 0)$. Une impulsion est formée de toutes les fréquences à parts égales&nbsp;; un signal constant n'a qu'une fréquence, la fréquence nulle.</p>
</details>
<p><b>4.</b> Montrer que $\omega^{N/2} = -1$ et que les points $\omega^k$ et $\omega^{k + N/2}$ ont le même carré.</p>
<details class="solution">
<summary>Solution</summary>
<p>$\omega^{N/2} = \mathrm{e}^{\mathrm{i}\pi} = -1$. Donc $\omega^{k + N/2} = -\omega^k$, dont le carré est $\omega^{2k}$, comme celui de $\omega^k$.</p>
</details>
<p><b>5.</b> Combien de multiplications faut-il, environ, pour multiplier deux polynômes de degré $1\,023$ par la méthode directe&nbsp;? Et avec la FFT (on prend $N = 2048$ points, et trois transformées)&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Méthode directe&nbsp;: $1024^2 \approx 10^6$ multiplications. FFT&nbsp;: une transformée de taille $N = 2048 = 2^{11}$ coûte environ $\frac{N}{2}\log_2 N = 1024 \times 11 \approx 1{,}1 \times 10^4$ multiplications&nbsp;; trois transformées (deux directes, une inverse) en font $3{,}4 \times 10^4$, plus $2048$ produits terme à terme. Le rapport est d'environ $30$ pour cette taille.</p>
</details>
</details>


+++
title = "Paradoxe de Simpson"
date = 2021-03-06T14:20:50+01:00
weight = 3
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
.s1-tbl
{
    font-size: 0.86em;
    margin: 0.6em auto;
}
.s1-tbl th
{
    text-align: left;
}
.s1-tbl td, .s1-tbl th
{
    padding: 0.25em 0.5em;
    line-height: 1.25;
}
@media (max-width: 480px)
{
    .s1-tbl
    {
        font-size: 0.78em;
    }
    .s1-tbl td, .s1-tbl th
    {
        padding: 0.2em 0.35em;
    }
}
</style>

# Paradoxe de Simpson

Ce paradoxe a fait des dégâts lors de la campagne de vaccination pour le Covid. Les chiffres de la vidéo sont proches des chiffres communiqués par l'État d'Israël qui était un des premiers pays à pouvoir vacciner.

{{< youtube-plus id="Bu3znAquSuk" ratio="16x9" width="800px" rounded=true shadow=true >}}


> [L'article](https://www.covid-datascience.com/post/israeli-data-how-can-efficacy-vs-severe-disease-be-strong-when-60-of-hospitalized-are-vaccinated) qui a servi en partie pour la vidéo.

<details class="encadre">
<summary class="encadre-titre">Berkeley, 1973</summary>
<p>À l'automne 1973, l'université de Californie à Berkeley admet $44$&nbsp;% des $8\,442$ hommes qui candidatent en master, contre $35$&nbsp;% des $4\,321$ femmes. Un écart de cette taille ne s'explique guère par le hasard, et l'université est soupçonnée de discrimination. Mais en examinant les départements un par un, Peter Bickel, Eugene Hammel et William O'Connell (<i>Science</i>, 1975) trouvent que, dans la plupart d'entre eux, les femmes sont admises à un taux voisin de celui des hommes, voire supérieur.</p>
<p>Le paradoxe vient de ce que les femmes candidataient plus souvent à des départements très sélectifs, où l'on refuse la majorité des candidats de tout sexe, et les hommes à des départements qui admettent beaucoup. Le phénomène avait été décrit par Karl Pearson en 1899 et Udny Yule en 1903&nbsp;; il porte le nom d'Edward Simpson, qui l'a étudié en 1951.</p>
</details>

## Un exemple chiffré&nbsp;: deux traitements des calculs rénaux

En 1986, Charig et ses collègues comparent dans le *British Medical Journal* deux traitements des calculs rénaux, la chirurgie ouverte (traitement A) et la néphrolithotomie percutanée (traitement B), sur $700$ patients. Voici les taux de réussite (calcul éliminé), selon la taille du calcul.

<table class="tbl">
<tr><th></th><th>Traitement A</th><th>Traitement B</th></tr>
<tr><th>Petits calculs</th><td>$\dfrac{81}{87} = 93\,\%$</td><td>$\dfrac{234}{270} = 87\,\%$</td></tr>
<tr><th>Gros calculs</th><td>$\dfrac{192}{263} = 73\,\%$</td><td>$\dfrac{55}{80} = 69\,\%$</td></tr>
<tr><th>Ensemble</th><td>$\dfrac{273}{350} = 78\,\%$</td><td>$\dfrac{289}{350} = 83\,\%$</td></tr>
</table>

Le traitement A réussit mieux **dans chaque catégorie**, et le traitement B réussit mieux **sur l'ensemble**. Les deux affirmations sont exactes. Elles ne se contredisent pas, parce que les patients n'ont pas été répartis au hasard&nbsp;: A a été appliqué à $263$ gros calculs sur $350$ ($75\\,\\%$), B à $80$ sur $350$ ($23\\,\\%$). Or les gros calculs sont plus difficiles à traiter, quel que soit le traitement. Le taux global de A est tiré vers le bas par une patientèle plus difficile, ce qui n'a rien à voir avec la qualité du traitement.

## Le mécanisme&nbsp;: des moyennes pondérées

Un taux global est une **moyenne des taux par catégorie, pondérée par la composition du groupe**. Deux groupes de composition différente ne se comparent donc pas à armes égales.

<div class="bloc bloc-def">
<div class="bloc-titre">Taux global et taux par strate</div>

On compare deux groupes $g \in \\{1, 2\\}$ (deux traitements, deux sexes…) dont les individus sont répartis en **strates** $s$ (taille du calcul, département, classe d'âge…). On note $n\_{g,s}$ l'effectif du groupe $g$ dans la strate $s$, $k\_{g,s}$ le nombre de succès parmi eux, et

<p style="text-align:center">$t_{g,s} = \dfrac{k_{g,s}}{n_{g,s}}, \qquad w_{g,s} = \dfrac{n_{g,s}}{n_g}, \qquad T_g = \dfrac{\sum_s k_{g,s}}{n_g} = \sum_s w_{g,s}\,t_{g,s}.$</p>

$t\_{g,s}$ est le taux dans la strate, $w\_{g,s}$ le poids de la strate dans le groupe (les $w\_{g,s}$ d'un même groupe somment à $1$) et $T\_g$ le taux global.

</div>

L'égalité $T\_g = \sum\_s w\_{g,s}\\,t\_{g,s}$ est la formule des probabilités totales&nbsp;: $\mathbb{P}(\text{succès} \mid g) = \sum\_s \mathbb{P}(s \mid g)\\,\mathbb{P}(\text{succès} \mid g, s)$.

<div class="bloc bloc-prop">
<div class="bloc-titre">Décomposition de l'écart global</div>

<p style="text-align:center">$T_1 - T_2 = \underbrace{\sum_s w_{1,s}\,(t_{1,s} - t_{2,s})}_{\text{écart à l'intérieur des strates}} + \underbrace{\sum_s (w_{1,s} - w_{2,s})\,t_{2,s}}_{\text{effet de composition}}.$</p>

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Il suffit d'écrire $T\_1 - T\_2 = \sum\_s w\_{1,s}\\,t\_{1,s} - \sum\_s w\_{2,s}\\,t\_{2,s}$ et d'ajouter et retrancher $\sum\_s w\_{1,s}\\,t\_{2,s}$. $\square$

</div>

Dans l'exemple, le premier terme est positif, puisque A gagne dans chaque strate. Le second est négatif, et plus grand en valeur absolue&nbsp;: A concentre ses patients dans la strate où tous les taux sont bas. **Il y a inversion de Simpson lorsque l'effet de composition l'emporte sur l'écart à l'intérieur des strates et lui est opposé.**

Avec deux strates (facile, difficile), notons $x = w\_{1,2}$ la part de la strate difficile dans le groupe $1$ et $y = w\_{2,2}$ dans le groupe $2$. Alors

<p style="text-align:center">$T_1 - T_2 = \big(t_{1,1} + x\,(t_{1,2} - t_{1,1})\big) - \big(t_{2,1} + y\,(t_{2,2} - t_{2,1})\big)$</p>

est une fonction **affine** de $(x, y)$&nbsp;: les compositions pour lesquelles le groupe $1$ gagne globalement et celles pour lesquelles il perd sont séparées par une droite du plan $(x, y)$. Sur la diagonale $x = y$, les deux groupes ont la même composition et $T\_1 - T\_2 = (1 - x)(t\_{1,1} - t\_{2,1}) + x\\,(t\_{1,2} - t\_{2,2}) > 0$ si le groupe $1$ gagne dans chaque strate&nbsp;: **il n'y a pas d'inversion sans différence de composition**. La figure suivante montre cette carte. On y déplace la composition des deux groupes et l'on voit le taux global se renverser.

<div class="fig" style="max-width:42rem">
<div class="fig-titre">Quand le taux global se renverse</div>
<p class="fig-ctl"><label for="s1-p">Exemple&nbsp;:</label><select id="s1-p" class="sel-seul"><option value="0">Calculs rénaux (Charig, 1986)</option><option value="1">Berkeley 1973 (départements A et F)</option><option value="2">Vaccination (chiffres fictifs)</option></select></p>
<p class="fig-ctl"><label for="s1-x"><span id="s1-xl"></span>&nbsp;: <span id="s1-xv" class="badge"></span></label><input type="range" id="s1-x" min="0" max="100" step="1" value="75"></p>
<p class="fig-ctl"><label for="s1-y"><span id="s1-yl"></span>&nbsp;: <span id="s1-yv" class="badge"></span></label><input type="range" id="s1-y" min="0" max="100" step="1" value="23"></p>
<div class="duo"><svg id="s1-map" data-adapt="1" viewBox="0 0 300 290" role="img" aria-label="Carte des compositions pour lesquelles le taux global du premier groupe est supérieur ou inférieur à celui du second" style="cursor:crosshair"></svg>
<svg id="s1-path" data-adapt="1" viewBox="0 0 300 245" role="img" aria-label="Effectifs et succès cumulés des deux groupes, strate par strate"></svg></div>
<div style="overflow-x:auto"><table class="tbl s1-tbl" id="s1-tbl"></table></div>
<p class="fig-val" id="s1-val"></p>
<p class="fig-val note">Dans la carte, on clique ou l'on fait glisser le point (ou l'on utilise les curseurs). Les deux groupes comptent le même nombre d'individus dans le schéma du bas.</p>
</div>
<script>
(function () {
  var P = [
    { g: ['Traitement A', 'Traitement B'], gp: ['le traitement A', 'le traitement B'], court: 'réussite', s: ['petits calculs', 'gros calculs'], t: [[81 / 87, 192 / 263], [234 / 270, 55 / 80]], x: 263 / 350, y: 80 / 350, bas: false, pl: false, nom: 'Taux de réussite', pop: 'patients', ev: 'réussites', note: '' },
    { g: ['Femmes', 'Hommes'], gp: ['les femmes', 'les hommes'], court: 'admission', s: ['département A', 'département F'], t: [[0.82, 0.07], [0.62, 0.06]], x: 341 / 449, y: 373 / 1198, bas: false, pl: true, nom: "Taux d'admission", pop: 'candidats', ev: 'admissions', note: " Les taux sont ceux de Berkeley en 1973 pour deux des six plus grands départements&nbsp;; les autres départements ne sont pas pris en compte." },
    { g: ['Vaccinés', 'Non vaccinés'], gp: ['les vaccinés', 'les non vaccinés'], court: 'hospitalisation', s: ['moins de 50 ans', '50 ans et plus'], t: [[0.0004, 0.006], [0.001, 0.010]], x: 0.85, y: 0.10, bas: true, pl: true, nom: "Taux d'hospitalisation", pop: 'personnes', ev: 'hospitalisations', note: " Chiffres fictifs, choisis pour illustrer le mécanisme&nbsp;: ici un taux plus bas est meilleur." }
  ];
  var BLEU = '#004D80', OR = '#C2770B', ROSE = '#970E53', NS = 'http://www.w3.org/2000/svg';
  var sp = document.getElementById('s1-p'), sx = document.getElementById('s1-x'), sy = document.getElementById('s1-y'), map = document.getElementById('s1-map'), pth = document.getElementById('s1-path'), tbl = document.getElementById('s1-tbl'), val = document.getElementById('s1-val');
  var cur = P[0], gm = { W: 300, S: 232, X0: 44 };
  function larg(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function pc(v) { var p = v * 100, d = p >= 10 ? 0 : (p >= 1 ? 1 : 2); return p.toFixed(d).replace('.', ',') + ' %'; }
  function T(g, w) { return cur.t[g][0] + w * (cur.t[g][1] - cur.t[g][0]); }
  function dif(x, y) { return (cur.bas ? -1 : 1) * (T(0, x) - T(1, y)); }
  function charger(i) {
    cur = P[i]; sx.value = Math.round(cur.x * 100); sy.value = Math.round(cur.y * 100);
    document.getElementById('s1-xl').textContent = 'Part de « ' + cur.s[1] + ' » parmi ' + cur.gp[0];
    document.getElementById('s1-yl').textContent = 'Part de « ' + cur.s[1] + ' » parmi ' + cur.gp[1];
    maj();
  }
  function clip(f) {
    var sq = [[0, 0], [1, 0], [1, 1], [0, 1]], out = [], cont = [], i;
    for (i = 0; i < 4; i++) {
      var a = sq[i], b = sq[(i + 1) % 4], fa = f(a[0], a[1]), fb = f(b[0], b[1]);
      if (fa < 0) { out.push(a); }
      if ((fa < 0) !== (fb < 0)) { var u = fa / (fa - fb), q = [a[0] + u * (b[0] - a[0]), a[1] + u * (b[1] - a[1])]; out.push(q); cont.push(q); }
    }
    return { poly: out, cont: cont };
  }
  function centre(poly) { var cx = 0, cy = 0; poly.forEach(function (p) { cx += p[0]; cy += p[1]; }); return [cx / poly.length, cy / poly.length]; }
  function ticks(lo, hi, n) {
    var raw = (hi - lo) / n, mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), r = raw / mag, st = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag, t = [], v = Math.ceil(lo / st - 1e-9) * st;
    for (; v <= hi + 1e-9; v += st) { t.push(Math.round(v / st) * st); }
    return t;
  }
  function nbs(v) { return String(+v.toFixed(6)).replace('.', ','); }
  function carte(x, y) {
    var Wm = larg(map), Y0 = 12, S = Math.max(180, Math.min(Wm - 68, 360)), X0 = 44 + Math.round((Wm - 68 - S) / 2), o = '';
    gm.W = Wm; gm.S = S; gm.X0 = X0; map.setAttribute('viewBox', '0 0 ' + Wm + ' ' + (Y0 + S + 46));
    function px(u) { return X0 + S * u; }
    function py(v) { return Y0 + S * (1 - v); }
    o += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + S + '" height="' + S + '" fill="#E3F0FB"/>';
    var neg = clip(function (a, b) { return dif(a, b); }), pos = clip(function (a, b) { return -dif(a, b); });
    if (neg.poly.length >= 3) { o += '<polygon points="' + neg.poly.map(function (p) { return px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1); }).join(' ') + '" fill="#FBE4BE"/>'; }
    if (neg.cont.length === 2) { o += '<line x1="' + px(neg.cont[0][0]).toFixed(1) + '" y1="' + py(neg.cont[0][1]).toFixed(1) + '" x2="' + px(neg.cont[1][0]).toFixed(1) + '" y2="' + py(neg.cont[1][1]).toFixed(1) + '" stroke="' + OR + '" stroke-width="1.6"/>'; }
    o += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + S + '" height="' + S + '" fill="none" stroke="#94A3B8"/>';
    o += '<line x1="' + px(0) + '" y1="' + py(0) + '" x2="' + px(1) + '" y2="' + py(1) + '" stroke="#64748B" stroke-dasharray="4 3"/>';
    if (pos.poly.length >= 3) { var c = centre(pos.poly); o += '<text x="' + px(c[0]).toFixed(1) + '" y="' + py(c[1]).toFixed(1) + '" text-anchor="middle" font-size="11" fill="' + BLEU + '">pas d\'inversion</text>'; }
    if (neg.poly.length >= 3) { var c2 = centre(neg.poly); o += '<text x="' + px(c2[0]).toFixed(1) + '" y="' + py(c2[1]).toFixed(1) + '" text-anchor="middle" font-size="11" fill="#8A5208" font-weight="bold">inversion</text>'; }
    o += '<text x="' + px(0.97) + '" y="' + (py(0.97) + 22) + '" text-anchor="end" font-size="9.5" fill="#64748B">même composition\u00a0: diagonale</text>';
    [0, 0.5, 1].forEach(function (v) {
      o += '<text x="' + px(v) + '" y="' + (Y0 + S + 13) + '" text-anchor="middle" font-size="10" fill="#64748B">' + Math.round(v * 100) + ' %</text>';
      o += '<text x="' + (X0 - 5) + '" y="' + (py(v) + 3.5) + '" text-anchor="end" font-size="10" fill="#64748B">' + Math.round(v * 100) + ' %</text>';
    });
    o += '<text x="' + (X0 + S / 2) + '" y="' + (Y0 + S + 30) + '" text-anchor="middle" font-size="10.5" fill="#334155">part de « ' + cur.s[1] + ' » parmi ' + cur.gp[0] + '</text>';
    o += '<text transform="translate(10 ' + (Y0 + S / 2) + ') rotate(-90)" text-anchor="middle" font-size="' + (S < 230 ? 9.5 : 10.5) + '" fill="#334155">« ' + cur.s[1] + ' » parmi ' + cur.gp[1] + '</text>';
    o += '<line x1="' + px(x) + '" y1="' + py(y) + '" x2="' + px(x) + '" y2="' + (Y0 + S) + '" stroke="' + ROSE + '" stroke-dasharray="2 3" opacity="0.6"/><line x1="' + px(x) + '" y1="' + py(y) + '" x2="' + X0 + '" y2="' + py(y) + '" stroke="' + ROSE + '" stroke-dasharray="2 3" opacity="0.6"/>';
    o += '<circle cx="' + px(x) + '" cy="' + py(y) + '" r="7.5" fill="' + ROSE + '" stroke="#fff" stroke-width="2"/>';
    map.innerHTML = o;
  }
  function chemins(x, y) {
    var Wp = larg(pth), X0 = 52, Y0 = 12, W = Math.max(150, Wp - 94), H = Math.round(Math.max(130, Math.min(220, Wp * 0.5))), N = 1000, o = '', paths = [], e = [], g;
    for (g = 0; g < 2; g++) {
      var w = g === 0 ? x : y, n1 = (1 - w) * N, k1 = n1 * cur.t[g][0], k2 = k1 + w * N * cur.t[g][1];
      paths.push([[0, 0], [n1, k1], [N, k2]]); e.push(k2);
    }
    var ymax = Math.max(e[0], e[1]) * 1.15;
    function px(u) { return X0 + W * u / N; }
    function py(v) { return Y0 + H * (1 - v / ymax); }
    ticks(0, ymax, 4).forEach(function (t) { o += '<line x1="' + X0 + '" y1="' + py(t).toFixed(1) + '" x2="' + (X0 + W) + '" y2="' + py(t).toFixed(1) + '" stroke="#E2E8F0"/><text x="' + (X0 - 5) + '" y="' + (py(t) + 3.5).toFixed(1) + '" text-anchor="end" font-size="10" fill="#64748B">' + nbs(t) + '</text>'; });
    [0, 500, 1000].forEach(function (t) { o += '<text x="' + px(t) + '" y="' + (Y0 + H + 13) + '" text-anchor="middle" font-size="10" fill="#64748B">' + (t === 1000 ? '1 000' : t) + '</text>'; });
    o += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + H + '" fill="none" stroke="#94A3B8"/>';
    pth.setAttribute('viewBox', '0 0 ' + Wp + ' ' + (Y0 + H + 76));
    var cols = [BLEU, OR];
    for (g = 0; g < 2; g++) {
      var p = paths[g];
      o += '<line x1="' + px(0) + '" y1="' + py(0) + '" x2="' + px(N) + '" y2="' + py(e[g]).toFixed(1) + '" stroke="' + cols[g] + '" stroke-dasharray="4 3" opacity="0.55"/>';
      o += '<path d="M' + p.map(function (q) { return px(q[0]).toFixed(1) + ' ' + py(q[1]).toFixed(1); }).join('L') + '" fill="none" stroke="' + cols[g] + '" stroke-width="2.6" stroke-linejoin="round"/>';
      o += '<circle cx="' + px(p[1][0]).toFixed(1) + '" cy="' + py(p[1][1]).toFixed(1) + '" r="3.6" fill="#fff" stroke="' + cols[g] + '" stroke-width="2"/>';
      o += '<circle cx="' + px(N) + '" cy="' + py(e[g]).toFixed(1) + '" r="4" fill="' + cols[g] + '"/>';
    }
    var ya = py(e[0]) + 4, yb = py(e[1]) + 4, ec = yb - ya;
    if (Math.abs(ec) < 13) { var mid = (ya + yb) / 2, sg = ec >= 0 ? 1 : -1; ya = mid - sg * 6.5; yb = mid + sg * 6.5; }
    o += '<text x="' + (X0 + W + 7) + '" y="' + ya.toFixed(1) + '" font-size="10.5" font-weight="bold" fill="' + cols[0] + '">' + pc(T(0, x)) + '</text>';
    o += '<text x="' + (X0 + W + 7) + '" y="' + yb.toFixed(1) + '" font-size="10.5" font-weight="bold" fill="' + cols[1] + '">' + pc(T(1, y)) + '</text>';
    o += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + H + 29) + '" text-anchor="middle" font-size="10.5" fill="#334155">effectif cumulé (pour 1 000 ' + cur.pop + ' par groupe)</text>';
    o += '<text transform="translate(11 ' + (Y0 + H / 2) + ') rotate(-90)" text-anchor="middle" font-size="10.5" fill="#334155">' + cur.ev + ' cumulées</text>';
    o += '<g font-size="10.5"><circle cx="58" cy="' + (Y0 + H + 45) + '" r="4" fill="' + BLEU + '"/><text x="66" y="' + (Y0 + H + 49) + '" fill="' + BLEU + '">' + cur.g[0] + '</text><circle cx="168" cy="' + (Y0 + H + 45) + '" r="4" fill="' + OR + '"/><text x="176" y="' + (Y0 + H + 49) + '" fill="' + OR + '">' + cur.g[1] + '</text></g>';
    o += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + H + 66) + '" text-anchor="middle" font-size="9.5" fill="#64748B">○ passage de la première à la seconde strate</text>';
    pth.innerHTML = o;
  }
  function maj() {
    var x = sx.value / 100, y = sy.value / 100, t = cur.t, bas = cur.bas, d = dif(x, y), m = (x + y) / 2;
    document.getElementById('s1-xv').textContent = Math.round(x * 100) + ' %'; document.getElementById('s1-yv').textContent = Math.round(y * 100) + ' %';
    carte(x, y); chemins(x, y);
    function meil(a, b) { return bas ? a < b : a > b; }
    function cel(a, b, i) { return '<td' + (meil(i ? b : a, i ? a : b) ? ' style="font-weight:bold;color:#004D80"' : '') + '>' + pc(i ? b : a) + '</td>'; }
    var h = '<tr><th></th><th>' + cur.g[0] + '</th><th>' + cur.g[1] + '</th></tr>';
    h += '<tr><th>Part de «&nbsp;' + cur.s[1] + '&nbsp;»</th><td>' + pc(x) + '</td><td>' + pc(y) + '</td></tr>';
    h += '<tr><th>Taux de ' + cur.court + ',<br>' + cur.s[0] + '</th>' + cel(t[0][0], t[1][0], 0) + cel(t[0][0], t[1][0], 1) + '</tr>';
    h += '<tr><th>Taux de ' + cur.court + ',<br>' + cur.s[1] + '</th>' + cel(t[0][1], t[1][1], 0) + cel(t[0][1], t[1][1], 1) + '</tr>';
    h += '<tr><th>Ensemble</th>' + cel(T(0, x), T(1, y), 0) + cel(T(0, x), T(1, y), 1) + '</tr>';
    h += '<tr><th>Taux standardisé<br>(poids communs)</th>' + cel(T(0, m), T(1, m), 0) + cel(T(0, m), T(1, m), 1) + '</tr>';
    tbl.innerHTML = h;
    var v;
    if (d < -1e-12) { v = '<b style="color:#8A5208">Inversion de Simpson</b>&nbsp;: ' + cur.g[0] + (cur.pl ? ' font' : ' fait') + ' mieux dans chaque strate, mais moins bien sur l\'ensemble.'; }
    else if (d > 1e-12 && x !== y) { v = '<b style="color:#004D80">Pas d\'inversion</b>&nbsp;: ' + cur.g[0] + (cur.pl ? ' font' : ' fait') + ' mieux dans chaque strate et sur l\'ensemble.'; }
    else if (x === y) { v = '<b style="color:#004D80">Même composition</b>&nbsp;: les groupes sont comparables, l\'ensemble donne la même conclusion que chaque strate.'; }
    else { v = 'Égalité globale.'; }
    val.innerHTML = v + cur.note;
  }
  function depuis(e) {
    var r = map.getBoundingClientRect(), k = gm.W / r.width, vx = (e.clientX - r.left) * k, vy = (e.clientY - r.top) * k, X0 = gm.X0, Y0 = 12, S = gm.S;
    sx.value = Math.round(Math.max(0, Math.min(1, (vx - X0) / S)) * 100); sy.value = Math.round(Math.max(0, Math.min(1, 1 - (vy - Y0) / S)) * 100); maj();
  }
  map.addEventListener('pointerdown', function (e) { depuis(e); });
  map.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && e.buttons === 1) { depuis(e); } });
  sx.addEventListener('input', maj); sy.addEventListener('input', maj);
  sp.addEventListener('change', function () { charger(+sp.value); });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  charger(0);
})();
</script>

Le second schéma de la figure donne une lecture géométrique. Un groupe de $n$ individus dont $k$ réussissent est une flèche de composantes $(n, k)$, dont la pente est le taux $k/n$. Les deux strates d'un groupe sont deux flèches mises bout à bout, et la pente de la flèche totale est le taux global. La règle qui fait la moyenne est l'inégalité du médiant.

<div class="bloc bloc-prop">
<div class="bloc-titre">Inégalité du médiant</div>

Si $b, d > 0$ et $\dfrac{a}{b} < \dfrac{c}{d}$, alors $\dfrac{a}{b} < \dfrac{a + c}{b + d} < \dfrac{c}{d}$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

$\dfrac{a + c}{b + d} - \dfrac{a}{b} = \dfrac{bc - ad}{b\\,(b + d)}$ est positif puisque $bc > ad$, et de même $\dfrac{c}{d} - \dfrac{a + c}{b + d} = \dfrac{bc - ad}{d\\,(b + d)} > 0$. $\square$

</div>

Le taux global est donc compris entre les deux taux par strate, plus près de celui de la strate qui pèse le plus. Si le groupe $1$ a de meilleures flèches que le groupe $2$ strate par strate mais s'appuie sur une flèche courte pour la bonne strate et sur une longue pour la mauvaise, il finit plus bas.

{{< runpython lang="python" mode="toggle" default="code" height="480" width="800" >}}
# (succès, effectif) par taille de calcul, pour chaque traitement
A = {'petits': (81, 87), 'gros': (192, 263)}
B = {'petits': (234, 270), 'gros': (55, 80)}

def taux_par_strate(d):
    return {k: round(s / n, 3) for k, (s, n) in d.items()}

def taux_global(d):
    return sum(s for s, n in d.values()) / sum(n for s, n in d.values())

print("par strate  A :", taux_par_strate(A), " B :", taux_par_strate(B))
print("global      A : %.3f   B : %.3f" % (taux_global(A), taux_global(B)))

# taux standardisé : on applique aux deux traitements les mêmes poids,
# ceux de la population totale (tous patients confondus)
poids = {k: A[k][1] + B[k][1] for k in A}
total = sum(poids.values())

def taux_standardise(d):
    return sum(poids[k] / total * s / n for k, (s, n) in d.items())

print("standardisé A : %.3f   B : %.3f" % (taux_standardise(A), taux_standardise(B)))
{{< /runpython >}}

## Corrélations&nbsp;: la même inversion avec des nuages de points

Le renversement ne concerne pas que les taux. Une corrélation positive dans chaque groupe peut devenir négative lorsqu'on mélange les groupes. Les manchots de l'archipel Palmer (Antarctique) en donnent un exemple réel&nbsp;: sur $342$ individus de trois espèces, l'épaisseur du bec **diminue** quand sa longueur augmente (corrélation $r = -0{,}24$), alors que **dans chaque espèce** elle augmente ($r = 0{,}39$, $0{,}65$ et $0{,}64$). Les Gentoo ont un bec long mais fin, les Adélie un bec court mais épais&nbsp;: la différence entre espèces crée une tendance globale qui n'existe pas à l'intérieur des groupes.

Dans la figure suivante, on peut décocher la couleur des espèces pour voir le nuage tel qu'on l'aurait sans cette information, et construire soi-même, avec des données simulées, une pente globale opposée à la pente de chaque groupe.

<div class="fig" style="max-width:42rem">
<div class="fig-titre">Une pente globale opposée aux pentes des groupes</div>
<p class="fig-ctl"><label for="s2-j">Données&nbsp;:</label><select id="s2-j" class="sel-seul"><option value="p">Manchots de Palmer (données réelles)</option><option value="s">Données simulées</option></select></p>
<p class="fig-ctl"><label><input type="checkbox" id="s2-c" checked> Colorier les groupes</label></p>
<div id="s2-sim" style="display:none">
<p class="fig-ctl"><label for="s2-bi">Pente à l'intérieur de chaque groupe&nbsp;: <span id="s2-biv" class="badge"></span></label><input type="range" id="s2-bi" min="-1" max="1" step="0.05" value="0.8"></p>
<p class="fig-ctl"><label for="s2-bg">Pente entre les groupes&nbsp;: <span id="s2-bgv" class="badge"></span></label><input type="range" id="s2-bg" min="-1.5" max="1.5" step="0.05" value="-1"></p>
</div>
<svg id="s2-svg" data-adapt="1" viewBox="0 0 300 250" role="img" aria-label="Nuage de points, droites de régression globale et par groupe"></svg>
<p class="fig-val" id="s2-val"></p>
<p class="fig-val note" id="s2-note"></p>
</div>
<script>
(function () {
  var PENG = {"Adelie":[[39.1,18.7],[39.5,17.4],[40.3,18.0],[36.7,19.3],[39.3,20.6],[38.9,17.8],[39.2,19.6],[34.1,18.1],[42.0,20.2],[37.8,17.1],[37.8,17.3],[41.1,17.6],[38.6,21.2],[34.6,21.1],[36.6,17.8],[38.7,19.0],[42.5,20.7],[34.4,18.4],[46.0,21.5],[37.8,18.3],[37.7,18.7],[35.9,19.2],[38.2,18.1],[38.8,17.2],[35.3,18.9],[40.6,18.6],[40.5,17.9],[37.9,18.6],[40.5,18.9],[39.5,16.7],[37.2,18.1],[39.5,17.8],[40.9,18.9],[36.4,17.0],[39.2,21.1],[38.8,20.0],[42.2,18.5],[37.6,19.3],[39.8,19.1],[36.5,18.0],[40.8,18.4],[36.0,18.5],[44.1,19.7],[37.0,16.9],[39.6,18.8],[41.1,19.0],[37.5,18.9],[36.0,17.9],[42.3,21.2],[39.6,17.7],[40.1,18.9],[35.0,17.9],[42.0,19.5],[34.5,18.1],[41.4,18.6],[39.0,17.5],[40.6,18.8],[36.5,16.6],[37.6,19.1],[35.7,16.9],[41.3,21.1],[37.6,17.0],[41.1,18.2],[36.4,17.1],[41.6,18.0],[35.5,16.2],[41.1,19.1],[35.9,16.6],[41.8,19.4],[33.5,19.0],[39.7,18.4],[39.6,17.2],[45.8,18.9],[35.5,17.5],[42.8,18.5],[40.9,16.8],[37.2,19.4],[36.2,16.1],[42.1,19.1],[34.6,17.2],[42.9,17.6],[36.7,18.8],[35.1,19.4],[37.3,17.8],[41.3,20.3],[36.3,19.5],[36.9,18.6],[38.3,19.2],[38.9,18.8],[35.7,18.0],[41.1,18.1],[34.0,17.1],[39.6,18.1],[36.2,17.3],[40.8,18.9],[38.1,18.6],[40.3,18.5],[33.1,16.1],[43.2,18.5],[35.0,17.9],[41.0,20.0],[37.7,16.0],[37.8,20.0],[37.9,18.6],[39.7,18.9],[38.6,17.2],[38.2,20.0],[38.1,17.0],[43.2,19.0],[38.1,16.5],[45.6,20.3],[39.7,17.7],[42.2,19.5],[39.6,20.7],[42.7,18.3],[38.6,17.0],[37.3,20.5],[35.7,17.0],[41.1,18.6],[36.2,17.2],[37.7,19.8],[40.2,17.0],[41.4,18.5],[35.2,15.9],[40.6,19.0],[38.8,17.6],[41.5,18.3],[39.0,17.1],[44.1,18.0],[38.5,17.9],[43.1,19.2],[36.8,18.5],[37.5,18.5],[38.1,17.6],[41.1,17.5],[35.6,17.5],[40.2,20.1],[37.0,16.5],[39.7,17.9],[40.2,17.1],[40.6,17.2],[32.1,15.5],[40.7,17.0],[37.3,16.8],[39.0,18.7],[39.2,18.6],[36.6,18.4],[36.0,17.8],[37.8,18.1],[36.0,17.1],[41.5,18.5]],"Chinstrap":[[46.5,17.9],[50.0,19.5],[51.3,19.2],[45.4,18.7],[52.7,19.8],[45.2,17.8],[46.1,18.2],[51.3,18.2],[46.0,18.9],[51.3,19.9],[46.6,17.8],[51.7,20.3],[47.0,17.3],[52.0,18.1],[45.9,17.1],[50.5,19.6],[50.3,20.0],[58.0,17.8],[46.4,18.6],[49.2,18.2],[42.4,17.3],[48.5,17.5],[43.2,16.6],[50.6,19.4],[46.7,17.9],[52.0,19.0],[50.5,18.4],[49.5,19.0],[46.4,17.8],[52.8,20.0],[40.9,16.6],[54.2,20.8],[42.5,16.7],[51.0,18.8],[49.7,18.6],[47.5,16.8],[47.6,18.3],[52.0,20.7],[46.9,16.6],[53.5,19.9],[49.0,19.5],[46.2,17.5],[50.9,19.1],[45.5,17.0],[50.9,17.9],[50.8,18.5],[50.1,17.9],[49.0,19.6],[51.5,18.7],[49.8,17.3],[48.1,16.4],[51.4,19.0],[45.7,17.3],[50.7,19.7],[42.5,17.3],[52.2,18.8],[45.2,16.6],[49.3,19.9],[50.2,18.8],[45.6,19.4],[51.9,19.5],[46.8,16.5],[45.7,17.0],[55.8,19.8],[43.5,18.1],[49.6,18.2],[50.8,19.0],[50.2,18.7]],"Gentoo":[[46.1,13.2],[50.0,16.3],[48.7,14.1],[50.0,15.2],[47.6,14.5],[46.5,13.5],[45.4,14.6],[46.7,15.3],[43.3,13.4],[46.8,15.4],[40.9,13.7],[49.0,16.1],[45.5,13.7],[48.4,14.6],[45.8,14.6],[49.3,15.7],[42.0,13.5],[49.2,15.2],[46.2,14.5],[48.7,15.1],[50.2,14.3],[45.1,14.5],[46.5,14.5],[46.3,15.8],[42.9,13.1],[46.1,15.1],[44.5,14.3],[47.8,15.0],[48.2,14.3],[50.0,15.3],[47.3,15.3],[42.8,14.2],[45.1,14.5],[59.6,17.0],[49.1,14.8],[48.4,16.3],[42.6,13.7],[44.4,17.3],[44.0,13.6],[48.7,15.7],[42.7,13.7],[49.6,16.0],[45.3,13.7],[49.6,15.0],[50.5,15.9],[43.6,13.9],[45.5,13.9],[50.5,15.9],[44.9,13.3],[45.2,15.8],[46.6,14.2],[48.5,14.1],[45.1,14.4],[50.1,15.0],[46.5,14.4],[45.0,15.4],[43.8,13.9],[45.5,15.0],[43.2,14.5],[50.4,15.3],[45.3,13.8],[46.2,14.9],[45.7,13.9],[54.3,15.7],[45.8,14.2],[49.8,16.8],[46.2,14.4],[49.5,16.2],[43.5,14.2],[50.7,15.0],[47.7,15.0],[46.4,15.6],[48.2,15.6],[46.5,14.8],[46.4,15.0],[48.6,16.0],[47.5,14.2],[51.1,16.3],[45.2,13.8],[45.2,16.4],[49.1,14.5],[52.5,15.6],[47.4,14.6],[50.0,15.9],[44.9,13.8],[50.8,17.3],[43.4,14.4],[51.3,14.2],[47.5,14.0],[52.1,17.0],[47.5,15.0],[52.2,17.1],[45.5,14.5],[49.5,16.1],[44.5,14.7],[50.8,15.7],[49.4,15.8],[46.9,14.6],[48.4,14.4],[51.1,16.5],[48.5,15.0],[55.9,17.0],[47.2,15.5],[49.1,15.0],[47.3,13.8],[46.8,16.1],[41.7,14.7],[53.4,15.8],[43.3,14.0],[48.1,15.1],[50.5,15.2],[49.8,15.9],[43.5,15.2],[51.5,16.3],[46.2,14.1],[55.1,16.0],[44.5,15.7],[48.8,16.2],[47.2,13.7],[46.8,14.3],[50.4,15.7],[45.2,14.8],[49.9,16.1]]};
  function larg(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  var COL = ['#C2770B', '#970E53', '#004D80'], NOMS = { p: ['Adélie', 'Chinstrap', 'Gentoo'], s: ['Groupe 1', 'Groupe 2', 'Groupe 3'] };
  var svg = document.getElementById('s2-svg'), val = document.getElementById('s2-val'), note = document.getElementById('s2-note'), sj = document.getElementById('s2-j'), sc = document.getElementById('s2-c'), bi = document.getElementById('s2-bi'), bg = document.getElementById('s2-bg'), sim = document.getElementById('s2-sim');
  var graine = 11, U = [], E = [], g, i;
  function alea() { graine = (graine * 1664525 + 1013904223) % 4294967296; return (graine + 0.5) / 4294967296; }
  function gauss() { return Math.sqrt(-2 * Math.log(alea())) * Math.cos(2 * Math.PI * alea()); }
  for (g = 0; g < 3; g++) { U.push([]); E.push([]); for (i = 0; i < 40; i++) { U[g].push(gauss() * 0.9); E[g].push(gauss() * 0.6); } }
  function nbs(v, d) { return v.toFixed(d).replace('.', ',').replace('-', '−'); }
  function stats(pts) {
    var n = pts.length, mx = 0, my = 0, sxx = 0, syy = 0, sxy = 0, k;
    pts.forEach(function (p) { mx += p[0]; my += p[1]; }); mx /= n; my /= n;
    pts.forEach(function (p) { sxx += (p[0] - mx) * (p[0] - mx); syy += (p[1] - my) * (p[1] - my); sxy += (p[0] - mx) * (p[1] - my); });
    var b = sxy / sxx; return { b: b, a: my - b * mx, r: sxy / Math.sqrt(sxx * syy) };
  }
  function ticks(lo, hi, n) {
    var raw = (hi - lo) / n, mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), r = raw / mag, st = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag, t = [], v = Math.ceil(lo / st - 1e-9) * st;
    for (; v <= hi + 1e-9; v += st) { t.push(Math.round(v / st) * st); }
    return t;
  }
  function jeu() {
    var k = sj.value, groupes = [], j;
    if (k === 'p') { groupes = [PENG.Adelie, PENG.Chinstrap, PENG.Gentoo]; }
    else {
      var b1 = parseFloat(bi.value), b2 = parseFloat(bg.value);
      for (j = 0; j < 3; j++) { var cx = (j - 1) * 3, pts = []; for (i = 0; i < 40; i++) { pts.push([cx + U[j][i], b2 * cx + b1 * U[j][i] + E[j][i]]); } groupes.push(pts); }
    }
    return groupes;
  }
  function maj() {
    var k = sj.value, col = sc.checked, G = jeu(), tout = [].concat(G[0], G[1], G[2]), o = '', j;
    sim.style.display = k === 's' ? 'block' : 'none';
    document.getElementById('s2-biv').textContent = nbs(parseFloat(bi.value), 2); document.getElementById('s2-bgv').textContent = nbs(parseFloat(bg.value), 2);
    var xs = tout.map(function (p) { return p[0]; }), ys = tout.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), px_ = (x1 - x0) * 0.05, py_ = (y1 - y0) * 0.07;
    x0 -= px_; x1 += px_; y0 -= py_; y1 += py_;
    var Wv = larg(svg), X0 = 44, Y0 = 10, W = Wv - 54, H = Math.round(Math.max(170, Math.min(300, Wv * 0.5)));
    svg.setAttribute('viewBox', '0 0 ' + Wv + ' ' + (Y0 + H + 52));
    function X(v) { return X0 + W * (v - x0) / (x1 - x0); }
    function Y(v) { return Y0 + H * (1 - (v - y0) / (y1 - y0)); }
    ticks(x0, x1, 5).forEach(function (t) { o += '<line x1="' + X(t).toFixed(1) + '" y1="' + Y0 + '" x2="' + X(t).toFixed(1) + '" y2="' + (Y0 + H) + '" stroke="#F1F5F9"/><text x="' + X(t).toFixed(1) + '" y="' + (Y0 + H + 13) + '" text-anchor="middle" font-size="10" fill="#64748B">' + String(+t.toFixed(6)).replace('.', ',').replace('-', '−') + '</text>'; });
    ticks(y0, y1, 5).forEach(function (t) { o += '<line x1="' + X0 + '" y1="' + Y(t).toFixed(1) + '" x2="' + (X0 + W) + '" y2="' + Y(t).toFixed(1) + '" stroke="#F1F5F9"/><text x="' + (X0 - 5) + '" y="' + (Y(t) + 3.5).toFixed(1) + '" text-anchor="end" font-size="10" fill="#64748B">' + String(+t.toFixed(6)).replace('.', ',').replace('-', '−') + '</text>'; });
    o += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + H + '" fill="none" stroke="#94A3B8"/>';
    G.forEach(function (pts, gi) { pts.forEach(function (p) { o += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="3" fill="' + (col ? COL[gi] : '#64748B') + '" fill-opacity="0.7"/>'; }); });
    var sg = stats(tout), sgg = G.map(stats);
    if (col) { G.forEach(function (pts, gi) { var xa = Math.min.apply(null, pts.map(function (p) { return p[0]; })), xb = Math.max.apply(null, pts.map(function (p) { return p[0]; })); o += '<line x1="' + X(xa).toFixed(1) + '" y1="' + Y(sgg[gi].a + sgg[gi].b * xa).toFixed(1) + '" x2="' + X(xb).toFixed(1) + '" y2="' + Y(sgg[gi].a + sgg[gi].b * xb).toFixed(1) + '" stroke="' + COL[gi] + '" stroke-width="2.6"/>'; }); }
    var xa2 = Math.min.apply(null, xs), xb2 = Math.max.apply(null, xs);
    o += '<line x1="' + X(xa2).toFixed(1) + '" y1="' + Y(sg.a + sg.b * xa2).toFixed(1) + '" x2="' + X(xb2).toFixed(1) + '" y2="' + Y(sg.a + sg.b * xb2).toFixed(1) + '" stroke="#1E293B" stroke-width="2.2" stroke-dasharray="6 4"/>';
    o += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + H + 29) + '" text-anchor="middle" font-size="10.5" fill="#334155">' + (k === 'p' ? 'longueur du bec (mm)' : 'x') + '</text>';
    o += '<text transform="translate(11 ' + (Y0 + H / 2) + ') rotate(-90)" text-anchor="middle" font-size="10.5" fill="#334155">' + (k === 'p' ? 'épaisseur du bec (mm)' : 'y') + '</text>';
    o += '<g font-size="10.5"><line x1="' + (X0 + 4) + '" y1="' + (Y0 + H + 42) + '" x2="' + (X0 + 28) + '" y2="' + (Y0 + H + 42) + '" stroke="#1E293B" stroke-width="2.2" stroke-dasharray="6 4"/><text x="' + (X0 + 34) + '" y="' + (Y0 + H + 46) + '" fill="#334155">tous les points</text></g>';
    svg.innerHTML = o;
    var h = 'Tous les points confondus&nbsp;: pente ' + nbs(sg.b, 2) + ', corrélation $r = ' + nbs(sg.r, 2) + '$.';
    if (col) { h += '<br>' + G.map(function (pts, gi) { return '<span style="color:' + COL[gi] + ';font-weight:bold">' + NOMS[k][gi] + '</span>&nbsp;: pente ' + nbs(sgg[gi].b, 2) + ', $r = ' + nbs(sgg[gi].r, 2) + '$'; }).join('<br>'); }
    val.innerHTML = h;
    note.innerHTML = k === 'p' ? 'Données&nbsp;: Gorman, Williams et Fraser (2014), $342$ manchots de trois espèces (jeu de données «&nbsp;palmerpenguins&nbsp;»).' : 'Trois groupes de $40$ points. La pente entre groupes est celle de la droite qui joint les centres des groupes.';
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val, note]).catch(function () {}); }
  }
  [sj, sc, bi, bg].forEach(function (e) { e.addEventListener('input', maj); e.addEventListener('change', maj); });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  maj();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">Immigrés et illettrisme&nbsp;: la corrélation écologique</summary>
<p>En 1950, le sociologue William Robinson calcule, avec les chiffres du recensement américain de 1930, la corrélation entre la proportion de personnes nées à l'étranger et la proportion d'illettrés. Dans les $48$ États, elle vaut environ $-0{,}53$&nbsp;: les États comptant beaucoup d'immigrés sont ceux où l'on sait le mieux lire et écrire. On serait tenté de conclure que les immigrés lisent mieux que les natifs. Mais, calculée sur les individus, la corrélation est positive (environ $+0{,}12$)&nbsp;: un immigré avait en moyenne plus de risque d'être illettré qu'un natif. Les immigrés s'étaient installés dans des États où les natifs étaient plus instruits. Cette confusion entre corrélation de groupes et corrélation d'individus est le **sophisme écologique**, et c'est un cas particulier du paradoxe de Simpson.</p>
</details>

## Agréger ou séparer&nbsp;?

Dans l'exemple des calculs rénaux, quel traitement choisir&nbsp;? Les chiffres ne le disent pas. Des tableaux de chiffres de même forme appellent parfois des conclusions opposées.

**Les calculs rénaux.** La taille du calcul a une influence sur le traitement choisi (on réserve A aux cas difficiles) et sur le résultat. C'est une **variable de confusion**, et il faut raisonner à taille fixée, c'est-à-dire strate par strate&nbsp;: A est meilleur.

**Un médicament et la pression artérielle.** Supposons qu'un médicament diminue le risque d'infarctus en partie parce qu'il abaisse la pression artérielle. Si l'on sépare les patients selon leur pression *après* traitement, on compare des patients que le médicament a justement déplacés d'une catégorie à l'autre&nbsp;: les groupes ne sont plus comparables, et un renversement apparaît entre les strates et le total. Ici la pression est un **médiateur**, une étape du mécanisme, et c'est le résultat global qui répond à la question de l'effet du médicament.

Les deux situations donnent des tableaux de chiffres de même forme. Ce qui les distingue est la structure causale&nbsp;: la variable qui définit les strates est-elle une cause du traitement (on stratifie) ou une conséquence du traitement (on ne stratifie pas)&nbsp;? Le statisticien Judea Pearl a montré que le choix entre les deux lectures requiert un modèle causal, que les données seules ne fournissent pas.

<div class="bloc bloc-def">
<div class="bloc-titre">Le principe de la chose sûre</div>

Si une décision est préférable sachant que l'événement $E$ est réalisé, et préférable sachant que $E$ ne l'est pas, elle est préférable lorsqu'on ignore si $E$ est réalisé.

</div>

Ce principe, que le statisticien Leonard Savage jugeait évident, semble violé par le paradoxe de Simpson&nbsp;: A est préférable pour les petits calculs, préférable pour les gros, et pourtant B est préférable en bloc. Le paradoxe a été baptisé ainsi en 1972 par Colin Blyth, dans un article qui porte sur cette contradiction. Elle disparaît dès que l'on tient compte du fait que la décision (le choix du traitement) n'est pas indépendante de $E$ (la taille du calcul)&nbsp;: dans les données, le traitement est choisi en fonction de la taille.

Trois outils permettent de se prémunir.

- **L'essai randomisé.** Si le traitement est attribué par tirage au sort, sa composition ne dépend plus de la gravité du cas, et la carte de la figure plus haut se ramène à la diagonale $x \approx y$, où l'inversion n'existe pas (aux fluctuations d'échantillonnage près, qui diminuent avec la taille de l'échantillon).
- **La stratification.** On compare à l'intérieur de chaque strate, puis l'on résume.
- **La standardisation.** On applique aux deux groupes les mêmes poids, ceux d'une population de référence commune, comme dans le script ci-dessus. C'est ainsi que les épidémiologistes comparent des mortalités entre pays dont la pyramide des âges diffère (taux de mortalité standardisés selon l'âge).

<details class="encadre">
<summary class="encadre-titre">Jeter contre Justice&nbsp;: deux saisons de base-ball</summary>
<p>Le mathématicien Ken Ross, dans <i>A Mathematician at the Ballpark</i>, cite les moyennes de frappe de deux joueurs américains en 1995 et 1996. Derek Jeter a la meilleure moyenne globale (la proportion de passages au bâton réussis), David Justice a la meilleure moyenne chaque année.</p>
<table class="tbl">
<tr><th></th><th>1995</th><th>1996</th><th>Les deux saisons</th></tr>
<tr><th>Derek Jeter</th><td>$\dfrac{12}{48} = 0{,}250$</td><td>$\dfrac{183}{582} = 0{,}314$</td><td>$\dfrac{195}{630} = 0{,}310$</td></tr>
<tr><th>David Justice</th><td>$\dfrac{104}{411} = 0{,}253$</td><td>$\dfrac{45}{140} = 0{,}321$</td><td>$\dfrac{149}{551} = 0{,}270$</td></tr>
</table>
<p>Jeter, débutant, a très peu joué en 1995 (une année où tous les taux sont plus bas) et beaucoup en 1996&nbsp;; Justice a joué beaucoup en 1995 et peu en 1996. Les saisons sont les strates, et le nombre de passages au bâton fait les poids.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Covid-19&nbsp;: l'Italie et la Chine</summary>
<p>Dans les données du 9 mars 2020 analysées par Julius von Kügelgen, Luigi Gresele et Bernhard Schölkopf, la létalité des cas de Covid-19 (la proportion de décès parmi les cas confirmés) est plus élevée en Italie qu'en Chine sur l'ensemble des cas, et pourtant plus faible en Italie dans chaque classe d'âge. La raison est la répartition par âge des cas détectés&nbsp;: la plupart des cas chinois ont entre $30$ et $59$ ans, alors que la majorité des cas italiens ont $60$ ans ou plus, et le risque de décès augmente fortement avec l'âge. Les auteurs soulignent que ces létalités dépendent aussi de la politique de dépistage, qui n'était pas la même dans les deux pays.</p>
</details>

## Exercices

<details class="exercice">
<summary class="exercice-titre">Cinq exercices</summary>
<p><b>1.</b> Vérifier les moyennes de frappe de Jeter et de Justice du tableau ci-dessus, puis expliquer l'inversion en calculant la part de chaque saison dans le total des passages au bâton de chaque joueur.</p>
<details class="solution">
<summary>Solution</summary>
<p>$12 + 183 = 195$ réussites en $48 + 582 = 630$ passages pour Jeter ($0{,}310$), $104 + 45 = 149$ en $411 + 140 = 551$ pour Justice ($0{,}270$). Pour Jeter, la saison 1995 (moyenne $0{,}250$, la plus basse) ne pèse que $48/630 \approx 8\,\%$ du total&nbsp;; pour Justice elle pèse $411/551 \approx 75\,\%$. Les deux joueurs ont des moyennes plus basses en 1995, mais Justice y passe presque tout son temps et Jeter presque aucun.</p>
</details>
<p><b>2.</b> Vérifier que les données suivantes présentent un paradoxe de Simpson. Groupe 1&nbsp;: $1$ succès sur $1$ en strate facile, $30$ sur $100$ en strate difficile. Groupe 2&nbsp;: $90$ sur $100$ en strate facile, $0$ sur $1$ en strate difficile.</p>
<details class="solution">
<summary>Solution</summary>
<p>Strate facile&nbsp;: $100\,\%$ contre $90\,\%$. Strate difficile&nbsp;: $30\,\%$ contre $0\,\%$. Le groupe $1$ gagne partout. Globalement, $\frac{1 + 30}{1 + 100} = \frac{31}{101} \approx 31\,\%$ pour le groupe $1$ contre $\frac{90 + 0}{100 + 1} = \frac{90}{101} \approx 89\,\%$ pour le groupe $2$&nbsp;: le groupe $2$ gagne. Le groupe $1$ est presque entièrement dans la strate difficile ($x = 100/101$), le groupe $2$ presque entièrement dans la facile ($y = 1/101$).</p>
</details>
<p><b>3.</b> Pour les calculs rénaux, calculer le taux standardisé de chaque traitement avec les poids de la population totale ($357$ petits calculs et $343$ gros), et conclure.</p>
<details class="solution">
<summary>Solution</summary>
<p>Les poids sont $357/700 = 0{,}51$ et $343/700 = 0{,}49$. Pour A, $0{,}51 \times \frac{81}{87} + 0{,}49 \times \frac{192}{263} \approx 0{,}475 + 0{,}358 = 0{,}833$&nbsp;; pour B, $0{,}51 \times \frac{234}{270} + 0{,}49 \times \frac{55}{80} \approx 0{,}442 + 0{,}337 = 0{,}779$. À composition égale, A l'emporte (environ $83\,\%$ contre $78\,\%$).</p>
</details>
<p><b>4.</b> Soit $t_{1,s} > t_{2,s}$ dans chacune des deux strates. Montrer que si les deux groupes ont la même composition, le groupe $1$ gagne globalement.</p>
<details class="solution">
<summary>Solution</summary>
<p>Si $w_{1,s} = w_{2,s} = w_s$, alors $T_1 - T_2 = \sum_s w_s\,(t_{1,s} - t_{2,s})$ est une somme de termes strictement positifs affectés de poids positifs de somme $1$, donc strictement positive.</p>
</details>
<p><b>5.</b> Dans un essai où les patients sont affectés au traitement par tirage au sort, un paradoxe de Simpson est-il possible&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Oui, mais seulement par fluctuation d'échantillonnage&nbsp;: avec peu de patients, les parts $x$ et $y$ de la strate difficile dans les deux groupes peuvent différer par hasard. Quand le nombre de patients augmente, $x$ et $y$ se rapprochent (loi des grands nombres), le point $(x, y)$ de la figure se rapproche de la diagonale, et l'inversion devient de plus en plus improbable.</p>
</details>
</details>


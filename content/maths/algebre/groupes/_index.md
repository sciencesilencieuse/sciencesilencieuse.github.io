+++
title = "Groupes"
date = 2021-03-06T14:20:50+01:00
weight = 3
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
.ctl-grid2
{
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    gap: 0.2em 1.4em;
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

Trois sources majoritairement plagiées pour les pages qui suivent&nbsp;: 

- le précieux livre de Wu-Ki Tung «Group Theory in Physics»
- [le fabuleux cours en ligne de Bertrand Delamotte :](https://cel.hal.science/cel-00092924v1/file/DEA-TH-GROUPES-2efinal.pdf)
«Un soupçon de théorie des groupes: groupe des rotations et groupe de Poincaré»
- [les très clairs et fournis cours en ligne de Jean-Bernard Zuber :](https://www.lpthe.jussieu.fr/~zuber/Cours/grL2023.pdf)
«Invariances en physique et théorie des groupes» et «Introduction à la théorie des groupes et de leurs représentations» 

<br>

<div style="position:relative;margin-left:auto;margin-right:auto;width:700px;max-width:100%;margin-bottom:-4em;margin-top:-5em;">
<img src="/couvgroupe.png" style="box-shadow:none;background:none;border-radius:10px;">
</div>

<br>

La théorie des groupes découpe et structure les représentations physiques que l’on se fait du monde. Elle prescrit le choix même des grandeurs physiques. Son importance est phénoménale.

Mais il faut abandonner tout espoir de trouver ici rigueur mathématique ou exhaustivité. Vous serez en échange comblés de graves approximations, voire errances, émaillées d’«inclartés». Je tente seulement de faire apparaître, en paraphrasant souvent mal mes sources, les angles de ce qu’il a été pour moi important de comprendre. Les démonstrations détaillées des deux premières parties se trouvent dans deux chapitres annexes&nbsp;: [les groupes discrets](./groupe1/) et [leurs représentations](./groupe2/).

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

**Les opérations de symétrie d'un système forment toujours un groupe.** L'enchaînement de deux symétries est une symétrie, l'inaction est l'élément neutre, chaque symétrie s'annule par la transformation inverse, et l'associativité est celle de l'enchaînement d'opérations. Les groupes sont donc le langage des symétries.

### Le groupe diédral D₃

Les symétries du triangle équilatéral sont au nombre de six&nbsp;: l'identité $e$, les deux rotations $r$ et $r^2$ d'un tiers et de deux tiers de tour, et les trois réflexions $\sigma\_1$, $\sigma\_2$, $\sigma\_3$ par rapport aux trois hauteurs. Ce groupe, noté $\mathrm{D}\_3$, est le plus petit groupe **non abélien**&nbsp;: tourner puis réfléchir n'est pas réfléchir puis tourner. La figure suivante compose deux opérations dans les deux ordres sur un triangle dont on a étiqueté les sommets, et construit la table du groupe.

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
- Les **groupes symétriques** $\mathfrak{S}\_n$ sont formés de toutes les permutations de $n$ objets, et sont d'ordre $n!$. On les note par cycles&nbsp;: $(123)$ envoie $1$ sur $2$, $2$ sur $3$, $3$ sur $1$. Le groupe $\mathfrak{S}\_3$ a six éléments et se comporte exactement comme $\mathrm{D}\_3$, les rotations étant les 3-cycles et les réflexions les échanges de deux sommets&nbsp;: $\mathfrak{S}\_3 \simeq \mathrm{D}\_3$.

Deux groupes ont la même structure s'il existe un **isomorphisme** entre eux, c'est-à-dire une bijection $f$ qui respecte la loi&nbsp;: $f(a \cdot b) = f(a) \cdot f(b)$ (un **homomorphisme** est une application qui respecte la loi, sans exiger qu'elle soit bijective).

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Cayley</div>

Tout groupe $G$ d'ordre $n$ est isomorphe à un sous-groupe de $\mathfrak{S}\_n$.

</div>

L'idée est qu'un élément $a$ agit sur le groupe lui-même par $g \mapsto a g$. Comme $a g = a g'$ entraîne $g = g'$, cette action échange les éléments de $G$, c'est-à-dire qu'elle les permute, et la composition des $a$ devient la composition des permutations. Les permutations sont donc le modèle de tout groupe fini.

<details class="encadre">
<summary class="encadre-titre">Le Rubik's Cube et ses 43 trillions de positions</summary>
<p>Ernő Rubik, professeur d'architecture à Budapest, construit son cube en 1974 pour faire sentir les rotations dans l'espace à ses étudiants. Il lui faut un mois pour remettre en ordre son propre cube. Les six rotations de face engendrent un groupe fini, dont l'ordre est $43\,252\,003\,274\,489\,856\,000$, soit environ $4{,}3 \times 10^{19}$ positions. À une position par seconde, il faudrait plus de mille milliards d'années pour toutes les parcourir.</p>
<p>Malgré ce nombre, toute position se résout en $20$ quarts ou demi-tours de face au plus&nbsp;: ce «&nbsp;nombre de Dieu&nbsp;» a été établi en 2010 par Tomas Rokicki, Herbert Kociemba, Morley Davidson et John Dethridge, grâce à environ $35$ années de calcul offertes par Google.</p>
</details>

### Sous-groupes, classes et quotients

Un **sous-groupe** $H$ de $G$ est une partie de $G$ qui est un groupe pour la même loi. Tout élément $a$ d'un groupe fini engendre un sous-groupe cyclique $\\{e, a, a^2, \dots\\}$, dont l'ordre (le plus petit $m \geq 1$ tel que $a^m = e$) est l'ordre de $a$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Lagrange</div>

L'ordre d'un sous-groupe $H$ d'un groupe fini $G$ divise l'ordre de $G$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Pour $p \in G$, la **classe à gauche** $pH = \\{ph \mid h \in H\\}$ a autant d'éléments que $H$ (multiplier par $p$ est injectif). Deux classes à gauche $pH$ et $qH$ sont soit égales, soit disjointes&nbsp;: si $ph = qh'$, alors $q^{-1}p = h' h^{-1} \in H$ et donc $pH = qH$. Les classes à gauche partitionnent $G$ en paquets de $|H|$ éléments, d'où $|G| = |H| \times (\text{nombre de classes})$. $\square$

</div>

Une conséquence frappante&nbsp;: un groupe d'ordre **premier** est cyclique (donc abélien). En effet, un élément $a \neq e$ engendre un sous-groupe dont l'ordre divise un nombre premier, donc égal à ce nombre premier, et ce sous-groupe est le groupe entier.

Deux éléments $a$ et $b$ sont **conjugués** s'il existe $p \in G$ tel que $b = p a p^{-1}$. C'est une relation d'équivalence, dont les classes sont les **classes de conjugaison**. Physiquement, $b$ est «&nbsp;la même opération vue sous un autre angle&nbsp;»&nbsp;: dans le groupe des rotations, deux rotations de même angle et d'axes différents sont conjuguées. Dans $\mathrm{D}\_3$ il y a trois classes, $\\{e\\}$, les rotations $\\{r, r^2\\}$ et les trois réflexions. Dans $\mathfrak{S}\_n$, la classe d'une permutation est donnée par la longueur de ses cycles.

Un sous-groupe $H$ est **distingué** (ou invariant) si $pHp^{-1} = H$ pour tout $p$. Ses classes à gauche forment alors elles-mêmes un groupe, le **groupe quotient** $G/H$, d'ordre $|G|/|H|$. L'exemple type est $\mathbb{Z}/n\mathbb{Z}$, quotient de $\mathbb{Z}$ par $n\mathbb{Z}$. Dans $\mathrm{D}\_3$, le sous-groupe des rotations $\\{e, r, r^2\\}$ est distingué, et le quotient est $\mathrm{C}\_2$ (rotation ou réflexion).

<details class="encadre">
<summary class="encadre-titre">Pourquoi pas de cristal à symétrie d'ordre 5&nbsp;?</summary>
<p>Un cristal est invariant par un réseau de translations. Une rotation qui préserve le réseau s'écrit, dans une base de ce réseau, par une matrice à coefficients <b>entiers</b>. Sa trace $2\cos\theta$ (pour une rotation plane) est donc un entier, ce qui impose $\cos\theta \in \{0, \pm\frac{1}{2}, \pm 1\}$ et donc des rotations d'ordre $1$, $2$, $3$, $4$ ou $6$ seulement. C'est le <b>théorème de restriction cristallographique</b>. L'ordre $5$ est exclu.</p>
<p>En 1982, Dan Shechtman observe pourtant dans un alliage d'aluminium et de manganèse une figure de diffraction à symétrie d'ordre $10$. Sa découverte est accueillie avec scepticisme (Linus Pauling la rejette longtemps), puis reconnue&nbsp;: ces <b>quasi-cristaux</b> sont ordonnés mais non périodiques, comme les pavages de Penrose. Shechtman reçoit le prix Nobel de chimie en 2011.</p>
</details>

## Représentations&nbsp;: les symétries agissent sur des états

On ne manipule pas «&nbsp;la physique&nbsp;» mais des objets mathématiques, états, fonctions d'onde, champs, qui vivent dans des **espaces vectoriels**. Pour que les symétries agissent sur eux, il faut les transcrire en opérateurs linéaires, c'est-à-dire en matrices dès que l'on choisit une base.

<div class="bloc bloc-def">
<div class="bloc-titre">Représentation</div>

Une **représentation** d'un groupe $G$ sur un espace vectoriel $V$ est un homomorphisme $U : G \to \mathrm{GL}(V)$ vers le groupe des opérateurs linéaires inversibles&nbsp;:

<p style="text-align:center">$U(g_1 \cdot g_2) = U(g_1)\,U(g_2).$</p>

Dans une base, $U(g)$ devient une matrice $D(g)$. La représentation est **unitaire** si chaque $U(g)$ conserve le produit scalaire, ce qui est le cas des symétries de la physique quantique (elles préservent les probabilités).

</div>

Un même groupe a beaucoup de représentations. Pour $\mathrm{D}\_3$, on peut associer à chaque élément le nombre $1$ (représentation triviale), ou $+1$ pour les rotations et $-1$ pour les réflexions (la «&nbsp;signature&nbsp;»). Les matrices $2 \times 2$ d'une rotation de $2\pi/3$ et d'une réflexion par rapport à l'axe $x$,

<p style="text-align:center">$D(r) = \begin{pmatrix} \cos\frac{2\pi}{3} & -\sin\frac{2\pi}{3} \\ \sin\frac{2\pi}{3} & \cos\frac{2\pi}{3} \end{pmatrix}, \qquad D(\sigma) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix},$</p>

en forment une autre, de dimension $2$. Et les orbitales atomiques de la molécule d'ammoniac $\mathrm{NH}\_3$ (une pyramide dont les trois hydrogènes forment un triangle équilatéral) donnent une représentation de dimension $4$ par permutation des orbitales $1s$ des hydrogènes, qui laisse invariante l'orbitale $2s$ de l'azote. Il faut ranger ce bazar.

### Irréductibles et caractères

Une représentation est **réductible** si l'espace contient un sous-espace propre non nul stable par tous les $U(g)$, et **irréductible** sinon. Les irréductibles sont les atomes de la théorie.

<div class="bloc bloc-theo">
<div class="bloc-titre">Décomposition en irréductibles</div>

Toute représentation unitaire d'un groupe fini est somme directe de représentations irréductibles&nbsp;: dans une base adaptée, les matrices $D(g)$ sont diagonales par blocs.

</div>

La preuve tient en une ligne&nbsp;: si $V\_1$ est stable, son orthogonal $V\_2$ l'est aussi, car pour $x \in V\_1$ et $y \in V\_2$, $\langle x, U(g) y\rangle = \langle U(g^{-1}) x, y\rangle = 0$ puisque $U(g^{-1})x \in V\_1$.

Pour reconnaître les représentations, on utilise leur **caractère** $\chi(g) = \operatorname{tr} U(g)$. Il est invariant par changement de base, donc ne dépend que de la représentation (à équivalence près), et il est constant sur chaque classe de conjugaison.

<div class="bloc bloc-theo">
<div class="bloc-titre">Orthogonalité des caractères</div>

Pour un groupe fini $G$, les caractères $\chi\_\mu$ des représentations irréductibles vérifient

<p style="text-align:center">$\dfrac{1}{|G|} \displaystyle\sum_{g \in G} \overline{\chi_\mu(g)}\,\chi_\nu(g) = \delta_{\mu\nu}.$</p>

Il y a autant de représentations irréductibles (non équivalentes) que de classes de conjugaison, et leurs dimensions $d\_\mu$ vérifient $\sum\_\mu d\_\mu^2 = |G|$.

</div>

Pour $\mathrm{D}\_3$, il y a trois classes donc trois irréductibles, de dimensions $1$, $1$ et $2$, et on a bien $1^2 + 1^2 + 2^2 = 6$. On note $A\_1$ la triviale, $A\_2$ la signature et $E$ celle de dimension $2$.

<table class="tbl">
<tr><th>classe</th><th>$\{e\}$</th><th>$\{r, r^2\}$</th><th>$\{\sigma_1, \sigma_2, \sigma_3\}$</th></tr>
<tr><th>$\chi_{A_1}$</th><td>$1$</td><td>$1$</td><td>$1$</td></tr>
<tr><th>$\chi_{A_2}$</th><td>$1$</td><td>$1$</td><td>$-1$</td></tr>
<tr><th>$\chi_E$</th><td>$2$</td><td>$-1$</td><td>$0$</td></tr>
</table>

L'orthogonalité fournit un test infaillible&nbsp;: le nombre de fois $a\_\mu$ où l'irréductible $\mu$ apparaît dans une représentation de caractère $\chi$ est $a\_\mu = \frac{1}{|G|}\sum\_g \overline{\chi\_\mu(g)}\chi(g)$. La figure suivante calcule cette décomposition pour plusieurs représentations de $\mathrm{D}\_3$, dont la représentation régulière (où $G$ agit sur lui-même par translation, et qui contient chaque irréductible autant de fois que sa dimension) et celle de la molécule d'ammoniac.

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

C'est ici que la théorie des groupes devient de la physique. Les grandeurs qui décrivent un système de symétrie $\mathrm{D}\_3$ se classent selon les irréductibles&nbsp;: celles qui se transforment comme $A\_1$ sont des **scalaires** (invariants par toutes les opérations), comme $A\_2$ des **pseudo-scalaires** (invariants par les rotations, de signe changé par les réflexions), comme $E$ des **vecteurs** du plan. **La théorie des représentations dicte le type même des grandeurs physiques qui peuvent décrire le système.**

<div class="bloc bloc-prop">
<div class="bloc-titre">Symétrie et dégénérescence</div>

Si l'opérateur d'énergie $H$ commute avec toutes les symétries, $U(g)\\,H\\,U(g)^{-1} = H$, alors les états propres d'une même énergie forment une représentation de $G$. Quand cette représentation est irréductible, l'énergie est dégénérée avec une dégénérescence égale à la **dimension** de l'irréductible.

</div>

La raison est le **lemme de Schur**&nbsp;: un opérateur qui commute avec toutes les matrices d'une représentation irréductible est un multiple de l'identité. L'hamiltonien est donc proportionnel à l'identité sur chaque irréductible, et tous les états d'un même bloc ont la même énergie. Les niveaux d'énergie se rangent par représentations irréductibles, et **les dégénérescences ne sont pas accidentelles**&nbsp;: elles révèlent la symétrie. Une perturbation qui brise la symétrie (un champ électrique, une déformation du cristal) lève la dégénérescence en réduisant la représentation en irréductibles du sous-groupe restant. Pour $\mathrm{NH}\_3$, la décomposition de la représentation à quatre dimensions en $2A\_1 \oplus E$ prévoit deux niveaux non dégénérés et un niveau doublement dégénéré dans le modèle le plus simple.

Le lemme de Schur a un corollaire immédiat&nbsp;: **les irréductibles d'un groupe abélien sont de dimension un**. Chaque opération est alors un simple nombre complexe de module $1$, une phase, ce qui prépare la suite.

<details class="encadre">
<summary class="encadre-titre">Le maser à ammoniac</summary>
<p>Dans la molécule $\mathrm{NH}_3$, l'azote peut passer d'un côté à l'autre du plan des trois hydrogènes par effet tunnel, ce qui dédouble les niveaux d'énergie. L'écart entre les deux niveaux correspond à une fréquence d'environ $23{,}87$ GHz, une longueur d'onde de $1{,}26$ cm. En 1954, Charles Townes, James Gordon et Herbert Zeiger trient les molécules du niveau haut et les envoient dans une cavité résonante, où elles émettent en phase&nbsp;: c'est le premier <b>maser</b>, ancêtre du laser, qui valut le prix Nobel de physique à Townes en 1964 (avec Basov et Prokhorov).</p>
</details>

### Produit tensoriel et coefficients de Clebsch-Gordan

Dès qu'un système compte plusieurs degrés de liberté, son espace est un produit tensoriel d'espaces, et les représentations se multiplient. Si $D^\mu$ et $D^\nu$ sont deux représentations, la représentation produit $D^\mu \otimes D^\nu$ a pour caractère le produit $\chi\_\mu\chi\_\nu$ (la trace d'un produit tensoriel de matrices est le produit des traces). On la décompose avec l'orthogonalité des caractères. Pour $\mathrm{D}\_3$, on trouve par exemple $E \otimes E = A\_1 \oplus A\_2 \oplus E$ (la figure ci-dessus le calcule).

Les coefficients de la nouvelle base en fonction de l'ancienne sont les **coefficients de Clebsch-Gordan**, qui ne dépendent que du groupe, pas de la physique. Ils réapparaissent plus bas dans le groupe des rotations, où ils permettent d'additionner des moments cinétiques.

## Les groupes de Lie&nbsp;: symétries continues

Jusqu'ici, les symétries étaient en nombre fini. Mais les symétries de l'espace se font aussi par pas arbitrairement petits&nbsp;: on peut translater d'une distance quelconque, tourner d'un angle quelconque, changer la phase d'une fonction d'onde d'une quantité quelconque. L'ensemble de ces transformations est un groupe avec une infinité d'éléments, que l'on peut **paramétrer par des nombres réels** (des angles, des distances). C'est un groupe de Lie.

<div class="bloc bloc-def">
<div class="bloc-titre">Groupe de Lie</div>

Un **groupe de Lie** est un groupe qui est aussi une **variété différentiable** (un espace qui ressemble localement à $\mathbb{R}^n$ et où l'on sait dériver), de sorte que la loi $(a, b) \mapsto ab$ et l'inversion $a \mapsto a^{-1}$ soient des applications différentiables. Sa **dimension** est le nombre de paramètres réels nécessaires pour repérer un élément.

</div>

Les groupes de Lie portent le nom du mathématicien norvégien Sophus Lie (1842-1899), qui les introduit pour étudier la résolution des équations différentielles par symétries, comme Galois l'avait fait pour les équations algébriques. Lie travaille avec Felix Klein, dont le programme d'Erlangen (1872) définit les géométries par leurs groupes de symétries.

### Un bestiaire

<table class="tbl">
<tr><th>groupe</th><th>éléments</th><th>dim.</th><th>exemple physique</th></tr>
<tr><td>$\mathrm{U}(1)$</td><td>nombres $\mathrm{e}^{\mathrm{i}\theta}$ de module $1$</td><td>$1$</td><td>phase de la fonction d'onde, jauge électromagnétique</td></tr>
<tr><td>$\mathrm{SO}(2)$</td><td>rotations du plan</td><td>$1$</td><td>symétrie d'un potentiel central en dimension $2$ ($\mathrm{SO}(2) \simeq \mathrm{U}(1)$)</td></tr>
<tr><td>$\mathbb{R}^n$</td><td>translations</td><td>$n$</td><td>translations de l'espace et du temps</td></tr>
<tr><td>$\mathrm{SO}(3)$</td><td>rotations de l'espace</td><td>$3$</td><td>moment cinétique, atome</td></tr>
<tr><td>$\mathrm{SU}(2)$</td><td>matrices $2 \times 2$ unitaires de déterminant $1$</td><td>$3$</td><td>spin, isospin, interaction faible</td></tr>
<tr><td>$\mathrm{SU}(3)$</td><td>matrices $3 \times 3$ unitaires de déterminant $1$</td><td>$8$</td><td>couleur des quarks, saveur</td></tr>
<tr><td>$\mathrm{SO}(1, 3)$</td><td>rotations et changements de référentiel (boosts)</td><td>$6$</td><td>relativité restreinte (groupe de Lorentz)</td></tr>
<tr><td>$\mathrm{GL}_n(\mathbb{R})$</td><td>matrices $n \times n$ inversibles</td><td>$n^2$</td><td>changements de base</td></tr>
</table>

Quelques remarques de géométrie. $\mathrm{U}(1)$ est un **cercle**. Tout élément de $\mathrm{SU}(2)$ s'écrit $\begin{pmatrix} a & -\bar{b} \\\\ b & \bar{a} \end{pmatrix}$ avec $|a|^2 + |b|^2 = 1$ ($a$ et $b$ complexes), ce qui est l'équation de la sphère $S^3$ de dimension $3$ dans $\mathbb{R}^4$&nbsp;: $\mathrm{SU}(2)$ est une **sphère** en dimension $3$. Ces groupes sont **compacts** (bornés et fermés, comme un cercle ou une sphère). Les groupes de Lorentz et de Poincaré ne le sont pas, car les vitesses peuvent s'approcher de celle de la lumière sans limite.

### L'exponentielle et l'algèbre de Lie

Près de l'identité, un élément d'un groupe de Lie s'écrit «&nbsp;$1 + \varepsilon X$&nbsp;» avec $\varepsilon$ petit. Les «&nbsp;$X$&nbsp;» forment un espace vectoriel, l'**espace tangent** au groupe en l'identité, de dimension égale à celle du groupe. On l'appelle l'**algèbre de Lie** $\mathfrak{g}$, et ses éléments sont les **générateurs infinitésimaux**. Pour retrouver une transformation finie, on répète $N$ fois le petit pas $\theta/N$ et on fait tendre $N$ vers l'infini, ce qui donne l'**exponentielle**

<p style="text-align:center">$\exp(\theta X) = \lim_{N \to \infty} \left(1 + \dfrac{\theta X}{N}\right)^N = \displaystyle\sum_{k \geq 0} \dfrac{\theta^k X^k}{k!}.$</p>

Pour $\mathrm{U}(1)$, le générateur est $\mathrm{i}$ et $\exp(\mathrm{i}\theta) = \mathrm{e}^{\mathrm{i}\theta}$. Pour les rotations du plan, c'est la matrice $T = \begin{pmatrix} 0 & -1 \\\\ 1 & 0 \end{pmatrix}$, dont les puissances successives sont $T, -1, -T, 1, \dots$&nbsp;: la série donne $\exp(\theta T) = \cos\theta + T\sin\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\\\ \sin\theta & \cos\theta \end{pmatrix}$, la rotation d'angle $\theta$. Pour les rotations de l'espace, il y a trois générateurs, un par axe&nbsp;:

$$T\_x = \begin{pmatrix} 0 & 0 & 0 \\\\ 0 & 0 & -1 \\\\ 0 & 1 & 0 \end{pmatrix}, \quad T\_y = \begin{pmatrix} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ -1 & 0 & 0 \end{pmatrix}, \quad T\_z = \begin{pmatrix} 0 & -1 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 0 \end{pmatrix},$$

et la rotation d'angle $\theta$ autour de l'axe unitaire $\vec{n}$ est $\exp(\theta\\,\vec{n}\cdot\vec{T})$. En mécanique quantique, on préfère des générateurs hermitiens $J\_k = \mathrm{i}\\,T\_k$, de sorte que $U = \exp(-\mathrm{i}\theta\\,\vec{n}\cdot\vec{J}/\hbar)$&nbsp;: les générateurs des rotations sont les **composantes du moment cinétique**.

Les $X$ ne commutent pas entre eux dès que le groupe n'est pas abélien. Cette non-commutativité est capturée par le **crochet de Lie** (le commutateur) $[X, Y] = XY - YX$.

<div class="bloc bloc-def">
<div class="bloc-titre">Algèbre de Lie</div>

L'algèbre de Lie d'un groupe de Lie est son espace tangent en $e$ muni du crochet $[X, Y] = XY - YX$, qui est bilinéaire, antisymétrique et vérifie l'**identité de Jacobi**&nbsp;: $[X, [Y, Z]] + [Y, [Z, X]] + [Z, [X, Y]] = 0$. Dans une base $(X\_a)$, les **constantes de structure** $f\_{ab}^{\ \ c}$ définies par $[X\_a, X\_b] = f\_{ab}^{\ \ c} X\_c$ la déterminent entièrement.

</div>

Pour les rotations, un calcul direct de produits de matrices donne $[T\_x, T\_y] = T\_z$ et ses permutations circulaires, c'est-à-dire $[T\_i, T\_j] = \varepsilon\_{ijk}\\,T\_k$ (en notation hermitienne, $[J\_i, J\_j] = \mathrm{i}\hbar\\,\varepsilon\_{ijk} J\_k$, la relation fondatrice du moment cinétique). Le crochet a une signification géométrique simple&nbsp;: pour $\varepsilon$ petit,

<p style="text-align:center">$\mathrm{e}^{\varepsilon X}\,\mathrm{e}^{\varepsilon Y}\,\mathrm{e}^{-\varepsilon X}\,\mathrm{e}^{-\varepsilon Y} = \exp\!\big(\varepsilon^2 [X, Y] + O(\varepsilon^3)\big),$</p>

le développement à l'ordre deux des exponentielles. **Faire un petit tour avant, un tour de côté, puis les mêmes tours à l'envers ne ramène pas au point de départ&nbsp;: le défaut de fermeture est une rotation d'axe perpendiculaire.** C'est ce que montre la figure suivante, qui compare aussi deux rotations d'angles finis appliquées dans les deux ordres.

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
<p class="fig-val" id="gr-val"></p>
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
      var R1 = rot(+x1.value, +a1.value), R2 = rot(+x2.value, +a2.value), cw = W / 3, s = Math.max(24, Math.min(60, cw * 0.36)), H = Math.round(2 * (s * 2.7) + 34);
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
      val.innerHTML = d < 0.5 ? 'Les deux ordres donnent la <b>même orientation</b>&nbsp;: ces rotations commutent (même axe, ou angles particuliers).' : 'Les deux orientations finales diffèrent d\'une rotation de <b style="color:#970E53">' + nb(d, 0) + '°</b>&nbsp;: $R_2 R_1 \\neq R_1 R_2$.';
    } else {
      var e = +se.value, seq = [rot(0, e), rot(1, e), rot(0, -e), rot(1, -e)], lab = ['Rx(ε)', 'Ry(ε)', 'Rx(−ε)', 'Ry(−ε)'], cw2 = W / 5, s2 = Math.max(20, Math.min(56, cw2 * 0.4)), M = ID, y2 = s2 * 1.2 + 8, Ms = [ID];
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.round(s2 * 2.8 + 26));
      for (i = 0; i < 4; i++) { M = mul(seq[i], M); Ms.push(M); }
      for (i = 0; i < 5; i++) { h += cube(Ms[i], cw2 * (i + 0.5), y2, s2); if (i < 4) { h += fl(cw2 * (i + 0.5) + s2 * 1.05, cw2 * (i + 1.5) - s2 * 1.05, y2, lab[i]); } }
      h += '<text x="' + (cw2 * 4.5) + '" y="' + (y2 + s2 * 1.3 + 12) + '" text-anchor="middle" font-size="11.5" fill="#970E53">arrivée ≠ départ</text>';
      svg.innerHTML = h;
      var r = aa(M), eps2 = e * Math.PI / 180, a2d = eps2 * eps2 * 180 / Math.PI;
      val.innerHTML = 'Après les quatre rotations, il reste une rotation d\'angle <b style="color:#970E53">' + nb(r.ang, 1) + '°</b> autour de l\'axe $(' + r.ax.map(function (x) { return nb(Math.abs(x) < 0.005 ? 0 : x, 2); }).join(' ; ') + ')$, proche de l\'axe $z$ (exactement $z$ à la limite $\\varepsilon \\to 0$). Pour $\\varepsilon$ petit, l\'angle vaut $\\varepsilon^2$&nbsp;: ici $\\varepsilon^2 = ' + nb(a2d, 1) + '°$. C\'est la relation $[T_x, T_y] = T_z$.';
    }
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  [sm, x1, x2, a1, a2, se].forEach(function (e) { e.addEventListener('input', maj); e.addEventListener('change', maj); });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  maj();
})();
</script>

Un groupe de Lie connexe est entièrement déterminé, localement, par son algèbre de Lie. Mais l'algèbre ne distingue pas toujours des groupes différents globalement, et c'est l'enjeu de la section suivante.

### Rotations, spineurs et SU(2)

Les algèbres de $\mathrm{SO}(3)$ et de $\mathrm{SU}(2)$ sont les mêmes (mêmes constantes de structure), alors que les groupes diffèrent. Il existe un homomorphisme surjectif $\mathrm{SU}(2) \to \mathrm{SO}(3)$ dont le noyau est $\\{1, -1\\}$&nbsp;: **chaque rotation de l'espace correspond à deux matrices de $\mathrm{SU}(2)$ opposées**. On dit que $\mathrm{SU}(2)$ est le **revêtement universel** (double) de $\mathrm{SO}(3)$. Les matrices de $\mathrm{SU}(2)$ s'écrivent $\exp(-\mathrm{i}\theta\\,\vec{n}\cdot\vec{\sigma}/2)$ avec les trois matrices de Pauli

$$\sigma\_x = \begin{pmatrix} 0 & 1 \\\\ 1 & 0 \end{pmatrix}, \quad \sigma\_y = \begin{pmatrix} 0 & -\mathrm{i} \\\\ \mathrm{i} & 0 \end{pmatrix}, \quad \sigma\_z = \begin{pmatrix} 1 & 0 \\\\ 0 & -1 \end{pmatrix},$$

et $J\_k = \sigma\_k/2$ vérifie bien les relations du moment cinétique. Une rotation d'angle $2\pi$ correspond à $\exp(-\mathrm{i}\pi\\,\vec{n}\cdot\vec{\sigma}) = -1$&nbsp;: **pour un objet décrit par la représentation à deux dimensions de $\mathrm{SU}(2)$ (un spineur), un tour complet change le signe, et il faut deux tours pour revenir à l'état initial**. Ce n'est pas une curiosité mathématique&nbsp;: c'est le comportement de l'électron.

<details class="encadre">
<summary class="encadre-titre">Le tour de 360° qui ne ramène pas à l'identité</summary>
<p>Une expérience de salon illustre l'asymétrie entre $\mathrm{SO}(3)$ et $\mathrm{SU}(2)$&nbsp;: la ceinture de Dirac, ou le tour de l'assiette. Si l'on tient un verre d'eau dans la paume et qu'on le fait tourner de $720^\circ$ sans le lâcher, en gardant le coude libre, le bras se retrouve dans sa position initiale, alors qu'après $360^\circ$ il est vrillé. Le chemin qui fait deux tours dans $\mathrm{SO}(3)$ peut être déformé continûment en un chemin immobile, pas celui qui fait un seul tour&nbsp;: $\mathrm{SO}(3)$ n'est pas simplement connexe.</p>
<p>Le signe $-1$ d'une rotation de $2\pi$ sur un spin $1/2$ a été mesuré en 1975 par deux équipes indépendantes (Helmut Rauch et collaborateurs à Vienne, Samuel Werner et collaborateurs aux États-Unis) à l'aide d'interféromètres à neutrons&nbsp;: en faisant tourner le spin des neutrons dans un seul des deux bras de l'interféromètre, la figure d'interférence se répète avec une période de $4\pi$, non de $2\pi$.</p>
</details>

### Les représentations de SU(2) et le moment cinétique

La théorie des représentations des groupes de Lie compacts ressemble beaucoup à celle des groupes finis&nbsp;: les représentations unitaires sont complètement réductibles, et on les classe par leurs irréductibles, qui sont de dimension finie. Pour $\mathrm{SU}(2)$, la classification est une des plus belles de la physique.

<div class="bloc bloc-theo">
<div class="bloc-titre">Représentations irréductibles de SU(2)</div>

Pour chaque $j \in \\{0, \tfrac{1}{2}, 1, \tfrac{3}{2}, 2, \dots\\}$, il existe une unique représentation irréductible de $\mathrm{SU}(2)$ de dimension $2j + 1$, et il n'y en a pas d'autre. Une base $\\{|j, m\rangle\\}$ est formée des états propres de $J\_z$ de valeurs propres $m = -j, -j+1, \dots, j$, et de $\vec{J}^{\\,2}$ de valeur propre $j(j+1)$ (en unités de $\hbar$). Les représentations de $\mathrm{SO}(3)$ sont celles pour lesquelles $j$ est entier.

</div>

Les $j$ entiers décrivent le moment cinétique orbital (les harmoniques sphériques $Y\_\ell^m$ forment la représentation $\ell$), les $j$ demi-entiers les spins des fermions. Le lemme de Schur s'applique&nbsp;: **un système invariant par rotation a des niveaux d'énergie $(2j+1)$ fois dégénérés**. Dans l'atome d'hydrogène, un niveau de moment cinétique $\ell$ est $(2\ell+1)$ fois dégénéré, et un champ magnétique, qui brise l'invariance par rotation, lève cette dégénérescence (effet Zeeman).

<details class="encadre">
<summary class="encadre-titre">L'atome d'hydrogène, une symétrie cachée</summary>
<p>Dans l'atome d'hydrogène, les niveaux d'énergie ne dépendent que du nombre quantique principal $n$, et sont dégénérés $n^2$ fois (sans compter le spin)&nbsp;: pour $n = 1, 2, 3, \dots$, ce sont $1, 4, 9, \dots$ états. L'invariance par rotation n'explique que la dégénérescence $2\ell + 1$ à $\ell$ fixé, et il y a $n$ valeurs de $\ell$ pour un $n$ donné, avec $\sum_{\ell=0}^{n-1}(2\ell+1) = n^2$. Que l'énergie ne dépende pas de $\ell$ est une dégénérescence «&nbsp;accidentelle&nbsp;».</p>
<p>En 1926, Wolfgang Pauli montre qu'elle n'a rien d'accidentel&nbsp;: le potentiel de Coulomb $1/r$ possède une symétrie supplémentaire, associée à la conservation du vecteur de Runge-Lenz (déjà connu en mécanique classique), et le groupe de symétrie complet est $\mathrm{SO}(4)$, de dimension $6$ (trois rotations et trois «&nbsp;rotations cachées&nbsp;»). Les niveaux d'énergie forment alors des représentations irréductibles de $\mathrm{SO}(4)$ de dimension $n^2$. Vladimir Fock en donne une démonstration en 1935. Cette symétrie est brisée dès qu'on s'écarte du potentiel de Coulomb pur, ce qui explique que la dégénérescence en $\ell$ soit levée dans les atomes à plusieurs électrons.</p>
</details>

Quand deux systèmes de moments cinétiques $j\_1$ et $j\_2$ sont couplés, l'espace total est le produit tensoriel, de dimension $(2j\_1 + 1)(2j\_2 + 1)$, et le groupe des rotations agit sur lui par le produit $D^{j\_1} \otimes D^{j\_2}$. On sait le décomposer&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Règle de Clebsch-Gordan</div>

$D^{j\_1} \otimes D^{j\_2} = D^{|j\_1 - j\_2|} \oplus D^{|j\_1 - j\_2| + 1} \oplus \cdots \oplus D^{j\_1 + j\_2}.$

</div>

Les dimensions s'additionnent bien&nbsp;: $(2j\_1+1)(2j\_2+1) = \sum\_{J = |j\_1 - j\_2|}^{j\_1 + j\_2} (2J + 1)$. Les coefficients $\langle j\_1 m\_1; j\_2 m\_2 \mid J M\rangle$ qui relient la base produit $|j\_1 m\_1\rangle|j\_2 m\_2\rangle$ à la base $|J M\rangle$ du moment total sont les coefficients de Clebsch-Gordan. La figure suivante les calcule et les représente dans le plan $(m\_1, m\_2)$.

<div class="fig">
<div class="fig-titre">Addition de deux moments cinétiques</div>
<p class="fig-ctl"><label>Cas&nbsp;: <select id="gj-pre"><option value="0">Deux spins 1/2 (singulet et triplet)</option><option value="1">Orbite l = 1 et spin 1/2</option><option value="2">Deux moments j = 1</option><option value="3">Hyperfin de l'hydrogène (proton, électron)</option><option value="4">Personnalisé</option></select></label></p>
<div class="ctl-grid2">
<p class="fig-ctl"><label for="gj-j1">Premier moment $j_1$&nbsp;: <span id="gj-j1v" class="badge"></span></label><input type="range" id="gj-j1" min="0" max="6" step="1" value="2"></p>
<p class="fig-ctl"><label for="gj-j2">Second moment $j_2$&nbsp;: <span id="gj-j2v" class="badge"></span></label><input type="range" id="gj-j2" min="0" max="6" step="1" value="2"></p>
</div>
<p class="fig-ctl gj-row"><span class="gj-lab">Moment total $J$</span><span id="gj-Jb" class="gj-pills"></span></p>
<p class="fig-ctl gj-row"><span class="gj-lab">Projection $M$</span><span id="gj-Mb" class="gj-pills"></span></p>
<svg id="gj-svg" data-adapt="1" viewBox="0 0 480 300" role="img" aria-label="À gauche, les états de la base produit dans le plan m1, m2 ; à droite, les multiplets de moment total J avec leurs projections M"></svg>
<p class="fig-val" id="gj-val"></p>
<p class="fig-val" id="gj-ket"></p>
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

Les deux spins $\frac{1}{2}$ d'un électron et d'un proton dans l'atome d'hydrogène donnent un exemple physique remarquable. Leur produit se décompose en $\frac{1}{2} \otimes \frac{1}{2} = 0 \oplus 1$&nbsp;: un **singulet** (spins antiparallèles, moment total $0$, un état) et un **triplet** (spins parallèles, moment total $1$, trois états). L'interaction magnétique entre les deux spins dépend de $\vec{S}\_e \cdot \vec{S}\_p$, donc de $J$, et sépare légèrement les deux niveaux. La transition entre le triplet et le singulet émet un photon à $1420{,}4$ MHz, la fameuse **raie de $21$ cm**, que l'on observe dans tout l'Univers et qui cartographie l'hydrogène neutre des galaxies.

### Opérateurs tensoriels et théorème de Wigner-Eckart

Les opérateurs, comme les états, se classent selon les représentations. Un ensemble d'opérateurs $T^k\_q$ ($q = -k, \dots, k$) est un **opérateur tensoriel irréductible d'ordre $k$** s'il se transforme sous rotation comme les états $|k, q\rangle$. Un scalaire est d'ordre $0$, un vecteur (la position, l'impulsion, le moment dipolaire) d'ordre $1$, un tenseur symétrique de trace nulle (le moment quadrupolaire) d'ordre $2$. Les éléments de matrice de $T^k\_q$ entre états de moment cinétique donné obéissent alors à une loi remarquablement contraignante.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Wigner-Eckart</div>

Il existe un nombre $\langle j' \\| T^k \\| j \rangle$, indépendant de $m$, $q$ et $m'$ (l'**élément de matrice réduit**), tel que

<p style="text-align:center">$\langle j', m' \mid T^k_q \mid j, m \rangle = \langle j, m; k, q \mid j', m' \rangle\ \langle j' \| T^k \| j \rangle$</p>

(à un facteur de normalisation près selon les conventions).

</div>

Le coefficient de Clebsch-Gordan contient toute la dépendance angulaire et ne dépend que de la géométrie, le nombre réduit contient la physique du système. Les conséquences sont de deux sortes. Les **règles de sélection** tout d'abord&nbsp;: l'élément de matrice est nul sauf si $m' = m + q$ et $|j - k| \leq j' \leq j + k$. Pour une transition dipolaire électrique, $k = 1$, donc $j' = j$ ou $j \pm 1$ (le cas $j = 0 \to j' = 0$ étant en outre exclu). Les **rapports d'intensité** ensuite&nbsp;: les transitions entre les sous-niveaux Zeeman $m \to m'$ d'une raie ont des intensités proportionnelles au carré des coefficients de Clebsch-Gordan, qu'il suffit de lire dans une table, ou dans la figure d'addition des moments cinétiques. Un seul nombre, l'élément de matrice réduit, fixe tout le spectre d'une raie.

### La physique, c'est les symétries

Le fil rouge de la physique du siècle dernier est que **les symétries déterminent les lois**.

<table class="tbl">
<tr><th>symétrie continue</th><th>groupe</th><th>grandeur conservée</th></tr>
<tr><td>translation dans le temps</td><td>$\mathbb{R}$</td><td>énergie</td></tr>
<tr><td>translations dans l'espace</td><td>$\mathbb{R}^3$</td><td>impulsion</td></tr>
<tr><td>rotations de l'espace</td><td>$\mathrm{SO}(3)$</td><td>moment cinétique</td></tr>
<tr><td>changement de phase</td><td>$\mathrm{U}(1)$</td><td>charge électrique</td></tr>
</table>

Cette correspondance est le **théorème de Noether** (1918)&nbsp;: à toute symétrie continue de l'action correspond une grandeur conservée, dont l'opérateur est un générateur de l'algèbre de Lie. En mécanique quantique, $[H, J\_k] = 0$ exprime à la fois que le moment cinétique est conservé et que $H$ est invariant par rotation.

Mais les groupes de Lie font plus que fournir des lois de conservation&nbsp;:

- **Les particules sont des représentations.** En 1939, Eugene Wigner classe les représentations unitaires irréductibles du groupe de Poincaré (le groupe des translations et des transformations de Lorentz). Elles sont repérées par deux nombres, la **masse** $m$ et le **spin** $s$, qui sont les deux invariants de Casimir du groupe. Une particule élémentaire n'est donc pas un petit objet pourvu de propriétés&nbsp;: c'est, pour l'essentiel, une représentation irréductible de la symétrie de l'espace-temps.
- **Les interactions sont des symétries locales.** L'électromagnétisme correspond à l'invariance par $\mathrm{U}(1)$ de jauge, l'interaction faible à $\mathrm{SU}(2)$, l'interaction forte à $\mathrm{SU}(3)$ (le groupe des «&nbsp;couleurs&nbsp;» des quarks). Le **modèle standard** a pour groupe de jauge $\mathrm{SU}(3) \times \mathrm{SU}(2) \times \mathrm{U}(1)$, de dimension $8 + 3 + 1 = 12$, et le nombre de bosons vecteurs (huit gluons, $W^+$, $W^-$, $Z$ et le photon) est égal à la dimension du groupe.
- **Les familles de particules sont des multiplets.** Le proton et le neutron, de masses presque égales, forment un doublet d'**isospin** ($\mathrm{SU}(2)$, Heisenberg 1932).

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

<div style="overflow-x: auto;font-size:1.2em;">
<table>
  <tr>
    <th style="text-align:center;"><a href="./groupe1" style="color:#FFA601;">Les groupes discrets</a></th>
<th style="text-align:center;"><a href="./groupe2" style="color:#FF7D74;">Leurs représentations</a></th>
  </tr>
</table>
</div>


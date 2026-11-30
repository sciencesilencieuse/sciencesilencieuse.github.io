+++
title = "Chaînes de Markov"
date = 2021-03-06T14:20:50+01:00
weight = 2
csscommun = ["maths.css"]
+++

<style>
.bloc-def > .bloc-titre::before { content: "Définition ("; }
.bloc-theo > .bloc-titre::before { content: "Théorème ("; }
.bloc-titre::after { content: ")"; }
.svg-container
{
    text-align: center;
    margin-top: 15px;
    margin-bottom: 2px;
}
.legende
{
    text-align: center;
    font-size: 0.9em;
    color: #64748b;
    font-style: italic;
    margin-top: -0.6em;
}
ul
{
margin-top:0em;
}
.tableau-large
{
    overflow-x: auto;
}
.tableau-large table
{
    width: auto;
    min-width: 34rem;
    margin: 0 auto;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
.fig-commandes
{
    text-align: center;
    font-size: 0.9em;
    color: #334155;
    margin: 0.2em 0 0.4em 0;
}
.fig-commandes button
{
    font: inherit;
    padding: 0.2em 0.9em;
    margin: 0.2em 0.3em;
    border: 1px solid #94a3b8;
    border-radius: 6px;
    background: #fff;
    color: #004D80;
    cursor: pointer;
}
.fig-commandes button:hover
{
    background: #F1F5F9;
}
.fig-commandes label
{
    display: inline;
    font-weight: normal !important;
}
.fig-commandes input[type=range]
{
    display: inline-block;
    accent-color: #970E53;
    vertical-align: middle;
    width: 11em;
    max-width: 60%;
    margin: 0 0.4em;
    padding: 0;
    border: none;
    box-shadow: none;
    height: auto;
}
.tableau-large td:nth-child(n+2)
{
    white-space: nowrap;
}
.ising
{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 10px 24px;
    margin-top: 15px;
}
.code-ising pre, .code-ising pre code
{
  white-space: pre !important;
  overflow-x: auto;
  word-wrap: normal;
}
.trempe
{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin: 1.2em 0 0.9em;
}
.trempe figure
{
  margin: 0;
  width: 176px;
  text-align: center;
}
.trempe img
{
  width: 176px;
  height: 176px;
  image-rendering: pixelated;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  box-shadow: none !important;
  margin: 0 !important;
  display: block;
}
.trempe figcaption
{
  font-size: 0.82em;
  color: #475569;
  line-height: 1.3;
  margin-top: 4px;
}
.ising canvas
{
    width: min(400px, 100%);
    height: auto;
    image-rendering: pixelated;
    border-radius: 6px;
    border: 1px solid #e2e8f0;
}
.pj-choix
{
    margin-bottom: 0.3em;
}
.pj-choix button
{
    font-family: Georgia, 'Times New Roman', serif !important;
    font-weight: bold;
    padding: 0.1em 0.45em !important;
    margin: 0.15em 0.1em !important;
}
.pj-choix button.actif
{
    background: #EEF3F7 !important;
    border-color: #004D80 !important;
    box-shadow: inset 0 0 0 1px #004D80;
}
.tm-note
{
    font-size: 0.82em;
    color: #64748b;
    text-align: right;
    margin: 0 0.4em 0.6em;
}
.texte-markov
{
    font-family: Georgia, 'Times New Roman', serif;
    font-style: italic;
    color: #334155;
    background: #fff;
    border-radius: 8px;
    padding: 0.5em 0.9em;
    margin: 0.4em 0;
}
details.encadre ol { margin-top: 0.3em; }
.mk-tab
{
    max-width: 34em;
    margin: 0 auto;
}
.mk-ligne
{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.15em 0.8em;
    margin: 0.35em 0;
}
.mk-lab
{
    flex: 0 0 9.5em;
    text-align: right;
}
.mk-lab.mk-mu
{
    flex-basis: 3em;
}
.mk-barre
{
    flex: 1 1 13em;
    display: flex;
    gap: 2px;
}
.mk-barre > span
{
    flex: var(--p) 1 0;
    min-width: 2.7em;
    box-sizing: border-box;
    padding: 0.15em 0;
    border-width: 1.6px;
    border-style: solid;
    border-radius: 6px;
    text-align: center;
    line-height: 1.3;
}
.mk-s { background: #f8efe2; border-color: #C2770B; }
.mk-n { background: #eceef1; border-color: #64748b; }
.mk-p { background: #e0eaf0; border-color: #004D80; }
.mk-sep
{
    margin-top: 0.8em;
}
.mk-leg
{
    color: #64748B;
    font-size: 0.9em;
}
.mk-chips
{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.2em 1.1em;
}
.mk-pc
{
    display: inline-block;
    width: 0.9em;
    height: 0.9em;
    border-width: 1.6px;
    border-style: solid;
    border-radius: 3px;
    vertical-align: -0.1em;
}
.mk-jours
{
    max-width: 100%;
}
.mk-rang
{
    display: flex;
    justify-content: center;
    gap: 3px;
    margin: 3px 0;
}
.mk-rang .mk-pc
{
    width: 1.05em;
    height: 1.9em;
    flex: none;
}
.mk-jours .mk-chips
{
    margin-top: 0.5em;
    color: #64748B;
    font-size: 0.9em;
}
@media (max-width: 520px)
{
    .mk-lab { flex: 0 0 100%; text-align: center; }
    .mk-lab.mk-mu { flex: 0 0 2.4em; text-align: right; }
    .mk-ligne.mk-leg .mk-lab:empty { display: none; }
    .mk-rang .mk-pc { width: 0.9em; }
}
</style>


# Chaînes de Markov

Une **chaîne de Markov**, c'est un jeton qui saute de case en case au hasard, avec une seule règle&nbsp;: **pour décider où aller, il ne regarde que la case où il se trouve.** Peu importe le chemin qui l'y a mené. Le futur ne dépend du passé que par le présent.

Cette amnésie paraît être une limitation sévère. C'est au contraire ce qui rend ces objets si maniables, et si répandus&nbsp;: la météo du lendemain, une partie de pile ou face, un jeu de cartes qu'on bat, un marcheur égaré, un moteur de recherche, ou les milliards de spins d'un aimant qu'on simule sur ordinateur. Autant d'exemples de la polyvalence des chaînes de Markov.

<details class="encadre">
<summary class="encadre-titre">Markov, Pouchkine et les voyelles</summary>
<p>En 1913, Andreï Markov publie la première application de ses chaînes, sur un terrain inattendu&nbsp;: le roman en vers <em>Eugène Onéguine</em> de Pouchkine. Il dispose les 20&nbsp;000 premières lettres du texte (sans espaces ni ponctuation) en tableaux de cent lettres, puis compte les voyelles, les consonnes et les paires de lettres consécutives. Sur les 19&nbsp;999 paires, les voyelles représentent 43&nbsp;% des lettres, mais une voyelle n'est suivie d'une autre voyelle que 1&nbsp;104 fois sur 8&nbsp;638 (13&nbsp;%), alors qu'une consonne est suivie d'une voyelle 7&nbsp;534 fois sur 11&nbsp;361 (66&nbsp;%). Les lettres ne sont pas indépendantes&nbsp;: chacune « se souvient » de la précédente. Markov essaie même une mémoire de deux lettres, qui rend encore mieux compte des fluctuations observées dans le texte.</p>
<p>La théorie, elle, datait de 1906 et était née d'une querelle. Le mathématicien Pavel Nekrassov soutenait que la loi des grands nombres (les moyennes se stabilisent) exigeait des événements indépendants, et il en tirait même des conclusions théologiques sur le libre arbitre. Markov construisit ses chaînes pour lui démontrer que des événements enchaînés obéissent eux aussi à la loi des grands nombres&nbsp;; <em>Onéguine</em> en fournit, sept ans plus tard, l'illustration concrète.</p>
</details>

## Une promenade au hasard sur un graphe

Voici un modèle (très) simplifié de la météo&nbsp;: trois états, soleil, nuages et pluie. Chaque flèche porte la probabilité de passer d'un état à l'autre d'un jour au suivant. Après une journée ensoleillée, il fait encore beau six fois sur dix&nbsp;; après une journée de pluie, il pleut encore quatre fois sur dix. Le jeton rouge parcourt le graphe en tirant au sort chaque nouvelle flèche.

<div class="svg-container">
<svg id="mt-svg" viewBox="0 0 600 590" role="img" aria-label="Une chaîne de Markov à trois états : soleil, nuages, pluie. Chaque flèche porte la probabilité de passer d'un état à l'autre le lendemain. Un jeton parcourt le graphe au hasard ; en dessous, la proportion de jours passés dans chaque état se stabilise sur la loi stationnaire." style="width:100%;max-width:600px;height:auto;">
<defs><marker id="mta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#94a3b8"/></marker></defs>
<defs><marker id="mtah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs>
<path id="mt-e00" d="M280.8,74.9 C245.8,30.8 354.2,30.8 319.2,74.9" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#mta)"/>
<path id="mt-e01" d="M268.8,138.1 Q194.4,205.2 151.7,289.2" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#mta)"/>
<path id="mt-e02" d="M319.0,147.5 Q364.4,236.8 434.3,299.9" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#mta)"/>
<path id="mt-e10" d="M161.2,303.9 Q235.6,236.8 278.3,152.8" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#mta)"/>
<path id="mt-e11" d="M104.8,363.1 C77.4,412.3 36.1,312.0 90.2,327.6" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#mta)"/>
<path id="mt-e12" d="M171.5,338.3 Q300.0,358.0 422.6,339.3" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#mta)"/>
<path id="mt-e20" d="M451.0,294.5 Q405.6,205.2 335.7,142.1" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#mta)"/>
<path id="mt-e21" d="M428.5,325.7 Q300.0,306.0 177.4,324.7" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#mta)"/>
<path id="mt-e22" d="M509.8,327.6 C563.9,312.0 522.6,412.3 495.2,363.1" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#mta)"/>
<text x="300.0" y="37.0" font-size="14" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">0,60</text>
<text x="202.3" y="214.4" font-size="14" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">0,30</text>
<text x="370.5" y="235.2" font-size="14" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">0,10</text>
<text x="227.7" y="237.6" font-size="14" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">0,30</text>
<text x="57.9" y="366.7" font-size="14" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">0,40</text>
<text x="298.5" y="353.4" font-size="14" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">0,30</text>
<text x="399.5" y="216.8" font-size="14" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">0,20</text>
<text x="301.5" y="320.6" font-size="14" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">0,40</text>
<text x="542.1" y="366.7" font-size="14" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">0,40</text>
<circle id="mt-n0" cx="300" cy="110" r="40" fill="#f8efe2" stroke="#C2770B" stroke-width="2.2"/>
<text x="300.0" y="115.0" text-anchor="middle" font-size="15" fill="#C2770B" font-family="Georgia,'Times New Roman',serif" >soleil</text>
<circle id="mt-n1" cx="130" cy="332" r="40" fill="#eceef1" stroke="#64748b" stroke-width="2.2"/>
<text x="130.0" y="337.0" text-anchor="middle" font-size="15" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >nuages</text>
<circle id="mt-n2" cx="470" cy="332" r="40" fill="#e0eaf0" stroke="#004D80" stroke-width="2.2"/>
<text x="470.0" y="337.0" text-anchor="middle" font-size="15" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >pluie</text>
<circle id="mt-tok" cx="300" cy="110" r="9" fill="#970E53" stroke="#fff" stroke-width="2"/>
<line x1="60.0" y1="565.0" x2="560.0" y2="565.0" stroke="#94a3b8" stroke-width="1" />
<rect id="mt-b0" x="110" y="565" width="80" height="0" fill="#ddb479"/>
<line x1="102" y1="508.8" x2="198" y2="508.8" stroke="#334155" stroke-width="1.6" stroke-dasharray="5 3"/>
<text x="150.0" y="583.0" text-anchor="middle" font-size="13" fill="#C2770B" font-family="Georgia,'Times New Roman',serif" >soleil</text>
<text id="mt-v0" x="150" y="559" font-size="13" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round"></text>
<rect id="mt-b1" x="270" y="565" width="80" height="0" fill="#aab3bf"/>
<line x1="262" y1="513.5" x2="358" y2="513.5" stroke="#334155" stroke-width="1.6" stroke-dasharray="5 3"/>
<text x="310.0" y="583.0" text-anchor="middle" font-size="13" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >nuages</text>
<text id="mt-v1" x="310" y="559" font-size="13" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round"></text>
<rect id="mt-b2" x="430" y="565" width="80" height="0" fill="#739db9"/>
<line x1="422" y1="529.9" x2="518" y2="529.9" stroke="#334155" stroke-width="1.6" stroke-dasharray="5 3"/>
<text x="470.0" y="583.0" text-anchor="middle" font-size="13" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >pluie</text>
<text id="mt-v2" x="470" y="559" font-size="13" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round"></text>
<text id="mt-day" x="560" y="420" font-size="13" fill="#64748b" text-anchor="end" font-family="Georgia,'Times New Roman',serif">jour 0</text>
<text x="60.0" y="420.0" text-anchor="start" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >jours passés dans chaque état</text>
<text x="560.0" y="446.0" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >tirets : loi stationnaire</text>
</svg>
<div class="fig-commandes"><button type="button" id="mt-go">❚❚ Pause</button> <button type="button" id="mt-fast">Accélérer ×50</button> <button type="button" id="mt-reset">Remettre à zéro</button></div>
</div>
<p class="legende">Le jeton suit les flèches au hasard, avec les probabilités indiquées. En bas, la proportion des jours passés dans chaque état&nbsp;: elle fluctue d'abord, puis se cale sur les tirets, quelle que soit l'histoire du jeton. Accélérez pour voir la convergence.</p>

Toute l'information tient dans un tableau, la **matrice de transition**, dont la case $(i,j)$ contient la probabilité d'aller de $i$ vers $j$&nbsp;:

<p style="text-align:center;">
$\displaystyle P=\begin{pmatrix}0{,}6 & 0{,}3 & 0{,}1\\ 0{,}3 & 0{,}4 & 0{,}3\\ 0{,}2 & 0{,}4 & 0{,}4\end{pmatrix}$
</p>

Chaque ligne est une loi de probabilité (ses termes sont positifs et de somme $1$)&nbsp;: c'est le « dé » qu'on lance quand le jeton se trouve dans l'état correspondant.

Voici la matrice comme trois dés. La ligne de l'état où se trouve le jeton est le dé que l'on lance, et chaque face a la longueur de sa probabilité.

<div class="schema"><div class="mk-tab"><div class="mk-ligne"><span class="mk-lab">aujourd'hui&nbsp;: soleil</span><span class="mk-barre"><span class="mk-s" style="--p:60">$0{,}6$</span><span class="mk-n" style="--p:30">$0{,}3$</span><span class="mk-p" style="--p:10">$0{,}1$</span></span></div><div class="mk-ligne"><span class="mk-lab">aujourd'hui&nbsp;: nuages</span><span class="mk-barre"><span class="mk-s" style="--p:30">$0{,}3$</span><span class="mk-n" style="--p:40">$0{,}4$</span><span class="mk-p" style="--p:30">$0{,}3$</span></span></div><div class="mk-ligne"><span class="mk-lab">aujourd'hui&nbsp;: pluie</span><span class="mk-barre"><span class="mk-s" style="--p:20">$0{,}2$</span><span class="mk-n" style="--p:40">$0{,}4$</span><span class="mk-p" style="--p:40">$0{,}4$</span></span></div><div class="mk-ligne mk-leg"><span class="mk-lab">demain&nbsp;:</span><span class="mk-chips"><span><i class="mk-pc mk-s"></i> soleil</span><span><i class="mk-pc mk-n"></i> nuages</span><span><i class="mk-pc mk-p"></i> pluie</span></span></div></div><p class="schema-cap">Les trois lignes de $P$. Quand le jeton est sur « nuages », on lance le dé du milieu&nbsp;: il tombe sur « nuages » quatre fois sur dix.</p></div>

<div class="bloc bloc-def">
<div class="bloc-titre">Chaîne de Markov</div>

<p>Une suite d'états aléatoires $X_0, X_1, X_2,\dots$ à valeurs dans un ensemble fini $E$ est une chaîne de Markov de matrice de transition $P=(p_{ij})$ si, pour tout instant $t$ et tous états,</p>
<p style="text-align:center;">$\mathbb{P}(X_{t+1}=j \mid X_t=i,\ X_{t-1}=i_{t-1},\dots,X_0=i_0)=\mathbb{P}(X_{t+1}=j\mid X_t=i)=p_{ij}.$</p>
<p>La matrice $P$ est dite <b>stochastique</b>&nbsp;: ses coefficients sont positifs et chaque ligne a pour somme $1$.</p>

</div>

Ce qui rend le formalisme si agréable, c'est que **suivre la loi de probabilité revient à multiplier des matrices**. Notons $\mu\_t$ la loi de $X\_t$, écrite comme un vecteur ligne (par exemple $\mu\_0=(1,0,0)$ s'il fait beau le jour $0$). La formule des probabilités totales donne immédiatement&nbsp;:

<p style="text-align:center;">
$\displaystyle \mu_{t+1}=\mu_t\,P \qquad\text{et donc}\qquad \mu_t=\mu_0\,P^t.$
</p>

La case $(i,j)$ de $P^t$ est la probabilité d'aller de $i$ à $j$ en exactement $t$ pas. Toute la dynamique est contenue dans les puissances d'une matrice.

Suivons la loi de la météo à partir d'un jour de soleil, $\mu\_0=(1,0,0)$. Le lendemain, c'est la première ligne de $P$&nbsp;: $\mu\_1=(0{,}6\;;\,0{,}3\;;\,0{,}1)$. Pour le surlendemain, chacun des trois cas se redistribue selon sa propre ligne, pondéré par sa probabilité. La probabilité de soleil vaut ainsi $0{,}6\times0{,}6+0{,}3\times0{,}3+0{,}1\times0{,}2=0{,}47$ (soleil puis soleil, nuages puis soleil, pluie puis soleil), et de même pour les deux autres&nbsp;:

<div class="schema"><div class="mk-tab"><div class="mk-ligne"><span class="mk-lab mk-mu">$\mu_0$</span><span class="mk-barre"><span class="mk-s" style="--p:100">$1$</span></span></div><div class="mk-ligne"><span class="mk-lab mk-mu">$\mu_1$</span><span class="mk-barre"><span class="mk-s" style="--p:60">$0{,}60$</span><span class="mk-n" style="--p:30">$0{,}30$</span><span class="mk-p" style="--p:10">$0{,}10$</span></span></div><div class="mk-ligne"><span class="mk-lab mk-mu">$\mu_2$</span><span class="mk-barre"><span class="mk-s" style="--p:47">$0{,}47$</span><span class="mk-n" style="--p:34">$0{,}34$</span><span class="mk-p" style="--p:19">$0{,}19$</span></span></div><div class="mk-ligne"><span class="mk-lab mk-mu">$\mu_3$</span><span class="mk-barre"><span class="mk-s" style="--p:42.2">$0{,}42$</span><span class="mk-n" style="--p:35.3">$0{,}35$</span><span class="mk-p" style="--p:22.5">$0{,}23$</span></span></div><div class="mk-ligne"><span class="mk-lab mk-mu">$\mu_4$</span><span class="mk-barre"><span class="mk-s" style="--p:40.4">$0{,}40$</span><span class="mk-n" style="--p:35.8">$0{,}36$</span><span class="mk-p" style="--p:23.8">$0{,}24$</span></span></div><div class="mk-ligne mk-sep"><span class="mk-lab mk-mu">$\pi$</span><span class="mk-barre"><span class="mk-s" style="--p:39.3">$0{,}39$</span><span class="mk-n" style="--p:36.1">$0{,}36$</span><span class="mk-p" style="--p:24.6">$0{,}25$</span></span></div><div class="mk-ligne mk-leg"><span class="mk-lab"></span><span class="mk-chips"><span><i class="mk-pc mk-s"></i> soleil</span><span><i class="mk-pc mk-n"></i> nuages</span><span><i class="mk-pc mk-p"></i> pluie</span></span></div></div><p class="schema-cap">La loi de la météo après $0$ à $4$ jours, en partant d'un jour de soleil, et la loi stationnaire $\pi$. Chaque ligne se déduit de la précédente en la multipliant par $P$. Les barres cessent presque de changer dès le quatrième jour.</p></div>

<div class="encadre">
<div class="encadre-titre">Shannon et les textes de Markov</div>
<p>En 1948, dans l'article qui fonde la théorie de l'information, Claude Shannon reprend l'idée de Markov pour <em>fabriquer</em> du texte. On choisit chaque lettre au hasard en ne regardant que les $k$ précédentes, avec les fréquences observées dans un vrai texte. C'est une chaîne de Markov dont les états sont les suites de $k$ lettres. Voici la recette, appliquée aux pages de ce site.</p>
<p><b>1. Le texte de référence.</b> On prend les pages du site et l'on n'en garde que la prose&nbsp;: titres, figures, tableaux, programmes et paragraphes contenant des formules sont écartés. Mis bout à bout, les paragraphes restants forment un seul long texte d'environ $390\,000$ caractères ($62\,000$ mots), écrit avec $123$ caractères différents (minuscules, majuscules, lettres accentuées, chiffres, ponctuation, espace).</p>
<p><b>2. La matrice de transition.</b> L'état de la chaîne est la suite des $k$ derniers caractères écrits. Pour connaître la ligne de la matrice associée à un état, on relève toutes ses apparitions dans le texte et l'on compte le caractère qui le suit. Par exemple, avec $k=2$, l'état « qu » apparaît $4036$ fois&nbsp;; il est suivi de « e » dans $61\,\%$ des cas, de « i » dans $14\,\%$, d'une apostrophe dans $12\,\%$ et de « a » dans $10\,\%$. Ces fréquences sont les probabilités de transition depuis « qu ».</p>
<p><b>3. Le tirage.</b> On part du début d'une phrase prise au hasard dans le texte. Puis, à chaque pas, on tire le caractère suivant selon la ligne de l'état courant, on l'écrit, et l'état se décale d'un cran (on oublie le caractère le plus ancien). On s'arrête au premier point final après $150$ caractères.</p>
<p>En pratique, on ne construit jamais la matrice, qui serait énorme et presque vide. Il suffit de remarquer que tirer un caractère « selon les fréquences observées » revient à <b>choisir au hasard l'une des apparitions de l'état dans le texte, et à recopier le caractère qui la suit</b>. Shannon procédait ainsi à la main&nbsp;: il ouvrait un livre au hasard, lisait jusqu'à rencontrer les dernières lettres écrites, et notait la suivante. Le bouton ci-dessous fait exactement cela dans votre navigateur. Pour une mémoire comptée en mots, la recette est la même en remplaçant « caractère » par « mot » (les mots étant simplement les morceaux de texte séparés par des espaces, ponctuation comprise).</p>
<p><b>Deux lettres de mémoire</b>&nbsp;:</p>
<p class="texte-markov" id="tm-2">Loet un touvermen les la mitégé ter l'un grant Want ormit a blendande enté de qu'onsen, parate le ille l'averation. Sarration, ent plus la maitreme ra bay façon.</p>
<p class="tm-note" id="tm-2n">pas forcés&nbsp;: 1&nbsp;%</p>
<p><b>Six lettres de mémoire</b>&nbsp;:</p>
<p class="texte-markov" id="tm-6">L'idée durant plus grand des grandeur de matière optique de la particle science. En juin 1696, il a une symétrique. La rétrocausalité. Le théorie est orthogonality Fléau de mémoire n'est de masse.</p>
<p class="tm-note" id="tm-6n">pas forcés&nbsp;: 45&nbsp;%</p>
<p><b>Deux mots de mémoire</b>&nbsp;:</p>
<p class="texte-markov" id="tm-m">On va d'abord chercher à mesurer tous les trois propriétés réflexivité, symétrie et transitivité. Mais on se heurte à la syntaxe. Pour le rendre plus scientifique, on peut prouver une formule à droite est une ligne droite infinie.</p>
<p class="tm-note" id="tm-mn">pas forcés&nbsp;: 50&nbsp;%</p>
<div class="fig-commandes"><button type="button" id="tm-go">Nouveau tirage</button> <span id="tm-etat" aria-live="polite"></span></div>
<p>Le français émerge à mesure que la mémoire s'allonge, sans que la machine « comprenne » quoi que ce soit. Mais il y a un revers, que mesure le pourcentage de <b>pas forcés</b> affiché sous chaque texte&nbsp;: la proportion de pas où l'état courant n'avait, dans tout le texte de référence, qu'une seule suite possible. Avec deux lettres, la chaîne invente vraiment&nbsp;: on ne rencontre que $1514$ états différents, et les plus courants ont chacun de nombreuses suites possibles. Avec six lettres, on compte $95\,637$ états différents, dont $77\,\%$ n'ont qu'une suite&nbsp;; avec deux mots, $86\,\%$. La chaîne passe alors une bonne part de son temps à <b>recopier</b> des fragments du site, et ne bifurque que de loin en loin. Allonger encore la mémoire ne donnerait que des copies conformes&nbsp;: le nombre d'états possibles croît exponentiellement avec $k$, et aucun texte n'est assez long pour les faire tous apparaître plusieurs fois.</p>
<p>Les modèles de langage actuels prolongent cette idée (prédire le mot suivant à partir de ceux qui précèdent) en contournant précisément cet obstacle&nbsp;: au lieu de consulter un tableau de fréquences, ils <em>calculent</em> les probabilités de la suite avec un réseau de neurones, capable de traiter de façon semblable des contextes qui se ressemblent sans avoir jamais été vus tels quels.</p>
</div>

## Le point fixe de la danse des probabilités

Dans l'animation, l'histogramme se stabilise. Ce n'est pas un hasard&nbsp;: la loi $\mu\_t$ elle-même converge. Avec trois états, une loi de probabilité $(a,b,c)$ est un point d'un triangle, le **simplexe** (chaque sommet est une certitude, le centre est l'incertitude maximale, voir la page [Simplexes et probabilités](../simplexes_proba/)). Multiplier par $P$ déplace ce point. Itérons depuis différents départs&nbsp;:

<div class="svg-container">
<svg id="sx-svg" viewBox="0 0 600 380" role="img" aria-label="Le triangle des lois de probabilité sur trois états. Partant d'un sommet (certitude) ou d'un point quelconque, la loi du temps t avance pas à pas et converge vers le même point, la loi stationnaire. On peut cliquer dans le triangle pour choisir un autre départ." style="width:100%;max-width:600px;height:auto;cursor:crosshair;touch-action:manipulation;">
<defs><marker id="sxa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#004D80"/></marker></defs>
<polygon points="300.0,30.0 95.0,345.0 505.0,345.0" fill="#f5f8fa" stroke="#94a3b8" stroke-width="1.4"/>
<text x="300.0" y="18.0" text-anchor="middle" font-size="13.5" fill="#C2770B" font-family="Georgia,'Times New Roman',serif" >soleil certain</text>
<text x="95.0" y="367.0" text-anchor="middle" font-size="13.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >nuages</text>
<text x="505.0" y="367.0" text-anchor="middle" font-size="13.5" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >pluie</text>
<g id="sx-traj"></g>
<circle id="sx-halo" visibility="hidden" cx="276.5" cy="221.1" r="7" fill="none" stroke="#334155" stroke-width="2"/>
<circle id="sx-pi" visibility="hidden" cx="276.5" cy="221.1" r="7" fill="#fff" stroke="#334155" stroke-width="2"/>
<text id="sx-pil" visibility="hidden" x="286.5" y="236.5" text-anchor="start" font-size="18" fill="#334155" font-family="Georgia,'Times New Roman',serif" font-style="italic" >π</text>
<text x="560.0" y="120.0" text-anchor="end" font-size="12.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >chaque point : la loi</text>
<text id="sx-t" x="560.0" y="46.0" text-anchor="end" font-size="17" font-weight="bold" fill="#970E53" font-family="Georgia,'Times New Roman',serif">jour 0</text>
<g id="sx-bar" transform="translate(0,-126)" style="-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;">
<line x1="420" y1="190" x2="560" y2="190" stroke="#dbe3ea" stroke-width="4" stroke-linecap="round"/>
<line x1="420.0" y1="185" x2="420.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="430.0" y1="185" x2="430.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="440.0" y1="185" x2="440.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="450.0" y1="185" x2="450.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="460.0" y1="185" x2="460.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="470.0" y1="185" x2="470.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="480.0" y1="185" x2="480.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="490.0" y1="185" x2="490.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="500.0" y1="185" x2="500.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="510.0" y1="185" x2="510.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="520.0" y1="185" x2="520.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="530.0" y1="185" x2="530.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="540.0" y1="185" x2="540.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="550.0" y1="185" x2="550.0" y2="195" stroke="#94a3b8" stroke-width="1"/><line x1="560.0" y1="185" x2="560.0" y2="195" stroke="#94a3b8" stroke-width="1"/>
<line id="sx-fill" x1="420" y1="190" x2="420" y2="190" stroke="#970E53" stroke-width="4" stroke-linecap="round"/>
<rect id="sx-hit" x="410" y="174" width="160" height="32" fill="transparent" style="cursor:ew-resize;touch-action:none;"/>
<circle id="sx-knob" cx="420" cy="190" r="7.5" fill="#970E53" stroke="#fff" stroke-width="2" tabindex="0" role="slider" aria-label="Nombre de jours écoulés" aria-valuemin="0" aria-valuemax="14" aria-valuenow="0" style="cursor:ew-resize;touch-action:none;outline:none;pointer-events:none;"/>
<text x="560" y="214" text-anchor="end" font-size="11.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" font-style="italic">glissez pour remonter le temps</text>
</g>
<text x="560.0" y="136.0" text-anchor="end" font-size="12.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >d'un jour donné</text>
</svg>
<div class="fig-commandes"><button type="button" id="sx-go">❚❚ Pause</button> <button type="button" id="sx-step">Jour suivant</button> <button type="button" id="sx-reset">Recommencer</button></div>
</div>
<p class="legende">Chaque trajectoire suit la loi du temps qu'il fait, jour après jour, en partant d'une certitude (un sommet) ou d'une loi quelconque (en rouge), tirée au hasard à chaque lancement. Toutes convergent vers le même point $\pi$&nbsp;: la chaîne oublie d'où elle est partie. Cliquez dans le triangle pour lancer une nouvelle trajectoire depuis le point de votre choix.</p>

Le point d'arrivée $\pi$ ne bouge plus quand on le multiplie par $P$&nbsp;: c'est un **point fixe**, la **loi stationnaire** (ou invariante). Ici, $\pi=\left(\frac{24}{61},\frac{22}{61},\frac{15}{61}\right)\approx(0{,}39\\;;\\;0{,}36\\;;\\;0{,}25)$&nbsp;: c'est la hauteur des tirets de l'histogramme. Sur le long terme, il fait beau 39&nbsp;% du temps, quel que soit le temps qu'il faisait au départ.

Comment trouver $\pi$ sans attendre la convergence&nbsp;? En écrivant précisément qu'elle ne bouge pas&nbsp;: $\pi=\pi P$. Lue état par état, cette égalité est un **bilan de flux**&nbsp;:

<p style="text-align:center;">
$\displaystyle \pi(j)=\sum_{i}\pi(i)\,p_{ij}\qquad\text{pour chaque état } j.$
</p>

La probabilité d'être en $j$ le lendemain est la somme des probabilités d'y arriver depuis chacun des états&nbsp;; à l'équilibre, ce qui entre dans chaque état compense exactement ce qui en sort. Il suffit d'y ajouter la condition $\sum\_j \pi(j)=1$ pour obtenir un système linéaire, que l'on résout comme n'importe quel autre.

Sur la météo, cela se voit sur les flèches. Un jour donné, la fraction $\pi(i)\,p\_{ij}$ des jours passe de l'état $i$ à l'état $j$&nbsp;:

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:320px"><svg viewBox="0 0 320 250" role="img" aria-label="Flux quotidiens entre les trois états à l'équilibre"><defs><marker id="mkfx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><rect x="122" y="17" width="76" height="34" rx="17" fill="#f8efe2" stroke="#C2770B" stroke-width="2"/><rect x="14" y="191" width="76" height="34" rx="17" fill="#eceef1" stroke="#64748b" stroke-width="2"/><rect x="230" y="191" width="76" height="34" rx="17" fill="#e0eaf0" stroke="#004D80" stroke-width="2"/><line x1="140.3" y1="52.4" x2="59.8" y2="182.2" stroke="#64748B" stroke-width="2" marker-end="url(#mkfx)"/><line x1="71.7" y1="189.6" x2="152.2" y2="59.8" stroke="#64748B" stroke-width="2" marker-end="url(#mkfx)"/><line x1="167.8" y1="59.8" x2="248.3" y2="189.6" stroke="#64748B" stroke-width="2" marker-end="url(#mkfx)"/><line x1="260.2" y1="182.2" x2="179.7" y2="52.4" stroke="#64748B" stroke-width="2" marker-end="url(#mkfx)"/><line x1="96" y1="215" x2="224" y2="215" stroke="#64748B" stroke-width="2" marker-end="url(#mkfx)"/><line x1="224" y1="201" x2="96" y2="201" stroke="#64748B" stroke-width="2" marker-end="url(#mkfx)"/></svg><span class="sch-l" style="left:50.00%;top:13.60%;color:#8A5207">soleil</span><span class="sch-l" style="left:16.25%;top:83.20%;color:#475569">nuages</span><span class="sch-l" style="left:83.75%;top:83.20%;color:#004D80">pluie</span><span class="sch-l" style="left:26.22%;top:42.92%;color:#64748B">$7{,}2$</span><span class="sch-l" style="left:40.03%;top:53.88%;color:#64748B">$6{,}6$</span><span class="sch-l" style="left:59.97%;top:53.88%;color:#64748B">$2{,}4$</span><span class="sch-l" style="left:73.78%;top:42.92%;color:#64748B">$3{,}0$</span><span class="sch-l" style="left:50.00%;top:93.60%;color:#64748B">$6{,}6$</span><span class="sch-l" style="left:50.00%;top:72.80%;color:#64748B">$6{,}0$</span></div></div><p class="schema-cap">Flux entre états à l'équilibre, en unités de $1/61$ de jour (la valeur $61\,\pi(i)\,p_{ij}$ est écrite près de la flèche $i\to j$). Autour du soleil, il entre $6{,}6+3{,}0=9{,}6$ et il sort $7{,}2+2{,}4=9{,}6$&nbsp;; il en va de même pour les nuages ($13{,}2$) et pour la pluie ($9$).</p></div>

<details class="encadre">
<summary class="encadre-titre">le calcul pour la météo</summary>

Notons $\pi=(\pi\_{\text{s}},\pi\_{\text{n}},\pi\_{\text{p}})$ les probabilités du soleil, des nuages et de la pluie. Chaque équation se lit sur une **colonne** de $P$&nbsp;: pour avoir du soleil demain, il faut du soleil aujourd'hui puis rester (probabilité $0{,}6$), ou des nuages puis une éclaircie ($0{,}3$), ou de la pluie puis une éclaircie ($0{,}2$). D'où le système&nbsp;:

<p style="text-align:center;">$\begin{cases}\pi_{\text{s}}=0{,}6\,\pi_{\text{s}}+0{,}3\,\pi_{\text{n}}+0{,}2\,\pi_{\text{p}}\\ \pi_{\text{n}}=0{,}3\,\pi_{\text{s}}+0{,}4\,\pi_{\text{n}}+0{,}4\,\pi_{\text{p}}\\ \pi_{\text{p}}=0{,}1\,\pi_{\text{s}}+0{,}3\,\pi_{\text{n}}+0{,}4\,\pi_{\text{p}}\\ \pi_{\text{s}}+\pi_{\text{n}}+\pi_{\text{p}}=1\end{cases}$</p>

Les trois premières équations ne sont pas indépendantes&nbsp;: en les additionnant, on obtient une identité, puisque chaque ligne de $P$ a pour somme $1$. Elles ne déterminent $\pi$ qu'à un facteur près, et c'est la quatrième, la normalisation, qui fixe ce facteur. En multipliant par $10$ et en regroupant, les trois premières deviennent&nbsp;:

<p style="text-align:center;">$\begin{cases}4\,\pi_{\text{s}}=3\,\pi_{\text{n}}+2\,\pi_{\text{p}}\\ 6\,\pi_{\text{n}}=3\,\pi_{\text{s}}+4\,\pi_{\text{p}}\\ 6\,\pi_{\text{p}}=\pi_{\text{s}}+3\,\pi_{\text{n}}\end{cases}$</p>

La troisième donne $\pi\_{\text{s}}=6\\,\pi\_{\text{p}}-3\\,\pi\_{\text{n}}$. Reportée dans la première&nbsp;: $24\\,\pi\_{\text{p}}-12\\,\pi\_{\text{n}}=3\\,\pi\_{\text{n}}+2\\,\pi\_{\text{p}}$, soit $\pi\_{\text{n}}=\frac{22}{15}\\,\pi\_{\text{p}}$, puis $\pi\_{\text{s}}=\frac{24}{15}\\,\pi\_{\text{p}}$ (la deuxième équation est alors automatiquement vérifiée). La normalisation donne enfin $\frac{24+22+15}{15}\\,\pi\_{\text{p}}=1$, d'où

<p style="text-align:center;">$\pi=\left(\dfrac{24}{61},\ \dfrac{22}{61},\ \dfrac{15}{61}\right).$</p>

Dans le langage de l'algèbre linéaire, $\pi$ est un **vecteur propre à gauche** de $P$ pour la valeur propre $1$ (autrement dit un vecteur propre de la transposée $P^{\mathsf T}$). Cette valeur propre existe toujours&nbsp;: le vecteur colonne $(1,1,1)$ vérifie $P\\,(1,1,1)^{\mathsf T}=(1,1,1)^{\mathsf T}$, justement parce que chaque ligne a pour somme $1$. Le théorème de Perron-Frobenius garantit de plus que, pour une chaîne irréductible, ce vecteur propre peut être choisi à coefficients strictement positifs, et qu'il est unique une fois normalisé.

Pour une très grande chaîne (des milliards de pages web, par exemple), on ne résout pas le système&nbsp;: on part d'une loi quelconque et on la multiplie par $P$ encore et encore, exactement comme dans le triangle ci-dessus. C'est la **méthode de la puissance**, et le théorème de convergence assure qu'elle aboutit.

</details>

<div class="bloc bloc-theo">
<div class="bloc-titre">Convergence vers la loi stationnaire</div>

Si la chaîne est <b>irréductible</b> (on peut aller de tout état à tout autre) et <b>apériodique</b> (elle n'est pas condamnée à revenir sur ses pas selon un rythme fixe), alors il existe une unique loi $\pi$ telle que $\pi P=\pi$, et pour toute loi de départ $\mu\_0$&nbsp;:</p>
<p style="text-align:center;">$\mu_0P^t\xrightarrow[t\to\infty]{}\pi.$</p>
<p>De plus, la proportion du temps passé dans chaque état $x$ tend vers $\pi(x)$ (loi des grands nombres de Markov).</p>

</div>

Chacune des deux hypothèses exclut une façon de ne pas converger.

<div class="svg-container">
<svg viewBox="0 0 600 200" role="img" aria-label="Deux chaînes qui ne convergent pas. À gauche, une chaîne périodique : le jeton alterne à coup sûr entre deux états, sa loi oscille sans fin. À droite, une chaîne réductible : deux groupes d'états qui ne communiquent pas, la limite dépend du point de départ." style="width:100%;max-width:600px;height:auto;">
<defs><marker id="oba" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#94a3b8"/></marker></defs>
<path d="M102.5,103.4 Q155.0,123.0 201.9,105.5" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#oba)"/>
<text x="153.6" y="118.7" text-anchor="middle" font-size="14" fill="#334155" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">1</text>
<path d="M207.5,86.6 Q155.0,67.0 108.1,84.5" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#oba)"/>
<text x="156.4" y="81.3" text-anchor="middle" font-size="14" fill="#334155" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">1</text>
<circle cx="80" cy="95" r="22" fill="#e6edf2" stroke="#004D80" stroke-width="2"/><text x="80.0" y="100.0" text-anchor="middle" font-size="14" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >A</text>
<circle cx="230" cy="95" r="22" fill="#e6edf2" stroke="#004D80" stroke-width="2"/><text x="230.0" y="100.0" text-anchor="middle" font-size="14" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >B</text>
<text x="155.0" y="175.0" text-anchor="middle" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >périodique : A, B, A, B…</text>
<path d="M383.1,76.5 Q410.0,84.0 431.1,78.1" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#oba)"/>
<text x="408.6" y="85.6" text-anchor="middle" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">½</text>
<path d="M436.9,63.5 Q410.0,56.0 388.9,61.9" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#oba)"/>
<text x="411.4" y="64.4" text-anchor="middle" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">1</text>
<path d="M383.1,146.5 Q410.0,154.0 431.1,148.1" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#oba)"/>
<text x="408.6" y="155.6" text-anchor="middle" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">1</text>
<path d="M436.9,133.5 Q410.0,126.0 388.9,131.9" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#oba)"/>
<text x="411.4" y="134.4" text-anchor="middle" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">1</text>
<path d="M340,58 C290,30 290,95 338,78" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#oba)"/>
<text x="298.0" y="52.0" text-anchor="middle" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >½</text>
<circle cx="360" cy="70" r="22" fill="#e6f0f0" stroke="#006C65" stroke-width="2"/><text x="360.0" y="75.0" text-anchor="middle" font-size="14" fill="#006C65" font-family="Georgia,'Times New Roman',serif" >C</text>
<circle cx="460" cy="70" r="22" fill="#e6f0f0" stroke="#006C65" stroke-width="2"/><text x="460.0" y="75.0" text-anchor="middle" font-size="14" fill="#006C65" font-family="Georgia,'Times New Roman',serif" >D</text>
<circle cx="360" cy="140" r="22" fill="#f5e7ee" stroke="#970E53" stroke-width="2"/><text x="360.0" y="145.0" text-anchor="middle" font-size="14" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >E</text>
<circle cx="460" cy="140" r="22" fill="#f5e7ee" stroke="#970E53" stroke-width="2"/><text x="460.0" y="145.0" text-anchor="middle" font-size="14" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >F</text>
<line x1="300" y1="105" x2="530" y2="105" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>
<text x="445.0" y="190.0" text-anchor="middle" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >réductible : deux mondes séparés</text>
</svg>
</div>
<p class="legende">À gauche, le jeton alterne à coup sûr&nbsp;: partie de A, sa loi vaut $(1,0)$, $(0,1)$, $(1,0)$… et ne converge jamais (pourtant $\left(\frac12,\frac12\right)$ est bien stationnaire). À droite, une fois dans l'un des deux mondes, on n'en sort plus&nbsp;: la limite dépend du point de départ.</p>

<details class="encadre">
<summary class="encadre-titre">pourquoi ça converge&nbsp;: le cas de la grenouille</summary>

Le livre de Levin et Peres ouvre sur une grenouille qui vit sur deux nénuphars, E et O. Chaque matin, elle lance la pièce posée sur son nénuphar et saute sur l'autre si elle obtient pile&nbsp;: avec probabilité $p$ depuis E, $q$ depuis O. La matrice est $P=\begin{pmatrix}1-p&p\\\\ q&1-q\end{pmatrix}$ et la loi stationnaire vaut $\pi=\left(\frac{q}{p+q},\frac{p}{p+q}\right)$.

Notons $\Delta\_t=\mu\_t(\text{E})-\frac{q}{p+q}$ l'écart à l'équilibre. Comme $\mu\_{t+1}(\text{E})=(1-p)\mu\_t(\text{E})+q\big(1-\mu\_t(\text{E})\big)$, un calcul d'une ligne donne $\Delta\_{t+1}=(1-p-q)\Delta\_t$, donc&nbsp;:

<p style="text-align:center;">$\Delta_t=(1-p-q)^t\,\Delta_0.$</p>

L'écart fond comme une suite géométrique de raison $1-p-q$, qui est la seconde valeur propre de $P$. Il ne fond pas quand $|1-p-q|=1$&nbsp;: soit $p=q=0$ (la grenouille ne bouge jamais, la chaîne est réductible), soit $p=q=1$ (elle saute tous les jours, la chaîne est périodique). On retrouve exactement les deux obstacles.

Pour la météo, c'est pareil avec trois états&nbsp;: les valeurs propres de $P$ sont $1$, $\frac{2+\sqrt3}{10}\approx0{,}37$ et $\frac{2-\sqrt3}{10}\approx0{,}03$. La première correspond à $\pi$, les deux autres mesurent la vitesse à laquelle le reste s'efface&nbsp;: l'écart à l'équilibre est divisé par près de $3$ chaque jour, d'où la convergence en quelques pas visible dans le triangle.
</details>

<div class="encadre" id="pagerank">
<div class="encadre-titre">PageRank&nbsp;: la loi stationnaire qui a fait la fortune de Google</div>
<p>En 1998, Sergey Brin et Larry Page cherchent à classer les pages du web. Leur idée&nbsp;: imaginer un internaute qui clique au hasard sur l'un des liens de la page où il se trouve, et qui, de temps en temps (15&nbsp;% du temps), saute sur une page quelconque. C'est une chaîne de Markov dont les états sont les pages. Le score d'une page, son <b>PageRank</b>, est la proportion du temps que l'internaute y passe à long terme&nbsp;: sa loi stationnaire.</p>
<div class="svg-container">
<svg id="pr-svg" viewBox="0 0 600 300" role="img" aria-label="Un petit web de six pages reliées par des liens orientés. Chaque disque est proportionnel au PageRank de la page ; un internaute aléatoire parcourt le web et le cercle en pointillés de chaque page indique la proportion du temps qu'il y a passé. On peut ajouter ou supprimer des liens en cliquant sur deux pages." style="width:100%;max-width:600px;height:auto;touch-action:manipulation;"></svg>
</div>
<div class="fig-commandes"><label for="pr-q">Probabilité de saut aléatoire&nbsp;: <b id="pr-qv"></b></label> <input type="range" id="pr-q" min="0" max="100" step="5" value="15"></div>
<div class="fig-commandes"><button type="button" id="pr-go">▶ Lancer un internaute</button> <button type="button" id="pr-fast">Accélérer ×50</button> <button type="button" id="pr-reset">Remettre à zéro</button> <button type="button" id="pr-web">Web initial</button></div>
<p class="legende" id="pr-leg"></p>
<p class="legende" style="margin-top:0.2em">Disques&nbsp;: PageRank, c'est-à-dire la loi stationnaire (calculée en itérant $\mu\mapsto\mu G$). Cercles en pointillés&nbsp;: proportion du temps passé par l'internaute, qui se cale sur les disques. Cliquer sur une page puis sur une autre ajoute ou supprime le lien de la première vers la seconde&nbsp;&nbsp;; à $q=0$, si l'on supprime le lien de E vers C, les pages D, E et F se renvoient les unes aux autres sans issue et absorbent tout le PageRank.</p>
<script>
(function () {
  var svg = document.getElementById('pr-svg'), leg = document.getElementById('pr-leg'), sq = document.getElementById('pr-q'), qv = document.getElementById('pr-qv'), bGo = document.getElementById('pr-go'), bFast = document.getElementById('pr-fast');
  var n = 6, NOM = 'ABCDEF', XY = [[110, 80], [110, 225], [270, 150], [420, 70], [520, 200], [370, 245]], BLEU = '#004D80', MAG = '#970E53';
  var INIT = [[0, 1], [0, 2], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [4, 2], [5, 3]];
  var L, sel = null, pr = [], cnt = [], tot = 0, cur = 0, timer = null, fast = false;
  function initWeb() { var i, j; L = []; for (i = 0; i < n; i++) { L.push([]); for (j = 0; j < n; j++) { L[i].push(0); } } INIT.forEach(function (e) { L[e[0]][e[1]] = 1; }); sel = null; zero(); }
  function zero() { cnt = []; for (var i = 0; i < n; i++) { cnt.push(0); } tot = 0; cur = 0; calcul(); }
  function sortants(i) { var s = 0, j; for (j = 0; j < n; j++) { s += L[i][j]; } return s; }
  function calcul() {
    var q = parseFloat(sq.value) / 100, p = [], i, j, it, nv, vide, s;
    for (i = 0; i < n; i++) { p.push(1 / n); }
    for (it = 0; it < 300; it++) {
      vide = 0; for (i = 0; i < n; i++) { if (sortants(i) === 0) { vide += p[i]; } }
      nv = []; for (j = 0; j < n; j++) { s = vide / n; for (i = 0; i < n; i++) { if (L[i][j]) { s += p[i] / sortants(i); } } nv.push((1 - q) * s + q / n); }
      p = nv;
    }
    pr = p; qv.textContent = Math.round(100 * q) + ' %'; dessiner();
  }
  function rayon(p) { return 18 + 60 * Math.sqrt(p); }
  function dessiner() {
    var h = '<defs><marker id="prf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#94a3b8"/></marker></defs>', i, j;
    for (i = 0; i < n; i++) { for (j = 0; j < n; j++) {
      if (!L[i][j]) { continue; }
      var x1 = XY[i][0], y1 = XY[i][1], x2 = XY[j][0], y2 = XY[j][1], dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
      var r1 = rayon(pr[i]) + 2, r2 = rayon(pr[j]) + 6, off = 7;
      var ax = x1 + ux * r1 + nx * off, ay = y1 + uy * r1 + ny * off, bx = x2 - ux * r2 + nx * off, by = y2 - uy * r2 + ny * off, cx = (x1 + x2) / 2 + nx * 22, cy = (y1 + y2) / 2 + ny * 22;
      h += '<path d="M' + ax.toFixed(1) + ',' + ay.toFixed(1) + ' Q' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + bx.toFixed(1) + ',' + by.toFixed(1) + '" fill="none" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#prf)"/>';
    } }
    for (i = 0; i < n; i++) {
      var x = XY[i][0], y = XY[i][1], on = sel === i, r = rayon(pr[i]), op = 0.35 + 2 * pr[i];
      h += '<g data-v="' + i + '" style="cursor:pointer"><circle cx="' + x + '" cy="' + y + '" r="' + r.toFixed(1) + '" fill="' + BLEU + '" fill-opacity="' + Math.min(0.95, op).toFixed(2) + '" stroke="' + (on ? MAG : BLEU) + '" stroke-width="' + (on ? 3.5 : 1.6) + '"/>';
      if (tot > 0) { h += '<circle cx="' + x + '" cy="' + y + '" r="' + rayon(cnt[i] / tot).toFixed(1) + '" fill="none" stroke="' + MAG + '" stroke-width="2" stroke-dasharray="5 4"/>'; }
      h += '<text x="' + x + '" y="' + (y - 2) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#fff" font-family="Georgia,\'Times New Roman\',serif" pointer-events="none">' + NOM[i] + '</text><text x="' + x + '" y="' + (y + 15) + '" text-anchor="middle" font-size="12.5" fill="#fff" font-family="Georgia,\'Times New Roman\',serif" pointer-events="none">' + Math.round(100 * pr[i]) + ' %</text></g>';
    }
    if (tot > 0 || timer) { h += '<circle cx="' + XY[cur][0] + '" cy="' + (XY[cur][1] - rayon(pr[cur]) - 6) + '" r="8" fill="' + MAG + '" stroke="#fff" stroke-width="2"/>'; }
    svg.innerHTML = h;
    var ordre = pr.map(function (v, i) { return i; }).sort(function (a, b) { return pr[b] - pr[a]; });
    leg.innerHTML = 'Classement : ' + ordre.map(function (i) { return '<b>' + NOM[i] + '</b> ' + Math.round(100 * pr[i]) + ' %'; }).join(' > ') + (tot > 0 ? ' · internaute : ' + tot + ' pas' : '');
  }
  function pas() {
    var q = parseFloat(sq.value) / 100, o = sortants(cur), c = [], j;
    if (o === 0 || Math.random() < q) { cur = Math.floor(Math.random() * n); }
    else { for (j = 0; j < n; j++) { if (L[cur][j]) { c.push(j); } } cur = c[Math.floor(Math.random() * c.length)]; }
    cnt[cur]++; tot++;
  }
  function tic() { var k = fast ? 50 : 1, i; for (i = 0; i < k; i++) { pas(); } dessiner(); }
  function marche() { if (timer) { clearInterval(timer); timer = null; bGo.textContent = '▶ Lancer un internaute'; dessiner(); return; } timer = setInterval(tic, fast ? 60 : 260); bGo.textContent = '❚❚ Pause'; tic(); }
  function relancer() { if (timer) { clearInterval(timer); timer = setInterval(tic, fast ? 60 : 260); } }
  svg.addEventListener('click', function (e) {
    var g = e.target.closest ? e.target.closest('g[data-v]') : null; if (!g) { sel = null; dessiner(); return; }
    var v = parseInt(g.getAttribute('data-v'), 10);
    if (sel === null) { sel = v; dessiner(); } else if (sel === v) { sel = null; dessiner(); } else { L[sel][v] = 1 - L[sel][v]; sel = null; zero(); }
  });
  sq.addEventListener('input', zero);
  bGo.addEventListener('click', marche);
  bFast.addEventListener('click', function () { fast = !fast; bFast.textContent = fast ? 'Vitesse normale' : 'Accélérer ×50'; relancer(); });
  document.getElementById('pr-reset').addEventListener('click', zero);
  document.getElementById('pr-web').addEventListener('click', initWeb);
  initWeb();
})();
</script>
<p>Le saut aléatoire rend la chaîne irréductible et apériodique, ce qui garantit l'existence, l'unicité et la convergence du classement, et il évite que l'internaute reste piégé dans un recoin du web sans liens sortants.</p>
<p>Pour écrire la chaîne, notons $P$ la matrice qui suit un lien au hasard (une page sans lien sortant renvoie vers toutes les pages) et $q$ la probabilité de saut aléatoire ($0{,}15$ ici). L'internaute obéit à la <b>matrice de Google</b> $G=(1-q)\,P+\dfrac{q}{n}\,\mathbf 1\mathbf 1^{\mathsf T}$, où $\mathbf 1\mathbf 1^{\mathsf T}$ est la matrice dont tous les coefficients valent $1$. Tous les coefficients de $G$ sont strictement positifs, ce qui assure l'irréductibilité et l'apériodicité dont on vient de parler, donc la convergence. L'écart à la loi stationnaire est divisé par $1-q$ au moins à chaque pas&nbsp;: avec $q=0{,}15$, une cinquantaine de multiplications par $G$ suffisent, puisque $0{,}85^{50}\approx3\times10^{-4}$.</p>
</div>

<details class="encadre">
<summary class="encadre-titre">Marcher sur un graphe non orienté&nbsp;: la loi stationnaire se lit sur le dessin</summary>
<p>Quand les liens sont réciproques (un graphe non orienté, comme un réseau routier ou une molécule) et que le marcheur choisit chacun de ses $d(s)$ voisins avec la même probabilité $1/d(s)$, la matrice de transition est $P=D^{-1}M$, où $M$ est la matrice d'adjacence (des $0$ et des $1$) et $D$ la matrice diagonale des degrés. Il n'y a plus de système à résoudre&nbsp;: la loi stationnaire est proportionnelle au nombre de voisins,</p>
<p style="text-align:center;">$\pi(s)=\dfrac{d(s)}{2\,|A|},$</p>
<p>où $|A|$ est le nombre d'arêtes. Pour s'en assurer, il suffit de vérifier l'équilibre détaillé&nbsp;: $\pi(s)\,P(s,t)=\dfrac{m_{st}}{2|A|}=\pi(t)\,P(t,s)$, puisque $M$ est symétrique. Un marcheur sur une étoile à cinq branches passe donc la moitié de son temps au centre, qui porte à lui seul la moitié des arêtes. Les valeurs propres de $P$, et donc la vitesse de convergence, se lisent elles aussi sur le graphe&nbsp;: la page <a href="/maths/algebre/graphes/#graphes-matrices-et-chaînes-de-markov">Graphes</a> explique comment, avec une animation qui fait marcher une foule de marcheurs sur plusieurs graphes (un graphe biparti y donne une chaîne périodique, un goulot d'étranglement une convergence lente).</p>
</details>

<div class="encadre">
<div class="encadre-titre">Sept battements suffisent</div>
<p>Converger, oui, mais en combien de temps&nbsp;? Battre un jeu de cartes, c'est faire avancer une chaîne de Markov dont les états sont les $52!\approx8\times10^{67}$ ordres possibles du jeu&nbsp;; sa loi stationnaire est la loi uniforme, le mélange parfait. Pour le battement à l'américaine (on coupe le jeu en deux et on entrelace les deux paquets), Dave Bayer et Persi Diaconis ont calculé en 1992 la distance exacte au mélange parfait après chaque battement.</p>
<div class="svg-container">
<svg viewBox="0 0 600 470" role="img" aria-label="Un jeu de 52 cartes, colorées selon leur position de départ, après 0 à 12 battements à l'américaine. Les premières lignes gardent de longues suites ordonnées ; vers 7 battements, l'ordre a disparu à l'œil. À droite, la distance exacte au mélange parfait : elle reste proche de 1 pendant cinq battements, puis s'effondre brutalement." style="width:100%;max-width:600px;height:auto;">
<text x="213.2" y="18.0" text-anchor="middle" font-size="12.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >le jeu, carte par carte</text>
<text x="478.0" y="18.0" text-anchor="middle" font-size="12.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >distance au mélange parfait</text>
<text x="42.0" y="51.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >0</text>
<rect x="52.0" y="34" width="6.5" height="24" fill="#004d80"/>
<rect x="58.2" y="34" width="6.5" height="24" fill="#034c7f"/>
<rect x="64.4" y="34" width="6.5" height="24" fill="#064b7e"/>
<rect x="70.6" y="34" width="6.5" height="24" fill="#09497d"/>
<rect x="76.8" y="34" width="6.5" height="24" fill="#0c487c"/>
<rect x="83.0" y="34" width="6.5" height="24" fill="#0f477c"/>
<rect x="89.2" y="34" width="6.5" height="24" fill="#12467b"/>
<rect x="95.4" y="34" width="6.5" height="24" fill="#15447a"/>
<rect x="101.6" y="34" width="6.5" height="24" fill="#184379"/>
<rect x="107.8" y="34" width="6.5" height="24" fill="#1b4278"/>
<rect x="114.0" y="34" width="6.5" height="24" fill="#1e4177"/>
<rect x="120.2" y="34" width="6.5" height="24" fill="#213f76"/>
<rect x="126.4" y="34" width="6.5" height="24" fill="#243e75"/>
<rect x="132.6" y="34" width="6.5" height="24" fill="#263d75"/>
<rect x="138.8" y="34" width="6.5" height="24" fill="#293c74"/>
<rect x="145.0" y="34" width="6.5" height="24" fill="#2c3a73"/>
<rect x="151.2" y="34" width="6.5" height="24" fill="#2f3972"/>
<rect x="157.4" y="34" width="6.5" height="24" fill="#323871"/>
<rect x="163.6" y="34" width="6.5" height="24" fill="#353770"/>
<rect x="169.8" y="34" width="6.5" height="24" fill="#38366f"/>
<rect x="176.0" y="34" width="6.5" height="24" fill="#3b346e"/>
<rect x="182.2" y="34" width="6.5" height="24" fill="#3e336d"/>
<rect x="188.4" y="34" width="6.5" height="24" fill="#41326d"/>
<rect x="194.6" y="34" width="6.5" height="24" fill="#44316c"/>
<rect x="200.8" y="34" width="6.5" height="24" fill="#472f6b"/>
<rect x="207.0" y="34" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="213.2" y="34" width="6.5" height="24" fill="#4d2d69"/>
<rect x="219.4" y="34" width="6.5" height="24" fill="#502c68"/>
<rect x="225.6" y="34" width="6.5" height="24" fill="#532a67"/>
<rect x="231.8" y="34" width="6.5" height="24" fill="#562966"/>
<rect x="238.0" y="34" width="6.5" height="24" fill="#592866"/>
<rect x="244.2" y="34" width="6.5" height="24" fill="#5c2765"/>
<rect x="250.4" y="34" width="6.5" height="24" fill="#5f2564"/>
<rect x="256.6" y="34" width="6.5" height="24" fill="#622463"/>
<rect x="262.8" y="34" width="6.5" height="24" fill="#652362"/>
<rect x="269.0" y="34" width="6.5" height="24" fill="#682261"/>
<rect x="275.2" y="34" width="6.5" height="24" fill="#6b2160"/>
<rect x="281.4" y="34" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="287.6" y="34" width="6.5" height="24" fill="#711e5e"/>
<rect x="293.8" y="34" width="6.5" height="24" fill="#731d5e"/>
<rect x="300.0" y="34" width="6.5" height="24" fill="#761c5d"/>
<rect x="306.2" y="34" width="6.5" height="24" fill="#791a5c"/>
<rect x="312.4" y="34" width="6.5" height="24" fill="#7c195b"/>
<rect x="318.6" y="34" width="6.5" height="24" fill="#7f185a"/>
<rect x="324.8" y="34" width="6.5" height="24" fill="#821759"/>
<rect x="331.0" y="34" width="6.5" height="24" fill="#851558"/>
<rect x="337.2" y="34" width="6.5" height="24" fill="#881457"/>
<rect x="343.4" y="34" width="6.5" height="24" fill="#8b1357"/>
<rect x="349.6" y="34" width="6.5" height="24" fill="#8e1256"/>
<rect x="355.8" y="34" width="6.5" height="24" fill="#911055"/>
<rect x="362.0" y="34" width="6.5" height="24" fill="#940f54"/>
<rect x="368.2" y="34" width="6.5" height="24" fill="#970e53"/>
<rect x="408" y="38" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="38" width="140.0" height="16" fill="#73aeaa"/>
<text x="554.0" y="50.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >1,00</text>
<text x="42.0" y="82.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >1</text>
<rect x="52.0" y="65" width="6.5" height="24" fill="#3e336d"/>
<rect x="58.2" y="65" width="6.5" height="24" fill="#004d80"/>
<rect x="64.4" y="65" width="6.5" height="24" fill="#41326d"/>
<rect x="70.6" y="65" width="6.5" height="24" fill="#034c7f"/>
<rect x="76.8" y="65" width="6.5" height="24" fill="#44316c"/>
<rect x="83.0" y="65" width="6.5" height="24" fill="#064b7e"/>
<rect x="89.2" y="65" width="6.5" height="24" fill="#472f6b"/>
<rect x="95.4" y="65" width="6.5" height="24" fill="#09497d"/>
<rect x="101.6" y="65" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="107.8" y="65" width="6.5" height="24" fill="#4d2d69"/>
<rect x="114.0" y="65" width="6.5" height="24" fill="#0c487c"/>
<rect x="120.2" y="65" width="6.5" height="24" fill="#502c68"/>
<rect x="126.4" y="65" width="6.5" height="24" fill="#532a67"/>
<rect x="132.6" y="65" width="6.5" height="24" fill="#0f477c"/>
<rect x="138.8" y="65" width="6.5" height="24" fill="#562966"/>
<rect x="145.0" y="65" width="6.5" height="24" fill="#592866"/>
<rect x="151.2" y="65" width="6.5" height="24" fill="#5c2765"/>
<rect x="157.4" y="65" width="6.5" height="24" fill="#5f2564"/>
<rect x="163.6" y="65" width="6.5" height="24" fill="#622463"/>
<rect x="169.8" y="65" width="6.5" height="24" fill="#652362"/>
<rect x="176.0" y="65" width="6.5" height="24" fill="#12467b"/>
<rect x="182.2" y="65" width="6.5" height="24" fill="#682261"/>
<rect x="188.4" y="65" width="6.5" height="24" fill="#6b2160"/>
<rect x="194.6" y="65" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="200.8" y="65" width="6.5" height="24" fill="#15447a"/>
<rect x="207.0" y="65" width="6.5" height="24" fill="#184379"/>
<rect x="213.2" y="65" width="6.5" height="24" fill="#1b4278"/>
<rect x="219.4" y="65" width="6.5" height="24" fill="#711e5e"/>
<rect x="225.6" y="65" width="6.5" height="24" fill="#1e4177"/>
<rect x="231.8" y="65" width="6.5" height="24" fill="#731d5e"/>
<rect x="238.0" y="65" width="6.5" height="24" fill="#213f76"/>
<rect x="244.2" y="65" width="6.5" height="24" fill="#243e75"/>
<rect x="250.4" y="65" width="6.5" height="24" fill="#263d75"/>
<rect x="256.6" y="65" width="6.5" height="24" fill="#761c5d"/>
<rect x="262.8" y="65" width="6.5" height="24" fill="#791a5c"/>
<rect x="269.0" y="65" width="6.5" height="24" fill="#293c74"/>
<rect x="275.2" y="65" width="6.5" height="24" fill="#7c195b"/>
<rect x="281.4" y="65" width="6.5" height="24" fill="#7f185a"/>
<rect x="287.6" y="65" width="6.5" height="24" fill="#2c3a73"/>
<rect x="293.8" y="65" width="6.5" height="24" fill="#2f3972"/>
<rect x="300.0" y="65" width="6.5" height="24" fill="#821759"/>
<rect x="306.2" y="65" width="6.5" height="24" fill="#323871"/>
<rect x="312.4" y="65" width="6.5" height="24" fill="#851558"/>
<rect x="318.6" y="65" width="6.5" height="24" fill="#881457"/>
<rect x="324.8" y="65" width="6.5" height="24" fill="#8b1357"/>
<rect x="331.0" y="65" width="6.5" height="24" fill="#353770"/>
<rect x="337.2" y="65" width="6.5" height="24" fill="#38366f"/>
<rect x="343.4" y="65" width="6.5" height="24" fill="#8e1256"/>
<rect x="349.6" y="65" width="6.5" height="24" fill="#911055"/>
<rect x="355.8" y="65" width="6.5" height="24" fill="#3b346e"/>
<rect x="362.0" y="65" width="6.5" height="24" fill="#940f54"/>
<rect x="368.2" y="65" width="6.5" height="24" fill="#970e53"/>
<rect x="408" y="69" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="69" width="140.0" height="16" fill="#73aeaa"/>
<text x="554.0" y="81.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >1,00</text>
<text x="42.0" y="113.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >2</text>
<rect x="52.0" y="96" width="6.5" height="24" fill="#3e336d"/>
<rect x="58.2" y="96" width="6.5" height="24" fill="#1e4177"/>
<rect x="64.4" y="96" width="6.5" height="24" fill="#731d5e"/>
<rect x="70.6" y="96" width="6.5" height="24" fill="#004d80"/>
<rect x="76.8" y="96" width="6.5" height="24" fill="#213f76"/>
<rect x="83.0" y="96" width="6.5" height="24" fill="#41326d"/>
<rect x="89.2" y="96" width="6.5" height="24" fill="#243e75"/>
<rect x="95.4" y="96" width="6.5" height="24" fill="#034c7f"/>
<rect x="101.6" y="96" width="6.5" height="24" fill="#263d75"/>
<rect x="107.8" y="96" width="6.5" height="24" fill="#44316c"/>
<rect x="114.0" y="96" width="6.5" height="24" fill="#064b7e"/>
<rect x="120.2" y="96" width="6.5" height="24" fill="#472f6b"/>
<rect x="126.4" y="96" width="6.5" height="24" fill="#761c5d"/>
<rect x="132.6" y="96" width="6.5" height="24" fill="#09497d"/>
<rect x="138.8" y="96" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="145.0" y="96" width="6.5" height="24" fill="#4d2d69"/>
<rect x="151.2" y="96" width="6.5" height="24" fill="#791a5c"/>
<rect x="157.4" y="96" width="6.5" height="24" fill="#293c74"/>
<rect x="163.6" y="96" width="6.5" height="24" fill="#0c487c"/>
<rect x="169.8" y="96" width="6.5" height="24" fill="#502c68"/>
<rect x="176.0" y="96" width="6.5" height="24" fill="#7c195b"/>
<rect x="182.2" y="96" width="6.5" height="24" fill="#7f185a"/>
<rect x="188.4" y="96" width="6.5" height="24" fill="#532a67"/>
<rect x="194.6" y="96" width="6.5" height="24" fill="#2c3a73"/>
<rect x="200.8" y="96" width="6.5" height="24" fill="#0f477c"/>
<rect x="207.0" y="96" width="6.5" height="24" fill="#562966"/>
<rect x="213.2" y="96" width="6.5" height="24" fill="#592866"/>
<rect x="219.4" y="96" width="6.5" height="24" fill="#2f3972"/>
<rect x="225.6" y="96" width="6.5" height="24" fill="#5c2765"/>
<rect x="231.8" y="96" width="6.5" height="24" fill="#821759"/>
<rect x="238.0" y="96" width="6.5" height="24" fill="#323871"/>
<rect x="244.2" y="96" width="6.5" height="24" fill="#851558"/>
<rect x="250.4" y="96" width="6.5" height="24" fill="#881457"/>
<rect x="256.6" y="96" width="6.5" height="24" fill="#8b1357"/>
<rect x="262.8" y="96" width="6.5" height="24" fill="#353770"/>
<rect x="269.0" y="96" width="6.5" height="24" fill="#38366f"/>
<rect x="275.2" y="96" width="6.5" height="24" fill="#8e1256"/>
<rect x="281.4" y="96" width="6.5" height="24" fill="#5f2564"/>
<rect x="287.6" y="96" width="6.5" height="24" fill="#622463"/>
<rect x="293.8" y="96" width="6.5" height="24" fill="#652362"/>
<rect x="300.0" y="96" width="6.5" height="24" fill="#12467b"/>
<rect x="306.2" y="96" width="6.5" height="24" fill="#682261"/>
<rect x="312.4" y="96" width="6.5" height="24" fill="#911055"/>
<rect x="318.6" y="96" width="6.5" height="24" fill="#3b346e"/>
<rect x="324.8" y="96" width="6.5" height="24" fill="#940f54"/>
<rect x="331.0" y="96" width="6.5" height="24" fill="#6b2160"/>
<rect x="337.2" y="96" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="343.4" y="96" width="6.5" height="24" fill="#970e53"/>
<rect x="349.6" y="96" width="6.5" height="24" fill="#15447a"/>
<rect x="355.8" y="96" width="6.5" height="24" fill="#184379"/>
<rect x="362.0" y="96" width="6.5" height="24" fill="#1b4278"/>
<rect x="368.2" y="96" width="6.5" height="24" fill="#711e5e"/>
<rect x="408" y="100" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="100" width="140.0" height="16" fill="#73aeaa"/>
<text x="554.0" y="112.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >1,00</text>
<text x="42.0" y="144.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >3</text>
<rect x="52.0" y="127" width="6.5" height="24" fill="#3e336d"/>
<rect x="58.2" y="127" width="6.5" height="24" fill="#2c3a73"/>
<rect x="64.4" y="127" width="6.5" height="24" fill="#0f477c"/>
<rect x="70.6" y="127" width="6.5" height="24" fill="#1e4177"/>
<rect x="76.8" y="127" width="6.5" height="24" fill="#731d5e"/>
<rect x="83.0" y="127" width="6.5" height="24" fill="#562966"/>
<rect x="89.2" y="127" width="6.5" height="24" fill="#592866"/>
<rect x="95.4" y="127" width="6.5" height="24" fill="#2f3972"/>
<rect x="101.6" y="127" width="6.5" height="24" fill="#004d80"/>
<rect x="107.8" y="127" width="6.5" height="24" fill="#213f76"/>
<rect x="114.0" y="127" width="6.5" height="24" fill="#41326d"/>
<rect x="120.2" y="127" width="6.5" height="24" fill="#243e75"/>
<rect x="126.4" y="127" width="6.5" height="24" fill="#5c2765"/>
<rect x="132.6" y="127" width="6.5" height="24" fill="#821759"/>
<rect x="138.8" y="127" width="6.5" height="24" fill="#034c7f"/>
<rect x="145.0" y="127" width="6.5" height="24" fill="#323871"/>
<rect x="151.2" y="127" width="6.5" height="24" fill="#263d75"/>
<rect x="157.4" y="127" width="6.5" height="24" fill="#851558"/>
<rect x="163.6" y="127" width="6.5" height="24" fill="#881457"/>
<rect x="169.8" y="127" width="6.5" height="24" fill="#44316c"/>
<rect x="176.0" y="127" width="6.5" height="24" fill="#064b7e"/>
<rect x="182.2" y="127" width="6.5" height="24" fill="#8b1357"/>
<rect x="188.4" y="127" width="6.5" height="24" fill="#353770"/>
<rect x="194.6" y="127" width="6.5" height="24" fill="#38366f"/>
<rect x="200.8" y="127" width="6.5" height="24" fill="#472f6b"/>
<rect x="207.0" y="127" width="6.5" height="24" fill="#8e1256"/>
<rect x="213.2" y="127" width="6.5" height="24" fill="#5f2564"/>
<rect x="219.4" y="127" width="6.5" height="24" fill="#622463"/>
<rect x="225.6" y="127" width="6.5" height="24" fill="#652362"/>
<rect x="231.8" y="127" width="6.5" height="24" fill="#761c5d"/>
<rect x="238.0" y="127" width="6.5" height="24" fill="#09497d"/>
<rect x="244.2" y="127" width="6.5" height="24" fill="#12467b"/>
<rect x="250.4" y="127" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="256.6" y="127" width="6.5" height="24" fill="#682261"/>
<rect x="262.8" y="127" width="6.5" height="24" fill="#911055"/>
<rect x="269.0" y="127" width="6.5" height="24" fill="#4d2d69"/>
<rect x="275.2" y="127" width="6.5" height="24" fill="#3b346e"/>
<rect x="281.4" y="127" width="6.5" height="24" fill="#940f54"/>
<rect x="287.6" y="127" width="6.5" height="24" fill="#791a5c"/>
<rect x="293.8" y="127" width="6.5" height="24" fill="#6b2160"/>
<rect x="300.0" y="127" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="306.2" y="127" width="6.5" height="24" fill="#293c74"/>
<rect x="312.4" y="127" width="6.5" height="24" fill="#0c487c"/>
<rect x="318.6" y="127" width="6.5" height="24" fill="#970e53"/>
<rect x="324.8" y="127" width="6.5" height="24" fill="#15447a"/>
<rect x="331.0" y="127" width="6.5" height="24" fill="#502c68"/>
<rect x="337.2" y="127" width="6.5" height="24" fill="#184379"/>
<rect x="343.4" y="127" width="6.5" height="24" fill="#1b4278"/>
<rect x="349.6" y="127" width="6.5" height="24" fill="#7c195b"/>
<rect x="355.8" y="127" width="6.5" height="24" fill="#7f185a"/>
<rect x="362.0" y="127" width="6.5" height="24" fill="#532a67"/>
<rect x="368.2" y="127" width="6.5" height="24" fill="#711e5e"/>
<rect x="408" y="131" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="131" width="140.0" height="16" fill="#73aeaa"/>
<text x="554.0" y="143.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >1,00</text>
<text x="42.0" y="175.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >4</text>
<rect x="52.0" y="158" width="6.5" height="24" fill="#652362"/>
<rect x="58.2" y="158" width="6.5" height="24" fill="#761c5d"/>
<rect x="64.4" y="158" width="6.5" height="24" fill="#09497d"/>
<rect x="70.6" y="158" width="6.5" height="24" fill="#3e336d"/>
<rect x="76.8" y="158" width="6.5" height="24" fill="#12467b"/>
<rect x="83.0" y="158" width="6.5" height="24" fill="#2c3a73"/>
<rect x="89.2" y="158" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="95.4" y="158" width="6.5" height="24" fill="#0f477c"/>
<rect x="101.6" y="158" width="6.5" height="24" fill="#1e4177"/>
<rect x="107.8" y="158" width="6.5" height="24" fill="#682261"/>
<rect x="114.0" y="158" width="6.5" height="24" fill="#731d5e"/>
<rect x="120.2" y="158" width="6.5" height="24" fill="#911055"/>
<rect x="126.4" y="158" width="6.5" height="24" fill="#4d2d69"/>
<rect x="132.6" y="158" width="6.5" height="24" fill="#3b346e"/>
<rect x="138.8" y="158" width="6.5" height="24" fill="#940f54"/>
<rect x="145.0" y="158" width="6.5" height="24" fill="#562966"/>
<rect x="151.2" y="158" width="6.5" height="24" fill="#791a5c"/>
<rect x="157.4" y="158" width="6.5" height="24" fill="#592866"/>
<rect x="163.6" y="158" width="6.5" height="24" fill="#2f3972"/>
<rect x="169.8" y="158" width="6.5" height="24" fill="#004d80"/>
<rect x="176.0" y="158" width="6.5" height="24" fill="#213f76"/>
<rect x="182.2" y="158" width="6.5" height="24" fill="#6b2160"/>
<rect x="188.4" y="158" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="194.6" y="158" width="6.5" height="24" fill="#41326d"/>
<rect x="200.8" y="158" width="6.5" height="24" fill="#243e75"/>
<rect x="207.0" y="158" width="6.5" height="24" fill="#5c2765"/>
<rect x="213.2" y="158" width="6.5" height="24" fill="#821759"/>
<rect x="219.4" y="158" width="6.5" height="24" fill="#293c74"/>
<rect x="225.6" y="158" width="6.5" height="24" fill="#034c7f"/>
<rect x="231.8" y="158" width="6.5" height="24" fill="#0c487c"/>
<rect x="238.0" y="158" width="6.5" height="24" fill="#323871"/>
<rect x="244.2" y="158" width="6.5" height="24" fill="#970e53"/>
<rect x="250.4" y="158" width="6.5" height="24" fill="#263d75"/>
<rect x="256.6" y="158" width="6.5" height="24" fill="#15447a"/>
<rect x="262.8" y="158" width="6.5" height="24" fill="#851558"/>
<rect x="269.0" y="158" width="6.5" height="24" fill="#881457"/>
<rect x="275.2" y="158" width="6.5" height="24" fill="#44316c"/>
<rect x="281.4" y="158" width="6.5" height="24" fill="#064b7e"/>
<rect x="287.6" y="158" width="6.5" height="24" fill="#502c68"/>
<rect x="293.8" y="158" width="6.5" height="24" fill="#184379"/>
<rect x="300.0" y="158" width="6.5" height="24" fill="#1b4278"/>
<rect x="306.2" y="158" width="6.5" height="24" fill="#7c195b"/>
<rect x="312.4" y="158" width="6.5" height="24" fill="#8b1357"/>
<rect x="318.6" y="158" width="6.5" height="24" fill="#7f185a"/>
<rect x="324.8" y="158" width="6.5" height="24" fill="#353770"/>
<rect x="331.0" y="158" width="6.5" height="24" fill="#532a67"/>
<rect x="337.2" y="158" width="6.5" height="24" fill="#38366f"/>
<rect x="343.4" y="158" width="6.5" height="24" fill="#472f6b"/>
<rect x="349.6" y="158" width="6.5" height="24" fill="#711e5e"/>
<rect x="355.8" y="158" width="6.5" height="24" fill="#8e1256"/>
<rect x="362.0" y="158" width="6.5" height="24" fill="#5f2564"/>
<rect x="368.2" y="158" width="6.5" height="24" fill="#622463"/>
<rect x="408" y="162" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="162" width="140.0" height="16" fill="#73aeaa"/>
<text x="554.0" y="174.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >1,00</text>
<text x="42.0" y="206.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >5</text>
<rect x="52.0" y="189" width="6.5" height="24" fill="#6b2160"/>
<rect x="58.2" y="189" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="64.4" y="189" width="6.5" height="24" fill="#41326d"/>
<rect x="70.6" y="189" width="6.5" height="24" fill="#243e75"/>
<rect x="76.8" y="189" width="6.5" height="24" fill="#652362"/>
<rect x="83.0" y="189" width="6.5" height="24" fill="#5c2765"/>
<rect x="89.2" y="189" width="6.5" height="24" fill="#821759"/>
<rect x="95.4" y="189" width="6.5" height="24" fill="#761c5d"/>
<rect x="101.6" y="189" width="6.5" height="24" fill="#293c74"/>
<rect x="107.8" y="189" width="6.5" height="24" fill="#09497d"/>
<rect x="114.0" y="189" width="6.5" height="24" fill="#3e336d"/>
<rect x="120.2" y="189" width="6.5" height="24" fill="#12467b"/>
<rect x="126.4" y="189" width="6.5" height="24" fill="#2c3a73"/>
<rect x="132.6" y="189" width="6.5" height="24" fill="#034c7f"/>
<rect x="138.8" y="189" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="145.0" y="189" width="6.5" height="24" fill="#0f477c"/>
<rect x="151.2" y="189" width="6.5" height="24" fill="#1e4177"/>
<rect x="157.4" y="189" width="6.5" height="24" fill="#0c487c"/>
<rect x="163.6" y="189" width="6.5" height="24" fill="#682261"/>
<rect x="169.8" y="189" width="6.5" height="24" fill="#323871"/>
<rect x="176.0" y="189" width="6.5" height="24" fill="#970e53"/>
<rect x="182.2" y="189" width="6.5" height="24" fill="#731d5e"/>
<rect x="188.4" y="189" width="6.5" height="24" fill="#263d75"/>
<rect x="194.6" y="189" width="6.5" height="24" fill="#911055"/>
<rect x="200.8" y="189" width="6.5" height="24" fill="#15447a"/>
<rect x="207.0" y="189" width="6.5" height="24" fill="#851558"/>
<rect x="213.2" y="189" width="6.5" height="24" fill="#881457"/>
<rect x="219.4" y="189" width="6.5" height="24" fill="#4d2d69"/>
<rect x="225.6" y="189" width="6.5" height="24" fill="#3b346e"/>
<rect x="231.8" y="189" width="6.5" height="24" fill="#44316c"/>
<rect x="238.0" y="189" width="6.5" height="24" fill="#940f54"/>
<rect x="244.2" y="189" width="6.5" height="24" fill="#064b7e"/>
<rect x="250.4" y="189" width="6.5" height="24" fill="#502c68"/>
<rect x="256.6" y="189" width="6.5" height="24" fill="#562966"/>
<rect x="262.8" y="189" width="6.5" height="24" fill="#184379"/>
<rect x="269.0" y="189" width="6.5" height="24" fill="#1b4278"/>
<rect x="275.2" y="189" width="6.5" height="24" fill="#7c195b"/>
<rect x="281.4" y="189" width="6.5" height="24" fill="#8b1357"/>
<rect x="287.6" y="189" width="6.5" height="24" fill="#791a5c"/>
<rect x="293.8" y="189" width="6.5" height="24" fill="#7f185a"/>
<rect x="300.0" y="189" width="6.5" height="24" fill="#592866"/>
<rect x="306.2" y="189" width="6.5" height="24" fill="#353770"/>
<rect x="312.4" y="189" width="6.5" height="24" fill="#2f3972"/>
<rect x="318.6" y="189" width="6.5" height="24" fill="#532a67"/>
<rect x="324.8" y="189" width="6.5" height="24" fill="#38366f"/>
<rect x="331.0" y="189" width="6.5" height="24" fill="#472f6b"/>
<rect x="337.2" y="189" width="6.5" height="24" fill="#004d80"/>
<rect x="343.4" y="189" width="6.5" height="24" fill="#711e5e"/>
<rect x="349.6" y="189" width="6.5" height="24" fill="#8e1256"/>
<rect x="355.8" y="189" width="6.5" height="24" fill="#5f2564"/>
<rect x="362.0" y="189" width="6.5" height="24" fill="#622463"/>
<rect x="368.2" y="189" width="6.5" height="24" fill="#213f76"/>
<rect x="408" y="193" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="193" width="129.3" height="16" fill="#73aeaa"/>
<text x="554.0" y="205.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >0,92</text>
<text x="42.0" y="237.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >6</text>
<rect x="52.0" y="220" width="6.5" height="24" fill="#6b2160"/>
<rect x="58.2" y="220" width="6.5" height="24" fill="#970e53"/>
<rect x="64.4" y="220" width="6.5" height="24" fill="#731d5e"/>
<rect x="70.6" y="220" width="6.5" height="24" fill="#263d75"/>
<rect x="76.8" y="220" width="6.5" height="24" fill="#911055"/>
<rect x="83.0" y="220" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="89.2" y="220" width="6.5" height="24" fill="#41326d"/>
<rect x="95.4" y="220" width="6.5" height="24" fill="#243e75"/>
<rect x="101.6" y="220" width="6.5" height="24" fill="#15447a"/>
<rect x="107.8" y="220" width="6.5" height="24" fill="#851558"/>
<rect x="114.0" y="220" width="6.5" height="24" fill="#881457"/>
<rect x="120.2" y="220" width="6.5" height="24" fill="#652362"/>
<rect x="126.4" y="220" width="6.5" height="24" fill="#5c2765"/>
<rect x="132.6" y="220" width="6.5" height="24" fill="#4d2d69"/>
<rect x="138.8" y="220" width="6.5" height="24" fill="#3b346e"/>
<rect x="145.0" y="220" width="6.5" height="24" fill="#44316c"/>
<rect x="151.2" y="220" width="6.5" height="24" fill="#940f54"/>
<rect x="157.4" y="220" width="6.5" height="24" fill="#064b7e"/>
<rect x="163.6" y="220" width="6.5" height="24" fill="#502c68"/>
<rect x="169.8" y="220" width="6.5" height="24" fill="#562966"/>
<rect x="176.0" y="220" width="6.5" height="24" fill="#184379"/>
<rect x="182.2" y="220" width="6.5" height="24" fill="#821759"/>
<rect x="188.4" y="220" width="6.5" height="24" fill="#761c5d"/>
<rect x="194.6" y="220" width="6.5" height="24" fill="#293c74"/>
<rect x="200.8" y="220" width="6.5" height="24" fill="#09497d"/>
<rect x="207.0" y="220" width="6.5" height="24" fill="#3e336d"/>
<rect x="213.2" y="220" width="6.5" height="24" fill="#1b4278"/>
<rect x="219.4" y="220" width="6.5" height="24" fill="#7c195b"/>
<rect x="225.6" y="220" width="6.5" height="24" fill="#12467b"/>
<rect x="231.8" y="220" width="6.5" height="24" fill="#8b1357"/>
<rect x="238.0" y="220" width="6.5" height="24" fill="#2c3a73"/>
<rect x="244.2" y="220" width="6.5" height="24" fill="#791a5c"/>
<rect x="250.4" y="220" width="6.5" height="24" fill="#034c7f"/>
<rect x="256.6" y="220" width="6.5" height="24" fill="#7f185a"/>
<rect x="262.8" y="220" width="6.5" height="24" fill="#592866"/>
<rect x="269.0" y="220" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="275.2" y="220" width="6.5" height="24" fill="#353770"/>
<rect x="281.4" y="220" width="6.5" height="24" fill="#0f477c"/>
<rect x="287.6" y="220" width="6.5" height="24" fill="#2f3972"/>
<rect x="293.8" y="220" width="6.5" height="24" fill="#532a67"/>
<rect x="300.0" y="220" width="6.5" height="24" fill="#38366f"/>
<rect x="306.2" y="220" width="6.5" height="24" fill="#472f6b"/>
<rect x="312.4" y="220" width="6.5" height="24" fill="#1e4177"/>
<rect x="318.6" y="220" width="6.5" height="24" fill="#0c487c"/>
<rect x="324.8" y="220" width="6.5" height="24" fill="#004d80"/>
<rect x="331.0" y="220" width="6.5" height="24" fill="#711e5e"/>
<rect x="337.2" y="220" width="6.5" height="24" fill="#682261"/>
<rect x="343.4" y="220" width="6.5" height="24" fill="#8e1256"/>
<rect x="349.6" y="220" width="6.5" height="24" fill="#5f2564"/>
<rect x="355.8" y="220" width="6.5" height="24" fill="#622463"/>
<rect x="362.0" y="220" width="6.5" height="24" fill="#323871"/>
<rect x="368.2" y="220" width="6.5" height="24" fill="#213f76"/>
<rect x="408" y="224" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="224" width="85.9" height="16" fill="#73aeaa"/>
<text x="554.0" y="236.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >0,61</text>
<text x="42.0" y="268.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >7</text>
<rect x="52.0" y="251" width="6.5" height="24" fill="#7c195b"/>
<rect x="58.2" y="251" width="6.5" height="24" fill="#6b2160"/>
<rect x="64.4" y="251" width="6.5" height="24" fill="#970e53"/>
<rect x="70.6" y="251" width="6.5" height="24" fill="#731d5e"/>
<rect x="76.8" y="251" width="6.5" height="24" fill="#263d75"/>
<rect x="83.0" y="251" width="6.5" height="24" fill="#911055"/>
<rect x="89.2" y="251" width="6.5" height="24" fill="#12467b"/>
<rect x="95.4" y="251" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="101.6" y="251" width="6.5" height="24" fill="#8b1357"/>
<rect x="107.8" y="251" width="6.5" height="24" fill="#41326d"/>
<rect x="114.0" y="251" width="6.5" height="24" fill="#2c3a73"/>
<rect x="120.2" y="251" width="6.5" height="24" fill="#243e75"/>
<rect x="126.4" y="251" width="6.5" height="24" fill="#15447a"/>
<rect x="132.6" y="251" width="6.5" height="24" fill="#851558"/>
<rect x="138.8" y="251" width="6.5" height="24" fill="#881457"/>
<rect x="145.0" y="251" width="6.5" height="24" fill="#791a5c"/>
<rect x="151.2" y="251" width="6.5" height="24" fill="#652362"/>
<rect x="157.4" y="251" width="6.5" height="24" fill="#5c2765"/>
<rect x="163.6" y="251" width="6.5" height="24" fill="#034c7f"/>
<rect x="169.8" y="251" width="6.5" height="24" fill="#7f185a"/>
<rect x="176.0" y="251" width="6.5" height="24" fill="#4d2d69"/>
<rect x="182.2" y="251" width="6.5" height="24" fill="#3b346e"/>
<rect x="188.4" y="251" width="6.5" height="24" fill="#44316c"/>
<rect x="194.6" y="251" width="6.5" height="24" fill="#592866"/>
<rect x="200.8" y="251" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="207.0" y="251" width="6.5" height="24" fill="#353770"/>
<rect x="213.2" y="251" width="6.5" height="24" fill="#940f54"/>
<rect x="219.4" y="251" width="6.5" height="24" fill="#0f477c"/>
<rect x="225.6" y="251" width="6.5" height="24" fill="#064b7e"/>
<rect x="231.8" y="251" width="6.5" height="24" fill="#2f3972"/>
<rect x="238.0" y="251" width="6.5" height="24" fill="#502c68"/>
<rect x="244.2" y="251" width="6.5" height="24" fill="#532a67"/>
<rect x="250.4" y="251" width="6.5" height="24" fill="#38366f"/>
<rect x="256.6" y="251" width="6.5" height="24" fill="#562966"/>
<rect x="262.8" y="251" width="6.5" height="24" fill="#184379"/>
<rect x="269.0" y="251" width="6.5" height="24" fill="#472f6b"/>
<rect x="275.2" y="251" width="6.5" height="24" fill="#821759"/>
<rect x="281.4" y="251" width="6.5" height="24" fill="#761c5d"/>
<rect x="287.6" y="251" width="6.5" height="24" fill="#1e4177"/>
<rect x="293.8" y="251" width="6.5" height="24" fill="#0c487c"/>
<rect x="300.0" y="251" width="6.5" height="24" fill="#004d80"/>
<rect x="306.2" y="251" width="6.5" height="24" fill="#711e5e"/>
<rect x="312.4" y="251" width="6.5" height="24" fill="#682261"/>
<rect x="318.6" y="251" width="6.5" height="24" fill="#293c74"/>
<rect x="324.8" y="251" width="6.5" height="24" fill="#09497d"/>
<rect x="331.0" y="251" width="6.5" height="24" fill="#8e1256"/>
<rect x="337.2" y="251" width="6.5" height="24" fill="#5f2564"/>
<rect x="343.4" y="251" width="6.5" height="24" fill="#3e336d"/>
<rect x="349.6" y="251" width="6.5" height="24" fill="#1b4278"/>
<rect x="355.8" y="251" width="6.5" height="24" fill="#622463"/>
<rect x="362.0" y="251" width="6.5" height="24" fill="#323871"/>
<rect x="368.2" y="251" width="6.5" height="24" fill="#213f76"/>
<rect x="408" y="255" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="255" width="46.8" height="16" fill="#006C65"/>
<text x="554.0" y="267.0" text-anchor="start" font-size="12" fill="#006C65" font-family="Georgia,'Times New Roman',serif" font-weight="bold">0,33</text>
<text x="42.0" y="299.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >8</text>
<rect x="52.0" y="282" width="6.5" height="24" fill="#7c195b"/>
<rect x="58.2" y="282" width="6.5" height="24" fill="#6b2160"/>
<rect x="64.4" y="282" width="6.5" height="24" fill="#970e53"/>
<rect x="70.6" y="282" width="6.5" height="24" fill="#731d5e"/>
<rect x="76.8" y="282" width="6.5" height="24" fill="#263d75"/>
<rect x="83.0" y="282" width="6.5" height="24" fill="#502c68"/>
<rect x="89.2" y="282" width="6.5" height="24" fill="#532a67"/>
<rect x="95.4" y="282" width="6.5" height="24" fill="#911055"/>
<rect x="101.6" y="282" width="6.5" height="24" fill="#12467b"/>
<rect x="107.8" y="282" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="114.0" y="282" width="6.5" height="24" fill="#38366f"/>
<rect x="120.2" y="282" width="6.5" height="24" fill="#562966"/>
<rect x="126.4" y="282" width="6.5" height="24" fill="#184379"/>
<rect x="132.6" y="282" width="6.5" height="24" fill="#8b1357"/>
<rect x="138.8" y="282" width="6.5" height="24" fill="#472f6b"/>
<rect x="145.0" y="282" width="6.5" height="24" fill="#41326d"/>
<rect x="151.2" y="282" width="6.5" height="24" fill="#2c3a73"/>
<rect x="157.4" y="282" width="6.5" height="24" fill="#243e75"/>
<rect x="163.6" y="282" width="6.5" height="24" fill="#15447a"/>
<rect x="169.8" y="282" width="6.5" height="24" fill="#821759"/>
<rect x="176.0" y="282" width="6.5" height="24" fill="#851558"/>
<rect x="182.2" y="282" width="6.5" height="24" fill="#881457"/>
<rect x="188.4" y="282" width="6.5" height="24" fill="#761c5d"/>
<rect x="194.6" y="282" width="6.5" height="24" fill="#791a5c"/>
<rect x="200.8" y="282" width="6.5" height="24" fill="#652362"/>
<rect x="207.0" y="282" width="6.5" height="24" fill="#1e4177"/>
<rect x="213.2" y="282" width="6.5" height="24" fill="#5c2765"/>
<rect x="219.4" y="282" width="6.5" height="24" fill="#0c487c"/>
<rect x="225.6" y="282" width="6.5" height="24" fill="#034c7f"/>
<rect x="231.8" y="282" width="6.5" height="24" fill="#7f185a"/>
<rect x="238.0" y="282" width="6.5" height="24" fill="#004d80"/>
<rect x="244.2" y="282" width="6.5" height="24" fill="#711e5e"/>
<rect x="250.4" y="282" width="6.5" height="24" fill="#682261"/>
<rect x="256.6" y="282" width="6.5" height="24" fill="#293c74"/>
<rect x="262.8" y="282" width="6.5" height="24" fill="#4d2d69"/>
<rect x="269.0" y="282" width="6.5" height="24" fill="#09497d"/>
<rect x="275.2" y="282" width="6.5" height="24" fill="#3b346e"/>
<rect x="281.4" y="282" width="6.5" height="24" fill="#8e1256"/>
<rect x="287.6" y="282" width="6.5" height="24" fill="#44316c"/>
<rect x="293.8" y="282" width="6.5" height="24" fill="#5f2564"/>
<rect x="300.0" y="282" width="6.5" height="24" fill="#3e336d"/>
<rect x="306.2" y="282" width="6.5" height="24" fill="#1b4278"/>
<rect x="312.4" y="282" width="6.5" height="24" fill="#592866"/>
<rect x="318.6" y="282" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="324.8" y="282" width="6.5" height="24" fill="#353770"/>
<rect x="331.0" y="282" width="6.5" height="24" fill="#940f54"/>
<rect x="337.2" y="282" width="6.5" height="24" fill="#0f477c"/>
<rect x="343.4" y="282" width="6.5" height="24" fill="#622463"/>
<rect x="349.6" y="282" width="6.5" height="24" fill="#323871"/>
<rect x="355.8" y="282" width="6.5" height="24" fill="#064b7e"/>
<rect x="362.0" y="282" width="6.5" height="24" fill="#2f3972"/>
<rect x="368.2" y="282" width="6.5" height="24" fill="#213f76"/>
<rect x="408" y="286" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="286" width="23.4" height="16" fill="#73aeaa"/>
<text x="554.0" y="298.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >0,17</text>
<text x="42.0" y="330.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >9</text>
<rect x="52.0" y="313" width="6.5" height="24" fill="#7c195b"/>
<rect x="58.2" y="313" width="6.5" height="24" fill="#6b2160"/>
<rect x="64.4" y="313" width="6.5" height="24" fill="#970e53"/>
<rect x="70.6" y="313" width="6.5" height="24" fill="#731d5e"/>
<rect x="76.8" y="313" width="6.5" height="24" fill="#7f185a"/>
<rect x="83.0" y="313" width="6.5" height="24" fill="#004d80"/>
<rect x="89.2" y="313" width="6.5" height="24" fill="#263d75"/>
<rect x="95.4" y="313" width="6.5" height="24" fill="#502c68"/>
<rect x="101.6" y="313" width="6.5" height="24" fill="#711e5e"/>
<rect x="107.8" y="313" width="6.5" height="24" fill="#682261"/>
<rect x="114.0" y="313" width="6.5" height="24" fill="#532a67"/>
<rect x="120.2" y="313" width="6.5" height="24" fill="#293c74"/>
<rect x="126.4" y="313" width="6.5" height="24" fill="#4d2d69"/>
<rect x="132.6" y="313" width="6.5" height="24" fill="#911055"/>
<rect x="138.8" y="313" width="6.5" height="24" fill="#09497d"/>
<rect x="145.0" y="313" width="6.5" height="24" fill="#12467b"/>
<rect x="151.2" y="313" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="157.4" y="313" width="6.5" height="24" fill="#3b346e"/>
<rect x="163.6" y="313" width="6.5" height="24" fill="#38366f"/>
<rect x="169.8" y="313" width="6.5" height="24" fill="#562966"/>
<rect x="176.0" y="313" width="6.5" height="24" fill="#184379"/>
<rect x="182.2" y="313" width="6.5" height="24" fill="#8b1357"/>
<rect x="188.4" y="313" width="6.5" height="24" fill="#472f6b"/>
<rect x="194.6" y="313" width="6.5" height="24" fill="#8e1256"/>
<rect x="200.8" y="313" width="6.5" height="24" fill="#44316c"/>
<rect x="207.0" y="313" width="6.5" height="24" fill="#5f2564"/>
<rect x="213.2" y="313" width="6.5" height="24" fill="#41326d"/>
<rect x="219.4" y="313" width="6.5" height="24" fill="#2c3a73"/>
<rect x="225.6" y="313" width="6.5" height="24" fill="#243e75"/>
<rect x="231.8" y="313" width="6.5" height="24" fill="#15447a"/>
<rect x="238.0" y="313" width="6.5" height="24" fill="#3e336d"/>
<rect x="244.2" y="313" width="6.5" height="24" fill="#1b4278"/>
<rect x="250.4" y="313" width="6.5" height="24" fill="#592866"/>
<rect x="256.6" y="313" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="262.8" y="313" width="6.5" height="24" fill="#821759"/>
<rect x="269.0" y="313" width="6.5" height="24" fill="#353770"/>
<rect x="275.2" y="313" width="6.5" height="24" fill="#851558"/>
<rect x="281.4" y="313" width="6.5" height="24" fill="#881457"/>
<rect x="287.6" y="313" width="6.5" height="24" fill="#761c5d"/>
<rect x="293.8" y="313" width="6.5" height="24" fill="#791a5c"/>
<rect x="300.0" y="313" width="6.5" height="24" fill="#652362"/>
<rect x="306.2" y="313" width="6.5" height="24" fill="#940f54"/>
<rect x="312.4" y="313" width="6.5" height="24" fill="#0f477c"/>
<rect x="318.6" y="313" width="6.5" height="24" fill="#1e4177"/>
<rect x="324.8" y="313" width="6.5" height="24" fill="#622463"/>
<rect x="331.0" y="313" width="6.5" height="24" fill="#323871"/>
<rect x="337.2" y="313" width="6.5" height="24" fill="#064b7e"/>
<rect x="343.4" y="313" width="6.5" height="24" fill="#5c2765"/>
<rect x="349.6" y="313" width="6.5" height="24" fill="#2f3972"/>
<rect x="355.8" y="313" width="6.5" height="24" fill="#213f76"/>
<rect x="362.0" y="313" width="6.5" height="24" fill="#0c487c"/>
<rect x="368.2" y="313" width="6.5" height="24" fill="#034c7f"/>
<rect x="408" y="317" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="317" width="12.0" height="16" fill="#73aeaa"/>
<text x="554.0" y="329.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >0,09</text>
<text x="42.0" y="361.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >10</text>
<rect x="52.0" y="344" width="6.5" height="24" fill="#41326d"/>
<rect x="58.2" y="344" width="6.5" height="24" fill="#7c195b"/>
<rect x="64.4" y="344" width="6.5" height="24" fill="#2c3a73"/>
<rect x="70.6" y="344" width="6.5" height="24" fill="#243e75"/>
<rect x="76.8" y="344" width="6.5" height="24" fill="#15447a"/>
<rect x="83.0" y="344" width="6.5" height="24" fill="#6b2160"/>
<rect x="89.2" y="344" width="6.5" height="24" fill="#970e53"/>
<rect x="95.4" y="344" width="6.5" height="24" fill="#3e336d"/>
<rect x="101.6" y="344" width="6.5" height="24" fill="#731d5e"/>
<rect x="107.8" y="344" width="6.5" height="24" fill="#7f185a"/>
<rect x="114.0" y="344" width="6.5" height="24" fill="#004d80"/>
<rect x="120.2" y="344" width="6.5" height="24" fill="#1b4278"/>
<rect x="126.4" y="344" width="6.5" height="24" fill="#592866"/>
<rect x="132.6" y="344" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="138.8" y="344" width="6.5" height="24" fill="#821759"/>
<rect x="145.0" y="344" width="6.5" height="24" fill="#263d75"/>
<rect x="151.2" y="344" width="6.5" height="24" fill="#502c68"/>
<rect x="157.4" y="344" width="6.5" height="24" fill="#711e5e"/>
<rect x="163.6" y="344" width="6.5" height="24" fill="#353770"/>
<rect x="169.8" y="344" width="6.5" height="24" fill="#682261"/>
<rect x="176.0" y="344" width="6.5" height="24" fill="#851558"/>
<rect x="182.2" y="344" width="6.5" height="24" fill="#881457"/>
<rect x="188.4" y="344" width="6.5" height="24" fill="#761c5d"/>
<rect x="194.6" y="344" width="6.5" height="24" fill="#791a5c"/>
<rect x="200.8" y="344" width="6.5" height="24" fill="#532a67"/>
<rect x="207.0" y="344" width="6.5" height="24" fill="#293c74"/>
<rect x="213.2" y="344" width="6.5" height="24" fill="#4d2d69"/>
<rect x="219.4" y="344" width="6.5" height="24" fill="#652362"/>
<rect x="225.6" y="344" width="6.5" height="24" fill="#940f54"/>
<rect x="231.8" y="344" width="6.5" height="24" fill="#911055"/>
<rect x="238.0" y="344" width="6.5" height="24" fill="#0f477c"/>
<rect x="244.2" y="344" width="6.5" height="24" fill="#09497d"/>
<rect x="250.4" y="344" width="6.5" height="24" fill="#1e4177"/>
<rect x="256.6" y="344" width="6.5" height="24" fill="#622463"/>
<rect x="262.8" y="344" width="6.5" height="24" fill="#323871"/>
<rect x="269.0" y="344" width="6.5" height="24" fill="#064b7e"/>
<rect x="275.2" y="344" width="6.5" height="24" fill="#12467b"/>
<rect x="281.4" y="344" width="6.5" height="24" fill="#5c2765"/>
<rect x="287.6" y="344" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="293.8" y="344" width="6.5" height="24" fill="#3b346e"/>
<rect x="300.0" y="344" width="6.5" height="24" fill="#38366f"/>
<rect x="306.2" y="344" width="6.5" height="24" fill="#562966"/>
<rect x="312.4" y="344" width="6.5" height="24" fill="#184379"/>
<rect x="318.6" y="344" width="6.5" height="24" fill="#8b1357"/>
<rect x="324.8" y="344" width="6.5" height="24" fill="#2f3972"/>
<rect x="331.0" y="344" width="6.5" height="24" fill="#472f6b"/>
<rect x="337.2" y="344" width="6.5" height="24" fill="#8e1256"/>
<rect x="343.4" y="344" width="6.5" height="24" fill="#213f76"/>
<rect x="349.6" y="344" width="6.5" height="24" fill="#0c487c"/>
<rect x="355.8" y="344" width="6.5" height="24" fill="#44316c"/>
<rect x="362.0" y="344" width="6.5" height="24" fill="#5f2564"/>
<rect x="368.2" y="344" width="6.5" height="24" fill="#034c7f"/>
<rect x="408" y="348" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="348" width="6.0" height="16" fill="#73aeaa"/>
<text x="554.0" y="360.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >0,04</text>
<text x="42.0" y="392.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >11</text>
<rect x="52.0" y="375" width="6.5" height="24" fill="#41326d"/>
<rect x="58.2" y="375" width="6.5" height="24" fill="#293c74"/>
<rect x="64.4" y="375" width="6.5" height="24" fill="#7c195b"/>
<rect x="70.6" y="375" width="6.5" height="24" fill="#2c3a73"/>
<rect x="76.8" y="375" width="6.5" height="24" fill="#4d2d69"/>
<rect x="83.0" y="375" width="6.5" height="24" fill="#243e75"/>
<rect x="89.2" y="375" width="6.5" height="24" fill="#15447a"/>
<rect x="95.4" y="375" width="6.5" height="24" fill="#6b2160"/>
<rect x="101.6" y="375" width="6.5" height="24" fill="#652362"/>
<rect x="107.8" y="375" width="6.5" height="24" fill="#940f54"/>
<rect x="114.0" y="375" width="6.5" height="24" fill="#911055"/>
<rect x="120.2" y="375" width="6.5" height="24" fill="#0f477c"/>
<rect x="126.4" y="375" width="6.5" height="24" fill="#970e53"/>
<rect x="132.6" y="375" width="6.5" height="24" fill="#09497d"/>
<rect x="138.8" y="375" width="6.5" height="24" fill="#3e336d"/>
<rect x="145.0" y="375" width="6.5" height="24" fill="#731d5e"/>
<rect x="151.2" y="375" width="6.5" height="24" fill="#1e4177"/>
<rect x="157.4" y="375" width="6.5" height="24" fill="#7f185a"/>
<rect x="163.6" y="375" width="6.5" height="24" fill="#622463"/>
<rect x="169.8" y="375" width="6.5" height="24" fill="#323871"/>
<rect x="176.0" y="375" width="6.5" height="24" fill="#064b7e"/>
<rect x="182.2" y="375" width="6.5" height="24" fill="#004d80"/>
<rect x="188.4" y="375" width="6.5" height="24" fill="#1b4278"/>
<rect x="194.6" y="375" width="6.5" height="24" fill="#12467b"/>
<rect x="200.8" y="375" width="6.5" height="24" fill="#5c2765"/>
<rect x="207.0" y="375" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="213.2" y="375" width="6.5" height="24" fill="#3b346e"/>
<rect x="219.4" y="375" width="6.5" height="24" fill="#592866"/>
<rect x="225.6" y="375" width="6.5" height="24" fill="#38366f"/>
<rect x="231.8" y="375" width="6.5" height="24" fill="#562966"/>
<rect x="238.0" y="375" width="6.5" height="24" fill="#184379"/>
<rect x="244.2" y="375" width="6.5" height="24" fill="#8b1357"/>
<rect x="250.4" y="375" width="6.5" height="24" fill="#2f3972"/>
<rect x="256.6" y="375" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="262.8" y="375" width="6.5" height="24" fill="#821759"/>
<rect x="269.0" y="375" width="6.5" height="24" fill="#472f6b"/>
<rect x="275.2" y="375" width="6.5" height="24" fill="#263d75"/>
<rect x="281.4" y="375" width="6.5" height="24" fill="#502c68"/>
<rect x="287.6" y="375" width="6.5" height="24" fill="#711e5e"/>
<rect x="293.8" y="375" width="6.5" height="24" fill="#353770"/>
<rect x="300.0" y="375" width="6.5" height="24" fill="#8e1256"/>
<rect x="306.2" y="375" width="6.5" height="24" fill="#213f76"/>
<rect x="312.4" y="375" width="6.5" height="24" fill="#0c487c"/>
<rect x="318.6" y="375" width="6.5" height="24" fill="#682261"/>
<rect x="324.8" y="375" width="6.5" height="24" fill="#44316c"/>
<rect x="331.0" y="375" width="6.5" height="24" fill="#5f2564"/>
<rect x="337.2" y="375" width="6.5" height="24" fill="#851558"/>
<rect x="343.4" y="375" width="6.5" height="24" fill="#881457"/>
<rect x="349.6" y="375" width="6.5" height="24" fill="#761c5d"/>
<rect x="355.8" y="375" width="6.5" height="24" fill="#791a5c"/>
<rect x="362.0" y="375" width="6.5" height="24" fill="#532a67"/>
<rect x="368.2" y="375" width="6.5" height="24" fill="#034c7f"/>
<rect x="408" y="379" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="379" width="3.0" height="16" fill="#73aeaa"/>
<text x="554.0" y="391.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >0,02</text>
<text x="42.0" y="423.0" text-anchor="end" font-size="13" fill="#334155" font-family="Georgia,'Times New Roman',serif" >12</text>
<rect x="52.0" y="406" width="6.5" height="24" fill="#41326d"/>
<rect x="58.2" y="406" width="6.5" height="24" fill="#592866"/>
<rect x="64.4" y="406" width="6.5" height="24" fill="#293c74"/>
<rect x="70.6" y="406" width="6.5" height="24" fill="#7c195b"/>
<rect x="76.8" y="406" width="6.5" height="24" fill="#38366f"/>
<rect x="83.0" y="406" width="6.5" height="24" fill="#2c3a73"/>
<rect x="89.2" y="406" width="6.5" height="24" fill="#562966"/>
<rect x="95.4" y="406" width="6.5" height="24" fill="#4d2d69"/>
<rect x="101.6" y="406" width="6.5" height="24" fill="#243e75"/>
<rect x="107.8" y="406" width="6.5" height="24" fill="#15447a"/>
<rect x="114.0" y="406" width="6.5" height="24" fill="#6b2160"/>
<rect x="120.2" y="406" width="6.5" height="24" fill="#652362"/>
<rect x="126.4" y="406" width="6.5" height="24" fill="#940f54"/>
<rect x="132.6" y="406" width="6.5" height="24" fill="#184379"/>
<rect x="138.8" y="406" width="6.5" height="24" fill="#911055"/>
<rect x="145.0" y="406" width="6.5" height="24" fill="#8b1357"/>
<rect x="151.2" y="406" width="6.5" height="24" fill="#0f477c"/>
<rect x="157.4" y="406" width="6.5" height="24" fill="#970e53"/>
<rect x="163.6" y="406" width="6.5" height="24" fill="#09497d"/>
<rect x="169.8" y="406" width="6.5" height="24" fill="#2f3972"/>
<rect x="176.0" y="406" width="6.5" height="24" fill="#3e336d"/>
<rect x="182.2" y="406" width="6.5" height="24" fill="#4a2e6a"/>
<rect x="188.4" y="406" width="6.5" height="24" fill="#731d5e"/>
<rect x="194.6" y="406" width="6.5" height="24" fill="#1e4177"/>
<rect x="200.8" y="406" width="6.5" height="24" fill="#821759"/>
<rect x="207.0" y="406" width="6.5" height="24" fill="#472f6b"/>
<rect x="213.2" y="406" width="6.5" height="24" fill="#263d75"/>
<rect x="219.4" y="406" width="6.5" height="24" fill="#502c68"/>
<rect x="225.6" y="406" width="6.5" height="24" fill="#711e5e"/>
<rect x="231.8" y="406" width="6.5" height="24" fill="#353770"/>
<rect x="238.0" y="406" width="6.5" height="24" fill="#8e1256"/>
<rect x="244.2" y="406" width="6.5" height="24" fill="#7f185a"/>
<rect x="250.4" y="406" width="6.5" height="24" fill="#213f76"/>
<rect x="256.6" y="406" width="6.5" height="24" fill="#622463"/>
<rect x="262.8" y="406" width="6.5" height="24" fill="#0c487c"/>
<rect x="269.0" y="406" width="6.5" height="24" fill="#323871"/>
<rect x="275.2" y="406" width="6.5" height="24" fill="#682261"/>
<rect x="281.4" y="406" width="6.5" height="24" fill="#44316c"/>
<rect x="287.6" y="406" width="6.5" height="24" fill="#5f2564"/>
<rect x="293.8" y="406" width="6.5" height="24" fill="#851558"/>
<rect x="300.0" y="406" width="6.5" height="24" fill="#881457"/>
<rect x="306.2" y="406" width="6.5" height="24" fill="#761c5d"/>
<rect x="312.4" y="406" width="6.5" height="24" fill="#064b7e"/>
<rect x="318.6" y="406" width="6.5" height="24" fill="#004d80"/>
<rect x="324.8" y="406" width="6.5" height="24" fill="#1b4278"/>
<rect x="331.0" y="406" width="6.5" height="24" fill="#12467b"/>
<rect x="337.2" y="406" width="6.5" height="24" fill="#791a5c"/>
<rect x="343.4" y="406" width="6.5" height="24" fill="#5c2765"/>
<rect x="349.6" y="406" width="6.5" height="24" fill="#532a67"/>
<rect x="355.8" y="406" width="6.5" height="24" fill="#6e1f5f"/>
<rect x="362.0" y="406" width="6.5" height="24" fill="#034c7f"/>
<rect x="368.2" y="406" width="6.5" height="24" fill="#3b346e"/>
<rect x="408" y="410" width="140" height="16" fill="#f1f5f9"/>
<rect x="408" y="410" width="1.5" height="16" fill="#73aeaa"/>
<text x="554.0" y="422.0" text-anchor="start" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >0,01</text>
<text x="22.0" y="220.0" text-anchor="middle" font-size="12.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" transform="rotate(-90 22 220)">battements</text>
</svg>
</div>
<p class="legende">Un jeu de 52 cartes, colorées selon leur position de départ, après 0 à 12 battements. À droite, la distance exacte au mélange parfait (la plus grande erreur possible sur la probabilité d'un événement). Elle reste collée à $1$ pendant cinq battements, puis s'effondre en trois ou quatre coups.</p>
<p>Ce décrochage brutal porte un nom, le <b>phénomène de seuil</b> (<em>cutoff</em>)&nbsp;: rien ne se passe, puis tout se passe d'un coup. D'où le célèbre « sept battements suffisent », à nuancer&nbsp;: après sept battements, la distance vaut encore $0{,}33$. Peter Doyle a inventé une réussite qu'on gagne avec probabilité $\frac12$ avec un jeu parfaitement mélangé, mais avec probabilité $0{,}80$ après sept battements d'un jeu initialement trié. Pour descendre à 1&nbsp;% d'erreur, comparable à l'avantage d'un casino, il faut plutôt onze ou douze battements.</p>
</div>

## Le jeu de Penney

Deux joueurs choisissent chacun une séquence de trois lancers de pièce, par exemple FFP (face, face, pile) et PFF. On lance la pièce jusqu'à ce que l'une des deux séquences apparaisse&nbsp;: son propriétaire gagne. Toutes les séquences de trois lancers sont équiprobables, alors le jeu semble équitable. Il ne l'est pas du tout.

{{< youtube-plus id="mIN9AWYKtjc" ratio="16x9" width="800px" rounded=true shadow=true >}}

Le tableau complet des probabilités de victoire est saisissant&nbsp;:

<div class="svg-container">
<svg viewBox="0 0 600 528" role="img" aria-label="Tableau des probabilités exactes que la séquence du joueur 2 (en ligne) apparaisse avant celle du joueur 1 (en colonne). Les cases encadrées sont la meilleure réponse à chaque choix du joueur 1 : elle gagne toujours au moins deux fois sur trois." style="width:100%;max-width:600px;height:auto;">
<text x="338.0" y="22.0" text-anchor="middle" font-size="14" fill="#334155" font-family="Georgia,'Times New Roman',serif" >choix du joueur 1</text>
<text x="32.0" y="278.0" text-anchor="middle" font-size="14" fill="#334155" font-family="Georgia,'Times New Roman',serif" transform="rotate(-90 32 278)">choix du joueur 2</text>
<text x="156.0" y="60" font-size="13" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan></text>
<text x="208.0" y="60" font-size="13" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan></text>
<text x="260.0" y="60" font-size="13" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan></text>
<text x="312.0" y="60" font-size="13" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan></text>
<text x="364.0" y="60" font-size="13" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan></text>
<text x="416.0" y="60" font-size="13" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan></text>
<text x="468.0" y="60" font-size="13" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan></text>
<text x="520.0" y="60" font-size="13" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan></text>
<text x="120" y="101.0" font-size="13" text-anchor="end" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan></text>
<rect x="130" y="70" width="52" height="52" fill="#f1f5f9" stroke="#fff" stroke-width="2"/>
<rect x="182" y="70" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="208.0" y="101.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="234" y="70" width="52" height="52" fill="#c3d5e1" stroke="#fff" stroke-width="2"/>
<text x="260.0" y="101.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,40</text>
<rect x="286" y="70" width="52" height="52" fill="#c3d5e1" stroke="#fff" stroke-width="2"/>
<text x="312.0" y="101.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,40</text>
<rect x="338" y="70" width="52" height="52" fill="#5689ab" stroke="#fff" stroke-width="2"/>
<text x="364.0" y="101.0" font-size="13.5" fill="#fff" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,12</text>
<rect x="390" y="70" width="52" height="52" fill="#cadae4" stroke="#fff" stroke-width="2"/>
<text x="416.0" y="101.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,42</text>
<rect x="442" y="70" width="52" height="52" fill="#9cbacd" stroke="#fff" stroke-width="2"/>
<text x="468.0" y="101.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,30</text>
<rect x="494" y="70" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="520.0" y="101.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<text x="120" y="153.0" font-size="13" text-anchor="end" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan></text>
<rect x="130" y="122" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="156.0" y="153.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="182" y="122" width="52" height="52" fill="#f1f5f9" stroke="#fff" stroke-width="2"/>
<rect x="234" y="122" width="52" height="52" fill="#dcadc5" stroke="#fff" stroke-width="2"/>
<text x="260.0" y="153.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,67</text>
<rect x="286" y="122" width="52" height="52" fill="#dcadc5" stroke="#fff" stroke-width="2"/>
<text x="312.0" y="153.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,67</text>
<rect x="338" y="122" width="52" height="52" fill="#88acc4" stroke="#fff" stroke-width="2"/>
<text x="364.0" y="153.0" font-size="13.5" fill="#fff" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,25</text>
<rect x="390" y="122" width="52" height="52" fill="#e3bdd0" stroke="#fff" stroke-width="2"/>
<text x="416.0" y="153.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,62</text>
<rect x="442" y="122" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="468.0" y="153.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="494" y="122" width="52" height="52" fill="#d6a1bc" stroke="#fff" stroke-width="2"/>
<text x="520.0" y="153.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,70</text>
<text x="120" y="205.0" font-size="13" text-anchor="end" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan></text>
<rect x="130" y="174" width="52" height="52" fill="#e7c6d7" stroke="#fff" stroke-width="2"/>
<text x="156.0" y="205.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,60</text>
<rect x="182" y="174" width="52" height="52" fill="#a9c3d4" stroke="#fff" stroke-width="2"/>
<text x="208.0" y="205.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,33</text>
<rect x="234" y="174" width="52" height="52" fill="#f1f5f9" stroke="#fff" stroke-width="2"/>
<rect x="286" y="174" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="312.0" y="205.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="338" y="174" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="364.0" y="205.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="390" y="174" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="416.0" y="205.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="442" y="174" width="52" height="52" fill="#b9cedc" stroke="#fff" stroke-width="2"/>
<text x="468.0" y="205.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,38</text>
<rect x="494" y="174" width="52" height="52" fill="#e9cddb" stroke="#fff" stroke-width="2"/>
<text x="520.0" y="205.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,58</text>
<text x="120" y="257.0" font-size="13" text-anchor="end" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan></text>
<rect x="130" y="226" width="52" height="52" fill="#e7c6d7" stroke="#fff" stroke-width="2"/>
<text x="156.0" y="257.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,60</text>
<rect x="182" y="226" width="52" height="52" fill="#a9c3d4" stroke="#fff" stroke-width="2"/>
<text x="208.0" y="257.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,33</text>
<rect x="234" y="226" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="260.0" y="257.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="286" y="226" width="52" height="52" fill="#f1f5f9" stroke="#fff" stroke-width="2"/>
<rect x="338" y="226" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="364.0" y="257.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="390" y="226" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="416.0" y="257.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="442" y="226" width="52" height="52" fill="#ce8eaf" stroke="#fff" stroke-width="2"/>
<text x="468.0" y="257.0" font-size="13.5" fill="#fff" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,75</text>
<rect x="494" y="226" width="52" height="52" fill="#ba608d" stroke="#fff" stroke-width="2"/>
<text x="520.0" y="257.0" font-size="13.5" fill="#fff" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,88</text>
<text x="120" y="309.0" font-size="13" text-anchor="end" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan></text>
<rect x="130" y="278" width="52" height="52" fill="#ba608d" stroke="#fff" stroke-width="2"/>
<text x="156.0" y="309.0" font-size="13.5" fill="#fff" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,88</text>
<rect x="182" y="278" width="52" height="52" fill="#ce8eaf" stroke="#fff" stroke-width="2"/>
<text x="208.0" y="309.0" font-size="13.5" fill="#fff" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,75</text>
<rect x="234" y="278" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="260.0" y="309.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="286" y="278" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="312.0" y="309.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="338" y="278" width="52" height="52" fill="#f1f5f9" stroke="#fff" stroke-width="2"/>
<rect x="390" y="278" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="416.0" y="309.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="442" y="278" width="52" height="52" fill="#a9c3d4" stroke="#fff" stroke-width="2"/>
<text x="468.0" y="309.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,33</text>
<rect x="494" y="278" width="52" height="52" fill="#e7c6d7" stroke="#fff" stroke-width="2"/>
<text x="520.0" y="309.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,60</text>
<text x="120" y="361.0" font-size="13" text-anchor="end" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan></text>
<rect x="130" y="330" width="52" height="52" fill="#e9cddb" stroke="#fff" stroke-width="2"/>
<text x="156.0" y="361.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,58</text>
<rect x="182" y="330" width="52" height="52" fill="#b9cedc" stroke="#fff" stroke-width="2"/>
<text x="208.0" y="361.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,38</text>
<rect x="234" y="330" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="260.0" y="361.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="286" y="330" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="312.0" y="361.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="338" y="330" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="364.0" y="361.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="390" y="330" width="52" height="52" fill="#f1f5f9" stroke="#fff" stroke-width="2"/>
<rect x="442" y="330" width="52" height="52" fill="#a9c3d4" stroke="#fff" stroke-width="2"/>
<text x="468.0" y="361.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,33</text>
<rect x="494" y="330" width="52" height="52" fill="#e7c6d7" stroke="#fff" stroke-width="2"/>
<text x="520.0" y="361.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,60</text>
<text x="120" y="413.0" font-size="13" text-anchor="end" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan></text>
<rect x="130" y="382" width="52" height="52" fill="#d6a1bc" stroke="#fff" stroke-width="2"/>
<text x="156.0" y="413.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,70</text>
<rect x="182" y="382" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="208.0" y="413.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="234" y="382" width="52" height="52" fill="#e3bdd0" stroke="#fff" stroke-width="2"/>
<text x="260.0" y="413.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,62</text>
<rect x="286" y="382" width="52" height="52" fill="#88acc4" stroke="#fff" stroke-width="2"/>
<text x="312.0" y="413.0" font-size="13.5" fill="#fff" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,25</text>
<rect x="338" y="382" width="52" height="52" fill="#dcadc5" stroke="#fff" stroke-width="2"/>
<text x="364.0" y="413.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,67</text>
<rect x="390" y="382" width="52" height="52" fill="#dcadc5" stroke="#fff" stroke-width="2"/>
<text x="416.0" y="413.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,67</text>
<rect x="442" y="382" width="52" height="52" fill="#f1f5f9" stroke="#fff" stroke-width="2"/>
<rect x="494" y="382" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="520.0" y="413.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<text x="120" y="465.0" font-size="13" text-anchor="end" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan></text>
<rect x="130" y="434" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="156.0" y="465.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="182" y="434" width="52" height="52" fill="#9cbacd" stroke="#fff" stroke-width="2"/>
<text x="208.0" y="465.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,30</text>
<rect x="234" y="434" width="52" height="52" fill="#cadae4" stroke="#fff" stroke-width="2"/>
<text x="260.0" y="465.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,42</text>
<rect x="286" y="434" width="52" height="52" fill="#5689ab" stroke="#fff" stroke-width="2"/>
<text x="312.0" y="465.0" font-size="13.5" fill="#fff" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,12</text>
<rect x="338" y="434" width="52" height="52" fill="#c3d5e1" stroke="#fff" stroke-width="2"/>
<text x="364.0" y="465.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,40</text>
<rect x="390" y="434" width="52" height="52" fill="#c3d5e1" stroke="#fff" stroke-width="2"/>
<text x="416.0" y="465.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,40</text>
<rect x="442" y="434" width="52" height="52" fill="#f8fafc" stroke="#fff" stroke-width="2"/>
<text x="468.0" y="465.0" font-size="13.5" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif">0,50</text>
<rect x="494" y="434" width="52" height="52" fill="#f1f5f9" stroke="#fff" stroke-width="2"/>
<rect x="132" y="280" width="48" height="48" fill="none" stroke="#334155" stroke-width="2.4" rx="3"/>
<rect x="184" y="280" width="48" height="48" fill="none" stroke="#334155" stroke-width="2.4" rx="3"/>
<rect x="236" y="124" width="48" height="48" fill="none" stroke="#334155" stroke-width="2.4" rx="3"/>
<rect x="288" y="124" width="48" height="48" fill="none" stroke="#334155" stroke-width="2.4" rx="3"/>
<rect x="340" y="384" width="48" height="48" fill="none" stroke="#334155" stroke-width="2.4" rx="3"/>
<rect x="392" y="384" width="48" height="48" fill="none" stroke="#334155" stroke-width="2.4" rx="3"/>
<rect x="444" y="228" width="48" height="48" fill="none" stroke="#334155" stroke-width="2.4" rx="3"/>
<rect x="496" y="228" width="48" height="48" fill="none" stroke="#334155" stroke-width="2.4" rx="3"/>
<text x="338.0" y="510.0" text-anchor="middle" font-size="12.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >rouge : le joueur 2 est favori ; bleu : le joueur 1 est favori</text>
</svg>
</div>
<p class="legende">Probabilité que la séquence du joueur 2 (en ligne) sorte avant celle du joueur 1 (en colonne), calculée exactement. Les cases encadrées sont la meilleure réponse du joueur 2&nbsp;: quelle que soit la séquence adverse, il existe une réponse qui gagne au moins deux fois sur trois.</p>

Il n'y a donc pas de meilleure séquence&nbsp;: **celui qui choisit en second gagne**. Les meilleures réponses forment même un cycle, comme à pierre-feuille-ciseaux&nbsp;: FFP est battue par PFF, elle-même battue par PPF, battue par FPP, qui est battue par… FFP.

<div class="svg-container">
<svg viewBox="0 0 600 270" role="img" aria-label="Graphe des meilleures réponses : une flèche va de la séquence choisie par le joueur 1 vers celle que le joueur 2 doit lui opposer, avec la probabilité de victoire. Les quatre séquences du centre forment un cycle, comme pierre-feuille-ciseaux. Sous chaque séquence, le nombre moyen de lancers pour la voir apparaître." style="width:100%;max-width:600px;height:auto;">
<defs><marker id="pca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs>
<line x1="109.0" y1="80.0" x2="185.0" y2="80.0" stroke="#970E53" stroke-width="3.2" marker-end="url(#pca)"/>
<text x="147.0" y="71.0" text-anchor="middle" font-size="13" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >2/3</text>
<line x1="259.0" y1="80.0" x2="335.0" y2="80.0" stroke="#970E53" stroke-width="3.2" marker-end="url(#pca)"/>
<text x="297.0" y="71.0" text-anchor="middle" font-size="13" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >3/4</text>
<line x1="491.0" y1="80.0" x2="415.0" y2="80.0" stroke="#970E53" stroke-width="3.2" marker-end="url(#pca)"/>
<text x="453.0" y="71.0" text-anchor="middle" font-size="13" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >7/8</text>
<line x1="375.0" y1="110.0" x2="375.0" y2="164.0" stroke="#970E53" stroke-width="3.2" marker-end="url(#pca)"/>
<text x="355.0" y="142.0" text-anchor="middle" font-size="13" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >2/3</text>
<line x1="341.0" y1="200.0" x2="265.0" y2="200.0" stroke="#970E53" stroke-width="3.2" marker-end="url(#pca)"/>
<text x="303.0" y="191.0" text-anchor="middle" font-size="13" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >3/4</text>
<line x1="491.0" y1="200.0" x2="415.0" y2="200.0" stroke="#970E53" stroke-width="3.2" marker-end="url(#pca)"/>
<text x="453.0" y="191.0" text-anchor="middle" font-size="13" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >2/3</text>
<line x1="109.0" y1="200.0" x2="185.0" y2="200.0" stroke="#970E53" stroke-width="3.2" marker-end="url(#pca)"/>
<text x="147.0" y="191.0" text-anchor="middle" font-size="13" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >7/8</text>
<line x1="225.0" y1="170.0" x2="225.0" y2="116.0" stroke="#970E53" stroke-width="3.2" marker-end="url(#pca)"/>
<text x="205.0" y="148.0" text-anchor="middle" font-size="13" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >2/3</text>
<rect x="41" y="58" width="68" height="44" rx="10" fill="#ebf1f5" stroke="#004D80" stroke-width="1.6"/>
<text x="75" y="86" font-size="16" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan></text>
<text x="75.0" y="48.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >10 lancers</text>
<rect x="191" y="58" width="68" height="44" rx="10" fill="#ebf1f5" stroke="#004D80" stroke-width="1.6"/>
<text x="225" y="86" font-size="16" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan></text>
<text x="225.0" y="48.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >8 lancers</text>
<rect x="341" y="58" width="68" height="44" rx="10" fill="#ebf1f5" stroke="#004D80" stroke-width="1.6"/>
<text x="375" y="86" font-size="16" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan></text>
<text x="375.0" y="48.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >8 lancers</text>
<rect x="491" y="58" width="68" height="44" rx="10" fill="#ebf1f5" stroke="#004D80" stroke-width="1.6"/>
<text x="525" y="86" font-size="16" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan><tspan fill="#004D80">F</tspan></text>
<text x="525.0" y="48.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >14 lancers</text>
<rect x="41" y="178" width="68" height="44" rx="10" fill="#ebf1f5" stroke="#004D80" stroke-width="1.6"/>
<text x="75" y="206" font-size="16" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan></text>
<text x="75.0" y="240.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >14 lancers</text>
<rect x="191" y="178" width="68" height="44" rx="10" fill="#ebf1f5" stroke="#004D80" stroke-width="1.6"/>
<text x="225" y="206" font-size="16" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan></text>
<text x="225.0" y="240.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >8 lancers</text>
<rect x="341" y="178" width="68" height="44" rx="10" fill="#ebf1f5" stroke="#004D80" stroke-width="1.6"/>
<text x="375" y="206" font-size="16" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan></text>
<text x="375.0" y="240.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >8 lancers</text>
<rect x="491" y="178" width="68" height="44" rx="10" fill="#ebf1f5" stroke="#004D80" stroke-width="1.6"/>
<text x="525" y="206" font-size="16" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="bold"><tspan fill="#970E53">P</tspan><tspan fill="#004D80">F</tspan><tspan fill="#970E53">P</tspan></text>
<text x="525.0" y="240.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >10 lancers</text>
</svg>
</div>
<p class="legende">Les meilleures réponses, avec leur probabilité de victoire. La recette, due à John Conway&nbsp;: prendre le contraire du deuxième lancer adverse, puis y accoler les deux premiers lancers adverses (contre FFP&nbsp;: P suivi de FF, soit PFF). Sous chaque séquence, le nombre moyen de lancers nécessaires pour la voir sortir.</p>

Essayez de battre l'ordinateur, qui applique la recette de Conway&nbsp;:

<div class="svg-container">
<svg id="pj-svg" viewBox="0 0 600 170" role="img" aria-label="Jeu de Penney contre l'ordinateur : vous choisissez une séquence, l'ordinateur répond, puis les lancers défilent jusqu'à ce que l'une des deux séquences apparaisse." style="width:100%;max-width:600px;height:auto;">
<text id="pj-vs" x="300" y="26" font-size="16" text-anchor="middle" font-family="Georgia,'Times New Roman',serif"></text>
<g id="pj-coins"></g>
<text id="pj-res" x="300" y="112" font-size="14" fill="#334155" text-anchor="middle" font-family="Georgia,'Times New Roman',serif"></text>
<rect x="80" y="128" width="440" height="16" rx="8" fill="#e5c3d4"/>
<rect id="pj-bar" x="80" y="128" width="0" height="16" rx="8" fill="#004D80"/>
<text id="pj-s1" x="80" y="162" font-size="13" fill="#004D80" text-anchor="start" font-family="Georgia,'Times New Roman',serif">vous : 0</text>
<text id="pj-s2" x="520" y="162" font-size="13" fill="#970E53" text-anchor="end" font-family="Georgia,'Times New Roman',serif">ordinateur : 0</text>
</svg>
<div class="fig-commandes"><div id="pj-choix" class="pj-choix">Votre séquence : </div><button type="button" id="pj-go">▶ Jouer une partie</button> <button type="button" id="pj-many">Jouer 100 parties d'un coup</button></div>
</div>
<p class="legende">Choisissez votre séquence, puis lancez des parties. L'ordinateur répond toujours avec la recette de Conway&nbsp;; sur 100 parties, la barre ne ment pas.</p>

### Une course entre deux chaînes de Markov

Pour comprendre, suivons la partie comme un jeton sur un graphe. L'état est la fin de la suite des lancers qui peut encore servir à l'un des joueurs. Voici la course FFP contre PFF&nbsp;:

<div class="svg-container">
<svg viewBox="0 0 600 318" role="img" aria-label="La course entre FFP et PFF comme chaîne de Markov. Chaque flèche a une probabilité 1/2. Dès que P sort, le jeton ne peut plus jamais atteindre FFP : la seule chance de FFP est de commencer par deux F, soit une chance sur quatre." style="width:100%;max-width:600px;height:auto;">
<defs><marker id="pka" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#94a3b8"/></marker></defs>
<defs><marker id="pkm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs>
<rect x="148" y="166" width="246" height="112" rx="14" fill="#f9f1f5" stroke="#970E53" stroke-width="1.2" stroke-dasharray="5 4"/>
<path d="M93.5,138.8 Q135.0,119.0 171.1,101.8" fill="none" stroke="#94a3b8" stroke-width="1.7" marker-end="url(#pka)"/>
<text x="128.9" y="114.2" text-anchor="middle" font-size="13.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >F</text>
<path d="M93.5,161.2 Q135.0,181.0 171.1,198.2" fill="none" stroke="#94a3b8" stroke-width="1.7" marker-end="url(#pka)"/>
<text x="128.9" y="194.8" text-anchor="middle" font-size="13.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >P</text>
<path d="M226.0,88.0 Q270.0,88.0 308.0,88.0" fill="none" stroke="#94a3b8" stroke-width="1.7" marker-end="url(#pka)"/>
<text x="268.5" y="81.5" text-anchor="middle" font-size="13.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >F</text>
<path d="M366.0,88.0 Q415.0,88.0 458.0,88.0" fill="none" stroke="#94a3b8" stroke-width="1.7" marker-end="url(#pka)"/>
<text x="413.5" y="81.5" text-anchor="middle" font-size="13.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >P</text>
<path d="M200.0,114.0 Q200.0,150.0 200.0,180.0" fill="none" stroke="#94a3b8" stroke-width="1.7" marker-end="url(#pka)"/>
<text x="211.0" y="153.0" text-anchor="middle" font-size="13.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >P</text>
<path d="M225.1,205.2 Q270.0,193.0 309.1,203.6" fill="none" stroke="#94a3b8" stroke-width="1.7" marker-end="url(#pka)"/>
<text x="268.6" y="193.2" text-anchor="middle" font-size="13.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >F</text>
<path d="M314.9,218.8 Q270.0,231.0 230.9,220.4" fill="none" stroke="#94a3b8" stroke-width="1.7" marker-end="url(#pka)"/>
<text x="271.4" y="240.8" text-anchor="middle" font-size="13.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >P</text>
<path d="M366.0,212.0 Q415.0,212.0 458.0,212.0" fill="none" stroke="#970E53" stroke-width="1.7" marker-end="url(#pkm)"/>
<text x="413.5" y="205.5" text-anchor="middle" font-size="13.5" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >F</text>
<path d="M187,232 C160,278 240,278 213,232" fill="none" stroke="#94a3b8" stroke-width="1.7" marker-end="url(#pka)"/>
<text x="200.0" y="253.5" text-anchor="middle" font-size="13.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >P</text>
<path d="M327,68 C300,22 380,22 353,68" fill="none" stroke="#94a3b8" stroke-width="1.7" marker-end="url(#pka)"/>
<text x="340.0" y="55.5" text-anchor="middle" font-size="13.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >F</text>
<rect x="35.0" y="130" width="70" height="40" rx="9" fill="#e6edf2" stroke="#004D80" stroke-width="1.6"/>
<text x="70.0" y="155.0" text-anchor="middle" font-size="14" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >départ</text>
<rect x="172.0" y="68" width="56" height="40" rx="9" fill="#e6edf2" stroke="#004D80" stroke-width="1.6"/>
<text x="200.0" y="93.0" text-anchor="middle" font-size="14" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >F</text>
<rect x="312.0" y="68" width="56" height="40" rx="9" fill="#e6edf2" stroke="#004D80" stroke-width="1.6"/>
<text x="340.0" y="93.0" text-anchor="middle" font-size="14" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >FF</text>
<rect x="462.0" y="68" width="56" height="40" rx="9" fill="#bfdad8" stroke="#006C65" stroke-width="1.6"/>
<text x="490.0" y="93.0" text-anchor="middle" font-size="14" fill="#006C65" font-family="Georgia,'Times New Roman',serif" >FFP</text>
<rect x="172.0" y="192" width="56" height="40" rx="9" fill="#e6edf2" stroke="#004D80" stroke-width="1.6"/>
<text x="200.0" y="217.0" text-anchor="middle" font-size="14" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >P</text>
<rect x="312.0" y="192" width="56" height="40" rx="9" fill="#e6edf2" stroke="#004D80" stroke-width="1.6"/>
<text x="340.0" y="217.0" text-anchor="middle" font-size="14" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >PF</text>
<rect x="462.0" y="192" width="56" height="40" rx="9" fill="#e5c3d4" stroke="#970E53" stroke-width="1.6"/>
<text x="490.0" y="217.0" text-anchor="middle" font-size="14" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >PFF</text>
<text x="394.0" y="300.0" text-anchor="end" font-size="12.5" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >le piège : une fois P sorti, FFP ne peut plus gagner</text>
</svg>
</div>
<p class="legende">Chaque flèche a une probabilité $\frac12$. Les états FFP et PFF sont <b>absorbants</b>&nbsp;: une fois atteints, la partie est finie.</p>

Le dessin dit tout. Dès qu'un P sort, le jeton entre dans la zone rose, et il n'en ressortira que par PFF&nbsp;: tout F qui suit un P prépare PFF, et FF ne peut plus apparaître sans être précédé d'un P. La seule chance de FFP est donc que les deux premiers lancers soient FF, soit une chance sur quatre. PFF gagne trois fois sur quatre. Le secret de la réponse de Conway est là&nbsp;: **se placer juste devant la séquence adverse**, pour qu'elle serve de tremplin.

### Le paradoxe des temps d'attente

On pourrait croire qu'une séquence gagne parce qu'elle sort plus vite en moyenne. Il n'en est rien. Il faut en moyenne 14 lancers pour voir FFF et seulement 8 pour FFP&nbsp;; pourtant, face à face, elles ont exactement une chance sur deux chacune (dès que FF sort, le lancer suivant tranche). Inversement, FFP et PFF demandent toutes deux 8 lancers en moyenne, mais PFF gagne trois fois sur quatre. Le temps d'attente moyen ne dit rien de l'issue d'une course&nbsp;: c'est la façon dont les deux séquences se recouvrent qui décide.

D'où viennent ces nombres&nbsp;? Une séquence qui « se recouvre » elle-même est lente à venir&nbsp;: un échec à la dernière lettre de FFF ne laisse aucun acquis, alors qu'un échec de FFP (on tire F au lieu de P) laisse FF, prêt à servir.

<details class="encadre">
<summary class="encadre-titre">calculer le temps d'attente avec un casino (l'argument des parieurs)</summary>

Voici un argument d'une élégance rare, présenté dans le livre de Levin et Peres. Installons un casino équitable où l'on parie sur chaque lancer&nbsp;: une mise de $k$ euros sur le bon côté rapporte $2k$, sinon elle est perdue.

Avant chaque lancer, un nouveau parieur arrive avec 1&nbsp;euro et suit la séquence attendue, disons FPF&nbsp;: il mise tout sur F&nbsp;; s'il gagne, il remise ses 2&nbsp;euros sur P&nbsp;; s'il gagne encore, il remise ses 4&nbsp;euros sur F. Au premier échec, il repart les poches vides.

Arrêtons tout quand FPF sort, au lancer $\tau$. À ce moment, $\tau$ parieurs ont misé chacun 1&nbsp;euro. Qui repart avec de l'argent&nbsp;? Celui arrivé trois lancers plus tôt, qui a vu sortir FPF en entier&nbsp;: il emporte $8$&nbsp;euros. Celui arrivé au dernier lancer a misé sur F et gagné&nbsp;: $2$&nbsp;euros. Celui de l'avant-dernier lancer avait misé sur F et vu sortir P&nbsp;: rien. Les gains totaux valent donc $8+2=10$, quoi qu'il arrive.

Le casino étant équitable, les joueurs ne peuvent rien gagner en moyenne&nbsp;: $\mathbb{E}(\text{gains}-\text{mises})=0$, soit $10-\mathbb{E}(\tau)=0$. D'où $\mathbb{E}(\tau)=10$.

En général, le temps d'attente moyen d'une séquence est la somme des $2^k$ pour toutes les longueurs $k$ telles que les $k$ dernières lettres de la séquence coïncident avec ses $k$ premières&nbsp;: $8$ pour FFP (aucun recouvrement), $8+2=10$ pour FPF, $8+4+2=14$ pour FFF. Avec deux familles de parieurs, une par joueur, le même argument donne la formule de Conway pour les probabilités de victoire.
</details>

<details class="encadre">
<summary class="encadre-titre">la méthode générale&nbsp;: la matrice fondamentale d'une chaîne absorbante</summary>

Rangeons d'abord les états <b>transitoires</b> (départ, F, P, FF…), puis les états <b>absorbants</b> (les deux séquences gagnantes). La matrice de transition prend la forme par blocs

<p style="text-align:center;">$P=\begin{pmatrix}Q & R\\ 0 & I\end{pmatrix},$</p>

où $Q$ contient les transitions entre états transitoires et $R$ celles qui mènent à un état absorbant. Par récurrence,

<p style="text-align:center;">$P^n=\begin{pmatrix}Q^n & (I+Q+\dots+Q^{n-1})R\\ 0 & I\end{pmatrix}.$</p>

Comme le jeton finit forcément absorbé, $Q^n\to0$. La série $I+Q+Q^2+\dots$ converge alors vers la <b>matrice fondamentale</b>&nbsp;:

<p style="text-align:center;">$N=(I-Q)^{-1}.$</p>

Son coefficient $N\_{ij}$ est le nombre moyen de passages par l'état $j$ en partant de $i$ (chaque terme $(Q^n)\_{ij}$ est la probabilité d'y être au temps $n$). On en tire tout&nbsp;:
<ul>
<li>la somme de la ligne $i$ de $N$ est la durée moyenne de la partie en partant de $i$&nbsp;;</li>
<li>la matrice $B=NR$ donne les probabilités d'absorption&nbsp;: $ B_{ i k } $ est la probabilité de finir dans l'état gagnant $k$ en partant de $i$.</li>
</ul>
C'est ainsi qu'est calculé exactement le tableau des 56 duels ci-dessus&nbsp;: une petite matrice à inverser par duel.

</details>

## Revenir chez soi

Lâchons maintenant un marcheur sur un réseau infini&nbsp;: à chaque pas, il choisit au hasard l'une des directions possibles (gauche ou droite sur une droite, quatre directions dans le plan, six dans l'espace). C'est une chaîne de Markov, avec une infinité d'états. Question simple&nbsp;: **reviendra-t-il un jour à son point de départ&nbsp;?**

<div class="svg-container">
<svg viewBox="0 0 600 320" role="img" aria-label="Proportion de marches aléatoires déjà revenues à leur point de départ en fonction du nombre de pas (échelle logarithmique). En dimension 1 et 2, la courbe tend vers 1 : le retour est certain. En dimension 3, elle plafonne vers 34 % : deux fois sur trois, le marcheur se perd pour toujours." style="width:100%;max-width:600px;height:auto;">
<defs><marker id="pox" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9" fill="none" stroke="#94a3b8" stroke-width="1.6"/></marker></defs>
<line x1="60.0" y1="264.0" x2="530.0" y2="264.0" stroke="#cbd5e1" stroke-width="1" />
<text x="52.0" y="268.0" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >0 %</text>
<line x1="60.0" y1="204.0" x2="530.0" y2="204.0" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/>
<text x="52.0" y="208.0" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >25 %</text>
<line x1="60.0" y1="144.0" x2="530.0" y2="144.0" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/>
<text x="52.0" y="148.0" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >50 %</text>
<line x1="60.0" y1="84.0" x2="530.0" y2="84.0" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/>
<text x="52.0" y="88.0" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >75 %</text>
<line x1="60.0" y1="24.0" x2="530.0" y2="24.0" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/>
<text x="52.0" y="28.0" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >100 %</text>
<text x="60.0" y="282.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >1</text>
<text x="169.3" y="282.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >10</text>
<text x="278.6" y="282.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >100</text>
<text x="387.8" y="282.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >1 000</text>
<text x="497.1" y="282.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >10 000</text>
<text x="530.0" y="300.0" text-anchor="end" font-size="12.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >nombre de pas (échelle logarithmique)</text>
<line x1="60.0" y1="182.3" x2="530.0" y2="182.3" stroke="#006C65" stroke-width="1.2" stroke-dasharray="6 4"/>
<text x="534.0" y="186.3" text-anchor="start" font-size="12" fill="#006C65" font-family="Georgia,'Times New Roman',serif" >34 %</text>
<polyline points="60.0,264.0 92.9,143.1 112.1,143.1 125.8,113.7 136.4,113.7 145.0,98.0 152.3,98.0 158.7,89.3 164.3,89.3 169.3,82.6 173.8,82.6 177.9,77.8 181.7,77.8 185.2,74.5 188.5,74.5 191.6,71.6 194.5,71.6 197.2,69.0 199.7,69.0 202.2,67.0 204.5,67.0 206.7,65.0 208.8,65.0 210.8,63.4 212.8,63.4 214.6,61.7 216.4,61.7 218.1,60.2 219.8,60.2 221.4,58.9 223.0,58.9 224.5,57.8 227.4,56.9 228.7,56.9 230.1,56.0 232.6,54.9 233.9,54.9 236.2,54.3 237.4,53.6 239.6,52.9 241.7,52.4 243.7,51.7 244.7,51.7 246.6,51.2 248.4,50.7 250.2,50.0 252.7,49.1 254.3,48.7 255.9,48.3 258.1,48.0 259.5,47.7 261.6,47.2 263.0,47.0 264.9,46.7 266.8,46.1 268.6,45.9 270.3,45.4 272.5,44.8 274.1,44.6 276.1,44.2 277.6,43.8 279.5,43.4 281.3,43.0 283.1,42.7 285.2,42.3 286.8,42.0 288.8,41.5 290.6,41.3 292.4,40.8 294.2,40.5 295.9,40.3 297.8,40.0 299.7,39.8 301.4,39.5 303.2,39.2 305.1,39.0 306.7,38.8 308.5,38.5 310.5,38.3 312.2,38.0 314.0,37.8 316.0,37.6 317.7,37.4 319.5,37.1 321.3,36.9 323.2,36.6 325.0,36.3 326.7,36.0 328.6,35.7 330.4,35.4 332.2,35.2 334.0,35.0 335.8,34.8 337.6,34.6 339.5,34.5 341.3,34.2 343.1,33.9 344.9,33.7 346.8,33.6 348.5,33.4 350.4,33.2 352.2,33.0 354.0,32.8 355.8,32.7 357.6,32.6 359.5,32.3 361.2,32.3 363.0,32.1 364.8,32.0 366.6,31.8 368.5,31.7 370.3,31.5 372.1,31.5 373.9,31.3 375.7,31.2 377.6,31.1 379.4,30.9 381.2,30.8 383.0,30.6 384.8,30.5 386.6,30.4 388.4,30.3 390.3,30.2 392.1,30.1 393.9,29.9 395.7,29.8 397.5,29.7 399.4,29.6 401.1,29.5 403.0,29.4 404.8,29.3 406.6,29.2 408.4,29.1 410.2,29.1 412.1,28.9 413.9,28.8 415.7,28.7 417.5,28.7 419.3,28.5 421.1,28.5 422.9,28.4 424.7,28.3 426.6,28.2 428.4,28.1 430.2,27.9 432.0,27.9 433.8,27.9 435.6,27.7 437.4,27.7 439.3,27.6 441.1,27.6 442.9,27.5 444.7,27.5 446.5,27.4 448.3,27.4 450.1,27.3 452.0,27.3 453.8,27.2 455.6,27.2 457.4,27.1 459.2,27.0 461.0,27.0 462.9,26.9 464.7,26.9 466.5,26.8 468.3,26.7 470.1,26.6 471.9,26.6 473.7,26.5 475.6,26.5 477.4,26.4 479.2,26.4 481.0,26.3 482.8,26.3 484.6,26.2 486.4,26.2 488.3,26.2 490.1,26.1 491.9,26.1 493.7,26.1 495.5,26.1 497.3,26.0 499.2,26.0 501.0,25.9 502.8,25.8 504.6,25.8 506.4,25.8 508.2,25.8 510.0,25.7 511.9,25.7 513.7,25.7 515.5,25.6 517.3,25.6 519.1,25.5 520.9,25.5 522.7,25.5 524.6,25.4 526.4,25.4 528.2,25.4 530.0,25.4" fill="none" stroke="#970E53" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
<polyline points="60.0,264.0 92.9,202.9 112.1,202.9 125.8,184.1 136.4,184.1 145.0,174.6 152.3,174.6 158.7,167.8 164.3,167.8 169.3,162.7 173.8,162.7 177.9,158.6 181.7,158.6 185.2,155.7 188.5,155.7 191.6,153.1 194.5,153.1 197.2,151.0 199.7,151.0 202.2,149.0 204.5,149.0 206.7,147.7 208.8,147.7 210.8,146.0 212.8,146.0 214.6,144.3 216.4,144.3 218.1,142.9 219.8,142.9 221.4,141.8 223.0,141.8 224.5,140.7 227.4,139.7 228.7,139.7 230.1,138.8 232.6,138.0 233.9,138.0 236.2,137.3 237.4,136.6 239.6,135.7 241.7,135.1 243.7,134.3 244.7,134.3 246.6,133.7 248.4,133.0 250.2,132.4 252.7,131.4 254.3,130.9 255.9,130.5 258.1,130.0 259.5,129.6 261.6,128.9 263.0,128.4 264.9,128.1 266.8,127.2 268.6,126.8 270.3,126.3 272.5,125.8 274.1,125.5 276.1,124.9 277.6,124.4 279.5,123.8 281.3,123.3 283.1,123.0 285.2,122.5 286.8,122.1 288.8,121.5 290.6,121.2 292.4,120.7 294.2,120.3 295.9,119.7 297.8,119.2 299.7,118.8 301.4,118.5 303.2,118.2 305.1,117.8 306.7,117.5 308.5,117.0 310.5,116.5 312.2,116.2 314.0,115.7 316.0,115.3 317.7,115.1 319.5,114.7 321.3,114.3 323.2,113.8 325.0,113.4 326.7,113.1 328.6,112.7 330.4,112.2 332.2,111.8 334.0,111.6 335.8,111.2 337.6,110.8 339.5,110.4 341.3,110.0 343.1,109.5 344.9,109.3 346.8,108.9 348.5,108.7 350.4,108.2 352.2,107.8 354.0,107.4 355.8,107.0 357.6,106.6 359.5,106.3 361.2,105.9 363.0,105.5 364.8,105.2 366.6,104.8 368.5,104.4 370.3,104.1 372.1,103.7 373.9,103.4 375.7,103.2 377.6,102.8 379.4,102.4 381.2,102.1 383.0,101.8 384.8,101.6 386.6,101.3 388.4,101.0 390.3,100.7 392.1,100.5 393.9,100.2 395.7,99.9 397.5,99.7 399.4,99.3 401.1,99.1 403.0,98.8 404.8,98.5 406.6,98.2 408.4,98.0 410.2,97.8 412.1,97.5 413.9,97.3 415.7,97.0 417.5,96.8 419.3,96.5 421.1,96.0 422.9,95.9 424.7,95.6 426.6,95.3 428.4,95.1 430.2,94.8 432.0,94.5 433.8,94.3 435.6,94.1 437.4,93.9 439.3,93.7 441.1,93.5 442.9,93.3 444.7,93.0 446.5,92.7 448.3,92.5 450.1,92.1 452.0,91.8 453.8,91.6 455.6,91.4 457.4,91.1 459.2,90.9 461.0,90.6 462.9,90.4 464.7,90.2 466.5,90.0 468.3,89.8 470.1,89.6 471.9,89.3 473.7,89.2 475.6,88.9 477.4,88.7 479.2,88.5 481.0,88.2 482.8,88.0 484.6,87.8 486.4,87.7 488.3,87.5 490.1,87.3 491.9,87.1 493.7,86.9 495.5,86.7 497.3,86.5 499.2,86.3 501.0,86.1 502.8,85.9 504.6,85.7 506.4,85.5 508.2,85.4 510.0,85.2 511.9,85.1 513.7,84.9 515.5,84.8 517.3,84.6 519.1,84.5 520.9,84.4 522.7,84.1 524.6,84.0 526.4,83.9 528.2,83.7 530.0,83.5" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
<polyline points="60.0,264.0 92.9,223.5 112.1,223.5 125.8,213.6 136.4,213.6 145.0,208.5 152.3,208.5 158.7,205.4 164.3,205.4 169.3,202.9 173.8,202.9 177.9,200.8 181.7,200.8 185.2,199.2 188.5,199.2 191.6,198.0 194.5,198.0 197.2,197.0 199.7,197.0 202.2,196.3 204.5,196.3 206.7,195.6 208.8,195.6 210.8,194.9 212.8,194.9 214.6,194.3 216.4,194.3 218.1,193.8 219.8,193.8 221.4,193.5 223.0,193.5 224.5,193.2 227.4,193.0 228.7,193.0 230.1,192.8 232.6,192.5 233.9,192.5 236.2,192.2 237.4,191.9 239.6,191.7 241.7,191.5 243.7,191.3 244.7,191.3 246.6,191.1 248.4,191.0 250.2,190.7 252.7,190.4 254.3,190.2 255.9,190.1 258.1,190.0 259.5,189.8 261.6,189.6 263.0,189.5 264.9,189.4 266.8,189.2 268.6,189.1 270.3,189.0 272.5,188.8 274.1,188.6 276.1,188.5 277.6,188.2 279.5,188.0 281.3,187.8 283.1,187.7 285.2,187.5 286.8,187.4 288.8,187.3 290.6,187.2 292.4,187.1 294.2,186.9 295.9,186.7 297.8,186.6 299.7,186.5 301.4,186.4 303.2,186.3 305.1,186.2 306.7,186.1 308.5,186.0 310.5,185.9 312.2,185.8 314.0,185.7 316.0,185.6 317.7,185.6 319.5,185.5 321.3,185.4 323.2,185.3 325.0,185.1 326.7,185.0 328.6,184.9 330.4,184.9 332.2,184.8 334.0,184.6 335.8,184.5 337.6,184.4 339.5,184.4 341.3,184.3 343.1,184.2 344.9,184.1 346.8,184.0 348.5,184.0 350.4,183.9 352.2,183.8 354.0,183.8 355.8,183.7 357.6,183.7 359.5,183.6 361.2,183.5 363.0,183.5 364.8,183.4 366.6,183.4 368.5,183.3 370.3,183.2 372.1,183.1 373.9,183.1 375.7,183.1 377.6,183.0 379.4,183.0 381.2,182.9 383.0,182.9 384.8,182.9 386.6,182.8 388.4,182.8 390.3,182.7 392.1,182.7 393.9,182.7 395.7,182.7 397.5,182.6 399.4,182.6 401.1,182.6 403.0,182.6 404.8,182.5 406.6,182.4 408.4,182.4 410.2,182.4 412.1,182.3 413.9,182.3 415.7,182.3 417.5,182.3 419.3,182.2 421.1,182.2 422.9,182.2 424.7,182.1 426.6,182.1 428.4,182.1 430.2,182.1 432.0,182.0 433.8,182.0 435.6,182.0 437.4,182.0 439.3,182.0 441.1,182.0 442.9,181.9 444.7,181.9 446.5,181.9 448.3,181.9 450.1,181.8 452.0,181.8 453.8,181.8 455.6,181.8 457.4,181.8 459.2,181.8 461.0,181.7 462.9,181.7 464.7,181.7 466.5,181.7 468.3,181.6 470.1,181.6 471.9,181.6 473.7,181.6 475.6,181.6 477.4,181.6 479.2,181.5 481.0,181.5 482.8,181.5 484.6,181.5 486.4,181.5 488.3,181.5 490.1,181.5 491.9,181.5 493.7,181.5 495.5,181.5 497.3,181.5 499.2,181.4 501.0,181.4 502.8,181.4 504.6,181.4 506.4,181.4 508.2,181.4 510.0,181.4 511.9,181.4 513.7,181.4 515.5,181.3 517.3,181.3 519.1,181.3 520.9,181.3 522.7,181.3 524.6,181.3 526.4,181.3 528.2,181.3 530.0,181.2" fill="none" stroke="#006C65" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
<text x="396.5" y="49.8" text-anchor="start" font-size="13" fill="#970E53" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">dimension 1 : la droite</text>
<text x="396.5" y="121.8" text-anchor="start" font-size="13" fill="#004D80" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">dimension 2 : le plan</text>
<text x="396.5" y="170.7" text-anchor="start" font-size="13" fill="#006C65" font-family="Georgia,'Times New Roman',serif" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">dimension 3 : l'espace</text>
</svg>
</div>
<p class="legende">Proportion de 20&nbsp;000 marcheurs simulés déjà revenus à l'origine après un nombre de pas donné. Sur une droite et dans le plan, la courbe monte vers 100&nbsp;% (lentement dans le plan). Dans l'espace, elle plafonne vers 34&nbsp;%.</p>

C'est le **théorème de Pólya** (1921)&nbsp;: en dimension 1 et 2, le marcheur revient presque sûrement à son point de départ, et même une infinité de fois (la marche est dite **récurrente**)&nbsp;; en dimension 3 et au-delà, il a une probabilité strictement positive (environ 66&nbsp;% en dimension 3) de ne jamais revenir (la marche est **transiente**). Shizuo Kakutani l'a résumé d'une formule&nbsp;: *un homme ivre finit toujours par retrouver sa maison, un oiseau ivre peut se perdre à jamais.*

<details class="encadre">
<summary class="encadre-titre">pourquoi la dimension change tout</summary>

L'argument se déroule en quatre temps.

**1. Revenir à coup sûr, c'est revenir une infinité de fois.** Notons $r$ la probabilité que le marcheur revienne au moins une fois à son point de départ. S'il y revient, il se retrouve exactement dans la situation initiale, sans mémoire de ce qui précède (c'est la propriété de Markov)&nbsp;: tout recommence, et il reviendra encore avec la même probabilité $r$.

<ul>
<li>Si $r=1$, il revient, puis revient encore, et ainsi de suite&nbsp;: une infinité de visites.</li>
<li>Si $r<1$, chaque retour est comme un tirage à pile ou face qu'il finit par perdre. La probabilité de revenir au moins $k$ fois vaut $r^k$, et le nombre moyen de retours vaut $r+r^2+r^3+\dots=\frac{r}{1-r}$, qui est fini.</li>
</ul>

La question « revient-il à coup sûr&nbsp;? » équivaut donc à la question « le nombre moyen de visites à l'origine est-il infini&nbsp;? ».

**2. Ce nombre moyen est une somme.** Notons $p\_t$ la probabilité que le marcheur soit à l'origine après $t$ pas. Le nombre de visites s'obtient en comptant $1$ à chaque instant où il s'y trouve&nbsp;; sa moyenne est donc simplement la somme de ces probabilités&nbsp;:

<p style="text-align:center;">$\displaystyle \text{nombre moyen de visites}=p_1+p_2+p_3+\dots=\sum_{t\geqslant1}p_t .$</p>

Tout se ramène à une question d'analyse&nbsp;: cette série diverge-t-elle&nbsp;?

**3. La probabilité d'être à l'origine décroît comme $t^{-d/2}$.** Après $t$ pas, le marcheur ne s'est éloigné que d'environ $\sqrt t$ (c'est la loi de la diffusion&nbsp;: les pas se compensent en partie). En dimension $d$, il se trouve donc quelque part dans une région de rayon $\sqrt t$, qui contient environ $(\sqrt t)^d=t^{d/2}$ sites, tous à peu près aussi probables. La probabilité d'être sur l'un d'eux en particulier, l'origine, vaut donc environ

<p style="text-align:center;">$\displaystyle p_t\approx\frac{1}{t^{d/2}} .$</p>

**4. Il reste à sommer.** Une série $\sum\frac{1}{t^{\alpha}}$ converge si et seulement si $\alpha>1$ (critère de Riemann). Ici $\alpha=\frac d2$&nbsp;: la frontière tombe exactement sur $d=2$.

<div class="tableau-large">

| dimension | $p\_t$ environ | la somme | verdict |
|:--|:--|:--|:--|
| $1$ (droite) | $\frac{1}{\sqrt t}$ | diverge vite | retour certain, et fréquent |
| $2$ (plan) | $\frac{1}{t}$ | diverge de justesse, comme $\ln t$ | retour certain, mais très tardif |
| $3$ (espace) | $\frac{1}{t\sqrt t}$ | converge | retour incertain |

</div>

La dimension $2$ est le cas limite&nbsp;: la série harmonique diverge, mais avec une lenteur extrême, ce qui explique que la courbe bleue monte si paresseusement vers $100\\,\\%$.

**En image.** En $t$ pas, le marcheur visite au plus $t$ sites, alors que la région où il se promène en contient $t^{d/2}$. Sur une droite, cela fait $\sqrt t$ sites pour $t$ pas&nbsp;: il repasse partout, de nombreuses fois. Dans le plan, $t$ sites pour $t$ pas&nbsp;: c'est tout juste suffisant. Dans l'espace, $t\sqrt t$ sites pour $t$ pas&nbsp;: il y a trop de place, l'essentiel de la région n'est jamais visité, et l'origine a de bonnes chances d'en faire partie.

</details>

Revenir est certain sur une droite, mais **combien de temps faut-il attendre&nbsp;?** Pour une chaîne finie, la réponse tient en une formule d'une simplicité désarmante, due à Mark Kac&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Temps de retour (Kac)</div>

Pour une chaîne irréductible de loi stationnaire $\pi$, le temps moyen pour revenir à un état $x$ en partant de $x$ vaut

<p style="text-align:center;">$\mathbb{E}_x\left(\tau_x^+\right)=\dfrac{1}{\pi(x)}.$</p>

</div>

L'intuition est immédiate&nbsp;: si le jeton passe une fraction $\pi(x)$ de son temps en $x$, ses visites sont espacées en moyenne de $1/\pi(x)$ pas.

Trente jours de météo, tirés par la chaîne du début&nbsp;:

<div class="schema"><div class="mk-jours"><div class="mk-rang"><i class="mk-pc mk-s"></i><i class="mk-pc mk-s"></i><i class="mk-pc mk-p"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-s"></i><i class="mk-pc mk-s"></i><i class="mk-pc mk-s"></i><i class="mk-pc mk-s"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-s"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-s"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-s"></i></div><div class="mk-rang"><i class="mk-pc mk-n"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-p"></i><i class="mk-pc mk-p"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-s"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-s"></i><i class="mk-pc mk-n"></i><i class="mk-pc mk-p"></i><i class="mk-pc mk-s"></i><i class="mk-pc mk-n"></i></div><div class="mk-chips"><span><i class="mk-pc mk-s"></i> soleil</span><span><i class="mk-pc mk-n"></i> nuages</span><span><i class="mk-pc mk-p"></i> pluie</span></div></div><p class="schema-cap">Trente jours simulés, du jour $1$ (en haut à gauche) au jour $30$. Le soleil revient $12$ fois&nbsp;: un jour sur $2{,}5$ en moyenne, proche de $1/\pi(\text{soleil})=\frac{61}{24}\approx2{,}54$. Les écarts vont de $1$ à $8$ jours&nbsp;: la formule ne donne que la moyenne.</p></div>

Cette formule a résolu l'un des grands paradoxes de la physique. En 1907, Paul et Tatiana Ehrenfest proposent un modèle jouet de gaz&nbsp;: $N$ particules réparties entre deux compartiments&nbsp;; à chaque instant, une particule tirée au hasard change de compartiment. Toutes au départ à gauche, elles se répartissent vite moitié-moitié, comme un gaz qui se détend.

<div class="svg-container">
<svg viewBox="0 0 600 300" role="img" aria-label="Urne d'Ehrenfest avec 100 particules, toutes au départ dans le compartiment de gauche. À chaque pas, une particule tirée au hasard change de compartiment. Le nombre de particules à gauche descend vers 50 puis fluctue autour ; à droite, la loi stationnaire (binomiale) qui décrit ces fluctuations." style="width:100%;max-width:600px;height:auto;">
<line x1="60.0" y1="254.0" x2="460.0" y2="254.0" stroke="#cbd5e1" stroke-width="1" />
<text x="52.0" y="258.0" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >0</text>
<line x1="60.0" y1="196.5" x2="460.0" y2="196.5" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/>
<text x="52.0" y="200.5" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >25</text>
<line x1="60.0" y1="139.0" x2="460.0" y2="139.0" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/>
<text x="52.0" y="143.0" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >50</text>
<line x1="60.0" y1="81.5" x2="460.0" y2="81.5" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/>
<text x="52.0" y="85.5" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >75</text>
<line x1="60.0" y1="24.0" x2="460.0" y2="24.0" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/>
<text x="52.0" y="28.0" text-anchor="end" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >100</text>
<text x="60.0" y="272.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >0</text>
<text x="193.3" y="272.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >400</text>
<text x="326.7" y="272.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >800</text>
<text x="460.0" y="272.0" text-anchor="middle" font-size="12" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >1200</text>
<text x="460.0" y="290.0" text-anchor="end" font-size="12.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >nombre de pas</text>
<text x="16.0" y="139.0" text-anchor="middle" font-size="12.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" transform="rotate(-90 16 139.0)">particules à gauche</text>
<polyline points="60.0,24.0 60.7,28.6 61.3,33.2 62.0,37.8 62.7,42.4 63.3,47.0 64.0,51.6 64.7,56.2 65.3,60.8 66.0,60.8 66.7,60.8 67.3,65.4 68.0,70.0 68.7,74.6 69.3,74.6 70.0,79.2 70.7,83.8 71.3,88.4 72.0,93.0 72.7,97.6 73.3,97.6 74.0,97.6 74.7,97.6 75.3,97.6 76.0,102.2 76.7,102.2 77.3,106.8 78.0,111.4 78.7,116.0 79.3,116.0 80.0,116.0 80.7,111.4 81.3,111.4 82.0,116.0 82.7,120.6 83.3,120.6 84.0,120.6 84.7,116.0 85.3,116.0 86.0,111.4 86.7,116.0 87.3,116.0 88.0,120.6 88.7,116.0 89.3,120.6 90.0,125.2 90.7,125.2 91.3,129.8 92.0,129.8 92.7,134.4 93.3,139.0 94.0,134.4 94.7,134.4 95.3,134.4 96.0,129.8 96.7,134.4 97.3,129.8 98.0,129.8 98.7,129.8 99.3,129.8 100.0,129.8 100.7,129.8 101.3,129.8 102.0,129.8 102.7,134.4 103.3,139.0 104.0,134.4 104.7,139.0 105.3,139.0 106.0,134.4 106.7,129.8 107.3,125.2 108.0,125.2 108.7,125.2 109.3,129.8 110.0,129.8 110.7,129.8 111.3,125.2 112.0,120.6 112.7,125.2 113.3,129.8 114.0,129.8 114.7,129.8 115.3,129.8 116.0,125.2 116.7,125.2 117.3,125.2 118.0,125.2 118.7,129.8 119.3,125.2 120.0,125.2 120.7,120.6 121.3,120.6 122.0,120.6 122.7,125.2 123.3,129.8 124.0,129.8 124.7,129.8 125.3,129.8 126.0,134.4 126.7,129.8 127.3,125.2 128.0,125.2 128.7,125.2 129.3,120.6 130.0,120.6 130.7,125.2 131.3,125.2 132.0,125.2 132.7,120.6 133.3,120.6 134.0,120.6 134.7,120.6 135.3,120.6 136.0,116.0 136.7,111.4 137.3,111.4 138.0,106.8 138.7,111.4 139.3,111.4 140.0,111.4 140.7,116.0 141.3,116.0 142.0,120.6 142.7,120.6 143.3,120.6 144.0,125.2 144.7,129.8 145.3,134.4 146.0,134.4 146.7,134.4 147.3,134.4 148.0,139.0 148.7,143.6 149.3,143.6 150.0,143.6 150.7,143.6 151.3,143.6 152.0,143.6 152.7,143.6 153.3,139.0 154.0,139.0 154.7,139.0 155.3,139.0 156.0,139.0 156.7,134.4 157.3,139.0 158.0,134.4 158.7,129.8 159.3,125.2 160.0,125.2 160.7,125.2 161.3,120.6 162.0,120.6 162.7,125.2 163.3,125.2 164.0,129.8 164.7,125.2 165.3,125.2 166.0,125.2 166.7,125.2 167.3,125.2 168.0,120.6 168.7,120.6 169.3,120.6 170.0,125.2 170.7,125.2 171.3,125.2 172.0,125.2 172.7,125.2 173.3,129.8 174.0,134.4 174.7,134.4 175.3,134.4 176.0,129.8 176.7,134.4 177.3,139.0 178.0,139.0 178.7,143.6 179.3,143.6 180.0,143.6 180.7,143.6 181.3,143.6 182.0,139.0 182.7,139.0 183.3,139.0 184.0,143.6 184.7,139.0 185.3,139.0 186.0,139.0 186.7,139.0 187.3,143.6 188.0,143.6 188.7,148.2 189.3,143.6 190.0,139.0 190.7,134.4 191.3,129.8 192.0,134.4 192.7,134.4 193.3,129.8 194.0,129.8 194.7,134.4 195.3,134.4 196.0,129.8 196.7,129.8 197.3,125.2 198.0,125.2 198.7,125.2 199.3,125.2 200.0,125.2 200.7,125.2 201.3,125.2 202.0,125.2 202.7,129.8 203.3,129.8 204.0,129.8 204.7,125.2 205.3,125.2 206.0,125.2 206.7,129.8 207.3,129.8 208.0,129.8 208.7,134.4 209.3,129.8 210.0,125.2 210.7,125.2 211.3,120.6 212.0,120.6 212.7,125.2 213.3,125.2 214.0,125.2 214.7,129.8 215.3,129.8 216.0,125.2 216.7,125.2 217.3,129.8 218.0,125.2 218.7,125.2 219.3,120.6 220.0,125.2 220.7,129.8 221.3,129.8 222.0,134.4 222.7,134.4 223.3,129.8 224.0,134.4 224.7,134.4 225.3,134.4 226.0,134.4 226.7,139.0 227.3,139.0 228.0,139.0 228.7,139.0 229.3,139.0 230.0,143.6 230.7,139.0 231.3,139.0 232.0,139.0 232.7,139.0 233.3,139.0 234.0,139.0 234.7,143.6 235.3,139.0 236.0,139.0 236.7,143.6 237.3,148.2 238.0,148.2 238.7,148.2 239.3,152.8 240.0,148.2 240.7,143.6 241.3,139.0 242.0,139.0 242.7,143.6 243.3,143.6 244.0,143.6 244.7,148.2 245.3,152.8 246.0,152.8 246.7,157.4 247.3,157.4 248.0,157.4 248.7,157.4 249.3,157.4 250.0,157.4 250.7,157.4 251.3,152.8 252.0,152.8 252.7,148.2 253.3,148.2 254.0,143.6 254.7,148.2 255.3,148.2 256.0,143.6 256.7,139.0 257.3,134.4 258.0,129.8 258.7,134.4 259.3,134.4 260.0,134.4 260.7,129.8 261.3,134.4 262.0,139.0 262.7,143.6 263.3,143.6 264.0,139.0 264.7,139.0 265.3,139.0 266.0,143.6 266.7,139.0 267.3,143.6 268.0,143.6 268.7,143.6 269.3,143.6 270.0,143.6 270.7,139.0 271.3,143.6 272.0,139.0 272.7,139.0 273.3,139.0 274.0,139.0 274.7,134.4 275.3,134.4 276.0,134.4 276.7,134.4 277.3,134.4 278.0,134.4 278.7,134.4 279.3,139.0 280.0,143.6 280.7,148.2 281.3,152.8 282.0,152.8 282.7,148.2 283.3,148.2 284.0,148.2 284.7,148.2 285.3,143.6 286.0,143.6 286.7,139.0 287.3,139.0 288.0,139.0 288.7,143.6 289.3,143.6 290.0,143.6 290.7,148.2 291.3,152.8 292.0,152.8 292.7,148.2 293.3,148.2 294.0,143.6 294.7,139.0 295.3,139.0 296.0,139.0 296.7,139.0 297.3,139.0 298.0,134.4 298.7,139.0 299.3,139.0 300.0,134.4 300.7,134.4 301.3,134.4 302.0,139.0 302.7,134.4 303.3,139.0 304.0,143.6 304.7,143.6 305.3,143.6 306.0,139.0 306.7,143.6 307.3,143.6 308.0,143.6 308.7,143.6 309.3,143.6 310.0,143.6 310.7,143.6 311.3,143.6 312.0,148.2 312.7,152.8 313.3,152.8 314.0,152.8 314.7,157.4 315.3,157.4 316.0,162.0 316.7,162.0 317.3,157.4 318.0,157.4 318.7,162.0 319.3,157.4 320.0,157.4 320.7,152.8 321.3,152.8 322.0,152.8 322.7,152.8 323.3,157.4 324.0,157.4 324.7,152.8 325.3,152.8 326.0,148.2 326.7,143.6 327.3,143.6 328.0,143.6 328.7,139.0 329.3,139.0 330.0,139.0 330.7,139.0 331.3,139.0 332.0,139.0 332.7,143.6 333.3,148.2 334.0,152.8 334.7,148.2 335.3,143.6 336.0,148.2 336.7,152.8 337.3,152.8 338.0,152.8 338.7,157.4 339.3,152.8 340.0,152.8 340.7,157.4 341.3,157.4 342.0,157.4 342.7,157.4 343.3,157.4 344.0,157.4 344.7,162.0 345.3,162.0 346.0,157.4 346.7,157.4 347.3,152.8 348.0,152.8 348.7,157.4 349.3,157.4 350.0,162.0 350.7,166.6 351.3,166.6 352.0,166.6 352.7,166.6 353.3,166.6 354.0,162.0 354.7,166.6 355.3,171.2 356.0,175.8 356.7,175.8 357.3,175.8 358.0,175.8 358.7,175.8 359.3,171.2 360.0,171.2 360.7,171.2 361.3,166.6 362.0,162.0 362.7,162.0 363.3,166.6 364.0,162.0 364.7,157.4 365.3,162.0 366.0,157.4 366.7,157.4 367.3,162.0 368.0,162.0 368.7,162.0 369.3,157.4 370.0,152.8 370.7,157.4 371.3,152.8 372.0,157.4 372.7,152.8 373.3,152.8 374.0,152.8 374.7,148.2 375.3,152.8 376.0,152.8 376.7,148.2 377.3,148.2 378.0,148.2 378.7,148.2 379.3,143.6 380.0,143.6 380.7,143.6 381.3,148.2 382.0,148.2 382.7,148.2 383.3,148.2 384.0,148.2 384.7,143.6 385.3,143.6 386.0,143.6 386.7,143.6 387.3,143.6 388.0,143.6 388.7,139.0 389.3,143.6 390.0,148.2 390.7,148.2 391.3,143.6 392.0,139.0 392.7,139.0 393.3,139.0 394.0,134.4 394.7,134.4 395.3,134.4 396.0,139.0 396.7,139.0 397.3,139.0 398.0,143.6 398.7,148.2 399.3,148.2 400.0,152.8 400.7,152.8 401.3,152.8 402.0,152.8 402.7,152.8 403.3,152.8 404.0,148.2 404.7,148.2 405.3,148.2 406.0,152.8 406.7,152.8 407.3,157.4 408.0,157.4 408.7,157.4 409.3,157.4 410.0,152.8 410.7,152.8 411.3,152.8 412.0,152.8 412.7,152.8 413.3,148.2 414.0,148.2 414.7,143.6 415.3,148.2 416.0,148.2 416.7,143.6 417.3,139.0 418.0,143.6 418.7,143.6 419.3,143.6 420.0,143.6 420.7,143.6 421.3,139.0 422.0,139.0 422.7,139.0 423.3,143.6 424.0,143.6 424.7,139.0 425.3,139.0 426.0,143.6 426.7,143.6 427.3,139.0 428.0,139.0 428.7,139.0 429.3,143.6 430.0,143.6 430.7,143.6 431.3,143.6 432.0,139.0 432.7,139.0 433.3,139.0 434.0,139.0 434.7,134.4 435.3,129.8 436.0,129.8 436.7,129.8 437.3,134.4 438.0,129.8 438.7,129.8 439.3,134.4 440.0,129.8 440.7,129.8 441.3,129.8 442.0,134.4 442.7,129.8 443.3,134.4 444.0,134.4 444.7,129.8 445.3,134.4 446.0,129.8 446.7,129.8 447.3,129.8 448.0,129.8 448.7,129.8 449.3,129.8 450.0,129.8 450.7,129.8 451.3,129.8 452.0,129.8 452.7,129.8 453.3,134.4 454.0,139.0 454.7,139.0 455.3,134.4 456.0,139.0 456.7,139.0 457.3,139.0 458.0,139.0 458.7,139.0 459.3,139.0 460.0,143.6" fill="none" stroke="#004D80" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" />
<rect x="482" y="179.2" width="0.1" height="2.30" fill="#c16e98"/>
<rect x="482" y="177.0" width="0.3" height="2.30" fill="#c16e98"/>
<rect x="482" y="174.7" width="0.5" height="2.30" fill="#c16e98"/>
<rect x="482" y="172.3" width="1.0" height="2.30" fill="#c16e98"/>
<rect x="482" y="170.1" width="1.8" height="2.30" fill="#c16e98"/>
<rect x="482" y="167.8" width="3.1" height="2.30" fill="#c16e98"/>
<rect x="482" y="165.4" width="5.1" height="2.30" fill="#c16e98"/>
<rect x="482" y="163.2" width="8.0" height="2.30" fill="#c16e98"/>
<rect x="482" y="160.8" width="12.3" height="2.30" fill="#c16e98"/>
<rect x="482" y="158.5" width="17.9" height="2.30" fill="#c16e98"/>
<rect x="482" y="156.2" width="25.2" height="2.30" fill="#c16e98"/>
<rect x="482" y="153.9" width="34.0" height="2.30" fill="#c16e98"/>
<rect x="482" y="151.6" width="44.0" height="2.30" fill="#c16e98"/>
<rect x="482" y="149.3" width="54.8" height="2.30" fill="#c16e98"/>
<rect x="482" y="147.0" width="65.5" height="2.30" fill="#c16e98"/>
<rect x="482" y="144.8" width="75.3" height="2.30" fill="#c16e98"/>
<rect x="482" y="142.4" width="83.1" height="2.30" fill="#c16e98"/>
<rect x="482" y="140.2" width="88.2" height="2.30" fill="#c16e98"/>
<rect x="482" y="137.8" width="90.0" height="2.30" fill="#c16e98"/>
<rect x="482" y="135.6" width="88.2" height="2.30" fill="#c16e98"/>
<rect x="482" y="133.2" width="83.1" height="2.30" fill="#c16e98"/>
<rect x="482" y="130.9" width="75.3" height="2.30" fill="#c16e98"/>
<rect x="482" y="128.6" width="65.5" height="2.30" fill="#c16e98"/>
<rect x="482" y="126.3" width="54.8" height="2.30" fill="#c16e98"/>
<rect x="482" y="124.1" width="44.0" height="2.30" fill="#c16e98"/>
<rect x="482" y="121.8" width="34.0" height="2.30" fill="#c16e98"/>
<rect x="482" y="119.5" width="25.2" height="2.30" fill="#c16e98"/>
<rect x="482" y="117.2" width="17.9" height="2.30" fill="#c16e98"/>
<rect x="482" y="114.9" width="12.3" height="2.30" fill="#c16e98"/>
<rect x="482" y="112.5" width="8.0" height="2.30" fill="#c16e98"/>
<rect x="482" y="110.2" width="5.1" height="2.30" fill="#c16e98"/>
<rect x="482" y="108.0" width="3.1" height="2.30" fill="#c16e98"/>
<rect x="482" y="105.6" width="1.8" height="2.30" fill="#c16e98"/>
<rect x="482" y="103.3" width="1.0" height="2.30" fill="#c16e98"/>
<rect x="482" y="101.0" width="0.5" height="2.30" fill="#c16e98"/>
<rect x="482" y="98.7" width="0.3" height="2.30" fill="#c16e98"/>
<rect x="482" y="96.4" width="0.1" height="2.30" fill="#c16e98"/>
<text x="527.0" y="65.4" text-anchor="middle" font-size="12.5" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >loi</text>
<text x="527.0" y="80.4" text-anchor="middle" font-size="12.5" fill="#970E53" font-family="Georgia,'Times New Roman',serif" >stationnaire</text>
</svg>
</div>
<p class="legende">L'urne d'Ehrenfest avec 100 particules. L'équilibre est atteint en quelques centaines de pas, puis le système fluctue autour de 50, selon la loi stationnaire (binomiale) dessinée à droite.</p>

Or Poincaré avait démontré qu'un système mécanique isolé revient toujours, aussi près qu'on veut, de son état initial. Comment concilier ce retour obligatoire avec l'irréversibilité observée, le gaz qui ne se recomprime jamais tout seul dans un coin&nbsp;? Le modèle d'Ehrenfest donne la réponse, chiffrée. Le retour à l'état « tout à gauche » est certain, mais la loi stationnaire lui donne la probabilité $\pi=\frac{1}{2^N}$&nbsp;: d'après Kac, il faut attendre en moyenne $2^N$ pas. Pour 100 particules, c'est $2^{100}\approx10^{30}$ pas&nbsp;: à un million de pas par seconde, des millions de fois l'âge de l'Univers. Pour un vrai gaz, avec $N\approx10^{23}$, le nombre défie toute image. **Les deux points de vue sont justes&nbsp;: le retour est certain, mais il n'arrive jamais à notre échelle.** La flèche du temps est une affaire de nombres gigantesques, pas une impossibilité (voir la page [Entropie](../../../physique/phistat/entropie/)).

## Échantillonner l'impossible&nbsp;: le Monte-Carlo par chaînes de Markov

Jusqu'ici, la chaîne était donnée et l'on cherchait sa loi stationnaire. Renversons la question&nbsp;: **on se donne une loi $\pi$, et l'on fabrique une chaîne dont elle est la loi stationnaire.** Il suffira alors de laisser tourner la chaîne assez longtemps pour obtenir des tirages selon $\pi$. C'est le **Monte-Carlo par chaînes de Markov** (MCMC), sans doute l'algorithme le plus utilisé de la physique numérique.

Pourquoi un tel détour&nbsp;? Parce qu'en physique statistique, la loi à échantillonner est celle de Boltzmann&nbsp;: à la température $T$, une configuration $x$ d'énergie $E(x)$ a la probabilité

<p style="text-align:center;">
$\displaystyle \pi(x)=\frac{\mathrm{e}^{-E(x)/kT}}{Z},\qquad Z=\sum_y \mathrm{e}^{-E(y)/kT}.$
</p>

Le numérateur se calcule sans peine, mais la constante $Z$ (la fonction de partition) est une somme sur toutes les configurations&nbsp;: $2^{10\\,000}$ termes pour un petit aimant de $100\times100$ spins. Impossible à calculer, et donc impossible de tirer directement selon $\pi$.

### Ce que l'on cherche vraiment&nbsp;: des moyennes

En pratique, on ne veut pas connaître $\pi$ configuration par configuration (que ferait-on d'une liste de $2^{10\\,000}$ nombres&nbsp;?), mais des **moyennes**&nbsp;: l'énergie moyenne, l'aimantation moyenne, leurs fluctuations. Pour une grandeur $A$,

<p style="text-align:center;">
$\displaystyle \langle A\rangle=\sum_x A(x)\,\pi(x).$
</p>

Première idée, le Monte-Carlo naïf&nbsp;: tirer des configurations **au hasard, uniformément**, et faire la moyenne de $A$ en pondérant chacune par son facteur $\mathrm{e}^{-E/kT}$. C'est un échec complet. Presque toutes les configurations tirées ainsi sont du pur désordre, dont le poids de Boltzmann est infime à basse température&nbsp;; les configurations qui comptent (presque ordonnées) sont une proportion si dérisoire de l'ensemble qu'on ne les tirerait jamais, même en un temps égal à l'âge de l'Univers. On passerait son temps à additionner des zéros.

Il faut donc **tirer directement les configurations importantes, avec la fréquence $\pi(x)$** (c'est l'échantillonnage préférentiel). La moyenne devient alors une simple moyenne arithmétique. Et c'est là qu'intervient la chaîne de Markov&nbsp;: si $\pi$ est sa loi stationnaire, le théorème ergodique (la loi des grands nombres des chaînes de Markov, celle-là même que Markov cherchait en 1906) assure que la moyenne **le long d'une seule trajectoire** converge vers la moyenne selon $\pi$&nbsp;:

<p style="text-align:center;">
$\displaystyle \frac{1}{n}\sum_{t=1}^{n}A(X_t)\;\xrightarrow[n\to\infty]{}\;\langle A\rangle .$
</p>

La chaîne ne visite qu'une fraction ridicule des configurations, mais elle visite les bonnes, dans les bonnes proportions. Reste à la construire.

### La règle de Metropolis

L'astuce tient en une règle&nbsp;: depuis la configuration $x$, on **propose** une petite modification $y$ (retourner un spin, déplacer une particule), puis on l'**accepte**

<ul>
<li>toujours si elle fait baisser l'énergie&nbsp;;</li>
<li>avec la probabilité $\mathrm{e}^{-\Delta E/kT}$ si elle l'augmente de $\Delta E$&nbsp;;</li>
</ul>

et sinon on reste sur place. Le rapport $\frac{\pi(y)}{\pi(x)}=\mathrm{e}^{-\Delta E/kT}$ ne fait intervenir que la différence d'énergie&nbsp;: **la constante $Z$ a disparu.**

Trois précisions, qui sont autant de pièges classiques.

<ul>
<li><b>Un refus compte.</b> Si la modification est refusée, la chaîne reste en $x$, et cet état est compté <em>une fois de plus</em> dans les moyennes. C'est précisément ce « surplace » qui donne aux états de basse énergie leur poids supplémentaire. Jeter les refus fausserait tout.</li>
<li><b>La proposition doit être symétrique</b>&nbsp;: proposer $y$ depuis $x$ aussi souvent que $x$ depuis $y$. (Sinon, il faut corriger la probabilité d'acceptation&nbsp;: c'est la variante de Hastings.)</li>
<li><b>Les propositions doivent permettre d'aller partout</b> (irréductibilité)&nbsp;: en retournant les spins un par un, on peut relier deux configurations quelconques.</li>
</ul>

Pourquoi de <em>petites</em> modifications&nbsp;? Parce qu'une grande modification tirée au hasard ferait presque toujours grimper l'énergie de beaucoup, et serait presque toujours refusée. Les petits pas sont acceptés souvent&nbsp;; le prix à payer est que deux configurations successives se ressemblent énormément.

<div class="svg-container">
<svg viewBox="0 0 600 330" role="img" aria-label="En haut, un paysage d'énergie à deux vallées et la règle de Metropolis : un pas qui descend est toujours accepté, un pas qui monte d'une hauteur ΔE l'est avec la probabilité exp(−ΔE/kT). En bas, l'histogramme des positions visitées par la chaîne coïncide avec la loi de Boltzmann." style="width:100%;max-width:600px;height:auto;">
<defs><marker id="mpa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#006C65"/></marker></defs>
<defs><marker id="mpm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs>
<polyline points="122.6,19.5 124.2,27.8 125.8,35.9 127.4,43.6 129.0,51.0 130.6,58.1 132.2,64.9 133.8,71.4 135.5,77.6 137.1,83.5 138.7,89.2 140.3,94.6 141.9,99.8 143.5,104.6 145.1,109.3 146.7,113.7 148.3,117.9 149.9,121.8 151.5,125.5 153.1,129.0 154.7,132.3 156.3,135.4 157.9,138.2 159.5,140.9 161.1,143.4 162.7,145.7 164.3,147.8 166.0,149.8 167.6,151.6 169.2,153.2 170.8,154.6 172.4,156.0 174.0,157.1 175.6,158.1 177.2,159.0 178.8,159.7 180.4,160.4 182.0,160.8 183.6,161.2 185.2,161.5 186.8,161.6 188.4,161.6 190.0,161.6 191.6,161.4 193.2,161.2 194.8,160.8 196.5,160.4 198.1,159.9 199.7,159.3 201.3,158.6 202.9,157.9 204.5,157.1 206.1,156.2 207.7,155.3 209.3,154.3 210.9,153.3 212.5,152.2 214.1,151.1 215.7,149.9 217.3,148.7 218.9,147.5 220.5,146.2 222.1,144.9 223.7,143.6 225.4,142.3 227.0,140.9 228.6,139.5 230.2,138.1 231.8,136.7 233.4,135.3 235.0,133.9 236.6,132.5 238.2,131.1 239.8,129.6 241.4,128.2 243.0,126.8 244.6,125.4 246.2,124.0 247.8,122.7 249.4,121.3 251.0,120.0 252.6,118.6 254.2,117.3 255.9,116.1 257.5,114.8 259.1,113.6 260.7,112.4 262.3,111.2 263.9,110.0 265.5,108.9 267.1,107.9 268.7,106.8 270.3,105.8 271.9,104.8 273.5,103.9 275.1,103.0 276.7,102.2 278.3,101.4 279.9,100.6 281.5,99.9 283.1,99.2 284.7,98.5 286.4,98.0 288.0,97.4 289.6,96.9 291.2,96.5 292.8,96.0 294.4,95.7 296.0,95.4 297.6,95.1 299.2,94.9 300.8,94.7 302.4,94.6 304.0,94.5 305.6,94.5 307.2,94.5 308.8,94.6 310.4,94.7 312.0,94.9 313.6,95.1 315.3,95.3 316.9,95.6 318.5,96.0 320.1,96.4 321.7,96.8 323.3,97.3 324.9,97.8 326.5,98.3 328.1,98.9 329.7,99.5 331.3,100.2 332.9,100.9 334.5,101.7 336.1,102.4 337.7,103.2 339.3,104.1 340.9,104.9 342.5,105.8 344.1,106.7 345.8,107.7 347.4,108.7 349.0,109.6 350.6,110.6 352.2,111.7 353.8,112.7 355.4,113.8 357.0,114.8 358.6,115.9 360.2,117.0 361.8,118.0 363.4,119.1 365.0,120.2 366.6,121.3 368.2,122.3 369.8,123.4 371.4,124.5 373.0,125.5 374.6,126.5 376.3,127.5 377.9,128.5 379.5,129.5 381.1,130.4 382.7,131.3 384.3,132.1 385.9,133.0 387.5,133.8 389.1,134.5 390.7,135.2 392.3,135.8 393.9,136.4 395.5,136.9 397.1,137.4 398.7,137.8 400.3,138.1 401.9,138.4 403.5,138.5 405.2,138.6 406.8,138.6 408.4,138.6 410.0,138.4 411.6,138.1 413.2,137.7 414.8,137.3 416.4,136.7 418.0,136.0 419.6,135.1 421.2,134.2 422.8,133.1 424.4,131.9 426.0,130.5 427.6,129.0 429.2,127.4 430.8,125.6 432.4,123.6 434.0,121.5 435.7,119.2 437.3,116.8 438.9,114.1 440.5,111.3 442.1,108.3 443.7,105.1 445.3,101.6 446.9,98.0 448.5,94.2 450.1,90.1 451.7,85.9 453.3,81.4 454.9,76.6 456.5,71.6 458.1,66.4 459.7,60.9 461.3,55.2 462.9,49.2 464.5,42.9 466.2,36.3 467.8,29.5 469.4,22.4 471.0,14.9" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
<circle cx="240.0" cy="120.5" r="9" fill="#004D80"/>
<path d="M228.0,108.5 Q217.1,90.5 194.2,139.0" fill="none" stroke="#006C65" stroke-width="2" marker-end="url(#mpa)"/>
<path d="M252.0,108.5 Q262.9,80.5 285.8,76.1" fill="none" stroke="#970E53" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#mpm)"/>
<text x="190.9" y="183.5" text-anchor="middle" font-size="12.5" fill="#006C65" font-family="Georgia,'Times New Roman',serif" >descente : toujours acceptée</text>
<text x="245.8" y="32.1" font-size="12.5" fill="#970E53" font-family="Georgia,'Times New Roman',serif">montée de Δ<tspan font-style="italic">E</tspan> :</text>
<text x="245.8" y="47.1" font-size="12.5" fill="#970E53" font-family="Georgia,'Times New Roman',serif">acceptée avec la proba e<tspan dy="-6" font-size="9.5">−Δ<tspan font-style="italic">E</tspan>/<tspan font-style="italic">kT</tspan></tspan></text>
<text x="488.7" y="40.0" text-anchor="start" font-size="12.5" fill="#334155" font-family="Georgia,'Times New Roman',serif" >énergie <tspan font-style="italic">E</tspan></text>
<line x1="60.0" y1="315.0" x2="540.0" y2="315.0" stroke="#94a3b8" stroke-width="1" />
<rect x="57.3" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="62.8" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="68.2" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="73.7" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="79.1" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="84.6" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="90.0" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="95.5" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="100.9" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="106.4" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="111.8" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="117.3" y="314.9" width="5.4" height="0.1" fill="#8cafc6"/>
<rect x="122.8" y="314.6" width="5.4" height="0.4" fill="#8cafc6"/>
<rect x="128.2" y="314.0" width="5.4" height="1.0" fill="#8cafc6"/>
<rect x="133.7" y="312.5" width="5.4" height="2.5" fill="#8cafc6"/>
<rect x="139.1" y="309.6" width="5.4" height="5.4" fill="#8cafc6"/>
<rect x="144.6" y="303.8" width="5.4" height="11.2" fill="#8cafc6"/>
<rect x="150.0" y="294.2" width="5.4" height="20.8" fill="#8cafc6"/>
<rect x="155.5" y="280.8" width="5.4" height="34.2" fill="#8cafc6"/>
<rect x="160.9" y="263.5" width="5.4" height="51.5" fill="#8cafc6"/>
<rect x="166.4" y="246.2" width="5.4" height="68.8" fill="#8cafc6"/>
<rect x="171.8" y="231.3" width="5.4" height="83.7" fill="#8cafc6"/>
<rect x="177.3" y="221.7" width="5.4" height="93.3" fill="#8cafc6"/>
<rect x="182.8" y="217.6" width="5.4" height="97.4" fill="#8cafc6"/>
<rect x="188.2" y="218.7" width="5.4" height="96.3" fill="#8cafc6"/>
<rect x="193.7" y="223.7" width="5.4" height="91.3" fill="#8cafc6"/>
<rect x="199.1" y="231.4" width="5.4" height="83.6" fill="#8cafc6"/>
<rect x="204.6" y="241.1" width="5.4" height="73.9" fill="#8cafc6"/>
<rect x="210.0" y="252.1" width="5.4" height="62.9" fill="#8cafc6"/>
<rect x="215.5" y="262.8" width="5.4" height="52.2" fill="#8cafc6"/>
<rect x="220.9" y="271.7" width="5.4" height="43.3" fill="#8cafc6"/>
<rect x="226.4" y="279.5" width="5.4" height="35.5" fill="#8cafc6"/>
<rect x="231.8" y="286.7" width="5.4" height="28.3" fill="#8cafc6"/>
<rect x="237.3" y="292.7" width="5.4" height="22.3" fill="#8cafc6"/>
<rect x="242.8" y="296.9" width="5.4" height="18.1" fill="#8cafc6"/>
<rect x="248.2" y="300.5" width="5.4" height="14.5" fill="#8cafc6"/>
<rect x="253.7" y="303.2" width="5.4" height="11.8" fill="#8cafc6"/>
<rect x="259.1" y="305.2" width="5.4" height="9.8" fill="#8cafc6"/>
<rect x="264.6" y="306.5" width="5.4" height="8.5" fill="#8cafc6"/>
<rect x="270.0" y="307.8" width="5.4" height="7.2" fill="#8cafc6"/>
<rect x="275.5" y="308.7" width="5.4" height="6.3" fill="#8cafc6"/>
<rect x="280.9" y="309.5" width="5.4" height="5.5" fill="#8cafc6"/>
<rect x="286.4" y="310.1" width="5.4" height="4.9" fill="#8cafc6"/>
<rect x="291.8" y="310.5" width="5.4" height="4.5" fill="#8cafc6"/>
<rect x="297.3" y="310.5" width="5.4" height="4.5" fill="#8cafc6"/>
<rect x="302.8" y="310.4" width="5.4" height="4.6" fill="#8cafc6"/>
<rect x="308.2" y="310.2" width="5.4" height="4.8" fill="#8cafc6"/>
<rect x="313.7" y="309.9" width="5.4" height="5.1" fill="#8cafc6"/>
<rect x="319.1" y="309.3" width="5.4" height="5.7" fill="#8cafc6"/>
<rect x="324.6" y="308.9" width="5.4" height="6.1" fill="#8cafc6"/>
<rect x="330.0" y="308.4" width="5.4" height="6.6" fill="#8cafc6"/>
<rect x="335.5" y="307.4" width="5.4" height="7.6" fill="#8cafc6"/>
<rect x="340.9" y="306.4" width="5.4" height="8.6" fill="#8cafc6"/>
<rect x="346.4" y="305.0" width="5.4" height="10.0" fill="#8cafc6"/>
<rect x="351.8" y="303.5" width="5.4" height="11.5" fill="#8cafc6"/>
<rect x="357.3" y="301.6" width="5.4" height="13.4" fill="#8cafc6"/>
<rect x="362.8" y="299.0" width="5.4" height="16.0" fill="#8cafc6"/>
<rect x="368.2" y="296.2" width="5.4" height="18.8" fill="#8cafc6"/>
<rect x="373.7" y="293.1" width="5.4" height="21.9" fill="#8cafc6"/>
<rect x="379.1" y="289.6" width="5.4" height="25.4" fill="#8cafc6"/>
<rect x="384.6" y="285.8" width="5.4" height="29.2" fill="#8cafc6"/>
<rect x="390.0" y="281.8" width="5.4" height="33.2" fill="#8cafc6"/>
<rect x="395.5" y="278.5" width="5.4" height="36.5" fill="#8cafc6"/>
<rect x="400.9" y="276.4" width="5.4" height="38.6" fill="#8cafc6"/>
<rect x="406.4" y="276.5" width="5.4" height="38.5" fill="#8cafc6"/>
<rect x="411.8" y="278.9" width="5.4" height="36.1" fill="#8cafc6"/>
<rect x="417.3" y="282.7" width="5.4" height="32.3" fill="#8cafc6"/>
<rect x="422.8" y="287.7" width="5.4" height="27.3" fill="#8cafc6"/>
<rect x="428.2" y="294.1" width="5.4" height="20.9" fill="#8cafc6"/>
<rect x="433.7" y="300.9" width="5.4" height="14.1" fill="#8cafc6"/>
<rect x="439.1" y="306.0" width="5.4" height="9.0" fill="#8cafc6"/>
<rect x="444.6" y="309.8" width="5.4" height="5.2" fill="#8cafc6"/>
<rect x="450.0" y="312.2" width="5.4" height="2.8" fill="#8cafc6"/>
<rect x="455.5" y="313.8" width="5.4" height="1.2" fill="#8cafc6"/>
<rect x="460.9" y="314.6" width="5.4" height="0.4" fill="#8cafc6"/>
<rect x="466.4" y="314.9" width="5.4" height="0.1" fill="#8cafc6"/>
<rect x="471.8" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="477.3" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="482.8" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="488.2" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="493.7" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="499.1" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="504.6" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="510.0" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="515.5" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="520.9" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="526.4" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="531.8" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<rect x="537.3" y="315.0" width="5.4" height="0.0" fill="#8cafc6"/>
<polyline points="60.0,315.0 65.5,315.0 70.9,315.0 76.4,315.0 81.8,315.0 87.3,315.0 92.7,315.0 98.2,315.0 103.6,315.0 109.1,315.0 114.5,315.0 120.0,314.9 125.5,314.8 130.9,314.2 136.4,312.9 141.8,309.7 147.3,303.8 152.7,294.0 158.2,280.2 163.6,263.1 169.1,245.0 174.5,228.5 180.0,216.3 185.5,210.0 190.9,210.0 196.4,215.4 201.8,224.8 207.3,236.3 212.7,248.5 218.2,260.1 223.6,270.6 229.1,279.5 234.5,286.8 240.0,292.7 245.5,297.3 250.9,300.8 256.4,303.5 261.8,305.6 267.3,307.2 272.7,308.4 278.2,309.2 283.6,309.9 289.1,310.3 294.5,310.6 300.0,310.8 305.5,310.9 310.9,310.8 316.4,310.7 321.8,310.4 327.3,310.0 332.7,309.4 338.2,308.6 343.6,307.7 349.1,306.4 354.5,304.8 360.0,302.9 365.5,300.5 370.9,297.7 376.4,294.6 381.8,291.2 387.3,287.7 392.7,284.4 398.2,281.8 403.6,280.4 409.1,280.4 414.5,282.3 420.0,285.9 425.5,290.9 430.9,296.5 436.4,302.1 441.8,306.8 447.3,310.3 452.7,312.6 458.2,313.9 463.6,314.6 469.1,314.9 474.5,315.0 480.0,315.0 485.5,315.0 490.9,315.0 496.4,315.0 501.8,315.0 507.3,315.0 512.7,315.0 518.2,315.0 523.6,315.0 529.1,315.0 534.5,315.0 540.0,315.0" fill="none" stroke="#970E53" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
<text x="540.0" y="204.0" text-anchor="end" font-size="12.5" fill="#004D80" font-family="Georgia,'Times New Roman',serif" >positions visitées par la chaîne (barres)</text>
<text x="540" y="220" font-size="12.5" fill="#970E53" text-anchor="end" font-family="Georgia,'Times New Roman',serif">loi de Boltzmann ∝ e<tspan dy="-6" font-size="9.5">−<tspan font-style="italic">E</tspan>/<tspan font-style="italic">kT</tspan></tspan><tspan dy="6"> (courbe)</tspan></text>
</svg>
</div>
<p class="legende">En haut, la règle sur un paysage d'énergie à deux vallées&nbsp;: la bille descend toujours, mais remonte parfois, d'autant plus facilement que la température est élevée. En bas, après 400&nbsp;000 pas, l'histogramme des positions visitées colle à la loi de Boltzmann.</p>

<details class="encadre">
<summary class="encadre-titre">pourquoi la loi stationnaire est bien celle de Boltzmann&nbsp;: l'équilibre détaillé</summary>

Une loi $\pi$ est stationnaire dès que le « trafic » entre deux états est le même dans les deux sens&nbsp;:

<p style="text-align:center;">$\pi(x)\,P(x,y)=\pi(y)\,P(y,x)\quad\text{pour tous } x, y.$</p>

C'est l'<b>équilibre détaillé</b> (la chaîne est dite <b>réversible</b>). En sommant sur $x$, on obtient $\sum\_x\pi(x)P(x,y)=\pi(y)\sum\_x P(y,x)=\pi(y)$, c'est-à-dire $\pi P=\pi$.

Vérifions-le pour Metropolis, avec une proposition symétrique (on propose $y$ depuis $x$ aussi souvent que $x$ depuis $y$). Supposons $E(y)>E(x)$&nbsp;: alors $P(x,y)=\text{(proposition)}\times\mathrm{e}^{-(E(y)-E(x))/kT}$ et $P(y,x)=\text{(proposition)}\times1$. D'où

<p style="text-align:center;">$\pi(x)P(x,y)=\dfrac{\mathrm{e}^{-E(x)/kT}}{Z}\,\mathrm{e}^{-(E(y)-E(x))/kT}\times\text{(prop.)}=\dfrac{\mathrm{e}^{-E(y)/kT}}{Z}\times\text{(prop.)}=\pi(y)P(y,x).$</p>

L'équilibre détaillé est satisfait&nbsp;: la loi de Boltzmann est stationnaire, et si la chaîne est irréductible et apériodique, elle converge vers elle. C'est une version microscopique du principe d'équilibre des réactions chimiques&nbsp;: à l'équilibre, chaque processus est exactement compensé par son inverse.
</details>

En pratique, une simulation se déroule en deux temps.

<ul>
<li><b>La thermalisation.</b> La configuration de départ est arbitraire, donc atypique. On laisse d'abord tourner la chaîne sans rien mesurer, le temps qu'elle « oublie » son point de départ et rejoigne la loi stationnaire. Combien de temps&nbsp;? C'est exactement la question du temps de mélange, celle des sept battements du jeu de cartes.</li>
<li><b>La mesure.</b> On accumule ensuite les valeurs de $A$. Mais les configurations successives sont très corrélées&nbsp;: mille mesures consécutives ne valent pas mille tirages indépendants. Si la chaîne met $\tau$ pas à se décorréler, $n$ mesures n'en valent qu'environ $\frac{n}{2\tau}$, et l'incertitude sur la moyenne décroît comme $\sqrt{2\tau/n}$ au lieu de $1/\sqrt n$.</li>
</ul>

Tout l'art du MCMC consiste à garder ces deux durées raisonnables. Nous allons voir sur un exemple qu'elles peuvent exploser.

### Le modèle d'Ising et sa transition de phase

Le terrain de jeu favori de cet algorithme est le **modèle d'Ising**, le plus simple des aimants. Sur une grille, chaque site porte un spin qui pointe vers le haut ($+1$) ou vers le bas ($-1$). Deux voisins alignés abaissent l'énergie&nbsp;:

<p style="text-align:center;">
$\displaystyle E=-J\sum_{\text{voisins } i,j}\sigma_i\,\sigma_j .$
</p>

Deux tendances s'affrontent. L'énergie pousse les spins à s'aligner tous dans le même sens (un aimant)&nbsp;; l'agitation thermique les pousse au désordre. Qui l'emporte&nbsp;?

Pour appliquer Metropolis, la modification proposée est la plus simple possible&nbsp;: **retourner un seul spin**, choisi au hasard. Tout le charme du modèle est que la variation d'énergie ne dépend que de ses quatre voisins. Les seuls termes de $E$ où figure $\sigma\_i$ sont $-J\sigma\_i\times(\text{somme des quatre voisins})$, et ils changent de signe quand $\sigma\_i$ se retourne&nbsp;:

<p style="text-align:center;">
$\displaystyle \Delta E=2J\,\sigma_i\,(\sigma_{\text{haut}}+\sigma_{\text{bas}}+\sigma_{\text{gauche}}+\sigma_{\text{droite}}).$
</p>

Il n'y a que cinq cas possibles, selon le nombre de voisins avec lesquels le spin est d'accord (on prend $J{=}k{=}1$)&nbsp;:

<div class="tableau-large">

| voisins alignés avec le spin | $\Delta E$ si on le retourne | probabilité d'acceptation |
|:--|:--|:--|
| $0$ ou $1$ (il est en minorité) | $-8$ ou $-4$ | $1$ |
| $2$ (égalité) | $0$ | $1$ |
| $3$ | $+4$ | $\mathrm{e}^{-4/T}$ |
| $4$ (il est en plein accord) | $+8$ | $\mathrm{e}^{-8/T}$ |

</div>

À $T=1{,}5$, ces deux dernières probabilités valent $7\\,\\%$ et $0{,}5\\,\\%$&nbsp;: un spin entouré de ses semblables ne bouge presque jamais. À $T=4$, elles valent $37\\,\\%$ et $14\\,\\%$&nbsp;: tout s'agite.

Le programme qui anime la figure ci-dessous tient alors en une dizaine d'instructions. En voici le cœur (en JavaScript, à peine simplifié)&nbsp;:

<div class="code-ising">

```js
// s : grille de N×N cases valant +1 ou -1
// T : température
function balayage() {
  // un « balayage » = N² tentatives
  for (let k = 0; k < N * N; k++) {
    // 1. un site au hasard
    const i = hasard(N), j = hasard(N);
    // 2. somme des 4 voisins
    //    (le « % N » referme la grille)
    const voisins = s[(i + 1) % N][j]
                  + s[(i + N - 1) % N][j]
                  + s[i][(j + 1) % N]
                  + s[i][(j + N - 1) % N];
    // 3. coût du retournement
    const dE = 2 * s[i][j] * voisins;
    // 4. règle de Metropolis
    if (dE <= 0 || Math.random() < Math.exp(-dE / T))
      s[i][j] = -s[i][j];   // accepté
    // sinon : refusé, on ne change rien
  }
}
```

</div>

Quelques commentaires sur ce code.

<ul>
<li><b>Aucune physique n'est « programmée »</b>&nbsp;: ni domaines, ni température critique, ni transition. Il n'y a que la règle locale. Tout ce que l'on voit émerger à l'écran est une conséquence collective de ces quelques lignes.</li>
<li><b>La grille est refermée sur elle-même</b>&nbsp;: grâce au reste de la division par $N$, le voisin de droite de la dernière colonne est la première colonne, et de même verticalement. La grille est donc un tore, sans bord.</li>
<li><b>L'unité de temps est le balayage</b>&nbsp;: $N^2=25\,600$ tentatives, soit en moyenne une par spin. La figure en effectue deux entre deux images, donc une centaine par seconde.</li>
<li><b>Le test <code>Math.random() &lt; p</code></b> est la façon standard de réaliser un évènement de probabilité $p$. (Le vrai programme calcule à l'avance $\mathrm{e}^{-4/T}$ et $\mathrm{e}^{-8/T}$, les deux seules valeurs utiles, au lieu d'appeler l'exponentielle des millions de fois par seconde.)</li>
<li><b>La mesure</b>&nbsp;: à chaque image, on calcule l'aimantation par spin $m=\frac{1}{N^2}\sum_i\sigma_i$, et le point rouge affiche $|m|$, légèrement lissé sur les dernières images.</li>
</ul>

Faites l'expérience&nbsp;: la grille de $160\times160$ spins ci-dessous évolue selon cette règle, en direct.

<div class="ising">
<canvas id="is-c" width="160" height="160" aria-label="Simulation du modèle d'Ising : chaque pixel est un spin, bleu vers le haut, clair vers le bas."></canvas>
<svg id="is-g" viewBox="0 0 300 250" role="img" aria-label="Aimantation en fonction de la température : la courbe exacte d'Onsager, nulle au-dessus de la température critique ; le point rouge est la mesure en direct." style="width:min(300px,100%);height:auto;">
<line x1="46.0" y1="198.0" x2="282.0" y2="198.0" stroke="#cbd5e1" stroke-width="1" />
<text x="40.0" y="202.0" text-anchor="end" font-size="11.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >0</text>
<line x1="46.0" y1="108.0" x2="282.0" y2="108.0" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/>
<text x="40.0" y="112.0" text-anchor="end" font-size="11.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >0,5</text>
<line x1="46.0" y1="18.0" x2="282.0" y2="18.0" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/>
<text x="40.0" y="22.0" text-anchor="end" font-size="11.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >1</text>
<text x="46.0" y="214.0" text-anchor="middle" font-size="11.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >1</text>
<text x="124.7" y="214.0" text-anchor="middle" font-size="11.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >2</text>
<text x="203.3" y="214.0" text-anchor="middle" font-size="11.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >3</text>
<text x="282.0" y="214.0" text-anchor="middle" font-size="11.5" fill="#64748b" font-family="Georgia,'Times New Roman',serif" >4</text>
<text x="282.0" y="231.0" text-anchor="end" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" >température <tspan font-style="italic">T</tspan></text>
<text x="16.0" y="108.0" text-anchor="middle" font-size="12" fill="#334155" font-family="Georgia,'Times New Roman',serif" transform="rotate(-90 16 108.0)">aimantation |m|</text>
<polyline points="46.0,18.1 46.3,18.1 46.7,18.1 47.0,18.1 47.3,18.1 47.7,18.2 48.0,18.2 48.3,18.2 48.7,18.2 49.0,18.2 49.3,18.2 49.7,18.2 50.0,18.2 50.3,18.2 50.7,18.2 51.0,18.2 51.3,18.2 51.7,18.2 52.0,18.2 52.3,18.2 52.7,18.3 53.0,18.3 53.3,18.3 53.7,18.3 54.0,18.3 54.3,18.3 54.7,18.3 55.0,18.3 55.3,18.3 55.7,18.3 56.0,18.3 56.4,18.3 56.7,18.4 57.0,18.4 57.4,18.4 57.7,18.4 58.0,18.4 58.4,18.4 58.7,18.4 59.0,18.4 59.4,18.4 59.7,18.5 60.0,18.5 60.4,18.5 60.7,18.5 61.0,18.5 61.4,18.5 61.7,18.5 62.0,18.5 62.4,18.6 62.7,18.6 63.0,18.6 63.4,18.6 63.7,18.6 64.0,18.6 64.4,18.7 64.7,18.7 65.0,18.7 65.4,18.7 65.7,18.7 66.0,18.7 66.4,18.8 66.7,18.8 67.0,18.8 67.4,18.8 67.7,18.8 68.0,18.8 68.4,18.9 68.7,18.9 69.0,18.9 69.4,18.9 69.7,18.9 70.0,19.0 70.4,19.0 70.7,19.0 71.0,19.0 71.4,19.1 71.7,19.1 72.0,19.1 72.4,19.1 72.7,19.2 73.0,19.2 73.4,19.2 73.7,19.2 74.0,19.3 74.4,19.3 74.7,19.3 75.1,19.3 75.4,19.4 75.7,19.4 76.1,19.4 76.4,19.5 76.7,19.5 77.1,19.5 77.4,19.5 77.7,19.6 78.1,19.6 78.4,19.6 78.7,19.7 79.1,19.7 79.4,19.7 79.7,19.8 80.1,19.8 80.4,19.8 80.7,19.9 81.1,19.9 81.4,20.0 81.7,20.0 82.1,20.0 82.4,20.1 82.7,20.1 83.1,20.1 83.4,20.2 83.7,20.2 84.1,20.3 84.4,20.3 84.7,20.4 85.1,20.4 85.4,20.4 85.7,20.5 86.1,20.5 86.4,20.6 86.7,20.6 87.1,20.7 87.4,20.7 87.7,20.8 88.1,20.8 88.4,20.9 88.7,20.9 89.1,21.0 89.4,21.0 89.7,21.1 90.1,21.1 90.4,21.2 90.7,21.2 91.1,21.3 91.4,21.3 91.7,21.4 92.1,21.5 92.4,21.5 92.7,21.6 93.1,21.6 93.4,21.7 93.8,21.8 94.1,21.8 94.4,21.9 94.8,22.0 95.1,22.0 95.4,22.1 95.8,22.2 96.1,22.2 96.4,22.3 96.8,22.4 97.1,22.4 97.4,22.5 97.8,22.6 98.1,22.7 98.4,22.7 98.8,22.8 99.1,22.9 99.4,23.0 99.8,23.1 100.1,23.1 100.4,23.2 100.8,23.3 101.1,23.4 101.4,23.5 101.8,23.6 102.1,23.7 102.4,23.7 102.8,23.8 103.1,23.9 103.4,24.0 103.8,24.1 104.1,24.2 104.4,24.3 104.8,24.4 105.1,24.5 105.4,24.6 105.8,24.7 106.1,24.8 106.4,24.9 106.8,25.0 107.1,25.1 107.4,25.3 107.8,25.4 108.1,25.5 108.4,25.6 108.8,25.7 109.1,25.8 109.4,25.9 109.8,26.1 110.1,26.2 110.4,26.3 110.8,26.4 111.1,26.6 111.4,26.7 111.8,26.8 112.1,27.0 112.5,27.1 112.8,27.3 113.1,27.4 113.5,27.5 113.8,27.7 114.1,27.8 114.5,28.0 114.8,28.1 115.1,28.3 115.5,28.4 115.8,28.6 116.1,28.8 116.5,28.9 116.8,29.1 117.1,29.3 117.5,29.4 117.8,29.6 118.1,29.8 118.5,30.0 118.8,30.2 119.1,30.3 119.5,30.5 119.8,30.7 120.1,30.9 120.5,31.1 120.8,31.3 121.1,31.5 121.5,31.7 121.8,32.0 122.1,32.2 122.5,32.4 122.8,32.6 123.1,32.9 123.5,33.1 123.8,33.3 124.1,33.6 124.5,33.8 124.8,34.1 125.1,34.3 125.5,34.6 125.8,34.9 126.1,35.1 126.5,35.4 126.8,35.7 127.1,36.0 127.5,36.3 127.8,36.6 128.1,36.9 128.5,37.2 128.8,37.5 129.1,37.8 129.5,38.2 129.8,38.5 130.1,38.9 130.5,39.2 130.8,39.6 131.2,40.0 131.5,40.3 131.8,40.7 132.2,41.1 132.5,41.6 132.8,42.0 133.2,42.4 133.5,42.9 133.8,43.3 134.2,43.8 134.5,44.3 134.8,44.8 135.2,45.3 135.5,45.9 135.8,46.4 136.2,47.0 136.5,47.6 136.8,48.2 137.2,48.9 137.5,49.5 137.8,50.2 138.2,51.0 138.5,51.7 138.8,52.5 139.2,53.3 139.5,54.2 139.8,55.1 140.2,56.0 140.5,57.1 140.8,58.1 141.2,59.3 141.5,60.5 141.8,61.8 142.2,63.2 142.5,64.8 142.8,66.4 143.2,68.3 143.5,70.4 143.8,72.8 144.2,75.6 144.5,78.9 144.8,83.0 145.2,88.7 145.5,97.7 145.8,198.0 145.8,198.0 282.0,198.0" fill="none" stroke="#004D80" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" />
<line x1="145.8" y1="18.0" x2="145.8" y2="198.0" stroke="#970E53" stroke-width="1" stroke-dasharray="4 3"/>
<text x="149.8" y="30" font-size="12" fill="#970E53" font-family="Georgia,'Times New Roman',serif"><tspan font-style="italic">T</tspan><tspan dy="3" font-size="9">c</tspan><tspan dy="-3"> ≈ 2,27</tspan></text>
<line x1="46" y1="227" x2="64" y2="227" stroke="#004D80" stroke-width="2"/>
<text x="70" y="231" text-anchor="start" font-size="12" fill="#004D80" font-family="Georgia,'Times New Roman',serif">valeur exacte</text>
<line id="is-tl" x1="0" y1="18" x2="0" y2="198" stroke="#334155" stroke-width="1" stroke-opacity="0.35"/>
<circle id="is-dot" cx="0" cy="0" r="6" fill="#970E53" stroke="#fff" stroke-width="1.5"/>
</svg>
</div>
<div class="fig-commandes"><span>température&nbsp;: <span style="font-style:italic">T</span> = <span id="is-tv">2,00</span></span> <input type="range" id="is-t" min="1" max="4" step="0.01" value="2" aria-label="Température"> <button type="button" id="is-tc">aller à <span style="font-style:italic">T</span><sub>c</sub></button></div>
<div class="fig-commandes"><button type="button" id="is-rand">Tout désordonner</button> <button type="button" id="is-up">Tout aligner</button> <button type="button" id="is-pause">❚❚ Pause</button> <button type="button" id="is-vite" aria-pressed="false">Accélérer ×10</button> <span>balayages&nbsp;: <span id="is-n">0</span></span></div>
<p class="legende">Chaque pixel est un spin (bleu vers le haut, clair vers le bas). Le curseur règle la température (avec $J{=}k{=}1$). Le point rouge est l'aimantation mesurée, comparée à la valeur exacte. Partez du désordre à basse température&nbsp;: des domaines se forment et grossissent lentement (le bouton « Accélérer » fait défiler le temps dix fois plus vite). Placez-vous à $T_c$&nbsp;: des amas de toutes tailles apparaissent. Au-dessus, le désordre l'emporte.</p>

Il y a une **température critique**, $T\_c=\frac{2J}{k\ln(1+\sqrt2)}\approx2{,}27\\,J/k$. En dessous, une **aimantation spontanée** apparaît&nbsp;: une majorité de spins s'alignent d'eux-mêmes, sans champ extérieur. Au-dessus, elle est nulle. C'est une véritable **transition de phase**, celle d'un aimant qui perd son aimantation quand on le chauffe au-delà de son point de Curie (voir la page [Transitions de phase](../../../physique/phistat/chgt/)). Kramers et Wannier avaient localisé $T\_c$ dès 1941 par un argument de symétrie, et Lars Onsager a résolu le modèle exactement en 1944, un tour de force&nbsp;; mais pour presque tous les autres modèles, seule la simulation par MCMC donne accès aux propriétés de la transition.

### Quand l'aimantation reste bloquée&nbsp;: domaines et bandes

Faites l'essai&nbsp;: réglez $T=1{,}5$, bien en dessous de $T\_c$, et cliquez sur « Tout désordonner ». La courbe exacte annonce $|m|\approx0{,}99$. Or, une fois sur trois environ, le point rouge se fige à une valeur quelconque ($0{,}2$, $0{,}4$…) et n'en bouge plus. **Ce n'est pas un bug.**

Il faut bien distinguer deux choses. La courbe d'Onsager décrit l'**équilibre**, c'est-à-dire la loi stationnaire, la limite $t\to\infty$ de la chaîne. Ce que montre l'écran, c'est la **dynamique**&nbsp;: le chemin que suit la chaîne pour s'y rendre depuis un état de départ très atypique. Et ce chemin passe par deux étapes.

<div class="trempe">
<figure><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgAQMAAACxAfVuAAAABlBMVEXz5uwATYClM6zvAAAFCUlEQVR42nWXsY7kxhGGv+4hliP4gCFkAz5AJ3OcKdzwAAdD2KEAw2/gfQHlCmwNDQd2Zr2Bzm9wD2Dg+iBZCnUvYF1bMuANDIk6GFjuLoe/g+puclYwEw6L1cWuv//6qwYnDWxJ11GS5Ik8YoTlBUCraXlQ8oSJhrOrevkVMPDgajWW3+6FbiTBbm3MMRtGgO7/L5ckzSClz1wUo3fF7Q5kv/x5Ln1J4r5Pb1NGwTuoOmBe3AM7SdGd5Y5vgEZnm+xpJQ24HmCbPGklRR4sByhGByA4SDpPc8Z3xcdZuuO3FiX5DdSSNKRE7HqEnZbzFBg2+aX3a0fL9dVqeRCoY4KTNyAddM5FoEoxE5CNj7xcx/yoo47sDeUqe3b8GRp4BrznwY6YjwH4GojeHsNwKKhsLm35pt+FTKlIQBJslNDF/VufyoPgCQlI/OP4GUhzZvUEhpMT8gmSU5XdYbZTYOGZh4kLALZTPi7/gNefmPHuzGjnpPHKPimNmaBotH28loa10f1FkvTdABt9J4lT2LOTpBuFnC8CfpH5D0fpKOZSu3c4nHQj+TdAAOBz29QW/ELDLrMC/zzbXiwJevbFcQVILDWxRik5ddDYEcSE0jQww2AVt0/G6r98BnBl1EppfCOA+ktJURnk0z8AaqMJH1v12B7a1/fzr4P8FdQr5Oe7twMVsCXugWaA/fcNXn4ALKsh3Wf8Y1b69ZQBeMZYHSUppHqNQFvVz98vjlviX4HrpIMKdLC1iqxXdQS3nAC2D2jj+QGX/IN72iHwyyK4+g9UODv7Nns28KNeCctVzKZJmpWOY8LDfvBJTuxe8QY6k8fel+WvSin0S8wAp6uK0WRApQI/vKo1ADsl4wQ00Yzt2gjZc7VPx8QAfL9GSUDTQ3Vny4ffmRZII7ChlaShAfDJuJY15hNcdDDT/kk6Div17YGWgzQk4h7TYW+SsXhG8CfiQveGzJfa4gDslFe5T2Y6uExak0LVH+U8a0k3EQ/c/SznOT3stFBZucci/ufkWaqYx0aSiL9eU6niX/2yYxNman0qBTwMTQdUOAfqAmw9vVX1hO963CnAuFq9UXBCCnvPe8uX9hcCQvRU50xu+itoDhm4H+t+MzW1RvwQzzpmwqgdD7nRSxM7jXj2dbDX70LqZ97qdwP8Cqi45NqMT3g37zWWUFNTWu5wVA/8VJqeliHi1lhZm0Y/SjOIpiLp7g9/P6tSN5s0/FFZ2Duwxq2wKUZ8Q+LNT9LKa1PBnV5ozm1BMWWkUDJkgVyarQMYP/NG5tyjbhO8m3tpopa+TFOBNxLZ9aZfePBOQnd20pSNW0kjO4HTmDgFkgL1DOj5Kpw64PXP6R04AZdIM5WTeg5l5KAvCX2RytkNHBSBrKxpn68A3KtVT3EDtQK4ZRryZaSx3h2A4HnsqUK05t0QwMG2nZvNC0uBt40Q/jd7hvllUu8PJsvHH+dUe0e9pd/TUUe+0bTNXelWCvBb+Sf4MhdcJC30aW7zaTTYwwBpJrk1WdAAB/kE6kXI7WMLHk7X1mhHw3f84XSxicRsXCosLjrfnY3f3kT+b2yL9948Z2YuzDixxIQ7LkvwYrx2oH+WmCOg5pk6Nvs+q+MANG9BKzgq0soHtsBwA9yXLS0K9vXnmYh2hhXAAbB1mIpbmXgOUt/qDJCZaIqdPK297XdSOCob04m2+R9KBmIscz/SzNPyqeLpUl0tO/4fxyEu/zA/vgQAAAAASUVORK5CYII=" width="160" height="160" alt="Grille de spins après 20 balayages"><figcaption>20 balayages&nbsp;: une mosaïque de petits domaines</figcaption></figure><figure><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgAQMAAACxAfVuAAAABlBMVEXz5uwATYClM6zvAAADNElEQVR42o1XS27bQAx9ooXYQANYN4iP0GV21VV6EqsnaBc9QJc9QleNbhJ3152FIECUQJ7XBefDGY2DzsYahhySj4+cCTgCACAAsL2QJAVe+CX9CeAJaW3pNU8AepW1+jPr7053C3UnEwD88uYH77QzR+KUIvHG4UgVzv57iRbnyYZ0cSQpXfMtCe+l0eBpVO80eJBLJSNzfvQ+pUiABaCe6YCQ/kbNG4ISNTdLArAtz8xT0W8BmkyrTfhXzAHgPheyrtkEzVsvJV0Tz9jH3Juj5hRqmnsfYw1IWugePJ5BeINhH0E2xNlb2pSLtkhNDAkTgD5QZq25oQuacR1uFcdgbkkXzLudJYMvz7SCLlAxfZCcK7TJ1wgA50LzxQMym+Cj+d88yNKR0WxilBej2QfjA0keo6OD8ugYzWegP2Xsi3jeBuRfKHD4CQB4TgikOLXKHiUx6Bjo+jnY7bji0hyo/j697WzIhZ1mlgsnwHnhuDpP+Snqd28Kt4PTxukiIL9Rkha2GsbcCD8O3twV0+ZMiu3s1jsTm62WgwFN34iT0/bl6xx6sm2+hpBMH/mOyZvr5gqeXpgw2gWUhQmGOTBSnlJriAW7pCfrjiasugjyw3IBwFMZpwOmD5iisAcADug26KIwpTBkuzbVaMxmrKqWXPL2tj53RUYLrq3tmQy3QVyfyEfSrQA5AEaYroVJsPb0XXB99dHRhRGlMeO8rA2mGhm6fKtcKjXHGpO8Zl5bZWcxd40waR6ZXSUxI/IaaVusZ60sq2ExQnxe0eDZm08W4t3qcr7z3pe8aidPGymKCUhsVgCHsdJxf2ptKDXhBW/m9hVbjpPfel8cUL9Ek+a764Ek55rmK0TboTfCc61GU837XNRoqL1lyGM2T1OaSw0lwUafMf45hx5A81nHenj0KPKdZMD047pjcKQj6TtujEE2/3UfDWn22bN12jjx42YDoAl9lT/q9FkYB4sFqwnDKiOfHNYRLbU4WzldDb7LnnXhcZ+P7/z5uH2sCcs5f6M1yFAa3kzWqTea7BkTmJDidPXgJbsSAEBkcKkY4QSOpi3jA3Is/r/Ifdqr3FZzdgAw/wPwMR3OTU7jlgAAAABJRU5ErkJggg==" width="160" height="160" alt="Grille de spins après 200 balayages"><figcaption>200 balayages&nbsp;: les domaines ont grossi</figcaption></figure><figure><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgAQMAAACxAfVuAAAABlBMVEXz5uwATYClM6zvAAADD0lEQVR42pWXTW7TUBDHf55YqheVYiEkWCDVR+gJqFeI47BEYoHhBHCD3oQgcYDeoGHHAlFTdREix8Ninp03z6+UPilKPJ7vj/+80NNgp4W1qqoqPdE5MaLMjABvwvcWoAKg6AJnTIzEAXaBWKEAUpeRzprfAMIQkeyDzI/QT3pkepyUHonz2eCZFi5NZ29f0ldeAVvg0ol/sTA3GZ0W+3wSQxZtF/wUgNdRtMHY5EC9ypVjlXO+BBiS2Ad7kyQEgFupvZ8tkOgcxxboZfZ74oVagIGimynF0sY7VdU+sV7ONeqyQq1PXV9Aoc42fJfwI5avVxlNf7z1wCKuwgfQpD+AC1W97qVcqGyuZCpYbF6chykxemqIrNeFVdNnSYNV2R1pfV6n6arEpc9K+0OSEchNB7BjmzQDULERl5Iw+1KkzRp0pnpbURhTtblWTIhNjmhd0TwsHhryckEcxpizBD5BKTFxAE5zFi5sCv/DeXINtl1W85/inQ/cgGXjiQEY/AApwMEH1WZ6NeZ0SQfufC0Ka8/Ew0BM4MJHJACFGFRLGHzXEGU17l0iUuANULfzhsZknAB4ZS3vxU+W4h2Dh+2Yc8yV47aWGJXMx95nxNbmTy9uM/XEE5tc3XM1WhnIqMgCPHNtk1boTEOHZFZUNsyCGD9P3wZqAoDBerSx7h4x2qF4ci9X6zZc1nk/hpUVU52WdRTmeES5ZLIQWNkiH7K5c4baaW4EeDqB6thnarO+UVU9pA12sIGNl5nVuP8sGrVGGZpH2oAdH7nnrEdVVe0E3z+bxT46LyyAKKK2+pY6Dpu5CSbO85hjApZtksYRsKvb/n60oRCepyFosjTeq6ruGo+EqjqmIDAZER48Lw0EWE7s7jGQviTtZvwsjwN/+kLi2xfNFthvxeVZG6BCiO9+f3I74MQ6OYNWI9LFmR6WeYdC9WaxJooRRvkgZYy4YYd7TmvQrxlQ/pWgtc3cdYyUx38Ti8wf0uureXAQN6LRHf+4n55p5u59pnpQVWkSSBRgebeJqjm/uzIJWTj/F5y7oywFReErAAAAAElFTkSuQmCC" width="160" height="160" alt="Grille de spins après 4000 balayages"><figcaption>4000 balayages&nbsp;: deux bandes, et plus rien ne bouge</figcaption></figure>
</div>
<p class="legende">Une trempe à $T=1{,}5$ depuis le désordre complet, sur la grille de $160\times160$. Le système a choisi « haut » dans une région et « bas » dans une autre&nbsp;; les deux bandes font le tour de la grille et l'aimantation reste bloquée vers $0{,}4$ au lieu de $0{,}99$.</p>

**Première étape&nbsp;: la croissance des domaines.** Juste après la trempe, chaque spin s'aligne sur ses voisins immédiats. Mais rien ne dit à une région de choisir « haut » plutôt que « bas »&nbsp;: les deux choix sont équivalents, et des régions éloignées choisissent indépendamment. D'où une mosaïque de petits domaines. Ensuite, seules les **parois** entre domaines évoluent, et leur moteur est la **courbure**&nbsp;: un spin situé sur une bosse de la paroi a plus de voisins adverses que de voisins amis, il bascule volontiers, et la bosse se résorbe. Les petits domaines, très courbés, fondent au profit des gros. La taille typique des domaines croît comme la racine carrée du temps, $\ell(t)\propto\sqrt t$ (loi de Lifshitz, Allen et Cahn)&nbsp;: pour doubler la taille des domaines, il faut quatre fois plus de balayages. Pendant toute cette phase, les domaines « haut » et « bas » occupent à peu près la même surface, et $|m|$ reste faible.

**Seconde étape&nbsp;: la loterie finale.** Quand les domaines atteignent la taille de la grille, deux issues sont possibles.

<ul>
<li>Un domaine finit par englober l'autre, dont il ne reste qu'une île&nbsp;; celle-ci, courbée, rétrécit et disparaît. L'aimantation rejoint la courbe exacte.</li>
<li>Ou bien un domaine parvient à <b>faire le tour de la grille</b> (rappelez-vous&nbsp;: c'est un tore). On obtient deux bandes, séparées par deux parois <b>droites</b>. Or une paroi droite n'a plus de courbure, donc plus de moteur&nbsp;: chacun de ses spins a trois voisins amis contre un adverse, et le retourner coûte $\Delta E=+4$. Rien ne pousse la paroi dans un sens plutôt que dans l'autre. Le système est piégé, et la valeur de $|m|$ ne reflète que la largeur des bandes, fixée par le hasard de la trempe.</li>
</ul>

Ce piège est bien connu des physiciens. À température nulle, où l'on n'accepte jamais de hausse d'énergie, les bandes sont figées **pour toujours**, et l'on a montré (Spirin, Krapivsky et Redner, 2001) qu'environ une trempe sur trois finit ainsi sur un tore carré. Cette proportion se calcule même exactement, grâce à un lien inattendu avec la théorie de la percolation. À température non nulle, les bandes ne sont pas éternelles&nbsp;: les parois fluctuent, errent comme des marcheurs ivres, et finissent par se rencontrer et s'annihiler. Mais cette marche au hasard est d'une lenteur désespérante&nbsp;: sur seize essais numériques à $T=1{,}5$, cinq étaient en bandes après $4000$ balayages, et trois l'étaient encore après $20\\,000$, soit près de trois minutes de l'animation en vitesse normale. Pour une grille de côté $L$, le temps de survie des bandes croît comme $L^3$, quand la croissance des domaines n'en demande que $L^2$.

Deux expériences pour s'en convaincre.

<ul>
<li>À $T=1{,}5$, cliquez sur <b>« Tout aligner »</b>&nbsp;: le point rouge se pose sur la courbe en un instant, et y reste. L'état d'équilibre est bien celui qu'annonce Onsager&nbsp;; c'est seulement le chemin depuis le désordre qui est semé d'embûches.</li>
<li>Une fois les bandes installées, <b>réchauffez</b> vers $T\approx2$&nbsp;: les parois deviennent rugueuses et mobiles, et les bandes finissent par disparaître bien plus vite. (Remarquez au passage que l'aimantation d'équilibre n'est pas $1$&nbsp;: à $T=2$, elle vaut $0{,}91$, car l'agitation thermique retourne en permanence quelques spins.)</li>
</ul>

Pour qui utilise le MCMC, la leçon est sévère. Imaginez que vous ne connaissiez pas la solution d'Onsager&nbsp;: une simulation bloquée dans un état en bandes a toutes les apparences d'une simulation qui a convergé. Les mesures sont stables, les fluctuations faibles, et la valeur obtenue est fausse. **Rien, dans une chaîne de Markov, ne signale qu'elle n'a pas encore atteint sa loi stationnaire.** D'où les précautions d'usage&nbsp;: lancer plusieurs chaînes depuis des états de départ très différents (ici, l'ordre et le désordre) et vérifier qu'elles donnent la même chose&nbsp;; refroidir progressivement plutôt que brutalement (c'est l'idée du <em>recuit simulé</em>).

Les mathématiciens ont donné à cette difficulté une forme précise. En dessous de $T\_c$, le temps de mélange de cette dynamique sur une grille de côté $L$ croît **exponentiellement** avec $L$ (pour passer d'une majorité de « haut » à une majorité de « bas », il faut créer une paroi qui traverse toute la grille, ce qui coûte une énergie proportionnelle à $L$). Au-dessus de $T\_c$, il est au contraire très court, de l'ordre de $\ln L$ balayages. Et exactement à $T\_c$, il croît comme une puissance de $L$&nbsp;: c'est le **ralentissement critique**. Les amas de toutes tailles que l'on voit à l'écran évoluent d'autant plus lentement qu'ils sont grands, et le temps de décorrélation $\tau$ croît à peu près comme $L^{2{,}2}$&nbsp;: précisément là où la physique est la plus intéressante, l'algorithme est le plus lent. On retrouve la question des sept battements&nbsp;: la loi stationnaire existe, mais la chaîne peut mettre un temps démesuré à l'atteindre. Le temps de mélange est le talon d'Achille du MCMC, et l'objet même du livre de Levin et Peres.

Le remède, quand il existe, consiste à changer de chaîne tout en gardant la même loi stationnaire. Plutôt que de retourner les spins un par un, les algorithmes **d'amas** (Swendsen et Wang en 1987, Wolff en 1989) retournent d'un coup des paquets entiers de spins alignés, choisis de façon à respecter l'équilibre détaillé&nbsp;: le ralentissement critique disparaît presque complètement. Même loi $\pi$, autre matrice de transition, et un temps de mélange sans commune mesure&nbsp;: toute la théorie de cette page est là.

<details class="encadre">
<summary class="encadre-titre">Los Alamos, 1953</summary>
<p>L'algorithme est publié en 1953 par Nicholas Metropolis, Arianna et Marshall Rosenbluth, Augusta et Edward Teller, sous le titre <em>Equation of State Calculations by Fast Computing Machines</em>. Il s'agit de calculer les propriétés d'un fluide de disques durs sur MANIAC, l'un des premiers ordinateurs, construit à Los Alamos pour les calculs des armes nucléaires. Selon les témoignages ultérieurs, l'essentiel du travail revient aux Rosenbluth&nbsp;: Arianna Rosenbluth écrivit le programme, Metropolis dirigeait la machine et signa en premier. En 1970, le statisticien W.&nbsp;K. Hastings généralise la méthode à des propositions non symétriques&nbsp;: c'est l'algorithme de Metropolis-Hastings, aujourd'hui au cœur des statistiques bayésiennes, de la cosmologie à la génétique.</p>
</details>

## Exercices

<details class="exercice">
<summary class="exercice-titre">Chaînes finies&nbsp;: trois exercices</summary>
<p><b>1. Une machine en panne.</b> Chaque jour, une machine est en marche (M) ou en panne (R). Si elle est en marche, elle tombe en panne le lendemain avec probabilité $0{,}1$. Si elle est en panne, elle est réparée dans la nuit avec probabilité $0{,}5$.</p>
<p>(a) Écrire la matrice de transition $P$. (b) Calculer la loi stationnaire $\pi$. (c) Quel est le temps moyen de retour à l'état R, en partant d'un jour de panne&nbsp;? (d) La machine est en marche aujourd'hui&nbsp;: quelle est la probabilité qu'elle soit en panne après-demain&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>(a) Avec l'ordre (M, R), $P=\begin{pmatrix}0{,}9&0{,}1\\0{,}5&0{,}5\end{pmatrix}$.</p>
<p>(b) À l'équilibre, ce qui quitte M compense ce qui quitte R&nbsp;: $0{,}1\,\pi(\mathrm M)=0{,}5\,\pi(\mathrm R)$, soit $\pi(\mathrm R)=\frac15\pi(\mathrm M)$. Avec $\pi(\mathrm M)+\pi(\mathrm R)=1$, on obtient $\pi=\left(\frac56,\frac16\right)$&nbsp;: la machine est en panne un jour sur six.</p>
<p>(c) D'après la formule de Kac, le temps moyen de retour à R est $1/\pi(\mathrm R)=6$ jours.</p>
<p>(d) Partant de $\mu_0=(1,0)$, on a $\mu_1=(0{,}9\,;0{,}1)$ puis $\mu_2=\mu_1P=(0{,}9\times0{,}9+0{,}1\times0{,}5\,;\,0{,}9\times0{,}1+0{,}1\times0{,}5)=(0{,}86\,;0{,}14)$. La probabilité cherchée est $0{,}14$.</p>
</details>
<p><b>2. Marcher sur un chemin.</b> Un marcheur se déplace sur le graphe A&ndash;B&ndash;C&ndash;D (quatre sommets alignés, trois arêtes). À chaque pas, il choisit un voisin au hasard, avec la même probabilité.</p>
<p>(a) Calculer sa loi stationnaire avec la formule $\pi(s)=\frac{d(s)}{2|A|}$. (b) Quel est le temps moyen de retour en A&nbsp;? en B&nbsp;? (c) Partant de A, la loi de la position à l'instant $t$ converge-t-elle&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>(a) Les degrés valent $1,2,2,1$ et le graphe a $3$ arêtes, donc $2|A|=6$ et $\pi=\left(\frac16,\frac13,\frac13,\frac16\right)$.</p>
<p>(b) Par la formule de Kac, $1/\pi(\mathrm A)=6$ et $1/\pi(\mathrm B)=3$. Pour A, on peut le vérifier à la main&nbsp;: le marcheur va en B au premier pas, puis le temps moyen $h_{\mathrm B}$ pour atteindre A depuis B vérifie $h_{\mathrm B}=1+\frac12h_{\mathrm C}$, $h_{\mathrm C}=1+\frac12h_{\mathrm B}+\frac12h_{\mathrm D}$, $h_{\mathrm D}=1+h_{\mathrm C}$. On trouve $h_{\mathrm C}=3+h_{\mathrm B}$ puis $h_{\mathrm B}=5$, et le retour en A prend $1+5=6$ pas.</p>
<p>(c) Non. Partant de A, le marcheur est en A ou C aux instants pairs et en B ou D aux instants impairs&nbsp;: la chaîne est périodique (le graphe est biparti) et sa loi oscille sans converger vers $\pi$. En revanche, la proportion du temps passé en chaque sommet tend bien vers $\pi$, car la chaîne est irréductible.</p>
</details>
<p><b>3. La grenouille.</b> Reprenons la grenouille des deux nénuphars E et O, avec $p=0{,}2$ (saut de E vers O) et $q=0{,}3$ (saut de O vers E). Calculer la loi stationnaire, puis le nombre minimal de jours après lequel l'écart à l'équilibre est divisé par $100$ au moins.</p>
<details class="solution">
<summary>Solution</summary>
<p>$\pi=\left(\frac{q}{p+q},\frac{p}{p+q}\right)=(0{,}6\,;0{,}4)$. L'écart à l'équilibre est multiplié par $1-p-q=0{,}5$ chaque jour, donc divisé par $2^t$ après $t$ jours. Comme $2^6=64<100<128=2^7$, il faut $7$ jours.</p>
</details>
</details>

<details class="exercice">
<summary class="exercice-titre">Penney, Ehrenfest et Ising&nbsp;: trois exercices</summary>
<p><b>4. Temps d'attente.</b> Avec l'argument des parieurs, calculer le temps d'attente moyen des séquences FPP, FPFP et FFPFF dans une suite de lancers d'une pièce équilibrée.</p>
<details class="solution">
<summary>Solution</summary>
<p>On additionne les $2^k$ pour chaque longueur $k$ telle que les $k$ dernières lettres coïncident avec les $k$ premières (y compris $k$ égal à la longueur de la séquence).</p>
<p>FPP&nbsp;: aucun recouvrement, donc $2^3=8$. FPFP&nbsp;: $2^4+2^2=20$ (les deux dernières lettres, FP, sont aussi les deux premières). FFPFF&nbsp;: $2^5+2^2+2^1=38$ (FF et F se retrouvent au début).</p>
</details>
<p><b>5. L'urne d'Ehrenfest à quatre particules.</b> Quatre particules sont réparties entre deux compartiments&nbsp;; à chaque pas, l'une d'elles, tirée au hasard, change de compartiment. L'état est le nombre $k\in\{0,\dots,4\}$ de particules à gauche.</p>
<p>(a) Donner les probabilités de transition. (b) Vérifier que la loi $\pi=\frac1{16}(1,4,6,4,1)$ satisfait l'équilibre détaillé. (c) Quel est le temps moyen de retour à l'état «&nbsp;toutes à gauche&nbsp;»&nbsp;? (d) Même question avec $100$ particules, à raison d'un pas par seconde.</p>
<details class="solution">
<summary>Solution</summary>
<p>(a) De $k$, on passe à $k-1$ avec probabilité $\frac k4$ (on tire une particule de gauche) et à $k+1$ avec probabilité $\frac{4-k}4$.</p>
<p>(b) Il faut $\pi(k)\,p(k,k+1)=\pi(k+1)\,p(k+1,k)$, soit $\binom4k\frac{4-k}{4}=\binom4{k+1}\frac{k+1}{4}$, ce qui est vrai car $\binom4k(4-k)=\frac{4!}{k!\,(3-k)!}=\binom4{k+1}(k+1)$. La loi est donc stationnaire&nbsp;: c'est la loi binomiale $\mathcal B\left(4,\frac12\right)$.</p>
<p>(c) $\pi(4)=\frac1{16}$, donc le temps moyen de retour est $16$ pas.</p>
<p>(d) Avec $100$ particules, $\pi(100)=2^{-100}$, donc le retour moyen demande $2^{100}\approx1{,}3\times10^{30}$ pas, soit environ $4\times10^{22}$ années à un pas par seconde, très au-delà de l'âge de l'Univers ($1{,}4\times10^{10}$ ans). Le retour est certain, mais on ne le verra jamais.</p>
</details>
<p><b>6. Un retournement de spin.</b> Dans le modèle d'Ising avec $J{=}k{=}1$, un spin $\sigma=+1$ a trois voisins valant $+1$ et un voisin valant $-1$. (a) Calculer la variation d'énergie $\Delta E$ si on le retourne. (b) Quelle est la probabilité d'accepter le retournement à $T=2$, puis à $T{=}T_c\approx2{,}27$&nbsp;? (c) À quelle température cette probabilité vaut-elle $\frac12$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>(a) $\Delta E=2\sigma\times(\text{somme des voisins})=2\times1\times(3-1)=4$, ce qui est la ligne «&nbsp;$3$ voisins alignés&nbsp;» du tableau.</p>
<p>(b) La probabilité d'acceptation est $\mathrm e^{-4/T}$&nbsp;: $\mathrm e^{-2}\approx0{,}14$ à $T=2$, et $\mathrm e^{-4/2{,}27}\approx0{,}17$ à $T_c$.</p>
<p>(c) $\mathrm e^{-4/T}=\frac12$ équivaut à $T=\frac{4}{\ln2}\approx5{,}8$. À cette température, un spin entouré de trois semblables se retourne une fois sur deux.</p>
</details>
</details>

> Levin, D. A. et Peres, Y. *Markov Chains and Mixing Times*, 2<sup>e</sup> édition, American Mathematical Society (2017). [🌐](https://pages.uoregon.edu/dlevin/MARKOV/mcmt2e.pdf)<br><br>
 Petruszewycz, M. « Chaînes de Markov discrètes dans le domaine linguistique : l'article de 1913 de A. A. Markov », *Publications des séminaires de mathématiques et informatique de Rennes*, fascicule 2 (1981). [🌐](https://www.numdam.org/item/PSMIR_1981___2_A3_0.pdf)<br><br>
 Hayes, B. « First Links in the Markov Chain », *American Scientist* 101 (2013). [🌐](https://www.americanscientist.org/article/first-links-in-the-markov-chain)


<script>
(function () {
  var svg = document.getElementById('sx-svg');
  if (!svg) return;
  var NS = 'http://www.w3.org/2000/svg';
  var P = [[.6, .3, .1], [.3, .4, .3], [.2, .4, .4]];
  var V = [[300, 30], [95, 345], [505, 345]];
  var TMAX = 14, DUR = 700, MAXTR = 10, BX0 = 420, BW = 140;
  var COLS = ['#C2770B', '#64748b', '#004D80', '#970E53'], EXTRA = ['#006C65', '#7a4aa8', '#b3541e', '#3f8f2f'];
  function $(id) { return document.getElementById(id); }
  var g = $('sx-traj'), tr = [], starts = [], cols = [], t = 0, gen = 0, running = false, visible = false, busy = false, nExtra = 0, timer = null;
  function xy(m) { return [m[0] * V[0][0] + m[1] * V[1][0] + m[2] * V[2][0], m[0] * V[0][1] + m[1] * V[1][1] + m[2] * V[2][1]]; }
  function next(m) { var r = [0, 0, 0]; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) r[j] += m[i] * P[i][j]; return r; }
  // loi tirée uniformément au hasard dans le triangle (Dirichlet(1,1,1))
  function randLaw() {
    var e = [0, 0, 0].map(function () { return -Math.log(1 - Math.random()); }), z = e[0] + e[1] + e[2];
    return [e[0] / z, e[1] / z, e[2] / z];
  }
  function f1(q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }
  function el(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); g.appendChild(e); return e; }
  function dot(q, r, col) { return el('circle', { cx: q[0].toFixed(1), cy: q[1].toFixed(1), r: r, fill: col }); }
  // reconstruit toutes les trajectoires jusqu'au jour k (le calcul est déterministe)
  function build(k) {
    while (g.firstChild) g.removeChild(g.firstChild);
    tr = [];
    starts.forEach(function (m0, i) {
      var col = cols[i], m = m0, q = [xy(m)], s;
      for (s = 1; s <= k; s++) { m = next(m); q.push(xy(m)); }
      var line = el('polyline', { points: q.map(f1).join(' '), fill: 'none', stroke: col, 'stroke-width': 1.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-opacity': 0.75 });
      dot(q[0], 4.2, col);
      for (s = 1; s <= k; s++) dot(q[s], 2.8, col);
      var head = el('circle', { cx: q[k][0].toFixed(1), cy: q[k][1].toFixed(1), r: 5.5, fill: col, stroke: '#fff', 'stroke-width': 1.5 });
      tr.push({ m: m, col: col, line: line, head: head, pts: q.map(f1) });
    });
  }
  function setProg(v) {
    var x = BX0 + BW * v / TMAX;
    $('sx-fill').setAttribute('x2', x.toFixed(1)); $('sx-knob').setAttribute('cx', x.toFixed(1));
  }
  // arrivée de π : le rond grandit avec un petit rebond, une onde s'en échappe, puis l'étiquette apparaît
  var pi = $('sx-pi'), pil = $('sx-pil'), halo = $('sx-halo'), piOn = false, piGen = 0;
  function hidePi() {
    piGen++; piOn = false;
    pi.setAttribute('visibility', 'hidden'); pil.setAttribute('visibility', 'hidden'); halo.setAttribute('visibility', 'hidden');
  }
  function showPi() {
    if (piOn) return; piOn = true;
    var my = ++piGen, reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    pi.setAttribute('visibility', 'visible'); pil.setAttribute('visibility', 'visible');
    if (reduce) return;
    pi.setAttribute('r', 0); pil.setAttribute('opacity', 0); halo.setAttribute('visibility', 'visible');
    var t0 = null;
    function back(u) { var c = 2.2; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); }
    function frame(ts) {
      if (my !== piGen) return;
      if (t0 === null) t0 = ts;
      var el = ts - t0, u = Math.min(1, el / 650), w = Math.min(1, el / 900);
      pi.setAttribute('r', (7 * back(u)).toFixed(2));
      halo.setAttribute('r', (7 + 30 * w).toFixed(1)); halo.setAttribute('opacity', (0.6 * (1 - w)).toFixed(2));
      var o = Math.max(0, Math.min(1, (el - 300) / 350));
      pil.setAttribute('opacity', o.toFixed(2));
      if (el < 900) requestAnimationFrame(frame);
      else { pi.setAttribute('r', 7); pil.setAttribute('opacity', 1); halo.setAttribute('visibility', 'hidden'); }
    }
    requestAnimationFrame(frame);
  }
  function label() {
    $('sx-t').textContent = 'jour ' + t;
    if (t >= TMAX) showPi(); else hidePi();
    $('sx-knob').setAttribute('aria-valuenow', t);
    setProg(t);
  }
  function setBtn() { $('sx-go').textContent = running ? '❚❚ Pause' : (t >= TMAX ? '▶ Rejouer' : '▶ Reprendre'); }
  function stop() { gen++; busy = false; if (timer) { clearTimeout(timer); timer = null; } }
  function init() {
    stop(); starts = [[1, 0, 0], [0, 1, 0], [0, 0, 1], randLaw()]; cols = COLS.slice(); nExtra = 0; t = 0;
    build(0); label();
  }
  function seek(k) {
    k = Math.max(0, Math.min(TMAX, k));
    stop(); running = false; t = k; build(k); label(); setBtn();
  }
  function advance(done) {
    if (busy) return; busy = true;
    var my = gen, t0 = null, from = tr.map(function (o) { return xy(o.m); }), to = tr.map(function (o) { return xy(next(o.m)); });
    function anim(ts) {
      if (my !== gen) return;
      if (t0 === null) t0 = ts;
      var u = Math.min(1, (ts - t0) / DUR), e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
      tr.forEach(function (o, k) {
        var x = from[k][0] + (to[k][0] - from[k][0]) * e, y = from[k][1] + (to[k][1] - from[k][1]) * e;
        o.head.setAttribute('cx', x.toFixed(1)); o.head.setAttribute('cy', y.toFixed(1));
        o.line.setAttribute('points', o.pts.join(' ') + ' ' + x.toFixed(1) + ',' + y.toFixed(1));
      });
      setProg(t + e);
      if (u < 1) { requestAnimationFrame(anim); return; }
      tr.forEach(function (o, k) {
        o.m = next(o.m); o.pts.push(f1(to[k])); o.line.setAttribute('points', o.pts.join(' '));
        g.insertBefore(dot(to[k], 2.8, o.col), o.head); g.appendChild(o.head);
      });
      t++; label(); busy = false; if (done) done();
    }
    requestAnimationFrame(anim);
  }
  function loop() {
    timer = null;
    if (!running || !visible) return;
    if (t >= TMAX) { running = false; setBtn(); return; }
    advance(function () { if (t >= TMAX) { running = false; setBtn(); } else timer = setTimeout(loop, 200); });
  }
  function start() { if (!timer && !busy && running && visible) timer = setTimeout(loop, 150); }
  $('sx-go').addEventListener('click', function () {
    if (!running && t >= TMAX) { stop(); starts[3] = randLaw(); t = 0; build(0); label(); }
    running = !running; setBtn(); start();
  });
  $('sx-step').addEventListener('click', function () {
    running = false; if (timer) { clearTimeout(timer); timer = null; } setBtn();
    if (t >= TMAX) return; advance(setBtn);
  });
  $('sx-reset').addEventListener('click', function () { init(); running = true; setBtn(); start(); });
  // curseur : on fait glisser la barre pour choisir le jour
  var hit = $('sx-hit'), knob = $('sx-knob'), bar = $('sx-bar'), drag = false;
  function dayAt(ev) {
    var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
    return Math.round((pt.matrixTransform(svg.getScreenCTM().inverse()).x - BX0) / BW * TMAX);
  }
  function move(ev) { if (!drag) return; var k = dayAt(ev); if (k !== t) seek(k); ev.preventDefault(); }
  function release() {
    drag = false;
    document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', release); document.removeEventListener('pointercancel', release);
  }
  // les écouteurs de suivi sont posés sur le document : le glissement continue même si le pointeur sort de la barre
  hit.addEventListener('pointerdown', function (ev) {
    drag = true; seek(dayAt(ev)); knob.focus({ preventScroll: true });
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', release); document.addEventListener('pointercancel', release);
    ev.preventDefault();
  });
  // Safari : empêche la sélection de texte et le défilement de la page pendant le glissement
  bar.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
  bar.addEventListener('touchstart', function (ev) { ev.preventDefault(); }, { passive: false });
  bar.addEventListener('touchmove', function (ev) { ev.preventDefault(); }, { passive: false });
  knob.addEventListener('keydown', function (ev) {
    var d = ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : ev.key === 'ArrowLeft' || ev.key === 'ArrowDown' ? -1 : 0;
    if (d) { seek(t + d); ev.preventDefault(); }
  });
  svg.addEventListener('click', function (ev) {
    var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
    var q = pt.matrixTransform(svg.getScreenCTM().inverse());
    var den = (V[1][1] - V[2][1]) * (V[0][0] - V[2][0]) + (V[2][0] - V[1][0]) * (V[0][1] - V[2][1]);
    var a = ((V[1][1] - V[2][1]) * (q.x - V[2][0]) + (V[2][0] - V[1][0]) * (q.y - V[2][1])) / den;
    var b = ((V[2][1] - V[0][1]) * (q.x - V[2][0]) + (V[0][0] - V[2][0]) * (q.y - V[2][1])) / den;
    var c = 1 - a - b;
    if (a < 0 || b < 0 || c < 0 || nExtra >= MAXTR) return;
    // la nouvelle trajectoire démarre au jour 0 : on repart de zéro avec toutes les trajectoires
    stop(); starts.push([a, b, c]); cols.push(EXTRA[nExtra % EXTRA.length]); nExtra++;
    t = 0; build(0); label(); running = true; setBtn(); start();
  });
  init();
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) running = true; else $('sx-go').textContent = '▶ Lancer';
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; start(); }, { threshold: 0.3 }).observe(svg);
  } else { visible = true; start(); }
})();
(function () {
  var svg = document.getElementById('mt-svg');
  if (!svg) return;
  var P = [[.6, .3, .1], [.3, .4, .3], [.2, .4, .4]];
  var pos = [[300, 110], [130, 332], [470, 332]], y0 = 565, h = 100;
  function $(id) { return document.getElementById(id); }
  var tok = $('mt-tok'), cnt = [0, 0, 0], day = 0, cur = 0, speed = 1, running = false, visible = false, timer = null;
  function draw() {
    var tot = Math.max(1, day);
    for (var i = 0; i < 3; i++) {
      var f = cnt[i] / tot, hh = h * Math.min(1, f / 0.7), b = $("mt-b" + i);
      b.setAttribute('y', (y0 - hh).toFixed(1)); b.setAttribute('height', hh.toFixed(1));
      $('mt-v' + i).setAttribute('y', (y0 - hh - 6).toFixed(1));
      $('mt-v' + i).textContent = day ? (100 * f).toFixed(1).replace('.', ',') + ' %' : '';
    }
    $('mt-day').textContent = 'jour ' + day;
  }
  function pick(i) { var r = Math.random(), a = 0; for (var j = 0; j < 3; j++) { a += P[i][j]; if (r < a) return j; } return 2; }
  function highlight(i, j, on) { var e = $('mt-e' + i + j); e.setAttribute('stroke', on ? '#970E53' : '#94a3b8'); e.setAttribute('stroke-width', on ? 2.6 : 1.6); e.setAttribute('marker-end', on ? 'url(#mtah)' : 'url(#mta)'); }
  function step() {
    if (!running || !visible) { timer = null; return; }
    if (speed > 1) {
      for (var k = 0; k < speed; k++) { cur = pick(cur); cnt[cur]++; day++; }
      tok.setAttribute('cx', pos[cur][0]); tok.setAttribute('cy', pos[cur][1]);
      draw(); timer = setTimeout(step, 60); return;
    }
    var nx = pick(cur), path = $('mt-e' + cur + nx), L = path.getTotalLength(), t0 = null, from = cur;
    highlight(from, nx, true);
    function anim(ts) {
      if (t0 === null) t0 = ts;
      var u = Math.min(1, (ts - t0) / 650), q = path.getPointAtLength(L * (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u)));
      tok.setAttribute('cx', q.x.toFixed(1)); tok.setAttribute('cy', q.y.toFixed(1));
      if (u < 1) requestAnimationFrame(anim);
      else {
        highlight(from, nx, false);
        cur = nx; cnt[cur]++; day++;
        tok.setAttribute('cx', pos[cur][0]); tok.setAttribute('cy', pos[cur][1]);
        draw(); timer = setTimeout(step, 250);
      }
    }
    requestAnimationFrame(anim);
  }
  function start() { if (!timer && running && visible) timer = setTimeout(step, 100); }
  $('mt-go').addEventListener('click', function () { running = !running; this.textContent = running ? '❚❚ Pause' : '▶ Reprendre'; start(); });
  $('mt-fast').addEventListener('click', function () { speed = speed === 1 ? 50 : 1; this.textContent = speed === 1 ? 'Accélérer ×50' : 'Ralentir'; });
  $('mt-reset').addEventListener('click', function () { cnt = [0, 0, 0]; day = 0; cur = 0; tok.setAttribute('cx', pos[0][0]); tok.setAttribute('cy', pos[0][1]); draw(); });
  draw();
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) running = true; else $('mt-go').textContent = '▶ Lancer';
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; start(); }, { threshold: 0.3 }).observe(svg);
  } else { visible = true; start(); }
})();
(function () {
  var svg = document.getElementById('pj-svg');
  if (!svg) return;
  var NS = 'http://www.w3.org/2000/svg', BLEU = '#004D80', MAG = '#970E53';
  function $(id) { return document.getElementById(id); }
  function reply(s) { return (s[1] === 'F' ? 'P' : 'F') + s[0] + s[1]; }   // la recette de Conway
  function col(c) { return c === 'F' ? BLEU : MAG; }
  function seqHTML(s) { return s.split('').map(function (c) { return '<tspan fill="' + col(c) + '">' + c + '</tspan>'; }).join(''); }
  var mine = 'FFP', his = reply(mine), w1 = 0, w2 = 0, busy = false;
  function setChoice(s) {
    mine = s; his = reply(s); w1 = 0; w2 = 0;
    document.querySelectorAll('#pj-choix button').forEach(function (b) { b.classList.toggle('actif', b.dataset.s === s); });
    $('pj-vs').innerHTML = 'vous : ' + seqHTML(mine) + '   contre   ordinateur : ' + seqHTML(his);
    $('pj-coins').innerHTML = ''; $('pj-res').textContent = ''; score();
  }
  function score() {
    var n = w1 + w2;
    $('pj-bar').setAttribute('width', n ? (440 * w1 / n).toFixed(1) : 0);
    $('pj-s1').textContent = 'vous : ' + w1 + (n ? ' (' + Math.round(100 * w1 / n) + ' %)' : '');
    $('pj-s2').textContent = 'ordinateur : ' + w2 + (n ? ' (' + Math.round(100 * w2 / n) + ' %)' : '');
  }
  function game() {
    var t = '';
    while (true) {
      t += Math.random() < 0.5 ? 'F' : 'P';
      if (t.slice(-3) === mine) return [t, 1];
      if (t.slice(-3) === his) return [t, 2];
    }
  }
  function drawCoins(t, k, win) {
    var g = $('pj-coins'); g.innerHTML = '';
    var n = Math.min(t.length, 22), start = t.length - n, r = 11, gap = 25, x0 = 300 - (n - 1) * gap / 2;
    for (var i = 0; i < n; i++) {
      if (start + i >= k) break;
      var c = t[start + i], last = win && start + i >= t.length - 3;
      var cc = document.createElementNS(NS, 'circle');
      cc.setAttribute('cx', x0 + i * gap); cc.setAttribute('cy', 66); cc.setAttribute('r', r);
      cc.setAttribute('fill', last ? col(c) : '#fff'); cc.setAttribute('stroke', col(c)); cc.setAttribute('stroke-width', 1.8);
      g.appendChild(cc);
      var tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', x0 + i * gap); tx.setAttribute('y', 71); tx.setAttribute('text-anchor', 'middle');
      tx.setAttribute('font-size', 13); tx.setAttribute('fill', last ? '#fff' : col(c));
      tx.setAttribute('font-family', "Georgia,'Times New Roman',serif"); tx.textContent = c;
      g.appendChild(tx);
    }
    if (t.length > 22) {
      var dots = document.createElementNS(NS, 'text'); dots.setAttribute('x', x0 - 22); dots.setAttribute('y', 71);
      dots.setAttribute('text-anchor', 'end'); dots.setAttribute('font-size', 13); dots.setAttribute('fill', '#64748b'); dots.textContent = '…';
      g.appendChild(dots);
    }
  }
  function play() {
    if (busy) return; busy = true;
    var r = game(), t = r[0], k = 0;
    $('pj-res').textContent = '';
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function tick() {
      k++;
      var done = k >= t.length;
      drawCoins(t, k, done);
      if (!done && !reduce) { setTimeout(tick, 260); return; }
      drawCoins(t, t.length, true);
      if (r[1] === 1) w1++; else w2++;
      $('pj-res').textContent = (r[1] === 1 ? 'Vous gagnez' : "L'ordinateur gagne") + ' après ' + t.length + ' lancers.';
      score(); busy = false;
    }
    tick();
  }
  function many() {
    if (busy) return;
    var last;
    for (var i = 0; i < 100; i++) { last = game(); if (last[1] === 1) w1++; else w2++; }
    drawCoins(last[0], last[0].length, true);
    $('pj-res').textContent = '100 parties de plus jouées.';
    score();
  }
  var box = $('pj-choix');
  ['FFF', 'FFP', 'FPF', 'FPP', 'PFF', 'PFP', 'PPF', 'PPP'].forEach(function (s) {
    var b = document.createElement('button'); b.type = 'button'; b.dataset.s = s;
    b.innerHTML = s.split('').map(function (c) { return '<span style="color:' + col(c) + '">' + c + '</span>'; }).join('');
    b.addEventListener('click', function () { if (!busy) setChoice(s); });
    box.appendChild(b);
  });
  $('pj-go').addEventListener('click', play);
  $('pj-many').addEventListener('click', many);
  setChoice('FFP');
})();
(function () {
  var cv = document.getElementById('is-c');
  if (!cv) return;
  var N = 160, ctx = cv.getContext('2d'), img = ctx.createImageData(N, N), s = new Int8Array(N * N);
  var T = 2.0, Tc = 2 / Math.log(1 + Math.SQRT2), running = true, visible = false, raf = null, mAvg = 0, nSweeps = 0, perFrame = 2;
  var UP = [0, 77, 128], DN = [243, 230, 236];
  var X0 = 46, Y0 = 18, w = 236, h = 180;
  function $(id) { return document.getElementById(id); }
  function randomize() { for (var i = 0; i < N * N; i++) s[i] = Math.random() < 0.5 ? 1 : -1; mAvg = 0; nSweeps = 0; }
  function align() { for (var i = 0; i < N * N; i++) s[i] = 1; mAvg = 1; nSweeps = 0; }
  var a4, a8;
  function setT(v) { T = v; a4 = Math.exp(-4 / T); a8 = Math.exp(-8 / T); $('is-tv').textContent = T.toFixed(2).replace('.', ','); }
  function sweep() {
    for (var k = 0; k < N * N; k++) {
      var i = (Math.random() * N) | 0, j = (Math.random() * N) | 0, idx = i * N + j;
      var nb = s[((i + 1) % N) * N + j] + s[((i + N - 1) % N) * N + j] + s[i * N + (j + 1) % N] + s[i * N + (j + N - 1) % N];
      var dE = 2 * s[idx] * nb;                       // J = 1, k_B = 1
      if (dE <= 0 || (dE === 4 && Math.random() < a4) || (dE === 8 && Math.random() < a8)) s[idx] = -s[idx];
    }
    nSweeps++;
  }
  function draw() {
    var d = img.data, m = 0;
    for (var i = 0; i < N * N; i++) {
      var c = s[i] > 0 ? UP : DN; m += s[i];
      d[4 * i] = c[0]; d[4 * i + 1] = c[1]; d[4 * i + 2] = c[2]; d[4 * i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    m = Math.abs(m / (N * N)); mAvg = 0.85 * mAvg + 0.15 * m;
    var x = X0 + w * (Math.min(4, Math.max(1, T)) - 1) / 3, y = Y0 + h * (1 - mAvg);
    $('is-dot').setAttribute('cx', x.toFixed(1)); $('is-dot').setAttribute('cy', y.toFixed(1));
    $('is-tl').setAttribute('x1', x.toFixed(1)); $('is-tl').setAttribute('x2', x.toFixed(1));
    $('is-n').textContent = String(nSweeps).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
  }
  function frame() { for (var q = 0; q < perFrame; q++) sweep(); draw(); raf = (running && visible) ? requestAnimationFrame(frame) : null; }
  function go() { if (!raf && running && visible) raf = requestAnimationFrame(frame); }
  $('is-t').addEventListener('input', function () { setT(parseFloat(this.value)); go(); });
  $('is-tc').addEventListener('click', function () { $('is-t').value = Tc.toFixed(2); setT(Tc); go(); });
  $('is-rand').addEventListener('click', function () { randomize(); draw(); go(); });
  $('is-up').addEventListener('click', function () { align(); draw(); go(); });
  $('is-pause').addEventListener('click', function () { running = !running; this.textContent = running ? '❚❚ Pause' : '▶ Reprendre'; go(); });
  $('is-vite').addEventListener('click', function () {
    var fast = perFrame === 2; perFrame = fast ? 20 : 2;
    this.textContent = fast ? 'Vitesse normale' : 'Accélérer ×10'; this.setAttribute('aria-pressed', fast ? 'true' : 'false');
  });
  setT(2.0); randomize();
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { running = false; $('is-pause').textContent = '▶ Lancer'; for (var k = 0; k < 150; k++) sweep(); }
  draw();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; go(); }, { threshold: 0.2 }).observe(cv);
  } else { visible = true; go(); }
})();
(function () {
  var btn = document.getElementById('tm-go');
  if (!btn) return;
  var T = null, starts = null, etat = document.getElementById('tm-etat');
  function pick(n) { return (Math.random() * n) | 0; }
  // choisit au hasard une apparition de ctx dans le texte et renvoie ce qui la suit (un caractère, ou un mot si mot = true)
  function suite(ctx, mot) {
    var from = 0, n = 0, choix = null, premier = null, varie = false, i, nx, j;
    while ((i = T.indexOf(ctx, from)) !== -1) {
      from = i + 1; j = i + ctx.length;
      if (j >= T.length) break;
      if (mot) { var e = T.indexOf(' ', j); nx = T.substring(j, e === -1 ? T.length : e); } else nx = T.charAt(j);
      n++;
      if (premier === null) premier = nx; else if (nx !== premier) varie = true;
      if (pick(n) === 0) choix = nx;
    }
    return choix === null ? null : [choix, !varie];
  }
  function depart() { return starts[pick(starts.length)]; }
  function lettres(k) {
    var p = depart(), out = T.substr(p, k), forces = 0, pas = 0;
    while (out.length < 330) {
      var r = suite(out.slice(-k), false);
      if (!r) break;
      out += r[0]; pas++; if (r[1]) forces++;
      if (r[0] === '.' && out.length > 150) break;
    }
    return [out, pas ? Math.round(100 * forces / pas) : 0];
  }
  function mots() {
    var p = depart(), e1 = T.indexOf(' ', p), e2 = T.indexOf(' ', e1 + 1);
    var w = [T.substring(p, e1), T.substring(e1 + 1, e2)], forces = 0, pas = 0;
    while (w.length < 75) {
      var r = suite(' ' + w[w.length - 2] + ' ' + w[w.length - 1] + ' ', true);
      if (!r) break;
      w.push(r[0]); pas++; if (r[1]) forces++;
      if (/\.$/.test(r[0]) && w.length > 30) break;
    }
    return [w.join(' '), pas ? Math.round(100 * forces / pas) : 0];
  }
  function affiche(id, r) {
    document.getElementById(id).textContent = r[0];
    document.getElementById(id + 'n').textContent = 'pas forcés : ' + r[1] + ' %';
  }
  function tirage() {
    affiche('tm-2', lettres(2)); affiche('tm-6', lettres(6)); affiche('tm-m', mots());
    etat.textContent = ''; btn.disabled = false;
  }
  btn.addEventListener('click', function () {
    btn.disabled = true;
    if (T) { setTimeout(tirage, 10); return; }
    etat.textContent = 'chargement du texte de référence…';
    fetch('/markov_corpus.txt').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      T = ' ' + t; starts = [];
      var re = /[.!?] (?=[A-ZÀÉ])/g, m;
      while ((m = re.exec(T)) !== null) starts.push(m.index + 2);
      tirage();
    }).catch(function () { etat.textContent = 'le texte de référence n\'a pas pu être chargé.'; btn.disabled = false; });
  });
})();
</script>

<script src="/js/figtexte.js"></script>
<script>
(function () {
  [].forEach.call(document.querySelectorAll('.svg-container svg'), function (svg) {
    var vb = svg.viewBox && svg.viewBox.baseVal;
    if (!vb || vb.width < 300) { return; }
    var t = svg.textContent, px = 10;
    if (t.indexOf('montée de') >= 0) { px = 7.5; } else if (svg.id === 'pr-svg' || t.indexOf('dimension 3') >= 0) { px = 8.5; }
    FigTexte.floor(svg, px);
  });
})();
</script>

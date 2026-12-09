+++
title = "Information"
date = 2026-11-11T10:00:00+01:00
weight = 8
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.bloc-def > .bloc-titre::before { content: "Définition ("; }
.bloc-prop > .bloc-titre::before { content: "Propriété ("; }
.bloc-theo > .bloc-titre::before { content: "Théorème ("; }
.bloc-titre::after { content: ")"; }
.bloc-sans-genre > .bloc-titre::before, .bloc-sans-genre > .bloc-titre::after { content: ""; }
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
.tableau-large td, .tableau-large th
{
    padding: 0.25em 0.6em;
}
mjx-container[display="true"]
{
    max-width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
}
.sch-card .sch-n
{
    text-align: left;
    line-height: 1.45;
}
.dyn-btns button[aria-pressed="true"]
{
    background: #004D80;
    color: #fff;
}
.dyn-btns button:disabled
{
    opacity: 0.5;
    cursor: default;
}
.ent-barres
{
    display: grid;
    gap: 0.5em;
    max-width: 36rem;
    margin: 0 auto;
    text-align: left;
}
.ent-rang
{
    display: grid;
    grid-template-columns: 1fr 3.4em;
    gap: 0.15em 0.6em;
    align-items: center;
}
.ent-nom
{
    grid-column: 1 / -1;
    color: #334155;
    font-size: 0.92em;
}
.ent-piste
{
    position: relative;
    height: 0.8em;
    border-radius: 999px;
    background: #EEF2F6;
    overflow: hidden;
}
.ent-piste > i
{
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    border-radius: 999px;
}
.ent-val
{
    text-align: right;
    font-size: 0.92em;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# Information et thermodynamique&nbsp;: du démon de Maxwell à la gomme de Landauer

Peut-on tirer du travail d'un système simplement parce qu'on **sait** dans quel état il se trouve&nbsp;? Et, à l'inverse, que coûte le fait d'**oublier**&nbsp;? Ces deux questions ont la même réponse, étonnamment simple&nbsp;:

<div class="bloc bloc-prop bloc-sans-genre">
<div class="bloc-titre">Un bit, en énergie</div>


À la température $T$, un bit d'information vaut $k\_B T\ln 2$ d'énergie. C'est le travail maximal que l'on peut extraire en connaissant un bit sur un système, et c'est la chaleur minimale qu'il faut dissiper pour effacer un bit.

</div>

À température ambiante, cela fait $3\times10^{-21}$ joule&nbsp;: presque rien. Mais ce presque rien est ce qui empêche le second principe de la thermodynamique de s'effondrer, et c'est la clé du lien entre l'entropie des physiciens et l'information des informaticiens. « L'information est physique », répétait Rolf Landauer&nbsp;: elle est inscrite dans des livres, des mémoires, des molécules, et doit donc obéir aux lois de la physique, à commencer par celles de la thermodynamique.


## Deux entropies

### L'entropie de Shannon&nbsp;: ce que l'on ne sait pas encore

Qu'est-ce que l'information&nbsp;? Une réponse intuitive&nbsp;: *ce que vous ne saviez pas déjà*. Si l'on vous annonce que la Terre est ronde, vous n'apprenez rien. Si l'on vous annonce que le prix du pétrole doublera demain (et que c'est vrai), vous apprenez beaucoup. Un message informe d'autant plus qu'il était improbable.

Claude Shannon a quantifié cette idée en 1948. Pour une source qui émet les messages $x$ avec les probabilités $p(x)$, la quantité moyenne d'information par message, ou **entropie de Shannon**, vaut

$$H=-\sum\_x p(x)\\,\log\_2 p(x)\quad\text{(en bits).}$$

Le cas le plus simple est celui d'un système à deux états (pile ou face, gauche ou droite, aimanté vers le haut ou vers le bas). Si l'état est connu d'avance, l'examiner n'apprend rien&nbsp;: $H=0$. Si les deux états sont équiprobables, l'incertitude est maximale et la lever apporte exactement **un bit**, l'unité d'information&nbsp;: la réponse à une question par oui ou non dont on ignore tout.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:440px"><svg viewBox="40 4 540 276" role="img" aria-label="Courbe de l'entropie de Shannon d'une variable à deux états en fonction de la probabilité p de l'un des états : nulle en 0 et en 1, maximale et égale à un bit pour p égal un demi."><line x1="90" y1="250" x2="540" y2="250" stroke="#cbd5e1" stroke-width="1" /><line x1="90" y1="145.0" x2="540" y2="145.0" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/><line x1="90" y1="40" x2="540" y2="40" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 4"/><polyline points="90.0,250.0 92.2,240.5 94.5,233.0 96.8,226.4 99.0,220.3 101.2,214.6 103.5,209.2 105.8,204.0 108.0,199.1 110.2,194.4 112.5,189.9 114.8,185.5 117.0,181.2 119.2,177.1 121.5,173.2 123.8,169.3 126.0,165.5 128.2,161.9 130.5,158.3 132.8,154.9 135.0,151.5 137.2,148.2 139.5,145.0 141.8,141.9 144.0,138.8 146.2,135.9 148.5,132.9 150.8,130.1 153.0,127.3 155.2,124.6 157.5,121.9 159.8,119.3 162.0,116.8 164.2,114.3 166.5,111.9 168.8,109.5 171.0,107.2 173.2,104.9 175.5,102.7 177.8,100.5 180.0,98.4 182.2,96.3 184.5,94.3 186.8,92.3 189.0,90.4 191.2,88.5 193.5,86.6 195.8,84.8 198.0,83.0 200.2,81.3 202.5,79.6 204.8,78.0 207.0,76.4 209.2,74.8 211.5,73.3 213.8,71.8 216.0,70.4 218.2,68.9 220.5,67.6 222.8,66.2 225.0,64.9 227.2,63.7 229.5,62.4 231.8,61.2 234.0,60.1 236.2,59.0 238.5,57.9 240.8,56.8 243.0,55.8 245.2,54.8 247.5,53.8 249.8,52.9 252.0,52.0 254.2,51.2 256.5,50.4 258.8,49.6 261.0,48.8 263.2,48.1 265.5,47.4 267.8,46.7 270.0,46.1 272.2,45.5 274.5,44.9 276.8,44.4 279.0,43.9 281.2,43.4 283.5,43.0 285.8,42.6 288.0,42.2 290.2,41.8 292.5,41.5 294.8,41.2 297.0,41.0 299.2,40.7 301.5,40.5 303.8,40.4 306.0,40.2 308.2,40.1 310.5,40.1 312.8,40.0 315.0,40.0 317.2,40.0 319.5,40.1 321.8,40.1 324.0,40.2 326.2,40.4 328.5,40.5 330.8,40.7 333.0,41.0 335.2,41.2 337.5,41.5 339.8,41.8 342.0,42.2 344.2,42.6 346.5,43.0 348.8,43.4 351.0,43.9 353.2,44.4 355.5,44.9 357.8,45.5 360.0,46.1 362.2,46.7 364.5,47.4 366.8,48.1 369.0,48.8 371.2,49.6 373.5,50.4 375.8,51.2 378.0,52.0 380.2,52.9 382.5,53.8 384.8,54.8 387.0,55.8 389.2,56.8 391.5,57.9 393.8,59.0 396.0,60.1 398.2,61.2 400.5,62.4 402.8,63.7 405.0,64.9 407.2,66.2 409.5,67.6 411.8,68.9 414.0,70.4 416.2,71.8 418.5,73.3 420.8,74.8 423.0,76.4 425.2,78.0 427.5,79.6 429.8,81.3 432.0,83.0 434.2,84.8 436.5,86.6 438.8,88.5 441.0,90.4 443.2,92.3 445.5,94.3 447.8,96.3 450.0,98.4 452.2,100.5 454.5,102.7 456.8,104.9 459.0,107.2 461.2,109.5 463.5,111.9 465.8,114.3 468.0,116.8 470.2,119.3 472.5,121.9 474.8,124.6 477.0,127.3 479.2,130.1 481.5,132.9 483.8,135.9 486.0,138.8 488.2,141.9 490.5,145.0 492.8,148.2 495.0,151.5 497.2,154.9 499.5,158.3 501.8,161.9 504.0,165.5 506.2,169.3 508.5,173.2 510.8,177.1 513.0,181.2 515.2,185.5 517.5,189.9 519.8,194.4 522.0,199.1 524.2,204.0 526.5,209.2 528.8,214.6 531.0,220.3 533.2,226.4 535.5,233.0 537.8,240.5 540.0,250.0" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linejoin="round"/><circle cx="315.0" cy="40" r="5" fill="#970E53"/><circle cx="495.0" cy="151.5" r="4.5" fill="#006C65"/></svg><span class="sch-l e" style="left:7.78%;top:89.06%;color:#64748b">0</span><span class="sch-l e" style="left:7.78%;top:51.01%;color:#64748b">0,5</span><span class="sch-l e" style="left:7.78%;top:12.97%;color:#64748b">1</span><span class="sch-l" style="left:9.26%;top:94.13%;color:#64748b">0</span><span class="sch-l" style="left:30.09%;top:94.13%;color:#64748b">0,25</span><span class="sch-l" style="left:50.93%;top:94.13%;color:#64748b">0,5</span><span class="sch-l" style="left:71.76%;top:94.13%;color:#64748b">0,75</span><span class="sch-l" style="left:92.59%;top:94.13%;color:#64748b">1</span><span class="sch-l" style="left:50.93%;top:5.07%;color:#970E53">1&nbsp;bit</span><span class="sch-l e" style="left:81.85%;top:53.44%;color:#006C65">0,47&nbsp;bit</span><span class="sch-l s" style="left:94.07%;top:89.13%;color:#334155">$p$</span><span class="sch-l s" style="left:9.63%;top:6.52%;color:#334155">$H$ (bits)</span></div></div><p class="schema-cap">L'entropie d'un système à deux états, en fonction de la probabilité $p$ de l'un d'eux. Elle mesure l'incertitude avant de regarder, ou, ce qui revient au même, l'information gagnée en regardant&nbsp;: nulle si l'issue est certaine, un bit pour un pile ou face équilibré, 0,47&nbsp;bit pour une pièce truquée qui tombe sur pile neuf fois sur dix. Un système à deux états stocke au plus un bit.</p></div>

Les physiciens préfèrent le logarithme népérien&nbsp;: $H=-\sum p\ln p$, et le bit vaut alors $\ln 2\approx0{,}69$. Ce n'est qu'un changement d'unité, comme passer des pouces aux centimètres.

### L'entropie de Clausius&nbsp;: ce que l'on ne peut pas récupérer

Quatre-vingts ans plus tôt, en 1865, Rudolf Clausius avait introduit une tout autre entropie. Le point de départ est une observation banale&nbsp;: une tasse de thé chaud refroidit dans la pièce, jamais l'inverse. Les phénomènes spontanés ont un sens. Clausius le traduit par une grandeur $S$, l'**entropie thermodynamique**, qui varie de $\frac{Q}{T}$ lorsqu'un corps reçoit réversiblement la chaleur $Q$ à la température $T$, et qui, contrairement à l'énergie, n'est pas conservée&nbsp;:

<div class="bloc bloc-theo bloc-sans-genre">
<div class="bloc-titre">Second principe</div>

L'entropie d'un système isolé ne peut pas diminuer. Elle ne peut diminuer quelque part que si elle augmente au moins autant ailleurs.

</div>

William Thomson (lord Kelvin) en donne en 1851 une formulation équivalente, qui servira de fil rouge à toute la page&nbsp;: **il est impossible de produire du travail de façon cyclique en puisant de la chaleur dans une seule source**. Pas de bateau qui avancerait en refroidissant l'océan.

Pour un système maintenu à la température $T$, le second principe limite le travail récupérable&nbsp;:

$$W\_{\max}=-\Delta F=-(\Delta E-T\Delta S),$$

où $F=E-TS$ est l'énergie libre. Toute l'énergie n'est pas utilisable&nbsp;: il y a une part perdue, $T\Delta S$.

### La même formule

Entre les deux, Ludwig Boltzmann puis Willard Gibbs avaient donné à l'entropie de Clausius un sens microscopique. Un état macroscopique (un gaz à telle pression et telle température) est compatible avec un nombre gigantesque d'états microscopiques (les positions et vitesses de toutes les molécules). Si $p\_i$ est la probabilité du micro-état $i$,

$$S=-k\_B\sum\_i p\_i\ln p\_i .$$

C'est, à la constante de Boltzmann près, **la formule de Shannon**&nbsp;:

$$\begin{gathered}S=k\_B\\,H,\quad\text{soit}\\\\ 1\ \text{bit}\\;\longleftrightarrow\\;k\_B\ln 2\approx 10^{-23}\ \mathrm{J\\,K^{-1}},\end{gathered}$$

où $H$ est calculée avec le logarithme népérien. L'entropie thermodynamique d'un système est donc **l'information qui nous manque** pour connaître son micro-état quand on n'en connaît que la description macroscopique. Un litre d'air ambiant cache ainsi environ $10^{24}$ bits. La constante $k\_B$ n'a rien de profond&nbsp;: elle est là parce que l'on mesure les températures en kelvins plutôt qu'en joules.

Simple coïncidence de formules&nbsp;? La légende veut que von Neumann ait conseillé à Shannon le mot « entropie » au motif que « personne ne sait vraiment ce que c'est ». Et pourtant, la suite montre que cela n'a rien d'une coïncidence&nbsp;: l'identification a des conséquences mesurables, en joules.

## Le démon de Maxwell

En 1867, James Clerk Maxwell imagine un être minuscule, « aux facultés si aiguisées qu'il peut suivre chaque molécule dans sa course ». Un récipient rempli de gaz est divisé en deux par une paroi percée d'une petite porte, que le démon manœuvre. Au départ, la température est la même partout&nbsp;; mais la température n'est qu'une moyenne, et certaines molécules vont plus vite que d'autres. Le démon ouvre la porte aux molécules rapides qui viennent de la gauche et aux molécules lentes qui viennent de la droite, et la ferme aux autres.

<div class="dyn-fig">
<div class="fig-titre">Le démon de Maxwell au travail</div>
<div class="la-demon"></div>
<p class="dyn-cap">Les molécules rapides sont en magenta, les lentes en bleu, et la teinte de chaque compartiment suit sa température. Le démon (l'œil) ne laisse passer que les rapides vers la droite et les lentes vers la gauche&nbsp;: un écart de température se creuse tout seul. Congédiez-le&nbsp;: la porte reste ouverte et les températures s'égalisent.</p>
</div>

Peu à peu, le compartiment de droite se réchauffe et celui de gauche se refroidit. Avec cet écart de température, on peut faire tourner un moteur thermique. Si la porte est sans frottement, le démon n'a fourni aucun travail&nbsp;: on a fabriqué du travail à partir d'une seule source de chaleur, et diminué l'entropie d'un système isolé. **Le second principe est violé.**

Maxwell n'y voyait pas un paradoxe mais une leçon&nbsp;: le second principe serait une loi *statistique*, vraie seulement pour des êtres trop grossiers pour voir les molécules. Ses successeurs ont été moins sereins. Si le démon est lui-même un objet physique (un automate, un circuit, une molécule), alors l'ensemble « gaz + démon » est un système isolé ordinaire, auquel le second principe doit s'appliquer. Quelque part, le démon doit payer. Mais où&nbsp;? Il faudra cent quinze ans pour répondre correctement.

Remarquez ce que fait exactement le démon&nbsp;: il **acquiert de l'information** (la vitesse et la position de chaque molécule qui se présente) et **agit en conséquence**. C'est une machine à rétroaction.

## La machine de Szilard&nbsp;: un bit, un travail

En 1929, Leó Szilárd réduit le démon à sa plus simple expression. Le gaz ne contient plus qu'**une seule molécule**, dans une boîte en contact avec un thermostat à la température $T$. Le démon glisse une cloison au milieu, regarde de quel côté est la molécule, puis utilise la cloison comme un piston&nbsp;: la molécule, en la bombardant, la repousse et soulève un poids.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:250px"><p class="sch-h"><b>1. État initial</b></p><div class="sch-fig" style="--w:250px"><svg viewBox="18 42 258 140" role="img" aria-label="1. État initial"><defs><marker id="szqc0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#006C65"/></marker></defs><defs><marker id="szmc0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs><defs><marker id="szcc0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#94a3b8"/></marker></defs><defs><marker id="szac0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#C2770B"/></marker></defs><defs><marker id="szbc0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#004D80"/></marker></defs><rect x="26" y="62" width="170" height="76" fill="#f5f8fa" stroke="#334155" stroke-width="1.8"/><rect x="22" y="139" width="178" height="26" rx="6" fill="#e0efee" stroke="#006C65" stroke-width="0.8"/><rect x="214" y="78" width="46" height="46" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="2.2"/><circle cx="78" cy="106" r="6.5" fill="#004D80"/><circle cx="146" cy="86" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/><circle cx="118" cy="112" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/><circle cx="54" cy="80" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/><circle cx="176" cy="112" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/></svg><span class="sch-l" style="left:36.05%;top:78.55%;color:#006C65">thermostat à $T$</span><span class="sch-l" style="left:84.88%;top:17.12%;color:#334155">mémoire</span><span class="sch-l" style="left:84.88%;top:42.57%;color:#334155;font-size:1.35em">0</span></div><p class="sch-n">La molécule est quelque part dans la boîte. La mémoire du démon est vierge.</p></div><div class="sch-card" style="--w:250px"><p class="sch-h"><b>2. On glisse une cloison</b></p><div class="sch-fig" style="--w:250px"><svg viewBox="328 42 258 140" role="img" aria-label="2. On glisse une cloison"><defs><marker id="szqc1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#006C65"/></marker></defs><defs><marker id="szmc1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs><defs><marker id="szcc1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#94a3b8"/></marker></defs><defs><marker id="szac1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#C2770B"/></marker></defs><defs><marker id="szbc1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#004D80"/></marker></defs><rect x="336" y="62" width="170" height="76" fill="#f5f8fa" stroke="#334155" stroke-width="1.8"/><rect x="332" y="139" width="178" height="26" rx="6" fill="#e0efee" stroke="#006C65" stroke-width="0.8"/><rect x="524" y="78" width="46" height="46" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="2.2"/><line x1="421.0" y1="62" x2="421.0" y2="138" stroke="#C2770B" stroke-width="5"/><path d="M421.0,46 L421.0,59" stroke="#C2770B" stroke-width="1.8" fill="none" marker-end="url(#szac1)"/><circle cx="378" cy="110" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/><circle cx="464" cy="110" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/></svg><span class="sch-l" style="left:36.05%;top:78.55%;color:#006C65">thermostat à $T$</span><span class="sch-l" style="left:84.88%;top:17.12%;color:#334155">mémoire</span><span class="sch-l" style="left:84.88%;top:42.57%;color:#334155;font-size:1.35em">0</span><span class="sch-l" style="left:19.38%;top:29.11%;color:#004D80">?</span><span class="sch-l" style="left:52.71%;top:29.11%;color:#004D80">?</span></div><p class="sch-n">Gauche ou droite&nbsp;? On ne le sait pas encore. Insérer la cloison ne coûte aucun travail.</p></div><div class="sch-card" style="--w:250px"><p class="sch-h"><b>3. Le démon mesure</b></p><div class="sch-fig" style="--w:250px"><svg viewBox="328 292 258 140" role="img" aria-label="3. Le démon mesure"><defs><marker id="szqc2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#006C65"/></marker></defs><defs><marker id="szmc2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs><defs><marker id="szcc2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#94a3b8"/></marker></defs><defs><marker id="szac2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#C2770B"/></marker></defs><defs><marker id="szbc2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#004D80"/></marker></defs><rect x="336" y="312" width="170" height="76" fill="#f5f8fa" stroke="#334155" stroke-width="1.8"/><rect x="332" y="389" width="178" height="26" rx="6" fill="#e0efee" stroke="#006C65" stroke-width="0.8"/><rect x="524" y="328" width="46" height="46" rx="6" fill="#fff" stroke="#C2770B" stroke-width="2.2"/><line x1="421.0" y1="312" x2="421.0" y2="388" stroke="#C2770B" stroke-width="5"/><circle cx="378" cy="360" r="6.5" fill="#004D80"/><ellipse cx="378" cy="299" rx="15" ry="8.5" fill="#fff" stroke="#C2770B" stroke-width="1.8"/><circle cx="378" cy="299" r="4" fill="#C2770B"/><path d="M398,299 C468,293 504,318 521,344" stroke="#C2770B" stroke-width="1.4" fill="none" stroke-dasharray="4 3" marker-end="url(#szac2)"/></svg><span class="sch-l" style="left:36.05%;top:78.55%;color:#006C65">thermostat à $T$</span><span class="sch-l" style="left:84.88%;top:17.13%;color:#334155">mémoire</span><span class="sch-l" style="left:84.88%;top:42.57%;color:#334155;font-size:1.35em">G</span></div><p class="sch-n">Il note le côté dans sa mémoire&nbsp;: 1&nbsp;bit. Mémoire et molécule sont corrélées.</p></div><div class="sch-card" style="--w:250px"><p class="sch-h"><b>4. Détente&nbsp;: on récolte du travail</b></p><div class="sch-fig" style="--w:250px"><svg viewBox="328 542 258 140" role="img" aria-label="4. Détente : on récolte du travail"><defs><marker id="szqc3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#006C65"/></marker></defs><defs><marker id="szmc3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs><defs><marker id="szcc3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#94a3b8"/></marker></defs><defs><marker id="szac3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#C2770B"/></marker></defs><defs><marker id="szbc3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#004D80"/></marker></defs><rect x="336" y="562" width="170" height="76" fill="#f5f8fa" stroke="#334155" stroke-width="1.8"/><rect x="332" y="639" width="178" height="26" rx="6" fill="#e0efee" stroke="#006C65" stroke-width="0.8"/><rect x="524" y="578" width="46" height="46" rx="6" fill="#fff" stroke="#C2770B" stroke-width="2.2"/><line x1="421.0" y1="562" x2="421.0" y2="638" stroke="#C2770B" stroke-width="2" stroke-dasharray="4 3" stroke-opacity="0.6"/><line x1="464" y1="562" x2="464" y2="638" stroke="#C2770B" stroke-width="5"/><path d="M470,584 L498,584" stroke="#C2770B" stroke-width="2" fill="none" marker-end="url(#szac3)"/><circle cx="406" cy="602" r="6.5" fill="#004D80"/><path d="M414,600 L456,592" stroke="#004D80" stroke-width="1.3" fill="none" stroke-dasharray="3 2.5" marker-end="url(#szbc3)"/><path d="M356,652 L356,614" stroke="#006C65" stroke-width="2" fill="none" marker-end="url(#szqc3)"/><path d="M531,652 L535,636 L545,636 L549,652 Z" fill="#334155"/><path d="M558,652 L558,634" stroke="#004D80" stroke-width="1.8" fill="none" marker-end="url(#szbc3)"/></svg><span class="sch-l" style="left:36.05%;top:78.55%;color:#006C65">thermostat à $T$</span><span class="sch-l" style="left:84.88%;top:17.13%;color:#334155">mémoire</span><span class="sch-l" style="left:84.88%;top:42.57%;color:#334155;font-size:1.35em">G</span><span class="sch-l s" style="left:14.73%;top:59.73%;color:#006C65"><i>Q</i></span></div><p class="sch-n">La molécule repousse la cloison, qui soulève un poids&nbsp;: la chaleur $Q$ puisée dans le thermostat devient le travail $W = Q = k_B T\ln 2$.</p></div><div class="sch-card" style="--w:250px"><p class="sch-h"><b>5. On retire la cloison</b></p><div class="sch-fig" style="--w:250px"><svg viewBox="18 542 258 140" role="img" aria-label="5. On retire la cloison"><defs><marker id="szqc4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#006C65"/></marker></defs><defs><marker id="szmc4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs><defs><marker id="szcc4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#94a3b8"/></marker></defs><defs><marker id="szac4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#C2770B"/></marker></defs><defs><marker id="szbc4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#004D80"/></marker></defs><rect x="26" y="562" width="170" height="76" fill="#f5f8fa" stroke="#334155" stroke-width="1.8"/><rect x="22" y="639" width="178" height="26" rx="6" fill="#e0efee" stroke="#006C65" stroke-width="0.8"/><rect x="214" y="578" width="46" height="46" rx="6" fill="#fff" stroke="#C2770B" stroke-width="2.2"/><circle cx="78" cy="606" r="6.5" fill="#004D80"/><circle cx="146" cy="586" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/><circle cx="118" cy="612" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/><circle cx="54" cy="580" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/><circle cx="176" cy="612" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/></svg><span class="sch-l" style="left:36.05%;top:78.55%;color:#006C65">thermostat à $T$</span><span class="sch-l" style="left:84.88%;top:17.13%;color:#334155">mémoire</span><span class="sch-l" style="left:84.88%;top:42.57%;color:#334155;font-size:1.35em">G</span></div><p class="sch-n">La boîte a retrouvé son état initial… mais la mémoire contient toujours «&nbsp;G&nbsp;».</p></div><div class="sch-card" style="--w:250px"><p class="sch-h"><b>6. On efface la mémoire</b></p><div class="sch-fig" style="--w:250px"><svg viewBox="18 292 258 140" role="img" aria-label="6. On efface la mémoire"><defs><marker id="szqc5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#006C65"/></marker></defs><defs><marker id="szmc5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs><defs><marker id="szcc5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#94a3b8"/></marker></defs><defs><marker id="szac5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#C2770B"/></marker></defs><defs><marker id="szbc5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#004D80"/></marker></defs><rect x="26" y="312" width="170" height="76" fill="#f5f8fa" stroke="#334155" stroke-width="1.8"/><rect x="22" y="389" width="178" height="26" rx="6" fill="#e0efee" stroke="#006C65" stroke-width="0.8"/><rect x="214" y="328" width="46" height="46" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="2.2"/><path d="M237,378 L237,408" stroke="#970E53" stroke-width="2" fill="none" marker-end="url(#szmc5)"/><circle cx="78" cy="356" r="6.5" fill="#004D80"/><circle cx="146" cy="336" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/><circle cx="118" cy="362" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/><circle cx="54" cy="330" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/><circle cx="176" cy="362" r="6.5" fill="none" stroke="#004D80" stroke-width="1.4" stroke-dasharray="3 2.5"/></svg><span class="sch-l" style="left:36.05%;top:78.55%;color:#006C65">thermostat à $T$</span><span class="sch-l" style="left:84.88%;top:17.13%;color:#334155">mémoire</span><span class="sch-l" style="left:84.88%;top:42.57%;color:#334155;font-size:1.35em">0</span></div><p class="sch-n">Remise à zéro&nbsp;: la chaleur rejetée, $Q \geqslant k_B T\ln 2$, annule le gain. Le cycle est bouclé, avec un bilan nul au mieux.</p></div></div><p class="schema-cap">Le cycle de Szilard, dans le cas où la molécule est trouvée à gauche (l'autre cas est symétrique). Après l'étape&nbsp;5, la boîte est revenue exactement à son état initial en ayant fourni du travail, mais pas la mémoire du démon. Le cycle n'est vraiment bouclé qu'une fois la mémoire remise à zéro, à l'étape&nbsp;6.</p></div>

### À quoi sert de savoir où est la molécule&nbsp;?

Une fois la cloison en place, la molécule la bombarde d'un seul côté et la pousse **en s'éloignant d'elle-même**&nbsp;: vers la droite si elle est à gauche, vers la gauche si elle est à droite. La poussée existe dans les deux cas, avec la même intensité. Ce que l'on ignore, c'est son **sens**.

Or, pour transformer une poussée en travail utile, il faut lui opposer une charge, et une charge se monte dans un sens donné&nbsp;: un poids suspendu à un fil ne peut être soulevé que si l'on tire sur le fil. Le démon doit donc décider de quel côté accrocher le poids **avant** de libérer la cloison. S'il se trompe, la cloison part du mauvais côté, le fil se détend, le poids redescend, et la détente de la molécule est gaspillée.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:260px"><p class="sch-h" style="color:#004D80"><b>La molécule était à gauche</b></p><div class="sch-fig" style="--w:260px"><svg viewBox="24 34 256 124" role="img" aria-label="la molécule était à gauche"><defs><marker id="svap0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#C2770B"/></marker></defs><defs><marker id="svbp0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#004D80"/></marker></defs><defs><marker id="svmp0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs><rect x="88" y="42" width="184" height="86" fill="#f5f8fa" stroke="#334155" stroke-width="1.8"/><line x1="180.0" y1="59" x2="52" y2="59" stroke="#334155" stroke-width="1.3"/><circle cx="52" cy="68" r="9" fill="#fff" stroke="#334155" stroke-width="1.6"/><circle cx="52" cy="68" r="1.8" fill="#334155"/><line x1="43" y1="68" x2="43" y2="134" stroke="#334155" stroke-width="1.3"/><path d="M33,152 L37,134 L49,134 L53,152 Z" fill="#334155"/><path d="M66,152 L66,122" stroke="#004D80" stroke-width="2.2" fill="none" marker-end="url(#svbp0)"/><line x1="180.0" y1="42" x2="180.0" y2="128" stroke="#C2770B" stroke-width="5"/><circle cx="136" cy="98" r="6.5" fill="#004D80"/><path d="M187.0,104 L220.0,104" stroke="#C2770B" stroke-width="2.2" fill="none" marker-end="url(#svap0)"/></svg></div><p class="sch-n">la cloison part à droite, le fil se tend&nbsp;:<br><span style="color:#004D80">le poids monte, on gagne du travail</span></p></div><div class="sch-card" style="--w:260px"><p class="sch-h" style="color:#970E53"><b>La molécule était à droite</b></p><div class="sch-fig" style="--w:260px"><svg viewBox="324 34 256 124" role="img" aria-label="la molécule était à droite"><defs><marker id="svap1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#C2770B"/></marker></defs><defs><marker id="svbp1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#004D80"/></marker></defs><defs><marker id="svmp1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs><rect x="388" y="42" width="184" height="86" fill="#f5f8fa" stroke="#334155" stroke-width="1.8"/><line x1="480.0" y1="59" x2="352" y2="59" stroke="#334155" stroke-width="1.3"/><circle cx="352" cy="68" r="9" fill="#fff" stroke="#334155" stroke-width="1.6"/><circle cx="352" cy="68" r="1.8" fill="#334155"/><line x1="343" y1="68" x2="343" y2="134" stroke="#334155" stroke-width="1.3"/><path d="M333,152 L337,134 L349,134 L353,152 Z" fill="#334155"/><path d="M366,122 L366,152" stroke="#970E53" stroke-width="2.2" fill="none" marker-end="url(#svmp1)"/><line x1="480.0" y1="42" x2="480.0" y2="128" stroke="#C2770B" stroke-width="5"/><circle cx="524" cy="98" r="6.5" fill="#004D80"/><path d="M473.0,104 L440.0,104" stroke="#C2770B" stroke-width="2.2" fill="none" marker-end="url(#svap1)"/></svg></div><p class="sch-n">la cloison part à gauche, le fil se détend&nbsp;:<br><span style="color:#970E53">le poids redescend, rien n'est gagné</span></p></div></div><p class="schema-cap">Le même montage dans les deux cas&nbsp;: le poids est accroché à gauche de la cloison, et la molécule fournit la même poussée. Seul le résultat de la mesure permet de savoir quel montage choisir&nbsp;: celui-ci si la molécule est à gauche, son image dans un miroir si elle est à droite.</p></div>

Comparons trois démons.

<ul>
<li><b>Le démon aveugle</b> accroche toujours le poids du même côté (ou tire à pile ou face). Une fois sur deux le poids monte, une fois sur deux il redescend. Aucune astuce ne le sauve&nbsp;: l'encadré ci-dessous montre que la meilleure stratégie possible sans information rapporte, en moyenne, exactement zéro. C'est rassurant, car une machine qui tournerait à l'aveugle en soulevant des poids serait un mouvement perpétuel.</li>
<li><b>Le démon informé</b> regarde, puis accroche le poids du bon côté. Le poids monte à chaque cycle.</li>
<li><b>Le démon mal informé</b>, dont la mesure est parfois fausse, gagne quelque chose entre les deux, en proportion exacte de ce qu'il sait (encadré ci-dessous).</li>
</ul>

Notez que la mesure n'a rien changé à la boîte&nbsp;: la molécule était déjà d'un côté, et sa poussée déjà là. L'énergie non plus ne vient pas de la mesure, elle vient du thermostat, qui est le même pour les trois démons. **L'information ne fournit pas l'énergie&nbsp;: elle fournit le mode d'emploi pour la récolter.** Elle transforme une agitation dont on sait seulement qu'elle pousse « d'un côté ou de l'autre » (et dont on ne peut donc rien tirer en moyenne) en une poussée de sens connu, que l'on peut atteler à une charge. C'est exactement ce que faisait le démon de Maxwell avec sa porte&nbsp;: l'agitation thermique était là depuis le début, il ne manquait que de savoir quand ouvrir.

Dit autrement&nbsp;: de la chaleur, c'est de l'énergie dont on ignore les détails&nbsp;; du travail, c'est de l'énergie dont on maîtrise la direction. Un bit d'information sur la molécule permet de convertir un peu de la première en la seconde.

### Combien vaut un bit&nbsp;?

Combien de travail récupère-t-on&nbsp;? Un gaz d'une seule molécule obéit encore, en moyenne, à la loi des gaz parfaits&nbsp;: $pV=k\_B T$. Pendant que le volume disponible double, de $\frac V2$ à $V$,

$$\begin{aligned}W&=\int\_{V/2}^{V}p\\,\mathrm{d}V=k\_B T\int\_{V/2}^{V}\frac{\mathrm{d}V}{V}\\\\ &=k\_B T\ln 2 .\end{aligned}$$

La molécule ne perd pas d'énergie (sa température reste $T$)&nbsp;: ce travail est intégralement puisé, sous forme de chaleur, dans le thermostat, dont l'entropie diminue de $\frac{Q}{T}=k\_B\ln 2$. Exactement un bit.

Le « 2 » du logarithme est celui des deux compartiments, c'est-à-dire celui du bit. Voilà, historiquement, le premier lien quantitatif entre information et énergie&nbsp;:

<div class="bloc bloc-prop bloc-sans-genre">
<div class="bloc-titre">Ce que vaut un bit</div>


Connaître un bit sur un système en équilibre à la température $T$ permet d'en extraire au plus le travail $k\_B T\ln 2$.

</div>

Et sans information, zéro&nbsp;: c'est le cas du démon aveugle.

<details class="encadre">
<summary class="encadre-titre">Et si le démon se trompe parfois&nbsp;? La valeur d'une information imparfaite</summary>

Supposons que la mesure du démon soit erronée avec la probabilité $\varepsilon$. Quand sa mémoire indique « gauche », la molécule est à gauche avec la probabilité $1-\varepsilon$ seulement. S'il laisse la cloison aller jusqu'au bout, il risque la catastrophe&nbsp;: dans les cas d'erreur, il comprime la molécule dans un volume nul, ce qui coûte un travail infini.

La bonne stratégie consiste à arrêter la cloison là où le partage des volumes reflète ce que l'on sait&nbsp;: une fraction $1-\varepsilon$ du volume à gauche, une fraction $\varepsilon$ à droite. Le travail moyen vaut alors

$$\begin{aligned}W&=(1-\varepsilon)\\,k\_B T\ln\frac{1-\varepsilon}{1/2}\\\\ &\quad+\varepsilon\\,k\_B T\ln\frac{\varepsilon}{1/2}\\\\ &=k\_B T\\,\big[\ln 2-H(\varepsilon)\big],\end{aligned}$$

où $H(\varepsilon)=-\varepsilon\ln\varepsilon-(1-\varepsilon)\ln(1-\varepsilon)$ est l'entropie de l'erreur (la courbe tracée plus haut, à l'unité près). Le crochet est exactement la quantité d'information que la mesure apporte réellement sur la position&nbsp;: un bit, moins l'incertitude qui subsiste.

Avec $10\\,\\%$ d'erreurs, la mesure ne vaut plus que $0{,}53$ bit, et l'on ne récupère que $0{,}53\\;k\_B T\ln 2$. Avec $50\\,\\%$ d'erreurs, la mesure ne vaut rien&nbsp;: c'est le démon aveugle, et le mieux qu'il puisse faire (laisser la cloison au milieu) lui rapporte un travail nul. **Le travail extractible est proportionnel à l'information acquise, pas au nombre de mesures effectuées.** Nous retrouverons cette quantité sous le nom d'information mutuelle.

</details>

Szilárd comprend que le second principe ne survit que si l'intervention du démon produit, quelque part, au moins $k\_B\ln 2$ d'entropie. Il l'attribue, sans trop préciser, à l'acte de mesure.

## Jaynes&nbsp;: l'entropie est une ignorance

L'égalité $S=k\_B H$ peut sembler étrange. $S$ parle de chaleur échangée avec un réservoir&nbsp;; $H$, de messages dans un canal de communication. En 1957, Edwin Jaynes montre qu'il s'agit bien de la même chose, et que toute la physique statistique peut se reconstruire comme un problème d'inférence&nbsp;: *que puis-je dire d'un système dont je ne connais que quelques grandeurs macroscopiques&nbsp;?*

Le micro-état (positions et vitesses de $10^{24}$ molécules) contient l'information complète, mais il est inaccessible. Le macro-état (pression, volume, température) est mesurable, mais très incomplet. **L'entropie mesure le fossé entre les deux**&nbsp;: la quantité d'information perdue quand on se contente de la description macroscopique.

La formule $W\_{\max}=-(\Delta E-T\Delta S)$ se relit alors ainsi&nbsp;: l'énergie n'est entièrement convertible en travail que si l'on connaît le micro-état. Une molécule dont on connaît la position et la vitesse peut pousser un piston placé au bon endroit au bon moment&nbsp;; un gaz dont on ne connaît que la température ne peut que chauffer ce qui l'entoure. Le terme $T\Delta S$ est le prix de notre ignorance. La machine de Szilard en est l'illustration la plus pure&nbsp;: un bit d'ignorance en moins, $k\_B T\ln 2$ de travail en plus.

<div class="encadre">
<div class="encadre-titre">L'entropie dépend-elle de l'observateur&nbsp;?</div>
<p>Si l'entropie est une ignorance, elle dépend de celui qui ignore. Cette idée choque, et pourtant elle est déjà à l'œuvre dans un vieux problème, le <b>paradoxe de Gibbs</b>.</p>
<p>Retirez la cloison qui sépare deux gaz différents&nbsp;: ils se mélangent, et l'entropie augmente de $k_B\ln 2$ par molécule. Retirez la cloison entre deux volumes du <em>même</em> gaz&nbsp;: rien ne change, l'entropie non plus. Mais que signifie « différents »&nbsp;? Imaginez deux gaz que rien, dans vos instruments, ne permet de distinguer (deux isotopes, avant qu'on sache les séparer). Pour vous, ils sont identiques, il n'y a pas d'entropie de mélange, et vos prédictions sont <em>correctes</em>&nbsp;: aucune de vos expériences ne révélera jamais d'anomalie. Le jour où quelqu'un invente une membrane qui laisse passer l'un et pas l'autre, il peut extraire du travail du mélange, exactement $k_B T\ln 2$ par molécule, et pour lui l'entropie de mélange existe bel et bien.</p>
<p>Jaynes en tirait cette conclusion&nbsp;: l'entropie n'est pas une propriété du micro-état, mais du <b>jeu de variables que l'on mesure et que l'on contrôle</b>. Elle est « subjective » au même titre que le choix de décrire un gaz par sa pression et son volume&nbsp;: une fois ce choix fait, plus rien n'est arbitraire. Le démon de Maxwell n'est rien d'autre qu'un observateur qui dispose de variables supplémentaires.</p>
</div>

Conséquence troublante&nbsp;: dire que l'entropie d'un système isolé augmente, c'est dire que notre information sur son micro-état ne peut que se dégrader spontanément.

## Landauer&nbsp;: oublier a un prix

### Écrire n'est pas effacer

Rolf Landauer, physicien chez IBM, se demande en 1961 quelles opérations d'un ordinateur dégagent *nécessairement* de la chaleur. Sa réponse repose sur une distinction.

<ul>
<li><b>Copier</b> ou <b>mesurer</b>&nbsp;: on fait correspondre aux états « gauche » et « droite » d'un système les états « G » et « D » d'une mémoire. Deux situations de départ, deux situations d'arrivée&nbsp;: l'opération est <b>logiquement réversible</b>, on peut la défaire. Rien n'interdit de la réaliser sans dissiper de chaleur.</li>
<li><b>Effacer</b>&nbsp;: quel que soit l'état de la mémoire, « 0 » ou « 1 », on la remet à « 0 ». Deux situations de départ, une seule à l'arrivée&nbsp;: l'opération est <b>logiquement irréversible</b>. Une fois le bit effacé, impossible de savoir ce qu'il valait.</li>
</ul>

Or la mécanique, classique comme quantique, est réversible au niveau microscopique&nbsp;: deux états distincts de l'univers ne peuvent pas évoluer vers le même état. Si les deux états de la mémoire se confondent, la différence entre eux n'a pas disparu&nbsp;: elle a été repoussée ailleurs, dans les innombrables degrés de liberté de l'environnement, où elle est devenue inaccessible. **L'information effacée n'est pas détruite, elle est transformée en chaleur.**

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:262px"><p class="sch-h"><b>Avant&nbsp;: bit inconnu</b></p><div class="sch-fig" style="--w:262px"><svg viewBox="14 34 262 210" role="img" aria-label="Avant : bit inconnu"><defs><marker id="phaf0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#334155"/></marker></defs><line x1="50" y1="210" x2="265" y2="210" stroke="#94a3b8" stroke-width="1.2"/><line x1="50" y1="210" x2="50" y2="40" stroke="#94a3b8" stroke-width="1.2"/><rect x="65" y="130" width="80" height="70" fill="#004D80" fill-opacity="0.55"/><rect x="160" y="130" width="80" height="70" fill="#970E53" fill-opacity="0.55"/></svg><span class="sch-l" style="left:53.82%;top:92.20%;color:#64748b">état du bit</span><span class="sch-l" style="left:9.16%;top:41.25%;color:#64748b;transform:translate(-50%,-50%) rotate(-90deg)">états de l'environnement</span><span class="sch-l" style="left:34.73%;top:61.43%;color:#fff;font-size:1.35em">0</span><span class="sch-l" style="left:70.99%;top:61.43%;color:#fff;font-size:1.35em">1</span></div></div><div class="sch-card" style="--w:262px"><p class="sch-h"><b>Après&nbsp;: bit effacé</b></p><div class="sch-fig" style="--w:262px"><svg viewBox="324 34 262 210" role="img" aria-label="Après : bit effacé"><defs><marker id="phaf1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#334155"/></marker></defs><line x1="360" y1="210" x2="575" y2="210" stroke="#94a3b8" stroke-width="1.2"/><line x1="360" y1="210" x2="360" y2="40" stroke="#94a3b8" stroke-width="1.2"/><rect x="375" y="60" width="80" height="70" fill="#970E53" fill-opacity="0.55"/><rect x="375" y="130" width="80" height="70" fill="#004D80" fill-opacity="0.55"/><rect x="470" y="130" width="80" height="70" fill="none" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 3"/></svg><span class="sch-l" style="left:53.82%;top:92.20%;color:#64748b">état du bit</span><span class="sch-l" style="left:9.16%;top:41.25%;color:#64748b;transform:translate(-50%,-50%) rotate(-90deg)">états de l'environnement</span><span class="sch-l" style="left:34.73%;top:47.14%;color:#fff;font-size:1.35em">0</span><span class="sch-l" style="left:70.99%;top:62.68%;color:#64748b">vide</span></div></div></div><p class="schema-cap">L'effacement vu dans l'espace des états. Les régions colorées représentent l'ensemble des états possibles du bit et de son environnement. Leur surface totale est conservée par les lois de la mécanique (théorème de Liouville). Si le bit n'occupe plus qu'un état au lieu de deux, l'environnement doit en occuper deux fois plus&nbsp;: son entropie augmente de $k_B\ln 2$.</p></div>

<div class="bloc bloc-theo bloc-sans-genre">
<div class="bloc-titre">Principe de Landauer</div>

L'effacement d'un bit d'information dans un environnement à la température $T$ s'accompagne d'un dégagement de chaleur d'au moins $k\_B T\ln 2$.

</div>

<details class="encadre">
<summary class="encadre-titre">La démonstration rapide à partir du second principe</summary>

Considérons la mémoire (le système) et son environnement (un réservoir à la température $T$). D'après le second principe, l'entropie totale ne peut pas diminuer&nbsp;:

$$\Delta S\_{\text{tot}}=\Delta S\_{\text{mém}}+\Delta S\_{\text{rés}}\geqslant 0 .$$

Le réservoir est si grand qu'il reste à l'équilibre&nbsp;: s'il reçoit la chaleur $Q$, son entropie varie de $\Delta S\_{\text{rés}}=\frac{Q}{T}$. Donc $Q\geqslant -T\\,\Delta S\_{\text{mém}}$.

Avant l'effacement, le bit est inconnu&nbsp;: $H=\ln 2$. Après, il vaut 0 à coup sûr&nbsp;: $H=0$. En admettant $S=k\_B H$, on a $\Delta S\_{\text{mém}}=-k\_B\ln 2$, et donc

$$Q\geqslant k\_B T\ln 2 .$$

Deux remarques. D'abord, le principe de Landauer n'est pas une loi nouvelle&nbsp;: c'est le second principe, appliqué à une mémoire, <em>à condition</em> de compter l'incertitude sur le bit comme une entropie à part entière. C'est cette condition qui est le vrai contenu physique. Ensuite, à la limite $Q=k\_B T\ln 2$, l'entropie totale est constante&nbsp;: un effacement idéal est logiquement irréversible mais <b>thermodynamiquement réversible</b>. L'entropie n'est pas créée, elle est déménagée de la mémoire vers l'environnement.

</details>

### Effacer, c'est faire tourner Szilard à l'envers

Pour s'en convaincre sans formule, reprenons la boîte de Szilard et utilisons-la comme mémoire&nbsp;: molécule à gauche pour « 0 », à droite pour « 1 ». Comment la remettre à « 0 » sans regarder ce qu'elle contient&nbsp;?

<ul>
<li>On retire la cloison&nbsp;: la molécule occupe toute la boîte.</li>
<li>On pousse un piston depuis la droite jusqu'au milieu. La molécule se retrouve à gauche, à coup sûr.</li>
<li>On remet la cloison.</li>
</ul>

La compression isotherme de $V$ à $\frac V2$ coûte le travail $k\_B T\ln 2$, intégralement cédé au thermostat sous forme de chaleur. C'est exactement le cycle de Szilard, parcouru en sens inverse. **Extraire du travail d'un bit connu et effacer un bit inconnu sont les deux sens d'une même transformation.**

Ce petit modèle fait apparaître deux précisions utiles.

<ul>
<li>Le coût concerne l'effacement d'un bit <b>inconnu</b>, par une procédure qui ne dépend pas de sa valeur. Si l'on <em>sait</em> que la mémoire contient « 1 », on peut la ramener à « 0 » sans rien dissiper (il suffit de déplacer la boîte, ou de retourner l'aimant)&nbsp;: c'est une opération réversible, qui échange deux états connus.</li>
<li>Une mémoire <b>vierge est un carburant</b>. Une bande de $N$ bits tous à « 0 », c'est $N$ boîtes de Szilard dont on connaît le contenu&nbsp;: on peut en tirer $N k_B T\ln 2$ de travail, et l'on récupère une bande de bits aléatoires. Charles Bennett a ainsi imaginé un moteur qui « brûle » de la mémoire vide. On parle aujourd'hui de <em>réservoir d'information</em>, au même titre que l'on parle de réservoir de chaleur.</li>
</ul>

### L'expérience de Lyon&nbsp;: effacer un bit sous le microscope

En 2012, l'équipe de Sergio Ciliberto, à l'École normale supérieure de Lyon, réalise l'expérience de pensée de Landauer. Le bit est une bille de silice de deux micromètres, dans l'eau, piégée par un laser dans un **potentiel à deux puits**&nbsp;: bille à gauche pour « 0 », à droite pour « 1 ». La barrière entre les puits est assez haute pour que l'agitation thermique ne fasse pas sauter la bille&nbsp;: la mémoire est stable.

Pour effacer, on suit un protocole proposé par Bennett&nbsp;: on abaisse la barrière, on incline le potentiel vers la droite (en déplaçant doucement le liquide), on relève la barrière, puis on redresse. D'où qu'elle parte, la bille finit à droite. En filmant la trajectoire, on calcule le travail fourni à chaque cycle, qui sur un cycle complet est égal à la chaleur cédée à l'eau.

L'animation ci-dessous refait l'expérience numériquement, sur quatre cents billes à la fois, dont la moitié part de chaque puits. Chaque bille subit la force du potentiel et les chocs aléatoires de l'eau (c'est une équation de Langevin).

<div class="dyn-fig">
<div class="fig-titre">Effacer un bit dans un potentiel à deux puits</div>
<div class="la-efface"></div>
<p class="dyn-cap">Quatre cents billes, la moitié dans chaque puits au départ (la couleur indique le puits de départ). Choisissez la durée du protocole, dans une unité où une bille met un temps 1 à diffuser d'un puits à l'autre&nbsp;; l'animation dure un dixième de cette durée en secondes. Sur le premier graphique, le potentiel se déforme et entraîne les billes&nbsp;; à la fin, les deux couleurs sont mêlées dans le puits de droite&nbsp;: l'information sur le puits de départ est perdue. Quelques rares billes peuvent retomber à gauche pendant le redressement, poussées par l'agitation thermique&nbsp;: l'effacement n'est jamais sûr à 100&nbsp;%. Sur le second, chaque point reporte la chaleur moyenne dissipée par bit&nbsp;: un effacement brutal dissipe beaucoup, un effacement lent s'approche de la limite de Landauer sans passer dessous (avec quatre cents billes, chaque point fluctue de quelques centièmes).</p>
</div>

C'est exactement ce qu'a trouvé l'équipe lyonnaise&nbsp;: la chaleur dissipée décroît quand on ralentit le protocole, à peu près comme $k\_B T\ln 2+\frac{B}{\tau}$ où $\tau$ est la durée, et tend vers la limite de Landauer sans la franchir. Le terme en $\frac1\tau$ est le prix de la précipitation&nbsp;: c'est du frottement, de l'irréversibilité ordinaire, que l'on peut réduire autant que l'on veut en prenant son temps. Le terme $k\_B T\ln 2$, lui, est incompressible. En 2014, l'équipe de John Bechhoefer a confirmé la limite à quelques pour cent près, et l'on a depuis vérifié le principe sur des bits magnétiques nanométriques et sur des systèmes quantiques (un ion piégé).

## L'exorcisme&nbsp;: où le démon paie-t-il&nbsp;?

Nous avons maintenant toutes les pièces. Longtemps, on a cru, à la suite de Szilárd, de Léon Brillouin et de Dennis Gabor, que le démon payait **au moment de la mesure**&nbsp;: pour voir une molécule, il faut l'éclairer, et dans une enceinte à la température $T$ le photon utilisé doit se détacher du rayonnement ambiant, donc porter une énergie supérieure à $k\_B T$, qui finit dissipée. L'argument est juste pour ce dispositif de mesure, mais il n'a rien de général. Bennett a montré qu'une mesure est une copie, que l'on peut en principe réaliser de façon réversible, sans coût minimal.

En 1982, Bennett déplace le projecteur (Oliver Penrose avait eu la même idée dès 1970). Le démon doit **noter** ce qu'il observe. Après un cycle, le gaz est revenu à son état initial, mais pas la mémoire du démon, qui contient le résultat de la mesure. Pour que la machine fonctionne vraiment en cycle, cette mémoire doit être remise à zéro. Et là, le principe de Landauer s'applique&nbsp;: effacer le bit dissipe au moins $k\_B T\ln 2$, précisément ce que la machine de Szilard venait de gagner. **Le démon ne viole pas le second principe&nbsp;: au mieux, il fait match nul.**

Suivons les comptes de la machine de Szilard, étape par étape. Tout est exprimé en bits ($k\_B\ln 2$ d'entropie par bit).

<div class="tableau-large">

| étape | incertitude sur la molécule | incertitude sur la mémoire | ce que la mémoire sait de la molécule | entropie du thermostat (variation) | **total** |
|:--|:-:|:-:|:-:|:-:|:-:|
| départ | 1 | 0 | 0 | 0 | **1** |
| après la mesure | 1 | 1 | 1 | 0 | **1** |
| après la détente | 1 | 1 | 0 | −1 | **1** |
| après l'effacement | 1 | 0 | 0 | 0 | **1** |

</div>

Le total s'obtient en ajoutant les deux incertitudes et l'entropie du thermostat, puis en retranchant ce que la mémoire sait de la molécule (pour ne pas compter deux fois la même incertitude).

Lisez la deuxième ligne&nbsp;: après la mesure, la mémoire est aussi incertaine que la molécule (pour un observateur extérieur, elle indique « G » ou « D » à pile ou face), mais les deux sont parfaitement **corrélées**. L'incertitude totale n'a pas changé&nbsp;: connaître l'une, c'est connaître l'autre. Tout le tour de passe-passe du démon est là. La détente **consomme cette corrélation**&nbsp;: à la fin, la molécule est de nouveau n'importe où, sans rapport avec la mémoire, et la corrélation perdue a servi à pomper un bit d'entropie hors du thermostat. Il reste un bit aléatoire dans la mémoire, que l'effacement renvoie au thermostat.

À aucun moment l'entropie totale n'a diminué. Le démon n'a fait que **déplacer** un bit d'entropie du thermostat vers sa mémoire, puis de sa mémoire vers le thermostat.

<div class="encadre">
<div class="encadre-titre">Mesurer ou effacer&nbsp;: le vrai partage des coûts</div>
<p>L'histoire que l'on raconte d'ordinaire (« Brillouin avait tort, c'est l'effacement qui coûte, pas la mesure ») est un peu trop tranchée. En 2009, Takahiro Sagawa et Masahito Ueda ont montré que le coût peut se répartir différemment entre la mesure et l'effacement selon la façon dont la mémoire est construite. Seule leur <b>somme</b> est contrainte&nbsp;:</p>
<p style="text-align:center;">$W_{\text{mesure}}+W_{\text{effacement}}\;\geqslant\;k_B T\,I,$</p>
<p>où $I$ est l'information acquise. Avec une mémoire symétrique (deux états de même énergie), la mesure peut être gratuite et l'effacement coûte $k_B T\ln 2$&nbsp;: c'est le scénario de Bennett. Avec une mémoire dissymétrique, on peut alléger l'effacement et alourdir la mesure. Ce qui est impossible, c'est d'échapper aux deux. Et le démon peut aussi refuser d'effacer&nbsp;: il lui faut alors une mémoire toujours plus grande, qui se remplit de bits aléatoires. Il n'a pas fait disparaître l'entropie du gaz, il l'a stockée.</p>
</div>

<div class="encadre">
<div class="encadre-titre">Une mesure réversible en mécanique quantique&nbsp;?</div>
<p>« Mesurer, c'est copier » semble se heurter à deux piliers de la théorie quantique&nbsp;: l'effondrement de la fonction d'onde, qui rend la mesure notoirement irréversible, et le théorème de non-clonage (Wootters et Zurek, Dieks, 1982), qui interdit de dupliquer un état inconnu. Il n'y a pourtant pas de contradiction, et c'est Wojciech Zurek qui l'a le mieux expliqué.</p>
<p>Le non-clonage interdit de copier un état <i>quelconque</i> $\alpha|0\rangle+\beta|1\rangle$. Une mesure, elle, copie seulement la <i>valeur</i> dans une base donnée, celle des états que l'appareil $M$ sait distinguer (ses « états pointeurs »). C'est une porte CNOT, qui est <b>unitaire</b>, donc réversible&nbsp;:</p>
<p style="text-align:center;">$\displaystyle(\alpha|0\rangle+\beta|1\rangle)\,|0\rangle_M\;\longrightarrow\;\alpha\,|0\rangle|0\rangle_M+\beta\,|1\rangle|1\rangle_M .$</p>
<p>Il suffit de rejouer la porte pour revenir en arrière. L'appareil ne contient pas un clone de l'état&nbsp;: il est <i>intriqué</i> avec lui, comme la mémoire du démon est corrélée à la molécule.</p>
<p>Ce qui rend la mesure irréversible n'est pas cette première étape, mais la suite. Un appareil réel n'est jamais isolé&nbsp;: l'environnement (air, lumière, agitation thermique) enregistre à son tour la valeur des états pointeurs, en un nombre immense d'exemplaires. C'est la <b>décohérence</b>. Pour défaire la mesure, il faudrait retrouver toutes ces copies, ce qui est impossible en pratique, et ce que l'on appelle l'effondrement est ce que cela donne pour qui n'a accès qu'au système et à l'appareil. On reconnaît le raisonnement de Landauer&nbsp;: l'information n'est pas détruite, elle est dispersée dans l'environnement. Zurek a même remarqué que seules les informations portées par les états pointeurs se copient ainsi en abondance, ce qui explique que plusieurs observateurs s'accordent sur le résultat d'une mesure («&nbsp;darwinisme quantique&nbsp;»).</p>
<p>Pour le démon, rien ne change&nbsp;: la copie est gratuite en principe, en quantique comme en classique, et seule la remise à zéro de la mémoire coûte $k_B T\ln 2$.</p>
<p>La page <a href="../../quantique/decoherence/">Décohérence et darwinisme quantique</a> développe ces idées, d'après le livre de Zurek.</p>
</div>

## Les démons au laboratoire

Pendant près d'un siècle et demi, tout cela est resté expérience de pensée. Erwin Schrödinger écrivait encore en 1952 que l'on n'expérimente jamais sur un seul atome ou une seule molécule, « pas plus qu'on n'élève des ichtyosaures au zoo ». Depuis les années 2000, les ichtyosaures sont au zoo.

**Un démon de lumière.** En 2008, l'équipe de Mark Raizen (Austin) piège des atomes dans un puits magnétique et y introduit une barrière optique à sens unique, formée de deux faisceaux laser accolés. Le premier change l'état interne de l'atome&nbsp;; le second repousse les atomes qui sont dans l'état initial, et laisse passer les autres. Un atome qui arrive du bon côté rencontre d'abord le premier faisceau, change d'état, traverse le second sans encombre, puis retombe dans son état initial en émettant un photon&nbsp;: le voilà de l'autre côté, et il ne peut plus revenir. En balayant lentement cette « diode à atomes » à travers le piège, on rassemble les atomes dans un coin en les refroidissant. Où est passée l'entropie&nbsp;? Dans le photon émis à chaque passage, parti dans une direction aléatoire&nbsp;: la lumière, d'abord parfaitement ordonnée, emporte l'information sur l'atome qui a traversé. L'équipe a vérifié que l'entropie gagnée par la lumière dépasse toujours celle perdue par les atomes. En 2007, l'équipe de David Leigh (Édimbourg) avait réalisé un démon chimique, une molécule en forme d'anneau enfilé sur un axe et munie d'une « porte » commandée par la lumière.

**Une machine de Szilard sur un escalier.** En 2010, l'équipe de Masaki Sano (Tokyo) place une bille de quelques centaines de nanomètres, agitée par le mouvement brownien, dans un potentiel en forme d'escalier incliné. Laissée à elle-même, la bille descend en moyenne, mais l'agitation thermique lui fait parfois gravir une marche. Une caméra la surveille&nbsp;: chaque fois qu'elle vient de monter, on bascule le potentiel pour lui barrer la route du retour. La bille grimpe l'escalier, et gagne de l'énergie potentielle, sans que personne ne l'ait poussée&nbsp;: seule l'information sur sa position a été utilisée. C'est la première conversion mesurée d'information en énergie.

<div class="dyn-fig">
<div class="fig-titre">Une bille brownienne sur un escalier</div>
<div class="la-escalier"></div>
<p class="dyn-cap">Chaque marche de l'escalier représente $0{,}8\ kT$, et chaque bosse à franchir $3\ kT$ environ. Sans démon, la bille dévale la pente par à-coups. Faites intervenir le démon&nbsp;: dès qu'il voit la bille franchir une crête vers le haut, il pose une cloison derrière elle (trait orange). La cloison ne pousse pas la bille et ne lui fournit aucun travail&nbsp;; elle ne fait que sélectionner les fluctuations favorables.</p>
</div>

**Un électron pour molécule.** En 2014, l'équipe de Jukka Pekola (Helsinki) construit une machine de Szilard électronique&nbsp;: la « molécule » est un unique électron, qui peut se trouver sur l'un ou l'autre de deux îlots métalliques minuscules, et le travail extrait par cycle approche $k\_B T\ln 2$.

Ajoutées à l'expérience de Lyon, ces réalisations donnent à la physique de l'information ce qui lui manquait&nbsp;: une base expérimentale.

## Le second principe, version augmentée

Ces expériences ont accompagné un renouveau théorique. En 2008, Sagawa et Ueda intègrent l'information au second principe lui-même. Pour un système à la température $T$ sur lequel on effectue des mesures, le travail maximal extractible devient

<div class="bloc bloc-theo bloc-sans-genre">
<div class="bloc-titre">Second principe avec mesure et rétroaction (Sagawa et Ueda)</div>


$$W\_{\max}=-\Delta F+k\_B T\\,I,$$

où $I$ est l'**information mutuelle** entre le système et le résultat des mesures (en unités naturelles).

</div>

L'information mutuelle est la bonne mesure de « ce que la mémoire sait du système ». Si $X$ désigne l'état du système et $M$ le contenu de la mémoire,

$$I=H(X)-H(X\mid M),$$

c'est-à-dire l'incertitude sur le système avant la mesure, moins celle qui subsiste une fois la mémoire lue. Elle est nulle si la mémoire n'a aucun rapport avec le système, et vaut $H(X)$ si la mesure est parfaite. Pour la machine de Szilard avec un taux d'erreur $\varepsilon$, on retrouve $I=\ln 2-H(\varepsilon)$, la formule de l'encadré sur l'information imparfaite, plus haut.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:400px"><svg viewBox="120 8 360 252" role="img" aria-label="Deux disques qui se recouvrent : l'un représente l'incertitude sur le système, l'autre l'incertitude sur la mémoire ; leur intersection est l'information mutuelle, ce que la mémoire sait du système."><circle cx="240" cy="135" r="95" fill="#004D80" fill-opacity="0.22" stroke="#004D80" stroke-width="2"/><circle cx="360" cy="135" r="95" fill="#C2770B" fill-opacity="0.22" stroke="#C2770B" stroke-width="2"/><path d="M300,61.35 A95,95 0 0,1 300,208.65 A95,95 0 0,1 300,61.35 Z" fill="#fdf6f9"/><circle cx="240" cy="135" r="95" fill="none" stroke="#004D80" stroke-width="2"/><circle cx="360" cy="135" r="95" fill="none" stroke="#C2770B" stroke-width="2"/></svg><span class="sch-l" style="left:21.11%;top:50.40%;color:#004D80">$H(X\mid M)$</span><span class="sch-l" style="left:78.89%;top:50.40%;color:#C2770B">$H(M\mid X)$</span><span class="sch-l" style="left:50.00%;top:50.40%;color:#970E53;font-size:1.35em">$I$</span><span class="sch-l" style="left:33.33%;top:7.14%;color:#004D80">système&nbsp;: $H(X)$</span><span class="sch-l" style="left:66.67%;top:94.44%;color:#C2770B">mémoire&nbsp;: $H(M)$</span></div></div><p class="schema-cap">Les deux disques représentent l'incertitude sur le système, $H(X)$, et sur la mémoire, $H(M)$. Leur partie commune est l'information mutuelle $I$&nbsp;: ce que l'on apprend sur le système en lisant la mémoire, et réciproquement. Le reste du premier disque, $H(X\mid M)$, est ce qui reste inconnu du système une fois la mémoire lue&nbsp;; le reste du second, $H(M\mid X)$, est le bruit de la mesure. C'est l'information mutuelle, et elle seule, qui se convertit en travail.</p></div>

La formule met l'information, l'entropie et l'énergie sur le même plan. Appliquée à un moteur qui fonctionne entre une source chaude à $T\_2$ et une source froide à $T\_1$, elle donne

$$W\_{\max}=\left(1-\frac{T\_1}{T\_2}\right)Q\_2+k\_B T\_1\\,I .$$

Sans mesure ($I=0$), on reconnaît le rendement de Carnot. Avec mesure et rétroaction, le moteur fait mieux, et peut même fonctionner avec **une seule source** ($T\_1=T\_2$), ce qu'interdit la formulation de Kelvin. Il n'y a pas de contradiction&nbsp;: dans un moteur ordinaire, la source froide sert à évacuer l'entropie&nbsp;; ici, ce rôle est tenu par la mémoire, qui absorbe l'entropie sous forme de bits. La mémoire est un réservoir d'un nouveau genre, qui n'échange ni chaleur ni travail, mais de l'information. Et si l'on inclut dans le bilan le coût de sa remise à zéro, l'énoncé de Kelvin est rétabli.

<details class="encadre">
<summary class="encadre-titre">Un second principe valable seulement en moyenne</summary>

À l'échelle d'une bille brownienne, le travail fourni lors d'une transformation fluctue d'un essai à l'autre. Le second principe, $W\geqslant\Delta F$, ne porte que sur la <b>moyenne</b>&nbsp;; certaines réalisations individuelles le « violent » (dans l'expérience de Lyon, certains effacements dissipent moins que $k\_B T\ln 2$, et quelques-uns absorbent même de la chaleur). Ces fluctuations ne sont pas quelconques. Christopher Jarzynski a montré en 1997 que

$$\left\langle \mathrm{e}^{-(W-\Delta F)/k\_B T}\right\rangle=1,$$

égalité exacte, même très loin de l'équilibre, dont l'inégalité $\langle W\rangle\geqslant\Delta F$ est une conséquence. En présence de mesures et de rétroaction, Sagawa et Ueda ont obtenu la généralisation

$$\left\langle \mathrm{e}^{-(W-\Delta F)/k\_B T-I}\right\rangle=1,$$

où $I$ est cette fois l'information acquise lors de chaque réalisation. Elle entraîne $\langle W\rangle\geqslant\Delta F-k\_B T\langle I\rangle$&nbsp;: on peut fournir moins de travail que $\Delta F$ (ou en extraire davantage), dans la limite exacte de l'information dont on dispose. Maxwell avait raison sur un point&nbsp;: le second principe est bien une loi statistique. Mais c'est une statistique qui inclut le démon.

</details>

## Ce que cela change

### Pour les ordinateurs

Le principe de Landauer ne concerne pas que la touche « effacer ». Il s'applique à toute opération logiquement irréversible, c'est-à-dire qui a moins de sorties distinctes que d'entrées. Une porte ET reçoit deux bits et n'en rend qu'un&nbsp;: quand elle répond 0, impossible de savoir si l'entrée était 00, 01 ou 10. De l'information est perdue à chaque opération, donc de la chaleur est produite.

À température ambiante, $k\_B T\ln 2\approx3\times10^{-21}\ \mathrm{J}$, soit $0{,}018$ électronvolt. Effacer un gigaoctet à la limite de Landauer dissiperait $2\times10^{-11}$ joule, de quoi soulever d'un millimètre un grain de sable d'un dixième de millimètre. Les transistors actuels dissipent encore plusieurs milliers de fois plus par opération, mais l'écart se réduit depuis des décennies, et l'évacuation de la chaleur est devenue le principal obstacle à la miniaturisation. Les extrapolations que citent Lutz et Ciliberto plaçaient la rencontre avec la limite vers 2035&nbsp;: une frontière fixée non par la technologie, mais par le second principe.

Peut-on la contourner&nbsp;? Oui, en n'effaçant rien. Bennett a montré dès 1973 que tout calcul peut être mené avec des opérations **logiquement réversibles** (des portes qui ont autant de sorties que d'entrées, comme la porte de Toffoli), en conservant les résultats intermédiaires puis en « décalculant » pour les défaire proprement. Un tel ordinateur pourrait, en principe, calculer avec une dissipation aussi faible que l'on veut, à condition de calculer lentement. Ce n'est pas qu'une curiosité&nbsp;: les ordinateurs quantiques sont, par construction, des machines réversibles.

### Pour le vivant

Les cellules sont des machines à traiter de l'information&nbsp;: elles copient leur ADN, lisent des concentrations chimiques dans leur milieu, communiquent. Et elles le font remarquablement près des limites fondamentales. Bennett notait que l'enzyme qui transcrit l'ADN en ARN ne dissipe qu'une vingtaine de $k\_B T$ par nucléotide copié, bien mieux que n'importe quel circuit électronique.

Le principe de Landauer devient alors un outil. Pankaj Mehta et David Schwab ont calculé en 2012 le coût énergétique minimal qu'une cellule doit payer pour « mesurer » la concentration d'une molécule dans son environnement&nbsp;: apprendre a un prix, et il existe un compromis entre la précision de la mesure et l'énergie dépensée. De même, le moteur qui fait tourner le flagelle de la bactérie *Escherichia coli*, et qui change de sens selon la concentration d'une protéine régulatrice, a été modélisé comme un démon de Maxwell&nbsp;: sa sensibilité extrême se paie en énergie consommée.

## Jusqu'aux trous noirs

Il y a un endroit de l'Univers où la question « où va l'information&nbsp;? » se pose avec une acuité particulière.

### La tasse de thé de Wheeler

Vers 1970, John Wheeler soumet une énigme à son étudiant Jacob Bekenstein. Je prends une tasse de thé chaud (de l'entropie) et je la jette dans un trou noir. Or un trou noir, vu de l'extérieur, est l'objet le plus simple qui soit&nbsp;: il est entièrement décrit par sa masse, sa charge et son moment cinétique. La tasse a disparu, son entropie aussi. L'entropie de l'Univers accessible a diminué&nbsp;: **le trou noir est le démon de Maxwell ultime**, une poubelle à entropie.

C'est le paradoxe du démon, à l'envers. Et la solution a la même forme&nbsp;: il faut que le trou noir lui-même porte une entropie, qui augmente quand on y jette quelque chose. Bekenstein remarque qu'une grandeur se comporte exactement ainsi. Stephen Hawking venait de démontrer que **l'aire de l'horizon** d'un trou noir ne peut jamais diminuer, ce qui ressemble furieusement à un second principe. Bekenstein propose donc, en 1972, que l'entropie d'un trou noir soit proportionnelle à l'aire de son horizon, et énonce un **second principe généralisé**&nbsp;: la somme de l'entropie ordinaire, hors des trous noirs, et de l'entropie des trous noirs ne diminue jamais.

<details class="encadre">
<summary class="encadre-titre">Pourquoi l'aire&nbsp;? Un calcul d'ordre de grandeur à la Bekenstein</summary>

Cherchons la plus petite quantité d'information que l'on puisse jeter dans un trou noir, et voyons de combien l'horizon grandit.

Le messager le plus économe est un photon. Pour qu'il ne porte qu'un bit environ (« je suis tombé dedans »), il faut qu'on ne puisse même pas dire <em>où</em> il est entré&nbsp;: sa longueur d'onde doit être de l'ordre de la taille du trou noir, $\lambda\sim R$. Son énergie est alors $E\sim\frac{hc}{R}$, et la masse du trou noir augmente de $\delta M=\frac{E}{c^2}\sim\frac{h}{Rc}$.

Le rayon de l'horizon est le rayon de Schwarzschild, $R=\frac{2GM}{c^2}$, et son aire $A=4\pi R^2=\frac{16\pi G^2M^2}{c^4}$. Donc

$$\begin{aligned}\delta A&=\frac{32\pi G^2 M}{c^4}\\,\delta M\\\\ &\sim\frac{32\pi G^2 M}{c^4}\cdot\frac{h}{Rc}\\\\ &=\frac{16\pi\\,G h}{c^3}.\end{aligned}$$

La masse $M$ a disparu du résultat&nbsp;! **Chaque bit ajouté augmente l'aire de la même quantité, quelle que soit la taille du trou noir**, et cette quantité est, à un facteur numérique près, le carré de la longueur de Planck $\ell\_P=\sqrt{G\hbar/c^3}\approx1{,}6\times10^{-35}\ \mathrm m$. Le nombre de bits engloutis est donc proportionnel à l'aire, comptée en aires de Planck.

</details>

Hawking trouve d'abord l'idée absurde&nbsp;: qui dit entropie dit température, et un corps qui a une température rayonne. Or rien ne sort d'un trou noir. En 1974, en voulant réfuter Bekenstein, il découvre que si&nbsp;: à cause des effets quantiques au voisinage de l'horizon, un trou noir émet un rayonnement thermique, à la température

$$T\_H=\frac{\hbar c^3}{8\pi G M k\_B},$$

ce qui fixe le coefficient de proportionnalité de Bekenstein&nbsp;:

<div class="bloc bloc-theo bloc-sans-genre">
<div class="bloc-titre">Entropie d'un trou noir (Bekenstein et Hawking)</div>


$$\begin{gathered}S\_{\text{trou noir}}=k\_B\\,\frac{A}{4\\,\ell\_P^{\\,2}},\\\\ \text{avec}\quad \ell\_P^{\\,2}=\frac{G\hbar}{c^3}.\end{gathered}$$

</div>

Un quart de l'aire de l'horizon, mesurée en aires de Planck&nbsp;: dans cette seule formule figurent la gravitation ($G$), la relativité ($c$), la mécanique quantique ($\hbar$) et la thermodynamique ($k\_B$).

### Le trou noir comme gomme de Landauer

On peut relire ces formules avec les lunettes de cette page. Quand un trou noir absorbe l'énergie $\delta E$, son entropie augmente de $\delta S=\frac{\delta E}{T\_H}$ (c'est la relation de Clausius, qui se vérifie directement sur les deux formules précédentes). Pour y faire disparaître un bit, c'est-à-dire augmenter son entropie de $k\_B\ln 2$, il faut donc lui fournir

$$\delta E=k\_B T\_H\ln 2 .$$

**Un trou noir efface l'information exactement à la limite de Landauer**, à sa propre température. On vérifie d'ailleurs que l'énergie du photon de l'encadré précédent, de longueur d'onde comparable à l'horizon, varie comme $k\_B T\_H$&nbsp;: toutes deux sont proportionnelles à $\frac{\hbar c}{R}$. Et comme cette température est minuscule pour un trou noir stellaire (soixante milliardièmes de kelvin pour une masse solaire), l'effacement y est extraordinairement bon marché&nbsp;: c'est la raison pour laquelle les trous noirs peuvent contenir tant d'entropie.

Car ils en contiennent une quantité prodigieuse. Un trou noir d'une masse solaire, de trois kilomètres de rayon, a une entropie de $10^{77}\ k\_B$, dix milliards de milliards de fois celle du Soleil. Aucun objet de même taille ne peut faire mieux&nbsp;: le trou noir est l'état d'entropie maximale, ce vers quoi tout s'effondre si l'on tasse trop d'information dans une région.

<div class="schema"><div class="ent-barres"><div class="ent-rang"><span class="ent-nom">le Soleil</span><span class="ent-piste"><i style="width:10.7%;background:#94A3B8"></i></span><span class="ent-val" style="color:#64748B">10<sup>58</sup></span></div><div class="ent-rang"><span class="ent-nom">trou noir d'une masse solaire</span><span class="ent-piste"><i style="width:36.0%;background:#004D80"></i></span><span class="ent-val" style="color:#004D80">10<sup>77</sup></span></div><div class="ent-rang"><span class="ent-nom">rayonnement fossile de tout l'Univers observable</span><span class="ent-piste"><i style="width:53.3%;background:#94A3B8"></i></span><span class="ent-val" style="color:#64748B">10<sup>90</sup></span></div><div class="ent-rang"><span class="ent-nom">Sagittarius A* (4 millions de masses solaires)</span><span class="ent-piste"><i style="width:53.3%;background:#004D80"></i></span><span class="ent-val" style="color:#004D80">10<sup>90</sup></span></div><div class="ent-rang"><span class="ent-nom">tous les trous noirs de l'Univers observable</span><span class="ent-piste"><i style="width:72.0%;background:#004D80"></i></span><span class="ent-val" style="color:#004D80">10<sup>104</sup></span></div><div class="ent-rang"><span class="ent-nom">horizon cosmologique</span><span class="ent-piste"><i style="width:96.0%;background:#970E53"></i></span><span class="ent-val" style="color:#970E53">10<sup>122</sup></span></div></div><p class="schema-cap">Quelques entropies, en unités de $k_B$ (ordres de grandeur&nbsp;; la longueur des barres est à l'échelle logarithmique, de $10^{50}$ à $10^{125}$). Le seul trou noir central de notre Galaxie contient autant d'entropie que tout le rayonnement fossile de l'Univers observable. L'entropie de l'Univers est, de très loin, dominée par ses trous noirs, et plus encore par son horizon cosmologique (dernière barre, expliquée ci-dessous).</p></div>

La dernière barre du diagramme demande une explication, car elle ne correspond à aucun objet. L'expansion de l'Univers s'accélère, si bien que les galaxies très lointaines s'éloignent trop vite pour que la lumière qu'elles émettent aujourd'hui nous parvienne jamais. Il existe donc autour de nous une frontière, située à environ seize milliards d'années-lumière, au-delà de laquelle plus rien de ce qui se passe ne pourra nous atteindre&nbsp;: c'est l'**horizon cosmologique**. C'est un horizon de trou noir retourné comme un gant. Nous ne sommes pas à l'extérieur d'une région dont rien ne sort, mais à l'intérieur d'une région où plus rien n'entre.

Gary Gibbons et Stephen Hawking ont montré en 1977 que cet horizon obéit aux mêmes lois que celui d'un trou noir. Il a une température (de l'ordre de $10^{-30}$ kelvin, totalement indétectable) et une entropie donnée par la même formule, un quart de son aire en unités de Planck. Avec un rayon de $1{,}5\times10^{26}$ mètres, on trouve environ $10^{122}\ k\_B$, un milliard de milliards de fois plus que tous les trous noirs réunis.

Que compte cette entropie&nbsp;? La lecture la plus prudente est celle de cette page&nbsp;: une information manquante, celle qui concerne tout ce qui a franchi l'horizon et nous est désormais inaccessible. On l'interprète aussi comme un plafond&nbsp;: $10^{122}$ bits environ seraient le maximum d'information que pourra jamais contenir la portion d'Univers avec laquelle nous pouvons interagir. Mais contrairement au cas des trous noirs, on ne sait pas dire de quels « micro-états » cette entropie fait le décompte, ni même si la question a un sens, puisque cet horizon dépend de l'observateur (chaque galaxie a le sien). C'est l'une des questions ouvertes de la gravitation quantique.

Autre surprise&nbsp;: l'entropie d'un trou noir croît comme sa **surface**, alors que celle de tout système ordinaire croît comme son volume. La quantité maximale d'information que peut contenir une région de l'espace serait donc fixée par l'aire de sa frontière, à raison d'un bit pour quelques aires de Planck. C'est le **principe holographique**, évoqué sur la page [Entropie et information](../entropie/).

### L'information peut-elle vraiment disparaître&nbsp;?

Reste une question, la plus difficile. Tout au long de cette page, l'information « effacée » n'était jamais détruite&nbsp;: elle partait dans l'environnement, et un démon assez habile aurait pu, en principe, la reconstituer. Les lois microscopiques sont réversibles. Avec un trou noir, c'est moins clair. Puisqu'il rayonne, il perd de la masse et finit par s'évaporer entièrement (en $10^{67}$ ans pour une masse solaire). Selon le calcul de Hawking, le rayonnement émis est parfaitement thermique&nbsp;: il ne dépend que de la masse du trou noir, pas de ce qui y est tombé. Une encyclopédie et un tas de sable de même masse donneraient exactement les mêmes cendres. L'information serait alors détruite pour de bon, en contradiction avec la mécanique quantique. C'est le **paradoxe de l'information**, formulé par Hawking en 1976.

La plupart des physiciens pensent aujourd'hui que l'information ressort, subtilement encodée dans les corrélations du rayonnement, comme elle l'est dans la fumée d'un livre qui brûle. Don Page a montré en 1993 à quoi devrait alors ressembler l'entropie du rayonnement au cours du temps (elle croît, puis décroît jusqu'à zéro), et des calculs menés depuis 2019 retrouvent cette courbe à partir de la gravité elle-même. Comment l'information franchit l'horizon reste en revanche mal compris&nbsp;; la question touche à la nature de l'espace-temps, et rejoint les idées présentées sur la page [ER = EPR](../../quantique/erepr/).

## En bref

<ul>
<li><b>L'entropie thermodynamique est une information manquante</b>&nbsp;: celle qui sépare la description macroscopique d'un système de son micro-état. Le facteur de conversion est $k_B\ln 2$ par bit.</li>
<li><b>L'information est une ressource thermodynamique</b>&nbsp;: connaître un bit sur un système à la température $T$ permet d'en tirer $k_B T\ln 2$ de travail, et pas davantage.</li>
<li><b>L'information est toujours inscrite quelque part</b>, dans une mémoire qui est un système physique et dont l'entropie compte. Le second principe s'applique à l'ensemble formé par le système, la mémoire et l'environnement.</li>
<li><b>Oublier a un prix</b>&nbsp;: effacer un bit inconnu rejette au moins $k_B T\ln 2$ de chaleur. C'est ce qui interdit au démon de Maxwell de gagner.</li>
<li><b>L'information ne disparaît pas, elle se disperse</b>&nbsp;: dans la chaleur d'un microprocesseur, dans les photons d'un piège à atomes, et peut-être dans le rayonnement d'un trou noir.</li>
</ul>



## Sources

> Lutz, E. et Ciliberto, S. « Information: From Maxwell's demon to Landauer's eraser », *Physics Today* 68 (9), 30 (2015). [🌐](https://physicstoday.aip.org/features/information-from-maxwells-demon-to-landauers-eraser)<br>
Szilard, L. « Über die Entropieverminderung in einem thermodynamischen System bei Eingriffen intelligenter Wesen », *Zeitschrift für Physik* 53, 840 (1929).<br>
Landauer, R. « Irreversibility and heat generation in the computing process », *IBM Journal of Research and Development* 5, 183 (1961).<br>
Bennett, C. H. « The thermodynamics of computation, a review », *International Journal of Theoretical Physics* 21, 905 (1982).<br>
Toyabe, S. *et al.* « Experimental demonstration of information-to-energy conversion and validation of the generalized Jarzynski equality », *Nature Physics* 6, 988 (2010).<br>
Bérut, A. *et al.* « Experimental verification of Landauer's principle linking information and thermodynamics », *Nature* 483, 187 (2012).<br>
Sagawa, T. et Ueda, M. « Second law of thermodynamics with discrete quantum feedback control », *Physical Review Letters* 100, 080403 (2008).<br>
Jaynes, E. T. « The Gibbs Paradox », dans *Maximum Entropy and Bayesian Methods*, Kluwer (1992). [🌐](https://bayes.wustl.edu/etj/articles/gibbs.paradox.pdf)<br>
Bekenstein, J. D. « Black Holes and Entropy », *Physical Review D* 7, 2333 (1973).<br>
Egan, C. A. et Lineweaver, C. H. « A Larger Estimate of the Entropy of the Universe », *The Astrophysical Journal* 710, 1825 (2010). [🌐](https://arxiv.org/abs/0909.3983)

<script src="/js/dynsys.js"></script>
<script src="/js/landauer.js"></script>

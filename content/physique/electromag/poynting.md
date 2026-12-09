+++
title = "Poynting et circuits"
date = 2026-12-08T10:00:00+01:00
weight = 3
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.bloc-def > .bloc-titre::before { content: "Définition ("; }
.bloc-prop > .bloc-titre::before { content: "Propriété ("; }
.bloc-theo > .bloc-titre::before { content: "Théorème ("; }
.bloc-titre::after { content: ")"; }
.bloc-sans-genre > .bloc-titre::before, .bloc-sans-genre > .bloc-titre::after { content: ""; }
.tableau-large { overflow-x: auto; }
.tableau-large table { width: auto; min-width: 22rem; margin: 0 auto; }
mjx-container[display="true"] { max-width: 100%; overflow-x: auto; overflow-y: hidden; }
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# Vecteur de Poynting, dans et hors d'un circuit

On dit souvent que l'énergie « circule dans les fils » d'un circuit. Les équations de Maxwell décrivent autre chose&nbsp;: l'énergie est portée par les champs $\vec E$ et $\vec B$, et c'est le **vecteur de Poynting** qui indique par où elle passe. Dans un circuit en régime continu, la puissance dissipée dans un dipôle ohmique **entre** par sa surface, et l'énergie transmise par une paire de fils passe dans l'espace qui les entoure, pas dans le métal.

La page rappelle d'abord le théorème de Poynting, puis suit l'énergie le long des fils et autour de chacun des quatre dipôles usuels&nbsp;: dipôle ohmique, pile, condensateur et bobine. Elle se termine par la simulation électromagnétique complète d'un circuit $RC$, dans lequel une pile charge un condensateur à travers un dipôle ohmique.

Ces notions permettent aussi de comprendre un cas où l'intuition d'une énergie « dans les fils » échoue&nbsp;: une pile et une ampoule placées à un mètre l'une de l'autre, reliées par des fils de plusieurs centaines de milliers de kilomètres. Au bout de combien de temps l'ampoule s'allume-t-elle&nbsp;? La page [Quand l'ampoule s'allume-t-elle&nbsp;?](../ampoule/) traite cette question pas à pas.

## Énergie électromagnétique et vecteur de Poynting

<div class="bloc bloc-def">
<div class="bloc-titre">Vecteur de Poynting</div>

Le **vecteur de Poynting** est le champ de vecteurs

$$\vec\Pi = \frac{\vec E\wedge\vec B}{\mu\_0}\qquad(\mathrm{W\\,m^{-2}}).$$

Son flux $\iint \vec\Pi\cdot\mathrm d\vec A$ à travers une surface orientée est la puissance électromagnétique qui la traverse dans le sens de la normale. La **densité volumique d'énergie électromagnétique** est

$$u\_{\mathrm{em}} = \frac{\varepsilon\_0 E^2}{2} + \frac{B^2}{2\mu\_0}\qquad(\mathrm{J\\,m^{-3}}).$$

</div>

Pourquoi ces deux expressions&nbsp;? Partons de la puissance que les champs cèdent aux charges, $\vec\jmath\cdot\vec E$ par unité de volume (c'est la puissance de la force $q\vec E$ sur des charges de vitesse $\vec v$, sommée sur les charges d'un volume unité&nbsp;; la force magnétique, perpendiculaire à $\vec v$, ne travaille pas). L'équation de Maxwell-Ampère permet d'exprimer $\vec\jmath$ avec les champs&nbsp;: $\vec\jmath = \overrightarrow{\mathrm{rot}}\\,\vec B/\mu\_0 - \varepsilon\_0\\,\partial\vec E/\partial t$. L'identité $\mathrm{div}(\vec E\wedge\vec B) = \vec B\cdot\overrightarrow{\mathrm{rot}}\\,\vec E - \vec E\cdot\overrightarrow{\mathrm{rot}}\\,\vec B$ et l'équation de Maxwell-Faraday $\overrightarrow{\mathrm{rot}}\\,\vec E = -\partial\vec B/\partial t$ donnent alors

$$\vec\jmath\cdot\vec E = -\frac{\partial}{\partial t}\Big(\frac{\varepsilon\_0E^2}{2} + \frac{B^2}{2\mu\_0}\Big) - \mathrm{div}\\,\frac{\vec E\wedge\vec B}{\mu\_0}.$$

La puissance cédée aux charges est prélevée sur une grandeur stockée, $u\_{\mathrm{em}}$, et sur une grandeur qui circule, $\vec\Pi$. C'est la conservation locale de l'énergie.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Poynting</div>

En tout point,

$$\frac{\partial u\_{\mathrm{em}}}{\partial t} + \mathrm{div}\\,\vec\Pi = -\vec\jmath\cdot\vec E,$$

où $\vec\jmath$ est la densité de courant. Pour un volume $\mathcal V$ limité par la surface fermée $\Sigma$ (normale sortante), l'énergie électromagnétique $W = \iiint\_{\mathcal V} u\_{\mathrm{em}}\\,\mathrm d\tau$ vérifie

$$\frac{\mathrm dW}{\mathrm dt} = -\oint\_{\Sigma}\vec\Pi\cdot\mathrm d\vec A - \iiint\_{\mathcal V}\vec\jmath\cdot\vec E\\,\mathrm d\tau.$$

</div>

L'énergie contenue dans $\mathcal V$ varie parce que de l'énergie **traverse** $\Sigma$ (premier terme) ou parce que la matière en échange avec les champs (second terme). $\vec\jmath\cdot\vec E$ est la puissance volumique cédée par les champs aux charges&nbsp;: positive dans un dipôle ohmique, où elle est dissipée par effet Joule, négative dans un générateur, où les charges sont poussées contre le champ électrique et cèdent de l'énergie aux champs.

Le théorème ne fixe $\vec\Pi$ qu'à un rotationnel près&nbsp;: ajouter à $\vec\Pi$ le rotationnel d'un champ quelconque ne change ni sa divergence ni le flux à travers une surface fermée. La définition $\vec E\wedge\vec B/\mu\_0$ est le choix standard, et c'est celui qu'on utilise partout ci-dessous.

## L'énergie le long des fils

### Dans un câble coaxial

Entre un conducteur central de rayon $a$, parcouru par le courant $I$, et un conducteur extérieur de rayon $b$ qui ramène le courant, la **tension** $\Delta V$ est la différence de potentiel entre le conducteur central et le conducteur extérieur. Le conducteur central porte la charge $\lambda$ par unité de longueur. Par symétrie, le champ électrique entre les conducteurs est radial, et le théorème de Gauss appliqué à un cylindre de rayon $r$ donne $E\_r = \lambda/(2\pi\varepsilon\_0 r)$&nbsp;; en intégrant de $a$ à $b$, $\Delta V = \lambda\ln(b/a)/(2\pi\varepsilon\_0)$. Le champ magnétique est orthoradial, et le théorème d'Ampère appliqué à un cercle de rayon $r$ donne $B\_\varphi$. En coordonnées cylindriques,

$$E\_r = \frac{\Delta V}{r\ln(b/a)},\qquad B\_\varphi = \frac{\mu\_0 I}{2\pi r}\qquad(a<r<b).$$

Le produit $\vec E\wedge\vec B$ est alors orienté le long de l'axe&nbsp;:

$$\Pi\_z = \frac{E\_r B\_\varphi}{\mu\_0} = \frac{\Delta V\\,I}{2\pi r^2\ln(b/a)}.$$

La puissance qui traverse une section du câble est

$$\int\_a^b \Pi\_z\\,2\pi r\\,\mathrm dr = \frac{\Delta V\\,I}{\ln(b/a)}\int\_a^b\frac{\mathrm dr}{r} = \Delta V\\,I.$$

On retrouve la puissance électrique usuelle, mais elle est transportée **dans l'espace entre les conducteurs**. Dans des conducteurs parfaits, le champ électrique est nul et le vecteur de Poynting aussi&nbsp;: rien ne passe dans le métal. Les conducteurs servent à guider les champs.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:290px"><p class="sch-h">Câble coaxial</p><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 176" role="img" aria-label="Câble coaxial : champ électrique radial, champ magnétique azimutal, vecteur de Poynting le long du câble"><rect x="20" y="14" width="260" height="20" rx="3" fill="#E8EDF3" stroke="#64748B" stroke-width="1.6"/><rect x="20" y="142" width="260" height="20" rx="3" fill="#E8EDF3" stroke="#64748B" stroke-width="1.6"/><rect x="20" y="78" width="260" height="20" rx="3" fill="#DCE8F4" stroke="#64748B" stroke-width="1.6"/><line x1="64" y1="76" x2="64" y2="49" stroke="#0B4F7C" stroke-width="2"/><polygon points="64,42 68.5,50 59.5,50" fill="#0B4F7C"/><line x1="64" y1="100" x2="64" y2="127" stroke="#0B4F7C" stroke-width="2"/><polygon points="64,134 59.5,126 68.5,126" fill="#0B4F7C"/><circle cx="118" cy="58" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><circle cx="118" cy="58" r="2.4" fill="#B8680A"/><circle cx="118" cy="118" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="113" y1="113" x2="123" y2="123" stroke="#B8680A" stroke-width="1.6"/><line x1="113" y1="123" x2="123" y2="113" stroke="#B8680A" stroke-width="1.6"/><line x1="160" y1="58" x2="226" y2="58" stroke="#970E53" stroke-width="3.2"/><polygon points="236,58 225,64 225,52" fill="#970E53"/><line x1="160" y1="118" x2="226" y2="118" stroke="#970E53" stroke-width="3.2"/><polygon points="236,118 225,124 225,112" fill="#970E53"/></svg><span class="sch-l" style="left:27.00%;top:32.95%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:46.00%;top:32.95%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:66.00%;top:25.57%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:50.00%;top:50.00%;color:#0B4F7C;font-size:.85em">$+V,\ I\to$</span><span class="sch-l" style="left:50.00%;top:13.64%;color:#64748B;font-size:.85em">$0,\ I\leftarrow$</span></div><p class="sch-n">l'énergie voyage dans l'espace entre les conducteurs</p></div></div><p class="schema-cap">Câble coaxial en coupe longitudinale, le courant $I$ allant vers la droite dans le conducteur central et revenant par le conducteur extérieur ($\odot$&nbsp;: champ sortant de la page, $\otimes$&nbsp;: champ entrant). Le champ électrique est radial, le champ magnétique orthoradial, et le vecteur de Poynting est parallèle à l'axe, dans l'espace entre les deux conducteurs.</p></div>

### Le long d'une paire de fils&nbsp;: les charges de surface

Un fil parcouru par un courant porte des charges de surface, qui entretiennent le champ électrique dans le métal là où il est résistif et créent aussi un champ électrique à l'extérieur, **radial** près du fil. Si le fil est au potentiel $V$, l'environnement situé à la distance $D$ servant de référence, le calcul du coaxial s'applique avec $b = D$&nbsp;: pour $a<r\ll D$,

$$E\_r \simeq \frac{V}{r\ln(D/a)},$$

et, avec $B\_\varphi = \mu\_0 I/(2\pi r)$,

$$\Pi\_z = \frac{E\_r B\_\varphi}{\mu\_0} \simeq \frac{VI}{2\pi r^2\ln(D/a)}.$$

C'est la même expression que dans le coaxial, l'environnement jouant le rôle du conducteur extérieur&nbsp;: **il y a un vecteur de Poynting parallèle au fil, dans l'espace qui l'entoure**, de même sens que le courant si $V>0$, et un flux $VI$ à travers un plan perpendiculaire au fil. Mais $V$ dépend de l'environnement, et un fil seul ne transporte rien de mesurable. Pour deux conducteurs, parcourus par $I$ et $-I$ et aux potentiels $V\_1$ et $V\_2$, les contributions $V\_1 I$ et $-V\_2 I$ s'ajoutent et le flux net à travers une section de la ligne vaut

$$\Phi = (V\_1 - V\_2)\\,I = \Delta V\\,I,$$

indépendant de l'environnement. C'est le cas d'un circuit usuel&nbsp;: une pile de tension $U$ qui alimente un dipôle ohmique par deux longs fils envoie la puissance $UI$ le long des fils, dans l'espace qui les entoure.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:290px"><p class="sch-h">Un fil parcouru par un courant</p><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 192" role="img" aria-label="Fil parcouru par un courant : charges de surface, champ électrique oblique, champ magnétique et vecteur de Poynting presque parallèle au fil"><rect x="30" y="82" width="240" height="28" rx="4" fill="#E8EDF3" stroke="#64748B" stroke-width="1.6"/><line x1="42" y1="96" x2="71" y2="96" stroke="#0B4F7C" stroke-width="2"/><polygon points="78,96 70,100.5 70,91.5" fill="#0B4F7C"/><line x1="132" y1="96" x2="161" y2="96" stroke="#0B4F7C" stroke-width="2"/><polygon points="168,96 160,100.5 160,91.5" fill="#0B4F7C"/><line x1="222" y1="96" x2="251" y2="96" stroke="#0B4F7C" stroke-width="2"/><polygon points="258,96 250,100.5 250,91.5" fill="#0B4F7C"/><path d="M42.4 77L49.6 77M46 73.4L46 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M42.4 115L49.6 115M46 111.4L46 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M78.4 77L85.6 77M82 73.4L82 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.9"/><path d="M78.4 115L85.6 115M82 111.4L82 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.9"/><path d="M114.4 77L121.6 77M118 73.4L118 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.8"/><path d="M114.4 115L121.6 115M118 111.4L118 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.8"/><path d="M150.4 77L157.6 77M154 73.4L154 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.7"/><path d="M150.4 115L157.6 115M154 111.4L154 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.7"/><path d="M186.4 77L193.6 77M190 73.4L190 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.6"/><path d="M186.4 115L193.6 115M190 111.4L190 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.6"/><path d="M222.4 77L229.6 77M226 73.4L226 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.5"/><path d="M222.4 115L229.6 115M226 111.4L226 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.5"/><path d="M254.4 77L261.6 77M258 73.4L258 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.3999999999999999"/><path d="M254.4 115L261.6 115M258 111.4L258 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.3999999999999999"/><line x1="57" y1="68" x2="63.3" y2="42.8" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="65,36 67.4,44.9 58.7,42.7" fill="#0B4F7C"/><line x1="57" y1="124" x2="63.3" y2="149.2" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="65,156 58.7,149.3 67.4,147.1" fill="#0B4F7C"/><line x1="157" y1="68" x2="163.3" y2="42.8" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="165,36 167.4,44.9 158.7,42.7" fill="#0B4F7C"/><line x1="157" y1="124" x2="163.3" y2="149.2" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="165,156 158.7,149.3 167.4,147.1" fill="#0B4F7C"/><line x1="247" y1="68" x2="253.3" y2="42.8" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="255,36 257.4,44.9 248.7,42.7" fill="#0B4F7C"/><line x1="247" y1="124" x2="253.3" y2="149.2" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="255,156 248.7,149.3 257.4,147.1" fill="#0B4F7C"/><circle cx="110" cy="44" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><circle cx="110" cy="44" r="2.4" fill="#B8680A"/><circle cx="110" cy="148" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="105.7" y1="143.7" x2="114.3" y2="152.3" stroke="#B8680A" stroke-width="1.6"/><line x1="105.7" y1="152.3" x2="114.3" y2="143.7" stroke="#B8680A" stroke-width="1.6"/><circle cx="210" cy="44" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><circle cx="210" cy="44" r="2.4" fill="#B8680A"/><circle cx="210" cy="148" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="205.7" y1="143.7" x2="214.3" y2="152.3" stroke="#B8680A" stroke-width="1.6"/><line x1="205.7" y1="152.3" x2="214.3" y2="143.7" stroke="#B8680A" stroke-width="1.6"/><line x1="70" y1="14" x2="120.2" y2="23.2" stroke="#970E53" stroke-width="3.2"/><polygon points="130,25 118.1,28.9 120.3,17.1" fill="#970E53"/><line x1="70" y1="178" x2="120.2" y2="168.8" stroke="#970E53" stroke-width="3.2"/><polygon points="130,167 120.3,174.9 118.1,163.1" fill="#970E53"/><line x1="210" y1="14" x2="260.2" y2="23.2" stroke="#970E53" stroke-width="3.2"/><polygon points="270,25 258.1,28.9 260.3,17.1" fill="#970E53"/><line x1="210" y1="178" x2="260.2" y2="168.8" stroke="#970E53" stroke-width="3.2"/><polygon points="270,167 260.3,174.9 258.1,163.1" fill="#970E53"/><line x1="272" y1="96" x2="288" y2="96" stroke="#64748B" stroke-width="2.4"/><polygon points="296,96 287,101 287,91" fill="#64748B"/></svg><span class="sch-l" style="left:94.67%;top:41.67%;color:#64748B">$I$</span><span class="sch-l" style="left:12.00%;top:26.04%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:43.67%;top:22.92%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:53.33%;top:9.38%;color:#970E53">$\vec\Pi$</span></div><p class="sch-n">le champ électrique extérieur est surtout radial</p></div><div class="sch-card" style="--w:290px"><p class="sch-h">Une paire de fils qui alimente un dipôle ohmique</p><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 136" role="img" aria-label="Pile reliée à un dipôle ohmique par deux fils : charges de surface opposées, champ électrique entre les fils, vecteur de Poynting de la pile vers le dipôle ohmique"><line x1="52" y1="34" x2="250" y2="34" stroke="#64748B" stroke-width="3.2"/><line x1="52" y1="110" x2="250" y2="110" stroke="#64748B" stroke-width="3.2"/><line x1="52" y1="34" x2="52" y2="68" stroke="#64748B" stroke-width="3.2"/><line x1="52" y1="76" x2="52" y2="110" stroke="#64748B" stroke-width="3.2"/><line x1="40" y1="68" x2="64" y2="68" stroke="#64748B" stroke-width="3"/><line x1="46" y1="76" x2="58" y2="76" stroke="#64748B" stroke-width="3"/><line x1="250" y1="34" x2="250" y2="54" stroke="#64748B" stroke-width="3.2"/><line x1="250" y1="90" x2="250" y2="110" stroke="#64748B" stroke-width="3.2"/><rect x="243" y="54" width="14" height="36" rx="3" fill="#fff" stroke="#B8680A" stroke-width="2.2"/><line x1="120" y1="34" x2="153" y2="34" stroke="#64748B" stroke-width="2"/><polygon points="160,34 152,38.5 152,29.5" fill="#64748B"/><line x1="160" y1="110" x2="127" y2="110" stroke="#64748B" stroke-width="2"/><polygon points="120,110 128,105.5 128,114.5" fill="#64748B"/><path d="M80.4 25L87.6 25M84 21.4L84 28.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M80.4 119L87.6 119" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M150.4 25L157.6 25M154 21.4L154 28.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M150.4 119L157.6 119" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M220.4 25L227.6 25M224 21.4L224 28.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M220.4 119L227.6 119" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><line x1="84" y1="42" x2="84" y2="95" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="84,102 79.5,94 88.5,94" fill="#0B4F7C"/><line x1="154" y1="42" x2="154" y2="95" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="154,102 149.5,94 158.5,94" fill="#0B4F7C"/><line x1="224" y1="42" x2="224" y2="95" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="224,102 219.5,94 228.5,94" fill="#0B4F7C"/><circle cx="119" cy="50" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="114.7" y1="45.7" x2="123.3" y2="54.3" stroke="#B8680A" stroke-width="1.6"/><line x1="114.7" y1="54.3" x2="123.3" y2="45.7" stroke="#B8680A" stroke-width="1.6"/><circle cx="189" cy="50" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="184.7" y1="45.7" x2="193.3" y2="54.3" stroke="#B8680A" stroke-width="1.6"/><line x1="184.7" y1="54.3" x2="193.3" y2="45.7" stroke="#B8680A" stroke-width="1.6"/><line x1="96" y1="72" x2="202" y2="72" stroke="#970E53" stroke-width="3.4"/><polygon points="212,72 201,78 201,66" fill="#970E53"/></svg><span class="sch-l" style="left:57.33%;top:67.65%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:45.33%;top:36.76%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:40.00%;top:64.71%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:8.00%;top:52.94%;color:#64748B">pile</span><span class="sch-l" style="left:90.67%;top:52.94%;color:#B8680A">$R$</span></div><p class="sch-n">le flux net de $\vec\Pi$ vaut $(V_1 - V_2)I$</p></div></div><p class="schema-cap">Pour un fil seul, les charges de surface créent un champ électrique extérieur surtout radial&nbsp;; le vecteur de Poynting est presque parallèle au fil, légèrement incliné vers lui. Pour une paire de fils, les deux conducteurs, de potentiels différents, relient une pile à un dipôle ohmique&nbsp;: leurs charges de surface sont opposées, et l'énergie va de la pile vers le dipôle ohmique dans l'espace entre les fils ($\odot$&nbsp;: champ sortant de la page, $\otimes$&nbsp;: champ entrant).</p></div>

## Autour des dipôles

### Le bilan d'énergie d'un dipôle

Un dipôle est relié au reste du circuit par deux fils. On l'entoure d'une surface fermée $\Sigma$ qui ne coupe que ces deux fils, et on adopte la convention récepteur&nbsp;: la tension $u$ et l'intensité $i$ ont des flèches de sens opposés, et $p = u\\,i$ est la puissance reçue par le dipôle. D'après le calcul fait pour une paire de fils, le flux net de $\vec\Pi$ à travers les sections des deux fils vaut $u\\,i$. Si le rayonnement est négligeable (dipôle petit devant la longueur d'onde), c'est le seul flux à travers $\Sigma$, et le théorème de Poynting donne

$$u\\,i = \frac{\mathrm dW}{\mathrm dt} + \iiint\_{\mathcal V}\vec\jmath\cdot\vec E\\,\mathrm d\tau,$$

où $W$ est l'énergie électromagnétique contenue dans $\Sigma$ et $\mathcal V$ le volume qu'elle limite. Les quatre dipôles se distinguent par le terme qui domine&nbsp;:

- **dipôle ohmique**&nbsp;: $\vec\jmath\cdot\vec E > 0$, l'énergie reçue est dissipée par effet Joule&nbsp;;
- **pile**&nbsp;: $\vec\jmath\cdot\vec E < 0$, la force d'origine chimique donne de l'énergie aux champs&nbsp;;
- **condensateur**&nbsp;: l'énergie reçue est stockée dans le champ électrique&nbsp;;
- **bobine**&nbsp;: l'énergie reçue est stockée dans le champ magnétique.

Pour chacun, on suppose le dipôle cylindrique, d'axe celui des fils, et on cherche par où l'énergie traverse sa surface latérale. Les champs sont repérés en coordonnées cylindriques $(r, \varphi, z)$, l'axe $z$ étant celui du dipôle, avec $\vec e\_z\wedge\vec e\_r = \vec e\_\varphi$, $\vec e\_r\wedge\vec e\_\varphi = \vec e\_z$ et $\vec e\_\varphi\wedge\vec e\_z = \vec e\_r$.

### Le dipôle ohmique

On considère un dipôle ohmique cylindrique (un fil résistif, par exemple) de rayon $a$, de longueur $L$ et de conductivité $\gamma$, de résistance $R = L/(\gamma\\,\pi a^2)$. Il est parcouru par un courant continu $i$, dans le sens de $\vec e\_z$, et soumis à la tension $u = R\\,i$.

- **Champ électrique.** Dans le métal, la loi d'Ohm locale $\vec\jmath = \gamma\vec E$ impose un champ uniforme, dans le sens du courant, de norme $E = u/L$. La composante tangentielle du champ électrique est continue à la traversée de la surface&nbsp;: juste à l'extérieur, le champ a la même composante $E$ le long de l'axe. Il a aussi une composante radiale, due aux charges de surface, qui ne contribue pas au flux à travers la surface latérale.
- **Champ magnétique.** Le théorème d'Ampère, appliqué à un cercle de rayon $r$ centré sur l'axe, donne un champ orthoradial&nbsp;: $B = \dfrac{\mu\_0\\,i\\,r}{2\pi a^2}$ pour $r \le a$, et $B = \dfrac{\mu\_0\\,i}{2\pi r}$ pour $r \ge a$.

Comme $\vec e\_z\wedge\vec e\_\varphi = -\vec e\_r$, le vecteur de Poynting est radial et **dirigé vers l'axe**&nbsp;:

$$\vec\Pi = \frac{E\\,B}{\mu\_0}\\,(\vec e\_z\wedge\vec e\_\varphi) = -\frac{E\\,B}{\mu\_0}\\,\vec e\_r.$$

À la surface ($r = a$), sa norme vaut

$$\Pi(a) = \frac{u}{L}\cdot\frac{i}{2\pi a} = \frac{u\\,i}{2\pi a L},$$

et le flux entrant à travers la surface latérale, d'aire $2\pi a L$, vaut

$$\Phi = \Pi(a)\times 2\pi a L = u\\,i = R\\,i^2.$$

C'est exactement la puissance dissipée par effet Joule. L'énergie thermique produite dans le dipôle lui vient donc des champs qui l'entourent, par sa surface latérale, et non par les fils qui y aboutissent.

On peut suivre cette énergie dans le métal. Le flux entrant à travers un cylindre intérieur de rayon $r < a$ vaut

$$2\pi r L\times\frac{E}{\mu\_0}\cdot\frac{\mu\_0\\,i\\,r}{2\pi a^2} = u\\,i\\,\frac{r^2}{a^2},$$

et c'est la puissance dissipée dans ce cylindre&nbsp;: $\gamma E^2\times\pi r^2 L = u\\,i\\,r^2/a^2$, puisque $\gamma E\\,\pi a^2 = i$. L'énergie pénètre par la surface et elle est absorbée progressivement en allant vers l'axe, où $\vec\Pi$ s'annule. En régime continu rien n'est stocké&nbsp;: en chaque point, $\mathrm{div}\\,\vec\Pi = -\vec\jmath\cdot\vec E = -\gamma E^2 < 0$.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:280px"><p class="sch-h">Coupe longitudinale</p><div class="sch-fig" style="--w:280px"><svg viewBox="0 0 290 170" role="img" aria-label="Dipôle ohmique en coupe longitudinale : champ électrique dans le sens du courant, champ magnétique orthoradial, vecteur de Poynting dirigé vers l'axe"><line x1="8" y1="85" x2="92" y2="85" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/><line x1="198" y1="85" x2="282" y2="85" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/><line x1="22" y1="74" x2="56.5" y2="74.0" stroke="#64748B" stroke-width="1.4" stroke-linecap="butt"/><polygon points="62.0,74.0 56.0,77.2 56.0,70.8" fill="#64748B"/><rect x="92" y="63" width="106" height="44" rx="4" fill="#F1F5F9" stroke="#64748B" stroke-width="1.6"/><line x1="110" y1="94" x2="173.5" y2="94.0" stroke="#0B4F7C" stroke-width="1.8" stroke-linecap="butt"/><polygon points="180.0,94.0 173.0,97.6 173.0,90.4" fill="#0B4F7C"/><circle cx="104" cy="46" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><circle cx="104" cy="46" r="1.7" fill="#B8680A"/><circle cx="104" cy="124" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><line x1="100.59" y1="120.59" x2="107.41" y2="127.41" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="100.59" y1="127.41" x2="107.41" y2="120.59" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><circle cx="186" cy="46" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><circle cx="186" cy="46" r="1.7" fill="#B8680A"/><circle cx="186" cy="124" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><line x1="182.59" y1="120.59" x2="189.41" y2="127.41" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="182.59" y1="127.41" x2="189.41" y2="120.59" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="145" y1="14" x2="145.0" y2="50.0" stroke="#970E53" stroke-width="2.2" stroke-linecap="butt"/><polygon points="145.0,57.0 141.2,49.5 148.8,49.5" fill="#970E53"/><line x1="145" y1="156" x2="145.0" y2="120.0" stroke="#970E53" stroke-width="2.2" stroke-linecap="butt"/><polygon points="145.0,113.0 148.8,120.5 141.2,120.5" fill="#970E53"/></svg><span class="sch-l" style="left:14.48%;top:35.88%;color:#64748B">$i$</span><span class="sch-l" style="left:50.00%;top:46.47%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:28.97%;top:27.06%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:55.86%;top:12.94%;color:#970E53">$\vec\Pi$</span></div><p class="sch-n">$\vec\jmath$ et $\vec E$ de même sens</p></div><div class="sch-card" style="--w:196px"><p class="sch-h">Coupe transversale</p><div class="sch-fig" style="--w:196px"><svg viewBox="0 0 210 190" role="img" aria-label="Dipôle ohmique en coupe transversale, courant sortant de la page : champ électrique sortant, champ magnétique tournant dans le sens trigonométrique, vecteur de Poynting dirigé vers l'axe"><circle cx="100" cy="95" r="40" fill="#F1F5F9" stroke="#64748B" stroke-width="1.6"/><circle cx="100" cy="87" r="5" fill="#fff" stroke="#0B4F7C" stroke-width="1.2"/><circle cx="100" cy="87" r="1.7" fill="#0B4F7C"/><circle cx="80" cy="77" r="5" fill="#fff" stroke="#0B4F7C" stroke-width="1.2"/><circle cx="80" cy="77" r="1.7" fill="#0B4F7C"/><circle cx="120" cy="77" r="5" fill="#fff" stroke="#0B4F7C" stroke-width="1.2"/><circle cx="120" cy="77" r="1.7" fill="#0B4F7C"/><circle cx="100" cy="95" r="58" fill="none" stroke="#B8680A" stroke-width="1.5" stroke-dasharray="5 3"/><polygon points="96.0,37.0 104.0,33.0 104.0,41.0" fill="#B8680A"/><polygon points="104.0,153.0 96.0,157.0 96.0,149.0" fill="#B8680A"/><line x1="181.3" y1="61.32" x2="148.5" y2="74.91" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="142.5,77.4 147.6,71.4 150.3,78.0" fill="#970E53"/><line x1="133.68" y1="13.7" x2="120.09" y2="46.5" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="117.6,52.5 117.0,44.7 123.6,47.4" fill="#970E53"/><line x1="66.32" y1="13.7" x2="79.91" y2="46.5" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="82.4,52.5 76.4,47.4 83.0,44.7" fill="#970E53"/><line x1="18.7" y1="61.32" x2="51.5" y2="74.91" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="57.5,77.4 49.7,78.0 52.4,71.4" fill="#970E53"/><line x1="18.7" y1="128.68" x2="51.5" y2="115.09" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="57.5,112.6 52.4,118.6 49.7,112.0" fill="#970E53"/><line x1="66.32" y1="176.3" x2="79.91" y2="143.5" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="82.4,137.5 83.0,145.3 76.4,142.6" fill="#970E53"/><line x1="133.68" y1="176.3" x2="120.09" y2="143.5" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="117.6,137.5 123.6,142.6 117.0,145.3" fill="#970E53"/><line x1="181.3" y1="128.68" x2="148.5" y2="115.09" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="142.5,112.6 150.3,112.0 147.6,118.6" fill="#970E53"/></svg><span class="sch-l" style="left:83.81%;top:50.00%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:76.19%;top:17.37%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:47.62%;top:58.42%;color:#0B4F7C">$\vec E$</span></div><p class="sch-n">le courant sort de la page</p></div></div><p class="schema-cap">Dipôle ohmique cylindrique parcouru par le courant $i$. En coupe longitudinale, le courant va vers la droite&nbsp;; en coupe transversale, il sort de la page ($\odot$&nbsp;: champ sortant de la page, $\otimes$&nbsp;: champ entrant). Le champ électrique est dans le sens du courant, le champ magnétique tourne autour de l'axe, et le vecteur de Poynting est radial, dirigé vers l'axe&nbsp;: l'énergie entre par la surface latérale.</p></div>

### La pile

Pour un générateur, on prend la convention générateur&nbsp;: l'intensité $i$ sort par la borne positive et la puissance fournie est $u\\,i$. On modélise la pile par un cylindre de rayon $a$ et de longueur $h$, de résistance interne nulle, qui maintient la tension $u = e$ entre ses bornes.

- **Champ électrique.** Les charges portées par les bornes créent un champ électrique $\vec E$ dirigé de la borne positive vers la borne négative, de norme $E = u/h$. Dans la pile, le courant va au contraire de la borne négative vers la borne positive&nbsp;: il est poussé **contre** le champ électrique par une force d'origine chimique, représentée par un champ électromoteur $\vec E\_m$ tel que $\vec\jmath = \gamma\\,(\vec E + \vec E\_m)$. Si la résistance interne est nulle, $\vec E\_m = -\vec E$.
- **Champ magnétique.** Le théorème d'Ampère donne, à la surface, $B = \mu\_0 i/(2\pi a)$, orthoradial et de même sens que pour un dipôle ohmique parcouru par le même courant.

Le produit $\vec E\wedge\vec B$ est radial, et **dirigé vers l'extérieur**, de norme $\Pi = \dfrac{EB}{\mu\_0} = \dfrac{u\\,i}{2\pi a h}$. Le flux sortant à travers la surface latérale, d'aire $2\pi a h$, vaut $u\\,i$.

La pile donne donc de l'énergie aux champs par sa surface latérale, puis cette énergie longe les fils. C'est le calcul du dipôle ohmique avec le signe opposé, parce que $\vec E$ est opposé à $\vec\jmath$&nbsp;: $-\vec\jmath\cdot\vec E > 0$ est un terme source dans le théorème de Poynting, et $\mathrm{div}\\,\vec\Pi > 0$ dans la pile. Avec une résistance interne $r\_{\mathrm{int}}$, la tension entre les bornes devient $u = e - r\_{\mathrm{int}}\\,i$&nbsp;: la force d'origine chimique fournit la puissance $e\\,i$, dont $r\_{\mathrm{int}}\\,i^2$ est dissipée sur place, et le flux sortant par la surface latérale vaut $u\\,i$, ce qui reste pour le circuit.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:280px"><p class="sch-h">Coupe longitudinale</p><div class="sch-fig" style="--w:280px"><svg viewBox="0 0 290 170" role="img" aria-label="Pile en coupe longitudinale : champ électrique opposé au courant, champ magnétique orthoradial, vecteur de Poynting dirigé vers l'extérieur"><line x1="8" y1="85" x2="92" y2="85" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/><line x1="198" y1="85" x2="282" y2="85" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/><line x1="22" y1="74" x2="56.5" y2="74.0" stroke="#64748B" stroke-width="1.4" stroke-linecap="butt"/><polygon points="62.0,74.0 56.0,77.2 56.0,70.8" fill="#64748B"/><rect x="92" y="63" width="106" height="44" rx="4" fill="#F1F5F9" stroke="#64748B" stroke-width="1.6"/><line x1="180" y1="94" x2="116.5" y2="94.0" stroke="#0B4F7C" stroke-width="1.8" stroke-linecap="butt"/><polygon points="110.0,94.0 117.0,90.4 117.0,97.6" fill="#0B4F7C"/><path d="M184.8 73H191.2M188 69.8V76.2" fill="none" stroke="#DC2626" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M98.8 73H105.2" fill="none" stroke="#1D4ED8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="104" cy="46" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><circle cx="104" cy="46" r="1.7" fill="#B8680A"/><circle cx="104" cy="124" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><line x1="100.59" y1="120.59" x2="107.41" y2="127.41" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="100.59" y1="127.41" x2="107.41" y2="120.59" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><circle cx="186" cy="46" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><circle cx="186" cy="46" r="1.7" fill="#B8680A"/><circle cx="186" cy="124" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><line x1="182.59" y1="120.59" x2="189.41" y2="127.41" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="182.59" y1="127.41" x2="189.41" y2="120.59" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="145" y1="57" x2="145.0" y2="21.0" stroke="#970E53" stroke-width="2.2" stroke-linecap="butt"/><polygon points="145.0,14.0 148.8,21.5 141.2,21.5" fill="#970E53"/><line x1="145" y1="113" x2="145.0" y2="149.0" stroke="#970E53" stroke-width="2.2" stroke-linecap="butt"/><polygon points="145.0,156.0 141.2,148.5 148.8,148.5" fill="#970E53"/></svg><span class="sch-l" style="left:14.48%;top:35.88%;color:#64748B">$i$</span><span class="sch-l" style="left:50.00%;top:46.47%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:28.97%;top:27.06%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:55.86%;top:12.94%;color:#970E53">$\vec\Pi$</span></div><p class="sch-n">$\vec E$ opposé à $\vec\jmath$</p></div><div class="sch-card" style="--w:196px"><p class="sch-h">Coupe transversale</p><div class="sch-fig" style="--w:196px"><svg viewBox="0 0 210 190" role="img" aria-label="Pile en coupe transversale, courant sortant de la page : champ électrique entrant, champ magnétique tournant dans le sens trigonométrique, vecteur de Poynting dirigé vers l'extérieur"><circle cx="100" cy="95" r="40" fill="#F1F5F9" stroke="#64748B" stroke-width="1.6"/><circle cx="100" cy="87" r="5" fill="#fff" stroke="#0B4F7C" stroke-width="1.2"/><line x1="96.9" y1="83.9" x2="103.1" y2="90.1" stroke="#0B4F7C" stroke-width="1.2" stroke-linecap="round"/><line x1="96.9" y1="90.1" x2="103.1" y2="83.9" stroke="#0B4F7C" stroke-width="1.2" stroke-linecap="round"/><circle cx="80" cy="77" r="5" fill="#fff" stroke="#0B4F7C" stroke-width="1.2"/><line x1="76.9" y1="73.9" x2="83.1" y2="80.1" stroke="#0B4F7C" stroke-width="1.2" stroke-linecap="round"/><line x1="76.9" y1="80.1" x2="83.1" y2="73.9" stroke="#0B4F7C" stroke-width="1.2" stroke-linecap="round"/><circle cx="120" cy="77" r="5" fill="#fff" stroke="#0B4F7C" stroke-width="1.2"/><line x1="116.9" y1="73.9" x2="123.1" y2="80.1" stroke="#0B4F7C" stroke-width="1.2" stroke-linecap="round"/><line x1="116.9" y1="80.1" x2="123.1" y2="73.9" stroke="#0B4F7C" stroke-width="1.2" stroke-linecap="round"/><circle cx="100" cy="95" r="58" fill="none" stroke="#B8680A" stroke-width="1.5" stroke-dasharray="5 3"/><polygon points="96.0,37.0 104.0,33.0 104.0,41.0" fill="#B8680A"/><polygon points="104.0,153.0 96.0,157.0 96.0,149.0" fill="#B8680A"/><line x1="142.5" y1="77.4" x2="175.3" y2="63.81" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="181.3,61.3 176.2,67.3 173.5,60.7" fill="#970E53"/><line x1="117.6" y1="52.5" x2="131.19" y2="19.7" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="133.7,13.7 134.3,21.5 127.7,18.8" fill="#970E53"/><line x1="82.4" y1="52.5" x2="68.81" y2="19.7" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="66.3,13.7 72.3,18.8 65.7,21.5" fill="#970E53"/><line x1="57.5" y1="77.4" x2="24.7" y2="63.81" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="18.7,61.3 26.5,60.7 23.8,67.3" fill="#970E53"/><line x1="57.5" y1="112.6" x2="24.7" y2="126.19" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="18.7,128.7 23.8,122.7 26.5,129.3" fill="#970E53"/><line x1="82.4" y1="137.5" x2="68.81" y2="170.3" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="66.3,176.3 65.7,168.5 72.3,171.2" fill="#970E53"/><line x1="117.6" y1="137.5" x2="131.19" y2="170.3" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="133.7,176.3 127.7,171.2 134.3,168.5" fill="#970E53"/><line x1="142.5" y1="112.6" x2="175.3" y2="126.19" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="181.3,128.7 173.5,129.3 176.2,122.7" fill="#970E53"/></svg><span class="sch-l" style="left:83.81%;top:50.00%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:76.19%;top:17.37%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:47.62%;top:58.42%;color:#0B4F7C">$\vec E$</span></div><p class="sch-n">le courant sort de la page</p></div></div><p class="schema-cap">Pile cylindrique débitant le courant $i$, avec les mêmes conventions que pour le dipôle ohmique. Le champ magnétique est le même, mais le champ électrique est opposé au courant&nbsp;: le vecteur de Poynting est radial et dirigé vers l'extérieur, l'énergie sort par la surface latérale.</p></div>

### Le condensateur

Un condensateur plan est formé de deux armatures circulaires de rayon $R$, séparées de $e \ll R$, de capacité $C = \varepsilon\_0\pi R^2/e$. On le charge lentement&nbsp;: la tension $u$ varie, et le champ électrique entre les armatures, $E = u/e$, est uniforme. On oriente l'axe $z$ de l'armature positive vers l'armature négative, de sorte que $\vec E = E\\,\vec e\_z$ avec $E > 0$.

Aucun courant ne traverse l'espace entre les armatures, mais le champ électrique y varie. Le théorème d'Ampère-Maxwell appliqué à un cercle de rayon $r < R$ centré sur l'axe donne

$$2\pi r\\,B\_\varphi = \mu\_0\varepsilon\_0\\,\pi r^2\\,\frac{\mathrm dE}{\mathrm dt}\qquad\Longrightarrow\qquad B\_\varphi = \frac{\mu\_0\varepsilon\_0\\,r}{2}\frac{\mathrm dE}{\mathrm dt}.$$

Le champ magnétique est celui que créerait un courant uniformément réparti entre les armatures, dans le sens de $\vec e\_z$&nbsp;: c'est le **courant de déplacement** $\varepsilon\_0\\,\partial\vec E/\partial t$, dont l'intensité totale $\varepsilon\_0\pi R^2\\,\mathrm dE/\mathrm dt = C\\,\mathrm du/\mathrm dt$ est égale à l'intensité $i$ dans les fils. $B\_\varphi$ est nul sur l'axe et croît linéairement avec $r$ jusqu'au bord des armatures. Comme $\vec e\_z\wedge\vec e\_\varphi = -\vec e\_r$,

$$\vec\Pi = \frac{E\\,B\_\varphi}{\mu\_0}\\,(\vec e\_z\wedge\vec e\_\varphi) = -\frac{\varepsilon\_0\\,r}{2}\\,E\frac{\mathrm dE}{\mathrm dt}\\,\vec e\_r,$$

soit, en reconnaissant la dérivée de la densité d'énergie électrique,

$$\vec\Pi = -\frac r2\\,\frac{\partial}{\partial t}\Big(\frac{\varepsilon\_0E^2}{2}\Big)\\,\vec e\_r.$$

Le vecteur de Poynting est radial, **dirigé vers l'axe tant que $E$ croît** (en valeur absolue), et sa norme croît avec $r$&nbsp;: l'énergie qui remplit l'espace entre les armatures y entre **par la tranche**, et non par les fils ni par les armatures. Le flux entrant à travers la surface latérale $r = R$, d'aire $2\pi R e$, vaut

$$\Phi = 2\pi R e\times\frac{\varepsilon\_0 R}{2}\\,E\frac{\mathrm dE}{\mathrm dt} = \frac{\mathrm d}{\mathrm dt}\Big(\frac{\varepsilon\_0E^2}{2}\\,\pi R^2 e\Big) = \frac{\mathrm d}{\mathrm dt}\Big(\frac12 C u^2\Big).$$

Or $\dfrac{\mathrm d}{\mathrm dt}\Big(\dfrac12 C u^2\Big) = C u\\,\dfrac{\mathrm du}{\mathrm dt} = u\\,i$&nbsp;: c'est la puissance reçue, et elle est entièrement stockée. Le bilan tient aussi à l'intérieur&nbsp;: le flux entrant à travers le cylindre de rayon $r$ est l'énergie qui s'accumule dans ce cylindre, $\pi r^2 e\\,\partial\_t(\varepsilon\_0 E^2/2)$.

À la décharge, $E$ diminue et $\vec\Pi$ est dirigé vers l'extérieur&nbsp;: l'énergie sort par la tranche. L'énergie magnétique de la région est négligeable devant l'énergie électrique tant que les dimensions du condensateur sont petites devant $c$ fois le temps caractéristique de variation de $u$.

<div class="dyn-fig">
<div class="fig-titre">Condensateur plan en charge</div>
<div class="p3d-fig" data-cas="condensateur"></div>
<p class="dyn-cap">Faites tourner la figure en la faisant glisser (à la souris ou au doigt)&nbsp;; un double clic ramène la vue de départ. Le champ électrique $\vec E$ (bleu) entre les armatures croît&nbsp;; le champ magnétique $\vec B$ (orange) créé par le courant de déplacement forme des cercles autour de l'axe&nbsp;; le vecteur de Poynting $\vec\Pi$ (flèches roses) est radial et dirigé vers l'axe. Les grains roses suivent l'énergie&nbsp;: ils entrent par la tranche et ralentissent en approchant de l'axe, où le flux d'énergie s'annule.</p>
</div>

### La bobine

On considère un solénoïde long, de rayon $a$ et de longueur $\ell \gg a$, comportant $n$ spires par mètre et parcouru par l'intensité $i(t)$. À l'intérieur, le champ magnétique est uniforme et axial&nbsp;: $\vec B = \mu\_0 n\\,i\\,\vec e\_z$, l'axe $z$ étant orienté comme le champ. Si $i$ varie, la loi de Faraday appliquée à un cercle de rayon $r < a$ donne un champ électrique induit orthoradial&nbsp;:

$$2\pi r\\,E\_\varphi = -\pi r^2\\,\frac{\mathrm dB}{\mathrm dt}\qquad\Longrightarrow\qquad E\_\varphi = -\frac{\mu\_0 n\\,r}{2}\frac{\mathrm di}{\mathrm dt},$$

où $\vec e\_\varphi$ est orienté dans le sens du courant des spires. Si $\dfrac{\mathrm di}{\mathrm dt} > 0$, $E\_\varphi < 0$&nbsp;: le champ induit s'oppose au courant (loi de Lenz). Sa circulation le long des $n\ell$ spires vaut $-n\ell\cdot\pi a^2\mu\_0 n\\,\mathrm di/\mathrm dt = -L\\,\mathrm di/\mathrm dt$&nbsp;: pour faire passer le courant, le reste du circuit doit imposer la tension $u = L\\,\mathrm di/\mathrm dt$ aux bornes de la bobine. Comme $\vec e\_\varphi\wedge\vec e\_z = \vec e\_r$,

$$\vec\Pi = \frac{E\_\varphi\\,B}{\mu\_0}\\,\vec e\_r = -\frac{\mu\_0 n^2 r}{2}\\,i\frac{\mathrm di}{\mathrm dt}\\,\vec e\_r,$$

soit

$$\vec\Pi = -\frac r2\\,\frac{\partial}{\partial t}\Big(\frac{B^2}{2\mu\_0}\Big)\\,\vec e\_r.$$

C'est le pendant exact du condensateur, les rôles de $\vec E$ et de $\vec B$ étant échangés&nbsp;: $\vec\Pi$ est radial, **dirigé vers l'axe tant que $|i|$ croît**, et l'énergie magnétique qui remplit le solénoïde y entre par la surface latérale. Le flux entrant à travers $r = a$, d'aire $2\pi a\ell$, vaut

$$\Phi = 2\pi a\ell\times\frac{\mu\_0 n^2 a}{2}\\,i\frac{\mathrm di}{\mathrm dt} = \frac{\mathrm d}{\mathrm dt}\Big(\frac12 L\\,i^2\Big),\qquad L = \mu\_0 n^2\pi a^2\ell.$$

Or $\dfrac{\mathrm d}{\mathrm dt}\Big(\dfrac12 L\\,i^2\Big) = L\\,i\\,\dfrac{\mathrm di}{\mathrm dt} = u\\,i$. À l'inverse, quand l'intensité diminue, l'énergie magnétique sort par la surface latérale et revient vers les fils.

<div class="dyn-fig">
<div class="fig-titre">Solénoïde dont l'intensité croît</div>
<div class="p3d-fig" data-cas="bobine"></div>
<p class="dyn-cap">Le champ magnétique $\vec B$ (orange) est axial&nbsp;; le champ électrique induit $\vec E$ (bleu) forme des cercles autour de l'axe, dans le sens opposé au courant des spires&nbsp;; le vecteur de Poynting $\vec\Pi$ (flèches roses) est radial et dirigé vers l'axe. Les grains roses suivent l'énergie, qui traverse les spires et remplit l'intérieur du solénoïde. La vue «&nbsp;Dans l'axe&nbsp;» montre les cercles de $\vec E$ de face.</p>
</div>

### Bilan

<div class="tableau-large">

| Dipôle | Champs dans le dipôle | $\vec\Pi$ à la surface | Flux entrant |
|---|---|---|---|
| Dipôle ohmique | $\vec E$ dans le sens du courant, $\vec B$ orthoradial | vers l'axe | $R\\,i^2$ (dissipée) |
| Pile | $\vec E$ opposé au courant, $\vec B$ orthoradial | vers l'extérieur | $-u\\,i < 0$ en convention générateur (puissance fournie) |
| Condensateur | $\vec E$ axial, $\vec B$ orthoradial (courant de déplacement) | vers l'axe si $\lvert u\rvert$ croît, vers l'extérieur sinon | $\dfrac{\mathrm d}{\mathrm dt}\Big(\dfrac12 C u^2\Big)$ (stockée) |
| Bobine | $\vec B$ axial, $\vec E$ orthoradial (induit) | vers l'axe si $\lvert i\rvert$ croît, vers l'extérieur sinon | $\dfrac{\mathrm d}{\mathrm dt}\Big(\dfrac12 L\\,i^2\Big)$ (stockée) |

</div>

Dans les quatre cas, la puissance reçue par le dipôle, $u\\,i$ (négative pour la pile), est égale au flux de $\vec\Pi$ à travers sa surface latérale. Le condensateur et la bobine suivent la même loi $\vec\Pi = -\dfrac r2\dfrac{\partial u\_{\mathrm{em}}}{\partial t}\\,\vec e\_r$, où $u\_{\mathrm{em}}$ est la densité d'énergie du champ qu'ils stockent.

**Régime sinusoïdal.** Pour une tension sinusoïdale, $u\\,i$ change de signe. Dans un condensateur ou une bobine idéaux, $\vec\Pi$ alterne entre entrant et sortant et sa moyenne sur une période est nulle&nbsp;: l'énergie est stockée, puis restituée, par la même surface. Dans un dipôle ohmique, $\vec\Pi$ reste entrant et sa moyenne donne la puissance dissipée.

## Un circuit RC

### Le modèle RC

Une pile idéale de tension $U$ charge un condensateur de capacité $C$, initialement déchargé, à travers un dipôle ohmique de résistance $R$. À l'instant $t = 0$, on ferme l'interrupteur. La loi des mailles et la relation $i = \mathrm dq/\mathrm dt$ donnent, pour la charge $q$ du condensateur,

$$U = R\\,\frac{\mathrm dq}{\mathrm dt} + \frac qC \qquad\Longrightarrow\qquad q(t) = C U\\,\big(1 - \mathrm e^{-t/\tau}\big),\qquad i(t) = \frac UR\\,\mathrm e^{-t/\tau},\qquad \tau = RC.$$

Le bilan d'énergie sur toute la charge est indépendant de $R$&nbsp;:

- la pile fournit $\displaystyle\int\_0^\infty U\\,i\\,\mathrm dt = U\times CU = C U^2$&nbsp;;
- le dipôle ohmique dissipe $\displaystyle\int\_0^\infty R\\,i^2\\,\mathrm dt = \frac{U^2}{R}\cdot\frac\tau2 = \frac12 C U^2$&nbsp;;
- le condensateur stocke $\dfrac12 C U^2$.

Au cours de la charge, le partage évolue. Le rapport de la puissance reçue par le condensateur, $u\_C\\,i$, à la puissance dissipée, $R\\,i^2$, vaut $u\_C/(R\\,i) = \mathrm e^{t/\tau} - 1$&nbsp;: au début, presque toute l'énergie fournie par la pile est dissipée&nbsp;; les deux puissances sont égales à $t = \tau\ln 2$, puis le condensateur reçoit davantage.

Les sections précédentes disent par où passe cette énergie&nbsp;: elle sort de la pile par sa surface latérale, longe les fils dans l'espace qui les entoure, puis entre par le côté dans le dipôle ohmique, où elle est dissipée, et par la tranche dans le condensateur, où elle est stockée.

### Simulation électromagnétique

Pour voir ce chemin sans rien supposer, on résout les équations de Maxwell dans tout l'espace autour du circuit, avec la méthode des différences finies dans le domaine temporel (FDTD) décrite dans la page [Quand l'ampoule s'allume-t-elle&nbsp;?](../ampoule/#simulation-électromagnétique-complète). L'espace est découpé en cubes de côté $\delta$&nbsp;; les fils sont des conducteurs parfaits.

- Le circuit est un rectangle de $46\\,\delta\times 36\\,\delta$, dans un plan. La pile est à gauche, le dipôle ohmique dans le fil du haut, le condensateur à droite.
- La **pile** impose la tension $U$ sur quatre arêtes, avec une montée progressive en arche de cosinus de durée $400\\,\delta/c$.
- Le **dipôle ohmique** est formé de huit arêtes de conductivité $\gamma$, de résistance totale $R = 6\\,Z\_0 \approx 2{,}3\\,\mathrm k\Omega$ (avec $Z\_0 = \sqrt{\mu\_0/\varepsilon\_0} \approx 377\\,\Omega$).
- Le **condensateur** a deux armatures carrées, perpendiculaires au plan du circuit, de côté $S = 24\\,\delta$, distantes de $e = 4\\,\delta$.

La simulation donne une décroissance exponentielle du courant, de constante de temps $\tau = 1530\\,\delta/c$, soit une capacité $C = \tau/R \approx 255\\,\varepsilon\_0\\,\delta$. C'est davantage que la capacité du condensateur plan idéal, $\varepsilon\_0 S^2/e = 144\\,\varepsilon\_0\\,\delta$&nbsp;: les effets de bord et les fils eux-mêmes ajoutent de la capacité. Le bilan d'énergie est vérifié à $0{,}05\\,\\%$ près&nbsp;: l'énergie fournie par la pile est égale à la somme de l'énergie des champs, de l'énergie dissipée dans le dipôle ohmique et de l'énergie sortie par les bords du domaine.

<div class="dyn-fig">
<div class="fig-titre">Charge d'un condensateur à travers un dipôle ohmique</div>
<div class="rc-fig" data-cas="rc"></div>
<p class="dyn-cap">En haut, la densité d'énergie électromagnétique (fond coloré, échelle logarithmique) et le vecteur de Poynting (flèches roses) dans le plan du circuit. La longueur et l'opacité des flèches suivent le logarithme de la norme de $\vec\Pi$, avec la même échelle pour toutes les vues et à tout instant&nbsp;: une flèche courte et pâle correspond à un flux environ $10^4$ fois plus faible qu'une flèche longue et vive, et seules les régions où le flux est encore plus faible restent sans flèche&nbsp;; au milieu, des zooms sur le dipôle ohmique et sur le condensateur, dont les armatures sont vues par la tranche. Les barres répartissent l'énergie fournie par la pile depuis la fermeture de l'interrupteur. La courbe donne le courant, en pourcentage de $U/R$, et la tension du condensateur, en pourcentage de $U$&nbsp;; les pointillés sont le modèle $RC$, avec la même montée progressive de la tension de la pile et la constante de temps $\tau$ de la simulation. La lecture est lente au début, quand les champs se propagent le long du circuit, puis s'accélère pendant la charge.</p>
</div>

Ce que montre la simulation&nbsp;:

- **Au début** (jusqu'à $t \approx 0{,}1\\,\tau$), les flèches partent de la pile et longent les fils, de part et d'autre&nbsp;: l'énergie fournie remplit d'abord l'espace autour des fils, qui en contient alors près de $90\\,\\%$.
- **Dans le dipôle ohmique**, le zoom montre les flèches qui longent le fil depuis la pile, puis s'inclinent vers lui et entrent dans le dipôle ohmique par ses côtés&nbsp;; d'autres y arrivent de l'autre extrémité. C'est la composante radiale, dirigée vers l'axe, calculée pour le dipôle ohmique cylindrique.
- **Dans le condensateur**, la rangée de flèches située entre les armatures pointe vers l'extérieur du circuit et raccourcit d'un bord à l'autre&nbsp;: l'énergie entre par la tranche tournée vers l'intérieur du circuit et se dépose en chemin, et le flux est presque nul au bord opposé. La densité d'énergie entre les armatures devient la plus forte du domaine. Le flux n'a pas la symétrie trouvée pour le condensateur isolé, parce qu'au champ magnétique du courant de déplacement, nul au milieu des armatures et de sens opposés de part et d'autre, s'ajoute celui des courants du reste du circuit, tous situés du même côté du condensateur&nbsp;: perpendiculaire au plan du circuit et de même sens dans tout l'espace entre les armatures, il donne avec $\vec E$ un flux qui traverse le condensateur de l'intérieur du circuit vers l'extérieur. À $t = \tau$, le dipôle ohmique a dissipé $59\\,\\%$ de l'énergie fournie, et les champs près du condensateur en contiennent $27\\,\\%$.
- **En fin de charge**, le courant s'annule et le vecteur de Poynting aussi&nbsp;: l'énergie reste stockée dans le champ électrique, entre les armatures et autour des fils reliés aux armatures.
- Les petites oscillations du courant au début sont des oscillations électromagnétiques du circuit lui-même (l'inductance de la boucle et la capacité des fils), amorties en une fraction de $\tau$. Le modèle $RC$ les ignore.

À la fin de la simulation ($t = 4{,}25\\,\tau$), le dipôle ohmique a dissipé $45\\,\\%$ de l'énergie fournie par la pile, et $55\\,\\%$ sont stockés dans les champs. Le modèle $RC$, avec la même montée de la tension, prévoit $49\\,\\%$ et $51\\,\\%$&nbsp;: la montée progressive réduit déjà un peu la part dissipée, qui vaudrait $\tfrac12$ pour une tension appliquée d'un coup. L'écart restant vient en bonne partie des fils situés entre la pile et le dipôle ohmique&nbsp;: ils forment avec les autres fils un petit condensateur, chargé directement par la pile, sans passer par le dipôle ohmique.

> Griffiths, *Introduction to Electrodynamics*, §8.1 (énergie et vecteur de Poynting, avec l'exemple du fil résistif)&nbsp;; Feynman, *Lectures on Physics*, vol.&nbsp;II, chapitre 27 (flux d'énergie autour d'un condensateur en charge et d'un fil).

<script src="/js/dynsys.js"></script>
<script src="/js/rc-fdtd.js"></script>
{{< script "js/poynting3d.js" "module" >}}

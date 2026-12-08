+++
title = "Vecteur de Poynting et circuits"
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
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# Vecteur de Poynting, dans et hors d'un circuit

On dit souvent que l'énergie « circule dans les fils » d'un circuit. Les équations de Maxwell décrivent autre chose&nbsp;: l'énergie est portée par les champs $\vec E$ et $\vec B$, et c'est le **vecteur de Poynting** qui dit par où elle passe. Dans un circuit en régime continu, la puissance dissipée dans une résistance **entre** par sa surface, et l'énergie transmise le long d'une paire de fils passe dans l'espace autour d'eux, pas dans le métal.

L'étude des transferts d'énergie dans un circuit va nous permettre de résoudre la situation suivante&nbsp;: supposons qu'une pile et une ampoule soient placées à un mètre l'une de l'autre, mais reliées par des fils de plusieurs centaines de milliers de kilomètres, **Au bout de combien de temps l'ampoule s'allume-t-elle&nbsp;?**

## Énergie électromagnétique et vecteur de Poynting

<div class="bloc bloc-def">
<div class="bloc-titre">Vecteur de Poynting</div>

Le **vecteur de Poynting** est le champ de vecteurs

$$\vec\Pi = \frac{\vec E\wedge\vec B}{\mu\_0}\qquad(\mathrm{W\\,m^{-2}}).$$

Son flux $\iint \vec\Pi\cdot\mathrm d\vec A$ à travers une surface orientée est la puissance électromagnétique qui la traverse dans le sens de la normale. La **densité volumique d'énergie électromagnétique** est

$$u = \frac{\varepsilon\_0 E^2}{2} + \frac{B^2}{2\mu\_0}\qquad(\mathrm{J\\,m^{-3}}).$$

</div>

Les deux grandeurs sont liées par la conservation locale de l'énergie, que l'on obtient à partir des équations de Maxwell.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Poynting</div>

En tout point,

$$\frac{\partial u}{\partial t} + \mathrm{div}\\,\vec\Pi = -\vec\jmath\cdot\vec E,$$

où $\vec\jmath$ est la densité de courant. Pour un volume $\mathcal V$ limité par la surface fermée $\Sigma$ (normale sortante),

$$\frac{\mathrm d}{\mathrm dt}\iiint\_{\mathcal V} u\\,\mathrm d\tau = -\oint\_{\Sigma}\vec\Pi\cdot\mathrm d\vec A - \iiint\_{\mathcal V}\vec\jmath\cdot\vec E\\,\mathrm d\tau.$$

</div>

L'énergie contenue dans $\mathcal V$ varie parce que de l'énergie **traverse** $\Sigma$ (premier terme) ou parce que la matière en échange avec les champs (second terme). $\vec\jmath\cdot\vec E$ est la puissance volumique cédée aux charges&nbsp;: c'est l'effet Joule dans une résistance.

Le théorème ne fixe $\vec\Pi$ qu'à un rotationnel près&nbsp;: ajouter à $\vec\Pi$ le rotationnel d'un champ quelconque ne change ni sa divergence ni le flux à travers une surface fermée. La définition $\vec E\wedge\vec B/\mu\_0$ est le choix standard, et c'est celui qu'on utilise partout ci-dessous.

## Dans un fil résistif

Un fil cylindrique de rayon $a$ et de longueur $L$, de résistance $R$, est parcouru par un courant continu $I$ et soumis à la tension $U = RI$.

- À l'intérieur et à la surface, le champ électrique est dirigé le long du fil et vaut $E = U/L$ (sa composante tangentielle est continue à la traversée de la surface).
- Le théorème d'Ampère donne, à la surface, un champ magnétique orthoradial $B = \dfrac{\mu\_0 I}{2\pi a}$.

Le produit vectoriel $\vec E\wedge\vec B$ est donc radial et **dirigé vers l'axe**, de norme

$$\Pi = \frac{EB}{\mu\_0} = \frac{U}{L}\cdot\frac{I}{2\pi a} = \frac{UI}{2\pi a L}.$$

Le flux entrant à travers la surface latérale, d'aire $2\pi a L$, vaut

$$\Phi = \Pi\times 2\pi a L = UI = RI^2.$$

C'est exactement la puissance dissipée par effet Joule. L'énergie thermique produite dans le fil lui vient donc des champs qui l'entourent, par sa surface latérale, et ne circule pas à l'intérieur du fil.

## Dans un câble coaxial

Entre un conducteur central de rayon $a$, parcouru par le courant $I$, et un conducteur extérieur de rayon $b$ qui ramène le courant, la **tension** $\Delta V$ est la différence de potentiel entre le conducteur central et le conducteur extérieur. On trouve en coordonnées cylindriques

$$E\_r = \frac{\Delta V}{r\ln(b/a)},\qquad B\_\varphi = \frac{\mu\_0 I}{2\pi r}\qquad(a<r<b).$$

Le produit $\vec E\wedge\vec B$ est alors orienté le long de l'axe&nbsp;:

$$\Pi\_z = \frac{E\_r B\_\varphi}{\mu\_0} = \frac{\Delta V\\,I}{2\pi r^2\ln(b/a)}.$$

La puissance qui traverse une section du câble est

$$\int\_a^b \Pi\_z\\,2\pi r\\,\mathrm dr = \frac{\Delta V\\,I}{\ln(b/a)}\int\_a^b\frac{\mathrm dr}{r} = \Delta V\\,I.$$

On retrouve la puissance électrique usuelle, mais elle est transportée **dans l'espace entre les conducteurs**. Dans des conducteurs parfaits, le champ électrique est nul et le vecteur de Poynting aussi&nbsp;: rien ne passe dans le métal. Les conducteurs servent à guider les champs.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:290px"><p class="sch-h">Fil résistif</p><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 176" role="img" aria-label="Fil résistif : champ électrique le long du fil, champ magnétique autour, vecteur de Poynting dirigé vers l'axe"><rect x="30" y="62" width="240" height="52" rx="4" fill="#E8EDF3" stroke="#64748B" stroke-width="1.6"/><line x1="50" y1="80" x2="83" y2="80" stroke="#0B4F7C" stroke-width="2"/><polygon points="90,80 82,84.5 82,75.5" fill="#0B4F7C"/><line x1="130" y1="80" x2="163" y2="80" stroke="#0B4F7C" stroke-width="2"/><polygon points="170,80 162,84.5 162,75.5" fill="#0B4F7C"/><line x1="210" y1="80" x2="243" y2="80" stroke="#0B4F7C" stroke-width="2"/><polygon points="250,80 242,84.5 242,75.5" fill="#0B4F7C"/><line x1="272" y1="88" x2="288" y2="88" stroke="#64748B" stroke-width="2.4"/><polygon points="296,88 287,93 287,83" fill="#64748B"/><circle cx="80" cy="38" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><circle cx="80" cy="38" r="2.4" fill="#B8680A"/><circle cx="80" cy="138" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="75" y1="133" x2="85" y2="143" stroke="#B8680A" stroke-width="1.6"/><line x1="75" y1="143" x2="85" y2="133" stroke="#B8680A" stroke-width="1.6"/><circle cx="220" cy="38" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><circle cx="220" cy="38" r="2.4" fill="#B8680A"/><circle cx="220" cy="138" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="215" y1="133" x2="225" y2="143" stroke="#B8680A" stroke-width="1.6"/><line x1="215" y1="143" x2="225" y2="133" stroke="#B8680A" stroke-width="1.6"/><line x1="150" y1="12" x2="150" y2="46" stroke="#970E53" stroke-width="3.2"/><polygon points="150,56 144,45 156,45" fill="#970E53"/><line x1="150" y1="164" x2="150" y2="130" stroke="#970E53" stroke-width="3.2"/><polygon points="150,120 156,131 144,131" fill="#970E53"/></svg><span class="sch-l" style="left:36.67%;top:55.68%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:56.67%;top:19.32%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:33.33%;top:21.59%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:94.33%;top:40.91%;color:#64748B">$I$</span></div><p class="sch-n">l'énergie entre par la surface latérale</p></div><div class="sch-card" style="--w:290px"><p class="sch-h">Câble coaxial</p><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 176" role="img" aria-label="Câble coaxial : champ électrique radial, champ magnétique azimutal, vecteur de Poynting le long du câble"><rect x="20" y="14" width="260" height="20" rx="3" fill="#E8EDF3" stroke="#64748B" stroke-width="1.6"/><rect x="20" y="142" width="260" height="20" rx="3" fill="#E8EDF3" stroke="#64748B" stroke-width="1.6"/><rect x="20" y="78" width="260" height="20" rx="3" fill="#DCE8F4" stroke="#64748B" stroke-width="1.6"/><line x1="64" y1="76" x2="64" y2="49" stroke="#0B4F7C" stroke-width="2"/><polygon points="64,42 68.5,50 59.5,50" fill="#0B4F7C"/><line x1="64" y1="100" x2="64" y2="127" stroke="#0B4F7C" stroke-width="2"/><polygon points="64,134 59.5,126 68.5,126" fill="#0B4F7C"/><circle cx="118" cy="58" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><circle cx="118" cy="58" r="2.4" fill="#B8680A"/><circle cx="118" cy="118" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="113" y1="113" x2="123" y2="123" stroke="#B8680A" stroke-width="1.6"/><line x1="113" y1="123" x2="123" y2="113" stroke="#B8680A" stroke-width="1.6"/><line x1="160" y1="58" x2="226" y2="58" stroke="#970E53" stroke-width="3.2"/><polygon points="236,58 225,64 225,52" fill="#970E53"/><line x1="160" y1="118" x2="226" y2="118" stroke="#970E53" stroke-width="3.2"/><polygon points="236,118 225,124 225,112" fill="#970E53"/></svg><span class="sch-l" style="left:27.00%;top:32.95%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:46.00%;top:32.95%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:66.00%;top:25.57%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:50.00%;top:50.00%;color:#0B4F7C;font-size:.85em">$+V,\ I\to$</span><span class="sch-l" style="left:50.00%;top:13.64%;color:#64748B;font-size:.85em">$0,\ I\leftarrow$</span></div><p class="sch-n">l'énergie voyage dans l'espace entre les conducteurs</p></div></div><p class="schema-cap">Le vecteur de Poynting $\vec\Pi = \vec E\wedge\vec B/\mu_0$ dans un fil résistif et dans un câble coaxial (vues en coupe longitudinale, courant vers la droite, $\odot$ pour un champ sortant de la page et $\otimes$ pour un champ entrant).</p></div>

## Le long des fils&nbsp;: les charges de surface

Les charges de surface d'un fil, celles qui entretiennent le champ $E = U/L$ dans le métal, créent aussi un champ électrique à l'extérieur, **radial** près du fil. Si le fil est au potentiel $V$, l'environnement situé à la distance $D$ servant de référence, on a pour $a<r\ll D$

$$E\_r \simeq \frac{V}{r\ln(D/a)},$$

et, avec $B\_\varphi = \mu\_0 I/(2\pi r)$,

$$\Pi\_z = \frac{E\_r B\_\varphi}{\mu\_0} \simeq \frac{VI}{2\pi r^2\ln(D/a)}.$$

C'est la même expression que dans le coaxial, l'environnement jouant le rôle du conducteur extérieur&nbsp;: **il y a un vecteur de Poynting parallèle au fil, dans l'espace qui l'entoure**, de même sens que le courant si $V>0$, et un flux $VI$ à travers un plan perpendiculaire au fil. Mais $V$ dépend de l'environnement, et un fil seul ne transporte rien de mesurable. Pour deux conducteurs, parcourus par $I$ et $-I$ et aux potentiels $V\_1$ et $V\_2$, les contributions $V\_1 I$ et $-V\_2 I$ s'ajoutent et le flux net à travers une section de la ligne vaut

$$\Phi = (V\_1 - V\_2)\\,I = \Delta V\\,I,$$

indépendant de l'environnement. C'est le cas d'un circuit usuel&nbsp;: une pile de tension $U$ qui alimente une résistance par deux longs fils envoie la puissance $UI$ le long des fils, dans l'espace qui les entoure.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:290px"><p class="sch-h">Un fil parcouru par un courant</p><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 192" role="img" aria-label="Fil parcouru par un courant : charges de surface, champ électrique oblique, champ magnétique et vecteur de Poynting presque parallèle au fil"><rect x="30" y="82" width="240" height="28" rx="4" fill="#E8EDF3" stroke="#64748B" stroke-width="1.6"/><line x1="42" y1="96" x2="71" y2="96" stroke="#0B4F7C" stroke-width="2"/><polygon points="78,96 70,100.5 70,91.5" fill="#0B4F7C"/><line x1="132" y1="96" x2="161" y2="96" stroke="#0B4F7C" stroke-width="2"/><polygon points="168,96 160,100.5 160,91.5" fill="#0B4F7C"/><line x1="222" y1="96" x2="251" y2="96" stroke="#0B4F7C" stroke-width="2"/><polygon points="258,96 250,100.5 250,91.5" fill="#0B4F7C"/><path d="M42.4 77L49.6 77M46 73.4L46 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M42.4 115L49.6 115M46 111.4L46 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M78.4 77L85.6 77M82 73.4L82 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.9"/><path d="M78.4 115L85.6 115M82 111.4L82 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.9"/><path d="M114.4 77L121.6 77M118 73.4L118 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.8"/><path d="M114.4 115L121.6 115M118 111.4L118 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.8"/><path d="M150.4 77L157.6 77M154 73.4L154 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.7"/><path d="M150.4 115L157.6 115M154 111.4L154 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.7"/><path d="M186.4 77L193.6 77M190 73.4L190 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.6"/><path d="M186.4 115L193.6 115M190 111.4L190 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.6"/><path d="M222.4 77L229.6 77M226 73.4L226 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.5"/><path d="M222.4 115L229.6 115M226 111.4L226 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.5"/><path d="M254.4 77L261.6 77M258 73.4L258 80.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.3999999999999999"/><path d="M254.4 115L261.6 115M258 111.4L258 118.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.3999999999999999"/><line x1="57" y1="68" x2="63.3" y2="42.8" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="65,36 67.4,44.9 58.7,42.7" fill="#0B4F7C"/><line x1="57" y1="124" x2="63.3" y2="149.2" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="65,156 58.7,149.3 67.4,147.1" fill="#0B4F7C"/><line x1="157" y1="68" x2="163.3" y2="42.8" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="165,36 167.4,44.9 158.7,42.7" fill="#0B4F7C"/><line x1="157" y1="124" x2="163.3" y2="149.2" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="165,156 158.7,149.3 167.4,147.1" fill="#0B4F7C"/><line x1="247" y1="68" x2="253.3" y2="42.8" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="255,36 257.4,44.9 248.7,42.7" fill="#0B4F7C"/><line x1="247" y1="124" x2="253.3" y2="149.2" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="255,156 248.7,149.3 257.4,147.1" fill="#0B4F7C"/><circle cx="110" cy="44" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><circle cx="110" cy="44" r="2.4" fill="#B8680A"/><circle cx="110" cy="148" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="105.7" y1="143.7" x2="114.3" y2="152.3" stroke="#B8680A" stroke-width="1.6"/><line x1="105.7" y1="152.3" x2="114.3" y2="143.7" stroke="#B8680A" stroke-width="1.6"/><circle cx="210" cy="44" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><circle cx="210" cy="44" r="2.4" fill="#B8680A"/><circle cx="210" cy="148" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="205.7" y1="143.7" x2="214.3" y2="152.3" stroke="#B8680A" stroke-width="1.6"/><line x1="205.7" y1="152.3" x2="214.3" y2="143.7" stroke="#B8680A" stroke-width="1.6"/><line x1="70" y1="14" x2="120.2" y2="23.2" stroke="#970E53" stroke-width="3.2"/><polygon points="130,25 118.1,28.9 120.3,17.1" fill="#970E53"/><line x1="70" y1="178" x2="120.2" y2="168.8" stroke="#970E53" stroke-width="3.2"/><polygon points="130,167 120.3,174.9 118.1,163.1" fill="#970E53"/><line x1="210" y1="14" x2="260.2" y2="23.2" stroke="#970E53" stroke-width="3.2"/><polygon points="270,25 258.1,28.9 260.3,17.1" fill="#970E53"/><line x1="210" y1="178" x2="260.2" y2="168.8" stroke="#970E53" stroke-width="3.2"/><polygon points="270,167 260.3,174.9 258.1,163.1" fill="#970E53"/><line x1="272" y1="96" x2="288" y2="96" stroke="#64748B" stroke-width="2.4"/><polygon points="296,96 287,101 287,91" fill="#64748B"/></svg><span class="sch-l" style="left:94.67%;top:41.67%;color:#64748B">$I$</span><span class="sch-l" style="left:12.00%;top:26.04%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:43.67%;top:22.92%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:53.33%;top:9.38%;color:#970E53">$\vec\Pi$</span></div><p class="sch-n">le champ électrique extérieur est surtout radial</p></div><div class="sch-card" style="--w:290px"><p class="sch-h">Une paire de fils qui alimente une résistance</p><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 136" role="img" aria-label="Pile reliée à une résistance par deux fils : charges de surface opposées, champ électrique entre les fils, vecteur de Poynting de la pile vers la résistance"><line x1="52" y1="34" x2="250" y2="34" stroke="#64748B" stroke-width="3.2"/><line x1="52" y1="110" x2="250" y2="110" stroke="#64748B" stroke-width="3.2"/><line x1="52" y1="34" x2="52" y2="68" stroke="#64748B" stroke-width="3.2"/><line x1="52" y1="76" x2="52" y2="110" stroke="#64748B" stroke-width="3.2"/><line x1="40" y1="68" x2="64" y2="68" stroke="#64748B" stroke-width="3"/><line x1="46" y1="76" x2="58" y2="76" stroke="#64748B" stroke-width="3"/><line x1="250" y1="34" x2="250" y2="54" stroke="#64748B" stroke-width="3.2"/><line x1="250" y1="90" x2="250" y2="110" stroke="#64748B" stroke-width="3.2"/><rect x="243" y="54" width="14" height="36" rx="3" fill="#fff" stroke="#B8680A" stroke-width="2.2"/><line x1="120" y1="34" x2="153" y2="34" stroke="#64748B" stroke-width="2"/><polygon points="160,34 152,38.5 152,29.5" fill="#64748B"/><line x1="160" y1="110" x2="127" y2="110" stroke="#64748B" stroke-width="2"/><polygon points="120,110 128,105.5 128,114.5" fill="#64748B"/><path d="M80.4 25L87.6 25M84 21.4L84 28.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M80.4 119L87.6 119" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M150.4 25L157.6 25M154 21.4L154 28.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M150.4 119L157.6 119" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M220.4 25L227.6 25M224 21.4L224 28.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M220.4 119L227.6 119" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><line x1="84" y1="42" x2="84" y2="95" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="84,102 79.5,94 88.5,94" fill="#0B4F7C"/><line x1="154" y1="42" x2="154" y2="95" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="154,102 149.5,94 158.5,94" fill="#0B4F7C"/><line x1="224" y1="42" x2="224" y2="95" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="224,102 219.5,94 228.5,94" fill="#0B4F7C"/><circle cx="119" cy="50" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="114.7" y1="45.7" x2="123.3" y2="54.3" stroke="#B8680A" stroke-width="1.6"/><line x1="114.7" y1="54.3" x2="123.3" y2="45.7" stroke="#B8680A" stroke-width="1.6"/><circle cx="189" cy="50" r="7" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="184.7" y1="45.7" x2="193.3" y2="54.3" stroke="#B8680A" stroke-width="1.6"/><line x1="184.7" y1="54.3" x2="193.3" y2="45.7" stroke="#B8680A" stroke-width="1.6"/><line x1="96" y1="72" x2="202" y2="72" stroke="#970E53" stroke-width="3.4"/><polygon points="212,72 201,78 201,66" fill="#970E53"/></svg><span class="sch-l" style="left:57.33%;top:67.65%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:45.33%;top:36.76%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:40.00%;top:64.71%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:8.00%;top:52.94%;color:#64748B">pile</span><span class="sch-l" style="left:90.67%;top:52.94%;color:#B8680A">$R$</span></div><p class="sch-n">le flux net de $\vec\Pi$ vaut $(V_1 - V_2)I$</p></div></div><p class="schema-cap">À gauche, les charges de surface d'un fil créent un champ électrique extérieur surtout radial, d'où un vecteur de Poynting presque parallèle au fil, légèrement dirigé vers lui. À droite, deux fils de potentiels différents alimentent une résistance&nbsp;: les charges de surface sont opposées et l'énergie de la pile va vers la résistance, dans l'espace entre les fils.</p></div>

## Une ampoule au bout de fils très longs

Voici le montage. Deux lignes bifilaires, chacune de longueur $\ell$, sont placées bout à bout. Aux extrémités lointaines, les deux conducteurs de chaque ligne sont reliés. Au centre, une pile avec son interrupteur est insérée dans l'un des conducteurs, et une ampoule dans l'autre, juste en dessous&nbsp;: la distance $d$ entre les deux est de $1\\,\mathrm m$, alors que $\ell\approx 3\times10^{5}\\,\mathrm{km}$, soit une seconde de trajet pour la lumière. On ferme l'interrupteur à $t = 0$.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:420px"><p class="sch-h">Le montage</p><div class="sch-fig" style="--w:440px"><svg viewBox="0 0 420 164" role="img" aria-label="Deux très longues lignes bifilaires en série : la pile est sur un conducteur et l'ampoule sur l'autre, au milieu, à une distance d"><line x1="24" y1="46" x2="196" y2="46" stroke="#64748B" stroke-width="2.4"/><line x1="224" y1="46" x2="396" y2="46" stroke="#64748B" stroke-width="2.4"/><line x1="24" y1="104" x2="196" y2="104" stroke="#64748B" stroke-width="2.4"/><line x1="224" y1="104" x2="396" y2="104" stroke="#64748B" stroke-width="2.4"/><line x1="24" y1="46" x2="24" y2="104" stroke="#64748B" stroke-width="2.4"/><line x1="396" y1="46" x2="396" y2="104" stroke="#64748B" stroke-width="2.4"/><rect x="91" y="40" width="10" height="12" fill="#fff"/><line x1="90" y1="53" x2="95" y2="39" stroke="#64748B" stroke-width="1.6"/><line x1="97" y1="53" x2="102" y2="39" stroke="#64748B" stroke-width="1.6"/><rect x="91" y="98" width="10" height="12" fill="#fff"/><line x1="90" y1="111" x2="95" y2="97" stroke="#64748B" stroke-width="1.6"/><line x1="97" y1="111" x2="102" y2="97" stroke="#64748B" stroke-width="1.6"/><rect x="319" y="40" width="10" height="12" fill="#fff"/><line x1="318" y1="53" x2="323" y2="39" stroke="#64748B" stroke-width="1.6"/><line x1="325" y1="53" x2="330" y2="39" stroke="#64748B" stroke-width="1.6"/><rect x="319" y="98" width="10" height="12" fill="#fff"/><line x1="318" y1="111" x2="323" y2="97" stroke="#64748B" stroke-width="1.6"/><line x1="325" y1="111" x2="330" y2="97" stroke="#64748B" stroke-width="1.6"/><line x1="196" y1="46" x2="204" y2="46" stroke="#64748B" stroke-width="2.4"/><line x1="204" y1="40" x2="204" y2="52" stroke="#64748B" stroke-width="2.4"/><line x1="215" y1="34" x2="215" y2="58" stroke="#64748B" stroke-width="2.4"/><line x1="215" y1="46" x2="224" y2="46" stroke="#64748B" stroke-width="2.4"/><line x1="196" y1="104" x2="201" y2="104" stroke="#64748B" stroke-width="2.4"/><circle cx="210" cy="104" r="9" fill="#FBE9CB" stroke="#B8680A" stroke-width="2"/><line x1="203.6" y1="97.6" x2="216.4" y2="110.4" stroke="#B8680A" stroke-width="1.6"/><line x1="203.6" y1="110.4" x2="216.4" y2="97.6" stroke="#B8680A" stroke-width="1.6"/><line x1="219" y1="104" x2="224" y2="104" stroke="#64748B" stroke-width="2.4"/><line x1="24" y1="148" x2="196" y2="148" stroke="#970E53" stroke-width="1.5"/><line x1="24" y1="144" x2="24" y2="152" stroke="#970E53" stroke-width="1.5"/><line x1="196" y1="144" x2="196" y2="152" stroke="#970E53" stroke-width="1.5"/><line x1="224" y1="148" x2="396" y2="148" stroke="#970E53" stroke-width="1.5"/><line x1="224" y1="144" x2="224" y2="152" stroke="#970E53" stroke-width="1.5"/><line x1="396" y1="144" x2="396" y2="152" stroke="#970E53" stroke-width="1.5"/></svg><span class="sch-l" style="left:50.00%;top:15.85%;color:#64748B">pile et interrupteur</span><span class="sch-l" style="left:50.00%;top:78.05%;color:#B8680A">ampoule</span><span class="sch-l" style="left:26.19%;top:90.24%;color:#970E53"><span style="background:#fff;padding:0 .3em">$\ell$</span></span><span class="sch-l" style="left:73.81%;top:90.24%;color:#970E53"><span style="background:#fff;padding:0 .3em">$\ell$</span></span></div><p class="sch-n">deux lignes en épingle à cheveux, fermées à leurs extrémités lointaines</p></div><div class="sch-card" style="--w:290px"><p class="sch-h">Le centre, une fois le régime établi</p><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 190" role="img" aria-label="Zoom sur le centre : champ électrique horizontal, champ magnétique entrant, vecteur de Poynting dirigé de la pile vers l'ampoule"><line x1="8" y1="30" x2="138" y2="30" stroke="#64748B" stroke-width="2.4"/><line x1="162" y1="30" x2="292" y2="30" stroke="#64748B" stroke-width="2.4"/><line x1="8" y1="160" x2="138" y2="160" stroke="#64748B" stroke-width="2.4"/><line x1="162" y1="160" x2="292" y2="160" stroke="#64748B" stroke-width="2.4"/><line x1="138" y1="30" x2="144" y2="30" stroke="#64748B" stroke-width="2.4"/><line x1="144" y1="24" x2="144" y2="36" stroke="#64748B" stroke-width="2.4"/><line x1="156" y1="18" x2="156" y2="42" stroke="#64748B" stroke-width="2.4"/><line x1="156" y1="30" x2="162" y2="30" stroke="#64748B" stroke-width="2.4"/><line x1="138" y1="160" x2="141" y2="160" stroke="#64748B" stroke-width="2.4"/><circle cx="150" cy="160" r="9" fill="#FBE9CB" stroke="#B8680A" stroke-width="2"/><line x1="143.6" y1="153.6" x2="156.4" y2="166.4" stroke="#B8680A" stroke-width="1.6"/><line x1="143.6" y1="166.4" x2="156.4" y2="153.6" stroke="#B8680A" stroke-width="1.6"/><line x1="159" y1="160" x2="162" y2="160" stroke="#64748B" stroke-width="2.4"/><line x1="24" y1="36" x2="24" y2="154" stroke="#64748B" stroke-width="1.4"/><line x1="18" y1="36" x2="30" y2="36" stroke="#64748B" stroke-width="1.4"/><line x1="18" y1="154" x2="30" y2="154" stroke="#64748B" stroke-width="1.4"/><line x1="232" y1="56" x2="77" y2="56" stroke="#0B4F7C" stroke-width="2"/><polygon points="70,56 78,51.5 78,60.5" fill="#0B4F7C"/><line x1="232" y1="138" x2="77" y2="138" stroke="#0B4F7C" stroke-width="2"/><polygon points="70,138 78,133.5 78,142.5" fill="#0B4F7C"/><circle cx="125" cy="106" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="120" y1="101" x2="130" y2="111" stroke="#B8680A" stroke-width="1.6"/><line x1="120" y1="111" x2="130" y2="101" stroke="#B8680A" stroke-width="1.6"/><circle cx="175" cy="106" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="170" y1="101" x2="180" y2="111" stroke="#B8680A" stroke-width="1.6"/><line x1="170" y1="111" x2="180" y2="101" stroke="#B8680A" stroke-width="1.6"/><line x1="100" y1="72" x2="100" y2="112" stroke="#970E53" stroke-width="3.2"/><polygon points="100,122 94,111 106,111" fill="#970E53"/><line x1="150" y1="72" x2="150" y2="112" stroke="#970E53" stroke-width="3.2"/><polygon points="150,122 144,111 156,111" fill="#970E53"/><line x1="200" y1="72" x2="200" y2="112" stroke="#970E53" stroke-width="3.2"/><polygon points="200,122 194,111 206,111" fill="#970E53"/></svg><span class="sch-l s" style="left:12.00%;top:50.00%;color:#64748B">$d$</span><span class="sch-l" style="left:83.33%;top:29.47%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:41.67%;top:43.16%;color:#B8680A">$\vec B$</span><span class="sch-l s" style="left:70.67%;top:51.05%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:83.33%;top:6.32%;color:#64748B">$+$</span><span class="sch-l" style="left:16.67%;top:6.32%;color:#64748B">$-$</span></div><p class="sch-n">schéma qualitatif</p></div></div><p class="schema-cap">Un montage à deux longues lignes. À gauche, vue d'ensemble&nbsp;; à droite, le champ au centre quand le courant est établi.</p></div>

Deux réponses s'affrontent.

- **Le vol d'oiseau.** La pile et l'ampoule sont voisines, le champ électromagnétique les relie directement à la vitesse de la lumière&nbsp;: l'ampoule s'allume au bout de $d/c\approx 3\\,\mathrm{ns}$.
- **Le trajet des fils.** L'énergie suit le circuit, elle doit parcourir les fils jusqu'au bout et revenir&nbsp;: l'ampoule s'allume au bout d'un temps de l'ordre de $2\ell/c\approx 2\\,\mathrm s$, et pas avant.

Chacune a sa part de vérité. Pour les départager, il faut regarder deux choses&nbsp;: où passe l'énergie quand tout est établi, puis ce qui se passe avant.

### Une impulsion qui se propage dans une ligne à deux conducteurs

Deux longs fils parallèles, de rayon $a$, distants de $d\gg a$, dans le vide, suffisent. Deux résultats classiques les caractérisent, par unité de longueur.

- **Capacité.** Si les fils portent les charges linéiques $+\lambda$ et $-\lambda$, chacun crée à la distance $r$ de son axe le champ radial $\lambda/(2\pi\varepsilon\_0 r)$ (théorème de Gauss), de potentiel $-\dfrac{\lambda}{2\pi\varepsilon\_0}\ln r$ à une constante près. En superposant les deux fils, la **tension** entre eux, c'est-à-dire la différence de potentiel entre le fil $+$ et le fil $-$, est $\Delta V = V\_+ - V\_- = \dfrac{\lambda}{\pi\varepsilon\_0}\ln\dfrac{d-a}{a}\simeq\dfrac{\lambda}{\pi\varepsilon\_0}\ln\dfrac{d}{a}$. Donc $\lambda = C'\,\Delta V$, avec $C' = \dfrac{\pi\varepsilon\_0}{\ln(d/a)}$.
- **Inductance.** Si le courant $I$ circule dans un fil et revient dans l'autre, chaque fil crée le champ $\mu\_0 I/(2\pi r)$ (théorème d'Ampère), et le flux qui traverse la bande comprise entre les fils vaut, par unité de longueur, $\Phi' = \dfrac{\mu\_0 I}{\pi}\ln\dfrac{d}{a} = L' I$, avec $L' = \dfrac{\mu\_0}{\pi}\ln\dfrac{d}{a}$.

Ces deux grandeurs vérifient $L'C' = \mu\_0\varepsilon\_0 = 1/c^2$.

Une pile est reliée aux deux fils par un interrupteur que l'on ferme. Un **front** part alors de la pile et avance le long de la ligne à une vitesse $v$ que l'on va déterminer. Devant lui, il n'y a ni charge ni courant. Derrière lui, en un point donné,

- la **tension** $\Delta V$ est la différence de potentiel $V\_+ - V\_-$ entre les deux fils, c'est-à-dire l'intégrale $\int\vec E\cdot\mathrm d\vec\ell$ du champ électrique de l'un à l'autre, le long d'un chemin du plan perpendiculaire à la ligne&nbsp;;
- le **courant** $I$ est celui qui traverse une section d'un fil, l'autre fil portant $-I$.

Ces deux grandeurs sont les mêmes en tout point derrière le front. Deux lois élémentaires les relient.

1. **Conservation de la charge.** Pendant $\Delta t$, le front avance de $v\\,\Delta t$ et les fils se chargent sur cette longueur&nbsp;: la charge $C'\Delta V\\,v\\,\Delta t$ a été apportée par le courant, soit $I\\,\Delta t$. Donc $I = C'\\,v\\,\Delta V$.
2. **Loi de Faraday.** Prenons le circuit formé d'un segment d'un fil à l'autre derrière le front (tension $\Delta V$), d'un segment devant le front (tension nulle) et des deux portions de fils qui les relient. Pendant $\Delta t$, la longueur $v\\,\Delta t$ de ligne que le champ magnétique vient d'envahir ajoute au flux la quantité $L' I\\,v\\,\Delta t$, d'où la force électromotrice $\Delta V = L'\\,v\\,I$.

<div class="schema"><div class="sch-card" style="--w:330px"><div class="sch-fig" style="--w:330px"><svg viewBox="0 0 320 184" role="img" aria-label="Boucle de Faraday à cheval sur le front d'une impulsion : à gauche du front règnent la tension et le champ magnétique, à droite rien"><rect x="28" y="48" width="124" height="76" fill="#E6EEF7"/><rect x="152" y="48" width="26" height="76" fill="#FBE9CB"/><line x1="152" y1="40" x2="152" y2="132" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="178" y1="40" x2="178" y2="132" stroke="#970E53" stroke-width="1.4" stroke-dasharray="5 3"/><path d="M304 48 H28 V82.5" fill="none" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M304 124 H28 V89.5" fill="none" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><line x1="18" y1="82.5" x2="38" y2="82.5" stroke="#64748B" stroke-width="2.2"/><line x1="23" y1="89.5" x2="33" y2="89.5" stroke="#64748B" stroke-width="2.2"/><line x1="48" y1="38" x2="78" y2="38" stroke="#64748B" stroke-width="1.4"/><polygon points="84,38 77,41.8 77,34.2" fill="#64748B"/><line x1="84" y1="134" x2="54" y2="134" stroke="#64748B" stroke-width="1.4"/><polygon points="48,134 55,130.2 55,137.8" fill="#64748B"/><circle cx="58" cy="100" r="6.5" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="54" y1="96" x2="62" y2="104" stroke="#B8680A" stroke-width="1.6"/><line x1="54" y1="104" x2="62" y2="96" stroke="#B8680A" stroke-width="1.6"/><circle cx="128" cy="100" r="6.5" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="124" y1="96" x2="132" y2="104" stroke="#B8680A" stroke-width="1.6"/><line x1="124" y1="104" x2="132" y2="96" stroke="#B8680A" stroke-width="1.6"/><circle cx="165" cy="100" r="6.5" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><line x1="161" y1="96" x2="169" y2="104" stroke="#B8680A" stroke-width="1.6"/><line x1="161" y1="104" x2="169" y2="96" stroke="#B8680A" stroke-width="1.6"/><rect x="90" y="36" width="154" height="100" rx="9" fill="none" stroke="#006C65" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="106" y1="54" x2="106" y2="111" stroke="#0B4F7C" stroke-width="1.6"/><polygon points="106,118 102,110 110,110" fill="#0B4F7C"/><line x1="152" y1="154" x2="178" y2="154" stroke="#B8680A" stroke-width="1.4"/><line x1="152" y1="150.5" x2="152" y2="157.5" stroke="#B8680A" stroke-width="1.4"/><line x1="178" y1="150.5" x2="178" y2="157.5" stroke="#B8680A" stroke-width="1.4"/></svg><span class="sch-l" style="left:51.56%;top:92.39%;color:#B8680A">$v\,\Delta t$</span><span class="sch-l" style="left:38.75%;top:36.96%;color:#0B4F7C">$\Delta V$</span><span class="sch-l" style="left:84.38%;top:46.74%;color:#64748B">$0$</span><span class="sch-l s" style="left:56.88%;top:10.87%;color:#970E53">$t+\Delta t$</span><span class="sch-l e" style="left:46.25%;top:10.87%;color:#64748B">$t$</span><span class="sch-l" style="left:20.62%;top:13.04%;color:#64748B">$I$</span><span class="sch-l s" style="left:23.12%;top:54.35%;color:#B8680A">$\vec B$</span></div></div><p class="schema-cap">Une boucle (pointillés verts) enjambe le front&nbsp;; les pointillés gris et roses sont les positions du front en $t$ et en $t+\Delta t$ (il avance de $v\,\Delta t$ pendant $\Delta t$). Derrière le front, la tension entre les fils est $\Delta V$ et le champ magnétique (⊗) est présent&nbsp;; devant, il n'y a ni tension ni champ. En $\Delta t$, la zone orange est envahie par le champ magnétique et s'ajoute au flux à travers la boucle.</p></div>

Le produit des deux relations donne $1 = L'C'v^2$, donc

$$v = \frac{1}{\sqrt{L'C'}} = c\qquad\text{et}\qquad Z \equiv \frac{\Delta V}{I} = L'c = \sqrt{\frac{L'}{C'}} = \frac{\eta\_0}{\pi}\ln\frac{d}{a},\qquad \eta\_0 = \mu\_0 c = 377\\,\Omega.$$

Le front avance à la vitesse de la lumière, et **tension et courant y sont proportionnels**. Le rapport $Z$, appelé **impédance caractéristique**, est mesuré en ohms mais ne correspond à aucune dissipation&nbsp;: c'est le rapport entre la tension et le courant d'une onde qui se propage. Pour $d = 1\\,\mathrm m$ et $a = 1\\,\mathrm{mm}$, $Z\approx 830\\,\Omega$.

Derrière le front, l'énergie par unité de longueur est $\tfrac12 C'\Delta V^2 + \tfrac12 L'I^2 = C'\Delta V^2$ (les deux termes sont égaux, car $L'I^2 = C'\Delta V^2$). Le front avance de $c$ par seconde, donc la puissance qu'il transporte est $c\\,C'\Delta V^2 = \Delta V\\,I$&nbsp;: c'est le flux du vecteur de Poynting à travers une section de la ligne, calculé plus haut pour le coaxial. Le champ électrique est transverse (d'un fil à l'autre), le champ magnétique aussi, et $\vec E\wedge\vec B$ pointe dans le sens de propagation.

Pour un front qui avance dans l'autre sens, la symétrie donne $\Delta V = -ZI$. Les équations étant linéaires, deux ondes peuvent se superposer&nbsp;: avec une onde **aller** de tension $\Delta V\_a$ et une onde **retour** de tension $\Delta V\_r$,

$$\Delta V = \Delta V\_a + \Delta V\_r,\qquad I = \frac{\Delta V\_a - \Delta V\_r}{Z}.$$

Quand une onde arrive à l'extrémité de la ligne, fermée sur une résistance $R\_c$, on a $\Delta V = R\_c I$ en ce point, d'où l'onde retour

$$\Delta V\_r = \frac{R\_c - Z}{R\_c + Z}\\,\Delta V\_a.$$

Un **court-circuit** ($R\_c = 0$) renvoie $\Delta V\_r = -\Delta V\_a$&nbsp;: la tension est nulle et le courant double. Une extrémité **ouverte** ($R\_c\to\infty$) renvoie $\Delta V\_r = \Delta V\_a$&nbsp;: la tension double et le courant s'annule. Une résistance $R\_c = Z$ n'envoie rien en retour&nbsp;: la ligne se comporte comme si elle était infinie, et l'onde est entièrement absorbée.

<div class="dyn-fig">
<div class="fig-titre">Un front dans une ligne</div>
<div class="lg-fig"></div>
<p class="dyn-cap">Le haut montre la ligne vue de côté&nbsp;: en bleu, le champ électrique entre les deux fils (le fond est d'autant plus bleu que la tension est grande)&nbsp;; ⊗, le champ magnétique entrant dans la page&nbsp;; en rose, le vecteur de Poynting, parallèle à la ligne&nbsp;; les signes $+$ et $-$ sont les charges de surface, et les flèches sur les fils le courant. Le bas trace la tension et le courant (multiplié par $Z$) le long de la ligne. Dans l'onde qui avance, les deux courbes sont confondues. Après la réflexion sur le court-circuit, la tension s'annule et le courant double.</p>
</div>

### Les premiers instants vus du centre

Dans le montage, le même courant $I$ traverse la pile, l'ampoule et les entrées des deux lignes. Tant qu'aucune onde réfléchie n'est revenue, chaque ligne ne contient que l'onde aller qui vient de partir&nbsp;: sa tension d'entrée est $ZI$. Chaque ligne se comporte donc, vue du centre, comme une résistance $Z$, et la loi des mailles s'écrit

$$U = ZI + ZI + RI\qquad\Longrightarrow\qquad I\_0 = \frac{U}{2Z+R}.$$

Ce courant s'établit au bout de $d/c$, avant que quoi que ce soit ait fait le tour des fils. La puissance que reçoit alors l'ampoule, rapportée à la puissance $P\_\mathrm{nom} = U^2/R$ qu'elle aura en régime établi, vaut

$$\frac{P\_0}{P\_\mathrm{nom}} = \left(\frac{R\\,I\_0}{U}\right)^2 = \left(\frac{R}{2Z+R}\right)^2.$$

L'ampoule reçoit donc de l'énergie dès $d/c$, mais pas toute celle que fournit la pile. Le bilan est $UI\_0 = RI\_0^2 + 2ZI\_0^2$&nbsp;: les deux derniers termes sont la puissance $ZI\_0^2 = \Delta V\\,I\_0$ qu'emporte chaque front dans sa ligne, au sens de la section précédente. Si $R\ll Z$, presque toute la puissance de la pile sert à créer les champs dans les lignes&nbsp;; si $R\gg Z$, elle va presque entièrement à l'ampoule.

### Les allers-retours

Chaque front parcourt sa ligne, se réfléchit sur le court-circuit de l'extrémité en changeant de signe ($\Delta V\_r = -\Delta V\_a$), et revient au centre au bout de $T = 2\ell/c$. En notant $v\_n$ la tension de l'onde aller partant du centre à l'instant $d/c + nT$, l'onde retour qui y arrive à cet instant vaut $-v\_{n-1}$. La tension d'entrée d'une ligne est donc $v\_n - v\_{n-1}$, le courant vaut $i\_n = (v\_n + v\_{n-1})/Z$, et la loi des mailles $U = 2(v\_n - v\_{n-1}) + R\\,i\_n$ donne

$$v\_0 = \frac{Z\\,U}{2Z+R},\qquad v\_n = v\_0 + \rho\\,v\_{n-1},\qquad \rho = \frac{2Z-R}{2Z+R}.$$

La puissance reçue par l'ampoule vaut $R\\,i\_n^2$ entre $d/c + nT$ et $d/c + (n+1)T$. Quand $n$ tend vers l'infini, $i\_n \to U/R$&nbsp;: c'est le régime établi. Si $R$ est petit devant $Z$, $\rho\simeq 1 - R/Z$ et la montée est lente&nbsp;: elle suit celle d'un circuit $RL$,

$$i(t)\simeq\frac{U}{R}\left(1 - \mathrm e^{-t/\tau}\right),\qquad \tau = \frac{L}{R},\qquad L = \frac{2Z\ell}{c}.$$

L'inductance $L$ est celle de la boucle formée par les deux longues lignes (chaque mètre de ligne a l'inductance linéique $L' = Z/c$), et l'énergie $\tfrac12 LI^2$ qu'elle emmagasine est celle du champ magnétique autour des fils. Elle est apportée **le long des lignes**, ce qui prend le temps $\sim\tau$.

L'animation suivante montre le montage complet. Les lignes de gauche et de droite sont identiques, la tension de l'une étant l'opposée de celle de l'autre, et les vecteurs de Poynting s'éloignent du centre dans les deux. Les barres du bas donnent la répartition de la puissance de la pile entre l'ampoule et les lignes.

<div class="dyn-fig">
<div class="fig-titre">Les champs et le vecteur de Poynting dans le montage complet</div>
<div class="bc-fig"></div>
<p class="dyn-cap">Le rapport $\ell/d$ de l'animation est de l'ordre de quelques dizaines&nbsp;; dans le montage réel, il vaut $3\times10^{8}$, et le centre, de taille $d$, réagit instantanément à l'échelle de $T$. Au centre, la flèche rose est la puissance reçue par l'ampoule. Les barres sont rapportées à $U^2/R$&nbsp;; une barre négative signifie que les lignes rendent de l'énergie. Pour une petite résistance, le courant de la pile ne chauffe presque pas l'ampoule au début, et sert à remplir les lignes de champs&nbsp;; en régime établi, le modèle de ligne ne donne plus de champ électrique entre les conducteurs ni de flux, et la puissance de la pile arrive à l'ampoule par le centre (le modèle ignore le flux qui longe les fils, décrit plus bas).</p>
</div>

### Quand le courant est établi

Chaque conducteur est parfait, donc équipotentiel. Aux extrémités lointaines, les deux conducteurs d'une même ligne sont reliés&nbsp;: **les deux conducteurs d'une ligne sont au même potentiel sur toute leur longueur**, la tension de la ligne est nulle et le flux net d'énergie à travers une de ses sections, $(V\_1 - V\_2)\,I$, aussi.

Cela ne signifie pas que $\vec\Pi$ est nul autour des fils. Ils portent des charges de surface de même signe, donc un champ radial, et des courants opposés&nbsp;: les vecteurs de Poynting qui longent les deux conducteurs sont **opposés**&nbsp;: l'énergie part vers l'extrémité de la ligne le long de l'un et en revient le long de l'autre, de sorte que le flux net à travers une section de la ligne est nul.

<div class="schema"><div class="sch-card" style="--w:300px"><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 156" role="img" aria-label="Deux conducteurs au même potentiel, parcourus par des courants opposés : champ électrique radial, vecteurs de Poynting opposés"><rect x="24" y="43" width="252" height="14" rx="3" fill="#E8EDF3" stroke="#64748B" stroke-width="1.6"/><rect x="24" y="99" width="252" height="14" rx="3" fill="#E8EDF3" stroke="#64748B" stroke-width="1.6"/><line x1="120" y1="50" x2="173" y2="50" stroke="#64748B" stroke-width="2"/><polygon points="180,50 172,54.5 172,45.5" fill="#64748B"/><line x1="180" y1="106" x2="127" y2="106" stroke="#64748B" stroke-width="2"/><polygon points="120,106 128,101.5 128,110.5" fill="#64748B"/><line x1="62" y1="40" x2="62" y2="19" stroke="#0B4F7C" stroke-width="2"/><polygon points="62,12 66.5,20 57.5,20" fill="#0B4F7C"/><line x1="62" y1="116" x2="62" y2="137" stroke="#0B4F7C" stroke-width="2"/><polygon points="62,144 57.5,136 66.5,136" fill="#0B4F7C"/><circle cx="112" cy="26" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><circle cx="112" cy="26" r="2.4" fill="#B8680A"/><circle cx="112" cy="130" r="8" fill="#fff" stroke="#B8680A" stroke-width="1.6"/><circle cx="112" cy="130" r="2.4" fill="#B8680A"/><line x1="158" y1="26" x2="244" y2="26" stroke="#970E53" stroke-width="3.2"/><polygon points="254,26 243,32 243,20" fill="#970E53"/><line x1="254" y1="130" x2="168" y2="130" stroke="#970E53" stroke-width="3.2"/><polygon points="158,130 169,124 169,136" fill="#970E53"/></svg><span class="sch-l" style="left:50.00%;top:32.04%"></span><span class="sch-l" style="left:26.67%;top:16.67%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:43.33%;top:16.67%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:68.67%;top:7.69%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:68.67%;top:92.31%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:12.00%;top:42.31%;color:#64748B">$I$</span><span class="sch-l" style="left:12.00%;top:57.69%;color:#64748B">$I$</span></div></div><p class="schema-cap">Les deux conducteurs d'une même ligne, au même potentiel, portent des charges de surface de même signe (champ électrique radial, ici vers l'extérieur) et des courants opposés&nbsp;: les vecteurs de Poynting au voisinage des deux conducteurs sont parallèles aux fils et opposés.</p></div>

Les longues lignes ne transportent donc aucune énergie à travers une de leurs sections en régime établi.

Les deux conducteurs de la ligne de droite sont au potentiel de la borne positive de la pile, ceux de la ligne de gauche à celui de la borne négative&nbsp;: la différence de potentiel $U$ n'existe que dans la région centrale, de taille $d$&nbsp;: le champ électrique y est horizontal, le champ magnétique créé par les deux conducteurs perpendiculaire au plan, et $\vec E\wedge\vec B$ dirigé **de la pile vers l'ampoule, à travers l'espace qui les sépare**. C'est par là que passe une partie de la puissance $UI$. Le reste suit les conducteurs&nbsp;: l'énergie part de la pile le long du conducteur de la borne positive, contourne l'extrémité de la ligne et revient vers l'ampoule le long de l'autre conducteur, et symétriquement pour la ligne de gauche.

### Quand les fils s'écartent

Dans le montage en épingle, les deux conducteurs d'une ligne sont séparés de $d = 1\\,\mathrm m$ sur toute leur longueur. Si au contraire ils s'écartent fortement l'un de l'autre en s'éloignant de la pile et de l'ampoule, qui restent voisines, la situation change de deux façons.

**En régime établi,** le calcul de $\vec\Pi$ autour d'un fil montre que la puissance qui longe le fil, $\dfrac{VI}{\ln(D/a)}\dfrac{\mathrm dr}{r}$ dans la couronne de rayons $r$ à $r + \mathrm dr$, est la même dans tous les intervalles de distances de même rapport $r_2/r_1$, de $r = a$ jusqu'à la distance $D$ de l'autre conducteur&nbsp;: autant entre 1&nbsp;mm et 1&nbsp;cm qu'entre 1&nbsp;m et 10&nbsp;m. Plus $D$ est grand, plus la part de la puissance qui passe loin du centre est grande. Un calcul numérique (circuit plan, fils minces de rayon $1\\,\mathrm{mm}$ et de longueur $100\\,\mathrm m$, charges de surface déterminées par les potentiels $\pm U/2$ des deux moitiés du circuit, champ magnétique de Biot et Savart) donne la part de la puissance $UI$ qui traverse le plan médian entre la pile et l'ampoule à moins de $2\\,\mathrm m$ du centre&nbsp;:

<div class="tableau-large">

| Écart des conducteurs à l'extrémité | Part de $UI$ traversant le plan à moins de $2\\,\mathrm m$ du centre |
|---|---|
| $1\\,\mathrm m$ (épingle) | 30 % |
| $11\\,\mathrm m$ | 28 % |
| $100\\,\mathrm m$ | 13 % |

</div>

Le reste franchit le plan médian loin du centre, au voisinage des conducteurs. La puissance totale reste $UI$ (le calcul la retrouve à 3 % près), et même pour des lignes en épingle, une part notable de l'énergie fait le trajet aller-retour le long des fils. Cette part dépend aussi du rayon $a$ des fils&nbsp;: à $d = 1\\,\mathrm m$, le plan est traversé à moins de $2\\,\mathrm m$ du centre par 25 % de $UI$ pour $a = 0{,}1\\,\mathrm{mm}$ et par 40 % pour $a = 1\\,\mathrm{cm}$.

**Dans le régime transitoire,** l'ampoule ne peut rien recevoir avant $d/c$, quelle que soit la forme du circuit au-delà&nbsp;: la première marche ne dépend que de la géométrie proche de la pile et de l'ampoule. L'impédance vue par le front, $Z = \dfrac{\eta\_0}{\pi}\ln\dfrac{D}{a}$, ne dépend que logarithmiquement de l'écart (de $830\\,\Omega$ pour $D = 1\\,\mathrm m$ à environ $1\,400\\,\Omega$ pour $D = 100\\,\mathrm m$). Mais le modèle de ligne ne s'applique plus quand l'écart $D$ dépasse la longueur $c\tau$ du front, de l'ordre de $d$ ici&nbsp;: les deux fils n'agissent plus de concert, chacun émet une onde qui s'étale dans l'espace, une partie de l'énergie est rayonnée et ne revient pas, et les marches de période $T$ s'estompent. À des temps grands devant le temps de parcours de la boucle, celle-ci se comporte comme une inductance $L \sim \mu\_0\rho\,\ln(\rho/a)$ (pour une boucle de rayon $\rho$) en série avec l'ampoule, d'où une montée en exponentielle de constante de temps $L/R$. Ces affirmations sont des ordres de grandeur, non des résultats d'une simulation tridimensionnelle.

### Simulation

La figure représente la puissance reçue par l'ampoule en fonction du temps, en échelle logarithmique. Les marches sont les paliers de l'escalier ci-dessus, la courbe en tirets le circuit $RL$ équivalent (tracé tant que $R\le 2Z$, où cette approximation a un sens).

<div class="dyn-fig">
<div class="fig-titre">Puissance reçue par l'ampoule après la fermeture de l'interrupteur</div>
<div class="am-fig"></div>
<p class="dyn-cap">La puissance est rapportée à la puissance finale <i>U</i>²/<i>R</i>. La première marche commence en <i>d</i>/<i>c</i>&nbsp;; ensuite la puissance ne change qu'à chaque aller-retour de durée <i>T</i> dans les fils. Les boutons règlent <i>R</i> pour une ampoule de 230&nbsp;V et 60&nbsp;W (880&nbsp;Ω) ou de 6&nbsp;V et 1&nbsp;W (36&nbsp;Ω), avec des lignes de 830&nbsp;Ω.</p>
</div>

Avec $Z = 830\\,\Omega$, $\ell = 3\times10^{5}\\,\mathrm{km}$ ($T = 2\\,\mathrm s$) et $d/c = 3{,}3\\,\mathrm{ns}$, la puissance $P$ reçue par l'ampoule vaut&nbsp;:

<div class="tableau-large">

| Ampoule | $R$ | $P$ à $d/c$ | $P$ à $T$ | $0{,}5\\,P\_\mathrm{nom}$ à | $0{,}9\\,P\_\mathrm{nom}$ à |
|---|---|---|---|---|---|
| 230 V, 60 W | $880\\,\Omega$ | 12 % | 64 % | $2\\,\mathrm s$ | $6\\,\mathrm s$ |
| 6 V, 1 W | $36\\,\Omega$ | 0,045 % | 0,4 % | $56\\,\mathrm s$ | $2{,}3\\,\mathrm{min}$ |
| $10\\,\mathrm{k}\Omega$ | $10\\,\mathrm{k}\Omega$ | 74 % | 121 % | $3{,}3\\,\mathrm{ns}$ | $2\\,\mathrm s$ |

La dernière ligne montre un dépassement&nbsp;: quand $R>2Z$, $\rho<0$ et les paliers oscillent autour de la valeur finale.

## Verdict

1. **L'énergie n'est pas astreinte aux fils.** En régime établi, une partie de la puissance passe directement de la pile à l'ampoule, à travers l'espace qui les sépare (le vol d'oiseau), le reste longe les conducteurs. Les longues lignes, dont les deux conducteurs sont au même potentiel, ne transportent rien en net à travers une de leurs sections, et la part qui passe par le centre diminue quand les fils s'écartent.
2. **L'ampoule reçoit de l'énergie dès $d/c$,** mais seulement la fraction $\bigl(R/(2Z+R)\bigr)^2$ de sa puissance nominale. Elle est négligeable si $R\ll 2Z$ (l'ampoule de 6&nbsp;V ne reçoit que $0{,}045\\,\%$ de sa puissance à $d/c$) et considérable si $R\gtrsim 2Z$ (l'ampoule de 230&nbsp;V en reçoit 12&nbsp;%, soit environ 7&nbsp;W).
3. **La suite du régime transitoire dépend de la longueur des fils.** La puissance monte par paliers espacés de $2\ell/c$, avec la constante de temps $L/R$ de la boucle formée par les deux lignes. C'est ce qui rend plausible l'idée que l'énergie est « astreinte » aux fils&nbsp;: celle qui s'accumule dans le champ magnétique autour des lignes, $\tfrac12LI^2$, vient bien de la pile en suivant les lignes. Mais elle n'est pas dissipée dans l'ampoule&nbsp;: elle ne règle que la vitesse à laquelle la puissance de l'ampoule atteint sa valeur finale.

Dire que « l'ampoule s'allume en $d/c$ » est donc vrai pour un début d'éclairement, faible et fonction de $R/Z$, et faux pour l'éclairement complet, qui demande un temps de l'ordre de la longueur des fils divisée par $c$ (fois $Z/R$ si $R\ll Z$). Un filament réel, de plus, a une inertie thermique de l'ordre de la milliseconde qui rend invisible un échauffement de quelques nanosecondes.

### Une expérience à l'échelle du laboratoire

Le même escalier se mesure avec deux câbles coaxiaux de $50\\,\Omega$ de $10\\,\mathrm m$ chacun, court-circuités à leurs extrémités, et une résistance de $150\\,\Omega$ au centre, alimentée par $2{,}5\\,\mathrm V$&nbsp;: le modèle prévoit une tension de $\dfrac{R}{2Z+R}U = 1{,}5\\,\mathrm V$ aux bornes de la résistance dès $d/c$, puis des paliers à $2{,}7\\,\mathrm V$, $2{,}46\\,\mathrm V$, $2{,}508\\,\mathrm V$… qui convergent vers $2{,}5\\,\mathrm V$, espacés de la durée $T$ d'un aller-retour dans les câbles. Les mesures de l'article arXiv:2501.03896 présentent le premier palier à $1{,}5\\,\mathrm V$ puis une valeur voisine de $2{,}5\\,\mathrm V$, avec des marches d'environ $90\\,\mathrm{ns}$, ce qui est cohérent avec le modèle idéal, aux pertes et aux imperfections du montage près.

### Limites du modèle

- Les lignes sont sans pertes, de section et de géométrie uniformes, et $\ell\gg d$.
- L'interrupteur est instantané, la pile idéale, l'ampoule purement résistive.
- Le modèle de ligne de transmission ne vaut qu'aux ordres de grandeur dans les premières nanosecondes&nbsp;: autour de la pile et de l'ampoule, sur une distance de l'ordre de $d$, le champ est tridimensionnel et rayonne&nbsp;; le circuit équivalent $2Z + R$ est exact pour des lignes idéales et approché pour un montage réel.
- Les fils réels ont une résistance, qui s'ajoute à $R$ et ralentit ou amortit les marches.

## Pour aller plus loin

- Griffiths, *Introduction to Electrodynamics*, §8.1 (énergie et vecteur de Poynting, avec l'exemple du fil résistif).
- Feynman, *Lectures on Physics*, vol. II, [chapitre 27](https://www.feynmanlectures.caltech.edu/II_27.html) (flux d'énergie du champ, exemples du fil résistif et du condensateur).
- [Vecteur de Poynting](https://en.wikipedia.org/wiki/Poynting_vector) et [équations des télégraphistes](https://en.wikipedia.org/wiki/Telegrapher%27s_equations), pour le modèle de ligne de transmission.
- [Article arXiv:2501.03896](https://arxiv.org/abs/2501.03896)&nbsp;: analyse du montage et reproduction à l'échelle du laboratoire.

<script src="/js/dynsys.js"></script>
<script src="/js/ampoule.js"></script>
<script src="/js/ligne.js"></script>

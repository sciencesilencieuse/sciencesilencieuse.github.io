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

Ces notions permettent de comprendre un cas où l'intuition d'une énergie « dans les fils » échoue&nbsp;: une pile et une ampoule placées à un mètre l'une de l'autre, reliées par des fils de plusieurs centaines de milliers de kilomètres. Au bout de combien de temps l'ampoule s'allume-t-elle&nbsp;? La page [Quand l'ampoule s'allume-t-elle&nbsp;?](../ampoule/) traite cette question pas à pas.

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

## Pour aller plus loin

- Griffiths, *Introduction to Electrodynamics*, §8.1 (énergie et vecteur de Poynting, avec l'exemple du fil résistif).
- Feynman, *Lectures on Physics*, vol. II, [chapitre 27](https://www.feynmanlectures.caltech.edu/II_27.html) (flux d'énergie du champ, exemples du fil résistif et du condensateur).
- [Vecteur de Poynting](https://en.wikipedia.org/wiki/Poynting_vector) et [équations des télégraphistes](https://en.wikipedia.org/wiki/Telegrapher%27s_equations), pour le modèle de ligne de transmission.
- [Article arXiv:2501.03896](https://arxiv.org/abs/2501.03896)&nbsp;: analyse du montage et reproduction à l'échelle du laboratoire.


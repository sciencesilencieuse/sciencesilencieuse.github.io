+++
title = "TQC-9 : l'intégrale de chemin"
date = 2021-03-06T14:20:50+01:00
weight = 10
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc8/">‹ Partie 8</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc10/">Partie 10 ›</a>
</nav>

# Toutes les histoires à la fois

<p class="tqc-source">Partie 9 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Nous avons construit la théorie quantique des champs avec des opérateurs qui créent, détruisent et refusent de commuter. Cela marche, mais on y perd parfois l'intuition. Reprenons tout depuis le début, avec l'idée de la [partie&nbsp;0](../tqc0/)&nbsp;: la nature explore toutes les histoires, attache une flèche à chacune, et additionne.

Pas d'opérateurs. Pas de commutateurs. Des champs ordinaires, et une somme. Cette simplicité a trois conséquences remarquables&nbsp;: les diagrammes de Feynman vont tomber d'une simple courbe en cloche&nbsp;; la température va se révéler être un temps imaginaire&nbsp;; et le vide lui-même va se mettre à choisir.

Le chemin&nbsp;:

1. l'**intégrale de chemin**, démontrée à partir de la mécanique quantique ordinaire&nbsp;;
2. la même pour les **champs**, où tout se ramène à une gaussienne&nbsp;;
3. le **temps imaginaire**, qui transforme la quantique en physique statistique&nbsp;;
4. la **brisure de symétrie**&nbsp;: quand le vide n'est plus au centre&nbsp;;
5. les **états cohérents**, les plus classiques des états quantiques&nbsp;;
6. les étranges nombres qu'il faut pour les **fermions**.

## L'intégrale de chemin&nbsp;: toutes les histoires à la fois

### L'idée

Une particule part de $q\_a$ à l'instant $t\_a$. Quelle est l'amplitude de la trouver en $q\_b$ à l'instant $t\_b$&nbsp;?

<div class="bloc bloc-theo">
<div class="bloc-titre">Intégrale de chemin</div>

<p>$$G(b\,;a) = \int{\mathcal{D}}[q(t)]\;{\mathrm{e}}^{{\mathrm{i}} S[q]/\hbar}$$</p>

On additionne sur **toutes** les trajectoires reliant $a$ à $b$. Chacune compte pour une flèche de longueur 1, dont l'angle est l'action $S$, en unités de $\hbar$.

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/figchemins.png" alt="Quatre chemins différents entre A et B, chacun portant sa phase"></div>
<p class="schema-cap">Aucun chemin n'est privilégié. Même le plus absurde a une flèche aussi longue que les autres.</p>
</div>

### D'où ça sort&nbsp;: le découpage en tranches

Ce n'est pas un nouveau postulat. Cela **découle** de ce que nous savons déjà, et l'argument est une expérience de pensée de Feynman.

Placez un écran percé de deux trous entre la source et le détecteur&nbsp;: on additionne deux amplitudes. Percez un troisième trou&nbsp;: trois. Ajoutez un deuxième écran, un troisième. Percez-les de plus en plus. À la limite, il y a des écrans partout, percés partout, c'est-à-dire... plus d'écran du tout. L'espace vide est une infinité d'écrans pleins de trous, et l'amplitude est une somme sur toutes les façons de les traverser.

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/decoupetranches.png" alt="Le temps découpé en tranches, la particule prenant une position intermédiaire à chaque tranche"></div>
<p class="schema-cap">On découpe le temps en tranches. À chaque instant, la particule passe quelque part&nbsp;; on additionne sur tous les «&nbsp;quelque part&nbsp;».</p>
</div>

Pour une tranche très courte $\delta t$, l'amplitude de $q$ à $q\'$ se calcule exactement. C'est une exponentielle contenant

<p>$${\mathrm{i}}\,\delta t\left[\frac m2\Big(\frac{q'-q}{\delta t}\Big)^2-V(q)\right]$$</p>

Entre les crochets, une énergie cinétique moins une énergie potentielle&nbsp;: le **lagrangien**. Des tranches successives se multiplient, donc les exposants s'ajoutent, et leur somme est l'action. Nous n'avons mis que le hamiltonien et des opérateurs&nbsp;; il en est sorti le lagrangien et des trajectoires ordinaires.

<details class="encadre calcul">
<summary class="encadre-titre">L'amplitude d'une tranche</summary>

Pour $\delta t$ petit, on peut séparer ${\mathrm{e}}^{-{\mathrm{i}}\hat{H}\delta t}\approx{\mathrm{e}}^{-{\mathrm{i}}\hat{V}\delta t}\\,{\mathrm{e}}^{-{\mathrm{i}}\hat{p}^2\delta t/2m}$, l'erreur étant d'ordre $\delta t^2$. Le premier facteur est un nombre. Pour le second, on passe par les états d'impulsion bien définie&nbsp;:

<p>$$\int\!\frac{{\mathrm{d}} p}{2\pi}\;{\mathrm{e}}^{{\mathrm{i}} p(q'-q)}\,{\mathrm{e}}^{-{\mathrm{i}} p^2\delta t/2m} = \sqrt{\frac{m}{2\pi{\mathrm{i}}\,\delta t}}\;\exp\left[\frac{{\mathrm{i}} m(q'-q)^2}{2\,\delta t}\right]$$</p>

C'est une intégrale gaussienne. Le facteur devant ne dépend pas du chemin&nbsp;: il fait partie de la définition de ${\mathcal{D}}\[q\]$.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">Une bière à la Nassau Tavern</div>

Princeton, 1941. Au cours d'une soirée, un physicien réfugié d'Europe, Herbert Jehle, demande au jeune Feynman sur quoi il travaille. Feynman lui demande s'il existe une façon de faire de la mécanique quantique avec l'action. Jehle se souvient d'un article de Dirac, de 1932. Le lendemain, à la bibliothèque, ils lisent que l'exponentielle de l'action est «&nbsp;analogue&nbsp;» à l'amplitude. Analogue, qu'est-ce que cela veut dire&nbsp;? Égale&nbsp;? Feynman essaie, au tableau, devant Jehle qui recopie à toute vitesse, et en tire l'équation de Schrödinger. Des années plus tard, il demanda à Dirac s'il savait que les deux étaient proportionnelles. «&nbsp;Elles le sont&nbsp;?&nbsp;», répondit Dirac. «&nbsp;Oui.&nbsp;» «&nbsp;Oh, c'est intéressant.&nbsp;»

</div>

### Limite classique

Si tous les chemins comptent autant, pourquoi une balle suit-elle une parabole&nbsp;? Parce que les flèches s'additionnent.

Pour une balle, $S/\hbar$ vaut environ $10^{34}$. Déformez un chemin d'un cheveu, et sa flèche fait des milliards de tours. Les voisins d'un chemin quelconque pointent dans toutes les directions, et leur somme est nulle. Sauf autour d'un chemin où l'action est **stationnaire**&nbsp;: là, une petite déformation ne change pas $S$, les flèches s'alignent, et la somme est grande.

<div class="schema">
<div class="tqc-fig" style="max-width:400px"><img src="/figinterfchemins.png" alt="Autour du chemin classique, les chemins voisins interfèrent constructivement"></div>
<p class="schema-cap">Seuls les voisins immédiats du chemin classique s'entraident. Les chemins lointains (en pointillés) se neutralisent entre eux.</p>
</div>

$\delta S=0$, ce sont les équations de Lagrange. Le principe de moindre action, si mystérieux à la [partie&nbsp;0](../tqc0/), n'est que la règle de survie dans une foule de flèches.

### L'arsenal gaussien

Presque aucune intégrale de ce genre ne sait se calculer. Presque&nbsp;: il y a une exception, et elle suffit à toute la suite.

<p>$$\int_{-\infty}^\infty\!{\mathrm{d}} x\;{\mathrm{e}}^{-\frac12ax^2} = \sqrt{\frac{2\pi}a}$$</p>

Branchons une source, c'est-à-dire un terme $Jx$ dans l'exposant. Cela ne fait que **déplacer** la cloche, et changer sa hauteur. En complétant le carré,

<p>$$-\tfrac12ax^2+Jx = -\tfrac12a\Big(x-\frac Ja\Big)^2+\frac{J^2}{2a}$$</p>

la première partie donne la même intégrale qu'avant, la seconde sort. Avec plusieurs variables, $a$ devient une matrice $A$.

<div class="bloc bloc-theo">
<div class="bloc-titre">La seule intégrale à connaître</div>

<p>$$\frac{\displaystyle\int{\mathrm{d}}^nx\;{\mathrm{e}}^{-\frac12x^TAx+J^Tx}}{\displaystyle\int{\mathrm{d}}^nx\;{\mathrm{e}}^{-\frac12x^TAx}} = {\mathrm{e}}^{\frac12J^TA^{-1}J}$$</p>

</div>

Retenez&nbsp;: **une gaussienne avec source fait apparaître l'inverse $A^{-1}$**. Quand $A$ sera un opérateur différentiel, son inverse sera sa [fonction de Green](../../../../maths/algebre/green/#matrice). Autrement dit, un propagateur.

<details class="encadre calcul">
<summary class="encadre-titre">Un exemple complet&nbsp;: revenir au fond du puits</summary>

Une particule est au fond d'un puits harmonique. Quelle est l'amplitude pour qu'elle y soit de nouveau après un temps $T$&nbsp;? En intégrant par parties, l'action est quadratique, $S=\frac m2\int q\\,(-\partial\_t^2-\omega\_0^2)\\,q\\,{\mathrm{d}} t$. Il reste une gaussienne, donc un déterminant, c'est-à-dire un produit de valeurs propres. Avec $q=0$ aux deux bouts, les modes sont $\sin(n\pi t/T)$, de valeurs propres $m\[(n\pi/T)^2-\omega\_0^2\]$.

Le produit de tous ces nombres est infini. Mais il l'est aussi pour la particule libre, dont on connaît la réponse. Divisons l'un par l'autre&nbsp;:

<p>$$\frac{G}{G_{\text{libre}}} = \prod_{n=1}^\infty\left[1-\Big(\frac{\omega_0T}{n\pi}\Big)^2\right]^{-1/2} = \sqrt{\frac{\omega_0T}{\sin\omega_0T}}$$</p>

où l'on a reconnu une formule d'Euler. D'où $|G|^2\propto1/|\sin\omega\_0T|$.

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/grapheohchem.png" alt="La probabilité de retour présente des pics à chaque demi-période"></div>
<p class="schema-cap">À chaque demi-période, tous les chemins se retrouvent au même endroit au même instant&nbsp;: ils «&nbsp;font le point&nbsp;», comme une lentille.</p>
</div>

La leçon à garder&nbsp;: les intégrales de chemin fabriquent des infinis, et on les apprivoise en ne calculant que des **rapports**.

</details>

## Les intégrales de champs

### Remplacer la trajectoire par un film

Pour passer aux champs, il suffit de changer ce que l'on appelle une histoire. Ce n'est plus la trajectoire d'un point, mais le film complet d'un champ, $\phi(x)$ en tout point de l'espace-temps. On additionne sur tous les films&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Intégrale de champs</div>

<p>$$Z[J] = \int{\mathcal{D}}\phi\;\exp\left[{\mathrm{i}}\int{\mathrm{d}}^4x\,\big({\mathcal{L}}+J\phi\big)\right]$$</p>

</div>

C'est la fonctionnelle génératrice de la [partie&nbsp;8](../tqc8/), et cette fois nous savons l'écrire directement. Remarquez bien&nbsp;: **les $\phi(x)$ sont des champs ordinaires**, des nombres, qui commutent. Toute la mécanique quantique est dans la somme.

<div class="schema">
<div class="tqc-fig" style="max-width:240px"><img src="/orgaintchemin.png" alt="Du lagrangien à l&#x27;intégrale de chemin, aux fonctions de Green, aux prédictions"></div>
</div>

### Le champ libre

Pour le champ libre, une intégration par parties donne une forme quadratique&nbsp;:

<p>$$\int{\mathcal{L}}\,{\mathrm{d}}^4x = -\frac12\int\phi\,(\partial^2+m^2)\,\phi\;{\mathrm{d}}^4x$$</p>

Une gaussienne&nbsp;! L'inverse de $\partial^2+m^2$ est ${\mathrm{i}}\Delta$, avec $\Delta$ le propagateur de Feynman. (Pour que l'intégrale converge, il faut un minuscule amortissement, $m^2\to m^2-{\mathrm{i}}\varepsilon$&nbsp;: c'est le fameux ${\mathrm{i}}\varepsilon$, qui n'était donc pas une ruse.)

<div class="bloc bloc-theo">
<div class="bloc-titre">Toute la théorie libre en une ligne</div>

<p>$$\mathcal{Z}_0[J] = \exp\left[-\frac12\iint{\mathrm{d}}^4x\,{\mathrm{d}}^4y\;J(x)\,\Delta(x-y)\,J(y)\right]$$</p>

</div>

L'exposant est l'haltère de la [partie&nbsp;8](../tqc8/)&nbsp;: deux sources reliées par un propagateur.

### Les règles de Feynman, gratuitement

Tirons sur ce fil. Pour obtenir une corrélation, on dérive par rapport à $J$. Chaque dérivée fait descendre une extrémité d'un $\Delta$, donc il faut deux dérivées pour en attraper un entier. Avec quatre dérivées, on peut les grouper en paires de trois façons. C'est **le théorème de Wick**, et il n'a fallu aucun opérateur&nbsp;: ce n'est qu'une propriété des courbes en cloche.

Et les interactions&nbsp;? Le terme $-\frac\lambda{4!}\phi^4$ se fabrique aussi avec des dérivées. Au premier ordre, quatre dérivées au même point $z$ donnent un vertex.

<details class="encadre calcul">
<summary class="encadre-titre">Les facteurs de symétrie sortent tout seuls</summary>

Notons $(\Delta J)$ la ligne reliant $z$ à une source. Quatre dérivées successives de $\mathcal{Z}\_0$ donnent

<p>$$\big[3\,\Delta(0)^2-6\,\Delta(0)(\Delta J)^2+(\Delta J)^4\big]\,\mathcal{Z}_0$$</p>

En divisant par $4!$, on lit les coefficients $\frac18$, $\frac14$, $\frac1{4!}$. Ce sont les facteurs de symétrie du «&nbsp;huit&nbsp;» du vide, de la boucle sur une ligne reliant deux sources, et du vertex relié à quatre sources. Personne n'a eu à compter.

</details>

Voilà les deux moteurs de la théorie des champs. Le premier, avec des opérateurs, montre les particules. Le second, avec des histoires, montre les symétries. Ils donnent les mêmes diagrammes.

## Le temps imaginaire

### La rotation de Wick

Comparons deux formules que tout devrait opposer. La mécanique quantique pèse les histoires avec ${\mathrm{e}}^{{\mathrm{i}} S}$. La physique statistique pèse les configurations avec ${\mathrm{e}}^{-\beta E}$. Elles se ressemblent, à un ${\mathrm{i}}$ près. Que se passe-t-il si l'on ose poser $t=-{\mathrm{i}}\tau$&nbsp;?

La vitesse devient $\dot q={\mathrm{i}}\\,{\mathrm{d}} q/{\mathrm{d}}\tau$, son carré change de signe, et

<div class="bloc bloc-theo">
<div class="bloc-titre">Rotation de Wick</div>

<p>$${\mathrm{e}}^{{\mathrm{i}} S}\;\to\;{\mathrm{e}}^{-S_E}\qquad S_E = \int{\mathrm{d}}\tau\left[\frac m2\Big(\frac{{\mathrm{d}} q}{{\mathrm{d}}\tau}\Big)^2+V(q)\right]$$</p>

</div>

Les flèches ne tournent plus, elles raccourcissent. Un chemin n'est plus une phase, c'est un **poids** positif, comme une probabilité. Et $S\_E$, avec son signe plus, est l'énergie d'une corde tendue, posée dans le paysage $V$.

La géométrie aussi se simplifie. L'intervalle $t^2-\boldsymbol{x}^2$ devient $-(\tau^2+\boldsymbol{x}^2)$. Le temps est devenu une direction comme les autres, et l'espace-temps est euclidien. Le propagateur perd ses pôles, ses ${\mathrm{i}}$ et ses soucis&nbsp;:

<p>$$\Delta_E(p) = \frac1{p^2+m^2}$$</p>

<div class="schema">
<div class="tqc-fig" style="max-width:380px"><img src="/figrotwick.png" alt="Dans le plan complexe de l&#x27;énergie, le contour tourne d&#x27;un quart de tour sans rencontrer les pôles"></div>
<p class="schema-cap">Pourquoi a-t-on le droit&nbsp;? Dans le plan complexe de $p^0$, on <a href="../../../../maths/complexes/contours/#tourner">tourne le chemin d'intégration</a> d'un quart de tour. Les deux pôles, déplacés par le ${\mathrm{i}}\varepsilon$, sont dans les deux autres quartiers&nbsp;: on ne les croise pas. Dans l'autre sens, on les heurterait.</p>
</div>

### La température est un temps enroulé

Poussons la ressemblance jusqu'au bout. L'opérateur d'évolution est ${\mathrm{e}}^{-{\mathrm{i}}\hat{H}t}$. L'opérateur de Boltzmann est ${\mathrm{e}}^{-\beta\hat{H}}$. Le second est le premier, pour un temps imaginaire $t=-{\mathrm{i}}\beta$. Et la fonction de partition est une trace, $\sum\_\alpha\langle \alpha\vert {\mathrm{e}}^{-\beta\hat{H}}\vert \alpha\rangle$&nbsp;: il faut **revenir à l'état de départ**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Temps imaginaire périodique</div>

<p>$$Z = \mathrm{Tr}\;{\mathrm{e}}^{-\beta\hat{H}} = \oint{\mathcal{D}}\phi\;{\mathrm{e}}^{-S_E},\qquad\phi(\tau+\beta) = \phi(\tau)$$</p>

</div>

Un système à la température $T$ est un système quantique dont le temps imaginaire est enroulé en cercle, de circonférence $\hbar/k\_BT$.

<div class="schema">
<div class="tqc-fig" style="max-width:480px"><img src="/figwickcyl.png" alt="À gauche une trajectoire dans le temps réel, à droite la même enroulée sur un cylindre de circonférence bêta"></div>
<p class="schema-cap">À droite, le temps imaginaire est enroulé. Plus il fait chaud, plus le cylindre est étroit.</p>
</div>

Très chaud, le cylindre est si étroit que les histoires n'ont pas la place d'onduler&nbsp;: le temps disparaît, il reste la physique statistique classique. Très froid, il se déroule en une droite infinie, et l'on retrouve le vide quantique.

<div class="dyn-fig">
<div class="fig-titre">Une particule quantique, jouée comme une corde qui tremble</div>
<div class="tq-tempsimag"></div>
<p class="dyn-cap">À gauche, une histoire en temps imaginaire&nbsp;: une corde fermée, agitée au hasard avec le poids ${\mathrm{e}}^{-S_E}$. À droite, on note où elle passe. L'histogramme construit peu à peu la probabilité quantique exacte (en rose), sans que l'on ait résolu la moindre équation. En pointillés, ce que dirait la physique classique. Essayez le double puits à basse température, et guettez la corde qui passe sous la bosse&nbsp;: c'est l'effet tunnel.</p>
</div>

C'est ainsi que l'on calcule la masse du proton. On découpe un petit cube d'espace-temps imaginaire en cellules, on y tire au hasard des milliers de configurations du champ des gluons, et l'on fait des moyennes, pendant des mois, sur les plus gros ordinateurs du monde.

<div class="encadre">
<div class="encadre-titre">Quand le temps imaginaire donne une température au vide</div>

Cette idée a une conséquence stupéfiante. Écrite avec un temps imaginaire, la géométrie vue par un observateur accéléré ressemble à un plan en coordonnées polaires, où le temps joue le rôle de l'**angle**. Pour que le plan n'ait pas de pointe en son centre, l'angle doit être périodique. Or un temps imaginaire périodique est une température&nbsp;! Un observateur qui accélère voit donc le vide **chaud**, à $T=\hbar a/2\pi ck\_B$. Le même argument, au bord d'un trou noir, donne la température de Hawking.

</div>

### Un peigne de fréquences

Une fonction périodique ne contient que des harmoniques. L'énergie imaginaire ne prend donc que des valeurs séparées, les **fréquences de Matsubara**&nbsp;:

<p>$$\omega_n = \frac{2\pi n}{\beta}$$</p>

Les règles de Feynman restent les mêmes, avec une somme à la place de l'intégrale sur l'énergie, $\int\frac{{\mathrm{d}} p^0}{2\pi}\to\frac1\beta\sum\_n$, un propagateur $1/(\omega\_n^2+\boldsymbol{p}^2+m^2)$ et un vertex $-\lambda$. Pour les fermions, les histoires changent de signe après un tour, et les fréquences sont les multiples impairs de $\pi/\beta$.

<div class="bloc bloc-ex">
<div class="bloc-titre">La température apparaît dans une boucle</div>

Les deux diagrammes à une seule interaction contiennent la même boucle&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:90px"><img src="/doubleboucle.png" alt="Diagramme en huit"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:140px"><img src="/ligneboucle.png" alt="Une ligne portant une boucle"></div>
</div>

La somme sur $n$ se fait exactement&nbsp;:

<p>$$\frac1\beta\sum_n\frac{1}{\omega_n^2+E_{\boldsymbol{p}}^2} = \frac{1}{E_{\boldsymbol{p}}}\left(\frac12+\frac{1}{{\mathrm{e}}^{\beta E_{\boldsymbol{p}}}-1}\right)$$</p>

Le $\frac12$, présent même à température nulle, est l'agitation du vide. Le second terme est la [loi de **Planck**](../../../phistat/planck/#des-paquets)&nbsp;: le nombre moyen de particules dans le mode. Il n'a pas été mis à la main, il sort de la périodicité.

Dans le premier diagramme, cette boucle corrige la pression du gaz. Dans le second, elle modifie la masse&nbsp;: une particule plongée dans un milieu chaud est plus lourde.

</div>

## Brisure de symétrie

### L'intuition du flambage

Appuyez sur une règle tenue verticalement. Elle reste droite, puis, au-delà d'une certaine force, elle plie, à gauche ou à droite. Le problème était parfaitement symétrique. La solution ne l'est pas.

<div class="schema">
<div class="tqc-fig" style="max-width:300px"><img src="/flambage.png" alt="Une règle droite sous une charge flambe à gauche ou à droite"></div>
<p class="schema-cap">Rien, dans les lois, ne dit de quel côté. Et pourtant il faut bien choisir.</p>
</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Brisure spontanée de symétrie</div>

Les lois ont une symétrie que l'état fondamental n'a pas.

</div>

La symétrie n'a pas disparu. Elle est cachée&nbsp;: appliquée à une solution, elle en donne une autre, tout aussi bonne. C'est pourquoi il y en a plusieurs.

### Landau

Lev Landau en donna une théorie d'une simplicité désarmante. Soit $M$ une grandeur qui mesure l'ordre, comme l'aimantation. Près de la transition, $M$ est petit, donc on peut développer l'énergie en puissances de $M$. La symétrie haut-bas interdit les puissances impaires. Il reste

<p>$$F = F_0+aM^2+bM^4$$</p>

Tout se joue sur le signe de $a$. S'il est positif, il y a un seul creux, au centre.

<div class="schema">
<div class="tqc-fig" style="max-width:280px"><img src="/landau1.png" alt="Énergie libre avec un seul minimum au centre"></div>
</div>

S'il devient négatif, le centre devient une bosse, et deux creux apparaissent en $M\_0=\pm\sqrt{-a/2b}$.

<div class="schema">
<div class="tqc-fig" style="max-width:280px"><img src="/landau2.png" alt="Énergie libre avec deux minima de part et d&#x27;autre du centre"></div>
</div>

En refroidissant, $a$ change de signe à la température $T\_c$. Avec $a=a\_0(T-T\_c)$, l'ordre naît comme $\sqrt{T\_c-T}$. Et tout cela sans savoir ce qu'est un aimant&nbsp;: **la symétrie a écrit la formule à notre place**.

### Goldstone

Passons à une symétrie **continue**. Deux champs $\phi\_1,\phi\_2$, et un potentiel qui ne dépend que de la distance au centre&nbsp;:

<p>$$U = -\frac{\mu^2}2\big(\phi_1^2+\phi_2^2\big)+\frac{\lambda}{4!}\big(\phi_1^2+\phi_2^2\big)^2$$</p>

Le terme de masse a le mauvais signe. Le centre est un sommet, et le creux est un **cercle** entier de vides, de rayon $\sqrt{6\mu^2/\lambda}$.

<div class="schema">
<div class="tqc-fig" style="max-width:520px"><img src="/symbris.png" alt="Potentiel en forme de fond de bouteille, et vue de dessus avec le cercle des minima"></div>
<p class="schema-cap">Le «&nbsp;chapeau mexicain&nbsp;», ou, en version française, le cul de bouteille.</p>
</div>

Le système choisit un point du cercle. Quelles sont ses vibrations autour de ce point&nbsp;? Une masse est une raideur, donc une **courbure** du potentiel. Regardez dans les deux directions.

<div class="schema">
<div class="tqc-fig" style="max-width:300px"><img src="/perturbgold.png" alt="Autour du vide choisi, une direction radiale et une direction le long du cercle"></div>
</div>

- Vers l'extérieur, il faut escalader la paroi. La courbure est $2\mu^2$&nbsp;: une particule de masse $\sqrt2\\,\mu$.
- Le long du cercle, le fond est plat. Aucune courbure&nbsp;: une particule de **masse nulle**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Goldstone</div>

Chaque direction de symétrie continue brisée par le vide donne une particule sans masse.

</div>

<div class="dyn-fig">
<div class="fig-titre">Refroidir, choisir, vibrer</div>
<div class="tq-chapeau"></div>
<p class="dyn-cap">La bille est l'état du champ. À haute température, elle repose au centre. Refroidissez&nbsp;: le centre devient une bosse, et elle tombe d'un côté que rien ne permettait de prévoir. Poussez-la ensuite vers la paroi, elle oscille&nbsp;: c'est la particule massive. Poussez-la le long du creux, elle glisse sans rappel&nbsp;: c'est le mode de Goldstone. Faites glisser l'image pour tourner autour.</p>
</div>

La nature en est remplie. Un cristal brise la symétrie par translation&nbsp;: ses modes de Goldstone sont le **son**. Un aimant brise la symétrie par rotation&nbsp;: ce sont les **ondes de spin**. À chaque fois que l'on trouve une excitation qui ne coûte presque rien, il faut chercher la symétrie brisée derrière.

<details class="encadre calcul">
<summary class="encadre-titre">Où passe la symétrie&nbsp;? Deux façons de se manifester</summary>

Soit $\hat{Q}$ le générateur de la symétrie, $\[\hat{Q},\hat{H}\]=0$, qui transforme une particule $A$ en une particule $B$.

Si le vide est symétrique, $\hat{Q}\vert 0\rangle=0$, alors $\vert B\rangle=\hat{Q}\vert A\rangle$ a la même énergie que $\vert A\rangle$. La symétrie se voit dans le catalogue des particules, sous forme de jumeaux de même masse (le proton et le neutron, presque).

Si le vide n'est pas symétrique, $\hat{Q}\vert 0\rangle\neq0$, le raisonnement s'effondre et les jumeaux n'existent plus. Mais $\hat{Q}\vert 0\rangle$ est un autre vide, de même énergie. Passer lentement de l'un à l'autre, d'un bout à l'autre de l'espace, ne coûte presque rien&nbsp;: c'est le mode de Goldstone.

Une symétrie ne disparaît donc jamais. Elle organise les particules, ou bien elle hante le vide.

</details>

### Quand la symétrie est locale&nbsp;: le photon mange le Goldstone

Dans les années 1960, ce théorème était une catastrophe. On cherchait à briser des symétries pour expliquer les interactions faibles, et il annonçait des particules sans masse que personne n'avait jamais vues.

La solution est venue d'une question&nbsp;: et si la symétrie est **locale**&nbsp;? Prenons un champ chargé $\psi=\rho\\,{\mathrm{e}}^{{\mathrm{i}}\theta}$ couplé à un photon, avec le même chapeau. Le long du creux, c'est la phase $\theta$ qui varie. Or, à la [partie&nbsp;5](../tqc5/), nous avons appris qu'une phase locale n'est pas observable&nbsp;: on peut la redéfinir en chaque point, à condition de modifier le potentiel $A\_\mu$. Les deux ne se présentent qu'ensemble, dans la combinaison

<p>$$C_\mu = A_\mu+\frac1q\,\partial_\mu\theta$$</p>

Le mode de Goldstone n'est donc pas une particule. C'est un morceau du photon.

<details class="encadre calcul">
<summary class="encadre-titre">Le lagrangien, avant et après</summary>

En posant $\psi=\rho\\,{\mathrm{e}}^{{\mathrm{i}}\theta}$ dans le lagrangien de l'électrodynamique scalaire avec un potentiel $-\mu^2\rho^2+\lambda\rho^4$&nbsp;:

<p>$${\mathcal{L}} = (\partial_\mu\rho)^2+q^2\rho^2\,C_\mu C^\mu+\mu^2\rho^2-\lambda\rho^4-\tfrac14F_{\mu\nu}F^{\mu\nu}$$</p>

La phase $\theta$ a disparu. Dans le vide, $\rho\_0=\sqrt{\mu^2/2\lambda}$, et le deuxième terme devient $q^2\rho\_0^2\\,C\_\mu C^\mu$&nbsp;: c'est un terme de **masse** pour $C\_\mu$. Avec $\rho=\rho\_0+\chi/\sqrt2$,

<p>$${\mathcal{L}} = \tfrac12(\partial_\mu\chi)^2-\mu^2\chi^2-\tfrac14F_{\mu\nu}F^{\mu\nu}+\tfrac12M^2\,C_\mu C^\mu+\dots$$</p>

avec $M=q\\,\mu/\sqrt\lambda$.

</details>

<div class="bloc bloc-theo">
<div class="bloc-titre">Mécanisme de Higgs</div>

Quand une symétrie locale est brisée, le mode de Goldstone disparaît, et le champ de jauge devient **massif**.

</div>

Faisons les comptes. Avant&nbsp;: deux champs scalaires, et un photon sans masse avec deux polarisations, soit quatre. Après&nbsp;: un scalaire massif, et un vecteur massif avec trois polarisations, soit quatre. Le compte est bon&nbsp;: le Goldstone est devenu la troisième polarisation, celle qui manquait au photon pour avoir une masse. Comme disait Sidney Coleman, **le photon a mangé le boson de Goldstone, et il a grossi**.

Cela se produit dans tout supraconducteur&nbsp;: le photon y devient massif, donc de courte portée, et le champ magnétique est expulsé. L'aimant qui lévite au-dessus d'une céramique refroidie est une démonstration du mécanisme de Higgs. À la [partie&nbsp;20](../tqc17/), le même mécanisme donnera leur masse au $W$ et au $Z$. Le scalaire qui reste, $\chi$, est le boson de Higgs, trouvé au CERN en juillet 2012, quarante-huit ans après sa prédiction.

### L'ordre en basse dimension

Un mode de Goldstone ne coûte presque rien, donc la chaleur en excite beaucoup. Peut-il y en avoir assez pour détruire l'ordre dont il est issu&nbsp;? L'agitation totale est, en dimension $d$ d'espace,

<p>$$\int\frac{{\mathrm{d}}^dp}{\boldsymbol{p}^2}\;\sim\;\int_0{\mathrm{d}} p\;p^{\,d-3}$$</p>

En dimension 3, aucun problème. Pour $d\leq2$, l'intégrale diverge vers les petites impulsions&nbsp;: les ondes de très grande longueur suffisent à brouiller toute direction commune.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Mermin, Wagner, Coleman et Hohenberg</div>

À une ou deux dimensions, l'agitation thermique empêche toute brisure d'une symétrie continue.

</div>

L'ordre en trois dimensions est solide parce que chacun a assez de voisins pour rester d'accord. (La [partie&nbsp;10](../tqc10/) montrera pourtant que la dimension 2 a un tour dans son sac.)

## Les états cohérents

### L'état le plus classique possible

Un état $\vert n\rangle$ contient exactement $n$ quanta. Il est aussi loin que possible d'un pendule&nbsp;: rien n'y oscille. $\langle\hat{x}\rangle$ y est nul à tout instant. Quel état quantique ressemble alors à un pendule, ou à une onde radio&nbsp;?

Il doit pouvoir perdre un quantum sans que cela se remarque. Demandons donc un état que l'annihilation laisse inchangé.

<div class="bloc bloc-def">
<div class="bloc-titre">État cohérent</div>

<p>$${\hat{a}}\,\vert \alpha\rangle = \alpha\,\vert \alpha\rangle,\qquad\alpha\in\mathbb{C}$$</p>

<p>$$\vert \alpha\rangle = {\mathrm{e}}^{-|\alpha|^2/2}\sum_{n=0}^\infty\frac{\alpha^n}{\sqrt{n!}}\,\vert n\rangle$$</p>

</div>

(On le vérifie terme à terme&nbsp;: ${\hat{a}}\vert n\rangle=\sqrt n\vert n-1\rangle$ décale la somme d'un cran, et laisse un facteur $\alpha$.)

Trois propriétés le caractérisent.

- **Il ne sait pas combien il contient de quanta.** Les nombres suivent la loi de Poisson, de moyenne $|\alpha|^2$ et d'écart-type $|\alpha|$. L'incertitude relative $1/|\alpha|$ devient négligeable quand il y en a beaucoup.
- **Il est aussi précis que possible.** Sa fonction d'onde est la gaussienne du vide, simplement déplacée&nbsp;: $\Delta x\\,\Delta p=\hbar/2$.
- **Il oscille sans se déformer.** $\alpha$ tourne dans le plan complexe, $\alpha(t)=\alpha\\,{\mathrm{e}}^{-{\mathrm{i}}\omega t}$, comme un pendule dans le plan position-impulsion.

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/etatcoherent.png" alt="Une petite tache tournant en cercle dans le plan position-impulsion"></div>
</div>

<div class="dyn-fig">
<div class="fig-titre">Un pendule quantique</div>
<div class="tq-coherent"></div>
<p class="dyn-cap">En haut, la probabilité de présence dans un puits harmonique. L'état cohérent se balance comme un pendule, sans se déformer. L'état de nombre fixé, avec la même énergie moyenne, ne bouge pas du tout. En bas, le nombre de quanta&nbsp;: une cloche dans un cas, une certitude dans l'autre.</p>
</div>

### Nombre et phase

Un état cohérent a une phase bien définie et un nombre flou. Un état $\vert n\rangle$ a un nombre exact et aucune phase. C'est une relation d'incertitude&nbsp;:

<p>$$\Delta n\;\Delta\theta\;\gtrsim\;1$$</p>

(À prendre comme un guide&nbsp;: l'opérateur de phase est délicat à définir.) Un **laser** est un état cohérent de la lumière&nbsp;: la phase y est si nette que ses ondes interfèrent sur des kilomètres, et le nombre de photons, incertain. Un **superfluide** est un état cohérent d'atomes, dont la phase est devenue une grandeur visible à l'œil nu. Choisir cette phase, c'est briser la symétrie $U(1)$&nbsp;: tout se rejoint.

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi une antenne émet un état cohérent</summary>

Une force classique $f(t)$ agit sur un oscillateur au repos&nbsp;: $\hat{H}\_I=-f(t)\\,\hat{x}(t)$. Au premier ordre, l'état contient un quantum avec l'amplitude

<p>$$\alpha = \frac{{\mathrm{i}}}{\sqrt{2m\omega}}\int{\mathrm{d}} t\;f(t)\,{\mathrm{e}}^{{\mathrm{i}}\omega t}$$</p>

Seule la composante de la force à la fréquence propre compte&nbsp;: c'est la résonance. À l'ordre $n$, on émet $n$ quanta indépendants, avec l'amplitude $\alpha^n/\sqrt{n!}$, que multiplie un facteur commun. C'est exactement $\vert \alpha\rangle$. Tout ce qui est émis par une source classique, antenne ou corde vocale, est cohérent.

</details>

## Les nombres de Grassmann

### De nouveaux nombres, et pourquoi il en faut

L'intégrale de chemin additionne des champs ordinaires, des nombres. Mais pour les fermions, échanger deux particules change le signe. Aucun nombre ordinaire ne vérifie $\eta\zeta=-\zeta\eta$. Tant pis&nbsp;: inventons-en.

<div class="bloc bloc-def">
<div class="bloc-titre">Nombres de Grassmann</div>

<p>$$\eta\,\zeta = -\zeta\,\eta\qquad\Longrightarrow\qquad\eta^2 = 0$$</p>

</div>

$\eta^2=0$&nbsp;: on ne peut pas utiliser deux fois le même. C'est le principe de Pauli, devenu arithmétique.

Ces nombres rendent le calcul étonnamment facile. Un développement en puissances s'arrête tout de suite&nbsp;: la fonction la plus générale est $f(\eta)=a+b\\,\eta$.

### Intégrer sans aire sous la courbe

Que veut dire «&nbsp;intégrer&nbsp;» sur un tel nombre&nbsp;? Il n'y a pas de courbe, donc pas d'aire. Demandons-nous de quelle propriété nous nous servons vraiment. Nous n'avons fait que compléter des carrés, et pour cela une seule chose est nécessaire&nbsp;: que **décaler la variable ne change pas l'intégrale**. Exigeons donc

<p>$$\int{\mathrm{d}}\eta\;f(\eta+\zeta) = \int{\mathrm{d}}\eta\;f(\eta)$$</p>

Or $f(\eta+\zeta)=f(\eta)+b\\,\zeta$. L'intégrale d'une constante doit donc être nulle, et tout est fixé&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Intégrale de Berezin</div>

<p>$$\int{\mathrm{d}}\eta\;1 = 0\qquad\int{\mathrm{d}}\eta\;\eta = 1$$</p>

</div>

Intégrer ou dériver, c'est la même opération&nbsp;!

### Le déterminant change d'étage

Faisons notre gaussienne. L'exponentielle s'arrête au premier terme&nbsp;:

<p>$$\int{\mathrm{d}}\eta\,{\mathrm{d}}\bar\eta\;{\mathrm{e}}^{\bar\eta a\eta} = \int{\mathrm{d}}\eta\,{\mathrm{d}}\bar\eta\;\big(1+\bar\eta a\eta\big) = a$$</p>

Une gaussienne ordinaire, à deux variables, donnerait quelque chose en $1/a$. Avec $N$ variables&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Gaussiennes</div>

<p>$$\text{bosons}:\;\frac{1}{\det A}\qquad\text{fermions}:\;\det A$$</p>

</div>

Ce passage du dénominateur au numérateur est lourd de conséquences. Le logarithme change de signe, donc **chaque boucle de fermions dans un diagramme porte un signe moins**. Les fluctuations du vide des fermions et celles des bosons ont des énergies opposées. (Si chaque boson avait un partenaire fermion de même masse, elles s'annuleraient exactement. C'est l'idée de la supersymétrie, toujours en attente de confirmation.)

<details class="encadre calcul">
<summary class="encadre-titre">Le propagateur d'un fermion</summary>

Le carré se complète comme avant, avec deux sources $\eta$ et $\bar\eta$&nbsp;:

<p>$$\bar\psi K\psi+\bar\eta\psi+\bar\psi\eta = (\bar\psi+\bar\eta K^{-1})\,K\,(\psi+K^{-1}\eta)-\bar\eta K^{-1}\eta$$</p>

D'où, pour tout lagrangien de la forme $\bar\psi\hat{K}\psi$&nbsp;:

<p>$$\mathcal{Z}[\bar\eta,\eta] = \exp\left[-{\mathrm{i}}\iint\bar\eta(x)\,K^{-1}(x,y)\,\eta(y)\right]$$</p>

Le propagateur est ${\mathrm{i}} K^{-1}$. Pour connaître celui de l'électron, il suffira d'inverser l'équation de Dirac.

</details>

<details class="encadre calcul">
<summary class="encadre-titre">L'état cohérent d'un fermion</summary>

On cherche ${\hat{c}}\vert \eta\rangle=\eta\vert \eta\rangle$. La série s'arrête&nbsp;: $\vert \eta\rangle={\mathrm{e}}^{-\eta{\hat{c}^\dagger}}\vert 0\rangle=\vert 0\rangle-\eta\vert 1\rangle$. En posant $\langle \bar\eta\vert =\langle 0\vert +\bar\eta\langle 1\vert $, on trouve $\langle\bar\zeta|\eta\rangle={\mathrm{e}}^{\bar\zeta\eta}$. Attention, $\bar\eta$ n'est pas le conjugué de $\eta$&nbsp;: c'est une variable indépendante.

Avec ces états, on construit l'intégrale de chemin des fermions comme celle des bosons. La trace apporte un signe moins, d'où les conditions **antipériodiques** en temps imaginaire, $\psi(\tau+\beta)=-\psi(\tau)$.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">Le professeur de lycée et ses hiéroglyphes</div>

Hermann Grassmann enseignait au lycée de Stettin. En 1844, il publie un livre qui contient l'algèbre linéaire, les espaces à $n$ dimensions et ses nombres qui anticommutent. Personne ne le lit. Möbius avoue n'avoir pas pu dépasser les premières pages. L'éditeur met presque tout le tirage au pilon. Grassmann se tourne alors vers le sanskrit, et rédige un dictionnaire du Rig-Véda qui fait encore autorité. Un siècle plus tard, les physiciens découvrirent que la matière obéit à son arithmétique.

</div>

## À retenir

1. L'amplitude est la somme, sur toutes les histoires, de ${\mathrm{e}}^{{\mathrm{i}} S/\hbar}$. Le chemin classique est celui dont les voisins sont d'accord.
2. Une gaussienne avec source donne l'inverse de l'opérateur&nbsp;: le propagateur. Wick et les diagrammes en découlent.
3. Avec un temps imaginaire, les phases deviennent des poids. La température est un temps imaginaire enroulé en cercle.
4. Un vide peut avoir moins de symétrie que les lois. Une symétrie continue brisée laisse une particule sans masse.
5. Si la symétrie est locale, cette particule est absorbée par le champ de jauge, qui devient massif.
6. Un état cohérent se comporte comme une onde classique&nbsp;: phase nette, nombre flou.
7. Les fermions exigent des nombres qui anticommutent, d'où un signe moins par boucle.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Tous les chemins ont une flèche de même longueur. Le chemin classique ne pèse pas plus lourd, il est seulement mieux entouré.
- En temps imaginaire, le lagrangien est $T+V$, pas $T-V$.
- Les masses se lisent sur la courbure du potentiel **au minimum choisi**. Une masse au carré négative signale que l'on est assis sur une bosse.
- «&nbsp;Spontanée&nbsp;» ne veut pas dire que les lois ont perdu leur symétrie. Seul l'état l'a perdue.
- Goldstone suppose une symétrie continue et globale. Discrète, il n'y a pas de mode&nbsp;; locale, il est mangé.
- L'intégrale de Berezin est une définition algébrique. Il n'y a rien à dessiner.

</div>

**Et maintenant&nbsp;?** Quand un champ peut choisir entre plusieurs vides, il peut arriver qu'il ne fasse pas le même choix partout. À la frontière, il se forme une cicatrice, qu'aucune déformation ne peut effacer. La [partie&nbsp;10](../tqc10/) est consacrée à ces nœuds dans les champs.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc8/">‹ Partie 8</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc10/">Partie 10 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc9.js"></script>
<script type="module" src="/js/tqc/tqc9-3d.js"></script>

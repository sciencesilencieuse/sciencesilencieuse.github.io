+++
title = "Le facteur de Boltzmann"
date = 2021-03-07T14:20:50+01:00
weight = 2
csscommun = ["maths.css", "dyn.css", "tqc.css", "relatge.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a href="../phistat/">‹ Température et pression</a>
<a class="tqc-som" href="../">Thermo et φ stat</a>
<a class="tqc-suiv" href="../planck/">La loi de Planck ›</a>
</nav>

# Le facteur de Boltzmann

Pourquoi l'eau d'une flaque s'évapore-t-elle sans jamais bouillir&nbsp;? Pourquoi le lait se garde-t-il au frais&nbsp;? Pourquoi la Lune n'a-t-elle pas d'air, et le diamant presque pas de chaleur&nbsp;? Quatre questions sans rapport, et une seule réponse, qui tient en quelques signes&nbsp;: $\mathrm e^{-E/k\_BT}$.

Elle raconte un marchandage entre deux tendances. L'énergie tire vers le bas. L'agitation éparpille. **Qui gagne, et de combien&nbsp;?**

{{< youtube-plus id="vyPktcRPX7A" ratio="16x9" width="800" shadow="true" rounded="true" >}}

## Pourquoi l'air ne tombe-t-il pas&nbsp;?

Les molécules de l'air pèsent quelque chose. Si rien ne les agitait, elles seraient par terre. Mais [la température](../phistat/) les secoue sans relâche. Celles du bas sont relancées vers le haut, montent, ralentissent et retombent.

<div class="dyn-fig">
<div class="fig-titre">Une atmosphère debout</div>
<div class="bz-atmosphere"></div>
<p class="dyn-cap">Changez de gaz et de température, puis coupez l'agitation. À droite, le nombre de molécules à chaque étage, et l'exponentielle en rose.</p>
</div>

Il n'y a pas de plafond. L'air se raréfie, toujours de la même façon&nbsp;: montez d'une certaine hauteur, il en reste la moitié. Montez encore d'autant, il reste la moitié de la moitié. Une quantité qui perd la même **proportion** à chaque étage décrit une exponentielle.

Chauffez, et l'atmosphère se dresse. Prenez un gaz plus lourd, et elle se tasse. Tout se joue dans le rapport de deux énergies&nbsp;: celle qu'il faut payer pour monter, $mgz$, et celle que l'agitation distribue, $k\_BT$.

<div class="encadre anecdote">
<div class="encadre-titre">L'atmosphère de Jean Perrin tenait dans une goutte</div>

Pour voir une atmosphère s'étager, il faut un microscope et un gaz aux molécules géantes. En 1908, Jean Perrin en fabrique une avec de la gomme-gutte, une résine jaune d'aquarelliste. Il en tire des grains tous pareils, larges de moins d'un demi-micron, et les laisse flotter dans une goutte d'eau. Puis il les compte, 13&nbsp;000 fois, à quatre hauteurs. Il trouve 100, 47, 23 et 12. L'exponentielle prévoyait 100, 48, 23 et 11.

Dans l'air, il faut monter de six kilomètres pour perdre la moitié des molécules. Dans sa goutte, trente **microns** suffisent. Du rapport des deux hauteurs, Perrin tire le poids d'une molécule. Il a pesé l'invisible avec une boîte de peinture. Ce travail lui vaudra le prix Nobel en 1926.

</div>

<div class="encadre pieges">
<div class="encadre-titre">En haut, les molécules ne sont pas plus lentes</div>

Chaque molécule qui monte ralentit. On s'attend donc à trouver plus froid là-haut. Eh bien non&nbsp;: à l'équilibre, la température est la même partout. Les lentes n'arrivent jamais en haut. Seules les rapides font le voyage, et elles arrivent ralenties, avec exactement le même éventail de vitesses qu'en bas.

S'il fait pourtant froid en montagne, c'est que l'atmosphère réelle n'est pas à l'équilibre. Le sol la chauffe par en dessous, l'air monte, se détend et se refroidit.

</div>

## Le bras de fer dans une tranche

D'où sort l'exponentielle&nbsp;? Oublions la pesanteur, et prenons n'importe quelle force $F$, qui pousse toutes les particules vers la droite. Découpons une fine tranche de gaz.

<div class="dyn-fig">
<div class="fig-titre">Retenir une tranche de gaz</div>
<div class="bz-tranche"></div>
<p class="dyn-cap">La force pousse la tranche vers la droite. Seule une pression plus forte de ce côté peut la retenir.</p>
</div>

La tranche ne bouge pas, et pourtant on la pousse. C'est donc que le gaz de droite appuie plus fort que celui de gauche. Or, à température égale, appuyer plus fort, c'est être **plus nombreux**. Les particules s'accumulent là où la force les mène, jusqu'à ce que leur pression lui tienne tête.

Et la tranche suivante&nbsp;? Elle contient plus de particules, donc la force totale y est plus grande, donc il faut un surcroît plus grand encore. Ce qui s'ajoute est proportionnel à ce qui est déjà là. C'est la signature de l'exponentielle.

<details class="encadre calcul">
<summary class="encadre-titre">Les calculs de la vidéo</summary>

Soit $n$ le nombre de particules par unité de volume. Dans une tranche de surface $S$ et d'épaisseur $\mathrm dx$, il y en a $n\\,S\\,\mathrm dx$, et la pression doit compenser la force totale&nbsp;:

<p>$$S\,\mathrm dP=F\,n\,S\,\mathrm dx$$</p>

Une force qui dérive d'une énergie potentielle vérifie $F\\,\mathrm dx=-\mathrm dE\_p$. D'autre part, $P=nk\_BT$, donc $\mathrm dP=k\_BT\\,\mathrm dn$. Il vient

<p>$$\frac{\mathrm dn}{n}=-\frac{\mathrm dE_p}{k_BT}$$</p>

La surface, la force et la nature des particules ont disparu. On intègre&nbsp;:

<p>$$n(x)=n_0\,\mathrm e^{-E_p(x)/k_BT}$$</p>

</details>

<div class="bloc bloc-theo">
<div class="bloc-titre">Facteur de Boltzmann</div>

À la température $T$, un état d'énergie $E$ est occupé en proportion de

<p>$$\mathrm e^{-E/k_BT}$$</p>

Entre deux états séparés par $\Delta E$, le rapport des populations vaut donc $\mathrm e^{-\Delta E/k\_BT}$.

</div>

## La monnaie de l'agitation

Le nombre important n'est ni l'énergie ni la température, mais leur **rapport**. Voyez $k\_BT$ comme une monnaie, l'argent de poche que l'agitation distribue. À température ambiante, il vaut un quarantième d'électronvolt. Une marche coûte-t-elle moins&nbsp;? Tout le monde la monte. Plus&nbsp;? Elle devient un luxe, et le luxe se raréfie à une vitesse folle.

<div class="tableau-large">
<table class="tab-recap">
<tr><th>À 20 °C, pour…</th><th>Prix en <i>k<sub>B</sub>T</i></th><th>Facteur de Boltzmann</th></tr>
<tr><td class="g">faire tourner une molécule d'azote</td><td>0,02</td><td>0,98</td></tr>
<tr><td class="g">la monter d'un kilomètre</td><td>0,11</td><td>0,89</td></tr>
<tr><td class="g">rompre une liaison hydrogène</td><td>8</td><td>4 × 10<sup>−4</sup></td></tr>
<tr><td class="g">faire vibrer une molécule d'azote</td><td>11,5</td><td>10<sup>−5</sup></td></tr>
<tr><td class="g">émettre un grain de lumière verte</td><td>91</td><td>3 × 10<sup>−40</sup></td></tr>
<tr><td class="g">casser une liaison carbone-carbone</td><td>142</td><td>10<sup>−62</sup></td></tr>
</table>
</div>

Lisez ce tableau de haut en bas. L'air tourne librement et ne tombe pas. Les liaisons hydrogène cèdent et se reforment sans cesse&nbsp;: l'eau coule, l'ADN peut s'ouvrir. Les objets de la pièce ne brillent pas dans le noir. Et le squelette de vos molécules tient bon. **Notre monde tiède est bâti sur ces écarts.**

## Pourquoi une exponentielle&nbsp;?

L'argument de la tranche est commode, mais la raison est plus profonde, et vaut pour toutes les énergies. Regardons les chocs.

Deux atomes se heurtent. Ils avaient les énergies $E\_1$ et $E\_2$, ils repartent avec $E'\_1$ et $E'\_2$. La somme n'a pas changé. À l'équilibre, ce choc doit être aussi fréquent que le choc inverse, sinon les populations bougeraient. Or la fréquence d'un choc est proportionnelle au **produit** des populations.

Il faut donc une fonction dont le produit ne change pas quand la somme ne change pas. En échelle logarithmique, un produit devient une somme, et la question devient un dessin&nbsp;: quelle courbe garde le même milieu, quel que soit l'écart&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Seule la droite est en paix</div>
<div class="bz-droite"></div>
<p class="dyn-cap">En bleu les énergies avant le choc, en rose après. Comparez les deux milieux, puis laissez faire les chocs.</p>
</div>

Une courbe bombée a trop d'allers, une courbe creuse trop de retours. Chaque choc corrige un peu le défaut, et la courbe se tend comme une corde. À la fin, elle est **droite**. Une droite en échelle logarithmique, c'est une exponentielle.

La pente n'a plus qu'à dire une chose&nbsp;: combien d'énergie il y a à partager. Elle vaut $-\frac1{k\_BT}$. Chauffer, c'est coucher la droite.

<details class="encadre calcul">
<summary class="encadre-titre">D'où vient la pente&nbsp;?</summary>

L'équilibre des chocs demande $f(E\_1)\\,f(E\_2)=f(E\_1+\Delta E)\\,f(E\_2-\Delta E)$ pour tous les choix. En dérivant par rapport à $\Delta E$, puis en posant $\Delta E=0$, on obtient

<p>$$\frac{f'(E_1)}{f(E_1)}=\frac{f'(E_2)}{f(E_2)}$$</p>

Le membre de gauche ne dépend que de $E\_1$, celui de droite que de $E\_2$. Tous deux valent donc une même constante, que l'on note $-\beta$, et $f(E)=C\\,\mathrm e^{-\beta E}$.

Reste à relier $\beta$ à la température. Prenons un seul degré de liberté, $E=\frac12mv^2$. L'énergie moyenne vaut

<p>$$\langle E\rangle=\frac{\int\frac12mv^2\,\mathrm e^{-\beta mv^2/2}\,\mathrm dv}{\int\mathrm e^{-\beta mv^2/2}\,\mathrm dv}=\frac1{2\beta}$$</p>

Or, [par définition](../phistat/#ce-que-mesure-un-thermomètre), elle vaut $\frac12k\_BT$. Donc $\beta=\frac1{k\_BT}$.

</details>

Une troisième route mène au même endroit, et c'est la plus belle&nbsp;: [compter les façons de répartir l'énergie](../entropie/#lexponentielle-sort-du-chapeau). Avoir beaucoup d'énergie est rare parce qu'il faut la prendre aux autres. Et Jaynes y arrive sans aucun gaz, en cherchant [la répartition la plus honnête](../../../maths/stat/bayes/jaynes/#quand-on-ne-sait-presque-rien) quand on ne connaît qu'une moyenne.

## Le nuage des vitesses

Appliquons la règle à la vitesse des molécules. L'énergie vaut $\frac12mv^2$. Le facteur de Boltzmann est maximal pour $v=0$. L'état le plus probable serait donc l'immobilité&nbsp;? Et pourtant, presque aucune molécule n'est immobile.

Représentons chaque molécule par un point, placé au bout de son vecteur vitesse.

<div class="dyn-fig">
<div class="fig-titre">Chaque point est une vitesse</div>
<div class="bz-vitesses"></div>
<p class="dyn-cap">Trois mille molécules d'azote. Gonflez la coquille&nbsp;: au centre le nuage est dense mais la coquille minuscule, au loin elle est vaste mais le nuage est vide.</p>
</div>

Le nuage est bien le plus dense au centre. Mais il n'y a qu'**une** façon d'être immobile, et beaucoup de façons d'aller à 400&nbsp;m/s&nbsp;: toutes les directions. Ces façons tapissent une sphère, dont la surface grandit comme $v^2$. Le nombre de molécules est le produit des deux.

<div class="bloc bloc-theo">
<div class="bloc-titre">Loi des vitesses de Maxwell</div>

<p>$$f(v)\propto\underbrace{v^2}_{\text{combien d'états}}\times\underbrace{\mathrm e^{-mv^2/2k_BT}}_{\text{à quel prix}}$$</p>

</div>

C'est un réflexe à garder. Le facteur de Boltzmann donne la probabilité d'**un** état. Pour celle d'une énergie, il faut encore compter les états qui la possèdent. La page sur la [loi de Planck](../planck/) ne fait rien d'autre.

<div class="encadre anecdote">
<div class="encadre-titre">Des tours de poitrine aux molécules</div>

En 1857, Maxwell lit un long compte rendu de John Herschel sur les travaux du statisticien belge Adolphe Quetelet. On y voit des mesures humaines, comme le tour de poitrine de milliers de soldats écossais, se ranger sous une même courbe en cloche. En 1860, il donne aux molécules la même cloche, avec un argument très proche de celui d'Herschel. Une statistique de tailleurs devient une loi de la physique.

Sa théorie annonce une absurdité&nbsp;: la viscosité d'un gaz ne dépendrait pas de sa pression. Un pendule serait autant freiné dans un air raréfié que dans un air dense. Maxwell veut en avoir le cœur net. Dans sa maison de Londres, il mesure, avec l'aide de sa femme Katherine, qui entretient le feu pour régler la température. L'absurdité était vraie.

</div>

### Qui garde son air&nbsp;?

La courbe de Maxwell ne s'annule jamais. Il y a toujours, très loin dans la queue, quelques molécules assez rapides pour quitter la planète. La place laissée est aussitôt reprise par d'autres, et la fuite continue. Goutte à goutte, sur des milliards d'années.

On retient souvent une règle simple&nbsp;: un astre garde un gaz si sa vitesse de libération dépasse six fois la vitesse typique des molécules. En dessous, le gaz est perdu.

<div class="dyn-fig">
<div class="fig-titre">Les fuyards</div>
<div class="bz-evasion"></div>
<p class="dyn-cap">La température est celle de la haute atmosphère, d'où l'on s'échappe. Sous la droite, l'astre ne retient pas le gaz choisi.</p>
</div>

La Terre perd son hydrogène et son hélium, et garde l'azote. L'hélium des ballons, sorti du sol où la radioactivité le fabrique, est un gaz que nous ne reverrons pas. Jupiter garde tout. La Lune garderait peut-être le xénon.

<div class="encadre pieges">
<div class="encadre-titre">Une règle n'est pas une histoire</div>

Cette fuite thermique n'est qu'une façon de perdre son air. Mars a surtout souffert du vent solaire, qui arrache les atomes un à un, faute de champ magnétique global pour l'écarter. Et la vapeur d'eau peut être brisée par les ultraviolets&nbsp;: l'hydrogène s'en va, l'oxygène reste. Vénus aurait perdu son eau ainsi.

</div>

## Des marches trop hautes

Nous avions laissé [deux énigmes](../phistat/#combien-de-réservoirs). Les molécules de l'air devraient vibrer, et elles ne vibrent pas. Le diamant devrait avoir six réservoirs par atome, et il en montre un et demi.

Supposons un instant que l'énergie ne varie pas en pente douce, mais **par marches**. Avancer, tourner et vibrer auraient chacun leur escalier. Une molécule reçoit de la monnaie, $k\_BT$ en gros. Si les marches sont minuscules, elle ne remarque même pas l'escalier. Si la première marche vaut dix fois sa monnaie, elle reste en bas.

<div class="dyn-fig">
<div class="fig-titre">Trois escaliers pour une molécule</div>
<div class="bz-echelons"></div>
<p class="dyn-cap">L'unité de hauteur est la monnaie du moment, k<sub>B</sub>T. Chauffez&nbsp;: les escaliers se tassent, et un mouvement gelé se réveille.</p>
</div>

Le réservoir existe bien, mais **son entrée est trop haute**. Il est gelé. À température ambiante, une molécule d'azote sur cent mille seulement vibre&nbsp;: d'où les cinq réservoirs de l'air, au lieu de sept. Refroidissez l'hydrogène, et même la rotation se fige. Vers 60&nbsp;K, il se comporte comme un gaz d'atomes seuls.

Le diamant, c'est la même histoire. Ses atomes sont légers et leurs liaisons très raides, donc ils vibrent vite. Et il se trouve que, plus une vibration est rapide, plus ses marches sont hautes. Einstein le comprend en 1907, et [met les solides en boîte d'oscillateurs](../../tqc/gifted_amateur/tqc1/#n-oscillateurs-couplés).

<div class="encadre anecdote">
<div class="encadre-titre">Un nuage dans le ciel de la physique</div>

Maxwell avait vu le problème. En 1875, devant les chimistes de Londres, il parle de la «&nbsp;plus grande difficulté que la théorie moléculaire ait encore rencontrée&nbsp;». Il ne cherche pas à la cacher.

Le 27 avril 1900, Lord Kelvin décrit deux nuages sur la physique du 19<sup>e</sup> siècle. On raconte souvent que le second était le rayonnement des corps chauds. C'est une légende&nbsp;: Kelvin parle du partage de l'énergie et de la chaleur des gaz, c'est-à-dire de notre énigme. Il propose d'abandonner l'équipartition. Il suffisait d'abandonner la pente douce.

</div>

Pourquoi des marches, et pourquoi proportionnelles à la fréquence&nbsp;? L'idée n'est pas venue des molécules. Elle est venue d'un four, et c'est l'objet de [la page suivante](../planck/).

## Il est partout

Une fois que l'on a vu ce facteur, on le retrouve à tous les coins de la science. Partout, la même question&nbsp;: quelle marche, quelle monnaie&nbsp;?

- **En cuisine et au réfrigérateur.** Une réaction chimique doit franchir un col d'énergie. Pour un col de 0,5&nbsp;eV, passer de 20 à 30&nbsp;°C multiplie le nombre de candidats par 1,9. L'agitation moyenne n'a augmenté que de 3&nbsp;%, mais ce sont les molécules rares, tout au bout de la queue, qui font la réaction. C'est la loi d'Arrhenius, et la raison pour laquelle le froid conserve le lait.
- **Dans une flaque.** Quelques molécules ont de quoi s'arracher au liquide bien avant l'ébullition. Elles partent avec leur énergie, et la flaque refroidit. Ainsi marche la transpiration. Le reste de l'histoire est dans les [transitions de phase](../chgt/).
- **Près d'un filet d'eau.** Un bâton chargé aligne-t-il vraiment les molécules d'eau&nbsp;? [Un facteur de Boltzmann suffit à en douter](../../electromag/filetdeau/#le-mythe-des-dipôles-face-à-lagitation-thermique).
- **Dans les ordinateurs.** Pour explorer un paysage trop vaste, on laisse une bille descendre toujours, et monter parfois, avec la probabilité $\mathrm e^{-\Delta E/k\_BT}$. C'est [la règle de Metropolis](../../../maths/proba/markov/#la-règle-de-metropolis).
- **Chez les particules.** Remplacez la température par un temps imaginaire, et la physique statistique devient [la théorie quantique des champs](../../tqc/gifted_amateur/tqc8/#détour-par-la-physique-statistique).

<div class="encadre anecdote">
<div class="encadre-titre">Un thermomètre qui chante</div>

Le grillon n'a pas de chauffage. Sa température est celle de l'air, et la chimie de ses muscles suit la loi d'Arrhenius. En 1897, le physicien américain Amos Dolbear publie la formule qui donne la température à partir du chant. Une version commode&nbsp;: comptez les stridulations pendant **huit secondes**, ajoutez cinq, et vous avez les degrés Celsius. Cela marche bien pour une espèce américaine, entre 13 et 35&nbsp;°C environ. L'article ne précise même pas de quel grillon il parle.

</div>

## Une formule sur une tombe

Ludwig Boltzmann a passé sa vie à défendre les atomes, contre des collègues éminents qui les tenaient pour une fiction. Il a souffert toute sa vie d'épisodes dépressifs. Il se donne la mort le 5&nbsp;septembre 1906, pendant des vacances à Duino, près de Trieste. L'année précédente, Einstein avait expliqué le mouvement brownien. Deux ans plus tard, Perrin comptait ses grains.

Sur sa tombe, à Vienne, est gravé $S=k\log W$. Il n'a jamais écrit la formule sous cette forme. Elle est de Max Planck, et c'est Planck aussi qui a donné à la constante $k$ sa première valeur, en 1900. Il l'a obtenue en regardant la couleur des fours.

## À retenir

1. La force rassemble, l'agitation éparpille. Le compromis est une **exponentielle**.
2. Seul compte le rapport $E/k\_BT$&nbsp;: la hauteur de la marche, mesurée dans la monnaie du moment.
3. L'exponentielle est la seule répartition que les chocs laissent en paix.
4. Probabilité d'une énergie = **nombre d'états** × facteur de Boltzmann. C'est pourquoi presque aucune molécule n'est immobile.
5. Les événements rares dépendent énormément de la température. Dix degrés de plus peuvent doubler une réaction.
6. Si l'énergie vient par marches, un réservoir peut être **gelé**. L'air et le diamant le prouvent.

## Pour aller plus loin

> Feynman, R. *Le cours de physique*, mécanique, chapitres 40 et 42 (principes et applications de la mécanique statistique). [🌐](https://www.feynmanlectures.caltech.edu/I_40.html)<br>
Perrin, J. *Mouvement brownien et réalité moléculaire* (1909), traduction anglaise de F. Soddy. [🌐](https://web.lemoyne.edu/GIUNTA/perrin.html)<br>
Gyenis, B. «&nbsp;Maxwell and the normal distribution&nbsp;» (2017). [🌐](https://arxiv.org/abs/1702.01411)<br>
Passon, O. «&nbsp;Kelvin's clouds&nbsp;» (2021). [🌐](https://arxiv.org/abs/2106.16033)<br>
MacTutor. «&nbsp;James Clerk Maxwell, The Great Unknown&nbsp;», chapitre 6. [🌐](https://mathshistory.st-andrews.ac.uk/Projects/Johnson/chapter-6/)<br>
NOAA. «&nbsp;Can crickets tell the temperature?&nbsp;» [🌐](https://www.noaa.gov/office-of-education/explainers/can-crickets-tell-temperature-answer-is-in-their-chirp)<br>
Wien Geschichte Wiki. «&nbsp;Ludwig Boltzmann&nbsp;». [🌐](https://www.geschichtewiki.wien.gv.at/Ludwig_Boltzmann)

<div class="tqc-nav"><a href="../phistat/">← Température et pression</a><a class="tqc-som" href="../">Thermo et φ stat</a><a href="../planck/">La loi de Planck →</a></div>

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/relat/outils.js" >}}
{{< script "js/relatge/outils.js" >}}
{{< script "js/phistat/outils.js" >}}
{{< script "js/phistat/boltzmann.js" >}}
{{< script "js/phistat/boltzmann3d.js" "module" >}}

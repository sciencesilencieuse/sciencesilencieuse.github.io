+++
title = "Entropie"
date = 2021-03-06T14:20:50+01:00
weight = 7
csscommun = ["maths.css", "dyn.css", "tqc.css", "relatge.css"]
+++

# Entropie et information

Une tasse se brise, le café refroidit, le parfum s'échappe du flacon. Jamais l'inverse. Aucune force ne pousse pourtant dans ce sens, et aucune loi de la mécanique n'interdit le retour.

L'explication tient en une phrase. **Les choses s'éparpillent parce qu'il y a beaucoup plus de façons d'être éparpillé que d'être rassemblé.** L'entropie compte ces façons. Tout le reste de la page, des moteurs aux trous noirs, en découle.

{{< youtube-plus id="rtgSC2Bw70c" ratio="16x9" width="800" shadow="true" rounded="true" >}}

{{%notice title="Un petit livre merveilleux" type="info" round="true"%}}

*The Second Law* de PW Atkins<br>
Il fait partie de la vieille collection [*Scientific American Library*](https://en.wikipedia.org/wiki/Scientific_American_Library) qui est bourrée de pépites. Cette page lui doit son point de vue&nbsp;: regarder l'énergie se disperser, et ne sortir les formules qu'ensuite.

{{%/notice%}}

## Le film à l'envers

Lâchez une balle. Elle rebondit de moins en moins haut, puis s'arrête. Son énergie n'a pas disparu, l'énergie est toujours conservée. Alors, qu'est-ce qui a changé&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Où passe le mouvement&nbsp;?</div>
<div class="en-balle"></div>
<p class="dyn-cap">Les flèches sont les vitesses des atomes, la couleur leur agitation. Passez ensuite le film à l'envers.</p>
</div>

Quand la balle tombe, tous ses atomes vont **dans le même sens, ensemble**. À chaque choc, une part de ce mouvement se communique aux atomes du sol, qui se bousculent en tous sens. À la fin, l'énergie est toute là, mais chacun en a une miette et plus personne n'est d'accord sur la direction.

Le film à l'envers respecte les lois de Newton, atome par atome. Il demande seulement que des milliards de milliards d'atomes poussent la balle au même instant, dans la même direction. Pour une balle de 100&nbsp;g et un saut d'un mètre, à température ambiante, la probabilité s'écrit avec un zéro, une virgule, puis cent milliards de milliards de zéros.

<div class="encadre intuition">
<div class="encadre-titre">Travail et chaleur</div>

Le **travail** est un transfert d'énergie en bon ordre, où les atomes avancent ensemble. La **chaleur** est un transfert d'énergie en désordre, où ils se bousculent. Passer de l'ordre au désordre est facile. C'est le retour qui coûte.

</div>

## Un univers de mille six cents atomes

Pour comprendre pourquoi l'énergie se disperse, Atkins construit un univers de poche. Ses atomes ne connaissent que deux états, éteint ou allumé. Un atome allumé peut passer sa lumière à un voisin éteint, **au hasard**, et c'est la seule loi. Personne ne dit à l'énergie où aller.

<div class="dyn-fig">
<div class="fig-titre">Un bloc chaud dans un monde froid</div>
<div class="en-univers"></div>
<p class="dyn-cap">Le bloc encadré est chaud&nbsp;: beaucoup de ses atomes sont allumés. Le reste est presque éteint. Tournez la plaque, et suivez les trois courbes.</p>
</div>

Le bloc refroidit, le reste se réchauffe, et les deux finissent avec la même proportion d'atomes allumés. Dans cet univers, **cette proportion est la température**. Il n'a fallu aucune attirance du chaud vers le froid. L'énergie se promène, c'est tout, et il y a bien plus de place dehors que dedans.

Regardez surtout les courbes. L'entropie du bloc **diminue**. Rien ne l'interdit. Mais celle du reste augmente davantage, et la somme monte.

<div class="bloc bloc-theo">
<div class="bloc-titre">Second principe</div>

L'entropie d'un système isolé tend à augmenter. Elle peut baisser quelque part, à condition d'augmenter au moins autant ailleurs.

</div>

Il reste à dire ce que ces courbes comptent.

## Compter les possibles

Prenons encore plus petit. Trois particules fixes ont chacune une énergie de 1, 2 ou 3 joules. Cela fait $3\times3\times3=27$ configurations, que l'on peut ranger dans un cube&nbsp;: un axe par particule.

Une configuration complète est un **micro-état**. Vu de loin, on n'en sait pas tant&nbsp;: on ne mesure que l'énergie totale. C'est le **macro-état**. Combien de micro-états se cachent derrière&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Vingt-sept mondes possibles</div>
<div class="en-cube"></div>
<p class="dyn-cap">Chaque trio est un micro-état&nbsp;: bleu pour 1&nbsp;J, vert pour 2&nbsp;J, rouge pour 3&nbsp;J. Connaître l'énergie totale, c'est savoir dans quelle tranche du cube on se trouve.</p>
</div>

À 3&nbsp;J, une seule possibilité&nbsp;: on sait tout sans avoir rien regardé. À 6&nbsp;J, il y en a sept, et il nous manque quelque chose. **L'entropie mesure ce qui manque.**

Pourquoi un logarithme&nbsp;? Si une seule particule est inconnue, on hésite entre 3 cas, une arête du cube. Pour deux particules, 9 cas, une face. Pour trois, 27 cas, le cube entier. Les cas se multiplient, $3$, $9$, $27$, alors que les informations manquantes s'ajoutent, $1$, $2$, $3$. Le logarithme est exactement la fonction qui change les produits en sommes.

<div class="bloc bloc-def">
<div class="bloc-titre">Entropie de Boltzmann</div>

<p>$$S=k_B\ln\Omega$$</p>

$\Omega$ est le nombre de micro-états compatibles avec ce que l'on sait du système. La constante $k\_B$ n'est qu'un choix d'unité&nbsp;: elle est là parce qu'on mesure les températures en kelvins.

</div>

La base du logarithme est aussi une affaire d'unité. La base 3 compte en particules de notre petit cube, la base 2 compte en bits, et la base naturelle est celle des physiciens.

## Pourquoi cela ne revient pas

Voici 72 particules et deux pièces. À chaque instant, on en tire une au sort et on la change de pièce. La règle est parfaitement **réversible**&nbsp;: tirez deux fois la même particule, et vous voilà revenu en arrière. Partons de la situation où toutes sont à gauche.

<div class="dyn-fig">
<div class="fig-titre">Une règle réversible, une histoire à sens unique</div>
<div class="en-pieces"></div>
<p class="dyn-cap">En bas à droite, l'entropie pour chaque répartition. Le point grimpe au sommet de la colline et n'en redescend plus. Essayez ensuite avec 8 particules, en accéléré.</p>
</div>

Chaque disposition précise a la même chance de sortir, $1$ sur $2^{72}$. « Toutes à gauche » n'est ni plus ni moins probable que n'importe quel mélange donné. Mais elle est **seule** de son espèce. Il y a 72 dispositions avec une seule particule à droite, et plus de quatre cents milliards de milliards avec 36 de chaque côté. En marchant au hasard parmi les dispositions, on tombe sur un mélange, puis sur un autre, puis sur un autre.

Avec 8 particules, on revient de temps en temps au point de départ, et la flèche du temps hésite. Avec 72, à un milliard de tirages par seconde, il faudrait attendre 150&nbsp;000 ans. Dans un verre d'eau, il y a $10^{25}$ molécules. **Le second principe n'est pas une interdiction, c'est un pari que l'on gagne toujours.**

<div class="encadre pieges">
<div class="encadre-titre">Le désordre n'est pas une affaire de goût</div>

On dit souvent que l'entropie mesure le désordre. L'image est commode, mais elle trompe&nbsp;: une chambre en bazar n'a pas plus d'entropie qu'une chambre rangée, si l'on sait où se trouve chaque objet. Mieux vaut penser à l'**étalement**&nbsp;: entre combien de micro-états le système peut-il se promener sans que l'on remarque rien&nbsp;?

</div>

<div class="encadre">
<div class="encadre-titre">Mais pourquoi partait-on d'en bas&nbsp;?</div>

Notre argument explique pourquoi l'entropie augmente à partir d'un état rare. Il n'explique pas d'où vient l'état rare. Une tasse intacte tient sa basse entropie du potier, qui tient la sienne de son repas, donc du Soleil, et ainsi de suite jusqu'au **Big Bang**. Pourquoi l'Univers a-t-il commencé si bien rangé&nbsp;? Personne ne le sait. La flèche du temps repose sur cette question ouverte.

</div>

## La température, ou le prix d'un joule

Mettons deux corps en contact. Un grain d'énergie passe de A vers B. Le nombre de micro-états de A baisse, celui de B augmente. Qui l'emporte&nbsp;?

Atkins a une jolie image, celle de l'éternuement. Dans une rue animée, personne ne le remarque. Dans une bibliothèque silencieuse, tout le monde se retourne. De même, un joule de plus ne change presque rien à un corps déjà très agité, et **bouleverse un corps calme**.

<div class="dyn-fig">
<div class="fig-titre">Le marché de l'énergie</div>
<div class="en-equilibre"></div>
<p class="dyn-cap">Les courbes donnent l'entropie de A, celle de B et leur somme. Les segments épais sont les pentes&nbsp;: ce qu'un grain d'énergie rapporte à chacun. Répartissez l'énergie vous-même, puis laissez faire le hasard.</p>
</div>

L'énergie va là où elle crée le plus d'entropie, et l'échange s'arrête quand un grain rapporte autant des deux côtés. Au sommet de la somme, les deux pentes se compensent. Or nous savons déjà ce qui est égal quand deux corps ne s'échangent plus de chaleur&nbsp;: [leur température](../phistat/#ce-que-mesure-un-thermomètre). **La pente de l'entropie, c'est donc la température**, ou plutôt son inverse, puisqu'un corps froid est celui qui gagne beaucoup.

<div class="bloc bloc-def">
<div class="bloc-titre">Température</div>

<p>$$\frac1T=\frac{\partial S}{\partial E}$$</p>

Un corps est froid quand un peu d'énergie lui ouvre beaucoup de nouveaux micro-états.

</div>

Lue à l'envers, cette définition redonne celle de Clausius, qui ignorait tout des atomes en 1865. Un corps qui reçoit doucement la chaleur $\delta Q$ à la température $T$ voit son entropie augmenter de

<p>$$\mathrm dS=\frac{\delta Q}{T}$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">Les calculs de la vidéo&nbsp;: équilibre, gaz parfait, Clausius</summary>

**L'équilibre.** Les micro-états se multiplient, $\Omega\_{A+B}=\Omega\_A\\,\Omega\_B$, donc les entropies s'ajoutent. L'ensemble est isolé&nbsp;: ce que A gagne, B le perd, $\mathrm dE\_B=-\mathrm dE\_A$. Au maximum de l'entropie,

<p>$$0=\mathrm dS=\left(\frac{\partial S_A}{\partial E_A}-\frac{\partial S_B}{\partial E_B}\right)\mathrm dE_A$$</p>

Les deux pentes sont égales, c'est-à-dire $T\_A=T\_B$.

**Pourquoi l'inverse de $T$&nbsp;?** Pour retrouver le thermomètre habituel. Pour $N$ atomes d'un gaz parfait dans un volume $V$, on compte

<p>$$\Omega\propto\left(\frac VN\right)^{N}\left(\frac EN\right)^{3N/2}$$</p>

La pente de $k\_B\ln\Omega$ vaut $\frac{3Nk\_B}{2E}$. En l'appelant $\frac1T$, on retrouve l'énergie connue, $E=\frac32Nk\_BT$.

**Clausius.** Un petit système A est plongé dans un très grand réservoir R de température $T\_R$. Sans travail, l'énergie que A reçoit, $\delta Q\_A$, est perdue par R, donc $\mathrm dS\_R=-\frac{\delta Q\_A}{T\_R}$. L'ensemble est isolé, son entropie ne peut pas baisser&nbsp;:

<p>$$\mathrm dS_A\geqslant\frac{\delta Q_A}{T_R}$$</p>

Si l'échange est assez lent pour que A reste à la température de R, rien n'est créé en route. L'égalité est atteinte, et la transformation est **réversible**.

</details>

### L'exponentielle sort du chapeau

Donnons trois grains d'énergie à chacun de 400 atomes. L'égalité parfaite. Puis laissons-les échanger au hasard, un grain à la fois.

<div class="dyn-fig">
<div class="fig-titre">Le hasard n'est pas égalitaire</div>
<div class="en-boltzmann"></div>
<p class="dyn-cap">En tirets, la loi de Boltzmann. Aucun atome n'a été favorisé, et aucune règle ne mentionne d'exponentielle.</p>
</div>

L'égalité est un micro-état unique, donc introuvable. La répartition qui s'installe est celle que l'on peut réaliser du **plus grand nombre de façons**&nbsp;: beaucoup de pauvres, quelques riches, et toujours la même proportion d'un étage à l'autre.

Pourquoi est-il rare d'avoir beaucoup d'énergie&nbsp;? Parce qu'il faut la **prendre aux autres**. Un atome qui emprunte $E$ à ses voisins leur coûte une entropie $\frac ET$, donc divise le nombre de leurs micro-états par $\mathrm e^{E/k\_BT}$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Facteur de Boltzmann</div>

<p>$$p(E)\propto\Omega(E)\,\mathrm e^{-E/k_BT}$$</p>

$\Omega(E)$ est le nombre de micro-états du petit système qui ont l'énergie $E$. Ce facteur a [sa page](../boltzmann/), de la hauteur de l'atmosphère au diamant.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le même raisonnement, avec les formules</summary>

Le petit système A a l'énergie $E\_A$, le réservoir R a le reste. Tous les micro-états de l'ensemble sont équiprobables, donc

<p>$$p(E_A)=\frac{\Omega_A(E_A)\,\Omega_R(E_{\text{tot}}-E_A)}{\Omega_{A+R}(E_{\text{tot}})}$$</p>

Comme $E\_A$ est minuscule devant $E\_{\text{tot}}$, l'entropie du réservoir se développe au premier ordre, et sa pente est $\frac1T$ par définition&nbsp;:

<p>$$S_R(E_{\text{tot}}-E_A)\approx S_R(E_{\text{tot}})-\frac{E_A}{T}$$</p>

En repassant à l'exponentielle, tout ce qui ne dépend pas de A se range dans une constante, et il reste $p(E\_A)=C\\,\Omega\_A(E\_A)\\,\mathrm e^{-E\_A/k\_BT}$.

</details>

## Ce que vaut l'énergie

On dit que l'on consomme de l'énergie. C'est faux, puisqu'elle se conserve. Ce que l'on consomme, c'est sa **qualité**. Mille joules rassemblés dans un corps brûlant peuvent faire tourner une machine. Les mêmes, éparpillés dans l'air de la pièce, ne servent plus à rien.

Peut-on transformer toute la chaleur d'une flamme en travail&nbsp;? Tenons les comptes. La flamme, en cédant sa chaleur, perd de l'entropie. Le travail, lui, n'en porte pas, puisque c'est du mouvement en bon ordre. Il faut donc **rembourser ailleurs**, en jetant un peu de chaleur dans un corps froid. Plus il est froid, moins il en faut.

<div class="dyn-fig">
<div class="fig-titre">Le péage du second principe</div>
<div class="en-moteur"></div>
<p class="dyn-cap">La barre bleue doit atteindre le trait rouge. Poussez la part de travail jusqu'à bloquer la machine, puis refroidissez la source froide.</p>
</div>

Voilà pourquoi une centrale a besoin d'une rivière ou d'une tour de refroidissement. Ce n'est pas un défaut de fabrication. Sans ce rejet, la machine **ne tournerait pas du tout**.

<div class="bloc bloc-prop">
<div class="bloc-titre">Rendement de Carnot</div>

Pour une source chaude à $T\_c$ et une source froide à $T\_f$, le remboursement impose $\frac{Q\_f}{T\_f}\geqslant\frac{Q\_c}{T\_c}$. La part de chaleur convertie en travail ne peut donc pas dépasser

<p>$$1-\frac{T_f}{T_c}$$</p>

</div>

## Le chaos bâtisseur

Si tout se disperse, d'où viennent les cristaux, les flocons, les êtres vivants&nbsp;? C'est peut-être la plus belle idée du livre d'Atkins&nbsp;: **le même chaos qui défait les choses est aussi celui qui les construit.**

Quand deux molécules se collent, elles perdent leur liberté, et leur entropie baisse. Mais la liaison libère de la chaleur, qui part se disperser au-dehors. Si dehors il fait froid, cette chaleur vaut cher, et le bilan est positif.

<div class="dyn-fig">
<div class="fig-titre">L'ordre payé par le désordre</div>
<div class="en-flocon"></div>
<p class="dyn-cap">Plus une molécule a de voisines, plus elle est foncée. Les points rouges sont la chaleur rendue au dehors. Montez la température au-dessus de 1, puis redescendez.</p>
</div>

Personne n'a dessiné ces cristaux. Ils apparaissent parce que, **tout compté**, l'Univers a plus de micro-états avec eux que sans eux. Gelez une flaque, et vous réchauffez un peu l'air de la nuit.

## L'ordre qui naît tout seul

L'huile se sépare de l'eau, les planètes se forment dans un nuage informe, la vie couvre une planète de forêts. À chaque fois, l'ordre semble apparaître sans payer. Le second principe serait-il pris en défaut&nbsp;?

Jamais. Mais il faut savoir **où regarder**. Le second principe ne parle que du total. Devant un ordre qui naît, cherchez ce qui s'est éparpillé en échange. C'est souvent une chose à laquelle on ne pensait pas.

### L'huile et l'eau

Secouez une vinaigrette, puis attendez. Les gouttes se rejoignent, et l'huile se rassemble. Le mélange paraissait pourtant plus désordonné. On dit que l'huile «&nbsp;n'aime pas&nbsp;» l'eau, mais ses molécules ne la repoussent pas. À température ambiante, la chaleur mise en jeu est même [presque nulle](https://employees.csbsju.edu/hjakubowski/classes/ch331/lipidstruct/LS_1D2_Intro_Hydrophobic_Effect.html).

Il faut regarder **l'eau**. Ses molécules se tiennent entre elles par des liaisons qu'elles font et défont sans cesse, en tournant dans tous les sens. Contre une molécule d'huile, il n'y a rien à tenir de ce côté-là. L'eau voisine doit donc se tourner vers les autres, et beaucoup d'orientations lui sont interdites.

<div class="dyn-fig">
<div class="fig-titre">La liberté de l'eau rassemble l'huile</div>
<div class="en-huile"></div>
<p class="dyn-cap">Un modèle réduit à l'essentiel, sans aucune force. Les molécules d'eau en rose touchent l'huile et ont moins d'orientations possibles. Rendez-leur les douze, et l'huile se disperse.</p>
</div>

Une goutte d'huile seule gêne toute l'eau qui l'entoure. Deux gouttes accolées en gênent moins que deux gouttes séparées. Il y a donc **plus de micro-états quand l'huile est rassemblée**, et le hasard fait le reste. L'huile se range un peu, l'eau se libère beaucoup. Ensuite seulement, l'huile monte, parce qu'elle est plus légère.

Cet effet *hydrophobe* est l'un des grands architectes du vivant. Il referme les membranes des cellules, et c'est l'une des principales raisons pour lesquelles une protéine se replie, ses parties grasses à l'abri de l'eau.

### Des billes qui se rangent pour être libres

Plus étrange encore. Prenons des billes parfaitement dures, sans attraction, sans colle, sans chaleur à échanger. Il ne reste que leur agitation, et la place.

<div class="dyn-fig">
<div class="fig-titre">S'aligner pour mieux bouger</div>
<div class="en-billes"></div>
<p class="dyn-cap">Les billes bleues ont six voisines bien réparties. Partez de 60&nbsp;%, montez à 76&nbsp;%, et laissez-leur un peu de temps.</p>
</div>

Dans une foule serrée et désordonnée, chacun est coincé par ses voisins. Dans des rangs réguliers, **chacun retrouve un peu de jeu**. Une bille perd le droit d'être n'importe où, mais elle gagne celui de trembler autour de sa place, et ce second nombre l'emporte. À partir d'un certain remplissage, le cristal offre donc plus de micro-états que le fouillis.

Ce résultat, trouvé sur l'un des premiers ordinateurs en 1957, a surpris tout le monde. En trois dimensions, de petites billes en suspension cristallisent dès qu'elles occupent [environ la moitié du volume](https://arxiv.org/abs/0908.1663). Les reflets de l'opale viennent d'un empilement de ce genre, fait de minuscules billes de silice.

<div class="encadre pieges">
<div class="encadre-titre">L'ordre que l'on voit, celui que l'on ne voit pas</div>

Ici, l'état le mieux rangé **est** celui de plus haute entropie. Notre œil juge l'alignement des billes, l'entropie compte leurs possibilités. Ce sont deux choses différentes, et c'est la seconde qui décide.

</div>

### Du nuage à la planète

Un gaz enfermé dans une boîte se répand partout. Un nuage entre les étoiles fait l'inverse&nbsp;: il se contracte, et il en sort une étoile et des planètes. La gravité rassemble, c'est entendu. Mais l'entropie&nbsp;?

Comptons en questions par atome, comme des enquêteurs. Quand le rayon du nuage est divisé par deux, son volume l'est par huit&nbsp;: **trois questions de moins** pour savoir où est l'atome. Mais en tombant, les atomes accélèrent. La température double, l'éventail des vitesses s'élargit&nbsp;: **une question et demie de plus** pour savoir à quelle vitesse il va. Le compte n'y est pas. Le gaz a perdu de l'entropie.

<div class="dyn-fig">
<div class="fig-titre">Un nuage qui s'effondre, et la lumière qui s'en va</div>
<div class="en-nuage"></div>
<p class="dyn-cap">Les barres donnent le changement par atome, en bits. La barre dorée est un minimum&nbsp;: la lumière emporte au moins ce que le gaz a perdu, et en réalité bien plus.</p>
</div>

La différence est partie **en lumière**. Pour se contracter, un nuage doit rayonner. S'il ne pouvait pas briller, il resterait en équilibre, gonflé par sa propre agitation. L'ordre d'une étoile est payé par les photons qu'elle a semés dans le ciel.

<details class="encadre calcul">
<summary class="encadre-titre">Le compte exact</summary>

Un nuage de gaz tenu par sa gravité obéit au théorème du viriel&nbsp;: son énergie cinétique $K$ et son énergie totale $E$ vérifient $E=-K$. **Perdre de l'énergie l'échauffe.** L'énergie de gravitation varie en $\frac1R$, donc la température aussi.

L'entropie par atome, à une constante près, est celle du gaz parfait&nbsp;:

<p>$$\frac{S}{Nk_B}=\ln V+\tfrac32\ln T=3\ln R-\tfrac32\ln R=\tfrac32\ln R$$</p>

Elle diminue avec le rayon&nbsp;: un bit et demi par atome à chaque division par deux.

L'énergie rayonnée par atome, quand la température monte de $\mathrm dT$, vaut $\tfrac32k\_B\\,\mathrm dT$. Si cette chaleur partait à la température du gaz, elle emporterait $\tfrac32k\_B\frac{\mathrm dT}{T}$, soit **exactement** ce que le gaz a perdu. Or la lumière s'échappe de la surface, bien plus froide que l'intérieur. Elle emporte donc davantage, et l'entropie totale augmente.

Le physicien John Baez propose ce problème [comme une énigme](https://math.ucr.edu/home/baez/entropy.html) sur son site.

</details>

Et les planètes&nbsp;? Le nuage tournait un peu. En se contractant, il tourne plus vite et s'aplatit en disque. Là, des grains se heurtent et se collent. Chaque collision chauffe, chaque caillou chaud rayonne, et l'énergie perdue ne revient pas. La Terre a fini de se ranger en **cédant sa chaleur à la nuit**, et elle continue.

Avec la gravité, l'intuition se renverse. Un gaz étalé partout n'est plus l'état le plus probable, c'est un état rare, prêt à tomber. Le bout de la pente, c'est le trou noir, qui bat tous les records d'entropie. Nous y venons plus loin.

### La vie, un moulin dans la lumière

Un œuf devient une poule. Des molécules éparses s'organisent en cellules, en organes, en chants d'oiseaux. En 1944, Erwin Schrödinger en fait un petit livre, *Qu'est-ce que la vie&nbsp;?*, et répond qu'un être vivant **exporte son entropie**. Il mange de l'énergie de bonne qualité et rend de la chaleur.

Le prix est étonnamment modeste. Vous dissipez environ 8 millions de joules par jour, à 300&nbsp;K, soit 28&nbsp;000&nbsp;J/K. Supposons que l'on veuille ranger toutes les molécules d'un corps de 70&nbsp;kg aussi soigneusement que de l'eau dans un glaçon. Il faudrait payer environ 86&nbsp;000&nbsp;J/K. **Trois jours de repas suffiraient.** Ranger n'est pas ce qui coûte cher. Le plus étonnant, dans la vie, n'est pas son entropie basse, c'est sa complication.

D'où vient cette bonne énergie&nbsp;? Du Soleil, bien sûr. Mais pas pour la raison que l'on croit. La Terre **rend l'énergie qu'elle reçoit**, à moins d'un pour cent près, sinon elle chaufferait sans fin. Ce qu'elle garde, c'est la différence de qualité. Pour chaque photon de lumière visible reçu, une vingtaine de photons infrarouges repartent.

<div class="dyn-fig">
<div class="fig-titre">Ce n'est pas l'énergie qui nous nourrit</div>
<div class="en-ciel"></div>
<p class="dyn-cap">Dans les deux cas, la Terre reçoit autant d'énergie et garde la même température moyenne. Seule change la façon dont cette énergie arrive.</p>
</div>

Sous un ciel uniformément tiède, la Terre recevrait ses 240 watts par mètre carré, et rien n'y pousserait. Nous vivons d'un **point brûlant dans un ciel noir**. Une feuille, un muscle, une pensée se glissent dans cette chute, comme un moulin dans une rivière.

La vie n'est pas seule à en profiter. Le vent, la pluie, les courants marins tournent au même moulin. Un cyclone est une machine thermique, entre une mer à 27&nbsp;°C et le sommet des nuages à −70&nbsp;°C. Sa forme admirable, son œil et ses spirales durent tant que la chaleur passe. Coupez le courant, tout retombe.

<div class="encadre">
<div class="encadre-titre">Permettre n'est pas expliquer</div>

Le second principe **autorise** la vie, il ne dit pas comment elle est apparue. Une Terre sans vie exporterait à peu près autant d'entropie. Certains physiciens cherchent une loi plus forte, qui dirait que la matière traversée par de l'énergie tend à s'organiser pour la dissiper. L'idée est séduisante, mais elle reste discutée. Ce que l'on sait bien expliquer, c'est la suite&nbsp;: dès qu'une molécule se copie avec des erreurs, la sélection naturelle fait le tri.

</div>

### Qui paie&nbsp;?

<div class="tableau-large">
<table class="tab-recap">
<tr><th>L'ordre qui apparaît</th><th>Ce qui s'éparpille en échange</th></tr>
<tr><td class="g">un flocon</td><td class="g">la chaleur de solidification, dans l'air froid</td></tr>
<tr><td class="g">l'huile rassemblée</td><td class="g">les orientations de l'eau</td></tr>
<tr><td class="g">des billes alignées</td><td class="g">les petits mouvements de chaque bille</td></tr>
<tr><td class="g">une étoile, une planète</td><td class="g">la lumière et la chaleur rayonnées</td></tr>
<tr><td class="g">un cyclone</td><td class="g">la chaleur de la mer, rendue en altitude</td></tr>
<tr><td class="g">un être vivant</td><td class="g">la chaleur du corps, puis l'infrarouge vers l'espace</td></tr>
</table>
</div>

L'ordre n'est pas une exception au second principe. Il en est souvent **la conséquence**.

## L'information qui manque

Une molécule est cachée dans une boîte. Vous n'avez droit qu'à des questions dont la réponse est oui ou non. Combien en faut-il pour la trouver&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Plus chaud, plus froid</div>
<div class="en-questions"></div>
<p class="dyn-cap">La zone dorée est l'endroit où la molécule peut encore se trouver. Trouvez-la, puis doublez le volume et recommencez.</p>
</div>

Chaque question coupe l'incertitude en deux. Il en faut 6 pour 64 cellules. En doublant le volume, on n'en pose pas deux fois plus, on en pose **une de plus**. Le nombre de questions est un logarithme, comme l'entropie, et ce n'est pas un hasard.

<div class="bloc bloc-def">
<div class="bloc-titre">Entropie de Shannon</div>

En théorie de l'information, Claude **Shannon** a appelé entropie la quantité moyenne d'**information** contenue dans un message&nbsp;:

<p>$$H=-\sum_i p_i\log_2p_i$$</p>

Ramenée à la physique, c'est le nombre de questions binaires auxquelles il faudrait répondre pour trouver le micro-état quand on ne connaît que le macro-état. Chaque bit vaut $k\_B\ln2$ d'entropie thermodynamique.

</div>

Pour un atome d'hélium dans un ballon, à température ambiante, il faut environ **22 questions**&nbsp;: où est-il, et à quelle vitesse va-t-il&nbsp;? L'entropie que les chimistes lisent dans leurs tables, mesurée avec des thermomètres et des calorimètres, compte exactement cela.

<details class="encadre calcul">
<summary class="encadre-titre">Lien entre l'entropie de Shannon et l'entropie thermodynamique</summary>

Prenons un gaz parfait monoatomique à l'équilibre&nbsp;: $N$ atomes, un volume $V$, une température $T$. Combien de questions binaires faut-il poser pour tout savoir&nbsp;? Connaître un atome, c'est connaître sa position et sa vitesse. Ces deux inconnues sont indépendantes, les questions s'ajoutent.

**Où est-il&nbsp;?** Si l'on double le volume, une question de plus suffit pour revenir à la situation de départ&nbsp;: «&nbsp;es-tu dans la moitié de gauche&nbsp;?&nbsp;». Donc $H\_p(2V)=H\_p(V)+1$, et la fonction (croissante) qui a cette propriété est le logarithme en base 2&nbsp;:

<p>$$H_p(V)=\log_2V+\text{cste}$$</p>

**À quelle vitesse va-t-il&nbsp;?** L'énergie cinétique moyenne est proportionnelle à $T$, donc les vitesses typiques sont proportionnelles à $\sqrt T$. Si l'on multiplie $T$ par 4, l'éventail des vitesses double **dans chacune des trois directions** de l'espace. Il faut trois questions de plus, une par direction&nbsp;: $H\_v(4T)=H\_v(T)+3$. D'où

<p>$$H_v(T)=3\log_4T+\text{cste}=\tfrac32\log_2T+\text{cste}$$</p>

(Une molécule à deux atomes peut aussi tourner, autour de deux axes. À température ambiante, il y a cinq directions à interroger au lieu de trois, et $\frac32$ devient $\frac52$.)

**Et pour $N$ atomes&nbsp;?** On voudrait multiplier par $N$. Ce serait trop. Les atomes sont **indiscernables**&nbsp;: demander «&nbsp;est-ce l'atome 12 ou l'atome 35 qui est ici&nbsp;?&nbsp;» n'a pas de sens, car la réponse ne correspond à aucune différence dans le monde. Nous aurions posé $\log\_2(N!)$ questions inutiles, qu'il faut retirer. Les oublier conduit au paradoxe de Gibbs&nbsp;: retirer une cloison au milieu d'un gaz ferait monter l'entropie, alors que rien n'a changé.

Comme $\log\_2(N!)\approx N\log\_2N-N\log\_2\mathrm e$ pour $N$ grand, il reste

<p>$$H=N\left[\log_2\frac VN+\tfrac32\log_2T+\text{cste}\right]$$</p>

Le volume total a laissé la place à $\frac VN$, **le volume dont dispose chaque atome**. Doublez à la fois $V$ et $N$, l'entropie double&nbsp;: tout est en ordre.

**Des bits aux joules par kelvin.** Un bit vaut $k\_B\ln2$. C'est la comparaison de $H=\log\_2\Omega$ et de $S=k\_B\ln\Omega$, et c'est aussi ce que dit le [principe de Landauer](../landauer/#landauer-oublier-a-un-prix) du côté de l'énergie. On obtient

<p>$$S=Nk_B\left[\ln\frac VN+\tfrac32\ln T+\text{cste}\right]$$</p>

C'est l'entropie thermodynamique du gaz parfait, obtenue sans parler de chaleur.

**Et la constante&nbsp;?** Notre jeu de questions ne peut pas la donner, car il faut savoir quand s'arrêter. Jusqu'à quelle précision est-il utile de demander la position et la vitesse&nbsp;? La mécanique quantique répond&nbsp;: pas au-delà d'une cellule de taille $h$ pour chaque couple position et impulsion. On trouve alors la formule de Sackur et Tetrode (1912)&nbsp;:

<p>$$S=Nk_B\left[\ln\frac{V}{N\lambda^3}+\frac52\right]$$</p>

<p>$$\lambda=\frac{h}{\sqrt{2\pi mk_BT}}$$</p>

Pour l'hélium à 25&nbsp;°C et sous 1&nbsp;bar, elle donne 126&nbsp;J/K par mole, la valeur des tables. En divisant par $N\_Ak\_B\ln2$, on tombe sur les 22 questions par atome.

Source&nbsp;: [vidéo de Lê Nguyên Hoang sur l'entropie](https://www.youtube.com/watch?v=H71WR50stm4)

</details>

Si l'entropie est de l'information manquante, alors **savoir permet d'agir**. En 1929, Leó Szilárd le montre avec une version simplifiée du démon de Maxwell&nbsp;: un bit de connaissance sur une molécule permet d'en tirer un peu de travail. En 1961, Rolf Landauer établit la réciproque&nbsp;: effacer un bit dissipe au moins $k\_BT\ln2$. Toute cette histoire est racontée en détail, animations à l'appui, sur la page [Démon de Maxwell et principe de Landauer](../landauer/).

{{< youtube-plus id="XY-mbr-aAZE" ratio="16x9" width="800" shadow="true" rounded="true" >}}

## Trous noirs&nbsp;: l'entropie s'écrit en surface

Jusqu'ici, tout se comptait en volume. Deux litres de gaz contiennent deux fois plus d'entropie qu'un seul. Cela semble aller de soi.

Jetons maintenant ce gaz dans un trou noir. De l'extérieur, il ne reste qu'une masse un peu plus grande. Où est passée l'entropie&nbsp;? Si elle a disparu, le second principe est mort. Jacob Bekenstein propose en 1972 qu'elle soit inscrite sur le trou noir lui-même, et Stephen Hawking le confirme en 1974 par un calcul quantique. [La tasse de thé de Wheeler](../landauer/#la-tasse-de-thé-de-wheeler) raconte comment.

<div class="bloc bloc-theo">
<div class="bloc-titre">Entropie de Bekenstein et Hawking</div>

<p>$$S=k_B\,\frac{A}{4\,\ell_P^2}$$</p>

$A$ est l'**aire** de l'horizon et $\ell\_P\approx1{,}6\times10^{-35}$&nbsp;m la longueur de Planck. Chaque centimètre carré d'horizon porte environ $10^{65}$ bits.

</div>

<div class="dyn-fig">
<div class="fig-titre">Un horizon pavé de bits</div>
<div class="en-horizon"></div>
<p class="dyn-cap">Les pavés ont toujours la même taille, c'est l'horizon qui grandit. Ils sont une image&nbsp;: un vrai trou noir de trois kilomètres de rayon en compterait 10<sup>77</sup>, et personne ne sait à quoi ils ressemblent.</p>
</div>

Doublez la masse, le rayon double, et l'entropie est multipliée par **quatre**. Un trou noir deux fois plus lourd contient donc bien plus que la somme de deux petits. Voilà pourquoi ils fusionnent et ne se séparent jamais&nbsp;: leur second principe est une affaire de géométrie.

<div class="encadre anecdote">
<div class="encadre-titre">Le second principe, entendu le 14 janvier 2025</div>

Ce jour-là, les détecteurs LIGO captent la fusion de deux trous noirs de 34 et 32 masses solaires, avec une netteté jamais atteinte. Avant le choc, les deux horizons totalisaient environ 240&nbsp;000&nbsp;km². Après, l'unique horizon en mesurait environ 400&nbsp;000. L'aire a augmenté, alors même que le système avait perdu de la masse en ondes gravitationnelles. C'est l'une des vérifications les plus nettes du théorème de Hawking sur les aires.

</div>

### Le disque dur ultime

Poussons l'idée. Vous voulez ranger le plus d'information possible dans une pièce. Vous ajoutez des livres, puis des disques, puis des mémoires de plus en plus denses. Tout cela a une masse. Vient un moment où la pièce **s'effondre en trou noir**, et son entropie est alors fixée par sa surface.

Impossible d'avoir fait mieux avant, sinon l'entropie aurait baissé dans l'effondrement. La conclusion est vertigineuse&nbsp;: la quantité d'information qui tient dans une région de l'espace est limitée par **l'aire de ses murs**, pas par son volume. Si l'on en demande plus, la gravité ferme la porte.

Notre intuition du volume surestime donc énormément ce que l'espace contient. Tout se passe comme si l'intérieur n'était pas indépendant de sa frontière.

## L'hologramme

Gerard 't Hooft en 1993, puis Leonard Susskind en 1994, prennent cette limite au mot. C'est le **principe holographique**&nbsp;: la description complète d'une région tient sur son bord, avec une dimension de moins. Le nom vient des hologrammes optiques, ces pellicules plates d'où sort une image en relief.

En 1997, Juan Maldacena en trouve un exemple précis. D'un côté, un univers **avec gravitation**, de forme hyperbolique (on l'appelle anti-de Sitter). De l'autre, une théorie quantique ordinaire, **sans gravitation**, qui vit sur son bord. Les deux ne se ressemblent pas, et pourtant elles décrivent la même chose, comme deux langues racontent la même histoire.

### La profondeur est une taille

Comment une surface peut-elle connaître la profondeur&nbsp;? La réponse est d'une grande simplicité.

<div class="dyn-fig">
<div class="fig-titre">Un objet et sa trace sur le bord</div>
<div class="en-ombre"></div>
<p class="dyn-cap">L'espace intérieur est hyperbolique&nbsp;: l'objet garde la même taille pour ses habitants, c'est le dessin qui le rapetisse près du bord. Chaque point de la sphère est un pixel. Faites varier la profondeur, puis ajoutez un second objet.</p>
</div>

Près du bord, l'objet laisse une tache petite et nette. Quand il s'enfonce, la tache **s'étale**. Au centre, il est écrit partout à la fois, et nulle part en particulier. Sur l'écran, il n'y a pas d'axe de profondeur. Il y a des motifs petits et des motifs grands. **S'enfoncer dans l'espace, pour le bord, c'est grandir.**

Une chute vers l'intérieur devient ainsi, sur le bord, une tache qui se dilue. Et un trou noir devient un simple fluide chaud, dont l'entropie ordinaire est exactement l'aire de l'horizon divisée par $4\ell\_P^2$.

### Un bord qui se répare

Si le centre est écrit partout, que se passe-t-il quand on perd un morceau du bord&nbsp;? Shinsei Ryu et Tadashi Takayanagi ont donné la règle en 2006. Un morceau du bord ne connaît que la partie de l'intérieur délimitée par **la surface la plus courte** qui s'appuie sur ses extrémités. L'aire de cette surface mesure son intrication avec le reste, selon la même formule que pour un trou noir.

<div class="dyn-fig">
<div class="fig-titre">Gommer l'hologramme</div>
<div class="en-code"></div>
<p class="dyn-cap">Cliquez sur les morceaux du bord pour les effacer. En vert, la partie de l'intérieur que l'on peut encore lire. En rose, les lignes les plus courtes. Tous les pentagones ont la même taille dans l'espace hyperbolique.</p>
</div>

Effacez un tiers du bord, n'importe lequel&nbsp;: le centre survit. Gardez-en seulement un tiers&nbsp;: il est perdu. L'information du centre n'est donc dans aucun des trois tiers, mais **deux tiers quelconques suffisent** à la retrouver.

Les informaticiens connaissent bien ce comportement. C'est celui d'un **code correcteur d'erreurs**, qui protège un message en le répartissant, comme sur un disque rayé que l'on peut encore écouter. Ahmed Almheiri, Xi Dong et Daniel Harlow ont reconnu en 2014 que l'hologramme de Maldacena est un code de ce genre, dans sa version quantique, celle dont les ordinateurs quantiques ont besoin. L'année suivante, Fernando Pastawski, Beni Yoshida, Harlow et John Preskill en ont construit un modèle avec des pentagones semblables à ceux de la figure. L'espace serait solide parce qu'il est **bien codé**.

## Information et thermodynamique dans la physique théorique contemporaine

John Wheeler a été l'un des premiers à militer pour [une explication de l'univers basée sur son contenu en information](https://philpapers.org/archive/WHEIPQ.pdf), ce qu'il résumait par la formule «&nbsp;**it from bit**&nbsp;» (Wheeler avait un certain talent pour les formules, en plus du reste). L'idée a longtemps paru vague. Elle est devenue un programme de recherche.

{{< youtube-plus id="RIqVnFtOSr4" ratio="16x9" width="800" shadow="true" rounded="true" >}}

### Compter enfin les micro-états

Boltzmann nous a appris qu'une entropie compte quelque chose. Que compte celle d'un trou noir&nbsp;? En 1996, Andrew Strominger et Cumrun Vafa y répondent en théorie des cordes, pour des trous noirs très particuliers, et retrouvent le facteur $\frac14$. Depuis 2022, Vijay Balasubramanian, Albion Lawrence, Javier Magán et Martin Sasieta obtiennent le bon nombre pour des trous noirs bien plus ordinaires, à partir de la gravitation seule.

Leur idée est étonnante. On peut fabriquer une infinité d'intérieurs différents derrière un même horizon. Cela ferait une entropie infinie. Mais ces états **ne sont pas vraiment distincts**&nbsp;: des trous de ver quantiques leur donnent un minuscule recouvrement. Quand on compte ceux qui sont réellement indépendants, on trouve l'exponentielle du quart de l'aire.

### Le rayonnement et les îles

Un trou noir s'évapore. L'information tombée dedans ressort-elle&nbsp;? En 2019, deux équipes appliquent la règle de Ryu et Takayanagi, corrigée par la mécanique quantique, à un trou noir qui rayonne. Passé la moitié de l'évaporation environ, la surface la plus économique change brusquement de place. Une partie de l'intérieur, une **île**, appartient désormais au rayonnement lointain, comme un morceau du disque change de camp dans la figure ci-dessus. L'entropie du rayonnement redescend, et l'information est sauvée, au moins dans les comptes. La courbe animée et la suite de l'histoire sont sur la page [ER = EPR](../../quantique/erepr/#le-paradoxe-qui-a-tout-déclenché).

### Après l'entropie, la complexité

Un trou noir atteint l'équilibre en un clin d'œil. Son entropie est maximale, tout devrait s'arrêter. Or la relativité générale dit que son intérieur **continue de s'allonger**, presque indéfiniment. Qu'est-ce qui peut encore grandir, du côté du bord, quand l'entropie ne bouge plus&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Deux horloges pour un trou noir</div>
<div class="en-complexite"></div>
<p class="dyn-cap">Un schéma, pas un calcul. Le temps est multiplié par dix à chaque graduation, et chaque anneau du tube représente une longueur dix fois plus grande.</p>
</div>

Leonard Susskind propose une réponse&nbsp;: la **complexité**, le nombre minimal d'opérations élémentaires nécessaires pour fabriquer l'état quantique. Mélangez un jeu de cartes. Après sept mélanges, il a l'air parfaitement battu, et l'entropie ne dit plus rien. Mais l'état d'un système quantique garde beaucoup plus longtemps la trace du nombre de mélanges, et cette trace grandit régulièrement. Le volume de l'intérieur serait [la mesure de cette complexité](https://www.quantamagazine.org/in-new-paradox-black-holes-appear-to-evade-heat-death-20230606/).

L'égalité entre volume et complexité reste une conjecture. Mais la croissance régulière de la complexité, elle, a été démontrée en 2021 pour des circuits quantiques tirés au hasard. Il existerait ainsi, au-delà de l'entropie, comme **un second principe de la complexité**.

### Et notre Univers&nbsp;?

Une réserve de taille. Tous les hologrammes bien compris vivent dans un espace anti-de Sitter, une sorte de boîte avec un bord. Notre Univers est en expansion accélérée, et n'a pas de bord où écrire. On sait que son horizon cosmologique a une entropie, [la plus grande de toutes](../landauer/#le-trou-noir-comme-gomme-de-landauer), mais pas ce qu'elle compte.

Une piste récente surprend&nbsp;: il faudrait **inclure l'observateur** dans la description. En 2022, Venkatesa Chandrasekaran, Roberto Longo, Geoff Penington et Edward Witten montrent que l'entropie de notre portion d'Univers prend un sens mathématique propre dès que l'on y place quelqu'un avec une horloge. En 2025, plusieurs équipes, dont celle de Daniel Harlow, remarquent qu'un univers fermé sans observateur semble n'avoir qu'**un seul état quantique possible**, donc une entropie nulle et rien à raconter. Ajoutez un observateur, et la richesse du monde réapparaît, pour lui. Ces résultats sont discutés, et personne ne sait encore s'ils disent quelque chose de profond ou s'ils signalent une pièce manquante.

L'entropie était, dès le départ, une affaire de point de vue&nbsp;: ce que l'on ignore quand on regarde de loin. Il est assez beau de la retrouver à cet endroit.

## À retenir

1. L'énergie se disperse parce qu'il y a beaucoup plus de façons d'être dispersé. **Aucune force n'y pousse, le nombre suffit.**
2. L'entropie est le logarithme du nombre de micro-états. C'est l'information qui nous manque quand on regarde de loin.
3. La température dit combien d'entropie un joule peut créer. Il en crée beaucoup chez le froid, peu chez le chaud.
4. L'énergie ne s'use pas, elle perd sa qualité. Un moteur vit de cette chute, et un flocon aussi.
5. L'ordre peut naître tout seul, si quelque chose s'éparpille davantage ailleurs. **Cherchez toujours qui paie.**
6. L'entropie d'un trou noir est proportionnelle à l'aire de son horizon. **La gravité limite l'information à la surface.**
7. Dans les univers où l'on sait calculer, l'intérieur est un hologramme&nbsp;: la profondeur y est une taille, et l'espace un code qui se répare.

## Pour aller plus loin

> Atkins, P. W. *The Second Law*, Scientific American Library (1984).<br>
Schrödinger, E. *Qu'est-ce que la vie&nbsp;?* (1944).<br>
Baez, J. «&nbsp;Can Gravity Decrease Entropy?&nbsp;» (2000). [🌐](https://math.ucr.edu/home/baez/entropy.html)<br>
Carroll, S. «&nbsp;Evolution and the Second Law&nbsp;». [🌐](https://www.discovermagazine.com/the-sciences/evolution-and-the-second-law)<br>
Collaboration LIGO-Virgo-KAGRA. «&nbsp;GW250114: testing Hawking's area law and the Kerr nature of black holes&nbsp;», *Physical Review Letters* 135, 111403 (2025). [🌐](https://arxiv.org/abs/2509.08054)<br>
Susskind, L. «&nbsp;The World as a Hologram&nbsp;» (1994). [🌐](https://arxiv.org/abs/hep-th/9409089)<br>
Ryu, S. et Takayanagi, T. «&nbsp;Holographic Derivation of Entanglement Entropy from AdS/CFT&nbsp;» (2006). [🌐](https://arxiv.org/abs/hep-th/0603001)<br>
Pastawski, F., Yoshida, B., Harlow, D. et Preskill, J. «&nbsp;Holographic quantum error-correcting codes&nbsp;» (2015). [🌐](https://arxiv.org/abs/1503.06237)<br>
Almheiri, A. et al. «&nbsp;The entropy of Hawking radiation&nbsp;» (2020), une synthèse sur les îles. [🌐](https://arxiv.org/abs/2006.06872)<br>
Haferkamp, J. et al. «&nbsp;Linear growth of quantum circuit complexity&nbsp;» (2021). [🌐](https://arxiv.org/abs/2106.05305)<br>
Balasubramanian, V. et al. «&nbsp;Microscopic origin of the entropy of astrophysical black holes&nbsp;» (2022). [🌐](https://arxiv.org/abs/2212.08623)<br>
Chandrasekaran, V. et al. «&nbsp;An algebra of observables for de Sitter space&nbsp;» (2022). [🌐](https://arxiv.org/abs/2206.10780)<br>
Harlow, D., Usatyuk, M. et Zhao, Y. «&nbsp;Quantum mechanics and observers for gravity in a closed universe&nbsp;» (2025). [🌐](https://arxiv.org/abs/2501.02359)

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/relat/outils.js" >}}
{{< script "js/relatge/outils.js" >}}
{{< script "js/phistat/entropie.js" >}}
{{< script "js/phistat/entropie3d.js" "module" >}}

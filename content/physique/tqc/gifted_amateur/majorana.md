+++
title = "TQC-24 : Majorana"
date = 2026-12-23T10:00:00+01:00
weight = 25
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../hall/">‹ Partie 23</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../bilan/">Bilan ›</a>
</nav>

# Son propre reflet

<p class="tqc-source">Partie 24 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Toute particule a une antiparticule. L'électron a le positron, le proton a l'antiproton. Et la lumière&nbsp;? L'antiphoton, c'est le photon. Il est son propre reflet.

Un grain de **matière** pourrait-il en faire autant&nbsp;? En 1937, un Sicilien de trente ans, Ettore Majorana, répond que rien ne l'interdit. Il a même un candidat&nbsp;: le neutrino, que personne n'a encore vu.

Près de quatre-vingt-dix ans plus tard, on en a détecté des millions, et **on ne sait toujours pas**. Ce chapitre explique pourquoi une question aussi simple est aussi difficile. Il montre aussi que l'idée de Majorana a trouvé une seconde vie, dans un fil métallique très froid, où l'on cherche des **moitiés d'électron**.

Le chemin&nbsp;:

1. ce que veut dire «&nbsp;être son propre reflet&nbsp;»&nbsp;: un nombre **réel** à la place d'un nombre complexe&nbsp;;
2. ce que l'on voit quand on **double** un neutrino&nbsp;;
3. comment le savoir, en surveillant un atome pendant bien plus longtemps que l'âge de l'Univers&nbsp;;
4. comment **couper en deux** un électron, sur le papier puis, peut-être, dans un fil&nbsp;;
5. et pourquoi des moitiés que l'on tresse font un ordinateur.

## Un nombre réel

### Deux moitiés qui tournent

Revenons à la [partie&nbsp;4](../tqc4/). Un champ réel $\phi$, une simple hauteur en chaque point, donne une seule sorte de particule. Un champ complexe est fait de deux champs réels, comme une flèche a deux coordonnées&nbsp;:

<p>$$\psi=\frac{\phi_1+{\mathrm{i}}\phi_2}{\sqrt2}$$</p>

Il donne deux sortes de particules, de même masse et de charges opposées. Qu'est-ce que la charge, dans cette image&nbsp;? C'est la **rotation** qui transforme $\phi\_1$ en $\phi\_2$. La particule fait tourner la flèche dans un sens, l'antiparticule dans l'autre.

Un champ réel, lui, n'a qu'une coordonnée. Il n'a nulle part où tourner. Il n'a donc pas de charge, et il n'y a pas de différence entre la particule et l'antiparticule.

<div class="bloc bloc-prop">
<div class="bloc-titre">Être son propre reflet</div>

Une particule identique à son antiparticule est décrite par un champ réel. Elle ne porte aucune charge.

</div>

L'électron est donc exclu d'emblée. S'il était son propre reflet, sa charge devrait être égale à son opposée.

### L'équation de Dirac a-t-elle des solutions réelles&nbsp;?

Pour un champ de spin nul, rien de plus simple. Mais l'équation de l'électron est pleine de ${\mathrm{i}}$. On pensait qu'une particule de matière était forcément complexe. Majorana remarque que ces ${\mathrm{i}}$ dépendent de la façon d'écrire les matrices, et que l'on peut les faire disparaître **tous**.

Voyons-le dans un monde à une seule dimension d'espace. À la [partie&nbsp;14](../tqc13/), la racine carrée d'Einstein y donnait deux ondes&nbsp;: l'une va à droite, l'autre à gauche, et la masse les échange. Écrivons cela avec deux fonctions **réelles**, $a$ et $b$&nbsp;:

<p>$$(\partial_t+\partial_x)\,a=-m\,b\qquad\qquad(\partial_t-\partial_x)\,b=m\,a$$</p>

Pas un seul ${\mathrm{i}}$. Et pourtant tout y est. Appliquons $(\partial\_t-\partial\_x)$ à la première, et remplaçons&nbsp;:

<p>$$(\partial_t^2-\partial_x^2)\,a=-m^2a$$</p>

C'est l'équation d'une particule de masse $m$. Si $a$ et $b$ sont réels au départ, ils le restent pour toujours. À trois dimensions, il faut quatre fonctions au lieu de deux, et la même chose arrive.

<div class="bloc bloc-theo">
<div class="bloc-titre">Le fermion de Majorana</div>

L'équation de Dirac admet des solutions réelles. Une telle solution décrit une particule de spin $\frac12$, massive, sans charge, qui est **sa propre antiparticule**. L'électron de Dirac est fait de deux d'entre elles&nbsp;:

<p>$$\psi=\frac{\chi_1+{\mathrm{i}}\chi_2}{\sqrt2}$$</p>

</div>

Un électron est donc, sur le papier, deux moitiés identiques qui tournent l'une dans l'autre, et cette rotation est sa charge. Gardez cette formule. Nous la prendrons au mot tout à l'heure.

<div class="encadre anecdote">
<div class="encadre-titre">Le bateau de Palerme</div>

Ettore Majorana publiait à peine. Dans le groupe de Fermi, à Rome, on raconte qu'il faisait des calculs sur ses paquets de cigarettes, puis jetait le paquet. Fermi le plaçait avec Galilée et Newton. L'article de 1937 est l'un des derniers. Nommé professeur à Naples, il prend le bateau pour Palerme en mars 1938, écrit au directeur de son institut une lettre d'adieu, puis un télégramme pour lui dire de ne pas s'inquiéter, et annonce son retour. On ne l'a jamais revu. Suicide, couvent, Argentine&nbsp;: tout a été proposé, rien n'est prouvé. «&nbsp;S'il a décidé de disparaître, aurait dit Fermi, personne ne le retrouvera.&nbsp;»

</div>

## Doubler un neutrino

### Celui que l'on ne voit pas

Un neutrino n'a pas de charge électrique. Il pourrait donc être un Majorana. Voici le raisonnement qui rend la question inévitable. Il ne demande que de courir.

Tous les neutrinos que l'on a observés sont **gauchers**&nbsp;: leur spin est opposé à leur mouvement. Tous les antineutrinos sont **droitiers**. Il n'y a jamais eu d'exception.

Tant que l'on croyait le neutrino sans masse, tout allait bien. Une particule sans masse va à la vitesse de la lumière, on ne peut pas la doubler, et un gaucher reste gaucher pour tout le monde. Mais nous savons depuis 1998 qu'il a une masse ([partie&nbsp;20](../tqc17/)). On **peut** donc le doubler.

Faisons-le. Vous courez plus vite que lui, et vous vous retournez. Il s'éloigne maintenant dans l'autre sens. Mais il tourne toujours de la même façon. Son spin est donc dans le sens de son mouvement&nbsp;: il est devenu **droitier**. Qui est-ce&nbsp;?

- **Première réponse&nbsp;: un inconnu.** Il existe des neutrinos droitiers. Nous n'en avons jamais vu, car l'interaction faible les ignore. C'est la réponse de Dirac.
- **Seconde réponse&nbsp;: quelqu'un que nous connaissons déjà.** Un neutre droitier, il y en a un dans tous les livres&nbsp;: l'antineutrino. Il suffit de courir pour changer l'un en l'autre. C'est la réponse de Majorana.

<div class="dyn-fig">
<div class="fig-titre">Courir plus vite que lui</div>
<div class="tq-doubler"></div>
<p class="dyn-cap">Une particule file vers la droite, à la moitié de la vitesse de la lumière. Le spin (en vert) garde sa direction. Réglez votre propre vitesse, et doublez-la. Essayez les trois hypothèses.</p>
</div>

Et pourquoi pas l'électron&nbsp;? Un électron gaucher, une fois doublé, est droitier. Mais il est toujours négatif&nbsp;: on ne change pas une charge en courant. Il ne peut pas devenir un positron. **C'est la charge qui oblige l'électron à avoir un partenaire droitier. Le neutrino n'a pas cette obligation.**

La réponse de Majorana est plus économe&nbsp;: deux états au lieu de quatre. Cela ne prouve rien. La nature n'est pas toujours économe.

### Une masse d'une autre sorte

À la [partie&nbsp;14](../tqc13/), la masse changeait un électron gauche en électron droit. Pour un neutrino de Majorana, elle change un **neutrino en antineutrino**. Il existe un nombre que l'on croyait conservé, le nombre de leptons moins le nombre d'antileptons. Cette masse ne le respecte pas. Elle laisse apparaître de la matière sans antimatière.

<div class="encadre">
<div class="encadre-titre">Pourquoi y a-t-il quelque chose&nbsp;?</div>

Le Big Bang aurait dû produire autant de matière que d'antimatière. Tout se serait annihilé, et il ne resterait que de la lumière. Or nous sommes là. Il a fallu un très léger excès, de l'ordre d'une particule sur un milliard. L'un des meilleurs scénarios fait naître cet excès de la désintégration de neutrinos droitiers très lourds, dans les tout premiers instants. Dans ce scénario, les neutrinos sont des Majorana.

Ces mêmes neutrinos lourds expliqueraient pourquoi les nôtres sont si légers. C'est la «&nbsp;balançoire&nbsp;» de la [partie&nbsp;20](../tqc17/)&nbsp;: quand l'un monte, l'autre descend.

</div>

### Pourquoi c'est si difficile

Puisque les deux réponses sont si différentes, il suffit de regarder. Prenons un neutrino gaucher, et voyons s'il se comporte parfois en antineutrino.

Il le ferait par sa petite part droitière. Or nous connaissons cette part&nbsp;: pour une particule de vitesse $v$, c'est $\frac{1-v}2\approx\frac{m^2}{4E^2}$. Un neutrino de réacteur a une énergie de l'ordre du million d'électronvolts. Sa masse est inférieure à 0,45&nbsp;électronvolt. Cela fait au mieux une chance sur vingt mille milliards. Et il faudrait encore attraper ce neutrino, qui traverse la Terre sans la voir.

**Quand la masse est négligeable, Dirac et Majorana prédisent exactement la même chose.** C'est pour cela que l'on ne sait toujours pas.

## Attendre plus longtemps que l'Univers

### Un escalier à double marche

Il faut une expérience où le neutrino n'a pas besoin d'être attrapé. Certains noyaux nous l'offrent.

Dans la radioactivité bêta, un neutron se change en proton, en émettant un électron et un antineutrino. Le xénon&nbsp;136 aimerait bien le faire, mais le noyau voisin, le césium&nbsp;136, est plus lourd que lui. La marche monte&nbsp;: c'est interdit. En revanche, deux cases plus loin, le baryum&nbsp;136 est plus léger. Le xénon peut donc y aller **d'un seul coup**, en changeant deux neutrons à la fois.

Cela arrive. C'est l'un des phénomènes les plus lents jamais mesurés&nbsp;: il faut $2\cdot10^{21}$&nbsp;ans pour que la moitié des noyaux y passent. Il sort deux électrons et deux antineutrinos.

Supposons maintenant que le neutrino soit son propre reflet. L'antineutrino émis par le premier neutron peut être **absorbé par le second**, comme un neutrino. Il ne sort plus rien d'autre que les deux électrons.

<div class="bloc bloc-def">
<div class="bloc-titre">La double bêta sans neutrinos</div>

<p>$$\text{noyau}(Z)\ \longrightarrow\ \text{noyau}(Z+2)+e^-+e^-$$</p>

Deux grains de matière apparaissent, et aucune antimatière.

</div>

Comment la reconnaître&nbsp;? En pesant l'énergie des électrons. D'ordinaire, les antineutrinos en emportent une part, variable à chaque fois&nbsp;: on observe une bosse étalée. Sans eux, les électrons emportent **tout**, toujours la même énergie. On verrait un pic, tout au bout de la bosse.

<div class="dyn-fig">
<div class="fig-titre">Le pic au bout de la bosse</div>
<div class="tq-bbeta"></div>
<p class="dyn-cap">Chaque désintégration tirée au sort ajoute un grain, selon l'énergie totale des deux électrons. La forme de la bosse est la vraie. Le taux de désintégrations sans neutrinos est énormément exagéré. Dégradez la précision du détecteur&nbsp;: la bosse déborde, et le pic s'y noie.</p>
</div>

### Quelques éclairs par an

On n'a rien vu. L'expérience KamLAND-Zen, au Japon, a surveillé 745&nbsp;kilos de xénon, dans un ballon de nylon plongé au cœur d'une cuve, sous une montagne. Conclusion&nbsp;: s'il existe, le phénomène demande plus de $3{,}8\cdot10^{26}$&nbsp;ans. C'est vingt-sept millions de milliards de fois l'âge de l'Univers.

Comment peut-on mesurer une durée pareille&nbsp;? En ne regardant pas un seul atome. Il y en a environ $3\cdot10^{27}$ dans 745&nbsp;kilos. Une demi-vie de $3{,}8\cdot10^{26}$&nbsp;ans donnerait encore cinq ou six désintégrations par an, dans tout le ballon. On cherche donc quelques éclairs par an, au milieu d'un million de désintégrations ordinaires. Le moindre grain de poussière, un peu radioactif, ferait davantage.

Une seule désintégration de ce genre, bien établie, trancherait la question. **Le silence, lui, ne prouve rien.** Si les masses des neutrinos sont disposées d'une certaine façon, le phénomène peut être bien plus rare encore. On construit des détecteurs plus gros.

## Couper un électron en deux

### L'autre reflet

Quittons les particules, et revenons dans un métal. Il s'y trouve aussi des paires de reflets&nbsp;: l'électron, et le **trou** qu'il laisse en partant. D'habitude, ils sont très différents, car leurs charges sont opposées.

Mais dans un supraconducteur, la charge n'est plus un bon repère. Un électron peut y devenir un trou, en laissant une paire au condensat, qui en contient des milliards et ne s'aperçoit de rien ([partie&nbsp;19](../supraconducteurs/)). Une excitation y est un mélange&nbsp;: une part $u$ d'électron, une part $v$ de trou.

Il y a là une curieuse comptabilité. Créer une excitation d'énergie $E$, ou en détruire une d'énergie $-E$, c'est la même opération. Les niveaux vont donc par paires, $+E$ et $-E$, chacun étant le reflet de l'autre. Que se passe-t-il **exactement à zéro**&nbsp;? Le niveau est son propre reflet. Moitié électron, moitié trou&nbsp;:

<p>$$\hat\gamma=\hat\gamma^\dagger$$</p>

C'est la définition de Majorana. Et s'il n'y a qu'**un seul** niveau à zéro, il est prisonnier. Pour quitter zéro, il lui faudrait un partenaire de l'autre côté. Il n'en a pas. On peut tordre le fil, le salir, changer le champ&nbsp;: il reste à zéro.

### Une chaîne de demi-perles

Où trouver un niveau solitaire&nbsp;? En 2001, Alexei Kitaev en donne une recette que l'on peut dessiner.

Prenons une rangée de sièges, comme au chapitre précédent. Sur chaque siège, il peut y avoir un électron ou non. Prenons au mot la formule de Majorana, et coupons chaque siège en deux moitiés, $\hat\gamma\_1$ et $\hat\gamma\_2$. Pour l'instant, ce n'est qu'un jeu d'écriture. Chaque siège est un fil à deux perles&nbsp;:

(● ●) (● ●) (● ●) (● ●)

Les perles ne restent pas seules&nbsp;: elles se lient par deux, pour gagner de l'énergie. Il y a deux façons de le faire. La première est celle du dessin&nbsp;: chaque perle se lie à sa jumelle, sur le même siège. C'est un isolant banal.

Dans certains supraconducteurs, une perle peut aussi se lier à sa **voisine du siège d'à côté**&nbsp;:

● (● ●) (● ●) (● ●) ●

Comptez. Toutes les perles du milieu sont mariées. **Il en reste une à chaque bout.**

Elles ne sont liées à rien, donc elles ne coûtent aucune énergie. Ensemble, ces deux moitiés forment un siège complet, qui peut contenir un électron. Mais cet électron n'est nulle part&nbsp;: une moitié à gauche, une moitié à droite, et rien entre les deux.

<div class="dyn-fig">
<div class="fig-titre">Une perle à chaque bout</div>
<div class="tq-kitaev"></div>
<p class="dyn-cap">En haut, les perles et leurs liens. La taille des disques roses est la répartition du niveau de plus basse énergie. En bas, tous les niveaux, calculés exactement pour une chaîne de quatorze sièges. Faites varier le rapport entre les deux sortes de liens.</p>
</div>

Tant que les liens entre voisins l'emportent, les deux niveaux du milieu sont collés à zéro. Quand les liens s'égalisent, le gap se ferme, et les moitiés se rejoignent. Comme pour un nœud, on ne peut pas les faire disparaître **doucement**. Il faut passer par la catastrophe.

Coupez la chaîne au milieu&nbsp;: vous obtenez deux chaînes, et quatre perles seules. Cela vous rappelle quelque chose&nbsp;? C'est l'aimant de la [partie&nbsp;22](../monopoles/), que l'on casse sans jamais isoler un pôle. **Les moitiés d'électron vont toujours par deux.**

<div class="encadre">
<div class="encadre-titre">Les a-t-on vues&nbsp;?</div>

La recette pratique&nbsp;: un fil semi-conducteur, posé sur un supraconducteur, dans un champ magnétique. En 2012, à Delft, on observe au bout d'un tel fil un signal à énergie nulle, comme prévu. L'enthousiasme est immense. Mais de simples défauts du fil savent imiter ce signal. En 2018, un article annonce la preuve définitive. En 2021, il est **retiré**, faute de rigueur dans l'analyse des données. En 2025, Microsoft présente une puce fondée sur ces moitiés. La revue qui publie l'article précise qu'il ne constitue pas une preuve de leur présence, et le débat continue.

Retenez l'état des lieux&nbsp;: une idée très solide, des indices, et aucune preuve admise par tous. C'est aussi à cela que ressemble la science pendant qu'elle se fait.

</div>

## Tresser des moitiés

### Un bit que personne ne peut lire

Pourquoi tant d'efforts, et tant d'argent&nbsp;? À cause d'un compte étrange.

Deux moitiés font un siège, et un siège a deux états&nbsp;: vide ou occupé. Quatre moitiés font deux sièges, donc quatre états. Avec $2n$ moitiés, il y a $2^n$ états. Chaque moitié compte donc pour $\sqrt2$&nbsp;état. Aucun objet ordinaire ne possède $\sqrt2$&nbsp;état&nbsp;: c'est le signe que l'information n'est dans aucune moitié, mais **entre** elles.

Regardez une moitié d'aussi près que vous voulez&nbsp;: vous ne saurez pas si le siège est occupé. Une poussière, une vibration, un photon égaré ne le sauront pas non plus. Or c'est exactement ce qui détruit les ordinateurs quantiques&nbsp;: l'environnement qui regarde. Ici, il n'y a rien à regarder.

### Un quart de tour

Il faut tout de même pouvoir agir sur cette information. Échangeons donc deux moitiés, en les promenant l'une autour de l'autre. La moitié&nbsp;1 prend la place de la moitié&nbsp;2. La moitié&nbsp;2 prend celle de la moitié&nbsp;1, **au signe près**. Pourquoi un signe&nbsp;? Parce que le contenu du siège est donné par le produit ${\mathrm{i}}\hat\gamma\_1\hat\gamma\_2$, et que l'échange ne doit pas le changer. Or deux fermions que l'on permute changent de signe. Il faut donc en remettre un&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Échanger deux moitiés</div>

<p>$$\hat\gamma_1\to\hat\gamma_2\qquad\qquad\hat\gamma_2\to-\hat\gamma_1$$</p>

</div>

Regardez cette formule comme si $\hat\gamma\_1$ et $\hat\gamma\_2$ étaient les deux axes d'une feuille. C'est une rotation d'un **quart de tour**.

Avec les anyons du chapitre précédent, un échange faisait tourner une flèche. Deux échanges s'ajoutaient, dans n'importe quel ordre. Ici, échanger 1 et 2 est un quart de tour autour d'un axe. Échanger 2 et 3 est un quart de tour autour d'**un autre axe**. Prenez un livre, faites-lui faire un quart de tour vers l'avant puis un quart de tour sur le côté. Recommencez dans l'autre ordre. Il n'est pas dans la même position. **L'ordre compte**, comme pour les messagers de la [partie&nbsp;20](../tqc17/).

<div class="dyn-fig">
<div class="fig-titre">Calculer avec une tresse</div>
<div class="tq-tresses"></div>
<p class="dyn-cap">À gauche, l'histoire de quatre moitiés, le temps allant vers le haut. À droite, l'état du système, un point sur une sphère&nbsp;: tout en haut, les deux sièges sont vides&nbsp;; tout en bas, ils sont occupés. En tirets, l'axe du dernier quart de tour. Comparez «&nbsp;1-2 puis 2-3&nbsp;» avec «&nbsp;2-3 puis 1-2&nbsp;»&nbsp;: les deux points sont différents, même si le pourcentage est le même. Ajoutez un échange 2-3 à chaque tresse, et il ne le sera plus.</p>
</div>

Dans l'animation, les électrons n'entrent et ne sortent que par paires. Avec quatre moitiés, les deux sièges sont donc vides ensemble ou occupés ensemble&nbsp;: deux états, un bit. Partez de «&nbsp;vides&nbsp;», et comparez deux tresses de trois échanges. Avec 1-2, 2-3, 2-3, on finit à coup sûr avec des sièges occupés. Avec 2-3, 1-2, 2-3, c'est une chance sur deux. Les mêmes échanges, dans un autre ordre&nbsp;: un autre résultat.

Un programme serait donc une tresse. Et une tresse ne craint pas les tremblements&nbsp;: que les fils ondulent un peu ne change rien, seul compte **qui est passé devant qui**. L'ordinateur ne ferait pas moins d'erreurs parce qu'on le protège mieux. Il en ferait moins parce qu'une tresse ne se défait pas toute seule.

<div class="exercice">
<div class="exercice-titre">Combien de fois faut-il échanger les moitiés 1 et 2 pour revenir à l'état de départ&nbsp;?</div>

<details class="solution">
<summary>Réponse</summary>

Un échange est un quart de tour. Il en faut donc quatre, à une phase commune près. Après deux échanges, soit un tour complet de l'une autour de l'autre, $\hat\gamma\_1$ et $\hat\gamma\_2$ ont tous les deux changé de signe. Une promenade qui ramène chaque objet exactement à sa place a tout de même changé l'état. C'est la marque d'un monde plat, celui de la [partie&nbsp;10](../tqc10/).

</details>

</div>

## À retenir

1. Une particule qui est sa propre antiparticule est décrite par un champ réel, et ne porte aucune charge.
2. L'équation de Dirac a des solutions réelles. L'électron est fait de deux d'entre elles, et sa charge est la rotation de l'une dans l'autre.
3. Doublez un neutrino gaucher&nbsp;: il devient droitier. C'est soit un inconnu (Dirac), soit l'antineutrino (Majorana).
4. La différence s'efface quand la masse est négligeable. La meilleure épreuve est la double bêta sans neutrinos, que l'on n'a pas vue.
5. Dans un supraconducteur, un niveau solitaire d'énergie nulle est son propre reflet, et rien de local ne peut le déplacer.
6. Échanger deux moitiés est un quart de tour. L'ordre des échanges compte&nbsp;: une tresse calcule.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Le neutrino n'est pas «&nbsp;forcément&nbsp;» un Majorana parce qu'il est neutre. Le neutron est neutre, et l'antineutron est bien différent&nbsp;: leurs quarks ont des charges.
- Le photon et le Higgs sont leurs propres antiparticules, mais ce ne sont pas des Majorana. Ce nom est réservé aux particules de matière, les fermions.
- Une moitié d'électron, au bout d'un fil, n'est pas une particule de Majorana au sens du neutrino. Elle ne se déplace pas librement, et ce n'est même pas un fermion&nbsp;: c'est un anyon d'une sorte plus riche.
- Ces tresses ne suffisent pas à faire tous les calculs&nbsp;: des quarts de tour ne donnent qu'un nombre fini de positions. Il faudrait ajouter une opération moins bien protégée.
- «&nbsp;Aucun signal&nbsp;» n'est pas «&nbsp;le neutrino est de Dirac&nbsp;».

</div>

**Et maintenant&nbsp;?** La même équation, écrite par un homme qui a disparu, décrit peut-être un fantôme qui traverse la Terre et peut-être le bout d'un fil. Dans les deux cas, nous ne savons pas encore. C'est une bonne façon de finir&nbsp;: la théorie des champs n'est pas un monument, c'est un chantier. Il est temps de prendre du recul et de regarder tout le chemin d'un seul coup. Vous verrez qu'il n'y avait que six idées. C'est le [bilan](../bilan/).

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../hall/">‹ Partie 23</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../bilan/">Bilan ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/majorana.js"></script>
<script type="module" src="/js/tqc/majorana3d.js"></script>

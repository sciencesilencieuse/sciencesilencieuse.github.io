+++
title = "Analyse en composantes principales"
date = 2021-03-06T14:20:50+01:00
weight = 6
csscommun = ["maths.css", "dyn.css", "tqc.css", "acp.css"]
+++

# Analyse en composantes principales

L'analyse en composantes principales fait parler les statistiques. Elle soutire un à un les secrets d'un jeu de données, du plus important au plus anodin.

{{< youtube-plus id="sRMplEDuEig" ratio="16x9" width="800px" rounded=true shadow=true >}}

<br>

L'ACP est une technique d'**apprentissage automatique non supervisé**. *Apprentissage automatique*&nbsp;: l'algorithme extrait lui-même d'une montagne de données de quoi accomplir sa tâche. *Non supervisé*&nbsp;: personne ne lui a étiqueté les données à l'avance. Il ne peut compter que sur lui-même pour organiser les informations.

Les données sont un tableau. Chaque ligne est un **individu** (un athlète, un département, une image), chaque colonne une **variable** numérique (un temps au 100 mètres, un taux de chômage, un pixel).

## Une ombre bien choisie

Avec deux variables, chaque individu est un point du plan. Avec trois, un point de l'espace. Avec cinquante, c'est un point d'un espace à cinquante dimensions, et plus personne n'y voit rien. Il faut **projeter**&nbsp;: regarder l'ombre du nuage sur une droite ou sur un plan. Mais toutes les ombres ne se valent pas.

<div class="dyn-fig">
<div class="fig-titre">L'ombre d'une banane</div>
<div class="acp-ombre"></div>
<p class="dyn-cap">Faites glisser pour tourner l'objet. La jauge mesure ce que l'ombre garde de son étalement, et le trait orange marque le maximum possible.</p>
</div>

Éclairée par le bout, une banane est une tache ronde. Éclairée par le flanc, elle ne laisse plus de doute. L'ACP trouve à coup sûr cette meilleure ombre&nbsp;: celle où les points restent **le plus étalés possible**.

## Trouver l'axe

Prenons 200 individus décrits par 2 variables, et cherchons la droite qui les résume le mieux. On place l'origine au centre du nuage. L'étalement total s'appelle l'**inertie**&nbsp;: c'est la moyenne des carrés des distances à l'origine, une variance à plusieurs dimensions.

<div class="dyn-fig">
<div class="fig-titre">Tournez l'axe</div>
<div class="acp-axe"></div>
<p class="dyn-cap">En vert, les projections sur l'axe. En orange, ce que la projection fait perdre. Dessous, la part d'inertie gardée selon l'inclinaison de l'axe.</p>
</div>

Pour chaque point, Pythagore relie trois longueurs&nbsp;: la distance à l'origine, qui ne dépend pas de l'axe, la distance verte le long de l'axe, et la distance orange à l'axe. **Rendre les vertes les plus grandes possible, c'est donc rendre les oranges les plus petites possible.** Le meilleur axe est à la fois celui qui étale le plus et celui qui passe au plus près des points.

<div class="bloc bloc-def">
<div class="bloc-titre">Composantes principales</div>

La **première composante principale** est la combinaison des variables qui donne l'axe où les données projetées ont la plus grande variance. La deuxième fait de même avec ce qui reste, perpendiculairement à la première. Et ainsi de suite.

- Le **score** d'un individu est sa coordonnée sur l'axe.
- La **charge** d'une variable est son poids dans la recette de l'axe.

</div>

On peut alors oublier les derniers axes, les moins informatifs&nbsp;: on a **réduit la dimension** du jeu de données. Voyons à quoi cela sert, sur quatre tableaux très différents.

## Le décathlon

Les individus sont les 28 athlètes classés aux Jeux d'Athènes en 2004, et les variables leurs résultats aux dix épreuves. Des secondes, des mètres&nbsp;: pour que chaque épreuve ait la même influence, on **centre et on réduit** chaque colonne. On soustrait la moyenne, puis on divise par l'écart-type.

Regardons d'abord les **corrélations** entre épreuves.

<div class="dyn-fig">
<div class="fig-titre">Les épreuves deux à deux, Athènes 2004</div>
<div class="acp-matrice"></div>
<p class="dyn-cap">Rouge&nbsp;: les deux résultats montent ensemble. Bleu&nbsp;: l'un monte quand l'autre descend. Le 100 m et la longueur sont en bleu, car un bon temps est un petit temps.</p>
</div>

Tout est là, mais en vrac. L'ACP sert à grouper et à ordonner ces informations. Ici, les deux premières composantes suffisent à expliquer 55&nbsp;% de l'inertie&nbsp;: plus de la moitié de la variabilité des athlètes tient dans un plan.

<div class="dyn-fig">
<div class="fig-titre">Dix épreuves dans un plan</div>
<div class="acp-decathlon"></div>
<p class="dyn-cap">Une flèche donne la corrélation d'une épreuve avec chaque axe. Les barres du haut servent de menu pour passer d'une composante à l'autre.</p>
</div>

À Athènes, les épreuves à contribution négative sur la première composante sont celles où une grande valeur est une mauvaise performance&nbsp;: les courses. Cet axe mesure donc la **performance globale**. Pour s'en assurer, affichez les points et le rang, qui n'ont pas servi au calcul&nbsp;: la corrélation des points avec l'axe est de 0,97. Et les athlètes se rangent de gauche à droite, du dernier au premier.

Des flèches proches trahissent des épreuves corrélées. Deux groupes se dessinent&nbsp;: la vitesse, et les lancers (avec la hauteur). Ils sont presque perpendiculaires, donc presque indépendants. En caricaturant fortement, la deuxième composante distingue les costauds peu endurants des moins forts infatigables. D'où quatre cadrans&nbsp;: rapides ou lents, costauds ou pas. Et, ô surprise, pour marquer le plus de points, il faut être à la fois rapide et costaud.

Passez à Tokyo. Les axes ont **tourné**&nbsp;: le premier est maintenant la vitesse, le deuxième les lancers, et la flèche des points se glisse entre les deux. Les conclusions n'ont pas changé. Ce qui compte est le plan, plus que les axes eux-mêmes. À Paris, en 2024, le javelot quitte le groupe des lancers. Méfiance toutefois&nbsp;: avec 18 athlètes, il suffit de quelques-uns pour déplacer une flèche.

## Les prénoms

Les individus sont cette fois les départements métropolitains, avec une seule Corse. Les variables sont les prénoms, par exemple les 1683 donnés plus de 500 fois entre 2000 et 2020. Leur valeur est la part des naissances du département qui ont reçu ce prénom. Un prénom est donc un vecteur à 95 coordonnées, c'est-à-dire **une carte**. Tapez *Alice* sous la figure&nbsp;: 0,73&nbsp;% des prénoms donnés en Lozère, 0,15&nbsp;% en Corse.

Comme les variables sont réduites, un prénom rare compte autant qu'un prénom courant. On étudie les inégalités de répartition, et l'ACP mettra en avant les départements qui ont des goûts bien à eux.

<div class="dyn-fig acp-large">
<div class="fig-titre">Ce que disent les prénoms</div>
<div class="acp-prenoms">
<div class="acp-txt" data-jeu="2000" data-k="1" data-plus="93" data-titre="grandes villes contre campagnes"><p>Le premier axe oppose les zones les plus urbanisées, Seine-Saint-Denis en tête, aux zones plus rurales. Il explique à lui seul près de 30&nbsp;% de l'inertie.</p><p>Une partie de cet axe est un piège. L'Insee ne publie pas un prénom donné moins de trois fois dans l'année dans un département. En Lozère, seuls les prénoms très courants survivent&nbsp;: les petits départements se ressemblent donc aussi parce qu'ils sont petits.</p></div>
<div class="acp-txt" data-jeu="2000" data-k="2" data-plus="20" data-titre="le Sud-Est et la Corse contre le Nord-Ouest"><p>Le deuxième axe allie principalement la Corse, la Seine-Saint-Denis et le Sud contre Paris et le Nord-Ouest. D'un côté Anthony, Sarah et Nicolas, de l'autre Apolline, Capucine et Garance.</p></div>
<div class="acp-txt" data-jeu="2000" data-k="3" data-plus="93" data-titre="Paris et sa banlieue contre la Méditerranée"><p>La région parisienne, où se concentrent des prénoms d'Afrique de l'Ouest, s'oppose au littoral méditerranéen et à ses prénoms aux accents italiens&nbsp;: Giulia, Sandro, Ezio.</p><p>La Lozère et la Creuse à côté de Paris&nbsp;? C'est encore l'effet des petits effectifs&nbsp;: il leur manque les mêmes prénoms.</p></div>
<div class="acp-txt" data-jeu="2000" data-k="4" data-plus="93" data-titre="des prénoms marqués socialement"><p>La composante 4 est tirée par Paris. S'y opposent des prénoms marqués socialement&nbsp;: Alma, Joseph et Anouk d'un côté, Bryan, Jason et Kimberley de l'autre, plus fréquents au nord et à l'est de la capitale.</p></div>
<div class="acp-txt" data-jeu="2000" data-k="5" data-plus="29" data-titre="l'Ouest contre l'Est"><p>L'axe 5 présente un gradient Est-Ouest. Les prénoms bretons (Ewen, Maiwenn, Yuna) font face aux prénoms turcs d'Alsace (Emre, Aylin, Enes), où s'est installée une forte immigration venue de Turquie.</p></div>
<div class="acp-txt" data-jeu="2000" data-k="6" data-plus="20" data-titre="la Corse et le Nord"><p>Une composante où la Corse tire, rejointe par le Nord et la Picardie. Un attelage sans logique apparente. La composante suivante y mettra bon ordre.</p></div>
<div class="acp-txt" data-jeu="2000" data-k="7" data-plus="20" data-titre="les bouts de la France"><p>Corse, Bretagne, Alsace et Moselle&nbsp;: les régions à forte identité, réunies contre tout ce qui les sépare. En physique, on parlerait d'un moment quadrupolaire.</p></div>
<div class="acp-txt" data-jeu="2000" data-k="8" data-plus="64" data-titre="le Pays basque"><p>Les Basques sont à l'honneur sur la 8<sup>e</sup> dimension, avec Maylis, Amaya et Naïa. Chaque région finit par avoir son axe.</p></div>
<div class="acp-txt" data-jeu="1900" data-k="1" data-plus="45" data-titre="Maurice et Suzanne contre Marie et Joseph"><p>D'un côté le Bassin parisien et ses prénoms à la mode, Maurice, Robert, Suzanne. De l'autre Marie, Joseph et Anna, en Bretagne, en Alsace, dans le sud du Massif central et en Corse.</p><p>Cette carte ressemble beaucoup à une autre, bien connue des historiens&nbsp;: celle de la pratique religieuse. L'ACP n'a pourtant reçu que des prénoms. En gris, des départements qui n'existaient pas encore.</p></div>
<div class="acp-txt" data-jeu="1900" data-k="2" data-plus="81" data-titre="le Midi contre la Bretagne et l'Est"><p>Élie, Noélie et Gabriel au sud, Eugène, Anne et Bernadette en Bretagne et en Alsace.</p></div>
<div class="acp-txt" data-jeu="1900" data-k="3" data-plus="20" data-titre="la Corse contre le bocage"><p>Jacques, Simon et Antoinette d'un côté, Albert, Gustave et Ernestine de l'autre, en Vendée et en Mayenne.</p></div>
<div class="acp-txt" data-jeu="1900" data-k="4" data-plus="67" data-titre="l'Alsace et la Moselle"><p>Trois départements allemands jusqu'en 1918, avec Charles, Odile, Frédéric et Oscar. L'axe dessine l'ancienne frontière.</p></div>
<div class="acp-txt" data-jeu="1920" data-k="1" data-plus="45" data-titre="la mode contre la tradition"><p>Les prénoms ont changé, pas la carte. Le Bassin parisien adopte Serge, Michel et Jacqueline. La Corse, l'Alsace, la Bretagne et la Haute-Loire restent fidèles à Marie, Joseph et Louise.</p></div>
<div class="acp-txt" data-jeu="1920" data-k="2" data-plus="67" data-titre="l'Alsace et la Moselle contre le Midi"><p>Les trois départements de l'Est, redevenus français, gardent leurs prénoms&nbsp;: Brigitte, Adolphe, Xavier.</p></div>
<div class="acp-txt" data-jeu="1946" data-k="1" data-plus="76" data-titre="les prénoms neufs contre les anciens"><p>Philippe, Nathalie et Sylvie sont déjà très en vogue en Normandie et en Champagne, pendant que le Cantal et la Lozère en sont encore à André, Georgette et Simone. L'axe montre une mode en train de se répandre.</p></div>
<div class="acp-txt" data-jeu="1946" data-k="2" data-plus="20" data-titre="les frontières contre le Sud-Ouest intérieur"><p>Corse, Alsace, Moselle, Marseille&nbsp;: Mario, Anna et Nicolas, contre Michel, Alain et Monique.</p></div>
<div class="acp-txt" data-jeu="1946" data-k="3" data-plus="35" data-titre="la Bretagne"><p>Loïc, Maryvonne, Yannick&nbsp;: les prénoms bretons ont désormais leur axe.</p></div>
<div class="acp-txt" data-jeu="1966" data-k="1" data-plus="93" data-titre="la ville prend la tête"><p>L'axe a pivoté&nbsp;: il sépare maintenant la région parisienne du Massif central et du Gers. Dans les campagnes, Sylvie, Thierry et Nathalie, les prénoms de la génération précédente. Dans les villes, des prénoms plus divers, comme Mehdi, Axelle ou Jérémy.</p></div>
<div class="acp-txt" data-jeu="1966" data-k="2" data-plus="13" data-titre="la Méditerranée et l'Alsace contre l'Ouest"><p>Marseille, la Corse et Strasbourg d'un côté, la Mayenne, la Vendée et la Sarthe de l'autre, pays de Mickaël et de Ludovic.</p></div>
<div class="acp-txt" data-jeu="1966" data-k="3" data-plus="29" data-titre="la Bretagne"><p>Gildas, Nolwenn, Erwan&nbsp;: le renouveau des prénoms bretons saute aux yeux.</p></div>
<div class="acp-txt" data-jeu="1986" data-k="1" data-plus="93" data-titre="grandes villes contre campagnes"><p>L'axe des années 2000 est en place. Le biais aussi&nbsp;: les petits départements se ressemblent en partie parce que leurs prénoms rares ne sont pas publiés.</p></div>
<div class="acp-txt" data-jeu="1986" data-k="2" data-plus="20" data-titre="le Sud contre l'Ouest"><p>La Corse et le Midi contre les Pays de la Loire et la Normandie.</p></div>
<div class="acp-txt" data-jeu="1986" data-k="3" data-plus="62" data-titre="Jennifer et Brandon"><p>Le Pas-de-Calais, la Picardie et les Ardennes adoptent des prénoms américains, entendus dans les séries télévisées. La Bretagne et Paris choisissent Hugo, Anna et Léna.</p></div>
<div class="acp-txt" data-jeu="2016" data-k="1" data-plus="93" data-titre="grandes villes contre campagnes"><p>Dix ans de plus, et le même premier axe. Ces données récentes sont moins fines&nbsp;: l'Insee arrondit désormais tous les effectifs à un multiple de 5.</p></div>
<div class="acp-txt" data-jeu="2016" data-k="2" data-plus="20" data-titre="le Sud-Est contre l'Ouest"><p>Suzanne, Achille et Hortense à l'ouest et à Paris, Giulia, Luna et Enzo au sud-est. Les prénoms anciens sont redevenus une mode.</p></div>
</div>
<p class="dyn-cap">Les barres servent de menu&nbsp;: une par composante. Touchez un prénom pour voir sa carte, ou un département pour décomposer son score. La loupe agrandit Paris et la petite couronne.</p>
</div>

Changez d'époque. Le premier axe d'avant 1914 n'est pas celui d'aujourd'hui&nbsp;: à Marie et Joseph contre Maurice et Suzanne succède la ville contre la campagne.

Un plan permet de voir deux axes à la fois. La couleur d'un prénom indique où il est le plus fréquent.

<div class="dyn-fig acp-large">
<div class="fig-titre">1683 prénoms, 2000-2020</div>
<div class="acp-nuage"></div>
<p class="dyn-cap">Agrandissez, puis faites glisser le plan. De nouveaux prénoms apparaissent quand la place le permet.</p>
</div>

## Les axes qui tiraillent territorialement la France

Un autre exemple sur le modèle de celui des prénoms.

L'idée, ici, est de récupérer toute une série de données départementales disparates sur le [site de l'Insee](https://www.insee.fr/fr/statistiques?taille=100&debut=0&idprec=2012683&categorie=4&geo=COMPRD-1) pour voir si les composantes principales font ou non ressurgir une géographie identifiable de ce brouillard de chiffres. On peut alors s'amuser à balbutier des interprétations pour ces axes de différenciation territoriaux et probablement irriter ainsi fortement tout sociologue un tant soit peu éduqué. C'est la magie même de l'ACP de permettre à un quidam de se prendre pour un sociologue...

Cherchant à étudier la variabilité entre départements, à faire ressortir leurs spécificités, on choisit ici de n'avoir que des données sous forme de taux quitte à rendre relatives certaines données brutes en divisant par la population du département. Certes, un vecteur associant les variables non relatives aurait probablement constitué la 1<sup>re</sup> composante principale puisque la démographie explique alors une large part de la variance, et comme chaque composante est orthogonale aux suivantes, cela aurait peut-être éliminé ce biais dès la 2<sup>e</sup> composante... Mais autant s'en débarrasser dans les données pour éviter toute confusion.

Un tableau de 96 lignes (les départements métropolitains) et 49 variables statistiques constitue les données de base ([accès au fichier](/tableau_insee.csv)). Puis on standardise&nbsp;: chaque série de 96 valeurs est centrée et réduite. Une variable est une carte, et une carte est un vecteur à 96 dimensions.

<div class="encadre pieges">
<div class="encadre-titre">Une correction</div>

Dans la première version de cette page, cinq colonnes étaient restées en effectifs bruts&nbsp;: les médecins, les trois fonctions publiques et les bovins. Paris et le Nord y brillaient surtout par leur taille. Elles sont maintenant divisées par la population. Les trois premiers axes et le cinquième n'en sont presque pas affectés, le quatrième et le sixième bougent un peu, et le septième disparaît. Le bouton «&nbsp;Sans la correction&nbsp;» montre l'ancien calcul.

</div>

<div class="dyn-fig acp-large">
<div class="fig-titre">La France, axe par axe</div>
<div class="acp-france">
<div class="acp-txt" data-jeu="tableau" data-k="1" data-plus="75" data-titre="ville contre campagne"><p>Cette composante semble opposer les départements dont la population vit pour une large part en ville aux départements plus ruraux.</p><p>Les marqueurs de l'urbanité sont bien opposés à ceux de la ruralité. Les différences de mode de vie entre ces environnements semblent donc responsables du plus gros de la distinction entre départements (du moins pour le lot de variables choisies qui sont malgré tout très disparates).</p></div>
<div class="acp-txt" data-jeu="tableau" data-k="2" data-plus="75" data-titre="riches contre pauvres"><p>Après l'opposition ville-campagne, l'axe sur lequel les valeurs des départements s'étalent le plus semble correspondre à une dimension socio-économique. La répartition des richesses sur le territoire serait donc loin d'être homogène à l'échelle des départements&nbsp;; certains concentrent les marqueurs de richesse quand d'autres accumulent les stigmates de la pauvreté.</p></div>
<div class="acp-txt" data-jeu="tableau" data-k="3" data-plus="75" data-titre="ouvriers contre artisans et commerçants"><p>La troisième composante matérialise une opposition géographique entre le Nord et le Sud (avec Paris dans le camp du Sud) grâce à un axe allant des ouvriers aux artisans/commerçants. Les agents des collectivités territoriales, une fois comptés par habitant, rejoignent le camp du Sud.</p></div>
<div class="acp-txt" data-jeu="tableau" data-k="4" data-plus="75" data-titre="Paris contre le reste"><p>La quatrième composante distingue principalement positivement Paris avec de forts taux de fonctionnaires, de médecins et de mariages de même sexe, et des petits taux de voitures par ménage et d'employés. Le contraste est maximal avec la Corse, l'Ain et la Haute-Savoie, où les artisans et les voitures sont nombreux.</p></div>
<div class="acp-txt" data-jeu="tableau" data-k="5" data-plus="93" data-titre="Mélenchon et Lassalle contre Zemmour et Le Pen"><p>La cinquième composante semble très politique avec un axe allant de Mélenchon-Lassalle à Zemmour-Le Pen. Le vote protestataire semble ainsi se polariser territorialement. L'urbanité de la Seine-Saint-Denis en soutien de Mélenchon allié au Sud-Ouest rural de Lassalle contre un vote d'extrême droite plus à l'Est.</p><p>Paris score bizarrement très fort négativement bien que le vote pour l'extrême droite y soit plus rare qu'ailleurs. Touchez Paris sur la carte pour décomposer son score&nbsp;: chaque valeur réduite est multipliée par la charge de sa variable, et la somme donne le score, environ −4. On voit ainsi que les variables politiques ne sont pas celles qui tirent Paris de ce côté. Ce sont les revenus du patrimoine, les poursuites pénales et le niveau de vie.</p></div>
<div class="acp-txt" data-jeu="tableau" data-k="6" data-plus="23" data-titre="droite historique contre le reste"><p>La sixième composante oppose bizarrement le vote Pécresse aux mariages et à l'école privée... Et fait ressortir géographiquement le centre par rapport aux bords.</p><p>En comparant la carte du vote Pécresse à celle du taux de mariage, on observe bien une très légère complémentarité mais cela n'a rien de concluant et c'est confirmé par la corrélation de −0,063 entre les deux variables. On ne peut pas vraiment se contenter des extrémités de l'axe pour tenter une interprétation.</p><p>L'attelage leader de cette composante est pour le moins curieux&nbsp;: la Creuse et le Cantal avec les Hauts-de-Seine et les Yvelines&nbsp;! Mais les variables qui tirent leurs scores sont en bonne partie différentes. Un vote Pécresse en 2022 relativement plus fort qu'ailleurs semble d'ailleurs le seul vrai point commun. On peut hasarder quelques hypothèses sociologiques de bistrot. La composante semble agglomérer une France rurale âgée au tissu social distendu (plus de morts, moins de mariages) votant plus qu'ailleurs pour la droite historique. Et elle lui adjoint deux départements (Hauts-de-Seine et Yvelines) abritant une haute bourgeoisie plus dense qu'ailleurs ayant pour seul point commun notable de voter pour cette même droite.</p></div>
<div class="acp-txt" data-jeu="tableau" data-k="7" data-plus="2A" data-titre="un mirage"><p>Avant la correction, cette composante avait pour pôles la proportion d'écoles privées d'un côté et les mariages de même sexe de l'autre. «&nbsp;Religieux contre mariage pour tous&nbsp;»&nbsp;: l'histoire était belle. Elle était fausse.</p><p>Diviser cinq colonnes par la population a suffi à la faire disparaître. Et la corrélation directe entre les deux variables est <i>positive</i>, +0,2&nbsp;: les mariages de même sexe sont plutôt un peu plus fréquents là où l'école privée est forte. Cet axe ne pèse que 2,4&nbsp;%, moins que ce que donnerait le hasard. Il ne faut rien lui faire dire.</p></div>
<div class="acp-txt" data-jeu="tableau" data-k="8" data-plus="75" data-titre="du bruit"><p>Encore sous le niveau du hasard. Les variables se combinent comme elles peuvent.</p></div>
<div class="acp-txt" data-jeu="brut" data-k="1" data-plus="75" data-titre="ville contre campagne"><p>Le même axe, renforcé par les effectifs bruts&nbsp;: le nombre de fonctionnaires et de médecins mesure ici surtout la population.</p></div>
<div class="acp-txt" data-jeu="brut" data-k="2" data-plus="75" data-titre="riches contre pauvres"><p>Axe inchangé. Il ne dépendait pas des colonnes fautives.</p></div>
<div class="acp-txt" data-jeu="brut" data-k="3" data-plus="75" data-titre="ouvriers contre artisans et commerçants"><p>Les artisans y tiennent le premier rang. Après correction, ils partagent l'affiche avec les fonctionnaires territoriaux.</p></div>
<div class="acp-txt" data-jeu="brut" data-k="4" data-plus="75" data-titre="Paris, et les départements peuplés"><p>Derrière Paris viennent le Nord, le Pas-de-Calais et la Seine-Maritime. Leur point commun&nbsp;? Beaucoup d'habitants, donc beaucoup de fonctionnaires hospitaliers. L'axe mesurait en partie la taille.</p></div>
<div class="acp-txt" data-jeu="brut" data-k="5" data-plus="93" data-titre="Mélenchon et Lassalle contre Zemmour et Le Pen"><p>Presque exactement le même axe qu'après correction.</p></div>
<div class="acp-txt" data-jeu="brut" data-k="6" data-plus="23" data-titre="droite historique contre le reste"><p>Un axe proche de celui d'après correction&nbsp;: les scores sont corrélés à 0,89.</p></div>
<div class="acp-txt" data-jeu="brut" data-k="7" data-plus="15" data-titre="religieux contre mariage pour tous ?"><p>C'est l'axe de la première version, avec l'école privée d'un côté et les mariages de même sexe de l'autre. Il ne survit pas à la correction. Comparez avec «&nbsp;Mes 49 variables&nbsp;».</p></div>
<div class="acp-txt" data-jeu="insee" data-k="1" data-plus="75" data-titre="ville contre campagne, encore"><p>Un tableau tout neuf de 51 indicateurs&nbsp;: recensement de 2023, revenus de 2023, naissances de 2024, créations d'entreprises de 2025... Et le même premier axe, avec le même poids. Les transports en commun et les diplômes d'un côté, la maison chauffée au bois de l'autre.</p></div>
<div class="acp-txt" data-jeu="insee" data-k="2" data-plus="75" data-titre="les usines et les familles contre les vacances"><p>D'un côté des départements jeunes, ouvriers, aux familles nombreuses et aux logements sociaux&nbsp;: Seine-Saint-Denis, Pas-de-Calais, Aisne. De l'autre la résidence secondaire, l'artisan, le camping et le patrimoine&nbsp;: Corse, Alpes, Côte d'Azur, avec Paris.</p><p>On y retrouve l'axe 3 du premier tableau, ouvriers contre artisans, monté d'un rang.</p></div>
<div class="acp-txt" data-jeu="insee" data-k="3" data-plus="85" data-titre="l'Ouest prospère contre la pauvreté"><p>Et voilà «&nbsp;riches contre pauvres&nbsp;», passé du 2<sup>e</sup> au 3<sup>e</sup> rang. La pauvreté, les minima sociaux et le chômage marquent la Seine-Saint-Denis, la Corse et le Languedoc. La Vendée, la Loire-Atlantique et l'Ain sont à l'opposé, avec leurs usines et leurs pacs.</p></div>
<div class="acp-txt" data-jeu="insee" data-k="4" data-plus="2A" data-titre="les murs anciens contre les nouveaux arrivants"><p>Paris et la Creuse dans le même camp&nbsp;! Leur point commun&nbsp;: des logements d'avant 1919, plus souvent vacants qu'ailleurs, et des habitants qui vont travailler à pied. En face, la Corse-du-Sud, les Landes et le Var, où l'on vient s'installer. Paris tire l'axe presque seul, avec un score de près de −12.</p></div>
<div class="acp-txt" data-jeu="insee" data-k="5" data-plus="75" data-titre="au ras du bruit"><p>À 4,4&nbsp;%, cette composante ne dépasse plus le hasard. L'axe politique du premier tableau ne peut pas apparaître ici&nbsp;: l'Insee ne publie pas de résultats électoraux. Une ACP ne trouve que ce qu'on lui donne.</p></div>
<div class="acp-txt" data-jeu="equip" data-k="1" data-plus="75" data-titre="le spécialiste contre la déchèterie"><p>Cette fois, 163 types de commerces, de services et d'équipements, comptés par habitant en 2025. Pas un revenu, pas un âge, pas un métier. Et l'opposition entre ville et campagne revient en tête&nbsp;: pédiatres et dermatologues d'un côté, gendarmeries, terrains de sport et déchèteries de l'autre.</p></div>
<div class="acp-txt" data-jeu="equip" data-k="2" data-plus="75" data-titre="là où l'on sort contre là où l'on dort"><p>Restaurants, hôtels et boulangeries abondent à Paris, dans les Hautes-Alpes et en Corse, rapportés au nombre d'habitants. Ils manquent dans la grande banlieue et l'Oise, où l'on vit sans forcément consommer sur place. Les commerces y sont faits pour les visiteurs autant que pour les habitants.</p></div>
<div class="acp-txt" data-jeu="equip" data-k="3" data-plus="75" data-titre="Paris contre les pays où l'on bâtit"><p>Théâtres, lycées et centres de santé à Paris. Menuisiers, plâtriers et maçons dans les Alpes, le Var et les Landes.</p></div>
<div class="acp-txt" data-jeu="equip" data-k="4" data-plus="64" data-titre="la façade atlantique"><p>Le Pays basque, la Bretagne et la Vendée partagent agences d'intérim, banques et podologues. En face, la Seine-Saint-Denis et la Corse, avec leurs plombiers, leurs taxis et leurs épiceries.</p></div>
</div>
<p class="dyn-cap">Bleu et rouge&nbsp;: les deux bouts de l'axe. Le tiret orange est le niveau qu'atteindrait chaque composante si l'on mélangeait au hasard chaque colonne du tableau. Le numéro du bas est le rang de la composante.</p>
</div>

On constate que la 1<sup>re</sup> composante explique 36&nbsp;% de la variance et qu'arrivé à la 6<sup>e</sup>, on atteint 80&nbsp;% d'explication.

On peut renforcer l'interprétation du premier axe en vérifiant comment une nouvelle variable, la «&nbsp;part de la population vivant dans une unité urbaine en 2017&nbsp;» score sur un plan formé par les deux premières composantes.

<div class="dyn-fig acp-large">
<div class="fig-titre">Une variable supplémentaire</div>
<div class="acp-urbain"></div>
<p class="dyn-cap">Plus un département est bleu foncé, plus sa population est urbaine. Cette variable n'a pas servi au calcul des axes.</p>
</div>

La variable «&nbsp;population urbaine&nbsp;», représentée par une flèche rouge, a comme prévu une direction proche de la composante 1 et lui est donc fortement corrélée.

### Jusqu'où croire les axes&nbsp;?

Une ACP rend toujours des composantes, même quand il n'y a rien à voir. Et l'œil trouve toujours une histoire à raconter. Il existe un garde-fou simple. On mélange chaque colonne au hasard&nbsp;: les départements gardent des chiffres plausibles, mais tout lien entre variables est détruit. On refait l'ACP. C'est le **tiret orange** de la figure. Une composante qui ne le dépasse pas n'en dit pas plus que le hasard.

Le verdict est sévère. Dans mon tableau, les quatre premiers axes passent largement. Le cinquième et le sixième sont au ras du tiret. Le septième est dessous, et c'est justement celui qui n'a pas survécu à la correction.

### Bilan

À la louche, ou plutôt au godet d'une pelleteuse, les axes de séparation territoriaux (à l'échelle départementale) sont par ordre de pertinence&nbsp;:

1. Ville contre campagne
2. Riches contre pauvres
3. Ouvriers contre artisans/commerçants
4. Paris contre le reste
5. Vote radical de gauche et protestataire rural contre vote d'extrême droite (à prendre avec des pincettes)
6. Droite historique contre le reste (avec des pincettes plus longues)

Les deux autres tableaux confirment le premier axe sans discussion&nbsp;: ni les données, ni les années, ni les variables ne sont les mêmes, et il revient en tête avec la même carte. Les suivants changent de rang ou de visage selon ce que l'on mesure. **Les axes ne sont pas ceux de la France, mais ceux du tableau.**

## À vous de jouer avec l'Insee

L'Insee ouvre ses données à tous. Cette page peut lui poser la question directement, puis refaire l'ACP dans votre navigateur. Partez d'un mélange tout prêt, retirez des variables, ajoutez-en. Parmi les 235 types d'équipements, combien de boulodromes par habitant&nbsp;? Et votre prénom, de quel côté penche-t-il&nbsp;?

<div class="dyn-fig acp-large">
<div class="fig-titre">Votre propre analyse</div>
<div class="acp-labo"></div>
<p class="dyn-cap">Pour qu'un axe veuille dire quelque chose, gardez au moins une dizaine de variables, et pas dix fois la même sous des noms différents.</p>
</div>

Essayez «&nbsp;Logement&nbsp;», puis ajoutez les boulodromes ou un domaine skiable. Ou choisissez deux variables sans rapport, et regardez leur corrélation avec chaque axe.

## Les images

Une image de 8 × 8 pixels est une liste de 64 nombres, donc un point d'un espace à 64 dimensions. Voici 1797 chiffres écrits à la main. L'ordinateur reçoit les pixels, mais pas le nom du chiffre.

<div class="dyn-fig">
<div class="fig-titre">1797 images dans un plan</div>
<div class="acp-foule"></div>
<p class="dyn-cap">Chaque image est posée selon ses deux premières composantes. La couleur et le chiffre ont été ajoutés après le calcul.</p>
</div>

Les images d'un même chiffre se retrouvent en partie regroupées&nbsp;: les éléments distinctifs sont en bonne partie capturés dès les deux premières dimensions, sans que l'algorithme ait jamais su ce qu'est un chiffre.

Dans la base d'origine, chaque vecteur allume un seul pixel. L'ACP en propose une autre, où **chaque vecteur est lui-même une image**. Un chiffre est alors la somme de l'image moyenne et de ces images, chacune avec son coefficient. Et l'on peut s'arrêter en route.

<div class="dyn-fig">
<div class="fig-titre">Un chiffre en quelques nombres</div>
<div class="acp-chiffre"></div>
<p class="dyn-cap">Sous les deux images, les 8 premières composantes et leurs coefficients. On peut dessiner dans l'image de gauche, au doigt ou à la souris.</p>
</div>

Huit composantes portent les deux tiers de l'inertie. Malgré la division par 8 du nombre de dimensions, les chiffres restent pour la plupart reconnaissables&nbsp;! Dessinez autre chose qu'un chiffre, une croix par exemple&nbsp;: avec peu de composantes, l'ACP la déforme en une sorte de chiffre. Elle ne connaît que cela.

L'ACP sait aussi nettoyer. Le bruit se répand également dans toutes les directions, alors que les chiffres se concentrent sur quelques-unes. Garder les premières composantes, c'est garder les chiffres et jeter l'essentiel du bruit.

<div class="dyn-fig">
<div class="fig-titre">Filtrer le bruit</div>
<div class="acp-bruit"></div>
<p class="dyn-cap">Trop peu de composantes et les chiffres s'effacent. Trop, et le bruit revient. Cherchez l'erreur la plus petite.</p>
</div>

## Comment calcule-t-on les axes&nbsp;?

Terminons avec un peu d'algèbre linéaire. On range les données dans une matrice $M$, avec $n$ lignes (les individus) et $p$ colonnes (les variables), puis on centre et on réduit chaque colonne. On obtient $\tilde M$. La matrice de corrélation est alors
$$C = \frac{1}{n}\tilde M^{T}\tilde M.$$

<div class="bloc bloc-theo">
<div class="bloc-titre">Axes de l'ACP</div>

Les axes successifs de l'ACP sont les vecteurs propres de la matrice de corrélation $C$, rangés par valeurs propres décroissantes. La valeur propre $\lambda_k$ est la variance des scores sur l'axe $k$, et sa part d'inertie est ${\dfrac{\lambda_k}{p}}$.

</div>

<details class="encadre">
<summary>Démonstration</summary>

On cherche un vecteur unitaire $u$ tel que la projection du nuage sur $u$ ait une variance maximale. Les projections des individus sont les coordonnées de $\tilde M u$, de moyenne nulle. Leur variance vaut
$$\frac{1}{n}(\tilde M u)^{T}(\tilde M u) = u^{T}\left(\frac{1}{n}\tilde M^{T}\tilde M\right)u = u^{T} C u.$$

La matrice $C$ est symétrique et positive. Elle est donc diagonalisable dans une base orthonormée, $C = P^{T}\Delta P$, où $P^{T}P = I$ et où $\Delta$ porte sur sa diagonale les valeurs propres $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_p \geq 0$. Posons ${v = Pu}$. Ce vecteur est unitaire lui aussi, puisque $P$ préserve la norme, et
$$u^{T}C u = v^{T}\Delta v = \sum_{i=1}^{p}\lambda_i v_i^2 \leq \lambda_1\sum_{i=1}^{p} v_i^2 = \lambda_1.$$

L'égalité a lieu quand $u$ est un vecteur propre associé à $\lambda_1$&nbsp;: c'est le premier axe. Pour le suivant, on recommence parmi les vecteurs orthogonaux au premier, et le maximum est alors $\lambda_2$. Et ainsi de suite.

Enfin, la somme des valeurs propres est la trace de $C$. Sa diagonale ne contient que des 1 (chaque variable est parfaitement corrélée à elle-même), donc cette somme vaut $p$.

</details>

Pour les images, on centre sans réduire&nbsp;: tous les pixels ont déjà la même unité. On diagonalise alors la matrice de covariance, et l'on rajoute l'image moyenne après la reconstruction.

## À retenir

1. L'ACP cherche l'ombre la plus étalée d'un nuage de points. Elle maximise ce qu'elle garde, donc minimise ce qu'elle perd.
2. Chaque axe est un mélange de variables. C'est à nous de lui trouver un nom, et c'est là que l'on se trompe.
3. Centrer, réduire, et vérifier que l'on compare des taux. Une colonne mal préparée peut fabriquer un axe.
4. Une composante qui ne fait pas mieux que le hasard ne raconte rien, même si sa carte est jolie.

## Sources

> Départements&nbsp;: [Insee, API Melodi](https://api.insee.fr/melodi/catalog/all), données de 2023 à 2026, et tableau de 49 variables constitué en 2024.<br>
 Prénoms&nbsp;: [Insee, fichier des prénoms](https://www.insee.fr/fr/statistiques/8595130), édition 2021 jusqu'en 2020 et édition 2025 pour 2016-2025.<br>
 Décathlon&nbsp;: résultats des Jeux d'Athènes, de [Tokyo](https://en.wikipedia.org/wiki/Athletics_at_the_2020_Summer_Olympics_%E2%80%93_Men%27s_decathlon) et de [Paris](https://en.wikipedia.org/wiki/Athletics_at_the_2024_Summer_Olympics_%E2%80%93_Men%27s_decathlon), pour les athlètes classés ayant une marque à chaque épreuve.<br>
 Chiffres manuscrits&nbsp;: E. Alpaydin et C. Kaynak, *Optical Recognition of Handwritten Digits*, UCI (1998), version de [scikit-learn](https://scikit-learn.org/stable/auto_examples/classification/plot_digits_classification.html).<br>
 Contours des départements&nbsp;: Admin Express (IGN), Licence ouverte, via france-geojson.

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/acp/outils.js" >}}
{{< script "js/acp/explorateur.js" >}}
{{< script "js/acp/cours.js" >}}
{{< script "js/acp/images.js" >}}
{{< script "js/acp/insee.js" >}}

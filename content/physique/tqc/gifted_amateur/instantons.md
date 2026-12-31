+++
title = "TQC-21 : les instantons"
date = 2026-12-23T10:00:00+01:00
weight = 22
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc17/">‹ Partie 20</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../monopoles/">Partie 22 ›</a>
</nav>

# Passer sous la montagne

<p class="tqc-source">Partie 21 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Dans un morceau de granit, il y a de l'uranium. Dans chacun de ses noyaux, un petit paquet de deux protons et deux neutrons, une **particule alpha**, va et vient. Il se cogne aux parois deux mille milliards de milliards de fois par seconde. Il ne sort pas&nbsp;: une barrière le retient, six fois plus haute que l'énergie dont il dispose.

Il se cogne ainsi depuis la naissance de la Terre. Et puis un jour, sans prévenir, sans que rien ait changé, il est dehors.

Comment est-il passé&nbsp;? Personne ne l'a vu dans la barrière, et l'on ne l'y verra jamais. Cette partie montre pourtant qu'il existe un chemin, un seul, que l'on peut dessiner et mesurer. Il ne se parcourt pas dans notre temps. **Il se parcourt dans le temps imaginaire.** Ce chemin explique pourquoi l'uranium dure, pourquoi un aimant ne change pas d'avis, et comment l'Univers pourrait, un jour, cesser d'exister.

Le chemin&nbsp;:

1. un noyau qui attend, et une loi qui couvre vingt-quatre ordres de grandeur&nbsp;;
2. **renverser le paysage**&nbsp;: la montagne devient une vallée&nbsp;;
3. une molécule qui hésite, une foule qui n'hésite pas&nbsp;;
4. la **bulle**&nbsp;: comment un vide en remplace un autre&nbsp;;
5. des vides numérotés, et des nœuds dans l'espace-temps.

## Le noyau qui attend

### Un facteur deux

Voici un fait qui a longtemps rendu les physiciens perplexes. Le thorium&nbsp;232 émet une particule alpha de 4&nbsp;MeV. Le polonium&nbsp;212 en émet une de 9&nbsp;MeV, un peu plus du double. Le premier vit quatorze milliards d'années. Le second, trois dixièmes de **microseconde**.

Un facteur deux en énergie, un facteur $10^{24}$ en durée. Quelle loi de la nature est aussi violente&nbsp;?

Une loi exponentielle. Et la mécanique quantique en fournit une. Là où une onde n'a pas assez d'énergie pour se propager, elle ne s'arrête pas net&nbsp;: elle **s'éteint**, un peu plus à chaque pas.

<details class="encadre calcul">
<summary class="encadre-titre">À quelle vitesse une onde s'éteint-elle&nbsp;?</summary>

Une particule d'énergie $E$ dans un potentiel $V$ a une impulsion $p$ telle que $p^2/2m=E-V$, et son onde est ${\mathrm{e}}^{{\mathrm{i}} px/\hbar}$. Si $V$ dépasse $E$, alors $p^2$ est négatif. L'impulsion est imaginaire&nbsp;: $p={\mathrm{i}}\sqrt{2m(V-E)}$. L'onde devient ${\mathrm{e}}^{-\sqrt{2m(V-E)}\\,x/\hbar}$. Elle n'oscille plus, elle décroît.

Si la barrière n'est pas plate, on ajoute les pertes de chaque tranche. L'amplitude pour traverser est ${\mathrm{e}}^{-S/\hbar}$, avec le $S$ ci-dessous. La probabilité est son carré.

</details>

<div class="bloc bloc-theo">
<div class="bloc-titre">Traverser une barrière</div>

<p>$$P\approx{\mathrm{e}}^{-2S/\hbar}\qquad S = \int\!\sqrt{2m\,(V-E)}\;{\mathrm{d}} x$$</p>

L'intégrale porte sur la région interdite, celle où $V\gt E$.

</div>

Pour une particule alpha, la barrière est la répulsion électrique, car le reste du noyau est positif, comme elle. Avec une énergie plus grande, la particule gagne deux fois. La barrière est moins haute, et surtout moins **large**. Le résultat est ensuite mis dans une exponentielle.

<div class="dyn-fig">
<div class="fig-titre">Combien de temps faut-il attendre&nbsp;?</div>
<div class="tq-gamow"></div>
<p class="dyn-cap">En haut, la barrière électrique autour du noyau, et l'énergie de la particule alpha. La partie en rose est celle qu'elle doit traverser. En bas, la durée de vie. Les points sont les mesures. La courbe est calculée pour la charge du noyau choisi, sans rien ajuster. Chaque graduation de l'axe vertical multiplie la durée par cent mille.</p>
</div>

Regardez les points. On n'a mis dans le calcul que la charge du noyau, sa taille et la constante de Planck. Le résultat ne se trompe jamais de plus d'un facteur dix, **sur vingt-quatre ordres de grandeur**.

<details class="encadre calcul">
<summary class="encadre-titre">Pour l'uranium</summary>

Le noyau restant a 90 protons et un rayon d'environ 9&nbsp;fm (on additionne les rayons des deux morceaux, $1{,}2\\,A^{1/3}$&nbsp;fm chacun). La répulsion y atteint 28&nbsp;MeV. La particule n'en a que 4,27, et ne se retrouve libre qu'à 61&nbsp;fm du centre&nbsp;: une traversée de cinquante-deux femtomètres, plusieurs fois la taille du noyau.

L'intégrale se calcule exactement et donne $2S/\hbar=88$. Donc $P\approx{\mathrm{e}}^{-88}\approx10^{-38}$. Avec $2\cdot10^{21}$ essais par seconde, il faut attendre environ $5\cdot10^{16}$ secondes, soit un milliard et demi d'années. On mesure 4,5 milliards.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">Un été à Göttingen</div>

Été 1928. George Gamow a 24 ans, il arrive de Leningrad, et il s'ennuie de voir tout le monde à Göttingen se ruer sur les atomes. Il choisit le noyau, à la bibliothèque, en lisant un article de Rutherford sur les alphas de l'uranium. Il referme la revue en sachant déjà ce qui se passe. À Princeton, Ronald Gurney et Edward Condon trouvent la même chose, presque la même semaine. C'est la première fois que la mécanique quantique entre dans le noyau, et le calcul laisse les physiciens songeurs&nbsp;: il donne la durée de vie moyenne, mais **rien** ne décide du jour où un noyau se brise.

</div>

<div class="encadre">
<div class="encadre-titre">Le Soleil passe sous la montagne</div>

Pour que deux protons fusionnent, il faut les amener à se toucher malgré leur répulsion. Au centre du Soleil, à quinze millions de degrés, l'agitation moyenne est mille fois trop faible. Selon la physique d'avant 1928, le Soleil ne peut pas briller. Il brille parce que, de temps en temps, deux protons passent sous la barrière. C'est si rare qu'un proton donné attend des milliards d'années, et c'est heureux&nbsp;: si le passage était facile, le Soleil aurait déjà tout brûlé.

</div>

## Renverser le paysage

### Aucun chemin ne va là

La formule marche. Mais elle ne dit pas **comment** on traverse. Retournons à l'idée de la [partie&nbsp;9](../tqc9/)&nbsp;: additionner toutes les histoires, chacune avec sa flèche ${\mathrm{e}}^{{\mathrm{i}} S/\hbar}$. D'habitude, les flèches s'accordent autour d'une histoire, celle de la balle. C'est elle que l'on voit.

Ici, cherchons-la. Une bille au fond d'une vallée, au repos. De l'autre côté de la montagne, une autre vallée. Quelle trajectoire les relie, sans énergie&nbsp;? Aucune. Les flèches ne s'accordent nulle part. Elles se détruisent presque toutes, et il ne reste que des miettes. Mais comment calculer des miettes&nbsp;?

En passant au **temps imaginaire**. Avec $t=-{\mathrm{i}}\tau$, les flèches cessent de tourner. Chaque histoire a un poids positif, ${\mathrm{e}}^{-S\_E/\hbar}$, avec

<p>$$S_E=\int{\mathrm{d}}\tau\left[\frac m2\Big(\frac{{\mathrm{d}} q}{{\mathrm{d}}\tau}\Big)^2+V(q)\right]$$</p>

Et des nombres positifs ne se détruisent pas. La somme est dominée par la plus grosse contribution, donc par l'histoire qui a le plus petit $S\_E$. Il suffit de la trouver.

### La bille à l'envers

Quelle équation cette histoire vérifie-t-elle&nbsp;? Comparez avec l'action ordinaire, $\frac m2\dot q^2-V$. Une seule chose a changé&nbsp;: **le signe de $V$**. Or nous savons ce que fait une bille dont l'action est $\frac m2\dot q^2-V$&nbsp;: elle roule dans le paysage $V$. Celle-ci roule donc dans le paysage $-V$.

<div class="bloc bloc-theo">
<div class="bloc-titre">L'instanton</div>

En temps imaginaire, tout se passe comme si le paysage était **renversé**&nbsp;:

<p>$$m\,\frac{{\mathrm{d}}^2q}{{\mathrm{d}}\tau^2} = +\frac{{\mathrm{d}} V}{{\mathrm{d}} q}$$</p>

La vallée devient un sommet. La montagne devient une vallée. Et il existe une trajectoire qui part d'un sommet et arrive à l'autre.

</div>

Prenez une feuille où le paysage est dessiné, et retournez-la. La montagne infranchissable est un creux, où n'importe quelle bille roule sans effort. **On ne passe pas à travers la montagne. On passe dans la vallée qu'elle est, vue de l'autre temps.**

<div class="dyn-fig">
<div class="fig-titre">Le même paysage, tête en bas</div>
<div class="tq-renverse"></div>
<p class="dyn-cap">À gauche, le paysage. À droite, l'histoire de la bille en temps imaginaire. À l'endroit, elle est coincée. Renversez&nbsp;: elle quitte lentement son sommet, traverse le creux d'un trait et s'arrête sur l'autre. Changez la hauteur et la largeur de la montagne pour voir la probabilité s'effondrer.</p>
</div>

Que vaut $S\_E$ le long de ce chemin&nbsp;? La bille part du repos, au sommet, où l'on a mis le zéro d'énergie. Dans le paysage renversé, son énergie $\frac m2q\'^2-V$ reste donc nulle, et les deux morceaux de l'action sont égaux&nbsp;:

<p>$$S_0=\int 2V\,{\mathrm{d}}\tau = \int\!\sqrt{2mV}\;{\mathrm{d}} q$$</p>

C'est l'intégrale de Gamow. Nous l'avons retrouvée sans parler d'ondes, en suivant une bille.

### Vous l'avez déjà rencontrée

Regardez la forme de cette histoire. La bille reste longtemps d'un côté, bascule d'un coup, puis reste longtemps de l'autre. À la [partie&nbsp;10](../tqc10/), nous avions dessiné exactement cette courbe. C'est le **kink**. La même équation, le même calcul, la même intégrale $\int\\!\sqrt{2U}\\,{\mathrm{d}}\phi$. Il suffit de lire $\tau$ là où l'on lisait $x$.

Mais le sens est tout autre. Un kink est installé quelque part dans l'espace, et il y reste&nbsp;: c'est un **objet**. Celui-ci est installé quelque part dans le temps. Il a lieu, et c'est fini&nbsp;: c'est un **événement**. Gerard 't&nbsp;Hooft l'a appelé *instanton*, la particule d'un instant.

Et comme pour le kink, aucune somme de diagrammes ne le trouvera. Dans un champ dont les particules interagissent avec une force $\lambda$, son action est en $1/\lambda$, et son effet en ${\mathrm{e}}^{-1/\lambda}$. Essayez de développer cette fonction autour de $\lambda=0$&nbsp;: tous les coefficients sont nuls. Nous l'avions vu pour les paires de Cooper de la [partie&nbsp;19](../supraconducteurs/). **Les diagrammes de Feynman explorent les environs d'une vallée. Ils ne savent pas qu'il y en a une autre.**

<div class="exercice">
<div class="exercice-titre">Et une vraie bille&nbsp;?</div>

Une bille d'un gramme est posée à côté d'une bosse haute d'un centimètre et longue de dix. Quelle est la probabilité qu'elle passe de l'autre côté, à chaque essai&nbsp;?

<details class="solution">
<summary>Réponse</summary>

$V=mgh$, donc $\sqrt{2mV}=m\sqrt{2gh}\approx4\cdot10^{-4}$&nbsp;kg·m/s. Sur dix centimètres, en comptant les flancs en pente, $S\approx3\cdot10^{-5}$&nbsp;J·s. C'est minuscule, sauf pour $\hbar$, qui vaut $10^{-34}$ dans les mêmes unités&nbsp;: $2S/\hbar\approx5\cdot10^{29}$. La probabilité est un zéro, une virgule, et deux cent mille milliards de milliards de milliards de zéros. N'attendez pas.

</details>

</div>

## Une molécule hésite, une foule choisit

### Combien de traversées&nbsp;?

Prenons deux vallées identiques. Si la bille peut aller, elle peut revenir. Dans une longue durée $T$ de temps imaginaire, il peut y avoir un instanton, ou deux, ou dix-sept, à n'importe quels moments. Il faut additionner toutes ces histoires.

<details class="encadre calcul">
<summary class="encadre-titre">Le gaz d'instantons</summary>

Chaque traversée apporte un facteur $K{\mathrm{e}}^{-S\_0/\hbar}$, et peut avoir lieu à n'importe quel moment&nbsp;: on multiplie par $T$. ($K$ est une fréquence, à peu près celle de l'oscillation au fond d'une vallée. Elle vient des histoires voisines de l'instanton.) Pour $n$ traversées, on aurait $T^n$, mais elles sont dans un certain ordre, donc on divise par $n!$&nbsp;:

<p>$$\sum_n\frac{\left(KT\,{\mathrm{e}}^{-S_0/\hbar}\right)^n}{n!}$$</p>

Pour finir dans la vallée de départ, $n$ doit être pair. Pour finir dans l'autre, impair. Les deux sommes sont un cosinus et un sinus hyperboliques, c'est-à-dire les deux combinaisons de ${\mathrm{e}}^{+KT{\mathrm{e}}^{-S\_0/\hbar}}$ et ${\mathrm{e}}^{-KT{\mathrm{e}}^{-S\_0/\hbar}}$. Or en temps imaginaire, un état d'énergie $E$ évolue comme ${\mathrm{e}}^{-ET/\hbar}$. On lit donc deux énergies, de part et d'autre de $E\_0$.

</details>

<div class="bloc bloc-theo">
<div class="bloc-titre">Le dédoublement</div>

Deux vallées identiques n'ont pas deux états de même énergie, mais deux énergies voisines, séparées de

<p>$$\Delta E = 2\hbar K\,{\mathrm{e}}^{-S_0/\hbar}$$</p>

</div>

Le véritable état de plus basse énergie n'est ni «&nbsp;à gauche&nbsp;» ni «&nbsp;à droite&nbsp;». C'est les deux à la fois, à parts égales. Une particule placée à gauche passe à droite, puis revient, avec la fréquence $\Delta E/h$.

L'ammoniac fait cela sous nos yeux. Sa molécule est une petite pyramide&nbsp;: trois hydrogènes à la base, un azote au sommet. L'azote peut être d'un côté du triangle, ou de l'autre. Entre les deux, une barrière. Il la traverse **vingt-quatre milliards de fois par seconde**, et l'on entend cette note avec une simple antenne&nbsp;: 23,87&nbsp;GHz.

<div class="encadre anecdote">
<div class="encadre-titre">Un banc dans un parc</div>

Washington, un matin d'avril 1951. Charles Townes s'est levé trop tôt, son compagnon de chambre dort encore. Il va s'asseoir sur un banc, devant des azalées. Il cherche depuis des mois à produire des ondes très courtes, et aucun atelier ne sait fabriquer un oscillateur aussi petit. Et si l'on prenait des molécules, qui sont des oscillateurs déjà faits&nbsp;? Il griffonne au dos d'une enveloppe. Trois ans plus tard, de l'ammoniac qui hésite à l'unisson produit le premier **maser**. Remplacez la molécule par un atome et l'onde radio par de la lumière, et vous avez le laser.

</div>

### Pourquoi un aimant n'hésite pas

Quelque chose doit pourtant vous gêner. À la [partie&nbsp;9](../tqc9/), le champ devait choisir entre deux creux, et il **choisissait**. Un aimant a un nord et un sud, il ne passe pas la nuit à se demander où les mettre. Pourquoi l'azote hésite-t-il, et pas l'aimant&nbsp;?

Un champ, c'est un ressort en chaque point, et chacun est attaché à ses voisins. Pour changer de vide, il faut qu'ils basculent tous. L'action d'un seul est $S\_0$. Celle de $N$ ressorts est $NS\_0$. La probabilité est

<p>$${\mathrm{e}}^{-2NS_0/\hbar}$$</p>

Avec un atome, on traverse sans cesse. Avec dix, rarement. Avec cent, plus jamais. Dans un aimant de poche, il y en a $10^{23}$, et le nombre de zéros de la probabilité est lui-même un nombre à vingt-trois chiffres.

<div class="dyn-fig">
<div class="fig-titre">Une foule peut-elle changer d'avis&nbsp;?</div>
<div class="tq-foule"></div>
<p class="dyn-cap">Le temps imaginaire va de gauche à droite. Chaque ligne est un atome, qui choisit bleu ou ocre, et préfère faire comme ses voisins. Tout est tiré au hasard. Seul, il change d'avis sans arrêt. Ajoutez des voisins&nbsp;: les traversées deviennent rares, puis disparaissent.</p>
</div>

**Voilà ce que «&nbsp;briser une symétrie&nbsp;» veut dire.** Les lois ne préfèrent aucun des deux vides. Une petite chose essaie les deux, et son état respecte la symétrie. Une grande chose est coincée dans le premier choix venu. Le monde a des aimants, des cristaux et une masse pour l'électron parce qu'il est **grand**.

## La bulle

### Un creux plus profond que l'autre

Jusqu'ici, les deux creux étaient à la même hauteur. Baissons un peu celui de droite. Le champ est à gauche, partout dans l'Univers. Il est bien calé&nbsp;: la moindre petite vibration le ramène au fond. Mais il existe un vide meilleur. Celui où l'on se trouve est un **faux vide**.

Basculer partout à la fois&nbsp;? Impossible, nous venons de le voir&nbsp;: cela coûte un exposant infini. Il y a plus malin, et vous l'avez vu faire à une casserole.

<div class="encadre">
<div class="encadre-titre">L'eau qui ne bout pas</div>

Chauffez de l'eau très pure dans une tasse bien lisse, au micro-ondes. Elle peut dépasser cent degrés et rester liquide. À cette température, la vapeur lui conviendrait mieux. Mais il faut commencer par une bulle, et une petite bulle est presque toute en surface. La surface coûte, le volume rapporte. Trop petite, la bulle se referme. Il faut naître **assez grande**. Posez une cuillère dans la tasse, la moindre aspérité offre une bulle toute faite, et tout explose. (N'essayez pas&nbsp;: cela envoie des gens à l'hôpital.)

</div>

Une bulle de vrai vide, de rayon $R$, gagne une énergie $\varepsilon$ par unité de volume et paie une tension $\sigma$ par unité de surface&nbsp;:

<p>$$E(R) = 4\pi R^2\,\sigma-\frac43\pi R^3\,\varepsilon$$</p>

Voilà notre montagne. Elle monte tant que la bulle est petite, puis redescend. L'eau chaude passe par-dessus, en empruntant de l'agitation thermique. Mais au zéro absolu&nbsp;? Le vide passe **dessous**. Et de l'autre côté de la montagne, l'énergie est de nouveau nulle. On lit le rayon&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">La bulle qui ne coûte rien</div>

La bulle apparaît avec le rayon

<p>$$R = \frac{3\sigma}\varepsilon$$</p>

pour lequel ce que rapporte le volume paie exactement ce que coûte la paroi.

</div>

Rien n'a été emprunté, rien n'est dû. Une bulle de l'autre monde est là, et l'énergie totale n'a pas changé.

### Une sphère dans l'espace-temps

Cherchons maintenant l'histoire entière. En temps imaginaire, le temps est une direction comme les autres&nbsp;: l'espace-temps a quatre dimensions toutes pareilles. Quelle est la bulle la plus économique, dans un espace où aucune direction n'est spéciale&nbsp;? Une **sphère**. À quatre dimensions, certes, mais une sphère.

<details class="encadre calcul">
<summary class="encadre-titre">Compter comme pour une casserole</summary>

Une sphère de rayon $R$, à quatre dimensions, a pour bord $2\pi^2R^3$ et pour volume $\frac12\pi^2R^4$. (Le bord est bien la dérivée du volume, comme pour le disque et la boule.) L'action est

<p>$$S_E(R)=2\pi^2R^3\,\sigma-\tfrac12\pi^2R^4\,\varepsilon$$</p>

Une histoire permise rend l'action stationnaire&nbsp;: $6\pi^2R^2\sigma=2\pi^2R^3\varepsilon$, donc $R=3\sigma/\varepsilon$. C'est le même rayon que tout à l'heure, trouvé sans parler d'énergie. En remplaçant,

<p>$$S_0=\frac{27\pi^2\,\sigma^4}{2\,\varepsilon^3}$$</p>

Ce chemin-là fait l'aller **et** le retour&nbsp;: la bulle grandit jusqu'à $\tau=0$, puis se referme. Le facteur 2 de la probabilité est donc déjà dedans, et la fréquence des bulles est en ${\mathrm{e}}^{-S\_0/\hbar}$. Plus le gain $\varepsilon$ est petit, plus elle est minuscule.

</details>

Coupons la sphère en deux, à l'équateur. La moitié du bas est la traversée, invisible, en temps imaginaire. À l'équateur, la bulle est là, immobile, de rayon $R$. Que se passe-t-il ensuite, dans le vrai temps&nbsp;? L'équation de la sphère est $r^2+\tau^2=R^2$. Remettons $\tau={\mathrm{i}} t$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">La bulle dans le vrai temps</div>

<p>$$r^2-t^2 = R^2$$</p>

La sphère est devenue une **hyperbole**. La paroi part du repos, accélère, et s'approche de la vitesse de la lumière sans jamais l'atteindre.

</div>

Un signe a changé, et une sphère immobile est devenue une explosion. C'est la même forme, vue par les deux temps.

<div class="dyn-fig">
<div class="fig-titre">Naissance d'un autre monde</div>
<div class="tq-bulle"></div>
<p class="dyn-cap">Chaque tranche horizontale est l'espace à un instant, avec deux dimensions au lieu de trois&nbsp;: le disque rose est la bulle. Sous le disque gris, le temps imaginaire&nbsp;: la bulle se prépare. Au-dessus, le vrai temps&nbsp;: elle s'étend. En tirets, la lumière partie du bord de la bulle à sa naissance. À droite, l'énergie d'une bulle selon son rayon, et le passage sous la montagne. Diminuez le gain&nbsp;: la bulle naît plus grande, et beaucoup plus rarement.</p>
</div>

Trois choses à admirer.

- **L'équation ne contient que $r^2-t^2$.** C'est l'intervalle d'Einstein, celui que tous les observateurs partagent. Un voyageur lancé à toute vitesse verrait exactement la même bulle. Elle n'a pas de vitesse, pas de repère à elle. On ne pourrait même pas la fuir.
- **Toute l'énergie va dans la paroi.** À l'intérieur, il ne reste rien, qu'un vide neuf et froid. La paroi, elle, emporte tout le gain, et le transforme en vitesse.
- **On n'est pas prévenu.** La lumière de la naissance court devant la paroi, mais son avance ne dépasse jamais $R/c$. Pour une bulle microscopique, vous n'avez pas le temps de finir cette phr

### Et notre vide à nous&nbsp;?

Ce n'est pas un jeu. Le champ de Higgs de la [partie&nbsp;20](../tqc17/) est dans un creux. Est-ce le plus profond&nbsp;? Sa force $\lambda$, comme toutes les charges, dépend de l'échelle ([partie&nbsp;12](../tqc11/)). Le Higgs lui-même la fait croître avec l'énergie, le quark top la fait décroître. Avec les masses mesurées, 125 et 173&nbsp;GeV, le top l'emporte de justesse. Prolongé jusque vers $10^{11}$&nbsp;GeV, le calcul donne un $\lambda$ **négatif**&nbsp;: très loin, il y aurait un creux plus profond.

Faut-il s'inquiéter&nbsp;? Non.

<details class="encadre calcul">
<summary class="encadre-titre">Combien de temps nous reste-t-il&nbsp;?</summary>

Quand $\lambda$ est négatif, l'instanton existe et son action ne dépend presque pas de sa taille&nbsp;:

<p>$$S_0=\frac{8\pi^2}{3|\lambda|}$$</p>

Au pire, $\lambda\approx-0{,}014$, vers $10^{17}$&nbsp;GeV. Alors $S\_0\approx1900$ et ${\mathrm{e}}^{-S\_0}\approx10^{-800}$. En face, combien d'essais&nbsp;? Découpons tout l'espace et toute l'histoire de l'Univers en cellules de la taille de cet instanton&nbsp;: il y en a environ $10^{235}$. Il manque plus de cinq cents zéros.

</details>

La durée de vie que l'on en tire dépasse $10^{100}$ années. Elle est très incertaine, parce qu'elle est dans une exponentielle, mais elle ne l'est pas dans un sens qui fait peur. Et surtout, ce calcul suppose qu'aucune particule inconnue n'intervient jusqu'à des énergies dix millions de fois plus hautes que celles de nos machines. Une seule suffirait à tout changer.

<div class="encadre">
<div class="encadre-titre">Pourrait-on déclencher la bulle&nbsp;?</div>

La question a été posée sérieusement avant de démarrer de grands accélérateurs. La réponse est dans le ciel. Des rayons cosmiques bien plus énergiques que nos faisceaux se percutent partout dans l'Univers, depuis treize milliards d'années. S'ils pouvaient crever le vide, ce serait fait, et personne ne poserait la question.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">La note mélancolique de Coleman</div>

Sidney Coleman, à Harvard, a mis au point tout ce calcul en 1977. Il donnait ses cours le plus tard possible, parce qu'il vivait la nuit, et passait pour l'un des meilleurs professeurs du monde. En 1980, avec Frank De&nbsp;Luccia, il ajoute la gravitation. L'article est très technique, puis s'interrompt pour un paragraphe étonnant. On pouvait se consoler, écrivent-ils en substance, en se disant que le nouveau vide abriterait peut-être, un jour, des êtres capables de joie. Leur calcul enlève cet espoir&nbsp;: à l'intérieur de la bulle, l'espace lui-même se referme en une fraction de seconde.

</div>

## Des vides numérotés

### Un vide qui fait des tours

Dernière surprise. Le vide des gluons, que l'on croyait unique, est en réalité une infinité de vides.

Commençons par un **pendule**. Il pend, au repos. Il peut aussi, par effet tunnel, faire un tour complet et revenir pendre. Est-ce la même position&nbsp;? Oui. Est-ce la même histoire&nbsp;? Non&nbsp;: on peut compter les tours. Une histoire du pendule porte un nombre entier, comme les lacets de la [partie&nbsp;10](../tqc10/).

Pour la force faible ou la force forte, voici l'équivalent. Dans le vide, il n'y a pas de champ, mais chaque point garde le droit de choisir ses noms ([partie&nbsp;20](../tqc17/)). Ce choix est une rotation, comme celles du spineur de la [partie&nbsp;14](../tqc13/). Or l'ensemble de ces rotations a une forme&nbsp;: c'est une **sphère à trois dimensions**.

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi une sphère&nbsp;?</summary>

Une rotation d'un spineur s'écrit avec quatre nombres réels $a$, $b$, $c$, $d$, sous la forme

<p>$$\begin{pmatrix}a+{\mathrm{i}} b &amp; c+{\mathrm{i}} d\\-c+{\mathrm{i}} d &amp; a-{\mathrm{i}} b\end{pmatrix}\qquad a^2+b^2+c^2+d^2=1$$</p>

La condition est l'équation d'une sphère dans un espace à quatre dimensions. Sa surface en a trois.

</details>

Et l'espace&nbsp;? Si le choix est le même partout très loin, on peut recoller l'infini en un seul point, comme on referme un sac. Un plan ainsi refermé devient une sphère ordinaire. Notre espace, lui, devient une sphère à trois dimensions.

Un vide est donc une façon d'enrouler une sphère sur une sphère. Un élastique s'enroule sur un doigt un nombre entier de fois. Ici aussi. **Les vides portent des numéros&nbsp;:** …, $-1$, 0, 1, 2, … On ne passe pas de l'un à l'autre en douceur sans quitter le vide, donc sans franchir une montagne.

Ou sans passer dessous.

<div class="bloc bloc-theo">
<div class="bloc-titre">L'instanton de Yang et Mills</div>

Le passage le plus économique d'un vide numéroté au suivant a pour action

<p>$$S_0 = \frac{8\pi^2}{g^2}$$</p>

quelle que soit sa taille. C'est un nœud dans l'espace-temps&nbsp;: il est quelque part, à un certain moment, et il a un numéro.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Un carré ne peut pas être négatif</summary>

Appelons $\boldsymbol{E}$ et $\boldsymbol{B}$ les parties électrique et magnétique du champ. En temps imaginaire, l'action est $\frac12\int(\boldsymbol{E}^2+\boldsymbol{B}^2)$, avec un plus. Écrivons

<p>$$\frac12\int(\boldsymbol{E}^2+\boldsymbol{B}^2) = \frac12\int(\boldsymbol{E}-\boldsymbol{B})^2+\int\boldsymbol{E}\cdot\boldsymbol{B}$$</p>

Le premier terme est positif ou nul. Le second ne dépend que des bords&nbsp;: c'est, à un facteur près, le nombre de tours, $\int\boldsymbol{E}\cdot\boldsymbol{B}=8\pi^2n/g^2$. L'action est donc **au moins** $8\pi^2n/g^2$, et elle vaut exactement cela quand $\boldsymbol{E}=\boldsymbol{B}$ partout. En 1975, Belavin, Poliakov, Schwartz et Tiouchkine ont trouvé un champ qui le vérifie.

Le même tour de main donne la masse du kink&nbsp;: on y complète le carré $\frac12\big(\phi\'-\sqrt{2U}\big)^2$. Le terme qui reste ne dépend que des deux bouts.

</details>

### Ce que l'on ne peut plus jurer

Que font ces nœuds&nbsp;? Quelque chose que rien d'autre ne sait faire. Quand la force faible change de numéro, les niveaux d'énergie des fermions glissent tous d'un cran. Certains, qui étaient dans la mer, en sortent. Il apparaît neuf quarks et trois leptons, **de nulle part**&nbsp;: trois protons ou neutrons de plus au total. Le nombre de quarks, que l'on croyait conservé, ne l'est pas tout à fait.

Pas de panique non plus. La probabilité est ${\mathrm{e}}^{-16\pi^2/g^2}$, soit $10^{-161}$. Aucun proton de l'Univers n'a jamais disparu de cette façon.

Mais au tout début, l'Univers était assez chaud pour passer **par-dessus** la montagne, comme l'eau dans la casserole. Les numéros changeaient sans cesse. C'est peut-être là que se cache la réponse à une question simple&nbsp;: pourquoi y a-t-il de la matière, et presque pas d'antimatière&nbsp;?

<div class="encadre">
<div class="encadre-titre">Un angle que personne n'a commandé</div>

Si l'on peut passer d'un vide à l'autre, le vrai vide n'est aucun d'eux. Comme l'azote de l'ammoniac, il est dans tous à la fois. Comme un électron dans un cristal, il va de creux en creux, avec une phase $\theta$ à chaque pas. Cet angle $\theta$ est une constante de la nature, que la théorie autorise et ne fixe pas.

S'il n'était pas nul, le neutron aurait un côté plus positif et un côté plus négatif. On a cherché&nbsp;: rien. L'angle est plus petit qu'un dix-milliardième. Pourquoi un angle, qui pourrait valoir n'importe quoi, vaudrait-il zéro&nbsp;? Une réponse possible est qu'il n'est pas une constante, mais un **champ**, qui a roulé jusqu'au fond de son creux. Ce champ aurait une particule. Frank Wilczek l'a baptisée *axion*, d'après une marque de lessive, parce qu'elle nettoyait le problème. On la cherche, et si elle existe, elle pourrait être la matière noire.

</div>

<div class="exercice">
<div class="exercice-titre">Reconnaître la montagne</div>

Dans chacun des cas suivants, dites ce qui passe sous la montagne, et ce que l'on observe&nbsp;: la particule alpha de l'uranium&nbsp;; l'azote de l'ammoniac&nbsp;; la bulle de vide.

<details class="solution">
<summary>Réponse</summary>

**L'alpha** traverse la répulsion électrique, et ne revient pas&nbsp;: on observe une durée de vie. **L'azote** traverse le triangle des hydrogènes, et revient, parce que l'autre côté est identique&nbsp;: on observe deux énergies voisines, donc une note. **La bulle**&nbsp;: ce qui traverse n'est pas un objet, mais son **rayon**, qui passe de zéro à $3\sigma/\varepsilon$ sous la montagne $E(R)$. On observerait une durée de vie du vide.

</details>

</div>

## À retenir

1. Un effet tunnel est une exponentielle&nbsp;: un facteur deux sur l'énergie d'une alpha change la durée de vie d'un facteur $10^{24}$.
2. En temps imaginaire, le paysage est renversé. L'instanton est la bille qui roule d'un sommet à l'autre, et son action est $\int\\!\sqrt{2mV}\\,{\mathrm{d}} q$.
3. C'est un kink couché dans le temps&nbsp;: un événement, pas un objet. Aucun diagramme de Feynman ne le voit.
4. Un petit système essaie tous ses vides. Un grand reste coincé dans un seul&nbsp;: c'est la brisure de symétrie.
5. Un faux vide se transforme par bulles. Elles naissent avec le rayon $3\sigma/\varepsilon$, pour une énergie totale nulle, et grandissent presque à la vitesse de la lumière.
6. Une sphère en temps imaginaire est une hyperbole en temps réel.
7. Les vides de Yang et Mills sont numérotés par un nombre de tours, et l'instanton qui les relie coûte $8\pi^2/g^2$.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Le temps imaginaire n'est pas un lieu où la particule «&nbsp;se trouve&nbsp;» pendant qu'elle traverse. C'est une façon de calculer une somme d'histoires. La somme, elle, est réelle.
- La particule n'emprunte pas d'énergie pour franchir la barrière. Avant, pendant et après, l'énergie totale est la même.
- Pour une durée de vie, l'exposant est $2S/\hbar$&nbsp;: l'amplitude au carré. Pour un dédoublement, c'est $S/\hbar$. Pour la bulle, l'action de l'aller-retour contient déjà le 2.
- Un grand système ne traverse pas «&nbsp;lentement&nbsp;». Son temps de traversée croît exponentiellement avec sa taille.
- L'instabilité du vide du Higgs est une extrapolation, pas une mesure.

</div>

**Et maintenant&nbsp;?** Un nœud dans le temps est un événement. Et un nœud dans l'espace&nbsp;? Nous avons vu ceux d'une ligne et ceux d'un plan. Il manque ceux de l'espace entier. Ils ont une propriété que personne n'attendait&nbsp;: ce sont des aimants à un seul pôle. S'il en existe un, un seul, une très vieille question reçoit sa réponse&nbsp;: pourquoi la charge de l'électron est-elle exactement celle du proton&nbsp;? C'est la [partie&nbsp;22](../monopoles/).

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc17/">‹ Partie 20</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../monopoles/">Partie 22 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/instantons.js"></script>
<script type="module" src="/js/tqc/instantons3d.js"></script>

+++
title = "TQC-1 : oscillateurs et particules"
date = 2021-03-06T14:20:50+01:00
weight = 2
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc0/">‹ Partie 0</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../espace-temps/">Intermède ›</a>
</nav>

# Des ressorts aux particules

<p class="tqc-source">Partie 1 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Tous les électrons de l'Univers ont exactement la même masse et la même charge. Pas à peu près&nbsp;: exactement. Aucune usine ne sait faire cela. Pourquoi la nature y parvient-elle&nbsp;?

Cette partie donne la réponse, et elle est d'une simplicité déconcertante&nbsp;: parce que les particules ne sont pas des objets. Ce sont des **barreaux d'échelle**, les marches d'énergie d'un même système vibrant. Deux marches d'un escalier ne sont pas «&nbsp;très ressemblantes&nbsp;»&nbsp;; elles sont, par construction, le même pas répété.

Voici le chemin&nbsp;:

1. un **oscillateur harmonique** quantique n'accepte l'énergie que par paquets identiques, et deux opérateurs suffisent à monter et descendre l'échelle&nbsp;;
2. une foule d'oscillateurs **couplés** se décompose en vibrations d'ensemble indépendantes, dont les paquets se comportent comme des particules&nbsp;;
3. on renonce alors à suivre des particules numérotées&nbsp;: on les **compte**. L'échange de deux d'entre elles fait surgir les bosons, les fermions et le principe de Pauli&nbsp;;
4. on met la machine au travail sur des électrons dans un cristal.

> **Première quantification**&nbsp;: les particules se comportent comme des ondes.<br>
> **Seconde quantification**&nbsp;: les ondes se comportent comme des particules.

## Les oscillateurs harmoniques

### Un oscillateur seul

<div class="schema">
<div class="tqc-fig" style="max-width:90px"><img src="/tqcoh.png" alt="Une masse m suspendue à un ressort de raideur K"></div>
</div>

Une masse $m$ au bout d'un ressort de raideur $K$ oscille avec la pulsation $\omega = \sqrt{K/m}$. Pourquoi s'intéresser autant à un objet si modeste&nbsp;? Parce que tout système légèrement écarté d'un équilibre stable lui ressemble&nbsp;: au fond d'une cuvette, n'importe quelle courbe est une parabole.

Son énergie est la somme de deux carrés&nbsp;:

<p>$$\hat{H} = \frac{\hat{p}^2}{2m}+\frac12 m\omega^2\hat{x}^2$$</p>

En mécanique quantique, l'équation de Schrödinger donne des niveaux d'énergie régulièrement espacés.

<div class="schema">
<div class="tqc-fig" style="max-width:620px"><img src="/tqcohniveaux.png" alt="Les cinq premières fonctions d&#x27;onde de l&#x27;oscillateur et les niveaux d&#x27;énergie équidistants"></div>
<p class="schema-cap">À gauche, les fonctions d'onde des premiers états&nbsp;; à droite, leurs énergies $E_n = \left(n+\frac12\right)\hbar\omega$. L'écart entre deux niveaux voisins est toujours le même, $\hbar\omega$.</p>
</div>

Les fonctions d'onde de gauche sont compliquées, et chacune est différente. L'échelle de droite est d'une régularité parfaite. C'est l'échelle qui contient la physique. Cherchons donc à l'obtenir **sans passer par les fonctions d'onde**.

### Factoriser une somme de deux carrés

Pour des nombres, $u^2+v^2 = (u-{\mathrm{i}} v)(u+{\mathrm{i}} v)$. Essayons avec l'énergie, qui est une somme de deux carrés. On pose

<div class="bloc bloc-def">
<div class="bloc-titre">Opérateurs d'échelle</div>

<p>$$\begin{aligned}
{\hat{a}} &amp;= \sqrt{\frac{m\omega}{2\hbar}}\left(\hat{x}+\frac{{\mathrm{i}}}{m\omega}\,\hat{p}\right)\\[1mm]
{\hat{a}^\dagger} &amp;= \sqrt{\frac{m\omega}{2\hbar}}\left(\hat{x}-\frac{{\mathrm{i}}}{m\omega}\,\hat{p}\right)
\end{aligned}$$</p>

</div>

La constante devant les parenthèses rend ${\hat{a}}$ et ${\hat{a}^\dagger}$ sans dimension. Développons le produit ${\hat{a}^\dagger}{\hat{a}}$, sans oublier que $\hat{x}$ et $\hat{p}$ ne commutent pas ($\hat{x}\hat{p}-\hat{p}\hat{x} = {\mathrm{i}}\hbar$)&nbsp;: les termes croisés, qui s'annuleraient pour des nombres, laissent un résidu.

<p>$$\begin{aligned}
\hbar\omega\,{\hat{a}^\dagger}{\hat{a}} &amp;= \frac{\hat{p}^2}{2m}+\frac12 m\omega^2\hat{x}^2+\frac{{\mathrm{i}}\omega}{2}\,[\hat{x},\hat{p}]\\
&amp;= \hat{H}-\frac{\hbar\omega}{2}
\end{aligned}$$</p>

Dans l'autre ordre, le résidu change de signe. La différence entre les deux donne le commutateur.

<div class="bloc bloc-theo">
<div class="bloc-titre">Tout l'oscillateur en deux lignes</div>

<p>$$\hat{H} = \hbar\omega\left({\hat{a}^\dagger}{\hat{a}}+\tfrac12\right)$$</p>

<p>$$[{\hat{a}},{\hat{a}^\dagger}] = 1$$</p>

</div>

Le $\frac12$ est la trace laissée par le refus de $\hat{x}$ et $\hat{p}$ de commuter. Physiquement, une masse parfaitement immobile au fond de sa cuvette aurait une position et une vitesse toutes deux certaines, ce qu'interdit Heisenberg. Le repos absolu n'existe pas&nbsp;: c'est l'**énergie de point zéro**, $\frac12\hbar\omega$.

<div class="encadre">
<div class="encadre-titre">Une énergie qui empêche l'hélium de geler</div>

L'énergie de point zéro n'est pas une fantaisie de calcul. Refroidissez de l'hélium aussi près que vous voudrez du zéro absolu&nbsp;: à la pression ordinaire, il reste liquide. Ses atomes sont si légers, et s'attirent si peu, que leur agitation de point zéro suffit à disloquer tout cristal. Il faut environ 25&nbsp;atmosphères pour les forcer à se ranger.

</div>

### Monter et descendre l'échelle

Appelons $\hat{n} = {\hat{a}^\dagger}{\hat{a}}$, de sorte que $\hat{H} = \hbar\omega(\hat{n}+\frac12)$. Du commutateur, on tire en une ligne

<p>$$\hat{n}\,{\hat{a}^\dagger} = {\hat{a}^\dagger}(\hat{n}+1),\qquad \hat{n}\,{\hat{a}} = {\hat{a}}\,(\hat{n}-1)$$</p>

Lisons ces égalités. Soit $\vert n\rangle$ un état où $\hat{n}$ vaut $n$. Alors, dans l'état ${\hat{a}^\dagger}\vert n\rangle$, $\hat{n}$ vaut $n+1$&nbsp;; dans l'état ${\hat{a}}\vert n\rangle$, il vaut $n-1$. L'opérateur ${\hat{a}^\dagger}$ **ajoute un paquet d'énergie** $\hbar\omega$, l'opérateur ${\hat{a}}$ **en retire un**.

Peut-on descendre indéfiniment&nbsp;? Non. La valeur de $\hat{n}$ est toujours le carré d'une longueur, donc positive&nbsp;:

<p>$$n = \langle n\vert {\hat{a}^\dagger}{\hat{a}}\vert n\rangle = \big\|\,{\hat{a}}\vert n\rangle\big\|^2\ge0$$</p>

Il faut donc que la descente s'arrête, et elle ne peut s'arrêter que si ${\hat{a}}\vert n\rangle=0$, c'est-à-dire, d'après la même formule, exactement à $n=0$. En partant de n'importe quel état et en descendant de un en un, on doit tomber pile sur zéro. **Donc $n$ est un entier.** La même formule donne aussi la longueur des vecteurs obtenus.

<div class="bloc bloc-theo">
<div class="bloc-titre">L'échelle</div>

<p>$${\hat{a}}\vert n\rangle = \sqrt n\,\vert n-1\rangle$$</p>

<p>$${\hat{a}^\dagger}\vert n\rangle = \sqrt{n+1}\,\vert n+1\rangle$$</p>

<p>$${\hat{a}}\vert 0\rangle = 0$$</p>

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:210px"><img src="/tqcechelle.png" alt="Les niveaux d&#x27;énergie reliés par des flèches montantes (création) et descendantes (annihilation)"></div>
<p class="schema-cap">${\hat{a}^\dagger}$ monte d'un barreau, ${\hat{a}}$ descend d'un barreau. Sous le barreau le plus bas, il n'y a rien&nbsp;: ${\hat{a}}\vert 0\rangle=0$.</p>
</div>

Tous les états s'obtiennent à partir du plus bas, en montant&nbsp;:

<p>$$\vert n\rangle = \frac{({\hat{a}^\dagger})^n}{\sqrt{n!}}\,\vert 0\rangle$$</p>

Regardons ce que nous avons sous les yeux. Une énergie qui n'existe que par paquets, tous identiques, que l'on peut ajouter ou retirer un à un, et compter. Si l'on vous décrivait cela sans parler de ressort, vous diriez&nbsp;: ce sont des **particules**. On nomme donc ${\hat{a}^\dagger}$ opérateur de **création** et ${\hat{a}}$ opérateur d'**annihilation**. L'état $\vert 0\rangle$ est le **vide**&nbsp;: non pas rien, mais l'oscillateur à son niveau le plus bas.

<div class="encadre">
<div class="encadre-titre">Que veut dire √n&nbsp;?</div>

La probabilité d'ajouter un paquet à un oscillateur qui en contient déjà $n$ est proportionnelle à $(\sqrt{n+1})^2 = n+1$. Plus il y a de paquets, plus il est facile d'en ajouter un de même espèce. Pour la lumière, c'est l'émission stimulée qu'Einstein avait devinée en 1917&nbsp;: un photon qui passe encourage un atome à en émettre un second, identique. Tout le laser est dans cette racine carrée.

Une lecture géométrique de ${\hat{a}}$ et ${\hat{a}^\dagger}$, où $n$ devient un nombre de tours, est proposée sur la page [Oscillateur harmonique](/physique/tqc/oh/).

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Une vieille vidéo qui raconte tout cela</summary>

{{< youtube-plus id="so6-2mVI3qE" ratio="4x3" width="600" shadow="false" rounded="true" >}}

</details>

### $N$ oscillateurs couplés

Une particule au bout d'un ressort reste clouée sur place. Pour qu'un paquet d'énergie puisse voyager, il faut une file de masses reliées entre elles.

<div class="schema">
<div class="tqc-fig" style="max-width:620px"><img src="/tqcohcoupled.png" alt="Une chaîne de masses identiques reliées par des ressorts identiques"></div>
<p class="schema-cap">Des masses $m$, distantes de $a$ au repos, reliées par des ressorts de raideur $K$. C'est le modèle le plus simple d'un cristal.</p>
</div>

<p>$$\hat{H} = \sum_j\left[\frac{\hat{p}_j^2}{2m}+\frac K2\,(\hat{x}_{j+1}-\hat{x}_j)^2\right]$$</p>

Tirez sur une masse&nbsp;: elle entraîne ses voisines, qui entraînent les leurs. Le mouvement de chacune semble inextricable. Pourtant il existe des mouvements d'une simplicité parfaite, où toutes les masses oscillent à la **même** pulsation, avec un simple décalage régulier de l'une à la suivante&nbsp;: ce sont les ondes ${\mathrm{e}}^{{\mathrm{i}} kja}$, où $k$ est le vecteur d'onde.

Vérifions-le. La masse $j$ est tirée par ses deux voisines&nbsp;: $m\ddot x\_j = K(x\_{j+1}+x\_{j-1}-2x\_j)$. Dans une onde, passer au voisin de droite multiplie par ${\mathrm{e}}^{{\mathrm{i}} ka}$, passer au voisin de gauche par ${\mathrm{e}}^{-{\mathrm{i}} ka}$. La force est donc

<p>$$K\left({\mathrm{e}}^{{\mathrm{i}} ka}+{\mathrm{e}}^{-{\mathrm{i}} ka}-2\right)x_j = -4K\sin^2\frac{ka}{2}\;x_j$$</p>

Elle est proportionnelle à $x\_j$ lui-même. Les voisines ont disparu de l'équation&nbsp;: chaque masse se croit seule au bout d'un ressort, dont la raideur dépend de $k$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Les modes</div>

Chaque onde de vecteur d'onde $k$ est un oscillateur harmonique indépendant, de pulsation

<p>$$\omega_k = 2\sqrt{\frac Km}\,\left|\sin\frac{ka}{2}\right|$$</p>

</div>

<div class="dyn-fig">
<div class="fig-titre">Chaque masse se mêle de tout, chaque mode s'occupe de lui</div>
<div class="tq-chaine"></div>
<p class="dyn-cap">En haut, un anneau de 24&nbsp;masses déroulé, vu de côté. En dessous à gauche, l'énergie de chaque masse, qui change sans cesse&nbsp;; à droite, l'énergie de chaque mode, rangé par longueur d'onde. Pincez une seule masse&nbsp;: l'énergie se promène partout entre les masses, mais les barres de droite ne bougent plus jamais.</p>
</div>

L'animation montre l'essentiel. Dans l'espace ordinaire, tout le monde échange de l'énergie avec tout le monde. Dans l'espace des ondes, personne n'en échange avec personne. Changer de point de vue a transformé une foule bavarde en une collection de solitaires.

Et nous savons quantifier un solitaire. Chaque mode a son échelle, son ${\hat{a}^\dagger}\_k$ et son ${\hat{a}}\_k$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Phonons</div>

<p>$$\hat{H} = \sum_k\hbar\omega_k\left({\hat{a}^\dagger}_k{\hat{a}}_k+\tfrac12\right)$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le détail du passage aux modes</summary>

L'idée est de décrire le mouvement par ses ondes plutôt que masse par masse, et de voir ce que devient $\hat{H}$. Pour ne pas avoir à nous soucier des bouts de la chaîne, refermons-la en anneau, comme dans l'animation&nbsp;: après la masse $N$ revient la masse 1. Une onde doit alors se raccorder à elle-même après un tour, ${\mathrm{e}}^{{\mathrm{i}} kNa}=1$, ce qui n'autorise que les multiples entiers de $2\pi/(Na)$. Et comme ajouter $2\pi/a$ à $k$ redonne la même onde sur toutes les masses, il n'en reste que $N$ différentes, autant que de masses. Rien ne se perd donc à écrire les positions et les impulsions comme des sommes de ces $N$ ondes&nbsp;:

<p>$$\begin{aligned}
\hat{x}_j &amp;= \frac{1}{\sqrt N}\sum_k\hat{x}_k\,{\mathrm{e}}^{{\mathrm{i}} kja}\\
\hat{p}_j &amp;= \frac1{\sqrt N}\sum_k\hat{p}_k\,{\mathrm{e}}^{{\mathrm{i}} kja}
\end{aligned}$$</p>

Seul l'indice distingue $\hat{x}\_j$, la position d'une masse, de $\hat{x}\_k$, l'amplitude d'une onde à laquelle toutes les masses participent. Remarquons aussi que les ondes $k$ et $-k$ vont par deux. Une position est un nombre réel, et il faut deux ondes complexes opposées pour faire une vraie oscillation, comme dans $\cos\theta = \frac12({\mathrm{e}}^{{\mathrm{i}}\theta}+{\mathrm{e}}^{-{\mathrm{i}}\theta})$. Leurs amplitudes sont donc conjuguées&nbsp;: $\hat{x}\_k^\dagger = \hat{x}\_{-k}$, et de même $\hat{p}\_k^\dagger = \hat{p}\_{-k}$.

Portons ces sommes dans $\hat{H}$, en commençant par l'énergie cinétique. Le carré de $\hat{p}\_j$ est le produit de deux sommes, l'une sur $k$, l'autre sur $q$, et les deux exponentielles se regroupent en une seule. En additionnant sur toutes les masses, on trouve

<p>$$\sum_j\hat{p}_j^2 = \frac1N\sum_{k,q}\hat{p}_k\,\hat{p}_q\,\sum_j{\mathrm{e}}^{{\mathrm{i}}(k+q)ja}$$</p>

Tout repose sur la dernière somme. Chacun de ses termes est une petite flèche de longueur 1, qui tourne toujours du même angle ${(k+q)a}$ quand on passe d'une masse à la suivante. Après un tour d'anneau, ces flèches se sont réparties régulièrement dans toutes les directions, comme les heures sur un cadran, et leur somme est nulle. La seule exception est $q=-k$&nbsp;: l'angle est alors nul, les $N$ flèches sont alignées et leur somme vaut $N$. De toute la somme sur $q$, il ne survit donc qu'un terme, dont le facteur $N$ compense le $1/N$&nbsp;:

<p>$$\sum_j\hat{p}_j^2 = \sum_k\hat{p}_k\,\hat{p}_{-k}$$</p>

L'énergie des ressorts se traite de la même façon, à ceci près que c'est l'allongement $\hat{x}\_{j+1}-\hat{x}\_j$ qu'il faut élever au carré. Or passer à la masse suivante revient, pour une onde, à multiplier par ${\mathrm{e}}^{{\mathrm{i}} ka}$. L'allongement est donc fait des mêmes ondes que la position, chacune multipliée par un simple nombre&nbsp;:

<p>$$\hat{x}_{j+1}-\hat{x}_j = \frac1{\sqrt N}\sum_k\left({\mathrm{e}}^{{\mathrm{i}} ka}-1\right)\hat{x}_k\,{\mathrm{e}}^{{\mathrm{i}} kja}$$</p>

Dans le carré, l'onde $k$ ne rencontre à nouveau que l'onde $-k$. Leurs facteurs ${\mathrm{e}}^{{\mathrm{i}} ka}-1$ et ${\mathrm{e}}^{-{\mathrm{i}} ka}-1$ sont conjugués, si bien que leur produit est le carré d'une longueur&nbsp;: celle de la corde qui, sur le cercle de rayon 1, sous-tend l'angle $ka$. Cette corde mesure $2\left\vert\sin\frac{ka}2\right\vert$, d'où

<p>$$\frac K2\sum_j(\hat{x}_{j+1}-\hat{x}_j)^2 = \frac K2\sum_k4\sin^2\frac{ka}2\;\hat{x}_k\,\hat{x}_{-k}$$</p>

On reconnaît dans $4K\sin^2\frac{ka}2$ la raideur trouvée plus haut en calculant la force, c'est-à-dire $m\omega\_k^2$. L'énergie totale s'écrit donc

<p>$$\hat{H} = \sum_k\left[\frac{\hat{p}_k\hat{p}_{-k}}{2m}+\frac12m\omega_k^2\,\hat{x}_k\hat{x}_{-k}\right]$$</p>

C'est presque une somme d'oscillateurs indépendants. Chaque masse dépendait de ses voisines, qui dépendaient des leurs, et ainsi de suite tout autour de l'anneau&nbsp;; chaque onde ne dépend plus que de son opposée. Pour défaire ce dernier lien, suivons la recette de l'oscillateur seul, mode par mode, en nous souvenant que l'adjoint de $\hat{x}\_k$ est $\hat{x}\_{-k}$&nbsp;:

<p>$$\begin{aligned}
{\hat{a}}_k &amp;= \sqrt{\frac{m\omega_k}{2\hbar}}\left(\hat{x}_k+\frac{{\mathrm{i}}}{m\omega_k}\hat{p}_k\right)\\[1mm]
{\hat{a}^\dagger}_k &amp;= \sqrt{\frac{m\omega_k}{2\hbar}}\left(\hat{x}_{-k}-\frac{{\mathrm{i}}}{m\omega_k}\hat{p}_{-k}\right)
\end{aligned}$$</p>

Ces opérateurs forment-ils de vraies échelles&nbsp;? Une masse ne refuse de commuter qu'avec sa propre impulsion, et la même somme de flèches traduit cette règle pour les ondes&nbsp;: $\hat{x}\_k$ commute avec toutes les impulsions sauf $\hat{p}\_{-k}$, avec laquelle $\[\hat{x}\_k,\hat{p}\_{-k}\] = {\mathrm{i}}\hbar$. C'est la règle de l'oscillateur seul, et justement entre les grandeurs que réunissent ${\hat{a}}\_k$ et ${\hat{a}^\dagger}\_k$. Le calcul déjà fait pour lui donne donc $1$ pour chaque mode, et zéro entre deux modes différents&nbsp;:

<p>$$[{\hat{a}}_k,{\hat{a}^\dagger}_{k'}] = \delta_{kk'}$$</p>

Il ne reste qu'à développer ${\hat{a}^\dagger}\_k{\hat{a}}\_k$, là encore comme pour l'oscillateur seul&nbsp;:

<p>$$\begin{aligned}
\hbar\omega_k\,{\hat{a}^\dagger}_k{\hat{a}}_k = {}&amp;\frac{\hat{p}_{-k}\hat{p}_k}{2m}+\frac12m\omega_k^2\,\hat{x}_{-k}\hat{x}_k\\
&amp;+\frac{{\mathrm{i}}\omega_k}2\left(\hat{x}_{-k}\hat{p}_k-\hat{p}_{-k}\hat{x}_k\right)
\end{aligned}$$</p>

Quand on additionne tous les modes, la première ligne redonne $\hat{H}$. Dans la seconde, comme la somme contient $k$ et $-k$, de même pulsation, on peut échanger leurs rôles dans le premier produit, qui devient $\hat{x}\_k\hat{p}\_{-k}$. La parenthèse est alors le commutateur $\[\hat{x}\_k,\hat{p}\_{-k}\] = {\mathrm{i}}\hbar$, et chaque mode laisse le même résidu que l'oscillateur seul, $-\frac12\hbar\omega\_k$. C'est la formule des phonons&nbsp;:

<p>$$\hat{H} = \sum_k\hbar\omega_k\left({\hat{a}^\dagger}_k{\hat{a}}_k+\tfrac12\right)$$</p>

L'onde qui court vers la droite et celle qui court vers la gauche ont désormais chacune leur échelle, et l'on compte leurs paquets séparément. Une seule onde échappe à ce compte, $k=0$&nbsp;: toutes les masses s'y déplacent ensemble, aucun ressort ne s'allonge et $\omega\_0=0$. Ce n'est plus une vibration mais le cristal entier qui glisse, et on la laisse de côté.

On peut aussi faire le chemin en sens inverse et retrouver l'amplitude d'une onde à partir des échelles. ${\hat{a}^\dagger}\_{-k}$ contient $\hat{x}\_k$ et $\hat{p}\_k$, comme ${\hat{a}}\_k$, mais avec un signe moins devant $\hat{p}\_k$. En additionnant les deux, les impulsions s'en vont&nbsp;:

<p>$$\hat{x}_k = \sqrt{\frac{\hbar}{2m\omega_k}}\left({\hat{a}}_k+{\hat{a}^\dagger}_{-k}\right)$$</p>

Ce mélange a un sens&nbsp;: retirer un paquet qui va vers la droite ou en ajouter un qui va vers la gauche change l'impulsion totale de la même quantité, $-\hbar k$. Le premier champ quantique, dans la [partie&nbsp;4](../tqc4/), sera bâti sur ce modèle.

</details>

Les paquets d'énergie $\hbar\omega\_k$ sont des vibrations du cristal entier. Ils ont une énergie, une impulsion $\hbar k$, ils voyagent, se heurtent, se comptent. On les appelle des **phonons**. Rien ne les distingue de «&nbsp;vraies&nbsp;» particules. Le renversement est complet&nbsp;: et si les vraies particules étaient, elles aussi, les vibrations de quelque chose&nbsp;?

<div class="encadre">
<div class="encadre-titre">Pourquoi tous les électrons sont identiques</div>

Deux phonons de même $k$ ne sont pas deux jumeaux. Ce sont deux marches montées sur la même échelle&nbsp;: demander «&nbsp;lequel est lequel&nbsp;?&nbsp;» n'a pas de sens, pas plus que de demander lequel de vos deux euros est le premier sur votre compte en banque. La TQC affirme que l'électron est l'excitation d'un champ qui emplit tout l'espace. Il n'y a qu'**un** champ électronique&nbsp;; il n'y a donc qu'un modèle d'électron.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le jour où Einstein vit des quanta dans un caillou</div>

En 1907, personne ne comprenait pourquoi le diamant, à température ambiante, absorbe bien moins de chaleur que les autres solides. Einstein osa appliquer aux vibrations des atomes l'idée que Planck n'avait admise, à contrecœur, que pour la lumière&nbsp;: une vibration rapide ne prend l'énergie que par gros paquets $\hbar\omega$. Les atomes du diamant, légers et liés par des ressorts très raides, vibrent si vite que l'agitation thermique n'a presque jamais de quoi payer un paquet entier. Le diamant boude la chaleur parce que [ses marches sont trop hautes](../../../phistat/boltzmann/#des-marches-trop-hautes). C'était la première théorie quantique de la matière solide.

</div>

## Représentation en nombre d'occupation

### Compter au lieu de nommer

Mettons des particules dans une boîte de longueur $L$ (on prend désormais $\hbar=1$). Une particule d'impulsion $p$ est une onde ${\mathrm{e}}^{{\mathrm{i}} px}$. Si l'on referme la boîte sur elle-même en anneau, l'onde doit se raccorder après un tour, donc contenir un nombre entier de longueurs d'onde&nbsp;:

<p>$$p_m = \frac{2\pi m}{L},\qquad m\text{ entier}$$</p>

Pour décrire cinq particules, on pourrait dire&nbsp;: «&nbsp;la première a l'impulsion $p\_1$, la deuxième $p\_2$, la troisième $p\_1$...&nbsp;». Mais numéroter des objets indiscernables, c'est inventer une information que la nature n'a pas. Tout ce qui existe est le **compte**&nbsp;: deux particules dans l'état $p\_1$, une dans $p\_2$, une dans $p\_3$, une dans $p\_5$. On écrit

<p>$$\vert n_1n_2n_3n_4n_5\rangle = \vert 21101\rangle$$</p>

L'énergie de cet état est $\sum\_m n\_m E\_{p\_m}$. Comparons avec celle d'une collection d'oscillateurs&nbsp;: $\sum\_k n\_k\hbar\omega\_k$. C'est la même formule. **Un état d'impulsion occupé par $n$ particules se comporte comme un oscillateur monté au barreau $n$.** On peut donc fabriquer les états de la même manière, avec un opérateur ${\hat{a}^\dagger}\_m$ qui ajoute une particule d'impulsion $p\_m$.

Une seule question reste ouverte, et elle va séparer le monde en deux.

### L'ordre des créations

Créons une particule dans l'état&nbsp;1 puis une dans l'état&nbsp;2, ou l'inverse. Dans les deux cas, on obtient une particule dans chaque état&nbsp;: la même situation physique. Mais «&nbsp;même situation&nbsp;» ne veut pas dire «&nbsp;même vecteur d'état&nbsp;». En effet, l'expérience ne donne accès qu'à des probabilités, qui sont des modules au carré, $\vert\langle\varphi\vert\psi\rangle\vert^2$. Si l'on multiplie $\vert\psi\rangle$ par un nombre $\lambda$ de module 1, toutes ces probabilités restent les mêmes&nbsp;: aucune mesure ne distingue $\lambda\vert\psi\rangle$ de $\vert\psi\rangle$. Les deux ordres de création peuvent donc différer d'un tel facteur&nbsp;:

<p>$${\hat{a}^\dagger}_1{\hat{a}^\dagger}_2 = \lambda\,{\hat{a}^\dagger}_2{\hat{a}^\dagger}_1$$</p>

Cette règle doit valoir pour toute paire, donc aussi en échangeant les noms 1 et 2&nbsp;: ${\hat{a}^\dagger}\_2{\hat{a}^\dagger}\_1 = \lambda\\,{\hat{a}^\dagger}\_1{\hat{a}^\dagger}\_2$. En reportant l'une dans l'autre, on trouve $\lambda^2 = 1$. Échanger deux fois, c'est ne rien faire. Il ne reste que deux possibilités, et la nature utilise les deux.

<div class="tableau-large">

| | $\lambda=+1$&nbsp;: **bosons** | $\lambda=-1$&nbsp;: **fermions** |
|:--|:-:|:-:|
| règle | $\[{\hat{a}}\_i,{\hat{a}^\dagger}\_j\] = \delta\_{ij}$ | $\\{{\hat{c}}\_i,{\hat{c}^\dagger}\_j\\} = \delta\_{ij}$ |
| créations | ${\hat{a}^\dagger}\_i{\hat{a}^\dagger}\_j = {\hat{a}^\dagger}\_j{\hat{a}^\dagger}\_i$ | ${\hat{c}^\dagger}\_i{\hat{c}^\dagger}\_j = -{\hat{c}^\dagger}\_j{\hat{c}^\dagger}\_i$ |
| occupation | 0, 1, 2, 3... | 0 ou 1 |
| exemples | photons, phonons, Higgs | électrons, quarks, neutrinos |

</div>

Le crochet $\[A,B\] = AB-BA$ est le commutateur, l'accolade $\\{A,B\\} = AB+BA$ l'anticommutateur.

La règle des fermions a une conséquence spectaculaire. Prenons deux fois le même état&nbsp;:

<p>$${\hat{c}^\dagger}_i{\hat{c}^\dagger}_i = -\,{\hat{c}^\dagger}_i{\hat{c}^\dagger}_i\quad\Longrightarrow\quad{\hat{c}^\dagger}_i{\hat{c}^\dagger}_i = 0$$</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Principe de Pauli</div>

On ne peut pas mettre deux fermions dans le même état. La tentative ne donne pas un état difficile ou coûteux&nbsp;: elle donne zéro.

</div>

C'est à ce signe moins que la matière doit son volume. Dans un atome, les électrons ne peuvent pas tous s'entasser dans l'état de plus basse énergie&nbsp;; ils s'empilent, et de cet empilement naissent le tableau périodique, la chimie, et le fait que votre main ne traverse pas la table.

<div class="encadre">
<div class="encadre-titre">Le signe des fermions, en pratique</div>

Pour les fermions, l'état $\vert 11\rangle$ exige une convention&nbsp;: disons $\vert 11\rangle = {\hat{c}^\dagger}\_1{\hat{c}^\dagger}\_2\vert 0\rangle$. Un opérateur qui agit sur l'état $i$ doit d'abord se frayer un chemin à travers les opérateurs placés à sa gauche, et paie un signe moins à chacun&nbsp;:

<p>$${\hat{c}^\dagger}_i\vert \cdots n_i\cdots\rangle = (-1)^{\Sigma_i}\sqrt{1-n_i}\;\vert \cdots n_i{+}1\cdots\rangle$$</p>

<p>$${\hat{c}}_i\vert \cdots n_i\cdots\rangle = (-1)^{\Sigma_i}\sqrt{n_i}\;\vert \cdots n_i{-}1\cdots\rangle$$</p>

avec $\Sigma\_i = n\_1+\cdots+n\_{i-1}$, le nombre de fermions à gauche.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Vérifier que faire le tour coûte un signe</summary>

Prenons trois places et deux particules, $\vert 110\rangle$, et échangeons-les en utilisant la place libre&nbsp;: la particule de la place&nbsp;2 va en&nbsp;3, celle de&nbsp;1 va en&nbsp;2, celle de&nbsp;3 va en&nbsp;1. Déplacer, c'est détruire ici et recréer là&nbsp;:

<p>$${\hat{c}^\dagger}_1{\hat{c}}_3\;{\hat{c}^\dagger}_2{\hat{c}}_1\;{\hat{c}^\dagger}_3{\hat{c}}_2\,\vert 110\rangle$$</p>

Pour lire le résultat, regroupons les opérateurs par place. Avec des bosons, c'est permis sans précaution, car deux opérateurs de places différentes commutent&nbsp;:

<p>$$({\hat{a}}_3{\hat{a}^\dagger}_3)\,({\hat{a}^\dagger}_1{\hat{a}}_1)\,({\hat{a}^\dagger}_2{\hat{a}}_2)\,\vert 110\rangle$$</p>

Chaque parenthèse n'agit plus que sur sa place, et la laisse comme elle l'a trouvée. À la place&nbsp;2, ${\hat{a}^\dagger}\_2{\hat{a}}\_2$ retire la particule puis la remet&nbsp;: c'est l'opérateur qui compte les particules, et il en trouve une, d'où un facteur 1. Il en va de même à la place&nbsp;1. La place&nbsp;3 est vide, et l'ordre y est inverse&nbsp;: ${\hat{a}^\dagger}\_3$ y dépose une particule, ${\hat{a}}\_3$ la reprend. Monter du barreau 0 au barreau 1 puis en redescendre donne $\sqrt1\times\sqrt1 = 1$. Le produit des trois parenthèses n'est donc pas égal à 1 en général, mais il vaut 1 sur cet état, et l'on retrouve $+\vert 110\rangle$.

Avec des fermions, les trois parenthèses valent encore 1, pour les mêmes raisons&nbsp;: une place occupée que l'on vide puis remplit, une place vide que l'on remplit puis vide. Mais il faut d'abord former ces parenthèses, et chaque croisement de deux opérateurs coûte maintenant un signe. Amener ${\hat{c}}\_3$ en tête demande un croisement, avec ${\hat{c}^\dagger}\_1$. Ramener ${\hat{c}^\dagger}\_3$ juste derrière lui en demande trois, avec ${\hat{c}}\_1$, ${\hat{c}^\dagger}\_2$ et ${\hat{c}^\dagger}\_1$. Il reste à croiser ${\hat{c}^\dagger}\_2$ et ${\hat{c}}\_1$. Cela fait cinq croisements, donc $(-1)^5 = -1$&nbsp;:

<p>$${\hat{c}^\dagger}_1{\hat{c}}_3\;{\hat{c}^\dagger}_2{\hat{c}}_1\;{\hat{c}^\dagger}_3{\hat{c}}_2\,\vert 110\rangle = -\,\vert 110\rangle$$</p>

Les deux particules ont échangé leurs places, rien n'a changé en apparence, et pourtant l'état a changé de signe.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">La lettre de Bose</div>

En juin 1924, un professeur de Dacca inconnu en Europe, Satyendra Nath Bose, écrit à Einstein. Il lui envoie un article de quelques pages, refusé par une revue britannique, qui retrouve la [loi de Planck](../../../phistat/planck/) en **comptant** les photons d'une façon étrange, comme si deux photons échangés ne faisaient pas deux cas mais un seul. «&nbsp;Bien que je vous sois totalement inconnu, je n'hésite pas à vous adresser cette demande.&nbsp;» Einstein comprend immédiatement, traduit lui-même l'article en allemand et le fait publier. Les particules de Bose sont devenues les bosons.

</div>

### Écarter les murs de la boîte

Quand la boîte devient immense, les impulsions permises se resserrent jusqu'à former un continu. Les sommes deviennent des intégrales, et le symbole de Kronecker un pic de Dirac&nbsp;:

<p>$$[{\hat{a}}_{\boldsymbol{p}},{\hat{a}^\dagger}_{\boldsymbol{q}}] = \delta^{(3)}(\boldsymbol{p}-\boldsymbol{q})$$</p>

<p>$$\hat{H} = \int{\mathrm{d}}^3p\;E_{\boldsymbol{p}}\,{\hat{a}^\dagger}_{\boldsymbol{p}}{\hat{a}}_{\boldsymbol{p}}$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">On retrouve bien les fonctions d'onde habituelles</summary>

Pour deux particules, les règles de commutation donnent

<p>$$\begin{aligned}
\langle\boldsymbol{p}'\boldsymbol{q}'|\boldsymbol{p}\boldsymbol{q}\rangle &amp;= \delta^{(3)}(\boldsymbol{p}'-\boldsymbol{p})\,\delta^{(3)}(\boldsymbol{q}'-\boldsymbol{q})\\
&amp;\quad\pm\delta^{(3)}(\boldsymbol{p}'-\boldsymbol{q})\,\delta^{(3)}(\boldsymbol{q}'-\boldsymbol{p})
\end{aligned}$$</p>

avec le signe $+$ pour les bosons et $-$ pour les fermions. Passons en position avec les ondes $\phi\_{\boldsymbol{p}}(\boldsymbol{x}) = \langle\boldsymbol{x}|\boldsymbol{p}\rangle$, en divisant par $\sqrt{2!}$ parce que chaque paire est comptée deux fois&nbsp;:

<p>$$\frac{1}{\sqrt2}\Big[\phi_{\boldsymbol{p}}(\boldsymbol{x})\phi_{\boldsymbol{q}}(\boldsymbol{y})\pm\phi_{\boldsymbol{q}}(\boldsymbol{x})\phi_{\boldsymbol{p}}(\boldsymbol{y})\Big]$$</p>

C'est la fonction d'onde symétrisée ou antisymétrisée des manuels. On n'a plus besoin de la symétriser à la main&nbsp;: l'algèbre des opérateurs s'en charge.

</details>

## Seconde quantification

### Créer une particule ici

L'opérateur ${\hat{a}^\dagger}\_{\boldsymbol{p}}$ crée une particule d'impulsion parfaitement définie, donc étalée partout. Pour créer une particule **en un point**, il faut superposer toutes les ondes, réglées pour être en phase en ce point et nulle part ailleurs. C'est une transformation de Fourier.

<div class="bloc bloc-def">
<div class="bloc-titre">Opérateurs de champ</div>

Dans une boîte de volume $\mathcal V$&nbsp;:

<p>$$\hat{\psi}^\dagger(\boldsymbol{x}) = \frac{1}{\sqrt{\mathcal V}}\sum_{\boldsymbol{p}}{\mathrm{e}}^{-{\mathrm{i}}\boldsymbol{p}\cdot\boldsymbol{x}}\;{\hat{a}^\dagger}_{\boldsymbol{p}}$$</p>

<p>$$\hat{\psi}(\boldsymbol{x}) = \frac{1}{\sqrt{\mathcal V}}\sum_{\boldsymbol{p}}{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot\boldsymbol{x}}\;{\hat{a}}_{\boldsymbol{p}}$$</p>

$\hat{\psi}^\dagger(\boldsymbol{x})$ crée une particule au point $\boldsymbol{x}$, $\hat{\psi}(\boldsymbol{x})$ en détruit une.

</div>

Vérifions. L'état $\hat{\psi}^\dagger(\boldsymbol{x})\vert 0\rangle$ contient une seule particule, puisque chaque terme de la somme en crée une. Et la probabilité de la trouver en $\boldsymbol{y}$ se lit sur l'amplitude

<p>$$\langle \boldsymbol{y}\vert \hat{\psi}^\dagger(\boldsymbol{x})\vert 0\rangle = \frac1{\mathcal V}\sum_{\boldsymbol{p}}{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot(\boldsymbol{y}-\boldsymbol{x})} = \delta^{(3)}(\boldsymbol{x}-\boldsymbol{y})$$</p>

En $\boldsymbol{y}=\boldsymbol{x}$, toutes les ondes s'ajoutent&nbsp;; ailleurs, elles se détruisent. La particule est bien née en $\boldsymbol{x}$.

Les règles de commutation se transmettent&nbsp;: $\[\hat{\psi}(\boldsymbol{x}),\hat{\psi}^\dagger(\boldsymbol{y})\] = \delta^{(3)}(\boldsymbol{x}-\boldsymbol{y})$ pour des bosons, avec une accolade pour des fermions. Et la densité de particules, qui remplace le $|\psi|^2$ de la mécanique quantique ordinaire, devient un opérateur qui compte ce qui se trouve en $\boldsymbol{x}$&nbsp;:

<p>$$\hat{\rho}(\boldsymbol{x}) = \hat{\psi}^\dagger(\boldsymbol{x})\,\hat{\psi}(\boldsymbol{x})$$</p>

### Promouvoir un opérateur

Comment écrire l'énergie, l'impulsion ou n'importe quelle grandeur dans ce langage&nbsp;? En mécanique quantique ordinaire, un opérateur à une particule est un tableau d'amplitudes $\mathcal A\_{\alpha\beta} = \langle \alpha\vert \hat{\mathcal A}\vert \beta\rangle$&nbsp;: l'amplitude de passer de l'état $\beta$ à l'état $\alpha$. Or passer de $\beta$ à $\alpha$, c'est disparaître de $\beta$ et apparaître en $\alpha$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Promotion d'un opérateur à une particule</div>

<p>$$\hat{A} = \sum_{\alpha\beta}\mathcal A_{\alpha\beta}\;{\hat{a}^\dagger}_\alpha{\hat{a}}_\beta$$</p>

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:110px"><img src="/tqcopchamp.png" alt="Une particule entre dans l&#x27;état bêta, l&#x27;opérateur agit, elle ressort dans l&#x27;état alpha"></div>
<p class="schema-cap">De bas en haut&nbsp;: une particule dans l'état $\beta$ est détruite, l'amplitude $\mathcal A_{\alpha\beta}$ est encaissée, une particule est créée dans l'état $\alpha$.</p>
</div>

Les nombres $\mathcal A\_{\alpha\beta}$ sont les mêmes qu'avant. Mais l'opérateur agit désormais sur un système contenant **un nombre quelconque** de particules&nbsp;: il les fait passer une par une au guichet.

<div class="bloc bloc-ex">
<div class="bloc-titre">L'énergie cinétique</div>

L'impulsion ne change pas l'état d'impulsion&nbsp;: son tableau est diagonal, et la promotion ne fait que compter.

<p>$$\hat{H} = \sum_{\boldsymbol{p}}\frac{\boldsymbol{p}^2}{2m}\,{\hat{a}^\dagger}_{\boldsymbol{p}}{\hat{a}}_{\boldsymbol{p}} = \sum_{\boldsymbol{p}}\frac{\boldsymbol{p}^2}{2m}\,\hat{n}_{\boldsymbol{p}}$$</p>

L'énergie totale est l'énergie de chaque état multipliée par le nombre de ses occupants. On ne pouvait pas espérer moins.

</div>

<div class="bloc bloc-ex">
<div class="bloc-titre">Un potentiel extérieur</div>

En position, un potentiel est diagonal lui aussi&nbsp;: $\hat{V} = \int{\mathrm{d}}^3x\\,V(\boldsymbol{x})\\,\hat{\rho}(\boldsymbol{x})$. Mais réécrit avec les impulsions, il ne l'est plus&nbsp;:

<p>$$\hat{V} = \sum_{\boldsymbol{p}_1\boldsymbol{p}_2}\tilde V_{\boldsymbol{p}_1-\boldsymbol{p}_2}\,{\hat{a}^\dagger}_{\boldsymbol{p}_1}{\hat{a}}_{\boldsymbol{p}_2}$$</p>

où $\tilde V\_{\boldsymbol{q}}$ est la composante de Fourier du potentiel. Une particule arrive avec l'impulsion $\boldsymbol{p}\_2$, reçoit du potentiel un coup $\boldsymbol{p}\_1-\boldsymbol{p}\_2$, et repart avec $\boldsymbol{p}\_1$. **Une bosse de forme quelconque est un distributeur de coups**, et sa transformée de Fourier dit combien elle en distribue de chaque sorte.

</div>

<div class="bloc bloc-ex">
<div class="bloc-titre">Trois états et un potentiel qui les mélange</div>

Prenons trois états de même énergie $E\_0$, et un potentiel qui fait passer de n'importe lequel à n'importe lequel avec la même amplitude $-V/2$. Dans la base $\vert 100\rangle$, $\vert 010\rangle$, $\vert 001\rangle$&nbsp;:

<p>$$H = E_0-\frac V2\begin{pmatrix}1&amp;1&amp;1\\1&amp;1&amp;1\\1&amp;1&amp;1\end{pmatrix}$$</p>

Appliquée au vecteur $(1,1,1)$, la matrice de uns le multiplie par&nbsp;3&nbsp;; appliquée à tout vecteur dont la somme des composantes est nulle, elle donne zéro. Les énergies sont donc $E\_0$ (deux fois) et $E\_0-\frac32V$. L'état le plus bas est la superposition égale des trois&nbsp;:

<p>$$\vert \Omega\rangle = \tfrac{1}{\sqrt3}\big(\vert 100\rangle+\vert 010\rangle+\vert 001\rangle\big)$$</p>

Une particule libre de se partager entre plusieurs états y gagne de l'énergie. C'est le secret de la liaison chimique, et nous le reverrons sous mille formes.

</div>

## La machine au travail&nbsp;: des électrons dans un cristal

### Modèle des liaisons fortes pour l'énergie cinétique

Des électrons vivent sur les sites d'un réseau d'atomes. Un électron cloué sur un site est très confiné, donc très agité (toujours Heisenberg)&nbsp;; le laisser sauter sur le site voisin lui permet de s'étaler et de réduire son énergie d'une quantité $t$. Sauter de $j$ en $i$, c'est ${\hat{c}^\dagger}\_i{\hat{c}}\_j$&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/tqcresij.png" alt="Un électron saute du site j au site i d&#x27;un réseau carré"></div>
<p class="schema-cap">L'électron est détruit au site $j$ et recréé au site voisin $i$.</p>
</div>

<p>$$\hat{H} = -t\sum_{\langle i,j\rangle}\left({\hat{c}^\dagger}_i{\hat{c}}_j+{\hat{c}^\dagger}_j{\hat{c}}_i\right)$$</p>

(la somme porte sur les paires de voisins). C'est encore une chaîne d'objets couplés, et le même remède s'applique&nbsp;: les ondes. Sur un réseau carré de pas $a$, une onde de vecteur $\boldsymbol{k}$ retrouve chez ses quatre voisins les phases ${\mathrm{e}}^{\pm{\mathrm{i}} k\_xa}$ et ${\mathrm{e}}^{\pm{\mathrm{i}} k\_ya}$, d'où

<div class="bloc bloc-theo">
<div class="bloc-titre">Énergie d'un électron sur un réseau carré</div>

<p>$$E_{\boldsymbol{k}} = -2t\,\big(\cos k_xa+\cos k_ya\big)$$</p>

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/tqcdispersion.png" alt="Lignes de niveau de l&#x27;énergie dans le plan des vecteurs d&#x27;onde"></div>
<p class="schema-cap">Lignes d'égale énergie en fonction de $(k_x,k_y)$. Au centre, l'énergie est minimale et les lignes sont des cercles&nbsp;; à mi-remplissage, elles forment un carré.</p>
</div>

Près du centre, $\cos ka\approx1-\frac12k^2a^2$, donc $E\_{\boldsymbol{k}}\approx-4t+ta^2\boldsymbol{k}^2$. Comparez avec l'énergie d'une particule libre, $\boldsymbol{k}^2/2m$&nbsp;: notre électron sautillant se comporte comme une particule libre de masse $m^\* = 1/(2ta^2)$. Cette masse ne doit rien à celle de l'électron&nbsp;; elle mesure seulement la difficulté à sauter. **La masse peut être une propriété du décor.** Gardez cette idée en réserve jusqu'au boson de Higgs.

### Potentiel à deux particules

Deux électrons se repoussent. Il faut maintenant détruire deux particules et en recréer deux&nbsp;:

<p>$$\hat{V} = \frac12\int{\mathrm{d}}^3x\,{\mathrm{d}}^3y\;\hat{\psi}^\dagger(\boldsymbol{x})\hat{\psi}^\dagger(\boldsymbol{y})\,V(\boldsymbol{x}-\boldsymbol{y})\,\hat{\psi}(\boldsymbol{y})\hat{\psi}(\boldsymbol{x})$$</p>

Le $\frac12$ évite de compter deux fois chaque paire. L'ordre des opérateurs, toutes les annihilations à droite, s'appelle l'**ordre normal**. Il est lourd de sens&nbsp;: s'il n'y a pas au moins deux particules à détruire, l'interaction vaut zéro. Un électron seul n'interagit pas avec lui-même, et le vide n'interagit pas du tout.

En impulsion, comme $V$ ne dépend que de la distance entre les deux particules, ce que l'une gagne, l'autre le perd&nbsp;:

<p>$$\hat{V} = \frac12\sum_{\boldsymbol{p}_1\boldsymbol{p}_2\boldsymbol{q}}\tilde V_{\boldsymbol{q}}\;{\hat{a}^\dagger}_{\boldsymbol{p}_1+\boldsymbol{q}}\,{\hat{a}^\dagger}_{\boldsymbol{p}_2-\boldsymbol{q}}\,{\hat{a}}_{\boldsymbol{p}_2}\,{\hat{a}}_{\boldsymbol{p}_1}$$</p>

Cette formule se dessine.

<div class="schema">
<div class="tqc-fig" style="max-width:400px"><img src="/tqcfeyn1.png" alt="Deux particules échangent une impulsion q"></div>
<p class="schema-cap">Notre premier <b>diagramme de Feynman</b>. La particule d'impulsion $\boldsymbol{p}_2$ cède $\boldsymbol{q}$, celle d'impulsion $\boldsymbol{p}_1$ le reçoit. À chaque sommet, l'impulsion est conservée.</p>
</div>

### Modèle de Hubbard

Réunissons les deux effets. Les électrons veulent s'étaler (énergie $t$), mais répugnent à se trouver à deux sur le même site (énergie $U$). Pauli n'autorise la cohabitation qu'à des spins opposés, $\uparrow$ et $\downarrow$&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Modèle de Hubbard</div>

<p>$$\hat{H} = -t\sum_{\langle i,j\rangle,\sigma}\left({\hat{c}^\dagger}_{i\sigma}{\hat{c}}_{j\sigma}+{\hat{c}^\dagger}_{j\sigma}{\hat{c}}_{i\sigma}\right)+U\sum_i\hat{n}_{i\uparrow}\hat{n}_{i\downarrow}$$</p>

</div>

Deux termes, une ligne, et l'un des problèmes les plus difficiles de la physique&nbsp;: on soupçonne ce modèle de contenir le secret des supraconducteurs à haute température, et personne ne sait le résoudre en dimension&nbsp;2. Contentons-nous de deux sites et de deux électrons&nbsp;; la leçon est déjà belle.

**Deux spins parallèles.** Un électron par site. Aucun ne peut sauter, puisque la place est prise par un semblable. Énergie&nbsp;: $E=0$.

**Deux spins opposés.** Le saut est permis. Deux états comptent&nbsp;: $S$, un électron par site, avec la combinaison $\frac1{\sqrt2}(\vert \uparrow,\downarrow\rangle-\vert \downarrow,\uparrow\rangle)$&nbsp;; et $D$, les deux électrons ensemble, sur un site ou sur l'autre. Le saut fait passer de l'un à l'autre avec l'amplitude $-2t$, et $D$ coûte $U$&nbsp;:

<p>$$H = \begin{pmatrix}0&amp;-2t\\-2t&amp;U\end{pmatrix}$$</p>

<p>$$E = \frac U2-\frac12\sqrt{U^2+16t^2}$$</p>

Cette énergie est **toujours négative**, donc toujours meilleure que celle des spins parallèles. Quand la répulsion est forte ($U\gg t$), elle vaut environ $-4t^2/U$.

Relisons ce résultat, car il est extraordinaire. Nulle part nous n'avons mis de force magnétique. Il y a une répulsion électrique, qui ignore les spins, et le principe de Pauli. Et pourtant les spins voisins **préfèrent être opposés**, parce que des spins opposés gardent la liberté de se rendre brièvement visite. La plupart des isolants magnétiques sont ordonnés par ce mécanisme.

<div class="dyn-fig">
<div class="fig-titre">Deux électrons, deux sites</div>
<div class="tq-hubbard"></div>
<p class="dyn-cap">Énergies du modèle de Hubbard à deux sites en fonction de la répulsion $U$ (en unités de $t$). En rose, spins opposés&nbsp;; en bleu, spins parallèles. À droite, la probabilité de trouver les deux électrons sur le même site.</p>
</div>

## À retenir

1. $\hat{H} = \hbar\omega({\hat{a}^\dagger}{\hat{a}}+\frac12)$ avec $\[{\hat{a}},{\hat{a}^\dagger}\]=1$&nbsp;: l'énergie d'un oscillateur se prend par paquets identiques, que ${\hat{a}^\dagger}$ crée et que ${\hat{a}}$ détruit.
2. Une chaîne d'oscillateurs couplés est une collection d'ondes indépendantes. Les paquets d'énergie de chaque onde se comportent comme des particules&nbsp;: les phonons.
3. Des particules identiques ne se nomment pas, elles se comptent. L'échange laisse le choix d'un signe&nbsp;: $+$ pour les bosons, qui s'attroupent, $-$ pour les fermions, qui s'excluent.
4. Un opérateur à une particule devient $\sum\mathcal A\_{\alpha\beta}\\,{\hat{a}^\dagger}\_\alpha{\hat{a}}\_\beta$&nbsp;: retirer de $\beta$, multiplier par l'amplitude, remettre en $\alpha$.
5. Sauts et répulsion forment le modèle de Hubbard, où le magnétisme naît sans aucune force magnétique.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- ${\hat{a}}$ et ${\hat{a}^\dagger}$ ne sont pas des observables. On ne mesure pas une annihilation&nbsp;; on mesure $\hat{n} = {\hat{a}^\dagger}{\hat{a}}$, ou des combinaisons hermitiennes comme ${\hat{a}}+{\hat{a}^\dagger}$.
- $\hat{\psi}^\dagger(\boldsymbol{x})$ n'est pas une fonction d'onde, malgré la lettre. C'est un opérateur&nbsp;: appliqué au vide, il crée une particule en $\boldsymbol{x}$.
- ${\hat{a}}\vert 0\rangle = 0$, alors que $\vert 0\rangle\ne0$&nbsp;: le vide est un état parfaitement respectable, de longueur&nbsp;1. Le nombre zéro, lui, signifie «&nbsp;impossible&nbsp;».
- «&nbsp;Seconde quantification&nbsp;» est un nom malheureux. On ne quantifie pas deux fois&nbsp;; on change de langage pour décrire un nombre variable de particules.
- Pour les fermions, l'ordre des opérateurs compte toujours.

</div>

**Et maintenant&nbsp;?** Notre cristal a un réseau, des atomes, un pas $a$. Le vide n'en a pas. Pour y faire vibrer quelque chose, il faut apprendre à décrire des champs continus qui respectent la relativité. Si l'espace-temps vous est familier, allez droit à la [partie&nbsp;2](../tqc2/), où une équation toute simple va produire un scandale, des énergies négatives. Sinon, un [intermède](../espace-temps/) construit d'abord cette géométrie, avec une lampe et deux montres.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc0/">‹ Partie 0</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../espace-temps/">Intermède ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc1.js"></script>

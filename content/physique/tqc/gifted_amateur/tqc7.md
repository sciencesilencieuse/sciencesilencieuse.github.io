+++
title = "TQC-7 : diagrammes de Feynman"
date = 2021-03-06T14:20:50+01:00
weight = 8
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc6/">‹ Partie 6</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc8/">Partie 8 ›</a>
</nav>

# Dessiner pour calculer

<p class="tqc-source">Partie 7 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

En 1948, calculer une correction à la diffusion de deux électrons prenait des mois, avec des centaines de termes et autant d'occasions de se tromper. Un an plus tard, un étudiant y parvenait en une soirée. Entre les deux, Richard Feynman avait remplacé les formules par de petits dessins.

Ces dessins ont l'air de raconter une histoire&nbsp;: deux particules s'approchent, l'une lance quelque chose, l'autre l'attrape. C'est ce qui les rend si commodes, et un peu trompeurs. Car chaque trait et chaque point du dessin est en réalité un **facteur dans une intégrale**. Ce chapitre explique d'où viennent les dessins, comment les traduire, puis comment en tirer un nombre qu'un détecteur peut confirmer.

Le chemin&nbsp;:

1. décider **ce que l'on mesure**&nbsp;: avant et après, jamais pendant (la matrice $S$)&nbsp;;
2. développer en nombre de **collisions** (Dyson)&nbsp;;
3. transformer chaque terme en une liste de **câblages** (Wick)&nbsp;;
4. **dessiner** les câblages, et ne plus jamais refaire le calcul&nbsp;;
5. passer de l'amplitude au **nombre de clics** dans un détecteur, et retrouver la force de Yukawa au bout du chemin.

## La matrice S

### Ce qu'on mesure

Au CERN, deux protons arrivent de très loin, quelque chose se passe sur une distance d'un milliardième de micromètre, et des particules s'éloignent vers les détecteurs. On ne voit jamais la collision. On connaît ce qui est entré et ce qui est sorti, longtemps avant et longtemps après, quand les particules sont si éloignées qu'elles s'ignorent.

Toute la physique accessible tient donc dans un tableau&nbsp;: une ligne par sortie possible, une colonne par entrée possible, et dans chaque case une amplitude.

<div class="bloc bloc-def">
<div class="bloc-titre">Matrice S</div>

<p>$$S_{fi} = \langle f\vert \,\hat{S}\,\vert i\rangle$$</p>

L'opérateur $\hat{S}$ est l'évolution de $t=-\infty$ à $t=+\infty$. La probabilité de la transition est $|S\_{fi}|^2$.

</div>

$\hat{S}$ est **unitaire**&nbsp;: quelque chose sort toujours. La somme des probabilités de toutes les sorties est égale à 1.

### La représentation d'interaction

Séparons le hamiltonien en une partie libre, que nous savons résoudre, et une interaction&nbsp;: $\hat{H}=\hat{H}\_0+\hat{H}\'$.

À la [partie&nbsp;3](../tqc3/), nous avions hésité entre faire tourner les états ou les opérateurs. Dirac propose un partage. Montons sur un manège qui tourne au rythme de l'évolution libre. Vu du manège, une particule libre est immobile, et si un état bouge, l'interaction est seule responsable.

<div class="tableau-large">

| représentation | les états | les opérateurs |
|:--|:--|:--|
| Schrödinger | tout | rien |
| Heisenberg | rien | tout |
| interaction | l'interaction | l'évolution libre |

</div>

<p>$${\mathrm{i}}\,\frac{{\mathrm{d}}}{{\mathrm{d}} t}\vert \psi_I\rangle = \hat{H}_I(t)\,\vert \psi_I\rangle$$</p>

L'avantage est immense. Les champs, qui sont des opérateurs, évoluent **comme s'ils étaient libres**. Tout ce que nous savons d'eux, modes, commutateurs, propagateurs, reste valable même en présence d'interactions.

### La série de Dyson

Résolvons cette équation par petits pas. À chaque instant, l'état est multiplié par $1-{\mathrm{i}}\hat{H}\_I(t)\\,{\mathrm{d}} t$&nbsp;: soit il ne se passe rien, soit il y a une collision. Au bout du compte, on obtient la somme de toutes les histoires, avec zéro, une, deux collisions...

<p>$$\hat{U} = 1-{\mathrm{i}}\!\int\!{\mathrm{d}} t_1\,\hat{H}_I(t_1)+(-{\mathrm{i}})^2\!\iint\limits_{t_1&gt;t_2}\!{\mathrm{d}} t_1{\mathrm{d}} t_2\,\hat{H}_I(t_1)\hat{H}_I(t_2)+\dots$$</p>

L'ordre est important&nbsp;: la collision la plus ancienne agit la première, donc s'écrit à droite. La contrainte $t\_1\gt t\_2$ est encombrante. On s'en libère en remarquant qu'elle découpe un carré en deux moitiés. Si l'on convient, avec le symbole $T$, de toujours ranger les opérateurs dans l'ordre des dates, les deux moitiés donnent la même chose. On intègre sur tout le carré, et l'on divise par deux.

<div class="schema">
<div class="tqc-fig" style="max-width:320px"><img src="/carredyson.png" alt="Le carré des temps t1, t2 partagé en deux triangles qui contribuent autant"></div>
<p class="schema-cap">Les deux triangles s'échangent quand on échange les noms de $t_1$ et $t_2$. Pour $n$ collisions, un cube découpé en $n!$ parts égales.</p>
</div>

À l'ordre $n$, il y a $n!$ ordres possibles, d'où un facteur $1/n!$. C'est la série de l'exponentielle.

<div class="bloc bloc-theo">
<div class="bloc-titre">Série de Dyson</div>

<p>$$\hat{S} = T\exp\left(-{\mathrm{i}}\int\!{\mathrm{d}}^4x\;\hat{{\mathcal{H}}}_I(x)\right)$$</p>

</div>

Elle est relativiste, malgré le $T$&nbsp;: quand l'ordre des dates dépend de l'observateur, les opérateurs commutent, et l'ordre ne compte plus ([partie&nbsp;6](../tqc6/)).

<div class="encadre anecdote">
<div class="encadre-titre">Dans un autocar, quelque part au Nebraska</div>

En 1948, deux théories rivales donnent les mêmes résultats en électrodynamique. Celle de Julian Schwinger est une cathédrale de calculs&nbsp;; celle de Feynman, une collection de dessins que presque personne ne comprend. Freeman Dyson, 24&nbsp;ans, a passé l'été avec l'un, puis avec l'autre. En septembre, dans un autocar Greyhound qui traverse le Nebraska de nuit, tout se met en place&nbsp;: les deux théories n'en font qu'une, et c'est la série ci-dessus qui les relie. Dyson n'a jamais passé de doctorat.

</div>

<div class="encadre">
<div class="encadre-titre">Une série qui diverge et qui marche</div>

Dyson remarqua plus tard que sa série ne converge pas. En électrodynamique, les termes diminuent d'abord d'un facteur 137 à chaque ordre, puis, vers le 137<sup>e</sup>, commencent à regrossir. On s'arrête donc bien avant. Les cinq premiers ordres suffisent pour prédire le magnétisme de l'électron avec douze chiffres exacts.

</div>

### Le théorème de Wick

Chaque terme de la série est un produit de champs libres, coincé entre une entrée et une sortie. Il s'agit d'évaluer des choses comme

<p>$$\langle 0\vert T\,\hat{\phi}_1\hat{\phi}_2\hat{\phi}_3\hat{\phi}_4\vert 0\rangle$$</p>

où $\hat{\phi}\_k$ est le champ au point $x\_k$. Chaque champ crée ou détruit une particule. Pour que l'on parte du vide et qu'on y revienne, **toute particule créée en un point doit être détruite en un autre**. Les champs vont donc par paires. Une paire de champs s'appelle une **contraction**. On la note par un crochet&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:365px"><img src="/wick-def-contraction.svg" alt="Contraction de deux champs : produit chronologique moins produit normal"></div>
<p class="schema-cap">C'est l'écart entre le produit rangé par dates et le produit rangé «&nbsp;créations à gauche&nbsp;».</p>
</div>

Et nous connaissons sa valeur, c'est le propagateur de Feynman&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:183px"><img src="/wick-theo-contraction.svg" alt="La contraction de deux champs vaut le propagateur de Feynman"></div>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Wick</div>

La valeur moyenne dans le vide d'un produit chronologique de champs libres est la somme, sur **toutes les façons de grouper les champs par paires**, des produits de propagateurs.

</div>

Avec quatre champs, il y a trois façons de faire&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:512px"><img src="/wick-quatre-champs-vide.svg" alt="Les trois appariements de quatre champs"></div>
</div>

<p>$$\begin{aligned}
&amp;\Delta(x_1,x_2)\,\Delta(x_3,x_4)\\
&amp;+\Delta(x_1,x_3)\,\Delta(x_2,x_4)\\
&amp;+\Delta(x_1,x_4)\,\Delta(x_2,x_3)
\end{aligned}$$</p>

<div class="dyn-fig">
<div class="fig-titre">Toutes les façons de câbler</div>
<div class="tq-wick"></div>
<p class="dyn-cap">Chaque point est un champ, chaque lien un propagateur $\Delta$. Le programme parcourt tous les câblages. Avec 4 champs, il y en a 3&nbsp;; avec 6, déjà 15&nbsp;; avec 10, il y en a 945. En regroupant les points par quatre, chacun devient un vertex de la théorie $\phi^4$, et des diagrammes apparaissent.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">D'où vient ce théorème&nbsp;?</summary>

Séparons chaque champ en sa partie annihilation $\hat{\phi}\_{\mathrm{a}}$ et sa partie création $\hat{\phi}\_{\mathrm{c}}$. Prenons deux champs, le premier étant le plus récent. Parmi les quatre produits, un seul n'est pas déjà rangé «&nbsp;créations à gauche&nbsp;»&nbsp;: $\hat{\phi}\_{\mathrm{a}}(x)\hat{\phi}\_{\mathrm{c}}(y)$. Le ranger coûte un commutateur, qui est un simple nombre, $D(x-y)$. Dans l'autre ordre des dates, on trouve $D(y-x)$. Les deux ensemble forment $\Delta(x-y)$. Donc

<p>$$T\,\hat{\phi}(x)\hat{\phi}(y) = N[\hat{\phi}(x)\hat{\phi}(y)]+\Delta(x-y)$$</p>

Pour davantage de champs, on range de proche en proche&nbsp;; chaque fois qu'une annihilation doit passer par-dessus une création, elle laisse derrière elle un $\Delta$. On obtient toutes les contractions possibles, partielles ou complètes. Pour quatre champs&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:429px"><img src="/wick-quatre-champs.svg" alt="Développement complet de Wick pour quatre champs"></div>
</div>

Dans le vide, tout produit normal restant donne zéro. Seuls survivent les câblages complets. Pour des fermions, il faut ajouter un signe moins chaque fois que deux fils se croisent.

</details>

## Les diagrammes de Feynman

### Lire un dessin avant de savoir le calculer

Le temps monte le long de la page. Une ligne est un propagateur. Sa flèche suit la **charge**&nbsp;: elle monte pour une particule, descend pour une antiparticule.

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/diagpart.png" alt="Une ligne dont la flèche monte est une particule, une flèche qui descend une antiparticule"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:520px"><img src="/diaghist.png" alt="Une ligne en zigzag : création d&#x27;une paire puis annihilation"></div>
<p class="schema-cap">Le zigzag de la <a href="../tqc2/">partie&nbsp;2</a>, commenté. Une paire naît en $t_1$, l'antiparticule rencontre en $t_2$ la particule du début. Celle qui sort n'est pas «&nbsp;la même&nbsp;» que celle qui est entrée&nbsp;; mais comme elles sont identiques, la question n'a pas de sens.</p>
</div>

### Le bestiaire des interactions

Une interaction est un produit de champs pris au même point. Chaque champ est une patte, et le point est un **vertex**. Pour lire un lagrangien, il suffit de compter les pattes.

**Une source** $J\phi$&nbsp;: une patte.

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/diagsource.png" alt="Une source J d&#x27;où sort une ligne"></div>
</div>

**La théorie** $\phi^4$, avec ${\mathcal{H}}\_I = \frac{\lambda}{4!}\phi^4$&nbsp;: quatre pattes identiques.

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/diagauto.png" alt="Quatre lignes se rencontrant en un point"></div>
</div>

**Le type Yukawa**, ${\mathcal{H}}\_I = g\\,\psi^\dagger\psi\\,\phi$&nbsp;: une particule arrive, une repart, et un quantum du champ $\phi$ est émis ou absorbé. L'électrodynamique a la même silhouette, avec un photon.

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/diagyuk.png" alt="Une ligne psi entrante, une sortante et une ligne phi"></div>
</div>

**L'interaction de Coulomb** non relativiste, instantanée, entre deux points distincts.

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/diagcoulomb.png" alt="Deux particules reliées par une ligne ondulée instantanée"></div>
</div>

L'intégrale $\int{\mathrm{d}}^4x$ de Dyson ajoute&nbsp;: la rencontre peut avoir lieu **n'importe où, n'importe quand**. On additionne toutes les possibilités.

### $\phi^4$&nbsp;: un premier exemple complet

#### Choisir l'élément de matrice

Une particule entre avec l'impulsion $p$, une particule sort avec l'impulsion $q$. Que vaut $\langle q\vert \hat{S}\vert p\rangle$&nbsp;? Pour alléger la suite, on choisit des états normalisés de façon relativiste&nbsp;:

<p>$$\vert p\rangle = (2\pi)^{3/2}\sqrt{2E_{\boldsymbol{p}}}\;{\hat{a}^\dagger}_{\boldsymbol{p}}\vert 0\rangle$$</p>

#### Moudre avec Wick

Au premier ordre, il y a un vertex en $z$, avec ses quatre pattes, une particule qui entre et une qui sort. Il faut câbler ces six objets deux par deux. Il y a $5\times3\times1=15$ façons, et elles se rangent en deux familles.

**Famille A**&nbsp;: l'entrée est reliée directement à la sortie, et les quatre pattes entre elles. Trois façons.

<div class="schema">
<div class="tqc-fig" style="max-width:265px"><img src="/wick19-familleA.svg" alt="Exemple de contraction de la famille A"></div>
</div>

**Famille B**&nbsp;: l'entrée est reliée à une patte, la sortie à une autre, les deux dernières ensemble. $4\times3=12$ façons.

<div class="schema">
<div class="tqc-fig" style="max-width:267px"><img src="/wick19-familleB.svg" alt="Exemple de contraction de la famille B"></div>
</div>

Il ne reste qu'à savoir ce que vaut chaque fil. Entre deux champs, c'est $\Delta$. Entre un champ et une particule qui entre, c'est l'onde plane ${\mathrm{e}}^{-{\mathrm{i}} p\cdot z}$&nbsp;; avec une particule qui sort, ${\mathrm{e}}^{+{\mathrm{i}} q\cdot z}$.

<details class="encadre calcul">
<summary class="encadre-titre">Les quatre sortes de fils</summary>

Champ avec champ&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:298px"><img src="/wick19-phiphi.svg" alt="Contraction de deux champs"></div>
</div>

Champ avec état initial&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:240px"><img src="/wick19-phi-adag.svg" alt="Contraction d&#x27;un champ et d&#x27;une particule entrante"></div>
</div>

Champ avec état final&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/wick19-aq-phi.svg" alt="Contraction d&#x27;un champ et d&#x27;une particule sortante"></div>
</div>

État initial avec état final, rien ne s'est passé&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:158px"><img src="/wick19-aa.svg" alt="Contraction d&#x27;une particule entrante et sortante"></div>
</div>

Pour la deuxième, il suffit de remplacer $\hat{\phi}(z)$ par ses modes&nbsp;: seul ${\hat{a}}\_{\boldsymbol{q}}{\hat{a}^\dagger}\_{\boldsymbol{p}}$ survit, et donne $\delta^{(3)}(\boldsymbol{q}-\boldsymbol{p})$. Les facteurs $(2\pi)^{3/2}\sqrt{2E}$ qui apparaissent au dénominateur sont exactement ceux que l'on a mis dans la définition de $\vert p\rangle$. Ils ont été choisis pour disparaître.

</details>

#### Dessiner

Posons un point en $z$, tirons-en quatre pattes, et relions-les.

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/familleab.png" alt="À gauche une ligne droite et un huit séparé ; à droite une ligne portant une boucle"></div>
<p class="schema-cap">À gauche, la famille A&nbsp;: la particule passe tout droit pendant qu'à côté le vide s'agite tout seul. À droite, la famille B&nbsp;: la particule rencontre l'agitation du vide, et repart.</p>
</div>

Voilà&nbsp;: **les diagrammes de Feynman sont les câblages de Wick**. Rien de plus, rien de moins.

La famille B vaut

<p>$$\frac{-{\mathrm{i}}\lambda}{2}\,(2\pi)^4\delta^{(4)}(q-p)\int\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}\,\frac{{\mathrm{i}}}{k^2-m^2+{\mathrm{i}}\varepsilon}$$</p>

Le facteur $\frac12$ est $12/4!$. Le $\delta$ dit que l'impulsion est conservée. Quant à l'intégrale, elle additionne toutes les impulsions $k$ qui peuvent circuler dans la boucle, et elle est **infinie**. Rangeons ce problème dans un tiroir&nbsp;; nous l'ouvrirons à la [partie&nbsp;12](../tqc11/).

### Anatomie d'un diagramme

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/diaganat.png" alt="Un diagramme avec lignes externes et internes, et un diagramme du vide séparé"></div>
</div>

- Les **lignes externes** sont les particules réelles qui entrent et sortent.
- Les **lignes internes** relient deux vertex. Ce sont les particules virtuelles.
- Un **diagramme du vide** ne touche à rien. Il ne fait que multiplier toutes les amplitudes par un même nombre, et l'on peut l'oublier.
- Un diagramme **connexe** est d'un seul tenant. Deux morceaux séparés racontent deux histoires indépendantes.

### Les règles du jeu

Maintenant que nous savons d'où viennent les dessins, inversons le travail&nbsp;: on dessine d'abord, on traduit ensuite.

<div class="bloc bloc-theo">
<div class="bloc-titre">Règles de Feynman de la théorie $\phi^4$</div>

- chaque vertex&nbsp;: $-{\mathrm{i}}\lambda$&nbsp;;
- chaque ligne interne d'impulsion $q$&nbsp;: $\dfrac{{\mathrm{i}}}{q^2-m^2+{\mathrm{i}}\varepsilon}$&nbsp;;
- l'impulsion est conservée à chaque vertex&nbsp;;
- on intègre sur chaque impulsion restée libre, avec $\displaystyle\int\\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}$&nbsp;;
- chaque ligne externe&nbsp;: 1&nbsp;;
- on divise par le facteur de symétrie $D$&nbsp;;
- on multiplie le tout par $(2\pi)^4\delta^{(4)}(\text{sorties}-\text{entrées})$.

</div>

Pourquoi l'impulsion est-elle conservée à chaque vertex&nbsp;? Parce que le vertex peut être n'importe où. Additionner des ondes ${\mathrm{e}}^{{\mathrm{i}}(\dots)\cdot x}$ sur tout l'espace donne zéro, sauf si le total des impulsions est nul. C'est encore Noether&nbsp;: pas d'endroit privilégié, donc impulsion conservée.

<div class="bloc bloc-ex">
<div class="bloc-titre">La boucle triple</div>

Au deuxième ordre, le théorème de Wick produit toute une galerie&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/diagordre2.png" alt="Les diagrammes à deux vertex ; celui à trois lignes internes est entouré"></div>
</div>

Prenons celui qui est entouré, deux vertex reliés par trois lignes (on l'appelle *sunset*, le coucher de soleil).

<div class="schema">
<div class="tqc-fig" style="max-width:200px"><img src="/diagsatp.png" alt="Le diagramme sunset avec ses impulsions"></div>
</div>

L'impulsion $q$ se partage entre les trois lignes. Deux sont libres, la troisième est imposée. On lit&nbsp;:

<p>$$\frac{(-{\mathrm{i}}\lambda)^2}{6}\!\iint\!\frac{{\mathrm{d}}^4k_2\,{\mathrm{d}}^4k_3}{(2\pi)^8}\,\Delta(k_2)\,\Delta(k_3)\,\Delta(q-k_2-k_3)$$</p>

à multiplier par $(2\pi)^4\delta^{(4)}(q-p)$. Aucun calcul n'a été nécessaire pour l'écrire.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le même diagramme, sans les règles</summary>

<div class="schema">
<div class="tqc-fig" style="max-width:725px"><img src="/wicksaturne.svg" alt="Les contractions donnant le diagramme sunset"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:170px"><img src="/diagsat.png" alt="Le diagramme sunset avec ses vertex w et y"></div>
</div>

Une patte de $w$ reçoit la particule, une patte de $y$ la laisse partir, les trois autres sont nouées deux à deux. En positions&nbsp;:

<p>$$-\frac{\lambda^2}{6}\iint{\mathrm{d}}^4y\,{\mathrm{d}}^4w\;{\mathrm{e}}^{{\mathrm{i}} q\cdot y}\,\Delta(y-w)^3\,{\mathrm{e}}^{-{\mathrm{i}} p\cdot w}$$</p>

Remplaçons chaque $\Delta$ par son intégrale sur les impulsions. L'intégrale sur $y$ donne $\delta^{(4)}(k\_1+k\_2+k\_3-q)$, celle sur $w$ donne la conservation globale. On retrouve l'expression ci-dessus.

</details>

### Les facteurs de symétrie

D'où sort ce 6&nbsp;? Le $4!$ de $\frac\lambda{4!}$ et le $n!$ de Dyson ont été prévus pour compenser le nombre de câblages qui donnent le même dessin. Ils le compensent **presque** toujours. Quand un dessin a des parties interchangeables, on a trop divisé, et il reste un facteur $1/D$, où $D$ est le nombre de façons d'échanger des morceaux sans changer le dessin.

- Une boucle qui revient sur le même vertex&nbsp;: on peut la retourner, $D=2$.
- Deux vertex reliés par $n$ lignes&nbsp;: on peut les permuter, $D=n!$.

<div class="schema">
<div class="tqc-fig" style="max-width:560px"><img src="/facteurs-symetrie.png" alt="Neuf diagrammes avec leur facteur de symétrie"></div>
<p class="schema-cap">Exercez-vous en cachant les réponses. (c) Deux boucles que l'on peut retourner, et échanger&nbsp;: $2\times2\times2=8$. (d) Trois lignes&nbsp;: $3!=6$. (h) Deux boucles, et l'échange de la gauche et de la droite&nbsp;: 8.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Vérifier le 6 en comptant</summary>

Deux vertex interchangeables&nbsp;: 2 façons de choisir celui qui reçoit la particule. Puis 4 pattes pour l'entrée, 4 pour la sortie, et $3!=6$ façons de nouer les trois pattes restantes. Total&nbsp;: $2\times4\times4\times6=192$. À diviser par $2!\\,(4!)^2=1152$. Il reste $192/1152=1/6$.

</details>

<div class="exercice">
<div class="exercice-titre">Traduire trois dessins</div>

<div class="schema">
<div class="tqc-fig" style="max-width:480px"><img src="/extroisdiag.png" alt="Trois diagrammes à traduire en intégrales"></div>
</div>

Écrire l'amplitude des trois diagrammes ci-dessus (sans le $\delta$ global).

</div>

<details class="solution">
<summary>Réponse</summary>

Posons $\Delta(k)={\mathrm{i}}/(k^2-m^2+{\mathrm{i}}\varepsilon)$ et $B = \displaystyle\int\\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}\Delta(k)$.

(a) $\\;\dfrac{-{\mathrm{i}}\lambda}{2}\\,B$

(b) Le même, multiplié par le «&nbsp;huit&nbsp;» du vide, $\dfrac{-{\mathrm{i}}\lambda}{8}\\,B^2$ (et par le volume de l'espace-temps, car le huit peut être n'importe où). Le vide se factorise.

(c) $\\;\dfrac{(-{\mathrm{i}}\lambda)^2}{4}\\,B\\,\Delta(p)\\,B$. Entre les deux boucles, la ligne porte l'impulsion $p$.

</details>

### Première diffusion&nbsp;: deux particules entrent, deux sortent

À l'ordre zéro, elles se croisent sans se voir.

<div class="schema">
<div class="tqc-fig" style="max-width:300px"><img src="/diagzero.png" alt="Deux particules passent sans interagir"></div>
</div>

Avec un vertex, le dessin le plus simple qui soit, et l'amplitude la plus simple qui soit, $-{\mathrm{i}}\lambda$. Elle ne dépend d'aucun angle&nbsp;: la diffusion est la même dans toutes les directions.

<div class="schema">
<div class="tqc-fig" style="max-width:210px"><img src="/diagarbre.png" alt="Quatre lignes se croisant en un vertex"></div>
</div>

Avec deux vertex, une boucle apparaît, donc une intégrale, $\dfrac{(-{\mathrm{i}}\lambda)^2}{2}\displaystyle\int\\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}\\,\Delta(k)\\,\Delta(p\_1+p\_2-k)$, et de nouveau un infini.

<div class="schema">
<div class="tqc-fig" style="max-width:200px"><img src="/diagbulle.png" alt="Deux vertex reliés par deux lignes"></div>
</div>

Un diagramme sans boucle s'appelle un **arbre**. Les arbres donnent la physique classique&nbsp;; chaque boucle apporte une correction quantique, plus petite, et plus difficile.

<div class="schema">
<div class="tqc-fig" style="max-width:320px"><img src="/diagfeyorganigramme.png" alt="Organigramme : du lagrangien aux amplitudes"></div>
<p class="schema-cap">Tout le chemin parcouru. Une fois les règles établies, on saute directement du lagrangien aux amplitudes.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Pocono, 1948&nbsp;: le désastre</div>

Quand Feynman présente ses dessins à l'élite de la physique, au printemps 1948, c'est un échec complet. Teller invoque le principe d'exclusion, Dirac demande si c'est unitaire («&nbsp;est-ce que quoi&nbsp;?&nbsp;»), et Bohr se lève pour expliquer à ce jeune homme que la mécanique quantique a justement aboli les trajectoires. Un an plus tard, à un congrès, quelqu'un annonce un résultat obtenu en six mois de calculs. Feynman le vérifie dans la nuit, et y ajoute un cas que l'auteur n'avait pas su traiter. «&nbsp;C'est à ce moment-là, dira-t-il, que j'ai su que j'avais quelque chose.&nbsp;»

</div>

## Théorie de la diffusion

### La théorie $\psi^\dagger\psi\phi$, doublure de l'électrodynamique

$\phi^4$ n'a qu'une sorte de particules. Prenons une théorie avec deux personnages, comme l'électrodynamique, mais sans les complications du spin&nbsp;:

<p>$$\begin{aligned}
{\mathcal{L}} &amp;= \partial^\mu\psi^\dagger\partial_\mu\psi-m^2\psi^\dagger\psi\\
&amp;\quad+\tfrac12(\partial_\mu\phi)^2-\tfrac12\mu^2\phi^2-g\,\psi^\dagger\psi\,\phi
\end{aligned}$$</p>

- Les **psions** (champ complexe $\psi$, masse $m$) jouent le rôle des électrons. Ils ont des antiparticules, les antipsions.
- Les **phions** (champ réel $\phi$, masse $\mu$) jouent le rôle des photons.

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/vertyuk.png" alt="Le vertex à trois pattes : psi, psi croix et phi"></div>
</div>

Le champ $\hat{\psi}$ détruit un psion ou crée un antipsion&nbsp;; $\hat{\psi}^\dagger$ fait l'inverse. Les trois pattes du vertex sont toutes différentes, donc aucun morceau n'est interchangeable&nbsp;: **tous les facteurs de symétrie valent 1**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Règles de Feynman de la théorie $\psi^\dagger\psi\phi$</div>

- chaque vertex&nbsp;: $-{\mathrm{i}} g$&nbsp;;
- ligne interne de phion&nbsp;: $\dfrac{{\mathrm{i}}}{q^2-\mu^2+{\mathrm{i}}\varepsilon}$&nbsp;; de psion&nbsp;: $\dfrac{{\mathrm{i}}}{q^2-m^2+{\mathrm{i}}\varepsilon}$&nbsp;;
- conservation à chaque vertex, intégration sur les impulsions libres, lignes externes&nbsp;: 1.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le dictionnaire complet des contractions</summary>

La règle&nbsp;: une contraction est non nulle si l'un détruit ce que l'autre a créé. Une exponentielle ${\mathrm{e}}^{-{\mathrm{i}} p\cdot x}$ signale ce qui entre, ${\mathrm{e}}^{+{\mathrm{i}} p\cdot x}$ ce qui sort.

Lignes internes&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:302px"><img src="/wickprop1.svg" alt="Propagateur du psion"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:284px"><img src="/wickprop2.svg" alt="Propagateur du phion"></div>
</div>

Psion entrant, psion sortant&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:227px"><img src="/wickpsion1.svg" alt="Psion entrant"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:243px"><img src="/wickpsion2.svg" alt="Psion sortant"></div>
</div>

Antipsion entrant, antipsion sortant&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:233px"><img src="/wickantipsion1.svg" alt="Antipsion entrant"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:226px"><img src="/wickantipsion2.svg" alt="Antipsion sortant"></div>
</div>

Phion entrant, phion sortant&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:221px"><img src="/wickphion1.svg" alt="Phion entrant"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:228px"><img src="/wickphion2.svg" alt="Phion sortant"></div>
</div>

</details>

### Premières récoltes&nbsp;: le têtard et l'huître

Un psion seul entre, un psion seul sort. Avec un seul vertex, la patte de phion ne sait pas où aller&nbsp;: l'amplitude est nulle. Avec deux vertex, deux dessins d'un seul tenant sont possibles.

**Le têtard.** Le phion émis va se perdre dans une boucle de psion.

<div class="schema">
<div class="tqc-fig" style="max-width:364px"><img src="/wicktetard.svg" alt="Contractions du têtard"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/diagtetard.png" alt="Le diagramme têtard"></div>
</div>

La boucle mesure la densité de psions dans le vide, que l'on a décidé de compter pour zéro. Le têtard ne contribue donc pas ici. Dans un métal, où l'état de base est rempli d'électrons, il est bien vivant.

**L'huître.** Le psion émet un phion, puis le rattrape lui-même.

<div class="schema">
<div class="tqc-fig" style="max-width:371px"><img src="/wickhuitre.svg" alt="Contractions de l&#x27;huître"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:230px"><img src="/diaghuitre.png" alt="Le diagramme huître"></div>
</div>

<p>$$(-{\mathrm{i}} g)^2\int\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}\,\frac{{\mathrm{i}}}{k^2-\mu^2+{\mathrm{i}}\varepsilon}\,\frac{{\mathrm{i}}}{(p-k)^2-m^2+{\mathrm{i}}\varepsilon}$$</p>

C'est la **self-énergie**&nbsp;: une particule n'est jamais seule, elle est toujours accompagnée de ce qu'elle émet et réabsorbe. Un psion «&nbsp;nu&nbsp;» n'existe pas.

Les autres câblages sont en deux morceaux, avec un bout de vide à part, que l'on ignore.

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/diagdecon.png" alt="Deux diagrammes déconnectés"></div>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le têtard et son concurrent</div>

Le nom «&nbsp;têtard&nbsp;» (*tadpole*) est dû à Sidney Coleman. La revue *Physical Review* jugea le mot indigne d'une publication savante et lui demanda d'en trouver un autre. Coleman proposa «&nbsp;spermion&nbsp;». La revue accepta «&nbsp;têtard&nbsp;».

</div>

### La grammaire des processus&nbsp;: les canaux $t$, $u$, $s$

Lançons maintenant deux particules l'une contre l'autre.

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/expdiff.png" alt="Deux particules arrivent face à face et repartent dans d&#x27;autres directions"></div>
</div>

**Le canal $t$.** Chaque psion passe par son vertex, et ils échangent un phion.

<div class="schema">
<div class="tqc-fig" style="max-width:413px"><img src="/wickcanalt.svg" alt="Contractions du canal t"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/diagcanalt.png" alt="Le canal t : échange d&#x27;un phion"></div>
</div>

**Le canal $u$.** Le même échange, mais les sorties sont permutées. Comme les deux psions sont identiques, personne ne peut dire lequel est lequel&nbsp;: les chemins sont indiscernables, donc **les amplitudes s'ajoutent**.

<div class="schema">
<div class="tqc-fig" style="max-width:399px"><img src="/wickcanalu.svg" alt="Contractions du canal u"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:300px"><img src="/diagcanalu.png" alt="Le canal u : échange avec sorties croisées"></div>
</div>

**Le canal $s$.** Un psion et un antipsion peuvent faire mieux&nbsp;: s'annihiler. Ils ne sont plus qu'un phion, qui redonne naissance à une paire.

<div class="schema">
<div class="tqc-fig" style="max-width:417px"><img src="/wickcanals.svg" alt="Contractions du canal s"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:300px"><img src="/diagcanals.png" alt="Le canal s : annihilation puis création"></div>
</div>

Tournez la feuille du canal $s$ d'un quart de tour&nbsp;: vous obtenez le canal $t$. C'est le même dessin, lu dans une autre direction du temps.

Dans les trois cas, l'impulsion du phion est entièrement fixée. Il n'y a rien à intégrer, et l'amplitude est simplement

<p>$$(-{\mathrm{i}} g)^2\;\frac{{\mathrm{i}}}{q^2-\mu^2+{\mathrm{i}}\varepsilon}$$</p>

<div class="schema">
<div class="tqc-fig" style="max-width:600px"><img src="/diagstup.png" alt="Les trois canaux avec les impulsions des particules et du phion échangé"></div>
</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Variables de Mandelstam</div>

<p>$$t = (p'-p)^2,\qquad u = (p'-k)^2,\qquad s = (p+k)^2$$</p>

$t$ et $u$ mesurent l'impulsion transférée, $s$ le carré de l'énergie totale disponible. Pour quatre particules de masse $m$, $s+t+u=4m^2$.

</div>

<div class="bloc bloc-prop">
<div class="bloc-titre">Qui s'ajoute à qui</div>

- psion + psion&nbsp;: $t+u$&nbsp;;
- psion + antipsion&nbsp;: $t+s$.

</div>

Dans le canal $s$, quelque chose de spectaculaire se produit quand l'énergie de la collision atteint tout juste la masse $\mu$ du phion&nbsp;: le dénominateur s'annule, et l'amplitude s'emballe. C'est une **résonance**. En balayant l'énergie d'un accélérateur et en guettant le pic, on découvre une particule et on lit sa masse. Le $Z$ fut pesé ainsi, à un quarante-millième près.

### De l'amplitude au nombre mesuré

#### L'amplitude utile

Toutes nos amplitudes traînent un $(2\pi)^4\delta^{(4)}$, et $\hat{S}$ contient un terme «&nbsp;rien ne se passe&nbsp;». Mettons-les de côté.

<div class="bloc bloc-def">
<div class="bloc-titre">Amplitude invariante</div>

<p>$$\langle f\vert \,\hat{S}-1\,\vert i\rangle = {\mathrm{i}}{\mathcal{M}}\;(2\pi)^4\,\delta^{(4)}\Big(\sum p_{\mathrm{f}}-\sum p_{\mathrm{i}}\Big)$$</p>

${\mathrm{i}}{\mathcal{M}}$ est la somme des diagrammes **connexes** et **amputés**.

</div>

«&nbsp;Amputés&nbsp;»&nbsp;: on coupe les huîtres qui poussent sur les lignes externes. Elles ne disent rien de la collision, seulement de ce qu'est une particule bien habillée. La [partie&nbsp;12](../tqc11/) s'en occupe.

#### La section efficace

Lancez des grains de sable sur une cible cachée derrière un rideau. En comptant les rebonds, vous en déduisez la surface de la cible. En physique des particules, la «&nbsp;surface&nbsp;» est celle qu'il **faudrait** à une cible opaque pour dévier autant de projectiles.

<div class="bloc bloc-def">
<div class="bloc-titre">Section efficace</div>

<p>$$\text{évènements par seconde} = \sigma\times\text{luminosité}$$</p>

$\dfrac{{\mathrm{d}}\sigma}{{\mathrm{d}}\Omega}$ est la part envoyée dans chaque direction.

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:520px"><img src="/schemdiff.png" alt="Un faisceau, une cible, un détecteur couvrant un angle solide"></div>
</div>

L'unité est le **barn**, $10^{-28}$&nbsp;m², la surface d'un gros noyau. (Des physiciens du projet Manhattan trouvaient cette cible «&nbsp;aussi grosse qu'une grange&nbsp;», *barn* en anglais.)

Le passage de ${\mathcal{M}}$ à $\sigma$ est une comptabilité&nbsp;: on multiplie la probabilité $|{\mathcal{M}}|^2$ par le nombre d'états finals possibles, et l'on divise par le flux incident. Pour deux particules de même masse, dans le référentiel du centre de masse&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Section efficace différentielle</div>

<p>$$\frac{{\mathrm{d}}\sigma}{{\mathrm{d}}\Omega} = \frac{|{\mathcal{M}}|^2}{64\pi^2\,E_{\mathrm{CM}}^2}$$</p>

</div>

<div class="dyn-fig">
<div class="fig-titre">Du dessin au détecteur</div>
<div class="tq-diffusion"></div>
<p class="dyn-cap">La répartition des angles de sortie, calculée à partir des canaux choisis. Un messager léger ($\mu$ petit) dévie surtout vers l'avant&nbsp;; un messager lourd diffuse dans toutes les directions, comme $\phi^4$. Avec deux psions identiques, la figure devient symétrique. Avec un psion et un antipsion, donnez au phion une masse supérieure à $2m$ et cherchez l'énergie de la résonance.</p>
</div>

#### Born redonne Yukawa

Dernière étape, et la plus satisfaisante. Prenons deux psions discernables et lents. Seul le canal $t$ contribue. À basse vitesse, on échange de l'impulsion mais presque pas d'énergie, donc $t\approx-|\boldsymbol{q}|^2$, et

<p>$${\mathrm{i}}{\mathcal{M}} = \frac{{\mathrm{i}} g^2}{|\boldsymbol{q}|^2+\mu^2}$$</p>

Or la mécanique quantique ordinaire a sa propre réponse à la même question. Une onde plane qui rencontre un potentiel faible $V(\boldsymbol{r})$ repart avec l'amplitude

<p>$$-{\mathrm{i}}\,\tilde V(\boldsymbol{q}) = -{\mathrm{i}}\int{\mathrm{d}}^3r\;{\mathrm{e}}^{-{\mathrm{i}}\boldsymbol{q}\cdot\boldsymbol{r}}\,V(\boldsymbol{r})$$</p>

C'est l'**approximation de Born**&nbsp;: la figure de diffusion est la transformée de Fourier de l'obstacle, exactement comme en optique. Les deux descriptions parlent du même phénomène, elles doivent s'accorder&nbsp;:

<p>$$\tilde V(\boldsymbol{q}) = -\frac{g^2}{|\boldsymbol{q}|^2+\mu^2}$$</p>

Nous avons déjà calculé la transformée inverse à la [partie&nbsp;6](../tqc6/)&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">La force retrouvée</div>

<p>$$V(r) = -\frac{g^2}{4\pi}\,\frac{{\mathrm{e}}^{-\mu r}}{r}$$</p>

</div>

La force de Yukawa, avec son signe et sa portée. La première fois, nous l'avions obtenue en posant des billes sur un matelas. Cette fois, elle sort d'un diagramme de Feynman. **Ce que nous appelons une force est l'ombre, à basse vitesse, d'un échange de quanta.**

(Une précision de comptable&nbsp;: les états relativistes portent des facteurs $\sqrt{2m}$ que la mécanique quantique ordinaire ignore. Ils se rangent dans la définition de $g$. La forme du potentiel et son signe n'en dépendent pas.)

## À retenir

1. On ne mesure que l'avant et l'après&nbsp;: c'est la matrice $S$.
2. Dyson&nbsp;: $\hat{S}=T\exp(-{\mathrm{i}}\int\hat{{\mathcal{H}}}\_I)$, une somme sur le nombre de collisions.
3. Wick&nbsp;: chaque terme est une somme sur les façons de relier les champs deux à deux par des propagateurs.
4. Un diagramme de Feynman est un de ces câblages. Ses règles se lisent sur le lagrangien.
5. La section efficace est proportionnelle à $|{\mathcal{M}}|^2$, où ${\mathrm{i}}{\mathcal{M}}$ est la somme des diagrammes connexes et amputés.
6. À basse vitesse, l'échange d'un quantum de masse $\mu$ est le potentiel de Yukawa, de portée $1/\mu$.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Un diagramme n'est pas une photographie. C'est un terme d'une somme, et seule la somme a un sens physique.
- ${\mathcal{H}}\_I=-{\mathcal{L}}\_I$&nbsp;: le signe change en passant du lagrangien au vertex.
- Les flèches suivent la charge, pas l'impulsion. Un antipsion va dans le sens opposé à sa flèche.
- Les lignes externes ne portent pas de propagateur.
- On additionne les amplitudes **avant** d'élever au carré.
- Oublier un facteur de symétrie ne se voit pas sur un diagramme seul, mais fausse toute somme.

</div>

**Et maintenant&nbsp;?** Notre machine fonctionne, et elle repose sur des opérateurs qui créent et détruisent. Feynman n'en utilisait pas&nbsp;: il additionnait des histoires. La [partie&nbsp;8](../tqc8/) commence ce second chemin avec une idée venue de la physique statistique, un objet unique dont on tire toutes les réponses en le chatouillant.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc6/">‹ Partie 6</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc8/">Partie 8 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc7.js"></script>

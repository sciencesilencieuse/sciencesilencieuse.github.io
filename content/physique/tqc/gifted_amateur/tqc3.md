+++
title = "TQC-3 : symétries et lois de conservation"
date = 2021-03-06T14:20:50+01:00
weight = 4
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc2/">‹ Partie 2</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc4/">Partie 4 ›</a>
</nav>

# Symétries&nbsp;: ce qui ne change pas quand tout change

<p class="tqc-source">Partie 3 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Fermez les yeux. Quelqu'un tourne une boule de billard parfaitement lisse, puis vous rouvrez les yeux. Impossible de dire si la boule a bougé. Cette impuissance s'appelle une **symétrie**.

On pourrait croire qu'une impuissance n'apprend rien. C'est tout le contraire. De la seule impossibilité de distinguer hier d'aujourd'hui, ici de là, le nord de l'est, on peut déduire que l'énergie, l'impulsion et le moment cinétique se conservent. Voilà ce que nous allons démontrer, et il suffira d'une page.

Le chemin&nbsp;:

1. décider **qui porte le temps** en mécanique quantique, les états ou les opérateurs&nbsp;;
2. comprendre qu'une grande transformation est une **foule de minuscules** transformations identiques, et que chaque minuscule porte un nom familier&nbsp;;
3. énoncer et démontrer le **théorème de Noether**&nbsp;;
4. l'appliquer à l'espace-temps, puis à la phase d'un champ, et voir surgir la charge.

## Évolution temporelle

### Représentation de Schrödinger

Dans la version habituelle, la fonction d'onde évolue et les opérateurs restent immobiles, comme des instruments posés sur une table&nbsp;:

<p>$${\mathrm{i}}\,\frac{\partial}{\partial t}\vert \psi(t)\rangle = \hat{H}\,\vert \psi(t)\rangle$$</p>

Avancer d'un instant $\delta t$, c'est donc multiplier l'état par $1-{\mathrm{i}}\hat{H}\\,\delta t$. Avancer d'une durée $t$, c'est recommencer un très grand nombre de fois. Le résultat est une exponentielle.

<div class="bloc bloc-def">
<div class="bloc-titre">Opérateur d'évolution</div>

<p>$$\vert \psi(t)\rangle = \hat{U}(t)\vert \psi(0)\rangle$$</p>

<p>$$\hat{U}(t) = {\mathrm{e}}^{-{\mathrm{i}}\hat{H}t}$$</p>

</div>

Cet opérateur a deux propriétés que l'on retrouvera pour toutes les transformations de ce chapitre&nbsp;:

- **il se compose**&nbsp;: avancer de $t\_1$, puis de $t\_2$, c'est avancer de $t\_1+t\_2$&nbsp;;
- **il est unitaire**, $\hat{U}^\dagger\hat{U}=1$&nbsp;: la probabilité totale reste égale à 1. On le vérifie sur un seul petit pas&nbsp;: $(1+{\mathrm{i}}\hat{H}\delta t)(1-{\mathrm{i}}\hat{H}\delta t) = 1$ au premier ordre, pourvu que $\hat{H}$ soit hermitien.

### Représentation d'Heisenberg

Tout ce que l'on mesure est une valeur moyenne. Écrivons-la, et déplaçons simplement les parenthèses&nbsp;:

<p>$$\begin{aligned}
\langle\hat{O}\rangle &amp;= \Big(\langle \psi(0)\vert \hat{U}^\dagger\Big)\,\hat{O}\,\Big(\hat{U}\vert \psi(0)\rangle\Big)\\
&amp;= \langle \psi(0)\vert \,\Big(\hat{U}^\dagger\hat{O}\,\hat{U}\Big)\,\vert \psi(0)\rangle
\end{aligned}$$</p>

Première ligne&nbsp;: l'état bouge, l'instrument est fixe. Deuxième ligne&nbsp;: l'état est fixe, l'instrument bouge. Aucune expérience ne peut les départager. C'est la même querelle que celle du passager qui voit défiler le quai.

<div class="bloc bloc-def">
<div class="bloc-titre">Opérateur d'Heisenberg</div>

<p>$$\hat{O}_{\mathrm{H}}(t) = \hat{U}^\dagger(t)\,\hat{O}\,\hat{U}(t)$$</p>

</div>

En dérivant ce produit, chaque $\hat{U}$ fait descendre un $\hat{H}$, l'un à gauche, l'autre à droite, avec des signes opposés&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation d'Heisenberg</div>

<p>$$\frac{{\mathrm{d}}\hat{O}_{\mathrm{H}}}{{\mathrm{d}} t} = \frac1{\mathrm{i}}\left[\hat{O}_{\mathrm{H}},\hat{H}\right]$$</p>

</div>

C'est mot pour mot ${\mathrm{d}} F/{\mathrm{d}} t=\\{F,H\\}$, une fois franchi le pont de la [partie&nbsp;2](../tqc2/). Dans cette représentation, position et impulsion redeviennent des grandeurs qui évoluent, comme chez Newton. Et une conséquence saute aux yeux&nbsp;: **une grandeur qui commute avec $\hat{H}$ ne change jamais**. Gardez cette phrase en réserve.

### Les limites de la description du monde par la mécanique quantique

Pourquoi préférer Heisenberg&nbsp;? Parce que la fonction d'onde d'une particule va nous abandonner. Deux expériences de pensée le montrent.

**On peut aller trop vite.** Plaçons une particule en un point, laissons passer un temps $t$, et calculons l'amplitude de la trouver à la distance $|\boldsymbol{x}|\gt t$, là où même la lumière n'a pas eu le temps d'aller. On ne trouve pas zéro, mais une quantité de l'ordre de ${\mathrm{e}}^{-m|\boldsymbol{x}|}$. Très petite, et pourtant inacceptable&nbsp;: deux observateurs en mouvement relatif ne seraient même pas d'accord sur l'ordre du départ et de l'arrivée.

<div class="schema">
<div class="tqc-fig" style="max-width:340px"><img src="/tqccone.png" alt="Cône de lumière ; à l&#x27;intérieur, les évènements accessibles, à l&#x27;extérieur, les évènements hors d&#x27;atteinte"></div>
<p class="schema-cap">À l'intérieur du cône, ce que l'on peut atteindre. À l'extérieur, ce qui devrait être hors d'atteinte.</p>
</div>

**On ne peut pas enfermer une particule seule.** Serrons-la dans une boîte plus petite que $1/m$ (sa longueur de Compton, en unités naturelles). Le principe d'incertitude lui donne une impulsion plus grande que $m$, donc assez d'énergie pour créer des paires. On voulait mieux localiser une particule&nbsp;; on en a maintenant trois, et l'on ne sait plus laquelle est la première.

La localisation d'**une** particule est donc une mauvaise question. La bonne&nbsp;: que se passe-t-il **en ce point** de l'espace-temps&nbsp;? L'objet adapté est un opérateur attaché à chaque point, $\hat{\phi}(\boldsymbol{x},t)$, un champ d'opérateurs à la Heisenberg. Et la causalité devient une condition simple à énoncer&nbsp;: si deux points sont hors d'atteinte l'un de l'autre, les mesures faites en l'un ne doivent rien changer en l'autre.

<div class="bloc bloc-prop">
<div class="bloc-titre">Causalité</div>

<p>$$\big[\hat{\phi}(x),\hat{\phi}(y)\big] = 0\quad\text{si }(x-y)^2&lt;0$$</p>

</div>

Nous verrons par quel miracle cette condition est satisfaite&nbsp;: hors du cône, l'antiparticule annule exactement ce que la particule avait osé.

## Transformations continues

### Translations dans l'espace-temps

Déplaçons une fonction d'onde d'une distance $a$ vers la droite. La nouvelle fonction, au nouveau point, vaut ce que l'ancienne valait à l'ancien point&nbsp;:

<p>$$\hat{U}(a)\,\psi(x) = \psi(x-a)$$</p>

<div class="schema">
<div class="tqc-fig" style="max-width:560px"><img src="/tqctrans.png" alt="Une courbe et sa copie translatée"></div>
<p class="schema-cap">Le signe moins est normal&nbsp;: pour savoir ce qui se trouve ici maintenant, il faut regarder d'où cela vient.</p>
</div>

Prenons un déplacement minuscule $\delta a$. La fonction change de $-\delta a$ fois sa pente. Or la pente, en mécanique quantique, c'est l'impulsion&nbsp;: $\hat{p}=-{\mathrm{i}}\\,{\mathrm{d}}/{\mathrm{d}} x$. Donc

<p>$$\psi(x-\delta a) = \psi(x)-\delta a\,\frac{{\mathrm{d}}\psi}{{\mathrm{d}} x} = (1-{\mathrm{i}}\,\hat{p}\,\delta a)\,\psi(x)$$</p>

Relisons ce résultat, car il change la façon de voir le monde. **L'impulsion est ce qui déplace.** On dit que $\hat{p}$ est le **générateur** des translations. De même, l'équation de Schrödinger dit que **l'énergie est ce qui fait passer le temps**.

Pour un grand déplacement $a$, on répète $N$ fois un déplacement $a/N$&nbsp;:

<p>$$\lim_{N\to\infty}\left(1-{\mathrm{i}}\,\frac{\hat{p}\,a}{N}\right)^N = {\mathrm{e}}^{-{\mathrm{i}}\hat{p}a}$$</p>

<div class="dyn-fig">
<div class="fig-titre">Une grande rotation faite de petits pas</div>
<div class="tq-pas"></div>
<p class="dyn-cap">Ici, le petit pas est «&nbsp;ajouter à la flèche un petit morceau perpendiculaire à elle-même&nbsp;», c'est-à-dire multiplier par $1+{\mathrm{i}}\theta/N$. Avec un seul pas, le résultat est grossier&nbsp;: la flèche s'allonge. Augmentez $N$. Le polygone devient un arc de cercle, l'allongement disparaît&nbsp;: $\left(1+{\mathrm{i}}\theta/N\right)^N\to{\mathrm{e}}^{{\mathrm{i}}\theta}$.</p>
</div>

L'animation explique d'un coup la formule d'Euler et l'omniprésence des exponentielles en physique quantique. **Une transformation continue est l'exponentielle de son générateur.** Rassemblons l'espace et le temps&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Translation d'espace-temps</div>

<p>$$\hat{U}(a) = {\mathrm{e}}^{{\mathrm{i}}\hat{p}\cdot a} = {\mathrm{e}}^{{\mathrm{i}}\hat{H}a^0-{\mathrm{i}}\hat{\boldsymbol{p}}\cdot\boldsymbol{a}}$$</p>

</div>

Le signe devant $\hat{H}$ paraît opposé à celui de ${\mathrm{e}}^{-{\mathrm{i}}\hat{H}t}$. Il ne s'agit pas de la même action&nbsp;: laisser vieillir un état d'une durée $t$, ce n'est pas le découper et le recoller $t$ plus tard. Pour qu'un gâteau soit transporté «&nbsp;une heure plus tard&nbsp;», il faut l'avoir une heure plus jeune à une heure donnée.

<div class="encadre">
<div class="encadre-titre">Une symétrie est un commutateur nul</div>

Quand une grandeur $\hat{O}$ ne remarque-t-elle pas une transformation&nbsp;? Quand $\hat{U}^\dagger\hat{O}\\,\hat{U}=\hat{O}$, soit $\[\hat{O},\hat{U}\]=0$, ou encore $\[\hat{O},\hat{G}\]=0$ si $\hat{G}$ est le générateur. Appliquons cela à $\hat{O}=\hat{H}$. Si les lois sont les mêmes partout, $\[\hat{H},\hat{p}\]=0$. Mais un commutateur se lit dans les deux sens&nbsp;! D'après l'équation d'Heisenberg, $\[\hat{p},\hat{H}\]=0$ veut dire que $\hat{p}$ ne change pas avec le temps.

«&nbsp;Le hamiltonien est indifférent aux translations&nbsp;» et «&nbsp;l'impulsion est conservée&nbsp;» sont **une seule et même équation**. Le théorème de Noether est déjà là, en une ligne.

</div>

### Rotations

Même histoire. Une petite rotation d'angle $\delta\theta$ autour de $z$ est $1-{\mathrm{i}}\hat{J}^z\delta\theta$, où $\hat{J}^z=-{\mathrm{i}}\\,\partial/\partial\theta$&nbsp;: **le moment cinétique est ce qui fait tourner**. Pour une rotation quelconque, dont l'axe et l'angle sont donnés par le vecteur $\boldsymbol{\theta}$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Rotation</div>

<p>$$\hat{U}(\boldsymbol{\theta}) = {\mathrm{e}}^{-{\mathrm{i}}\hat{\boldsymbol{J}}\cdot\boldsymbol{\theta}}$$</p>

</div>

Une nouveauté tout de même. Deux translations peuvent se faire dans n'importe quel ordre, pas deux rotations. Prenez un livre posé devant vous, faites-le tourner d'un quart de tour autour d'un axe vertical, puis d'un axe horizontal&nbsp;; recommencez dans l'autre ordre. Le livre ne finit pas dans la même position. Pour de petits angles, la différence est elle-même une petite rotation, autour du troisième axe&nbsp;:

<p>$$[\hat{J}^x,\hat{J}^y] = {\mathrm{i}}\hat{J}^z$$</p>

Les fameuses relations de commutation du moment cinétique ne sont donc pas un mystère quantique. Elles étaient déjà dans le livre.

### Représentation des transformations

Un même geste, tourner de $\theta$, n'a pas le même effet sur tous les objets. Une température ne change pas. Une flèche tourne. Chaque sorte d'objet possède sa propre traduction du geste, sous forme d'une matrice $D(\boldsymbol{\theta})$. La seule exigence&nbsp;: si un geste suivi d'un autre en donne un troisième, les matrices doivent faire de même.

<div class="bloc bloc-def">
<div class="bloc-titre">Représentation</div>

Associer à chaque élément $g$ d'un groupe une matrice $D(g)$ telle que

<p>$$D(g_1)\,D(g_2) = D(g_1g_2)$$</p>

</div>

(Un **groupe** est un ensemble de gestes que l'on peut enchaîner et défaire, y compris celui qui consiste à ne rien faire. Un [détour par ici](/maths/algebre/groupes/) pour en savoir plus.)

Voici trois traductions d'une rotation d'angle $\theta$ autour de l'axe $z$&nbsp;:

<div class="tableau-large">

| objet | matrice $D(\theta)$ | après un tour complet |
|:--|:--:|:--|
| scalaire (spin 0) | $1$ | inchangé |
| vecteur (spin 1) | $\begin{pmatrix}\cos\theta&-\sin\theta\\\\ \sin\theta&\cos\theta\end{pmatrix}$ | inchangé |
| spineur (spin ½) | $\begin{pmatrix}{\mathrm{e}}^{-{\mathrm{i}}\theta/2}&0\\\\0&{\mathrm{e}}^{{\mathrm{i}}\theta/2}\end{pmatrix}$ | **changé de signe** |

</div>

Regardez la dernière ligne. Il existe des objets qui, après un tour complet, ne sont pas revenus à leur point de départ&nbsp;: il leur en faut deux. L'électron en fait partie. La [partie&nbsp;5](../tqc5/) montrera que cela n'a rien d'absurde, avec une assiette et un bras.

Ce que partagent les trois lignes n'est pas la taille des matrices, c'est la façon dont leurs générateurs refusent de commuter.

<div class="bloc bloc-def">
<div class="bloc-titre">Algèbre de Lie</div>

Au voisinage de «&nbsp;ne rien faire&nbsp;», tout élément d'un groupe continu s'écrit $1+{\mathrm{i}}\alpha^aT^a$. Ses générateurs $T^a$ vérifient

<p>$$[T^a,T^b] = {\mathrm{i}} f^{abc}\,T^c$$</p>

Les nombres $f^{abc}$, les **constantes de structure**, sont la carte d'identité du groupe. Pour les rotations, $f^{abc}=\varepsilon^{abc}$.

</div>

### Transformations d'un champ quantique

Transformer un champ, c'est faire deux choses à la fois&nbsp;: aller chercher la valeur au bon endroit, puis transformer cette valeur si elle a une direction.

<div class="schema">
<div class="tqc-fig" style="max-width:640px"><img src="/tqcrot.png" alt="Un champ de flèches avant et après rotation : les flèches changent de place et d&#x27;orientation"></div>
<p class="schema-cap">Pour faire tourner un champ de vecteurs, il ne suffit pas de déplacer les flèches&nbsp;: il faut aussi les faire pivoter. La flèche rouge change de place <b>et</b> de direction.</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Transformation d'un champ</div>

Pour un champ scalaire translaté&nbsp;:

<p>$$\hat{U}^\dagger(\boldsymbol{a})\,\hat{\phi}(\boldsymbol{x})\,\hat{U}(\boldsymbol{a}) = \hat{\phi}(\boldsymbol{x}-\boldsymbol{a})$$</p>

Pour un champ quelconque que l'on fait tourner&nbsp;:

<p>$$\hat{U}^\dagger(\boldsymbol{\theta})\,\hat{\Phi}(x)\,\hat{U}(\boldsymbol{\theta}) = D(\boldsymbol{\theta})\,\hat{\Phi}\big(R^{-1}x\big)$$</p>

</div>

$R^{-1}x$ répond à la question «&nbsp;d'où cela vient-il&nbsp;?&nbsp;», et $D$ à la question «&nbsp;comment cela est-il orienté&nbsp;?&nbsp;».

### Transformations de Lorentz

Changer de vitesse est aussi une transformation continue. Mais les vitesses ne s'ajoutent pas&nbsp;: la moitié de $c$ plus la moitié de $c$ ne font pas $c$. Y a-t-il une grandeur qui s'ajoute, comme les angles&nbsp;? Oui, la **rapidité** $\varphi$, définie par $v=\tanh\varphi$. Avec elle, un changement de référentiel (un **boost**) le long de $x$ ressemble à une rotation, où les cosinus sont devenus hyperboliques&nbsp;:

<p>$$\begin{pmatrix}t'\\x'\end{pmatrix} = \begin{pmatrix}\cosh\varphi&amp;\sinh\varphi\\ \sinh\varphi&amp;\cosh\varphi\end{pmatrix}\begin{pmatrix}t\\x\end{pmatrix}$$</p>

C'est la rotation d'un espace-temps qui conserve $t^2-x^2$ au lieu de $x^2+y^2$. On peut accumuler autant de rapidité que l'on veut, $\tanh\varphi$ ne dépasse jamais&nbsp;1.

Notons $K^i$ les générateurs des boosts, $D={\mathrm{e}}^{{\mathrm{i}}\boldsymbol{K}\cdot\boldsymbol{\varphi}}$. Que donne leur commutateur&nbsp;?

<div class="bloc bloc-theo">
<div class="bloc-titre">Algèbre de Lorentz</div>

<p>$$[J^i,J^j] = {\mathrm{i}}\varepsilon^{ijk}J^k$$</p>

<p>$$[J^i,K^j] = {\mathrm{i}}\varepsilon^{ijk}K^k$$</p>

<p>$$[K^i,K^j] = -{\mathrm{i}}\varepsilon^{ijk}J^k$$</p>

</div>

La dernière ligne est stupéfiante. Accélérez vers l'est, puis vers le nord&nbsp;; puis comparez avec le nord, puis l'est. Les deux référentiels ne diffèrent pas seulement par leur vitesse&nbsp;: **l'un a tourné par rapport à l'autre**. Avec de simples accélérations en ligne droite, on a fabriqué une rotation.

<div class="encadre anecdote">
<div class="encadre-titre">Le facteur 2 qui agaçait tout le monde</div>

En 1925, l'hypothèse du spin de l'électron explique presque tout, à un facteur 2 près dans les spectres. En 1926, un physicien anglais de 22&nbsp;ans, Llewellyn Thomas, remarque que l'électron en orbite change sans cesse de vitesse, dans des directions différentes. Son référentiel tourne donc un peu, à cause du commutateur ci-dessus. Cette rotation, la **précession de Thomas**, divise l'effet par deux. Einstein lui-même fut surpris qu'un effet relativiste puisse jouer d'un facteur 2 là où l'on attendait une petite correction.

</div>

Rotations et boosts forment ensemble le **groupe de Lorentz**. En y ajoutant les translations, on obtient le **groupe de Poincaré**, l'ensemble de toutes les façons de changer de point de vue sans changer de physique.

## Symétrie

### Invariance et conservation

Deux mots à ne pas confondre&nbsp;:

- une grandeur est **invariante** si elle ne change pas quand on applique une **transformation** (faire tourner la boule de billard)&nbsp;;
- une grandeur est **conservée** si elle ne change pas au cours du **temps** (avant et après un choc).

A priori, aucun rapport. Le théorème de Noether est le pont entre les deux.

### Théorème de Noether

Commençons par une particule, car toute l'idée y est. Voici sa vraie trajectoire, celle dont l'action est stationnaire. Faisons-la glisser tout entière d'une petite quantité $\varepsilon$ vers la droite. Supposons que l'espace soit le même partout&nbsp;: l'action de la trajectoire décalée est **la même**.

Maintenant, comparons autrement. Ne faisons glisser que le milieu du chemin, sans toucher aux deux bouts. Cette nouvelle trajectoire a le même départ et la même arrivée que la vraie. Le principe de moindre action s'applique&nbsp;: au premier ordre, son action est **la même**, elle aussi.

<div class="schema">
<svg viewBox="0 0 440 236" role="img" aria-label="Deux façons de décaler une trajectoire vers la droite : à gauche elle glisse tout entière ; à droite seul le milieu glisse, le départ et l'arrivée ne bougent pas." style="max-width:560px" font-size="16"><text x="16" y="195" fill="#334155" text-anchor="middle">t<tspan dy="4" font-size="11">1</tspan></text><text x="16" y="45" fill="#334155" text-anchor="middle">t<tspan dy="4" font-size="11">2</tspan></text><line x1="30" y1="190" x2="205" y2="190" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 4"/><line x1="30" y1="40" x2="205" y2="40" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 4"/><line x1="60" y1="190" x2="140" y2="40" stroke="#0B4F7C" stroke-width="2.6" stroke-linecap="round"/><line x1="102" y1="190" x2="182" y2="40" stroke="#970E53" stroke-width="2.6" stroke-linecap="round"/><line x1="85" y1="152.5" x2="112" y2="152.5" stroke="#94A3B8" stroke-width="1.6" stroke-linecap="round"/><polygon points="118,152.5 111,148.5 111,156.5" fill="#94A3B8"/><line x1="105" y1="115" x2="132" y2="115" stroke="#94A3B8" stroke-width="1.6" stroke-linecap="round"/><polygon points="138,115 131,111 131,119" fill="#94A3B8"/><line x1="125" y1="77.5" x2="152" y2="77.5" stroke="#94A3B8" stroke-width="1.6" stroke-linecap="round"/><polygon points="158,77.5 151,73.5 151,81.5" fill="#94A3B8"/><text x="121" y="108" fill="#334155" text-anchor="middle">ε</text><circle cx="60" cy="190" r="4.5" fill="#0B4F7C"/><circle cx="140" cy="40" r="4.5" fill="#0B4F7C"/><circle cx="102" cy="190" r="4.5" fill="#970E53"/><circle cx="182" cy="40" r="4.5" fill="#970E53"/><text x="118" y="224" fill="#970E53" text-anchor="middle">tout glisse</text><line x1="235" y1="190" x2="430" y2="190" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 4"/><line x1="235" y1="40" x2="430" y2="40" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 4"/><line x1="265" y1="190" x2="345" y2="40" stroke="#0B4F7C" stroke-width="2.6" stroke-linecap="round"/><line x1="323" y1="160" x2="371" y2="70" stroke="#970E53" stroke-width="2.6" stroke-linecap="round"/><line x1="265" y1="190" x2="323" y2="160" stroke="#B8680A" stroke-width="3.4" stroke-linecap="round"/><line x1="371" y1="70" x2="345" y2="40" stroke="#B8680A" stroke-width="3.4" stroke-linecap="round"/><circle cx="265" cy="190" r="4.5" fill="#0B4F7C"/><circle cx="345" cy="40" r="4.5" fill="#0B4F7C"/><text x="319" y="184" fill="#B8680A" text-anchor="start">+ p(t<tspan dy="4" font-size="11">1</tspan><tspan dy="-4">) ε</tspan></text><text x="373" y="58" fill="#B8680A" text-anchor="start">− p(t<tspan dy="4" font-size="11">2</tspan><tspan dy="-4">) ε</tspan></text><text x="328" y="224" fill="#970E53" text-anchor="middle">seul le milieu glisse</text></svg>
<p class="schema-cap">L'espace est horizontal, le temps monte. En bleu, la vraie trajectoire. À gauche, l'action ne change pas parce que l'espace est le même partout. À droite, elle ne change pas parce que la vraie trajectoire rend l'action stationnaire.</p>
</div>

Les deux trajectoires décalées ont donc la même action, alors qu'elles ne diffèrent que par les **deux bouts**, en orange. Il faut que ces deux petits morceaux se compensent. Que vaut chacun&nbsp;? Au départ, la particule doit rattraper l'avance $\varepsilon$, donc aller un peu plus vite pendant un court instant. Or $p=\partial L/\partial\dot q$ est ce que $L$ gagne quand la vitesse augmente d'une unité. Un supplément de vitesse $\varepsilon/\Delta t$ pendant la durée $\Delta t$ change donc l'action de $+p\\,\varepsilon$, quelle que soit cette durée. À l'arrivée, la particule rend son avance, et l'action change de $-p\\,\varepsilon$.

Le calcul le confirme. Pour un déplacement $\delta q$ quelconque,

<p>$$\delta L = \underbrace{\left(\frac{\partial L}{\partial q}-\frac{{\mathrm{d}} p}{{\mathrm{d}} t}\right)}_{0\text{ sur la vraie trajectoire}}\delta q+\frac{{\mathrm{d}}}{{\mathrm{d}} t}\big(p\,\delta q\big)$$</p>

Quand toute la trajectoire glisse, $\delta q=\varepsilon$ partout. En intégrant, il ne reste que les bouts&nbsp;: $\delta S = p(t\_2)\\,\varepsilon-p(t\_1)\\,\varepsilon$. Mais la symétrie nous dit que $\delta S=0$. Donc

<p>$$p(t_2) = p(t_1)$$</p>

**L'impulsion se conserve parce que l'espace est le même partout.** C'est toute la démonstration. Ce que l'on gagne à un bout doit être rendu à l'autre.

Avec une rotation, $\delta q$ est perpendiculaire au rayon et proportionnel à lui&nbsp;: c'est le moment cinétique qui se conserve. Avec un décalage dans le temps, c'est l'énergie.

<div class="dyn-fig">
<div class="fig-titre">Casser une symétrie, perdre une loi</div>
<div class="tq-noether"></div>
<p class="dyn-cap">Une bille roule au fond d'une cuvette. Quand la cuvette est ronde, on peut la tourner sans que rien ne change, et le moment cinétique (en rose) reste parfaitement constant. Ovalisez la cuvette&nbsp;: la symétrie est brisée, et la conservation avec elle. Quand la courbe rose passe sous l'axe, la bille tourne dans l'autre sens. L'énergie (en vert) reste constante dans les deux cas, car la cuvette ne change pas avec le temps.</p>
</div>

Pour un champ, l'argument est identique, à ceci près que le «&nbsp;bout&nbsp;» d'une région d'espace-temps est toute sa frontière. Il nous faut seulement deux notations.

La première dit comment le champ se transforme. Une transformation continue dépend d'un paramètre $\lambda$, que l'on tourne comme un bouton&nbsp;: une distance, un angle, une phase. À $\lambda=0$, on n'a rien fait. Notons $D\phi$ **la vitesse à laquelle le champ change, en un point donné, quand on commence à tourner ce bouton**&nbsp;:

<p>$$D\phi = \left.\frac{\partial\phi}{\partial\lambda}\right|_{\lambda=0},\qquad\delta\phi = D\phi\;\delta\lambda$$</p>

Pour la particule qui glissait, $q\to q+\lambda$, donc $Dq=1$ et $\delta\lambda=\varepsilon$. Pour un champ complexe dont on tourne la phase, $\psi\to{\mathrm{e}}^{{\mathrm{i}}\lambda}\psi$, donc $D\psi={\mathrm{i}}\psi$. De même, $D{\mathcal{L}}$ est la vitesse à laquelle change ${\mathcal{L}}$. (Ce $D$ est une dérivée. Il n'a rien à voir avec les matrices $D(\boldsymbol{\theta})$ de tout à l'heure.)

La seconde généralise l'impulsion $p=\partial L/\partial\dot q$. Un champ varie dans le temps, mais aussi dans l'espace. Il y a donc une «&nbsp;impulsion&nbsp;» pour chacune des quatre directions&nbsp;:

<p>$$\Pi^\mu = \frac{\partial{\mathcal{L}}}{\partial(\partial_\mu\phi)}$$</p>

Sa composante temporelle est le moment conjugué $\pi$. Le calcul fait pour la particule se recopie alors presque mot pour mot&nbsp;:

<p>$$\delta{\mathcal{L}} = \underbrace{\left(\frac{\partial{\mathcal{L}}}{\partial\phi}-\partial_\mu\Pi^\mu\right)}_{0\text{ si le champ obéit à son équation}}\delta\phi+\partial_\mu\big(\Pi^\mu\,\delta\phi\big)$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">Les deux calculs, côte à côte</summary>

Commençons par la particule. $L$ dépend de $q$ et de $\dot q$, et $p$ est sa dérivée par rapport à $\dot q$. Donc

<p>$$\delta L = \frac{\partial L}{\partial q}\,\delta q+p\,\delta\dot q$$</p>

La variation de la vitesse est la vitesse de la variation, $\delta\dot q=\frac{{\mathrm{d}}}{{\mathrm{d}} t}\delta q$. On fait alors passer la dérivée de $\delta q$ sur $p$, grâce à la dérivée d'un produit&nbsp;:

<p>$$p\,\frac{{\mathrm{d}}}{{\mathrm{d}} t}\delta q = \frac{{\mathrm{d}}}{{\mathrm{d}} t}\big(p\,\delta q\big)-\frac{{\mathrm{d}} p}{{\mathrm{d}} t}\,\delta q$$</p>

En regroupant les termes en $\delta q$, on obtient la formule de la particule.

Passons au champ. ${\mathcal{L}}$ dépend de $\phi$ et de ses quatre dérivées $\partial\_\mu\phi$. Chacune apporte son terme, et la somme sur $\mu$ est sous-entendue&nbsp;:

<p>$$\delta{\mathcal{L}} = \frac{\partial{\mathcal{L}}}{\partial\phi}\,\delta\phi+\Pi^\mu\,\delta(\partial_\mu\phi)$$</p>

La variation de la pente est la pente de la variation, $\delta(\partial\_\mu\phi)=\partial\_\mu\delta\phi$. La dérivée d'un produit donne, dans chaque direction,

<p>$$\Pi^\mu\,\partial_\mu\delta\phi = \partial_\mu\big(\Pi^\mu\,\delta\phi\big)-(\partial_\mu\Pi^\mu)\,\delta\phi$$</p>

On regroupe les termes en $\delta\phi$, et c'est fini. Voici le dictionnaire&nbsp;:

<div class="tableau-large">

| particule | champ |
|:--|:--|
| le temps $t$ | les quatre coordonnées $x^\mu$ |
| la position $q(t)$ | la valeur $\phi(x)$ |
| l'impulsion $p=\partial L/\partial\dot q$ | $\Pi^\mu=\partial{\mathcal{L}}/\partial(\partial\_\mu\phi)$ |
| l'équation $\dot p=\partial L/\partial q$ | l'équation $\partial\_\mu\Pi^\mu=\partial{\mathcal{L}}/\partial\phi$ |
| ce qui reste&nbsp;: $p\\,\delta q$ aux deux bouts | ce qui reste&nbsp;: le flux de $\Pi^\mu\delta\phi$ à travers la frontière |

</div>

</details>

Le premier terme disparaît. Divisons le second par $\delta\lambda$&nbsp;:

<p>$$D{\mathcal{L}} = \partial_\mu\left(\Pi^\mu D\phi\right)$$</p>

Si la transformation laisse ${\mathcal{L}}$ inchangé, le membre de gauche est nul, et $\Pi^\mu D\phi$ est un courant conservé. C'est l'équivalent de $p(t\_2)=p(t\_1)$. Il arrive aussi que ${\mathcal{L}}$ change, mais seulement d'une divergence $\partial\_\mu W^\mu$. Nous avons alors deux expressions du même $D{\mathcal{L}}$, et c'est leur différence qui se conserve.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Noether</div>

Si une transformation continue change ${\mathcal{L}}$ au plus d'une divergence, $D{\mathcal{L}} = \partial\_\mu W^\mu$, alors le **courant de Noether**

<p>$$J^\mu = \Pi^\mu\,D\phi-W^\mu$$</p>

est conservé pour tout champ qui obéit aux équations du mouvement&nbsp;:

<p>$$\partial_\mu J^\mu = 0$$</p>

</div>

Pourquoi tolérer une divergence $\partial\_\mu W^\mu$&nbsp;? Parce que son intégrale ne dépend que des valeurs sur la frontière. C'est le théorème de Gauss&nbsp;: ce qui naît dans un volume doit en sortir par la surface.

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/tqcdiv.png" alt="Un volume fermé et ses normales sortantes"></div>
<p class="schema-cap">L'intégrale d'une divergence dans un volume se réduit à un flux à travers sa frontière. Si rien ne bouge sur la frontière, elle ne change pas l'équation du mouvement.</p>
</div>

La quantité conservée est la composante temporelle du courant, additionnée sur tout l'espace.

<div class="bloc bloc-theo">
<div class="bloc-titre">Charge conservée</div>

<p>$$Q = \int{\mathrm{d}}^3x\,J^0,\qquad\frac{{\mathrm{d}} Q}{{\mathrm{d}} t} = 0$$</p>

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/tqcj0.png" alt="Une tranche d&#x27;espace à un instant donné, traversée par le courant dans la direction du temps"></div>
<p class="schema-cap">À un instant donné, l'espace entier est une «&nbsp;surface&nbsp;» perpendiculaire au temps. La charge est le flux du courant à travers cette tranche. La conservation dit que toutes les tranches reçoivent le même flux.</p>
</div>

<div class="encadre">
<div class="encadre-titre">Conservation locale&nbsp;: pas de téléportation</div>

$\partial\_\mu J^\mu=0$ dit davantage que «&nbsp;le total ne change pas&nbsp;». Développé, il s'écrit $\partial\_tJ^0 = -\boldsymbol{\nabla}\cdot\boldsymbol{J}$&nbsp;: si la charge diminue ici, c'est qu'elle est passée par la porte.

Pourrait-elle disparaître à Paris et réapparaître **au même instant** à Tokyo&nbsp;? Le total serait constant. Mais «&nbsp;au même instant&nbsp;» n'a pas de sens absolu&nbsp;: pour un voyageur, la charge aurait disparu de Paris avant d'arriver à Tokyo, et n'aurait pas été conservée entre-temps. En relativité, une loi de conservation est locale, ou elle n'est pas.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Emmy Noether et l'établissement de bains</div>

En 1915, Hilbert et Klein font venir Emmy Noether à Göttingen, pour les aider à comprendre l'énergie dans la toute nouvelle relativité générale. La faculté refuse de laisser une femme enseigner. Hilbert aurait répondu&nbsp;: «&nbsp;Messieurs, une université n'est pas un établissement de bains&nbsp;!&nbsp;» Elle donne pendant des années des cours annoncés sous le nom de Hilbert, sans salaire. Son théorème paraît en 1918. Einstein écrivit à Hilbert que ces messieurs de Göttingen auraient beaucoup à apprendre d'elle. ([Un article de Quanta Magazine](https://www.quantamagazine.org/how-noethers-theorem-revolutionized-physics-20250207/) sur ce théorème.)

</div>

### Application&nbsp;: translations de l'espace-temps

Faisons glisser tout le champ dans l'espace-temps, le long d'un quadrivecteur fixe $a^\nu$. Le bouton $\lambda$ règle la longueur du glissement&nbsp;: chaque point $x$ reçoit la valeur qui se trouvait en $x+\lambda a$. (C'est un glissement de $-\lambda a$. L'autre sens changerait seulement le signe du courant, et celui-ci donnera une énergie positive.) Quand on commence à tourner le bouton, le champ change selon sa pente dans la direction $a$&nbsp;:

<p>$$\phi(x)\to\phi(x+\lambda a)\quad\Longrightarrow\quad D\phi = a^\nu\,\partial_\nu\phi$$</p>

Et le lagrangien&nbsp;? C'est ici qu'intervient la symétrie. Si les lois sont les mêmes partout et toujours, ${\mathcal{L}}$ ne dépend du point qu'à travers le champ et ses dérivées. Quand le champ glisse, ${\mathcal{L}}$ glisse donc avec lui, et change lui aussi selon sa pente&nbsp;:

<p>$$D{\mathcal{L}} = a^\nu\,\partial_\nu{\mathcal{L}} = \partial_\mu\big(a^\mu{\mathcal{L}}\big)$$</p>

La seconde égalité est immédiate, puisque $a$ est constant. En un point donné, ${\mathcal{L}}$ a donc changé, mais seulement d'une divergence&nbsp;: c'est le cas que le théorème tolère, avec $W^\mu=a^\mu{\mathcal{L}}$. Il ne reste qu'à reporter dans $J^\mu=\Pi^\mu D\phi-W^\mu$&nbsp;:

<p>$$J^\mu = \Pi^\mu\,a^\nu\partial_\nu\phi-a^\mu{\mathcal{L}}$$</p>

Mettons $a$ en facteur. Dans le premier terme, on échange la hauteur des indices, $a^\nu\partial\_\nu=a\_\nu\partial^\nu$. Dans le second, la métrique permet d'écrire $a^\mu=a\_\nu\eta^{\mu\nu}$. Alors

<p>$$J^\mu = a_\nu\,\big(\Pi^\mu\,\partial^\nu\phi-\eta^{\mu\nu}{\mathcal{L}}\big)$$</p>

La parenthèse ne dépend plus du glissement choisi. Elle mérite un nom.

<div class="bloc bloc-theo">
<div class="bloc-titre">Tenseur énergie-impulsion</div>

<p>$$T^{\mu\nu} = \Pi^\mu\,\partial^\nu\phi-\eta^{\mu\nu}{\mathcal{L}},\qquad\partial_\mu T^{\mu\nu} = 0$$</p>

</div>

Pourquoi deux indices&nbsp;? Parce que $\nu$ dit **dans quelle direction on a fait glisser** le champ, et $\mu$ **dans quelle direction coule** le courant obtenu. Comme $a$ est quelconque, chaque valeur de $\nu$ donne son propre courant conservé. Il y a donc quatre translations possibles, et quatre charges conservées, $P^\nu=\int{\mathrm{d}}^3x\\,T^{0\nu}$. Celle du temps est

<p>$$P^0 = \int{\mathrm{d}}^3x\,\big(\pi\dot\phi-{\mathcal{L}}\big) = \int{\mathrm{d}}^3x\;{\mathcal{H}}$$</p>

On retrouve l'énergie, bâtie comme celle de la particule, $H=p\\,\dot q-L$. Les trois autres sont l'impulsion portée par le champ&nbsp;:

<p>$$P^k = \int{\mathrm{d}}^3x\;\pi\,\partial^k\phi$$</p>

<div class="bloc bloc-prop">
<div class="bloc-titre">L'espace-temps et ses charges</div>

- les lois sont les mêmes hier et aujourd'hui ⟹ l'**énergie** se conserve&nbsp;;
- les lois sont les mêmes ici et là ⟹ l'**impulsion** se conserve&nbsp;;
- les lois sont les mêmes dans toutes les directions ⟹ le **moment cinétique** se conserve.

</div>

Et si l'on trouvait un jour que l'énergie n'est pas conservée&nbsp;? C'est le cas à l'échelle de l'Univers, dont l'expansion fait que demain n'est pas comme hier. La lumière venue des premiers temps a perdu plus de 99,9&nbsp;% de son énergie, et elle ne l'a donnée à personne. Noether l'avait prévu&nbsp;: pas de symétrie, pas de loi.

### Symétries internes

Reprenons le champ complexe de la [partie&nbsp;2](../tqc2/)&nbsp;:

<p>$${\mathcal{L}} = \partial^\mu\psi^\dagger\partial_\mu\psi-m^2\psi^\dagger\psi$$</p>

Il est indifférent à un changement de phase, $\psi\to{\mathrm{e}}^{{\mathrm{i}}\alpha}\psi$. Cette transformation ne bouge rien dans l'espace, mais le théorème s'en moque. Une petite rotation donne $D\psi={\mathrm{i}}\psi$ et $D\psi^\dagger=-{\mathrm{i}}\psi^\dagger$, d'où le courant

<p>$$J^\mu = {\mathrm{i}}\left[(\partial^\mu\psi^\dagger)\,\psi-\psi^\dagger\,\partial^\mu\psi\right]$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">Comment on obtient ce courant</summary>

Commençons par $W^\mu$. Quand $\psi$ est multiplié par ${\mathrm{e}}^{{\mathrm{i}}\alpha}$, $\psi^\dagger$ l'est par ${\mathrm{e}}^{-{\mathrm{i}}\alpha}$. Comme $\alpha$ est le même partout, les dérivées $\partial\_\mu\psi$ et $\partial^\mu\psi^\dagger$ sont multipliées par ces mêmes facteurs. Or chaque terme de ${\mathcal{L}}$ contient une fois $\psi$ et une fois $\psi^\dagger$&nbsp;: les deux phases se compensent, et ${\mathcal{L}}$ ne change pas du tout. Donc $D{\mathcal{L}}=0$, et l'on peut prendre $W^\mu=0$.

Il reste $\Pi^\mu D\phi$. Un champ complexe contient deux champs réels, donc deux façons indépendantes de varier. Il est commode de prendre $\psi$ et $\psi^\dagger$ comme ces deux variables. Chacune apporte sa contribution au courant&nbsp;:

<p>$$J^\mu = \Pi^\mu_{\psi}\,D\psi+\Pi^\mu_{\psi^\dagger}\,D\psi^\dagger$$</p>

Les deux «&nbsp;impulsions&nbsp;» se lisent sur le premier terme de ${\mathcal{L}}$, le seul qui contienne des dérivées. Ce qui multiplie $\partial\_\mu\psi$ est $\partial^\mu\psi^\dagger$, et réciproquement&nbsp;:

<p>$$\Pi^\mu_{\psi} = \partial^\mu\psi^\dagger,\qquad\Pi^\mu_{\psi^\dagger} = \partial^\mu\psi$$</p>

Enfin, pour un petit angle, ${\mathrm{e}}^{{\mathrm{i}}\alpha}\approx1+{\mathrm{i}}\alpha$, d'où $D\psi={\mathrm{i}}\psi$ et $D\psi^\dagger=-{\mathrm{i}}\psi^\dagger$. On reporte&nbsp;:

<p>$$J^\mu = (\partial^\mu\psi^\dagger)({\mathrm{i}}\psi)+(\partial^\mu\psi)(-{\mathrm{i}}\psi^\dagger)$$</p>

C'est le courant annoncé. Vérifions qu'il se conserve. Quand on calcule $\partial\_\mu J^\mu$, les produits de deux dérivées premières s'éliminent, et il reste

<p>$$\partial_\mu J^\mu = {\mathrm{i}}\left[(\partial_\mu\partial^\mu\psi^\dagger)\,\psi-\psi^\dagger\,\partial_\mu\partial^\mu\psi\right]$$</p>

L'équation de Klein-Gordon remplace $\partial\_\mu\partial^\mu$ par $-m^2$ dans les deux termes, qui deviennent égaux. Leur différence est nulle.

</details>

Au signe près, c'est le courant de Klein-Gordon qui nous avait tant embarrassés&nbsp;! Il avait refusé d'être une probabilité, et nous savons maintenant ce qu'il est&nbsp;: **la charge que Noether attache à la phase**. La liberté de choisir l'origine des angles dans un plan imaginaire et la conservation de la charge électrique sont une seule et même chose.

## À retenir

1. On peut faire porter le temps aux états (Schrödinger) ou aux opérateurs (Heisenberg). Les champs quantiques préfèrent Heisenberg.
2. Une transformation continue est l'exponentielle de son **générateur**. L'impulsion déplace, l'énergie fait passer le temps, le moment cinétique fait tourner.
3. Une même transformation agit différemment sur un scalaire, un vecteur ou un spineur&nbsp;: ce sont des **représentations** différentes de la même algèbre.
4. Deux boosts qui ne commutent pas engendrent une rotation.
5. **Noether**&nbsp;: à chaque symétrie continue correspond un courant conservé, $J^\mu=\Pi^\mu D\phi-W^\mu$.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Il n'y a pas d'opérateur «&nbsp;temps&nbsp;»&nbsp;: $t$ est une étiquette, pas une chose que l'on mesure sur la particule.
- Une fonction translatée de $a$ vers la droite s'écrit $\psi(x-a)$, avec un signe moins.
- La symétrie fournit l'**existence** du courant&nbsp;; les équations du mouvement fournissent sa **conservation**. Il faut les deux.
- Noether concerne les symétries **continues**. La réflexion dans un miroir, que l'on ne peut pas faire par petits pas, ne donne pas de courant ([partie&nbsp;5](../tqc5/)).
- Les boosts seuls ne forment pas un groupe&nbsp;: il faut leur adjoindre les rotations.

</div>

**Et maintenant&nbsp;?** Tout est en place&nbsp;: des champs classiques, des opérateurs qui portent le temps, et un théorème pour surveiller les charges. La [partie&nbsp;4](../tqc4/) appuie enfin sur le bouton&nbsp;: elle transforme un champ en opérateur, et regarde sortir des particules.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc2/">‹ Partie 2</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc4/">Partie 4 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc3.js"></script>

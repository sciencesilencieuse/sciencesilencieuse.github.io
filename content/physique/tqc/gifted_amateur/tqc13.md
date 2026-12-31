+++
title = "TQC-14 : l'équation de Dirac"
date = 2026-07-30T10:00:00+01:00
weight = 15
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc12/">‹ Partie 13</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc14/">Partie 15 ›</a>
</nav>

# L'électron, racine carrée

<p class="tqc-source">Partie 14 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Posez une tasse pleine sur votre paume ouverte. Faites-la tourner d'un tour complet, sans la renverser et sans changer de prise, en passant la main sous l'aisselle. La tasse a retrouvé son orientation. Votre bras, non&nbsp;: il est tordu, coude en l'air. Continuez dans le **même sens**, un second tour, en passant cette fois au-dessus de la tête. Votre bras se dénoue.

Un tour ne suffit pas. Il en faut deux.

L'électron est ainsi. Faites-le tourner de 360 degrés&nbsp;: il n'est pas revenu à son point de départ. À 720 degrés, oui. Ce n'est pas une métaphore, on l'a mesuré sur des neutrons, qui sont de la même espèce.

Personne n'est allé chercher cette bizarrerie. Elle est tombée du ciel en 1928, avec l'antimatière, quand un jeune homme silencieux a essayé d'extraire une racine carrée.

Le chemin&nbsp;:

1. la **racine carrée** de Dirac, d'abord dans un monde à une dimension, où elle se voit&nbsp;;
2. à trois dimensions&nbsp;: quatre composantes, une gauche et une droite, reliées par la **masse**&nbsp;;
3. ce qui sort gratuitement&nbsp;: l'antimatière et l'aimantation de l'électron&nbsp;;
4. la géométrie du **demi-angle**, ou pourquoi il faut deux tours.

## L'équation de Dirac

### Ce que cherchait Dirac

L'équation de Klein–Gordon, rencontrée à la [partie&nbsp;2](../tqc2/), a deux défauts. Elle admet des énergies négatives. Et sa densité $\rho$ n'est pas toujours positive, donc ne peut pas être une probabilité. Les deux viennent de la même cause&nbsp;: elle contient une dérivée **seconde** par rapport au temps, parce qu'elle part de $E^2=p^2+m^2$.

Schrödinger, lui, n'a qu'une dérivée première, et tout va bien&nbsp;: $|\psi|^2$ est positif par construction. Dirac veut donc une équation du premier ordre en temps. Et comme la relativité traite l'espace et le temps à égalité, il la faut aussi du premier ordre en espace. En un mot, il veut

<p>$$E = \sqrt{p^2+m^2}$$</p>

mais sans racine. **Il lui faut une expression du premier degré en $p$ et en $m$, dont le carré soit $p^2+m^2$.**

### À une dimension&nbsp;: aller, retour

Essayons, avec une seule dimension d'espace&nbsp;:

<p>$$E = \alpha\,p+\beta\,m\qquad\Longrightarrow\qquad E^2 = \alpha^2p^2+\beta^2m^2+(\alpha\beta+\beta\alpha)\,pm$$</p>

Il faut donc $\alpha^2=1$, $\beta^2=1$, et surtout $\alpha\beta+\beta\alpha=0$. Aucun nombre ne fait cela. Mais des **matrices**, oui&nbsp;! Les plus petites qui conviennent sont

<p>$$\alpha = \begin{pmatrix}1&amp;0\\0&amp;-1\end{pmatrix}\qquad\qquad\beta = \begin{pmatrix}0&amp;1\\1&amp;0\end{pmatrix}$$</p>

La fonction d'onde a donc deux composantes. Appelons-les $\psi\_\to$ et $\psi\_\leftarrow$, et écrivons ce que dit l'équation&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Dirac à une dimension</div>

<p>$${\mathrm{i}}\,\Big(\frac{\partial}{\partial t}+\frac{\partial}{\partial x}\Big)\psi_\to = m\,\psi_\leftarrow$$</p>

<p>$${\mathrm{i}}\,\Big(\frac{\partial}{\partial t}-\frac{\partial}{\partial x}\Big)\psi_\leftarrow = m\,\psi_\to$$</p>

</div>

Lisez-la d'abord sans masse. La première dit que $\psi\_\to$ se déplace vers la droite, exactement à la vitesse de la lumière. La seconde, que $\psi\_\leftarrow$ file vers la gauche, à la vitesse de la lumière.

Et la masse&nbsp;? Elle fait passer de l'une à l'autre. **Un électron massif est une particule qui va toujours à la vitesse de la lumière, mais qui fait sans cesse demi-tour. La masse est le rythme des demi-tours.**

S'il passe autant de temps dans un sens que dans l'autre, il est au repos. S'il passe la fraction $\frac{1+v}2$ de son temps vers la droite et $\frac{1-v}2$ vers la gauche, sa vitesse moyenne est la différence des deux&nbsp;: $v$.

<div class="dyn-fig">
<div class="fig-titre">Toujours à la vitesse de la lumière</div>
<div class="tq-dirac"></div>
<p class="dyn-cap">En rose, la partie qui va vers la droite. En bleu, celle qui va vers la gauche. En bas, la position moyenne au cours du temps. Sans masse, rien ne freine. Avec une masse, l'électron lancé «&nbsp;tout à droite&nbsp;» se met à trembler&nbsp;: c'est le va-et-vient entre les deux parties, que Schrödinger a baptisé <i>Zitterbewegung</i>.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le damier de Feynman</div>

Feynman a poussé cette image jusqu'au bout. Prenez un échiquier dont les diagonales sont des rayons de lumière. Tracez tous les chemins en zigzag d'un point à un autre, et donnez à chacun une amplitude qui dépend seulement du nombre de virages&nbsp;: un facteur ${\mathrm{i}} m\epsilon$ par virage, où $\epsilon$ est la taille d'une case. La somme donne exactement la solution de l'équation de Dirac à une dimension. Il glissa cette perle en exercice dans son livre sur les intégrales de chemin, comme si de rien n'était.

</div>

### À trois dimensions&nbsp;: il en faut quatre

Avec trois dimensions, il faut $E=\alpha\_1p\_1+\alpha\_2p\_2+\alpha\_3p\_3+\beta m$, donc **quatre** matrices de carré 1 dont chacune change de signe en passant devant chaque autre.

Des matrices $2\times2$ comme cela, on n'en trouve que trois, les matrices de Pauli&nbsp;:

<p>$$\sigma_1 = \begin{pmatrix}0&amp;1\\1&amp;0\end{pmatrix}\qquad\sigma_2 = \begin{pmatrix}0&amp;-{\mathrm{i}}\\{\mathrm{i}}&amp;0\end{pmatrix}\qquad\sigma_3 = \begin{pmatrix}1&amp;0\\0&amp;-1\end{pmatrix}$$</p>

Il en manque une. Mais refaisons le coup du va-et-vient, en remplaçant chaque nombre par un bloc $2\times2$. (On met cette fois le signe moins en haut, c'est l'usage.)

<p>$$\boldsymbol{\alpha} = \begin{pmatrix}-\boldsymbol{\sigma}&amp;0\\0&amp;\boldsymbol{\sigma}\end{pmatrix}\qquad\qquad\beta = \begin{pmatrix}0&amp;1\\1&amp;0\end{pmatrix}$$</p>

Voilà quatre matrices $4\times4$. **La fonction d'onde de l'électron a quatre composantes**, que l'on range en deux paires, $\psi\_L$ («&nbsp;gauche&nbsp;») et $\psi\_R$ («&nbsp;droite&nbsp;»).

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation de Dirac</div>

<p>$$(E-\boldsymbol{\sigma}\cdot\boldsymbol{p})\,\psi_R = m\,\psi_L\qquad\qquad(E+\boldsymbol{\sigma}\cdot\boldsymbol{p})\,\psi_L = m\,\psi_R$$</p>

où $E$ et $\boldsymbol{p}$ désignent les opérateurs ${\mathrm{i}}\partial\_t$ et $-{\mathrm{i}}\boldsymbol{\nabla}$.

</div>

C'est la même histoire&nbsp;: deux espèces qui s'ignorent, et une masse qui les échange.

Pour montrer que l'espace et le temps y jouent le même rôle, on pose $\gamma^0=\beta$ et $\boldsymbol{\gamma}=\beta\boldsymbol{\alpha}$, et l'on multiplie tout par $\beta$. L'équation prend la forme gravée dans le sol de l'abbaye de Westminster&nbsp;:

<p>$$({\mathrm{i}}\gamma^\mu\partial_\mu-m)\,\psi = 0$$</p>

<p>$$\gamma^\mu\gamma^\nu+\gamma^\nu\gamma^\mu = 2g^{\mu\nu}$$</p>

La seconde ligne résume toutes les conditions sur les matrices. On abrège souvent $\gamma^\mu a\_\mu$ en ${\not{a}}$&nbsp;: l'équation s'écrit alors $({\mathrm{i}}{\not{\partial}}-m)\psi=0$, et la propriété fondamentale est ${\not{p}}{\not{p}}=p^2$. **La barre oblique est la racine carrée.**

<details class="encadre calcul">
<summary class="encadre-titre">Les matrices gamma, et d'autres choix possibles</summary>

<p>$$\gamma^\mu = \begin{pmatrix}0&amp;\sigma^\mu\\\bar\sigma^\mu&amp;0\end{pmatrix}\qquad\sigma^\mu = (1,\boldsymbol{\sigma})\qquad\bar\sigma^\mu = (1,-\boldsymbol{\sigma})$$</p>

Vérifions&nbsp;: ${\not{p}}{\not{p}}=\gamma^\mu\gamma^\nu p\_\mu p\_\nu$. Comme $p\_\mu p\_\nu$ ne change pas quand on échange les indices, on peut remplacer $\gamma^\mu\gamma^\nu$ par la moyenne des deux ordres, $\frac12(\gamma^\mu\gamma^\nu+\gamma^\nu\gamma^\mu)=g^{\mu\nu}$. On obtient $p^2$.

D'autres jeux de matrices conviennent. Celui-ci, dit de Weyl ou chiral, a l'avantage de séparer nettement $L$ et $R$. Les résultats physiques n'en dépendent pas.

</details>

### Gauche, droite, et le sens du spin

Que veulent dire «&nbsp;gauche&nbsp;» et «&nbsp;droite&nbsp;»&nbsp;? Sans masse, $E=|\boldsymbol{p}|$, et l'équation de $\psi\_R$ devient

<p>$$\boldsymbol{\sigma}\cdot\frac{\boldsymbol{p}}{|\boldsymbol{p}|}\,\psi_R = +\psi_R$$</p>

Or $\boldsymbol{\sigma}$ mesure le spin (en unités de $\hbar/2$). Donc $\psi\_R$ a son spin **dans le sens** du mouvement, comme un tire-bouchon ordinaire qui avance en vissant. $\psi\_L$ a son spin en sens contraire&nbsp;: un tire-bouchon pour gaucher.

<div class="bloc bloc-def">
<div class="bloc-titre">Hélicité et chiralité</div>

L'**hélicité** est l'orientation du spin par rapport au mouvement&nbsp;: $+1$ s'ils sont dans le même sens, $-1$ sinon.

La **chiralité** est l'étiquette $L$ ou $R$ de la composante. On la lit avec la matrice $\gamma^5={\mathrm{i}}\gamma^0\gamma^1\gamma^2\gamma^3$, qui vaut $-1$ sur $\psi\_L$ et $+1$ sur $\psi\_R$.

</div>

Sans masse, les deux notions coïncident. Avec une masse, non, et la raison est amusante. Un électron avance, spin vers l'avant. Courez plus vite que lui et retournez-vous&nbsp;: vous le voyez reculer, mais tourner toujours dans le même sens. Son hélicité a changé de signe. **Elle dépend donc de celui qui regarde.** On ne peut pas doubler une particule sans masse, et son hélicité est la même pour tous.

La chiralité, elle, a le même sens pour tous. Mais un électron massif n'en a pas une&nbsp;: il est un mélange des deux.

<div class="dyn-fig">
<div class="fig-titre">Doubler un électron</div>
<div class="tq-chiral"></div>
<p class="dyn-cap">Le spin (en vert) pointe toujours vers la droite. Changez la vitesse de l'électron telle que vous la voyez. Près de la vitesse de la lumière, il devient presque purement droit ou purement gauche. Au repos, c'est moitié-moitié.</p>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/helchir.png" alt="Hélicité des électrons et des positrons gauches et droits ultrarelativistes"></div>
<p class="schema-cap">À très grande vitesse. Notez l'inversion pour les positrons&nbsp;: un positron «&nbsp;gauche&nbsp;» a l'hélicité $+1$. Nous verrons pourquoi à la <a href="../tqc14/">partie&nbsp;15</a>.</p>
</div>

### La nature est gauchère

Tout cela paraîtrait bien formel, si la nature n'en avait pas fait un usage spectaculaire. L'interaction faible, celle de la radioactivité bêta, **n'agit que sur les composantes gauches**.

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/symfaible.png" alt="Un électron oscille entre gauche et droite et n&#x27;émet un W que lorsqu&#x27;il est gauche"></div>
<p class="schema-cap">Un électron ne peut émettre un W que pendant ses phases gauches.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le réveillon de madame Wu</div>

En 1956, tous les physiciens tiennent pour évident que la nature ne distingue pas la droite de la gauche. Deux jeunes théoriciens, Lee et Yang, remarquent que personne ne l'a jamais vérifié pour l'interaction faible. Chien-Shiung Wu annule un voyage, passe les fêtes de fin d'année au laboratoire, et observe la désintégration de noyaux de cobalt alignés par un champ magnétique, à un centième de degré du zéro absolu. Les électrons partent de préférence d'un seul côté. Vue dans un miroir, l'expérience donnerait un résultat qui n'existe pas. Wolfgang Pauli avait assuré qu'il était prêt à parier gros sur le contraire.

</div>

<div class="encadre">
<div class="encadre-titre">Un pion qui préfère le lourd</div>

Un pion chargé se désintègre en muon ou en électron, avec un neutrino. L'électron est deux cents fois plus léger, donc bien plus facile à produire. Pourtant, on obtient un électron huit mille fois moins souvent qu'un muon&nbsp;! Voici pourquoi. Le pion n'a pas de spin, donc les deux produits, qui partent dos à dos, doivent avoir des spins opposés, donc la **même** hélicité. Celle de l'antineutrino est imposée&nbsp;: $+1$. L'électron doit donc avoir l'hélicité $+1$, alors que l'interaction faible exige qu'il soit gauche. Ce n'est possible que par la petite fraction gauche $\frac{1-v}2$ d'un électron d'hélicité $+1$. L'électron, très rapide, en a presque zéro. Le muon, lourd et lent, en a beaucoup.

</div>

### Ce qui tombe tout seul&nbsp;: l'antimatière

Cherchons les solutions au repos. L'équation devient $E\psi\_R=m\psi\_L$ et $E\psi\_L=m\psi\_R$. Deux possibilités&nbsp;:

- $\psi\_L=\psi\_R$, avec $E=+m$&nbsp;;
- $\psi\_L=-\psi\_R$, avec $E=-m$.

Comme deux pendules couplés, qui peuvent osciller ensemble ou en opposition. Chaque cas laisse deux orientations du spin, ce qui fait bien quatre solutions.

Les énergies négatives sont donc toujours là. Dirac a guéri les probabilités, pas les énergies. Mais nous connaissons déjà le remède&nbsp;: une onde ${\mathrm{e}}^{+{\mathrm{i}} Et}$ se lit comme une **antiparticule** d'énergie positive.

<div class="encadre anecdote">
<div class="encadre-titre">De la mer au positron</div>

Dirac n'avait pas ce remède. Il imagina que tous les états d'énergie négative étaient déjà occupés par une mer infinie d'électrons, et qu'un trou dans cette mer se verrait comme une particule positive. En 1930, il proposa que ce soit le proton. On lui fit remarquer que le trou devait avoir la même masse que l'électron, et que d'ailleurs l'atome d'hydrogène s'annihilerait aussitôt. En 1931, il prit son équation au sérieux et annonça une particule inconnue. L'année suivante, Carl Anderson la photographia dans une chambre à brouillard. «&nbsp;Mon équation était plus intelligente que moi&nbsp;», aurait dit Dirac.

</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Spineurs d'impulsion</div>

On écrit les ondes planes avec $E\gt 0$ dans tous les cas&nbsp;:

<p>$$\text{particule : }u(p)\,{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}\qquad\text{antiparticule : }v(p)\,{\mathrm{e}}^{+{\mathrm{i}} p\cdot x}$$</p>

<p>$$({\not{p}}-m)\,u(p) = 0\qquad\qquad({\not{p}}+m)\,v(p) = 0$$</p>

Au repos, $u=\sqrt m\begin{pmatrix}\xi\\\\\xi\end{pmatrix}$ et $v=\sqrt m\begin{pmatrix}\eta\\\\-\eta\end{pmatrix}$, où $\xi$ et $\eta$ (deux composantes) donnent le spin.

</div>

### Ce qui tombe tout seul&nbsp;: l'aimant

L'électron est un petit aimant. Son aimantation est proportionnelle à son spin, avec un coefficient noté $g$. Une bille chargée en rotation aurait $g=1$. L'électron a $g=2$, et personne ne savait pourquoi.

Plaçons-le dans un champ magnétique. D'après la recette de jauge de la [partie&nbsp;5](../tqc5/), il suffit de remplacer $\boldsymbol{p}$ par $\boldsymbol{\pi}=\boldsymbol{p}-q\boldsymbol{A}$. Combinons les deux équations de Dirac&nbsp;:

<p>$$(E+\boldsymbol{\sigma}\cdot\boldsymbol{\pi})(E-\boldsymbol{\sigma}\cdot\boldsymbol{\pi})\,\psi_R = m^2\psi_R$$</p>

<p>$$\text{d'où}\qquad E^2 = m^2+(\boldsymbol{\sigma}\cdot\boldsymbol{\pi})^2$$</p>

À faible vitesse, $E\approx m+\varepsilon$, donc $\varepsilon=(\boldsymbol{\sigma}\cdot\boldsymbol{\pi})^2/2m$. Tout est dans ce carré. Les matrices de Pauli obéissent à une identité que nous retrouverons&nbsp;:

<p>$$(\boldsymbol{\sigma}\cdot\boldsymbol{a})(\boldsymbol{\sigma}\cdot\boldsymbol{b}) = \boldsymbol{a}\cdot\boldsymbol{b}+{\mathrm{i}}\,\boldsymbol{\sigma}\cdot(\boldsymbol{a}\times\boldsymbol{b})$$</p>

Pour un vecteur ordinaire, $\boldsymbol{\pi}\times\boldsymbol{\pi}=0$, et il ne resterait que l'énergie cinétique. Mais $\boldsymbol{p}$ est une dérivée&nbsp;: elle ne commute pas avec $\boldsymbol{A}$, qui dépend de la position. On trouve $\boldsymbol{\pi}\times\boldsymbol{\pi}={\mathrm{i}} q\boldsymbol{B}$, et

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation de Pauli</div>

<p>$$\varepsilon = \frac{(\boldsymbol{p}-q\boldsymbol{A})^2}{2m}-\frac q{2m}\,\boldsymbol{\sigma}\cdot\boldsymbol{B}$$</p>

</div>

Un terme d'aimant est apparu. Comme le spin est $\boldsymbol{S}=\frac12\boldsymbol{\sigma}$, il s'écrit $-2\\,\frac q{2m}\boldsymbol{S}\cdot\boldsymbol{B}$. **Le 2 est là&nbsp;: $g=2$.** Il n'y a pas de bille qui tourne. Il y a une racine carrée, dont le carré n'est pas tout à fait celui qu'on croit.

<details class="encadre calcul">
<summary class="encadre-titre">Le produit vectoriel qui ne s'annule pas</summary>

<p>$$\boldsymbol{\pi}\times\boldsymbol{\pi} = -q\,(\boldsymbol{p}\times\boldsymbol{A}+\boldsymbol{A}\times\boldsymbol{p})$$</p>

Appliquons à une fonction $\psi$, avec $\boldsymbol{p}=-{\mathrm{i}}\boldsymbol{\nabla}$&nbsp;:

<p>$$\boldsymbol{p}\times(\boldsymbol{A}\psi) = -{\mathrm{i}}(\boldsymbol{\nabla}\times\boldsymbol{A})\psi+{\mathrm{i}}\boldsymbol{A}\times\boldsymbol{\nabla}\psi$$</p>

<p>$$\boldsymbol{A}\times\boldsymbol{p}\,\psi = -{\mathrm{i}}\boldsymbol{A}\times\boldsymbol{\nabla}\psi$$</p>

La somme vaut $-{\mathrm{i}}\boldsymbol{B}\psi$, donc $\boldsymbol{\pi}\times\boldsymbol{\pi}={\mathrm{i}} q\boldsymbol{B}$, et $(\boldsymbol{\sigma}\cdot\boldsymbol{\pi})^2=\boldsymbol{\pi}^2+{\mathrm{i}}\boldsymbol{\sigma}\cdot({\mathrm{i}} q\boldsymbol{B})=\boldsymbol{\pi}^2-q\\,\boldsymbol{\sigma}\cdot\boldsymbol{B}$.

</details>

L'expérience donne $g=2{,}002319\dots$. L'écart n'est pas une imperfection de Dirac. Il vient des autres particules qui peuplent le vide, et la [partie&nbsp;17](../tqc16/) le calculera.

## Comment transformer un spineur&nbsp;?

### Le demi-angle, avec deux miroirs

Revenons à la tasse et au bras. D'où vient ce besoin de deux tours&nbsp;? D'un fait de géométrie que tout le monde peut vérifier avec deux miroirs.

Regardez-vous dans un miroir, puis regardez cette image dans un second miroir qui fait un angle avec le premier. Deux réflexions de suite donnent une **rotation**. Et l'angle de cette rotation est le **double** de l'angle entre les miroirs.

<div class="bloc bloc-prop">
<div class="bloc-titre">Deux miroirs</div>

La réflexion sur deux miroirs dont les normales $\boldsymbol{a}$ et $\boldsymbol{b}$ font un angle $\theta/2$ est une rotation d'angle $\theta$.

</div>

Pour décrire la rotation d'un tour, il faut donc deux miroirs à 180 degrés&nbsp;: $\boldsymbol{b}=-\boldsymbol{a}$. C'est le même miroir, retourné. Ce n'est pas tout à fait la même chose que deux miroirs confondus, $\boldsymbol{b}=\boldsymbol{a}$, qui ne font rien. La géométrie des **vecteurs** ne voit pas la différence. La géométrie des **miroirs**, si.

Or les matrices de Pauli sont le langage des miroirs. Représentons un vecteur $\boldsymbol{a}$ par la matrice $\boldsymbol{\sigma}\cdot\boldsymbol{a}$. L'effet des deux miroirs est décrit par le produit, et l'identité vue plus haut donne

<p>$$U = (\boldsymbol{\sigma}\cdot\boldsymbol{b})(\boldsymbol{\sigma}\cdot\boldsymbol{a}) = \cos\frac\theta2-{\mathrm{i}}\,\boldsymbol{\sigma}\cdot\boldsymbol{n}\,\sin\frac\theta2 = {\mathrm{e}}^{-{\mathrm{i}}\theta\,\boldsymbol{\sigma}\cdot\boldsymbol{n}/2}$$</p>

où $\boldsymbol{n}$ est l'axe de la rotation. Pour un tour, $\theta=2\pi$ et $U=-1$.

<div class="bloc bloc-def">
<div class="bloc-titre">Spineur</div>

Un vecteur se transforme avec $U$ des deux côtés, $\boldsymbol{\sigma}\cdot\boldsymbol{v}\to U(\boldsymbol{\sigma}\cdot\boldsymbol{v})U^\dagger$&nbsp;: le signe de $U$ disparaît. Un **spineur** se transforme avec un seul&nbsp;:

<p>$$\psi\to U\psi$$</p>

Il change de signe après un tour, et revient après deux.

</div>

Un spineur est en quelque sorte la racine carrée d'un vecteur. On retrouve d'ailleurs la direction du spin en le prenant deux fois&nbsp;: $\boldsymbol{S}=\frac12\psi^\dagger\boldsymbol{\sigma}\psi$.

<div class="dyn-fig">
<div class="fig-titre">Deux tours pour se défaire</div>
<div class="tq-ceinture"></div>
<p class="dyn-cap">Un cube tenu par six rubans attachés au mur, ici une sphère de verre qui ne bouge pas. Faites-le tourner. Après un tour, le cube est revenu, mais les rubans sont vrillés. Après deux tours, tout s'est dénoué tout seul, sans que rien ne se traverse. Le cadran montre le facteur du spineur&nbsp;: il tourne deux fois moins vite.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Des neutrons qui font un tour</div>

Comment mesurer un signe qui disparaît dès qu'on prend un carré&nbsp;? Par interférence. En 1975, deux équipes séparent un faisceau de neutrons en deux, font tourner le spin d'un seul des deux dans un champ magnétique, puis les réunissent. Après un tour, les neutrons qui devaient s'ajouter se détruisent. Il faut deux tours pour retrouver l'image de départ.

</div>

### Pousser au lieu de tourner

Que devient un spineur quand on change de vitesse&nbsp;? En relativité, un changement de vitesse est une sorte de rotation entre l'espace et le temps, dont l'«&nbsp;angle&nbsp;» est la rapidité $\varphi$, avec $\tanh\varphi=v$. On s'attend donc à voir apparaître une moitié de rapidité, et une exponentielle réelle. C'est bien le cas, mais il y a **deux** solutions&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Transformation des spineurs</div>

Pour une rotation, $\psi\_L$ et $\psi\_R$ se transforment de la même façon. Pour un changement de vitesse selon $\boldsymbol{n}$,

<p>$$\psi_L\to{\mathrm{e}}^{-\varphi\,\boldsymbol{\sigma}\cdot\boldsymbol{n}/2}\,\psi_L\qquad\qquad\psi_R\to{\mathrm{e}}^{+\varphi\,\boldsymbol{\sigma}\cdot\boldsymbol{n}/2}\,\psi_R$$</p>

</div>

Il existe donc deux espèces de spineurs, jumelles en rotation, opposées en vitesse. **Voilà qui sont, en vérité, $\psi\_L$ et $\psi\_R$.** Au repos, rien ne les distingue.

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi deux signes</summary>

Les rotations et les changements de vitesse ne sont pas indépendants&nbsp;: enchaîner deux changements de vitesse dans des directions différentes produit une rotation. Si $\boldsymbol{J}$ engendre les rotations et $\boldsymbol{K}$ les changements de vitesse,

<p>$$[K^i,K^j] = -{\mathrm{i}}\epsilon^{ijk}J^k$$</p>

Pour un spineur, $\boldsymbol{J}=\frac12\boldsymbol{\sigma}$. Cherchons $\boldsymbol{K}=\lambda\boldsymbol{\sigma}$. Comme $\[\sigma^i,\sigma^j\]=2{\mathrm{i}}\epsilon^{ijk}\sigma^k$, il faut $2{\mathrm{i}}\lambda^2=-\frac{\mathrm{i}}2$, donc $\lambda^2=-\frac14$ et $\lambda=\pm\frac{\mathrm{i}}2$. Une équation du second degré, deux solutions, deux espèces.

Les matrices de changement de vitesse ne sont pas unitaires. C'est pourquoi $\psi^\dagger\psi$ n'est pas un invariant&nbsp;: c'est une densité, elle augmente quand le volume se contracte. L'invariant est $\bar\psi\psi$, avec $\bar\psi=\psi^\dagger\gamma^0$, car $\gamma^0$ échange les deux blocs, et les exponentielles opposées se compensent.

</details>

### L'équation de Dirac, une seconde fois

Nous pouvons maintenant retrouver l'équation de Dirac d'une façon qui en dit bien plus long. Oublions tout, et partons d'une évidence. **Au repos, la gauche et la droite ne se distinguent pas**, donc

<p>$$\psi_L = \psi_R$$</p>

Donnons maintenant de la vitesse à l'électron. Chacun se transforme à sa façon&nbsp;: $\psi\_L\'={\mathrm{e}}^{-\varphi\boldsymbol{\sigma}\cdot\boldsymbol{n}/2}\psi\_L$ et $\psi\_R\'={\mathrm{e}}^{+\varphi\boldsymbol{\sigma}\cdot\boldsymbol{n}/2}\psi\_R$. On élimine l'état de repos&nbsp;:

<p>$$\psi_L' = {\mathrm{e}}^{-\varphi\,\boldsymbol{\sigma}\cdot\boldsymbol{n}}\,\psi_R' = (\cosh\varphi-\boldsymbol{\sigma}\cdot\boldsymbol{n}\,\sinh\varphi)\,\psi_R'$$</p>

Or $m\cosh\varphi=E$ et $m\sinh\varphi=|\boldsymbol{p}|$. Il reste

<p>$$m\,\psi_L' = (E-\boldsymbol{\sigma}\cdot\boldsymbol{p})\,\psi_R'$$</p>

C'est l'équation de Dirac. **Elle dit seulement&nbsp;: «&nbsp;au repos, gauche égale droite&nbsp;», dans une langue que tous les observateurs comprennent.**

<details class="encadre calcul">
<summary class="encadre-titre">Les spineurs d'impulsion quelconque, et les sommes utiles</summary>

En appliquant la même poussée aux solutions au repos,

<p>$$u(p) = \begin{pmatrix}\sqrt{E-\boldsymbol{\sigma}\cdot\boldsymbol{p}}\;\xi\\\sqrt{E+\boldsymbol{\sigma}\cdot\boldsymbol{p}}\;\xi\end{pmatrix}\qquad v(p) = \begin{pmatrix}\sqrt{E-\boldsymbol{\sigma}\cdot\boldsymbol{p}}\;\eta\\-\sqrt{E+\boldsymbol{\sigma}\cdot\boldsymbol{p}}\;\eta\end{pmatrix}$$</p>

Pour un spin dans le sens du mouvement, $\boldsymbol{\sigma}\cdot\boldsymbol{p}\to|\boldsymbol{p}|$&nbsp;: la partie gauche est $\sqrt{E-|\boldsymbol{p}|}$, la droite $\sqrt{E+|\boldsymbol{p}|}$. Leurs carrés sont dans les proportions $\frac{1-v}2$ et $\frac{1+v}2$.

Comme $(E-\boldsymbol{\sigma}\cdot\boldsymbol{p})(E+\boldsymbol{\sigma}\cdot\boldsymbol{p})=E^2-p^2=m^2$, on trouve sans peine, pour deux états de spin $r$ et $s$&nbsp;:

<p>$$\bar u^su^r = 2m\,\delta^{sr}\qquad\bar v^sv^r = -2m\,\delta^{sr}\qquad\bar u^sv^r = 0$$</p>

<p>$$u^{s\dagger}u^r = v^{s\dagger}v^r = 2E\,\delta^{sr}$$</p>

Et, en sommant sur les deux états de spin, deux formules qui serviront sans cesse&nbsp;:

<p>$$\sum_su^s\bar u^s = {\not{p}}+m\qquad\qquad\sum_sv^s\bar v^s = {\not{p}}-m$$</p>

Pour la première, on multiplie colonne par ligne&nbsp;: les blocs diagonaux valent $\sqrt{E-\boldsymbol{\sigma}\cdot\boldsymbol{p}}\sqrt{E+\boldsymbol{\sigma}\cdot\boldsymbol{p}}=m$, et les autres $E\mp\boldsymbol{\sigma}\cdot\boldsymbol{p}$, qui sont justement les blocs de ${\not{p}}$.

</details>

### Pourquoi quatre composantes&nbsp;?

Pour décrire un spin, deux composantes suffisent. Pourquoi l'électron en a-t-il quatre&nbsp;?

Regardez dans un miroir une particule qui avance en tournant. Son mouvement est inversé, pas sa rotation. Un gaucher devient droitier&nbsp;: le miroir échange $\psi\_L$ et $\psi\_R$. Une théorie qui ne contiendrait que $\psi\_L$ n'aurait pas d'image dans le miroir. Or l'électromagnétisme et l'interaction forte se moquent des miroirs&nbsp;: ils ont besoin des deux.

<p>$$4 = \underbrace2_{\text{spin}}\times\underbrace2_{\text{miroir}}$$</p>

L'interaction faible, elle, se contente de $\psi\_L$. C'est ce que madame Wu a vu.

## À retenir

1. Dirac cherche une racine carrée de $p^2+m^2$ du premier degré. Il la trouve avec des matrices.
2. L'électron est fait d'une partie gauche et d'une partie droite. La masse les échange.
3. L'antimatière et $g=2$ sortent de l'équation sans qu'on les y ait mis.
4. Une rotation est faite de deux miroirs, à demi-angle. Un spineur suit les miroirs&nbsp;: il lui faut deux tours.
5. Il y a deux espèces de spineurs, qui réagissent à l'opposé aux changements de vitesse.
6. L'équation de Dirac dit qu'au repos, gauche égale droite.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Chiralité et hélicité ne coïncident que sans masse. La première a le même sens pour tous les observateurs mais ne se conserve pas. La seconde se conserve mais dépend de l'observateur.
- Un spineur n'est pas un quadrivecteur, même s'il a quatre composantes.
- Pour les antiparticules, l'hélicité est opposée à la chiralité.
- L'invariant est $\bar\psi\psi$, pas $\psi^\dagger\psi$.
- «&nbsp;Toujours à la vitesse de la lumière&nbsp;» décrit les composantes $L$ et $R$, pas ce que l'on mesure&nbsp;: la vitesse moyenne est bien inférieure à $c$.
- Dans toute cette partie, $\psi$ est encore une fonction d'onde. C'est un échafaudage.

</div>

**Et maintenant&nbsp;?** Un électron peut rencontrer son antiparticule et disparaître. Une théorie à une seule particule n'y survit pas. Dans la [partie&nbsp;15](../tqc14/), $\psi$ devient un champ. Une surprise nous y attend, dont dépend la solidité des tables et des chaises. Puis nous exigerons un peu trop de symétrie, et la lumière apparaîtra.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc12/">‹ Partie 13</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc14/">Partie 15 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc13.js"></script>
<script type="module" src="/js/tqc/tqc13-3d.js"></script>

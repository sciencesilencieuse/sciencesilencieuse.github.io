+++
title = "TQC-16 : Rutherford, Mott, Compton"
date = 2026-07-30T10:00:00+01:00
weight = 17
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc14/">‹ Partie 15</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc16/">Partie 17 ›</a>
</nav>

# Voir avec des projectiles

<p class="tqc-source">Partie 16 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Manchester, 1909. Un étudiant de vingt ans, Ernest Marsden, passe ses journées dans le noir à compter des étincelles. Des particules alpha traversent une feuille de métal et frappent un écran. Presque toutes passent tout droit, comme prévu&nbsp;: l'atome, pense-t-on, est une sorte de brioche légère, où la charge positive est étalée partout. Son professeur lui suggère, sans y croire, de vérifier si aucune ne revient en arrière.

Il y en a. Une sur huit mille environ. Rutherford dira que c'était comme tirer un obus sur une feuille de papier de soie et le recevoir en pleine figure.

**Lancer des projectiles sur une chose et regarder où ils partent est la meilleure façon connue de voir ce qui est trop petit pour être vu.** Nous allons faire ce calcul trois fois. La première révèle le noyau. La deuxième révèle le spin de l'électron. La troisième révèle que la lumière est faite de grains. Puis nous découvrirons que ces calculs, si différents, n'en font qu'un.

Le chemin&nbsp;:

1. **Rutherford**&nbsp;: ce qu'un angle dit d'une taille&nbsp;;
2. **Mott**&nbsp;: le demi-angle interdit le demi-tour&nbsp;;
3. **Compton**&nbsp;: la lumière joue au billard&nbsp;;
4. le **croisement**&nbsp;: tourner un dessin d'un quart de tour, et découvrir un autre phénomène.

## Rutherford&nbsp;: la découverte du noyau

### Un projectile voit une fréquence

Le noyau d'or est si lourd qu'il ne bouge pas. Remplaçons-le par ce qu'il crée&nbsp;: un potentiel électrique fixe $V(\boldsymbol{r})$. Un projectile arrive avec l'impulsion $\boldsymbol{p}$ et repart avec $\boldsymbol{p}\'$. Il n'a pas perdu d'énergie, seulement changé de direction.

<div class="schema">
<div class="tqc-fig" style="max-width:400px"><img src="/diagrutherford.png" alt="Un électron diffusé par un potentiel classique fixe"></div>
<p class="schema-cap">Le noyau est la croix&nbsp;: il n'a pas d'histoire, il est seulement là.</p>
</div>

L'onde qui arrive est ${\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot\boldsymbol{r}}$, celle qui repart ${\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\'\cdot\boldsymbol{r}}$. L'amplitude pour passer de l'une à l'autre est la somme, sur tous les points du potentiel, de leur recouvrement&nbsp;:

<p>$$\int\!{\mathrm{d}}^3r\;{\mathrm{e}}^{-{\mathrm{i}}\boldsymbol{p}'\cdot\boldsymbol{r}}\,V(\boldsymbol{r})\,{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot\boldsymbol{r}} = \int\!{\mathrm{d}}^3r\;V(\boldsymbol{r})\,{\mathrm{e}}^{-{\mathrm{i}}\boldsymbol{q}\cdot\boldsymbol{r}} = \tilde V(\boldsymbol{q})$$</p>

où $\boldsymbol{q}=\boldsymbol{p}\'-\boldsymbol{p}$ est l'impulsion reçue.

C'est une transformée de Fourier. **Un projectile dévié de $\boldsymbol{q}$ n'a pas vu le potentiel. Il en a vu une seule fréquence, $\boldsymbol{q}$.** Les détails fins sont dans les hautes fréquences. Pour voir petit, il faut des $\boldsymbol{q}$ grands, donc de l'énergie, et regarder aux grands angles. C'est toute la raison d'être des accélérateurs.

### Le triangle

Reste à relier $\boldsymbol{q}$ à l'angle. Un seul dessin suffit.

<div class="schema">
<div class="tqc-fig" style="max-width:250px"><img src="/rutherfordangle.png" alt="Triangle isocèle formé par l&#x27;impulsion initiale, l&#x27;impulsion finale et leur différence"></div>
<p class="schema-cap">Le triangle est isocèle, puisque $\boldsymbol{p}$ et $\boldsymbol{p}'$ ont la même longueur.</p>
</div>

<p>$$|\boldsymbol{q}| = 2\,|\boldsymbol{p}|\sin\frac\theta2$$</p>

Pour une charge ponctuelle $Z$, la transformée de Fourier du potentiel de Coulomb est, comme à la [partie&nbsp;6](../tqc6/), l'inverse d'un carré&nbsp;: $\tilde V=\mp4\pi Z\alpha/\boldsymbol{q}^2$. (Ici $\alpha=e^2/4\pi\approx1/137$ mesure la force électrique.) On élève au carré, ce qui donne $1/\boldsymbol{q}^4$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">formule de Rutherford</div>

Pour des projectiles lents de masse $m$ et de vitesse $v$,

<p>$$\frac{{\mathrm{d}}\sigma}{{\mathrm{d}}\Omega} = \left(\frac m{2\pi}\right)^2|\tilde V(\boldsymbol{q})|^2 = \frac{Z^2\alpha^2}{4m^2v^4\,\sin^4(\theta/2)}$$</p>

</div>

Le fameux $\sin^4(\theta/2)$ n'a rien de mystérieux. Un triangle donne le $\sin(\theta/2)$. Le photon échangé en fait un carré. Le passage de l'amplitude à la probabilité en fait une puissance quatrième.

### Pourquoi la brioche était impossible

Supposons maintenant la charge étalée sur une boule de rayon $R$. Étaler, c'est adoucir&nbsp;; et adoucir, c'est supprimer les hautes fréquences. La section efficace est multipliée par $|F(\boldsymbol{q})|^2$, où $F$, transformée de Fourier de la forme de la charge, s'effondre dès que $|\boldsymbol{q}|R$ dépasse quelques unités.

Pour un atome entier, $R\approx10^{-10}$&nbsp;m, et $|\boldsymbol{q}|R$ se compte en dizaines de milliers. Aucune particule ne devrait revenir. Or elles reviennent, et exactement dans les proportions de la charge **ponctuelle**. La charge positive tient donc dans une région plus petite que ce que les projectiles pouvaient distinguer&nbsp;: dix mille fois moins large que l'atome. **L'atome est vide, avec au centre une tête d'épingle qui pèse tout.**

<div class="dyn-fig">
<div class="fig-titre">De la brioche au noyau</div>
<div class="tq-rutherford filet"></div>
<p class="dyn-cap">Des particules alpha sont lancées sur un atome. Réglez la taille de la charge positive, en gardant sa valeur totale. Tant qu'elle est étalée, les trajectoires se courbent à peine. Concentrez-la, et quelques-unes font demi-tour. L'histogramme compte les angles, sur une échelle logarithmique. (Quelques tirs visent volontairement le centre, pour le plaisir des yeux&nbsp;: ils ne sont pas comptés.)</p>
</div>

<div class="encadre">
<div class="encadre-titre">Une chance incroyable</div>

Rutherford a fait son calcul avec la mécanique de Newton, celle des hyperboles. Le calcul quantique donne le même résultat, sans la moindre trace de $\hbar$. C'est un miracle propre à la force en $1/r^2$. Avec toute autre force, la formule classique aurait été fausse, et la découverte du noyau beaucoup moins limpide.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Des électrons pour voir le proton</div>

Dans les années 1950, Robert Hofstadter refait l'expérience avec des électrons assez rapides pour distinguer l'intérieur du noyau. Cette fois, la courbe s'écarte de celle du point&nbsp;: on lit dans cet écart la taille et la forme du noyau, puis celles du proton. En 1968, avec encore plus d'énergie, des électrons rebondissent violemment à l'**intérieur** du proton. La même surprise qu'en 1909, et la même conclusion&nbsp;: il y a là-dedans de petits grains durs. Ce sont les quarks.

</div>

## Mott&nbsp;: le demi-tour interdit

Refaisons le calcul avec de vrais électrons, rapides, dotés d'un spin. Le potentiel électrique agit par $\gamma^0$, et il faut calculer $\bar u(p\')\gamma^0u(p)=u^\dagger(p\')u(p)$&nbsp;: un simple recouvrement entre le spineur qui arrive et celui qui repart.

D'après la [partie&nbsp;14](../tqc13/), un électron dont le spin suit le mouvement a une part gauche $\sqrt{E-|\boldsymbol{p}|}$ et une part droite $\sqrt{E+|\boldsymbol{p}|}$. S'il est dévié d'un angle $\theta$, le recouvrement des spins apporte le demi-angle&nbsp;:

- **le spin suit encore le mouvement**&nbsp;: $\big\[(E-|\boldsymbol{p}|)+(E+|\boldsymbol{p}|)\big\]\cos\frac\theta2=2E\cos\frac\theta2$&nbsp;;
- **le spin est à contresens**&nbsp;: $2\sqrt{(E-|\boldsymbol{p}|)(E+|\boldsymbol{p}|)}\\,\sin\frac\theta2=2m\sin\frac\theta2$.

Le détecteur ne regarde pas le spin, donc on additionne les probabilités&nbsp;:

<p>$$4E^2\cos^2\frac\theta2+4m^2\sin^2\frac\theta2 = 4E^2\left(1-v^2\sin^2\frac\theta2\right)$$</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">formule de Mott</div>

<p>$$\frac{{\mathrm{d}}\sigma}{{\mathrm{d}}\Omega} = \frac{Z^2\alpha^2}{4\,|\boldsymbol{p}|^2v^2\sin^4(\theta/2)}\left(1-v^2\sin^2\frac\theta2\right)$$</p>

</div>

À faible vitesse, c'est Rutherford. Près de la vitesse de la lumière, le facteur devient $\cos^2\frac\theta2$, et pour $\theta=180°$ il est nul. **Un électron ultrarapide ne peut pas faire demi-tour.**

Pourquoi&nbsp;? Pour rebrousser chemin en gardant son hélicité, il devrait retourner son spin. Or une charge électrique immobile n'a pas de prise sur le spin. Et il ne peut pas non plus changer d'hélicité, car un photon ne change pas la chiralité, qui se confond avec elle à grande vitesse. Les deux issues sont fermées. Une particule sans spin, elle, ferait demi-tour sans problème&nbsp;: cette courbe est donc une mesure du spin de l'électron.

<div class="dyn-fig">
<div class="fig-titre">Lire une courbe d'angles</div>
<div class="tq-forme"></div>
<p class="dyn-cap">Faites varier la vitesse&nbsp;: la chute de Mott apparaît à droite. Puis donnez une taille au noyau&nbsp;: des creux se dessinent, comme les anneaux d'une lumière qui passe par un petit trou. C'est ainsi que l'on mesure le rayon d'un noyau.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Une expérience pour voir le spin</div>

Mott publia un second calcul, pour des électrons rebondissant deux fois de suite sur des noyaux&nbsp;: la seconde collision devait trahir le spin sélectionné par la première. Il fallut quatorze ans, jusqu'en 1943, pour réussir l'expérience. On utilise encore ce principe aujourd'hui, sous le nom de «&nbsp;polarimètre de Mott&nbsp;», pour mesurer le spin d'un faisceau.

</div>

### Quand il y a trop de spins&nbsp;: la boucle

Compter les cas un par un, comme nous venons de le faire, devient vite pénible. Il existe une méthode mécanique, et l'idée en est jolie.

Une probabilité est une amplitude multipliée par sa conjuguée. En dessin, c'est un diagramme collé à son **reflet**. La ligne de l'électron va de l'entrée à la sortie, puis revient à l'entrée par le reflet&nbsp;: elle forme une **boucle**. Et sommer sur tous les spins aux points de collage, c'est insérer $\sum u\bar u={\not{p}}+m$. Une chaîne fermée de matrices, cela s'appelle une **trace**&nbsp;:

<p>$$\sum_{\text{spins}}|\bar u(p')\,\Gamma\,u(p)|^2 = \mathrm{Tr}\left[\Gamma\,({\not{p}}+m)\,\bar\Gamma\,({\not{p}}'+m)\right]$$</p>

où $\bar\Gamma=\gamma^0\Gamma^\dagger\gamma^0$ (et $\bar\gamma^\mu=\gamma^\mu$). Plus aucun spineur, plus aucun choix de matrices&nbsp;: seulement des produits scalaires.

<div class="bloc bloc-def">
<div class="bloc-titre">les règles des traces</div>

- $\mathrm{Tr}(1)=4$.
- Un nombre **impair** de matrices $\gamma$ a une trace nulle.
- $\mathrm{Tr}({\not{a}}{\not{b}})=4\\,a\cdot b$.
- $\mathrm{Tr}({\not{a}}{\not{b}}{\not{c}}{\not{d}})=4\big\[(a\cdot b)(c\cdot d)-(a\cdot c)(b\cdot d)+(a\cdot d)(b\cdot c)\big\]$.
- $\gamma^\mu{\not{a}}\gamma\_\mu=-2{\not{a}}$.
- On fait la **moyenne** sur les spins qui entrent, et la **somme** sur ceux qui sortent. Pour un photon, $\sum\epsilon\_\mu\epsilon^\*\_\nu\to-g\_{\mu\nu}$.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">D'où viennent ces règles, et Mott en deux lignes</summary>

Tout sort de $\gamma^\mu\gamma^\nu+\gamma^\nu\gamma^\mu=2g^{\mu\nu}$ et du fait qu'une trace ne change pas quand on fait passer la dernière matrice en tête. Ainsi, $\mathrm{Tr}(\gamma^\mu\gamma^\nu)$ est la moitié de $\mathrm{Tr}(2g^{\mu\nu})$, soit $4g^{\mu\nu}$. Pour un nombre impair, on insère $\gamma^5\gamma^5=1$ et on fait traverser un $\gamma^5$ d'un bout à l'autre&nbsp;: le signe change un nombre impair de fois, donc la trace est égale à son opposé.

Pour Mott, $\Gamma=\gamma^0$. Les termes à trois matrices disparaissent, il reste

<p>$$\frac12\mathrm{Tr}\left[\gamma^0({\not{p}}+m)\gamma^0({\not{p}}'+m)\right] = 2\,(E^2+\boldsymbol{p}\cdot\boldsymbol{p}'+m^2)$$</p>

et $\boldsymbol{p}\cdot\boldsymbol{p}\'=|\boldsymbol{p}|^2(1-2\sin^2\frac\theta2)$ redonne $4E^2(1-v^2\sin^2\frac\theta2)$.

</details>

## Compton&nbsp;: la lumière joue au billard

### Un changement de couleur

En 1923, Arthur Compton envoie des rayons X sur du graphite. Si la lumière était seulement une onde, elle ferait vibrer les électrons à sa fréquence, et ils réémettraient à la même fréquence. Or une partie de la lumière ressort avec une fréquence **plus basse**, et d'autant plus basse que l'angle est grand.

Compton fait un calcul de billard. Une bille de lumière, d'énergie $\omega$ et d'impulsion $\omega$, frappe un électron immobile de masse $m$. Notons $p$ et $k$ les quadrivecteurs de l'électron et du photon avant, $k\'$ celui du photon après. L'électron final a pour quadrivecteur $p+k-k\'$, dont le carré doit encore valoir $m^2$&nbsp;:

<p>$$m^2 = (p+k-k')^2 = m^2+2\,p\cdot k-2\,p\cdot k'-2\,k\cdot k'$$</p>

Avec un électron au repos, $p\cdot k=m\omega$ et $k\cdot k\'=\omega\omega\'(1-\cos\theta)$. Il reste&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">décalage de Compton</div>

<p>$$\frac1{\omega'}-\frac1\omega = \frac{1-\cos\theta}m$$</p>

</div>

En longueurs d'onde, le décalage est au plus de $4{,}85\cdot10^{-12}$&nbsp;m, quelle que soit la lumière. C'est imperceptible pour de la lumière visible, considérable pour des rayons X. **Un objet qui rebondit sur un seul électron, en échangeant une énergie et une impulsion bien définies, mérite le nom de particule.**

<div class="dyn-fig">
<div class="fig-titre">Billard de lumière</div>
<div class="tq-compton"></div>
<p class="dyn-cap">Un photon arrive sur un électron immobile. Réglez son énergie. À basse énergie, il rebondit dans tous les sens sans changer de couleur. À haute énergie, il est surtout dévié vers l'avant, et cède l'essentiel de son énergie dès que l'angle grandit. La courbe est la probabilité de chaque direction.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Bohr préfère jeter l'énergie</div>

L'idée de grain de lumière, avancée par Einstein en 1905, passait pour une erreur de jeunesse. En 1924, Niels Bohr trouva plus raisonnable de renoncer à la conservation de l'énergie, qui ne serait vraie qu'en moyenne. Bothe et Geiger (le Geiger de 1909&nbsp;!) vérifièrent alors que chaque photon et chaque électron partent **ensemble**, au même instant et selon le billard. Bohr répondit qu'il ne restait plus qu'à offrir à cette tentative des funérailles aussi honorables que possible.

</div>

### Deux diagrammes

Pour connaître la probabilité de chaque angle, il faut la dynamique. Il y a deux façons d'accrocher deux photons à une ligne d'électron&nbsp;: il absorbe d'abord et émet ensuite, ou l'inverse.

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/compton1.png" alt="Les deux diagrammes de la diffusion Compton, canal s et canal u"></div>
<p class="schema-cap">Même forme, mais l'ordre des deux photons le long de la ligne d'électron est différent.</p>
</div>

Oui, le second dit que l'électron émet la lumière avant de l'avoir reçue. Ce n'est pas plus choquant que l'oncle de la [partie&nbsp;7](../tqc7/)&nbsp;: ces diagrammes n'ont pas d'horloge, et il faut les deux.

La ligne intérieure porte $p\_1+p\_2$ dans le premier, $p\_1-p\_4$ dans le second. Avec les notations de la [partie&nbsp;7](../tqc7/),

<p>$$s = (p_1+p_2)^2\qquad t = (p_1-p_3)^2\qquad u = (p_1-p_4)^2$$</p>

<div class="schema">
<div class="tqc-fig" style="max-width:650px"><img src="/compton2.png" alt="Les trois canaux d&#x27;une collision à quatre particules : s, t et u"></div>
<p class="schema-cap">Un canal porte le nom de l'impulsion que transporte la ligne intérieure.</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Compton à haute énergie</div>

Quand la masse de l'électron est négligeable, en moyenne sur les spins,

<p>$$\frac14\sum|{\mathcal{M}}|^2 = -2e^4\left(\frac us+\frac su\right)$$</p>

</div>

(C'est positif&nbsp;: $s$ est positif, $u$ négatif.) Le premier terme vient du premier diagramme, le second du second. À basse énergie, on trouve au contraire une probabilité proportionnelle à $1+\cos^2\theta$&nbsp;: une petite antenne secouée par une onde. C'est ainsi que les électrons de la couronne solaire nous renvoient la lumière, pendant une éclipse.

<details class="encadre calcul">
<summary class="encadre-titre">Le premier terme, par les traces</summary>

Sans masse, l'amplitude du canal $s$ est $\frac{e^2}s\\,\bar u(p\_3)\gamma^\nu{\not{q}}\gamma^\mu u(p\_1)$ avec $q=p\_1+p\_2$. On referme la boucle, on contracte les polarisations&nbsp;:

<p>$$\sum|{\mathcal{M}}_s|^2 = \frac{e^4}{s^2}\,\mathrm{Tr}\left[\gamma^\nu{\not{q}}\gamma^\mu{\not{p}}_1\gamma_\mu{\not{q}}\gamma_\nu{\not{p}}_3\right]$$</p>

Deux contractions donnent chacune $-2$. Entre les deux, ${\not{q}}{\not{p}}\_1{\not{q}}=2(q\cdot p\_1){\not{q}}-q^2{\not{p}}\_1=s\\,({\not{q}}-{\not{p}}\_1)=s{\not{p}}\_2$, car $q^2=s$ et $q\cdot p\_1=s/2$. Il reste

<p>$$\sum|{\mathcal{M}}_s|^2 = \frac{4e^4}s\,\mathrm{Tr}[{\not{p}}_2{\not{p}}_3] = \frac{16e^4}s\,p_2\cdot p_3 = -\frac{8e^4u}s$$</p>

On divise par 4 pour la moyenne. L'autre diagramme s'obtient en échangeant les deux photons, c'est-à-dire $s$ et $u$. Quant au terme croisé entre les deux, il est proportionnel à $m$&nbsp;: sans masse, les deux diagrammes conduisent à des hélicités différentes, qui n'interfèrent pas.

</details>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi s est positif et t négatif</summary>

Dans le référentiel où les deux particules arrivent dos à dos avec la même impulsion $p$&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:380px"><img src="/compton3.png" alt="Cinématique d&#x27;une collision dans le référentiel du centre de masse"></div>
</div>

$p\_1+p\_2$ n'a pas de partie spatiale. Son carré $s$ est celui de l'énergie totale. $p\_1-p\_3$ n'a pas de partie temporelle (diffusion élastique)&nbsp;: $t=-2p^2(1-\cos\theta)\le0$. Et de même, sans masses, $u=-2p^2(1+\cos\theta)$.

Les trois ne sont pas indépendants&nbsp;: $s+t+u=\sum m\_i^2$. Il ne reste que deux nombres, l'énergie et l'angle.

</details>

## Le croisement

### Tourner la page

Voici la plus belle surprise de cette partie. À la [partie&nbsp;15](../tqc14/), nous avons calculé la probabilité pour qu'un électron et un positron s'annihilent en une paire de muons&nbsp;: $e^4(1+\cos^2\theta)$. Écrivons-la avec $s$, $t$ et $u$. Sans masses, $t=-\frac s2(1-\cos\theta)$ et $u=-\frac s2(1+\cos\theta)$, donc

<p>$$e^4(1+\cos^2\theta) = 2e^4\;\frac{t^2+u^2}{s^2}$$</p>

Maintenant, tournez le dessin d'un quart de tour.

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/diagcroisement.png" alt="Le diagramme d&#x27;annihilation, tourné, devient celui de la diffusion d&#x27;un électron sur un muon"></div>
<p class="schema-cap">Le positron qui entrait devient un électron qui sort. L'antimuon qui sortait devient un muon qui entre. La ligne intérieure n'a pas bougé.</p>
</div>

C'est un autre phénomène&nbsp;: un électron qui rebondit sur un muon. Mais une antiparticule est une particule parcourue à l'envers. Le diagramme est le même, donc **la fonction est la même**. Seuls les rôles changent&nbsp;: ce qui était l'énergie, $s$, devient le transfert, $t$.

<div class="bloc bloc-theo">
<div class="bloc-titre">symétrie de croisement</div>

Faire passer une particule d'un côté à l'autre d'une réaction, en la changeant en son antiparticule et en changeant le signe de son quadrivecteur, ne change pas la fonction $|{\mathcal{M}}|^2$ (au signe près, si l'on déplace un nombre impair de fermions).

</div>

Échangeons donc $s$ et $t$ dans la formule&nbsp;:

<p>$$2e^4\;\frac{s^2+u^2}{t^2} = 2e^4\;\frac{1+\cos^4(\theta/2)}{\sin^4(\theta/2)}$$</p>

Regardez le dénominateur. **C'est le $\sin^4(\theta/2)$ de Rutherford.** L'annihilation de la matière et de l'antimatière dans un anneau de vingt-sept kilomètres, en 1989, et le rebond d'une particule alpha sur une feuille d'or en 1909, sont deux regards sur la même formule. Nous avions déjà fait le calcul sans le savoir.

### La carte de tous les processus

On peut même dessiner cette unité. Il faut une carte où $s$, $t$ et $u$ jouent le même rôle, sachant que leur somme est fixée. Or un triangle équilatéral fait exactement cela&nbsp;: la somme des distances d'un point à ses trois côtés est toujours la même (on compte négativement quand on passe de l'autre côté).

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/planmandelstam.png" alt="Le plan de Mandelstam : un triangle et trois régions physiques dans les coins"></div>
<p class="schema-cap">Les trois régions bleues sont trois phénomènes différents. Entre elles, un pays qu'aucune expérience ne visite, mais où la formule existe quand même.</p>
</div>

<div class="dyn-fig">
<div class="fig-titre">Une formule, trois phénomènes</div>
<div class="tq-mandelstam filet"></div>
<p class="dyn-cap">Déplacez le point. La couleur est la valeur de l'unique fonction $2(t^2+u^2)/s^2$. À côté, le phénomène que cela représente. (Les masses sont négligées, si bien que le triangle se réduit à un point.)</p>
</div>

C'est l'un des grands enseignements de la théorie des champs. Les phénomènes sont des **régions**. La loi, elle, est la carte.

<div class="encadre">
<div class="encadre-titre">Ce qui se croise, et ce qui ne se croise pas</div>

L'amplitude se croise, mais pas la section efficace&nbsp;: celle-ci dépend aussi du flux de particules entrantes et du nombre de spins à moyenner, qu'il faut recalculer. Et une résonance peut disparaître&nbsp;: une particule de masse $M$ produit un pic quand $s=M^2$, mais jamais en $t$, qui est négatif.

</div>

## À retenir

1. Un projectile dévié mesure une fréquence du potentiel. Pour voir petit, il faut de grands angles et beaucoup d'énergie.
2. $|\boldsymbol{q}|=2|\boldsymbol{p}|\sin\frac\theta2$&nbsp;: le $\sin^4$ de Rutherford est un triangle, deux fois mis au carré.
3. Une charge étalée ne renvoie rien en arrière. Le noyau est donc minuscule.
4. À grande vitesse, un électron ne peut pas faire demi-tour&nbsp;: le spin l'interdit.
5. Sommer sur les spins referme les lignes en boucles, et les boucles sont des traces.
6. Compton&nbsp;: un billard de deux lignes prouve que la lumière a des grains.
7. Tourner un diagramme donne un autre phénomène, avec la même formule.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- On fait la moyenne sur les états entrants, la somme sur les états sortants. L'inverse change le résultat.
- La formule de Rutherford explose à $\theta\to0$&nbsp;: la force de Coulomb a une portée infinie, et tout le monde est un peu dévié. Dans la matière, les électrons des atomes y mettent fin.
- Remplacer $\sum\epsilon\_\mu\epsilon\_\nu^\*$ par $-g\_{\mu\nu}$ n'est permis qu'en additionnant **tous** les diagrammes d'un processus.
- L'absence d'interférence entre les deux diagrammes de Compton n'est vraie que sans masse.
- $u$ peut être légèrement positif quand les particules ont des masses différentes.

</div>

**Et maintenant&nbsp;?** Tous ces calculs utilisent les diagrammes les plus simples. Le suivant contient une boucle, et il est infini. Mais nous avons appris à la [partie&nbsp;12](../tqc11/) à ne plus avoir peur. La [partie&nbsp;17](../tqc16/) ose, et obtient en récompense le nombre le plus précis de toute la science.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc14/">‹ Partie 15</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc16/">Partie 17 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc15.js"></script>

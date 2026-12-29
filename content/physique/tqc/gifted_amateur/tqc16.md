+++
title = "TQC-17 : la renormalisation de QED"
date = 2026-08-02T10:00:00+01:00
weight = 18
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc15/">‹ Partie 16</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc18/">Partie 18 ›</a>
</nav>

# Le vide laisse des traces

<p class="tqc-source">Partie 17 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Prenez la distance de New York à Los Angeles. Mesurez-la avec une erreur plus petite que l'épaisseur d'un cheveu. C'était, dans les années 1980, la comparaison de Feynman pour décrire l'accord entre la théorie et l'expérience sur **un** nombre&nbsp;: l'aimantation de l'électron. Depuis, on a gagné encore un facteur mille.

Dirac avait trouvé $g=2$, exactement. La nature répond

<p>$$g = 2{,}002\,319\,304\,361\dots$$</p>

D'où viennent ces décimales&nbsp;? Du vide. Il n'est pas vide&nbsp;: il grouille de paires et de photons fugitifs, que personne ne voit, mais qui poussent, tirent et masquent. Cette partie raconte comment on a appris à lire leurs traces.

Le chemin&nbsp;:

1. trois sortes d'infinis, et **trois seulement**&nbsp;;
2. le vide est un isolant&nbsp;: il **masque** la charge&nbsp;;
3. donc la charge **dépend de la distance**, et on le mesure&nbsp;;
4. l'électron est un gyroscope un peu en avance&nbsp;: $g-2$&nbsp;;
5. le calcul de **Schwinger**, qui finit par $\int\_0^1z\\,{\mathrm{d}} z$.

## La renormalisation de QED

### Combien d'infinis&nbsp;?

La méthode est celle de la [partie&nbsp;12](../tqc11/). Les paramètres écrits dans le lagrangien ne sont pas ceux que l'on mesure. On mesure la masse et la charge d'un électron déjà habillé par le vide. On réécrit donc tout en fonction de ces grandeurs mesurées, et les infinis disparaissent, à condition qu'il n'y en ait qu'un petit nombre de sortes.

Comptons-les. À grande impulsion $k$, chaque boucle apporte $k^4$, chaque électron intérieur $1/k$, chaque photon intérieur $1/k^2$. Un diagramme avec $N\_e$ pattes extérieures d'électron et $N\_\gamma$ de photon se comporte comme $k^D$, avec

<div class="bloc bloc-theo">
<div class="bloc-titre">Comptage pour l'électrodynamique</div>

<p>$$D = 4-\frac32N_e-N_\gamma$$</p>

</div>

Le nombre de vertex n'y figure pas&nbsp;! Quelle que soit la complication du diagramme, seules ses pattes comptent. Et il n'y a que trois cas dangereux&nbsp;:

<div class="tableau-large">

| pattes | nom | ce qu'on fixe en le mesurant |
|---|---|---|
| 2 électrons | l'électron habillé, $\tilde\Sigma$ | la masse de l'électron |
| 2 photons | le photon habillé, $\tilde\Pi^{\mu\nu}$ | rien&nbsp;: la masse du photon reste nulle toute seule |
| 2 électrons, 1 photon | le vertex habillé, $\tilde\Gamma^\mu$ | la charge de l'électron |

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/fctgreenetcontretermes.png" alt="Les trois fonctions divergentes de QED et leurs contretermes"></div>
</div>

**Deux mesures**, la masse et la charge, et tout le reste se calcule. C'est le marché le plus avantageux de l'histoire des sciences.

<details class="encadre calcul">
<summary class="encadre-titre">Le comptage, et les cas qui semblent dangereux</summary>

Soit $V$ le nombre de vertex, $P\_e$ et $P\_\gamma$ les lignes intérieures. Chaque vertex a deux bouts d'électron et un bout de photon&nbsp;:

<p>$$2V = 2P_e+N_e\qquad\qquad V = 2P_\gamma+N_\gamma$$</p>

Le nombre de boucles est $L=P\_e+P\_\gamma-V+1$. En remplaçant dans $D=4L-P\_e-2P\_\gamma$, les $V$ disparaissent.

La formule donne aussi $D\ge0$ pour un, trois et quatre photons sans électron. Un nombre impair de photons donne zéro&nbsp;: la boucle parcourue dans un sens et dans l'autre se compense (théorème de Furry). Quatre photons donnent un résultat fini&nbsp;: l'identité de Ward impose des facteurs d'impulsion supplémentaires, qui font converger l'intégrale. La lumière peut donc rebondir sur la lumière, très rarement. On l'a observé au LHC en 2017.

</details>

### Le vide est un isolant

Plongez une charge dans l'eau. Les molécules s'orientent, leur côté opposé tourné vers elle. Vue de loin, la charge semble plus petite&nbsp;: elle est **masquée**.

Le vide fait pareil. Un photon qui voyage peut se transformer, un instant, en une paire électron–positron.

<div class="schema">
<div class="tqc-fig" style="max-width:150px"><img src="/paireelpos.png" alt="Un photon se transforme en une paire électron-positron qui se recombine"></div>
</div>

Près d'une charge négative, le positron fugitif est attiré, l'électron repoussé. Le vide se remplit de petits dipôles orientés.

<div class="schema">
<div class="tqc-fig" style="max-width:280px"><img src="/chargeecrantee.png" alt="Une charge négative entourée de dipôles du vide orientés vers elle"></div>
<p class="schema-cap">Vue de loin, la charge est masquée. En s'approchant, on traverse le nuage et on la découvre plus grande.</p>
</div>

Pour en tirer un nombre, on additionne tous les colliers possibles&nbsp;: le photon nu, le photon avec une perle, avec deux perles…

<div class="schema">
<div class="tqc-fig" style="max-width:340px"><img src="/dysonphoton.png" alt="Somme géométrique des insertions dans une ligne de photon"></div>
<p class="schema-cap">Une série géométrique, comme à la <a href="../tqc11/">partie&nbsp;12</a>.</p>
</div>

L'identité de Ward impose la forme de la perle&nbsp;: $\tilde\Pi^{\mu\nu}=(q^2g^{\mu\nu}-q^\mu q^\nu)\\,\tilde\Pi(q^2)$. Une seule fonction inconnue, donc, et le facteur $q^2$ devant a une conséquence immense.

<div class="bloc bloc-theo">
<div class="bloc-titre">Photon habillé</div>

<p>$$\tilde D_{\mu\nu}(q) = \frac{-{\mathrm{i}} g_{\mu\nu}}{q^2\,[1-\tilde\Pi(q^2)]}$$</p>

Le pôle reste en $q^2=0$. **Quoi que fasse le vide, le photon reste sans masse.**

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi Ward impose cette forme</summary>

$\tilde\Pi^{\mu\nu}$ ne dépend que de $q$, donc il ne peut être fait que de $g^{\mu\nu}$ et de $q^\mu q^\nu$&nbsp;: $\tilde\Pi^{\mu\nu}=A\\,g^{\mu\nu}+B\\,q^\mu q^\nu$. L'identité de Ward exige $q\_\nu\tilde\Pi^{\mu\nu}=0$, soit $A+Bq^2=0$. Il ne reste qu'une fonction.

</details>

### Une charge qui dépend de la distance

Un photon est toujours échangé entre deux charges. Dans tout calcul apparaît donc la combinaison $e\_0^2\times\frac1{q^2\[1-\tilde\Pi\]}$. Rangeons la correction **dans la charge**&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Charge effective</div>

<p>$$e^2(q) = \frac{e^2}{1-[\tilde\Pi(q^2)-\tilde\Pi(0)]}$$</p>

où $e$ est la charge mesurée de loin ($q\to0$), celle des tables.

</div>

La soustraction de $\tilde\Pi(0)$ est la renormalisation. L'infini est le même dans les deux termes, il s'en va. Reste

<p>$$\tilde\Pi(q^2)-\tilde\Pi(0) = \frac{2\alpha}\pi\int_0^1\!{\mathrm{d}} x\;x(1-x)\,\ln\left(1-\frac{x(1-x)\,q^2}{m^2}\right)$$</p>

Dans une collision où l'on sonde de près, $q^2$ est négatif et grand&nbsp;: le logarithme est positif, et la charge effective **augmente**.

<div class="dyn-fig">
<div class="fig-titre">Traverser le nuage</div>
<div class="tq-ecran"></div>
<p class="dyn-cap">Approchez la sonde de la charge. Des paires naissent et meurent autour d'elle. À grande distance, on voit la charge habituelle. Plus près que la longueur de Compton de l'électron, on entre dans le nuage, et la charge grandit. L'effet est minuscule, mais la courbe ne s'arrête jamais.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">La boucle, en quelques étapes</summary>

<div class="schema">
<div class="tqc-fig" style="max-width:150px"><img src="/boucleauneboucle.png" alt="La boucle électron-positron avec les impulsions"></div>
</div>

Une boucle de fermions apporte un signe moins et une trace&nbsp;:

<p>$${\mathrm{i}}\tilde\Pi^{\mu\nu} = -(-{\mathrm{i}} e)^2\!\int\!\frac{{\mathrm{d}}^4p}{(2\pi)^4}\,\mathrm{Tr}\left[\gamma^\mu\frac{{\mathrm{i}}}{{\not{p}}-m}\gamma^\nu\frac{{\mathrm{i}}}{{\not{p}}+{\not{q}}-m}\right]$$</p>

On réunit les deux dénominateurs avec un paramètre $x$ (l'astuce de Feynman, [partie&nbsp;12](../tqc11/)), on décale $p$, et on trouve un logarithme de la coupure&nbsp;: $\ln\Lambda^2/(m^2-x(1-x)q^2)$. La soustraction en $q=0$ élimine $\Lambda$.

</details>

### L'atome d'hydrogène l'avait remarqué

Tout près du noyau, l'attraction est donc un peu plus forte que celle de Coulomb. Pour les grandes longueurs d'onde, la correction se résume à un effet de contact&nbsp;:

<p>$$V(\boldsymbol{r}) = -\frac\alpha r-\frac{4\alpha^2}{15m^2}\,\delta^{(3)}(\boldsymbol{r})$$</p>

Dans l'atome d'hydrogène, l'orbitale $2S$ passe par le noyau, l'orbitale $2P$ l'évite. D'après Dirac, elles ont exactement la même énergie. Le vide les sépare&nbsp;: l'orbitale $2S$ descend de 27&nbsp;MHz, un dix-millionième d'électronvolt.

<details class="encadre calcul">
<summary class="encadre-titre">Vingt-sept mégahertz</summary>

Au premier ordre, le décalage est la valeur moyenne de la correction&nbsp;: $\Delta E=-\frac{4\alpha^2}{15m^2}|\psi\_{2S}(0)|^2$. Avec $|\psi\_{2S}(0)|^2=\frac{(\alpha m)^3}{8\pi}$,

<p>$$\Delta E = -\frac{\alpha^5m}{30\pi} = -1{,}12\cdot10^{-7}\text{ eV}$$</p>

<p>$$\frac{\Delta E}h = -27\text{ MHz}$$</p>

</details>

En réalité, l'orbitale $2S$ est mesurée 1058&nbsp;MHz **au-dessus** de $2P$. Un autre effet, plus grand et de sens contraire, domine&nbsp;: l'électron, secoué par les fluctuations du champ électrique, est un peu flou, et sent moins bien le centre. On sait calculer les deux, et la somme tombe juste. Sans les 27&nbsp;MHz du vide, le compte n'y serait pas.

<div class="encadre anecdote">
<div class="encadre-titre">Un train pour Schenectady</div>

Juin 1947, Shelter Island, près de New York. Vingt-quatre physiciens dans une auberge. Willis Lamb annonce que, contrairement à Dirac, les deux niveaux de l'hydrogène ne coïncident pas&nbsp;: il l'a mesuré avec des techniques de radar mises au point pendant la guerre. La stupeur est générale. La conférence finie, Hans Bethe prend le train pour Schenectady. Dans le wagon, sur ses genoux, il ose soustraire deux infinis, celui de l'électron libre de celui de l'électron lié. Il reste un logarithme, et environ 1040 mégahertz. À l'arrivée, il se précipite à la bibliothèque pour vérifier un facteur. Il téléphone à Feynman. Toute la renormalisation moderne sort de ce trajet en train.

</div>

### La constante qui n'en est pas une

À très haute énergie, la masse de l'électron ne compte plus et le logarithme domine. La force électrique $\alpha=e^2/4\pi$ varie alors ainsi&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Fonction bêta de l'électrodynamique</div>

<p>$$\frac{{\mathrm{d}}\alpha}{{\mathrm{d}}\ln\mu} = \frac{2\alpha^2}{3\pi}$$</p>

ou encore

<p>$$\frac1{\alpha(\mu)} = \frac1{\alpha(\mu_0)}-\frac2{3\pi}\ln\frac\mu{\mu_0}$$</p>

</div>

L'inverse de $\alpha$ descend en ligne droite. Partons de $137{,}0$ à la masse de l'électron, et montons jusqu'à 91&nbsp;GeV, l'énergie du boson $Z$. On trouve $134{,}5$. On mesure $128{,}9$.

Échec&nbsp;? Non&nbsp;: indice. **Toutes** les particules chargées peuvent apparaître par paires dans le vide, pas seulement l'électron. Chacune se met à compter dès que l'énergie suffit à la créer, avec un poids égal au carré de sa charge, et les quarks comptent trois fois, une par couleur&nbsp;:

<p>$$\frac{{\mathrm{d}}\alpha}{{\mathrm{d}}\ln\mu} = \frac{2\alpha^2}{3\pi}\sum_{\text{espèces}}Q^2$$</p>

Avec les trois leptons chargés et les cinq quarks assez légers, on trouve $128{,}9$. **La pente de cette droite est un recensement.** Elle compte tout ce qui est chargé dans l'Univers, même ce que l'on n'a pas encore vu.

<div class="dyn-fig">
<div class="fig-titre">Recenser les habitants du vide</div>
<div class="tq-course"></div>
<p class="dyn-cap">L'inverse de $\alpha$ en fonction de l'énergie. Cochez les particules que vous autorisez dans le vide. Chacune plie la ligne à partir de sa masse. Le point rose est la mesure faite au CERN. (Pour les quarks légers, on a pris une masse effective, car ils sont enfermés dans les protons.)</p>
</div>

<div class="encadre">
<div class="encadre-titre">Et si cela continuait&nbsp;?</div>

La ligne finit par atteindre zéro&nbsp;: $\alpha$ infini. Avec l'électron seul, cela se produit vers $10^{280}$ MeV, une énergie sans signification physique. Landau y voyait la preuve que la théorie était incohérente. Aujourd'hui, on pense plutôt que l'électrodynamique cède la place, bien avant, à une théorie plus vaste. Pour l'interaction forte, la pente a le signe **opposé**&nbsp;: la charge diminue quand on s'approche. Ce sera l'affaire de la [partie&nbsp;20](../tqc17/).

</div>

## L'électron en avance

### Un gyroscope dans un champ

Comment mesurer $g$ avec douze chiffres&nbsp;? Pas en mesurant $g$. En mesurant directement **l'écart** à 2.

Placez un électron dans un champ magnétique. Il tourne en rond, avec la fréquence $\omega\_c=eB/m$. Son spin, lui, tourne aussi, comme une toupie, avec la fréquence $\frac g2\\,\omega\_c$. Si $g$ valait exactement 2, les deux tourneraient ensemble&nbsp;: un spin qui pointe vers l'avant pointerait toujours vers l'avant.

Mais $g$ est un peu plus grand. Le spin prend de l'avance, et cette avance s'accumule tour après tour. Appelons $a=(g-2)/2$ l'**anomalie**. Il faut $1/a\approx862$ tours pour que le spin gagne un tour complet. On compte les tours&nbsp;: c'est tout.

<div class="dyn-fig">
<div class="fig-titre">L'avance du spin</div>
<div class="tq-gyro"></div>
<p class="dyn-cap">En bleu, la vitesse. En vert, le spin. Avec $g=2$, ils restent alignés. Exagérez l'anomalie pour voir le spin prendre de l'avance. Avec la vraie valeur, l'écart est d'un demi-degré par tour.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Priscilla</div>

Pour mesurer $g$, Hans Dehmelt apprend dans les années 1970 à piéger un électron **seul**, dans le vide, pendant des mois. Un de ses pensionnaires, un positron, resta trois mois dans son piège. On finit par lui donner un nom, Priscilla. Dehmelt faisait remarquer que l'identité de cette particule-là ne faisait aucun doute, faute de toute autre à la ronde. Son élève Gerald Gabrielse a poursuivi le travail jusqu'à treize chiffres.

</div>

### Ce que le vertex a le droit d'être

D'où vient l'anomalie&nbsp;? Un électron qui rencontre un photon magnétique n'est pas nu. Il peut avoir émis un photon juste avant, qu'il réabsorbe juste après.

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/decgreenvert.png" alt="Le vertex habillé comme somme de diagrammes"></div>
<p class="schema-cap">Le vertex habillé&nbsp;: tout ce qui peut arriver pendant la rencontre.</p>
</div>

Le calcul complet est long. Mais la symétrie en fait les trois quarts. Entre deux électrons réels, et en respectant la relativité, le miroir et l'identité de Ward, le vertex ne peut avoir que **deux** formes&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Facteurs de forme</div>

<p>$$\tilde\Gamma^\mu = \gamma^\mu F_1(q^2)+\frac{{\mathrm{i}}\sigma^{\mu\nu}q_\nu}{2m}F_2(q^2)$$</p>

avec $\sigma^{\mu\nu}=\frac{\mathrm{i}}2(\gamma^\mu\gamma^\nu-\gamma^\nu\gamma^\mu)$.

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:200px"><img src="/vertelphot.png" alt="Le vertex habillé avec ses impulsions"></div>
</div>

$F\_1$ dit comment la charge est répartie. $F\_1(0)=1$ par définition&nbsp;: c'est ainsi qu'on a choisi de mesurer la charge. $F\_2$ est un aimant **supplémentaire**, qui n'existe pas dans le lagrangien. Rien ne le fixe&nbsp;: c'est une prédiction.

<div class="bloc bloc-prop">
<div class="bloc-titre">Moment magnétique et anomalie</div>

<p>$$g = 2\,[1+F_2(0)]\qquad\text{donc}\qquad a = F_2(0)$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi deux formes, et pourquoi g</summary>

**Deux.** Tournons le diagramme&nbsp;: un photon se change en une paire. Le photon a un moment cinétique 1 et change de signe dans un miroir. Une paire électron–positron, dont la parité est $(-1)^{L+1}$, ne peut l'imiter que de deux façons&nbsp;: spins parallèles avec $L=0$ ou avec $L=2$. Deux états, deux fonctions.

**La décomposition de Gordon.** De $\gamma^\mu\gamma^\nu=g^{\mu\nu}-{\mathrm{i}}\sigma^{\mu\nu}$ et de l'équation de Dirac de chaque côté, on tire

<p>$$\bar u(p')\gamma^\mu u(p) = \bar u(p')\left[\frac{(p+p')^\mu}{2m}+\frac{{\mathrm{i}}\sigma^{\mu\nu}q_\nu}{2m}\right]u(p)$$</p>

Le courant de l'électron est la somme de celui d'une charge qui se déplace et de celui d'un aimant. L'aimant du second terme est celui de Dirac, $g=2$. Celui de $F\_2$ a exactement la même forme et s'y ajoute&nbsp;: $2(F\_1(0)+F\_2(0))=2(1+F\_2(0))$.

</details>

### Le calcul de Schwinger

<div class="schema">
<div class="tqc-fig" style="max-width:300px"><img src="/diagschwinger.png" alt="Le diagramme de Schwinger : un photon virtuel enjambe le vertex"></div>
<p class="schema-cap">Un seul diagramme. Il enjambe la rencontre.</p>
</div>

Estimons d'abord. Deux vertex de plus, donc un facteur $e^2$, c'est-à-dire $\alpha$. Une boucle, donc un $1/\pi$ géométrique. On attend $\frac\alpha\pi$ fois un nombre raisonnable. Lequel&nbsp;?

Le photon voyageur emporte une part $z$ de l'affaire, et les deux morceaux d'électron se partagent le reste. (C'est le sens du paramètre de Feynman.) Tout le calcul, une fois les poussières balayées, se réduit à

<p>$$F_2(0) = \frac\alpha\pi\int_0^1\!z\,{\mathrm{d}} z$$</p>

L'intégrale la plus simple du monde. Elle vaut un demi.

<div class="bloc bloc-theo">
<div class="bloc-titre">Schwinger, 1948</div>

<p>$$a = \frac{g-2}2 = \frac\alpha{2\pi} = 0{,}001\,161\dots$$</p>

</div>

La mesure donne $0{,}001\\,159\\,65\dots$. **Un seul diagramme, et l'accord est de deux millièmes.** Pas de coupure, pas d'infini, pas de paramètre à ajuster.

<details class="encadre calcul">
<summary class="encadre-titre">Les étapes du calcul</summary>

**Le diagramme.** Trois propagateurs, deux vertex de plus&nbsp;:

<p>$$\int\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}\;\frac{\bar u(p')\,\gamma^\nu({\not{k}}'+m)\gamma^\mu({\not{k}}+m)\gamma_\nu\,u(p)}{(k-p)^2\,(k'^2-m^2)\,(k^2-m^2)}$$</p>

avec $k\'=k+q$.

**Réunir les dénominateurs.** Avec trois parts $x+y+z=1$, le dénominateur devient $(\ell^2-\Delta)^3$, où $\ell$ est l'impulsion décalée et $\Delta=(1-z)^2m^2-xy\\,q^2$.

**Trier le numérateur.** On contracte les $\gamma^\nu$, on utilise l'équation de Dirac et la décomposition de Gordon. La partie en $\gamma^\mu$ contient un $\ell^2$, qui la rend infinie&nbsp;: elle va dans $F\_1$, et la mesure de la charge l'absorbe. La partie en $\sigma^{\mu\nu}q\_\nu$ n'en contient pas&nbsp;: son coefficient est $2m^2z(1-z)$. **$F\_2$ est fini d'emblée**, comme il se doit puisqu'aucun paramètre du lagrangien ne pourrait l'absorber.

**Intégrer.** $\int\frac{{\mathrm{d}}^4\ell}{(2\pi)^4}\frac1{(\ell^2-\Delta)^3}=\frac{-{\mathrm{i}}}{32\pi^2\Delta}$. En $q=0$, la masse se simplifie&nbsp;:

<p>$$F_2(0) = \frac\alpha{2\pi}\int\!{\mathrm{d}} x\,{\mathrm{d}} y\,{\mathrm{d}} z\;\delta(x+y+z-1)\,\frac{2z(1-z)}{(1-z)^2}$$</p>

<p>$$= \frac\alpha\pi\int_0^1\!{\mathrm{d}} z\,(1-z)\,\frac z{1-z}$$</p>

Le facteur $(1-z)$ vient de l'intégrale sur $x$ et $y$. Il se simplifie avec le dénominateur.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">Une épitaphe</div>

Julian Schwinger annonce son résultat fin 1947, sans donner de détails. Il n'a pas trente ans, il travaille la nuit et calcule comme personne. En janvier 1948, devant la Société américaine de physique, l'affluence est telle qu'il doit répéter son exposé, deux fois. Il est enterré près de Boston. Au-dessus de son nom, sur la pierre, on a gravé $\frac\alpha{2\pi}$.

</div>

### Le verdict

On a continué. À l'ordre suivant, sept diagrammes. Puis 72, 891, et enfin 12&nbsp;672, que Toichiro Kinoshita et ses collègues ont mis des décennies à dompter.

<div class="tableau-large">

| grandeur | sans les traces du vide | avec | mesure |
|---|---|---|---|
| anomalie $a$ de l'électron | $0$ | $0{,}001\\,159\\,652\\,18$ | $0{,}001\\,159\\,652\\,18$ |
| écart $2S$–$2P$ de l'hydrogène | $0$ | $1058$ MHz | $1058$ MHz |
| $1/\alpha$ à 91 GeV | $137{,}0$ | $128{,}9$ | $128{,}9$ |

</div>

Remarquez la colonne du milieu à gauche. Sans le vide, la théorie ne donne pas des valeurs floues. Elle donne zéro, zéro, et une constante. Trois affirmations nettes, trois fois fausses. C'est ce qui rend le verdict si éclatant.

<div class="encadre">
<div class="encadre-titre">Et le muon&nbsp;?</div>

Le muon est un électron deux cents fois plus lourd. Son anomalie est quarante mille fois plus sensible aux particules lourdes et inconnues qui se cacheraient dans le vide. Pendant vingt ans, un petit désaccord avec la théorie a fait rêver. Puis de nouveaux calculs de la contribution des quarks ont rapproché la théorie de la mesure. Le muon garde encore ses secrets, s'il en a.

</div>

## À retenir

1. En électrodynamique, trois quantités seulement sont infinies, et deux mesures suffisent&nbsp;: la masse et la charge.
2. Le vide est un isolant. Il masque la charge.
3. Quoi qu'il arrive, le photon reste sans masse.
4. $1/\alpha$ descend en ligne droite avec le logarithme de l'énergie. La pente recense les particules chargées.
5. $g-2$ se mesure en comptant l'avance du spin sur la vitesse.
6. $a=\frac\alpha\pi\int\_0^1z\\,{\mathrm{d}} z=\frac\alpha{2\pi}$&nbsp;: un diagramme, trois chiffres justes.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- La charge effective ne varie pas avec le temps, mais avec la distance à laquelle on sonde.
- $F\_1(0)=1$ n'est pas un résultat, c'est la définition de la charge. La prédiction est dans $F\_2(0)$.
- La part du vide dans le décalage de Lamb est de $-27$&nbsp;MHz. Le reste, bien plus grand, vient de l'agitation de l'électron.
- Dans le recensement, chaque particule compte à partir d'une énergie de l'ordre de sa masse. En dessous, le vide n'arrive pas à la montrer.
- La décomposition de Gordon ne vaut qu'entre deux électrons réels.

</div>

**Et maintenant&nbsp;?** Tout cela se passait dans le vide, avec un électron et un photon. Que devient l'électron au milieu de cent milliards de milliards d'autres&nbsp;? La [partie&nbsp;18](../tqc18/) ouvre un morceau de cuivre, et y retrouve tout&nbsp;: le vide qui n'est pas vide, les paires qui masquent, les particules habillées. Mais cette fois, le vide, on peut le tenir dans la main.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc15/">‹ Partie 16</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc18/">Partie 18 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc16.js"></script>

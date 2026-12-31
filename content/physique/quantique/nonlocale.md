+++
title = "Limites de la non-localité"
date = 2021-03-06T14:20:50+01:00
weight = 5
csscommun = ["maths.css", "dyn.css", "tqc.css", "quantique.css"]
+++

# Pourquoi la quantique n'est-elle pas moins locale&nbsp;?

Mesurez une moitié d'une paire intriquée, et l'autre moitié, à l'autre bout du monde, donne un résultat qui s'accorde avec le vôtre. Aucun plan préparé à l'avance n'explique cet accord&nbsp;: c'est le [théorème de Bell](../epr/#le-test-de-bell), et c'est l'une des plus grandes bizarreries quantiques.

Mais voici plus curieux encore. **La bizarrerie aurait pu être plus forte.** On sait imaginer des mondes aux corrélations plus extrêmes que les nôtres, qui respectent pourtant la relativité. La nature s'arrête avant, à une valeur précise. Pourquoi là&nbsp;?

<div class="encadre intuition">
<div class="encadre-titre">Le chemin de la page</div>

Un seul nombre, $S$, mesure la force des corrélations. Le monde classique plafonne à **2**. Le monde quantique monte jusqu'à **2,83**. La logique et la relativité autoriseraient **4**. On va comprendre chacun des trois plafonds, puis chercher ce qui fixe celui du milieu.

</div>

## Inégalité CHSH

Une source émet des paires de particules. L'une va chez Alice, l'autre chez Bob. Chacun choisit au hasard entre deux réglages de son appareil, $a$ ou $a'$ pour Alice, $b$ ou $b'$ pour Bob, et obtient un résultat qui vaut $+1$ ou $-1$.

On répète l'expérience, puis on compare les carnets. Pour chaque couple de réglages, la **corrélation** $E$ est la moyenne du produit des deux résultats&nbsp;: $+1$ s'ils sont toujours égaux, $-1$ s'ils sont toujours opposés, $0$ s'ils n'ont rien à voir.

<div class="bloc bloc-def">
<div class="bloc-titre">Paramètre CHSH</div>

$$S=E(a, b)+E(a, b')+E(a', b)-E(a', b')$$

Trois corrélations que l'on ajoute, une que l'on retranche. Les initiales sont celles de Clauser, Horne, Shimony et Holt (1969).

</div>

Faites l'expérience avec trois sources différentes&nbsp;: des disques peints en deux couleurs, de vraies particules intriquées, et une boîte imaginaire que l'on expliquera plus loin.

<div class="dyn-fig">
<div class="fig-titre">Trois sources, trois plafonds</div>
<div class="nl-chsh"></div>
<p class="dyn-cap">Alice choisit entre 0° et 90°, Bob entre 45° et −45°. Le tableau donne les quatre corrélations mesurées. Avec peu de paires, |<i>S</i>| fluctue et peut dépasser 2 par chance&nbsp;: c'est la moyenne sur beaucoup de paires qui compte.</p>
</div>

### Le plafond classique

Supposons que chaque particule emporte avec elle les réponses qu'elle donnera, quel que soit le réglage. Chez Alice, $a$ et $a'$ valent alors $\pm1$ avant toute mesure, et ne dépendent pas de ce que Bob choisit. De même chez Bob. Calculons, pour **une** paire&nbsp;:

$$C=a\\,b+a\\,b'+a'\\,b-a'\\,b'=a\\,(b+b')+a'\\,(b-b')$$

Regardez les deux parenthèses. Si $b=b'$, la seconde est nulle et la première vaut $\pm2$. Si $b\neq b'$, c'est l'inverse. **L'une des deux est toujours éteinte.** Donc $C$ vaut $+2$ ou $-2$, jamais davantage, et sa moyenne $S$ non plus.

<div class="bloc bloc-theo">
<div class="bloc-titre">Inégalité CHSH</div>

Si les résultats sont fixés à l'avance par un plan local,

$$|S|\leq 2$$

</div>

### Ce que prévoit la quantique

Prenons l'état singulet, $\frac{1}{\sqrt{2}}\bigl(\lvert01\rangle-\lvert10\rangle\bigr)$. Si les deux appareils font entre eux un angle $\theta$, la corrélation vaut $E(\theta)=-\cos\theta$&nbsp;: opposés à coup sûr quand ils sont alignés, sans lien à angle droit.

Avec $a=0°$, $a'=90°$, $b=45°$ et $b'=-45°$, trois couples sont à $45°$ et le quatrième, $(a',b')$, à $135°$. Son cosinus est négatif, mais il est retranché&nbsp;: les quatre contributions s'ajoutent.

$$|S|=4\times\frac{\sqrt2}{2}=2\sqrt{2}\approx 2{,}83>2$$

**La mécanique quantique viole l'inégalité CHSH**, et les expériences le confirment, depuis celles d'Alain Aspect au début des années 1980.

### D'où vient l'écart&nbsp;? Une droite contre un cosinus

Pour voir ce que la quantique a de plus, construisons le meilleur concurrent classique. Les deux particules sont des disques, peints en rouge d'un côté d'un diamètre, en vert de l'autre, et orientés à l'opposé l'un de l'autre. On les regarde à travers un petit trou, que l'on place où l'on veut&nbsp;: c'est le réglage.

<div class="dyn-fig">
<div class="fig-titre">Des disques bicolores en guise de particules</div>
<div class="nl-disque"></div>
<p class="dyn-cap">À droite, chaque point du cercle est une orientation possible du disque d'Alice&nbsp;; la flèche marque celle de la paire en cours. En violet, les orientations où Alice et Bob voient la même couleur. Cet arc grandit régulièrement avec l'angle entre les deux trous.</p>
</div>

L'arc violet est **proportionnel** à l'angle. La corrélation du modèle est donc une ligne droite, qui part de $-1$ à $0°$ et arrive à $+1$ à $180°$. Le cosinus quantique passe par les mêmes points à $0°$, $90°$ et $180°$. Mais il **décolle lentement**&nbsp;: pour de petits angles, les particules restent plus fidèlement opposées que les disques.

C'est tout ce qu'il faut pour gagner. Choisissons des réglages régulièrement espacés, $a=0$, $b=\theta$, $a'=2\theta$, $b'=3\theta$. Trois couples sont à l'angle $\theta$, le dernier à $3\theta$, et $|S|=|3E(\theta)-E(3\theta)|$.

<div class="dyn-fig">
<div class="fig-titre">Quand le cosinus dépasse la droite</div>
<div class="nl-corr"></div>
<p class="dyn-cap">Glissez dans l'un des graphes. À gauche, les deux corrélations. À droite, |<i>S</i>|&nbsp;: les disques longent le plafond classique sans jamais le franchir, les particules passent au-dessus, avec un maximum à 45° et à 135°.</p>
</div>

## Borne de Tsirelson

La quantique dépasse 2. Pourquoi s'arrête-t-elle à $2\sqrt2$&nbsp;? Reprenons le calcul classique, et voyons ce qui change.

### Les diagonales d'un losange

Pour des spins, un réglage est une direction, donc un vecteur de longueur 1. Pour l'état singulet, $E(a,b)=-\vec a\cdot\vec b$, et le même regroupement qu'avant donne

$$|S|=\bigl|\vec a\cdot(\vec b+\vec b')+\vec a'\cdot(\vec b-\vec b')\bigr|$$

Alice fait au mieux en pointant $\vec a$ le long de la somme, et $\vec a'$ le long de la différence. Il reste $|S|=\lVert\vec b+\vec b'\rVert+\lVert\vec b-\vec b'\rVert$. Ce sont les **deux diagonales du losange** construit sur $\vec b$ et $\vec b'$.

<div class="dyn-fig">
<div class="fig-titre">Partager entre deux diagonales</div>
<div class="nl-losange"></div>
<p class="dyn-cap">À 0° et à 180°, une diagonale vaut 2 et l'autre 0&nbsp;: c'est la situation classique, où l'une des parenthèses est toujours éteinte. Entre les deux, aucune n'est nulle, et leur somme dépasse 2.</p>
</div>

Voilà tout le mystère en une image. Classiquement, $b$ et $b'$ sont des **nombres**&nbsp;: il faut choisir quelle parenthèse allumer. En quantique, ce sont des **directions**&nbsp;: on peut allumer les deux à moitié. Mais pas les deux à fond. Les diagonales d'un losange de côté 1 obéissent à Pythagore, $p^2+q^2=4$, et la plus grande somme $p+q$ est atteinte quand elles sont égales&nbsp;: $p=q=\sqrt2$, donc $p+q=2\sqrt2$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Borne de Tsirelson</div>

Quels que soient l'état et les mesures, la mécanique quantique impose

$$|S|\leq2\sqrt{2}$$

Le résultat est de Boris Tsirelson (1980).

</div>

L'argument des diagonales ne vaut que pour le singulet. Le cas général se démontre avec des opérateurs.

<details class="encadre calcul">
<summary class="encadre-titre">La démonstration générale, avec les commutateurs</summary>

Notons $A,A'$ les observables d'Alice et $B,B'$ celles de Bob. Leurs résultats valent $\pm1$, donc leurs carrés valent l'identité. Alors $S$ est la valeur moyenne, dans l'état de la paire, de l'opérateur

$$\mathcal{B}=A\otimes(B+B')+A'\otimes(B-B')$$

En développant le carré, et en tenant compte de $A^2=A'^2=B^2=B'^2=\mathbb I$, il reste

$$\mathcal{B}^2=4\\,\mathbb I+[A,A']\otimes[B',B]$$

**Si les observables de l'un des deux commutent**, le second terme disparaît&nbsp;: $\mathcal B^2=4$ et $|S|\le2$. On retrouve la limite classique. Pour la dépasser, il faut des mesures incompatibles **des deux côtés**.

**Dans tous les cas**, la norme d'un commutateur est bornée&nbsp;: $\lVert[A,A']\rVert=\lVert AA'-A'A\rVert\le2$, et de même pour Bob. Donc $\mathcal B^2\le4+2\times2=8$, d'où $|S|\le\sqrt8=2\sqrt2$.

**La borne est atteinte** avec des qubits et des réglages à angle droit. On a $A=\vec a\cdot\vec\sigma$, $A'=\vec a'\cdot\vec\sigma$, et $[A,A']=2\mathrm i\\,(\vec a\wedge\vec a')\cdot\vec\sigma$, dont les valeurs propres sont $\pm2\mathrm i\sin\theta$. À angle droit, ce sont $\pm2\mathrm i$. Le produit tensoriel des deux commutateurs a pour valeurs propres les produits&nbsp;: $(2\mathrm i)(2\mathrm i)=-4$, $(2\mathrm i)(-2\mathrm i)=+4$, $(-2\mathrm i)(2\mathrm i)=+4$ et $(-2\mathrm i)(-2\mathrm i)=-4$. La plus grande est $4$, et la plus grande valeur propre de $\mathcal B^2$ est bien $8$.

</details>

Pour obtenir plus, il faudrait un vecteur capable de s'aligner sur deux directions perpendiculaires à la fois. La géométrie des états quantiques ne le permet pas.

Mais rien n'oblige un monde imaginaire à avoir cette géométrie. Que se passe-t-il si l'on s'en affranchit&nbsp;?

## Boîtes PR : corrélation maximale

Oublions les vecteurs et ne gardons que la logique. Chaque corrélation est comprise entre $-1$ et $1$, donc $S$ ne peut pas dépasser **4**. Peut-on y arriver **sans tricher**, c'est-à-dire sans qu'Alice et Bob puissent s'envoyer un message&nbsp;?

Sandu Popescu et Daniel Rohrlich ont imaginé en 1994 l'objet qui le fait.

<div class="bloc bloc-def">
<div class="bloc-titre">Boîte PR</div>

Alice entre un bit $x$ et reçoit un bit $a$. Bob entre un bit $y$ et reçoit un bit $b$. Pris seul, chaque bit reçu est tiré à pile ou face. Mais ensemble, ils vérifient toujours

$$a \oplus b=x \cdot y$$

où $\oplus$ est l'addition modulo 2. En clair&nbsp;: les sorties sont **égales**, sauf si les deux entrées valent 1, auquel cas elles sont **différentes**.

</div>

<div class="dyn-fig">
<div class="fig-titre">Une boîte qui n'existe pas</div>
<div class="nl-pr"></div>
<p class="dyn-cap">Essayez les quatre couples d'entrées, puis lancez mille essais et comparez les deux pourcentages&nbsp;: ce que voit Alice ne dépend pas de ce que fait Bob.</p>
</div>

**Elle est parfaite.** Des sorties toujours égales donnent $E=+1$, des sorties toujours différentes $E=-1$. Avec $x$ et $y$ pour réglages,

$$S=E(0,0)+E(0,1)+E(1,0)-E(1,1)=1+1+1-(-1)=4$$

**Et elle ne transmet rien.** Que Bob entre 0 ou 1, Alice reçoit un 0 ou un 1 avec une chance sur deux. Sa part de l'expérience, prise seule (sa loi *marginale*), est un pur hasard. Elle ne peut rien en déduire sur le choix de Bob. La relativité n'a rien à redire.

On peut maintenant dessiner la carte complète. En abscisse, $S$. En ordonnée, $S'$, une variante où les signes sont répartis autrement&nbsp;: $S'=E(a,b)+E(a,b')-E(a',b)+E(a',b')$.

<div class="svg-container">
<svg viewBox="0 0 640 430" role="img" aria-label="Dans le plan des deux paramètres S et S', les corrélations classiques remplissent un carré, les corrélations quantiques un disque qui passe par les coins du carré, et les corrélations permises par la relativité un grand losange qui contient le disque." style="width:100%;max-width:600px;height:auto;font-family:'Work Sans',sans-serif;">
<path d="M225 25L415 215L225 405L35 215Z" fill="#FDF1F0" stroke="#B3261E" stroke-width="2"/>
<circle cx="225" cy="215" r="134.35" fill="#EFE9F7" stroke="#6B4FA0" stroke-width="2"/>
<rect x="130" y="120" width="190" height="190" fill="#DDEEEC" stroke="#006C65" stroke-width="2"/>
<path d="M18 215H436M225 418V10" stroke="#64748B" stroke-width="1.1"/>
<text x="446" y="220" font-size="17" font-style="italic" fill="#334155">S</text><text x="234" y="16" font-size="17" font-style="italic" fill="#334155">S′</text>
<g font-size="13" fill="#334155"><text x="310" y="233" text-anchor="middle">2</text><text x="364" y="207" text-anchor="start">2√2</text><text x="424" y="207" text-anchor="middle">4</text></g>
<circle cx="415" cy="215" r="6" fill="#B3261E" stroke="#fff" stroke-width="1.5"/><circle cx="359.35" cy="215" r="6" fill="#6B4FA0" stroke="#fff" stroke-width="1.5"/><circle cx="320" cy="215" r="6" fill="#006C65" stroke="#fff" stroke-width="1.5"/>
<g font-size="14"><rect x="462" y="96" width="16" height="16" fill="#DDEEEC" stroke="#006C65" stroke-width="1.6"/><text x="487" y="109" fill="#006C65" font-weight="600">plan local</text>
<rect x="462" y="126" width="16" height="16" fill="#EFE9F7" stroke="#6B4FA0" stroke-width="1.6"/><text x="487" y="139" fill="#6B4FA0" font-weight="600">quantique</text>
<rect x="462" y="156" width="16" height="16" fill="#FDF1F0" stroke="#B3261E" stroke-width="1.6"/><text x="487" y="169" fill="#B3261E" font-weight="600">sans message</text></g>
<path d="M419 221L462 262" stroke="#B3261E" stroke-width="1.2"/><text x="466" y="270" font-size="13" fill="#B3261E">boîte PR</text>
</svg>
</div>
<p class="legende">La carte des mondes possibles. Le carré&nbsp;: ce que permet un plan fixé à l'avance. Le disque&nbsp;: ce que permet la mécanique quantique. Le losange&nbsp;: ce que permet la seule interdiction de communiquer. C'est une coupe à deux dimensions&nbsp;; l'espace complet des corrélations en a huit.</p>

Le disque quantique touche les coins du carré, déborde sur ses côtés, et laisse vides les pointes du losange. **Pourquoi la nature n'occupe-t-elle pas ces pointes&nbsp;?** Quitte à être non locale, pourquoi ne pas l'être complètement&nbsp;?

Une réponse convaincante vient du monde de l'information.

## Transfert d'information

Commençons par un jeu. Alice a deux bits, $x\_0$ et $x\_1$. Elle ne peut envoyer à Bob qu'**un seul bit**. Bob, lui, veut connaître l'un des deux, mais Alice ignore lequel. Peut-elle ranger deux bits dans un&nbsp;?

Ils partagent une boîte à deux entrées et deux sorties&nbsp;: des disques, une paire intriquée, ou une boîte PR. Voici leur stratégie.

<ol>
<li>Alice entre $X=x_0\oplus x_1$ dans sa moitié de boîte et reçoit $a$.</li>
<li>Elle envoie à Bob le bit $m=x_0\oplus a$.</li>
<li>Bob veut $x_k$. Il entre $Y=k$ dans sa moitié et reçoit $b$.</li>
<li>Il annonce $g=m\oplus b$.</li>
</ol>

<div class="dyn-fig">
<div class="fig-titre">Deux bits rangés dans un seul</div>
<div class="nl-devine"></div>
<p class="dyn-cap">Le bit que veut Bob est colorié chez Alice. Sans rien de quantique, tout le message porte sur le premier bit&nbsp;: Bob a 100&nbsp;% de réussite sur l'un, et 50&nbsp;% sur l'autre. L'intrication répartit la réussite sur les deux.</p>
</div>

Quand Bob a-t-il raison&nbsp;? Il annonce $g=x\_0\oplus a\oplus b$. S'il veut $x\_0$, il faut $a\oplus b=0$. S'il veut $x\_1$, il faut $a\oplus b=x\_0\oplus x\_1$. Les deux cas tiennent dans une seule formule&nbsp;:

$$a\oplus b = X\cdot Y$$

C'est **exactement la règle de la boîte PR**. Plus la boîte s'en approche, donc plus $S$ est grand, plus Bob gagne.

<div class="bloc bloc-theo">
<div class="bloc-titre">Réussite de Bob</div>

$$P=\frac{1}{2}\left(1+\frac{S}{4}\right)$$

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul</summary>

La corrélation est $E(X,Y)=P(a\oplus b=0)-P(a\oplus b=1)$, et ces deux probabilités ont pour somme 1. Donc

$$P(a\oplus b=0)=\frac{1+E}{2}\qquad P(a\oplus b=1)=\frac{1-E}{2}$$

Bob gagne si $a\oplus b=0$ pour les couples $(0,0)$, $(0,1)$ et $(1,0)$, et si $a\oplus b=1$ pour $(1,1)$. Les quatre couples sont équiprobables&nbsp;:

$$
\begin{aligned}
P&=\frac{1}{4}\left[\frac{1+E\_{00}}{2}+\frac{1+E\_{01}}{2}+\frac{1+E\_{10}}{2}+\frac{1-E\_{11}}{2}\right]\\\\
&=\frac{1}{8}\bigl[4+(E\_{00}+E\_{01}+E\_{10}-E\_{11})\bigr]=\frac12\left(1+\frac S4\right)
\end{aligned}
$$

</details>

<ul>
<li><b>Classique</b> ($S=2$)&nbsp;: $P=75\,\%$.</li>
<li><b>Quantique</b> ($S=2\sqrt2$)&nbsp;: $P\approx85\,\%$. C'est $\cos^2\frac\pi8$, le nombre déjà rencontré en rangeant deux bits <a href="../fondations/#le-qubit">dans un seul qubit</a>.</li>
<li><b>Boîte PR</b> ($S=4$)&nbsp;: $P=100\,\%$. Un seul bit reçu, et Bob peut lire <b>n'importe lequel</b> des deux, à coup sûr.</li>
</ul>

Le dernier cas dérange. Alice a envoyé un bit, et ce bit en contient deux. Faisons de cette gêne un principe.

## Le principe de causalité informationnelle

<div class="bloc bloc-def">
<div class="bloc-titre">Causalité informationnelle</div>

Si Alice envoie $m$ bits à Bob, l'information que Bob peut obtenir sur les données d'Alice ne dépasse pas $m$ bits, quelles que soient les ressources qu'ils partagent.

</div>

Pour $m=0$, c'est la simple interdiction de communiquer sans message. Le principe la prolonge&nbsp;: **un bit ne vaut jamais plus qu'un bit**.

### Compter l'information

Pour un bit deviné avec la probabilité $P$, l'information gagnée est $I=1-H(P)$, où $H(P)=-P\log\_2P-(1-P)\log\_2(1-P)$ est l'entropie binaire. Deviner au hasard ($P=\frac12$) ne rapporte rien, être sûr ($P=1$) rapporte un bit entier. Avec deux bits à deviner, le principe demande $I(x\_0)+I(x\_1)\le1$.

<div class="tableau-large">

| Ressource | Réussite $P$ | Information sur chaque bit | Total |
| :--- | :---: | :---: | :---: |
| Classique (en moyenne) | $75\\,\\%$ | $0{,}19$ | $0{,}38$ |
| Quantique | $85\\,\\%$ | $0{,}40$ | $0{,}80$ |
| Boîte PR | $100\\,\\%$ | $1$ | $\mathbf{2}$ |

</div>

La boîte PR viole le principe. Mais avec deux bits, bien des corrélations plus fortes que les quantiques le respectent encore. Pour trouver le point de rupture, il faut **amplifier**.

### La pyramide

Donnons quatre bits à Alice, toujours pour un seul bit envoyé. Elle joue la partie précédente sur $(x\_0,x\_1)$, ce qui produit un message $m\_0$, puis sur $(x\_2,x\_3)$, ce qui produit $m\_1$. Au lieu de les envoyer, elle joue une troisième partie **sur les messages** $(m\_0,m\_1)$.

<div class="svg-container">
<svg viewBox="0 0 640 300" role="img" aria-label="Une pyramide à deux étages : quatre bits entrent dans deux boîtes, dont les messages m0 et m1 entrent dans une troisième boîte, qui produit l'unique bit envoyé. Pour lire x2, Bob redescend le chemin." style="width:100%;max-width:560px;height:auto;font-family:'Work Sans',sans-serif;">
<defs><marker id="py-f" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0L9,4.5L0,9Z" fill="#94A3B8"/></marker><marker id="py-g" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0L9,4.5L0,9Z" fill="#0B4F7C"/></marker></defs>
<g stroke="#94A3B8" stroke-width="2" marker-end="url(#py-f)"><path d="M70 268L120 220"/><path d="M190 268L150 220"/><path d="M310 268L360 220"/><path d="M430 268L390 220"/><path d="M135 172L232 120"/><path d="M375 172L278 120"/><path d="M255 72V38"/></g>
<path d="M268 38V70M296 114L394 166M396 224L322 262" fill="none" stroke="#0B4F7C" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#py-g)"/>
<g fill="#F1ECF8" stroke="#6B4FA0" stroke-width="2"><rect x="80" y="172" width="110" height="46" rx="9"/><rect x="320" y="172" width="110" height="46" rx="9"/><rect x="200" y="72" width="110" height="46" rx="9"/></g>
<g font-size="15" fill="#6B4FA0" text-anchor="middle" font-weight="600"><text x="135" y="200">boîte 1</text><text x="375" y="200">boîte 2</text><text x="255" y="100">boîte 3</text></g>
<g font-size="17" text-anchor="middle" fill="#970E53" font-style="italic"><text x="66" y="290">x₀</text><text x="194" y="290">x₁</text><text x="306" y="290" font-weight="700">x₂</text><text x="434" y="290">x₃</text><text x="164" y="140">m₀</text><text x="356" y="124">m₁</text></g>
<text x="255" y="26" font-size="15" text-anchor="middle" fill="#334155" font-weight="600">le seul bit envoyé</text>
<g font-size="14" fill="#0B4F7C"><text x="462" y="96" font-weight="600">Bob veut x₂ :</text><text x="462" y="118">il décode m₁,</text><text x="462" y="138">puis x₂.</text></g>
</svg>
</div>
<p class="legende">Alice monte la pyramide, Bob la redescend en ne lisant qu'une boîte par étage.</p>

S'il veut $x\_2$, Bob décode d'abord $m\_1$, puis $x\_2$. Il réussit s'il ne se trompe à aucun étage, **ou s'il se trompe aux deux**, car deux erreurs se compensent. Sa réussite est donc $P\_2=P^2+(1-P)^2$. L'expression utile est l'avantage sur le hasard, $2P-1$&nbsp;: à chaque étage, il se multiplie.

$$2P\_n-1=(2P-1)^n=\left(\frac S4\right)^n$$

### Le point de rupture

Deux effets s'affrontent. À chaque étage, le nombre de bits d'Alice **double**. Et l'information que Bob peut avoir sur chacun est multipliée par $(S/4)^2$, car elle varie comme le **carré** de l'avantage. Bilan&nbsp;: à chaque étage, l'information totale est multipliée par

<p>$$2\times\left(\frac S4\right)^2$$</p>

Si ce facteur dépasse 1, l'information totale explose. S'il est inférieur à 1, elle s'éteint. Il vaut exactement 1 pour $S=2\sqrt2$.

<div class="dyn-fig">
<div class="fig-titre">Empiler jusqu'à la rupture</div>
<div class="nl-ci"></div>
<p class="dyn-cap">Chaque barre est l'information totale offerte à Bob par une pyramide de cette hauteur. Poussez <i>S</i> un tout petit peu au-dessus de 2,83&nbsp;: la catastrophe arrive tôt ou tard. À 2,83 pile, les barres ne bougent plus.</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">La borne de Tsirelson, retrouvée</div>

Si un bit ne vaut jamais plus qu'un bit, alors

$$S\leq2\sqrt{2}$$

</div>

Aucun vecteur, aucun espace de Hilbert dans ce raisonnement. Seulement une phrase sur l'information. C'est ce qu'ont montré Marcin Pawłowski et ses collègues en 2009.

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul complet</summary>

Pour $n$ étages, Alice a $2^n$ bits, et le principe demande $2^n\\,I(P\_n)\le1$. Près du hasard, posons $P=\frac12+\varepsilon$. Un développement de l'entropie donne

$$I=1-H\left(\tfrac12+\varepsilon\right)\approx\frac{2}{\ln2}\\,\varepsilon^2=\frac{1}{2\ln2}(2P-1)^2$$

Avec $2P\_n-1=(S/4)^n$, la condition devient

$$\frac{1}{2\ln2}\left[2\left(\frac S4\right)^2\right]^n\le1$$

Elle doit être vraie pour **tout** $n$. Le crochet ne peut donc pas dépasser 1, d'où $(S/4)^2\le\frac12$ et $S\le2\sqrt2$.

À la borne exacte, le crochet vaut 1 et l'information totale tend vers $\frac1{2\ln2}\approx0{,}72$ bit&nbsp;: elle ne sature donc pas la limite d'un bit avec ce protocole. C'est la **frontière entre s'éteindre et exploser** qui tombe juste.

</details>

Imaginez un monde où $S$ vaudrait 2,9. Alice y rangerait une bibliothèque dans une pyramide assez haute, et l'information accessible à Bob grâce à un seul bit dépasserait toute limite. Chaque réponse resterait presque un coup de hasard, mais il y en aurait tant à portée de main que le total n'aurait plus de sens. **Le mot «&nbsp;bit&nbsp;» ne voudrait plus rien dire.**

### Le principe suffit-il&nbsp;?

On a longtemps espéré que cette phrase, à elle seule, dessine tout le disque quantique et pas seulement son point le plus avancé. La réponse est récente, et c'est **non**. En octobre 2026, Marco Pompili et Mirjam Weilenmann ont exhibé des corrélations que la mécanique quantique interdit et que le principe autorise, dès le scénario à deux réglages de cette page.

Le principe est donc une vraie contrainte, qui explique la hauteur du plafond, mais pas une définition du monde quantique. Il manque encore quelque chose, et on ne sait pas quoi.

<div class="encadre anecdote">
<div class="encadre-titre">Et si l'on savait cloner&nbsp;?</div>

Le [théorème de non-clonage](../fondations/#non-clonage-quantique) joue dans la même équipe. Si Bob pouvait dupliquer son qubit avant de le mesurer, il essaierait tous les réglages sur ses copies, et leurs statistiques lui révéleraient celui d'Alice. Il n'aurait même plus besoin d'un message&nbsp;: la relativité elle-même tomberait.

</div>

## À retenir

1. Un plan fixé à l'avance ne dépasse pas $|S|=2$&nbsp;: des deux parenthèses, $b+b'$ et $b-b'$, l'une est toujours nulle.
2. La quantique atteint $2\sqrt2$, parce que ses réglages sont des **directions**. Les deux diagonales d'un losange peuvent être longues ensemble, mais pas toutes les deux au maximum.
3. L'interdiction de communiquer autoriserait $4$&nbsp;: la boîte PR le fait sans transmettre le moindre message.
4. Un monde au-delà de $2\sqrt2$ permettrait à un seul bit d'en porter une infinité. **La causalité informationnelle** l'interdit.
5. Ce principe explique le plafond, mais pas la forme entière du domaine quantique&nbsp;: on le sait depuis 2026.

<br>

> Pawłowski, M. *et al.* «&nbsp;Information causality as a physical principle&nbsp;», *Nature* 461, 1101 (2009). [🌐](https://arxiv.org/abs/0905.2292)<br>
Popescu, S. et Rohrlich, D. «&nbsp;Quantum nonlocality as an axiom&nbsp;», *Foundations of Physics* 24, 379 (1994).<br>
Pompili, M. et Weilenmann, M. «&nbsp;Information causality does not single out the set of quantum correlations&nbsp;» (2026). [🌐](https://arxiv.org/abs/2610.06604)

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/quantique/outils.js"></script>
<script src="/js/quantique/nonlocale.js"></script>

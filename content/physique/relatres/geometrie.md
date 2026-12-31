+++
title = "Géométrie de l'espace-temps"
date = 2026-12-31T00:00:00+01:00
weight = 1
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-som" href="../">Relativité restreinte</a>
<a class="tqc-suiv" href="../temps-propre/">Espace et temps propre ›</a>
</nav>

# La géométrie de l'espace-temps

La relativité restreinte a la réputation d'être une affaire de formules. On peut pourtant la **dessiner** en entier, avec une règle, des triangles semblables et une seule exigence&nbsp;: la lumière doit rester à 45°.

Cette page suit mes six vidéos, une section par vidéo. Chacune se regarde d'abord, puis se manipule. Elles s'appuient sur un petit livre génial, *Very Special Relativity. An Illustrated Guide*, de Sander Bais (Harvard University Press, 2007), qui tient ce pari d'un bout à l'autre.

<div class="tqc-carte">

1. [L'espace qui fabrique du temps](#l-espace-qui-fabrique-du-temps)
2. [Les vitesses ne s'additionnent plus](#les-vitesses-ne-s-additionnent-plus)
3. [Nous ne vieillirons pas ensemble](#nous-ne-vieillirons-pas-ensemble)
4. [Les transformations de Lorentz](#les-transformations-de-lorentz)
5. [Les rotations hyperboliques](#les-rotations-hyperboliques)
6. [De la quantité de mouvement à $E=mc^2$](#de-la-quantite-de-mouvement-a-e-mc2)

</div>

<h2 id="l-espace-qui-fabrique-du-temps" class="rel-num">L’espace qui fabrique du temps</h2>

{{< youtube-plus id="jSy3EsPW1IY" ratio="16x9" width="800" shadow="true" rounded="true" >}}

### Une pile de photos

Prenez une photo d'un paysage à chaque seconde, et empilez les tirages. Vous avez fabriqué un **espace-temps**. Une couche de la pile est une photo&nbsp;: tout ce qui s'y trouve a lieu *en même temps*. Monter dans la pile, c'est laisser passer le temps.

Dans cette pile, un arbre trace une ligne verticale, car il vieillit sur place. Une voiture trace une ligne penchée, d'autant plus penchée qu'elle est rapide.

<div class="dyn-fig">
<div class="fig-titre">Empiler des photos</div>
<div class="rg-film"></div>
<p class="dyn-cap">Changez de référentiel&nbsp;: dans la voiture, c'est l'arbre qui s'en va. Aucune des deux piles n'est plus vraie que l'autre.</p>
</div>

Passer d'une pile à l'autre est facile&nbsp;: il suffit de faire glisser les photos les unes sur les autres, sans en incliner aucune. C'est toute la relativité de Galilée. L'axe du temps se penche, les photos restent horizontales.

### Le grain de sable

La voiture passe devant l'arbre, et une ampoule s'allume à cet instant. Vue de l'arbre, la lumière part à la même vitesse vers la gauche et vers la droite. Vue de la voiture, si l'on se contente de faire glisser les photos, elle file à $c-v$ vers l'avant et à $c+v$ vers l'arrière.

Michelson et Morley ont cherché cette différence en 1887, avec la Terre dans le rôle de la voiture. Ils n'ont rien trouvé. **La lumière va à la même vitesse pour tout le monde.**

Alors comment la voiture peut-elle rester au milieu des deux éclairs, elle qui court après l'un et fuit l'autre&nbsp;? Regardez le dessin, et cherchez vous-même. On ne peut toucher ni aux lignes de la lumière, ni à celle de la voiture. Il ne reste qu'une chose à bouger&nbsp;: la photo.

<div class="dyn-fig">
<div class="fig-titre">Mettre la voiture au milieu</div>
<div class="rg-flash"></div>
<p class="dyn-cap">Choisissez une vitesse, puis inclinez la tranche jusqu'à rendre les deux longueurs égales. Comparez l'inclinaison obtenue avec la vitesse.</p>
</div>

La réponse est unique&nbsp;: il faut pencher la tranche autant que la ligne de la voiture est penchée, mais de l'autre côté de la lumière. L'axe du temps et l'axe de l'espace se referment sur la diagonale comme une paire de ciseaux.

<div class="bloc bloc-prop">
<div class="bloc-titre">Simultanéité</div>

«&nbsp;En même temps&nbsp;» dépend du référentiel. Deux évènements qui sont sur une même photo pour la voiture sont sur deux photos différentes pour l'arbre.

</div>

On savait depuis Galilée que du temps en mouvement fabrique de l'espace&nbsp;: le train avance. On découvre que **de l'espace en mouvement fabrique du temps**.

### Vérifier avec un écho

Pencher la photo a l'air d'une ruse de dessinateur. C'est au contraire ce que l'on *mesure*. Alice et Bob roulent à la même vitesse, l'un derrière l'autre. Pour savoir quand l'éclair touche Bob, Alice note l'heure d'envoi, l'heure de retour, et prend **le milieu**. Elle n'a aucune raison de faire autrement&nbsp;: dans sa voiture, rien ne lui dit qu'elle avance.

<div class="dyn-fig">
<div class="fig-titre">Deux voitures et un écho</div>
<div class="rg-synchro"></div>
<p class="dyn-cap">En vert, ce qu'Alice appelle «&nbsp;en même temps&nbsp;». Chez Newton, le milieu de l'attente et le rebond sont à la même hauteur. Avec une lumière qui reste à 45°, ils ne le sont plus.</p>
</div>

<h2 id="les-vitesses-ne-s-additionnent-plus" class="rel-num">Les vitesses ne s’additionnent plus</h2>

{{< youtube-plus id="tlsvgfi3Gf4" ratio="16x9" width="800" shadow="true" rounded="true" >}}

### Lire une vitesse sur une photo penchée

Un train roule à $c/2$. Dedans, un chariot avance à $c/2$ par rapport au train. À quelle vitesse va-t-il vu du quai&nbsp;? Surtout pas à $c$.

«&nbsp;À $c/2$ par rapport au train&nbsp;» veut dire ceci&nbsp;: sur une photo prise **par le train**, le chariot est à mi-chemin entre l'arrière du train et l'éclair parti en même temps que lui. Or la photo du train est penchée. Il suffit de prendre le milieu du segment penché, et de lire ce point avec le quadrillage du quai&nbsp;: 4 cases d'espace, 5 cases de temps.

<div class="dyn-fig">
<div class="fig-titre">Un chariot dans un train</div>
<div class="rg-vitesses"></div>
<p class="dyn-cap">Le segment en tirets est une photo prise par le train, entre le train (rose) et la lumière (jaune). Le chariot (vert) s'y trouve à la fraction choisie. Il ne peut pas dépasser le bout du segment.</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Composition des vitesses</div>

<p>$$u=\frac{v+u'}{1+\dfrac{u'v}{c^2}}$$</p>

</div>

Aux vitesses ordinaires, le dénominateur vaut presque 1 et l'on retrouve l'addition de Galilée. Avec une lampe à la place du chariot, $u\'=c$ donne $u=c$, quelle que soit la vitesse du train.

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul avec deux triangles semblables</summary>

Appelons $a$ la hauteur du train sur la carte du quai (en cases de temps) et $s$ sa distance. Du train au chariot, sur la photo penchée, on avance encore de $r$ et l'on monte de $b$.

- La vitesse du train donne $s/a=v/c$.
- Le chariot va à $u\'$&nbsp;: du train au chariot, on avance d'une fraction $u\'/c$ de ce que l'on a monté pour arriver au train. Les deux triangles sont semblables, donc $r/a=b/s=u\'/c$.

La vitesse du chariot vu du quai est la distance totale divisée par le temps total&nbsp;:

<p>$$\frac uc=\frac{s+r}{a+b}=\frac{s+\frac{u'}c a}{a+\frac{u'}c s}=\frac{\frac sa+\frac{u'}c}{1+\frac{u'}c\,\frac sa}=\frac{\frac vc+\frac{u'}c}{1+\frac{u'v}{c^2}}$$</p>

</details>

<h3 id="ce-que-protege-la-limite">Ce que protège la limite</h3>

Si rien ne va plus vite que la lumière, un évènement ne peut pas influencer n'importe quel autre. Depuis A partent deux éclairs. Tout ce que A pourra jamais changer se trouve entre les deux&nbsp;: c'est son **cône de lumière futur**. Tout ce qui a pu le causer est dans son cône passé. Le reste est hors d'atteinte.

<div class="dyn-fig">
<div class="fig-titre">Qui peut causer quoi&nbsp;?</div>
<div class="rg-cones filet"></div>
<p class="dyn-cap">Déplacez les trois évènements. Trait vert&nbsp;: un lien de cause à effet est possible. Tirets roses&nbsp;: il est impossible. Jaune&nbsp;: seule la lumière fait le trajet.</p>
</div>

La relativité de la simultanéité devient alors inoffensive. Deux observateurs peuvent se disputer sur l'ordre de A et de B, mais seulement quand A et B ne peuvent rien se faire. Personne ne verra jamais la vitre se briser avant le lancer de la pierre.

<h2 id="nous-ne-vieillirons-pas-ensemble" class="rel-num">Nous ne vieillirons pas ensemble</h2>

{{< youtube-plus id="-PW_jxLDIP4" ratio="16x9" width="800" shadow="true" rounded="true" >}}

### Graduer l'axe penché

Nous avons penché l'axe du temps sans dire où placer ses graduations. Combien vaut une seconde de la fusée&nbsp;?

Laissons travailler le principe de relativité. Quand la montre de la Terre indique 10, la Terre estime que celle de la fusée indique un peu moins, disons $10/\gamma$. Mais la fusée a le droit de tenir exactement le même discours&nbsp;: à cet instant de *sa* montre, elle estime que la Terre retarde du **même facteur** et qu'il y est $10/\gamma^2$. Il n'y a pas de contradiction, puisque les deux «&nbsp;maintenant&nbsp;» ne sont pas la même tranche.

<div class="dyn-fig">
<div class="fig-titre">Chacun trouve que l'autre retarde</div>
<div class="rg-gamma"></div>
<p class="dyn-cap">Les graduations sont les secondes de chaque montre. Laissez la Terre découper l'espace-temps, puis la fusée. À 0,6 c, on lit 10 et 8, puis 8 et 6,4.</p>
</div>

Sur le dessin, l'aller-retour $10\to8\to6{,}4$ se fait avec deux triangles semblables, et il fixe la valeur du facteur&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Dilatation du temps</div>

<p>$$\gamma=\frac1{\sqrt{1-\beta^2}}\qquad\text{avec}\qquad\beta=\frac vc$$</p>

Une horloge en mouvement avance $\gamma$ fois moins vite que les nôtres.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul</summary>

La fusée s'éloigne à la vitesse $\beta$. Quand la Terre indique $ct$, la fusée est à la distance $\beta\\,ct$. Sa tranche «&nbsp;maintenant&nbsp;» a la pente $\beta$&nbsp;: en revenant vers la Terre, elle descend de $\beta\times\beta\\,ct$. Elle coupe donc la ligne de la Terre à la hauteur

<p>$$ct^*=ct-\beta^2ct=(1-\beta^2)\,ct$$</p>

Comme on est passé deux fois par le même facteur, $ct=\gamma^2ct^\*$, d'où $\gamma^2=1/(1-\beta^2)$.

</details>

À la vitesse de la lumière, $\gamma$ devient infini&nbsp;: les deux axes de la fusée se rejoignent sur la diagonale, et la montre ne bouge plus. Voir la page [Espace et temps propre](../temps-propre/) pour une image frappante de cette idée.

### L'effet Doppler, un compte d'éclairs

Dire que la fusée retarde, c'est un résultat *calculé*, une fois retiré le temps de trajet de la lumière. Ce que la Terre *voit* est différent&nbsp;: si la fusée s'éloigne, chaque éclair a plus de chemin à faire que le précédent, et les éclairs s'espacent encore davantage. Si elle approche, ils se bousculent.

<div class="dyn-fig">
<div class="fig-titre">Des éclairs réguliers, reçus trop tard ou trop tôt</div>
<div class="rg-doppler"></div>
<p class="dyn-cap">Une crête d'onde lumineuse se compte comme un éclair&nbsp;: c'est ainsi que la couleur change. Les galaxies qui s'éloignent sont décalées vers le rouge.</p>
</div>

<p>$$\frac{f_{\text{reçue}}}{f_{\text{émise}}}=\sqrt{\frac{1-\beta}{1+\beta}}$$</p>

Cette formule a une élégance que le Doppler du son n'a pas. Pour le son, il faut savoir qui bouge par rapport à l'air, de la source ou de l'oreille. Ici, il n'y a pas d'air. Seule compte la vitesse relative.

### Et les jumeaux&nbsp;?

La vidéo se termine par le paradoxe des jumeaux. Si chacun voit l'autre vieillir moins vite, lequel est le plus jeune aux retrouvailles&nbsp;? La question mérite [sa propre page](../jumeaux/).

<h2 id="les-transformations-de-lorentz" class="rel-num">Les transformations de Lorentz</h2>

{{< youtube-plus id="HfRGuGCkkHk" ratio="16x9" width="800" shadow="true" rounded="true" >}}

### Deux adresses pour un même évènement

Un évènement P est un point. Il n'a pas besoin de nous pour exister. En revanche, son *adresse* dépend du quadrillage&nbsp;: $(ct,x)$ pour l'un, $(ct\',x\')$ pour l'autre. Traduire une adresse dans l'autre langue, c'est ce que font les transformations de Lorentz.

Pour rejoindre P, montons d'abord le long de l'axe du temps penché, puis le long de l'axe d'espace penché. Chaque étape est l'hypoténuse d'un triangle, et les deux triangles sont **semblables**.

<div class="dyn-fig">
<div class="fig-titre">Quatre longueurs suffisent</div>
<div class="rg-triangles"></div>
<p class="dyn-cap">Faites glisser P. On lit directement que ct = a + b et x = s + r&nbsp;: un peu du temps de l'autre, et un peu de son espace.</p>
</div>

La dilatation du temps donne $a=\gamma\\,ct\'$, la symétrie donne $r=\gamma\\,x\'$, et la pente $\beta$ donne les deux petits côtés $s=\beta a$ et $b=\beta r$. Il ne reste qu'à additionner.

<div class="bloc bloc-theo">
<div class="bloc-titre">Transformations de Lorentz</div>

<p>$$\begin{cases}ct=\gamma\,ct'+\beta\gamma\,x'\\ x=\beta\gamma\,ct'+\gamma\,x'\end{cases}\qquad\text{ou}\qquad\begin{pmatrix}ct\\x\end{pmatrix}=\begin{pmatrix}\gamma&\beta\gamma\\\beta\gamma&\gamma\end{pmatrix}\begin{pmatrix}ct'\\x'\end{pmatrix}$$</p>

</div>

Regardez la symétrie de la matrice. Chez Galilée, le temps passe dans l'espace ($x=x\'+vt\'$) mais l'espace ne passe jamais dans le temps. Ici, l'échange se fait dans les deux sens, avec le même coefficient.

<details class="encadre calcul">
<summary class="encadre-titre">Deux transformations à la suite</summary>

La transformation est linéaire, parce que l'espace-temps est le même partout&nbsp;: le choix de l'origine ne doit rien changer. Enchaîner deux changements de référentiel, c'est donc multiplier deux matrices. Du chariot au train, puis du train au quai&nbsp;:

<p>$$\begin{pmatrix}\gamma_1&\beta_1\gamma_1\\\beta_1\gamma_1&\gamma_1\end{pmatrix}\begin{pmatrix}\gamma_2&\beta_2\gamma_2\\\beta_2\gamma_2&\gamma_2\end{pmatrix}=\gamma_1\gamma_2(1+\beta_1\beta_2)\begin{pmatrix}1&\beta_3\\\beta_3&1\end{pmatrix},\qquad\beta_3=\frac{\beta_1+\beta_2}{1+\beta_1\beta_2}$$</p>

La composition des vitesses de la deuxième vidéo est cachée dans un produit de matrices.

</details>

### La perche et la grange

Aux durées qui se dilatent répondent des longueurs qui se contractent&nbsp;: une perche de longueur $L\'$ au repos ne mesure plus que $L\'/\gamma$ quand elle passe devant nous.

D'où une énigme célèbre. Une perche de 5 mètres fonce à $0{,}6\\,c$ vers une grange de 4 mètres. Le fermier la voit longue de 4 mètres&nbsp;: à un instant, elle tient tout entière dans la grange. Mais pour la perche, c'est la grange qui fonce et qui se contracte, à 3,2 mètres. Elle n'a aucune chance d'y tenir. **Alors, est-elle entrée ou non&nbsp;?**

<div class="dyn-fig">
<div class="fig-titre">Entrée, ou pas&nbsp;?</div>
<div class="rg-grange"></div>
<p class="dyn-cap">En haut, la photo prise à l'instant choisi. En bas, l'espace-temps, avec la tranche correspondante. Les bandes bleue et jaune sont les mêmes pour les deux&nbsp;: seule la façon de couper change.</p>
</div>

«&nbsp;Tenir dans la grange&nbsp;» veut dire que l'avant n'est pas encore sorti *au moment où* l'arrière est entré. Tout le paradoxe tient dans ces trois mots, «&nbsp;au moment où&nbsp;». Les deux évènements sont trop éloignés pour que l'un influence l'autre, et leur ordre dépend de qui coupe la tranche. Les bandes, elles, ne bougent pas.

<h2 id="les-rotations-hyperboliques" class="rel-num">Les rotations hyperboliques</h2>

{{< youtube-plus id="omKgmrTK66s" ratio="16x9" width="800" shadow="true" rounded="true" >}}

### Où sont-ils au bout de trois secondes&nbsp;?

Des voyageurs partent du même point au même instant, chacun à sa vitesse. Chacun fait une croix sur sa ligne quand **sa propre montre** indique 1 seconde, puis 2, puis 3. Où sont les croix&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Une ligne d'égale durée</div>
<div class="rg-hyperbole"></div>
<p class="dyn-cap">Sur une feuille ordinaire, des marcheurs partis à la même allure dans toutes les directions seraient sur un cercle. Ici, ils sont sur une hyperbole, qui frôle la lumière sans l'atteindre.</p>
</div>

Pour un voyageur, $(ct\')^2=(1-\beta^2)(ct)^2$, et $\beta ct$ est justement la distance $x$. Donc $(ct)^2-x^2$ est le même pour toutes les croix. C'est l'équation d'une hyperbole.

### Un cercle avec un signe moins

Tournez une feuille de papier&nbsp;: les points glissent sur des cercles, et $x^2+y^2$ ne change pas. Changez de vitesse&nbsp;: les évènements glissent sur des hyperboles, et $(ct)^2-x^2$ ne change pas. C'est la même idée, à un signe près. Voilà pourquoi on appelle les transformations de Lorentz des **rotations hyperboliques**.

<div class="dyn-fig">
<div class="fig-titre">Tourner dans l'espace, tourner dans l'espace-temps</div>
<div class="rg-rotation"></div>
<p class="dyn-cap">À gauche, les deux axes tournent dans le même sens. À droite, ils tournent en sens contraires et se referment sur la lumière. La flèche de droite a l'air de s'allonger, mais sa «&nbsp;longueur&nbsp;» est toujours 2.</p>
</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Intervalle d'espace-temps</div>

<p>$$s^2=(c\,\Delta t)^2-(\Delta x)^2$$</p>

Tous les observateurs trouvent la même valeur. Si $s^2>0$, une montre peut aller d'un évènement à l'autre, et elle mesure la durée $s/c$. Si $s^2=0$, seule la lumière les relie. Si $s^2\lt0$, rien ne les relie.

</div>

L'œil se fait piéger par ce signe moins&nbsp;: sur le dessin, la flèche la plus longue n'est pas la plus «&nbsp;longue&nbsp;». C'est la difficulté des diagrammes d'espace-temps, et la raison pour laquelle on a inventé [d'autres dessins](../temps-propre/).

### Une hyperbole au compas

Une digression pour le plaisir de la main. On cherche les points tels que $ct=\sqrt{x^2+s^2}$&nbsp;: c'est l'hypoténuse d'un triangle rectangle de côtés $x$ et $s$. Plantez la pointe du compas en $x$ sur l'axe, ouvrez-le jusqu'au point $s$ de l'axe vertical, et tournez jusqu'à la verticale de la pointe.

<div class="dyn-fig">
<div class="fig-titre">Pointe en <i>x</i>, crayon en <i>s</i></div>
<div class="rg-compas"></div>
<p class="dyn-cap">Déplacez la pointe d'un bout à l'autre pour faire apparaître la courbe.</p>
</div>

<h2 id="de-la-quantite-de-mouvement-a-e-mc2" class="rel-num">De la quantité de mouvement à <span style="white-space:nowrap"><i>E</i> = <i>mc</i>²</span></h2>

{{< youtube-plus id="Re5ntKoVDjU" ratio="16x9" width="800" shadow="true" rounded="true" >}}

### Il manque une composante

La quantité de mouvement $p=mv$ est une flèche d'espace. Mais l'espace seul n'existe plus&nbsp;: tout ce qui est fléché doit avoir aussi une composante de **temps**. Laquelle&nbsp;?

Regardons un rocher depuis une voiture. Chez Galilée, sa position se transforme par $x\'=x-\beta\\,ct$, et sa quantité de mouvement par $p\'=p-\beta\\,mc$. Les deux formules sont jumelles. Le partenaire de $x$ est $ct$, celui de $p$ est donc $mc$&nbsp;: **la masse joue le rôle du temps**.

Ce n'est pas si étrange. Un corps qui se déplace dans l'espace emporte la quantité de mouvement $mv$. Un corps qui se déplace dans le temps, même assis, emporte $mc$. Et l'on ne s'arrête jamais de se déplacer dans le temps.

### La flèche qui glisse

En relativité, cette flèche $(mc,0)$ se transforme comme toutes les autres. Mise en mouvement, elle glisse sur son hyperbole et devient $(\gamma mc,\gamma mv)$.

<div class="dyn-fig">
<div class="fig-titre">La flèche d'énergie et de quantité de mouvement</div>
<div class="rg-energie"></div>
<p class="dyn-cap">En bleu, la composante de temps. En rose, celle d'espace. Ramenez la vitesse à zéro pour un corps massif, puis essayez avec la lumière.</p>
</div>

Reste à comprendre ce qu'est la composante de temps. Maxwell nous a appris que la lumière transporte une quantité de mouvement $p=E/c$. Or la flèche d'un éclair est à 45°, comme tout ce qui concerne la lumière&nbsp;: ses deux composantes sont égales. Sa composante de temps est donc, elle aussi, $E/c$. Si la composante de temps est l'énergie (divisée par $c$) pour la lumière, elle l'est pour tout le monde.

<div class="bloc bloc-theo">
<div class="bloc-titre">L'énergie d'un corps</div>

<p>$$\frac Ec=\gamma mc\qquad\Longrightarrow\qquad E=\gamma mc^2,\qquad\text{et au repos}\quad E=mc^2$$</p>

</div>

L'énergie cinétique vient du déplacement d'une masse à travers l'espace. L'énergie de repos vient de son déplacement **à travers le temps**. Et le facteur $c^2$, environ $10^{17}$ joules par kilogramme, dit à quel point ce second voyage est le plus rapide des deux.

La flèche de la lumière, elle, n'a pas de position de repos. C'est le point de départ de la page sur [la masse du photon](../masse-photon/).

## À retenir

1. La lumière reste à 45° pour tous. Pour y arriver, **l'axe du temps et l'axe de l'espace se penchent l'un vers l'autre**.
2. «&nbsp;En même temps&nbsp;» dépend de l'observateur. Presque tous les paradoxes viennent de là.
3. Les vitesses se composent sans jamais dépasser $c$, ce qui protège l'ordre des causes et des effets.
4. Chacun trouve que la montre de l'autre retarde, du même facteur $\gamma$.
5. Changer de vitesse, c'est tourner, mais sur une hyperbole. $(c\\,\Delta t)^2-(\Delta x)^2$ ne change pas.
6. La masse est la composante de temps d'un corps au repos, et $E=mc^2$ est son énergie.

Pour retrouver la même géométrie sans aucune figure de triangles, avec un radar et un seul nombre $k$, voir [l'intermède sur l'espace-temps](/physique/tqc/gifted_amateur/espace-temps/) des notes de théorie quantique des champs.

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relat/geometrie.js"></script>

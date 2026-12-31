+++
title = "Le champ magnétique"
date = 2026-12-31T00:00:00+01:00
weight = 5
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-prec" href="../jumeaux/">‹ Jumeaux</a>
<a class="tqc-som" href="../">Relativité restreinte</a>
</nav>

# Le champ magnétique

On croit que la relativité ne concerne que les fusées. Pourtant, il y a sans doute une de ses plus belles preuves sur la porte de votre réfrigérateur.

Il n'y a pas de champ magnétique, seulement un champ électrique et du mouvement. En cela, le champ magnétique est l'illustration la plus spectaculaire de la relativité restreinte, puisque le moindre aimant est une manifestation de la théorie d'Einstein&nbsp;!

{{< youtube-plus id="YQYytiD4MO0" ratio="16x9" width="800" shadow="true" rounded="true" >}}

Nous n'aurons besoin que de deux ingrédients. Les charges s'attirent ou se repoussent. Et [ce qui bouge raccourcit](../geometrie/#nous-ne-vieillirons-pas-ensemble).

<h2 id="un-champ-qui-se-resserre" class="rel-num">Un champ qui se resserre</h2>

Prenons deux plaques chargées, l'une positive, l'autre négative. Entre elles, un champ électrique bien régulier. Faisons passer ce condensateur devant nous, très vite.

<div class="dyn-fig">
<div class="fig-titre">Un condensateur qui passe</div>
<div class="cm-condensateur"></div>
<p class="dyn-cap">Le nombre de charges ne change pas&nbsp;: tout le monde les compte pareil. Mais les plaques raccourcissent, donc les charges se serrent, et les lignes de champ avec elles.</p>
</div>

Deux règles suffisent donc. **En travers** du mouvement, le champ est multiplié par $\gamma$. **Le long** du mouvement, il ne change pas.

Appliquons-les à une charge seule. Au repos, ses lignes de champ partent également dans toutes les directions, comme les piquants d'un oursin.

<div class="dyn-fig">
<div class="fig-titre">Un oursin pressé</div>
<div class="cm-charge"></div>
<p class="dyn-cap">Nous suivons la charge, et les repères gris défilent. Les lignes se rassemblent autour du plan perpendiculaire à la vitesse&nbsp;: l'oursin devient galette. Tournez la scène pour la voir de face ou par la tranche.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">La formule du champ aplati</summary>

Les lignes restent droites et pointent vers la position présente de la charge. Une ligne qui faisait un angle $\theta$ avec la vitesse fait maintenant un angle $\theta\'$, avec $\tan\theta\'=\gamma\tan\theta$. L'intensité est, avec $\beta=v/c$,

<p>$$E'=\frac{q}{4\pi\varepsilon_0r'^2}\;\frac{1-\beta^2}{(1-\beta^2\sin^2\theta')^{3/2}}$$</p>

Devant la charge ($\theta\'=0$), on trouve un facteur $1-\beta^2$. Sur le côté ($\theta\'=90°$), un facteur $\gamma$.

</details>

<h2 id="un-fil-neutre-mais-pas-pour-tous" class="rel-num">Un fil neutre, mais pas pour tout le monde</h2>

Voici un fil de cuivre. Des ions positifs, fixes. Des électrons, qui dérivent vers la gauche&nbsp;: le courant va donc vers la droite. Il y a autant de charges des deux signes, à la même distance les unes des autres. Le fil est **neutre**. Une charge immobile à côté ne sent rien.

Mais si la charge se déplace le long du fil, elle est attirée ou repoussée. Pourquoi, puisque le fil est neutre&nbsp;? Allons voir **depuis la charge**. Pour elle, c'est elle qui est immobile. Et pour une charge immobile, il n'y a qu'une force possible&nbsp;: la force électrique.

<div class="dyn-fig">
<div class="fig-titre">Le même fil, deux points de vue</div>
<div class="cm-fil"></div>
<p class="dyn-cap">Passez de «&nbsp;Vu par nous&nbsp;» à «&nbsp;Vu par la charge&nbsp;». Ce qui bouge se resserre, et les ions et les électrons ne bougent pas à la même vitesse. Le compte n'est plus bon.</p>
</div>

Quand la charge accompagne les électrons, ceux-ci lui semblent presque immobiles, et s'écartent. Ce sont les ions qui défilent, et qui se serrent. Le fil est devenu **positif**, et repousse la charge.

Quand elle va dans l'autre sens, les électrons défilent plus vite que les ions, et se serrent davantage. Le fil devient **négatif**, et l'attire.

<div class="bloc bloc-theo">
<div class="bloc-titre">Ce que l'on appelle force magnétique</div>

C'est la force **électrique** que la charge ressent dans son propre référentiel. Les ions et les électrons n'y sont pas contractés de la même façon, et le fil n'y est plus neutre.

</div>

Où est passée la neutralité&nbsp;? La charge de chaque particule n'a pas changé. C'est «&nbsp;compter les charges d'un mètre de fil **au même instant**&nbsp;» qui n'a pas le même sens pour nous et pour la charge.

<details class="encadre calcul">
<summary class="encadre-titre">Retrouver la formule du cours</summary>

Prenons $c=1$, des électrons de vitesse $u$ vers la gauche, et une charge $q$ de vitesse $w$ vers la droite. Notons $\lambda\_0$ la charge des ions par mètre de fil, au repos. Pour la charge $q$, les ions ont la densité $\gamma\_w\lambda\_0$. Les électrons vont à $\dfrac{u+w}{1+uw}$, et leur densité est $\gamma\_w(1+uw)\lambda\_0$. La différence est

<p>$$\lambda'=\gamma_w\lambda_0-\gamma_w(1+uw)\lambda_0=-\gamma_w\,u\,w\,\lambda_0$$</p>

Le champ d'un fil chargé, à la distance $r$, est $\lambda\'/(2\pi\varepsilon\_0r)$. Revenons dans notre référentiel, où une force perpendiculaire au mouvement est divisée par $\gamma\_w$, et remettons les $c$. Avec l'intensité $I=\lambda\_0u$, la force attractive est

<p>$$F=q\,w\;\underbrace{\frac{I}{2\pi\varepsilon_0c^2\,r}}_{B}=q\,w\,\frac{\mu_0I}{2\pi r}\qquad\text{où}\qquad\mu_0=\frac{1}{\varepsilon_0c^2}$$</p>

Le facteur $\gamma\_w$ a disparu&nbsp;: la formule du cours n'est pas une approximation, elle est **exacte**. Et la constante magnétique $\mu\_0$ n'est que la constante électrique, divisée par $c^2$.

</details>

<h2 id="une-force-de-travers" class="rel-num">Une force toujours de travers</h2>

Et si la charge ne longe pas le fil, mais s'en **approche**&nbsp;? Les ions et les électrons sont également répartis à gauche et à droite. On s'attend à ne rien voir. Or la charge est déviée le long du fil. Pourquoi ce côté plutôt que l'autre&nbsp;?

Reprenons sa place. Elle voit le fil venir vers elle. Les électrons, qui filaient déjà vers la gauche, se déplacent alors **en biais**, et leur oursin s'aplatit en biais.

<div class="dyn-fig">
<div class="fig-titre">Vu par une charge qui s'approche du fil</div>
<div class="cm-biais"></div>
<p class="dyn-cap">Autour de chaque électron, la courbe bleue montre l'intensité de son champ dans chaque direction. Celui de gauche présente son côté fort à la charge, celui de droite son côté faible.</p>
</div>

Les ions, eux, viennent tout droit&nbsp;: leurs effets sont symétriques. Ils compensent seulement l'attraction des électrons vers le fil. Il reste une force vers la **gauche**.

Rassemblons tous les cas. Quand la vitesse tourne, la force tourne avec elle.

<div class="dyn-fig">
<div class="fig-titre">Un quart de tour</div>
<div class="cm-direction"></div>
<p class="dyn-cap">Changez la direction de la vitesse, et tournez la scène. La force est toujours à un quart de tour. Elle ne pousse ni ne freine jamais la charge, elle la fait tourner.</p>
</div>

C'est commode. Au lieu de changer de référentiel pour chaque charge, on range toute l'information dans un objet dessiné une fois pour toutes, le **champ magnétique** $\vec B$. Ici, il fait le tour du fil (les cercles violets), et chaque point de l'espace a sa flèche.

<div class="bloc bloc-def">
<div class="bloc-titre">Champ magnétique</div>

C'est le champ qui, dans notre référentiel, donne la bonne force pour toutes les vitesses&nbsp;:

<p>$$\vec F=q\,\vec v\wedge\vec B$$</p>

</div>

Et si la vitesse suit $\vec B$&nbsp;? Essayez avec le bouton «&nbsp;Le long du champ&nbsp;». Pour la charge, les deux rangées glissent de côté, sans préférence. Il n'y a **pas de force**, et c'est bien ce que dit le produit vectoriel.

<h2 id="un-effet-minuscule-et-pourtant" class="rel-num">Un effet minuscule, et pourtant</h2>

Remplaçons la charge d'essai par un second fil. Ses ions, immobiles, ne sentent rien. Mais ses électrons bougent.

<div class="dyn-fig">
<div class="fig-titre">Deux fils parallèles</div>
<div class="cm-fils"></div>
<p class="dyn-cap">Flèches ocre&nbsp;: le courant. Flèches vertes&nbsp;: la force. Deux courants de même sens s'attirent, deux courants contraires se repoussent.</p>
</div>

Dans ces dessins, les électrons vont à 0,6 $c$. En vrai, ils se traînent. Pour 1 ampère dans un fil de 1 mm² de section, ils avancent de **0,07 mm par seconde**. Un escargot les double. La contraction relativiste vaut alors $\gamma-1\approx3\times10^{-26}$. Comment un effet pareil peut-il faire tourner des moteurs&nbsp;?

Parce qu'il y a énormément de charges. Un mètre de ce fil contient 13 600 coulombs d'électrons. Si l'on pouvait retirer les ions de deux fils placés à 1 cm l'un de l'autre, leurs électrons se repousseraient avec une force de $3\times10^{20}$ newtons. C'est **plus que l'attraction entre la Terre et la Lune**.

Cette force colossale est compensée par les ions, presque parfaitement. La relativité dérange l'équilibre d'une part sur $10^{25}$, et cela suffit pour que deux fils bougent sous nos yeux.

<div class="encadre anecdote">
<div class="encadre-titre">Et l'aimant du réfrigérateur&nbsp;?</div>

Il n'y a ni pile ni fil dans un aimant. Mais il contient des électrons, et chacun est une minuscule boucle de courant, par son mouvement autour du noyau et surtout par son **spin**. Dans la plupart des matériaux, ces boucles pointent au hasard et s'annulent. Dans un aimant, elles s'alignent.

</div>

<div class="encadre pieges">
<div class="encadre-titre">Le champ magnétique n'existe donc pas&nbsp;?</div>

La phrase est volontairement provocante. Une charge **au repos** ne ressent que le champ électrique, c'est vrai pour toute charge et à chaque instant. Mais il faut changer de référentiel pour chaque charge, et aucun ne convient à toutes.

Près de notre fil neutre, on ne peut d'ailleurs pas faire disparaître $\vec B$ en se déplaçant. La quantité $E^2-c^2B^2$ est la même pour tous les observateurs, et elle est ici négative&nbsp;: chacun trouvera un champ magnétique. Le plus juste est de dire qu'électricité et magnétisme sont deux faces d'**un seul objet**, comme l'espace et le temps. Chacun le découpe à sa façon.

</div>

## À retenir

1. Un champ électrique en mouvement se resserre&nbsp;: $\times\gamma$ en travers, inchangé le long.
2. Un fil neutre pour nous est **chargé** pour une charge qui bouge, car ions et électrons n'y sont pas contractés de la même façon.
3. Le champ magnétique range cet effet dans une formule, $\vec F=q\\,\vec v\wedge\vec B$, valable à toute vitesse.
4. La force est toujours perpendiculaire à la vitesse. Elle change la direction, jamais l'allure.
5. L'effet est d'une part sur $10^{25}$, mais il porte sur des forces **astronomiques**.

Les calculs pas à pas, à partir des notes de cours de Daniel Schroeder, sont dans la partie électromagnétisme&nbsp;: [champ magnétique](../../electromag/champmagnetique/).

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relatge/outils.js"></script>
<script src="/js/relat/champ-magnetique.js"></script>
<script type="module" src="/js/relat/champ-magnetique3d.js"></script>

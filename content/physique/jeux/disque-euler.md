+++
title = "Le disque d'Euler"
date = 2026-12-31T12:00:00+01:00
weight = 4
csscommun = ["maths.css", "dyn.css", "jouets.css"]
+++

# Le disque d'Euler

Faites tourner une pièce de monnaie sur la table. Elle se couche peu à peu en roulant sur sa tranche, et son ronronnement devient de plus en plus aigu, jusqu'au silence brutal. Le disque d'Euler est une pièce de luxe&nbsp;: 400&nbsp;g d'acier poli sur un socle très lisse. Le spectacle y dure plus d'une minute et demie.

Le disque perd de l'énergie, et pourtant tout s'accélère. Et si l'on regarde un dessin gravé sur sa face, il tourne de plus en plus **lentement**. Lequel croire&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Un disque qui s'affole en se couchant</div>
<div class="jo-euler"></div>
<p class="dyn-cap">Un disque de 3,75&nbsp;cm de rayon. En vert, le point de contact et sa trace sur la table. La chute, qui dure en réalité plus d'une minute, est ramenée à 40&nbsp;s. Le bouton «&nbsp;Son&nbsp;» fait entendre la cadence du contact.</p>
</div>

## Deux rotations à ne pas confondre

Ce qui court à toute vitesse, c'est le **point de contact**, pas la matière du disque. Une ola fait le tour du stade sans que les spectateurs quittent leur place. De même, le point le plus bas fait le tour de la table pendant que le disque se dandine presque sur place.

En un tour, le contact trace sur la table un cercle un peu plus petit que le bord du disque, car celui-ci est penché. Comme le disque roule sans glisser, son bord et ce cercle se déroulent l'un sur l'autre, et le bord est un peu trop long. C'est cette petite différence, et elle seule, qui fait tourner le dessin.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:360px"><svg viewBox="0 0 360 120" role="img" aria-label="Le bord du disque est un peu plus long que le cercle tracé sur la table"><line x1="20" y1="38" x2="340" y2="38" stroke="#7C8DA1" stroke-width="6" stroke-linecap="round"/><line x1="20" y1="82" x2="304" y2="82" stroke="#006C65" stroke-width="6" stroke-linecap="round"/><line x1="304" y1="38" x2="304" y2="96" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="4 3"/><line x1="340" y1="38" x2="340" y2="96" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="4 3"/><line x1="306" y1="64" x2="331" y2="64" stroke="#970E53" stroke-width="2.2" stroke-linecap="round"/><polygon points="339,64 331,67.4 331,60.6" fill="#970E53"/></svg><span class="sch-l s" style="left:5.6%;top:15.0%;color:#5B6B7E">bord du disque&nbsp;: $2\pi a$</span><span class="sch-l s" style="left:5.6%;top:86.7%;color:#006C65">cercle sur la table&nbsp;: $2\pi a\cos\alpha$</span></div></div><p class="schema-cap">Un tour du point de contact, déroulé. Le bord du disque dépasse un peu le cercle tracé sur la table&nbsp;: à chaque tour, le dessin du disque ne se décale que de cette différence (flèche magenta).</p></div>

Quand le disque est presque à plat, les deux longueurs sont presque égales&nbsp;: le dessin s'immobilise pendant que le contact s'emballe.

<div class="encadre anecdote">
<div class="encadre-titre">L'assiette de Feynman</div>

À la cafétéria de l'université Cornell, quelqu'un lance une assiette en l'air pour rire. Richard Feynman, alors déprimé et persuadé de ne plus rien trouver, remarque qu'elle oscille et que l'écusson de l'université, peint dessus, tourne, mais pas au même rythme. Il calcule le rapport des deux cadences, pour s'amuser. De fil en aiguille, dit-il, cette assiette l'a ramené aux électrons et au prix Nobel.

Il raconte dans son livre que l'écusson tournait deux fois plus vite que l'oscillation. C'est l'inverse, comme un lecteur l'a fait remarquer dans *Physics Today*&nbsp;: une assiette à peine inclinée oscille deux fois pendant qu'elle fait un tour. Étourderie, ou piège tendu au lecteur&nbsp;? L'assiette en vol et le disque sur la table ne suivent pas la même loi, mais la leçon est la même&nbsp;: **ce qui bascule et ce qui tourne sont deux choses différentes**.

</div>

## Pourquoi le contact s'emballe

La table soutient le disque par son bord, alors que le poids s'applique au centre. Le disque devrait basculer. S'il ne tombe pas, c'est pour la même raison que [la roue suspendue](../gyroscope/)&nbsp;: le moment ne fait que dévier son moment cinétique, qui tourne avec le point de contact.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:420px"><svg viewBox="0 0 420 250" role="img" aria-label="Disque incliné vu par la tranche : poids au centre, réaction de la table au point de contact"><line x1="20" y1="205" x2="400" y2="205" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/><path d="M95 205L359.9 64.2L355.7 56.2L90.8 197.1z" fill="#DCE3EB" stroke="#7C8DA1" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M153 205A58 58 0 0 0 146.2 177.8" fill="none" stroke="#B8680A" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><line x1="95" y1="205" x2="95" y2="160" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><polygon points="95,151 98.8,160 91.2,160" fill="#006C65"/><line x1="227.4" y1="134.6" x2="227.4" y2="179.6" stroke="#64748B" stroke-width="2.8" stroke-linecap="round"/><polygon points="227.4,188.6 223.7,179.6 231.2,179.6" fill="#64748B"/><circle cx="95" cy="205" r="4" fill="#006C65" stroke="none" stroke-width="1.4"/><circle cx="227.4" cy="134.6" r="4.5" fill="#fff" stroke="#334155" stroke-width="1.6"/><line x1="95" y1="229" x2="227.4" y2="229" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><line x1="95" y1="224" x2="95" y2="234" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><line x1="227.4" y1="224" x2="227.4" y2="234" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><line x1="227.4" y1="134.6" x2="290.1" y2="101.2" stroke="#0B4F7C" stroke-width="2.8" stroke-linecap="round"/><polygon points="298.1,97 291.9,104.6 288.4,97.9" fill="#0B4F7C"/><line x1="227.4" y1="28" x2="227.4" y2="134.6" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="2 4"/><path d="M212.4 40.9L215.6 41.4L218.9 41.7L222.4 41.9L225.9 42L229.4 42L232.9 41.9L236.3 41.6L239.6 41.3L242.8 40.9L245.7 40.3L248.4 39.7L250.8 39L252.8 38.3L254.5 37.4L255.9 36.6L256.8 35.7L257.3 34.7L257.4 33.8L257.1 32.9L256.4 31.9L255.3 31L253.8 30.2L251.9 29.4L249.7 28.6L247.2 28L244.4 27.4L241.4 26.9L238.2 26.5L234.8 26.2L231.4 26.1L227.8 26L224.3 26L220.8 26.2L217.4 26.5L214.2 26.8L211.1 27.3L208.3 27.8L205.7 28.5" fill="none" stroke="#970E53" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="210.5" y1="27.1" x2="210" y2="27.3" stroke="#970E53" stroke-width="2.2" stroke-linecap="round"/><polygon points="201.5,30 208.9,23.7 211.2,30.9" fill="#970E53"/></svg><span class="sch-l" style="left:39.8%;top:75.2%;color:#B8680A">$\alpha$</span><span class="sch-l e" style="left:20.2%;top:63.6%;color:#006C65">$\vec N$</span><span class="sch-l s" style="left:56.5%;top:70.6%;color:#64748B">$m\vec g$</span><span class="sch-l" style="left:55.1%;top:45.0%;color:#334155">$C$</span><span class="sch-l" style="left:20.7%;top:87.6%;color:#006C65">$P$</span><span class="sch-l" style="left:38.4%;top:96.4%;color:#64748B">$a\cos\alpha$</span><span class="sch-l e" style="left:69.9%;top:33.0%;color:#0B4F7C">$\vec L$</span><span class="sch-l s" style="left:63.7%;top:12.0%;color:#970E53">$\Omega$</span></div></div><p class="schema-cap">Le disque vu par la tranche, à un instant donné. Le centre $C$ reste sur place, à la verticale du même point de la table, pendant que le contact $P$ court tout autour. Le moment cinétique $\vec L$ est couché dans le plan du disque.</p></div>

Or, à mesure que le disque se couche, la table le soutient toujours à la même distance du centre, à peu près un rayon. Le moment ne faiblit pas. Le moment cinétique, lui, fond, puisque le disque tourne de moins en moins. **Un moment constant dévie d'autant plus vite un moment cinétique qui diminue.** L'axe de la roue suspendue pivote lentement parce qu'elle est bien lancée. Le disque est le cas opposé.

<div class="bloc bloc-prop">
<div class="bloc-titre">Cadence du disque</div>

Un disque mince de rayon $a$, incliné d'un angle $\alpha$, dont le centre reste sur place, a un point de contact qui tourne à la vitesse angulaire $\Omega$ telle que

<p>$$\Omega^2\sin\alpha = \frac{4g}{a}.$$</p>

Son énergie vaut $E = \tfrac32\\,mga\sin\alpha$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Le centre $C$ ne bouge pas, et le point du disque qui touche la table non plus, puisqu'il ne glisse pas. À cet instant, le disque tourne donc autour de la droite $PC$, qui est un de ses diamètres.

À quelle vitesse&nbsp;? Le mouvement du disque est la somme d'une rotation $\Omega$ autour de la verticale et d'une rotation autour de son axe. Projetons sur la droite $PC$&nbsp;: la seconde, perpendiculaire à $PC$, n'y contribue pas, et la première donne $\Omega\sin\alpha$. Le moment d'inertie d'un disque autour d'un diamètre est $\tfrac14 ma^2$, donc

<p>$$L = \tfrac14\,ma^2\,\Omega\sin\alpha.$$</p>

La part horizontale de $\vec L$, égale à $L\cos\alpha$, tourne à la vitesse $\Omega$&nbsp;: elle varie de $\Omega L\cos\alpha$ par seconde. C'est le moment de la réaction de la table, d'intensité $mg$, à la distance $a\cos\alpha$ du centre&nbsp;:

<p>$$\tfrac14\,ma^2\,\Omega^2\sin\alpha\cos\alpha = mg\,a\cos\alpha.$$</p>

On simplifie par $\cos\alpha$ et on obtient la première formule. L'énergie cinétique vaut alors $\tfrac12\cdot\tfrac14 ma^2\\,(\Omega\sin\alpha)^2 = \tfrac12\\,mga\sin\alpha$, à ajouter à l'énergie de pesanteur $mga\sin\alpha$.

</div>

Perdre de l'énergie, c'est donc diminuer $\alpha$, et diminuer $\alpha$, c'est augmenter $\Omega$. Pour le disque du commerce&nbsp;:

<table class="tbl">
<tr><th>inclinaison</th><td>20°</td><td>10°</td><td>1°</td><td>0,1°</td></tr>
<tr><th>tours du contact par seconde</th><td>9</td><td>12</td><td>39</td><td>123</td></tr>
<tr><th>tours du dessin par seconde</th><td>0,5</td><td>0,2</td><td>0,006</td><td>0,0002</td></tr>
</table>

On passe d'un tremblement que l'œil suit à un son que l'oreille entend.

## L'infini en temps fini

Sans frottement, le disque roulerait pour toujours. Avec eux, la formule annonce une cadence infinie à l'instant où $\alpha$ atteint zéro, et le disque y arrive au bout d'un temps *fini*. Euler avait étudié ce mouvement au XVIII<sup>e</sup> siècle, d'où le nom du jouet.

<div class="encadre anecdote">
<div class="encadre-titre">Un déjeuner qui tourne bien</div>

Joseph Bendik travaille chez Hughes Aircraft, en Californie. Un jour, à l'heure du déjeuner, il fait tourner sur son bureau un gros mandrin de polissage, de la forme d'un palet de hockey. Le palet n'en finit pas de se coucher. Bendik passe la fin des années 1980 à chercher le disque et le socle qui font durer le plaisir, et il en tire un jouet. En 2017, son disque tourne jusque dans la série *The Big Bang Theory*.

</div>

En 2000, Keith Moffatt propose un coupable inattendu&nbsp;: l'air, coincé entre le disque et la table. Plus la couche est mince, plus elle est cisaillée, et plus elle freine.

<details class="encadre">
<summary class="encadre-titre">La singularité de Moffatt</summary>

Pour une petite inclinaison, l'épaisseur d'air est de l'ordre de $a\alpha$ et l'air y est balayé à une vitesse de l'ordre de $a\Omega$. La puissance dissipée par la viscosité $\mu$ est environ $\pi\mu g a^2/\alpha^2$&nbsp;: elle explose quand $\alpha$ tend vers zéro. En l'égalant à la perte de l'énergie $\tfrac32 mga\alpha$, on trouve que $\alpha^3$ décroît régulièrement avec le temps&nbsp;:

<p>$$\alpha^3 = \frac{2\pi\mu a}{m}\,(t_0 - t),\qquad\text{donc}\qquad \Omega\propto\frac{1}{(t_0-t)^{1/6}}.$$</p>

Pour $m = 400$&nbsp;g, $a = 3{,}75$&nbsp;cm et une inclinaison de départ de 6°, on obtient $t_0\approx 100$&nbsp;s, ce qui est la durée observée. C'est cette loi que suit l'animation, avec une durée raccourcie.

La vraie cadence ne devient pas infinie. Pour suivre la formule jusqu'au bout, le centre devrait descendre plus vite qu'en chute libre, ce qu'une table ne peut pas imposer, elle qui ne sait que pousser. D'après cette loi, le disque perd le contact un à deux millièmes de seconde avant la fin, quand le point de contact fait une centaine de tours par seconde.
</details>

L'explication était belle, et l'expérience l'a en grande partie démentie. Quelques mois plus tard, Ger van den Engh et ses collègues font tourner des disques dans le vide, et ils s'arrêtent à peu près au même moment. L'essentiel de l'énergie part dans le contact lui-même, par frottement de roulement et de petits glissements. L'air ne pourrait dominer que dans les derniers instants. L'emballement, lui, ne dépend pas du coupable&nbsp;: dès que l'énergie baisse, la cadence monte.

## Le même bruit dans le ciel

Deux étoiles à neutrons qui tournent l'une autour de l'autre perdent aussi de l'énergie, emportée par des ondes gravitationnelles. Elles aussi accélèrent en tombant, de plus en plus vite, jusqu'au silence brutal. L'astrophysicien Lars Bildsten a donc proposé le disque d'Euler comme maquette de bureau de leurs dernières minutes. On peut [écouter la fusion de deux trous noirs](../../relatge/ondes/#écouter-la-fusion), puis [comparer les deux emballements](../../relatge/ondes/#le-même-emballement-sur-une-table).

## Sources

> Moffatt, H. K. «&nbsp;Euler's disk and its finite-time singularity&nbsp;», *Nature* 404, 833-834 (2000). [🌐](https://www.nature.com/articles/35009017)<br>
 van den Engh, G., Nelson, P. et Roach, J. «&nbsp;Numismatic gyrations&nbsp;», *Nature* 408, 540 (2000).<br>
 Bildsten, L. «&nbsp;Dissipation for Euler's disk and a desktop demonstration of coalescing neutron stars&nbsp;», arXiv (2001), paru sous le titre «&nbsp;Viscous dissipation for Euler's disk&nbsp;» dans *Physical Review E* 66, 056309 (2002). [🌐](https://arxiv.org/abs/gr-qc/0102046)<br>
 Feynman, R. P. *Surely You're Joking, Mr. Feynman!* (1985), traduit sous le titre *Vous voulez rire, monsieur Feynman&nbsp;!*, pour l'assiette.<br>
 Article «&nbsp;[Euler's Disk](https://en.wikipedia.org/wiki/Euler%27s_Disk)&nbsp;» de Wikipédia, pour l'histoire du jouet.

{{< script "js/dynsys.js" >}}
{{< script "js/jouets.js" "module" >}}

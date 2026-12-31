+++
title = "Le principe d'équivalence"
date = 2026-12-31T00:00:00+01:00
weight = 1
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css", "relatge.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-som" href="../">Relativité générale</a>
<a class="tqc-suiv" href="../metrique/">Métrique et tenseurs ›</a>
</nav>

# Le principe d'équivalence

Lâchez une pomme. Selon Newton, la Terre la tire. Selon Einstein, personne ne la tire&nbsp;: **elle ne fait rien, et c'est vous qui montez**. Cette page suit cette idée étrange, depuis un marteau et une plume jusqu'à l'endroit précis où elle ne suffit plus. C'est là que la courbure entre en scène.

<h2 id="une-coincidence-trop-belle" class="rel-num">Une coïncidence trop belle</h2>

En 1971, sur la Lune, l'astronaute David Scott lâche ensemble un marteau et une plume. Ils touchent le sol en même temps. Galilée l'avait annoncé. Mais pourquoi est-ce vrai&nbsp;?

Newton répond par deux propriétés de la matière qui n'ont, au départ, rien à voir. Un corps a une **masse grave**, qui dit combien la Terre le tire. Il a aussi une **masse inerte**, qui dit combien il résiste quand on veut le mettre en mouvement. Le marteau est tiré plus fort que la plume, mais il résiste davantage, *exactement* dans la même proportion. L'accélération est donc la même&nbsp;:

<p>$$m_{\text{inerte}}\,a=m_{\text{grave}}\,g\qquad\Longrightarrow\qquad a=\frac{m_{\text{grave}}}{m_{\text{inerte}}}\,g=g$$</p>

Exactement, vraiment&nbsp;? En 2022, le satellite français Microscope a comparé la chute d'un cylindre de titane et d'un cylindre de platine. L'écart, s'il existe, est inférieur à un millionième de milliardième. Pour Newton, c'est un hasard. Pour Einstein, c'est un indice.

Car il existe un cas où tout tombe ensemble sans le moindre hasard&nbsp;: quand **rien ne tombe**, et que le sol arrive.

<div class="dyn-fig">
<div class="fig-titre">Qui bouge&nbsp;?</div>
<div class="ge-chute"></div>
<p class="dyn-cap">Le même film, filmé par deux caméras. À gauche, la caméra est posée sur le sol. À droite, elle accompagne les objets. Rien, dans les distances, ne permet de dire laquelle a raison.</p>
</div>

À droite, plus besoin de masses. Le marteau et la plume flottent, et c'est le même sol qui les rejoint tous les deux. L'égalité des deux masses n'est plus un miracle, c'est une évidence.

<h2 id="deux-cabines" class="rel-num">Quatre cabines, deux sensations</h2>

Einstein raconte avoir eu en 1907 «&nbsp;l'idée la plus heureuse&nbsp;» de sa vie&nbsp;: un homme qui tombe d'un toit **ne sent pas son poids**. Pour lui, pendant la chute, il n'y a plus de pesanteur. Enfermons-nous donc dans une cabine sans fenêtre, et essayons de deviner où nous sommes.

<div class="dyn-fig">
<div class="fig-titre">Une cabine sans fenêtre</div>
<div class="ge-cabines"></div>
<p class="dyn-cap">Cachez l'extérieur, puis essayez de dire quelle cabine est près de la Terre.</p>
</div>

Quand vous pesez, vous êtes peut-être posé sur Terre, ou peut-être dans une fusée qui accélère loin de tout. Quand vous flottez, vous tombez peut-être, ou peut-être dérivez-vous entre les étoiles. Aucune expérience faite dans la cabine ne tranche.

<div class="bloc bloc-prop"><div class="bloc-titre">Principe d'équivalence</div>


Dans une cabine assez petite, et pendant un temps assez court, un champ de pesanteur et une accélération sont **indiscernables**. Tomber librement, c'est comme flotter loin de tout&nbsp;: la relativité restreinte s'y applique telle quelle.


</div>

Les mots «&nbsp;assez petite&nbsp;» et «&nbsp;assez court&nbsp;» ont l'air d'une précaution de juriste. Ils contiennent en fait toute la suite.

<h2 id="la-lumiere-tombe" class="rel-num">Donc la lumière tombe</h2>

Le principe se transforme en machine à prédictions. Pour savoir ce que fait la gravité, remplacez-la par une fusée, et regardez.

La lumière n'a pas de masse. Newton hésite&nbsp;: la force est nulle, la résistance aussi, et l'accélération vaut zéro divisé par zéro. Einstein, lui, n'hésite pas. Envoyons un éclair à travers une cabine qui accélère.

<div class="dyn-fig">
<div class="fig-titre">Le plancher vient à la lumière</div>
<div class="ge-photon"></div>
<p class="dyn-cap">Dehors, l'éclair file tout droit pendant que la cabine prend de la vitesse. Dedans, on le voit tomber. Mettez l'accélération à zéro&nbsp;: la courbe disparaît.</p>
</div>

Puisque la lumière tombe dans la fusée, **elle doit tomber aussi près de la Terre**. Elle tombe comme tout le reste, de 4,9 mètres pendant la première seconde. Mais en une seconde elle a déjà parcouru 300 000 kilomètres, et la Terre est loin. Il faudra le Soleil, et une éclipse, pour [voir l'effet](../tests/#la-lumiere-devie-deux-fois-plus).

La chaîne FloatHeadPhysics refait ce chemin, à partir du livre de Lewis Epstein, *Relativity Visualized*&nbsp;: [pourquoi la gravité courbe la lumière, même sans masse](https://www.youtube.com/watch?v=05jFhuRs-w0) (vidéo, en anglais).

<h2 id="le-temps-aussi" class="rel-num">Et le temps ralentit vers le bas</h2>

Deuxième prédiction. Dans la fusée, une horloge placée au plancher envoie un éclair par seconde vers le plafond. Pendant que l'éclair monte, le plafond prend de la vitesse et s'enfuit. Chaque éclair a un peu plus de retard que le précédent. En haut, on les reçoit donc **trop espacés**, et l'on conclut que l'horloge du bas retarde.

Par équivalence, c'est vrai aussi dans une maison. **On vieillit moins vite à la cave qu'au grenier.** Pour une hauteur $h$, l'écart relatif vaut

<p>$$\frac{\Delta t_{\text{haut}}-\Delta t_{\text{bas}}}{\Delta t_{\text{bas}}}\approx\frac{gh}{c^2}$$</p>

soit un dix-millionième de milliardième par mètre. C'est infime, et pourtant mesuré&nbsp;: les horloges optiques le voient aujourd'hui sur quelques centimètres, et même sur un millimètre.

<div class="bloc bloc-ex"><div class="bloc-titre">Cette idée a déjà sa page</div>


Un temps qui traîne vers le bas suffit à faire tomber une pomme. C'est la plus belle intuition d'Epstein, et elle est racontée pas à pas sur la page [Espace et temps propre](../../relatres/temps-propre/#pourquoi-une-pomme-tombe)&nbsp;: [la lumière qui traîne](../../relatres/temps-propre/#parce-que-la-lumière-tombe), [les éclairs dans la fusée](../../relatres/temps-propre/#parce-que-le-plancher-vient-à-la-rencontre-des-éclairs), [le cône et les deux fourmis](../../relatres/temps-propre/#pourquoi-un-cône-deux-fourmis-font-la-course), et [la voiture qui descend en roulant droit](../../relatres/temps-propre/#pourquoi-on-descend-une-voiture-qui-roule-droit).


</div>

<h2 id="le-sol-qui-monte" class="rel-num">Le sol monte, mais la Terre ne gonfle pas</h2>

Un accéléromètre ne ment pas. Celui de votre téléphone, posé sur la table, indique 9,8 m/s² **vers le haut**. Lâchez-le, et il indique zéro. C'est donc bien le sol qui accélère, et la pomme qui ne fait rien.

L'objection est immédiate. Si le sol monte à Paris et monte aussi en Nouvelle-Zélande, de l'autre côté du globe, la Terre devrait exploser. Pourquoi les deux sols ne s'éloignent-ils pas&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Deux sols qui se tournent le dos</div>
<div class="ge-antipodes"></div>
<p class="dyn-cap">Le temps monte. À gauche, l'espace-temps découpé et posé à plat&nbsp;: les deux sols s'écartent. À droite, on recolle les bords. Chaque sol braque sans cesse vers l'extérieur, et reste pourtant à la même distance de l'autre. La forme recollée se tourne à la souris ou au doigt.</p>
</div>

Sur une feuille plate, deux sols qui accélèrent dos à dos s'éloignent forcément. **Mais l'espace-temps n'est pas une feuille plate.** Sur une surface courbe, on peut braquer sans arrêt et rester à la même place, comme un avion qui suit un parallèle du globe doit sans cesse tourner un peu pour ne pas dériver vers l'équateur. Accélérer sans aller nulle part, voilà ce que la courbure permet. La version d'Epstein est [par ici](../../relatres/temps-propre/#cest-le-sol-qui-monte).

Une autre vidéo de FloatHeadPhysics raconte exactement cela&nbsp;: [comment une masse courbe le temps](https://www.youtube.com/watch?v=OpOER8Eec2A), et pourquoi le sol monte sans que la Terre grossisse.

<h2 id="ce-que-la-chute-n-efface-pas" class="rel-num">Ce que la chute libre n'efface pas</h2>

Reprenons les mots «&nbsp;assez petite&nbsp;». Dans une **grande** cabine en chute libre, les billes du bas sont plus près de la Terre, donc plus attirées que celles du haut. Celles de gauche et de droite tombent vers le centre, donc l'une vers l'autre.

<div class="dyn-fig">
<div class="fig-titre">Une cabine trop grande</div>
<div class="ge-marees"></div>
<p class="dyn-cap">À gauche, la cabine et ses billes tombent vers la Terre. À droite, la même scène vue de la cabine. Réduisez la cabine&nbsp;: l'effet devient imperceptible, mais jamais nul.</p>
</div>

Les billes n'étaient reliées par rien et partaient immobiles. Une fois en chute libre, elles devraient flotter ensemble. Or leur nuage **s'allonge vers la Terre et se pince sur les côtés**. C'est l'effet de marée, celui qui soulève les océans.

Voilà enfin la différence entre la gravité et une fusée. Dans une fusée, on efface tout en coupant les moteurs. Près d'une masse, la chute libre efface la pesanteur, **mais pas les marées**. Ce qui reste quand on a tout effacé, c'est cela, la vraie gravité.

Et ce reste a une forme familière. Des voyageurs partent en ligne droite, côte à côte, et leur distance change toute seule. C'est ce qui arrive à deux explorateurs qui quittent l'équateur plein nord, et finissent par se cogner au pôle. Aucune force ne les a rapprochés. **C'est la surface qui est courbe.**

<div class="bloc bloc-theo"><div class="bloc-titre">L'idée centrale</div>


La pesanteur que l'on ressent dépend du point de vue. Les marées, non. La gravité n'est donc pas une force, c'est la **courbure de l'espace-temps**, et les marées sont la façon dont on la voit.


</div>

Il reste à transformer cette phrase en théorie. Il faut d'abord savoir mesurer des distances sur une carte déformée&nbsp;: c'est le rôle de [la métrique](../metrique/).

## À retenir

1. Tous les corps tombent ensemble. **Le plus simple est qu'ils ne tombent pas**, et que le sol monte.
2. Dans une petite cabine, pesanteur et accélération sont indiscernables.
3. Pour deviner ce que fait la gravité, on la remplace par une fusée. La lumière tombe, et le temps ralentit vers le bas.
4. Le sol accélère sans cesse vers l'extérieur sans que la Terre gonfle, parce que l'espace-temps est courbe.
5. La chute libre efface la pesanteur, **mais pas les marées**. Les marées sont la courbure.

La version détaillée, avec les calculs, est dans [mes notes, partie 1 (PDF)](http://cordier-phychi.toile-libre.org/phy/Relativite_files/Partie%201.pdf).

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relatge/outils.js"></script>
<script src="/js/relatge/equivalence.js"></script>
<script type="module" src="/js/relatge/espace.js"></script>

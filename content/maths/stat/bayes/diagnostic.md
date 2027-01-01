+++
title = "Diagnostiquer"
date = 2026-12-31T12:00:00+01:00
weight = 4
csscommun = ["maths.css", "dyn.css", "tqc.css", "bayes.css"]
+++

# Diagnostiquer

Un test positif, un message suspect, un accusé, une épave au fond de l'océan. Quatre enquêtes, et toujours le même calcul.

## Inférence bayésienne et diagnostic médical

Voici la question que le psychologue Gerd Gigerenzer a posée à 160 gynécologues en activité.

<div class="by-carton">

Une femme de 50 ans, sans symptôme, passe une mammographie de routine. L'examen est positif.

À cet âge, 1&nbsp;% des femmes ont un cancer du sein. Le test détecte 90&nbsp;% des cancers. Il se trompe chez 9&nbsp;% des femmes qui n'en ont pas.

Sur dix femmes dont le test est positif, combien sont malades&nbsp;?

</div>

La réponse la plus fréquente a été&nbsp;: neuf. Un médecin sur cinq seulement a trouvé. Faisons passer le test à mille femmes.

<div class="dyn-fig">
<div class="fig-titre">Mille femmes passent le test</div>
<div class="by-depistage"></div>
<p class="dyn-cap">En prune, les malades&nbsp;; en bleu, les bien portantes. Devinez le résultat avant chaque changement.</p>
</div>

Dix femmes sont malades, et neuf sont détectées. Mais 990 ne le sont pas, et le test en inquiète 89 pour rien. Parmi les 98 tests positifs, il y a donc 9 malades&nbsp;: **environ une sur dix**.

La maladie est rare. Les erreurs du test sur la foule des bien portantes noient ses succès sur la poignée de malades. L'autre moitié de l'histoire est plus gaie&nbsp;: un test négatif est presque une certitude.

<div class="bloc bloc-def">
<div class="bloc-titre">Les mots du médecin</div>

- La **prévalence** est la part de malades dans la population. C'est la probabilité *a priori*.
- La **sensibilité** est la part des malades déclarés positifs. Un test sensible manque peu de malades.
- La **spécificité** est la part des bien portants déclarés négatifs. Un test spécifique accuse peu à tort.

</div>

La version parieur se calcule de tête. Le facteur de Bayes d'un test positif vaut
$$\frac{\text{sensibilité}}{1 - \text{spécificité}} = \frac{0{,}90}{0{,}09} = 10.$$

La cote était de 1 contre 99. Elle passe à 10 contre 99, soit une chance sur onze environ. Un second test **indépendant**, positif lui aussi, la porterait à 100 contre 99&nbsp;: une chance sur deux. En pratique, refaire le même examen n'est pas indépendant du premier, car ce qui a trompé le test une fois peut le tromper encore.

<div class="encadre">
<div class="encadre-titre">Un test met à jour</div>

Un test ne dit pas si l'on est malade. Il ne donne même pas la probabilité de l'être. Il la **met à jour**. La même mammographie positive n'a pas le même sens chez une femme sans symptôme et chez une femme qui a senti une grosseur&nbsp;: l'a priori n'est pas le même.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Compter des femmes, pas des pourcentages</div>

Avant la conférence de Gigerenzer, 21&nbsp;% des médecins répondaient bien. Une heure plus tard, ils étaient 87&nbsp;%. Il ne leur avait pas appris le théorème de Bayes. Il leur avait conseillé de remplacer «&nbsp;1&nbsp;%&nbsp;» et «&nbsp;90&nbsp;%&nbsp;» par «&nbsp;10 femmes sur 1&nbsp;000&nbsp;» et «&nbsp;9 sur ces 10&nbsp;». Notre cerveau s'embrouille avec les pourcentages, mais il sait compter des gens.

</div>

<details class="exercice">
<summary class="exercice-titre">À vous</summary>

1. La prévalence passe à 10&nbsp;%. Que devient la probabilité d'être malade après un test positif&nbsp;?
2. Et si elle tombe à 0,1&nbsp;%&nbsp;?
3. Avec une prévalence de 1&nbsp;%, on porte la spécificité à 99&nbsp;%. Et maintenant&nbsp;?
4. Au premier contrôle d'un aéroport, vaut-il mieux un portique sensible ou spécifique&nbsp;?

*Réponses.* 1. La cote part de 1 contre 9, devient 10 contre 9&nbsp;: 53&nbsp;%. 2. Elle part de 1 contre 999&nbsp;: 1&nbsp;%. 3. Le facteur vaut 90, et la cote devient 90 contre 99&nbsp;: 48&nbsp;%. 4. Sensible&nbsp;: on ne veut manquer aucune arme, quitte à fouiller des sacs pour rien. Un second contrôle, spécifique, fera le tri.

</details>

## Moustiques

Un même moustique peut transmettre la dengue, le chikungunya et le zika. Les symptômes se ressemblent. Un patient a de la fièvre et mal aux yeux, mais pas de courbatures. Sur quoi parier&nbsp;?

<img class="by-photo etroite" src="/bayes/moustique.jpg" alt="Un moustique tigre">

<div class="dyn-fig">
<div class="fig-titre">Trois virus, un patient</div>
<div class="by-moustiques"></div>
<p class="dyn-cap">Touchez la dernière colonne pour répondre oui, non ou «&nbsp;on ne sait pas&nbsp;». On suppose que les symptômes sont indépendants chez une personne infectée.</p>
</div>

Chaque ligne multiplie les trois plausibilités par la probabilité du symptôme, ou de son absence. Puis on ramène le total à 100&nbsp;%. Un symptôme **absent** compte autant qu'un symptôme présent&nbsp;: les courbatures sont presque systématiques avec le chikungunya, et leur absence l'écarte à elle seule.

Ajoutez maintenant l'épidémie. Pour le même patient, au retour d'un pays touché, le chikungunya remonte de 3&nbsp;% à 36&nbsp;%&nbsp;: il redevient un suspect sérieux. «&nbsp;Où étiez-vous en vacances&nbsp;?&nbsp;» est une vraie question médicale.

## Un filtre à courriels

Un filtre antispam fait le même travail. Les symptômes sont des mots.

<div class="dyn-fig">
<div class="fig-titre">Lire comme un filtre</div>
<div class="by-spam"></div>
<p class="dyn-cap">En prune, les mots qui accusent&nbsp;; en bleu, ceux qui innocentent. Les fréquences sont inventées pour l'exemple.</p>
</div>

Personne n'a écrit la liste des mots suspects. Chaque fois que vous signalez un message, le filtre recompte les mots des deux dossiers. Il apprend tout seul, et il apprend **votre** courrier. L'un des premiers, iFile, a été publié par Jason Rennie en 1996.

On l'appelle «&nbsp;bayésien naïf&nbsp;», car il traite les mots comme des indices séparés. C'est faux&nbsp;: «&nbsp;joyeux&nbsp;» annonce souvent «&nbsp;anniversaire&nbsp;», et le même indice est alors compté deux fois. Le filtre se croit donc plus sûr qu'il ne devrait. Il classe pourtant très bien, car il suffit de tomber du bon côté du seuil.

## Au tribunal

En 1999, l'Anglaise Sally Clark est jugée pour le meurtre de ses deux bébés, morts à un an d'intervalle. Elle parle de mort subite du nourrisson. Un pédiatre célèbre vient à la barre. Pour une famille comme la sienne, dit-il, une mort subite a 1 chance sur 8&nbsp;543 de se produire. Deux, c'est 1 sur 8&nbsp;543 au carré&nbsp;: **une sur 73 millions**. Elle est condamnée à perpétuité.

Il y a deux erreurs.

La première est de multiplier. Les deux morts ne sont pas indépendantes&nbsp;: une fragilité familiale a pu les favoriser toutes les deux.

La seconde est la plus grave. Une chance sur 73 millions, c'est la probabilité du drame **si elle est innocente**. Ce n'est pas la probabilité qu'elle soit innocente. Gagner au loto est tout aussi improbable, et l'on n'accuse pas chaque gagnant de tricherie. Il fallait peser l'autre explication.

<div class="fig">
<div class="fig-titre">Ce que le jury a entendu, et ce qu'il fallait comparer</div>
<svg viewBox="0 0 460 250" role="img" aria-label="Deux balances. La première ne porte qu'un plateau chargé. La seconde compare deux explications rares.">
<g font-size="15" fill="#334155" text-anchor="middle">
<text x="112" y="20" font-weight="600">au procès</text><text x="348" y="20" font-weight="600">selon Bayes</text>
<g stroke="#64748B" stroke-width="4" stroke-linecap="round"><path d="M112 60V205M82 207H142M348 60V205M318 207H378"/><path d="M50 82L174 40M286 52L410 70" stroke="#C2A15A" stroke-width="6"/></g>
<g stroke="#94A3B8" stroke-width="1.5" fill="none"><path d="M50 82L22 142M50 82L78 142M174 40L146 100M174 40L202 100M286 52L258 112M286 52L314 112M410 70L382 130M410 70L438 130"/></g>
<g fill="#E3C98C" stroke="#A98B45" stroke-width="1.5"><path d="M16 142H84Q50 168 16 142Z"/><path d="M140 100H208Q174 126 140 100Z"/><path d="M252 112H320Q286 138 252 112Z"/><path d="M376 130H444Q410 156 376 130Z"/></g>
<rect x="33" y="112" width="34" height="30" rx="5" fill="#0B4F7C"/><rect x="273" y="94" width="26" height="18" rx="4" fill="#970E53"/><rect x="393" y="100" width="34" height="30" rx="5" fill="#0B4F7C"/>
<text x="174" y="92" font-size="20" font-weight="600">?</text>
<g font-size="14"><text x="50" y="186" fill="#0B4F7C">deux morts</text><text x="50" y="203" fill="#0B4F7C">subites</text><text x="174" y="144">personne</text><text x="174" y="161">n'a demandé</text><text x="286" y="156" fill="#970E53">deux</text><text x="286" y="173" fill="#970E53">meurtres</text><text x="410" y="174" fill="#0B4F7C">deux morts</text><text x="410" y="191" fill="#0B4F7C">subites</text></g>
<text x="230" y="240" font-size="14">Les deux explications sont très rares. Seul compte leur rapport.</text>
</g>
</svg>
</div>

Une mère qui tue deux bébés, c'est aussi extrêmement rare. Selon le mathématicien Ray Hill, l'explication naturelle restait la plus plausible. Les chiffres exacts se discutent encore, mais au procès, personne ne les avait demandés. La Royal Statistical Society a protesté publiquement. Sally Clark a été libérée en 2003, après plus de trois ans de prison. Elle ne s'en est jamais remise, et elle est morte en 2007.

<div class="encadre pieges">
<div class="encadre-titre">Sophisme du procureur</div>

«&nbsp;Si l'accusé était innocent, il n'y aurait qu'une chance sur un million d'observer cela. Donc il n'a qu'une chance sur un million d'être innocent.&nbsp;» C'est confondre $P(I\mid H)$ et $P(H\mid I)$. Dans un pays de soixante millions d'habitants, une trace d'ADN partagée par une personne sur un million désigne soixante suspects, pas un coupable.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Henri Poincaré au secours de Dreyfus</div>

L'affaire Dreyfus a eu, elle aussi, son expert en probabilités. Alphonse Bertillon affirmait que certaines coïncidences d'écriture, dans le bordereau, ne pouvaient pas être dues au hasard. En 1904, trois mathématiciens, Henri Poincaré, Gaston Darboux et Paul Appell, examinent ses calculs. Leur rapport explique la différence entre la probabilité d'un effet et celle d'une **cause**&nbsp;: on ne peut pas calculer la seconde sans a priori. Quant aux coïncidences de Bertillon, elles ne prouvent rien. Dreyfus est réhabilité en 1906.

</div>

## Retrouver une épave

Dans la nuit du 1<sup>er</sup> juin 2009, le vol Rio-Paris disparaît dans l'Atlantique. Deux ans de recherches ne donnent rien. Une équipe de statisticiens reprend alors tout&nbsp;: la dernière position connue, la dérive des débris, les accidents comparables. Elle en tire une carte de probabilité. Puis elle y inscrit les recherches ratées, car **ne rien trouver est aussi un indice**.

À vous de chercher.

<div class="dyn-fig">
<div class="fig-titre">Fouiller au bon endroit</div>
<div class="by-epave"></div>
<p class="dyn-cap">Touchez la carte pour plonger. Une zone fouillée sans succès pâlit, sans tomber à zéro&nbsp;: on a pu passer à côté.</p>
</div>

Chaque échec retire de la probabilité ici et la reverse partout ailleurs. Au bout d'un moment, il devient raisonnable de **retourner** dans une zone déjà fouillée.

C'est ce qui s'est passé. Les premières recherches écoutaient les balises des boîtes noires. Le silence avait fait écarter la zone la plus naturelle, près de la dernière position. Les statisticiens ont osé une hypothèse de plus&nbsp;: et si les balises étaient en panne&nbsp;? La zone est remontée aussitôt sur la carte. En avril 2011, l'épave y a été trouvée après une semaine d'exploration, à près de 4&nbsp;000 mètres de fond.

L'[hypothèse endormie](../jaynes/#lhypothèse-endormie) de Jaynes, encore elle.

## Sources

> Gigerenzer, G. et al. «&nbsp;Helping doctors and patients make sense of health statistics&nbsp;», *Psychological Science in the Public Interest* 8, 53-96 (2007).<br>
 Hill, R. «&nbsp;Multiple sudden infant deaths: coincidence or beyond coincidence?&nbsp;», *Paediatric and Perinatal Epidemiology* 18, 320-326 (2004).<br>
 Appell, P., Darboux, G. et Poincaré, H. [Rapport sur l'affaire Dreyfus](https://webhomes.maths.ed.ac.uk/~v1ranick/dreyfus/dreyfusfrench.pdf) (1904).<br>
 Stone, L. D. et al. «&nbsp;[Search for the wreckage of Air France flight AF 447](https://arxiv.org/abs/1405.4720)&nbsp;», *Statistical Science* 29, 69-80 (2014).

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/bayes/outils.js" >}}
{{< script "js/bayes/diagnostic.js" >}}

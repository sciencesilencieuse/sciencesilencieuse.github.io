+++
title = "Le robot de Jaynes"
date = 2026-12-31T12:00:00+01:00
weight = 2
csscommun = ["maths.css", "dyn.css", "tqc.css", "bayes.css"]
+++

# Le robot de Jaynes

Edwin Jaynes était physicien. Il a travaillé pendant des dizaines d'années à un livre immense, resté inachevé à sa mort en 1998&nbsp;: *Probability Theory: The Logic of Science*. Sa thèse tient en une phrase. **Les probabilités ne décrivent pas le hasard, elles décrivent ce que l'on sait.** Cette page suit ses meilleurs exemples.

## Un gentleman masqué

Il est tard. Un policier marche dans une rue vide. Une alarme retentit. De l'autre côté de la rue, la vitrine d'une bijouterie est brisée. Un homme masqué en sort à quatre pattes, avec un sac plein de bijoux. Le policier n'hésite pas une seconde&nbsp;: c'est un voleur.

Mais ce n'est pas une déduction&nbsp;! L'homme est peut-être le bijoutier. Il rentrait d'un bal costumé, sans ses clés. Un camion a projeté un caillou dans la vitrine, et il met sa marchandise à l'abri. Rien de tout cela n'est impossible. C'est seulement très peu plausible.

Le policier a donc raisonné, et bien raisonné, sans suivre la logique du vrai et du faux. Quelles règles a-t-il suivies&nbsp;?

## Quand le monde rétrécit

Partons d'une règle sûre&nbsp;: s'il a plu, le sol est mouillé. La logique classique en tire deux conclusions. Le bon sens en tire quatre.

<div class="dyn-fig">
<div class="fig-titre">S'il a plu, le sol est mouillé</div>
<div class="by-monde"></div>
<p class="dyn-cap">Apprendre quelque chose, c'est effacer les jours qui ne collent plus. Les pointillés marquent les parts de départ.</p>
</div>

Les deux premières conclusions sont certaines. Les deux autres ne le sont pas, et la logique classique les ignore. Pourtant, nous ne vivons que de celles-là. Le même dessin donne les quatre&nbsp;: **la logique est le cas particulier où il ne reste que 0&nbsp;% ou 100&nbsp;%.**

Les théories scientifiques sont logées à la même enseigne. Si la théorie est juste, l'expérience donnera tel résultat. Le résultat est là&nbsp;: la théorie n'est pas prouvée, mais elle est devenue plus plausible. Il est absent&nbsp;: elle est fausse, ou l'expérience est ratée.

## Un robot raisonnable

Jaynes propose de construire un robot qui raisonne dans l'incertain. On ne lui donne aucune formule. On exige seulement trois choses.

1. **Des nombres.** Chaque affirmation reçoit une plausibilité, représentée par un nombre.
2. **Du bon sens.** Si un indice rend une affirmation plus plausible, son nombre augmente, et celui de son contraire diminue.
3. **De la cohérence.** Deux chemins corrects mènent au même résultat. Le robot n'écarte aucune information qui le dérange. À savoir égal, il donne des nombres égaux.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Cox</div>

À un changement d'échelle près, les seules règles qui respectent ces exigences sont celles des probabilités&nbsp;:
$$P(A\text{ et }B) = P(A\mid B)\\,P(B),\qquad P(A) + P(\overline A) = 1.$$

</div>

Le théorème de Bayes en découle aussitôt. Remarquez ce qui n'est **pas** dans la liste&nbsp;: ni dé, ni urne, ni fréquence, ni hasard. Un robot qui raisonnerait autrement finirait par se contredire.

<div class="encadre">
<div class="encadre-titre">Ce que le robot ne fait pas</div>

Il ne décide pas quelles hypothèses examiner, et il n'invente pas l'information qui lui manque. Il tire les conséquences de ce qu'on lui donne. Si on lui donne des sottises, il en tire des sottises, mais de façon impeccable.

</div>

## Peser les indices en décibels

Multiplier des cotes n'est pas naturel. Additionner, si. Il suffit de prendre un logarithme, comme pour le son.

<div class="bloc bloc-def">
<div class="bloc-titre">Plausibilité en décibels</div>

$$e = 10\\,\log\_{10}\big(\text{cote}\big)$$

À 0&nbsp;dB, c'est une chance sur deux. Tous les 10&nbsp;dB, la cote est multipliée par dix. Chaque indice **ajoute** ou retire ses décibels.

</div>

Revenons à la bijouterie. Avant tout indice, disons qu'un passant sur cent mille est un cambrioleur en plein travail&nbsp;: −50&nbsp;dB.

<div class="dyn-fig">
<div class="fig-titre">L'enquête du policier</div>
<div class="by-db"></div>
<p class="dyn-cap">Touchez un indice pour l'ajouter ou le retirer. Les valeurs sont inventées, mais l'addition est exacte.</p>
</div>

Aucun indice ne suffit à lui seul. Ensemble, ils écrasent le doute. Et l'histoire du bal costumé ne sauve pas notre homme, sauf s'il ouvre la porte avec sa clé.

L'échelle montre aussi pourquoi la certitude coûte cher. De 50&nbsp;% à 91&nbsp;%, il faut 10&nbsp;dB. De 99,9&nbsp;% à 99,99&nbsp;%, encore 10&nbsp;dB. **Zéro et cent pour cent sont à l'infini.**

<div class="encadre anecdote">
<div class="encadre-titre">Le ban de Banbury</div>

Alan Turing a eu la même idée pendant la guerre, pour percer Enigma. Il fallait décider si deux messages avaient été chiffrés avec le même réglage, en additionnant de petits indices. Les feuilles perforées servant au calcul étaient imprimées dans la ville de Banbury. L'unité s'appela donc le **ban**, et son dixième, le déciban, est exactement notre décibel. D'après son collègue Jack Good, un déciban est à peu près le plus petit changement de conviction que l'on puisse ressentir.

</div>

## L'hypothèse endormie

Une dame affirme deviner les cartes à distance. Faut-il la croire si elle réussit&nbsp;? Jaynes cite une expérience publiée dans les années 1950. Mrs Stewart devait deviner une carte parmi cinq. Le hasard donne 20&nbsp;% de succès. Elle en a obtenu 25,4&nbsp;%, sur 37&nbsp;100 essais. L'écart semble petit, mais il plaide contre la chance avec plus de 1&nbsp;300 décibels. Aucun a priori raisonnable n'y résiste.

Alors, télépathe&nbsp;? Non, et nous avons raison de ne pas le croire. Voici pourquoi, avec un cas plus simple&nbsp;: quelqu'un annonce le résultat de pile ou face, et ne se trompe jamais.

<div class="dyn-fig">
<div class="fig-titre">Une série trop belle</div>
<div class="by-truc"></div>
<p class="dyn-cap">Trois explications&nbsp;: la chance, un don, un truc. Au départ, le don est à −100&nbsp;dB et le truc à −40&nbsp;dB. Réglez-les selon votre confiance.</p>
</div>

Chaque succès donne 3&nbsp;dB au don. Il en donne autant au truc, qui prédit exactement la même chose. **L'écart entre les deux ne bouge jamais.** Au début, le truc dormait à −40&nbsp;dB et personne n'y pensait. Les succès l'ont réveillé avant de réveiller le don.

Plus les résultats sont extraordinaires, plus ils nous persuadent... qu'il y a une erreur, une fraude ou une carte mal mélangée. Pour rendre le don crédible, il ne faut pas plus de succès. Il faut une expérience où le truc est impossible.

Appuyez maintenant sur «&nbsp;J'avais oublié le truc&nbsp;». Le don l'emporte&nbsp;! **Le robot ne peut pas choisir une hypothèse à laquelle on n'a pas pensé.** Devant une conclusion absurde, la bonne question est&nbsp;: qu'ai-je oublié&nbsp;?

## Pourquoi les mêmes faits nous divisent

On espère que des gens raisonnables, face aux mêmes faits, finiront par s'accorder. Jaynes montre que non, et sans supposer personne de mauvaise foi.

Un journal affirme qu'un médicament est dangereux. Un journal fiable dit vrai neuf fois sur dix. Un journal menteur dit le contraire de la vérité neuf fois sur dix. Tous les lecteurs lisent les mêmes articles, et tous appliquent la formule de Bayes sans une faute.

<div class="dyn-fig">
<div class="fig-titre">Les mêmes articles pour tous</div>
<div class="by-journal"></div>
<p class="dyn-cap">Chaque point est un lecteur. Vers la droite, il croit le journal&nbsp;; vers le haut, il croit au danger. Essayez les trois situations.</p>
</div>

Un article porte à la fois sur le médicament **et** sur le journal. Celui qui se méfiait du journal est rassuré par ses alertes. Celui qui était sûr du médicament perd confiance dans le journal. Partie au hasard, la foule finit alignée. À un bout, ceux qui croient le journal et prennent peur. À l'autre, ceux qui le croient menteur et se rassurent. Chacun raisonne bien, et tient l'autre pour aveugle. Ajouter des articles ne sert plus à rien&nbsp;: c'est la confiance qu'il faudrait réparer.

## Quand on ne sait presque rien

D'où vient l'a priori&nbsp;? Si l'on ne sait rien d'un dé, chaque face reçoit 1/6. Ce n'est pas une propriété du dé. C'est un aveu&nbsp;: je n'ai aucune raison de préférer une face.

Et si l'on sait une seule chose&nbsp;? On a lancé un dé très souvent, et l'on vous dit que la moyenne est 4,5 au lieu de 3,5. Rien de plus. Quelle probabilité donner à chaque face&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Pencher le moins possible</div>
<div class="by-entropie"></div>
<p class="dyn-cap">En violet, la réponse de Jaynes. En orange, un autre dé de même moyenne, qui en dit plus qu'on n'en sait.</p>
</div>

Jaynes répond&nbsp;: parmi toutes les lois qui ont cette moyenne, prenez la plus étalée, celle dont l'**entropie** est la plus grande. Toute autre loi ajoute en douce une information que vous n'avez pas.

Remplacez les faces par des énergies et la moyenne par la température. La même recette donne la [loi de Boltzmann](../../../../physique/phistat/boltzmann/), et avec elle une bonne partie de la physique statistique. Pour Jaynes, l'entropie d'un gaz ne mesure pas son désordre&nbsp;: elle mesure ce que nous ignorons de lui.

## Dans le dé ou dans la tête&nbsp;?

On lance une pièce, on la cache sous la main. Quelle est la probabilité que ce soit pile&nbsp;? La pièce est déjà tombée, il n'y a plus aucun hasard. Celui qui a triché en regardant dit 100&nbsp;%. Vous dites 50&nbsp;%, et vous avez raison tous les deux. La probabilité n'est pas dans la pièce. Prendre son ignorance pour une propriété du monde, c'est ce que Jaynes appelle l'**illusion de la projection de l'esprit**.

Deux écoles se sont disputées là-dessus pendant un siècle. Prenons la phrase «&nbsp;il y a 95&nbsp;% de chances que ce dé soit pipé&nbsp;».

- Pour un **fréquentiste**, elle n'a pas de sens. Le dé est pipé ou il ne l'est pas. Une probabilité est une fréquence sur un très grand nombre d'essais. Il dira plutôt&nbsp;: «&nbsp;un dé équilibré donnerait un résultat aussi étrange moins de 5 fois sur 100, je rejette l'hypothèse&nbsp;». C'est la démarche du [test d'hypothèse](../../testhyp/).
- Pour un **bayésien**, elle a un sens. Le dé ne change pas, c'est moi qui ignore sa nature. Une probabilité mesure ce que je sais, et je la corrige à chaque lancer.

La première réponse porte sur les données, si l'hypothèse était vraie. La seconde porte sur l'hypothèse, sachant les données. C'est souvent la seconde que l'on voulait.

<div class="encadre anecdote">
<div class="encadre-titre">Le pari de Laplace</div>

Vers 1815, Laplace estime la masse de Saturne&nbsp;: 1/3512 de celle du Soleil. Il ajoute qu'il y a 11&nbsp;000 à parier contre 1 que l'erreur est inférieure à un centième. Pour un fréquentiste strict, la phrase est interdite, car Saturne n'a qu'une masse. La valeur moderne est d'environ 1/3498. L'erreur est de 0,4&nbsp;%&nbsp;: Laplace a gagné son pari.

</div>

## Sources

> Jaynes, E. T. *Probability Theory: The Logic of Science*, Cambridge University Press (2003), chapitres 1, 2, 4, 5 et 11.<br>
 Cox, R. T. «&nbsp;Probability, frequency and reasonable expectation&nbsp;», *American Journal of Physics* 14, 1-13 (1946).<br>
 Good, I. J. «&nbsp;Studies in the history of probability and statistics. XXXVII. A. M. Turing's statistical work in World War II&nbsp;», *Biometrika* 66, 393-396 (1979).

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/bayes/outils.js" >}}
{{< script "js/bayes/jaynes.js" >}}

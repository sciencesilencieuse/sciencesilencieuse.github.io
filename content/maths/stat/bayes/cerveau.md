+++
title = "Un cerveau bayésien ?"
date = 2026-12-31T12:00:00+01:00
weight = 5
csscommun = ["maths.css", "dyn.css", "tqc.css", "bayes.css"]
+++

# Un cerveau bayésien&nbsp;?

Vous n'avez jamais vu le monde. Vous n'avez vu que deux petites images plates, floues et tremblantes, au fond de vos yeux. Le reste est une déduction. Ou plutôt, un pari.

## La lumière vient d'en haut

<div class="dyn-fig">
<div class="fig-titre">Creux ou bosses&nbsp;?</div>
<div class="by-bosses"></div>
<p class="dyn-cap">Comptez les creux, puis tournez l'image.</p>
</div>

Un disque clair en haut et sombre en bas peut être une bosse éclairée d'en haut, ou un creux éclairé d'en bas. L'image seule ne permet pas de trancher. Votre cerveau tranche quand même, en un éclair, et sans vous consulter. Il utilise un a priori&nbsp;: la lumière vient d'en haut. C'est vrai depuis que le Soleil existe.

Le psychologue Stanislas Dehaene le résume ainsi&nbsp;: devant des données ambiguës, «&nbsp;le cerveau en reconstruit l'interprétation la plus probable&nbsp;».

## Une illusion raisonnable

Fixez le point entre les deux disques. Lequel défile le plus vite&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Deux disques, une seule vitesse</div>
<div class="by-vitesse"></div>
<p class="dyn-cap">Les bandes avancent exactement à la même allure. En bas, l'explication bayésienne, avec des valeurs choisies pour l'exemple.</p>
</div>

La plupart des gens voient le disque pâle **ralentir**. Est-ce un défaut de l'œil&nbsp;? Yair Weiss, Eero Simoncelli et Edward Adelson ont proposé mieux en 2002&nbsp;: c'est le meilleur pari possible.

Autour de nous, presque tout est immobile ou lent. C'est l'a priori. Quand l'image est nette, la mesure est précise et l'emporte. Quand l'image est pâle, la mesure devient floue, et l'a priori tire vers l'immobilité. Entre les deux, le résultat est un compromis, et **le plus précis des deux tire le plus fort**.

<details class="encadre calcul">
<summary class="encadre-titre">La moyenne pondérée</summary>

Si l'a priori est une gaussienne centrée sur $a$, d'écart-type $\sigma_a$, et la mesure une gaussienne centrée sur $m$, d'écart-type $\sigma_m$, leur produit est encore une gaussienne. Elle est centrée sur
$$\frac{a/\sigma\_a^2 + m/\sigma\_m^2}{1/\sigma\_a^2 + 1/\sigma\_m^2},$$
et son écart-type $\sigma$ vérifie ${1/\sigma^2 = 1/\sigma\_a^2 + 1/\sigma\_m^2}$. Les précisions s'ajoutent&nbsp;: deux informations médiocres en font une meilleure.

</details>

## À huit mois

Une expérimentatrice sort cinq boules d'une boîte fermée&nbsp;: quatre rouges, une blanche. Puis elle ouvre la boîte. Tantôt elle est pleine de rouges, tantôt pleine de blanches.

<img class="by-photo etroite" src="/bayes/bebes.jpg" alt="Une expérimentatrice sort des boules d'une boîte, puis en dévoile le contenu : inattendu à gauche, attendu à droite">

Des bébés de huit mois regardent la scène. Ils fixent plus longtemps la boîte pleine de blanches, comme si elle les étonnait. Ils ont de quoi l'être. Tirer quatre rouges et une blanche arrive 41 fois sur 100 dans une boîte à 80&nbsp;% de rouges, et moins d'une fois sur 100 dans une boîte à 20&nbsp;%.

Ils ne savent ni parler, ni compter. Ils semblent pourtant avoir deviné la boîte d'après le tirage, comme dans [Deviner une boîte sans l'ouvrir](../avis/#deviner-une-boîte-sans-louvrir). Les psychologues discutent encore de ce qu'ils calculent vraiment.

## Prédire, mesurer, corriger

Les machines font le même pari. Un GPS se trompe de quelques mètres à chaque mesure. Pourtant, le point bleu de votre téléphone glisse sagement sur la route.

<div class="dyn-fig">
<div class="fig-titre">Suivre une voiture</div>
<div class="by-gps"></div>
<p class="dyn-cap">Croix orange&nbsp;: les mesures. En violet, la position estimée et son incertitude. Le calcul ignore la route&nbsp;: il ne connaît que l'élan de la voiture.</p>
</div>

Le programme répète trois gestes. Il **prédit** où devrait être la voiture, d'après son élan. Il **mesure**. Il **corrige**, en pesant la prédiction et la mesure selon leur précision. C'est le filtre de Kalman, publié en 1960. Il a guidé les missions Apollo vers la Lune.

Dans le tunnel, il n'y a plus que la prédiction. Le cercle gonfle. À la sortie, une seule mesure suffit à le dégonfler.

Beaucoup de chercheurs pensent que le cerveau travaille ainsi. Il prédit sans cesse ce qu'il va percevoir, et ne s'attarde que sur les **surprises**. On ne sent plus ses vêtements après quelques minutes, mais on remarque aussitôt une marche manquante.

<div class="encadre pieges">
<div class="encadre-titre">Une belle idée, à garder sous surveillance</div>

En choisissant bien l'a priori, on peut donner une explication bayésienne à presque n'importe quel comportement. Une théorie qui explique tout n'explique rien. Les meilleures expériences mesurent donc l'a priori **d'abord**, puis prédisent l'illusion. Et Steve nous l'a rappelé&nbsp;: un cerveau bayésien pour les ombres peut être très mauvais bayésien pour les métiers.

</div>

{{< youtube-plus id="x-2uVNze56s" ratio="16x9" width="640" rounded=true >}}

## Sources

> Weiss, Y., Simoncelli, E. P. et Adelson, E. H. «&nbsp;Motion illusions as optimal percepts&nbsp;», *Nature Neuroscience* 5, 598-604 (2002).<br>
 Xu, F. et Garcia, V. «&nbsp;[Intuitive statistics by 8-month-old infants](https://pmc.ncbi.nlm.nih.gov/articles/PMC2278207)&nbsp;», *PNAS* 105, 5012-5015 (2008).<br>
 Gopnik, A. «&nbsp;[Scientific thinking in young children](https://www.alisongopnik.com/Papers_Alison/Scientific%20Thinking%20in%20young%20Children.pdf)&nbsp;», *Science* 337, 1623-1627 (2012), d'où vient le dessin.<br>
 Dehaene, S. [Cours au Collège de France](https://www.college-de-france.fr/chaire/stanislas-dehaene-psychologie-cognitive-experimentale-chaire-statutaire/annual-summaries).<br>
 Sohn, H. et Narain, D. «&nbsp;[Neural implementations of Bayesian inference](https://neuro.nl/content/uploads/docs/1_222506087_1635319077.pdf)&nbsp;», *Current Opinion in Neurobiology* 70, 121-129 (2021).

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/bayes/outils.js" >}}
{{< script "js/bayes/cerveau.js" >}}

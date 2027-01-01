+++
title = "Inférence bayésienne"
date = 2021-03-06T14:20:50+01:00
weight = 6
chapter = false
csscommun = ["maths.css", "aquarelle.css"]
+++

# Inférence bayésienne

Vous croyez quelque chose. Un indice arrive. **De combien faut-il changer d'avis&nbsp;?** Une formule d'une ligne répond à cette question. Elle sert au médecin, au juge, au filtre antispam et peut-être à votre cerveau. Elle a retrouvé une épave au fond de l'Atlantique, et elle annonce la fin du monde à qui l'emploie sans précaution.

<div class="math-container">
<div class="math-grid">

<div class="math-card c-bleu">
<div class="math-card-head">
<span class="math-icon" aria-hidden="true"><img class="inline" src="/aquarelle/croquis/maths/stat/bayes/avis.svg" alt="" width="120" height="120"></span>
<h3><a href="./avis/">Changer d'avis</a></h3>
</div>
<div class="carte-texte">Un poulet trop confiant, un bibliothécaire qui cultive la terre, et le théorème de Bayes dans un carré.</div>
<div class="theme-subgroup">
<div class="link-list">
  <a href="./avis/#le-poulet-de-russell" class="math-btn">Poulet</a>
  <a href="./avis/#steve-bibliothécaire-ou-agriculteur" class="math-btn">Steve</a>
  <a href="./avis/#le-carré-des-possibles" class="math-btn">Théorème</a>
  <a href="./avis/#bayes-et-cote" class="math-btn">Cotes</a>
</div>
</div>
</div>

<div class="math-card c-magenta">
<div class="math-card-head">
<span class="math-icon" aria-hidden="true"><img class="inline" src="/aquarelle/croquis/maths/stat/bayes/jaynes.svg" alt="" width="120" height="120"></span>
<h3><a href="./jaynes/">Le robot de Jaynes</a></h3>
</div>
<div class="carte-texte">Et si les probabilités n'étaient pas la science du hasard, mais la logique de tous les jours&nbsp;?</div>
<div class="theme-subgroup">
<div class="link-list">
  <a href="./jaynes/#peser-les-indices-en-décibels" class="math-btn">Décibels</a>
  <a href="./jaynes/#lhypothèse-endormie" class="math-btn">Télépathie</a>
  <a href="./jaynes/#pourquoi-les-mêmes-faits-nous-divisent" class="math-btn">Désaccords</a>
  <a href="./jaynes/#dans-le-dé-ou-dans-la-tête" class="math-btn">Dé ou tête&nbsp;?</a>
</div>
</div>
</div>

<div class="math-card c-vert">
<div class="math-card-head">
<span class="math-icon" aria-hidden="true"><img class="inline" src="/aquarelle/croquis/maths/stat/bayes/paradoxes.svg" alt="" width="120" height="120"></span>
<h3><a href="./paradoxes/">Deux enfants, trois portes</a></h3>
</div>
<div class="carte-texte">Deux énigmes où presque tout le monde se trompe, sauf les pigeons.</div>
<div class="theme-subgroup">
<div class="link-list">
  <a href="./paradoxes/#le-paradoxe-des-deux-enfants" class="math-btn">Deux enfants</a>
  <a href="./paradoxes/#problème-de-monty-hall" class="math-btn">Monty Hall</a>
</div>
</div>
</div>

<div class="math-card c-rouge">
<div class="math-card-head">
<span class="math-icon" aria-hidden="true"><img class="inline" src="/aquarelle/croquis/maths/stat/bayes/diagnostic.svg" alt="" width="120" height="120"></span>
<h3><a href="./diagnostic/">Diagnostiquer</a></h3>
</div>
<div class="carte-texte">Un test positif, un message suspect, une mère accusée à tort, une épave introuvable.</div>
<div class="theme-subgroup">
<div class="link-list">
  <a href="./diagnostic/#inférence-bayésienne-et-diagnostic-médical" class="math-btn">Test médical</a>
  <a href="./diagnostic/#un-filtre-à-courriels" class="math-btn">Spams</a>
  <a href="./diagnostic/#au-tribunal" class="math-btn">Tribunal</a>
  <a href="./diagnostic/#retrouver-une-épave" class="math-btn">Épave</a>
</div>
</div>
</div>

<div class="math-card c-violet">
<div class="math-card-head">
<span class="math-icon" aria-hidden="true"><img class="inline" src="/aquarelle/croquis/maths/stat/bayes/cerveau.svg" alt="" width="120" height="120"></span>
<h3><a href="./cerveau/">Un cerveau bayésien&nbsp;?</a></h3>
</div>
<div class="carte-texte">Voir, c'est parier. Des illusions raisonnables, des bébés étonnés et un GPS dans un tunnel.</div>
<div class="theme-subgroup">
<div class="link-list">
  <a href="./cerveau/#la-lumière-vient-den-haut" class="math-btn">Creux et bosses</a>
  <a href="./cerveau/#une-illusion-raisonnable" class="math-btn">Illusion</a>
  <a href="./cerveau/#prédire-mesurer-corriger" class="math-btn">GPS</a>
</div>
</div>
</div>

<div class="math-card c-orange">
<div class="math-card-head">
<span class="math-icon" aria-hidden="true"><img class="inline" src="/aquarelle/croquis/maths/stat/bayes/apocalypse.svg" alt="" width="120" height="120"></span>
<h3><a href="./apocalypse/">L'argument de l'Apocalypse</a></h3>
</div>
<div class="carte-texte">Le numéro de votre maison peut-il annoncer la fin du monde&nbsp;?</div>
<div class="theme-subgroup">
<div class="link-list">
  <a href="./apocalypse/#les-chars-allemands" class="math-btn">Chars</a>
  <a href="./apocalypse/#la-maison-numéro-7" class="math-btn">Maisons</a>
  <a href="./apocalypse/#où-est-lerreur" class="math-btn">L'erreur</a>
</div>
</div>
</div>


</div>
</div>

<div class="encadre">
<div class="encadre-titre">En six phrases</div>

1. Un indice ne crée pas une probabilité&nbsp;: il en **déplace** une.
2. Il la déplace d'autant plus qu'on l'attendait si l'hypothèse est vraie, et qu'on ne l'attendait pas si elle est fausse.
3. Oublier d'où l'on part (combien de bibliothécaires&nbsp;? combien de malades&nbsp;?) fausse tout.
4. La **façon** dont l'indice est arrivé en fait partie.
5. Une hypothèse à laquelle on n'a pas pensé ne peut pas gagner.
6. Celui qui est sûr à 100&nbsp;% ne peut plus rien apprendre.

</div>

Pour aller plus loin, le livre d'Edwin Jaynes, *Probability Theory: The Logic of Science*, est exigeant, drôle et de mauvaise foi envers ses adversaires. Peu de livres de mathématiques changent autant la façon de penser.

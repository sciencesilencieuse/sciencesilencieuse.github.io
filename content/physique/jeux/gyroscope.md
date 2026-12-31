+++
title = "Pousser un objet qui tourne"
date = 2026-12-31T12:00:00+01:00
weight = 1
csscommun = ["maths.css", "dyn.css", "jouets.css"]
+++

# Pousser un objet qui tourne

Une roue de vélo pend au bout d'une ficelle, attachée à une seule extrémité de son axe. Si elle ne tourne pas, elle tombe. Si on l'a lancée, elle reste droite, et son axe se met à tourner lentement à l'horizontale.

<div class="dyn-fig">
<div class="fig-titre">La roue qui ne tombe pas</div>
<div class="jo-gyro"></div>
<p class="dyn-cap">Le poids tire vers le bas (en gris), et l'axe part de côté. En bleu, le moment cinétique $\vec L$ de la roue&nbsp;; en magenta, le moment du poids $\vec{\mathcal M}$. La rotation de la roue est ralentie quatre fois à l'affichage. On tourne la scène à la souris ou au doigt.</p>
</div>

## Une roue faite de satellites

Oublions la roue un instant. Un satellite tourne autour d'une planète. Son orbite est dans un plan, fixé par deux choses&nbsp;: le centre de la planète et la vitesse du satellite.

Au moment où il passe devant nous, donnons-lui un petit coup vers le haut. Ce coup est perpendiculaire à sa vitesse&nbsp;: il ne l'allonge presque pas, il la fait **tourner**. Le satellite est encore au même endroit, mais il part dans une autre direction. Sa nouvelle orbite passe donc par ce point, et elle entoure toujours le centre de la planète. Ces deux points n'ont pas bougé, et la droite qui les joint non plus. **Le plan de l'orbite a pivoté autour de cette droite.**

<div class="dyn-fig">
<div class="fig-titre">Pousser un satellite, puis une roue</div>
<div class="jo-orbites"></div>
<p class="dyn-cap">À chaque passage, une poussée (en vert) fait tourner la vitesse, de la flèche grise à la flèche bleue. Le plan de l'orbite pivote autour de la droite magenta. En gris, les orbites précédentes. Les poussées sont très exagérées. «&nbsp;Une roue&nbsp;» redresse la même scène, le point poussé en haut.</p>
</div>

Où le satellite monte-t-il le plus&nbsp;? Pas là où on l'a poussé, puisque ce point est sur le pivot. Il monte le plus à l'endroit le plus éloigné du pivot, donc **un quart de tour plus loin**.

Remplaçons ce satellite par tout un anneau, et poussons vers le haut chacun de ceux qui passent devant nous. Toutes les orbites pivotent autour de la même droite, et l'anneau s'incline d'un bloc. On peut aussi pousser vers le bas ceux qui passent derrière la planète. Ils vont dans l'autre sens, donc cette poussée opposée fait pivoter l'anneau du même côté.

Une roue est un anneau de ce genre. Les rayons y jouent le rôle de la gravité&nbsp;: ils retiennent chaque morceau de jante autour du centre. Pour la roue pendue à sa ficelle, le poids cherche à la faire basculer&nbsp;: il pousse le haut de la jante vers l'extérieur, et le bas du côté de la ficelle. Le pivot est la droite qui joint le haut et le bas de la roue. Il est **vertical**. La roue ne tombe donc pas, elle tourne autour de la verticale.

La vitesse explique aussi le reste. Si la roue tourne vite, la même poussée dévie à peine une grande vitesse, et l'axe tourne lentement. Si la roue est arrêtée, il n'y a aucune vitesse à dévier&nbsp;: le haut de la jante part simplement là où on le pousse, et la roue tombe.

<div class="encadre anecdote">
<div class="encadre-titre">La valise récalcitrante</div>

On raconte ce canular de plusieurs physiciens, l'Américain Robert Wood et le Français Jean Perrin entre autres. Il enferme dans une valise un lourd volant lancé à toute vitesse et la confie à un porteur. Tant que le porteur va tout droit, rien à signaler. Au premier virage, la valise refuse de le suivre et bascule sur le côté.

C'est la roue de tout à l'heure, les rôles étant échangés. Le porteur pousse pour tourner à plat, et la valise répond de travers, en se couchant.

</div>

## La même histoire en une flèche

Suivre tous les morceaux de la jante est vite pénible. Le moment cinétique $\vec L$ les résume. Pour un satellite, c'est une flèche perpendiculaire au plan de l'orbite&nbsp;: quand le plan pivote, elle pivote avec lui. Pour un objet qui tourne vite, $\vec L$ est couché le long de l'axe de rotation, et il est d'autant plus long que l'objet tourne vite et que sa masse est loin de l'axe.

<div class="bloc bloc-prop">
<div class="bloc-titre">Moment cinétique et moment d'une force</div>

Pendant une petite durée $\mathrm dt$, un moment $\vec{\mathcal M}$ ajoute au moment cinétique une petite flèche dirigée comme lui&nbsp;:

<p>$$\mathrm d\vec L = \vec{\mathcal M}\,\mathrm dt.$$</p>

</div>

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:230px"><p class="sch-h">Roue arrêtée</p><div class="sch-fig" style="--w:230px"><svg viewBox="0 0 230 150" role="img" aria-label="Roue arrêtée : le moment cinétique naît dans la direction du moment du poids"><circle cx="60" cy="95" r="3.5" fill="#334155" stroke="none" stroke-width="1.4"/><line x1="60" y1="95" x2="141" y2="95" stroke="#970E53" stroke-width="2.4" stroke-linecap="round"/><polygon points="150,95 141,98.8 141,91.2" fill="#970E53"/></svg><span class="sch-l" style="left:45.7%;top:74.7%;color:#970E53">$\vec{\mathcal M}\,\mathrm dt$</span><span class="sch-l" style="left:26.1%;top:26.7%;color:#0B4F7C">$\vec L = \vec 0$</span></div><p class="sch-n">la roue se met à tourner autour de $\vec{\mathcal M}$&nbsp;: elle tombe</p></div><div class="sch-card" style="--w:230px"><p class="sch-h">Roue lancée</p><div class="sch-fig" style="--w:230px"><svg viewBox="0 0 230 150" role="img" aria-label="Roue lancée : le petit ajout fait tourner le grand moment cinétique"><circle cx="60" cy="125" r="3.5" fill="#334155" stroke="none" stroke-width="1.4"/><line x1="60" y1="125" x2="60" y2="31" stroke="#0B4F7C" stroke-width="2.8" stroke-linecap="round"/><polygon points="60,22 63.8,31 56.2,31" fill="#0B4F7C"/><line x1="60" y1="125" x2="93" y2="33.5" stroke="#0B4F7C" stroke-width="2.8" stroke-linecap="round"/><polygon points="96,25 96.5,34.7 89.4,32.2" fill="#0B4F7C"/><line x1="62" y1="20" x2="87" y2="20" stroke="#970E53" stroke-width="2.2" stroke-linecap="round"/><polygon points="95,20 87,23.4 87,16.6" fill="#970E53"/><path d="M60 80A45 45 0 0 1 75.3 82.6" fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg><span class="sch-l e" style="left:20.0%;top:48.0%;color:#0B4F7C">$\vec L$</span><span class="sch-l s" style="left:40.0%;top:46.7%;color:#0B4F7C">$\vec L + \mathrm d\vec L$</span><span class="sch-l s" style="left:44.3%;top:8.0%;color:#970E53">$\vec{\mathcal M}\,\mathrm dt$</span></div><p class="sch-n">l'axe tourne vers $\vec{\mathcal M}$, sans tomber</p></div></div><p class="schema-cap">Le même petit ajout $\vec{\mathcal M}\,\mathrm dt$, vu de dessus. Ajouté à rien, il fait basculer la roue. Ajouté à un grand moment cinétique $\vec L$, il ne fait que le dévier.</p></div>

Une longue flèche se dévie lentement&nbsp;: plus la roue tourne vite, plus son axe pivote doucement. Ce mouvement lent de l'axe s'appelle la **précession**. On le retrouve dans [la toupie tippe-top](../tippe-top/), [le disque d'Euler](../disque-euler/) et [la Powerball](../powerball/), avec une seule question à chaque fois&nbsp;: quelle force pousse, et où&nbsp;? (Le moment d'une force est expliqué dans [L'origine du moment d'une force](../../meca/couple/).)

<div class="encadre anecdote">
<div class="encadre-titre">La toupie d'<em>Inception</em></div>

Dans le film de Christopher Nolan (2010), Cobb lance une petite toupie pour savoir s'il rêve&nbsp;: dans un rêve, elle ne tombe jamais. Au dernier plan, elle tourne, semble vaciller, et l'écran devient noir.

La physique a son avis sur ce frémissement. Le frottement raccourcit peu à peu la flèche $\vec L$, alors que le poids pousse toujours autant. L'axe se dévie donc de plus en plus vite et de plus en plus loin&nbsp;: une toupie qui vacille est une toupie qui va tomber. Reste à savoir si elle vacille, et Nolan a coupé juste à temps.

</div>

L'image des satellites est celle de VSauce, qui en fait une très belle démonstration&nbsp;:

{{< youtube-plus id="XHGKIzCcVa0" ratio="16x9" width="600px" rounded=true shadow=true >}}

<div class="encadre anecdote">
<div class="encadre-titre">Quatre roues pour tourner une station</div>

La station spatiale internationale s'oriente sans brûler de carburant, grâce à quatre gyroscopes. Chacun contient une roue d'une centaine de kilos, lancée à 6&nbsp;600 tours par minute. Des moteurs électriques poussent sur l'axe de ces roues, qui répondent de travers, et c'est ce moment qui fait pivoter plus de 400&nbsp;tonnes. Le courant vient des panneaux solaires.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le professeur qui voulait alléger les roues</div>

Le 8 novembre 1974, l'ingénieur Eric Laithwaite, pionnier du moteur linéaire, donne une conférence à la Royal Institution de Londres. Il soulève d'une main, au bout d'une tige, une lourde roue qu'il ne peut pas lever ainsi à l'arrêt. Il en conclut que les gyroscopes échappent aux lois de Newton. La conférence fait scandale, et son texte, recalé par les relecteurs, ne sera pas publié par l'institution.

La roue n'a pourtant rien perdu de son poids, et une balance sous ses pieds l'aurait montré. À l'arrêt, le plus dur n'est pas de porter la roue, c'est d'empêcher la tige de basculer. Lancée, la roue ne bascule plus, elle tourne autour de lui, et il suffit d'accompagner ce mouvement pour qu'elle monte. Laithwaite a fini par admettre que Newton suffisait.

</div>

## Sources

> Royal Institution, «&nbsp;[The gyroscope, an engineer and the Christmas Lectures](https://www.rigb.org/explore-science/explore/blog/gyroscope-engineer-and-christmas-lectures)&nbsp;», pour la conférence de Laithwaite.<br>
 «&nbsp;[Rotating wheel in suitcase](https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/28.63.html)&nbsp;», université de Californie à Santa Barbara, sur les versions du canular de la valise.<br>
 Article «&nbsp;[Control moment gyroscope](https://en.wikipedia.org/wiki/Control_moment_gyroscope)&nbsp;» de Wikipédia.

{{< script "js/dynsys.js" >}}
{{< script "js/jouets.js" "module" >}}

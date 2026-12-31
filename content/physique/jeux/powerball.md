+++
title = "La Powerball"
date = 2026-12-31T12:00:00+01:00
weight = 5
csscommun = ["maths.css", "dyn.css", "jouets.css"]
+++

# La Powerball

Une balle qui tient dans la main, avec à l'intérieur un rotor lourd. On le lance avec une ficelle ou d'un coup de pouce, puis on fait des petits cercles avec le poignet. La balle se met à gronder, le rotor dépasse les 10&nbsp;000 tours par minute, et la main peine à la tenir. Pourtant, **rien ne relie la main au rotor**. Ni moteur, ni pile, ni engrenage.

## Un axe prisonnier d'une gorge

Le rotor tourne sur un axe dont les deux bouts sont logés dans une gorge circulaire, creusée tout autour de la coque. L'axe a donc deux libertés&nbsp;: tourner sur lui-même, comme une roue, et pivoter dans la gorge, comme l'aiguille d'une montre. Une bague légère, qui glisse dans la gorge, garde ses deux bouts face à face.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:360px"><svg viewBox="0 0 360 230" role="img" aria-label="Coupe d'une Powerball : le rotor, son axe, et la gorge de la coque"><circle cx="180" cy="115" r="104" fill="#EEF5FB" stroke="#7C93AB" stroke-width="2"/><path d="M134 63A70 70 0 0 1 226 63L226 167A70 70 0 0 1 134 167z" fill="#E8795F" stroke="#D9503A" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><rect x="80" y="97" width="24" height="10" rx="2" fill="#94A3B8"/><rect x="80" y="123" width="24" height="10" rx="2" fill="#94A3B8"/><rect x="256" y="97" width="24" height="10" rx="2" fill="#94A3B8"/><rect x="256" y="123" width="24" height="10" rx="2" fill="#94A3B8"/><rect x="83" y="109" width="194" height="12" rx="6" fill="#334155"/><line x1="268" y1="53" x2="268" y2="86" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><polygon points="268,95 264.2,86 271.8,86" fill="#006C65"/><line x1="92" y1="177" x2="92" y2="144" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><polygon points="92,135 95.8,144 88.2,144" fill="#006C65"/><line x1="286" y1="115" x2="327" y2="115" stroke="#0B4F7C" stroke-width="3" stroke-linecap="round"/><polygon points="336,115 327,118.8 327,111.2" fill="#0B4F7C"/><line x1="280" y1="128" x2="308" y2="163" stroke="#64748B" stroke-width="1.2" stroke-linecap="round"/><line x1="106" y1="109" x2="52" y2="67" stroke="#64748B" stroke-width="1.2" stroke-linecap="round"/></svg><span class="sch-l" style="left:87.2%;top:43.0%;color:#0B4F7C">$\vec L$</span><span class="sch-l e" style="left:72.2%;top:30.0%;color:#006C65">$\vec N$</span><span class="sch-l s" style="left:27.8%;top:70.9%;color:#006C65">$-\vec N$</span><span class="sch-l" style="left:50.0%;top:64.8%;color:#fff">rotor</span><span class="sch-l s" style="left:86.1%;top:75.2%;color:#64748B">gorge</span><span class="sch-l e" style="left:13.3%;top:24.8%;color:#64748B">axe</span></div></div><p class="schema-cap">La balle en coupe. Les deux bouts de l'axe sont logés dans une gorge qui fait le tour de la coque, un peu plus haute que l'axe n'est épais. Quand on penche la coque, un bout appuie sous le bord du haut, l'autre sur le bord du bas.</p></div>

## De la main au rotor, en trois temps

1. **La main penche la coque.** La gorge veut entraîner l'axe&nbsp;: son bord du haut appuie sur un bout, son bord du bas sur l'autre. C'est un moment, qui cherche à basculer l'axe.
2. **L'axe répond de travers.** Le rotor tourne vite, donc l'axe ne bascule pas&nbsp;: il part de côté, comme celui de [la roue suspendue](../gyroscope/). Et de côté, c'est justement la direction où la gorge le laisse libre. Il se met à y pivoter.
3. **En pivotant, l'axe roule.** Ses bouts avancent dans la gorge en étant plaqués contre un bord. Ils y roulent comme des roues sur un rail, et c'est ce roulement qui entraîne le rotor.

Un détail pourrait tout gâcher. Quand l'axe pivote, ses deux bouts partent en sens opposés, donc ils devraient rouler en sens opposés et se contrarier. Mais l'un roule **sous** le bord du haut et l'autre **sur** le bord du bas. Les deux inversions se compensent.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:210px"><p class="sch-h">Bout de droite</p><div class="sch-fig" style="--w:210px"><svg viewBox="0 0 210 150" role="img" aria-label="Un bout de l'axe vu de face, qui roule contre un bord de la gorge"><rect x="8" y="20" width="194" height="14" fill="#94A3B8"/><rect x="8" y="118" width="194" height="14" fill="#94A3B8"/><circle cx="105" cy="70" r="36" fill="#475569" stroke="none" stroke-width="1.4"/><line x1="105" y1="70" x2="127.4" y2="41.8" stroke="#FFF1DC" stroke-width="2.4" stroke-linecap="round"/><path d="M115 87.3L116.9 86.1L118.6 84.6L120.2 83L121.6 81.2L122.7 79.2L123.7 77.2L124.4 75L124.8 72.8L125 70.5L124.9 68.3L124.6 66L124 63.8L123.2 61.7L122.1 59.7L120.9 57.8L119.4 56.1L117.7 54.6L115.9 53.2L113.9 52.1L111.8 51.2L109.7 50.6L107.4 50.1L105.2 50L102.9 50.1L100.7 50.5L98.5 51.1L96.4 51.9L94.4 53L92.5 54.3L90.9 55.9L89.3 57.5L88 59.4L86.9 61.4L86.1 63.5L85.5 65.7L85.1 67.9L85 70.2L85.1 72.4" fill="none" stroke="#F0B45A" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="84.7" y1="68.5" x2="84.8" y2="69" stroke="#F0B45A" stroke-width="2.2" stroke-linecap="round"/><polygon points="86.2,76.8 81.5,69.6 88.1,68.4" fill="#F0B45A"/><line x1="149" y1="70" x2="180" y2="70" stroke="#0B4F7C" stroke-width="2.6" stroke-linecap="round"/><polygon points="189,70 180,73.8 180,66.2" fill="#0B4F7C"/><circle cx="105" cy="34" r="4.5" fill="#006C65" stroke="none" stroke-width="1.4"/></svg></div><p class="sch-n">il roule vers la droite, sous le bord du haut</p></div><div class="sch-card" style="--w:210px"><p class="sch-h">Bout de gauche</p><div class="sch-fig" style="--w:210px"><svg viewBox="0 0 210 150" role="img" aria-label="Un bout de l'axe vu de face, qui roule contre un bord de la gorge"><rect x="8" y="20" width="194" height="14" fill="#94A3B8"/><rect x="8" y="118" width="194" height="14" fill="#94A3B8"/><circle cx="105" cy="82" r="36" fill="#475569" stroke="none" stroke-width="1.4"/><line x1="105" y1="82" x2="127.4" y2="53.8" stroke="#FFF1DC" stroke-width="2.4" stroke-linecap="round"/><path d="M115 99.3L116.9 98.1L118.6 96.6L120.2 95L121.6 93.2L122.7 91.2L123.7 89.2L124.4 87L124.8 84.8L125 82.5L124.9 80.3L124.6 78L124 75.8L123.2 73.7L122.1 71.7L120.9 69.8L119.4 68.1L117.7 66.6L115.9 65.2L113.9 64.1L111.8 63.2L109.7 62.6L107.4 62.1L105.2 62L102.9 62.1L100.7 62.5L98.5 63.1L96.4 63.9L94.4 65L92.5 66.3L90.9 67.9L89.3 69.5L88 71.4L86.9 73.4L86.1 75.5L85.5 77.7L85.1 79.9L85 82.2L85.1 84.4" fill="none" stroke="#F0B45A" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="84.7" y1="80.5" x2="84.8" y2="81" stroke="#F0B45A" stroke-width="2.2" stroke-linecap="round"/><polygon points="86.2,88.8 81.5,81.6 88.1,80.4" fill="#F0B45A"/><line x1="61" y1="82" x2="30" y2="82" stroke="#0B4F7C" stroke-width="2.6" stroke-linecap="round"/><polygon points="21,82 30,78.2 30,85.8" fill="#0B4F7C"/><circle cx="105" cy="118" r="4.5" fill="#006C65" stroke="none" stroke-width="1.4"/></svg></div><p class="sch-n">il roule vers la gauche, sur le bord du bas</p></div></div><p class="schema-cap">Les deux bouts de l'axe, vus tous les deux depuis le bout de droite. L'axe pivote dans la gorge, donc ses bouts partent en sens opposés&nbsp;; comme ils touchent des bords opposés, ils roulent dans le même sens.</p></div>

La main n'a pas à choisir le bon sens. Si elle penche la coque dans l'autre sens, les appuis changent de bord, l'axe pivote à l'envers, et le rotor est encore poussé dans le sens où il tournait déjà.

<div class="dyn-fig">
<div class="fig-titre">Dans la balle</div>
<div class="jo-powerball"></div>
<p class="dyn-cap">Le rotor, son axe et la gorge dans une coque transparente. En vert, les appuis des deux bords&nbsp;; en bleu, le moment cinétique. Les mouvements affichés sont ralentis six fois et l'axe est grossi, donc le rotor tourne moins vite à l'image. Les nombres sont ceux d'une vraie balle, avec des dimensions typiques.</p>
</div>

Trois essais à faire&nbsp;:

- **Rotor arrêté.** On peut agiter la balle, rien ne se passe. Sans moment cinétique, l'axe ne part pas de côté, donc il ne roule pas. C'est pour cela qu'il faut un lanceur.
- **Le poignet suit la balle.** L'axe pivote, et la direction où il faut pencher la coque pivote avec lui&nbsp;: d'où les petits cercles. Le rotor accélère, de plus en plus vite.
- **Le poignet joue au métronome.** La main impose sa cadence. Si on augmente doucement, le rotor suit. Si on va trop vite d'un coup, l'axe ne suit plus, les poussées tombent à contretemps et le rotor ralentit. Avec une vraie balle, on le sent aussitôt&nbsp;: elle cesse de résister.

## Pourquoi elle devient si dure à tenir

<div class="bloc bloc-prop">
<div class="bloc-titre">Roulement dans la gorge</div>

Un axe dont les bouts ont pour rayon $r$ roule dans une gorge de rayon $R$. Si le rotor tourne à la vitesse $\omega$ et pivote dans la gorge à la vitesse $\Omega$,

<p>$$r\,\omega = R\,\Omega.$$</p>

Avec un moment d'inertie $I$, la main doit fournir le moment

<p>$$\mathcal M = I\omega\,\Omega = \frac rR\,I\omega^2.$$</p>

</div>

La première formule dit que le bout de l'axe parcourt, en roulant, le même chemin que le long de la gorge. Avec $r \approx 0{,}7$&nbsp;mm et $R\approx 27$&nbsp;mm, le rotor fait une quarantaine de tours pendant que l'axe en fait un. Un poignet qui tourne à 4&nbsp;tours par seconde entretient ainsi un rotor à presque 10&nbsp;000 tours par minute.

La seconde vient de [la précession](../gyroscope/#la-même-histoire-en-une-flèche)&nbsp;: pour faire pivoter à la vitesse $\Omega$ un moment cinétique $I\omega$, il faut un moment $I\omega\\,\Omega$. Comme $\Omega$ grandit avec $\omega$, **l'effort augmente comme le carré de la vitesse**. Pour un petit rotor ($I\approx 6\cdot10^{-5}$&nbsp;kg·m²) à 10&nbsp;000 tours par minute, il atteint 1,6&nbsp;N·m, soit plus de 3&nbsp;kg tenus à 5&nbsp;cm du poignet, dans une direction qui change sans cesse. C'est ce qui en fait un appareil de musculation.

<details class="encadre">
<summary class="encadre-titre">Où passe l'énergie</summary>

Appelons $\omega_c$ la vitesse à laquelle la main incline la coque, dans la bonne direction. Elle exerce le moment $\mathcal M$ autour de l'axe de cette inclinaison, donc fournit la puissance $\mathcal M\\,\omega_c$. Si rien ne glisse, tout va au rotor&nbsp;:

<p>$$\frac{\mathrm d}{\mathrm dt}\left(\tfrac12 I\omega^2\right) = \frac rR\,I\omega^2\,\omega_c \qquad\text{donc}\qquad \frac{\mathrm d\omega}{\mathrm dt} = \frac rR\,\omega_c\,\omega.$$</p>

L'accélération est proportionnelle à la vitesse déjà acquise&nbsp;: un rotor arrêté le reste. Et si la main décrit des cercles au rythme de l'axe, $\omega_c$ augmente aussi avec $\omega$, d'où l'emballement.

La force qui accélère le rotor est le frottement de la gorge sur les bouts de l'axe. Le même calcul donne le rapport de cette force à l'appui&nbsp;: il vaut $\omega_c/\Omega$, soit simplement l'inclinaison de la coque, en radians, quand la main décrit un cône. Au-delà de 15° environ, avec un coefficient de frottement voisin de 0,3, l'axe se met à patiner et pencher davantage n'apporte plus grand-chose. Une goutte d'huile dans la gorge rendrait la balle inutilisable. L'animation ne tient pas compte de ce patinage.
</details>

<div class="encadre anecdote">
<div class="encadre-titre">Un brevet pour une balle qui gigote</div>

Archie Mishler, de l'Oregon, fait breveter ce gyroscope en 1973. Son texte décrit fort bien le caractère de la bête. Tenue mollement, du bout des doigts, elle se calme. Mais si on la serre pour l'immobiliser, on la penche toujours un peu sans le vouloir, elle répond de travers, la main résiste, et la voilà repartie. Plus on veut la tenir tranquille, plus elle gigote.

On se dispute encore à son sujet. En 2025, un bandeau de l'article anglais de Wikipédia prévenait que l'explication par le frottement était fausse. Il est pourtant facile de vérifier que le frottement compte&nbsp;: il suffit d'huiler la gorge.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le record du poignet</div>

Le fabricant de la Powerball annonce un record de 17&nbsp;015 tours par minute, détenu par le Grec Akis Kritsinelis. C'est plus que le régime autorisé d'un moteur de Formule&nbsp;1, limité à 15&nbsp;000. Comme l'effort croît avec le carré de la vitesse, il faudrait tenir presque trois fois plus qu'à 10&nbsp;000 tours, soit autour de 9&nbsp;kg à 5&nbsp;cm du poignet.

</div>

## Sources

> Heyda, P. G. «&nbsp;Roller ball dynamics revisited&nbsp;», *American Journal of Physics* 70 (10), 1049-1051 (2002).<br>
 Gulick, D. W. et O'Reilly, O. M. «&nbsp;On the dynamics of the Dynabee&nbsp;», *Journal of Applied Mechanics* 67 (2), 321-325 (2000).<br>
 Mishler, A. L. «&nbsp;[Gyroscopic device](https://patents.google.com/patent/US3726146A/en)&nbsp;», brevet américain 3&nbsp;726&nbsp;146 (1973).<br>
 Article «&nbsp;[Gyroscopic exercise tool](https://en.wikipedia.org/wiki/Gyroscopic_exercise_tool)&nbsp;» de Wikipédia, pour l'histoire du jouet.

{{< script "js/dynsys.js" >}}
{{< script "js/jouets.js" "module" >}}

+++
title = "Curiosités"
date = 2021-03-06T14:20:50+01:00
weight = 8
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.dyn-btns button[aria-pressed="true"]
{
    background: #004D80;
    color: #fff;
}
.jo-image
{
    display: block;
    width: 100%;
    max-width: 600px;
    margin: 1.4em auto 0.4em;
    border-radius: 12px;
}
.jo-image.etroite { max-width: 300px; }
.video-shortcode
{
    display: block;
    width: 100%;
    max-width: 800px;
    height: auto;
    margin: 1.4em auto;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
    .bloc, .encadre { padding-left: 0.8em; padding-right: 0.8em; }
}
</style>

# Curiosités

Cinq jouets qui ont l'air de désobéir. Une toupie se met sur la tête, un galet refuse de tourner dans un sens, un disque accélère en s'arrêtant, une balle se lance toute seule quand on la secoue bien, un oiseau de verre boit sans fin. Tous obéissent, bien sûr, et chacun montre une loi de la physique mieux qu'un long exposé.

Les quatre premiers tournent. On commence donc par ce qui rend si étrange un objet qui tourne.

## Pousser un objet qui tourne

Une roue de vélo pend au bout d'une ficelle, attachée à une seule extrémité de son axe. Si elle ne tourne pas, elle tombe. Si on l'a lancée, elle reste droite, et son axe se met à tourner lentement à l'horizontale.

<div class="dyn-fig">
<div class="fig-titre">La roue qui ne tombe pas</div>
<div class="jo-gyro"></div>
<p class="dyn-cap">Le poids tire vers le bas (en gris), et l'axe part de côté. En bleu, le moment cinétique $\vec L$ de la roue&nbsp;; en magenta, le moment du poids $\vec{\mathcal M}$. La rotation de la roue est ralentie quatre fois à l'affichage. On tourne la scène à la souris ou au doigt.</p>
</div>

### Une roue faite de satellites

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

### La même histoire en une flèche

Suivre tous les morceaux de la jante est vite pénible. Le moment cinétique $\vec L$ les résume. Pour un satellite, c'est une flèche perpendiculaire au plan de l'orbite&nbsp;: quand le plan pivote, elle pivote avec lui. Pour un objet qui tourne vite, $\vec L$ est couché le long de l'axe de rotation, et il est d'autant plus long que l'objet tourne vite et que sa masse est loin de l'axe.

<div class="bloc bloc-prop">
<div class="bloc-titre">Moment cinétique et moment d'une force</div>

Pendant une petite durée $\mathrm dt$, un moment $\vec{\mathcal M}$ ajoute au moment cinétique une petite flèche dirigée comme lui&nbsp;:

<p>$$\mathrm d\vec L = \vec{\mathcal M}\,\mathrm dt.$$</p>

</div>

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:230px"><p class="sch-h">Roue arrêtée</p><div class="sch-fig" style="--w:230px"><svg viewBox="0 0 230 150" role="img" aria-label="Roue arrêtée : le moment cinétique naît dans la direction du moment du poids"><circle cx="60" cy="95" r="3.5" fill="#334155" stroke="none" stroke-width="1.4"/><line x1="60" y1="95" x2="141" y2="95" stroke="#970E53" stroke-width="2.4" stroke-linecap="round"/><polygon points="150,95 141,98.8 141,91.2" fill="#970E53"/></svg><span class="sch-l" style="left:45.7%;top:74.7%;color:#970E53">$\vec{\mathcal M}\,\mathrm dt$</span><span class="sch-l" style="left:26.1%;top:26.7%;color:#0B4F7C">$\vec L = \vec 0$</span></div><p class="sch-n">la roue se met à tourner autour de $\vec{\mathcal M}$&nbsp;: elle tombe</p></div><div class="sch-card" style="--w:230px"><p class="sch-h">Roue lancée</p><div class="sch-fig" style="--w:230px"><svg viewBox="0 0 230 150" role="img" aria-label="Roue lancée : le petit ajout fait tourner le grand moment cinétique"><circle cx="60" cy="125" r="3.5" fill="#334155" stroke="none" stroke-width="1.4"/><line x1="60" y1="125" x2="60" y2="31" stroke="#0B4F7C" stroke-width="2.8" stroke-linecap="round"/><polygon points="60,22 63.8,31 56.2,31" fill="#0B4F7C"/><line x1="60" y1="125" x2="93" y2="33.5" stroke="#0B4F7C" stroke-width="2.8" stroke-linecap="round"/><polygon points="96,25 96.5,34.7 89.4,32.2" fill="#0B4F7C"/><line x1="62" y1="20" x2="87" y2="20" stroke="#970E53" stroke-width="2.2" stroke-linecap="round"/><polygon points="95,20 87,23.4 87,16.6" fill="#970E53"/><path d="M60 80A45 45 0 0 1 75.3 82.6" fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg><span class="sch-l e" style="left:20.0%;top:48.0%;color:#0B4F7C">$\vec L$</span><span class="sch-l s" style="left:40.0%;top:46.7%;color:#0B4F7C">$\vec L + \mathrm d\vec L$</span><span class="sch-l s" style="left:44.3%;top:8.0%;color:#970E53">$\vec{\mathcal M}\,\mathrm dt$</span></div><p class="sch-n">l'axe tourne vers $\vec{\mathcal M}$, sans tomber</p></div></div><p class="schema-cap">Le même petit ajout $\vec{\mathcal M}\,\mathrm dt$, vu de dessus. Ajouté à rien, il fait basculer la roue. Ajouté à un grand moment cinétique $\vec L$, il ne fait que le dévier.</p></div>

Une longue flèche se dévie lentement&nbsp;: plus la roue tourne vite, plus son axe pivote doucement. Ce mouvement lent de l'axe s'appelle la **précession**. Il servira pour les quatre jouets, avec une seule question à chaque fois&nbsp;: quelle force pousse, et où&nbsp;? (Le moment d'une force est expliqué dans [L'origine du moment d'une force](../meca/couple/).)

L'image des satellites est celle de VSauce, qui en fait une très belle démonstration&nbsp;:

{{< youtube-plus id="XHGKIzCcVa0" ratio="16x9" width="600px" rounded=true shadow=true >}}


## La toupie tippe-top

On la lance sur sa boule. Elle se penche, se couche, et finit debout sur sa queue.

{{< youtube-plus id="ILcHn_LoWvQ" ratio="16x9" width="800px" rounded=true shadow=true >}}

<img class="jo-image" src="/paulibohr.png" loading="lazy" alt="Wolfgang Pauli et Niels Bohr, penchés, regardent une toupie tippe-top tourner sur le sol.">
<p class="schema-cap">Wolfgang Pauli et Niels Bohr devant une tippe-top, à l'inauguration de l'institut de physique de Lund, en 1951.</p>

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:200px"><div class="sch-fig" style="--w:200px"><svg viewBox="0 0 200 200" role="img" aria-label="La toupie posée sur sa boule"><line x1="20" y1="170" x2="180" y2="170" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/><path d="M88 92.2L88 70.6A12 12 0 0 1 112 70.6L112 92.2z" fill="#B8864B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M62.3 92.2A48 48 0 1 0 137.7 92.2z" fill="#E8795F" stroke="48" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="100" y1="8" x2="100" y2="170" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="5 4"/><circle cx="100" cy="131.6" r="4" fill="#fff" stroke="#334155" stroke-width="1.6"/><path d="M117 19.1L114 18.7L110.8 18.4L107.5 18.2L104.1 18.1L100.7 18L97.3 18L93.9 18.1L90.6 18.3L87.4 18.6L84.3 18.9L81.4 19.3L78.6 19.8L76.1 20.3L73.8 20.9L71.7 21.6L70 22.2L68.5 23L67.4 23.7L66.6 24.5L66.1 25.3L66 26.1L66.2 26.9L66.8 27.7L67.7 28.5L68.9 29.2L70.4 29.9L72.2 30.6L74.3 31.2L76.7 31.8L79.3 32.3L82.1 32.8L85.1 33.2L88.2 33.5L91.5 33.7L94.8 33.9L98.2 34L101.6 34L105 33.9" fill="none" stroke="#970E53" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="102.1" y1="34" x2="102.6" y2="33.9" stroke="#970E53" stroke-width="2.2" stroke-linecap="round"/><polygon points="111.6,33.5 102.8,37.7 102.5,30.2" fill="#970E53"/></svg><span class="sch-l s" style="left:55.5%;top:65.8%;color:#334155">$C$</span></div><p class="sch-n">au départ, $C$ est bas</p></div><div class="sch-card" style="--w:200px"><div class="sch-fig" style="--w:200px"><svg viewBox="0 0 200 200" role="img" aria-label="La toupie dressée sur sa queue"><line x1="20" y1="170" x2="180" y2="170" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/><path d="M112 136.4L112 158A12 12 0 0 1 88 158L88 136.4z" fill="#B8864B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M137.7 136.4A48 48 0 1 0 62.3 136.4z" fill="#E8795F" stroke="48" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="100" y1="8" x2="100" y2="170" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="5 4"/><circle cx="100" cy="97" r="4" fill="#fff" stroke="#334155" stroke-width="1.6"/><path d="M117 17.1L114 16.7L110.8 16.4L107.5 16.2L104.1 16.1L100.7 16L97.3 16L93.9 16.1L90.6 16.3L87.4 16.6L84.3 16.9L81.4 17.3L78.6 17.8L76.1 18.3L73.8 18.9L71.7 19.6L70 20.2L68.5 21L67.4 21.7L66.6 22.5L66.1 23.3L66 24.1L66.2 24.9L66.8 25.7L67.7 26.5L68.9 27.2L70.4 27.9L72.2 28.6L74.3 29.2L76.7 29.8L79.3 30.3L82.1 30.8L85.1 31.2L88.2 31.5L91.5 31.7L94.8 31.9L98.2 32L101.6 32L105 31.9" fill="none" stroke="#970E53" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="102.1" y1="32" x2="102.6" y2="31.9" stroke="#970E53" stroke-width="2.2" stroke-linecap="round"/><polygon points="111.6,31.5 102.8,35.7 102.5,28.2" fill="#970E53"/></svg><span class="sch-l s" style="left:55.5%;top:48.5%;color:#334155">$C$</span></div><p class="sch-n">à la fin, $C$ est haut</p></div></div><p class="schema-cap">La toupie tippe-top avant et après. Son centre de masse $C$ s'est élevé, et vue de dessus elle tourne toujours dans le même sens.</p></div>

### Le centre de masse monte. Et l'énergie&nbsp;?

Le centre de masse $C$ est plus haut à la fin qu'au début. L'énergie nécessaire est prise sur la rotation&nbsp;: la toupie tourne moins vite à l'arrivée. La dépense est modeste. Pour une toupie de 6&nbsp;g lancée à 36&nbsp;tours par seconde, élever $C$ d'un centimètre coûte environ 0,6&nbsp;mJ, sur les 14&nbsp;mJ de la rotation. Les frottements en dissipent bien davantage.

L'énergie *permet* donc le retournement. Il reste à trouver la force qui le *provoque*.

### Le coupable&nbsp;: le frottement

Une toupie ordinaire a une pointe, posée sur son axe. La tippe-top a une boule, et son centre de masse $C$ est un peu plus bas que le centre $O$ de cette boule. Dès qu'elle penche, elle touche la table en un point $I$ qui n'est plus sur son axe, ni à la verticale de $C$.

La toupie tourne presque autour de la verticale de $C$. Le point de la boule qui touche la table est donc emporté en rond. Il va trop vite pour rouler&nbsp;: il **glisse**, et la table le freine par une force horizontale $\vec f$.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:420px"><svg viewBox="0 0 420 300" role="img" aria-label="Toupie inclinée : le contact I glisse, le frottement a un petit bras de levier par rapport à la verticale de C et un grand par rapport à l'axe"><line x1="30" y1="238" x2="390" y2="238" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/><path d="M209.2 101.2L234.5 73.2A21 21 0 0 1 265.7 101.3L240.5 129.3z" fill="#B8864B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M175.9 71.2A84 84 0 1 0 273.8 159.4z" fill="#E8795F" stroke="84" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="108.5" y1="244.5" x2="288.4" y2="44.8" stroke="#334155" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="7 5"/><line x1="173.1" y1="20" x2="173.1" y2="272" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="2 4"/><line x1="190" y1="238" x2="190" y2="154" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round"/><line x1="190" y1="238" x2="148.2" y2="200.4" stroke="#970E53" stroke-width="2.6" stroke-linecap="round"/><line x1="173.1" y1="264" x2="190" y2="264" stroke="#0B4F7C" stroke-width="2.6" stroke-linecap="round"/><line x1="190" y1="246" x2="190" y2="270" stroke="#94A3B8" stroke-width="1" stroke-linecap="round"/><circle cx="173.1" cy="172.7" r="4.5" fill="#fff" stroke="#334155" stroke-width="1.6"/><circle cx="190" cy="154" r="3" fill="#334155" stroke="none" stroke-width="1.4"/><circle cx="190" cy="238" r="8.5" fill="#fff" stroke="#006C65" stroke-width="2"/><circle cx="190" cy="238" r="3" fill="#006C65" stroke="none" stroke-width="1.4"/><path d="M158.1 42.9L161.3 43.4L164.6 43.7L168.1 43.9L171.6 44L175.1 44L178.6 43.9L182 43.6L185.3 43.3L188.5 42.9L191.4 42.3L194.1 41.7L196.5 41L198.5 40.3L200.2 39.4L201.5 38.6L202.5 37.7L203 36.7L203.1 35.8L202.8 34.9L202.1 33.9L201 33L199.5 32.2L197.6 31.4L195.4 30.6L192.9 30L190.1 29.4L187.1 28.9L183.9 28.5L180.5 28.2L177.1 28.1L173.5 28L170 28L166.5 28.2L163.1 28.5L159.9 28.8L156.8 29.3L154 29.8L151.4 30.5" fill="none" stroke="#0B4F7C" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="156.2" y1="29.1" x2="155.7" y2="29.3" stroke="#0B4F7C" stroke-width="2.2" stroke-linecap="round"/><polygon points="147.2,32 154.6,25.7 156.9,32.9" fill="#0B4F7C"/><line x1="173.1" y1="62" x2="173.1" y2="23" stroke="#0B4F7C" stroke-width="2.6" stroke-linecap="round"/><polygon points="173.1,14 176.9,23 169.4,23" fill="#0B4F7C"/></svg><span class="sch-l e" style="left:39.1%;top:56.2%;color:#334155">$C$</span><span class="sch-l s" style="left:47.4%;top:52.3%;color:#334155">$O$</span><span class="sch-l s" style="left:60.0%;top:75.0%;color:#006C65">$I$, frottement $\vec f$</span><span class="sch-l s" style="left:47.6%;top:89.3%;color:#0B4F7C">petit bras de levier</span><span class="sch-l s" style="left:1.4%;top:60.0%;color:#970E53">grand bras</span><span class="sch-l s" style="left:1.4%;top:66.7%;color:#970E53">de levier</span><span class="sch-l e" style="left:31.7%;top:11.3%;color:#0B4F7C">$\vec L$</span></div></div><p class="schema-cap">La toupie penchée, en coupe. Le point de contact $I$, sous le centre $O$ de la boule, est emporté vers l'arrière de la figure&nbsp;; le frottement $\vec f$ (rond pointé) sort de la figure, vers le lecteur. Il passe loin de l'axe de la toupie (en magenta), et près de la verticale de $C$ (en bleu).</p></div>

Cette seule force freine deux rotations à la fois, mais pas autant l'une que l'autre. Tout dépend de la distance à laquelle elle passe&nbsp;:

- de **l'axe de la toupie**, elle passe loin. Elle freine beaucoup la rotation de la toupie sur elle-même&nbsp;;
- de **la verticale de $C$**, elle passe tout près. Elle freine à peine la rotation d'ensemble, celle que l'on voit d'en haut.

Le moment cinétique $\vec L$ reste donc à peu près vertical et garde presque sa longueur, tandis que sa part portée par l'axe de la toupie doit diminuer. Or cette part est la projection de $\vec L$ sur l'axe, $L\cos\theta$. Pour qu'une flèche verticale de longueur fixe ait une projection de plus en plus petite sur l'axe, il n'y a qu'une solution&nbsp;: **l'axe doit s'incliner**.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:150px"><div class="sch-fig" style="--w:150px"><svg viewBox="0 0 170 235" role="img" aria-label="La toupie inclinée de 30 degrés, avec son moment cinétique vertical et sa projection sur l'axe"><line x1="10" y1="205" x2="160" y2="205" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/><path d="M88.4 145.2L96.5 131.1A9 9 0 0 1 112.1 140.1L104 154.2z" fill="#B8864B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M71.7 135.5A36 36 0 1 0 120.6 163.8z" fill="#E8795F" stroke="36" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="81.4" y1="83.2" x2="121.2" y2="106.2" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="4 3"/><line x1="81.4" y1="175.2" x2="81.4" y2="92.2" stroke="#0B4F7C" stroke-width="2.8" stroke-linecap="round"/><polygon points="81.4,83.2 85.2,92.2 77.6,92.2" fill="#0B4F7C"/><line x1="81.4" y1="175.2" x2="116.7" y2="114" stroke="#970E53" stroke-width="2.4" stroke-linecap="round"/><polygon points="121.2,106.2 120,115.9 113.5,112.1" fill="#970E53"/><circle cx="81.4" cy="175.2" r="3.5" fill="#fff" stroke="#334155" stroke-width="1.5"/></svg><span class="sch-l e" style="left:42.6%;top:38.8%;color:#0B4F7C">$\vec L$</span></div><p class="sch-n">elle tourne sur elle-même dans le sens de départ</p></div><div class="sch-card" style="--w:150px"><div class="sch-fig" style="--w:150px"><svg viewBox="0 0 170 235" role="img" aria-label="La toupie inclinée de 90 degrés, avec son moment cinétique vertical et sa projection sur l'axe"><line x1="10" y1="205" x2="160" y2="205" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/><path d="M107.3 160L123.5 160A9 9 0 0 1 123.5 178L107.3 178z" fill="#B8864B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M107.3 140.8A36 36 0 1 0 107.3 197.2z" fill="#E8795F" stroke="36" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="77.8" y1="169" x2="77.8" y2="94" stroke="#0B4F7C" stroke-width="2.8" stroke-linecap="round"/><polygon points="77.8,85 81.6,94 74,94" fill="#0B4F7C"/><circle cx="77.8" cy="169" r="3.5" fill="#fff" stroke="#334155" stroke-width="1.5"/></svg><span class="sch-l e" style="left:40.5%;top:39.6%;color:#0B4F7C">$\vec L$</span></div><p class="sch-n">horizontale&nbsp;: plus de rotation propre</p></div><div class="sch-card" style="--w:150px"><div class="sch-fig" style="--w:150px"><svg viewBox="0 0 170 235" role="img" aria-label="La toupie inclinée de 125 degrés, avec son moment cinétique vertical et sa projection sur l'axe"><line x1="10" y1="205" x2="160" y2="205" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/><path d="M108.4 174.4L121.7 183.7A9 9 0 0 1 111.4 198.5L98.1 189.2z" fill="#B8864B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M119.5 158.7A36 36 0 1 0 87.1 204.9z" fill="#E8795F" stroke="36" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="79.1" y1="88.9" x2="43.4" y2="139.9" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="4 3"/><line x1="79.1" y1="164.9" x2="79.1" y2="97.9" stroke="#0B4F7C" stroke-width="2.8" stroke-linecap="round"/><polygon points="79.1,88.9 82.9,97.9 75.3,97.9" fill="#0B4F7C"/><line x1="79.1" y1="164.9" x2="50.8" y2="145" stroke="#970E53" stroke-width="2.4" stroke-linecap="round"/><polygon points="43.4,139.9 52.9,141.9 48.6,148.1" fill="#970E53"/><circle cx="79.1" cy="164.9" r="3.5" fill="#fff" stroke="#334155" stroke-width="1.5"/></svg><span class="sch-l e" style="left:41.2%;top:41.2%;color:#0B4F7C">$\vec L$</span></div><p class="sch-n">la rotation propre s'est inversée</p></div><div class="sch-card" style="--w:150px"><div class="sch-fig" style="--w:150px"><svg viewBox="0 0 170 235" role="img" aria-label="La toupie inclinée de 180 degrés, avec son moment cinétique vertical et sa projection sur l'axe"><line x1="10" y1="205" x2="160" y2="205" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/><path d="M94 179.8L94 196A9 9 0 0 1 76 196L76 179.8z" fill="#B8864B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M113.2 179.8A36 36 0 1 0 56.8 179.8z" fill="#E8795F" stroke="36" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="85" y1="150.3" x2="85" y2="93.3" stroke="#0B4F7C" stroke-width="2.8" stroke-linecap="round"/><polygon points="85,84.3 88.8,93.3 81.2,93.3" fill="#0B4F7C"/><line x1="90" y1="150.3" x2="90" y2="93.3" stroke="#970E53" stroke-width="2.4" stroke-linecap="round"/><polygon points="90,84.3 93.8,93.3 86.2,93.3" fill="#970E53"/><circle cx="85" cy="150.3" r="3.5" fill="#fff" stroke="#334155" stroke-width="1.5"/></svg><span class="sch-l e" style="left:44.7%;top:39.3%;color:#0B4F7C">$\vec L$</span></div><p class="sch-n">tête en bas</p></div></div><p class="schema-cap">Le moment cinétique $\vec L$ (en bleu) reste vertical et raccourcit un peu. Sa part portée par l'axe de la toupie (en magenta) pointe d'abord vers la queue, s'annule, puis pointe vers la boule.</p></div>

Quand la toupie est couchée, la projection est nulle&nbsp;: elle ne tourne plus du tout sur elle-même, seulement autour de la verticale. Mais le point $I$ glisse toujours, et dans le même sens. Le frottement continue donc de pousser du même côté, et la projection devient négative&nbsp;: la toupie se remet à tourner sur elle-même, **à l'envers**, et la queue passe en bas.

<div class="dyn-fig">
<div class="fig-titre">Le retournement, au ralenti</div>
<div class="jo-tippe"></div>
<p class="dyn-cap">Les lois du mouvement d'un solide, avec un frottement de glissement, et rien d'autre&nbsp;: le retournement n'est pas programmé. En bleu, le moment cinétique&nbsp;; en magenta, sa part portée par l'axe&nbsp;; en vert, le frottement. Le film est ralenti douze fois.</p>
</div>

Regardez les bandes claires. Vue d'en haut, la toupie tourne toujours dans le même sens. C'est par rapport à sa queue que le sens s'est inversé, et ce sont les deux conséquences d'un moment cinétique qui n'a presque pas bougé. En la lançant trop lentement, on la voit se pencher puis renoncer, faute d'énergie pour hisser son centre de masse.

La fin du mouvement est moins simple. Quand la queue touche la table, le contact saute de la boule à la queue, dont le bout est petit et loin de $C$. La toupie se cabre, vacille, puis le frottement sur ce bout arrondi achève de la redresser, comme il redresse une toupie ordinaire lancée un peu de travers.

<details class="encadre">
<summary class="encadre-titre">Un invariant que le frottement ne peut pas toucher</summary>

Notons $R$ le rayon de la boule, $a$ la distance $OC$, $L_z$ la part verticale du moment cinétique et $L_3$ sa part portée par l'axe, orienté vers la queue. La force $\vec f$ passe à la distance $R\sin\theta$ de l'axe et à la distance $a\sin\theta$ de la verticale de $C$. Pendant $\mathrm dt$,

<p>$$\mathrm dL_3 = -R\sin\theta\,f\,\mathrm dt,\qquad \mathrm dL_z = -a\sin\theta\,f\,\mathrm dt.$$</p>

Les deux pertes sont dans un rapport fixe, donc $R\,L_z - a\,L_3$ ne varie pas, quelle que soit la loi de frottement. C'est la **constante de Jellett**, connue depuis 1872. (Le calcul complet montre que les autres termes, dus au mouvement de l'axe et à la réaction verticale de la table, ne la changent pas non plus quand la toupie a la même inertie autour de tous ses axes.)

Au départ, $L_3 = L_z = L_0$. Si la boule restait seule au contact jusqu'au bout, on aurait à la fin $L_3 = -L_z$, d'où

<p>$$L_{\text{fin}} = \frac{R-a}{R+a}\,L_0.$$</p>

Avec $R = 15$&nbsp;mm et $a = 3$&nbsp;mm, il reste les deux tiers du moment cinétique, et ce rapport ne dépend ni de la table ni de la vitesse. Il faut alors que l'énergie de rotation perdue paie au moins la montée de $C$, ce qui impose une vitesse minimale, ici d'environ 8 tours par seconde. C'est un minimum&nbsp;: une vraie toupie doit aussi monter sur sa queue.
</details>

La toupie est ancienne. Helene Sperl dépose à Munich dès 1891 le brevet d'une «&nbsp;Wendekreisel&nbsp;», qui expire vite, et l'ingénieur danois Werner Østberg relance l'idée vers 1950. C'est cette vague qui amuse Bohr et Pauli.


## L'anagyre

{{< youtube-plus id="DOZwkVPhePo" ratio="16x9" width="800px" rounded=true shadow=true >}}

L'anagyre (*rattleback* en anglais) ressemble à une petite barque. Lancé dans un sens, il tourne tranquillement. Lancé dans l'autre, il freine, rouspète dans un bruit de crécelle (*rattle*), s'arrête, puis repart dans le bon sens, le seul, le vrai.

Un objet parfaitement symétrique ne saurait pas distinguer sa droite de sa gauche. L'anagyre a donc forcément quelque chose de tordu.

### Ce qui est tordu

Prenons une coque en demi-ellipsoïde et posons-y deux masses, l'une un peu à gauche de la longueur, l'autre un peu à droite. La forme qui touche la table est restée symétrique, mais la répartition de la masse est de travers.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:300px"><p class="sch-h">De côté</p><div class="sch-fig" style="--w:300px"><svg viewBox="0 0 300 150" role="img" aria-label="Anagyre vu de côté : une coque arrondie avec deux masses sur le dessus"><line x1="10" y1="118" x2="290" y2="118" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/><path d="M30 62A120 56 0 0 0 270 62z" fill="#D9503A" stroke="#A93A26" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="150" cy="62" rx="120" ry="13" fill="#F2A28F" stroke="#A93A26" stroke-width="1.2"/><ellipse cx="92" cy="67" rx="15" ry="4.5" fill="#7F1D1D" stroke="none" stroke-width="1.4"/><ellipse cx="208" cy="57" rx="15" ry="4.5" fill="#7F1D1D" stroke="none" stroke-width="1.4"/><line x1="112" y1="30" x2="95" y2="58" stroke="#7F1D1D" stroke-width="1.2" stroke-linecap="round"/><line x1="188" y1="30" x2="205" y2="48" stroke="#7F1D1D" stroke-width="1.2" stroke-linecap="round"/></svg><span class="sch-l" style="left:50.0%;top:14.7%;color:#7F1D1D">masses ajoutées</span></div></div><div class="sch-card" style="--w:330px"><p class="sch-h">De dessus</p><div class="sch-fig" style="--w:330px"><svg viewBox="0 0 330 150" role="img" aria-label="Anagyre vu de dessus : l'axe des masses est tourné par rapport à la longueur"><ellipse cx="150" cy="78" rx="120" ry="34" fill="#F2A28F" stroke="#A93A26" stroke-width="1.2"/><ellipse cx="74" cy="93" rx="12" ry="9" fill="#7F1D1D" stroke="none" stroke-width="1.4"/><ellipse cx="226" cy="63" rx="12" ry="9" fill="#7F1D1D" stroke="none" stroke-width="1.4"/><line x1="14" y1="78" x2="276" y2="78" stroke="#334155" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="7 5"/><line x1="268" y1="78" x2="284" y2="78" stroke="#334155" stroke-width="1.6" stroke-linecap="round"/><polygon points="292,78 284,81.4 284,74.6" fill="#334155"/><line x1="150" y1="140" x2="150" y2="34" stroke="#334155" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="7 5"/><line x1="150" y1="40" x2="150" y2="26" stroke="#334155" stroke-width="1.6" stroke-linecap="round"/><polygon points="150,18 153.4,26 146.6,26" fill="#334155"/><line x1="20" y1="104" x2="290" y2="50" stroke="#0B4F7C" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="2 5"/><circle cx="262" cy="122" r="7" fill="#fff" stroke="#B8680A" stroke-width="2"/><circle cx="262" cy="122" r="2.4" fill="#B8680A" stroke="none" stroke-width="1.4"/></svg><span class="sch-l s" style="left:90.9%;top:53.3%;color:#334155">$\vec\imath$</span><span class="sch-l s" style="left:47.9%;top:9.3%;color:#334155">$\vec\jmath$</span><span class="sch-l e" style="left:98.8%;top:28.0%;color:#0B4F7C">axe d'inertie</span><span class="sch-l s" style="left:83.3%;top:80.7%;color:#B8680A">$\vec k$</span></div></div></div><p class="schema-cap">Un anagyre fait d'un demi-ellipsoïde et de deux masses. Elles sont décalées&nbsp;: l'axe d'inertie (en bleu, très exagéré) n'est plus dans l'axe de la coque.</p></div>

### Se balancer fait tourner

Appuyons sur un bout et lâchons. L'anagyre se balance dans le sens de la longueur, et il se met à tourner tout seul. Cela se passe en deux temps.

Quand le bout droit arrive en bas, sa masse doit être arrêtée puis renvoyée vers le haut&nbsp;: elle appuie donc plus fort que son poids, comme nos pieds au creux d'un trampoline. L'autre, en haut de sa course, s'allège. Comme la masse lourde n'est pas au milieu, elle fait **rouler** la coque de son côté. Mais pour rouler sans glisser vers ce côté, il faut que tout l'objet s'y déplace un peu, et seul le sol peut l'y pousser. Le sol pousse donc de ce côté, **sous le bout droit**, là où se trouve alors le contact.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:270px"><p class="sch-h">Premier temps</p><div class="sch-fig" style="--w:270px"><svg viewBox="0 0 270 190" role="img" aria-label="Anagyre vu de dessus : le sol pousse sous le bout le plus bas"><ellipse cx="135" cy="96" rx="105" ry="30" fill="#F8D2C7" stroke="#A93A26" stroke-width="1.2"/><ellipse cx="68" cy="109" rx="11" ry="8" fill="#D8A69B" stroke="none" stroke-width="1.4"/><ellipse cx="202" cy="83" rx="11" ry="8" fill="#7F1D1D" stroke="none" stroke-width="1.4"/><line x1="20" y1="96" x2="250" y2="96" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="7 5"/><circle cx="187" cy="96" r="4.5" fill="#006C65" stroke="none" stroke-width="1.4"/><line x1="187" y1="96" x2="187" y2="43" stroke="#006C65" stroke-width="3" stroke-linecap="round"/><polygon points="187,34 190.8,43 183.2,43" fill="#006C65"/><path d="M250.4 109.7L250.9 108.3L251.4 106.9L251.8 105.5L252.1 104L252.4 102.6L252.6 101.2L252.8 99.7L252.9 98.3L253 96.9L253 95.4L252.9 94L252.8 92.5L252.7 91.1L252.5 89.7L252.2 88.2L251.9 86.8L251.5 85.4L251 84L250.5 82.6L250 81.2L249.4 79.8L248.7 78.4L248 77L247.2 75.6L246.4 74.2L245.5 72.9L244.6 71.5L243.6 70.2L242.6 68.9L241.5 67.6L240.4 66.3L239.2 65L238 63.8L236.7 62.5L235.3 61.3L234 60.1L232.5 58.9L231.1 57.7" fill="none" stroke="#970E53" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="235.5" y1="61.1" x2="235.1" y2="60.8" stroke="#970E53" stroke-width="2.2" stroke-linecap="round"/><polygon points="228,55.4 237.4,57.8 232.8,63.8" fill="#970E53"/></svg><span class="sch-l e" style="left:65.6%;top:21.1%;color:#006C65">sol</span><span class="sch-l" style="left:74.8%;top:57.4%;color:#334155"></span></div><p class="sch-n">le bout droit est en bas</p></div><div class="sch-card" style="--w:270px"><p class="sch-h">Second temps</p><div class="sch-fig" style="--w:270px"><svg viewBox="0 0 270 190" role="img" aria-label="Anagyre vu de dessus : le sol pousse sous le bout le plus bas"><ellipse cx="135" cy="96" rx="105" ry="30" fill="#F8D2C7" stroke="#A93A26" stroke-width="1.2"/><ellipse cx="68" cy="109" rx="11" ry="8" fill="#7F1D1D" stroke="none" stroke-width="1.4"/><ellipse cx="202" cy="83" rx="11" ry="8" fill="#D8A69B" stroke="none" stroke-width="1.4"/><line x1="20" y1="96" x2="250" y2="96" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="7 5"/><circle cx="83" cy="96" r="4.5" fill="#006C65" stroke="none" stroke-width="1.4"/><line x1="83" y1="96" x2="83" y2="149" stroke="#006C65" stroke-width="3" stroke-linecap="round"/><polygon points="83,158 79.2,149 86.8,149" fill="#006C65"/><path d="M19.6 82.3L19.1 83.7L18.6 85.1L18.2 86.5L17.9 88L17.6 89.4L17.4 90.8L17.2 92.3L17.1 93.7L17 95.1L17 96.6L17.1 98L17.2 99.5L17.3 100.9L17.5 102.3L17.8 103.8L18.1 105.2L18.5 106.6L19 108L19.5 109.4L20 110.8L20.6 112.2L21.3 113.6L22 115L22.8 116.4L23.6 117.8L24.5 119.1L25.4 120.5L26.4 121.8L27.4 123.1L28.5 124.4L29.6 125.7L30.8 127L32 128.2L33.3 129.5L34.7 130.7L36 131.9L37.5 133.1L38.9 134.3" fill="none" stroke="#970E53" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="34.5" y1="130.9" x2="34.9" y2="131.2" stroke="#970E53" stroke-width="2.2" stroke-linecap="round"/><polygon points="42,136.6 32.6,134.2 37.2,128.2" fill="#970E53"/></svg><span class="sch-l s" style="left:34.4%;top:80.0%;color:#006C65">sol</span><span class="sch-l" style="left:25.2%;top:45.3%;color:#334155"></span></div><p class="sch-n">le bout gauche est en bas</p></div></div><p class="schema-cap">L'anagyre vu de dessus pendant un balancement en longueur. La masse du bout le plus bas (en rouge sombre) appuie le plus fort et le fait rouler de son côté&nbsp;; pour rouler sans glisser, il lui faut une poussée du sol de ce même côté. Les deux poussées font tourner dans le même sens.</p></div>

Un demi-balancement plus tard, tout est inversé&nbsp;: c'est l'autre bout, l'autre masse, l'autre côté. Une poussée vers l'autre côté, sous l'autre bout, fait tourner dans le **même** sens. L'anagyre avance comme une barque où l'on donnerait un coup de rame à l'avant vers la gauche, puis un à l'arrière vers la droite.

### Pourquoi il fait demi-tour

Le balancement en longueur pousse donc toujours dans le même sens, celui qui va de la longueur de la coque vers l'axe des masses. Ici, vu de dessus, le sens inverse des aiguilles d'une montre. Appelons-le le bon sens.

- **Lancé dans le bon sens**, l'anagyre est poussé par le balancement. Le balancement donne son énergie à la rotation, donc il s'éteint. Il ne se passe plus rien.
- **Lancé dans le mauvais sens**, il est freiné par le balancement. L'énergie perdue par la rotation doit aller quelque part, et comme rien ne glisse, elle va dans le balancement, qui grandit. Plus il grandit, plus il freine, et plus il freine, plus il grandit.

Un tremblement invisible suffit pour amorcer le second cas. Il s'amplifie, dévore la rotation, l'arrête, et continue de pousser. L'anagyre repart alors dans l'autre sens, et le balancement s'éteint en lui rendant l'énergie.

<div class="dyn-fig">
<div class="fig-titre">Un anagyre à lancer</div>
<div class="jo-anagyre"></div>
<p class="dyn-cap">Un demi-ellipsoïde de 40&nbsp;cm qui roule sans glisser. En magenta, sa rotation, positive dans le bon sens&nbsp;; en orange, son balancement en longueur. Au ralenti, on voit la poussée horizontale du sol (en vert) changer de côté en même temps que de bout.</p>
</div>

La vidéo ci-dessous montre le même enchaînement, d'abord le balancement, puis le roulis, puis la rotation.

{{<video src="/vidanag.mp4">}}

Et le demi-tour complet&nbsp;:

{{<video src="/rattle.mp4">}}

<details class="encadre">
<summary class="encadre-titre">Trois équations pour un demi-tour</summary>

L'anagyre peut aussi se balancer dans le sens de la largeur. Ce roulis pousse dans le sens contraire, le mauvais, mais moins fort. Keith Moffatt et Tadashi Tokieda ont montré en 2008 que tout le comportement tient dans trois nombres, la vitesse de rotation $n$ (positive dans le bon sens), l'amplitude $A$ du balancement en longueur et l'amplitude $B$ du roulis. Dans des unités bien choisies et sans frottement,

<p>$$\dot A = -\lambda\,nA,\qquad \dot B = nB,\qquad \dot n = \lambda A^2 - B^2,$$</p>

avec un nombre $\lambda > 1$ qui traduit la supériorité du balancement en longueur. Les deux premières équations disent que chaque balancement grandit dans un sens de rotation et s'éteint dans l'autre, et la troisième qu'il pousse vers le sens où il s'éteint. L'énergie $\tfrac12(n^2 + A^2 + B^2)$ est constante&nbsp;: elle ne fait que circuler.

Dans le bon sens, le roulis devrait donc grandir, et l'anagyre se retourner aussi, en plus lent. C'est ce que font les meilleurs exemplaires. Pour les autres, les frottements éteignent le roulis avant qu'il ait eu le temps d'agir.
</details>

### L'anagyre en bois

Un autre type d'anagyre n'a pas de masses ajoutées. C'est sa forme qui est tordue&nbsp;: la ligne de crête, sous la coque, dessine un S.

<img class="jo-image etroite" src="/rattle4.jpg" loading="lazy" alt="Un anagyre en bois retourné : la ligne de crête, soulignée en jaune, dessine un S.">

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:320px"><svg viewBox="0 0 320 130" role="img" aria-label="Anagyre vu de dessous : la crête en S"><ellipse cx="160" cy="65" rx="140" ry="36" fill="#D9A867" stroke="#8A5A20" stroke-width="1.2"/><line x1="12" y1="65" x2="308" y2="65" stroke="#334155" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="7 5"/><path d="M34 74C80 92 110 78 160 65S240 38 286 56" fill="none" stroke="#FBE36A" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><line x1="168" y1="24" x2="196" y2="52" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/></svg><span class="sch-l" style="left:50.0%;top:12.3%;color:#B8680A">crête en S</span></div></div><p class="schema-cap">Un anagyre taillé dans un seul morceau de bois, vu de dessous. La ligne sur laquelle il roule dessine un S, de travers par rapport à sa longueur.</p></div>

C'est le même mécanisme, les rôles étant échangés. Quand un bout descend, le contact avance le long du S et se retrouve sur le côté de l'objet. La table le soulève alors de travers et le fait rouler, et la suite est identique. Il suffit que la masse et la forme ne soient pas alignées, peu importe laquelle des deux est de travers.


## Le disque d'Euler

Faites tourner une pièce de monnaie sur la table. Elle se couche peu à peu en roulant sur sa tranche, et son ronronnement devient de plus en plus aigu, jusqu'au silence brutal. Le disque d'Euler est une pièce de luxe&nbsp;: 400&nbsp;g d'acier poli sur un socle très lisse. Le spectacle y dure plus d'une minute et demie.

Le disque perd de l'énergie, et pourtant tout s'accélère. Et si l'on regarde un dessin gravé sur sa face, il tourne de plus en plus **lentement**. Lequel croire&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Un disque qui s'affole en se couchant</div>
<div class="jo-euler"></div>
<p class="dyn-cap">Un disque de 3,75&nbsp;cm de rayon. En vert, le point de contact et sa trace sur la table. La chute, qui dure en réalité plus d'une minute, est ramenée à 40&nbsp;s. Le bouton «&nbsp;Son&nbsp;» fait entendre la cadence du contact.</p>
</div>

### Deux rotations à ne pas confondre

Ce qui court à toute vitesse, c'est le **point de contact**, pas la matière du disque. Une ola fait le tour du stade sans que les spectateurs quittent leur place. De même, le point le plus bas fait le tour de la table pendant que le disque se dandine presque sur place.

En un tour, le contact trace sur la table un cercle un peu plus petit que le bord du disque, car celui-ci est penché. Comme le disque roule sans glisser, son bord et ce cercle se déroulent l'un sur l'autre, et le bord est un peu trop long. C'est cette petite différence, et elle seule, qui fait tourner le dessin.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:360px"><svg viewBox="0 0 360 120" role="img" aria-label="Le bord du disque est un peu plus long que le cercle tracé sur la table"><line x1="20" y1="38" x2="340" y2="38" stroke="#7C8DA1" stroke-width="6" stroke-linecap="round"/><line x1="20" y1="82" x2="304" y2="82" stroke="#006C65" stroke-width="6" stroke-linecap="round"/><line x1="304" y1="38" x2="304" y2="96" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="4 3"/><line x1="340" y1="38" x2="340" y2="96" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="4 3"/><line x1="306" y1="64" x2="331" y2="64" stroke="#970E53" stroke-width="2.2" stroke-linecap="round"/><polygon points="339,64 331,67.4 331,60.6" fill="#970E53"/></svg><span class="sch-l s" style="left:5.6%;top:15.0%;color:#5B6B7E">bord du disque&nbsp;: $2\pi a$</span><span class="sch-l s" style="left:5.6%;top:86.7%;color:#006C65">cercle sur la table&nbsp;: $2\pi a\cos\alpha$</span></div></div><p class="schema-cap">Un tour du point de contact, déroulé. Le bord du disque dépasse un peu le cercle tracé sur la table&nbsp;: à chaque tour, le dessin du disque ne se décale que de cette différence (flèche magenta).</p></div>

Quand le disque est presque à plat, les deux longueurs sont presque égales&nbsp;: le dessin s'immobilise pendant que le contact s'emballe.

### Pourquoi le contact s'emballe

La table soutient le disque par son bord, alors que le poids s'applique au centre. Le disque devrait basculer. S'il ne tombe pas, c'est pour la même raison que la roue suspendue&nbsp;: le moment ne fait que dévier son moment cinétique, qui tourne avec le point de contact.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:420px"><svg viewBox="0 0 420 250" role="img" aria-label="Disque incliné vu par la tranche : poids au centre, réaction de la table au point de contact"><line x1="20" y1="205" x2="400" y2="205" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/><path d="M95 205L359.9 64.2L355.7 56.2L90.8 197.1z" fill="#DCE3EB" stroke="#7C8DA1" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M153 205A58 58 0 0 0 146.2 177.8" fill="none" stroke="#B8680A" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><line x1="95" y1="205" x2="95" y2="160" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><polygon points="95,151 98.8,160 91.2,160" fill="#006C65"/><line x1="227.4" y1="134.6" x2="227.4" y2="179.6" stroke="#64748B" stroke-width="2.8" stroke-linecap="round"/><polygon points="227.4,188.6 223.7,179.6 231.2,179.6" fill="#64748B"/><circle cx="95" cy="205" r="4" fill="#006C65" stroke="none" stroke-width="1.4"/><circle cx="227.4" cy="134.6" r="4.5" fill="#fff" stroke="#334155" stroke-width="1.6"/><line x1="95" y1="229" x2="227.4" y2="229" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><line x1="95" y1="224" x2="95" y2="234" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><line x1="227.4" y1="224" x2="227.4" y2="234" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><line x1="227.4" y1="134.6" x2="290.1" y2="101.2" stroke="#0B4F7C" stroke-width="2.8" stroke-linecap="round"/><polygon points="298.1,97 291.9,104.6 288.4,97.9" fill="#0B4F7C"/><line x1="227.4" y1="28" x2="227.4" y2="134.6" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="2 4"/><path d="M212.4 40.9L215.6 41.4L218.9 41.7L222.4 41.9L225.9 42L229.4 42L232.9 41.9L236.3 41.6L239.6 41.3L242.8 40.9L245.7 40.3L248.4 39.7L250.8 39L252.8 38.3L254.5 37.4L255.9 36.6L256.8 35.7L257.3 34.7L257.4 33.8L257.1 32.9L256.4 31.9L255.3 31L253.8 30.2L251.9 29.4L249.7 28.6L247.2 28L244.4 27.4L241.4 26.9L238.2 26.5L234.8 26.2L231.4 26.1L227.8 26L224.3 26L220.8 26.2L217.4 26.5L214.2 26.8L211.1 27.3L208.3 27.8L205.7 28.5" fill="none" stroke="#970E53" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="210.5" y1="27.1" x2="210" y2="27.3" stroke="#970E53" stroke-width="2.2" stroke-linecap="round"/><polygon points="201.5,30 208.9,23.7 211.2,30.9" fill="#970E53"/></svg><span class="sch-l" style="left:39.8%;top:75.2%;color:#B8680A">$\alpha$</span><span class="sch-l e" style="left:20.2%;top:63.6%;color:#006C65">$\vec N$</span><span class="sch-l s" style="left:56.5%;top:70.6%;color:#64748B">$m\vec g$</span><span class="sch-l" style="left:55.1%;top:45.0%;color:#334155">$C$</span><span class="sch-l" style="left:20.7%;top:87.6%;color:#006C65">$P$</span><span class="sch-l" style="left:38.4%;top:96.4%;color:#64748B">$a\cos\alpha$</span><span class="sch-l e" style="left:69.9%;top:33.0%;color:#0B4F7C">$\vec L$</span><span class="sch-l s" style="left:63.7%;top:12.0%;color:#970E53">$\Omega$</span></div></div><p class="schema-cap">Le disque vu par la tranche, à un instant donné. Le centre $C$ reste sur place, à la verticale du même point de la table, pendant que le contact $P$ court tout autour. Le moment cinétique $\vec L$ est couché dans le plan du disque.</p></div>

Or, à mesure que le disque se couche, la table le soutient toujours à la même distance du centre, à peu près un rayon. Le moment ne faiblit pas. Le moment cinétique, lui, fond, puisque le disque tourne de moins en moins. **Un moment constant dévie d'autant plus vite un moment cinétique qui diminue.** On a vu la roue tourner lentement parce qu'elle était bien lancée. Le disque est le cas opposé.

<div class="bloc bloc-prop">
<div class="bloc-titre">Cadence du disque</div>

Un disque mince de rayon $a$, incliné d'un angle $\alpha$, dont le centre reste sur place, a un point de contact qui tourne à la vitesse angulaire $\Omega$ telle que

<p>$$\Omega^2\sin\alpha = \frac{4g}{a}.$$</p>

Son énergie vaut $E = \tfrac32\,mga\sin\alpha$.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Le centre $C$ ne bouge pas, et le point du disque qui touche la table non plus, puisqu'il ne glisse pas. À cet instant, le disque tourne donc autour de la droite $PC$, qui est un de ses diamètres.

À quelle vitesse&nbsp;? Le mouvement du disque est la somme d'une rotation $\Omega$ autour de la verticale et d'une rotation autour de son axe. Projetons sur la droite $PC$&nbsp;: la seconde, perpendiculaire à $PC$, n'y contribue pas, et la première donne $\Omega\sin\alpha$. Le moment d'inertie d'un disque autour d'un diamètre est $\tfrac14 ma^2$, donc

<p>$$L = \tfrac14\,ma^2\,\Omega\sin\alpha.$$</p>

La part horizontale de $\vec L$, égale à $L\cos\alpha$, tourne à la vitesse $\Omega$&nbsp;: elle varie de $\Omega L\cos\alpha$ par seconde. C'est le moment de la réaction de la table, d'intensité $mg$, à la distance $a\cos\alpha$ du centre&nbsp;:

<p>$$\tfrac14\,ma^2\,\Omega^2\sin\alpha\cos\alpha = mg\,a\cos\alpha.$$</p>

On simplifie par $\cos\alpha$ et on obtient la première formule. L'énergie cinétique vaut alors $\tfrac12\cdot\tfrac14 ma^2\,(\Omega\sin\alpha)^2 = \tfrac12\,mga\sin\alpha$, à ajouter à l'énergie de pesanteur $mga\sin\alpha$.

</div>

Perdre de l'énergie, c'est donc diminuer $\alpha$, et diminuer $\alpha$, c'est augmenter $\Omega$. Pour le disque du commerce&nbsp;:

<table class="tbl">
<tr><th>inclinaison</th><td>20°</td><td>10°</td><td>1°</td><td>0,1°</td></tr>
<tr><th>tours du contact par seconde</th><td>9</td><td>12</td><td>39</td><td>123</td></tr>
<tr><th>tours du dessin par seconde</th><td>0,5</td><td>0,2</td><td>0,006</td><td>0,0002</td></tr>
</table>

On passe d'un tremblement que l'œil suit à un son que l'oreille entend.

### L'infini en temps fini

Sans frottement, le disque roulerait pour toujours. Avec eux, la formule annonce une cadence infinie à l'instant où $\alpha$ atteint zéro, et le disque y arrive au bout d'un temps *fini*. Euler avait étudié ce mouvement au XVIII<sup>e</sup> siècle, d'où le nom du jouet, que Joseph Bendik a mis au point à la fin des années 1980.

En 2000, Keith Moffatt propose un coupable inattendu&nbsp;: l'air, coincé entre le disque et la table. Plus la couche est mince, plus elle est cisaillée, et plus elle freine.

<details class="encadre">
<summary class="encadre-titre">La singularité de Moffatt</summary>

Pour une petite inclinaison, l'épaisseur d'air est de l'ordre de $a\alpha$ et l'air y est balayé à une vitesse de l'ordre de $a\Omega$. La puissance dissipée par la viscosité $\mu$ est environ $\pi\mu g a^2/\alpha^2$&nbsp;: elle explose quand $\alpha$ tend vers zéro. En l'égalant à la perte de l'énergie $\tfrac32 mga\alpha$, on trouve que $\alpha^3$ décroît régulièrement avec le temps&nbsp;:

<p>$$\alpha^3 = \frac{2\pi\mu a}{m}\,(t_0 - t),\qquad\text{donc}\qquad \Omega\propto\frac{1}{(t_0-t)^{1/6}}.$$</p>

Pour $m = 400$&nbsp;g, $a = 3{,}75$&nbsp;cm et une inclinaison de départ de 6°, on obtient $t_0\approx 100$&nbsp;s, ce qui est la durée observée. C'est cette loi que suit l'animation, avec une durée raccourcie.

La vraie cadence ne devient pas infinie. Pour suivre la formule jusqu'au bout, le centre devrait descendre plus vite qu'en chute libre, ce qu'une table ne peut pas imposer, elle qui ne sait que pousser. D'après cette loi, le disque perd le contact un à deux millièmes de seconde avant la fin, quand le point de contact fait une centaine de tours par seconde.
</details>

L'explication était belle, et l'expérience l'a en grande partie démentie. Quelques mois plus tard, Ger van den Engh et ses collègues font tourner des disques dans le vide, et ils s'arrêtent à peu près au même moment. L'essentiel de l'énergie part dans le contact lui-même, par frottement de roulement et de petits glissements. L'air ne pourrait dominer que dans les derniers instants. L'emballement, lui, ne dépend pas du coupable&nbsp;: dès que l'énergie baisse, la cadence monte.

### Le même bruit dans le ciel

Deux étoiles à neutrons qui tournent l'une autour de l'autre perdent aussi de l'énergie, emportée par des ondes gravitationnelles. Elles aussi accélèrent en tombant, de plus en plus vite, jusqu'au silence brutal. L'astrophysicien Lars Bildsten a donc proposé le disque d'Euler comme maquette de bureau de leurs dernières minutes. On peut [écouter la fusion de deux trous noirs](../relatge/ondes/#écouter-la-fusion), puis [comparer les deux emballements](../relatge/ondes/#le-même-emballement-sur-une-table).


## La Powerball

Une balle qui tient dans la main, avec à l'intérieur un rotor lourd. On le lance avec une ficelle ou d'un coup de pouce, puis on fait des petits cercles avec le poignet. La balle se met à gronder, le rotor dépasse les 10&nbsp;000 tours par minute, et la main peine à la tenir. Pourtant, **rien ne relie la main au rotor**. Ni moteur, ni pile, ni engrenage.

### Un axe prisonnier d'une gorge

Le rotor tourne sur un axe dont les deux bouts sont logés dans une gorge circulaire, creusée tout autour de la coque. L'axe a donc deux libertés&nbsp;: tourner sur lui-même, comme une roue, et pivoter dans la gorge, comme l'aiguille d'une montre. Une bague légère, qui glisse dans la gorge, garde ses deux bouts face à face.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:360px"><svg viewBox="0 0 360 230" role="img" aria-label="Coupe d'une Powerball : le rotor, son axe, et la gorge de la coque"><circle cx="180" cy="115" r="104" fill="#EEF5FB" stroke="#7C93AB" stroke-width="2"/><path d="M134 63A70 70 0 0 1 226 63L226 167A70 70 0 0 1 134 167z" fill="#E8795F" stroke="#D9503A" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><rect x="80" y="97" width="24" height="10" rx="2" fill="#94A3B8"/><rect x="80" y="123" width="24" height="10" rx="2" fill="#94A3B8"/><rect x="256" y="97" width="24" height="10" rx="2" fill="#94A3B8"/><rect x="256" y="123" width="24" height="10" rx="2" fill="#94A3B8"/><rect x="83" y="109" width="194" height="12" rx="6" fill="#334155"/><line x1="268" y1="53" x2="268" y2="86" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><polygon points="268,95 264.2,86 271.8,86" fill="#006C65"/><line x1="92" y1="177" x2="92" y2="144" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><polygon points="92,135 95.8,144 88.2,144" fill="#006C65"/><line x1="286" y1="115" x2="327" y2="115" stroke="#0B4F7C" stroke-width="3" stroke-linecap="round"/><polygon points="336,115 327,118.8 327,111.2" fill="#0B4F7C"/><line x1="280" y1="128" x2="308" y2="163" stroke="#64748B" stroke-width="1.2" stroke-linecap="round"/><line x1="106" y1="109" x2="52" y2="67" stroke="#64748B" stroke-width="1.2" stroke-linecap="round"/></svg><span class="sch-l" style="left:87.2%;top:43.0%;color:#0B4F7C">$\vec L$</span><span class="sch-l e" style="left:72.2%;top:30.0%;color:#006C65">$\vec N$</span><span class="sch-l s" style="left:27.8%;top:70.9%;color:#006C65">$-\vec N$</span><span class="sch-l" style="left:50.0%;top:64.8%;color:#fff">rotor</span><span class="sch-l s" style="left:86.1%;top:75.2%;color:#64748B">gorge</span><span class="sch-l e" style="left:13.3%;top:24.8%;color:#64748B">axe</span></div></div><p class="schema-cap">La balle en coupe. Les deux bouts de l'axe sont logés dans une gorge qui fait le tour de la coque, un peu plus haute que l'axe n'est épais. Quand on penche la coque, un bout appuie sous le bord du haut, l'autre sur le bord du bas.</p></div>

### De la main au rotor, en trois temps

1. **La main penche la coque.** La gorge veut entraîner l'axe&nbsp;: son bord du haut appuie sur un bout, son bord du bas sur l'autre. C'est un moment, qui cherche à basculer l'axe.
2. **L'axe répond de travers.** Le rotor tourne vite, donc l'axe ne bascule pas&nbsp;: il part de côté, comme celui de la roue suspendue. Et de côté, c'est justement la direction où la gorge le laisse libre. Il se met à y pivoter.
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

### Pourquoi elle devient si dure à tenir

<div class="bloc bloc-prop">
<div class="bloc-titre">Roulement dans la gorge</div>

Un axe dont les bouts ont pour rayon $r$ roule dans une gorge de rayon $R$. Si le rotor tourne à la vitesse $\omega$ et pivote dans la gorge à la vitesse $\Omega$,

<p>$$r\,\omega = R\,\Omega.$$</p>

Avec un moment d'inertie $I$, la main doit fournir le moment

<p>$$\mathcal M = I\omega\,\Omega = \frac rR\,I\omega^2.$$</p>

</div>

La première formule dit que le bout de l'axe parcourt, en roulant, le même chemin que le long de la gorge. Avec $r \approx 0{,}7$&nbsp;mm et $R\approx 27$&nbsp;mm, le rotor fait une quarantaine de tours pendant que l'axe en fait un. Un poignet qui tourne à 4&nbsp;tours par seconde entretient ainsi un rotor à presque 10&nbsp;000 tours par minute.

La seconde vient de la précession&nbsp;: pour faire pivoter à la vitesse $\Omega$ un moment cinétique $I\omega$, il faut un moment $I\omega\,\Omega$. Comme $\Omega$ grandit avec $\omega$, **l'effort augmente comme le carré de la vitesse**. Pour un petit rotor ($I\approx 6\cdot10^{-5}$&nbsp;kg·m²) à 10&nbsp;000 tours par minute, il atteint 1,6&nbsp;N·m, soit plus de 3&nbsp;kg tenus à 5&nbsp;cm du poignet, dans une direction qui change sans cesse. C'est ce qui en fait un appareil de musculation.

<details class="encadre">
<summary class="encadre-titre">Où passe l'énergie</summary>

Appelons $\omega_c$ la vitesse à laquelle la main incline la coque, dans la bonne direction. Elle exerce le moment $\mathcal M$ autour de l'axe de cette inclinaison, donc fournit la puissance $\mathcal M\,\omega_c$. Si rien ne glisse, tout va au rotor&nbsp;:

<p>$$\frac{\mathrm d}{\mathrm dt}\left(\tfrac12 I\omega^2\right) = \frac rR\,I\omega^2\,\omega_c \qquad\text{donc}\qquad \frac{\mathrm d\omega}{\mathrm dt} = \frac rR\,\omega_c\,\omega.$$</p>

L'accélération est proportionnelle à la vitesse déjà acquise&nbsp;: un rotor arrêté le reste. Et si la main décrit des cercles au rythme de l'axe, $\omega_c$ augmente aussi avec $\omega$, d'où l'emballement.

La force qui accélère le rotor est le frottement de la gorge sur les bouts de l'axe. Le même calcul donne le rapport de cette force à l'appui&nbsp;: il vaut $\omega_c/\Omega$, soit simplement l'inclinaison de la coque, en radians, quand la main décrit un cône. Au-delà de 15° environ, avec un coefficient de frottement voisin de 0,3, l'axe se met à patiner et pencher davantage n'apporte plus grand-chose. Une goutte d'huile dans la gorge rendrait la balle inutilisable. L'animation ne tient pas compte de ce patinage.
</details>

Archie Mishler fait breveter ce gyroscope de poignet en 1973.


## L'oiseau buveur

L'oiseau buveur est une star. On le retrouve dans *Alien* ou les *Simpson*, où Homer lui confie la surveillance d'une centrale nucléaire.

<img class="jo-image" src="/drinkbird.png" loading="lazy" alt="À gauche, un oiseau buveur dans le film Alien ; à droite, celui d'Homer Simpson.">

Il se penche, trempe son bec dans un verre d'eau, se redresse, se balance, puis recommence, pendant des jours. On dirait un mouvement perpétuel.

{{< youtube-plus id="qF3aY_Ncy1o" ratio="16x9" width="800px" rounded=true shadow=true >}}

### De quoi il est fait

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:380px"><svg viewBox="0 0 380 290" role="img" aria-label="Anatomie de l'oiseau buveur"><line x1="92.5" y1="265" x2="287.5" y2="265" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><path d="M182.5 145L197.5 145L202 259L178 259z" fill="#C8CFD8" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="196" cy="259" rx="28.5" ry="6.3" fill="#C8CFD8" stroke="none" stroke-width="1.4"/><circle cx="182.3" cy="218.1" r="21.8" fill="#FDF1F5" stroke="#7C93AB" stroke-width="1.3"/><path d="M161.3 212.7A21.8 21.8 0 1 0 203.4 212.7z" fill="#D8456B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M176.4 228L193.5 65.4L203.1 66.4L186 229z" fill="#FDF1F5" stroke="#7C93AB" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M177.6 226.7L183.5 170.5L191 171.3L185.1 227.4z" fill="#D8456B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="198.3" cy="65.9" r="17.2" fill="#D9503A" stroke="none" stroke-width="1.4"/><path d="M212 58L239.2 71.7L210.1 75.5z" fill="#8E2C1C" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M182.6 50.7L216.9 54.3L217.2 51L211.3 50.4L212.8 35.8L190.4 33.4L188.9 48.1L182.9 47.4z" fill="#334155" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="205.1" cy="61.8" r="4.1" fill="#fff" stroke="none" stroke-width="1.4"/><circle cx="206.3" cy="61.9" r="2" fill="#1E293B" stroke="none" stroke-width="1.4"/><circle cx="190" cy="145" r="4.8" fill="#475569" stroke="none" stroke-width="1.4"/><line x1="182.1" y1="62.7" x2="122" y2="62" stroke="#64748B" stroke-width="1.1" stroke-linecap="round"/><line x1="238.4" y1="71.7" x2="264" y2="62" stroke="#64748B" stroke-width="1.1" stroke-linecap="round"/><line x1="197.9" y1="112.7" x2="264" y2="112" stroke="#64748B" stroke-width="1.1" stroke-linecap="round"/><line x1="186" y1="145" x2="116" y2="145" stroke="#64748B" stroke-width="1.1" stroke-linecap="round"/><line x1="170.1" y1="204.8" x2="116" y2="186" stroke="#64748B" stroke-width="1.1" stroke-linecap="round"/><line x1="196.5" y1="227.1" x2="264" y2="222" stroke="#64748B" stroke-width="1.1" stroke-linecap="round"/></svg><span class="sch-l e" style="left:31.1%;top:21.4%;color:#334155">feutre mouillé</span><span class="sch-l s" style="left:70.5%;top:21.4%;color:#334155">bec</span><span class="sch-l s" style="left:70.5%;top:38.6%;color:#334155">cou</span><span class="sch-l e" style="left:29.5%;top:50.0%;color:#334155">pivot</span><span class="sch-l e" style="left:29.5%;top:64.1%;color:#334155">vapeur</span><span class="sch-l s" style="left:70.5%;top:76.6%;color:#334155">liquide</span></div></div><p class="schema-cap">L'oiseau buveur. Deux ampoules de verre, un tube qui plonge dans celle du bas, un liquide coloré et sa vapeur, et rien d'autre&nbsp;: l'air a été retiré à la fabrication.</p></div>

Deux choses comptent. Le tube plonge **dans le liquide** du bas, si bien que la vapeur du bas et celle de la tête ne communiquent pas. Et comme il n'y a pas d'air, la pression dans chaque ampoule est celle de la vapeur, qui ne dépend que de la **température**.

Au-dessus d'un liquide enfermé, des molécules s'échappent sans cesse et d'autres y retombent. Plus il fait chaud, plus il s'en échappe, et plus la vapeur est dense quand l'équilibre s'établit. Cette pression d'équilibre est la **pression de vapeur saturante**. Refroidir la tête, c'est donc y faire baisser la pression.

### Un cycle, pas à pas

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:150px"><p class="sch-h">1</p><div class="sch-fig" style="--w:150px"><svg viewBox="0 0 170 170" role="img" aria-label="l’eau s’évapore, la tête refroidit"><line x1="11.5" y1="158" x2="156.4" y2="158" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><rect x="107.8" y="97.7" width="36" height="59.4" fill="#CFE6F7"/><path d="M107.8 89.6V157.6H143.8V89.6" fill="none" stroke="#7C93AB" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M65.5 86L74.5 86L77.2 154.4L62.8 154.4z" fill="#C8CFD8" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="73.6" cy="154.4" rx="17.1" ry="3.8" fill="#C8CFD8" stroke="none" stroke-width="1.4"/><circle cx="63.9" cy="129.7" r="13" fill="#FDF1F5" stroke="#7C93AB" stroke-width="1.3"/><path d="M51.8 124.6A13 13 0 1 0 75.9 124.6z" fill="#D8456B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M60.1 135.5L73.8 38.4L79.5 39.2L65.8 136.3z" fill="#FDF1F5" stroke="#7C93AB" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M60.9 134.7L63.7 114.6L68.2 115.2L65.3 135.3z" fill="#D8456B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="76.6" cy="38.8" r="10.3" fill="#D9503A" stroke="none" stroke-width="1.4"/><path d="M85 34.3L101 43.1L83.5 44.7z" fill="#8E2C1C" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M67.5 29.3L88 32.2L88.3 30.2L84.7 29.7L86 21L72.6 19.1L71.4 27.8L67.8 27.3z" fill="#334155" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="80.8" cy="36.4" r="2.4" fill="#fff" stroke="none" stroke-width="1.4"/><circle cx="81.5" cy="36.5" r="1.2" fill="#1E293B" stroke="none" stroke-width="1.4"/><circle cx="70" cy="86" r="2.9" fill="#475569" stroke="none" stroke-width="1.4"/></svg></div><p class="sch-n">l'eau s'évapore, la tête refroidit</p></div><div class="sch-card" style="--w:150px"><p class="sch-h">2</p><div class="sch-fig" style="--w:150px"><svg viewBox="0 0 170 170" role="img" aria-label="le liquide monte, l’oiseau penche"><line x1="11.5" y1="158" x2="156.4" y2="158" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><rect x="107.8" y="97.7" width="36" height="59.4" fill="#CFE6F7"/><path d="M107.8 89.6V157.6H143.8V89.6" fill="none" stroke="#7C93AB" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M65.5 86L74.5 86L77.2 154.4L62.8 154.4z" fill="#C8CFD8" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="73.6" cy="154.4" rx="17.1" ry="3.8" fill="#C8CFD8" stroke="none" stroke-width="1.4"/><circle cx="52.1" cy="126.3" r="13" fill="#FDF1F5" stroke="#7C93AB" stroke-width="1.3"/><path d="M39 126.2A13 13 0 1 0 65.1 126.2z" fill="#D8456B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M46.9 130.9L86.8 41.3L92 43.6L52.1 133.2z" fill="#FDF1F5" stroke="#7C93AB" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M47.8 130.3L72 75.9L76.1 77.7L51.9 132.1z" fill="#D8456B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="89.4" cy="42.4" r="10.3" fill="#D9503A" stroke="none" stroke-width="1.4"/><path d="M98.7 40.4L111.6 53.3L94.4 50.1z" fill="#8E2C1C" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M83.2 30.8L102.2 39.2L103 37.4L99.7 36L103.3 27.9L90.9 22.4L87.3 30.5L84 29z" fill="#334155" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="94" cy="41.3" r="2.4" fill="#fff" stroke="none" stroke-width="1.4"/><circle cx="94.7" cy="41.6" r="1.2" fill="#1E293B" stroke="none" stroke-width="1.4"/><circle cx="70" cy="86" r="2.9" fill="#475569" stroke="none" stroke-width="1.4"/></svg></div><p class="sch-n">le liquide monte, l'oiseau penche</p></div><div class="sch-card" style="--w:150px"><p class="sch-h">3</p><div class="sch-fig" style="--w:150px"><svg viewBox="0 0 170 170" role="img" aria-label="il bascule et trempe son bec"><line x1="11.5" y1="158" x2="156.4" y2="158" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><rect x="107.8" y="97.7" width="36" height="59.4" fill="#CFE6F7"/><path d="M107.8 89.6V157.6H143.8V89.6" fill="none" stroke="#7C93AB" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M65.5 86L74.5 86L77.2 154.4L62.8 154.4z" fill="#C8CFD8" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="73.6" cy="154.4" rx="17.1" ry="3.8" fill="#C8CFD8" stroke="none" stroke-width="1.4"/><circle cx="26" cy="89.1" r="13" fill="#FDF1F5" stroke="#7C93AB" stroke-width="1.3"/><path d="M13.2 91.6A13 13 0 0 0 38.8 91.6z" fill="#D8456B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M19.5 86.6L117.4 79.8L117.8 85.5L19.9 92.4z" fill="#FDF1F5" stroke="#7C93AB" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M20.5 87.2L102.2 81.5L102.5 86L20.8 91.7z" fill="#D8456B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="117.6" cy="82.7" r="10.3" fill="#D9503A" stroke="none" stroke-width="1.4"/><path d="M123.7 89.9L118.4 107.4L113.2 90.6z" fill="#8E2C1C" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M124.9 71.8L126.4 92.4L128.4 92.3L128.1 88.7L136.9 88.1L136 74.6L127.2 75.2L126.9 71.6z" fill="#334155" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="120.7" cy="86.2" r="2.4" fill="#fff" stroke="none" stroke-width="1.4"/><circle cx="120.8" cy="87" r="1.2" fill="#1E293B" stroke="none" stroke-width="1.4"/><circle cx="70" cy="86" r="2.9" fill="#475569" stroke="none" stroke-width="1.4"/></svg></div><p class="sch-n">il bascule et trempe son bec</p></div><div class="sch-card" style="--w:150px"><p class="sch-h">4</p><div class="sch-fig" style="--w:150px"><svg viewBox="0 0 170 170" role="img" aria-label="une bulle passe, le liquide redescend"><line x1="11.5" y1="158" x2="156.4" y2="158" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/><rect x="107.8" y="97.7" width="36" height="59.4" fill="#CFE6F7"/><path d="M107.8 89.6V157.6H143.8V89.6" fill="none" stroke="#7C93AB" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M65.5 86L74.5 86L77.2 154.4L62.8 154.4z" fill="#C8CFD8" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="73.6" cy="154.4" rx="17.1" ry="3.8" fill="#C8CFD8" stroke="none" stroke-width="1.4"/><circle cx="26.6" cy="93.7" r="13" fill="#FDF1F5" stroke="#7C93AB" stroke-width="1.3"/><path d="M13.8 90.9A13 13 0 1 0 39.3 90.9z" fill="#D8456B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M19.9 91.9L116.5 74.9L117.5 80.6L20.9 97.6z" fill="#FDF1F5" stroke="#7C93AB" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M20.9 92.4L58 85.8L58.8 90.3L21.6 96.8z" fill="#D8456B" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="43.4" cy="90.7" r="2.7" fill="#fff" stroke="#D8456B" stroke-width="1"/><circle cx="64.7" cy="86.9" r="2.7" fill="#fff" stroke="#D8456B" stroke-width="1"/><circle cx="87.7" cy="82.9" r="2.7" fill="#fff" stroke="#D8456B" stroke-width="1"/><circle cx="117" cy="77.7" r="10.3" fill="#D9503A" stroke="none" stroke-width="1.4"/><path d="M123.8 84.3L120.4 102.2L113.4 86.1z" fill="#8E2C1C" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M123.2 66.1L126.7 86.5L128.7 86.2L128.1 82.6L136.8 81.1L134.4 67.8L125.7 69.3L125.1 65.8z" fill="#334155" stroke="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="120.5" cy="80.9" r="2.4" fill="#fff" stroke="none" stroke-width="1.4"/><circle cx="120.6" cy="81.6" r="1.2" fill="#1E293B" stroke="none" stroke-width="1.4"/><circle cx="70" cy="86" r="2.9" fill="#475569" stroke="none" stroke-width="1.4"/></svg></div><p class="sch-n">une bulle passe, le liquide redescend</p></div></div><p class="schema-cap">Un cycle de l'oiseau. Après la dernière étape, le poids du bas le redresse, et tout recommence.</p></div>

1. **La tête refroidit.** L'eau du feutre s'évapore. Les molécules qui partent sont les plus rapides, et celles qui restent sont en moyenne plus lentes&nbsp;: c'est le froid que l'on ressent en sortant du bain.
2. **Le liquide monte.** Dans la tête froide, une partie de la vapeur se condense et la pression baisse. En bas, elle n'a pas changé. La vapeur du bas pousse donc le liquide dans le cou, comme l'air pousse une boisson dans une paille quand on aspire.
3. **L'oiseau bascule.** Le liquide qui monte emporte le centre de masse avec lui. Tant que celui-ci est sous le pivot, l'oiseau est un pendule, qui revient toujours. Quand il arrive à hauteur du pivot, plus rien ne le retient&nbsp;: l'oiseau plonge et mouille son bec.
4. **Une bulle remet tout à zéro.** Une fois l'oiseau couché, le bas du tube sort du liquide. Les deux ampoules communiquent, une bulle de vapeur file vers la tête, les pressions s'égalisent, et le liquide redescend par son propre poids. Le bas redevient lourd et l'oiseau se redresse.

<div class="dyn-fig">
<div class="fig-titre">L'oiseau et l'humidité de l'air</div>
<div class="jo-oiseau"></div>
<p class="dyn-cap">Un modèle simplifié de l'oiseau, dans une pièce à 20&nbsp;°C, en accéléré. Le cercle marque son centre de masse. En dessous, l'écart de température entre le bas et la tête&nbsp;; en tiretés, l'écart qui suffit à le faire basculer.</p>
</div>

En poussant l'humidité vers 95&nbsp;%, l'oiseau penche encore un peu, puis s'immobilise. L'air est déjà presque saturé d'eau et n'en accepte plus. On peut le vérifier en posant une cloche de verre sur l'oiseau et son verre&nbsp;: au bout d'un moment, il cesse de boire, alors que l'eau ne manque pas.

### Pourquoi pas de l'eau dans l'oiseau&nbsp;?

Le liquide coloré est en général du dichlorométhane, qui bout à 40&nbsp;°C. Cherchons l'écart de température nécessaire pour le faire monter de ${h = 10}$&nbsp;cm.

Il faut une différence de pression $\rho g h$, soit $1\\,326 \times 9{,}81\times 0{,}10 \approx 1\\,300$&nbsp;Pa. Or, autour de 20&nbsp;°C, la pression de vapeur saturante du dichlorométhane augmente d'environ 2&nbsp;000&nbsp;Pa par degré. Il suffit donc de

<p>$$\Delta T = \frac{1\,300}{2\,000} \approx 0{,}65\ \text{°C}.$$</p>

Moins d'un degré&nbsp;! Dans une pièce à 20&nbsp;°C et 50&nbsp;% d'humidité, un objet mouillé peut descendre jusqu'à 14&nbsp;°C environ. L'oiseau dispose donc de 6&nbsp;°C et n'en utilise que le dixième.

Avec de l'eau, la pression de vapeur n'augmente que de 145&nbsp;Pa par degré. Il faudrait presque 7&nbsp;°C d'écart pour la même hauteur&nbsp;: l'oiseau pencherait et resterait coincé. C'est ce que montre le bouton «&nbsp;Eau à la place&nbsp;». **Un liquide très volatil transforme un tout petit écart de température en une grande différence de pression.**

<details class="encadre">
<summary class="encadre-titre">Et avec un autre liquide dans le verre&nbsp;?</summary>

L'oiseau ne boit pas l'eau, il s'en sert pour mouiller sa tête. De l'alcool fort marche aussi, et même mieux, car il s'évapore plus vite. On peut également se passer de verre et chauffer légèrement l'ampoule du bas, avec la main ou une lampe&nbsp;: seul compte l'écart entre le bas et la tête.
</details>

### Une machine thermique

L'oiseau n'est pas un mouvement perpétuel. C'est un moteur, avec les mêmes organes qu'une machine à vapeur&nbsp;:

<table class="tbl">
<tr><th>organe</th><th>dans l'oiseau</th></tr>
<tr><td>source chaude</td><td>l'air de la pièce, qui réchauffe l'ampoule du bas</td></tr>
<tr><td>source froide</td><td>la tête, refroidie par l'évaporation</td></tr>
<tr><td>fluide</td><td>le dichlorométhane, qui s'évapore en bas et se condense en haut</td></tr>
<tr><td>travail</td><td>le liquide soulevé, puis les balancements</td></tr>
</table>

L'énergie vient de la chaleur de la pièce, mais une chaleur à température uniforme ne fait tourner aucun moteur&nbsp;: il faut une différence, et c'est **l'air sec** qui l'entretient. Le vrai carburant de l'oiseau est l'écart entre l'air de la pièce et un air saturé d'humidité. Le verre d'eau qui se vide en est la trace.

Son rendement est dérisoire. Avec un écart de 0,65&nbsp;°C autour de 293&nbsp;K, aucune machine ne peut convertir en travail plus de $0{,}65/293 \approx 0{,}2$&nbsp;% de la chaleur qui la traverse.

Le calcul complet a été donné [au concours Centrale en 2001](https://www.concours-centrale-supelec.fr/CentraleSupelec/2001/PC/sujets/phys1.pdf). Et la caméra thermique de *Sixty Symbols* montre très bien la tête froide&nbsp;:

{{< youtube-plus id="c-0-zH4Ip7w" ratio="16x9" width="600px" rounded=true shadow=true >}}

### Un peu d'histoire

Benjamin Franklin rapporte d'Allemagne en 1767 un tube de verre à deux ampoules, où un liquide se met à bouillir à la seule chaleur de la main. En 1872, l'Italien Enrico Bernardi en assemble trois pour faire un petit moteur entraîné par l'évaporation. Un oiseau semblable se vendait en Chine au début du XX<sup>e</sup> siècle, et l'on raconte qu'Einstein, de passage à Shanghai en 1922, en fut fasciné. La version américaine date de 1945, quand Miles Sullivan, des laboratoires Bell, en dépose le brevet.


## Sources

> Moffatt, H. K. «&nbsp;Euler's disk and its finite-time singularity&nbsp;», *Nature* 404, 833-834 (2000). [🌐](https://www.nature.com/articles/35009017)<br>
 van den Engh, G., Nelson, P. et Roach, J. «&nbsp;Numismatic gyrations&nbsp;», *Nature* 408, 540 (2000).<br>
 Bildsten, L. «&nbsp;Dissipation for Euler's disk and a desktop demonstration of coalescing neutron stars&nbsp;», arXiv (2001), paru sous le titre «&nbsp;Viscous dissipation for Euler's disk&nbsp;» dans *Physical Review E* 66, 056309 (2002). [🌐](https://arxiv.org/abs/gr-qc/0102046)<br>
 Moffatt, H. K. et Tokieda, T. «&nbsp;Celt reversals: a prototype of chiral dynamics&nbsp;», *Proceedings of the Royal Society of Edinburgh A* 138, 361-368 (2008).<br>
 Heyda, P. G. «&nbsp;Roller ball dynamics revisited&nbsp;», *American Journal of Physics* 70 (10), 1049-1051 (2002).<br>
 Gulick, D. W. et O'Reilly, O. M. «&nbsp;On the dynamics of the Dynabee&nbsp;», *Journal of Applied Mechanics* 67 (2), 321-325 (2000).<br>
 Articles «&nbsp;[Drinking bird](https://en.wikipedia.org/wiki/Drinking_bird)&nbsp;», «&nbsp;[Euler's Disk](https://en.wikipedia.org/wiki/Euler%27s_Disk)&nbsp;», «&nbsp;[Tippe top](https://en.wikipedia.org/wiki/Tippe_top)&nbsp;» et «&nbsp;[Gyroscopic exercise tool](https://en.wikipedia.org/wiki/Gyroscopic_exercise_tool)&nbsp;» de Wikipédia, pour l'histoire des jouets.

{{< script "js/dynsys.js" >}}
{{< script "js/oiseau.js" >}}
{{< script "js/legendes.js" >}}
{{< script "js/jouets.js" "module" >}}

+++
title = "Lentilles"
date = 2026-12-30T12:00:00+01:00
weight = 2
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.dyn-btns button[aria-pressed="true"] { background: #E0ECF7; }
@media (max-width: 480px) { #body-inner .anchor { display: none; } }
</style>

# Lentilles

Un rayon qui traverse une lentille se réfracte deux fois. Suivre chaque rayon avec la loi de Descartes est facile pour un ordinateur, mais n'explique pas pourquoi des rayons différents se retrouvent au même point. Près de l'axe, tout devient linéaire&nbsp;: la lentille entière tient dans un tableau de quatre nombres, et les formules des opticiens s'y lisent.

La vidéo construit une lentille avec VPython, comme l'intersection de deux sphères, et y fait passer un faisceau. Première surprise, le foyer est tout étalé. Seconde surprise, une fois le faisceau resserré, la distance focale des formules ne se compte ni depuis le centre de la lentille, ni depuis sa face de sortie. La vidéo cherche la bonne origine, puis retrouve toutes les formules par les matrices de transfert. Les [programmes](https://www.glowscript.org/#/user/cordier.info/folder/lentilles/) sont en ligne et modifiables.

{{< youtube-plus id="kW2AiM-aKDY" ratio="16x9" width="800" shadow="true" rounded="true" >}}

## Des rayons sans approximation

Dans l'animation, chaque rayon est réfracté exactement sur les deux sphères. Le point $F'$ et le plan $H'$, en magenta, viennent du calcul par matrices expliqué plus bas.

<div class="dyn-fig">
<div class="fig-titre">Un faisceau parallèle dans une lentille épaisse</div>
<div class="ol-epaisse"></div>
<p class="dyn-cap">Les rayons proches de l'axe (en bleu) passent par $F'$. Ceux du bord (en orangé) coupent l'axe avant&nbsp;: c'est l'aberration sphérique. Elle disparaît quand on réduit l'ouverture du faisceau.</p>
</div>

Deux choses à essayer. Fermez le faisceau&nbsp;: tous les rayons finissent par passer par $F'$, ce qui justifie le calcul linéaire. Puis donnez aux deux faces des rayons très différents&nbsp;: la distance focale ne change pas si on retourne la lentille, mais l'aberration, si. Une lentille presque plane d'un côté se place **face bombée vers le faisceau parallèle**.

## Une lentille est une matrice

Près de l'axe, un rayon est décrit par sa hauteur $y$ et son angle $\alpha$ avec l'axe, supposé petit. On note le couple $(y,\\, n\alpha)$, où $n$ est l'indice du milieu où il se trouve.

- **Avancer** d'une longueur $e$ dans un milieu d'indice $n$ change la hauteur, pas l'angle&nbsp;: $y$ devient $y + e\\,\alpha$.
- **Traverser une face** de rayon $R$ change l'angle, pas la hauteur. La loi de Descartes, avec des angles petits, donne $n\_2\alpha\_2 = n\_1\alpha\_1 - \dfrac{n\_2 - n\_1}{R}\\,y$.

<p>$$T = \begin{pmatrix} 1 & e/n \\ 0 & 1 \end{pmatrix}, \qquad S = \begin{pmatrix} 1 & 0 \\ -V & 1 \end{pmatrix} \quad\text{avec}\quad V = \frac{n_2 - n_1}{R}.$$</p>

Une lentille est une face, une épaisseur, une autre face. Sa matrice est le produit $M = S\_2\\,T\\,S\_1$, lu de droite à gauche dans l'ordre où la lumière rencontre les éléments&nbsp;:

<p>$$M = \begin{pmatrix} A & B \\ C & D \end{pmatrix}, \qquad C = -\left(V_1 + V_2 - \frac{e}{n}\,V_1V_2\right).$$</p>

<div class="bloc bloc-prop">
<div class="bloc-titre">Distance focale et plan principal</div>

Un rayon qui arrive parallèle à l'axe à la hauteur $y$ ressort à la hauteur $Ay$ avec l'angle $Cy$. Tout se passe comme s'il avait tourné d'un seul coup, sans changer de hauteur, sur un plan $H'$, avant de couper l'axe en $F'$. La distance de $H'$ à $F'$ est la distance focale

<p>$$f' = -\frac1C.$$</p>

</div>

En effet, un rayon à la hauteur $y$ sur $H'$, d'angle $Cy$, atteint l'axe après une distance $-y/(Cy) = -1/C$, la même pour tous&nbsp;: c'est pourquoi ils se rencontrent. Pour une lentille de verre dans l'air, de faces de rayons $R\_1$ et $R\_2$ (comptés positivement si leur centre est du côté de la sortie), $V\_1 = (n-1)/R\_1$ et $V\_2 = -(n-1)/R\_2$. On obtient la **formule des opticiens**&nbsp;:

<p>$$\frac{1}{f'} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2} + \frac{(n-1)\,e}{n\,R_1R_2}\right).$$</p>

Quand l'épaisseur $e$ est négligeable, le dernier terme disparaît.

### D'où compter la distance focale

Le plan $H'$ se trouve sans calcul&nbsp;: on prolonge tout droit le rayon qui entre et celui qui sort, et l'on marque leur croisement. Près de l'axe, tous ces croisements sont dans un même plan, le **plan principal image**. On oublie alors ce qui se passe dans le verre, et la lentille se comporte comme une lentille infiniment mince posée là. Un faisceau parallèle venant de l'autre côté donne de la même façon le **plan principal objet** $H$.

<div class="bloc bloc-prop">
<div class="bloc-titre">Plans principaux</div>

Si $S\_1$ et $S\_2$ sont les sommets de la face d'entrée et de la face de sortie,

<p>$$\overline{S_2H'} = -\frac{(n-1)\,e}{n\,R_1}\,f',$$</p>
<p>$$\overline{S_1H} = -\frac{(n-1)\,e}{n\,R_2}\,f'.$$</p>

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Un rayon entré parallèle à l'axe à la hauteur $y$ sort en $S\_2$ à la hauteur $Ay$, avec l'angle $Cy$. Le calcul de $M$ donne $A = 1 - V\_1e/n$. À la distance $x$ de $S\_2$, sa hauteur, prolongée en ligne droite, est $Ay + x\\,Cy$. Elle vaut $y$ pour $x = (1 - A)/C = -f'\\,V\_1e/n$, et $V\_1 = (n-1)/R\_1$. Le plan $H$ s'obtient en retournant la lentille.

</div>

Pour la lentille affichée au départ dans l'animation, avec deux faces de 6&nbsp;cm et une épaisseur de 2,6&nbsp;cm, $H'$ est à 0,93&nbsp;cm à l'intérieur du verre, et $f' = 6{,}47$&nbsp;cm. Compter depuis la face de sortie donnerait 5,5&nbsp;cm.

## Où se forme l'image

Plaçons un objet à la distance $d$ avant une lentille mince, et cherchons l'image à la distance $d'$ après elle. La matrice de l'ensemble est

<p>$$\begin{pmatrix} 1 & d' \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ -1/f' & 1 \end{pmatrix}\begin{pmatrix} 1 & d \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 - d'/f' & \; d + d' - dd'/f' \\ -1/f' & 1 - d/f' \end{pmatrix}.$$</p>

Il y a une image si tous les rayons partis d'un point arrivent au même point, **quel que soit leur angle de départ**. Le coefficient en haut à droite, qui multiplie l'angle, doit donc être nul. En divisant $d + d' - dd'/f' = 0$ par $dd'$, on obtient la formule de conjugaison.

<div class="bloc bloc-prop">
<div class="bloc-titre">Formule de conjugaison</div>

<p>$$\frac1d + \frac1{d'} = \frac1{f'}, \qquad \text{grandissement } \gamma = 1 - \frac{d'}{f'} = -\frac{d'}{d}.$$</p>

Un $d'$ négatif signale une image virtuelle, située avant la lentille. Avec des distances orientées depuis le centre $O$, on l'écrit $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac1{f'}$.

</div>

**Et pour une lentille épaisse&nbsp;?** La formule reste la même, à condition de compter $d$ jusqu'au plan $H$ et $d'$ à partir du plan $H'$. La vidéo le démontre avec les matrices, puis le vérifie sur la simulation. L'accord n'est pas parfait, car la formule suppose de petits angles. Quand la lentille est mince, $S\_1$, $S\_2$, $H$ et $H'$ se confondent avec le centre $O$.

<div class="dyn-fig">
<div class="fig-titre">Construire l'image</div>
<div class="ol-conj"></div>
<p class="dyn-cap">Déplacez l'objet à la souris ou au doigt. Le rayon parallèle à l'axe ressort par $F'$, celui du centre n'est pas dévié, celui qui passe par $F$ ressort parallèle. Les tiretés prolongent les rayons vers une image virtuelle.</p>
</div>

Trois situations à retrouver&nbsp;: l'appareil photo (objet loin, image petite près de $F'$), le vidéoprojecteur (objet un peu au-delà de $F$, grande image lointaine) et la loupe (objet entre $F$ et la lentille, image virtuelle agrandie). Avec une lentille divergente, l'image d'un objet réel est toujours virtuelle, droite et réduite.

## Sources

> Hecht, E. *Optique*, 4<sup>e</sup> édition, Pearson (2005), chapitres 5 et 6.<br>
 Gerrard, A. et Burch, J. M. *Introduction to Matrix Methods in Optics*, Dover (1994).

<script src="/js/dynsys.js"></script>
{{< script "js/optique/commun.js" >}}
{{< script "js/optique/lentilles.js" >}}
{{< script "js/legendes.js" >}}

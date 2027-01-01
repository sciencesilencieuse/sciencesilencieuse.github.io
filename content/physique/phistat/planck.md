+++
title = "La loi de Planck"
date = 2021-03-08T14:20:50+01:00
weight = 3
csscommun = ["maths.css", "dyn.css", "tqc.css", "relatge.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a href="../phistat/">‹ Température et pression</a>
<a href="../boltzmann/">‹ Le facteur de Boltzmann</a>
<a class="tqc-som" href="../">Thermo et φ stat</a>
</nav>

# La loi de Planck

Chauffez un morceau de fer. Il rougit, puis il devient orange, puis blanc. Chauffez un morceau de porcelaine à la même température&nbsp;: même rouge, même orange, même blanc. La matière n'y est pour rien. **Seule la température décide de la couleur.**

Comment une loi peut-elle ignorer à ce point de quoi sont faites les choses&nbsp;? En cherchant à répondre, on est tombé, un dimanche d'octobre 1900, sur la fin de la physique classique.

{{< youtube-plus id="ES7HYTVPhgY" ratio="16x9" width="800" shadow="true" rounded="true" >}}

## Tout ce qui est chaud brille

Les atomes contiennent des charges électriques. [La température](../phistat/) les secoue, et une charge secouée émet de la lumière. Tout corps rayonne donc, y compris celui qui lit cette page. Mais pas n'importe quelle lumière.

<div class="dyn-fig">
<div class="fig-titre">La forge</div>
<div class="pl-forge"></div>
<p class="dyn-cap">À gauche, la couleur de l'objet. À droite, son spectre, ramené à la même hauteur. Montez la température et suivez le maximum.</p>
</div>

La courbe garde toujours la même allure&nbsp;: une montée raide, un maximum, une longue traîne. Quand la température grimpe, elle glisse vers les courtes longueurs d'onde et entre dans le visible **par le rouge**. Voilà pourquoi une braise est rouge. Le reste de sa lumière, presque tout, est invisible. On le sent sur les joues.

<div class="bloc bloc-theo">
<div class="bloc-titre">Lois de Wien et de Stefan</div>

Le maximum se déplace en raison inverse de la température, et la puissance totale grandit comme sa puissance quatrième&nbsp;:

<p>$$\lambda_{\max}=\frac{2898\ \text{µm·K}}{T}$$</p>

<p>$$\frac{\mathcal P}{S}=\sigma T^4$$</p>

avec $\sigma=5{,}67\times10^{-8}$&nbsp;W·m<sup>−2</sup>·K<sup>−4</sup>.

</div>

Doublez la température, et chaque centimètre carré rayonne seize fois plus. Avec sa peau, un humain émet près de mille watts. Il ne s'éteint pas, parce que les murs de la pièce lui en renvoient presque autant.

<div class="encadre pieges">
<div class="encadre-titre">Pourquoi n'y a-t-il pas d'étoiles vertes&nbsp;?</div>

Le maximum du Soleil tombe à 502&nbsp;nm, en plein vert. Le Soleil est pourtant blanc. L'œil ne voit pas le maximum, il reçoit **toute** la courbe, et un mélange large de toutes les couleurs paraît blanc. De la braise à l'étoile bleue, on passe du rouge au bleu en traversant le blanc, jamais le vert.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Ce que savaient les potiers</div>

En 1792, Thomas Wedgwood, fils du célèbre céramiste anglais Josiah Wedgwood, remarque que tous les corps commencent à rougir à la même température. Dans la famille, le sujet est sérieux&nbsp;: une fournée ratée coûte cher, et l'on juge un four à la couleur de son œil. Le fils Wedgwood s'intéressait beaucoup à la lumière. Quelques années plus tard, il obtiendra des images sur du papier au nitrate d'argent, sans jamais réussir à les empêcher de noircir. Il a manqué la photographie de peu.

</div>

## Un four percé d'un petit trou

Une couleur de peinture dépend de la matière. Pour trouver une loi universelle, il faut un corps qui n'ait **pas** de couleur propre, qui avale toute lumière reçue. On l'appelle un corps noir. Le meilleur que l'on sache fabriquer n'est pas un objet. C'est un trou.

<div class="dyn-fig">
<div class="fig-titre">Le piège à lumière</div>
<div class="pl-four"></div>
<p class="dyn-cap">Même avec une paroi claire, un rayon qui entre a peu de chances de retrouver la sortie. À droite, la paroi et le trou vus de face.</p>
</div>

Vous connaissez cet effet. De loin, en plein jour, les fenêtres ouvertes d'un immeuble sont noires, même si les murs des chambres sont blancs. La pupille de votre œil est noire pour la même raison.

Chauffons maintenant la boîte. Ses parois émettent et absorbent sans cesse, et la lumière s'y met à l'équilibre, comme un gaz. Ce qui sort par le petit trou est un échantillon de cette lumière.

Et cette lumière ne peut pas dépendre de la boîte. Reliez par un tuyau deux fours de même température, l'un en fer, l'autre en porcelaine. Si l'un était plus lumineux, de la chaleur coulerait vers l'autre, sans aucun écart de température pour la pousser. [Le second principe](../entropie/#la-température-ou-le-prix-dun-joule) l'interdit. Kirchhoff le comprend vers 1860, et lance le défi&nbsp;: il existe une courbe universelle, trouvez-la. Il faudra quarante ans.

## Compter les ondes dans une boîte

Cette lumière est faite d'ondes. Lesquelles tiennent dans la boîte&nbsp;? Commençons par une corde tendue entre deux murs.

<div class="dyn-fig">
<div class="fig-titre">Ce qui tient entre deux murs</div>
<div class="pl-corde"></div>
<p class="dyn-cap">L'onde doit s'annuler aux deux bouts. Il faut donc un nombre entier de demi-ondes, et chaque entier donne une fréquence.</p>
</div>

Ces ondes s'appellent des **modes**. Ce sont les notes de la corde. À une dimension, elles sont régulièrement espacées. Dans une boîte, il faut des demi-ondes entières dans les trois directions à la fois.

<div class="dyn-fig">
<div class="fig-titre">Un damier qui palpite</div>
<div class="pl-modes3d"></div>
<p class="dyn-cap">Trois nombres entiers décrivent un mode. Rouge et bleu sont les deux signes du champ électrique.</p>
</div>

Combien y a-t-il de modes jusqu'à une fréquence donnée&nbsp;? Plaçons chaque mode à la position $(n\_x,n\_y,n\_z)$. Sa fréquence est proportionnelle à sa **distance à l'origine**. Compter les modes revient à compter les points dans un huitième de boule.

<div class="dyn-fig">
<div class="fig-titre">Un point, un mode</div>
<div class="pl-octant"></div>
<p class="dyn-cap">En rose, les modes de la dernière tranche de fréquence. Montez le rayon&nbsp;: les points deviennent une poudre, et leur nombre un volume.</p>
</div>

La coquille rose grossit comme le carré du rayon. **Plus la fréquence est haute, plus il y a de modes**, et cela ne s'arrête jamais.

<details class="encadre calcul">
<summary class="encadre-titre">Le compte exact</summary>

Dans un cube de côté $L$, un mode a la fréquence

<p>$$\nu=\frac c{2L}\sqrt{n_x^2+n_y^2+n_z^2}$$</p>

Les modes de fréquence inférieure à $\nu$ sont les points à coordonnées positives d'une boule de rayon $\frac{2L\nu}c$. Il y en a

<p>$$\frac18\times\frac43\pi\left(\frac{2L\nu}c\right)^3=\frac{4\pi\nu^3V}{3c^3}$$</p>

La lumière a deux polarisations, donc on double. Entre $\nu$ et $\nu+\mathrm d\nu$, et par unité de volume, il reste

<p>$$g(\nu)\,\mathrm d\nu=\frac{8\pi\nu^2}{c^3}\,\mathrm d\nu$$</p>

C'est exactement le même comptage que pour [le nuage des vitesses](../boltzmann/#le-nuage-des-vitesses)&nbsp;: une coquille, et sa surface.

</details>

## La catastrophe

Chaque mode est un réservoir d'énergie, comme un ressort. L'[équipartition](../phistat/#le-grand-partage) est formelle&nbsp;: chacun reçoit $k\_BT$, moitié pour le champ électrique, moitié pour le champ magnétique.

Or il y a une **infinité** de modes. Il faudrait donc une énergie infinie pour tiédir une boîte vide. Ou, si l'on y verse une énergie finie, elle se répartit entre une infinité de vases, et le niveau tombe à zéro.

<div class="dyn-fig">
<div class="fig-titre">Toujours plus de vases</div>
<div class="pl-vases"></div>
<p class="dyn-cap">La quantité d'eau est fixe. Ouvrez des vases, puis recommencez avec des marches, d'autant plus hautes que la fréquence est grande.</p>
</div>

Si c'était vrai, toute la chaleur du monde fuirait dans l'ultraviolet, puis au-delà. Ouvrir un four vous irradierait. L'Univers serait déjà froid. En 1911, Paul Ehrenfest trouve le nom qui convient&nbsp;: la **catastrophe ultraviolette**.

Nous avons pourtant déjà rencontré le remède. Dans l'air, les vibrations étaient [des réservoirs gelés](../boltzmann/#des-marches-trop-hautes), parce que leurs marches étaient trop hautes. Il suffirait que les modes de la lumière aient, eux aussi, des marches. Et que ces marches montent avec la fréquence.

## Des paquets

Supposons que l'énergie d'un mode de fréquence $\nu$ ne puisse valoir que $0$, $h\nu$, $2h\nu$, $3h\nu$… L'énergie moyenne n'est plus une aire sous une courbe lisse. C'est une somme de rectangles.

<div class="dyn-fig">
<div class="fig-titre">Quand les rectangles sont trop larges</div>
<div class="pl-marches"></div>
<p class="dyn-cap">L'aire bleue est l'énergie moyenne si tout est permis&nbsp;: k<sub>B</sub>T. L'aire rose est ce qui en reste quand l'énergie vient par paquets.</p>
</div>

Si le paquet est petit devant $k\_BT$, les rectangles épousent la bosse, et l'on retrouve la physique classique. S'il est gros, le mode ne peut presque jamais s'en offrir un seul. Il reste éteint.

<div class="bloc bloc-theo">
<div class="bloc-titre">Énergie moyenne d'un mode</div>

<p>$$\langle E\rangle=\frac{h\nu}{\mathrm e^{h\nu/k_BT}-1}$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Les calculs de la vidéo</summary>

Posons $x=\frac{h\nu}{k\_BT}$. Le niveau $n$ a pour poids le [facteur de Boltzmann](../boltzmann/) $\mathrm e^{-nx}$, et la somme des poids est une série géométrique&nbsp;:

<p>$$Z=\sum_{n\ge0}\mathrm e^{-nx}=\frac1{1-\mathrm e^{-x}}$$</p>

L'énergie moyenne est $h\nu\\,\langle n\rangle$, avec

<p>$$\langle n\rangle=\frac1Z\sum_{n\ge0}n\,\mathrm e^{-nx}=-\frac{\mathrm d\ln Z}{\mathrm dx}=\frac1{\mathrm e^x-1}$$</p>

Quand $x$ est petit, $\mathrm e^x-1\approx x$ et $\langle E\rangle\approx k\_BT$&nbsp;: c'est l'équipartition. Quand $x$ est grand, $\langle E\rangle\approx h\nu\\,\mathrm e^{-x}$&nbsp;: le mode est gelé.

</details>

## La bosse, enfin

Il ne reste qu'à multiplier. Combien de modes, fois combien d'énergie dans chacun.

<div class="dyn-fig">
<div class="fig-titre">Une montée, une descente, une bosse</div>
<div class="pl-produit"></div>
<p class="dyn-cap">Diminuez le quantum h&nbsp;: la bosse s'enfuit vers la droite et rejoint la catastrophe. L'échelle de hauteur s'adapte. La bande colorée est la lumière visible.</p>
</div>

À gauche, les modes sont pleins mais rares. À droite, ils sont innombrables mais vides. Entre les deux, une bosse, et elle tombe sur les mesures, aussi fines soient-elles.

<div class="bloc bloc-theo">
<div class="bloc-titre">Loi de Planck</div>

Énergie par unité de volume et de fréquence&nbsp;:

<p>$$u_\nu=\underbrace{\frac{8\pi\nu^2}{c^3}}_{\text{combien de modes}}\times\underbrace{\frac{h\nu}{\mathrm e^{h\nu/k_BT}-1}}_{\text{énergie de chacun}}$$</p>

avec $h=6{,}63\times10^{-34}$&nbsp;J·s.

</div>

<div class="encadre pieges">
<div class="encadre-titre">Deux courbes, deux sommets</div>

On peut compter l'énergie par tranche de fréquence ou par tranche de longueur d'onde. Les tranches ne se correspondent pas, car $\lambda=\frac c\nu$ étire un côté et tasse l'autre&nbsp;:

<p>$$u_\lambda=\frac{8\pi hc}{\lambda^5}\,\frac1{\mathrm e^{hc/\lambda k_BT}-1}$$</p>

Pour le Soleil, le maximum est à 502&nbsp;nm sur la première courbe et à 883&nbsp;nm sur l'autre. Aucune des deux n'a tort. «&nbsp;La couleur la plus émise&nbsp;» n'a simplement pas de sens tant que l'on n'a pas dit comment on découpe.

</div>

## Une carte postale et un acte de désespoir

<div class="encadre anecdote">
<div class="encadre-titre">Un dimanche à Berlin</div>

<img src="/planck1900.webp" alt="Portrait de Max Planck en facettes grises, avec la date 1900" width="170" loading="lazy" style="float:right;margin:0 0 .6em 1.2em;max-width:38%;height:auto">

Le dimanche 7&nbsp;octobre 1900, le physicien Heinrich Rubens et sa femme rendent visite aux Planck. Entre deux politesses, Rubens raconte ses dernières mesures&nbsp;: dans l'infrarouge lointain, le rayonnement devient simplement proportionnel à la température. Le soir même, dit-on, Planck trouve une formule qui relie les deux bouts de la courbe et l'envoie à Rubens par carte postale.

Il la présente le 19&nbsp;octobre. Rubens passe la nuit à la comparer à ses mesures, et vient annoncer au matin qu'elle est juste. Mais Planck n'a pas d'explication. Suivent, dira-t-il, les semaines les plus dures de sa vie. Lui qui se méfiait des atomes doit se résoudre à employer les comptages de **Boltzmann**, et à découper l'énergie en paquets. Le 14&nbsp;décembre, c'est fait. Trente ans plus tard, il parlera d'un «&nbsp;acte de désespoir&nbsp;».

</div>

La légende veut que Planck ait cherché à éviter la catastrophe ultraviolette. Les dates disent autre chose. L'argument de Rayleigh paraît la même année, sans faire grand bruit, et la catastrophe n'aura de nom qu'en 1911. Planck cherchait une formule juste, et une raison d'y croire.

Il pensait d'ailleurs que son découpage était un artifice, à effacer en faisant tendre $h$ vers zéro. Vous l'avez fait avec le curseur&nbsp;: [la courbe s'en va avec lui](../../meca/action/#planck). C'est Einstein qui, en 1905, prend les paquets au sérieux et les met **dans la lumière** elle-même.

Cette formule contient un trésor. Deux constantes, $h$ et $k\_B$, se lisent sur une simple courbe de four. Planck en déduit le nombre d'Avogadro et la charge de l'électron, à 3&nbsp;% près. En regardant une lueur, il pèse les atomes.

## Du four à l'Univers

La courbe n'est pas réservée aux fours. Une seule forme décrit tout ce qui est chaud, sur dix mille fois d'écart en température.

<div class="dyn-fig">
<div class="fig-titre">Une seule courbe pour tout</div>
<div class="pl-univers"></div>
<p class="dyn-cap">Les deux axes sont logarithmiques. Une courbe chaude passe au-dessus d'une courbe froide, partout.</p>
</div>

- **L'ampoule à filament.** À 2700&nbsp;K, moins d'un dixième de sa lumière est visible. C'était un radiateur qui éclaire un peu.
- **La Terre.** Elle reçoit la lumière d'un corps à 5772&nbsp;K et la rend comme un corps à 255&nbsp;K. Même énergie, mais vingt fois plus de photons. [La vie tourne dans ce courant](../entropie/#la-vie-un-moulin-dans-la-lumière).
- **Les trous noirs.** D'après Hawking, eux aussi suivent la loi de Planck. Pour une masse solaire, la température est de 62&nbsp;milliardièmes de kelvin. Personne ne l'a encore vu. [Leur entropie](../entropie/#trous-noirs-lentropie-sécrit-en-surface) vient de là.
- **Un gaz de photons.** En 1924, Bose retrouve la loi en comptant les photons comme des [objets impossibles à distinguer](../../tqc/gifted_amateur/tqc1/#lordre-des-créations).
- **Un temps qui s'enroule.** La théorie quantique des champs la retrouve encore, sans parler de paquets, en [repliant le temps sur lui-même](../../tqc/gifted_amateur/tqc9/#un-peigne-de-fréquences).

<div class="encadre anecdote">
<div class="encadre-titre">Des pigeons et le début du monde</div>

En 1964, Arno Penzias et Robert Wilson pointent vers le ciel une grande antenne en forme de cornet, dans le New Jersey. Un souffle persiste, jour et nuit, dans toutes les directions. Des pigeons nichent dans l'antenne. On les chasse, on nettoie ce que Penzias nomme avec tact une «&nbsp;matière diélectrique blanche&nbsp;». Le souffle reste. C'était la lumière de l'Univers chaud de ses débuts, refroidie à trois kelvins. Chaque centimètre cube autour de vous en contient encore 410&nbsp;photons.

En janvier 1990, John Mather présente à une assemblée d'astronomes le premier spectre du satellite COBE. Neuf minutes de mesures, et les points tombent exactement sur la courbe de Planck. La salle applaudit. Le plus beau corps noir jamais mesuré n'est pas un four, **c'est le ciel**.

</div>

## À retenir

1. Tout corps rayonne. La couleur d'un corps noir ne dépend que de sa température.
2. Un petit trou dans une boîte est plus noir que toute peinture, et sa lumière est universelle.
3. Les modes sont de plus en plus nombreux quand la fréquence monte. Avec l'équipartition, ce serait l'infini.
4. L'énergie vient par paquets $h\nu$. Les modes de haute fréquence sont **gelés**, comme les vibrations de l'air.
5. Loi de Planck = nombre de modes × énergie moyenne d'un mode.
6. Une seule courbe va du four du potier au fond de l'Univers.

Trois pages, et une même idée. L'agitation distribue de la monnaie, $k\_BT$. Tant que les marches sont basses, tout le monde a sa part, et c'est la température. Quand elles sont trop hautes, la part se perd, et la physique quantique se montre.

## Pour aller plus loin

> Feynman, R. *Le cours de physique*, mécanique, chapitre 41 (le mouvement brownien et le rayonnement). [🌐](https://www.feynmanlectures.caltech.edu/I_41.html)<br>
Fowler, M. «&nbsp;Planck's Route to the Black Body Radiation Formula and Quantization&nbsp;». [🌐](https://galileo.phys.virginia.edu/classes/252/PlanckStory.htm)<br>
Passon, O. et Grebe-Ellis, J. «&nbsp;Planck's radiation law, the light quantum, and the prehistory of indistinguishability&nbsp;» (2017). [🌐](https://arxiv.org/abs/1703.05635)<br>
Mather, J. Conférence Nobel (2006). [🌐](https://www.nobelprize.org/uploads/2018/06/mather_lecture.pdf)<br>
American Physical Society. «&nbsp;Holmdel Horn Antenna&nbsp;». [🌐](https://aps.org/programs/honors/history/historicsites/penziaswilson.cfm)<br>
*Dictionary of National Biography*. «&nbsp;Wedgwood, Thomas&nbsp;». [🌐](https://en.wikisource.org/wiki/Wedgwood,_Thomas_(DNB00))

<div class="tqc-nav"><a href="../boltzmann/">← Le facteur de Boltzmann</a><a class="tqc-som" href="../">Thermo et φ stat</a><a href="../entropie/">Entropie et information →</a></div>

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/relat/outils.js" >}}
{{< script "js/relatge/outils.js" >}}
{{< script "js/phistat/outils.js" >}}
{{< script "js/phistat/planck.js" >}}
{{< script "js/phistat/planck3d.js" "module" >}}

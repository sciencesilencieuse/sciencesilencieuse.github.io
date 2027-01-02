+++
title = "Images et matrices"
date = 2027-01-02T12:00:00+01:00
weight = 11
chapter = false
csscommun = ["maths.css", "dyn.css", "tqc.css", "ordinateur.css", "image.css"]
+++

# Images et matrices

Ouvrez une photo, et demandez à la machine ce qu'elle voit. Ni port, ni tours, ni ciel. Elle voit un tableau de nombres, avec des lignes et des colonnes&nbsp;: une matrice.

C'est une excellente nouvelle. Nous savons faire beaucoup de choses avec des nombres. Les additionner, les échanger, les comparer à leurs voisins. Chacun de ces gestes a un effet sur l'image, et presque toutes les retouches de votre téléphone se ramènent à trois questions&nbsp;:

- que faire d'un pixel **tout seul**&nbsp;? On change les couleurs&nbsp;;
- **où** le mettre&nbsp;? On tourne, on agrandit, on mélange&nbsp;;
- que lui disent ses **voisins**&nbsp;? On floute, on répare, on trouve les contours.

La troisième question mène à la **convolution**. C'est la même que celle des [fonctions de Green](../../../maths/algebre/green/#convolution), qui décrit l'écho d'une cathédrale ou la chaleur qui s'étale.

## Un tableau de nombres {#tableau}

Promenez la loupe sur la photo. Chaque case est un **pixel**, et chaque pixel contient trois nombres, entre 0 et 255&nbsp;: la quantité de rouge, de vert et de bleu.

<div class="dyn-fig">
<div class="fig-titre">La photo vue par la machine</div>
<div class="im-loupe"></div>
<p class="dyn-cap">Le port de La Rochelle. Cliquez sur la photo pour y poser la loupe, puis survolez les cases. Vous pouvez aussi prendre une photo à vous&nbsp;: elle servira à toutes les figures de la page, et ne quittera pas votre appareil.</p>
</div>

Le tableau a donc trois dimensions&nbsp;: la ligne, la colonne, la couleur. Pour cette photo, il a 411 lignes, 600 colonnes et 3 couleurs, soit 739&#8239;800 nombres d'un octet chacun. Le fichier, lui, est douze fois plus petit&nbsp;: le format JPEG a jeté ce que l'œil ne voit guère.

En Python, la bibliothèque **PIL** ouvre le fichier, et **numpy** manipule le tableau. Un tableau numpy est moins souple qu'une liste&nbsp;: sa taille est fixée d'avance, et toutes ses cases ont le même type. En échange, on calcule sur toutes les cases d'un coup, et bien plus vite.

{{< runpython lang="pyodide" mode="toggle" height="auto" width="800" data="larochelle.txt" upload=".jpg,.jpeg,.png" >}}
import io, base64
import numpy as np
import matplotlib.pyplot as plt
from PIL import Image

# La photo est fournie avec la page, codée en texte.
# Pour la vôtre, importez-la et écrivez : image = np.array(Image.open("maphoto.jpg").convert("RGB"))
octets = base64.b64decode(open("larochelle.txt").read())
image = np.array(Image.open(io.BytesIO(octets)))

print(image.shape)              # (lignes, colonnes, couleurs)
print(image[20, 200])           # le pixel de la ligne 20, colonne 200
print(image.dtype)              # uint8 : un entier sans signe, sur un octet

plt.imshow(image)
plt.show()
{{< /runpython >}}

<div class="encadre pieges">
<div class="encadre-titre">D'abord la ligne</div>

Un point de coordonnées $(x, y)$ se lit `image[y, x]`, et non `image[x, y]`. C'est l'usage des matrices&nbsp;: on donne la ligne, puis la colonne. De plus, la ligne 0 est **en haut**. Quand on descend dans l'image, $y$ augmente.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">La première photo numérique</div>

En 1957, l'ingénieur américain Russell Kirsch se demande ce qui se passerait si les ordinateurs pouvaient voir. Il fabrique un scanner et lui donne une photo de son fils Walden, âgé de trois mois. Le résultat a 176 pixels de côté, et ses pixels sont carrés, parce que c'était le plus simple à construire. Kirsch l'a regretté toute sa vie. À plus de quatre-vingts ans, il proposait encore de remplacer les carrés par des pièces de formes variées, comme dans une mosaïque.

</div>

## Trois nombres, toutes les couleurs {#couleurs}

### Additionner des lumières

Au fond de l'œil, trois sortes de cônes captent la lumière. Les uns réagissent surtout aux grandes longueurs d'onde, les autres aux moyennes, les derniers aux courtes. Le cerveau ne reçoit que ces trois signaux. Pour lui faire voir une couleur, il suffit donc de trois lampes bien choisies&nbsp;: une rouge, une verte, une bleue. C'est le codage **RVB** (RGB en anglais).

<div class="dyn-fig">
<div class="fig-titre">Trois lampes dans le noir</div>
<div class="im-synthese"></div>
<p class="dyn-cap">Déplacez les taches de lumière et réglez leur force. Là où elles se recouvrent, les nombres s'ajoutent.</p>
</div>

Rouge et vert donnent du **jaune**. Cela surprend, car en peinture le mélange est bien différent&nbsp;: un pigment *retire* de la lumière, une lampe en *ajoute*.

### Un écran de près

Approchez-vous très près d'un écran, avec une loupe ou une goutte d'eau. Il n'y a pas de jaune. Il y a des points rouges et des points verts, trop serrés pour que l'œil les sépare. Refaisons l'expérience&nbsp;: un damier de deux couleurs, avec des cases de plus en plus petites.

<div class="dyn-fig">
<div class="fig-titre">Le jaune qui n'existe pas</div>
<div class="im-damier"></div>
<p class="dyn-cap">Le damier ne contient que deux couleurs. Réduisez les cases jusqu'à un pixel&nbsp;: une troisième apparaît. Cherchez ensuite la valeur pour laquelle le carré uni, au milieu, disparaît.</p>
</div>

Une case sur deux est à 255, l'autre à 0. La moyenne est 128. Pourtant, à 128, le carré est bien trop sombre. Il ne disparaît qu'aux environs de **188**.

Le damier envoie réellement la moitié de la lumière. C'est donc le nombre 128 qui ment&nbsp;: il ne commande pas la moitié de la lumière, mais à peine plus d'un cinquième. L'œil distingue bien mieux les tons sombres que les tons clairs, et l'on a réservé plus de nombres aux tons sombres. La quantité de lumière suit à peu près la loi

<p>$$\text{lumière} \approx \left(\frac{v}{255}\right)^{2{,}2}$$</p>

et la moitié de la lumière demande ${v = 255 \times 0{,}5^{1/2{,}2} \approx 186}$. Cet exposant s'appelle le **gamma**. Beaucoup de logiciels l'oublient, et font la moyenne des nombres au lieu de celle des lumières&nbsp;: quand ils rétrécissent une photo de nuit, les petites lampes s'éteignent. Par simplicité, nous l'oublierons aussi dans la suite.

<div class="encadre anecdote">
<div class="encadre-titre">Votre appareil photo invente les deux tiers des couleurs</div>

Un capteur ne sait compter que des grains de lumière, sans voir leur couleur. En 1976, chez Kodak, Bryce Bayer fait breveter une solution&nbsp;: poser devant chaque capteur un minuscule filtre rouge, vert ou bleu, en damier. Il y a deux verts pour un rouge et un bleu, car l'œil doit au vert presque toute sa finesse. Chaque pixel ne mesure donc qu'**un seul** de ses trois nombres. Les deux autres sont devinés à partir des voisins. C'est déjà une [convolution](#convolution).

</div>

### Toutes les couleurs à la fois

Trois octets, c'est 24 bits, et donc $2^{24} = 256^3 = 16\\,777\\,216$ couleurs. Peut-on les montrer toutes&nbsp;? Ce nombre est aussi $4096^2$. Une image carrée de 4096 pixels de côté peut donc contenir **chaque couleur exactement une fois**.

On dessine d'abord un carré de $256\times256$ gros pixels&nbsp;: le rouge augmente vers le bas, le vert vers la droite. Chaque gros pixel est ensuite découpé en $16\times16$ petits, où l'on enroule les 256 bleus en spirale.

<div class="dyn-fig">
<div class="fig-titre">Seize millions de couleurs</div>
<div class="im-toutes"></div>
<p class="dyn-cap">Cliquez pour approcher de quatre en quatre. Aucune couleur n'apparaît deux fois.</p>
</div>

La construction de la spirale est un bel [exercice d'indices](#exercices).

## Un pixel tout seul {#pixel}

### Une matrice pour les couleurs

Une couleur est une colonne de trois nombres. On peut donc la multiplier par une matrice. Chaque ligne dit comment fabriquer une nouvelle composante à partir des trois anciennes&nbsp;:

<p>$$\begin{pmatrix} r' \\ v' \\ b' \end{pmatrix} = \begin{pmatrix} 0{,}393 & 0{,}769 & 0{,}189 \\ 0{,}349 & 0{,}686 & 0{,}168 \\ 0{,}272 & 0{,}534 & 0{,}131 \end{pmatrix}\begin{pmatrix} r \\ v \\ b \end{pmatrix}$$</p>

Cette matrice-là jaunit l'image comme une vieille photo&nbsp;: c'est le filtre «&nbsp;sépia&nbsp;».

<div class="dyn-fig">
<div class="fig-titre">Le mélangeur</div>
<div class="im-melangeur"></div>
<p class="dyn-cap">Tirez la barre pour comparer. Changez les coefficients, en nombres à virgule ou en fractions. Un résultat plus grand que 255 est ramené à 255, un résultat négatif à 0.</p>
</div>

Regardez les deux gris. La **moyenne** donne le même poids aux trois couleurs. L'**œil**, lui, trouve un vert bien plus clair qu'un bleu de même valeur. D'où ces poids, hérités de la télévision&nbsp;: $0{,}299$ pour le rouge, $0{,}587$ pour le vert, $0{,}114$ pour le bleu.

Dans les deux cas, les trois lignes sont identiques. Le **rang** de la matrice vaut 1&nbsp;: tout l'espace des couleurs s'écrase sur une seule droite, celle des gris. Aucun calcul ne pourra rendre ses couleurs à l'image, et les logiciels qui «&nbsp;colorisent&nbsp;» les vieilles photos doivent les inventer. La matrice «&nbsp;daltonien&nbsp;» est une version grossière du même phénomène&nbsp;: rouge et vert y deviennent presque impossibles à distinguer.

### Une courbe pour les valeurs

Plus simple encore&nbsp;: appliquer la même fonction aux trois nombres. Une ligne de Python suffit, sans aucune boucle.

```python
negatif = 255 - image
seuil = np.where(image < 128, 0, 255)
```

Une telle fonction n'a que 256 valeurs de départ possibles. On peut donc la dessiner en entier. C'est l'outil «&nbsp;courbes&nbsp;» des logiciels de retouche.

<div class="dyn-fig">
<div class="fig-titre">La courbe</div>
<div class="im-courbe"></div>
<p class="dyn-cap">Tirez les points prune. En bas, l'histogramme de la photo&nbsp;: plus une barre est haute, plus il y a de pixels de cette valeur. À droite, celui de l'image transformée.</p>
</div>

Là où la courbe est **raide**, les valeurs s'écartent et le contraste augmente. Là où elle est **plate**, des valeurs différentes se confondent, et le détail est perdu pour toujours.

<div class="encadre pieges">
<div class="encadre-titre">Plus clair que blanc</div>

Essayez «&nbsp;+ 80 sur un octet&nbsp;». Les tours claires deviennent noires&nbsp;! Dans un tableau `uint8`, $200 + 80$ ne donne pas $280$ mais $24$, parce que le compteur repart de zéro après $255$. Il faut passer par des entiers plus longs, puis borner le résultat&nbsp;: `np.clip(image.astype(int) + 80, 0, 255)`. La page sur [les nombres en machine](../nombres/#voir-un-dépassement-une-image-en-6-bits) montre ce piège bit par bit, en réduisant cette même photo à 64 couleurs.

</div>

### Une image dans une autre

Les huit bits d'un octet n'ont pas la même importance. Le premier vaut 128, le dernier ne vaut que 1. Changez le dernier bit de chaque nombre&nbsp;: personne ne verra rien. Il y a donc de la place pour un secret.

<div class="dyn-fig">
<div class="fig-titre">L'image cachée</div>
<div class="im-secret"></div>
<p class="dyn-cap">On remplace les derniers bits de la photo par les premiers bits d'une autre image. À partir de combien de bits voyez-vous que la photo a été modifiée&nbsp;?</p>
</div>

Cacher un message, plutôt que le rendre illisible, c'est la **stéganographie**. L'idée est vieille. Hérodote raconte qu'un tyran de Milet fit raser la tête d'un esclave, y fit tatouer son message, attendit que les cheveux repoussent, puis envoya l'homme en voyage. Nos photos sont plus rapides. Mais il suffit de les enregistrer en JPEG pour effacer le secret, puisque ce format sacrifie justement les détails invisibles.

## Déplacer les pixels {#deplacer}

### Découper, retourner, transposer

Cette fois, les couleurs ne changent pas. Seule la place change. Le plus simple est de **recadrer**&nbsp;: on garde un morceau du tableau.

```python
tour = image[20:140, 10:85]       # lignes 20 à 139, colonnes 10 à 84
miroir = image[:, ::-1]           # toutes les lignes, colonnes à l'envers
transposee = image.transpose(1, 0, 2)   # lignes et colonnes échangées
```

Avec ces quelques opérations, on fabrique toutes les autres.

<div class="dyn-fig">
<div class="fig-titre">Trois gestes</div>
<div class="im-deplacer"></div>
<p class="dyn-cap">À gauche, la photo. À droite, un petit tableau de douze cases qui subit les mêmes opérations.</p>
</div>

<div class="encadre pieges">
<div class="encadre-titre">Transposer n'est pas tourner</div>

Pour tourner une image, on est tenté d'écrire `tournee[j, i] = image[i, j]`. L'image est bien couchée, et l'on croit avoir réussi. Mais regardez de près&nbsp;: c'est une **image dans un miroir**. Un texte y serait illisible. La transposition est une symétrie par rapport à la diagonale. Pour un vrai quart de tour vers la gauche, il faut aussi renverser les lignes&nbsp;: `tournee[largeur - 1 - j, i] = image[i, j]`.

Deux miroirs font une rotation, un seul n'en fait jamais. C'est la règle du [groupe des symétries](../../../maths/algebre/groupes/#symétries-et-groupes) d'une figure.

</div>

### N'importe quelle matrice

Plaçons l'origine au centre de la photo. Un pixel se trouve alors au bout d'un vecteur $(x, y)$, et une matrice $2\times2$ l'envoie ailleurs. Tout est fixé par le sort de deux flèches, $u$ et $v$. **Les colonnes de la matrice sont leurs points d'arrivée.**

<div class="dyn-fig">
<div class="fig-titre">Deux flèches emmènent toute la photo</div>
<div class="im-affine"></div>
<p class="dyn-cap">Tirez le bout des flèches, ou changez les coefficients. Puis agrandissez, et choisissez «&nbsp;Partir du départ&nbsp;».</p>
</div>

Il y a une surprise dans le programme. L'idée naturelle est de prendre chaque pixel, de calculer où il va, et de l'y déposer. Agrandissez ainsi la photo&nbsp;: elle est **criblée de trous**. C'est normal, puisqu'il y a plus de cases à remplir que de pixels à poser.

Il faut raisonner à l'envers. On prend chaque case **d'arrivée**, et on lui demande d'où elle vient. Il faut donc la matrice **inverse**. Plus un seul trou.

<div class="encadre calcul">
<div class="encadre-titre">Entre quatre pixels</div>

La case d'arrivée vient rarement du centre exact d'un pixel. Elle tombe par exemple en $(12{,}3\\,;\\,45{,}8)$. Le plus simple est de prendre le pixel le plus proche, mais l'image agrandie montre alors de gros carrés. On fait mieux en mélangeant les quatre pixels voisins, chacun d'autant plus qu'il est plus près. C'est l'**interpolation bilinéaire**&nbsp;:

<p>$$\begin{pmatrix} 1-s & s \end{pmatrix}\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} 1-t \\ t \end{pmatrix}$$</p>

où $a, b, c, d$ sont les quatre pixels, et $s$ et $t$ les parties décimales de la ligne et de la colonne. Mais cela n'invente aucun détail. Les enquêteurs des séries, qui agrandissent un reflet jusqu'à lire une plaque d'immatriculation, ont beaucoup de chance.

</div>

### Le chat d'Arnold

Prenons une matrice à coefficients entiers et de déterminant 1&nbsp;:

<p>$$\begin{pmatrix} x' \\ y' \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} \quad \text{modulo } N$$</p>

Elle étire la photo en biais. Ce qui dépasse du cadre rentre par l'autre côté, c'est le sens du «&nbsp;modulo&nbsp;». Recommencez plusieurs fois. En trois ou quatre étapes, il ne reste qu'une bouillie. Patientez.

<div class="dyn-fig">
<div class="fig-titre">Mélanger pour mieux retrouver</div>
<div class="im-chat"></div>
<p class="dyn-cap">À chaque étape, tous les pixels changent de place, et aucun ne se perd.</p>
</div>

La photo **revient**, au pixel près&nbsp;! Le déterminant vaut 1, donc deux pixels n'arrivent jamais sur la même case&nbsp;: chaque étape est une simple permutation. Or une permutation, répétée assez longtemps, finit toujours par tout remettre en place. Ce qui étonne est la vitesse. On pourrait craindre des milliards d'étapes, mais Freeman Dyson et Harold Falk ont montré en 1992 qu'il n'en faut jamais plus de $3N$.

Avec une infinité de points, au lieu d'une grille, la photo ne reviendrait pas. Étirer, replier, recommencer&nbsp;: c'est la recette du [chaos](../../../physique/chaos/attracteurs/#étirer-replier). Le mathématicien Vladimir Arnold l'avait illustrée dans les années 1960 par une tête de chat, et le nom est resté.

## Regarder les voisins&nbsp;: la convolution {#convolution}

### Un petit tableau qui se promène

Jusqu'ici, chaque pixel vivait seul. Pour flouter, il faut qu'il parle à ses voisins. Écrivons dans un petit tableau, le **noyau**, l'importance que l'on donne à chacun. Puis promenons ce noyau sur toute l'image.

<div class="dyn-fig">
<div class="fig-titre">Case par case</div>
<div class="im-noyau"></div>
<p class="dyn-cap">Cliquez dans le tableau de départ pour changer une case, dans celui d'arrivée pour voir d'où vient un nombre. Comparez surtout les deux lectures, «&nbsp;Ramasser&nbsp;» et «&nbsp;Déposer&nbsp;».</p>
</div>

Les deux boutons racontent le même calcul.

- **Déposer.** Chaque case de départ pose une copie du noyau autour d'elle, multipliée par sa valeur. On additionne toutes les copies. C'est le geste du [pinceau](../../../maths/algebre/green/#un-pinceau)&nbsp;: la photo dit où passer, le noyau dit quelle tache laisser.
- **Ramasser.** Chaque case d'arrivée regarde ses neuf voisines, les pondère et fait la somme.

Regardez bien les coefficients dans la seconde lecture&nbsp;: le noyau y est **retourné**, tête en bas et gauche à droite. Si une case dépose son 4 en haut à gauche, alors la case qui le reçoit doit aller le chercher en bas à droite.

<div class="bloc bloc-def">
<div class="bloc-titre">Convolution d'une image</div>

<p>$$(f * G)[y, x] = \sum_{j}\sum_{i} \underbrace{f[y-j,\; x-i]}_{\small\text{un voisin}}\;\underbrace{G[j, i]}_{\small\text{son poids}}$$</p>

</div>

On reconnaît le signe moins de la page sur les [fonctions de Green](../../../maths/algebre/green/#convolution). Là-bas, c'était un âge, «&nbsp;maintenant moins l'instant du coup&nbsp;». Ici, c'est une distance&nbsp;: le point que je regarde, moins celui qui a laissé la tache. Le noyau **est** la fonction de Green du filtre, sa réponse à un seul point allumé. Le premier défi de la figure vous l'a montré.

Comme là-bas, deux conditions suffisent pour qu'une retouche soit une convolution&nbsp;: elle est **linéaire**, et elle fait **la même chose partout**.

### Neuf nombres, mille effets

<div class="dyn-fig">
<div class="fig-titre">Le laboratoire</div>
<div class="im-filtres"></div>
<p class="dyn-cap">Le même calcul sur toute la photo, couleur par couleur. Essayez les modèles, puis inventez votre noyau.</p>
</div>

Un noyau se lit d'un coup d'œil.

- **La somme** de ses coefficients dit ce que deviennent les zones unies. Si elle vaut 1, elles ne changent pas. Si elle vaut 0, elles s'éteignent, et il ne reste que les différences.
- **Tous positifs**, les coefficients font une moyenne&nbsp;: c'est un flou.
- **Des signes opposés** font une soustraction entre voisins, donc une **dérivée**. Le noyau «&nbsp;Pente&nbsp;» soustrait la gauche à la droite. Le noyau «&nbsp;Contours&nbsp;» compare un pixel à ses quatre voisins&nbsp;: c'est un laplacien, $\frac{\partial^2 f}{\partial x^2}+\frac{\partial^2 f}{\partial y^2}$, avec des pixels à la place des infiniment petits.

Et la netteté&nbsp;? Son noyau est égal à «&nbsp;Rien&nbsp;» moins «&nbsp;Contours&nbsp;». On ajoute donc à la photo ce qui dépasse de sa moyenne locale. Rien n'est révélé, les bords sont seulement exagérés. Poussez un peu trop, et des liserés clairs apparaissent le long des toits.

{{< runpython lang="pyodide" mode="toggle" height="auto" width="800" data="larochelle.txt" upload=".jpg,.jpeg,.png" >}}
import io, base64
import numpy as np
import matplotlib.pyplot as plt
from PIL import Image

image = np.array(Image.open(io.BytesIO(base64.b64decode(open("larochelle.txt").read()))))

def convoluer(f, G):
    """Une copie décalée de toute l'image par coefficient du noyau : c'est la lecture « Déposer »."""
    r = len(G) // 2                                   # le noyau a 2r + 1 lignes
    h, l, _ = f.shape
    grand = np.pad(f, ((r, r), (r, r), (0, 0)), mode="edge").astype(float)   # bords prolongés
    resultat = np.zeros(f.shape)
    for j in range(2*r + 1):
        for i in range(2*r + 1):
            resultat += G[j][i] * grand[2*r-j : 2*r-j+h, 2*r-i : 2*r-i+l]
    return np.clip(resultat, 0, 255).astype(np.uint8)

nettete = [[ 0, -1,  0],
           [-1,  5, -1],
           [ 0, -1,  0]]

plt.imshow(convoluer(image, nettete))
plt.show()
{{< /runpython >}}

<details class="encadre">
<summary class="encadre-titre">Et au bord de l'image&nbsp;?</summary>

Un pixel du bord n'a pas neuf voisins. Il faut donc inventer ceux qui manquent, et chaque choix laisse une trace.

- **Du noir.** L'image s'assombrit sur ses bords, comme si la lumière fuyait.
- **Le dernier pixel, répété.** C'est le choix des figures de cette page.
- **Un miroir.** On reflète la photo de l'autre côté du bord. Rien ne fuit, et l'on reconnaît la [méthode des images](../../../maths/algebre/green/#images) des physiciens, avec ses sources fantômes derrière la paroi.

</details>

### Flouter encore

Floutez une image. Puis floutez le résultat, et ainsi de suite. Deux flous n'en font qu'un, plus large&nbsp;: ${(f\*G)\*G = f\*(G\*G)}$. Mais de quelle forme&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">La cloche qui vient toute seule</div>
<div class="im-repete"></div>
<p class="dyn-cap">À droite, une coupe de la tache laissée par tous les flous successifs, en ocre. En pointillé bleu, une courbe en cloche de même largeur.</p>
</div>

Le noyau de départ est un pavé aux bords francs. Après deux passages, c'est un triangle. Après cinq, on ne le distingue plus d'une **cloche de Gauss**, celle de la [loi normale](../../../maths/proba/lois/#loi-normale). C'est le même phénomène que pour une somme de dés, et c'est aussi la [goutte de chaleur qui s'étale](../../../maths/algebre/green/#chaleur)&nbsp;: flouter une photo, c'est la laisser refroidir.

Remarquez la lenteur. Pour une tache deux fois plus large, il faut **quatre fois** plus de passages, car la largeur croît comme la racine du nombre de flous.

<div class="encadre calcul">
<div class="encadre-titre">Combien ça coûte&nbsp;?</div>

Un téléphone floute l'arrière-plan d'un portrait de 12 millions de pixels avec un noyau de, disons, $61\times61$. En direct, il faut $61^2 = 3721$ multiplications par pixel et par couleur, soit plus de cent milliards en tout. Deux astuces évitent cela.

- **Séparer.** La cloche à deux dimensions est le produit d'une cloche en $x$ et d'une cloche en $y$. Sa matrice est de rang 1. On floute les lignes, puis les colonnes&nbsp;: $61 + 61 = 122$ multiplications, trente fois moins.
- **Passer par Fourier.** La convolution [devient une multiplication](../../../maths/algebre/green/#fourier). Avec la [FFT](../../../maths/algebre/fft/), le coût par pixel ne dépend presque plus de la taille du noyau.

</div>

Peut-on revenir en arrière, et rendre une photo nette&nbsp;? En principe oui, et en pratique c'est très délicat. Le moindre bruit est amplifié sans pitié. La page sur les fonctions de Green raconte [pourquoi](../../../maths/algebre/green/#défaire-un-flou), avec les premières images du télescope Hubble.

### Trouver les contours

Un contour est un endroit où l'image change vite. Mesurons donc sa pente, dans les deux directions. Si la pente horizontale vaut $I\_x$ et la pente verticale $I\_y$, le vecteur $(I\_x, I\_y)$ est le **gradient**. Sa longueur $\sqrt{I\_x^2 + I\_y^2}$ dit si le contour est marqué, et sa direction dit vers où l'image s'éclaircit.

<div class="dyn-fig">
<div class="fig-titre">La photo devient un dessin</div>
<div class="im-contours"></div>
<p class="dyn-cap">«&nbsp;Pente horizontale&nbsp;» fait ressortir les bords verticaux des tours, «&nbsp;Pente verticale&nbsp;» les quais et les toits. Le seuil ne garde que les pentes assez fortes.</p>
</div>

Le moindre défaut de la photo a aussi ses bords. On floute donc un peu **avant** de dériver. Or dériver un flou ou flouter avec une dérivée, c'est pareil&nbsp;: $(f\*G)\' = f\*G\'$. Un seul noyau suffit pour les deux.

<div class="encadre anecdote">
<div class="encadre-titre">Le filtre que personne n'avait publié</div>

Les noyaux utilisés ici portent le nom d'Irwin Sobel. Ce jeune chercheur les présente avec Gary Feldman en 1968, lors d'un exposé au laboratoire d'intelligence artificielle de Stanford. Aucun article ne suit. Le filtre circule de bouche à oreille, puis par une ligne dans un manuel, et devient l'un des plus utilisés au monde. Des décennies plus tard, Sobel a dû rédiger une note pour raconter d'où il venait.

</div>

Les réseaux de neurones qui reconnaissent les images ont repris l'idée, avec une différence. Au lieu de choisir les neuf nombres, on laisse la machine les **apprendre**. Et que trouve-t-elle, dans ses premières couches&nbsp;? Des détecteurs de bords et de taches de couleur, très proches des nôtres.

### Quand la moyenne ne suffit plus

Une vieille photo est couverte de poussières. Chaque grain est un pixel tout blanc ou tout noir. La moyenne des neuf voisins n'efface pas le grain&nbsp;: elle l'étale. Essayons autre chose. Rangeons les neuf valeurs par ordre croissant, et gardons celle du milieu, la **médiane**. Un intrus se retrouve forcément au bout de la file, et on l'ignore.

<div class="dyn-fig">
<div class="fig-titre">Le vote des voisins</div>
<div class="im-bruit"></div>
<p class="dyn-cap">«&nbsp;Poivre et sel&nbsp;» remplace quelques pixels par du noir ou du blanc. «&nbsp;Grain&nbsp;» décale un peu tous les pixels, comme une photo prise dans la pénombre.</p>
</div>

La médiane **n'est pas une convolution**, car elle n'est pas linéaire&nbsp;: la médiane d'une somme n'est pas la somme des médianes. On y perd les belles règles de calcul, et Fourier avec elles. On y gagne un filtre qui nettoie sans trop baver sur les bords.

## Rétrécir sans écraser {#coutures}

Terminons par un tour de magie, qui rassemble presque toute la page. Comment rendre une photo moins large&nbsp;? L'écraser déforme tout. La recadrer coupe les bords. En 2007, Shai Avidan et Ariel Shamir proposent une troisième voie&nbsp;: retirer, sur chaque ligne, **le pixel qui manquera le moins**.

<div class="dyn-fig">
<div class="fig-titre">Les coutures</div>
<div class="im-couture"></div>
<p class="dyn-cap">Réduisez la largeur et comparez les trois méthodes. Montrez ensuite les coutures, en rouge&nbsp;: elles passent par le ciel et l'eau, et contournent les tours.</p>
</div>

Quel pixel manquera le moins&nbsp;? Celui qui ressemble à ses voisins. C'est le **gradient** qui le dit. Mais si chaque ligne choisissait librement, l'image se déchirerait. On impose donc aux pixels retirés de former une **couture**&nbsp;: un chemin de haut en bas, qui ne se décale que d'une colonne au plus à chaque ligne.

Il reste à trouver la couture la moins coûteuse. Elles sont innombrables, mais une remarque suffit. La meilleure couture qui arrive en un pixel prolonge forcément la meilleure de celles qui arrivent juste au-dessus&nbsp;:

<p>$$C[y, x] = e[y, x] + \min\bigl(C[y-1, x-1],\; C[y-1, x],\; C[y-1, x+1]\bigr)$$</p>

où $e$ est la longueur du gradient. On remplit le tableau $C$ ligne par ligne, on prend le minimum de la dernière ligne, et on remonte. C'est de la [programmation dynamique](../gloutons-dynamique/#quand-les-sous-problèmes-se-répètent-la-programmation-dynamique). Une couture coûte un seul passage sur l'image. On la retire, et on recommence.

La magie a ses limites. Jusque vers 85&nbsp;% de la largeur, les deux tours sont presque intactes. Ensuite il n'y a plus assez de ciel vide, les coutures doivent bien passer quelque part, et la petite tour se met à maigrir.

## À retenir

| Question | Outil | Exemples |
|---|---|---|
| que faire d'un pixel&nbsp;? | une matrice $3\times3$, une courbe | gris, sépia, négatif, contraste |
| où le mettre&nbsp;? | une matrice $2\times2$, et son **inverse** pour programmer | rotation, zoom, miroir |
| que disent ses voisins&nbsp;? | une **convolution** par un noyau | flou, netteté, contours |
| et si l'on vote&nbsp;? | un tri, la médiane | poussières, pixels morts |

## Exercices {#exercices}

Les quatre premiers viennent d'un TP du lycée Léonce Vieljeux, à La Rochelle, où la photo était celle d'une [girafe](https://info-tsi-vieljeux.github.io/semestre_1/tp7image/).

<details class="exercice">
<summary class="exercice-titre">Trois carrés de lumière</summary>

Le programme dessine trois carrés de couleur, mais le dernier recouvre les autres. Le modifier pour que les couleurs **s'additionnent** là où les carrés se superposent.

{{< runpython lang="pyodide" mode="toggle" height="auto" width="800" >}}
import numpy as np
import matplotlib.pyplot as plt

n = 400
synthese = np.zeros((n, n, 3), dtype=np.uint8)
synthese[125:325,  50:250] = [255, 0, 0]
synthese[ 50:250, 100:300] = [0, 255, 0]
synthese[150:350, 150:350] = [0, 0, 255]

plt.imshow(synthese)
plt.show()
{{< /runpython >}}

<details class="solution">
<summary>Solution</summary>

On peut dessiner une à une les zones communes. Il y a plus court&nbsp;: remplacer `=` par `+=`. Chaque carré ajoute sa lumière à ce qui est déjà là. Aucun octet ne déborde, puisque chaque couleur n'est ajoutée qu'une fois.

```python
synthese[125:325,  50:250] += np.array([255, 0, 0], dtype=np.uint8)
synthese[ 50:250, 100:300] += np.array([0, 255, 0], dtype=np.uint8)
synthese[150:350, 150:350] += np.array([0, 0, 255], dtype=np.uint8)
```

</details>
</details>

<details class="exercice">
<summary class="exercice-titre">La spirale des bleus</summary>

Fabriquer un tableau de $16\times16$ entiers qui contient les nombres de 0 à 255 enroulés en spirale&nbsp;: 0 en haut à gauche, puis vers la droite, dans le sens des aiguilles d'une montre, et 255 au centre.

<details class="solution">
<summary>Solution</summary>

On avance tout droit. Si la case suivante est hors du tableau ou déjà remplie, on tourne à droite.

```python
def spirale(n):
    t = -np.ones((n, n), dtype=int)
    y, x, dy, dx = 0, 0, 0, 1
    for k in range(n*n):
        t[y, x] = k
        if not (0 <= y+dy < n and 0 <= x+dx < n and t[y+dy, x+dx] == -1):
            dy, dx = dx, -dy          # un quart de tour
        y, x = y + dy, x + dx
    return t
```

L'image des seize millions de couleurs s'obtient ensuite sans boucle&nbsp;:

```python
y, x = np.indices((4096, 4096))
image = np.stack([y // 16, x // 16, spirale(16)[y % 16, x % 16]], axis=2).astype(np.uint8)
```

</details>
</details>

<details class="exercice">
<summary class="exercice-titre">Quatre fonctions à écrire</summary>

Compléter les quatre fonctions.

- `sixbit` ne garde que quatre valeurs par couleur&nbsp;: 0, 85, 170 et 255, en prenant la plus proche.
- `gris` remplace les trois nombres de chaque pixel par leur moyenne.
- `recadrer` garde un rectangle, donné par son coin supérieur gauche $(x, y)$, sa largeur et sa hauteur.
- `tourner` fait un quart de tour vers la gauche, sans employer `np.rot90`.

{{< runpython lang="pyodide" mode="toggle" height="auto" width="800" data="larochelle.txt" upload=".jpg,.jpeg,.png" >}}
import io, base64
import numpy as np
import matplotlib.pyplot as plt
from PIL import Image

image = np.array(Image.open(io.BytesIO(base64.b64decode(open("larochelle.txt").read()))))

def sixbit(image):
    return image            # à compléter

def gris(image):
    return image            # à compléter

def recadrer(image, x, y, largeur, hauteur):
    return image            # à compléter

def tourner(image):
    return image            # à compléter

resultats = [sixbit(image), gris(image), recadrer(image, 10, 20, 75, 120), tourner(image)]
for k, r in enumerate(resultats):
    plt.subplot(2, 2, k + 1)
    plt.imshow(r)
    plt.axis("off")
plt.show()
{{< /runpython >}}

<details class="solution">
<summary>Solution</summary>

```python
def sixbit(image):
    return ((image.astype(int) + 42) // 85 * 85).astype(np.uint8)

def gris(image):
    m = image.astype(int).sum(axis=2) // 3
    return np.stack([m, m, m], axis=2).astype(np.uint8)

def recadrer(image, x, y, largeur, hauteur):
    return image[y:y+hauteur, x:x+largeur]

def tourner(image):
    return image.transpose(1, 0, 2)[::-1]
```

Dans les deux premières, `astype(int)` évite les dépassements. Sans lui, $200 + 200 + 200$ donnerait $88$ sur un octet, et la moyenne d'un pixel clair serait $29$.

</details>
</details>

<details class="exercice">
<summary class="exercice-titre">Le miroir en diagonale</summary>

Que fait ce programme à une image carrée de côté $n$&nbsp;? Est-ce une transposition&nbsp;?

```python
for i in range(n):
    for j in range(n):
        image[i, j] = image[j, i]
```

<details class="solution">
<summary>Solution</summary>

Non. Les lignes sont parcourues de haut en bas. Au-dessus de la diagonale, chaque case reçoit sa symétrique, qui n'a pas encore été modifiée. Au-dessous, la case va chercher une symétrique qui a **déjà** été remplacée par elle-même&nbsp;: elle ne change pas. L'image obtenue est donc symétrique. Sa moitié du bas est intacte, et sa moitié du haut en est le reflet. L'autre moitié est perdue. Pour transposer, il faut échanger les deux cases, ou travailler sur une copie.

</details>
</details>

<details class="exercice">
<summary class="exercice-titre">Noyaux composés</summary>

**1.** On applique deux fois de suite le noyau qui décale l'image d'une case vers la droite. Quel est le noyau du tout&nbsp;?

**2.** On floute les lignes avec $\frac14\begin{pmatrix}1 & 2 & 1\end{pmatrix}$, puis les colonnes avec les mêmes coefficients. Quel est le noyau du tout&nbsp;?

**3.** On applique un noyau de somme $s$, puis un noyau de somme $t$. Que devient une zone unie de valeur $c$&nbsp;?

<details class="solution">
<summary>Solution</summary>

Dans chaque cas, il suffit de suivre un seul point allumé.

**1.** Il avance de deux cases. Le noyau a un seul coefficient non nul, égal à 1, deux cases à droite du centre. Il lui faut donc cinq colonnes.

**2.** Le point devient une ligne $\frac14(1, 2, 1)$, dont chaque case devient une colonne. On obtient un produit de matrices, de rang 1, et c'est le noyau «&nbsp;Cloche&nbsp;» du laboratoire&nbsp;:

<p>$$\frac14\begin{pmatrix}1\\2\\1\end{pmatrix}\cdot\frac14\begin{pmatrix}1 & 2 & 1\end{pmatrix} = \frac1{16}\begin{pmatrix}1&2&1\\2&4&2\\1&2&1\end{pmatrix}$$</p>

**3.** Elle vaut $sc$, puis $tsc$. La somme d'une convolution est le produit des sommes&nbsp;: c'est la règle des aires de la page sur les [fonctions de Green](../../../maths/algebre/green/#ce-que-lon-sait-dès-quon-la-reconnaît).

</details>
</details>

<details class="exercice">
<summary class="exercice-titre">Le plus petit des chats</summary>

Suivre à la main le chat d'Arnold sur une image de $2\times2$ pixels. Au bout de combien d'étapes revient-elle&nbsp;? Quel pixel ne bouge jamais, quelle que soit la taille de l'image&nbsp;?

<details class="solution">
<summary>Solution</summary>

Modulo 2, la matrice devient $\begin{pmatrix}1&1\\\\1&0\end{pmatrix}$. Le pixel $(0,0)$ reste en place, et c'est vrai pour toute taille, puisqu'une matrice laisse l'origine fixe. Les trois autres tournent en rond&nbsp;: $(1,0) \to (1,1) \to (0,1) \to (1,0)$. L'image revient donc en **3 étapes**.

</details>
</details>

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/ordinateur/outils.js" >}}
{{< script "js/image/outils.js" >}}
{{< script "js/image/couleurs.js" >}}
{{< script "js/image/geometrie.js" >}}
{{< script "js/image/convolution.js" >}}

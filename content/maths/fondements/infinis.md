+++
title = "Les infinis"
date = 2021-03-06T14:20:50+01:00
weight = 1
+++

<style>
 #correc
  {
    color: #006C65;
    border-left: solid 10px #C7DDDC;
  }
 #comm
  {
    color: #004D80;
    border-left: solid 10px #B3CAD9;
  }
 #commsum
  {
    color: #004D80;
  }
 #correcsum
  {
    color: #006C65;
  }
.encadre
{
    max-width: 40rem;
    margin: 1.4em auto;
    border: 2px solid #006C65;
    border-radius: 12px;
    background: #F3F8F7;
    padding: 0.6em 1.3em 0.4em 1.3em;
}
.encadre-titre
{
    font-weight: bold;
    color: #006C65;
    margin-bottom: 0.3em;
}
details.encadre > summary
{
    display: block;
    cursor: pointer;
    list-style: none;
}
details.encadre > summary::-webkit-details-marker
{
    display: none;
}
details.encadre > summary::before
{
    content: "\25B8\00A0";
}
details.encadre[open] > summary::before
{
    content: "\25BE\00A0";
}
</style>


# Infinis dénombrables et indénombrables

À la fin du 19<sup>e</sup> siècle, le mathématicien allemand **Georg Cantor** démontre qu'il y a autant d'entiers que d'entiers relatifs, et même autant que de nombres rationnels ou que de nombres algébriques (racines de polynômes à coefficients rationnels). Tous ces ensembles contiennent $\aleph _0$ éléments.

<details class="encadre">
<summary class="encadre-titre">Galilée et les carrés (1638)</summary>
<p>Cantor n'est pas le premier à se heurter à cette étrangeté. Dans les <i>Discours concernant deux sciences nouvelles</i> (1638), Galilée la met dans la bouche de ses personnages. Les carrés $1, 4, 9, 16, \dots$ semblent bien moins nombreux que les entiers, puisque la plupart des entiers ne sont pas des carrés. Et pourtant, à chaque entier $n$ on peut associer son carré $n^2$, de sorte qu'aucun entier ne reste sans carré ni aucun carré sans entier.</p>
<p>Galilée en conclut que les mots «&nbsp;plus petit&nbsp;», «&nbsp;égal&nbsp;» et «&nbsp;plus grand&nbsp;» ne s'appliquent pas aux quantités infinies. Il faudra attendre Cantor, deux siècles et demi plus tard, pour garder le critère de la mise en correspondance et abandonner l'intuition qu'un tout est plus grand que sa partie.</p>
</details>

Par contre, il y a infiniment plus de nombres transcendants, à tel point que tout segment continu est constitué quasi exclusivement de ces nombres dont les représentants connus sont si rares ($\pi$ et $\mathrm{e}$ sont les transcendants stars).


{{< youtube-plus id="0hB95JwlzBY" ratio="16x9" width="800px" rounded=true shadow=true >}}

<details class="encadre">
<summary class="encadre-titre">L'hôtel de Hilbert</summary>
<p>Un hôtel compte une infinité de chambres, numérotées $1, 2, 3, \dots$, et toutes sont occupées. Un client arrive. Pas de problème&nbsp;: le réceptionniste demande à chaque occupant de passer de la chambre $n$ à la chambre $n + 1$, et la chambre $1$ se libère. Si un autocar d'une infinité de clients arrive, il envoie chacun de la chambre $n$ à la chambre $2n$, ce qui libère toutes les chambres impaires.</p>
<p>Même une infinité d'autocars, de numéros $k = 1, 2, 3, \dots$, chacun portant une infinité de passagers $m = 1, 2, 3, \dots$, trouve à se loger&nbsp;: les anciens clients vont de la chambre $n$ à la chambre $2^n$, et le passager $m$ de l'autocar $k$ prend la chambre $3^k 5^m$. L'unicité de la décomposition en facteurs premiers garantit qu'aucune chambre n'est attribuée deux fois. L'histoire est attribuée à Hilbert (vers 1924) et a été popularisée par George Gamow dans <i>One, Two, Three… Infinity</i> (1947). Un hôtel dont les clients seraient tous les nombres réels, en revanche, ne pourrait jamais être rempli&nbsp;: c'est l'argument de la diagonale.</p>
</details>


Cette démonstration de Cantor de l'indénombrabilité des réels révolutionna les mathématiques en ensemençant certains des plus importants résultats du 20<sup>e</sup> siècle&nbsp;: on retrouve, par exemple, un "argument diagonal" du même type chez **Gödel** dans son premier **théorème d'incomplétude** ou dans le **théorème de l'arrêt** de **Turing**.


{{< youtube-plus id="VyHbd6sx5Po" ratio="16x9" width="800px" rounded=true shadow=true >}}


Mais revenons aux nombres&nbsp;: pourquoi l'argument de la diagonale ne marcherait-il pas avec les entiers&nbsp;?<br>
Après tout, on pourrait bien lister tous les entiers (en binaire) et retourner le premier chiffre à la première ligne, le deuxième à la deuxième, et ainsi de suite, jusqu'à se retrouver avec un nombre absent de la liste. 

$$
0000\ldots 0001 \longrightarrow {\color{red}1}000\ldots0001\\\\
0000\ldots 0010 \longrightarrow 0{\color{red}1}00\ldots0010\\\\
\cdots
$$


Et on démontrerait ainsi que l'ensemble dénombrable des entiers est en fait indénombrable...

![](https://i.gifer.com/40Oj.gif?width=200px)

Bien sûr, on a fauté quelque part. Mais où&nbsp;?<br>
Notre confiance en l'obtention d'un nouvel entier par cette méthode était mal placée. En effet, le principe même de la construction de ce nouvel entier suppose que l'écriture de chacun des entiers inventoriés est faite d'un nombre infini de 1 et de 0 (en complétant avec une infinité de 0 à gauche si besoin). Or par définition, **un entier est fini**&nbsp;! 

Retourner un 0 infiniment loin devant le 1 pour le premier chiffre du nombre diagonal nous sort tout de suite de l'ensemble des entiers...

Par contre, on montre ainsi que l'ensemble des suites infinies de 1 et de 0 est bien, lui, indénombrable. On n'a pas tout perdu.

On pourrait résister encore un peu en se restreignant, comme dans [la vidéo](https://youtu.be/0hB95JwlzBY), à l'intervalle $[0\\, ;1]$. Plutôt que de lister les réels, listons les rationnels de l'intervalle. Ils ont bien, eux, des développements décimaux potentiellement infinis après tout. L'argument diagonal semble donc pouvoir marcher...<br>
Et en effet, il marche&nbsp;! Le nombre fourni par la diagonale n'appartient effectivement pas à $\mathbb{Q}$. Mais si on ne suppose pas que $\mathbb{Q}$ recouvre parfaitement l'intervalle, sans aucun trou, il n'y a pas de contradiction. Le nombre diagonal a justement permis de construire un de ces trous&nbsp;: un nombre irrationnel.

C'est parce qu'on part de l'hypothèse que les réels recouvrent parfaitement (sans trou) l'intervalle que l'argument de Cantor implique leur indénombrabilité. Le nombre diagonal a bien un développement décimal le plaçant dans l'intervalle $[0\\,;1]$. Il s'agit donc d'un réel puisque, par définition, tout point de cet intervalle est un réel. Or il n'est pas listé. On en conclut que les réels ne sont pas listables (dénombrables).

<div style="position:relative;margin-left:auto;margin-right:auto;width:200px;max-width:100%;margin-bottom:-2em;margin-top:-1em;">
<img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Georg_Cantor2.jpg" style="box-shadow:none;background:none;border-radius:10px;">
</div>

<p style="text-align:center;"><i>En bon représentant du corps des logiciens, Cantor luttait contre la dépression.</i></p>




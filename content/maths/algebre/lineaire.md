+++
title = "Algèbre linéaire"
date = 2021-03-06T14:20:50+01:00
weight = 2
chapter = false
+++

<style>
table {
  border-collapse: collapse;
  border: 0;
}
td, th {
  border-collapse: collapse;
  text-align: center;
  vertical-align: middle;
}
 #gris {
     border: 0;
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
</style>




# Algèbre linéaire

L'algèbre linéaire est un outil fondamental pour la physique et en particulier pour la **physique quantique** dont c'est la base même.

<details class="encadre">
<summary class="encadre-titre">Gauss et la planète perdue</summary>
<p>Dans la nuit du 1<sup>er</sup> janvier 1801, l'astronome Giuseppe Piazzi découvre un astre qu'il observe pendant six semaines avant que le Soleil ne l'éblouisse&nbsp;: Cérès, le premier astéroïde connu. On ne sait plus où regarder quand il réapparaîtra. À partir des positions relevées par Piazzi, peu nombreuses et imprécises, Carl Friedrich Gauss, 23 ans, calcule l'orbite&nbsp;; Franz von Zach retrouve Cérès en décembre 1801, à l'endroit annoncé.</p>
<p>La méthode, les <b>moindres carrés</b>, que Gauss publiera en 1809, traite un système qui a plus d'équations que d'inconnues et n'a donc en général pas de solution exacte&nbsp;: on cherche l'$x$ qui rend l'erreur $\|Ax - b\|$ la plus petite possible, c'est-à-dire la solution du système $A^{\top}A\,x = A^{\top}b$. C'est aujourd'hui la méthode de base de tout ajustement de données.</p>
</details>


<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube zvwruVJF2qo>}}
</div>

<br>

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube 7INXFkU3dWE>}}
</div>

<br>

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube tBDdkFSjVD4>}}
</div>

<br>

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube 85Cb2a-Jm8o>}}
</div>

<br>

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube c4xctI-X-OY>}}
</div>

<br>

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube g5wQe7yUj_M>}}
</div>

<br>

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube xuXbbEMke1M>}}
</div>

<br>

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube 7NPVmh4ukNk>}}
</div>

<br>

## Codes correcteurs

Application de l'algèbre linéaire (et de la géométrie projective) pour déceler et corriger le plus efficacement possible les erreurs dans un message.

<details class="encadre">
<summary class="encadre-titre">Hamming et les week-ends</summary>
<p>En 1947, Richard Hamming travaille aux laboratoires Bell sur un calculateur à relais qui lit des cartes perforées. En semaine, un opérateur relance le calcul quand la machine détecte une erreur. Le week-end, sans surveillance, elle abandonnait simplement le programme, et Hamming retrouvait le lundi son travail à la poubelle. Il se demande alors pourquoi une machine capable de détecter une erreur ne saurait pas la localiser, donc la corriger.</p>
<p>Le code qu'il publie en 1950 protège $4$ bits de données par $3$ bits de contrôle. La matrice de contrôle $H$ a une propriété élégante&nbsp;: ses sept colonnes sont les écritures binaires des nombres de $1$ à $7$. Si un seul des sept bits reçus est faux, le produit de $H$ par le message reçu donne, en binaire, le numéro du bit fautif. Un code voisin, le code de Golay, a servi aux sondes Voyager pour transmettre les images en couleur de Jupiter et de Saturne.</p>
</details>

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube VQ4JQrs-8X8>}}
</div>






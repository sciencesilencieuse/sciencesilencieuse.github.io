+++
title = "Paradoxe de Simpson"
date = 2021-03-06T14:20:50+01:00
weight = 3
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
  #grosseformule 
{
    overflow-x: auto; 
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



# Paradoxe de Simpson

Ce paradoxe a fait des dégâts lors de la campagne de vaccination pour le Covid. Les chiffres de la vidéo sont proches des chiffres communiqués par l'État d'Israël qui était un des premiers pays à pouvoir vacciner.

{{< youtube-plus id="Bu3znAquSuk" ratio="16x9" width="800px" rounded=true shadow=true >}}

<details class="encadre">
<summary class="encadre-titre">Berkeley, 1973</summary>
<p>À l'automne 1973, l'université de Californie à Berkeley admet $44$&nbsp;% des $8\,442$ hommes qui candidatent en master, contre $35$&nbsp;% des $4\,321$ femmes. Un écart de cette taille ne s'explique guère par le hasard, et l'université est soupçonnée de discrimination. Mais en examinant les départements un par un, Peter Bickel, Eugene Hammel et William O'Connell (<i>Science</i>, 1975) trouvent que, dans la plupart d'entre eux, les femmes sont admises à un taux voisin de celui des hommes, voire supérieur.</p>
<p>Le paradoxe vient de ce que les femmes candidataient plus souvent à des départements très sélectifs, où l'on refuse la majorité des candidats de tout sexe, et les hommes à des départements qui admettent beaucoup. Le phénomène avait été décrit par Karl Pearson en 1899 et Udny Yule en 1903&nbsp;; il porte le nom d'Edward Simpson, qui l'a étudié en 1951.</p>
</details>

> [L'article](https://www.covid-datascience.com/post/israeli-data-how-can-efficacy-vs-severe-disease-be-strong-when-60-of-hospitalized-are-vaccinated) qui a servi en partie pour la vidéo.



+++
title = "Langage logique"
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


# L'algèbre de Boole

L'algèbre de Boole est à la base de la théorie des ensembles (le ET logique $\land$ correspond à l'intersection $\cap$ et le OU, $\lor$, à l'union $\cup$) et joue ainsi le rôle de "brique élémentaire" de la pensée mathématique.

<p style="text-align:center;">George Boole (1815, 1864)</p>
<div style="position:relative;margin-left:auto;margin-right:auto;width:200px;max-width:100%;margin-bottom:-1em;margin-top:-3em;">
<img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/George_Boole_color.jpg" style="box-shadow:none;background:none;border-radius:5px;">
</div>


Le calcul booléen permet d'algébriser la logique et est devenu le langage naturel des circuits électroniques à la base de l'informatique.

L'algèbre de Boole est donc solidement installée à l'intersection des mathématiques, de la logique et de l'informatique. Belle consécration pour les travaux de ce savant britannique qui dut abandonner ses études à 16 ans pour aider financièrement sa famille.

<details class="encadre">
<summary class="encadre-titre">Un mémoire de master et des interrupteurs</summary>
<p>Publiée en 1854 dans <i>Les lois de la pensée</i>, l'algèbre de Boole est longtemps restée une affaire de philosophes. En 1937, Claude Shannon, 21 ans, la fait entrer dans l'ingénierie avec son mémoire de master au MIT, <i>A Symbolic Analysis of Relay and Switching Circuits</i>. Il avait rencontré Boole dans un cours de philosophie à l'université du Michigan, puis travaillé au MIT sur l'analyseur différentiel de Vannevar Bush, une machine bourrée de relais électromécaniques.</p>
<p>Il remarque qu'un relais est ouvert ou fermé, comme une proposition est vraie ou fausse. Deux interrupteurs en série réalisent un ET (le courant passe si les deux sont fermés), deux interrupteurs en parallèle un OU. Les ingénieurs bricolaient jusque-là leurs circuits à tâtons&nbsp;; il suffit désormais de simplifier une expression booléenne pour économiser des relais. Le principe est celui des processeurs d'aujourd'hui, avec des transistors à la place des relais.</p>
</details>

<br>

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube _9nogCrIrIY>}}
</div>

<br>

Contemporain et compatriote de Boole avec qui il était en relation, Auguste De Morgan a contribué lui aussi à la fondation de la logique moderne. On lui doit, entre autres, les lois de De Morgan qu'on démontre dans la vidéo suivante à l'aide du calcul booléen.

Ces deux lois établissent une relation de dualité entre la disjonction ($\lor$) et la conjonction ($\land$) en stipulant que la négation d'une disjonction est la conjonction des négations et que la négation d'une conjonction est la disjonction des négations.

<br>
 
<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube 1AfImqVyL_o>}}
</div>





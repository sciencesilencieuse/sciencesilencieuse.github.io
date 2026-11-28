+++
title = "FFT et polynômes"
date = 2021-03-06T14:20:50+01:00
weight = 4
chapter = false
+++

<style>
h2 {
  text-align: center;
}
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


# Multiplication de polynômes et FFT

Comment multiplier efficacement deux polynômes&nbsp;? Les maths cachées derrière l'un des algorithmes les plus importants.

<details class="encadre">
<summary class="encadre-titre">Une découverte faite deux fois (et oubliée une fois)</summary>
<p>La transformée de Fourier rapide est publiée en 1965 par James Cooley (IBM) et John Tukey (Princeton). Elle fait passer le calcul d'une transformée sur $N$ points de $N^2$ opérations à environ $N\log_2 N$&nbsp;: pour un million de points, $10^{12}$ opérations deviennent $2 \times 10^7$, soit $50\,000$ fois moins. Richard Garwin, conseiller scientifique du président Kennedy, y voit un moyen de traiter plus vite des signaux sismiques pour détecter des essais nucléaires, et presse Cooley de la programmer.</p>
<p>Le principe est pourtant plus ancien. Gauss l'avait trouvé vers 1805 pour calculer l'orbite d'astéroïdes à partir d'observations (c'est le même Gauss que celui de Cérès), mais son calcul est resté dans ses papiers, en latin, et n'a été publié qu'après sa mort.</p>
</details>

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube wAfE1aXbq1I>}}
</div>




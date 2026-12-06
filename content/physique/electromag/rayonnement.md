+++
title = "Rayonnement d'une charge accélérée"
date = 2026-12-06T12:00:00+01:00
weight = 1
csscommun = ["maths.css"]
+++

Une charge qui accélère émet de l'énergie sous forme d'onde électromagnétique. La vidéo ci-dessous suit les notes de Daniel Schroeder, *Magnetism, Radiation, and Relativity* (leçons 4 et 5), qui reprennent l'approche d'Edward Purcell&nbsp;: obtenir le champ rayonné et la formule de Larmor sans les équations de Maxwell, avec la loi de Gauss, la vitesse finie de propagation de l'information et des dessins de lignes de champ. Elle va jusqu'au bleu du ciel et au rougeoiement du soleil couchant.

> Source&nbsp;: Schroeder, D. V. *Magnetism, Radiation, and Relativity. Supplementary notes for a calculus-based introductory physics course*, Weber State University, 1999. [🌐](https://physics.weber.edu/schroeder/mrr/MRRnotes.pdf)

<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube jqwOif-TwrM>}}
</div>

<style>
mjx-container[display="true"] { max-width:100%; overflow-x:auto; overflow-y:hidden; }
</style>

## Le fil du raisonnement

**1. Le champ d'une charge qui accélère.** Une charge qui se déplace à vitesse constante a un champ radial, centré sur sa position actuelle. Aucune information ne se propageant plus vite que la lumière, ce champ ne peut pas être au courant d'un changement brusque de mouvement au-delà d'une sphère de rayon $cT$ centrée sur l'endroit de l'accélération ($T$ est le temps écoulé depuis). À l'intérieur, les lignes de champ pointent depuis la position réelle de la charge&nbsp;; à l'extérieur, depuis celle qu'elle aurait eue sans accélération. Les deux familles de lignes se raccordent dans une coquille d'épaisseur $ct_0$ ($t_0$ est la durée de l'accélération), en formant un coude.

**2. Le champ transverse.** Le coude impose un champ parallèle à la coquille. Une surface de Gauss en forme de boîte à cheval sur la coquille, ne contenant aucune charge, impose en effet un flux nul. Ce champ *transverse* est le champ de rayonnement.

**3. Son intensité.** La composante radiale du champ dans la coquille est celle de Coulomb, $E\_r = q/(4\pi\varepsilon\_0 R^2)$ avec $R = cT$. Le rapport des composantes se lit sur le dessin&nbsp;: $E\_t/E\_r = aT\sin\theta/c$, où $a$ est l'accélération et $\theta$ l'angle avec la direction du mouvement. On obtient

<div style="overflow-x:auto"><p style="text-align:center">$\displaystyle E_t = \frac{q\,a\,\sin\theta}{4\pi\varepsilon_0\,c^2\,R}.$</p></div>

Ce champ décroît en $1/R$, donc plus lentement que le champ de Coulomb en $1/R^2$&nbsp;: loin de la charge, il domine. Il est nul dans la direction du mouvement, maximal à angle droit, et proportionnel à l'accélération.

**4. La formule de Larmor.** L'énergie volumique du champ est $\varepsilon\_0 E^2/2$, proportionnelle à $a^2/R^2$. Le volume de la coquille est proportionnel à $R^2$&nbsp;: l'énergie qu'elle contient ne dépend pas de $R$, elle est emportée à l'infini. En moyennant $\sin^2\theta = 2/3$ sur toutes les directions, en comptant l'énergie du champ magnétique, égale à celle du champ électrique, et en divisant par la durée $t\_0$, on obtient la puissance rayonnée

<div style="overflow-x:auto"><p style="text-align:center">$\displaystyle P = \frac{q^2\,a^2}{6\pi\varepsilon_0\,c^3}.$</p></div>

**5. Les ondes.** Pour une charge qui oscille, les coudes se succèdent et forment une onde. Sa longueur d'onde $\lambda$ est la distance parcourue par la lumière pendant une période d'oscillation $\tau$&nbsp;: $\lambda = c\,\tau$.

**6. Le bleu du ciel (diffusion de Rayleigh).** Une molécule de l'air, soumise à l'onde du Soleil, voit ses charges osciller à la pulsation $\omega = 2\pi c/\lambda$ de l'onde, avec une amplitude indépendante de $\omega$. Leur accélération est proportionnelle à $\omega^2$, donc l'énergie réémise à $\omega^4$, soit à $1/\lambda^4$. Le bleu est ainsi bien plus diffusé que le rouge&nbsp;: le ciel est bleu, et la lumière du Soleil couchant, qui a traversé beaucoup d'air, est appauvrie en bleu.

## Trois animations

Trois animations montrant le champ rayonné (densité et lignes) pour diverses accélérations (rebond, arrêt brutal, oscillation).

<video width="640" controls poster="/posterem1.png" style="display:block;max-width:100%;position:relative;margin-left:auto;margin-right: auto; box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
  <source src="/allerretour.mp4" type="video/mp4">
</video>

<br>

<video width="640" poster="/posterem2.png" controls style="display:block;max-width:100%;position:relative;margin-left:auto;margin-right: auto; box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
  <source src="/gostop.mp4" type="video/mp4">
</video>

<br>

<video width="640" controls loop poster="/posterem3.png" style="display:block;max-width:100%;position:relative;margin-left:auto;margin-right: auto; box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
  <source src="/oscill2.mp4" type="video/mp4">
</video>

<br>

{{< rawhtml >}}
<details>
<summary><a>▶︎&nbsp;Code Python pour cette dernière vidéo</a></summary>
<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import fsolve
import os

x0 = 0.2

def beta_function(t):
    return np.array([0.,-x0*c*np.sin(np.pi*t),0]) 
def beta_dot_function(t):
    return np.array([0,-x0*c*np.pi*np.cos(np.pi*t),0])

c = 1

def r_0(t):
    return np.array([float(0.),float(x0*c/np.pi*np.cos(np.pi*t)),0]) 

def determinetprime(r,r_0,t):
    """
    r_0(t_prime) est la fonction donnant la position au cours du temps
    r est le point où on cherche la valeur du champ
    """
    def func(t_prime):
        return t - t_prime - np.linalg.norm(r - r_0(t_prime)) / c
    t_prime_initial_guess = t - 1
    t_prime_solution = fsolve(func, t_prime_initial_guess)
    return t_prime_solution[0]

def champ_vectorized(x_grid, y_grid, r_0_func, beta_function, beta_dot_function, t):
    q = 1
    E_field = np.zeros(x_grid.shape + (3,))  # Initialisation d'un tableau 3D pour le champ électrique
    for i in range(x_grid.shape[0]):
        for j in range(x_grid.shape[1]):
            r = np.array([x_grid[i, j], y_grid[i, j], 0])
            tprime = determinetprime(r, r_0_func, t)
            beta = beta_function(tprime)
            beta_dot = beta_dot_function(tprime)
            r0 = r_0_func(tprime)
            R = r - r0
            R_norm = np.linalg.norm(R)
            R_hat = R / R_norm
            gamma = 1 / np.sqrt(1 - np.dot(beta, beta))
            term1_numerator = R_hat - beta
            term1_denominator = gamma**2 * R_norm**2 * (1 - np.dot(R_hat, beta))**3
            term1 = term1_numerator / term1_denominator
            term2_numerator = np.cross(R_hat, np.cross(R_hat - beta, beta_dot))
            term2_denominator = c * R_norm * (1 - np.dot(R_hat, beta))**3
            term2 = term2_numerator / term2_denominator
            E = q * (term1 + term2)
            E_field[i, j, :] = E
    return E_field

def calculate_field_line_point(r0, beta, n_hat, t, t_prime):
    gamma = 1 / np.sqrt(1 - np.dot(beta, beta))  # Facteur de Lorentz
    if np.linalg.norm(beta) != 0:
        beta_hat = beta/np.linalg.norm(beta)
    else:
        beta_hat = np.array([0.0,0.0,0.0])
    term_inside_brackets = beta + ((1/gamma - 1) * np.dot(n_hat, beta_hat) * beta_hat + n_hat) / (gamma * (1 + np.dot(n_hat, beta)))
    return r0 + c * (t - t_prime) * term_inside_brackets

# Fonction pour tracer les lignes de champ à partir d'une position donnée à l'instant t
def plot_field_lines(r0_func, beta_func, t, num_lines=24, num_points=500, step=0.05):
    for i in range(num_lines):
        n_hat = np.array([np.cos(i/num_lines*2*np.pi),np.sin(i/num_lines*2*np.pi),0])
        line_points = []
        t_prime = t  # Initialisation de t' à la valeur de t pour le début de la ligne de champ
        for _ in range(num_points):
            r0 = r0_func(t_prime)
            beta = beta_func(t_prime)
            point = calculate_field_line_point(r0, beta, n_hat, t, t_prime)
            line_points.append(point)
            t_prime -= step  # Décrémentation de t' pour suivre la ligne de champ vers le passé

        line_points = np.array(line_points)
        plt.plot(line_points[:, 0], line_points[:, 1], 'r-')  # Trace la ligne en rouge

# Set up grid for field calculation
x_range = np.linspace(-12, 12, 1200)
y_range = np.linspace(-6, 6, 600)
x_grid, y_grid = np.meshgrid(x_range, y_range)

# Créer le répertoire pour les images si nécessaire
output_dir = "animation"
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

# Définir la plage de temps et le nombre d'images
time_values = np.linspace(0, 2, num=51)  # 401 images pour t de 0 à 4
for i, t in enumerate(time_values):
    plt.figure(figsize=(15, 10), dpi=150)
    plot_field_lines(r_0, beta_function, t)
    
    E_field_grid = champ_vectorized(x_grid, y_grid, r_0, beta_function, beta_dot_function, t)
    E_field_magnitude = np.linalg.norm(E_field_grid, axis=2)
    
    plt.imshow(np.log10(E_field_magnitude), extent=(x_range.min(), x_range.max(), y_range.min(), y_range.max()), cmap='Spectral_r', aspect='equal')
    plt.axis('off')
    
    # Construire le nom de fichier avec un remplissage de zéros
    filename = f"image{str(i).zfill(4)}.png"
    filepath = os.path.join(output_dir, filename)
    
    # Sauvegarder l'image
    plt.savefig(filepath, bbox_inches='tight', pad_inches=0, transparent=True)
    
    # Fermer la figure pour libérer de la mémoire
    plt.close()
</code></pre>

Ce code a été obtenu à partir de <a href="https://www.semanticscholar.org/reader/a191a033a804675960f62d8554ab8475b2d35501">cet article</a> et de <a href="https://physics.stackexchange.com/questions/296904/electric-field-associated-with-moving-charge">cette page de forum</a>.

</details>
{{< /rawhtml >}}

## Pour aller plus loin

- L'approche relativiste vient du manuel de Purcell et Morin, *Electricity and Magnetism*, Cambridge University Press (3e éd., 2013).
- Le cours en ligne de Feynman reprend la même physique avec les équations de Maxwell&nbsp;: [*The Feynman Lectures on Physics*, vol. I, chap. 28](https://www.feynmanlectures.caltech.edu/I_28.html).

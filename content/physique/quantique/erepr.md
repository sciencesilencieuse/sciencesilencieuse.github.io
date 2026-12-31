+++
title = "ER = EPR"
date = 2021-03-06T14:20:50+01:00
weight = 8
csscommun = ["maths.css", "dyn.css", "tqc.css", "quantique.css"]
+++

# ER = EPR

En 1935, à sept semaines d'intervalle, Einstein signe deux articles qui semblent n'avoir rien à voir.

Le premier, avec Podolsky et Rosen, porte sur la mécanique quantique&nbsp;: deux particules éloignées peuvent partager un même état. C'est **EPR**, et c'est l'[intrication](../fondations/#paire-de-qubits). Le second, avec Rosen seul, porte sur la relativité générale&nbsp;: les équations de la gravitation autorisent un raccourci entre deux régions éloignées de l'espace. C'est **ER**, le pont d'Einstein-Rosen, qu'on appelle aujourd'hui un trou de ver.

Soixante-dix-huit ans plus tard, Juan Maldacena et Leonard Susskind écrivent une égalité entre les deux&nbsp;: **deux objets intriqués seraient reliés par un pont**. Ce n'est pas un théorème, c'est une conjecture. Mais elle est assez précise pour qu'on puisse la prendre au sérieux, et assez belle pour qu'on en ait envie.

<div class="encadre intuition">
<div class="encadre-titre">L'idée en trois phrases</div>

L'intrication relie deux objets sans permettre d'envoyer un message. Un trou de ver relie deux régions sans permettre de les traverser. Et si c'était **le même lien**, décrit une fois dans la langue des quanta, une fois dans celle de la géométrie&nbsp;?

</div>

## ER&nbsp;: un pont qu'on ne traverse pas

La solution la plus simple des équations d'Einstein décrit un trou noir éternel. Quand on la prolonge jusqu'au bout, on découvre qu'elle contient non pas un extérieur, mais **deux**, reliés par un goulot. Alice peut vivre d'un côté, Bob de l'autre.

De quoi rêver de voyages. Envoyons donc un photon, le plus rapide des voyageurs.

<div class="dyn-fig">
<div class="fig-titre">Le goulot se referme devant le photon</div>
<div class="er-pont"></div>
<p class="dyn-cap">Une tranche d'espace, dessinée comme une surface&nbsp;: tournez-la pour regarder dans le goulot. En tirets, les deux horizons. Donnez au photon toute l'avance que vous voulez&nbsp;: il entre, passe parfois le goulot, mais ne franchit jamais l'horizon d'en face. La forme est calculée à partir de la solution exacte.</p>
</div>

Le pont n'est pas une chose posée là, qu'on emprunterait à son heure. Il **s'étire et se pince**, et il le fait plus vite que la lumière ne le parcourt. John Wheeler et Robert Fuller l'ont montré en 1962.

Pour voir tout cela d'un seul coup d'œil, il existe un dessin où la lumière va toujours à 45°&nbsp;: le diagramme de Penrose. Les deux extérieurs sont les losanges de gauche et de droite, l'intérieur est le triangle du haut. Le temps monte.

<div class="dyn-fig">
<div class="fig-titre">Un rendez-vous dont on ne revient pas</div>
<div class="er-penrose"></div>
<p class="dyn-cap">Réglez l'instant où chacun plonge. S'ils partent assez tôt, Alice et Bob se croisent à l'intérieur, alors qu'ils viennent de deux mondes différents. Puis cliquez sur «&nbsp;Faire signe à Bob&nbsp;»&nbsp;: tout ce qu'Alice envoie finit sur la singularité.</p>
</div>

Retenons les deux faits à la fois. Les deux extérieurs **communiquent** en un sens, puisque leurs habitants peuvent se rencontrer dedans. Et pourtant **aucun signal** ne passe de l'un à l'autre. Où a-t-on déjà vu un lien réel qui ne transporte aucun message&nbsp;?

## EPR&nbsp;: un lien qui ne dit rien

Dans une paire intriquée, les résultats d'Alice et de Bob sont corrélés. Mais chacun, dans son coin, ne voit que du hasard&nbsp;: c'est le [théorème de non-communication](../epr/#ce-que-dit-la-relativité). Le lien est là, il ne se découvre qu'en comparant les notes.

En 2001, Maldacena remarque que l'on sait écrire l'état quantique de ce trou noir à deux extérieurs, dans un cadre où la gravitation quantique est bien définie (la correspondance AdS/CFT). C'est celui de deux systèmes **sans aucune interaction**, mais intriqués&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">État thermique double</div>

<p>$$|\Psi\rangle=\frac1{\sqrt Z}\sum_n \mathrm e^{-E_n/2k_BT}\,|n\rangle_{\text{Alice}}\,|n\rangle_{\text{Bob}}$$</p>

C'est une version géante de l'état de Bell. Si Alice trouve le niveau $n$, Bob trouve le niveau $n$. Et si l'on ne regarde qu'un côté, on voit un simple corps chaud à la température $T$&nbsp;: celle du trou noir.

</div>

Rien, dans cette formule, ne parle de pont. Il y a deux systèmes séparés et une corrélation. Mais du côté de la géométrie, cet état **est** un trou de ver. L'intrication ne s'ajoute pas au pont&nbsp;: elle en est l'autre description.

## Découdre l'espace

En 2010, Mark Van Raamsdonk pousse l'idée dans l'autre sens&nbsp;: que devient l'espace si l'on **retire** l'intrication&nbsp;?

Une formule de Shinsei Ryu et Tadashi Takayanagi (2006) donne la clé. L'intrication entre deux moitiés du système se mesure à l'aire de la plus petite surface qui sépare les deux régions d'espace correspondantes&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Formule de Ryu-Takayanagi</div>

<p>$$S=\frac{\text{Aire}}{4\,\ell_P^2}$$</p>

où $\ell\_P\approx 1{,}6\times10^{-35}$ m est la longueur de Planck, et $S$ l'entropie d'intrication (en unités de $k\_B$). C'est la formule de Bekenstein et Hawking pour l'entropie d'un trou noir, étendue à des surfaces qui ne sont pas des horizons.

</div>

Moins d'intrication, c'est donc une surface plus petite. Par ailleurs, moins d'intrication, c'est aussi moins de corrélations, et des points peu corrélés sont des points éloignés. Le col s'amincit **et** s'allonge.

<div class="dyn-fig">
<div class="fig-titre">Tirer sur les fils</div>
<div class="er-decoud"></div>
<p class="dyn-cap">Chaque fil violet figure une paire intriquée entre les deux moitiés. Chacun occupe la même place dans le col&nbsp;: retirez-en la moitié, et l'aire du disque violet est divisée par deux. Ce dessin est une image, pas un calcul, mais elle résume l'argument de Van Raamsdonk&nbsp;: sans fils, plus d'espace commun.</p>
</div>

L'image s'inverse alors. L'espace ne serait pas une scène vide où des particules s'intriquent. Ce serait **un tissu dont l'intrication est le fil**.

## Le paradoxe qui a tout déclenché

Pourquoi l'égalité arrive-t-elle en 2013&nbsp;? À cause d'une crise. Un trou noir rayonne, donc s'évapore. Ce rayonnement emporte-t-il l'information tombée dedans&nbsp;?

Dans le calcul de Stephen Hawking (1974), les photons naissent par paires au bord du trou&nbsp;: l'un sort, son partenaire intriqué tombe. L'entropie du rayonnement monte donc sans cesse. Mais si l'évolution est unitaire, à la fin tout est ressorti, et cette entropie doit revenir à zéro. Don Page en déduit la forme de la courbe en 1993.

<div class="dyn-fig">
<div class="fig-titre">Deux courbes pour un trou noir</div>
<div class="er-page"></div>
<p class="dyn-cap">Faites évaporer le trou. Tant qu'il est jeune, tout le monde est d'accord. Passé 54&nbsp;% de sa vie, il est devenu trop petit pour être le partenaire de tout ce qu'il a émis.</p>
</div>

C'est là que quatre physiciens, Almheiri, Marolf, Polchinski et Sully, posent leur piège en 2012. Prenons un photon B émis tard.

<ul>
<li>Pour que l'horizon soit un endroit banal, comme le veut Einstein, B doit être intriqué au maximum avec son partenaire <b>intérieur</b> A.</li>
<li>Pour que l'information ressorte, B doit être intriqué au maximum avec l'<b>ancien rayonnement</b> R.</li>
</ul>

Or l'intrication est **monogame**&nbsp;: un qubit au maximum de son intrication avec un partenaire n'en a plus pour personne d'autre. Il faut couper un lien. Couper B-A, c'est remplacer l'horizon par un mur d'énergie, un *firewall*. Couper B-R, c'est perdre l'information.

<div class="svg-container">
<svg viewBox="0 0 660 230" role="img" aria-label="À gauche, le piège : le photon B devrait être intriqué au maximum à la fois avec A, à l'intérieur, et avec R, l'ancien rayonnement. À droite, la proposition ER = EPR : A et R sont reliés par un pont, ce sont deux descriptions de la même chose." style="width:100%;max-width:660px;height:auto;font-family:'Work Sans',sans-serif;">
<text x="160" y="22" text-anchor="middle" font-size="15" font-weight="600" fill="#334155">Le piège</text>
<text x="500" y="22" text-anchor="middle" font-size="15" font-weight="600" fill="#334155">La sortie proposée</text>
<path d="M330 14V216" stroke="#E2E8F0" stroke-width="1.5"/>
<circle cx="70" cy="120" r="56" fill="#1E293B"/>
<path d="M88 118H142" stroke="#6B4FA0" stroke-width="3"/><path d="M178 118H246" stroke="#6B4FA0" stroke-width="3"/>
<circle cx="70" cy="118" r="18" fill="#F3D9E5" stroke="#970E53" stroke-width="2"/><text x="70" y="124" text-anchor="middle" font-size="16" fill="#970E53" font-weight="700">A</text>
<circle cx="160" cy="118" r="18" fill="#FBF1DC" stroke="#B8680A" stroke-width="2"/><text x="160" y="124" text-anchor="middle" font-size="16" fill="#8A5208" font-weight="700">B</text>
<circle cx="264" cy="118" r="18" fill="#DDEEEC" stroke="#006C65" stroke-width="2"/><text x="264" y="124" text-anchor="middle" font-size="16" fill="#006C65" font-weight="700">R</text>
<text x="160" y="196" text-anchor="middle" font-size="13" fill="#B3261E">B ne peut pas être au maximum avec les deux</text>
<text x="212" y="92" text-anchor="middle" font-size="12" fill="#6B4FA0">max</text><text x="137" y="92" text-anchor="middle" font-size="12" fill="#6B4FA0">max</text>
<circle cx="410" cy="120" r="56" fill="#1E293B"/>
<path d="M428 118H482" stroke="#6B4FA0" stroke-width="3"/><path d="M518 118H586" stroke="#6B4FA0" stroke-width="3"/>
<path d="M404 101C420 40 590 40 610 101" fill="none" stroke="#C9BEDF" stroke-width="13"/><path d="M404 101C420 40 590 40 610 101" fill="none" stroke="#F1ECF8" stroke-width="9"/>
<text x="507" y="48" text-anchor="middle" font-size="13" fill="#6B4FA0" font-weight="600">pont</text>
<circle cx="410" cy="118" r="18" fill="#F3D9E5" stroke="#970E53" stroke-width="2"/><text x="410" y="124" text-anchor="middle" font-size="16" fill="#970E53" font-weight="700">A</text>
<circle cx="500" cy="118" r="18" fill="#FBF1DC" stroke="#B8680A" stroke-width="2"/><text x="500" y="124" text-anchor="middle" font-size="16" fill="#8A5208" font-weight="700">B</text>
<circle cx="604" cy="118" r="18" fill="#DDEEEC" stroke="#006C65" stroke-width="2"/><text x="604" y="124" text-anchor="middle" font-size="16" fill="#006C65" font-weight="700">R</text>
<text x="500" y="196" text-anchor="middle" font-size="13" fill="#006C65">A et R sont les deux bouts d'une même chose</text>
</svg>
</div>
<p class="legende">Le disque noir est l'intérieur du trou, A le partenaire tombé dedans, R le rayonnement déjà loin.</p>

Maldacena et Susskind proposent une autre issue. Le trou noir est fortement intriqué avec son ancien rayonnement. Donc, si ER = EPR, un pont relie ce rayonnement à l'**intérieur**. A et R ne sont pas deux partenaires rivaux&nbsp;: c'est le même, vu par deux portes. La monogamie est sauve.

Depuis 2019, des calculs retrouvent la courbe de Page à partir de la gravitation elle-même. Ils passent par la même idée surprenante&nbsp;: après le temps de Page, une région de l'intérieur (une «&nbsp;île&nbsp;») appartient, du point de vue de l'information, au rayonnement lointain.

## Le dictionnaire

Si les deux langues disent la même chose, ce qui est interdit dans l'une doit l'être dans l'autre. C'est le meilleur test de la conjecture, et elle le passe bien.

<div class="tableau-large">

| Intrication (EPR) | Trou de ver (ER) |
| :--- | :--- |
| On ne peut pas s'en servir pour envoyer un message | On ne peut pas le traverser |
| Agir chacun de son côté et se téléphoner ne crée pas d'intrication | Agir chacun de son côté ne crée pas de pont |
| Pour intriquer, il faut s'être rencontrés (ou un intermédiaire) | Pour un pont, il faut deux trous noirs nés ensemble, ou faits de matière déjà intriquée |
| L'entropie d'intrication | L'aire du goulot |
| La [téléportation](../fondations/#téléportation-quantique)&nbsp;: une paire, plus un message ordinaire | Un pont rendu traversable par un couplage entre ses deux bouts |

</div>

La dernière ligne date de 2016. Ping Gao, Daniel Jafferis et Aron Wall montrent qu'en couplant les deux extérieurs de la bonne façon, on envoie dans le pont une énergie **négative**, qui l'empêche de se pincer. Un voyageur peut alors ressortir. Pas de quoi doubler la lumière&nbsp;: le couplage passe par l'extérieur, à vitesse normale. C'est exactement le rôle du coup de téléphone d'Alice dans la téléportation.

<div class="encadre anecdote">
<div class="encadre-titre">A-t-on fabriqué un trou de ver en 2022&nbsp;?</div>

Non. Une équipe a exécuté sur neuf qubits d'un processeur de Google un protocole de téléportation inspiré de ce scénario (*Nature*, décembre 2022), et la presse a parlé de trou de ver. Il s'agit de la simulation d'un modèle très simplifié, sans espace replié dans le laboratoire. D'autres physiciens ont en outre contesté que ce modèle réduit garde les traits d'une gravitation, et les auteurs leur ont répondu. Le débat porte sur l'interprétation, pas sur l'existence d'un passage.

</div>

## Ce que l'on sait, ce que l'on espère

<ul>
<li><b>Solide.</b> Pour certains trous noirs, dans des univers modèles (espaces anti-de Sitter), l'état intriqué et le pont sont bien deux descriptions du même objet. La formule de Ryu-Takayanagi y est très bien établie.</li>
<li><b>Conjectural.</b> L'extension à <b>toute</b> intrication. Pour deux électrons, le «&nbsp;pont&nbsp;» serait si petit et si quantique que le mot de géométrie n'a plus de sens connu. Dire qu'il existe est, pour l'instant, une façon de parler et un programme de recherche.</li>
<li><b>Ouvert.</b> Notre Univers est en expansion accélérée, et n'est pas de type anti-de Sitter. On ne sait pas y transposer le raisonnement.</li>
</ul>

Et la non-localité&nbsp;? ER = EPR ne rend pas les corrélations de Bell locales au sens de [la page EPR](../epr/#les-façons-de-sen-sortir). Mais l'égalité change la question. On se demandait comment deux points éloignés peuvent rester liés. Elle suggère que l'éloignement lui-même est secondaire&nbsp;: **le lien d'abord, la distance ensuite**.

## À retenir

1. Un pont d'Einstein-Rosen relie deux régions, mais il se pince avant qu'on l'ait traversé. L'intrication relie deux objets, mais ne transmet aucun message.
2. Pour certains trous noirs, le pont et l'intrication sont deux descriptions d'un même état.
3. L'aire du goulot mesure l'intrication. Retirer l'intrication, c'est **découdre** l'espace.
4. L'égalité est née du paradoxe de l'information&nbsp;: elle propose que l'intérieur d'un vieux trou noir et son rayonnement lointain ne fassent qu'un.
5. Pour une paire de particules ordinaires, cela reste une conjecture.

## Pour aller plus loin

> Maldacena, J. et Susskind, L. «&nbsp;Cool horizons for entangled black holes&nbsp;», *Fortschritte der Physik* 61, 781 (2013). [🌐](https://arxiv.org/abs/1306.0533)<br>
Van Raamsdonk, M. «&nbsp;Building up spacetime with quantum entanglement&nbsp;», *General Relativity and Gravitation* 42, 2323 (2010). [🌐](https://arxiv.org/abs/1005.3035)<br>
Gao, P., Jafferis, D. et Wall, A. «&nbsp;Traversable wormholes via a double trace deformation&nbsp;» (2016). [🌐](https://arxiv.org/abs/1608.05687)

Et deux articles de *Quanta Magazine* pour une lecture sans équations&nbsp;: [sur le paradoxe de l'information et sa résolution](https://www.quantamagazine.org/the-most-famous-paradox-in-physics-nears-its-end-20201029/), et [sur les trous de ver, l'intrication et les murs de feu](https://www.quantamagazine.org/wormhole-entanglement-and-the-firewall-paradox-20150424/).

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/quantique/outils.js" >}}
{{< script "js/quantique/erepr.js" >}}
{{< script "js/quantique/erepr3d.js" "module" >}}

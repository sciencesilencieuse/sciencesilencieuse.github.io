# Croquis à l'encre des sommaires « aquarelle » (static/css/aquarelle.css), dans l'esprit des petits
# schémas des fiches de colle : une seule encre, traits fins d'épaisseur irrégulière, hachures, flèches.
#
#   encre.py       les instruments                      info.py, logique.py, maths.py, physique.py,
#   __main__.py    ce fichier                           jouets.py, gifted_amateur.py : les dessins
#
# Un dessin s'appelle page/carte : @dessin('physique/meca/energie') est la carte « energie » de /physique/meca/.
# Usage : python3 outils/croquis                          (réécrit static/aquarelle/croquis/)
#         python3 outils/croquis planche.svg [préfixe]    (planche de contrôle seulement)
import importlib, os, sys; sys.dont_write_bytecode = True
from encre import DESSINS, svg

ICI = os.path.dirname(os.path.abspath(__file__))
for m in sorted(os.listdir(ICI)):
    if m.endswith('.py') and m not in ('encre.py', '__main__.py'): importlib.import_module(m[:-3])

if len(sys.argv) > 1:
    noms = [n for n in DESSINS if n.startswith(sys.argv[2] if len(sys.argv) > 2 else '')]
    W = 7; s = ''.join(svg(n, f' x="{i % W * 200 + 14}" y="{i // W * 200 + 14}" width="172" height="172"') for i, n in enumerate(noms))
    h = 200 * -(-len(noms) // W)
    open(sys.argv[1], 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W * 200}" height="{h}"><rect width="100%" height="100%" fill="#bccbea"/>{s}</svg>')
else:
    for n in DESSINS:
        f = os.path.join(ICI, '../../static/aquarelle/croquis', n + '.svg'); os.makedirs(os.path.dirname(f), exist_ok=True); open(f, 'w').write(svg(n))
    print(len(DESSINS), 'croquis')

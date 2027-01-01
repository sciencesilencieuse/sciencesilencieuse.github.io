"""Données de la page maths/stat/acp : indicateurs départementaux de l'Insee.

Écrit static/acp/indicateurs.json (le catalogue : requêtes et façon d'en tirer chaque indicateur), puis interroge
l'API Melodi de l'Insee et range les valeurs dans static/acp/insee.json (le panaché de la page et sa réserve d'indicateurs).
Le script static/js/acp/insee.js lit le même catalogue pour interroger l'Insee en direct depuis la page.
Relancer pour une mise à jour :  python3 outils/acp_insee.py [dossier-cache]
"""
import json, os, sys, time, urllib.request

ICI = os.path.dirname(os.path.abspath(__file__))
SORTIE = os.path.join(ICI, '..', 'static', 'acp')
API = 'https://api.insee.fr/melodi/data/'
RP = 'TIME_PERIOD=2023&'
LOG = 'DS_RP_LOGEMENT_PRINC?' + RP + 'RP_MEASURE=DWELLINGS&CARPARK=_T&NOR=_T&L_STAY=_T'
REQ = {
    'pop': 'DS_ESTIMATION_POPULATION?TIME_PERIOD=2026&SEX=_T&AGE=_T',
    'pcs': 'DS_RP_POPULATION_COMP?' + RP + 'SEX=_T&AGE=Y_GE15',
    'age': 'DS_RP_POPULATION_PRINC?' + RP + 'SEX=_T',
    'dip': 'DS_RP_DIPLOMES_PRINC?' + RP + 'SEX=_T',
    'emp': 'DS_RP_EMPLOI_LR_PRINC?' + RP + 'SEX=_T&EDUC=_T&AGE=Y15T64',
    'nav': 'DS_RP_NAVETTES_PRINC?' + RP + 'WORK_AREA=_T',
    'tdw': LOG + '&CARS=_T&BUILD_END=_T&NRG_SRC=_T&TSH=_T',
    'tsh': LOG + '&CARS=_T&BUILD_END=_T&NRG_SRC=_T&TDW=_T&OCS=DW_MAIN',
    'nrg': LOG + '&BUILD_END=_T&TDW=_T&TSH=_T&OCS=DW_MAIN',
    'anc': LOG + '&CARS=_T&NRG_SRC=_T&TDW=_T&TSH=_T&OCS=DW_MAIN',
    'fam': 'DS_RP_FAMILLE_COMP?' + RP.rstrip('&'),
    'men': 'DS_RP_MENAGES_PRINC?' + RP + 'AGE=Y_GE15&RP_MEASURE=POP',
    'imm': 'DS_RP_TD_IMMI_AGESEXEMPSTA_PRINC?' + RP + 'SEX=_T&EMPSTA_ENQ=_T&AGE=_T',
    'fil': 'DS_FILOSOFI_CC?TIME_PERIOD=2023',
    'nai': 'DS_NAISSANCES_FECONDITE_SERIES?TIME_PERIOD=2024',
    'dec': 'DS_DECES_MORTALITE_SERIES?TIME_PERIOD=2024',
    'mar': 'DS_MAR_PACS_DIV_SERIES?TIME_PERIOD=2024',
    'sal': 'DS_FLORES_A17?TIME_PERIOD=2024&NUMBER_EMPL=_T&FLORES_MEASURE=EMPL3112',
    'cre': 'DS_SIDE_CREA_DEP_REG_NAT?TIME_PERIOD=2025&SIDE_MEASURE=BURE&LEGAL_FORM=_T&ACTIVITY=_T',
    'tou': 'DS_TOUR_CAP?TIME_PERIOD=2026&UNIT_LOC_RANKING=_T&L_STAY=_T&TOUR_MEASURE=PLACE',
    'pro': 'DS_ELECTORAL?TIME_PERIOD=2026-03-15&SEX=_T&AGE=_T&REU_MEASURE=PT_PROXY_IN_VOTERS',
}
T = '_T'
I = []
def ind(theme, id, nom, unite, q, n, d=None, m=1, defaut=1):
    """n et d : modalités retenues au numérateur et au dénominateur ; d='pop' divise par la population ; m : facteur."""
    I.append(dict(id=id, th=theme, nom=nom, u=unite, q=q, n=n, d=d, m=m, x=defaut))
def part(theme, id, nom, q, dim, code, tot=T, defaut=1, **fixe):
    ind(theme, id, nom, '%', q, {dim: code, **fixe}, {dim: tot, **fixe}, 100, defaut)

A = 'Métiers et études'
for c, i, n in (('1', 'agri', 'Agriculteurs'), ('2', 'arti', 'Artisans, commerçants'), ('3', 'cadr', 'Cadres'), ('4', 'inte', 'Professions intermédiaires'),
                ('5', 'empl', 'Employés'), ('6', 'ouvr', 'Ouvriers'), ('7', 'retr', 'Retraités')): part(A, i, n, 'pcs', 'PCS', c)
ind(A, 'chom', 'Chômage', '%', 'emp', {'EMPSTA_ENQ': '2'}, {'EMPSTA_ENQ': '1T2'}, 100)
ind(A, 'etud', 'Étudiants', '%', 'emp', {'EMPSTA_ENQ': '33'}, {'EMPSTA_ENQ': T}, 100)
ind(A, 'foye', 'Au foyer', '%', 'emp', {'EMPSTA_ENQ': '35'}, {'EMPSTA_ENQ': T}, 100)
part(A, 'sans', 'Sans diplôme', 'dip', 'EDUC', '001T100_RP')
part(A, 'capb', 'CAP ou BEP', 'dip', 'EDUC', '300_RP')
part(A, 'bac5', 'Bac + 5 ou plus', 'dip', 'EDUC', '700_RP')
B = 'Âges et familles'
part(B, 'jeun', 'Moins de 20 ans', 'age', 'AGE', 'Y_LT20')
part(B, 'v80', '80 ans ou plus', 'age', 'AGE', 'Y_GE80')
part(B, 'mono', 'Familles monoparentales', 'fam', 'TFN', '1', NCH=T)
part(B, 'nomb', 'Familles de 3 enfants ou plus', 'fam', 'NCH', ['CH3_Y_LT25', 'CH_GE4_Y_LT25'], TFN=T)
part(B, 'pacs', 'Pacsés', 'men', 'CIVIL_STATUS', '2', COUPLE=T, NOC=T, OCS=T)
part(B, 'divo', 'Divorcés', 'men', 'CIVIL_STATUS', '5', COUPLE=T, NOC=T, OCS=T)
part(B, 'immi', 'Immigrés', 'imm', 'IMMI', '1')
C = 'Naissances, décès, mariages'
ind(C, 'feco', 'Fécondité', 'enfants pour 100 femmes', 'nai', {'EC_MEASURE': 'FERIND', 'AGE': T})
ind(C, 'mere', 'Âge des mères', 'ans', 'nai', {'EC_MEASURE': 'AVERAGE_MOTHER'})
ind(C, 'evh', 'Espérance de vie, hommes', 'ans', 'dec', {'EC_MEASURE': 'LEXPEC', 'SEX': 'M', 'AGE': 'Y0'})
ind(C, 'evf', 'Espérance de vie, femmes', 'ans', 'dec', {'EC_MEASURE': 'LEXPEC', 'SEX': 'F', 'AGE': 'Y0'})
ind(C, 'nupt', 'Mariages', 'pour 1000 habitants', 'mar', {'EC_MEASURE': 'MARRT'})
ind(C, 'mars', 'Mariages de même sexe', '% des mariages', 'mar', {'EC_MEASURE': 'MAR_REG', 'MARSTA': 'MARS'}, {'EC_MEASURE': 'MAR_REG', 'MARSTA': 'MAR'}, 100)
ind(C, 'migr', 'Solde des arrivées et des départs', '% par an', 'pop', {'EP_MEASURE': 'EVO_MIGRAT_POP_REF_PERIOD_RT'})
D = 'Revenus'
ind(D, 'nivi', 'Niveau de vie médian', '€ par an', 'fil', {'FILOSOFI_MEASURE': 'MED_SL'})
ind(D, 'pauv', 'Pauvreté', '%', 'fil', {'FILOSOFI_MEASURE': 'PR_MD60'})
ind(D, 'ineg', 'Inégalités (D9/D1)', '', 'fil', {'FILOSOFI_MEASURE': 'IR_D9_D1_SL'})
ind(D, 'patr', 'Revenus du patrimoine', '% du revenu', 'fil', {'FILOSOFI_MEASURE': 'S_INC_ASS_DI'})
ind(D, 'mini', 'Minima sociaux', '% du revenu', 'fil', {'FILOSOFI_MEASURE': 'S_SOC_BEN_DI_MIN_SOC'})
ind(D, 'inde', 'Revenus non salariés', '% du revenu', 'fil', {'FILOSOFI_MEASURE': 'S_EI_DI_N_SAL'})
E_ = 'Logement'
ind(E_, 'mais', 'Maisons', '%', 'tdw', {'TDW': '1', 'OCS': 'DW_MAIN'}, {'TDW': T, 'OCS': 'DW_MAIN'}, 100)
ind(E_, 'prop', 'Propriétaires', '%', 'tsh', {'TSH': '100'}, {'TSH': T}, 100)
ind(E_, 'hlm', 'Locataires en HLM', '%', 'tsh', {'TSH': '221'}, {'TSH': T}, 100)
ind(E_, 'seco', 'Résidences secondaires', '%', 'tdw', {'TDW': T, 'OCS': 'DW_SEC_DW_OCC'}, {'TDW': T, 'OCS': T}, 100)
ind(E_, 'vaca', 'Logements vacants', '%', 'tdw', {'TDW': T, 'OCS': 'DW_VAC'}, {'TDW': T, 'OCS': T}, 100)
ind(E_, 'anci', "Logements d'avant 1919", '%', 'anc', {'BUILD_END': 'Y_LT1919'}, {'BUILD_END': 'Y_LT2021'}, 100)
ind(E_, 'fiou', 'Chauffage au fioul', '%', 'nrg', {'CARS': T, 'NRG_SRC': 'OIL'}, {'CARS': T, 'NRG_SRC': T}, 100)
ind(E_, 'bois', 'Chauffage au bois et autres', '%', 'nrg', {'CARS': T, 'NRG_SRC': 'OTH'}, {'CARS': T, 'NRG_SRC': T}, 100)
F = 'Déplacements et travail'
ind(F, 'sanv', 'Ménages sans voiture', '%', 'nrg', {'CARS': 'C0', 'NRG_SRC': T}, {'CARS': T, 'NRG_SRC': T}, 100)
part(F, 'tcom', 'Au travail en transports en commun', 'nav', 'TRANS', '6')
part(F, 'velo', 'Au travail à vélo', 'nav', 'TRANS', '3')
part(F, 'pied', 'Au travail à pied', 'nav', 'TRANS', '2')
part(F, 'indu', "Emploi dans l'industrie", 'sal', 'ACTIVITY', ['C1', 'C2', 'C3', 'C4', 'C5', 'DE'])
part(F, 'publ', 'Emploi public, santé, école', 'sal', 'ACTIVITY', 'OQ')
part(F, 'hote', "Emploi dans l'hôtellerie-restauration", 'sal', 'ACTIVITY', 'IZ')
ind(F, 'crea', "Créations d'entreprises", 'pour 1000 habitants', 'cre', {'ACTIVITY': T}, 'pop', 1000)
ind(F, 'camp', 'Emplacements de camping', 'pour 1000 habitants', 'tou', {'ACTIVITY': 'I553'}, 'pop', 1000)
ind(F, 'proc', 'Votes par procuration (2026)', '%', 'pro', {})

# Le panaché de la page : six dimensions des conditions de vie, quatre indicateurs chacune, aucun doublon (|r| < 0,9).
# Les votes et les modes de vie en sont exclus : ils servent de variables supplémentaires (static/acp/supplementaires.json).
PANACHE = [['Âges et familles', ['v80', 'nomb', 'mono', 'pacs']], ['Métiers et diplômes', ['cadr', 'ouvr', 'arti', 'sans']],
           ['Revenus', ['nivi', 'pauv', 'patr', 'inde']], ['Travail', ['chom', 'indu', 'publ', 'hote']],
           ['Logement', ['mais', 'hlm', 'seco', 'vaca']], ['Mobilités', ['migr', 'immi', 'sanv', 'velo']]]

HORS = ('971', '972', '973', '974', '975', '976')
def url(q): return API + REQ[q] + '&GEO=DEP&maxResult=10000'
def lire(q, cache):
    f = cache and os.path.join(cache, 'cat_' + q + '.json')
    if f and os.path.exists(f): return json.load(open(f))
    with urllib.request.urlopen(url(q), timeout=60) as r: d = json.load(r)
    if 'next' in d.get('paging', {}): print('ATTENTION : réponse incomplète pour', q)
    if f: json.dump(d, open(f, 'w'))
    time.sleep(2.1)          # l'API anonyme accepte 30 requêtes par minute
    return d
def somme(obs, sel):
    r = {}
    for o in obs:
        k = o['dimensions']
        if all(k[c] in v if isinstance(v, list) else k[c] == v for c, v in sel.items()):
            v = o['measures']['OBS_VALUE_NIVEAU'].get('value')
            g = k['GEO'].split('-')[-1]
            if v is not None and g not in HORS: r.setdefault(g, []).append(v)
    return r

def principal():
    cache = sys.argv[1] if len(sys.argv) > 1 else None
    json.dump(dict(api=API, requetes=REQ, population=dict(q='pop', n={'EP_MEASURE': 'POP_JAN_1ST'}), indicateurs=I, panache=PANACHE),
              open(os.path.join(SORTIE, 'indicateurs.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    obs = {q: lire(q, cache)['observations'] for q in REQ}
    pop = {g: v[0] for g, v in somme(obs['pop'], {'EP_MEASURE': 'POP_JAN_1ST'}).items()}
    dep = sorted(pop); val = {}
    for i in I:
        n = somme(obs[i['q']], i['n']); attendu = max([len(v) for v in i['n'].values() if isinstance(v, list)] + [1])
        d = {g: [v] for g, v in pop.items()} if i['d'] == 'pop' else somme(obs[i['q']], i['d']) if i['d'] else None
        manque = [g for g in dep if g not in n or (d and g not in d)]; trop = [g for g in n if len(n[g]) > attendu] + [g for g in (d or {}) if len(d[g]) != 1]
        v = [None if g in manque else i['m'] * sum(n[g]) / (d[g][0] if d else 1) for g in dep]
        w = sorted(x for x in v if x is not None)
        print(f"{i['id']:5} {i['nom'][:36]:36} {w[0] if w else 0:9.2f} {w[len(w) // 2] if w else 0:9.2f} {w[-1] if w else 0:9.2f}  manque {manque[:4]} trop {trop[:3]}")
        val[i['id']] = [None if x is None else float(f'{x:.4g}' if x < 1e4 else f'{x:.0f}') for x in v]
    json.dump(dict(date=time.strftime('%Y-%m-%d'), dep=dep, pop=[int(pop[g]) for g in dep], val=val), open(os.path.join(SORTIE, 'insee.json'), 'w'), separators=(',', ':'))
principal()

# Noël sur les murs — la régie (v2)

Sources de la page d'accueil de **noel.baiji.fr** depuis le 23/12/2026.

## Ce que c'est

Le parcours de la régie tient en deux étapes :

1. **Lieu** : où projette-t-on ? Chaque lieu enregistré est une carte, avec le plan de ses zones.
2. **Zones et scène** : les zones du lieu s'affichent sur le mur (la « mire ») pour vérifier le calage ; par-dessus, on retouche le calage ou on choisit quoi jouer.

La régie ne contient **ni les histoires ni les sons**. Le spectacle d'origine (26 Mo, déposé avec le Worker Cloudflare `noel-murs`) est servi tel quel sous `/moteur` ; la régie le charge dans un cadre invisible et le pilote (`src/moteur-site.js`). Ouvert seul, `/moteur` reste l'ancienne présentation : c'est la roue de secours.

| Adresse | Ce qui répond |
|---|---|
| `noel.baiji.fr/` | la régie, grâce à une règle de réécriture de la zone baiji.fr (voir plus bas) qui renvoie l'accueil vers `/api/regie` |
| `noel.baiji.fr/api/regie` | la régie : le Worker va chercher `noel/index.html` de ce dépôt (GitHub), et en garde une copie |
| `noel.baiji.fr/moteur` | le spectacle d'origine, inchangé (fichier statique du Worker) |
| `noel.baiji.fr/api/configs` | les lieux (base D1 `noel-configs`), inchangé |
| `noel.baiji.fr/?diag` | la régie avec une ligne d'état technique en bas |

## Modifier la régie

1. Changer les fichiers de `src/` (et le numéro `VERSION` dans `build.py`).
2. `python3 outils/noel-regie/build.py` : fabrique `noel/index.html` (la page du site) et `maquette.html` (la même, avec un faux moteur et des lieux d'exemple, pour essayer sans le site).
3. `git push` : noel.baiji.fr suit en une minute environ. Rien à faire côté Cloudflare.

| Fichier | Rôle |
|---|---|
| `src/regie.css`, `src/regie.html` | l'habillage et la structure des écrans |
| `src/geometrie.js` | les calculs de perspective |
| `src/mire.js` | le dessin des zones |
| `src/calage.js` | l'atelier de réglage des coins (mêmes règles que le moteur : zones convexes, coins jumeaux à 3 px, aimant à 13 px, collage à 30 px) |
| `src/moteur-site.js` | le pont vers le spectacle d'origine et vers `/api/configs` |
| `src/faux-moteur.js` | leur imitation, pour la maquette |
| `src/regie.js` | le déroulé : lieu → zones → scène |
| `worker/serveur.js` | le script du Worker `noel-murs` (à déposer par l'API Cloudflare avec `keep_assets: true`, pour garder le gros fichier du spectacle ; version en service : `ed491152-8630-499d-ad4d-cd01efedd4fc`) |

Les polices (Caprasimo, Atkinson Hyperlegible Next) sont libres (licence SIL Open Font) et incluses dans la page.

## Essayer sans le site

`essais/serveur.py` imite noel.baiji.fr sur la machine (régie, lieux en mémoire). Il lui faut `essais/moteur-local.html`, une copie du spectacle d'origine **sans ses sons**, qui n'est pas dans ce dépôt : c'est le début du fichier servi par `/moteur`, jusqu'à la fin du premier `<script>`, suivi de `<script>window.SONS={};</script></body></html>`.
`essais/integration.py` et `essais/integration2.py` déroulent alors tout le parcours avec le vrai moteur (Playwright) ; `essais/tester.py` parcourt la maquette.

## Pourquoi une règle de réécriture ?

Chez Cloudflare, seules les adresses `/api/...` arrivent jusqu'au script du Worker : toutes les autres sont servies directement par ses fichiers statiques (le gros fichier du spectacle), et ce réglage ne peut pas être changé sans redéposer ce fichier (`keep_assets: true` garde le fichier **et** ses réglages). La régie est donc servie sous `/api/regie`, et une règle de la zone baiji.fr fait le lien avec l'accueil :

- Cloudflare → baiji.fr → Rules → Transform Rules → Rewrite URL
- si `http.host eq "noel.baiji.fr" and http.request.uri.path eq "/"`, alors le chemin devient `/api/regie` (l'adresse affichée dans le navigateur ne change pas)
- jeu de règles `3445896d95224ce7a75ca40fe8ac6284`, règle `ab5266832eb346699ce598ac285d5636`, créée le 23/12/2026

## Revenir en arrière

- L'ancienne présentation marche toujours sur `noel.baiji.fr/moteur` (lien « Ancienne présentation » sur l'écran des lieux).
- Pour que l'accueil la serve de nouveau : désactiver (ou supprimer) la règle de réécriture ci-dessus. Rien d'autre à toucher.

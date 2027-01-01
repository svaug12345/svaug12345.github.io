# svaug12345.github.io : le site baiji.fr

Ce dépôt contient le site **[baiji.fr](https://baiji.fr/)**, servi par GitHub Pages. C'est une collection
de petites applis web (PWA) et de pages personnelles, familiales ou professionnelles. Chaque dossier est
une page ou une appli indépendante, accessible à l'adresse `https://baiji.fr/<dossier>/`.

## Technologies

- Pages statiques : HTML, CSS et JavaScript, sans étape de compilation. Ce qui est dans `main` est ce qui est en ligne.
- Applis installables (PWA) : chaque dossier d'appli a son `manifest.webmanifest`, son `sw.js` (fonctionnement hors ligne) et ses icônes.
- GitHub Pages avec le domaine `baiji.fr` (fichier `CNAME`) ; `.nojekyll` désactive Jekyll.
- Scripts annexes dans `outils/` : Python (`veille.py`, `generer-pwa.py`…) et Google Apps Script (`*.gs`, à coller dans les projets Apps Script correspondants).
- GitHub Actions : `.github/workflows/veille.yml` lance `outils/veille.py` toutes les deux heures et enregistre le résultat dans `veille/donnees/`.

## Installer et lancer

Rien à installer pour consulter le site : il est en ligne sur https://baiji.fr/.

Pour l'essayer sur son ordinateur, il faut seulement Python (ou n'importe quel petit serveur web).
À la racine du dépôt :

```
python -m http.server 8000
```

puis ouvrir http://localhost:8000/ dans le navigateur. Ouvrir les fichiers directement (double-clic)
ne suffit pas : les chemins commencent par `/` et les PWA ont besoin d'un serveur.

## Mettre en ligne

Tout ce qui est poussé sur `main` est publié par GitHub Pages en une minute ou deux.
Ne pas supprimer ni modifier `CNAME` (sinon baiji.fr ne répond plus) ni `.well-known/assetlinks.json`
(lien avec les applis Android publiées sur le Play Store).

## Fichiers à la racine

| Fichier | Rôle |
|---|---|
| `index.html`, `accueil/` | page d'accueil « baiji — projets » |
| `gate.js` | « serrure de curiosité » des pages protégées : sécurité faible par nature (le code est visible dans la page), ne rien mettre de sensible derrière |
| `journal.js` | compteur de visites |
| `manifest.webmanifest`, `sw.js`, `favicon.svg`, `icones/` | accueil installable et icônes communes |
| `CLAUDE.md` | notes détaillées sur chaque appli, pour le travail avec Claude |
| `CNAME`, `.nojekyll`, `.well-known/` | réglages GitHub Pages et lien avec les applis Android |

## Les pages et applis

| Dossier | Titre de la page |
|---|---|
| [`agent-double/`](https://baiji.fr/agent-double/confidentialite.html) | politique de confidentialité du jeu Android Agent Double |
| [`arbre/`](https://baiji.fr/arbre/) | L'arbre de famille |
| [`assistant-fournisseurs/`](https://baiji.fr/assistant-fournisseurs/) | Assistant fournisseurs Carrefour |
| [`assistant-nexus/`](https://baiji.fr/assistant-nexus/) | Assistant Nexus Carrefour |
| [`atelier-polices/`](https://baiji.fr/atelier-polices/) | Atelier de polices |
| [`bande-son/`](https://baiji.fr/bande-son/) | Bande-son |
| [`cadeaux/`](https://baiji.fr/cadeaux/) | Cadeaux |
| [`cartable/`](https://baiji.fr/cartable/) | Cartable |
| [`code/`](https://baiji.fr/code/) | Code de la route |
| [`disque/`](https://baiji.fr/disque/) | Place nette |
| [`entretien-tuteur/`](https://baiji.fr/entretien-tuteur/) | Entretien tuteur |
| [`equipe-nexus/`](https://baiji.fr/equipe-nexus/) | L'équipe Nexus Carrefour |
| [`famille/`](https://baiji.fr/famille/) | Famille |
| [`fart/`](https://baiji.fr/fart/) | FART · Séance d'observation |
| [`fils-prefere/`](https://baiji.fr/fils-prefere/) | Le Grand Verdict |
| [`foot-chats/`](https://baiji.fr/foot-chats/) | Max · Foot & Chats |
| [`github-claude/`](https://baiji.fr/github-claude/) | GitHub et Claude, les bases |
| [`jeux/`](https://baiji.fr/jeux/) | Jeux de poche |
| [`journal/`](https://baiji.fr/journal/) | Journal |
| [`juju/`](https://baiji.fr/juju/) | Julien · Mécanicien vélo |
| [`julien/`](https://baiji.fr/julien/) | TAC Vélo |
| [`livres-audio/`](https://baiji.fr/livres-audio/confidentialite.html) | politique de confidentialité de l'appli Android Livres audio |
| [`location/`](https://baiji.fr/location/) | Clé en main · Location |
| [`magasin-3d/`](https://baiji.fr/magasin-3d/) | Magasin 3D · Achats Non Marchands |
| [`mediatheque/`](https://baiji.fr/mediatheque/) | Médiathèque |
| [`monique/`](https://baiji.fr/monique/) | Allô Sébastien ? |
| [`mp3/`](https://baiji.fr/mp3/) | MP3 & vidéo |
| [`nas-aide/`](https://baiji.fr/nas-aide/) | Accès au NAS — ce qui change |
| [`nego-papa/`](https://baiji.fr/nego-papa/) | Négo avec Papa |
| [`ouvrir-ses-applis/`](https://baiji.fr/ouvrir-ses-applis/) | Ouvrir ses applis à la famille |
| [`paraphe/`](https://baiji.fr/paraphe/) | Paraphe |
| [`petite-souris/`](https://baiji.fr/petite-souris/) | Allô la Petite Souris ! |
| [`photos/`](https://baiji.fr/photos/) | Photos |
| [`plume/`](https://baiji.fr/plume/) | ancien nom de Paraphe : redirige vers `paraphe/` |
| [`pochpoch/`](https://baiji.fr/pochpoch/) | PochPoch |
| [`pochpoch-gemini/`](https://baiji.fr/pochpoch-gemini/) | PochPoch · test Gemini |
| [`pressoir/`](https://baiji.fr/pressoir/) | Pressoir |
| [`projets/`](https://baiji.fr/projets/) | Mes projets |
| [`prospection-nexus/`](https://baiji.fr/prospection-nexus/) | L'équipe Nexus vous appelle |
| [`repas/`](https://baiji.fr/repas/) | On mange quoi ? |
| [`salle-negociation/`](https://baiji.fr/salle-negociation/) | Salle de négociation |
| [`sos-amitie/`](https://baiji.fr/sos-amitie/) | SOS Amitié |
| [`table-negociation/`](https://baiji.fr/table-negociation/) | Table de négociation |
| [`taches/`](https://baiji.fr/taches/) | Qui fait quoi ? |
| [`trois-lucioles/`](https://baiji.fr/trois-lucioles/) | Trois Lucioles |
| [`veille/`](https://baiji.fr/veille/) | Veille |
| [`vigie/`](https://baiji.fr/vigie/) | Vigie |
| [`villa-marces/`](https://baiji.fr/villa-marces/) | 7 villa Marcès · Duplex-terrasse à Saint-Mandé |
| [`volute/`](https://baiji.fr/volute/) | Volute |
| [`voitures/`](https://baiji.fr/voitures/) | Voitures |

Le lecteur de QR code, servi sous `/QR/`, vit dans un dépôt séparé : [svaug12345/QR](https://github.com/svaug12345/QR).

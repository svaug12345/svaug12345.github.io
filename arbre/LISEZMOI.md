# L'arbre de famille

La page : <https://baiji.fr/arbre/> — version 1.35.0 (27 décembre 2026).

Ce fichier résume le projet pour qui reprend le travail. Il est **public**, comme tout ce dépôt : on n'y
trouve aucune date de personne en vie, aucun papier de famille, aucun secret. Le résumé complet de la
discussion, le fichier de données complet, les scripts et les tests sont dans le dépôt **privé**
`svaug12345/arbre` (commencer par son `RESUME-DISCUSSION.md`).

Le détail technique, version par version, est dans `CLAUDE.md` à la racine (entrée `arbre/`) et dans le
commentaire d'en-tête d'`index.html`.


## D'où ça vient

Tout part de la photo d'une feuille manuscrite : un arbre généalogique des familles Vaugoude, Malherbaud et
Gaujal. La demande était de le mettre « de manière stylisée » sur le site. En une journée et neuf versions,
c'est devenu un arbre des deux côtés de la famille et des familles alliées.

| | Aujourd'hui |
|---|---|
| Personnes | 413 (un peu plus avec le code famille) |
| Étiquettes sur la grande feuille | 287 ; les autres se voient en affichant une lignée |
| Générations | 14, de 1618 à aujourd'hui |
| Visite guidée | 25 étapes |
| Figures (profils qui sortent de l'ordinaire) | 32 |
| Noms de famille | 171 |


## Les versions

| Version | Ce qu'elle apporte |
|---|---|
| 1.0.0 | L'arbre plein écran qu'on déplace : toile bleue, étiquettes de papier « cousues », un fil de couleur par famille, fiches, visite guidée. |
| 1.1.0 | Dates en grand, rubrique « Trouvé dans les archives », étiquette dorée du champion olympique. |
| 1.2.0 | Les racines : 124 ancêtres d'avant 1794, jusque vers 1618. |
| 1.3.0 | L'arbre raconte : figures, « Son époque », carte, chiffres, sources, recherche. Le côté maternel. |
| 1.4.0 | Le téléphone d'abord : rubriques en bas, panneau qui suit le doigt, liste par génération. |
| 1.4.1 | Deux familles alliées. |
| 1.5.0 | Plus de code obligatoire, plus de personne centrale. N'afficher qu'une lignée. Lien de parenté, noms, éphéméride, photos. |
| 1.6.0 | Toucher quelqu'un met sa lignée en lumière. Origine des noms. |
| 1.7.0 | Dix ancêtres de plus du côté d'une famille alliée, jusqu'en 1731. |
| 1.8.0 | Vues spéciales : roue des ancêtres, éventail, frise des vies, listes numérotées. Repères calculés dans chaque fiche. Rubrique « À retrouver ». |
| 1.9.0 | Les papiers de famille : un abbé missionnaire, un soldat tué en août 1914, vingt ancêtres normands de plus, un portrait. |
| 1.10.0 | Les actes de Paris : douze actes d'état civil lus aux Archives de Paris, quatre parents retrouvés (Granger, Seignot, Gaujal, Lévêque), trois doutes levés. |
| 1.11.0 | Une génération de plus : le mariage Granger × Seignot de 1869 (Paris 20e), Biesles en Haute-Marne, Albi et Nantes pour les Gaujal et les Lévêque. |
| 1.12.0 | Voir les actes : dans les fiches, la référence de chaque acte lu, l'image du registre servie par les Archives de Paris et le lien vers la double page. |
| 1.13.0 | Recherches : trois actes de Paris de plus, deux fiches de Mémoire des hommes, le fichier des décès de l'INSEE ; six ancêtres de plus (Jumeau, Daigneau, Gardon, Ducoin, Dubost). La version est affichée en bas du menu (1.12.1). |
| 1.14.0 | L'arbre de quelqu'un : on choisit une personne (« Arbre de… ») et il ne reste que ses ancêtres, sur quatre générations ; réglage du nombre de générations, pastille « ▲ » pour remonter une seule branche, dernier arbre regardé rouvert sur l'appareil. À l'inverse, « Masquer sa branche » enlève quelqu'un et ses ancêtres. |
| 1.14.1 | Branche Le Mière : cinq actes lus (Paris 17e, Versailles, Saint-Cyr-l'École, Creuse), huit ancêtres de plus (parents Le Mière, Blot, Lequiller), données seulement. |
| 1.14.2 | Sur la grande feuille, une pastille « ▲ » signale les ancêtres de la personne choisie qui n'y ont pas de place, et ouvre l'arbre où ils sont tous. |
| 1.14.3 | Lacenas, aux archives du Rhône : mariage Coste × Germain de Montauzan (1909), naissance de Marie Raymonde (1881), parents de François Coste. Données seulement. |
| 1.14.4 | Deux mariages lus : Lequiller × Courtillat (Paris 2e, 1914) et Blot × Souchard (Versailles, 1881) ; huit ancêtres de plus du côté de Louise. Données seulement. |
| 1.14.5 | Naissance d'Henri Blot (Paris, 1852, état civil reconstitué) mariage de ses parents, Blot × Fisanne (Versailles, 1848), naissance de son père (Paris, 1823) ; les Le Mière de La Haye-du-Puits d'après un arbre en ligne. Données seulement. |
| 1.21.0 | « Demander à l'arbre » est retiré : l'assistant vocal n'est pas encore au point. |
| 1.22.0 | Vingt et une photos et papiers de famille sur douze fiches ; au-delà de deux, les photos se déplient. Premiers extraits de documents surlignés sous les sources. |
| 1.23.0 | Les actes en entier : images et texte sous 390 actes. |
| 1.26.0 | Sur les images d'actes des ancêtres directs, jusqu'à la sixième génération, le passage utile est surligné ; l'image s'ouvre en grand dans la page. |
| 1.25.0 | Tous les actes cités (785) ont leur image ou, à défaut, ce que dit l'acte et la raison de l'absence d'image. |
| 1.20.0 | « Demander à l'arbre » : on pose une question à voix haute, l'arbre répond à voix haute et ouvre le document qui le prouve, passages surlignés ; sans appel, la case écrite cherche dans les mêmes documents. |
| 1.19.0 | Les frères et sœurs à la demande : une pastille au coin d'une étiquette les déplie ou les replie, un bouton les montre partout ; l'arbre reste compact par défaut. |
| 1.18.3 | Les Black viennent d'Écosse : lignée remontée de Londres à Tullynessle (Aberdeenshire, « très probable »), clan MacGregor noté comme tradition non prouvée ; l'Écosse est dessinée sur la carte. |
| 1.18.2 | Les données publiées se voient tout de suite : leur adresse porte un tampon « &d= » que `publier.py` change à chaque publication (le navigateur les gardait quatre heures). |
| 1.18.1 | Retrait du voyage d'une lignée sur la carte. |
| 1.18.0 | Les fils ne se croisent presque plus (l'ordre des étiquettes est calculé) ; bouton « en grand » sur l'arbre et sur la carte ; « Le film » : l'arbre pousse année après année. |
| 1.17.0 | On choisit ses familles à la première visite (l'appareil s'en souvient) ; la carte prend tout l'écran, part des vrais lieux des fiches, se limite aux ancêtres de la personne choisie et rejoue les déplacements dans le temps ; export de la vue en image (PNG, SVG) ou en code (JSON). |
| 1.16.1 | On ne « décroche » plus : dans l'arbre de quelqu'un, toucher une autre personne ouvre sa fiche sans changer le centre ; « Le mettre au centre » est dans la fiche. |
| 1.16.0 | La navigation repensée : la page s'ouvre sur la « famille proche » d'une personne (parents, grands-parents, conjoint, enfants), toucher quelqu'un le met au centre, bouton maison, recherche toujours visible, un seul endroit pour changer de vue ; la grande feuille reste à un bouton. |
| 1.15.2 | Retour à la vue compacte : les réglages de la 1.15.0 sont remis (quelques générations à la fois, pastilles ▲ / ▼ pour ouvrir le reste). |
| 1.15.1 | (annulée par la 1.15.2) Toute la lignée d'un coup : choisir quelqu'un affiche tous ses ancêtres et tous ses descendants, sans coupure, sur téléphone comme sur grand écran. |
| 1.15.0 | Le téléphone, plus simple : toucher quelqu'un affiche son arbre (ancêtres et descendants), une carte en bas ouvre sa fiche, « Toute la famille » en haut, pastilles ▲ et ▼ pour déplier, trois rubriques en bas. La page s'ouvre toujours sur l'arbre complet. |


## Les fichiers

| Fichier | Rôle | Comment il est écrit |
|---|---|---|
| `index.html` | Toute la page : style, dessin, panneaux, vues. | À la main |
| `ancetres.js` | Le côté paternel, d'après la feuille manuscrite (personnes décédées). | À la main |
| `racines.js` | Les ancêtres d'avant 1794, numérotés en sosa ; la page calcule leur place. | À la main |
| `recits.js` | Sources, figures, visite, carte et « ce qui reste à prouver » du côté paternel. | À la main |
| `famille.js` | Le côté maternel, les familles alliées, les générations d'aujourd'hui. | **Fabriqué** : ne pas le modifier ici |
| `vivants.json` | Complément chiffré ; le code qui l'ouvre est demandé à l'entrée (voir plus bas). | **Fabriqué** |
| `photos/` | Photos et papiers de famille, réduits et sans métadonnées. Jamais une personne en vie. | À la main |
| `extraits.js`, `extraits/` | Les morceaux de documents surlignés, sous les sources. Papiers de famille et archives sous Licence Ouverte. | **Fabriqué** (`scripts/extraits.py`) |
| `nommes.js` | Qui est nommé dans l'acte d'un proche : la page ajoute ces actes à sa fiche. Fabriqué par `scripts/nommes.py` (dépôt privé). |
| `actes-lus.js`, `actes/` | Les actes en entier : ce qu'ils disent et leurs images. Images : seulement les archives qui le permettent (Paris, Aisne, Creuse, Seine-Maritime, Loir-et-Cher, Eure-et-Loir, Drôme, Mémoire des hommes). Pour les autres : le texte de l'acte et une phrase d'explication. | **Fabriqué** (`scripts/actes_lus.py`) |
| `lieux.js` | La commune et les coordonnées de chaque lieu cité dans une fiche. Un nouveau lieu s'ajoute ici, écrit exactement pareil. | À la main |
| `carte.js` | La carte plein écran et la vue dans le temps. | À la main |
| `film.js` | Le film de l'arbre. | À la main |
| `export.js` | L'export en image et en code. | À la main |
| `visionneuse.js` | Un document touché s'ouvre dans la page : zoom, déplacement, fermeture. | À la main |
| `sw.js`, `manifest.webmanifest`, `icones/`, `polices/` | L'appli installable et ses polices. | `outils/generer-pwa.py` |

`famille.js` et `vivants.json` sortent du dépôt privé : on y écrit l'ajout dans `scripts/maj_mermet.py`,
puis `scripts/publier.py --ecrire` fait le tri entre ce qui est public et ce qui est chiffré, avec ses
contrôles. Une retouche à la main de `famille.js` serait effacée à la régénération suivante.

À chaque changement : monter la version (en-tête, historique, `VERSION`, et le `?v=` des quatre `<script>`
de données, sinon les navigateurs gardent les anciennes données), et mettre `CLAUDE.md` à jour.


## Les règles, parce que ce dépôt est public

1. **Une personne en vie** n'a ici que son nom, son prénom et sa place sur l'arbre. Jamais de date, de lieu,
   de note ni de photo.
2. Ses dates sont dans `vivants.json`, **chiffré** avec un « code famille » (PBKDF2, 600 000 tours, puis
   AES-GCM ; outil : `outils/arbre-chiffrer.py`). La page se lit sans ce code ; avec, elle affiche en plus
   les dates des vivants.
3. **Le code famille n'est écrit nulle part**, dans aucun dépôt.
4. Les morts récents des familles alliées sont nommés sans date.
5. Des papiers de famille, on ne publie que ce qui parle de personnes décédées (depuis la v1.22.0, avec leur image quand
   Seb le demande).
6. Les photos viennent de l'album de famille, jamais du web, et ne montrent personne en vie.
7. Les auteurs des arbres en ligne consultés ne sont pas nommés.
8. Chaque phrase a sa source, citée dans la fiche. Ce qui n'est pas prouvé est dit : champ `doute` d'une
   personne, et rubrique « Ce qui reste à prouver » de la page.


## Les sources

- La feuille manuscrite d'origine et un second arbre manuscrit d'une famille alliée.
- Un tableau généalogique dressé dans la famille en 2018.
- Des papiers gardés dans la famille : testament de 1871, contrat de mariage de 1874, actes de notoriété
  de 1906 et 1907, avis d'un régiment et lettres du front de 1916, faire-part, coupures de journaux.
- Des arbres en ligne d'amateurs, toujours donnés comme « à confirmer ».
- Des archives en ligne et des ouvrages, cités un par un dans la rubrique « Les sources » de la page.


## Ce qui reste à faire

- Retrouver les parents qui manquent : la rubrique « À retrouver » de la page en liste 67, avec l'acte à
  chercher pour chacun.
- Compléter les prénoms coupés de la génération normande ajoutée en 1.9.0 (c'est dit dans chaque fiche).
- Relire aux archives les actes cités par un arbre en ligne : naissance de Camille Louis Gaujal (Albi, 21 février 1845), mariage Gaujal × Lévêque (Nantes, 27 juillet 1868).
- Chercher à Biesles (Haute-Marne) la naissance de Joséphine Seignot (8 mars 1838, nom écrit Seignof) et le mariage de ses parents ; à Paris, le mariage Granger × Lenoble (1820 ?).
- Confirmer par des actes ce qui vient d'arbres en ligne.
- Essayer la roue et la frise sur un vrai téléphone : elles n'ont été testées qu'en simulation.

Les tests (Playwright) sont dans le dépôt privé : `tests/t6.py` vérifie qu'aucune étiquette n'en chevauche
une autre, que les 412 fiches s'ouvrent sans déborder et qu'on revient exactement à la grande feuille après
chaque lignée ; `tests/t7.py` dessine la roue, l'éventail et la frise pour chaque personne ;
`tests/t10.py` vérifie le choix des familles, la carte et l'export.

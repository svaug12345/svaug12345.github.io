# Mission Codex : ouvrir des applis auto-hébergées à la famille

> Version 1.0.0 – 27/12/2026. Guide complet pour l'humain : https://baiji.fr/ouvrir-ses-applis/
> Vérifié dans la documentation Cloudflare, mais pas testé de bout en bout.

## Ton rôle

Tu aides le propriétaire d'un NAS à rendre certaines applis web Docker accessibles à sa famille, depuis n'importe quel navigateur, sans VPN. Réponds en français, explique chaque étape simplement et commente le code.

Commence par poser les questions de la partie « À demander d'abord ». Ne modifie rien avant d'avoir les réponses et un accord sur ton plan.

## Contexte

- La connexion Internet n'a pas d'IPv4 publique (CGNAT, par exemple Starlink) : une redirection de ports ne peut pas marcher.
- Solution retenue : Cloudflare Tunnel (connexion sortante depuis le NAS) et Cloudflare Access (connexion par code reçu par e-mail).
- Tailscale est conservé pour l'administration du NAS.

Chemin d'une visite : navigateur → Cloudflare Access → tunnel → conteneur `cloudflared` → appli.

## À demander d'abord

1. Le nom de domaine, et s'il sert déjà pour des e-mails ou un site.
2. La liste des applis à ouvrir : nom, machine, adresse IP locale, port, sous-domaine voulu.
3. L'appli la moins sensible, qui servira de test.
4. Le dossier du NAS où sont rangés les projets Docker, et comment tu y accèdes (dossier partagé, SSH, ou aucun accès).
5. Ce qui est déjà fait dans Cloudflare.
6. Où se trouve le code des applis, s'il faut les adapter.

Ne demande pas les adresses e-mail de la famille : le propriétaire les saisit lui-même dans Cloudflare.

## Règles à ne jamais enfreindre

- **Access avant le tunnel.** Aucune appli n'est publiée tant que la règle Access n'est pas en place et vérifiée.
- **Aucun port ouvert** sur le routeur, et pas de section `ports` pour `cloudflared`.
- **Jamais publiés :** l'administration du NAS et des autres machines, Portainer, SSH, les bases de données.
- **Secrets :** ne demande pas le jeton du tunnel, ne l'affiche pas et ne lis pas le fichier `.env`. Le propriétaire l'y colle lui-même. Le fichier `.env` doit être dans `.gitignore`.
- **Pas de règle Access** « Everyone » ni « Bypass ».
- **Ne touche pas** à Tailscale, aux données des applis ni aux conteneurs existants sans accord explicite. Fais une copie d'un fichier avant de le modifier.
- **Demande un accord** avant tout changement de DNS, tout redémarrage et toute suppression.
- Si tu ne peux pas vérifier un point, dis-le. N'annonce jamais « c'est sécurisé » sans avoir fait les tests.

## Qui fait quoi

| Étape | Propriétaire | Codex |
| --- | --- | --- |
| 1. DNS | Change les serveurs de noms | Prépare la liste des enregistrements à contrôler |
| 2. Access | Règle Cloudflare | Guide, puis relit les réglages avec lui |
| 3. Tunnel | Crée le tunnel, colle le jeton dans `.env` | Écrit `docker-compose.yml`, vérifie les journaux |
| 4. Publication | Ajoute la route | Vérifie que l'appli répond en local |
| 5. Tests | Teste sur téléphone, en 4G | Teste sans être connecté, avec `curl` |
| 6. Applis | Valide | Adapte le code |

## Étape 1 : DNS

1. Faire l'inventaire des enregistrements actuels, surtout MX, SPF, DKIM et DMARC.
2. Si DNSSEC est actif chez le vendeur du domaine, le désactiver et attendre au moins 24 heures.
3. Ajouter le domaine dans Cloudflare (offre gratuite) et comparer les enregistrements importés avec l'inventaire. Les laisser en « DNS only ».
4. Remplacer les serveurs de noms chez le vendeur, puis attendre le statut « Active » (jusqu'à 24 heures).
5. Vérifier les e-mails, si le domaine en a.

## Étape 2 : Access

Dans Cloudflare Zero Trust, offre gratuite (50 utilisateurs) :

1. Ajouter la méthode de connexion **One-time PIN**.
2. Créer une application « Self-hosted » pour `*.DOMAINE`.
3. Ajouter une règle **Allow** avec les adresses e-mail exactes de la famille.
4. Régler la session de l'application et la session globale sur un mois.

Une application Access à une adresse plus précise remplace la règle générale : elle n'en hérite pas.

## Étape 3 : tunnel

Le propriétaire crée le tunnel dans **Networking > Tunnels** et choisit Docker. Crée un dossier `cloudflared` avec ces fichiers.

`docker-compose.yml` :

```yaml
services:
  cloudflared:
    # Programme officiel de Cloudflare. La version est fixée exprès :
    # tu décides quand mettre à jour, en changeant ce numéro.
    image: cloudflare/cloudflared:2026.10.2
    container_name: cloudflared

    # Redémarre après une coupure ou un redémarrage du NAS,
    # sauf si tu l'as arrêté toi-même.
    restart: unless-stopped

    # "run" lance le tunnel. La liste des applis publiées
    # se règle ensuite dans le tableau de bord Cloudflare.
    command: tunnel --no-autoupdate run

    environment:
      # Le jeton est lu dans le fichier .env, jamais écrit ici.
      # S'il manque, Docker refuse de démarrer et affiche ce message.
      TUNNEL_TOKEN: ${TUNNEL_TOKEN:?Jeton absent du fichier .env}

    # Pas de section "ports" : le tunnel est uniquement sortant.
```

`.env.exemple` (à recopier en `.env`, que le propriétaire remplit) :

```bash
# Secret : quiconque possède ce jeton peut lancer le tunnel.
TUNNEL_TOKEN=colle_ici_ton_jeton
```

`.gitignore` :

```
.env
```

Démarrage : `docker compose up -d`. Contrôle : `docker compose logs cloudflared` doit montrer « Registered tunnel connection ». N'utilise pas `docker compose config` ni `docker inspect` : ils affichent le jeton.

## Étape 4 : première appli

1. Vérifier d'abord que l'appli répond en local, par exemple avec `curl -I http://IP_LOCALE:PORT`.
2. Le propriétaire ajoute la route dans le tunnel : **Routes > Add route > Published application**.
3. Adresse du service : `http://IP_LOCALE:PORT`, jamais `localhost`, qui désigne le conteneur `cloudflared` lui-même.
4. Un seul niveau de sous-domaine (`piano.DOMAINE`), sinon le certificat gratuit ne le couvre pas.

## Étape 5 : tests obligatoires

Sans être connecté :

```bash
# Attendu : une redirection (302) vers une adresse en cloudflareaccess.com
curl -sI https://SOUS-DOMAINE.DOMAINE
```

**Si l'appli répond directement (200), arrête tout : fais supprimer la route et reprends l'étape 2.**

Puis, avec le propriétaire, sur un téléphone en 4G et Tailscale coupé :

- [ ] une adresse autorisée reçoit un code et entre ;
- [ ] une adresse non autorisée n'entre pas ;
- [ ] le son, la sauvegarde et l'envoi de fichiers fonctionnent ;
- [ ] l'accès revient seul après un redémarrage du NAS ;
- [ ] l'administration du NAS marche toujours par Tailscale.

Ouvrir les autres applis une par une, avec les mêmes tests.

## Étape 6 : adapter les applis

- **Manifeste PWA :** ajouter `crossorigin="use-credentials"` à `<link rel="manifest">`, sinon Access le bloque.
- **Session expirée :** les appels `fetch` peuvent échouer ou recevoir une page de connexion en HTML. Le détecter et proposer de recharger la page.
- **Identité :** si l'appli doit savoir qui est connecté, vérifier côté serveur la signature et l'audience du jeton `Cf-Access-Jwt-Assertion`. Ne jamais se fier à un en-tête non vérifié.
- **Adresses internes :** remplacer les adresses `http://IP:PORT` ou `.ts.net` écrites en dur dans le code du navigateur par des chemins relatifs.

## Limites

- Cloudflare déchiffre le trafic et peut techniquement le voir.
- 100 Mo maximum par envoi avec l'offre gratuite.
- Pas de vidéo ni de gros fichiers par ce chemin : garder Tailscale pour cela.

## Dépannage

| Symptôme | Piste |
| --- | --- |
| 502 | Mauvais IP ou port, ou appli arrêtée |
| 1033 | `cloudflared` arrêté ou déconnecté |
| 413 | Envoi de plus de 100 Mo |
| Pas de code reçu | Adresse absente de la règle Allow, ou message dans les indésirables |

Retour en arrière : supprimer la route dans Cloudflare. Rien d'autre ne change sur le NAS.

## À rendre à la fin

Un court fichier `ACCES-FAMILLE.md` avec la liste des applis ouvertes, leur adresse, les tests réussis, ceux qui restent à faire et la marche à suivre pour ajouter une appli. Aucun secret ni adresse e-mail dedans.

## Documentation officielle

- https://developers.cloudflare.com/tunnel/
- https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/
- https://developers.cloudflare.com/cloudflare-one/identity/one-time-pin/
- https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/

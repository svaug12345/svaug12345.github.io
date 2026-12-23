#!/usr/bin/env python3
"""
Assemble la régie de « Noël sur les murs » en UN fichier, de deux façons :

  noel/index.html (à la racine du dépôt)   la vraie page, celle de noel.baiji.fr : elle pilote
                     le spectacle d'origine (servi à part, sous /moteur) et range les lieux
                     sur le serveur. C'est CE fichier que le Worker « noel-murs » va chercher ;
  maquette.html      (ici, hors dépôt) mêmes écrans, mais un faux moteur et des lieux d'exemple,
                     pour essayer l'interface sans toucher au site.

Pourquoi un seul fichier ? Pour qu'il se publie d'un bloc : les polices y sont incluses
(codées en base64, c'est-à-dire écrites sous forme de texte dans la page).

Les sources sont dans src/ :
  regie.css        l'habillage
  regie.html       la structure des écrans
  geometrie.js     les calculs de perspective
  mire.js          le dessin des zones (la mire)
  calage.js        l'atelier de réglage des coins
  moteur-site.js   le pont vers le spectacle d'origine et vers le serveur (page du site)
  faux-moteur.js   leur imitation (maquette)
  regie.js         le déroulé : lieu → zones → scène

Lancer :  python3 outils/noel-regie/build.py   puis « git push » : le site suit en une minute.
"""
import base64
import pathlib

RACINE = pathlib.Path(__file__).parent
SRC = RACINE / "src"
VERSION = "2.0.1"      # la 1.x était l'ancienne présentation (menu + panneau de calage)


def lire(nom: str) -> str:
    return (SRC / nom).read_text(encoding="utf-8")


def en_base64(chemin: pathlib.Path) -> str:
    return base64.b64encode(chemin.read_bytes()).decode("ascii")


# --- Les polices, incluses dans la page (licence SIL Open Font) ---
POLICES = RACINE / "polices"
caprasimo = en_base64(POLICES / "caprasimo-latin-400-normal.woff2")
atkinson = en_base64(POLICES / "atkinson-hyperlegible-next-latin-wght-normal.woff2")
polices_css = f"""
/* Caprasimo (Phaedra Charles, Flavia Zimbardi) et Atkinson Hyperlegible Next
   (Braille Institute) : deux polices libres, licence SIL Open Font 1.1. */
@font-face {{ font-family: "Caprasimo"; font-weight: 400; font-display: block;
  src: url(data:font/woff2;base64,{caprasimo}) format("woff2"); }}
@font-face {{ font-family: "Atkinson Hyperlegible Next"; font-weight: 200 800; font-display: block;
  src: url(data:font/woff2;base64,{atkinson}) format("woff2"); }}
"""


def page(moteur: str, entete: str, avant: str = "") -> str:
    scripts = "\n\n".join(lire(nom) for nom in ("geometrie.js", "mire.js", "calage.js", moteur, "regie.js"))
    return f"""<!DOCTYPE html>
<!--
{entete}
  Fabriquée par build.py à partir de src/ : ne pas la modifier à la main.
-->
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#000000">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7'/%3E%3Cpath d='M5 15.5 16 6l11 9.5V26H5z' fill='none' stroke='%23fff3df' stroke-width='2.2' stroke-linejoin='round'/%3E%3Crect x='12' y='15' width='8' height='8' rx='1' fill='%23ffc247'/%3E%3C/svg%3E">
<title>Noël sur les murs</title>
<style>
{polices_css}
{lire("regie.css")}
</style>
</head>
<body>
{lire("regie.html")}
<script>
"use strict";
const VERSION = "{VERSION}";
{avant}
{scripts}
</script>
</body>
</html>
"""


# --- 1. La page du site ---
ENTETE_SITE = f"""  Noël sur les murs — la régie (v{VERSION})
  Parcours : 1. choisir le lieu  2. vérifier les zones sur le mur, puis choisir la scène.
  Cette page est la « régie » : elle ne contient ni les histoires ni les sons. Le spectacle
  d'origine reste servi tel quel à l'adresse /moteur (qui marche aussi seule, en secours) ;
  la régie le charge dans un cadre et le pilote. Les lieux sont rangés par /api/configs.
  Elle est servie par noel.baiji.fr (Worker Cloudflare « noel-murs ») à partir du fichier
  noel/index.html du dépôt svaug12345.github.io."""
# ouverte ailleurs que sur noel.baiji.fr (sa copie sur baiji.fr/noel/, par exemple), elle y renvoie :
# le spectacle et les lieux n'existent que là-bas
AILLEURS = """if (!/^(noel\\.baiji\\.fr|localhost|127\\.0\\.0\\.1)$/.test(location.hostname)) location.replace("https://noel.baiji.fr/");
"""
site = page("moteur-site.js", ENTETE_SITE, AILLEURS)
SORTIE = RACINE.parent.parent / "noel" / "index.html"
SORTIE.parent.mkdir(exist_ok=True)
SORTIE.write_text(site, encoding="utf-8")
print(f"noel/index.html écrit : {len(site.encode('utf-8')) / 1024:.0f} Ko (v{VERSION})")

# --- 2. La maquette (sans images : les affiches des aventures viennent du vrai spectacle) ---
ENTETE_MAQUETTE = f"""  Noël sur les murs — MAQUETTE de la régie (v{VERSION})
  Mêmes écrans que la vraie page, mais rien n'est envoyé au site : les lieux sont des exemples
  et les scènes sont remplacées par une neige de démonstration."""
maquette = page("faux-moteur.js", ENTETE_MAQUETTE, "const VIGNETTES = {};\n")
(RACINE / "maquette.html").write_text(maquette, encoding="utf-8")
print(f"maquette.html écrit : {len(maquette.encode('utf-8')) / 1024:.0f} Ko")

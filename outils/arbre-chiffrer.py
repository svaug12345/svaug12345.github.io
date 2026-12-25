#!/usr/bin/env python3
"""
arbre-chiffrer.py — chiffre / déchiffre les générations d'aujourd'hui de arbre/
------------------------------------------------------------------------------
Pourquoi : le dépôt est PUBLIC. Depuis la v1.5.0 de l'arbre, tout se lit sans code, mais une
personne en vie n'a en clair (arbre/famille.js) que son nom et sa place. Ses dates, et les
cousins en vie des branches alliées, sont dans arbre/vivants.json : un complément facultatif,
illisible sans le « code famille ».

Comment ça marche :
  1. PBKDF2 transforme le code famille en clé de 256 bits, avec 600 000 tours :
     essayer des codes au hasard devient très long pour un curieux ;
  2. AES-GCM chiffre le texte avec cette clé ET détecte toute modification.
Le navigateur refait exactement les mêmes calculs (Web Crypto, dans index.html).

Utilisation (pip install cryptography) :
  python outils/arbre-chiffrer.py chiffrer   mon-fichier.json
  python outils/arbre-chiffrer.py dechiffrer mon-fichier.json
Le code est demandé au clavier (ou lu dans la variable ARBRE_CODE).
⚠️ Garder mon-fichier.json HORS du dépôt, et ne jamais écrire le code ici.
"""
import base64, getpass, json, os, sys
from pathlib import Path

from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.hashes import SHA256
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

RACINE = Path(__file__).resolve().parent.parent
COFFRE = RACINE / "arbre" / "vivants.json"
TOURS = 600_000


def cle(code: str, sel: bytes, tours: int) -> bytes:
    """Le code famille → une clé AES de 32 octets (256 bits)."""
    return PBKDF2HMAC(SHA256(), 32, sel, tours).derive(code.strip().lower().encode())


def main():
    if len(sys.argv) != 3 or sys.argv[1] not in ("chiffrer", "dechiffrer"):
        sys.exit(__doc__)
    fichier = Path(sys.argv[2]).resolve()
    if RACINE in fichier.parents:
        sys.exit("Refusé : le fichier en clair doit rester HORS du dépôt public.")
    code = os.environ.get("ARBRE_CODE") or getpass.getpass("Code famille : ")

    if sys.argv[1] == "chiffrer":
        # On relit puis réécrit le JSON : vérifie qu'il est valide et le compacte
        clair = json.dumps(json.loads(fichier.read_text("utf-8")), ensure_ascii=False, separators=(",", ":"))
        sel, iv = os.urandom(16), os.urandom(12)      # tirés au hasard à chaque fois
        donnees = AESGCM(cle(code, sel, TOURS)).encrypt(iv, clair.encode(), None)
        b64 = lambda o: base64.b64encode(o).decode()
        COFFRE.write_text(json.dumps({"tours": TOURS, "sel": b64(sel), "iv": b64(iv), "donnees": b64(donnees)}) + "\n")
        print("Écrit :", COFFRE)
    else:
        c = json.loads(COFFRE.read_text())
        d = base64.b64decode
        clair = AESGCM(cle(code, d(c["sel"]), c["tours"])).decrypt(d(c["iv"]), d(c["donnees"]), None)
        fichier.write_text(json.dumps(json.loads(clair), ensure_ascii=False, indent=1), "utf-8")
        print("Écrit :", fichier)


if __name__ == "__main__":
    main()

# Serveur d'essai : imite noel.baiji.fr sur cette machine.
#   /            → noel/index.html du dépôt (la régie)
#   /moteur      → essais/moteur-local.html : une copie du spectacle d'origine (voir LISEZMOI.md), absente du dépôt
#   /api/configs → les lieux, gardés en mémoire, avec les mêmes règles que le Worker
import json, sys, time, pathlib, urllib.parse
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

ICI = pathlib.Path(__file__).parent
DEPOT = ICI.parent.parent.parent
CONFIGS = {}          # nom → {"data": texte JSON, "maj": nombre}
PANNE = {"oui": False}

def points(q):
    return isinstance(q, list) and len(q) == 4 and all(isinstance(p, list) and len(p) == 2 and all(isinstance(v, (int, float)) and abs(v) < 100 for v in p) for p in q)

def propre(m):
    if not isinstance(m, dict) or not isinstance(m.get("zones"), list) or len(m["zones"]) > 60: return None
    zones = []
    for z in m["zones"]:
        if not isinstance(z, dict) or not points(z.get("q")): return None
        zones.append({"id": z["id"] if isinstance(z.get("id"), int) else 0, "k": "cache" if z.get("k") == "cache" else "surface", "q": z["q"], "note": z["note"][:80] if isinstance(z.get("note"), str) else ""})
    d = {"wall": m["wall"] if points(m.get("wall")) else None, "mur": m.get("mur") is True, "main": m["main"] if isinstance(m.get("main"), int) else None, "zones": zones}
    e = m.get("ecran")
    if isinstance(e, list) and len(e) == 2 and all(isinstance(v, (int, float)) for v in e): d["ecran"] = e
    return d

class Page(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def envoyer(self, code, corps, sorte="application/json"):
        donnees = corps if isinstance(corps, bytes) else json.dumps(corps).encode()
        self.send_response(code); self.send_header("content-type", sorte); self.send_header("content-length", str(len(donnees))); self.send_header("cache-control", "no-store"); self.end_headers()
        self.wfile.write(donnees)
    def fichier(self, chemin):
        self.envoyer(200, chemin.read_bytes(), "text/html; charset=utf-8")
    def traiter(self):
        u = urllib.parse.urlparse(self.path)
        if u.path == "/__panne": PANNE["oui"] = "oui" in u.query; return self.envoyer(200, {"panne": PANNE["oui"]})
        if not u.path.startswith("/api/"):
            if u.path == "/moteur": return self.fichier(ICI / "moteur-local.html")
            if u.path == "/": return self.fichier(DEPOT / "noel" / "index.html")
            return self.envoyer(404, b"introuvable", "text/plain")
        if PANNE["oui"]: self.close_connection = True; self.connection.close(); return        # imite une coupure de réseau
        morceaux = u.path.split("/")
        if morceaux[:3] != ["", "api", "configs"] or len(morceaux) > 4: return self.envoyer(404, {"erreur": "inconnu"})
        nom = urllib.parse.unquote(morceaux[3]).strip() if len(morceaux) == 4 else ""
        if self.command == "GET" and not nom:
            return self.envoyer(200, {"configs": [{"nom": n, "maj": c["maj"], "data": json.loads(c["data"])} for n, c in sorted(CONFIGS.items())]})
        if not nom or len(nom) > 40 or nom.startswith("__"): return self.envoyer(400, {"erreur": "nom"})
        base = int(urllib.parse.parse_qs(u.query).get("base", ["0"])[0] or 0)
        ancien = CONFIGS.get(nom)
        if self.command == "DELETE":
            if ancien and ancien["maj"] == base: del CONFIGS[nom]; return self.envoyer(200, {"ok": True})
            return self.envoyer(409, {"erreur": "change", "maj": ancien["maj"]}) if ancien else self.envoyer(200, {"ok": True})
        if self.command != "PUT": return self.envoyer(405, {"erreur": "methode"})
        brut = self.rfile.read(int(self.headers.get("content-length", 0))).decode()
        if len(brut) > 30000: return self.envoyer(413, {"erreur": "taille"})
        try: d = propre(json.loads(brut))
        except Exception: d = None
        if not d: return self.envoyer(400, {"erreur": "contenu"})
        data, maj = json.dumps(d, separators=(",", ":")), max(int(time.time() * 1000), base + 1)
        if (base and ancien and ancien["maj"] == base) or (not base and not ancien):
            CONFIGS[nom] = {"data": data, "maj": maj}; return self.envoyer(200, {"ok": True, "maj": maj})
        if ancien and ancien["data"] == data: return self.envoyer(200, {"ok": True, "maj": ancien["maj"]})
        return self.envoyer(409, {"erreur": "change", "maj": ancien["maj"] if ancien else 0})
    do_GET = do_PUT = do_DELETE = traiter

if __name__ == "__main__":
    # les trois lieux réels, pour partir du même point que le site
    depart = json.loads((ICI / "lieux.json").read_text(encoding="utf-8"))
    for c in depart["configs"]: CONFIGS[c["nom"]] = {"data": json.dumps(c["data"], separators=(",", ":")), "maj": c["maj"]}
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print("serveur d'essai sur http://localhost:%d" % port, flush=True)
    ThreadingHTTPServer(("127.0.0.1", port), Page).serve_forever()

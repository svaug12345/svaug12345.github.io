/* noel.baiji.fr : sert la page et garde les configurations de murs (base D1 « noel-configs »)

   Depuis la v2 (23/12/2026), l'accueil est la « régie » : choisir le lieu, vérifier les zones, choisir la scène.
     /api/regie   la régie. C'est elle que montre l'accueil « / » : une règle de réécriture de la zone baiji.fr
                  (noel.baiji.fr/ → /api/regie) y renvoie, car seules les adresses /api/... arrivent jusqu'à ce script.
                  Son fichier est publié dans le dépôt GitHub svaug12345.github.io (noel/index.html) :
                  on va l'y chercher, et on en garde une copie pour les jours où GitHub ne répond pas.
     /moteur      le spectacle d'origine (histoires, saynètes, sons : le gros fichier déposé ici), inchangé et servi
                  sans passer par ce script. La régie le charge dans un cadre ; ouvert seul, c'est l'ancienne présentation.
     /api/configs les lieux enregistrés (inchangé).
   Si la régie est introuvable partout, on sert le spectacle d'origine : le site marche toujours. */
const H = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET,PUT,DELETE,OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400', 'cache-control': 'no-store' };
const rep = (o, status = 200) => Response.json(o, { status, headers: H });
const pts = q => Array.isArray(q) && q.length === 4 && q.every(p => Array.isArray(p) && p.length === 2 && p.every(v => Number.isFinite(v) && Math.abs(v) < 100));

/* on ne garde que ce qu'on connaît : des coins, des numéros, une note */
function propre(m) {
  if (!m || !Array.isArray(m.zones) || m.zones.length > 60) return null;
  const zones = [];
  for (const z of m.zones) {
    if (!z || !pts(z.q)) return null;
    zones.push({ id: Number.isInteger(z.id) ? z.id : 0, k: z.k === 'cache' ? 'cache' : 'surface', q: z.q, note: typeof z.note === 'string' ? z.note.slice(0, 80) : '' });
  }
  const e = Array.isArray(m.ecran) && m.ecran.length === 2 && m.ecran.every(Number.isFinite) ? m.ecran : undefined;
  return { wall: pts(m.wall) ? m.wall : null, mur: m.mur === true, main: Number.isInteger(m.main) ? m.main : null, zones, ecran: e };
}
const archive = (db, nom, base) => db.prepare('INSERT INTO historique(nom,data,maj,retire) SELECT nom,data,maj,? FROM configs WHERE nom=? AND maj=?').bind(Date.now(), nom, base);

/* ---------- la régie ---------- */
const REGIE = ['https://raw.githubusercontent.com/svaug12345/svaug12345.github.io/main/noel/index.html', 'https://baiji.fr/noel/index.html'];
const PAGE = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'x-robots-tag': 'noindex, nofollow' };
/* le spectacle d'origine : le fichier « index.html » déposé avec le Worker */
const spectacle = (req, env) => env.ASSETS.fetch(new Request(new URL('/', req.url), { headers: req.headers }));
async function regie(req, env, ctx) {
  const garde = new Request(new URL('/__regie-gardee', req.url));          /* l'étiquette de la copie de secours, dans le cache de Cloudflare */
  for (const adresse of REGIE) {
    try {
      const r = await fetch(adresse, { cf: { cacheTtl: 60, cacheEverything: true } });   /* relue au plus une fois par minute */
      if (!r.ok) continue;
      const texte = await r.text();
      if (texte.length < 50000 || !texte.includes('id="ecran-lieux"')) continue;          /* ce n'est pas la régie : on essaie ailleurs */
      ctx.waitUntil(caches.default.put(garde, new Response(texte, { headers: { 'content-type': PAGE['content-type'], 'cache-control': 'public, max-age=1209600' } })));
      return new Response(texte, { headers: PAGE });
    } catch (e) { console.error('régie', adresse, e); }
  }
  const copie = await caches.default.match(garde);
  if (copie) return new Response(copie.body, { headers: PAGE });
  return spectacle(req, env);
}

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (u.pathname === '/api/regie' && (req.method === 'GET' || req.method === 'HEAD')) return regie(req, env, ctx);
    if (!u.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    try {
      const db = env.DB, m = u.pathname.match(/^\/api\/configs(?:\/([^/]+))?$/);
      if (!m) return rep({ erreur: 'inconnu' }, 404);
      if (req.method === 'GET' && !m[1]) {
        const r = await db.prepare('SELECT nom,data,maj FROM configs ORDER BY nom').all();
        return rep({ configs: r.results.map(x => ({ nom: x.nom, maj: x.maj, data: JSON.parse(x.data) })) });
      }
      let nom = ''; try { nom = decodeURIComponent(m[1] || '').trim(); } catch {}
      if (!nom || nom.length > 40 || nom.startsWith('__')) return rep({ erreur: 'nom' }, 400);
      if (req.method !== 'PUT' && req.method !== 'DELETE') return rep({ erreur: 'methode' }, 405);
      const lim = await env.LIMITE.limit({ key: req.headers.get('cf-connecting-ip') || 'x' });
      if (!lim.success) return rep({ erreur: 'trop' }, 429);
      const base = Number(u.searchParams.get('base')) || 0;

      if (req.method === 'DELETE') {
        const r = await db.batch([archive(db, nom, base), db.prepare('DELETE FROM configs WHERE nom=? AND maj=?').bind(nom, base)]);
        if (r[1].meta.changes) return rep({ ok: true });
        const x = await db.prepare('SELECT maj FROM configs WHERE nom=?').bind(nom).first();
        return x ? rep({ erreur: 'change', maj: x.maj }, 409) : rep({ ok: true });
      }

      const brut = await req.text();
      if (brut.length > 30000) return rep({ erreur: 'taille' }, 413);
      let d = null; try { d = propre(JSON.parse(brut)); } catch {}
      if (!d) return rep({ erreur: 'contenu' }, 400);
      const data = JSON.stringify(d), maj = Math.max(Date.now(), base + 1);
      const r = await db.batch([
        archive(db, nom, base),
        base
          ? db.prepare('UPDATE configs SET data=?,maj=? WHERE nom=? AND maj=?').bind(data, maj, nom, base)
          : db.prepare('INSERT INTO configs(nom,data,maj) SELECT ?,?,? WHERE (SELECT COUNT(*) FROM configs)<200 ON CONFLICT(nom) DO NOTHING').bind(nom, data, maj),
        db.prepare('DELETE FROM historique WHERE id<=(SELECT MAX(id) FROM historique)-500'),
      ]);
      if (r[1].meta.changes) return rep({ ok: true, maj });
      const x = await db.prepare('SELECT data,maj FROM configs WHERE nom=?').bind(nom).first();
      if (x && x.data === data) return rep({ ok: true, maj: x.maj });
      if (x) return rep({ erreur: 'change', maj: x.maj }, 409);
      return base ? rep({ erreur: 'change', maj: 0 }, 409) : rep({ erreur: 'plein' }, 507);
    } catch (e) {
      console.error(e);
      return rep({ erreur: 'serveur' }, 500);
    }
  },
};

/* ============================================================
   voix.js — DEMANDER À L'ARBRE : on parle, l'arbre répond et montre ses preuves (v1.20.0, 26/12/2026)
   ------------------------------------------------------------
   Qui fait quoi :
   • l'agent ElevenLabs écoute, réfléchit et parle. Il ne connaît RIEN de la famille ;
   • cette page a les données. Elle donne à l'agent quatre outils (« clientTools ») :
       chercher        → les personnes et les passages de documents qui répondent ;
       lire_document   → un document entier ;
       famille         → ancêtres, descendants, lien entre deux personnes ;
       montrer_source  → ouvre le document ici, avec les passages surlignés.
   Seuls les passages utiles à la question partent chez ElevenLabs, au moment où on la pose.

   Deux sortes de documents :
   • « personne:xxx » : la fiche de quelqu'un, phrase par phrase avec ses sources. Toujours disponible ;
   • « acte:12 »      : un acte transcrit, et son image. Dans actes/index.json, CHIFFRÉ : il faut le code famille
                        (fabriqué par scripts/publier_actes.py du dépôt privé).

   ⚠️ Une personne en vie : son nom et sa place, rien d'autre, même quand la page est ouverte avec le code
   famille (ses dates resteraient sinon dans les conversations gardées par ElevenLabs). Voir discret().
   ============================================================ */
"use strict";
const AGENT_ARBRE = "agent_2401marz60hbfasavncgbpjaejqe";
const boiteVoix = $("dlg-voix");
let VX = { appel: null, etat: "repos", docs: null, actes: [], cle: null, cleActes: "", vus: [], images: [], tour: 0 };

/* ---------- Ce qu'on a le droit de dire ---------- */
const publie = (id) => { const p = A.personnes[id]; return !!p && !p.fantome && (id in window.FAMILLE.personnes || !p.prive); };   // les cousins du complément chiffré n'existent pas ici
const discret = (id) => { const p = A.personnes[id]; return !!(p.vivant || p.sansDate); };
const nomDe = (id) => `${A.personnes[id].prenom} ${A.personnes[id].nom}`;
const nomLong = (id) => `${A.personnes[id].complet || A.personnes[id].prenom} ${A.personnes[id].nom}`;
const quand = (d) => [d[0] && enLettres(d[0]), d[1]].filter(Boolean).join(", ");
const vie = (id) => { const p = A.personnes[id]; return p.vivant ? "en vie" : p.sansDate ? "" : annees(p).replace(/~/g, "vers "); };

/* ---------- Les documents ---------- */
// La fiche d'une personne, en passages : [rubrique, texte, source, adresse]
function docPersonne(id) {
  const p = A.personnes[id], t = [], parents = A.unions.find((u) => u.enfants.includes(id)), unions = A.unions.filter((u) => u.parents.includes(id));
  const noms = (l) => l.filter(publie).map(nomDe).join(", ");
  if (discret(id)) t.push(["L'état civil", p.vivant ? "En vie : ses dates et ses lieux ne sont pas publiés." : "Ses dates ne sont pas publiées."]);
  else {
    if (p.n) t.push(["L'état civil", `Naissance : ${quand(p.n)}.`]);
    if (p.d) t.push(["L'état civil", `Décès : ${quand(p.d)}.`]);
  }
  if (parents && noms(parents.parents)) t.push(["La famille", `Parents : ${noms(parents.parents)}.`]);
  for (const u of unions) {
    const avec = noms(u.parents.filter((q) => q !== id)), enf = noms(u.enfants), secret = u.parents.some((q) => A.personnes[q] && discret(q));
    if (avec) t.push(["La famille", `Union avec ${avec}${u.m && !secret ? `, mariage : ${quand(u.m)}` : ""}.`]);
    if (u.m && u.m[2] && !secret) t.push(["La famille", u.m[2]]);
    if (enf) t.push(["La famille", `Enfants${avec ? ` avec ${avec}` : ""} : ${enf}.`]);
  }
  if (parents && noms(parents.enfants.filter((q) => q !== id))) t.push(["La famille", `Frères et sœurs : ${noms(parents.enfants.filter((q) => q !== id))}.`]);
  if (p.figure && !p.vivant) t.push(["Sa vie", `${p.figure[0]}. ${p.figure[1]}`]);
  if (!discret(id)) {
    for (const n of p.notes || []) t.push(["Sa vie", n]);
    for (const r of p.trouve || []) { const s = r.length === 2 ? R.sources[r[1]] || [r[1]] : [r[1], r[2]]; t.push(["Ce qu'on a retrouvé", r[0], s[0], s[1]]); }
    for (const a of p.actes || []) t.push(["Les actes", `${a[0]} (${a[1]}).`]);
    if (p.doute) t.push(["À vérifier", `DOUTE : ${p.doute}.`]);
  }
  return { id: "personne:" + id, titre: nomLong(id), sous: vie(id), qui: [id], p: t,
    ref: discret(id) || p.prive ? [] : [["D'où ça vient", origine(id, p).replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&amp;/g, "&")]],
    web: discret(id) ? [] : (p.actes || []).filter((a) => a[2]).map((a) => ({ url: a[2], titre: a[0] })) };
}
/* L'index de recherche : fait une fois, refait quand le code famille ouvre les actes.
   Chaque document a ses mots ; un mot rare (« cordier ») compte plus qu'un mot courant (« fils »). */
const VIDES = new Set("le la les un une des de du d l et ou a au aux en dans sur par pour avec sans ce cet cette ces qui que quoi quel quelle quels quelles est sont etait etaient ete il elle ils elles on je tu vous nous moi mon ma mes son sa ses leur leurs se s qu c y ne pas plus comment quand combien pourquoi parle parler moi dis dit raconte montre trouve sais savoir connait famille arbre document documents acte actes".split(" "));
const motsDe = (t) => simple(String(t)).replace(/œ/g, "oe").split(/[^a-z0-9]+/).filter((m) => m.length > 1 && !VIDES.has(m));
function preparer() {
  const docs = [...Object.keys(A.personnes).filter(publie).map(docPersonne), ...VX.actes.map((d) => ({ ...d, sous: "", web: [] }))];
  const df = {}, noms = {};
  for (const d of docs) {
    d.nom = new Set(motsDe(d.titre)); d.sac = d.p.map((x) => new Set(motsDe(x[0] + " " + x[1])));
    if (d.id.startsWith("acte:")) for (const q of d.qui) if (A.personnes[q]) motsDe(nomLong(q)).forEach((m) => d.nom.add(m));
    for (const m of new Set([...d.nom, ...d.sac.flatMap((s) => [...s])])) df[m] = (df[m] || 0) + 1;
    for (const m of d.nom) if (m.length > 3) noms[m] = 1;
  }
  VX.docs = docs; VX.df = df; VX.noms = Object.keys(noms); VX.par = Object.fromEntries(docs.map((d) => [d.id, d]));
}
// Distance entre deux mots (combien de lettres à changer) : l'oreille de l'agent écrit parfois « Malerbeau » pour « Malherbaud »
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return 9;
  let l = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(l[j] + 1, n[j - 1] + 1, l[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); l = n; }
  return l[b.length];
}
function demandes(texte) {                   // les mots de la question → [[mot, poids]…], avec les noms voisins d'un mot inconnu
  const t = [];
  for (const m of new Set(motsDe(texte))) {
    if (VX.df[m]) { t.push([m, 1]); continue; }
    if (m.length < 4) continue;
    const max = m.length > 7 ? 3 : m.length > 5 ? 2 : 1, l = VX.noms.map((n) => [n, distance(m, n, max)]).filter((x) => x[1] <= max).sort((a, b) => a[1] - b[1]);
    for (const [n, e] of l.filter((x) => x[1] === l[0][1]).slice(0, 3)) t.push([n, 1 - .2 * e]);
  }
  return t;
}
function fouiller(texte) {
  if (!VX.docs) preparer();
  const q = demandes(texte), N = VX.docs.length, poids = (m) => Math.log(1 + N / (VX.df[m] || 1));
  return VX.docs.map((d) => {
    let note = 0, trouves = 0;
    for (const [m, k] of q) { const dansNom = d.nom.has(m), dansTexte = d.sac.some((s) => s.has(m)); if (dansNom || dansTexte) trouves++; note += k * poids(m) * (dansNom ? 2.2 : dansTexte ? 1 : 0); }
    if (!note) return null;
    const passages = d.sac.map((s, i) => [i + 1, q.reduce((n, [m, k]) => n + (s.has(m) ? k * poids(m) : 0), 0)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]);
    return { d, note: note * (.4 + .6 * trouves / q.length), passages };
  }).filter(Boolean).sort((a, b) => b.note - a.note);
}
// Une personne à partir d'un nom ou d'un identifiant
function quiDone(texte) {
  if (!VX.docs) preparer();
  const id = String(texte || "").trim().replace(/^personne:/, "");
  if (publie(id)) return [id];
  const q = demandes(id); if (!q.length) return [];
  const l = Object.keys(A.personnes).filter(publie).map((k) => { const n = VX.par["personne:" + k].nom; return [k, q.reduce((s, [m, p]) => s + (n.has(m) ? p : 0), 0)]; }).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]);
  return l.filter((x) => x[1] === l[0][1]).map((x) => x[0]);
}

/* ---------- Les outils donnés à l'agent : du texte simple en réponse ---------- */
const lignes = (d, garde) => d.p.map((x, i) => (!garde || garde.has(i + 1) ? `[${i + 1}] ${x[0] ? x[0] + " — " : ""}${x[1]}${x[2] ? ` (source : ${x[2]})` : ""}` : "")).filter(Boolean).join("\n");
const enTete = (d) => `DOCUMENT ${d.id} : ${d.titre}${d.sous ? ` (${d.sous})` : ""}`;
const outils = {
  chercher({ question }) {
    const t = fouiller(question || ""), gensT = t.filter((x) => x.d.id.startsWith("personne:")).slice(0, 4), actes = t.filter((x) => x.d.id.startsWith("acte:")).slice(0, 5);
    if (!t.length) return "Rien trouvé dans l'arbre ni dans les documents pour ces mots.";
    noter(`Recherche : ${question}`);
    return [`FICHES`, ...gensT.map((x, i) => `${enTete(x.d)}\n${lignes(x.d, i < 2 && x.d.p.length < 25 ? null : new Set(x.passages.slice(0, 6).map((y) => y[0])))}`),
      actes.length ? "ACTES" : VX.actes.length ? "" : "(Les actes transcrits ne sont pas ouverts : il faut le code famille. Les fiches suffisent pour répondre.)",
      ...actes.map((x) => { const g = new Set(x.passages.slice(0, 5).map((y) => y[0])); if (!g.size) [1, 2, 3].forEach((n) => g.add(n)); return `${enTete(x.d)}\n${lignes(x.d, g)}`; })].filter(Boolean).join("\n\n").slice(0, 11000);
  },
  lire_document({ document: id }) {
    if (!VX.docs) preparer();
    const d = VX.par[String(id || "").trim()];
    return d ? `${enTete(d)}\n${lignes(d)}`.slice(0, 11000) : "Ce document n'existe pas. Utiliser un identifiant rendu par « chercher ».";
  },
  famille({ personne, quoi, autre, generations }) {
    const choix = quiDone(personne);
    if (!choix.length) return `Personne ne s'appelle « ${personne} » dans l'arbre.`;
    if (choix.length > 1) return `Plusieurs personnes possibles, demander laquelle : ${choix.slice(0, 8).map((q) => `${nomLong(q)}${vie(q) ? ` (${vie(q)})` : ""}, personne:${q}`).join(" ; ")}`;
    const id = choix[0];
    if (quoi === "lien") {
      const l = quiDone(autre); if (!l.length) return `Personne ne s'appelle « ${autre} » dans l'arbre.`;
      if (l.length > 1) return `Plusieurs personnes possibles pour l'autre : ${l.slice(0, 8).map((q) => `${nomLong(q)} (${vie(q)}), personne:${q}`).join(" ; ")}`;
      const s = parente(id, l[0]).replace(/^Par rapport à .*? : /, "");
      return s ? `${nomDe(l[0])} est, pour ${nomDe(id)} : ${s} Documents : personne:${id}, personne:${l[0]}` : `Aucun lien connu entre ${nomDe(id)} et ${nomDe(l[0])}.`;
    }
    const max = Math.max(1, Math.min(6, +generations || 2)), t = quoi === "descendants" ? suite(id) : montee(id), par = {};
    for (const q in t) if (q !== id && t[q] <= max && publie(q)) (par[t[q]] = par[t[q]] || []).push(q);
    const rangs = Object.keys(par); if (!rangs.length) return `${quoi === "descendants" ? "Aucun descendant" : "Aucun parent"} connu pour ${nomDe(id)}. Document : personne:${id}`;
    return `${quoi === "descendants" ? "Descendants" : "Ancêtres"} de ${nomLong(id)} (personne:${id})\n` + rangs.map((n) => `Génération ${n} (${quoi === "descendants" ? ["enfants", "petits-enfants", "arrière-petits-enfants"][n - 1] || n + " générations plus bas" : ["parents", "grands-parents", "arrière-grands-parents"][n - 1] || n + " générations plus haut"}) : ${par[n].map((q) => `${nomLong(q)}${vie(q) ? ` (${vie(q)})` : ""} personne:${q}`).join(" ; ")}`).join("\n").slice(0, 9000);
  },
  montrer_source({ document: id, passages }) {
    if (!VX.docs) preparer();
    const d = VX.par[String(id || "").trim()]; if (!d) return "Ce document n'existe pas : rien n'est affiché. Utiliser un identifiant rendu par « chercher ».";
    const n = [...new Set((String(passages).match(/\d+/g) || []).map(Number))].filter((x) => x >= 1 && x <= d.p.length);
    if (!n.length) return `Rien n'est affiché : donner des numéros de passage entre 1 et ${d.p.length}.`;
    montrerDocument(d.id, n);
    return `Affiché à l'écran : ${d.titre}. Passages surlignés : ${n.map((x) => d.p[x - 1][1]).join(" / ")}`;
  },
};
// Une panne dans un outil ne doit pas laisser l'agent muet : il reçoit une phrase qui dit quoi faire
const outilsSurs = Object.fromEntries(Object.entries(outils).map(([k, f]) => [k, async (x) => { try { return f(x || {}); } catch (e) { console.error("Voix :", k, e); return "L'outil a échoué. Dire qu'on n'arrive pas à consulter ce document."; } }]));

/* ---------- Les actes chiffrés ---------- */
async function ouvrirActes() {
  const code = memoire("arbre.code"); if (!code || !complet || VX.cleActes === code) return;
  try {
    const rep = await fetch("actes/index.json", { cache: "no-cache" }); if (!rep.ok) return;
    const c = await rep.json(), base = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]);
    VX.cle = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: octets(c.sel), iterations: c.tours }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const clair = await crypto.subtle.decrypt({ name: "AES-GCM", iv: octets(c.iv) }, VX.cle, octets(c.donnees));
    VX.actes = JSON.parse(await new Response(new Blob([clair]).stream().pipeThrough(new DecompressionStream("gzip"))).text()).docs;
    VX.cleActes = code; VX.docs = null;
  } catch (e) { console.warn("Actes non ouverts :", e); }
}
async function imageActe(nom) {
  const b = await (await fetch("actes/" + nom)).arrayBuffer();
  return URL.createObjectURL(new Blob([await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, VX.cle, b.slice(12))], { type: "image/webp" }));
}

/* ---------- Le document à l'écran ---------- */
function montrerDocument(id, surligne = [], retour) {
  const d = VX.par[id], zone = $("vx-doc"), s = new Set(surligne); let rubrique = null;
  if (!retour) { VX.vus = VX.vus.filter((x) => x[0] !== id); VX.vus.push([id, surligne]); if (VX.vus.length > 8) VX.vus.shift(); }
  VX.images.forEach((u) => URL.revokeObjectURL(u)); VX.images = []; const tour = ++VX.tour, acte = id.startsWith("acte:");
  boiteVoix.classList.add("lit");
  zone.innerHTML = `<p class="vx-genre">${acte ? "Acte transcrit" : "Fiche et ses sources"}</p><h3 tabindex="-1">${sur(d.titre)}</h3>
    ${d.sous ? `<p class="vx-sous">${sur(d.sous)}</p>` : ""}
    ${d.ref.length || d.lien ? `<dl>${d.ref.map(([k, v]) => `<dt>${sur(k)}</dt><dd>${sur(v)}</dd>`).join("")}${/^https?:/.test(d.lien || "") ? `<dt>Archives</dt><dd><a href="${sur(d.lien)}" target="_blank" rel="noopener">Voir sur le site des archives ↗</a></dd>` : ""}</dl>` : ""}
    <div class="vx-texte">${d.p.map((x, i) => { const h = x[0] !== rubrique && x[0] ? `<h4>${sur(x[0])}</h4>` : ""; rubrique = x[0];
      return `${h}<p${s.has(i + 1) ? ' class="vx-ici"' : ""}>${s.has(i + 1) ? `<mark>${sur(x[1])}</mark>` : sur(x[1])}${x[2] ? ` <small>${/^https?:/.test(x[3] || "") ? `<a href="${sur(x[3])}" target="_blank" rel="noopener">${sur(x[2])}</a>` : sur(x[2])}</small>` : ""}</p>`; }).join("")}</div>
    <div class="vx-images">${d.web.map((w) => `<figure><a href="${sur(w.url.replace("/1400,/", "/full/"))}" target="_blank" rel="noopener"><img src="${sur(w.url)}" alt="${sur(w.titre)}" loading="lazy"></a><figcaption>${sur(w.titre)}</figcaption></figure>`).join("")}</div>
    ${acte && !(d.img || []).length ? `<p class="vx-note">L'image de cet acte n'est pas reproduite ici. La référence ci-dessus permet de la retrouver aux archives.</p>` : ""}
    ${d.qui.filter((q) => publie(q)).length ? `<div class="vx-gens">${d.qui.filter((q) => publie(q)).map((q) => `<button data-vx="fiche" data-id="${q}">${sur(nomDe(q))}</button>`).join("")}</div>` : ""}`;
  $("vx-vus").innerHTML = VX.vus.length < 2 ? "" : VX.vus.map(([k]) => `<button data-vx="doc" data-id="${k}" aria-current="${k === id}">${sur(VX.par[k] ? VX.par[k].titre : k)}</button>`).join("");
  // Le premier passage surligné, au milieu du document
  const m = zone.querySelector(".vx-ici"); zone.scrollTop = 0;
  if (m) zone.scrollTop = m.getBoundingClientRect().top - zone.getBoundingClientRect().top - zone.clientHeight * .3;
  // Les images de l'acte arrivent ensuite, une fois déchiffrées (sauf si l'on est déjà passé à un autre document)
  (async () => { for (const nom of d.img || []) { try { const u = await imageActe(nom); if (tour !== VX.tour) return URL.revokeObjectURL(u); VX.images.push(u);
    zone.querySelector(".vx-images").insertAdjacentHTML("beforeend", `<figure><a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="Image de l'acte"></a><figcaption>L'acte dans le registre. Touchez-le pour l'agrandir.</figcaption></figure>`); } catch (e) { console.warn("Image d'acte :", e); } } })();
}

/* ---------- La conversation ---------- */
function noter(texte) { $("vx-etat").textContent = texte; }
function dire(qui, texte) {
  const f = $("vx-fil"), b = document.createElement("p"); b.className = qui; b.textContent = texte.replace(/\[[^\]]{1,30}\]\s*/g, ""); if (!b.textContent) return;     // « [chaleureux] » est une consigne de ton pour la voix
  f.append(b); f.scrollTop = f.scrollHeight;
}
function etatVoix(e, texte) {
  VX.etat = e; boiteVoix.dataset.etat = e; $("vx-parler").textContent = { repos: "Parler à l'arbre", ouvre: "Connexion…", ligne: "Raccrocher" }[e];
  $("vx-parler").disabled = e === "ouvre"; $("vx-envoi").textContent = e === "ligne" ? "Envoyer" : "Chercher"; if (texte !== undefined) noter(texte);
}
async function parler() {
  if (VX.etat === "ouvre") return;
  if (VX.appel) { const a = VX.appel; VX.appel = null; etatVoix("repos", "Conversation terminée."); return void a.endSession(); }
  etatVoix("ouvre", "Autorisez le micro si le navigateur le demande."); const tour = VX.essai = (VX.essai || 0) + 1;
  try { (await navigator.mediaDevices.getUserMedia({ audio: true })).getTracks().forEach((t) => t.stop()); }
  catch (e) { return etatVoix("repos", "Le micro est bloqué. Autorisez-le dans le navigateur, ou écrivez votre question ci-dessous."); }
  try {
    const { Conversation } = await import("https://cdn.jsdelivr.net/npm/@elevenlabs/client@1.32.1/+esm");
    const appel = await Conversation.startSession({
      agentId: AGENT_ARBRE, clientTools: outilsSurs,
      onMessage: ({ message, source, role }) => { if (message) dire((source || role) === "user" ? "vous" : "arbre", message); },
      onModeChange: ({ mode }) => { if (VX.appel) noter(mode === "speaking" ? "L'arbre répond…" : "Je vous écoute."); },
      onDisconnect: (d) => { if (VX.essai !== tour) return; VX.appel = null; etatVoix("repos", d && d.reason === "error" ? "La ligne a été coupée. Réessayez dans un instant." : "Conversation terminée."); },
      onError: (e) => console.error("Voix :", e),
    });
    if (!boiteVoix.open || VX.essai !== tour) return void appel.endSession();        // fermé pendant la connexion
    VX.appel = appel; etatVoix("ligne", "Je vous écoute.");
    // L'agent sait qui l'on regardait : « et son père ? » a alors un sens dès la première question
    const q = VX.depuis; if (q && publie(q)) appel.sendContextualUpdate(`La page était ouverte sur ${nomLong(q)} (personne:${q}).`);
  } catch (e) { console.error("Voix :", e); etatVoix("repos", "L'arbre ne répond pas pour le moment. Vous pouvez chercher dans les documents en écrivant ci-dessous."); }
}
// Sans appel, la case cherche dans les documents : gratuit, sans micro ni intelligence artificielle
function ecrire(texte) {
  if (VX.appel) { dire("vous", texte); return VX.appel.sendUserMessage(texte); }
  const t = fouiller(texte).slice(0, 6), f = $("vx-fil"); dire("vous", texte);
  if (!t.length) return dire("arbre", "Rien dans l'arbre pour ces mots. Essayez un nom, un village ou un métier.");
  montrerDocument(t[0].d.id, t[0].passages.slice(0, 3).map((x) => x[0]));
  f.insertAdjacentHTML("beforeend", `<div class="vx-res">${t.map((x) => `<button data-vx="doc" data-id="${x.d.id}" data-p="${x.passages.slice(0, 3).map((y) => y[0])}"><b>${sur(x.d.titre)}</b>${sur(x.d.id.startsWith("acte:") ? "Acte" : x.d.sous || "Fiche")}</button>`).join("")}</div>`);
  const q = [...f.querySelectorAll(".vous")].pop(); f.scrollTop += q.getBoundingClientRect().top - f.getBoundingClientRect().top;      // la question en haut, le meilleur résultat juste dessous
}
async function ouvrirVoix(depuis) {
  VX.depuis = depuis || fichee || (foyer && foyer.id) || elu || null;
  if (!panneau.hidden) fermer();
  if (!$("vx-fil")) {
    boiteVoix.innerHTML = `<header><h2 id="vx-titre">Demander à l'arbre</h2><button data-vx="fermer" aria-label="Fermer">×</button></header>
      <section class="vx-lecture" aria-label="Le document"><nav id="vx-vus" class="defile" aria-label="Documents déjà montrés"></nav><article id="vx-doc" tabindex="0"><p class="vx-vide">Posez une question. Le document qui donne la réponse s'ouvrira ici, passage surligné.</p></article></section>
      <section class="vx-parole" aria-label="La conversation"><div id="vx-fil" aria-live="polite"></div>
        <div id="vx-idees">${["Que faisaient les Fouré ?", "Le mariage Malherbaud et Granger", "Qui était cordier ?"].map((t) => `<button data-vx="idee">${t}</button>`).join("")}</div>
        <p id="vx-etat" role="status"></p><button id="vx-parler" data-vx="parler"></button>
        <form id="vx-form"><input id="vx-texte" aria-label="Votre question par écrit" placeholder="Ou écrivez un nom, un lieu…" autocomplete="off" enterkeyhint="send"><button id="vx-envoi"></button></form>
        <p class="vx-note" id="vx-conf"></p></section>`;
    boiteVoix.addEventListener("click", (e) => { const b = e.target.closest("[data-vx]"); if (!b) return;
      ({ fermer: () => boiteVoix.close(), parler, idee: () => { $("vx-idees").hidden = true; ecrire(b.textContent); },
         doc: () => { const vu = VX.vus.find((x) => x[0] === b.dataset.id); montrerDocument(b.dataset.id, b.dataset.p ? b.dataset.p.split(",").map(Number) : vu ? vu[1] : [], !b.dataset.p); },
         fiche: () => { boiteVoix.close(); ouvrir(() => fiche(b.dataset.id)); } })[b.dataset.vx](); });
    $("vx-form").addEventListener("submit", (e) => { e.preventDefault(); const t = $("vx-texte").value.trim(); if (!t) return; $("vx-texte").value = ""; $("vx-idees").hidden = true; ecrire(t); });
    boiteVoix.addEventListener("close", () => { VX.essai = (VX.essai || 0) + 1; if (VX.appel) { VX.appel.endSession(); VX.appel = null; } etatVoix("repos", ""); });      // fermer la fenêtre, c'est raccrocher
    etatVoix("repos", "");
  }
  boiteVoix.showModal(); $("vx-parler").focus({ preventScroll: true });
  await ouvrirActes(); preparer();
  $("vx-conf").textContent = (VX.actes.length ? `${VX.actes.length} actes transcrits sont ouverts. ` : "Avec le code famille, l'arbre lit aussi les actes transcrits. ") + "Pendant l'appel, votre voix et les passages utiles passent par ElevenLabs ; la conversation écrite y est gardée 30 jours, pas le son.";
}
$("b-voix").onclick = () => ouvrirVoix();

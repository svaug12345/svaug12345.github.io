/* ============================================================
   export.js — EXPORTER LA VUE (v1.17.0, 26/12/2026 ; PDF : v1.58.0, 28/12/2026)
   • PDF   : le même dessin, en traits et en lettres (pdf.js) : net à tous les zooms.
   • Image : ce qu'on voit (arbre, roue, frise ou carte), redessiné en SVG avec les polices dedans, puis en PNG.
   • Code  : un fichier JSON qui se suffit à lui-même : personnes, liens, lieux avec leurs coordonnées, déplacements,
     contours de la carte, couleurs. Il est fait pour être redessiné ailleurs (une affiche, une autre appli).
     Le champ « aide » du fichier explique les autres.
   PERSONNES EN VIE : avec le code famille, leurs dates sont dans l'export comme à l'écran (demande de Seb, v1.58.0) ;
   sans le code, la page ne les connaît pas. La boîte rappelle de ne pas le publier.
   ============================================================ */
"use strict";
const enVie = (p) => !!(p.vivant || p.prive || p.sansDate);
const contexte = () => (CA ? { type: "carte", id: CA.id } : foyer && VUES[foyer.mode] ? { type: foyer.mode, id: foyer.id } : { type: "arbre", id: foyer ? foyer.id : null });
function titreExport(c) {
  const fam = famSet ? "Familles " + FAMILLES.filter((f) => mesFamilles.includes(f.id)).map((f) => f.nom).join(", ") : "Toutes les familles";
  const qui = c.id ? quiEst(c.id) : "";
  if (c.type === "carte") return (qui ? `${qui} et ses ancêtres : la carte` : `${fam} : la carte`) + (CA.mode === "temps" ? `, vers ${Math.floor(CA.an)}` : "");
  return qui ? { arbre: "L'arbre", roue: "La roue des ancêtres", eventail: "L'éventail des ancêtres", frise: "La frise des vies" }[c.type] + " de " + qui : fam;
}
// Qui part dans le code : « vue » = ce qui est à l'écran ; « ancetres » = la personne et tous ses ancêtres ; « tout » = les familles choisies
function quiExporter(c, portee) {
  const P = A.personnes;
  if (portee === "tout") return groupeCarte(null);
  if (portee === "ancetres") return groupeCarte(c.id);
  if (c.type === "carte") return CA.ids;
  if (c.type === "frise") return Object.keys(foyer.ou || {}).filter((q) => P[q]);
  if (c.type !== "arbre") return groupeCarte(c.id);
  return Object.keys(P).filter((q) => !P[q].cache && !P[q].fantome);
}

/* ---------- Le code (JSON) ---------- */
function enCode(c, portee, dates) {
  const P = A.personnes, ids = quiExporter(c, portee), dans = new Set(ids), lieux = {}, muet = (q) => !P[q] || (enVie(P[q]) && !dates);
  const rang = c.id && P[c.id] ? montee(c.id) : {};
  const quand = (d) => {
    if (!d || (!d[0] && !d[1])) return null;
    const l = lire(d), o = { texte: d[0] || null, annee: anneeDe(d), precision: !d[0] ? "inconnue" : !l || l.apres ? "borne" : l.flou === 0 ? "jour" : l.flou === 1 ? "mois ou année" : "environ" };
    if (l && l.flou === 0) { const [j, m, a] = d[0].split("/"); o.iso = `${a}-${m.padStart(2, "0")}-${j.padStart(2, "0")}`; }
    if (d[1]) { const s = situer(d[1]); o.lieuTexte = d[1]; o.lieu = s ? s.cle : null; if (s) lieux[s.cle] = lieux[s.cle] || { id: s.cle, nom: s.nom, departementOuPays: s.region, lat: s.lat, lon: s.lon, approche: s.approche, personnes: [] }; }
    return o;
  };
  const noter = (o, q) => { if (o && o.lieu && !lieux[o.lieu].personnes.includes(q)) lieux[o.lieu].personnes.push(q); return o; };
  const personnes = ids.map((q) => {
    const p = P[q], base = { id: q, nom: p.nom, prenom: p.prenom, branche: p.fil, rangee: p.r, enVie: !!p.vivant };
    if (q in rang) base.generationsAuDessus = rang[q];
    if (!p.cache && c.type === "arbre") base.position = { x: p.x, y: Y(p.r) };
    if (muet(q)) return base;
    return { ...base, ...(p.complet ? { prenomsComplets: p.complet } : {}), naissance: noter(quand(p.n), q), deces: noter(quand(p.d), q), ...(p.figure ? { figure: { surnom: p.figure[0], accroche: p.figure[1] } } : {}), ...(p.notes && p.notes.length ? { notes: p.notes } : {}), ...(p.doute ? { doute: p.doute } : {}) };
  });
  const unions = A.unions.map((u) => ({ u, parents: u.parents.filter((q) => dans.has(q)), enfants: u.enfants.filter((q) => dans.has(q)) })).filter((x) => x.parents.length + x.enfants.length > 1).map(({ u, parents, enfants }) => {
    const m = u.parents.some(muet) && u.parents.some((q) => P[q] && !P[q].fantome && muet(q)) ? null : quand(u.m); parents.forEach((q) => noter(m, q)); return { parents, mariage: m, enfants }; });
  const depl = deplacements(ids).filter((m) => !muet(m.qui) && [m.de, m.vers].every((e) => !e.avec || !muet(e.avec))).map((m) => {
    for (const e of [m.de, m.vers]) noter(quand([e.d[0], e.texte]), m.qui);
    return { personne: m.qui, branche: P[m.qui].fil, de: m.de.lieu.cle, vers: m.vers.lieu.cle, vuAuDepartEn: m.a, vuAArriveeEn: m.b, preuveDepart: m.de.type, preuveArrivee: m.vers.type, anneeEstimee: !!(m.de.env || m.vers.env) }; });
  const ans = personnes.flatMap((p) => [p.naissance, p.deces]).filter((d) => d && d.annee).map((d) => d.annee);
  const vue = { type: c.type, titre: titreExport(c), personne: c.id || null, portee, familles: famSet ? mesFamilles : FAMILLES.map((f) => f.id) };
  if (c.type === "arbre" && foyer) vue.mode = modeFoyer();
  if (c.type === "carte") { vue.mode = CA.mode; if (CA.mode === "temps") vue.annee = Math.floor(CA.an); vue.lieuChoisi = CA.choix; }
  return {
    format: "arbre-baiji", versionFormat: 1, versionSite: VERSION, exporteLe: new Date().toISOString().slice(0, 10),
    aide: {
      but: "Données d'un arbre de famille, de ses lieux et de ses déplacements, prêtes à être redessinées.",
      personnes: "rangee : la ligne sur l'arbre (plus petit = plus ancien). generationsAuDessus : 0 = la personne de la vue, 1 = ses parents. position : le coin haut de l'étiquette (x = son milieu), en pixels. branche : voir couleurs.",
      dates: "texte = la date telle qu'écrite (JJ/MM/AAAA, « vers 1780 », « avant 1700 »). precision : jour, mois ou année, environ, borne, inconnue.",
      lieux: "lieu renvoie à lieux[].id ; null = endroit pas identifié. approche = true : position approximative. lat / lon en degrés (WGS 84).",
      deplacements: "La même personne vue à deux endroits. L'année du départ réel est inconnue : elle est entre vuAuDepartEn et vuAArriveeEn.",
      personnesEnVie: dates ? "ATTENTION : contient des dates de personnes en vie. À ne pas publier." : "Pour une personne en vie, seul le nom est donné.",
      contours: "Croquis [longitude, latitude] dessinés à la main."
    },
    vue, periode: ans.length ? { de: Math.min(...ans), a: Math.max(...ans) } : null,
    couleurs: { toile: "#1d3a8a", papier: "#fbfcff", encre: "#1a2447", branches: { v: { nom: "Vaugoude", couleur: PALETTE.v }, m: { nom: "Malherbaud", couleur: PALETTE.m }, g: { nom: "Gaujal", couleur: PALETTE.g }, b: { nom: "Mermet", couleur: PALETTE.b }, l: { nom: "Guillemarre, Le Mière et autres familles alliées", couleur: PALETTE.l } } },
    personnes, unions, lieux: Object.values(lieux), deplacements: depl,
    geographie: { contours: CONTOURS, fleuves: FLEUVES.map(([nom, trace]) => ({ nom, trace })), source: "Position des communes : API Géo, geo.api.gouv.fr (Licence Ouverte)" }
  };
}

/* ---------- L'image (SVG puis PNG) ---------- */
const POLICES = [["Playwrite FR", 400, "playwrite-fr"], ["Alegreya Sans", 400, "alegreya-sans-400"], ["Alegreya Sans", 700, "alegreya-sans-700"], ["Alegreya Sans", 800, "alegreya-sans-800"]];
let policesSvg = null;
// Une image SVG ne peut rien aller chercher dehors : les polices voyagent dedans
async function polices() {
  if (policesSvg === null) policesSvg = (await Promise.all(POLICES.map(async ([nom, gras, f]) => {
    try { const b = await (await fetch(`polices/${f}.woff2`)).blob(), u = await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); });
      return `@font-face{font-family:"${nom}";font-weight:${gras};src:url(${u.replace(/^data:[^;]*/, "data:font/woff2")}) format("woff2")}`; } catch (e) { return ""; } }))).join("");
  return policesSvg;
}
// Recopie un dessin de la page en écrivant ses styles dedans (la feuille de style ne suit pas une image)
function figer(source) {
  const copie = source.cloneNode(true), a = source.querySelectorAll("*"), b = copie.querySelectorAll("*");
  const props = ["fill", "stroke", "stroke-width", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "opacity"], texte = ["font-family", "font-size", "font-weight", "font-style", "letter-spacing", "paint-order", "text-anchor"];
  a.forEach((e, i) => { const s = getComputedStyle(e), t = /^(text|tspan)$/.test(e.tagName);
    b[i].setAttribute("style", props.concat(t ? texte : []).map((k) => `${k}:${s.getPropertyValue(k)}`).join(";"));
    for (const k of ["class", "tabindex", "role", "aria-label", "data-id", "data-lieu"]) b[i].removeAttribute(k); });
  return [...copie.childNodes].map((n) => new XMLSerializer().serializeToString(n)).join("").replace(/ xmlns="[^"]*"/g, "");
}
const regle = document.createElement("canvas").getContext("2d");
const tenirDans = (texte, police, taille, large, graisse = "") => { regle.font = `${graisse} ${taille}px ${police}`; const l = regle.measureText(texte).width; return l > large ? Math.floor(taille * large / l * 10) / 10 : taille; };
const MAIN = '"Playwrite FR", cursive', SANS = '"Alegreya Sans", sans-serif';
function dessinArbre(dates) {
  const P = A.personnes, C = { v: "#966400", m: "#c22d21", g: "#1b7a50", b: "#6a3fc0", l: "#0d6c84" }, q = Object.keys(P).filter((k) => !P[k].cache);
  let o = figer(fils), noeuds = "";
  // Les mariages de personnes en vie : le nœud reste, son année non
  const muets = new Set(dates ? [] : A.unions.filter((u) => u.parents.some((k) => P[k] && !P[k].fantome && enVie(P[k]))).map((u) => { const v = u.parents.map((k) => P[k]).filter((p) => p && !p.cache), [a, b = a] = v; return a ? (a.x + b.x) / 2 + "|" + a.r : ""; }));
  for (const n of monde.querySelectorAll(".noeud")) { const x = parseFloat(n.style.left), y = parseFloat(n.style.top), t = muets.has(x + "|" + Math.floor((y - 40) / 238)) ? "" : n.textContent; noeuds += t ? `<rect x="${x - 26}" y="${y - 13}" width="52" height="26" rx="13" fill="#fff" stroke="#142a68" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family='${SANS}' font-weight="800" font-size="17" fill="#1a2447">${sur(t)}</text>` : `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#142a68" stroke-width="3"/>`; }
  for (const k of q) {
    const p = P[k], x = p.x - L / 2, y = Y(p.r), c = C[p.fil] || "#505c80", an = enVie(p) && !dates ? "" : annees(p), f = p.fantome, nom = p.nom.toUpperCase();
    o += `<g>${f ? "" : `<rect x="${x}" y="${y + 3}" width="${L}" height="${H}" rx="4" fill="#142a68"/><rect x="${x}" y="${y}" width="${L}" height="${H}" rx="4" fill="#fbfcff"${p.or ? ' stroke="#ffd45c" stroke-width="5"' : ""}/>`}<rect x="${x + 6}" y="${y + 6}" width="${L - 12}" height="${H - 12}" rx="2" fill="none" stroke="${f ? "#a9bdf0" : c}" stroke-width="2" stroke-dasharray="6 4"/>`
      + `<text x="${p.x}" y="${y + 28}" text-anchor="middle" font-family='${SANS}' font-weight="800" font-size="${tenirDans(nom, SANS, 13.5, L - 22, 800)}" fill="${f ? "#dce5ff" : c}">${sur(nom)}</text>`
      + `<text x="${p.x}" y="${y + 60}" text-anchor="middle" font-family='${MAIN}' font-size="${tenirDans(p.prenom, MAIN, 17, L - 24)}" fill="${f ? "#dce5ff" : "#1a2447"}">${sur(p.prenom)}</text>`
      + (an ? `<text x="${p.x}" y="${y + 97}" text-anchor="middle" font-family='${SANS}' font-weight="800" font-size="${tenirDans(an, SANS, 21, L - 20, 800)}" fill="#1a2447">${sur(an)}</text>` : "")
      + (p.figure ? `<circle cx="${x + L - 3}" cy="${y + 3}" r="14" fill="#ffd45c" stroke="#142a68" stroke-width="3"/><text x="${x + L - 3}" y="${y + 9}" text-anchor="middle" font-size="16" fill="#1a2447">★</text>` : "") + "</g>";
  }
  const xs = q.map((k) => P[k].x), ys = q.map((k) => Y(P[k].r));
  return { o: o + noeuds, x: Math.min(...xs) - L / 2 - 50, y: Math.min(...ys) - 50, w: Math.max(...xs) - Math.min(...xs) + L + 100, h: Math.max(...ys) - Math.min(...ys) + H + 100 };
}
async function enSvg(c, dates) {
  let d;
  if (c.type === "carte") { const s = $("carte-svg"); d = { o: figer(s), x: 0, y: 0, w: s.clientWidth, h: s.clientHeight }; }
  else if (c.type === "arbre") d = dessinArbre(dates);
  else if (foyer.mode !== "frise") {               // roue et éventail : redessinés plus larges que sur l'écran, le temps de les recopier
    const v = dessinerRoue(foyer.id, foyer.mode === "roue" ? 360 : 180, true), b = v.b, ecran = [...special.childNodes];
    const trait = special.style.getPropertyValue("--trait"); special.style.removeProperty("--trait");      // les traits ont pu être affinés par le zoom
    try { special.innerHTML = v.svg; d = { o: figer(special), x: b.x0 - 30, y: b.y0 - 30, w: b.x1 - b.x0 + 60, h: b.y1 - b.y0 + 60 }; } finally { special.replaceChildren(...ecran); special.style.setProperty("--trait", trait || 1); }
  }
  else { const b = foyer.b; d = { o: figer(special), x: b.x0 - 30, y: b.y0 - 30, w: b.x1 - b.x0 + 60, h: b.y1 - b.y0 + 60 }; }
  const e = Math.max(1, Math.min(5, d.w / 1000)), haut = 62 * e, bas = 34 * e, titre = titreExport(c);          // le titre grandit avec la feuille, pour rester lisible
  let leg = "";
  if (c.type === "carte") { const l = [...atlas.querySelectorAll(".legende-fils li")].map((n) => [n.textContent, getComputedStyle(n.firstChild).backgroundColor]); leg = `<rect x="8" y="8" width="${Math.max(...l.map(([t]) => t.length), 1) * 7.2 + 50}" height="${l.length * 22 + 10}" rx="6" fill="#142a68" opacity=".88"/>` + l.map(([t, k], i) => `<rect x="18" y="${22 + i * 22}" width="18" height="4" rx="2" fill="${k}"/><text x="44" y="${28 + i * 22}" font-family='${SANS}' font-size="14" fill="#fff">${sur(t)}</text>`).join(""); }
  const w = Math.round(d.w), h = Math.round(d.h + haut + bas), x = Math.round(d.x), y = Math.round(d.y - haut);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><title>${sur(titre)}</title><style>${await polices()}</style><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1d3a8a"/>`
    + `<svg x="${d.x}" y="${d.y}" width="${d.w}" height="${d.h}" viewBox="${d.x} ${d.y} ${d.w} ${d.h}">${d.o}${leg}</svg>`
    + `<text x="${x + 24 * e}" y="${y + 41 * e}" font-family='${MAIN}' font-size="${tenirDans(titre, MAIN, 22 * e, w - 48 * e)}" fill="#fff">${sur(titre)}</text><text x="${x + 24 * e}" y="${y + h - 13 * e}" font-family='${SANS}' font-size="${13 * e}" fill="#c9d6f7">L'arbre de famille · ${new Date().toLocaleDateString("fr-FR")}</text></svg>`;
  return { svg, w, h };
}
/* Un très grand PNG, sans grande toile : un téléphone refuse une toile de plus de 16 millions de points. On dessine donc
   le SVG par bandes de 256 lignes, qu'on écrit l'une après l'autre dans le fichier (format PNG : RVB, filtre « haut »). */
const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
function morceau(nom, donnees) {
  const o = new Uint8Array(donnees.length + 12), v = new DataView(o.buffer); v.setUint32(0, donnees.length);
  for (let i = 0; i < 4; i++) o[4 + i] = nom.charCodeAt(i);
  o.set(donnees, 8); let c = 0xffffffff; for (let i = 4; i < o.length - 4; i++) c = CRC[(c ^ o[i]) & 255] ^ (c >>> 8);
  v.setUint32(o.length - 4, (c ^ 0xffffffff) >>> 0); return o;
}
async function ecrirePng(img, w, h, e, avance) {
  const W = Math.round(w * e), H = Math.round(h * e), B = 256, t = document.createElement("canvas"); t.width = W; t.height = B;
  const g = t.getContext("2d", { willReadFrequently: true }); if (!g) throw new Error("mémoire");
  const zip = new CompressionStream("deflate"), sortie = zip.writable.getWriter(), fichier = [];
  const lire = (async () => { const l = zip.readable.getReader(); for (;;) { const { done, value } = await l.read(); if (done) return; fichier.push(morceau("IDAT", value)); } })();
  lire.catch(() => {});
  let haut = new Uint8Array(W * 3);
  for (let y = 0; y < H; y += B) {
    const n = Math.min(B, H - y); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, B);
    g.setTransform(W / w, 0, 0, H / h, 0, -y); g.drawImage(img, 0, 0, w, h);
    const p = g.getImageData(0, 0, W, n).data, o = new Uint8Array(n * (W * 3 + 1));
    let i = 0, j = 0;
    for (let l = 0; l < n; l++) { o[j++] = 2; for (let k = 0; k < W * 3; k += 3, i += 4) for (let q = 0; q < 3; q++) { const v = p[i + q]; o[j++] = v - haut[k + q]; haut[k + q] = v; } }
    if (!y && !p[3]) throw new Error("toile vide");
    await sortie.write(o); avance((y + n) / H); await new Promise((ok) => setTimeout(ok));        // la page reste vivante
  }
  await sortie.close(); await lire;
  const tete = new Uint8Array(13), v = new DataView(tete.buffer); v.setUint32(0, W); v.setUint32(4, H); tete.set([8, 2, 0, 0, 0], 8);
  return { blob: new Blob([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), morceau("IHDR", tete), ...fichier, morceau("IEND", new Uint8Array(0))], { type: "image/png" }), w: W, h: H };
}
async function enPng({ svg, w, h }, avance = () => {}) {
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const img = new Image(); await new Promise((ok, non) => { img.onload = ok; img.onerror = () => non(new Error("dessin illisible")); img.src = url; });
    await new Promise((ok) => setTimeout(ok, 150));                              // Safari : les polices du dessin arrivent un instant après lui
    const taille = (mp, cote) => Math.min(Math.max(3, 6000 / Math.max(w, h)), cote / w, cote / h, Math.sqrt(mp / (w * h)));
    if (window.CompressionStream) for (const mp of [120e6, 60e6]) try { return await ecrirePng(img, w, h, taille(mp, 30000), avance); } catch (x) { /* plus petit, puis l'ancienne façon */ }
    // Vieux navigateurs : une seule toile, la plus grande possible ; si l'appareil refuse, on réduit et on recommence
    for (let mp = 40e6; mp > 2e6; mp /= 2.4) {
      const e = taille(mp, 12000), t = document.createElement("canvas"); t.width = Math.round(w * e); t.height = Math.round(h * e);
      const g = t.getContext("2d"); if (!g) continue; g.drawImage(img, 0, 0, t.width, t.height);
      const b = await new Promise((ok) => t.toBlob(ok, "image/png")); if (b && b.size > 5000) return { blob: b, w: t.width, h: t.height };
    }
    throw new Error("image trop grande pour cet appareil");
  } finally { URL.revokeObjectURL(url); }
}
function telecharger(blob, nom) { const a = document.createElement("a"), u = URL.createObjectURL(blob); a.href = u; a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }

/* ---------- La boîte « Exporter » ---------- */
function ouvrirExport() {
  const c = contexte(), d = $("dlg-export"), prive = complet;
  const nomFichier = simple(titreExport(c)).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  const portees = [["vue", "Ce qui est affiché"], ...(c.id && c.type !== "carte" ? [["ancetres", `${quiEst(c.id)} et tous ses ancêtres`]] : []), ["tout", famSet ? "Toutes les familles choisies" : "Tout l'arbre"]];
  d.innerHTML = `<h2 id="de-titre">Exporter</h2><p>${sur(titreExport(c))}</p>
    <div class="boutons"><button class="bouton plein" data-e="pdf">PDF</button><button class="bouton" data-e="png">Image</button></div>
    <p class="src">Le PDF reste net quand on zoome et à l'impression. L'image s'ouvre partout, mais un téléphone peut la réduire.</p>
    ${prive ? `<p class="src">Contient les dates de personnes en vie : à garder dans la famille.</p>` : ""}
    <p class="etat" role="status"></p>
    <details><summary>Autres formats</summary><div class="boutons"><button class="bouton" data-e="svg">Image SVG</button></div>
      <fieldset><legend>En code (JSON)</legend><p class="src">Personnes, liens, lieux avec leurs coordonnées et déplacements.</p>
      ${portees.map(([v, t], i) => `<label class="choix"><input type="radio" name="portee" value="${v}"${i ? "" : " checked"}><span>${sur(t)} <small>${quiExporter(c, v).length} personnes</small></span></label>`).join("")}
      <div class="boutons"><button class="bouton" data-e="json">Fichier JSON</button><button class="bouton" data-e="copier">Copier le code</button></div></fieldset></details>
    <div class="boutons"><button class="bouton" data-e="fermer">Fermer</button></div>`;
  const dit = (t) => { d.querySelector(".etat").textContent = t; };
  d.onclick = async (e) => {
    const b = e.target.closest("button[data-e]"); if (!b) return;
    const quoi = b.dataset.e; if (quoi === "fermer") { d.close(); return; }
    const dates = prive, portee = d.querySelector('[name="portee"]:checked').value;
    b.disabled = true; dit("Préparation…");
    try {
      if (quoi === "json" || quoi === "copier") {
        const o = enCode(c, portee, dates), t = JSON.stringify(o, null, 1), bilan = `${o.personnes.length} personnes, ${o.lieux.length} lieux, ${o.deplacements.length} déplacements`;
        if (quoi === "copier") { await navigator.clipboard.writeText(t); dit(`Code copié : ${bilan}.`); }
        else { telecharger(new Blob([t], { type: "application/json" }), nomFichier + ".json"); dit(`Fichier enregistré : ${bilan}.`); }
      } else {
        const s = await enSvg(c, dates);
        if (quoi === "svg") { telecharger(new Blob([s.svg], { type: "image/svg+xml" }), nomFichier + ".svg"); dit("Image SVG enregistrée."); }
        else if (quoi === "pdf") { const b = await enPdf({ ...s, titre: titreExport(c) }); telecharger(b, nomFichier + ".pdf"); dit("PDF enregistré dans vos téléchargements."); }
        else { const p = await enPng(s, (n) => dit(`Préparation… ${Math.round(n * 100)} %`)); telecharger(p.blob, nomFichier + ".png"); dit(`Image enregistrée : ${p.w} × ${p.h} pixels, ${Math.max(1, Math.round(p.blob.size / 1e6))} Mo. Pour l'envoyer sans perte, joignez-la comme document : les messageries réduisent les photos.`); }
      }
    } catch (x) { dit(quoi === "copier" ? "Copie refusée par le navigateur : prenez plutôt le fichier." : `L'export n'a pas marché (${x.message}).`); }
    finally { b.disabled = false; }
  };
  d.showModal();
}

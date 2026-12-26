/* ============================================================
   carte.js — LA CARTE plein écran de l'arbre (v1.18.0, 26/12/2026)
   Chargé après index.html : il se sert de A (l'arbre), R (les récits), foyer, elu, famSet, montee(), lire(), sur()…

   • Les points viennent des fiches elles-mêmes : naissance, mariage, naissance des enfants, décès.
     lieux.js dit où se trouve chaque lieu ; un lieu inconnu est compté, jamais deviné.
   • Qui est sur la carte ? Quelqu'un de choisi : lui et ses ancêtres, personne d'autre. Sinon : les familles choisies.
   • Un déplacement = la même personne vue à deux endroits. On ne sait pas QUAND elle est partie, seulement
     qu'elle est arrivée à la date du second papier : le trajet est donc dessiné juste avant cette date.
   • « Dans le temps » : une année, ceux qui vivent alors, et le fil de leurs déplacements, qui pâlit avec les années.
   • Le dessin est refait à chaque mouvement (dessinerCarte), en pixels d'écran : textes et points gardent leur taille.
   ============================================================ */
"use strict";
// Contours [longitude, latitude] posés à la main : c'est un croquis pour se repérer, pas un fond de carte
const CONTOURS = {
  france: [[2.54,51.09],[1.85,50.97],[1.58,50.87],[1.57,50.5],[1.54,50.2],[1.36,50.07],[1.08,49.935],[.97,49.92],[.7,49.875],[.36,49.77],[.19,49.71],[.07,49.52],[.12,49.48],[.42,49.47],[.2,49.41],[-.25,49.29],[-.9,49.39],[-1.15,49.36],[-1.3,49.58],[-1.27,49.69],[-1.94,49.72],[-1.84,49.5],[-1.7,49.3],[-1.6,49.1],[-1.57,48.75],[-1.5,48.63],[-2,48.66],[-2.3,48.68],[-2.75,48.53],
    [-3.05,48.8],[-3.6,48.8],[-4,48.72],[-4.77,48.4],[-4.6,48.28],[-4.3,48.12],[-4.73,48.04],[-4.37,47.8],[-3.35,47.72],[-2.5,47.45],[-2.45,47.26],[-2.05,47.28],[-2.1,47.1],[-1.8,46.5],[-1.15,46.15],[-1.03,45.62],[-1.25,44.65],[-1.5,43.5],[-1.78,43.37],
    [-1.4,43.05],[-.75,42.95],[0,42.7],[.7,42.85],[1.45,42.6],[1.75,42.5],[2.5,42.35],[3.17,42.43],[3.04,42.7],[3.1,43.1],[3.7,43.4],[4.5,43.4],[5.35,43.3],[5.93,43.1],[6.65,43.27],[7.02,43.53],[7.27,43.69],[7.53,43.78],
    [7.65,44.15],[6.95,44.3],[6.9,44.65],[7,45],[6.65,45.1],[7.1,45.45],[6.8,45.85],[7.04,45.92],[6.8,46.4],[6.15,46.15],[5.97,46.2],[6.1,46.55],[6.45,46.75],[6.85,47.15],[7,47.5],[7.58,47.58],[7.55,48.1],
    [7.8,48.6],[8.2,48.97],[7.4,49.15],[6.75,49.15],[6.35,49.47],[5.8,49.55],[5.45,49.5],[4.85,49.8],[4.85,50.15],[4.2,49.97],[4.15,50.3],[3.6,50.5],[3.15,50.78],[2.6,50.85]],
  corse: [[9.35,43],[9.45,42.6],[9.55,42.1],[9.25,41.4],[8.8,41.55],[8.6,41.9],[8.57,42.25],[8.75,42.57],[9.2,42.72]],
  angleterre: [[-5.7,50.07],[-5.05,50.0],[-4.2,50.33],[-3.65,50.23],[-3.45,50.62],[-2.95,50.71],[-2.45,50.53],[-1.95,50.6],[-1.3,50.77],[-.75,50.73],[.25,50.74],[.95,50.92],[1.4,51.15],[1.4,51.37],[.7,51.46],[.95,51.75],[1.6,52.1],[1.75,52.6],[1.3,52.93],[.5,52.95],[.2,52.85],[.35,53.2],[-.1,53.6],[-.2,54.1],[-.6,54.5],[-1.2,54.65],[-1.5,55.2],[-2.03,55.8],
    [-3.1,54.95],[-3.6,54.5],[-2.85,54.1],[-3.05,53.4],[-4.2,53.3],[-4.6,52.85],[-4.1,52.4],[-5.2,51.85],[-4.2,51.6],[-3,51.4],[-3.2,51.2],[-4.2,51.2],[-4.6,50.75]]
};
const FLEUVES = [
  ["la Seine", [[4.7,47.5],[4.1,48.3],[3.4,48.5],[2.65,48.5],[2.4,48.8],[2.35,48.86],[2.2,48.84],[2.1,48.97],[1.6,49.05],[1.3,49.2],[1.09,49.42],[.8,49.4],[.5,49.48],[.12,49.45]]],
  ["la Loire", [[4.2,44.85],[4.2,45.4],[4.05,46],[3.95,46.5],[3.15,47],[2.9,47.5],[1.9,47.89],[.7,47.4],[-.55,47.42],[-1.55,47.2],[-2.15,47.27]]],
  ["le Rhône", [[6.15,46.2],[5.7,45.7],[4.84,45.75],[4.83,45],[4.75,44.2],[4.65,43.7],[4.8,43.35]]],
  ["la Garonne", [[.7,42.9],[1.44,43.6],[.6,44.2],[-.57,44.84],[-1,45.5]]]
];
const REGIONS = [["NORMANDIE", .3, 49.12], ["PICARDIE", 2.75, 49.98], ["CREUSE", 2.25, 45.93], ["DAUPHINÉ", 5.75, 45.0], ["BRETAGNE", -3, 48.15], ["ANGLETERRE", -1.6, 52.2], ["ALBIGEOIS", 2.55, 43.8]];
// Les pays lointains sont posés en mer, au bord de la carte, avec leur nom : [longitude, latitude] pour le DESSIN seulement
const AU_LOIN = { "États-Unis": [-7.6, 47.4], "République dominicaine": [-7.6, 46.3], "Colombie": [-7.6, 45.2], "Côte d'Ivoire": [-4.2, 42.2], "Inde": [10.2, 44.6] };
const PALETTE = { v: "#f6bd3a", m: "#ea4a3d", g: "#4fc08d", b: "#c4a3ff", l: "#6fd6ea", x: "#ffffff" };

/* ---------- Des fiches aux lieux et aux déplacements (sert aussi à export.js) ---------- */
// Un lieu tel qu'il est écrit dans une fiche → sa commune et ses coordonnées, ou null s'il n'est pas dans lieux.js
function situer(texte) {
  const l = texte && window.LIEUX && Object.prototype.hasOwnProperty.call(LIEUX, texte) ? LIEUX[texte] : null;
  return l ? { cle: l[0] + "|" + l[1], nom: l[0], region: l[1], lat: l[2], lon: l[3], approche: !!l[4], loin: AU_LOIN[l[1]] || null } : null;
}
const anneeDe = (d) => { const l = lire(d); if (l && l.a) return l.a; const m = d && d[0] && String(d[0]).match(/(\d{4})(?!.*\d{4})/); return m ? +m[1] : null; };   // « avant 1700 » compte ici pour 1700
// Les étapes connues de la vie de quelqu'un, dans l'ordre : [{type, an, texte, lieu, avec}]. Sans date, l'année est estimée (env).
function etapes(id) {
  const P = A.personnes, p = P[id], liste = [], prenom = (q) => (P[q] ? P[q].prenom : "");
  const ajoute = (type, d, avec, rang) => { if (d && d[1]) liste.push({ type, d, an: anneeDe(d), n: (lire(d) || {}).n || 0, texte: d[1], lieu: situer(d[1]), avec, rang }); };
  for (const u of A.unions) if (u.parents.includes(id)) {
    ajoute("mariage", u.m, u.parents.filter((q) => q !== id)[0], 1);
    for (const e of u.enfants) if (P[e]) ajoute("enfant", P[e].n, e, 1);
  }
  const dates = liste.map((e) => e.an).filter(Boolean), a0 = anneeDe(p.n), a1 = anneeDe(p.d);
  const nai = p.n && p.n[1] ? { type: "naissance", d: p.n, an: a0 || (dates.length ? Math.min(...dates) - 27 : a1 && a1 - 55), env: !a0, texte: p.n[1], lieu: situer(p.n[1]) } : null;
  const milieu = liste.filter((e) => e.an).sort((x, y) => (x.n || x.an * 10000) - (y.n || y.an * 10000));
  const dec = p.d && p.d[1] ? { type: "deces", d: p.d, an: a1 || (dates.length ? Math.max(...dates) + 10 : a0 && a0 + 55), env: !a1, texte: p.d[1], lieu: situer(p.d[1]) } : null;
  return [nai, ...milieu, dec].filter((e) => e && e.an).map((e) => ({ ...e, qui: id, avecNom: e.avec ? prenom(e.avec) : "" }));
}
// Les déplacements d'un groupe : la même personne, deux lieux différents de suite
function deplacements(ids) {
  const l = [];
  for (const id of ids) {
    const e = etapes(id).filter((x) => x.lieu);
    for (let i = 1; i < e.length; i++) if (e[i].lieu.cle !== e[i - 1].lieu.cle) l.push({ qui: id, de: e[i - 1], vers: e[i], a: e[i - 1].an, b: Math.max(e[i].an, e[i - 1].an) });
  }
  return l.sort((x, y) => x.b - y.b);
}
// Lui et ses ancêtres (dans les familles choisies) ; sans personne : tous ceux des familles choisies
function groupeCarte(id) {
  const P = A.personnes, trie = famSet && (!id || famSet.has(id));
  return (id ? Object.keys(montee(id)) : Object.keys(P)).filter((q) => P[q] && !P[q].fantome && (!trie || famSet.has(q)));
}

/* ---------- L'état de la carte ---------- */
const atlas = $("atlas");
let CA = null;                              // null = carte fermée
const enX = (lon) => lon * 68.2, enY = (lat) => -lat * 100;           // un degré de latitude = 100 unités ; la longitude est resserrée (47° nord)
const s1 = (n) => (n > 1 ? "s" : "");
const quiEst = (id) => { const p = A.personnes[id]; return `${p.prenom} ${p.nom}`; };

const placeDe = (l) => ({ x: enX((l.loin || [l.lon])[0]), y: enY(l.loin ? l.loin[1] : l.lat) });
function chargerCarte(id) {
  const P = A.personnes, ids = groupeCarte(id), lieux = {};
  let sans = 0;
  for (const q of ids) for (const e of etapes(q)) {
    if (!e.lieu) { sans++; continue; }
    if (e.type === "enfant" && ids.includes(e.avec)) continue;        // déjà compté comme naissance de l'enfant
    const l = lieux[e.lieu.cle] = lieux[e.lieu.cle] || { ...e.lieu, ...placeDe(e.lieu), evs: [], ids: new Set() };
    l.evs.push(e); l.ids.add(q);
  }
  const vies = ids.map((q) => { const e = etapes(q), p = P[q], fin = anneeDe(p.d);
    return { q, e: e.filter((x) => x.lieu), fin: fin || (e.length ? e[e.length - 1].an + 10 : 0) }; }).filter((v) => v.e.length);
  const moves = deplacements(ids), ans = vies.flatMap((v) => v.e.map((e) => e.an));
  Object.assign(CA, { id, ids, lieux: Object.values(lieux).sort((a, b) => b.ids.size - a.ids.size), vies, moves, sans, choix: null, grappes: null,
    a0: ans.length ? Math.min(...ans) : 1700, a1: ans.length ? Math.max(...ans) : 1950 });
  CA.an = CA.a0; CA.vu = null; CA.voy = null;
}

function ouvrirCarte(id) {
  const P = A.personnes;
  if (!id) id = (foyer && foyer.id) || elu || null;
  if (id && !P[id]) id = null;
  const retour = document.activeElement;
  CA = { k: 1, cx: 0, cy: 0, mode: "lieux", lecture: 0, vitesse: 1, retour };
  chargerCarte(id);
  atlas.innerHTML = `<header><h2 id="atlas-titre"></h2><button data-c="qui" class="pousse" aria-label="Choisir une personne">Chercher</button><button data-c="tous">Toute la carte</button><button data-c="export">Exporter</button><button data-c="fermer" aria-label="Fermer la carte">✕</button></header>
    <div class="cadre"><svg id="carte-svg" role="group" aria-label="Carte des lieux de la famille"></svg><ul class="legende-fils"></ul>
      <div class="zooms"><button data-c="plus" aria-label="Rapprocher">+</button><button data-c="moins" aria-label="Éloigner">−</button><button data-c="grand" aria-pressed="false" aria-label="Voir la carte en grand" title="En grand">⛶</button><button data-c="cadrer" aria-label="Voir toute la carte" title="Tout voir">Tout</button></div></div>
    <aside id="atlas-infos" tabindex="-1"></aside>
    <footer><div class="bascule" role="group" aria-label="Ce que montre la carte"><button data-c="lieux">Les lieux</button><button data-c="temps">Dans le temps</button><button data-c="voyage">Voyage</button></div><div class="temps" hidden></div></footer>`;
  atlas.hidden = false;
  for (const e of document.body.children) if (e !== atlas && e.tagName !== "DIALOG" && e.tagName !== "SCRIPT" && !e.inert) { e.inert = true; e.dataset.carte = 1; }
  garder();                                  // le bouton retour du téléphone fermera la carte
  brancherSvg(); posercarte();
  atlas.querySelector('[data-c="fermer"]').focus({ preventScroll: true });
}
// Après un changement de personne ou de familles : titres, légende, cadrage, dessin
function posercarte() {
  const P = A.personnes, fils = {};
  $("atlas-titre").textContent = CA.id ? `${quiEst(CA.id)} et ses ancêtres` : famSet ? FAMILLES.filter((f) => mesFamilles.includes(f.id)).map((f) => f.nom).join(", ") : "Toutes les familles";
  atlas.querySelector('[data-c="tous"]').hidden = !CA.id;
  for (const m of CA.lieux) for (const q of m.ids) fils[P[q].fil] = 1;
  const allies = FAMILLES.filter((f) => f.fil === "l" && CA.ids.some((q) => f.noms.includes(P[q].nom))).map((f) => f.nom).join(", ") || "Familles alliées";
  const nomFil = { v: "Vaugoude", m: "Malherbaud", g: "Gaujal", b: "Mermet", l: allies };
  atlas.querySelector(".legende-fils").innerHTML = Object.keys(nomFil).filter((f) => fils[f]).map((f) => `<li><i style="--c:var(--${f})"></i>${sur(nomFil[f])}</li>`).join("");
  cadrerCarte(); reglerMode(CA.mode);
}
function fermerCarte(parLeTelephone) {
  if (!CA) return;
  const r = CA.retour; cancelAnimationFrame(CA.lecture); CA = null;
  if (atlas.classList.contains("plein")) { atlas.classList.remove("plein", "panneau"); pleinEcran(false); }
  atlas.classList.remove("voyage"); atlas.hidden = true; atlas.innerHTML = "";
  for (const e of document.querySelectorAll("[data-carte]")) { e.inert = false; delete e.dataset.carte; }
  if (r && r.isConnected) r.focus({ preventScroll: true });
  if (sentinelle && parLeTelephone !== true && panneau.hidden && !gardeArbre()) { onRetire = true; history.back(); }
}

/* ---------- La caméra ---------- */
const tailleCarte = () => { const s = $("carte-svg"); return [s.clientWidth || 600, s.clientHeight || 400]; };
function cadrerCarte() {
  const [w, h] = tailleCarte();
  if (CA.mode === "voyage" && CA.voy && placees().length) { viserVoyage(true, 1); CA.kmin = CA.k * .6; return; }
  let g = CA.lieux; if (!g.length) g = [{ x: enX(-4.5), y: enY(51) }, { x: enX(8), y: enY(42.5) }];
  const x = g.map((l) => l.x), y = g.map((l) => l.y), x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y), y1 = Math.max(...y);
  const m = Math.min(90, w * .16);
  CA.k = Math.max(.15, Math.min(8, (w - 2 * m) / Math.max(1, x1 - x0), (h - 2 * m * .8) / Math.max(1, y1 - y0)));
  CA.cx = (x0 + x1) / 2; CA.cy = (y0 + y1) / 2; CA.kmin = CA.k * .6;
}
function zoomerCarte(f, px, py) {
  const [w, h] = tailleCarte(), k = Math.max(Math.min(CA.kmin, .5), Math.min(60, CA.k * f)); if (px === undefined) { px = w / 2; py = h / 2; }
  const x = CA.cx + (px - w / 2) / CA.k, y = CA.cy + (py - h / 2) / CA.k;
  CA.cx = x - (px - w / 2) / k; CA.cy = y - (py - h / 2) / k; CA.k = k; redessiner();
}
let aRefaire = 0;
const redessiner = () => { if (!aRefaire) aRefaire = requestAnimationFrame(() => { aRefaire = 0; if (CA) dessinerCarte(); }); };
function brancherSvg() {
  const s = $("carte-svg"), doigts = new Map(); let bouge = 0;
  s.addEventListener("wheel", (e) => { e.preventDefault(); if (CA.mode === "voyage") pauser(); const r = s.getBoundingClientRect(); zoomerCarte(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0016)), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  s.addEventListener("pointerdown", (e) => { if (CA.mode === "voyage") pauser(); s.setPointerCapture(e.pointerId); if (!doigts.size) bouge = 0; doigts.set(e.pointerId, [e.clientX, e.clientY]); });
  s.addEventListener("pointermove", (e) => {
    const av = doigts.get(e.pointerId); if (!av || !CA) return;
    const autre = [...doigts].find(([k]) => k !== e.pointerId), ici = [e.clientX, e.clientY], dx = ici[0] - av[0], dy = ici[1] - av[1];
    bouge += Math.abs(dx) + Math.abs(dy); doigts.set(e.pointerId, ici);
    if (autre) { const o = autre[1], r = s.getBoundingClientRect(), d = (p) => Math.hypot(p[0] - o[0], p[1] - o[1]) || 1;
      CA.cx -= dx / 2 / CA.k; CA.cy -= dy / 2 / CA.k; zoomerCarte(d(ici) / d(av), (ici[0] + o[0]) / 2 - r.left, (ici[1] + o[1]) / 2 - r.top); }
    else { CA.cx -= dx / CA.k; CA.cy -= dy / CA.k; redessiner(); }
  });
  // Le dessin est refait sans cesse : on regarde ce qu'il y a sous le doigt quand il se lève, plutôt que d'attendre un « clic »
  const fin = (e) => { if (!doigts.delete(e.pointerId) || e.type === "pointercancel" || bouge > 8 || doigts.size) return;
    const c = document.elementFromPoint(e.clientX, e.clientY), g = c && c.closest("[data-lieu]"); choisirLieu(g ? g.dataset.lieu : null); };
  s.addEventListener("pointerup", fin); s.addEventListener("pointercancel", fin);
  s.addEventListener("keydown", (e) => { const g = e.target.closest("[data-lieu]"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); choisirLieu(g.dataset.lieu); } });
}
addEventListener("resize", () => { if (CA) redessiner(); });

/* ---------- Le dessin ---------- */
// Les lieux trop proches à cette échelle ne font qu'un point, au nom du plus fréquenté
function grappes() {
  if (CA.grappes && CA.grappes.k === CA.k) return CA.grappes;
  const l = []; l.k = CA.k; l.de = {};
  for (const m of CA.lieux) {
    let g = l.find((c) => Math.hypot(c.x - m.x, c.y - m.y) * CA.k < 24);
    if (!g) l.push(g = { cle: m.cle, nom: m.loin ? m.region : m.nom, x: m.x, y: m.y, lieux: [], ids: new Set() });
    g.lieux.push(m); for (const q of m.ids) g.ids.add(q); l.de[m.cle] = g;
  }
  return (CA.grappes = l);
}
const filDe = (ids) => { const n = {}; for (const q of ids) { const f = A.personnes[q].fil; n[f] = (n[f] || 0) + 1; } return Object.keys(n).sort((a, b) => n[b] - n[a])[0] || "x"; };
function dessinerCarte() {
  atlas.classList.toggle("panneau", (!!CA.choix || (CA.mode === "voyage" && !CA.voy)) && atlas.classList.contains("plein"));
  const s = $("carte-svg"), [w, h] = tailleCarte(), voyage = CA.mode === "voyage", G = voyage ? [] : grappes(), temps = CA.mode === "temps", an = CA.an;
  const px = (x) => (x - CA.cx) * CA.k + w / 2, py = (y) => (y - CA.cy) * CA.k + h / 2, r1 = (v) => Math.round(v * 10) / 10;
  const trace = (l) => l.map(([lon, lat], i) => `${i ? "L" : "M"}${r1(px(enX(lon)))} ${r1(py(enY(lat)))}`).join("");
  let o = `<path class="terre voisine" d="${trace(CONTOURS.angleterre)}Z"/><path class="terre" d="${trace(CONTOURS.france)}Z"/><path class="terre" d="${trace(CONTOURS.corse)}Z"/>`;
  for (const [, l] of FLEUVES) o += `<path class="fleuve" d="${trace(l)}"/>`;
  const pris = [], libre = (b) => b[0] > 2 && b[2] < w - 2 && b[1] > 2 && b[3] < h - 2 && !pris.some((c) => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]);
  // Un trajet : une courbe qui « pend » un peu. Rend le point à la fraction t, et le tracé jusque-là.
  const courbe = (a, b) => { const x1 = px(a.x), y1 = py(a.y), x2 = px(b.x), y2 = py(b.y), mx = (x1 + x2) / 2 + (y2 - y1) * .16, my = (y1 + y2) / 2 - (x2 - x1) * .16;
    return { long: Math.hypot(x2 - x1, y2 - y1), en: (t) => [(1 - t) ** 2 * x1 + 2 * t * (1 - t) * mx + t * t * x2, (1 - t) ** 2 * y1 + 2 * t * (1 - t) * my + t * t * y2],
      d: (t = 1) => { const [ex, ey] = t === 1 ? [x2, y2] : [(1 - t) ** 2 * x1 + 2 * t * (1 - t) * mx + t * t * x2, (1 - t) ** 2 * y1 + 2 * t * (1 - t) * my + t * t * y2]; return `M${r1(x1)} ${r1(y1)}Q${r1(x1 + (mx - x1) * t)} ${r1(y1 + (my - y1) * t)} ${r1(ex)} ${r1(ey)}`; } }; };
  const fleche = (c, f, t, taille, op) => { const [x, y] = c.en(t), [u, v] = c.en(t - .03), a = Math.atan2(y - v, x - u) * 180 / Math.PI; return `<path class="fleche ${f}" opacity="${op}" transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})" d="M${taille} 0L${-taille} ${-taille}L${-taille} ${taille}Z"/>`; };
  const paires = {}, passants = [];
  for (const m of voyage ? [] : CA.moves) {
    const a = G.de[m.de.lieu.cle], b = G.de[m.vers.lieu.cle];
    if (a === b || (temps && depart(m) > an)) continue;
    const f = A.personnes[m.qui].fil, c = paires[a.cle + ">" + b.cle + f] = paires[a.cle + ">" + b.cle + f] || { a, b, f, n: 0, der: 0 };
    if (temps && an < m.b) passants.push({ m, a, b, f, t: (an - depart(m)) / Math.max(1, m.b - depart(m)) }); else { c.n++; c.der = Math.max(c.der, m.b); }
  }
  const choisi = CA.choix && G.de[CA.choix];
  for (const p of Object.values(paires)) if (p.n) {
    const c = courbe(p.a, p.b), op = r1(temps ? Math.max(.14, 1 - (an - p.der) / 35) : choisi ? (p.a === choisi || p.b === choisi ? 1 : .13) : .72);
    const e = Math.min(7, 1.4 + p.n * .7);
    o += `<path class="fil ${p.f}" stroke-width="${r1(e)}" opacity="${op}" d="${c.d()}"/>`; if (c.long > 46) o += fleche(c, p.f, .55, 4 + e * .7, op);
  }
  // Qui est où cette année-là : le dernier endroit où un papier le montre
  let la = null, enVie = 0;
  if (temps) { la = new Map(); const partis = new Set(passants.map((p) => p.m.qui));
    for (const v of CA.vies) { if (v.e[0].an > an || v.fin < an) continue; enVie++; if (partis.has(v.q)) continue;
      const e = v.e.filter((x) => x.an <= an).pop(), g = G.de[e.lieu.cle]; if (!g) continue; if (!la.has(g)) la.set(g, []); la.get(g).push(v.q); } }
  const points = [];
  for (const g of G) {
    const ids = temps ? la.get(g) || [] : [...g.ids];
    if (temps && !ids.length && !g.lieux.some((l) => l.evs.some((e) => e.an <= an))) continue;
    const r = ids.length ? Math.min(25, 5.5 + Math.sqrt(ids.length) * 2.6) : 3.5, x = px(g.x), y = py(g.y);
    if (x < -40 || y < -40 || x > w + 40 || y > h + 40) continue;
    points.push({ g, ids, r, x, y }); pris.push([x - r, y - r, x + r, y + r]);
  }
  let noms = "", pts = "";
  for (const { m, a, b, f, t } of passants) { const c = courbe(a, b), [x, y] = c.en(t), n = A.personnes[m.qui].prenom.split(" ")[0], bx = [x + 9, y - 9, x + 13 + n.length * 7.6, y + 9];
    o += `<path class="fil ${f}" stroke-width="3" d="${c.d(t)}"/>`; pts += `<circle class="voyageur" cx="${r1(x)}" cy="${r1(y)}" r="6"/>`;
    if (libre(bx)) { pris.push(bx); noms += `<text class="ville" x="${r1(x + 10)}" y="${r1(y + 5)}">${sur(n)}</text>`; } }
  points.sort((a, b) => (b.g === choisi) - (a.g === choisi) || b.ids.length - a.ids.length);
  for (const { g, ids, r, x, y } of points) {
    const t = g.nom + (g.lieux.length > 1 ? ` +${g.lieux.length - 1}` : ""), l = t.length * 7.5 + 4;
    const places = [[x + r + 5, y + 5, "start", x + r + 3], [x - r - 5, y + 5, "end", x - r - 3 - l], [x, y - r - 6, "middle", x - l / 2], [x, y + r + 16, "middle", x - l / 2]];
    const p = places.find(([, ty, , bx]) => libre([bx, ty - 13, bx + l, ty + 4]));
    const dit = `${g.nom}${g.lieux.length > 1 ? ` et ${g.lieux.length - 1} autre${s1(g.lieux.length - 1)} lieu${g.lieux.length > 2 ? "x" : ""}` : ""}, ${ids.length} personne${s1(ids.length)}`;
    pts += `<g data-lieu="${sur(g.cle)}" role="button" tabindex="0" aria-label="${sur(dit)}"><title>${sur(dit)}</title><circle cx="${r1(x)}" cy="${r1(y)}" r="${Math.max(18, r + 4)}" fill="transparent"/><circle class="pt ${ids.length ? filDe(ids) : "vide"}${g === choisi ? " choisi" : ""}" cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/>${r > 10 ? `<text class="nb" x="${r1(x)}" y="${r1(y + 4.5)}" text-anchor="middle">${ids.length}</text>` : ""}</g>`;
    if (p) { pris.push([p[3], p[1] - 13, p[3] + l, p[1] + 4]); noms += `<text class="ville${ids.length ? "" : " pale"}" x="${r1(p[0])}" y="${r1(p[1])}" text-anchor="${p[2]}" pointer-events="none">${sur(t)}</text>`; }
  }
  if (voyage && CA.voy) { const [f, p, n] = dessinerVoyage(px, py, courbe, libre, pris, r1); o += f; pts += p; noms += n; }
  let fond = "";
  for (const [n, lon, lat] of REGIONS) { const x = px(enX(lon)), y = py(enY(lat)), l = n.length * 9.5; if (libre([x - l / 2, y - 12, x + l / 2, y + 4])) { pris.push([x - l / 2, y - 12, x + l / 2, y + 4]); fond += `<text class="dep" x="${r1(x)}" y="${r1(y)}" text-anchor="middle">${n}</text>`; } }
  for (const [n, c] of FLEUVES) { const [lon, lat] = c[Math.floor(c.length / 2)], x = px(enX(lon)) + 7, y = py(enY(lat)) - 5, l = n.length * 6.5; if (libre([x, y - 11, x + l, y + 3])) fond += `<text class="nom-fleuve" x="${r1(x)}" y="${r1(y)}">${n}</text>`; }
  if (temps) noms += `<text class="an-carte" x="16" y="${h - 18}">${Math.floor(an)}</text>`;
  const actif = document.activeElement && document.activeElement.dataset && s.contains(document.activeElement) ? document.activeElement.dataset.lieu : null;
  s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.innerHTML = o + fond + pts + noms;
  if (actif) { const g = [...s.querySelectorAll("[data-lieu]")].find((e) => e.dataset.lieu === actif); if (g) g.focus({ preventScroll: true }); }
  CA.enVie = enVie;
}
const depart = (m) => Math.max(m.a, m.b - 6);            // on fait partir les gens au plus tôt six ans avant le papier qui les montre ailleurs

/* ---------- Le panneau de droite (en bas sur téléphone) ---------- */
const MOTS = { naissance: "naissance", mariage: "mariage", enfant: "naissance d'un enfant", deces: "décès" };
const raconter1 = (e) => (e.type === "mariage" && e.avecNom ? `mariage avec ${e.avecNom}` : e.type === "enfant" && e.avecNom ? `naissance de ${e.avecNom}` : MOTS[e.type]);
const ligneQui = (id, an, env, texte) => `<li><button data-c="voir" data-id="${id}" style="--c:var(--${A.personnes[id].fil})"><b>${env ? "~" : ""}${an}</b><span><strong>${sur(quiEst(id))}</strong><small>${texte}</small></span></button></li>`;
const ligneMove = (m) => ligneQui(m.qui, m.b, m.vers.env, `${sur(m.de.lieu.nom)} → ${sur(m.vers.lieu.nom)} (${sur(raconter1(m.vers))})`);
function infos() {
  const z = $("atlas-infos"), P = A.personnes;
  if (CA.choix) {
    const g = grappes().de[CA.choix], evs = g.lieux.flatMap((l) => l.evs.map((e) => ({ ...e, ou: l }))).sort((a, b) => a.an - b.an), vus = new Set();
    const l = evs.filter((e) => { const c = e.type === "mariage" ? "m" + [e.qui, e.avec].sort() : e.type + e.qui + e.avec; return !vus.has(c) && vus.add(c); });
    const recit = R.lieux.find((k) => k.re && g.lieux.some((m) => m.evs.some((e) => new RegExp(k.re).test(e.texte))));
    const noms = g.lieux.map((m) => m.nom).filter((n, i, t) => t.indexOf(n) === i);
    z.innerHTML = `<button class="lien" data-c="retour">‹ Tous les lieux</button><h3>${sur(g.nom)}</h3><p class="src">${sur([...new Set(g.lieux.map((m) => m.region))].join(", "))} · ${g.ids.size} personne${s1(g.ids.size)}</p>
      ${noms.length > 1 ? `<p class="src">Regroupe ${sur(noms.join(", "))}. Rapprochez la carte pour les séparer.</p>` : ""}
      ${g.lieux.some((m) => m.approche) ? `<p class="src">Emplacement approché pour une partie de ces lieux.</p>` : ""}
      ${recit ? `<h4>${sur(recit.titre)}</h4><p>${sur(recit.texte)}</p>` : ""}
      <ul>${l.map((e) => ligneQui(e.qui, e.an, e.env, `${sur(raconter1(e))}${noms.length > 1 || e.texte !== e.ou.nom ? ` · ${sur(e.texte)}` : ""}`)).join("")}</ul>`;
    return;
  }
  if (CA.mode === "voyage") { infosVoyage(); return; }
  const p = CA.id && P[CA.id];
  if (CA.mode === "temps") {
    const an = Math.floor(CA.an), l = CA.moves.filter((m) => m.b <= an && m.b > an - 15).reverse(), suite = CA.moves.find((m) => m.b > an);
    const html = `<h3>Vers ${an}</h3><p>${CA.enVie ? `${CA.enVie} personne${s1(CA.enVie)} de la carte ${CA.enVie > 1 ? "vivent" : "vit"} à cette date.` : "Personne de connu à cette date."}</p>
      <h4>Ils viennent de bouger</h4>${l.length ? `<ul>${l.slice(0, 30).map(ligneMove).join("")}</ul>` : `<p class="src">Aucun déplacement connu dans les quinze années précédentes.</p>`}
      ${suite ? `<p><button class="lien" data-c="sauter" data-an="${suite.b}">Prochain départ : ${suite.b} ›</button></p>` : ""}
      <p class="src">Un papier dit où quelqu'un se trouve, pas quand il est parti : le trajet est dessiné juste avant la date du papier.</p>`;
    if (CA.vu !== html) { z.innerHTML = html; CA.vu = html; }
    return;
  }
  CA.vu = null;
  z.innerHTML = `<h3>${p ? sur(quiEst(CA.id)) + " et ses ancêtres" : "Où ils ont vécu"}</h3>
    <p>${CA.lieux.length} lieu${CA.lieux.length > 1 ? "x" : ""}, ${new Set(CA.lieux.flatMap((l) => [...l.ids])).size} personnes, ${CA.moves.length} déplacement${s1(CA.moves.length)}${CA.lieux.length ? `, de ${CA.a0} à ${CA.a1}` : ""}.</p>
    ${CA.lieux.length ? `<p class="src">Touchez un point pour savoir qui y a vécu. Le trait va d'un lieu au suivant dans la vie d'une même personne.</p>` : `<p>Aucun lieu connu pour ce choix.</p>`}
    ${p ? `<p><button class="lien" data-c="fiche" data-id="${CA.id}">Voir sa fiche ›</button></p><p><button class="lien" data-c="voyage">▶ Remonter sa lignée en voyage</button></p>` : ""}
    <ul>${CA.lieux.slice(0, 40).map((l) => `<li><button data-c="lieu" data-cle="${sur(l.cle)}" style="--c:var(--${filDe(l.ids)})"><b>${l.ids.size}</b><span><strong>${sur(l.nom)}</strong><small>${sur(l.region)}</small></span></button></li>`).join("")}</ul>
    ${CA.sans ? `<p class="src">${CA.sans} mention${s1(CA.sans)} de lieu ne ${CA.sans > 1 ? "sont" : "est"} pas sur la carte : l'endroit n'est pas identifié avec certitude.</p>` : ""}
    <p class="src">Position des communes : API Géo (geo.api.gouv.fr). Contours et fleuves dessinés à la main.</p>`;
}
function choisirLieu(cle) { CA.choix = cle; if (cle) pauser(); infos(); $("atlas-infos").scrollTop = 0; dessinerCarte(); }
function chercherQui(titre = "La carte de qui ?", aide = "La carte ne montrera que cette personne et ses ancêtres.") {
  const z = $("atlas-infos"); pauser(); CA.choix = null; CA.vu = null;
  z.innerHTML = `<h3>${titre}</h3><p>${aide}</p><p><input type="search" id="carte-qui" placeholder="Un prénom, un nom…" aria-label="Chercher une personne" autocomplete="off" spellcheck="false"></p><ul id="carte-trouves" aria-live="polite"></ul>`;
  $("carte-qui").focus();
  $("carte-qui").oninput = (e) => { const t = e.target.value.trim(); $("carte-trouves").innerHTML = !t ? "" : trouver(t).slice(0, 20).map(([id, p]) => ligneQui(id, annee(p.n) || "?", 0, sur((p.n && p.n[1]) || ""))).join("") || `<li class="src">Personne ne correspond.</li>`; };
}

/* ---------- Le temps ---------- */
function reglerMode(mode) {
  const avant = CA.mode; CA.mode = mode; CA.choix = null; pauser();
  for (const m of ["lieux", "temps", "voyage"]) atlas.querySelector(`.bascule [data-c="${m}"]`).setAttribute("aria-pressed", m === mode);
  const z = atlas.querySelector(".temps"); z.hidden = mode === "lieux" || (mode === "voyage" && !CA.id); atlas.classList.toggle("voyage", mode === "voyage");
  if (mode === "voyage") { if (CA.id && !CA.voy) preparerVoyage([CA.id]); reglerVoyage(); return; }
  if (avant === "voyage") cadrerCarte();
  if (mode === "temps") {
    const nb = {}; let max = 1; for (const m of CA.moves) { const d = Math.floor(m.b / 10); max = Math.max(max, nb[d] = (nb[d] || 0) + 1); }
    const et = Math.max(1, CA.a1 - CA.a0);
    z.innerHTML = `<button data-c="jouer">▶ Lecture</button><button data-c="vitesse" aria-label="Vitesse de lecture">×${CA.vitesse}</button><div class="regle"><svg viewBox="0 0 ${et} 26" preserveAspectRatio="none" aria-hidden="true">${Object.entries(nb).map(([d, n]) => `<rect data-d="${d * 10}" x="${d * 10 - CA.a0 + .5}" width="9" y="${26 - n / max * 26}" height="${n / max * 26}"/>`).join("")}</svg><input type="range" min="${CA.a0}" max="${CA.a1}" step="1" value="${Math.floor(CA.an)}" aria-label="Année"></div><output>${Math.floor(CA.an)}</output>`;
    z.querySelector("input").oninput = (e) => { pauser(); allerA(+e.target.value); };
  }
  dessinerCarte(); if (mode === "temps") allerA(CA.an); else infos();
  if (mode === "temps") { const m = CA.moves[0]; if (CA.an <= CA.a0 && m) allerA(Math.max(CA.a0, m.a)); }
}
function allerA(an) {
  const av = Math.floor(CA.an); CA.an = Math.max(CA.a0, Math.min(CA.a1, an)); dessinerCarte();
  const n = Math.floor(CA.an), z = atlas.querySelector(".temps"); z.querySelector("output").textContent = n; z.querySelector("input").value = n;
  for (const r of z.querySelectorAll("rect")) r.classList.toggle("passe", +r.dataset.d <= n);
  if ((av !== n || !CA.vu) && !CA.choix) infos();
}
function pauser() { if (!CA) return; cancelAnimationFrame(CA.lecture); CA.lecture = 0; const b = atlas.querySelector('[data-c="jouer"]'); if (b) b.textContent = "▶ Lecture"; }
function jouer() {
  if (CA.lecture) { pauser(); return; }
  if (CA.mode === "voyage") { jouerVoyage(); return; }
  CA.choix = null; CA.vu = null; if (CA.an >= CA.a1) CA.an = CA.a0;
  atlas.querySelector('[data-c="jouer"]').textContent = "❚❚ Pause";
  let t0 = performance.now();
  const pas = (t) => { if (!CA || !CA.lecture) return; const dt = Math.min(.1, (t - t0) / 1000); t0 = t; allerA(CA.an + dt * 5 * CA.vitesse); if (CA.an >= CA.a1) pauser(); else CA.lecture = requestAnimationFrame(pas); };
  CA.lecture = requestAnimationFrame(pas);
}

/* ---------- Le voyage d'une lignée (v1.18.0) ----------
   On part de quelqu'un et on remonte de parent en parent. Chaque étape est le premier lieu connu de la personne (sa naissance,
   presque toujours). Sans autre choix, on prend la lignée qui parcourt le plus de chemin ; le panneau permet de passer par l'autre parent.
   CA.voy = {pas: [{q, e, x, y, km}], t} : t = 2,4 veut dire « parti de l'étape 2, à 40 % du chemin vers la 3 ». */
const parentsCarte = (q) => { const u = A.unions.find((k) => k.enfants.includes(q)); return u ? u.parents.filter((p) => CA.ids.includes(p)) : []; };
const kmEntre = (a, l) => { const r = Math.PI / 180, h = Math.sin((l.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(l.lat * r) * Math.sin((l.lon - a.lon) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
function ligneeVoyage(debut) {
  const lieu = {}, ou = (q) => (q in lieu ? lieu[q] : (lieu[q] = (etapes(q).find((e) => e.lieu) || {}).lieu || null));
  let der = null; for (const q of debut) der = ou(q) || der;
  const suite = (q, d) => { let m = { n: 0, l: [] };
    for (const p of parentsCarte(q)) { const o = ou(p), r = suite(p, o || d), n = r.n + (o && d ? kmEntre(d, o) : 0), l = [p, ...r.l]; if (n > m.n || (n === m.n && l.length > m.l.length)) m = { n, l }; }
    return m; };
  // On s'arrête au dernier ancêtre dont on connaît un lieu
  const l = [...debut, ...suite(debut[debut.length - 1], der).l]; while (l.length > debut.length && !ou(l[l.length - 1])) l.pop();
  return l;
}
function preparerVoyage(debut) {
  let av = null;
  const pas = ligneeVoyage(debut).map((q) => { const e = etapes(q).find((x) => x.lieu), l = e && e.lieu; if (!l) return { q };
    const p = { q, e, ...placeDe(l), km: 0 };
    if (av) p.km = kmEntre(av.e.lieu, l);
    return (av = p); });
  CA.voy = { pas, t: debut.length - 1 };
}
const placees = () => CA.voy.pas.filter((p) => p.e);
// Entre deux étapes placées : d'où, vers où (null si on ne bouge pas)
function troncon(n) {
  const p = CA.voy.pas, b = p[n]; if (!b || !b.e) return null;
  const a = p.slice(0, n).filter((x) => x.e).pop(); return a && a.e.lieu.cle !== b.e.lieu.cle ? { a, b } : null;
}
// Où la caméra doit être : le trajet en cours, ou tout le voyage
function viserVoyage(tout, doux) {
  const v = CA.voy, n = Math.ceil(v.t), tr = troncon(n), ici = v.pas.slice(0, n + 1).filter((p) => p.e).pop() || placees()[0]; if (!ici) return;
  const g = tout ? placees() : tr ? [tr.a, tr.b] : [ici], [w, h] = tailleCarte(), x = g.map((p) => p.x), y = g.map((p) => p.y), x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y), y1 = Math.max(...y);
  const k = Math.max(.15, Math.min(3, w * .6 / Math.max(1, x1 - x0), h * .5 / Math.max(1, y1 - y0)));
  CA.cx += ((x0 + x1) / 2 - CA.cx) * doux; CA.cy += ((y0 + y1) / 2 - CA.cy) * doux; CA.k *= (k / CA.k) ** doux;
}
function dessinerVoyage(px, py, courbe, libre, pris, r1) {
  const v = CA.voy, P = A.personnes, n = Math.floor(v.t), f = v.t - n, vus = new Map(); let fils = "", pts = "", noms = "", bout = null;
  v.pas.forEach((p, i) => {
    if (i > Math.ceil(v.t)) return;
    const tr = troncon(i), part = i > n ? f : 1;
    if (tr) { const c = courbe(tr.a, tr.b); fils += `<path class="fil ${P[p.q].fil}" stroke-width="4" opacity="${i >= n ? 1 : .7}" d="${c.d(part)}"/>`; if (part < 1) bout = c.en(part); }
    if (p.e && part === 1) { vus.delete(p.e.lieu.cle); vus.set(p.e.lieu.cle, p); if (!(i < n && bout)) bout = [px(p.x), py(p.y)]; }
  });
  const l = [...vus.values()].reverse();
  for (const p of l) { const x = px(p.x), y = py(p.y); pts += `<circle class="pt ${P[p.q].fil}" cx="${r1(x)}" cy="${r1(y)}" r="7"/>`; pris.push([x - 9, y - 9, x + 9, y + 9]); }
  for (const p of l) {
    const x = px(p.x), y = py(p.y), t = `${p.e.lieu.loin ? p.e.lieu.region : p.e.lieu.nom}, ${p.e.env ? "~" : ""}${p.e.an}`, w = t.length * 7.6 + 4;
    const o = [[x + 13, y + 5, "start", x + 12], [x - 13, y + 5, "end", x - 12 - w], [x, y - 15, "middle", x - w / 2], [x, y + 25, "middle", x - w / 2]].find(([, b, , a]) => libre([a, b - 13, a + w, b + 4]));
    if (o) { pris.push([o[3], o[1] - 13, o[3] + w, o[1] + 4]); noms += `<text class="ville" x="${r1(o[0])}" y="${r1(o[1])}" text-anchor="${o[2]}" pointer-events="none">${sur(t)}</text>`; }
  }
  if (bout) pts += `<circle class="voyageur" cx="${r1(bout[0])}" cy="${r1(bout[1])}" r="8"/>`;
  return [fils, pts, noms];
}
const generation = (n) => (n ? `${n} génération${s1(n)} plus haut` : "Le départ");
const direEtape = (p) => (p.e ? `${sur(raconter1(p.e))} · ${sur(p.e.texte)}` : "lieu inconnu ou non publié");
function infosVoyage() {
  const z = $("atlas-infos"), P = A.personnes, v = CA.voy;
  if (!v) { chercherQui("Le voyage de qui ?", "On partira de cette personne pour remonter de parent en parent, d'un lieu à l'autre."); return; }
  const n = Math.round(v.t), l = placees(), km = Math.round(l.reduce((s, p) => s + p.km, 0) / 10) * 10, ans = l.map((p) => p.e.an);
  z.innerHTML = `<h3>Le voyage de ${sur(quiEst(v.pas[0].q))}</h3>
    ${l.length ? `<p>${v.pas.length - 1} génération${s1(v.pas.length - 1)}, environ ${km.toLocaleString("fr-FR")} km à vol d'oiseau, de ${Math.max(...ans)} à ${Math.min(...ans)}.</p>` : `<p>Aucun lieu connu dans cette lignée.</p>`}
    <ul>${v.pas.map((p, i) => { const autre = i ? parentsCarte(v.pas[i - 1].q).find((q) => q !== p.q) : null;
      return `<li${i === n ? ` class="ici"` : ""}><button data-c="etape" data-n="${i}"${i === n ? ` aria-current="step"` : ""} style="--c:var(--${P[p.q].fil})"><b>${p.e ? (p.e.env ? "~" : "") + p.e.an : "?"}</b><span><strong>${sur(quiEst(p.q))}</strong><small>${direEtape(p)}</small></span></button>${autre ? `<button class="lien" data-c="passer" data-n="${i}" data-id="${autre}">Passer plutôt par ${sur(quiEst(autre))} ›</button>` : ""}</li>`; }).join("")}</ul>
    <p class="src">Chaque étape est le premier lieu connu de la personne. Le trait relie deux générations : ce n'est pas la route suivie.</p>`;
  const ici = z.querySelector(".ici"); if (ici && n) z.scrollTop += ici.getBoundingClientRect().top - z.getBoundingClientRect().top - z.clientHeight * .3;
}
function allerEtape(t) {
  const v = CA.voy, av = v.vu; v.t = Math.max(0, Math.min(v.pas.length - 1, t)); const n = v.vu = Math.round(v.t); dessinerCarte();
  if (av === n) return;
  const p = v.pas[n], z = atlas.querySelector(".temps");
  z.querySelector("input").value = n; z.querySelector("p").innerHTML = `<strong>${sur(quiEst(p.q))}</strong><small>${generation(n)}${p.e ? ` · ${sur(p.e.lieu.loin ? p.e.lieu.region : p.e.lieu.nom)}, ${p.e.env ? "~" : ""}${p.e.an}` : ""}</small>`;
  infosVoyage();
}
function poserEtape(n) { pauser(); CA.voy.t = Math.max(0, Math.min(CA.voy.pas.length - 1, n)); viserVoyage(false, 1); allerEtape(CA.voy.t); }
function jouerVoyage() {
  const v = CA.voy, fin = v.pas.length - 1; if (!fin) return;
  if (v.t >= fin) { v.t = 0; viserVoyage(false, 1); allerEtape(0); }
  atlas.querySelector('[data-c="jouer"]').textContent = "❚❚ Pause";
  let t0 = performance.now(), pause = .9, bilan = 0;
  const image = (t) => { if (!CA || !CA.lecture) return; const dt = Math.min(.1, (t - t0) / 1000); t0 = t;
    if (v.t >= fin) { bilan += dt; if (bilan > 1.2) viserVoyage(true, calme.matches ? 1 : Math.min(1, dt * 3)); if (bilan > 3.2) { pauser(); return; } dessinerCarte(); }
    else {
      if (pause > 0) pause -= dt * CA.vitesse;
      else { const n = Math.floor(v.t) + 1; v.t = Math.min(n, v.t + dt * CA.vitesse / (troncon(n) ? 1.8 : .25)); if (calme.matches) v.t = n; if (n - v.t < .0001) { v.t = n; pause = 1.1; } }
      viserVoyage(false, calme.matches ? 1 : Math.min(1, dt * 3)); allerEtape(v.t);
    }
    CA.lecture = requestAnimationFrame(image); };
  CA.lecture = requestAnimationFrame(image);
}
function lancerVoyage(debut) { pauser(); preparerVoyage(debut); reglerVoyage(); }
function reglerVoyage() {
  const z = atlas.querySelector(".temps"), v = CA.voy;
  z.innerHTML = v ? `<button data-c="jouer">▶ Lecture</button><button data-c="vitesse" aria-label="Vitesse de lecture">×${CA.vitesse}</button><p></p><input type="range" min="0" max="${v.pas.length - 1}" step="1" value="0" aria-label="Génération">` : "";
  if (!v) { dessinerCarte(); infosVoyage(); return; }
  z.querySelector("input").oninput = (e) => poserEtape(+e.target.value);
  viserVoyage(false, 1); allerEtape(v.t); if (placees().length) jouerVoyage();
}

/* En grand : la carte seule, avec ses boutons ; toucher un point fait passer le panneau par-dessus */
function carteEnGrand(oui) {
  atlas.classList.toggle("plein", oui);
  const b = atlas.querySelector('[data-c="grand"]'); b.setAttribute("aria-pressed", oui); b.setAttribute("aria-label", oui ? "Quitter le plein écran" : "Voir la carte en grand"); b.textContent = oui ? "✕" : "⛶";
  pleinEcran(oui); cadrerCarte(); dessinerCarte();
  // Le plein écran arrive un instant plus tard : on recadre une fois la bonne taille connue
  setTimeout(() => { if (CA && atlas.classList.contains("plein") === oui) { cadrerCarte(); dessinerCarte(); } }, 450);
}
/* ---------- Les boutons ---------- */
function changerQui(id) { chargerCarte(id); posercarte(); $("atlas-infos").scrollTop = 0; }
atlas.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-c]"); if (!b || !CA) return;
  const d = b.dataset;
  ({ fermer: () => fermerCarte(), qui: () => chercherQui(), tous: () => changerQui(null), export: () => { pauser(); ouvrirExport(); },
     plus: () => zoomerCarte(1.5), moins: () => zoomerCarte(1 / 1.5), cadrer: () => { cadrerCarte(); redessiner(); },
     grand: () => carteEnGrand(!atlas.classList.contains("plein")),
     lieux: () => reglerMode("lieux"), temps: () => reglerMode("temps"), voyage: () => reglerMode("voyage"), etape: () => poserEtape(+d.n),
     passer: () => { const n = +d.n; lancerVoyage([...CA.voy.pas.slice(0, n).map((p) => p.q), d.id]); }, jouer, vitesse: () => { CA.vitesse = CA.vitesse >= 4 ? 1 : CA.vitesse * 2; b.textContent = "×" + CA.vitesse; },
     sauter: () => { pauser(); allerA(+d.an); }, retour: () => { CA.vu = null; choisirLieu(null); },
     lieu: () => { const l = CA.lieux.find((x) => x.cle === d.cle); CA.cx = l.x; CA.cy = l.y; CA.k = Math.max(CA.k, 1.6); choisirLieu(l.cle); },
     voir: () => changerQui(d.id),
     fiche: () => { const id = d.id; fermerCarte(true); ouvrir(() => fiche(id)); } })[d.c]();
});
document.addEventListener("keydown", (e) => {
  if (!CA || document.querySelector("dialog[open]") || e.key !== "Escape") return;
  e.preventDefault(); if (CA.choix) { CA.vu = null; choisirLieu(null); } else if (atlas.classList.contains("plein")) carteEnGrand(false); else fermerCarte();
});

/* ============================================================
   vues.js — deux dessins de la famille, dans la rubrique « Les personnes » :
     • l'ARBRE  : la personne de départ en bas, ses parents au-dessus, et ainsi de suite ;
     • le CERCLE : la personne au centre, un anneau par génération (père à gauche, mère à droite).

   Les deux ne lisent que PERSONNES (donnees.js) : père de n = 2 × n, mère = 2 × n + 1.
   L'adresse garde la vue et la personne de départ (#arbre-1, #cercle-7) : « Retour » fonctionne.

   Chargé AVANT site.js, qui lit l'adresse au démarrage ; $, nomDe, role, an et fiche viennent de site.js.
   ============================================================ */
"use strict";
const V = { mode: null, de: 1, choisie: null, cam: { x: 0, y: 0, k: 1 }, ou: {}, entier: false };   // l'état du dessin
const boite = document.getElementById("dessin"), svgV = document.getElementById("dessin-svg");

// Les trois branches : la couleur dit de quel côté vient la personne
const branche = k => { while (k > 7) k = Math.floor(k / 2); return k === 1 ? "moi" : k === 2 || k === 4 || k === 5 ? "si" : k === 7 ? "pa" : "po"; };
const classe = k => branche(k) + (PERSONNES[k].c === "arbre" ? " doux" : "");                    // « doux » = d'après un arbre en ligne
const courtes = q => { const n = an(q.ne), m = an(q.mort); return n && m ? `${n} – ${m}` : n || (m ? "† " + m : ""); };

// Le texte rétrécit jusqu'à tenir dans la largeur ; s'il est encore trop long, il est coupé par « … »
const mesure = document.createElement("canvas").getContext("2d");
function tenir(texte, large, taille, mini) {
  mesure.font = `700 100px "Alegreya Sans", "Segoe UI", sans-serif`;
  const l = t => mesure.measureText(t).width / 100;
  let s = Math.min(taille, large / l(texte)); if (s >= mini) return [texte, Math.floor(s * 10) / 10];
  while (texte.length > 1 && l(texte + "…") * mini > large) texte = texte.slice(0, -1).trimEnd();
  return [texte + "…", mini];
}
// L'ouverture d'une personne dans le dessin : au doigt, à la souris ou au clavier
const attr = k => `class="case ${classe(k)}" data-case="${k}" role="button" tabindex="0" aria-label="${nomDe(k)}, ${courtes(PERSONNES[k])}"`;

/* ---------- L'arbre ----------
   Chaque branche est d'abord dessinée seule, puis les deux branches des parents sont rapprochées
   jusqu'à se toucher presque. Pour cela on garde, étage par étage, leur bord gauche et leur bord droit.
   On ne montre d'abord que les générations proches (sinon tout serait minuscule) : un bouton ▲ dit combien
   d'ancêtres il reste plus haut et fait repartir l'arbre de là. « Tout voir » les dessine tous. */
const combien = k => [2 * k, 2 * k + 1].reduce((n, j) => n + (PERSONNES[j] ? 1 + combien(j) : 0), 0);
function couper(t) {                                                  // un long prénom composé passe sur deux lignes, le mieux équilibrées possible
  const m = t.split(" "); if (m.length < 2 || t.length < 13) return [t];
  return m.slice(1).map((_, i) => [m.slice(0, i + 1).join(" "), m.slice(i + 1).join(" ")]).sort((a, b) => Math.max(a[0].length, a[1].length) - Math.max(b[0].length, b[1].length))[0];
}
function dessinerArbre(de) {
  const L = 158, H = 138, EX = 14, EY = 74, max = V.entier ? 99 : boite.clientWidth < 620 ? 2 : 3;                     // largeur et hauteur d'une étiquette, espaces entre elles
  function ranger(k) {                                            // → { x: {numéro: place}, g: [bords gauches], d: [bords droits] }, la personne étant en 0
    const ps = (etage(k) < max ? [2 * k, 2 * k + 1] : []).filter(j => PERSONNES[j]).map(ranger), r = { x: { [k]: 0 }, g: [-L / 2], d: [L / 2] };
    if (!ps.length) return r;
    let ecart = 0;
    if (ps[1]) ps[0].d.forEach((d, i) => { if (i < ps[1].g.length) ecart = Math.max(ecart, d - ps[1].g[i] + EX); });
    ps.forEach((p, i) => {
      const dx = ps[1] ? (i ? ecart / 2 : -ecart / 2) : 0;
      for (const j in p.x) r.x[j] = p.x[j] + dx;
      p.g.forEach((v, e) => { r.g[e + 1] = Math.min(r.g[e + 1] ?? Infinity, v + dx); r.d[e + 1] = Math.max(r.d[e + 1] ?? -Infinity, p.d[e] + dx); });
    });
    return r;
  }
  const etage = k => Math.floor(Math.log2(k)) - Math.floor(Math.log2(de)), r = ranger(de), y = k => -etage(k) * (H + EY);
  let fils = "", cases = ""; V.ou = {};
  for (const j of Object.keys(r.x).map(Number)) {
    const q = PERSONNES[j], x = r.x[j], yj = y(j); V.ou[j] = { x, y: yj, g: etage(j) };
    if (j !== de) { const e = Math.floor(j / 2), xe = r.x[e], bas = yj + H / 2, haut = y(e) - H / 2; fils += `<path class="fil" d="M${x},${bas}V${(bas + haut) / 2}H${xe}V${haut}"/>`; }
    const ps = couper(q.p).map(t => tenir(t, L - 16, 27, 14)), sp = Math.min(...ps.map(t => t[1])), [n, sn] = tenir(q.n.toUpperCase(), L - 16, 20, 11), [a, sa] = tenir(courtes(q), L - 16, 20, 11);
    const h = ps.length * sp + 24 + (a ? 24 : 0), y0 = -h / 2 + sp * .8, reste = etage(j) === max ? combien(j) : 0;     // h = la hauteur du texte, pour le centrer
    cases += `<g ${attr(j)} transform="translate(${x} ${yj})"><rect x="${-L / 2}" y="${-H / 2}" width="${L}" height="${H}" rx="8"/>${ps.map((t, i) => `<text class="pr" y="${y0 + i * sp}" font-size="${sp}">${t[0]}</text>`).join("")}<text class="no" y="${y0 + (ps.length - 1) * sp + 25}" font-size="${sn}">${n}</text><text class="da" y="${y0 + (ps.length - 1) * sp + 49}" font-size="${sa}">${a}</text></g>`;
    if (reste) cases += `<g class="monter" data-de="${j}" role="button" tabindex="0" aria-label="Remonter : ${reste} ancêtres de ${nomDe(j)}" transform="translate(${x} ${yj - H / 2 - 27})"><rect x="-48" y="-22" width="96" height="44" rx="22"/><text y="8">▲ ${reste}</text></g>`;
  }
  svgV.firstElementChild.innerHTML = fils + cases;
}

/* ---------- Le cercle ----------
   Une case a toujours la même place : la moitié gauche pour le père, la droite pour la mère, et ainsi de suite.
   Près du centre le texte est couché le long de l'arc ; plus loin les cases sont étroites, il suit le rayon. */
function dessinerCercle(de) {
  const g0 = Math.floor(Math.log2(de)), rang = k => Math.floor(Math.log2(k)) - g0, place = k => k - de * 2 ** rang(k);
  const siens = Object.keys(PERSONNES).map(Number).filter(k => k >= de && Math.floor(k / 2 ** rang(k)) === de);
  const G = Math.max(...siens.map(rang)), R = [92], T = 2 * Math.PI; let gm = 0;
  for (let g = 1; g <= G; g++) { if (T / 2 ** g * (R[g - 1] + 75) < 11) break; R[g] = R[g - 1] + (T / 2 ** g * (R[g - 1] + 50) >= 135 ? 104 : 190); gm = g; }   // case trop étroite pour un nom : on s'arrête
  const pt = (r, f) => [r * Math.sin(f), -r * Math.cos(f)].map(v => Math.round(v * 10) / 10);
  const secteur = (g, i) => {
    const a = T / 2 ** g, f0 = -T / 2 + i * a, f1 = f0 + a, r0 = R[g - 1], r1 = R[g];
    return { a, f: (f0 + f1) / 2, r0, r1, d: `M${pt(r0, f0)}L${pt(r1, f0)}A${r1} ${r1} 0 0 1 ${pt(r1, f1)}L${pt(r0, f1)}A${r0} ${r0} 0 0 0 ${pt(r0, f0)}Z` };
  };
  function texte(s, q) {
    const deg = s.f * 180 / Math.PI, da = courtes(q);
    if (s.r1 - s.r0 < 120) {
      // Le texte est droit et la case est courbe : près du centre, c'est la corde de l'arc qui limite sa longueur
      const rm = (s.r0 + s.r1) / 2, arc = Math.min(s.a * rm - 18, 2 * Math.sqrt(s.r1 ** 2 - (rm + 33) ** 2) - 14), [x, y] = pt(rm, s.f), [p, sp] = tenir(q.p, arc, 23, 12), [n, sn] = tenir(q.n.toUpperCase(), arc, 17, 10), [a, sa] = tenir(da, arc, 17, 10);
      return `<g transform="translate(${x} ${y}) rotate(${(Math.abs(deg) > 90 ? deg + 180 : deg).toFixed(1)})"><text class="pr" y="${a ? -14 : -4}" font-size="${sp}">${p}</text><text class="no" y="${a ? 9 : 20}" font-size="${sn}">${n}</text><text class="da" y="31" font-size="${sa}">${a}</text></g>`;
    }
    const arc = s.a * (s.r0 + 20), gauche = deg < 0, long = s.r1 - s.r0 - 22, [x, y] = pt(s.r0 + 11, s.f), debut = `<g class="${gauche ? "fin" : "debut"}" transform="translate(${x} ${y}) rotate(${(gauche ? deg + 90 : deg - 90).toFixed(1)})">`;
    if (arc >= 32) { const [p, sp] = tenir(`${q.p} ${q.n}`, long, Math.min(19, arc / 2 - 2), 9), sa = Math.min(16, sp); return `${debut}<text class="pr" y="${da ? -2 : sp * .35}" font-size="${sp}">${p}</text><text class="da" y="${sa * .95}" font-size="${sa}">${da}</text></g>`; }
    const [p, sp] = tenir(`${q.p} ${q.n}${da ? " · " + da : ""}`, long, Math.min(15, arc - 2), 7);
    return `${debut}<text class="pr" y="${sp * .35}" font-size="${sp}">${p}</text></g>`;
  }
  let vides = "", cases = ""; V.ou = {};
  for (const k of siens) {
    const g = rang(k), q = PERSONNES[k]; if (g > gm) continue;
    if (k === de) { const [p, sp] = tenir(q.p, 158, 25, 13), [n, sn] = tenir(q.n.toUpperCase(), 150, 18, 10), [a, sa] = tenir(courtes(q), 140, 17, 10); V.ou[k] = { x: 0, y: 0, g }; cases += `<g ${attr(k)}><circle r="${R[0]}"/><text class="pr" y="-12" font-size="${sp}">${p}</text><text class="no" y="13" font-size="${sn}">${n}</text><text class="da" y="38" font-size="${sa}">${a}</text></g>`; }
    else { const s = secteur(g, place(k)), [x, y] = pt((s.r0 + s.r1) / 2, s.f); V.ou[k] = { x, y, g }; cases += `<g ${attr(k)}><path d="${s.d}"/>${texte(s, q)}</g>`; }
    // Ses parents pas encore connus : des cases en pointillé, pour voir où la recherche s'arrête
    if (g < gm) for (const j of [2 * k, 2 * k + 1]) if (!PERSONNES[j]) { const s = secteur(g + 1, place(j)), [x, y] = pt((s.r0 + s.r1) / 2, s.f); vides += `<path class="vide" d="${s.d}"/>${s.a * s.r0 > 30 ? `<text class="point-q" x="${x}" y="${y + 9}">?</text>` : ""}`; }
  }
  svgV.firstElementChild.innerHTML = vides + cases;
  V.anneaux = R; return siens.filter(k => rang(k) > gm).length;     // ceux qui ne tiennent pas : l'aide le dit
}

// ---------- La caméra : où l'on regarde (x, y) et la taille (k) ----------
const poser = () => svgV.firstElementChild.setAttribute("transform", `translate(${V.cam.x.toFixed(1)} ${V.cam.y.toFixed(1)}) scale(${V.cam.k.toFixed(4)})`);
function cadrer(b, kmax) {                                           // b = le rectangle à montrer
  const l = boite.clientWidth, haut = 62, h = boite.clientHeight - haut, k = Math.min(kmax, (l - 16) / (b.x1 - b.x0), (h - 16) / (b.y1 - b.y0));   // haut = la place des boutons
  V.cam = { k, x: l / 2 - k * (b.x0 + b.x1) / 2, y: haut + h / 2 - k * (b.y0 + b.y1) / 2 }; poser();
}
function limites(gmax) {
  const v = Object.values(V.ou).filter(o => o.g <= gmax);
  if (V.mode === "cercle" && gmax === 99) { const b = svgV.firstElementChild.getBBox(); return { x0: b.x, x1: b.x + b.width, y0: b.y, y1: b.y + b.height }; }   // tout voir : au plus près du dessin, sans le vide
  if (V.mode === "cercle") { const r = V.anneaux[Math.min(gmax, V.anneaux.length - 1)] + 6; return { x0: -r, x1: r, y0: -r, y1: r }; }
  return { x0: Math.min(...v.map(o => o.x)) - 82, x1: Math.max(...v.map(o => o.x)) + 82, y0: Math.min(...v.map(o => o.y)) - 122, y1: 72 };
}
// Au départ : autant de générations que possible, tant que les noms restent lisibles
function cadrage() {
  if (V.mode === "arbre") { cadrer(limites(99), 1.15); return; }     // l'arbre choisit déjà ses générations
  let g = 1; const max = Math.max(...Object.values(V.ou).map(o => o.g)), tient = n => { const b = limites(n); return Math.min(boite.clientWidth / (b.x1 - b.x0), boite.clientHeight / (b.y1 - b.y0)) >= .62; };
  while (g < max && tient(g + 1)) g++;
  cadrer(limites(Math.min(g, max)), 1.15);
}
function zoomer(f, x = boite.clientWidth / 2, y = boite.clientHeight / 2) {
  const k = Math.max(.06, Math.min(3, V.cam.k * f)), r = k / V.cam.k; V.cam = { k, x: x - (x - V.cam.x) * r, y: y - (y - V.cam.y) * r }; poser();
}

// ---------- Glisser, pincer, molette ----------
const doigts = new Map(); let bouge = false;
const ici = e => { const r = boite.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
svgV.addEventListener("pointerdown", e => { if (!doigts.size) bouge = false; doigts.set(e.pointerId, { ...ici(e), x0: e.clientX, y0: e.clientY }); });
svgV.addEventListener("pointermove", e => {
  const a = doigts.get(e.pointerId); if (!a) return;
  const n = ici(e);
  if (!bouge && doigts.size < 2 && Math.hypot(e.clientX - a.x0, e.clientY - a.y0) < 8) return;   // un petit tremblement reste un appui
  if (!bouge) { bouge = true; for (const id of doigts.keys()) try { svgV.setPointerCapture(id); } catch (x) { /* doigt déjà levé */ } }
  if (doigts.size === 1) { V.cam.x += n.x - a.x; V.cam.y += n.y - a.y; poser(); }
  else { const b = [...doigts].find(([id]) => id !== e.pointerId)[1], d0 = Math.hypot(a.x - b.x, a.y - b.y), d1 = Math.hypot(n.x - b.x, n.y - b.y); if (d0 > 5) zoomer(d1 / d0, (n.x + b.x) / 2, (n.y + b.y) / 2); }
  Object.assign(a, n);
});
for (const t of ["pointerup", "pointercancel"]) addEventListener(t, e => doigts.delete(e.pointerId));
// La molette fait défiler la page, comme partout ; elle grossit le dessin en plein écran, ou avec Ctrl
svgV.addEventListener("wheel", e => { if (!e.ctrlKey && !boite.classList.contains("grand")) return; e.preventDefault(); const p = ici(e); zoomer(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * .005), p.x, p.y); }, { passive: false });

// ---------- Choisir quelqu'un : une barre en bas, avec sa fiche et « Repartir d'ici » ----------
function choisir(k) {
  V.choisie = k; svgV.querySelectorAll(".case").forEach(c => c.classList.toggle("choisie", +c.dataset.case === k));
  const c = svgV.querySelector(".choisie"); if (c && c.nextSibling) { const f = document.activeElement === c; c.parentNode.append(c); if (f) c.focus({ preventScroll: true }); }   // dessinée en dernier : son contour passe devant
  const b = document.getElementById("choix"); b.hidden = !k; if (!k) return;
  const parents = PERSONNES[2 * k] || PERSONNES[2 * k + 1];
  b.innerHTML = `<p><b>${nomDe(k)}</b>${role(k) || "Le point de départ"}</p><div><button type="button" class="ecouter" data-p="${k}">Sa fiche</button>${parents && k !== V.de ? `<button type="button" class="ecouter" data-de="${k}">Repartir d'ici</button>` : ""}</div>`;
}
svgV.addEventListener("click", e => { if (bouge) return; const c = e.target.closest("[data-case]"); if (!e.target.closest(".monter")) choisir(c ? +c.dataset.case : null); });
svgV.addEventListener("keydown", e => { const m = e.target.closest(".monter"); if (m && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.hash = "arbre-" + m.dataset.de; return; } const c = e.target.closest("[data-case]"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); choisir(+c.dataset.case); } });
// Au clavier, le dessin suit la case où l'on se trouve
svgV.addEventListener("focusin", e => { const c = e.target.closest("[data-case]"); if (!c || !c.matches(":focus-visible")) return; const o = V.ou[c.dataset.case]; V.cam.x = boite.clientWidth / 2 - V.cam.k * o.x; V.cam.y = boite.clientHeight / 2 - V.cam.k * o.y; poser(); });

// ---------- Changer de vue ----------
function montrerVue(mode, de, entier = false) {                       // mode : null (une fiche), "arbre" ou "cercle" ; entier : l'arbre avec toutes ses générations
  V.mode = mode; V.entier = entier; const f = !mode;
  $("fiche").hidden = !f; $("aide-fiche").hidden = !f; $("bloc-dessin").hidden = f;
  document.querySelectorAll("[data-vue]").forEach(b => b.setAttribute("aria-pressed", b.dataset.vue === (mode || "fiche")));
  if (f) { agrandir(false); return; }
  V.de = de; const hors = mode === "arbre" ? (dessinerArbre(de), 0) : dessinerCercle(de);
  $("titre-dessin").textContent = de === 1 ? "Les ancêtres de Monique" : "Les ancêtres de " + nomDe(de);
  $("retour-monique").hidden = de === 1;
  $("aide-dessin").textContent = (mode === "arbre" ? "Les parents sont au-dessus. ▲ remonte plus haut." : "Un anneau par génération : le père à gauche, la mère à droite.") + " Touchez un nom. Glissez pour vous déplacer."
    + (hors ? ` ${hors} ancêtre${hors > 1 ? "s" : ""} plus ancien${hors > 1 ? "s" : ""} ne tien${hors > 1 ? "nent" : "t"} pas ici : touchez un nom du bord, puis « Repartir d'ici ».` : "");
  choisir(null); cadrage();
}
function agrandir(oui) {
  if (boite.classList.contains("grand") === oui) return;
  boite.classList.toggle("grand", oui); document.documentElement.classList.toggle("fige", oui); $("plein").textContent = oui ? "Réduire" : "Plein écran"; if (V.mode) cadrage();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-vue], [data-de], [data-zoom], #plein"); if (!b || (bouge && svgV.contains(b))) return;
  if (b.id === "plein") agrandir(!boite.classList.contains("grand"));
  else if (b.dataset.zoom) b.dataset.zoom === "tout" ? (V.mode === "arbre" && montrerVue("arbre", V.de, true), cadrer(limites(99), 1.15)) : zoomer(b.dataset.zoom === "+" ? 1.35 : 1 / 1.35);
  else if (b.dataset.de) location.hash = `${V.mode || b.dataset.en}-${b.dataset.de}`;
  else location.hash = b.dataset.vue === "fiche" ? "p" + (V.choisie || (V.de > 1 ? V.de : 3)) : `${b.dataset.vue}-${V.mode ? V.de : 1}`;
});
addEventListener("keydown", e => { if (e.key === "Escape") agrandir(false); });
let largeurV = 0; new ResizeObserver(() => { if (V.mode && boite.clientWidth !== largeurV) { largeurV = boite.clientWidth; const c = V.choisie; montrerVue(V.mode, V.de, V.entier); if (c && V.ou[c]) choisir(c); } }).observe(boite);   // téléphone tourné
document.fonts && document.fonts.ready.then(() => { if (V.mode) { montrerVue(V.mode, V.de, V.entier); suivreAdresse(); } });    // les largeurs se mesurent avec la vraie police

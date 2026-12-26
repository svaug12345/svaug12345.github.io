/* ============================================================
   film.js — LE FILM : l'arbre qui pousse au fil des années (v1.18.0, 26/12/2026)
   Chacun apparaît l'année de sa naissance et pâlit à son décès ; le fil vers ses parents arrive avec lui.
   La caméra suit les naissances récentes. Le film joue sur l'arbre affiché (familles choisies, ou lignée de quelqu'un).
   Date inconnue (ou pas publiée, pour les personnes en vie) : la place dans le film est estimée d'après les proches,
   à 28 ans par génération. Cette estimation ne s'affiche jamais.
   ============================================================ */
"use strict";
let FI = null;                               // null = pas de film
function naissancesFilm(ids) {
  const P = A.personnes, an = {}, sure = {}, dans = new Set(ids);
  for (const q of ids) { const p = P[q], a = !p.vivant && anneeDe(p.n); if (a) { an[q] = a; sure[q] = true; } }
  // De proche en proche : par les enfants, le conjoint, puis les parents
  for (let t = 0; t < 40; t++) { let neuf = 0;
    for (const u of A.unions) { const pa = u.parents.filter((q) => dans.has(q)), en = u.enfants.filter((q) => dans.has(q)), ce = en.filter((q) => an[q]).map((q) => an[q]), cp = pa.filter((q) => an[q]).map((q) => an[q]);
      for (const q of pa) if (!an[q] && (ce.length || cp.length)) { an[q] = ce.length ? Math.min(...ce) - 28 : cp[0]; neuf++; }
      if (cp.length) en.forEach((q, i) => { if (!an[q]) { an[q] = Math.max(...cp) + 28 + i; neuf++; } }); }
    if (!neuf) break; }
  const rangs = {}; for (const q of ids) if (an[q]) (rangs[P[q].r] = rangs[P[q].r] || []).push(an[q]);
  const ici = new Date().getFullYear();
  for (const q of ids) { const l = rangs[P[q].r]; an[q] = Math.min(ici, an[q] || (l ? l.reduce((a, b) => a + b, 0) / l.length : 1800)); }
  return { an, sure };
}
function ouvrirFilm() {
  if (foyer && VUES[foyer.mode]) defocaliser();                // une roue ou une frise n'a pas d'étiquettes à faire pousser
  elu = null; pointe = null; if (!panneau.hidden) fermer(true); dessiner(); majBarre();
  const P = A.personnes, ids = Object.keys(P).filter((q) => !P[q].cache), { an, sure } = naissancesFilm(ids);
  const objets = [];
  for (const e of monde.querySelectorAll(".etiquette")) { const q = e.dataset.id; if (q) objets.push({ e, de: an[q], a: anneeDe(P[q].d) || (P[q].vivant || P[q].sansDate ? 9999 : an[q] + 85) }); else objets.push({ e, de: Infinity }); }
  for (const e of monde.querySelectorAll(".noeud, #fils path")) { const l = (e.dataset.q || "").split(" ").filter((q) => an[q]); if (l.length) objets.push({ e, de: Math.max(+(e.dataset.an || "").replace("~", "") || 0, ...l.map((q) => an[q] + (l.length > 1 ? 18 : 0))), a: 9999 }); }
  // Le parent sans fiche (« père inconnu ») arrive avec son conjoint
  for (const o of objets) if (o.de === Infinity) o.de = Math.min(...ids.map((q) => an[q])) + 200;
  const dates = ids.filter((q) => sure[q]).sort((a, b) => an[a] - an[b]), tous = Object.values(an);
  FI = { objets, an, ids, dates, a0: Math.floor(Math.min(...tous)) - 2, a1: Math.ceil(Math.max(...tous)) + 3, t: 0, boucle: 0, vol: 0, vitesse: 1 };
  FI.t = FI.a0;
  monde.classList.add("film"); document.body.classList.add("filme");
  const f = $("film"); f.hidden = false;
  f.innerHTML = `<button class="joue" data-f="jouer">❚❚ Pause</button><output></output><p aria-live="off"></p><button data-f="vitesse" aria-label="Vitesse">×1</button><button data-f="fin" aria-label="Quitter le film">✕</button><input type="range" min="${FI.a0}" max="${FI.a1}" step="1" aria-label="Année">`;
  f.querySelector("input").oninput = (e) => { pauseFilm(); imageFilm(+e.target.value, 500); };
  garder(); imageFilm(FI.a0, 700); lireFilm();
  f.querySelector("button").focus({ preventScroll: true });
}
function imageFilm(t, duree) {
  const P = A.personnes, f = $("film"), an = Math.floor(t); FI.t = t;
  if (an === FI.vu) return; FI.vu = an;
  for (const o of FI.objets) { const ne = o.de <= an, mort = o.a < an;
    if (o.ne !== ne) { o.ne = ne; o.e.classList.toggle("ne", ne); } if (o.mort !== mort) { o.mort = mort; o.e.classList.toggle("mort", mort); } }
  f.querySelector("output").textContent = an; f.querySelector("input").value = an;
  // La légende : la dernière naissance datée, de préférence une « figure » de ces dernières années
  const l = FI.dates.filter((q) => FI.an[q] <= an && FI.an[q] > an - 6), q = l.filter((k) => P[k].figure).pop() || l.pop(), n = FI.ids.filter((k) => FI.an[k] <= an).length;
  const texte = q ? `${sur(quiEst(q))}${P[q].figure ? " ★ " + sur(P[q].figure[0]) : ""}, ${FI.an[q]}` : `${n} personne${s1(n)} sur l'arbre`;
  if (FI.texte !== texte) { FI.texte = texte; f.querySelector("p").innerHTML = texte; }
  // La caméra : ceux qui sont nés depuis une génération. À la fin, tout l'arbre.
  const mtn = performance.now(); if (mtn < FI.vol && !duree) return;
  const fin = an >= FI.a1, ici = fin ? FI.ids : FI.ids.filter((k) => FI.an[k] <= an && FI.an[k] > an - 32), g = ici.length ? ici : FI.ids.filter((k) => FI.an[k] <= an + 12);
  if (!g.length) return;
  const xs = g.map((k) => P[k].x), ys = g.map((k) => Y(P[k].r)), b = { x0: Math.min(...xs) - L, x1: Math.max(...xs) + L, y0: Math.min(...ys) - 60, y1: Math.max(...ys) + H + 60 };
  const w = innerWidth, h = innerHeight - f.offsetHeight, k = Math.max(etroit() && !fin ? .13 : .05, Math.min(.75, w / (b.x1 - b.x0), h / (b.y1 - b.y0))), d = duree || 1500;
  FI.vol = mtn + d; voler({ k, x: w / 2 - (b.x0 + b.x1) / 2 * k, y: h / 2 - (b.y0 + b.y1) / 2 * k }, d);
}
function pauseFilm() { cancelAnimationFrame(FI.boucle); FI.boucle = 0; $("film").querySelector('[data-f="jouer"]').textContent = "▶ Lecture"; }
function lireFilm() {
  if (FI.t >= FI.a1) { FI.t = FI.a0; FI.vol = 0; }
  $("film").querySelector('[data-f="jouer"]').textContent = "❚❚ Pause";
  let t0 = performance.now();
  const pas = (t) => { if (!FI || !FI.boucle) return; const dt = Math.min(.1, (t - t0) / 1000); t0 = t; imageFilm(Math.min(FI.a1, FI.t + dt * 7 * FI.vitesse)); if (FI.t >= FI.a1) { FI.vu = null; imageFilm(FI.a1, 1800); pauseFilm(); } else FI.boucle = requestAnimationFrame(pas); };
  FI.boucle = requestAnimationFrame(pas);
}
function fermerFilm(parLeTelephone) {
  if (!FI) return;
  cancelAnimationFrame(FI.boucle); FI = null;
  monde.classList.remove("film"); document.body.classList.remove("filme"); $("film").hidden = true;
  dessiner(); majBarre(); toutVoir(700);
  if (sentinelle && parLeTelephone !== true && !gardeArbre()) { onRetire = true; history.back(); }
}
$("film").addEventListener("click", (e) => {
  const b = e.target.closest("[data-f]"); if (!b || !FI) return;
  if (b.dataset.f === "fin") fermerFilm();
  else if (b.dataset.f === "vitesse") { FI.vitesse = FI.vitesse >= 4 ? 1 : FI.vitesse * 2; b.textContent = "×" + FI.vitesse; }
  else if (FI.boucle) pauseFilm(); else lireFilm();
});
// Toucher l'arbre : on arrête le film et on reste maître de la caméra. Toucher quelqu'un ouvre sa fiche, comme d'habitude.
scene.addEventListener("pointerdown", () => { if (FI && FI.boucle) pauseFilm(); }, true);
document.addEventListener("keydown", (e) => { if (!FI || document.querySelector("dialog[open]")) return; if (e.key === "Escape") { e.preventDefault(); fermerFilm(); } else if (e.key === " " && e.target.tagName !== "BUTTON") { e.preventDefault(); if (FI.boucle) pauseFilm(); else lireFilm(); } });

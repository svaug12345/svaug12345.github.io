/* ============================================================
   site.js — l'affichage. Les faits sont dans donnees.js.
   Une seule idée à retenir : la fiche ouverte est gardée dans l'adresse (#p7), pour que « Retour » fonctionne.
   ============================================================ */
"use strict";
const $ = id => document.getElementById(id);
const nomDe = k => PERSONNES[k].p + " " + PERSONNES[k].n;

// Le lien de parenté se déduit du numéro : la génération est le nombre de fois où l'on peut diviser par 2
function role(k) {
  k = +k; if (k === 1) return "";
  const g = Math.floor(Math.log2(k)), h = k % 2 === 0;
  if (g === 1) return h ? "Le père de Monique" : "La mère de Monique";
  if (g === 2) return (h ? "Un grand-père" : "Une grand-mère") + " de Monique";
  if (g === 3) return (h ? "Un arrière-grand-père" : "Une arrière-grand-mère") + " de Monique";
  return `Ancêtre de Monique, ${g} générations avant elle`;
}
// « avant », « après » et « vers » restent écrits : « avant 1931 » ne doit pas devenir un décès en 1931 (« entre 1750 et 1760 » donne « après 1750 ») ; « d'après un arbre » ne compte pas
const an = t => { const a = t && t.match(/\d{4}/); return a ? (/avant/.test(t) ? "avant " : /(^|[^'])après|entre/.test(t) ? "après " : /vers/.test(t) ? "vers " : "") + a[0] : ""; };
const annees = q => { const n = an(q.ne), m = an(q.mort), e = q.f ? "e" : ""; return n && m ? (/^\d+$/.test(n + m) ? `${n} – ${m}` : `né${e} ${/^\d/.test(n) ? "en " : ""}${n}, mort${e} ${/^\d/.test(m) ? "en " : ""}${m}`) : n ? `né${e} ${/^\d/.test(n) ? "en " : ""}${n}` : m ? `mort${e} ${/^\d/.test(m) ? "en " : ""}${m}` : ""; };
for (const k in PERSONNES) PERSONNES[k].f = +k % 2 === 1;          // numéro impair = une femme (Monique, 1, aussi)

function cle(k) { const q = PERSONNES[k], a = annees(q); return `<button type="button" class="cle" data-p="${k}"><i>${k}</i><span>${nomDe(k)}${a ? `<small>${a}</small>` : ""}</span></button>`; }

// ---------- La fiche ----------
function fiche(k, bouger) {
  const q = PERSONNES[k], P = 2 * k, M = P + 1, li = (t, v) => v ? `<dt>${t}</dt><dd>${v}</dd>` : "";
  const vide = t => `<span class="inconnu">${t} : pas encore connu${t === "Mère" ? "e" : ""}</span>`;
  const parents = PERSONNES[P] || PERSONNES[M] ? `<div class="parents">${PERSONNES[P] ? cle(P) : vide("Père")}${PERSONNES[M] ? cle(M) : vide("Mère")}</div>` : `<span class="inconnu">Parents pas encore connus</span>`;
  const preuve = q.c === "acte" ? `Lu dans : ${q.d.map(d => `<a href="#doc-${d}">${DOCUMENTS[d].t.replace(/^[A-Z]/, c => c.toLowerCase())}</a>`).join(", ")}.` : q.c === "arbre" ? "D'après un arbre publié en ligne. À vérifier dans les registres." : "";
  const siennes = PISTES.filter(o => o.qui.includes(+k)), pistes = siennes.length ? `<p class="doute"><b>À confirmer.</b> ${siennes.map(o => `<a href="#piste-${o.id}">${o.t}</a>`).join("<br>")}</p>` : "";
  $("fiche").innerHTML = parents + `<div class="lien"></div><div class="personne"><h3 tabindex="-1">${nomDe(k)}</h3><p class="role">${role(k)}</p>
    <dl>${li(q.f ? "Née" : "Né", q.ne)}${li(q.f ? "Morte" : "Mort", q.mort)}${li("Métier", q.m)}</dl>
    ${q.t ? `<p>${q.t}</p>` : ""}${q.doute ? `<p class="doute"><b>Pas certain.</b> ${q.doute}</p>` : ""}${preuve ? `<p class="preuve">${preuve}</p>` : ""}${pistes}
    ${PERSONNES[P] || PERSONNES[M] ? `<div class="pied"><button type="button" class="ecouter" data-de="${k}" data-en="arbre">Ses ancêtres en arbre</button><button type="button" class="ecouter" data-de="${k}" data-en="cercle">En cercle</button></div>` : ""}</div>`
    + (k > 1 ? `<div class="lien"></div><div class="enfant">${cle(Math.floor(k / 2))}</div>` : "");
  if (bouger) { $("arbre").scrollIntoView(); $("fiche").querySelector("h3").focus({ preventScroll: true }); }
}
document.addEventListener("click", e => { const b = e.target.closest("[data-p]"); if (b) { if (location.hash === "#p" + b.dataset.p) fiche(+b.dataset.p, true); else location.hash = "p" + b.dataset.p; } });
// Trois adresses possibles : #p7 (une fiche), #arbre-7 et #cercle-7 (les dessins de vues.js)
function suivreAdresse() {
  const m = location.hash.match(/^#(p|arbre-|cercle-)(\d+)$/); if (!m || !PERSONNES[m[2]]) return;
  if (m[1] === "p") { montrerVue(null); fiche(+m[2], true); return; }
  montrerVue(m[1].slice(0, -1), +m[2]);
  const c = document.querySelector(".choix-vue"), r = c.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .2) c.scrollIntoView();
}
addEventListener("hashchange", suivreAdresse);
// Arrivée directe sur une adresse : on se replace une fois les polices chargées, car le texte a changé de hauteur
let touche = false; ["wheel", "touchstart", "keydown", "pointerdown"].forEach(t => addEventListener(t, () => { touche = true; }, { once: true, passive: true }));
if (location.hash) addEventListener("load", () => document.fonts.ready.then(() => { if (touche) return; const h = document.documentElement.style; h.scrollBehavior = "auto"; suivreAdresse(); setTimeout(() => { h.scrollBehavior = ""; }, 300); }));   // sans défilement doux : il s'arrêtait en route

// ---------- L'histoire, avec lecture à voix haute par l'appareil ----------
const parle = "speechSynthesis" in window;
$("chapitres").innerHTML = HISTOIRE.map((h, i) => `<article class="chapitre"><p class="an">${h.an}</p><h3>${h.titre}</h3>${h.texte.map(t => `<p>${t}</p>`).join("")}<div class="pied">${parle ? `<button type="button" class="ecouter" data-lire="${i}" aria-pressed="false">Écouter</button>` : ""}${h.qui.map(cle).join("")}</div></article>`).join("");
let lecture = 0;                                                      // chaque lecture a son numéro : la fin d'une ancienne n'éteint pas la nouvelle
function silence() { lecture++; speechSynthesis.cancel(); document.querySelectorAll("[data-lire]").forEach(b => { b.textContent = "Écouter"; b.setAttribute("aria-pressed", "false"); }); }
if (parle) {
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-lire]"); if (!b) return;
    const enCours = b.getAttribute("aria-pressed") === "true"; silence(); if (enCours) return;
    const h = HISTOIRE[b.dataset.lire], moi = lecture, mots = [h.titre + ".", ...h.texte];
    b.textContent = "Arrêter"; b.setAttribute("aria-pressed", "true");
    mots.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.lang = "fr-FR"; u.rate = .9; const v = speechSynthesis.getVoices().find(v => /^fr[-_]FR/i.test(v.lang)); if (v) u.voice = v; if (i === mots.length - 1) u.onend = () => { if (moi === lecture) silence(); }; u.onerror = () => { if (moi === lecture) silence(); }; speechSynthesis.speak(u); });
  });
  addEventListener("pagehide", () => speechSynthesis.cancel());
}

// ---------- Tout le monde ----------
const parGen = {}; Object.keys(PERSONNES).forEach(k => (parGen[Math.floor(Math.log2(k))] ||= []).push(k));
const TITRES = ["Monique", "Ses parents", "Ses grands-parents", "Ses arrière-grands-parents"];
$("generations").innerHTML = Object.keys(parGen).map(g => `<h3>${TITRES[g] || g + " générations avant elle"}</h3><div class="jetons">${parGen[g].map(cle).join("")}</div>`).join("");

// ---------- La carte : la France à gauche ; Koursk et Kharkiv sont trop loin, on les met au bord droit ----------
const xy = ([la, lo]) => [40 + (lo + 5) * 44, 30 + (51.3 - la) * 58];
const place = l => l.loin ? [870, l.nom === "Koursk" ? 160 : 290] : xy(l.ll);
const d = FRANCE.map(c => "M" + c.map(([lo, la]) => xy([la, lo]).map(v => v.toFixed(1)).join(",")).join("L") + "Z").join("");
const paris = place(LIEUX[0]), koursk = place(LIEUX.find(l => l.nom === "Koursk"));
$("carte").innerHTML = `<path class="terre" d="${d}"/><path class="voyage" d="M${koursk} Q560,40 ${paris}"/><text class="legende" x="600" y="66" text-anchor="middle">2 400 km</text>`
  + LIEUX.map((l, i) => { const [x, y] = place(l), t = { g: [-20, 10, "end"], b: [0, 46, "middle"], h: [0, -22, "middle"], d: [22, 6, "start"], gb: [-18, 38, "end"] }[l.pos] || [0, 50, "middle"];
    return `<g class="point" data-lieu="${i}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><circle class="prise" r="34"/><circle r="12"/><text x="${t[0]}" y="${t[1]}" text-anchor="${t[2]}">${l.nom}</text></g>`; }).join("");
$("noms-lieux").innerHTML = LIEUX.map((l, i) => `<button type="button" class="ecouter" data-lieu="${i}">${l.nom}</button>`).join("");
function lieu(i) {
  const l = LIEUX[i]; $("lieu").innerHTML = `<h3>${l.nom}</h3><p>${l.texte}</p><div class="pied">${l.qui.map(cle).join("")}</div>`;
  document.querySelectorAll("[data-lieu]").forEach(e => { const oui = +e.dataset.lieu === +i; e.classList.toggle("choisi", oui); if (e.tagName === "BUTTON") e.setAttribute("aria-pressed", oui); });
}
document.addEventListener("click", e => { const b = e.target.closest("[data-lieu]"); if (b) lieu(b.dataset.lieu); });

// ---------- Pistes à confirmer (rien de prouvé : cadre en pointillé) ----------
$("liste-pistes").innerHTML = PISTES.map(o => `<article class="piste" id="piste-${o.id}"><p class="force">${o.force}</p><h3>${o.t}</h3><p><b>Ce qu'on a trouvé.</b> ${o.trouve}</p><p><b>Ce qui manque.</b> ${o.manque}</p><p class="ref">${o.ref}</p><div class="pied">${o.qui.map(cle).join("")}</div></article>`).join("");

// ---------- Documents et questions ----------
$("liste-docs").innerHTML = Object.entries(DOCUMENTS).map(([k, o]) => `<li id="doc-${k}"><h3>${o.t}</h3><p class="quand">${o.quand}</p><p>${o.dit}</p><p class="ref">${o.ref}${o.l ? `. <a href="${o.l}" target="_blank" rel="noopener">Voir le registre</a>` : ""}</p></li>`).join("");
$("liste-questions").innerHTML = QUESTIONS.map(o => `<div class="question"><h3>${o.q}</h3><p>${o.r}</p></div>`).join("");

// ---------- Taille du texte, gardée dans l'appareil ----------
let taille = 0; try { taille = +localStorage.getItem("monique.taille") || 0; } catch (e) { /* navigation privée : on garde la taille normale */ }
function grossir() { const base = matchMedia("(max-width: 620px)").matches ? 125 : 137.5; document.documentElement.style.fontSize = taille ? base + taille * 12.5 + "%" : ""; }
document.querySelectorAll("[data-taille]").forEach(b => b.addEventListener("click", () => { taille = Math.max(-2, Math.min(4, taille + +b.dataset.taille)); grossir(); try { localStorage.setItem("monique.taille", taille); } catch (e) { /* idem */ } }));

grossir(); fiche(3); lieu(0); suivreAdresse();

// Service worker (PWA) : seulement en https, pas en test local
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});

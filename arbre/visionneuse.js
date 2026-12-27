/* visionneuse.js — tout document touché s'ouvre EN GRAND DANS LA PAGE (demande de Seb, 27/12/2026) : actes, extraits, photos,
   images des archives. Deux doigts, molette, double appui ou boutons pour zoomer ; un doigt pour déplacer ; glisser à gauche ou
   à droite (image entière) pour la suivante, vers le bas pour fermer ; ×, Échap ou le bouton « retour » du téléphone ferment aussi.
   Les passages surlignés (balises <i> de l'image, en %) suivent l'image. index.html appelle Visionneuse.fermer() dans popstate. */
"use strict";
window.Visionneuse = (() => {
  const IMAGE = /\.(jpe?g|png|webp)$/i, MAXI = 8;
  let d, scene, toile, img, L = [], n = 0, e = 1, x = 0, y = 0, mini = 1, l = 1, h = 1, garde = 0, dernier = 0, ou = [0, 0], geste = null;
  const doigts = new Map();
  const bouton = (nom, texte, agir, classe) => { const b = document.createElement("button"); b.type = "button"; b.textContent = texte; b.setAttribute("aria-label", nom); b.title = nom; if (classe) b.className = classe; b.onclick = agir; return b; };

  function construire() {
    d = document.getElementById("dlg-acte"); d.innerHTML = "";
    const haut = document.createElement("div"), bas = document.createElement("div"); haut.className = "vis-haut"; bas.className = "vis-bas";
    d.titre = document.createElement("b"); haut.append(d.titre, bouton("Fermer", "×", fermer, "vis-fermer"));
    scene = document.createElement("div"); scene.className = "vis-scene"; toile = document.createElement("div"); toile.className = "vis-toile"; scene.append(toile);
    d.mot = document.createElement("p"); d.mot.className = "vis-mot"; d.mot.setAttribute("role", "status"); scene.append(d.mot);
    d.avant = bouton("Image précédente", "‹", () => aller(n - 1)); d.compte = document.createElement("span"); d.apres = bouton("Image suivante", "›", () => aller(n + 1));
    d.pages = document.createElement("div"); d.pages.className = "vis-groupe"; d.pages.append(d.avant, d.compte, d.apres);
    const loupe = document.createElement("div"); loupe.className = "vis-groupe";
    d.moins = bouton("Réduire", "−", () => zoomer(e / 1.6)); d.plus = bouton("Agrandir", "+", () => zoomer(e * 1.6)); loupe.append(d.moins, bouton("Voir toute l'image", "Entière", entiere), d.plus);
    d.jaune = bouton("Montrer ou cacher le surlignage", "Surligné", () => d.jaune.setAttribute("aria-pressed", !d.classList.toggle("sans"))); d.jaune.setAttribute("aria-pressed", "true");
    bas.append(d.pages, loupe, d.jaune); d.append(haut, scene, bas);
    d.addEventListener("close", () => { scene.querySelectorAll("img").forEach((i) => i.remove()); img = null; doigts.clear(); geste = null; if (d.retour && d.retour.isConnected) d.retour.focus({ preventScroll: true }); });
    d.addEventListener("keydown", (k) => { k.stopPropagation();
      const f = { "+": () => zoomer(e * 1.6), "=": () => zoomer(e * 1.6), "-": () => zoomer(e / 1.6), "0": entiere,
        ArrowRight: () => e > mini * 1.05 ? glisser(-90, 0) : aller(n + 1), ArrowLeft: () => e > mini * 1.05 ? glisser(90, 0) : aller(n - 1),
        ArrowUp: () => glisser(0, 90), ArrowDown: () => glisser(0, -90) }[k.key];
      if (f && !k.ctrlKey && !k.metaKey) { k.preventDefault(); f(); } });
    scene.addEventListener("wheel", (k) => { k.preventDefault(); zoomer(e * Math.exp(-k.deltaY * (k.ctrlKey ? .01 : .0018)), k.clientX, k.clientY, true); }, { passive: false });
    scene.addEventListener("pointerdown", poser); scene.addEventListener("pointermove", bouger);
    for (const t of ["pointerup", "pointercancel"]) scene.addEventListener(t, lever);
    addEventListener("resize", () => { if (d.open) entiere(); });
  }

  // La place de l'image : jamais plus petite que l'écran, jamais perdue hors de l'écran
  function placer(doux) {
    const W = scene.clientWidth, H = scene.clientHeight, w = l * e, q = h * e;
    x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, x)); y = q <= H ? (H - q) / 2 : Math.min(0, Math.max(H - q, y));
    toile.style.transition = doux && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "transform .2s ease-out" : "none"; peindre();
    d.moins.disabled = e <= mini * 1.01; d.plus.disabled = e >= mini * MAXI * .99;
  }
  const peindre = () => { toile.style.transform = `translate(${x}px, ${y}px) scale(${e})`; };
  function zoomer(v, cx, cy, sec) {
    const r = scene.getBoundingClientRect(), a = (cx ?? r.left + r.width / 2) - r.left, b = (cy ?? r.top + r.height / 2) - r.top, k = Math.min(mini * MAXI, Math.max(mini, v)) / e;
    x = a - (a - x) * k; y = b - (b - y) * k; e *= k; placer(!sec);
  }
  const glisser = (a, b) => { x += a; y += b; placer(true); };
  function entiere() { if (!l || !scene.clientWidth) return; mini = Math.min(scene.clientWidth / l, scene.clientHeight / h); e = mini; x = y = 0; placer(true); }

  // Les doigts (ou la souris) : un = déplacer, deux = pincer ; un double appui agrandit là où l'on touche, puis revient
  const milieu = () => { const q = [...doigts.values()]; return q.length < 2 ? [q[0][0], q[0][1], 0] : [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2, Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1])]; };
  function poser(k) { if (k.button) return; if (k.target.closest("a")) return; scene.setPointerCapture(k.pointerId); doigts.set(k.pointerId, [k.clientX, k.clientY]);
    const seul = doigts.size === 1; geste = { m: milieu(), debut: [k.clientX, k.clientY], seul: seul && (!geste || geste.fini), bouge: false, entiere: e <= mini * 1.02, dx: 0, dy: 0 }; if (!seul) geste.seul = false; }
  function bouger(k) {
    if (!doigts.has(k.pointerId) || !geste) return; doigts.set(k.pointerId, [k.clientX, k.clientY]);
    const m = milieu(), g = geste; if (Math.hypot(k.clientX - g.debut[0], k.clientY - g.debut[1]) > 8) g.bouge = true;
    if (doigts.size > 1 && g.m[2]) { const r = scene.getBoundingClientRect(), v = Math.min(mini * MAXI, Math.max(mini * .85, e * m[2] / g.m[2])) / e;
      x = m[0] - r.left - (g.m[0] - r.left - x) * v; y = m[1] - r.top - (g.m[1] - r.top - y) * v; e *= v; toile.style.transition = "none"; peindre(); }
    else if (g.entiere && g.seul) { g.dx = m[0] - g.debut[0]; g.dy = m[1] - g.debut[1]; toile.style.transition = "none";      // image entière : on feuillette, ou on ferme vers le bas
      const c = Math.abs(g.dx) > Math.abs(g.dy); toile.style.transform = `translate(${x + (c ? g.dx : 0)}px, ${y + (c ? 0 : Math.max(0, g.dy))}px) scale(${e})`; }
    else { x += m[0] - g.m[0]; y += m[1] - g.m[1]; placer(); }
    g.m = m;
  }
  function lever(k) {
    if (!doigts.delete(k.pointerId) || !geste) return;
    if (doigts.size) { geste.m = milieu(); geste.seul = false; geste.entiere = false; return; }
    const g = geste; g.fini = true; if (k.type === "pointercancel") return placer(true);
    if (e < mini) return entiere();
    if (g.entiere && g.seul && g.bouge) { const c = Math.abs(g.dx) > Math.abs(g.dy);
      if (c && Math.abs(g.dx) > 60 && L[n - Math.sign(g.dx)]) return aller(n - Math.sign(g.dx));
      if (!c && g.dy > 110) return fermer(); return placer(true); }
    if (g.bouge || !g.seul) return placer(true);
    const t = k.timeStamp; if (t - dernier < 350 && Math.hypot(k.clientX - ou[0], k.clientY - ou[1]) < 40) { dernier = 0; e > mini * 1.05 ? entiere() : zoomer(Math.max(mini * 2.6, Math.min(1, mini * 5)), k.clientX, k.clientY); }
    else { dernier = t; ou = [k.clientX, k.clientY]; }
  }

  function aller(k) {
    if (k < 0 || k >= L.length) return; n = k; const o = L[n], moi = ++garde;
    d.titre.textContent = o.titre; d.pages.hidden = L.length < 2; d.compte.textContent = `${n + 1} / ${L.length}`; d.avant.disabled = !n; d.apres.disabled = n === L.length - 1; d.jaune.hidden = !o.zones;
    toile.innerHTML = ""; toile.style.visibility = "hidden"; img = new Image(); img.alt = o.titre; img.draggable = false; d.mot.textContent = "Chargement…";
    img.onload = () => { if (moi !== garde || !d.open) return; l = img.naturalWidth; h = img.naturalHeight; toile.style.width = l + "px"; toile.style.height = h + "px"; toile.innerHTML = ""; toile.append(img); toile.insertAdjacentHTML("beforeend", o.zones || "");
      d.mot.textContent = ""; entiere(); toile.style.transition = "none"; toile.style.visibility = ""; if (!vu) { vu = true; d.mot.textContent = matchMedia("(pointer: coarse)").matches ? "Écartez deux doigts, ou touchez deux fois, pour agrandir" : "Molette ou double clic pour agrandir"; setTimeout(() => { if (moi === garde) d.mot.textContent = ""; }, 3500); } };
    img.onerror = () => { if (moi !== garde) return; d.mot.textContent = "Cette image ne se charge pas. "; const a = document.createElement("a"); a.href = o.src; a.target = "_blank"; a.rel = "noopener"; a.textContent = "L'essayer dans un autre onglet"; d.mot.append(a); };
    img.src = o.src;
  }
  let vu = false;
  const lire = (a) => ({ src: a.href, titre: a.dataset.titre || (a.closest("figure") && a.closest("figure").querySelector("figcaption") || {}).textContent || (a.closest("li") && a.closest("li").querySelector("b") || {}).textContent || (a.querySelector("img") || {}).alt || "Document",
    zones: [...a.querySelectorAll("i")].map((i) => i.outerHTML).join("") });
  function ouvrir(a) {
    if (!d) construire();
    const famille = a.matches(".acte-image") ? a.closest(".acte-lu").querySelectorAll("a.acte-image") : a.closest("figure.photo") ? document.querySelectorAll("#panneau figure.photo a") : [a];
    L = [...famille].map(lire); d.retour = a; vu = vu || false; d.classList.remove("sans"); d.jaune.setAttribute("aria-pressed", "true"); if (!d.open) d.showModal(); aller(Math.max(0, [...famille].indexOf(a)));
  }
  function fermer() { if (!d || !d.open) return false; d.close(); return true; }
  document.addEventListener("click", (k) => {
    const a = k.target.closest && k.target.closest("#panneau a[href]"); if (!a || k.button || k.ctrlKey || k.metaKey || k.shiftKey || !window.HTMLDialogElement) return;
    if (!IMAGE.test(new URL(a.href).pathname)) return; k.preventDefault(); ouvrir(a);
  });
  return { fermer, ouvert: () => !!d && d.open, etat: () => ({ e, mini, x, y, n, sur: L.length }) };
})();

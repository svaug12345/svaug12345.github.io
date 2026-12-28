/* ============================================================
   pdf.js — UN DESSIN SVG EN PDF (v1.58.0, 28/12/2026)
   Un PDF fait de traits et de lettres, pas de points : il reste net à tous les zooms et à l'impression, on peut y
   chercher un nom, et il est léger. Rien ne sort de l'appareil, aucune bibliothèque.
   Le navigateur place lui-même chaque lettre (y compris sur les cercles) ; on recopie ces places dans le PDF.
   Les polices viennent de polices/pdf.json (fabriqué par scripts/polices_pdf.py, dépôt privé), lu au premier PDF.
   ============================================================ */
"use strict";
let policesPdf = null;
const n2 = (v) => { const s = (Math.round(v * 1000) / 1000).toString(); return s.includes("e") ? "0" : s; };
// Un tracé SVG → des opérateurs PDF (m, l, c, h). Les arcs et les courbes simples deviennent des courbes de Bézier.
function tracePdf(d) {
  const t = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || [], o = []; let i = 0, x = 0, y = 0, X = 0, Y = 0, cx = 0, cy = 0, c = "", av = "";
  const N = () => parseFloat(t[i++]), courbe = (a, b, e, f, u, v) => { o.push([a, b, e, f, u, v].map(n2).join(" ") + " c"); cx = e; cy = f; x = u; y = v; };
  while (i < t.length) {
    if (/[a-z]/i.test(t[i])) c = t[i++]; else if (c === "M") c = "L"; else if (c === "m") c = "l";
    const r = c === c.toLowerCase(), C = c.toUpperCase(), dx = r ? x : 0, dy = r ? y : 0;
    if (C === "Z") { o.push("h"); x = X; y = Y; }
    else if (C === "M") { x = N() + dx; y = N() + dy; X = x; Y = y; o.push(`${n2(x)} ${n2(y)} m`); }
    else if (C === "L" || C === "H" || C === "V") { if (C !== "V") x = N() + dx; if (C !== "H") y = N() + dy; o.push(`${n2(x)} ${n2(y)} l`); }
    else if (C === "C" || C === "S") { let a = x, b = y; if (C === "C") { a = N() + dx; b = N() + dy; } else if (/[CS]/i.test(av)) { a = 2 * x - cx; b = 2 * y - cy; } courbe(a, b, N() + dx, N() + dy, N() + dx, N() + dy); }
    else if (C === "Q" || C === "T") { let a = x, b = y; if (C === "Q") { a = N() + dx; b = N() + dy; } else if (/[QT]/i.test(av)) { a = 2 * x - cx; b = 2 * y - cy; }
      const u = N() + dx, v = N() + dy; courbe(x + (a - x) * 2 / 3, y + (b - y) * 2 / 3, u + (a - u) * 2 / 3, v + (b - v) * 2 / 3, u, v); cx = a; cy = b; }
    else if (C === "A") {
      let rx = Math.abs(N()), ry = Math.abs(N()); const ph = N() * Math.PI / 180, gr = N(), se = N(), u = N() + dx, v = N() + dy, co = Math.cos(ph), si = Math.sin(ph);
      const a = co * (x - u) / 2 + si * (y - v) / 2, b = -si * (x - u) / 2 + co * (y - v) / 2;
      if (rx && ry && (a || b)) {
        const l = a * a / rx / rx + b * b / ry / ry; if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
        const q = (gr === se ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a))), ca = q * rx * b / ry, cb = -q * ry * a / rx;
        const ox = co * ca - si * cb + (x + u) / 2, oy = si * ca + co * cb + (y + v) / 2, t0 = Math.atan2((b - cb) / ry, (a - ca) / rx); let dt = Math.atan2((-b - cb) / ry, (-a - ca) / rx) - t0;
        if (se && dt < 0) dt += 2 * Math.PI; if (!se && dt > 0) dt -= 2 * Math.PI;
        const n = Math.ceil(Math.abs(dt) / (Math.PI / 4) - 1e-9), k = 4 / 3 * Math.tan(dt / n / 4), P = (e, f) => [ox + rx * e * co - ry * f * si, oy + rx * e * si + ry * f * co];
        for (let j = 0; j < n; j++) { const s = t0 + j * dt / n, e = s + dt / n; courbe(...P(Math.cos(s) - k * Math.sin(s), Math.sin(s) + k * Math.cos(s)), ...P(Math.cos(e) + k * Math.sin(e), Math.sin(e) - k * Math.cos(e)), ...P(Math.cos(e), Math.sin(e))); }
      } else o.push(`${n2(u)} ${n2(v)} l`);
      x = u; y = v;
    } else i++;
    av = c;
  }
  return o.join("\n");
}
const ovalePdf = (x, y, a, b) => tracePdf(`M${x - a} ${y}A${a} ${b} 0 1 1 ${x + a} ${y}A${a} ${b} 0 1 1 ${x - a} ${y}Z`);
function rectPdf(x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); return r > 0 ? tracePdf(`M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`) : `${n2(x)} ${n2(y)} ${n2(w)} ${n2(h)} re`; }

async function enPdf({ svg, w, h, titre }) {
  if (!policesPdf) policesPdf = await (await fetch("polices/pdf.json?v=" + VERSION)).json();
  await document.fonts.ready;
  // Les repères du dessin changent de nom : ceux de l'écran, restés dans la page, passeraient avant eux
  const hote = document.createElement("div"); hote.setAttribute("aria-hidden", "true"); hote.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;visibility:hidden";
  const racine = document.importNode(new DOMParser().parseFromString(svg.replace(/( id="| href="#)/g, "$1pdf-"), "image/svg+xml").documentElement, true); racine.querySelectorAll("style").forEach((s) => s.remove()); hote.append(racine); document.body.append(hote);
  try {
    // La page : au moins un A1 en longueur, plus grande si la feuille l'est, sans passer la limite du format (14 400 points)
    const k = Math.min(14400 / Math.max(w, h), Math.max(2384 / Math.max(w, h), .3)), W = w * k, H = h * k, [vx, vy] = racine.getAttribute("viewBox").split(" ").map(Number);
    const inv = racine.getScreenCTM().inverse(), mat = (e) => { const m = inv.multiply(e.getScreenCTM()); return [m.a, m.b, m.c, m.d, m.e, m.f]; };
    const couleur = (c) => { const m = (c || "").match(/^rgba?\(([^)]+)\)/); if (!m) return null; const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number); return a ? { v: [r, g, b].map((q) => n2(q / 255)).join(" "), a } : null; };
    const gris = new Map(), voile = (a, b) => { const c = `${n2(a)} ${n2(b)}`; if (!gris.has(c)) gris.set(c, "G" + gris.size); return `/${gris.get(c)} gs`; }, utiles = {}, o = [`${n2(k)} 0 0 ${n2(-k)} ${n2(-vx * k)} ${n2(H + vy * k)} cm`.replace(n2(k), k.toFixed(6)).replace(n2(-k), (-k).toFixed(6)), "1 j"];
    // Deux signes que nos polices n'ont pas : l'étoile des figures et la croix des décès
    const etoile = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? .19 : .46, a = i * Math.PI / 5; return `${n2(r * Math.sin(a))} ${n2(r * Math.cos(a))} ${i ? "l" : "m"}`; }).join(" ") + " h";
    const ecrire = (e, op) => {
      const lettres = []; (function lis(n) { for (const c of n.childNodes) if (c.nodeType === 3) for (const l of c.data) lettres.push([l, n]); else if (c.nodeType === 1) lis(c); })(e);
      const liste = lettres.filter(([l], i) => !/\s/.test(l) || (i && !/\s/.test(lettres[i - 1][0]))), nb = e.getNumberOfChars(), M = mat(e), st = new Map();
      for (let i = 0; i < Math.min(nb, liste.length); i++) {
        const [l, n] = liste[i]; if (/\s/.test(l)) continue;
        if (!st.has(n)) { const s = getComputedStyle(n), g = +s.fontWeight; st.set(n, { f: couleur(s.fill), c: s.paintOrder.startsWith("stroke") ? couleur(s.stroke) : null, l: parseFloat(s.strokeWidth), t: parseFloat(s.fontSize), p: /Playwrite/.test(s.fontFamily.split(",")[0]) ? "main" : g >= 750 ? "800" : g >= 600 ? "700" : "400" }); }
        const s = st.get(n); if (!s.f) continue;
        let p, a; try { p = e.getStartPositionOfChar(i); a = e.getRotationOfChar(i) * Math.PI / 180; } catch (x) { continue; }
        const co = Math.cos(a), si = Math.sin(a), T = s.t, pose = (u, v, q) => { const X = p.x + u * co - v * si, Y = p.y + u * si + v * co, m = [co * q, si * q, si * q, -co * q];      // l'axe vertical du PDF monte
          return [M[0] * m[0] + M[2] * m[1], M[1] * m[0] + M[3] * m[1], M[0] * m[2] + M[2] * m[3], M[1] * m[2] + M[3] * m[3], M[0] * X + M[2] * Y + M[4], M[1] * X + M[3] * Y + M[5]].map((z) => n2(z)).join(" "); };
        if (l === "★" || l === "†") { const lg = e.getEndPositionOfChar(i), d = Math.hypot(lg.x - p.x, lg.y - p.y), croix = l === "†"; o.push("q", voile(s.f.a * op, 1), s.f.v + " rg", pose(d / 2, croix ? 0 : -T * .34, T) + " cm", croix ? "-.035 -.08 .07 .74 re -.16 .4 .32 .07 re" : etoile, "f Q"); continue; }
        const po = policesPdf[s.p], g = po.lettres[l] || po.lettres[l.normalize("NFD")[0]]; if (!g) continue;
        (utiles[s.p] = utiles[s.p] || new Map()).set(g[0], [l, g[1]]);
        const mot = `/F${s.p} 1 Tf ${pose(0, 0, T)} Tm <${g[0].toString(16).padStart(4, "0")}> Tj`;
        (s.dessous = s.dessous || []); (s.dessus = s.dessus || []); if (s.c) s.dessous.push(mot); s.dessus.push(mot);
      }
      for (const s of st.values()) {
        if (s.dessous && s.dessous.length) o.push("q", voile(1, s.c.a * op), `${s.c.v} RG ${n2(s.l)} w BT 1 Tr`, ...s.dessous, "ET Q");
        if (s.dessus) o.push("q", voile(s.f.a * op, 1), `${s.f.v} rg BT`, ...s.dessus, "ET Q");
      }
    };
    (function dessine(e, op) {
      const s = getComputedStyle(e), tag = e.tagName; if (s.display === "none" || /^(title|defs|style)$/.test(tag)) return;
      op *= +s.opacity; if (!op) return;
      if (tag === "text") return ecrire(e, op);
      if (tag === "g" || tag === "svg") { for (const c of e.children) dessine(c, op); return; }
      const f = couleur(s.fill), c = parseFloat(s.strokeWidth) > 0 ? couleur(s.stroke) : null, v = (n) => e[n].baseVal.value; if (!f && !c) return;
      const t = tag === "path" ? tracePdf(e.getAttribute("d") || "") : tag === "rect" ? rectPdf(v("x"), v("y"), v("width"), v("height"), v("rx")) : tag === "circle" ? ovalePdf(v("cx"), v("cy"), v("r"), v("r")) : tag === "ellipse" ? ovalePdf(v("cx"), v("cy"), v("rx"), v("ry"))
        : tag === "line" ? `${n2(v("x1"))} ${n2(v("y1"))} m ${n2(v("x2"))} ${n2(v("y2"))} l` : /^poly/.test(tag) ? tracePdf("M" + e.getAttribute("points") + (tag === "polygon" ? "Z" : "")) : ""; if (!t) return;
      const M = mat(e), tirets = s.strokeDasharray === "none" ? "" : `[${s.strokeDasharray.replace(/px|,/g, " ")}] ${parseFloat(s.strokeDashoffset) || 0} d`;
      o.push("q", voile(f ? f.a * op : 1, c ? c.a * op : 1), M.map((z) => z.toFixed(5)).join(" ") + " cm");
      if (f) o.push(f.v + " rg"); if (c) o.push(`${c.v} RG ${n2(parseFloat(s.strokeWidth))} w ${s.strokeLinecap === "round" ? 1 : 0} J ${tirets}`);
      o.push(t, f && c ? "B" : f ? "f" : "S", "Q");
    })(racine, 1);

    // Le fichier : des objets numérotés, puis la table qui dit où chacun commence
    const enc = new TextEncoder(), objets = [], serre = async (b) => (window.CompressionStream ? [new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer()), " /Filter /FlateDecode"] : [b, ""]);
    const flux = async (b, plus = "") => { const [d, f] = await serre(typeof b === "string" ? enc.encode(b) : b); return [`<< /Length ${d.length}${f}${plus} >>\nstream\n`, d, "\nendstream"]; }, ajoute = (...m) => objets.push(m);
    const u16 = (t) => [...t].map((c) => c.charCodeAt(0).toString(16).padStart(4, "0")).join(""), polices = Object.keys(utiles), base = 5, ref = polices.map((p, i) => `/F${p} ${base + i * 5} 0 R`).join(" ");
    ajoute("<< /Type /Catalog /Pages 2 0 R >>");
    ajoute("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    ajoute(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n2(W)} ${n2(H)}] /Contents 4 0 R /Resources << /Font << ${ref} >> /ExtGState << ${[...gris].map(([c, n]) => { const [a, b] = c.split(" "); return `/${n} << /ca ${a} /CA ${b} >>`; }).join(" ")} >> >> >>`);
    ajoute(...await flux(o.join("\n")));
    for (const [i, p] of polices.entries()) {
      const f = policesPdf[p], n = base + i * 5, g = [...utiles[p]].sort((a, b) => a[0] - b[0]), nom = "ARBREX+" + f.nom, ttf = Uint8Array.from(atob(f.ttf), (c) => c.charCodeAt(0)), blocs = [];
      for (let j = 0; j < g.length; j += 100) { const m = g.slice(j, j + 100); blocs.push(`${m.length} beginbfchar\n${m.map(([q, [l]]) => `<${q.toString(16).padStart(4, "0")}> <${u16(l)}>`).join("\n")}\nendbfchar`); }
      ajoute(`<< /Type /Font /Subtype /Type0 /BaseFont /${nom} /Encoding /Identity-H /DescendantFonts [${n + 1} 0 R] /ToUnicode ${n + 4} 0 R >>`);
      ajoute(`<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${nom} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${n + 2} 0 R /CIDToGIDMap /Identity /DW 500 /W [${g.map(([q, [, l]]) => `${q} [${l}]`).join(" ")}] >>`);
      ajoute(`<< /Type /FontDescriptor /FontName /${nom} /Flags 4 /FontBBox [${f.boite.join(" ")}] /ItalicAngle 0 /Ascent ${f.haut} /Descent ${f.bas} /CapHeight 650 /StemV 90 /FontFile2 ${n + 3} 0 R >>`);
      ajoute(...await flux(ttf, ` /Length1 ${ttf.length}`));
      ajoute(...await flux(`/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n${blocs.join("\n")}\nendcmap\nCMapName currentdict /CMap defineresource pop\nend\nend`));
    }
    ajoute(`<< /Title <feff${u16(titre || "L'arbre de famille")}> /Producer (baiji.fr) >>`);
    const m = [enc.encode("%PDF-1.5\n%"), new Uint8Array([226, 227, 207, 211, 10])], ou = []; let long = m[0].length + 5; const met = (b) => { const d = typeof b === "string" ? enc.encode(b) : b; m.push(d); long += d.length; };
    objets.forEach((ob, i) => { ou.push(long); met(`${i + 1} 0 obj\n`); ob.forEach(met); met("\nendobj\n"); });
    const table = long; met(`xref\n0 ${objets.length + 1}\n0000000000 65535 f \n${ou.map((q) => String(q).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size ${objets.length + 1} /Root 1 0 R /Info ${objets.length} 0 R >>\nstartxref\n${table}\n%%EOF\n`);
    return new Blob(m, { type: "application/pdf" });
  } finally { hote.remove(); }
}

/* ============================================================
   CALAGE — l'atelier où l'on règle les zones d'un lieu
   ------------------------------------------------------------
   On y déplace les coins des zones à la souris (ou au doigt), on
   ajoute ou retire des zones et des caches noirs, on désigne la
   scène principale, et on peut recaler tout l'ensemble d'un seul
   geste quand le projecteur a bougé.

   Les règles sont celles du moteur du spectacle, pour qu'un calage
   fait ici se joue exactement comme prévu :
     • une zone doit rester « convexe » (aucun coin rentrant), sinon
       l'image ne peut pas y être déformée : un geste qui la creuserait
       est simplement refusé ;
     • deux coins à moins de 3 pixels l'un de l'autre sont « le même
       coin » : ils bougent ensemble (sauf en gardant Alt) ;
     • un coin qu'on tire s'accroche à un autre coin à moins de 13 pixels
       (sauf en gardant Maj) ;
     • « Coller les coins proches » réunit les coins de zones voisines à
       moins de 30 pixels.

   Ce fichier ne s'occupe que du dessin et des gestes ; enregistrer,
   changer de lieu… c'est le rôle de regie.js, prévenu par
   « surChangement » à chaque modification.
   ============================================================ */
const Calage = (() => {

  const JUMEAUX = 3;       // pixels : en dessous, deux coins n'en font qu'un
  const AIMANT = 13;       // pixels : portée de l'accroche pendant qu'on tire un coin
  const COLLAGE = 30;      // pixels : portée de « Coller les coins proches »
  const PRISE = 30;        // pixels : jusqu'où l'on peut attraper un rond
  const CREUX = 30;        // marge de convexité (la même que dans le moteur)
  const BORD = 6;          // pixels : un coin sorti de l'écran garde son rond au bord
  const ZONES_MAX = 60;    // limite du serveur
  /* taille et place d'une nouvelle zone, en proportion de l'écran */
  const SORTES = { surface: { l: .24, h: .34 }, cache: { l: .2, h: .25 } };

  const $ = id => document.getElementById(id);

  let svg = null, data = null, L = 1, H = 1, rappels = {};
  let ouvert = false;
  /* Ce qui est choisi. z : rang de la zone dans data.zones, -1 = le mur entier, -2 = rien.
     c : numéro du coin (0 à 3), ou -1 = la zone entière. */
  let sel = { z: -2, c: -1 };
  let lies = true;              // un coin commun à plusieurs zones les déplace toutes
  let bloc = false;             // mode « recaler l'ensemble »
  let blocRef = null;           // la photo du calage à l'entrée dans ce mode (voir entrerBloc)
  let blocCadre = null;         // le cadre doré à quatre coins qu'on tire pour tout déformer
  let historique = [];          // états précédents, pour « Défaire »
  let geste = null;             // déplacement en cours

  /* ---------- Petits outils ---------- */
  const copie = o => JSON.parse(JSON.stringify(o));
  const dist = Geo.distance;
  const borne = (v, a, b) => Math.max(a, Math.min(b, v));
  const echelle = () => Math.max(1, Math.min(2, L / 1280));
  const murUtile = () => Mire.murUtile(data);
  const premier = () => (murUtile() ? -1 : 0);                      // premier rang à parcourir : le mur seulement s'il sert

  /* Les quatre coins du mur (rang -1) ou d'une zone, en pixels d'écran */
  const quadPx = i => (i < 0 ? Mire.mur(data, L, H) : data.zones[i].q).map(p => [p[0] * L, p[1] * H]);
  /* Range dans le calage un quadrilatère donné en pixels */
  function ecrireQuad(i, q) {
    const f = q.map(p => [p[0] / L, p[1] / H]);
    if (i < 0) data.wall = f; else data.zones[i].q = f;
  }
  /* Convexe = on tourne toujours du même côté en faisant le tour (haut-gauche,
     haut-droite, bas-droite, bas-gauche), avec une petite marge. */
  const convexe = q => q.every((p, i) => {
    const a = q[(i + 1) % 4], b = q[(i + 2) % 4];
    return (a[0] - p[0]) * (b[1] - a[1]) - (a[1] - p[1]) * (b[0] - a[0]) > CREUX;
  });
  /* Photo de tous les quadrilatères, en pixels : rang → 4 coins */
  function photo() {
    const m = new Map();
    for (let i = premier(); i < data.zones.length; i++) m.set(i, quadPx(i));
    return m;
  }
  /* Tous les coins de zones posés au même endroit que le coin c de la zone i */
  function jumeaux(i, c) {
    if (i < 0) return [[i, c]];
    const p = quadPx(i)[c], liste = [];
    data.zones.forEach((_, j) => quadPx(j).forEach((r, d) => { if (dist(p, r) < JUMEAUX) liste.push([j, d]); }));
    return liste;
  }
  /* Les coins que déplace un geste : la zone entière (c = -1), le coin et ses
     jumeaux, ou le coin seul (Alt, ou « coins liés » éteint). */
  function groupe(i, c, seul) {
    if (i === -2 || (i < 0 && !murUtile())) return [];
    if (c < 0) return [0, 1, 2, 3].map(d => [i, d]);
    return lies && !seul ? jumeaux(i, c) : [[i, c]];
  }
  /* Déplace un groupe de coins de (dx, dy) pixels à partir d'une photo.
     Refuse (et ne touche à rien) si une zone en sortait creusée. */
  function deplacer(base, g, dx, dy) {
    const neufs = new Map();
    for (const [i, c] of g) {
      if (!neufs.has(i)) neufs.set(i, base.get(i).map(p => [...p]));
      const p = neufs.get(i)[c]; p[0] += dx; p[1] += dy;
    }
    for (const q of neufs.values()) if (!convexe(q)) return false;
    for (const [i, q] of neufs) ecrireQuad(i, q);
    return true;
  }
  /* Le coin le plus proche du pointeur. À égalité : la zone choisie d'abord, le mur en dernier. */
  function proche(x, y) {
    let meilleur = null, note = PRISE;
    for (let i = premier(); i < data.zones.length; i++) {
      quadPx(i).forEach((p, c) => {
        const d = dist([borne(p[0], BORD, L - BORD), borne(p[1], BORD, H - BORD)], [x, y]);
        if (d >= PRISE) return;
        const n = d - (i === sel.z ? 2 : 0) + (i < 0 ? 3 : 0);
        if (n < note) { note = n; meilleur = { z: i, c }; }
      });
    }
    return meilleur;
  }
  /* La zone sous le pointeur (celle du dessus : les caches d'abord), ou -2 */
  function zoneSous(x, y) {
    const rangs = data.zones.map((_, i) => i);
    const ordre = [...rangs.filter(i => data.zones[i].k === 'cache').reverse(), ...rangs.filter(i => data.zones[i].k !== 'cache').reverse()];
    const trouve = ordre.find(i => Geo.dedans(quadPx(i), [x, y]));
    return trouve === undefined ? -2 : trouve;
  }

  /* Garde l'état actuel en mémoire avant de le modifier (pour « Défaire ») */
  function memoriser() {
    historique.push(JSON.stringify(data));
    if (historique.length > 80) historique.shift();
  }
  /* Remplace le contenu du calage SANS changer d'objet : regie.js garde
     la même référence, il voit donc aussitôt la nouvelle version. */
  function remplacer(nouveau) {
    for (const cle of Object.keys(data)) delete data[cle];
    Object.assign(data, copie(nouveau));
  }
  function signaler() {
    majPalette();
    if (rappels.surChangement) rappels.surChangement(data);
  }
  const dire = (texte, options) => { if (rappels.dire) rappels.dire(texte, options); };

  /* ============================================================
     DESSIN : la mire, puis les ronds à attraper par-dessus
     ============================================================ */
  function dessiner() {
    if (!ouvert) return;
    const choisie = sel.z >= 0 && data.zones[sel.z] ? data.zones[sel.z].id : sel.z === -1 ? 'mur' : null;
    // numéros plus petits que sur la mire : ici, c'est le mur qu'on doit voir
    Mire.dessiner(svg, data, { L, H, mode: 'grille', selection: choisie, numeroMax: 84 });
    svg.classList.toggle('bloc', bloc);
    if (bloc) { dessinerBloc(); return; }                // en mode « recaler l'ensemble », pas de ronds par zone
    const g = Mire.el('g', { class: 'poignees' }, svg), k = echelle();
    const actifs = sel.c < 0 ? [] : groupe(sel.z, sel.c);
    for (let i = premier(); i < data.zones.length; i++) {
      quadPx(i).forEach((p, c) => {
        const freres = jumeaux(i, c);
        if (freres.length > 1 && freres[0][0] !== i) return;         // un seul rond pour un coin commun : on le dessine avec la première zone
        const commun = freres.length > 1, actif = actifs.some(a => a[0] === i && a[1] === c);
        const zone = i < 0 ? null : data.zones[i];
        const teinte = commun ? '#ffffff' : !zone ? Mire.OR : zone.k === 'cache' ? '#fff3df' : Mire.couleur(zone);
        const x = borne(p[0], BORD, L - BORD).toFixed(1), y = borne(p[1], BORD, H - BORD).toFixed(1);
        Mire.el('circle', { class: 'poignee' + (commun ? ' partagee' : '') + (actif ? ' active' : ''), cx: x, cy: y, r: ((commun ? 14 : 11) * k).toFixed(1), style: `--c:${teinte}` }, g);
        Mire.el('circle', { class: 'poignee-coeur', cx: x, cy: y, r: (3.2 * k).toFixed(1), style: `--c:${teinte}` }, g);
      });
    }
  }

  /* ============================================================
     RECALER L'ENSEMBLE — quand le projecteur a bougé
     ------------------------------------------------------------
     Plutôt que de reprendre chaque coin de chaque zone, on entoure
     tout le calage d'un cadre doré. Tirer un de ses quatre coins
     déforme TOUT le calage comme une feuille qu'on étire par un
     angle (la même « homographie » que pour les zones) ; glisser
     ailleurs le déplace d'un bloc.
     On repart toujours de la photo prise à l'entrée dans le mode :
     dix petits gestes n'accumulent donc aucune erreur d'arrondi.
     ============================================================ */
  function entrerBloc() {
    if (!data.zones.length && !data.wall) data.wall = copie(Mire.mur(data, L, H));     // rien que le mur : c'est lui qu'on recale
    const pts = [];
    if (data.wall) pts.push(...data.wall);
    data.zones.forEach(z => pts.push(...z.q));
    const b = Geo.boite(pts);
    // le cadre fait le tour du calage, mais reste dans l'écran pour que ses coins soient toujours attrapables
    const x0 = Math.max(.03, b.x0), y0 = Math.max(.03, b.y0), x1 = Math.min(.97, b.x1), y1 = Math.min(.97, b.y1);
    blocRef = { x0, y0, x1, y1, points: pts.map(q => ({ q, x: q[0], y: q[1] })) };
    blocCadre = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  }
  /* Essaie de donner au cadre une nouvelle forme. Chaque point du calage garde
     sa place DANS le cadre ; si une zone en sortait creusée, on ne change rien. */
  function deformerBloc(cadre) {
    if (!convexe(cadre.map(p => [p[0] * L, p[1] * H]))) return false;
    const P = Geo.projection(cadre), r = blocRef, l = (r.x1 - r.x0) || 1, h = (r.y1 - r.y0) || 1;
    const neufs = r.points.map(pt => P((pt.x - r.x0) / l, (pt.y - r.y0) / h));
    // les points sont rangés par paquets de 4 (un quadrilatère chacun) : on vérifie chacun
    for (let i = 0; i < neufs.length; i += 4) {
      if (!convexe(neufs.slice(i, i + 4).map(p => [p[0] * L, p[1] * H]))) return false;
    }
    r.points.forEach((pt, i) => { pt.q[0] = neufs[i][0]; pt.q[1] = neufs[i][1]; });
    blocCadre = cadre;
    return true;
  }
  function dessinerBloc() {
    const g = Mire.el('g', { class: 'poignees' }, svg), cote = 26 * echelle();
    const q = blocCadre.map(p => [p[0] * L, p[1] * H]);
    Mire.el('polygon', { class: 'cadre-bloc', points: q.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') }, g);
    q.forEach(p => Mire.el('rect', { class: 'poignee-bloc', x: (p[0] - cote / 2).toFixed(1), y: (p[1] - cote / 2).toFixed(1), width: cote.toFixed(1), height: cote.toFixed(1), rx: (cote / 5).toFixed(1) }, g));
  }

  /* ============================================================
     GESTES : attraper un coin, déplacer une zone, tout recaler
     ============================================================ */
  function position(e) {
    const r = svg.getBoundingClientRect();
    return [(e.clientX - r.left) * (L / r.width), (e.clientY - r.top) * (H / r.height)];
  }

  function surAppui(e) {
    if (!ouvert || e.button > 0) return;
    const [x, y] = position(e);
    svg.setPointerCapture(e.pointerId);
    svg.focus({ preventScroll: true });                  // on quitte le champ de texte : les flèches reviennent aux coins

    if (bloc) {
      memoriser();
      // un coin du cadre doré à portée ? on ne tire que lui ; sinon c'est tout le cadre qui suit le pointeur
      let pris = -1, dMin = PRISE + 6;
      blocCadre.forEach((c, i) => { const d = dist([c[0] * L, c[1] * H], [x, y]); if (d < dMin) { dMin = d; pris = i; } });
      geste = { x, y, cadre: blocCadre.map(c => [c[0], c[1]]), coin: pris, bouge: false };
      document.body.classList.add('geste');
      return;
    }

    const coin = proche(x, y);
    if (coin) sel = coin;
    else {
      const z = zoneSous(x, y);
      sel = { z, c: -1 };
      if (z === -2) { dessiner(); majPalette(); return; }           // clic dans le vide : plus rien de choisi
    }
    memoriser();
    geste = { x, y, base: photo(), g: groupe(sel.z, sel.c, e.altKey), bouge: false };
    document.body.classList.add('geste');                // la palette s'efface le temps du geste : on voit tout le mur
    dessiner(); majPalette();
  }

  function surGlisse(e) {
    if (!geste) { if (ouvert && !bloc) svg.style.cursor = proche(...position(e)) ? 'grab' : ''; return; }
    const [x, y] = position(e);
    let dx = x - geste.x, dy = y - geste.y;
    if (geste.cadre) {                                   // recalage d'ensemble
      const cadre = geste.cadre.map((c, i) => (geste.coin < 0 || geste.coin === i ? [c[0] + dx / L, c[1] + dy / H] : [c[0], c[1]]));
      if (deformerBloc(cadre)) geste.bouge = true;
    } else {
      /* l'aimant : un coin qu'on tire vient se poser sur un autre coin tout proche (Maj : sans aimant) */
      if (sel.c >= 0 && !e.shiftKey) {
        const p = geste.base.get(sel.z)[sel.c], moi = [p[0] + dx, p[1] + dy];
        let portee = AIMANT;
        for (const [i, q] of geste.base) {
          q.forEach((c, k) => {
            if (i === sel.z || geste.g.some(a => a[0] === i && a[1] === k)) return;
            if (e.altKey && dist(c, p) < JUMEAUX) return;           // avec Alt, on s'éloigne justement de ses anciens jumeaux
            const d = dist(c, moi);
            if (d < portee) { portee = d; dx = c[0] - p[0]; dy = c[1] - p[1]; }
          });
        }
      }
      if ((dx || dy) && deplacer(geste.base, geste.g, dx, dy)) geste.bouge = true;
    }
    dessiner();
  }

  function surLacher() {
    if (!geste) return;
    document.body.classList.remove('geste');
    if (geste.bouge) signaler(); else historique.pop();   // simple clic : rien n'a changé
    geste = null;
    majPalette();
  }

  /* Le clavier, quand l'atelier est ouvert. Renvoie true si la touche a servi. */
  function touche(e) {
    if (!ouvert || e.altKey) return false;
    const fleches = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { defaire(); return true; }
    if (e.ctrlKey || e.metaKey) return false;
    if (fleches[e.key]) {
      const pas = e.shiftKey ? 10 : 1, [dx, dy] = fleches[e.key];
      if (bloc) {
        memoriser();
        if (deformerBloc(blocCadre.map(c => [c[0] + dx * pas / L, c[1] + dy * pas / H]))) { dessiner(); signaler(); } else historique.pop();
        return true;
      }
      const g = groupe(sel.z, sel.c);
      if (!g.length) return false;
      memoriser();
      if (deplacer(photo(), g, dx * pas, dy * pas)) { dessiner(); signaler(); } else historique.pop();
      return true;
    }
    if (bloc && ['+', '=', '-', '_'].includes(e.key)) {
      const facteur = (e.key === '+' || e.key === '=') ? 1.004 : 1 / 1.004;      // 0,4 % à chaque appui
      const cx = blocCadre.reduce((t, c) => t + c[0], 0) / 4, cy = blocCadre.reduce((t, c) => t + c[1], 0) / 4;
      memoriser();
      if (deformerBloc(blocCadre.map(c => [cx + (c[0] - cx) * facteur, cy + (c[1] - cy) * facteur]))) { dessiner(); signaler(); } else historique.pop();
      return true;
    }
    if (e.key === 'Delete' && sel.z >= 0 && !bloc) { supprimerZone(sel.z); return true; }
    return false;
  }

  /* ============================================================
     ACTIONS de la palette
     ============================================================ */
  function ajouter(sorte) {
    if (data.zones.length >= ZONES_MAX) { dire(`Pas plus de ${ZONES_MAX} zones par lieu.`); return; }
    memoriser();
    const S = SORTES[sorte], x = .5 - S.l / 2 + (data.zones.length % 5 - 2) * .05, y = .42 - S.h / 2;   // un peu décalée à chaque fois, pour ne pas les empiler
    data.zones.push({ id: Math.max(0, ...data.zones.map(z => z.id)) + 1, k: sorte, q: [[x, y], [x + S.l, y], [x + S.l, y + S.h], [x, y + S.h]], note: '' });
    sel = { z: data.zones.length - 1, c: -1 }; bloc = false;
    dessiner(); signaler();
  }

  function supprimerZone(i) {
    const z = data.zones[i]; if (!z) return;
    memoriser();
    data.zones.splice(i, 1);
    if (data.main === z.id) data.main = null;            // la scène principale redevient « la plus grande zone »
    sel = { z: -2, c: -1 };
    dessiner(); signaler();
    dire(z.k === 'cache' ? `Cache noir ${z.id} supprimé` : `Zone ${z.id} supprimée`, { action: 'Annuler', surAction: defaire });
  }

  function noter(i, texte) {
    const z = data.zones[i]; if (!z || z.note === texte) return;
    z.note = texte.slice(0, 80);
    dessiner(); if (rappels.surChangement) rappels.surChangement(data);
  }

  /* Réunit les coins de zones voisines à moins de 30 pixels : chaque paquet est
     ramené à sa position moyenne (sauf si une zone en sortait creusée). */
  function collerProches() {
    memoriser();
    const restants = [];
    data.zones.forEach((_, i) => [0, 1, 2, 3].forEach(c => restants.push([i, c])));
    let colles = 0;
    while (restants.length) {
      const a = restants.shift(), pa = quadPx(a[0])[a[1]], paquet = [a], zones = new Set([a[0]]);
      for (let k = 0; k < restants.length; k++) {
        const b = restants[k];
        if (!zones.has(b[0]) && dist(pa, quadPx(b[0])[b[1]]) < COLLAGE) { paquet.push(b); zones.add(b[0]); restants.splice(k--, 1); }
      }
      if (paquet.length < 2) continue;
      const P = paquet.map(([i, c]) => quadPx(i)[c]), milieu = [0, 1].map(k => P.reduce((s, p) => s + p[k], 0) / P.length);
      if (P.every(p => dist(p, milieu) < .5)) continue;                // déjà ensemble
      const avant = paquet.map(([i]) => data.zones[i].q);
      let bon = true;
      paquet.forEach(([i, c]) => { const q = quadPx(i); q[c] = [...milieu]; if (!convexe(q)) bon = false; ecrireQuad(i, q); });
      if (bon) colles++; else paquet.forEach(([i], k) => { data.zones[i].q = avant[k]; });
    }
    if (!colles) { historique.pop(); dire('Rien à coller : les coins voisins sont déjà ensemble.'); return; }
    dessiner(); signaler();
    dire(colles === 1 ? 'Un coin collé' : `${colles} coins collés`, { action: 'Annuler', surAction: defaire });
  }

  function defaire() {
    const avant = historique.pop(); if (!avant) return;
    remplacer(JSON.parse(avant));
    if (sel.z >= data.zones.length) sel = { z: -2, c: -1 };
    if (bloc) entrerBloc();                              // les points ont changé : on reprend la photo
    $('c-inspecteur').dataset.sujet = '';
    dessiner(); signaler();
  }

  /* Le résumé à coller dans une conversation avec Claude (même forme que dans l'ancienne version) */
  function pourClaude() {
    const cotes = ['haut', 'droite', 'bas', 'gauche'], vedette = Mire.principale(data, L, H), liens = [];
    data.zones.forEach((a, i) => data.zones.forEach((b, j) => {
      if (j <= i) return;
      const A = quadPx(i), B = quadPx(j);
      for (let s = 0; s < 4; s++) for (let r = 0; r < 4; r++) {
        const a1 = A[s], a2 = A[(s + 1) % 4], b1 = B[r], b2 = B[(r + 1) % 4];
        if ((dist(a1, b2) < 30 && dist(a2, b1) < 30) || (dist(a1, b1) < 30 && dist(a2, b2) < 30)) liens.push(`${cotes[s]} de ${a.id} = ${cotes[r]} de ${b.id}`);
      }
    }));
    return 'CONFIG NOEL\n' + JSON.stringify({
      ecran: [L, H], principale: vedette ? vedette.id : null,
      zones: data.zones.map((z, i) => ({ n: z.id, type: z.k === 'cache' ? 'cache noir' : 'zone', quoi: z.note || '', coins: quadPx(i).map(p => p.map(Math.round)) })),
      bords_communs: liens, mur: data.mur && data.wall ? quadPx(-1).map(p => p.map(Math.round)) : null,
    });
  }

  /* ============================================================
     PALETTE : ce qu'elle affiche selon ce qui est choisi
     ============================================================ */
  function majPalette() {
    if (!ouvert) return;
    $('c-bloc').setAttribute('aria-pressed', bloc);
    $('c-lies').setAttribute('aria-pressed', lies);
    $('c-mur').setAttribute('aria-pressed', data.mur === true);
    $('c-lies').disabled = bloc; $('c-coller').disabled = bloc || data.zones.length < 2;
    $('c-mur').disabled = bloc || !data.zones.length;    // sans aucune zone, le mur entier sert forcément
    $('c-defaire').disabled = historique.length === 0;

    const boite = $('c-inspecteur');
    const zone = sel.z >= 0 ? data.zones[sel.z] : null, vedette = Mire.principale(data, L, H);
    // on ne refait l'inspecteur que si le sujet change : sinon on effacerait ce qu'on est en train d'y taper
    const sujet = bloc ? 'bloc' : zone ? 'z' + zone.id + zone.k + (zone === vedette) : sel.z === -1 && murUtile() ? 'mur' + !!data.wall : 'rien' + (data.zones.length > 0);
    if (boite.dataset.sujet !== sujet) {
      boite.dataset.sujet = sujet;
      boite.replaceChildren();
      const texte = t => { const s = document.createElement('span'); s.textContent = t; boite.appendChild(s); return s; };
      const bouton = (libelle, picto, action, classe = '') => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'btn petit ' + classe;
        b.innerHTML = picto ? `<svg class="picto" aria-hidden="true"><use href="#${picto}"/></svg>` : '';
        b.append(libelle); b.addEventListener('click', action); boite.appendChild(b); return b;
      };
      if (bloc) {
        texte('Le projecteur a bougé ? Tire les coins du cadre doré pour ramener tout le calage d\'un seul geste, ou glisse au milieu pour le déplacer.');
      } else if (zone) {
        const cache = zone.k === 'cache', rang = sel.z;
        const p = texte(zone.id); p.className = 'pastille-zone'; p.style.setProperty('--c', cache ? '#fff3df' : Mire.couleur(zone));
        const nom = document.createElement('strong'); nom.textContent = cache ? 'Cache noir' : 'Zone ' + zone.id; boite.appendChild(nom);
        const champ = document.createElement('input');
        champ.type = 'text'; champ.maxLength = 80; champ.value = zone.note || '';
        champ.placeholder = cache ? 'Que cache-t-il ? ex. la fenêtre' : 'C\'est quoi ? ex. dessus du meuble';
        champ.setAttribute('aria-label', 'Description de la zone ' + zone.id);
        champ.addEventListener('focus', () => memoriser(), { once: true });          // une frappe se défait d'un bloc
        champ.addEventListener('input', () => noter(rang, champ.value));
        boite.appendChild(champ);
        if (!cache) {
          const b = bouton(zone === vedette ? 'Scène principale' : 'En faire la scène principale', 'i-etoile', () => { memoriser(); data.main = zone.id; dessiner(); signaler(); });
          b.setAttribute('aria-pressed', zone === vedette); b.disabled = zone === vedette;
        }
        bouton(cache ? 'Supprimer ce cache' : 'Supprimer la zone', 'i-corbeille', () => supprimerZone(rang), 'danger');
      } else if (sel.z === -1 && murUtile()) {
        const nom = document.createElement('strong'); nom.textContent = 'Mur entier'; boite.appendChild(nom);
        texte(data.zones.length ? 'Il sert en plus des zones, pour les scènes d\'ambiance et la neige.' : 'Sans zone, tout le spectacle se joue dans ce cadre.');
        if (data.wall) bouton('Remettre le mur à plat', 'i-cadre', () => { memoriser(); data.wall = null; dessiner(); signaler(); });
      } else {
        texte(data.zones.length
          ? 'Tire un rond pour déplacer un coin, ou une zone pour la déplacer en entier. Un gros rond blanc est un coin commun à plusieurs zones. Si le projecteur a bougé, « Recaler l\'ensemble » ramène tout d\'un seul geste.'
          : 'Aucune zone pour l\'instant : le spectacle occupe le cadre doré. Ajoute une zone par surface à habiller (mur, plafond, meuble), puis tire ses coins.');
      }
    }

    /* Les aides clavier, sous forme de touches : elles changent avec le mode */
    const aides = bloc
      ? [['←↑↓→', 'déplacer d\'un pixel'], ['Maj', 'dix fois plus vite'], ['+', 'agrandir'], ['−', 'rétrécir'], ['Ctrl Z', 'défaire']]
      : [['Alt', 'ne bouger qu\'une zone'], ['Maj', 'sans aimant'], ['←↑↓→', 'réglage fin'], ['Suppr', 'supprimer la zone'], ['Ctrl Z', 'défaire']];
    const ligne = $('c-aides');
    if (ligne.dataset.mode !== String(bloc)) {
      ligne.dataset.mode = String(bloc);
      ligne.replaceChildren(...aides.map(([touches, effet]) => {
        const s = document.createElement('span');
        for (const t of touches.split(' ')) { const k = document.createElement('kbd'); k.textContent = t; s.appendChild(k); }
        s.append(effet);
        return s;
      }));
    }
  }

  /* ============================================================
     OUVERTURE / FERMETURE
     ============================================================ */
  let branche = false;
  function brancher() {
    if (branche) return; branche = true;
    svg.addEventListener('pointerdown', surAppui);
    svg.addEventListener('pointermove', surGlisse);
    svg.addEventListener('pointerup', surLacher);
    svg.addEventListener('pointercancel', surLacher);
    $('c-zone').addEventListener('click', () => ajouter('surface'));
    $('c-cache').addEventListener('click', () => ajouter('cache'));
    $('c-bloc').addEventListener('click', () => { bloc = !bloc; sel = { z: -2, c: -1 }; if (bloc) entrerBloc(); dessiner(); majPalette(); });
    $('c-lies').addEventListener('click', () => { lies = !lies; dessiner(); majPalette(); });
    $('c-coller').addEventListener('click', collerProches);
    $('c-mur').addEventListener('click', () => { memoriser(); data.mur = !data.mur; sel = { z: data.mur ? -1 : -2, c: -1 }; dessiner(); signaler(); });
    $('c-defaire').addEventListener('click', defaire);
  }

  /* donnees : le calage à régler (modifié sur place) ;
     options : { L, H, surChangement(data), dire(texte, {action, surAction}) } */
  function ouvrir(element, donnees, options = {}) {
    svg = element; data = donnees; rappels = options;
    L = options.L || window.innerWidth; H = options.H || window.innerHeight;
    if (!Array.isArray(data.zones)) data.zones = [];
    ouvert = true; sel = { z: -2, c: -1 }; bloc = false; blocRef = null; historique = []; geste = null;
    $('c-inspecteur').dataset.sujet = ''; $('c-aides').dataset.mode = '';
    brancher(); dessiner(); majPalette();
  }
  function fermer() { ouvert = false; geste = null; bloc = false; document.body.classList.remove('geste'); }
  function redimensionner(l, h) { L = l; H = h; if (ouvert && bloc) entrerBloc(); dessiner(); }
  /* Après un « revenir à la version enregistrée » ou un import : on repart de ces données.
     L'état d'avant reste dans l'historique : « Défaire » y ramène. */
  function recharger(nouveau) {
    memoriser();
    remplacer(nouveau);
    sel = { z: -2, c: -1 }; bloc = false;
    $('c-inspecteur').dataset.sujet = '';
    dessiner(); signaler();
  }

  return { ouvrir, fermer, redimensionner, recharger, touche, defaire, pourClaude, get ouvert() { return ouvert; } };
})();

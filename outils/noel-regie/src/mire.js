/* ============================================================
   MIRE — dessiner les zones d'un lieu, pour vérifier le calage
   ------------------------------------------------------------
   Une « mire » est une image de réglage : ici, chaque zone est tracée
   avec son cadre de couleur, son quadrillage en perspective et son
   numéro. Projetée sur le mur, elle montre tout de suite si les zones
   tombent juste.
   Tout est dessiné en SVG (du dessin « au trait », net à toutes les
   tailles), dans un repère en pixels : 0,0 en haut à gauche.

   Ce fichier suit les mêmes règles que le moteur du spectacle :
     • le « mur entier » ne sert que s'il n'y a aucune zone, ou si on a
       demandé à le garder (réglage « mur ») ;
     • sans cadre de mur réglé à la main, le mur est une image 16:9
       centrée dans l'écran ;
     • la scène principale est la zone désignée, sinon la plus grande.
   ============================================================ */
const Mire = (() => {

  const SVG = 'http://www.w3.org/2000/svg';

  /* Une couleur par zone, d'après son numéro : toujours la même pour une
     zone donnée, sur la liste des lieux comme sur le mur. Teintes claires,
     bien distinctes sur fond noir (les mêmes que dans le moteur). */
  const COULEURS = ['#5fe3a1', '#5cc8ff', '#ff9de0', '#ffb25c', '#c3a6ff', '#e6f06a'];
  const couleur = zone => COULEURS[(((zone.id || 1) - 1) % COULEURS.length + COULEURS.length) % COULEURS.length];
  const OR = '#ffc247';

  /* Fabrique un élément SVG avec ses attributs : el('line', {x1: 0, …}) */
  function el(nom, attributs = {}, parent) {
    const e = document.createElementNS(SVG, nom);
    for (const [cle, valeur] of Object.entries(attributs)) e.setAttribute(cle, valeur);
    if (parent) parent.appendChild(e);
    return e;
  }

  const arrondi = n => Math.round(n * 10) / 10;                    // 1 chiffre après la virgule suffit
  const points = q => q.map(p => arrondi(p[0]) + ',' + arrondi(p[1])).join(' ');

  /* ---------- Les règles du moteur, redites ici ---------- */

  /* Le mur entier sert-il ? Oui s'il n'y a aucune zone, ou si on l'a demandé. */
  const murUtile = data => data.mur === true || !(data.zones && data.zones.length);

  /* Le cadre du mur, en proportion de l'écran (0..1). Sans cadre réglé à la
     main, c'est une image 16:9 centrée dans un écran de L × H. */
  function mur(data, L, H) {
    if (data.wall && murUtile(data)) return data.wall;
    const s = Math.min(L / 16, H / 9), a = (1 - 16 * s / L) / 2, b = (1 - 9 * s / H) / 2;
    return [[a, b], [1 - a, b], [1 - a, 1 - b], [a, 1 - b]];
  }

  /* La scène principale : la zone désignée ; à défaut, la plus grande. */
  function principale(data, L, H) {
    const surfaces = (data.zones || []).filter(z => z.k !== 'cache');
    const designee = surfaces.find(z => z.id === data.main);
    if (designee) return designee;
    const aire = z => Geo.aire(z.q.map(p => [p[0] * L, p[1] * H]));
    return surfaces.slice().sort((a, b) => aire(b) - aire(a))[0] || null;
  }

  /* Les lignes du quadrillage d'une zone, en un seul tracé.
     On vise des cases à peu près carrées d'environ 70 px de côté. */
  function quadrillage(q, pas = 70) {
    const { l, h } = Geo.taille(q);
    const colonnes = Math.max(2, Math.min(12, Math.round(l / pas)));
    const lignes = Math.max(2, Math.min(12, Math.round(h / pas)));
    const P = Geo.projection(q);
    let d = '';
    const trait = (a, b) => { d += `M${arrondi(a[0])} ${arrondi(a[1])}L${arrondi(b[0])} ${arrondi(b[1])}`; };
    for (let i = 1; i < colonnes; i++) trait(P(i / colonnes, 0), P(i / colonnes, 1));
    for (let j = 1; j < lignes; j++) trait(P(0, j / lignes), P(1, j / lignes));
    return d;
  }

  /* Dessine le calage « data » dans l'élément <svg>.
     options :
       L, H       taille du repère en pixels (celle de l'écran, ou d'une vignette)
       mode       'grille' (par défaut), 'cadres' (cadres seuls) ou 'aplats' (zones pleines)
       mini       true = petite vignette : ni chiffres ni quadrillage
       trace      true = les cadres se tracent à l'apparition
       selection  numéro de la zone choisie, ou 'mur', ou null
       numeroMax  taille maximale des numéros (190 par défaut) */
  function dessiner(svg, data, options = {}) {
    const { L, H, mode = 'grille', mini = false, trace = false, selection = null, numeroMax = 190 } = options;
    const zones = (data && data.zones) || [];
    const surfaces = zones.filter(z => z.k !== 'cache');
    const caches = zones.filter(z => z.k === 'cache');
    const px = q => q.map(p => [p[0] * L, p[1] * H]);            // de 0..1 vers des pixels
    const vedette = principale(data, L, H);

    svg.replaceChildren();
    svg.setAttribute('viewBox', `0 0 ${L} ${H}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.classList.toggle('m-trace', !!trace);
    svg.dataset.mode = mode;
    // sur un écran plus fin que 1280 points, les traits s'épaississent d'autant (voir regie.css)
    svg.style.setProperty('--k', mini ? 1 : Math.max(1, Math.min(2, L / 1280)).toFixed(2));

    /* Hachures des caches noirs (un motif répété) */
    const identifiant = 'hachures-' + Math.random().toString(36).slice(2, 8);
    const defs = el('defs', {}, svg);
    const motif = el('pattern', { id: identifiant, width: 10, height: 10, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    el('line', { x1: 0, y1: 0, x2: 0, y2: 10, stroke: 'rgba(255,243,223,.34)', 'stroke-width': mini ? 3 : 2 }, motif);

    /* 1. Le cadre du mur entier, s'il sert */
    if (murUtile(data)) {
      const q = px(mur(data, L, H));
      const g = el('g', { class: 'm-mur' + (selection === 'mur' ? ' m-choisie' : '') }, svg);
      el('polygon', { class: 'm-bord', points: points(q), pathLength: 1, fill: 'none', stroke: OR }, g);
      if (!mini && surfaces.length === 0) {
        el('path', { class: 'm-grille', d: quadrillage(q, 110), fill: 'none', stroke: OR }, g);
        etiquette(g, Geo.projection(q)(.5, .5), 'Mur entier', Math.min(54, Geo.taille(q).h * .16), true);
      }
    }

    /* 2. Les zones où l'on joue */
    surfaces.forEach((zone, rang) => {
      const q = px(zone.q), c = couleur(zone);
      const g = el('g', {
        class: 'm-zone' + (zone === vedette ? ' m-principale' : '') + (selection === zone.id ? ' m-choisie' : ''),
        'data-id': zone.id, style: `--c:${c};--rang:${rang}`,
      }, svg);
      el('polygon', { class: 'm-fond', points: points(q), fill: c }, g);
      if (!mini && mode === 'grille') el('path', { class: 'm-grille', d: quadrillage(q), fill: 'none', stroke: c }, g);
      el('polygon', { class: 'm-bord', points: points(q), pathLength: 1, fill: 'none', stroke: c }, g);
      if (!mini) numero(g, q, zone, zone === vedette, numeroMax);
    });

    /* 3. Les caches noirs, par-dessus : ils éteignent ce qu'ils couvrent */
    caches.forEach(zone => {
      const q = px(zone.q);
      const g = el('g', { class: 'm-cache' + (selection === zone.id ? ' m-choisie' : ''), 'data-id': zone.id }, svg);
      el('polygon', { points: points(q), fill: '#000' }, g);
      el('polygon', { class: 'm-bord', points: points(q), pathLength: 1, fill: `url(#${identifiant})`, stroke: 'rgba(255,243,223,.6)' }, g);
      if (!mini) etiquette(g, Geo.large(q).centre, zone.note ? 'Cache : ' + zone.note : 'Cache noir', 17, false);
    });
  }

  /* Le gros numéro d'une zone et, dessous, sa description.
     On le pose au point le plus au large de la zone (voir Geo.large), à une
     taille qui dépend de la place disponible : une zone étroite ou en biseau
     reçoit un petit chiffre qui reste chez elle. */
  function numero(g, q, zone, vedette, maxi) {
    const { centre, rayon } = Geo.large(q);
    const lignes = [];
    if (vedette) lignes.push('★ Scène principale');
    if (zone.note) lignes.push(zone.note);
    let taille = Math.max(16, Math.min(maxi, rayon * 1.45));
    let corps = Math.max(13, Math.min(22, taille * .2));
    // la légende ne s'écrit que si le chiffre et elle tiennent dans le rond disponible
    const hauteur = () => taille * .72 + lignes.length * corps * 1.45;
    if (lignes.length && hauteur() > rayon * 1.9) { taille *= .72; corps = Math.max(12, Math.min(22, taille * .22)); }
    const legende = lignes.length > 0 && hauteur() <= rayon * 1.9 && rayon > 34;
    // un chiffre fait environ 0,72 fois sa taille en hauteur : on centre le bloc chiffre + légende
    const haut = centre[1] - (legende ? hauteur() : taille * .72) / 2;
    const t = el('text', {
      class: 'm-num', x: arrondi(centre[0]), y: arrondi(haut + taille * .72),
      'font-size': arrondi(taille), 'text-anchor': 'middle', 'stroke-width': arrondi(Math.max(3, taille * .09)),
    }, g);
    t.textContent = zone.id;
    if (!legende) return;
    lignes.forEach((texte, i) => {
      const n = el('text', {
        class: 'm-note', x: arrondi(centre[0]), y: arrondi(haut + taille * .72 + corps * 1.45 * (i + 1) - corps * .15),
        'font-size': arrondi(corps), 'text-anchor': 'middle',
      }, g);
      n.textContent = texte;
    });
  }

  /* Un petit texte centré (cache noir, mur entier) */
  function etiquette(g, centre, texte, corps, titre) {
    const t = el('text', {
      class: titre ? 'm-num m-mot' : 'm-note', x: arrondi(centre[0]), y: arrondi(centre[1] + corps * .35),
      'font-size': arrondi(corps), 'text-anchor': 'middle', 'stroke-width': arrondi(Math.max(4, corps * .16)),
    }, g);
    t.textContent = texte;
  }

  return { dessiner, couleur, mur, murUtile, principale, COULEURS, OR, el, quadrillage };
})();

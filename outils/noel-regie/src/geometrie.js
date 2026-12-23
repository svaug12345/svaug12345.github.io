/* ============================================================
   GÉOMÉTRIE — passer d'une surface « à plat » à ce qu'on voit en perspective
   ------------------------------------------------------------
   Une zone est un quadrilatère : 4 coins [x, y], dans cet ordre :
   haut-gauche, haut-droite, bas-droite, bas-gauche.
   Les coordonnées vont de 0 à 1 (0 = bord gauche ou haut de l'écran,
   1 = bord droit ou bas) : le calage ne dépend donc pas de la résolution.
   ============================================================ */
const Geo = {

  /* Fabrique la fonction qui envoie un point (u, v) du carré 0..1 vers
     sa place dans le quadrilatère q. C'est une « homographie » : elle
     garde les lignes droites, mais resserre ce qui est loin, comme l'œil.
     (Formule classique de Paul Heckbert, 1989.) */
  projection(q) {
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
    const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3;
    const dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
    const det = dx1 * dy2 - dx2 * dy1;
    let g = 0, h = 0;
    // sx = sy = 0 : le quadrilatère est un parallélogramme, pas de perspective
    if (det !== 0 && (sx !== 0 || sy !== 0)) {
      g = (sx * dy2 - dx2 * sy) / det;
      h = (dx1 * sy - sx * dy1) / det;
    }
    const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, c = x0;
    const d = y1 - y0 + g * y1, e = y3 - y0 + h * y3, f = y0;
    return (u, v) => {
      const w = g * u + h * v + 1;
      return [(a * u + b * v + c) / w, (d * u + e * v + f) / w];
    };
  },

  /* Longueur du segment entre deux points */
  distance: (p, r) => Math.hypot(p[0] - r[0], p[1] - r[1]),

  /* Surface d'un polygone (formule « du lacet »), toujours positive */
  aire(q) {
    let s = 0;
    for (let i = 0; i < q.length; i++) {
      const [x1, y1] = q[i], [x2, y2] = q[(i + 1) % q.length];
      s += x1 * y2 - x2 * y1;
    }
    return Math.abs(s) / 2;
  },

  /* Le point p est-il à l'intérieur du polygone q ? (on compte les bords
     croisés par une demi-droite partant de p : impair = dedans) */
  dedans(q, p) {
    let dedans = false;
    for (let i = 0, j = q.length - 1; i < q.length; j = i++) {
      const [xi, yi] = q[i], [xj, yj] = q[j];
      if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) dedans = !dedans;
    }
    return dedans;
  },

  /* Le plus petit rectangle droit qui contient tous les points donnés */
  boite(points) {
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
  },

  /* Distance du point p au segment [a, b] : on cherche le point du segment
     le plus proche de p, puis on mesure. */
  distanceAuSegment(p, a, b) {
    const vx = b[0] - a[0], vy = b[1] - a[1], longueur2 = vx * vx + vy * vy;
    // t = où tombe p le long du segment : 0 = sur a, 1 = sur b (borné entre les deux)
    const t = longueur2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / longueur2)) : 0;
    return Math.hypot(p[0] - (a[0] + t * vx), p[1] - (a[1] + t * vy));
  },

  /* Le point d'un quadrilatère le plus « au large », c'est-à-dire le plus loin
     de ses quatre bords, et cette distance (le rayon du plus grand rond qu'on
     peut y poser). C'est là qu'une étiquette a le plus de place : les
     cartographes font pareil pour nommer un pays biscornu.
     Méthode simple : on essaie une grille de points et on garde le meilleur. */
  large(q) {
    const P = Geo.projection(q), PAS = 14;
    let centre = P(.5, .5), rayon = -1;
    for (let i = 1; i < PAS; i++) {
      for (let j = 1; j < PAS; j++) {
        const p = P(i / PAS, j / PAS);
        let d = Infinity;
        for (let k = 0; k < 4; k++) d = Math.min(d, Geo.distanceAuSegment(p, q[k], q[(k + 1) % 4]));
        if (d > rayon) { rayon = d; centre = p; }
      }
    }
    return { centre, rayon };
  },

  /* Largeur et hauteur « moyennes » d'un quadrilatère (moyenne des côtés opposés) */
  taille(q) {
    return {
      l: (Geo.distance(q[0], q[1]) + Geo.distance(q[3], q[2])) / 2,
      h: (Geo.distance(q[0], q[3]) + Geo.distance(q[1], q[2])) / 2,
    };
  },
};

/* Pour les tests avec Node (dans la page, cette ligne ne fait rien) */
if (typeof module !== 'undefined') module.exports = Geo;

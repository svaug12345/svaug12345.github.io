/* ============================================================
   FAUX MOTEUR — pour la MAQUETTE seulement
   ------------------------------------------------------------
   La vraie appli a un « moteur » : il joue les aventures et les
   saynètes dans les zones, et il range les lieux sur le serveur
   (noel.baiji.fr/api/configs).
   Ici on l'imite pour pouvoir essayer la nouvelle interface sans
   rien toucher au site en ligne :
     • les lieux sont trois calages d'exemple (une chambre avec
       plafond, une façade) ; tout ce qu'on enregistre ou supprime ici
       reste dans cette page et disparaît quand on la recharge ;
     • le « spectacle » est une simple neige qui tombe dans les zones.
   regie.js ne connaît que l'objet « Moteur » : le jour où on branche
   la vraie appli, seul ce fichier est remplacé.
   Pour essayer les cas particuliers, ajouter à l'adresse :
     ?lent  = le serveur met 3 secondes à répondre
     ?panne = le serveur ne répond pas
     ?vide  = aucun lieu enregistré
   ============================================================ */
const Moteur = (() => {

  const essai = new URLSearchParams(location.search);
  const copie = o => JSON.parse(JSON.stringify(o));
  const attendre = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- Les lieux (copie des vrais) ---------- */
  const CHAMBRE = {
    wall: [[0.703646, 0.275992], [0.892708, 0.2225], [0.873437, 0.401389], [0.727604, 0.699167]],
    mur: false, main: 2, ecran: [1280, 800],
    zones: [
      { id: 1, k: 'surface', note: 'mur 2', q: [[0.559063, 0.415833], [0.707604, 0.268333], [0.739896, 0.858333], [0.574688, 0.9075]] },
      { id: 2, k: 'surface', note: 'mur', q: [[0.028333, 0.225833], [0.558125, 0.415], [0.574167, 0.9075], [0.009583, 0.813333]] },
      { id: 3, k: 'surface', note: 'plafond', q: [[0.137708, 0.045], [0.707083, 0.268333], [0.558542, 0.414167], [0.028333, 0.225833]] },
      { id: 4, k: 'surface', note: '', q: [[0.707604, 0.268333], [0.806458, 0.3025], [0.835625, 0.735], [0.731042, 0.705833]] },
      { id: 5, k: 'surface', note: '', q: [[0.81125, 0.370833], [0.953333, 0.434167], [0.980937, 0.765833], [0.835625, 0.735]] },
      { id: 7, k: 'surface', note: '', q: [[0.81125, 0.370833], [0.951771, 0.25], [0.993438, 0.299167], [0.875313, 0.398333]] },
      { id: 8, k: 'surface', note: '', q: [[0.808021, 0.300833], [0.943958, 0.186667], [0.951771, 0.25], [0.813333, 0.37]] },
      { id: 9, k: 'surface', note: '', q: [[0.994583, 0.045], [0.943958, 0.186667], [0.806458, 0.3025], [0.137708, 0.045]] },
    ],
  };
  const FACADE = {
    wall: [[0.023438, 0.107659], [0.895312, 0.22], [0.915625, 0.924722], [0.005208, 0.9325]],
    mur: false, main: 2, ecran: [1280, 800],
    zones: [
      { id: 1, k: 'surface', note: '', q: [[0.013854, 0.05454], [0.203333, 0.074987], [0.200208, 0.43884], [0.006562, 0.415775]] },
      { id: 2, k: 'surface', note: '', q: [[0.487292, 0.108588], [0.939792, 0.170151], [0.950729, 0.5257], [0.490417, 0.462784]] },
      { id: 3, k: 'surface', note: '', q: [[0.006562, 0.415775], [0.950729, 0.5257], [0.950729, 0.579316], [0.008125, 0.481058]] },
      { id: 4, k: 'surface', note: '', q: [[0.008125, 0.481058], [0.162187, 0.512575], [0.150729, 0.960387], [-0.003854, 0.966667]] },
      { id: 5, k: 'surface', note: '', q: [[0.162187, 0.512575], [0.950729, 0.579316], [0.947604, 0.668438], [0.161771, 0.628319]] },
      { id: 6, k: 'surface', note: '', q: [[0.712292, 0.661994], [0.947604, 0.668438], [0.955937, 0.948051], [0.711771, 0.96]] },
      { id: 7, k: 'surface', note: '', q: [[0.161771, 0.628319], [0.712292, 0.661994], [0.711771, 0.96], [0.150729, 0.960387]] },
    ],
  };
  let configs = essai.has('vide') ? [] : [
    { nom: 'Chambre', maj: 1797697494487, data: CHAMBRE },
    { nom: 'Chambre (copie)', maj: 1797697532604, data: copie(CHAMBRE) },
    { nom: 'Façade', maj: 1797972664620, data: FACADE },
  ];

  /* Une erreur « à la manière du serveur » : un code court, et parfois la date du lieu */
  const erreur = (code, maj) => Object.assign(new Error(code), { code, maj });

  /* Mêmes règles que le serveur (voir serveur.js du Worker noel-murs) */
  const lieux = {
    async lister() {
      await attendre(essai.has('lent') ? 3000 : 250);
      if (essai.has('panne')) throw erreur('reseau');
      return copie(configs).sort((a, b) => a.nom.localeCompare(b.nom));
    },
    /* base = la date (maj) de la version qu'on avait lue ; 0 pour un nouveau lieu.
       Si le lieu a changé entre-temps, le serveur refuse : erreur « change ». */
    async enregistrer(nom, data, base = 0) {
      await attendre(200);
      if (essai.has('panne')) throw erreur('reseau');
      nom = String(nom || '').trim();
      if (!nom || nom.length > 40 || nom.startsWith('__')) throw erreur('nom');
      const texte = JSON.stringify(data);
      if (texte.length > 30000) throw erreur('taille');
      const ancien = configs.find(c => c.nom === nom);
      if (base ? (!ancien || ancien.maj !== base) : !!ancien) {
        if (ancien && JSON.stringify(ancien.data) === texte) return ancien.maj;
        throw erreur('change', ancien ? ancien.maj : 0);
      }
      if (!ancien && configs.length >= 200) throw erreur('plein');
      const maj = Math.max(Date.now(), base + 1);
      if (ancien) { ancien.data = copie(data); ancien.maj = maj; } else configs.push({ nom, maj, data: copie(data) });
      return maj;
    },
    async supprimer(nom, base) {
      await attendre(200);
      if (essai.has('panne')) throw erreur('reseau');
      const ancien = configs.find(c => c.nom === nom);
      if (ancien && ancien.maj !== base) throw erreur('change', ancien.maj);
      configs = configs.filter(c => c.nom !== nom);
    },
  };

  /* ---------- Le programme (titres relevés sur l'appli en ligne) ---------- */
  const V = (typeof VIGNETTES === 'object' && VIGNETTES) || {};
  const programme = {
    aventures: [
      { id: 'gaby', titre: 'L\'aventure de Gaby', vignette: V.gaby },
      { id: 'mamichon', titre: 'Mamichon sauve Noël', vignette: V.mamichon },
      { id: 'nanon', titre: 'Nanon 2036', vignette: V.nanon },
      { id: 'nuit', titre: 'La nuit du 24', vignette: V.nuit },
    ],
    saynetes: [
      { id: 'chut', titre: 'Chut, il dort' }, { id: 'train', titre: 'Le petit train' },
      { id: 'boules', titre: 'Boules de neige' }, { id: 'boule-a-neige', titre: 'La boule à neige' },
      { id: 'six-seven', titre: 'Six-seven' }, { id: 'speculoos', titre: 'Le spéculoos en cavale' },
      { id: 'yeux', titre: 'Des yeux dans le noir' }, { id: 'sapin', titre: 'Le sapin et le chat' },
      { id: 'rennes', titre: 'La chorale des rennes' }, { id: 'cadeaux', titre: 'Pluie de cadeaux' },
    ],
  };

  /* ---------- Les réglages gardés dans l'appareil ---------- */
  const lire = (cle, defaut) => { try { const v = localStorage.getItem('noel-maquette.' + cle); return v === null ? defaut : JSON.parse(v); } catch { return defaut; } };
  const ecrire = (cle, v) => { try { localStorage.setItem('noel-maquette.' + cle, JSON.stringify(v)); } catch {} };
  const reglages = {
    get son() { return lire('son', true); }, set son(v) { ecrire('son', !!v); },
    get musique() { return lire('musique', true); }, set musique(v) { ecrire('musique', !!v); },
    get indice() { return lire('indice', ''); }, set indice(v) { ecrire('indice', String(v)); },
  };

  /* ---------- Le spectacle de démonstration : de la neige dans les zones ---------- */
  let toile = null, image = 0, file = [], rang = 0, calage = null, fin = null, depart = 0;
  /* un tirage au sort qui donne toujours la même suite : la neige est la même à chaque fois */
  let graine = 20261224;
  const hasard = () => (graine = (graine * 16807) % 2147483647) / 2147483647;
  const flocons = Array.from({ length: 110 }, () => ({ u: hasard(), v: hasard(), vitesse: .035 + hasard() * .07, taille: 1 + hasard() * 2.2, phase: hasard() * 6.28 }));

  function dessinerImage(t) {
    image = requestAnimationFrame(dessinerImage);
    const c = toile.getContext('2d'), L = toile.width, H = toile.height, s = (t - depart) / 1000;
    c.fillStyle = '#000'; c.fillRect(0, 0, L, H);
    const surfaces = calage.zones.filter(z => z.k !== 'cache'), vedette = Mire.principale(calage, L, H);
    const scenes = surfaces.map(z => ({ q: z.q, principale: z === vedette }));
    if (Mire.murUtile(calage)) scenes.unshift({ q: Mire.mur(calage, L, H), principale: !vedette });
    const titre = file[rang].titre;
    for (const scene of scenes) {
      const q = scene.q.map(p => [p[0] * L, p[1] * H]), P = Geo.projection(q);
      c.save();
      c.beginPath(); q.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.clip();
      c.fillStyle = scene.principale ? '#0b1f3a' : '#07142a'; c.fillRect(0, 0, L, H);          // un ciel de nuit
      c.fillStyle = '#fff3df';
      for (const f of flocons) {                                                                // la neige suit la perspective de la zone
        const [x, y] = P((f.u + Math.sin(s * .6 + f.phase) * .02 + 1) % 1, (f.v + s * f.vitesse) % 1);
        c.beginPath(); c.arc(x, y, f.taille * L / 1280, 0, 6.2832); c.fill();
      }
      if (scene.principale) {
        const [x, y] = P(.5, .5), corps = Math.max(18, Geo.taille(q).h * .13);
        c.textAlign = 'center';
        c.font = `400 ${corps}px Caprasimo, Georgia, serif`; c.fillStyle = '#ffc247'; c.fillText(titre, x, y);
        c.font = `600 ${corps * .34}px "Atkinson Hyperlegible Next", sans-serif`; c.fillStyle = 'rgba(255,243,223,.75)';
        c.fillText('Maquette : la vraie scène se jouera ici', x, y + corps * .75);
      }
      c.restore();
    }
    for (const z of calage.zones.filter(z => z.k === 'cache')) {                                 // les caches éteignent ce qu'ils couvrent
      c.fillStyle = '#000'; c.beginPath(); z.q.forEach((p, i) => (i ? c.lineTo(p[0] * L, p[1] * H) : c.moveTo(p[0] * L, p[1] * H))); c.fill();
    }
  }

  /* quoi = { sorte: 'aventure' | 'saynete' | 'aventures' | 'saynetes', id } */
  function jouer(quoi, leCalage, options = {}) {
    arreter();
    calage = leCalage; fin = options.surFin || null;
    const liste = quoi.sorte.startsWith('aventure') ? programme.aventures : programme.saynetes;
    file = quoi.sorte.endsWith('s') ? liste.slice() : [liste.find(x => x.id === quoi.id) || liste[0]];
    rang = 0; depart = performance.now();
    toile = document.createElement('canvas'); toile.id = 'spectacle';
    toile.width = window.innerWidth; toile.height = window.innerHeight;
    document.body.appendChild(toile);
    image = requestAnimationFrame(dessinerImage);
  }
  /* « → » pendant le spectacle : la scène suivante, ou la fin s'il n'y en a plus */
  function suite() {
    if (!toile) return;
    if (rang + 1 < file.length) { rang++; depart = performance.now(); return; }
    const f = fin; arreter(); if (f) f();
  }
  function arreter() {
    cancelAnimationFrame(image);
    if (toile) toile.remove();
    toile = null; fin = null;
  }
  function redimensionner() { if (toile) { toile.width = window.innerWidth; toile.height = window.innerHeight; } }
  /* « ← » : revenir au chapitre d'avant (le faux moteur n'en a pas) */
  function retour() { depart = performance.now(); }

  /* Le vrai moteur met un moment à se charger (26 Mo de sons) : on l'imite avec ?lent */
  const pret = attendre(essai.has('lent') ? 6000 : 30);

  return { lieux, programme, reglages, jouer, suite, retour, arreter, redimensionner, pret, calageDeLAppareil: () => null, maquette: true };
})();

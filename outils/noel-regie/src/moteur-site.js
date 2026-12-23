/* ============================================================
   MOTEUR (site) — le pont entre la régie et le spectacle d'origine
   ------------------------------------------------------------
   Le spectacle (les 4 aventures, les saynètes, les voix et les
   bruitages : 26 Mo) reste la page d'origine, INCHANGÉE, servie à
   l'adresse /moteur. La régie la charge dans un cadre invisible
   (une <iframe>) qui occupe tout l'écran, et la pilote de l'extérieur :
     • elle lui donne le calage du lieu choisi (sa fonction applyMap) ;
     • elle lance une histoire (sa fonction play) et montre alors le cadre ;
     • elle lui transmet les touches utiles (→, ←) et l'arrête (Échap).
   Les deux pages sont à la même adresse de site : elles ont le droit de
   se parler, et partagent la même mémoire (localStorage).
   Avantage : on ne touche pas à une ligne du spectacle. En secours,
   l'ancienne présentation reste utilisable telle quelle sur /moteur.

   regie.js ne connaît que l'objet « Moteur » ; pour la maquette, le
   fichier faux-moteur.js fournit le même objet, en plus simple.
   ============================================================ */
const Moteur = (() => {

  const ADRESSE = '/moteur';          // la page d'origine
  const API = '/api/configs';         // les lieux enregistrés (base de données du site)

  let cadre = null;                   // l'<iframe>
  let M = null;                       // sa fenêtre : c'est « chez le moteur »
  let estPret = false, enScene = false, fin = null;

  /* Exécuter un bout de code chez le moteur. Ses variables (map, opt, suite…) ne sont
     pas rangées dans « window » : seul un eval fait chez lui peut les lire ou les changer. */
  const chez = code => M.eval(code);

  /* ---------- Chargement ---------- */
  const pret = new Promise((reussi, rate) => {
    const lancer = () => {
      cadre = document.createElement('iframe');
      cadre.id = 'moteur'; cadre.title = 'Le spectacle'; cadre.tabIndex = -1; cadre.setAttribute('aria-hidden', 'true');
      cadre.addEventListener('load', () => {
        try {
          M = cadre.contentWindow;
          if (typeof M.play !== 'function' || typeof M.setMode !== 'function') throw new Error('page du spectacle inattendue');
          brancher(); estPret = true; reussi();
        } catch (e) { console.error('Moteur :', e); rate(e); }
      });
      cadre.addEventListener('error', rate);
      cadre.src = ADRESSE;
      document.body.appendChild(cadre);
    };
    if (document.body) lancer(); else document.addEventListener('DOMContentLoaded', lancer);
  });

  /* Une fois le spectacle chargé : on prend les commandes */
  function brancher() {
    /* 1. Son menu et ses outils de calage restent cachés : c'est la régie qui commande */
    const style = M.document.createElement('style');
    style.textContent = '#menu,#tools,#edit{display:none!important}';
    M.document.head.appendChild(style);
    /* 2. Le plein écran est l'affaire de la régie (dans un cadre, le moteur ne mettrait que lui-même en plein écran) */
    M.full = () => {};
    /* 3. Être prévenu si le moteur s'arrête de lui-même (par exemple : une histoire a besoin
          de la 3D et le navigateur la refuse). On enveloppe sa fonction setMode. */
    const dOrigine = M.setMode;
    M.setMode = mode => {
      dOrigine(mode);
      if (mode === 'menu' && enScene) setTimeout(() => {          // un instant plus tard : son message d'erreur est alors écrit
        if (!enScene) return;
        const message = (M.document.getElementById('mmsg') || {}).textContent || '';
        const f = fin; enScene = false; fin = null;
        if (f) f(message);
      }, 0);
    };
    /* 4. Le programme : les saynètes et les affiches, tels que le moteur les connaît */
    try {
      programme.saynetes = chez('AMB.map(a => a.n)').map((titre, i) => ({ id: String(i), titre }));
      for (const a of programme.aventures) {
        const affiche = M.document.querySelector('#' + a.bouton + ' canvas');
        if (affiche && affiche.width) a.vignette = affiche.toDataURL('image/jpeg', .86);
      }
    } catch (e) { console.error('Moteur : programme', e); }
  }

  /* ---------- Le programme ---------- */
  const programme = {
    /* code = le numéro que le moteur donne à chaque histoire ; bouton = son bouton dans le menu d'origine */
    aventures: [
      { id: 'gaby', titre: 'L\'aventure de Gaby', code: -2, bouton: 'bAdv' },
      { id: 'mamichon', titre: 'Mamichon sauve Noël', code: -3, bouton: 'bMam' },
      { id: 'nanon', titre: 'Nanon 2036', code: -5, bouton: 'bNan' },
      { id: 'nuit', titre: 'La nuit du 24', code: -6, bouton: 'bVei' },
    ],
    /* liste d'attente, remplacée par celle du moteur dès qu'il est chargé */
    saynetes: ['Chut, il dort', 'Le petit train', 'Boules de neige', 'La boule à neige', 'Six-seven', 'Le spéculoos en cavale', 'Des yeux dans le noir', 'Le sapin et le chat', 'La chorale des rennes', 'Pluie de cadeaux'].map((titre, i) => ({ id: String(i), titre })),
  };

  /* ---------- Jouer ----------
     quoi = { sorte: 'aventure' | 'saynete' | 'aventures' | 'saynetes', id }
     Dans le moteur : « suite » = les histoires à enchaîner ensuite ; « ambOnly » = la seule
     saynète à jouer (-1 = toutes, au hasard). Après la dernière histoire, il passe de
     lui-même aux saynètes : le spectacle ne s'arrête que quand on le demande. */
  function jouer(quoi, calage, options = {}) {
    chez('applyMap(' + JSON.stringify(calage) + ')');             // le calage du lieu : il le range aussi dans sa mémoire
    enScene = true; fin = options.surFin || null;
    if (quoi.sorte === 'aventure') {
      const a = programme.aventures.find(x => x.id === quoi.id) || programme.aventures[0];
      chez('ambOnly=-1;suite=[];play(' + a.code + ')');
    } else if (quoi.sorte === 'aventures') {
      const codes = programme.aventures.map(a => a.code);
      chez('ambOnly=-1;suite=' + JSON.stringify(codes.slice(1)) + ';play(' + codes[0] + ')');
    } else if (quoi.sorte === 'saynete') {
      chez('suite=[];ambOnly=' + (Number(quoi.id) || 0) + ';play(-4)');
    } else {
      chez('ambOnly=-1;suite=[];play(-4)');
    }
  }
  function arreter() {
    if (!estPret) return;
    enScene = false; fin = null;
    try { chez("save();setMode('menu')"); } catch (e) { console.error('Moteur : arrêt', e); }
  }
  /* Les touches du spectacle : on les rejoue chez le moteur, qui sait quoi en faire
     (→ : chapitre ou saynète suivante ; ← : chapitre précédent). */
  function appuyer(touche) {
    if (!estPret || !enScene) return;
    M.document.body.dispatchEvent(new M.KeyboardEvent('keydown', { key: touche, bubbles: true }));
  }

  /* ---------- Les réglages (son, musique, indice) ----------
     Ce sont ceux du moteur (son objet « opt », gardé dans localStorage « noel-opt »).
     Tant qu'il n'est pas chargé, on lit et on écrit directement dans cette mémoire. */
  const lireOpt = () => { try { return Object.assign({ son: true, musique: true }, JSON.parse(localStorage.getItem('noel-opt') || '{}')); } catch { return { son: true, musique: true }; } };
  function regler(cle, valeur) {
    if (estPret) chez('opt[' + JSON.stringify(cle) + ']=' + JSON.stringify(valeur) + ';' + (cle === 'son' && !valeur ? 'hush();' : '') + 'save();buildMenu()');
    else { try { localStorage.setItem('noel-opt', JSON.stringify(Object.assign(lireOpt(), { [cle]: valeur }))); } catch { /* tant pis */ } }
  }
  const lire = cle => (estPret ? chez('opt[' + JSON.stringify(cle) + ']') : lireOpt()[cle]);
  const reglages = {
    get son() { return lire('son') !== false; }, set son(v) { regler('son', !!v); },
    get musique() { return lire('musique') !== false; }, set musique(v) { regler('musique', !!v); },
    get indice() { return lire('indice') || ''; }, set indice(v) { regler('indice', String(v).slice(0, 140)); },
  };

  /* Le calage qui servait sur cet appareil dans l'ancienne version (mémoire « noel-map ») */
  function calageDeLAppareil() { try { return JSON.parse(localStorage.getItem('noel-map')); } catch { return null; } }

  /* ---------- Les lieux enregistrés sur le serveur ----------
     GET    /api/configs                → la liste
     PUT    /api/configs/<nom>?base=…   → enregistrer (base = la date de la version qu'on avait lue, 0 pour un nouveau lieu)
     DELETE /api/configs/<nom>?base=…   → supprimer
     Le serveur refuse (« change ») si le lieu a été modifié entre-temps par quelqu'un d'autre. */
  const erreur = (code, maj) => Object.assign(new Error(code), { code, maj });
  async function appel(methode, nom, base, corps) {
    let reponse;
    try {
      reponse = await fetch(API + (nom ? '/' + encodeURIComponent(nom) + '?base=' + (base || 0) : ''), {
        method: methode, body: corps, cache: 'no-store',
        headers: corps ? { 'content-type': 'application/json' } : undefined,
        signal: AbortSignal.timeout(10000),                        // 10 secondes, pas plus : au-delà, on considère qu'il n'y a pas de réseau
      });
    } catch { throw erreur('reseau'); }
    let j = null;
    try { j = await reponse.json(); } catch { /* réponse illisible */ }
    if (reponse.ok && j) return j;
    throw erreur((j && j.erreur) || 'serveur', j && j.maj);
  }
  const lieux = {
    async lister() { return (await appel('GET')).configs || []; },
    async enregistrer(nom, data, base = 0) { return (await appel('PUT', nom, base, JSON.stringify(data))).maj; },
    async supprimer(nom, base) { await appel('DELETE', nom, base); },
  };

  /* Pour vérifier une installation (voir ?diag dans regie.js) : où en est le spectacle */
  function diagnostic() {
    if (!estPret) return 'spectacle en cours de chargement';
    try { return 'spectacle prêt · ' + chez("'mode ' + mode + ' · 3D ' + (EP && EP.gl ? 'oui' : 'non') + ' · ' + Object.keys(window.SONS || {}).length + ' sons · audio ' + (AC ? AC.state : 'pas encore lancé') + ' · zones ' + map.zones.length"); }
    catch (e) { return 'spectacle : ' + e.message; }
  }

  return { lieux, programme, reglages, jouer, arreter, suite: () => appuyer('ArrowRight'), retour: () => appuyer('ArrowLeft'), redimensionner() {}, pret, calageDeLAppareil, diagnostic, maquette: false };
})();

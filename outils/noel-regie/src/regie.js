/* ============================================================
   RÉGIE — le déroulé de l'appli, du choix du lieu au spectacle
   ------------------------------------------------------------
   Le parcours tient en deux étapes :
     1. LIEU   : où projette-t-on ? (un « lieu » = un calage enregistré)
     2. ZONES ET SCÈNE : les zones du lieu s'affichent sur le mur, en
        fond, pour vérifier que tout tombe juste ; par-dessus, la régie
        permet de retoucher le calage puis de choisir quoi jouer.
   Ce fichier ne dessine pas les zones (mire.js), ne règle pas les coins
   (calage.js) et ne joue pas les scènes (le « Moteur ») : il les fait
   travailler ensemble et s'occupe de tout ce qui se clique.

   Une règle simple pour les réglages : rien ne se perd. Tant qu'un
   calage modifié n'est pas enregistré sur le serveur, l'appareil en
   garde un « brouillon » et le signale ; on peut fermer la page sans
   risque. Enregistrer (= partager avec les autres appareils) reste un
   geste voulu ; s'il n'y a pas de réseau à ce moment-là, l'envoi part
   tout seul dès que la connexion revient.
   ============================================================ */
const Regie = (() => {

  const $ = id => document.getElementById(id);
  const copie = o => JSON.parse(JSON.stringify(o));

  /* « Sans calage » : aucune zone, et pas de cadre réglé à la main
     (le moteur joue alors dans une image 16:9 centrée dans l'écran) */
  const VIDE = { wall: null, mur: false, main: null, zones: [] };

  /* Ce que le serveur peut refuser, dit en clair */
  const SOUCIS = {
    nom: 'Ce nom ne convient pas : 40 caractères au plus.',
    contenu: 'Le serveur a refusé ce calage. Rien n\'a été enregistré.',
    taille: 'Ce calage est trop gros pour être enregistré.',
    trop: 'Trop d\'enregistrements d\'affilée : attends une minute, puis réessaie.',
    plein: 'Il y a déjà 200 lieux enregistrés : supprimes-en un d\'abord.',
    serveur: 'Le serveur a eu un problème. Ton calage reste gardé sur cet appareil : réessaie dans un instant.',
  };

  /* ---------- La mémoire de l'appareil (rien de tout ça ne part sur le serveur) ---------- */
  const memoire = {
    lire(cle, defaut = null) {
      try { const v = localStorage.getItem('noel-regie.' + cle); return v === null ? defaut : JSON.parse(v); } catch { return defaut; }
    },
    ecrire(cle, valeur) {
      try { localStorage.setItem('noel-regie.' + cle, JSON.stringify(valeur)); } catch { /* mémoire pleine ou interdite : tant pis */ }
    },
  };

  /* ---------- L'état de la régie ---------- */
  let lieux = [];               // les lieux du serveur : [{ nom, maj, data }]
  let etatListe = 'attente';    // 'attente' | 'pret' | 'panne'
  let lieu = null;              // le lieu choisi : { nom, maj } — nom null = « sans calage », maj 0 = jamais enregistré
  let calage = null;            // la copie de travail de son calage (c'est elle qu'on projette et qu'on retouche)
  let reference = null;         // la version enregistrée sur le serveur, pour savoir si on a modifié
  let ecran = 'lieux';          // 'lieux' | 'zones' | 'calage' | 'spectacle'
  let modeMire = memoire.lire('mire', 'grille');
  let programmeOuvert = false;
  let dernierJoue = null;       // la dernière scène lancée, pour y remettre le curseur au retour
  let moteurPret = false;       // le spectacle (26 Mo de sons) a-t-il fini de se charger ?

  /* Deux calages sont « les mêmes » s'ils ont cette même écriture
     (on laisse de côté la taille d'écran, qui n'est qu'une indication). */
  const forme = d => JSON.stringify({
    wall: d.wall || null, mur: d.mur === true, main: Number.isInteger(d.main) ? d.main : null,
    zones: (d.zones || []).map(z => ({ id: z.id, k: z.k === 'cache' ? 'cache' : 'surface', q: z.q, note: z.note || '' })),
  });
  const sansLieu = () => !lieu || lieu.nom === null;
  const jamaisEnregistre = () => !sansLieu() && reference === null;
  const modifie = () => !sansLieu() && (reference === null || forme(calage) !== forme(reference));

  /* Un calage lu sur le serveur, dans un fichier ou dans la mémoire est-il utilisable ?
     On ne garde que ce qu'on connaît, comme le font le serveur et le moteur. */
  const quad = q => Array.isArray(q) && q.length === 4 && q.every(p => Array.isArray(p) && p.length === 2 && p.every(v => Number.isFinite(v) && Math.abs(v) < 100));
  function assainir(d) {
    if (!d || !Array.isArray(d.zones) || d.zones.length > 60) return null;
    const zones = d.zones.filter(z => z && quad(z.q)).map(z => ({ id: z.id, k: z.k === 'cache' ? 'cache' : 'surface', q: copie(z.q), note: typeof z.note === 'string' ? z.note.slice(0, 80) : '' }));
    const pris = new Set();                                 // chaque zone doit avoir son numéro à elle, à partir de 1
    for (const z of zones) {
      if (!Number.isInteger(z.id) || z.id < 1 || pris.has(z.id)) { let n = 1; while (pris.has(n) || zones.some(y => y.id === n)) n++; z.id = n; }
      pris.add(z.id);
    }
    const propre = { wall: quad(d.wall) ? copie(d.wall) : null, mur: d.mur === true, main: Number.isInteger(d.main) ? d.main : null, zones };
    if (Array.isArray(d.ecran) && d.ecran.length === 2 && d.ecran.every(Number.isFinite)) propre.ecran = [d.ecran[0], d.ecran[1]];
    return propre;
  }

  /* ============================================================
     PETITS SERVICES : annonces, questions, écran, son
     ============================================================ */

  /* Une annonce brève en haut de l'écran, avec parfois un bouton (« Annuler ») */
  let minuteurAnnonce = 0;
  function dire(texte, options = {}) {
    $('annonce-texte').textContent = texte;
    const b = $('annonce-action');
    b.hidden = !options.action;
    b.textContent = options.action || '';
    b.onclick = () => { cacherAnnonce(); if (options.surAction) options.surAction(); };
    $('annonce').classList.add('visible');
    clearTimeout(minuteurAnnonce);
    minuteurAnnonce = setTimeout(cacherAnnonce, options.duree || (options.action ? 8000 : 4500));
  }
  function cacherAnnonce() { $('annonce').classList.remove('visible'); }

  /* Une question dans une fenêtre. Répond par une promesse :
     { choix, saisie } pour le bouton choisi, ou null si on a fermé (Échap).
     boutons : [{ texte, valeur, classe, valide (vérifie le champ), defaut (reçoit le curseur) }] */
  function demander({ titre, texte = '', champ = null, boutons }) {
    return new Promise(resoudre => {
      const fenetre = $('question'), saisie = $('q-saisie'), zone = $('q-boutons');
      $('q-titre').textContent = titre;
      $('q-texte').textContent = texte; $('q-texte').hidden = !texte;
      $('q-champ').hidden = !champ;
      $('q-erreur').textContent = ''; $('q-erreur').hidden = !champ;
      if (champ) { $('q-libelle').textContent = champ.libelle; saisie.value = champ.valeur || ''; }
      zone.replaceChildren();
      let reponse = null, parDefaut = null;
      for (const b of boutons) {
        const bouton = document.createElement('button');
        bouton.type = b.valide ? 'submit' : 'button';          // « submit » : la touche Entrée dans le champ l'actionne
        bouton.className = 'btn ' + (b.classe || '');
        bouton.textContent = b.texte;
        bouton.addEventListener('click', ev => {
          ev.preventDefault();
          if (b.valide && champ && champ.verifier) {
            const probleme = champ.verifier(saisie.value.trim());
            if (probleme) { $('q-erreur').textContent = probleme; saisie.focus(); return; }
          }
          reponse = { choix: b.valeur, saisie: champ ? saisie.value.trim() : '' };
          fenetre.close();
        });
        if (b.defaut) parDefaut = bouton;
        zone.appendChild(bouton);
      }
      fenetre.onclose = () => resoudre(reponse);
      fenetre.showModal();
      if (champ) { saisie.focus(); saisie.select(); } else (parDefaut || zone.lastElementChild).focus();
    });
  }

  /* ---------- Plein écran ----------
     Le calage n'est juste qu'en plein écran : on y passe dès qu'on choisit un lieu.
     Dans Chrome et Edge, on demande aussi à recevoir la touche Échap (sinon le
     navigateur la garde pour quitter le plein écran) : Échap veut alors toujours
     dire « revenir en arrière », et on reste en plein écran. */
  const enPleinEcran = () => !!document.fullscreenElement || (window.innerWidth >= screen.width - 1 && window.innerHeight >= screen.height - 1);
  async function pleinEcran(oui) {
    try {
      if (oui && !document.fullscreenElement && !enPleinEcran()) await document.documentElement.requestFullscreen();
      else if (!oui && document.fullscreenElement) await document.exitFullscreen();
      if (document.fullscreenElement && navigator.keyboard && navigator.keyboard.lock) navigator.keyboard.lock(['Escape']).catch(() => {});
    } catch { /* refusé (pas de geste de l'utilisateur, navigateur qui ne sait pas) : la régie le signalera */ }
  }
  function basculerPleinEcran() {
    if (document.fullscreenElement) pleinEcran(false);
    else if (enPleinEcran()) dire('Le plein écran vient du navigateur : la touche F11 en sort.');
    else if (document.documentElement.requestFullscreen) pleinEcran(true);
    else dire('Ce navigateur ne propose pas le plein écran : essaie la touche F11.');
  }

  /* Le calage a-t-il été fait pour une image d'une autre forme (16:10, 16:9…) ?
     Les coins sont notés en proportion de l'écran : même forme = même calage,
     quelle que soit la définition. On tolère 2 % d'écart. */
  function autreFormat(data, l, h) {
    const e = data && data.ecran;
    if (!e || !e[0] || !e[1]) return false;
    return Math.abs((e[0] / e[1]) / (l / h) - 1) > .02;
  }

  /* Empêcher l'écran de se mettre en veille pendant la séance (quand le navigateur le permet) */
  let verrou = null;
  async function garderAllume(oui) {
    try {
      if (oui && !verrou && navigator.wakeLock) { verrou = await navigator.wakeLock.request('screen'); verrou.addEventListener('release', () => { verrou = null; }); }
      if (!oui && verrou) { const v = verrou; verrou = null; await v.release(); }
    } catch { /* refusé : sans gravité */ }
  }

  /* Trois notes pour vérifier que l'enceinte est branchée, fabriquées par la page */
  let audio = null;
  function testerSon() {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
      [523.25, 659.25, 783.99].forEach((frequence, i) => {            // do, mi, sol
        const note = audio.createOscillator(), volume = audio.createGain(), t = audio.currentTime + i * .22;
        note.type = 'sine'; note.frequency.value = frequence;
        volume.gain.setValueAtTime(0, t);
        volume.gain.linearRampToValueAtTime(.28, t + .02);            // attaque franche…
        volume.gain.exponentialRampToValueAtTime(.001, t + .9);       // …puis la note s'éteint doucement
        note.connect(volume).connect(audio.destination);
        note.start(t); note.stop(t + 1);
      });
      dire('Trois notes viennent d\'être jouées. Rien entendu ? Vérifie l\'enceinte et le volume.');
    } catch { dire('Ce navigateur ne sait pas jouer le son de test.'); }
  }

  /* ---------- Les brouillons : les calages modifiés mais pas encore enregistrés ----------
     { nom: { base, data, quand, aEnvoyer } } — « aEnvoyer » : on a demandé à l'enregistrer,
     mais le réseau manquait ; l'envoi repartira tout seul. */
  const lireBrouillons = () => memoire.lire('brouillons', {}) || {};
  function ecrireBrouillon(aEnvoyer) {
    if (sansLieu()) return;
    const tous = lireBrouillons(), ancien = tous[lieu.nom];
    const vide = jamaisEnregistre() && forme(calage) === forme(VIDE);         // nouveau lieu resté vide : rien à garder
    if (modifie() && !vide) tous[lieu.nom] = { base: lieu.maj, data: calage, quand: Date.now(), aEnvoyer: aEnvoyer === undefined ? !!(ancien && ancien.aEnvoyer) : aEnvoyer };
    else delete tous[lieu.nom];
    const noms = Object.keys(tous).sort((a, b) => tous[b].quand - tous[a].quand);
    noms.slice(12).forEach(n => delete tous[n]);                              // on n'en garde que 12, les plus récents
    memoire.ecrire('brouillons', tous);
  }
  let minuteurBrouillon = 0;
  function garderBrouillon() { clearTimeout(minuteurBrouillon); minuteurBrouillon = setTimeout(() => ecrireBrouillon(false), 300); }
  function oublierBrouillon(nom) { const tous = lireBrouillons(); delete tous[nom]; memoire.ecrire('brouillons', tous); }

  /* Les enregistrements restés en attente faute de réseau : on les renvoie */
  let envoiEnCours = false;
  async function envoyerEnAttente() {
    if (envoiEnCours) return; envoiEnCours = true;
    try {
      const tous = lireBrouillons();
      for (const nom of Object.keys(tous)) {
        const b = tous[nom], propre = b.aEnvoyer && assainir(b.data);
        if (!propre) continue;
        try {
          const maj = await Moteur.lieux.enregistrer(nom, propre, b.base || 0);
          const connu = lieux.find(l => l.nom === nom);
          if (connu) { connu.maj = maj; connu.data = propre; } else lieux.push({ nom, maj, data: propre });
          memoire.ecrire('lieux', lieux); oublierBrouillon(nom);
          if (lieu && lieu.nom === nom && forme(calage) === forme(propre)) { lieu.maj = maj; reference = copie(propre); }
          dire('« ' + nom + ' » est parti en ligne');
        } catch (e) {
          if (e.code === 'reseau') break;                                   // toujours pas de réseau : on réessaiera
          const restes = lireBrouillons(); if (restes[nom]) { restes[nom].aEnvoyer = false; memoire.ecrire('brouillons', restes); }
          dire(e.code === 'change' ? '« ' + nom + ' » a changé en ligne entre-temps : ouvre-le pour choisir quoi garder.' : SOUCIS[e.code] || SOUCIS.serveur, { duree: 8000 });
        }
      }
    } finally { envoiEnCours = false; rafraichir(); }
  }

  /* ============================================================
     D'UN ÉCRAN À L'AUTRE
     ============================================================ */
  function montrer(nom, options = {}) {
    ecran = nom;
    $('ecran-lieux').hidden = nom !== 'lieux';
    $('ecran-zones').hidden = nom !== 'zones';
    $('ecran-calage').hidden = nom !== 'calage';
    document.body.dataset.ecran = nom;
    document.body.classList.toggle('en-scene', nom === 'spectacle');
    document.body.classList.remove('regie-cachee', 'commandes', 'souris-au-repos'); $('b-montrer').hidden = true;
    document.title = (lieu && lieu.nom ? lieu.nom + ' · ' : '') + 'Noël sur les murs';
    garderAllume(nom !== 'lieux');
    majEtapes(); majBascules();
    if (nom === 'lieux') { dessinerLieux(); viser($('lieux').querySelector('.lieu')); $('ecran-lieux').scrollTop = 0; }
    if (nom === 'zones') { dessinerMire(options.trace); majRegie(); ouvrirProgramme(false); viser($('b-choisir')); }
  }
  /* Donner le curseur du clavier à un élément */
  function viser(element) { if (element) element.focus(); }

  /* Le fil des étapes, en haut : « 1 Lieu — 2 Zones et scène » */
  function majEtapes() {
    const un = $('etape-lieu'), deux = $('etape-scene');
    const choisi = ecran !== 'lieux' && lieu;
    un.querySelector('.nom').textContent = choisi ? (lieu.nom === null ? 'Sans calage' : lieu.nom) : 'Lieu';
    un.classList.toggle('faite', !!choisi);
    un.title = choisi ? 'Changer de lieu (Échap)' : '';
    if (ecran === 'lieux') un.setAttribute('aria-current', 'step'); else un.removeAttribute('aria-current');
    if (ecran === 'zones') deux.setAttribute('aria-current', 'step'); else deux.removeAttribute('aria-current');
  }

  /* Les trois interrupteurs du bandeau : ils disent l'état, pas l'action */
  function majBascules() {
    const son = !!Moteur.reglages.son, musique = !!Moteur.reglages.musique, plein = enPleinEcran();
    $('b-son').setAttribute('aria-pressed', son); $('b-son').querySelector('span').textContent = son ? 'Son : oui' : 'Son : coupé';
    $('b-musique').setAttribute('aria-pressed', musique); $('b-musique').querySelector('span').textContent = musique ? 'Musique : oui' : 'Musique : coupée';
    $('b-plein').setAttribute('aria-pressed', plein); $('b-plein').querySelector('span').textContent = plein ? 'Plein écran : oui' : 'Plein écran : non';
  }
  function basculerSon() { Moteur.reglages.son = !Moteur.reglages.son; majBascules(); if (ecran === 'spectacle') dire(Moteur.reglages.son ? 'Son remis' : 'Son coupé', { duree: 1800 }); }

  /* ============================================================
     ÉCRAN 1 — LES LIEUX
     ============================================================ */
  async function chargerLieux() {
    etatListe = 'attente';
    if (ecran === 'lieux') dessinerLieux();
    try { lieux = await Moteur.lieux.lister(); etatListe = 'pret'; memoire.ecrire('lieux', lieux); }
    catch { etatListe = 'panne'; lieux = memoire.lire('lieux', []) || []; }      // pas de réseau : la liste gardée la dernière fois
    reprendreCalageDeLAppareil();
    if (ecran === 'lieux') { dessinerLieux(); if (document.activeElement === document.body) viser($('lieux').querySelector('.lieu')); }
    if (etatListe === 'pret') envoyerEnAttente();
  }

  /* Passage depuis l'ancienne version : le calage qui servait sur CET appareil n'avait
     pas forcément de nom. S'il ne correspond à aucun lieu connu, on le range une fois
     pour toutes dans la liste, pour qu'il ne se perde pas. */
  function reprendreCalageDeLAppareil() {
    if (etatListe !== 'pret' || memoire.lire('repris')) return;
    memoire.ecrire('repris', true);
    const propre = assainir(Moteur.calageDeLAppareil && Moteur.calageDeLAppareil());
    if (!propre || !propre.zones.length) return;
    const tous = lireBrouillons();
    if (lieux.some(l => assainir(l.data) && forme(assainir(l.data)) === forme(propre))) return;
    if (Object.values(tous).some(b => assainir(b.data) && forme(assainir(b.data)) === forme(propre))) return;
    let nom = 'Calage de cet appareil';
    for (let i = 2; lieux.some(l => l.nom === nom) || tous[nom]; i++) nom = 'Calage de cet appareil (' + i + ')';
    tous[nom] = { base: 0, data: propre, quand: Date.now(), aEnvoyer: false };
    memoire.ecrire('brouillons', tous);
  }

  /* La liste affichée : les lieux du serveur, plus ceux créés ici et pas encore enregistrés.
     Le dernier utilisé vient en premier (c'est presque toujours lui qu'on veut), puis les plus récemment calés. */
  function listeAffichee() {
    const brouillons = lireBrouillons(), dernier = memoire.lire('dernier');
    const liste = lieux.map(l => ({ nom: l.nom, maj: l.maj, data: l.data, attente: brouillons[l.nom] }));
    for (const nom of Object.keys(brouillons)) {
      if (!liste.some(l => l.nom === nom) && assainir(brouillons[nom].data)) liste.push({ nom, maj: 0, data: brouillons[nom].data, jamais: true, attente: brouillons[nom], quand: brouillons[nom].quand });
    }
    return liste.sort((a, b) => (b.nom === dernier) - (a.nom === dernier) || (b.maj || b.quand || 0) - (a.maj || a.quand || 0));
  }

  /* « calé aujourd'hui », « calé hier », « calé le 20 déc. » */
  function dateCalage(ms) {
    if (!ms) return '';
    const jour = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const ecart = Math.round((jour(new Date()) - jour(new Date(ms))) / 86400000);
    if (ecart === 0) return 'calé aujourd\'hui';
    if (ecart === 1) return 'calé hier';
    return 'calé le ' + new Date(ms).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  }
  function compteZones(data) {
    const zones = data.zones || [], caches = zones.filter(z => z.k === 'cache').length, surfaces = zones.length - caches;
    const morceaux = [surfaces === 0 ? 'Mur entier' : surfaces === 1 ? '1 zone' : surfaces + ' zones'];
    if (caches) morceaux.push(caches === 1 ? '1 cache noir' : caches + ' caches noirs');
    return morceaux.join(', ');
  }

  /* Fabrique un élément avec sa classe et son texte : creer('span', 'nom', 'Salon') */
  function creer(balise, classe = '', texte = '') {
    const e = document.createElement(balise);
    if (classe) e.className = classe;
    if (texte) e.textContent = texte;
    return e;
  }
  const picto = (nom, plein = false) => { const s = creer('span'); s.innerHTML = `<svg class="picto${plein ? ' plein' : ''}" aria-hidden="true"><use href="#${nom}"/></svg>`; return s.firstChild; };

  function dessinerLieux() {
    const boite = $('lieux'), etat = $('etat-lieux');
    boite.replaceChildren();
    etat.classList.remove('souci'); $('b-relire').hidden = true;

    if (etatListe === 'attente') {
      etat.textContent = 'Lecture des lieux enregistrés…';
      for (let i = 0; i < 3; i++) boite.appendChild(creer('div', 'lieu attente'));
      return;
    }
    const liste = listeAffichee(), dernier = memoire.lire('dernier');
    if (etatListe === 'panne') {
      etat.classList.add('souci'); $('b-relire').hidden = false;
      etat.textContent = liste.length
        ? 'Pas de connexion : voici les lieux gardés par cet appareil. Tu peux projeter ; les enregistrements partiront en ligne au retour du réseau.'
        : 'Pas de connexion, la liste des lieux n\'a pas pu être lue. Vérifie le réseau, puis relis la liste.';
    } else {
      etat.textContent = liste.length
        ? 'Choisis le lieu : ses zones s\'afficheront sur le mur pour vérifier le calage.'
        : 'Aucun lieu enregistré pour l\'instant. Crée le premier, ou projette sans calage.';
    }

    liste.forEach((l, rang) => {
      const caseLieu = creer('div', 'case');
      const carte = creer('button', 'lieu'); carte.type = 'button';
      /* le plan miniature : les mêmes zones, aux mêmes couleurs que sur le mur */
      const plan = creer('span', 'plan'), e = l.data.ecran && l.data.ecran[0] && l.data.ecran[1] ? l.data.ecran : [16, 10];
      plan.style.aspectRatio = e[0] + ' / ' + e[1];
      const dessin = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      plan.appendChild(dessin);
      Mire.dessiner(dessin, assainir(l.data) || VIDE, { L: e[0], H: e[1], mini: true });
      carte.appendChild(plan);
      if (rang < 9) carte.appendChild(creer('kbd', 'touche', String(rang + 1)));
      if (l.nom === dernier) carte.appendChild(creer('span', 'dernier', 'Dernier utilisé'));
      const textes = creer('span', 'textes');
      textes.appendChild(creer('span', 'nom', l.nom));
      textes.appendChild(creer('span', 'meta', [compteZones(l.data), dateCalage(l.maj)].filter(Boolean).join(', ')));
      /* (la forme de l'écran n'est vérifiée qu'à l'étape suivante, une fois en plein écran : c'est là qu'elle compte) */
      const alerte = l.attente && l.attente.aEnvoyer ? 'Partira en ligne au retour du réseau'
        : l.jamais ? 'Pas encore enregistré' : l.attente ? 'Réglages pas encore enregistrés' : '';
      if (alerte) { const s = creer('span', 'souci'); s.append(picto('i-attention'), alerte); textes.appendChild(s); }
      carte.appendChild(textes);
      carte.addEventListener('click', () => choisirLieu(l));
      carte.addEventListener('keydown', ev => { if (ev.key === 'Delete') { ev.preventDefault(); supprimerLieu(l); } });
      caseLieu.appendChild(carte);
      const corbeille = creer('button', 'lieu-menu'); corbeille.type = 'button';
      corbeille.title = 'Supprimer ce lieu (Suppr)'; corbeille.setAttribute('aria-label', 'Supprimer le lieu ' + l.nom);
      corbeille.appendChild(picto('i-corbeille'));
      corbeille.addEventListener('click', () => supprimerLieu(l));
      caseLieu.appendChild(corbeille);
      boite.appendChild(caseLieu);
    });

    const nouveau = creer('button', 'lieu nouveau'); nouveau.type = 'button'; nouveau.id = 'b-nouveau';
    const rond = creer('span', 'plus'); rond.appendChild(picto('i-plus'));
    nouveau.append(rond, creer('span', 'nom', 'Nouveau lieu'), creer('span', 'meta', 'Caler un autre mur'), creer('kbd', 'touche', 'N'));
    nouveau.addEventListener('click', () => nouveauLieu());
    boite.appendChild(nouveau);
  }

  /* On entre dans un lieu : sa copie de travail, puis l'écran des zones (en plein écran) */
  function choisirLieu(l) {
    const propre = assainir(l.data);
    if (!propre) { dire('Ce lieu est illisible : son calage est abîmé.'); return; }
    pleinEcran(true);
    lieu = { nom: l.nom, maj: l.maj };
    reference = l.jamais ? null : propre;
    calage = copie(propre);
    const brouillon = lireBrouillons()[l.nom], repris = brouillon && assainir(brouillon.data);
    if (repris && (l.jamais || forme(repris) !== forme(propre))) {
      calage = repris;
      if (!l.jamais) { lieu.maj = brouillon.base || l.maj; dire('Tes réglages pas encore enregistrés ont été repris.', { duree: 6000 }); }
    }
    memoire.ecrire('dernier', l.nom);
    montrer('zones', { trace: true });
  }

  function sansCalage() {
    pleinEcran(true);
    lieu = { nom: null, maj: 0 }; reference = null;
    calage = copie(VIDE);
    montrer('zones', { trace: true });
  }

  /* Vérifie un nom de lieu ; renvoie le problème en clair, ou '' si tout va bien */
  function verifierNom(nom, saufLui = null) {
    if (!nom) return 'Donne un nom à ce lieu.';
    if (nom.length > 40) return 'Trop long : 40 caractères au plus.';
    if (nom.startsWith('__')) return 'Un nom ne peut pas commencer par deux tirets bas.';
    if (nom !== saufLui && listeAffichee().some(l => l.nom === nom)) return 'Ce nom est déjà pris par un autre lieu.';
    return '';
  }

  /* Nouveau lieu : on lui donne un nom, puis on ouvre l'atelier de calage.
     Rien n'est créé sur le serveur avant le premier enregistrement. */
  async function nouveauLieu() {
    const r = await demander({
      titre: 'Nouveau lieu',
      texte: 'Donne-lui un nom que toute la famille reconnaîtra, par exemple « Salon » ou « Façade ». Tu régleras ses zones juste après.',
      champ: { libelle: 'Nom du lieu', verifier: nom => verifierNom(nom) },
      boutons: [{ texte: 'Annuler', valeur: null, classe: 'discret' }, { texte: 'Caler ce lieu', valeur: 'oui', classe: 'principal', valide: true }],
    });
    if (!r || r.choix !== 'oui') return;
    pleinEcran(true);
    lieu = { nom: r.saisie, maj: 0 }; reference = null;
    calage = copie(VIDE);
    memoire.ecrire('dernier', lieu.nom);
    ouvrirCalage();
  }

  async function supprimerLieu(l) {
    const r = await demander({
      titre: 'Supprimer « ' + l.nom + ' » ?',
      texte: l.jamais ? 'Ce lieu n\'a jamais été enregistré : ses réglages seront oubliés.' : 'Il disparaîtra de la liste sur tous les appareils.',
      boutons: [{ texte: 'Garder', valeur: null, defaut: true }, { texte: 'Supprimer', valeur: 'oui', classe: 'danger' }],
    });
    if (!r || r.choix !== 'oui') return;
    if (!l.jamais) {
      try { await Moteur.lieux.supprimer(l.nom, l.maj); }
      catch (e) {
        if (e.code === 'change') { dire('« ' + l.nom + ' » vient d\'être modifié ailleurs : la liste a été relue, rien n\'est supprimé.'); chargerLieux(); }
        else dire(e.code === 'reseau' ? 'Pas de connexion : rien n\'a été supprimé.' : SOUCIS[e.code] || SOUCIS.serveur);
        return;
      }
      lieux = lieux.filter(x => x.nom !== l.nom); memoire.ecrire('lieux', lieux);
    }
    const garde = lireBrouillons()[l.nom];
    oublierBrouillon(l.nom);
    dessinerLieux(); viser($('lieux').querySelector('.lieu'));
    dire('« ' + l.nom + ' » supprimé', {
      action: 'Annuler',
      surAction: async () => {                                  // on le remet tel qu'il était
        try {
          if (garde) { const tous = lireBrouillons(); tous[l.nom] = garde; memoire.ecrire('brouillons', tous); }
          if (!l.jamais) { const maj = await Moteur.lieux.enregistrer(l.nom, l.data, 0); lieux.push({ nom: l.nom, maj, data: l.data }); memoire.ecrire('lieux', lieux); }
          if (ecran === 'lieux') dessinerLieux();
          dire('« ' + l.nom + ' » est revenu');
        } catch (e) { dire(e.code === 'reseau' ? 'Pas de connexion : impossible de le remettre pour l\'instant.' : SOUCIS[e.code] || SOUCIS.serveur); }
      },
    });
  }

  /* ============================================================
     ÉCRAN 2 — LES ZONES DERRIÈRE, LA RÉGIE DEVANT
     ============================================================ */
  function dessinerMire(trace = false) {
    Mire.dessiner($('mire'), calage, { L: window.innerWidth, H: window.innerHeight, mode: modeMire, trace });
  }

  const NOMS_MIRE = { grille: 'Mire : grille', cadres: 'Mire : cadres seuls', aplats: 'Mire : zones pleines' };
  function changerMire() {
    const modes = Object.keys(NOMS_MIRE);
    modeMire = modes[(modes.indexOf(modeMire) + 1) % modes.length];
    memoire.ecrire('mire', modeMire);
    dessinerMire(); majRegie();
  }

  /* La tête de la régie : le lieu, ce qu'il contient, et ce qui reste à régler */
  function majRegie() {
    if (!lieu || !calage) return;
    const vedette = Mire.principale(calage, window.innerWidth, window.innerHeight);
    $('r-nom').textContent = sansLieu() ? 'Sans calage' : lieu.nom;
    $('r-meta').textContent = sansLieu() ? 'Le spectacle occupe une image 16:9 au milieu de l\'écran.'
      : compteZones(calage) + (vedette ? ', scène principale : zone ' + vedette.id : '') + '.';
    $('b-mire-texte').textContent = NOMS_MIRE[modeMire] || NOMS_MIRE.grille;
    $('b-ajuster').lastChild.textContent = sansLieu() ? 'Caler ce mur' : 'Ajuster le calage';

    /* Ce qui reste à régler avant de projeter. Quand tout va bien, la liste est vide et ne prend aucune place. */
    const liste = $('r-controles'); liste.replaceChildren();
    const alerte = texte => { const li = creer('li', 'controle'); li.append(picto('i-attention'), texte); liste.appendChild(li); };
    const action = (texte, faire) => { const li = creer('li'), b = creer('button', 'controle'); b.type = 'button'; b.append(picto('i-attention'), texte); b.addEventListener('click', faire); li.appendChild(b); liste.appendChild(li); };

    if (!enPleinEcran()) action('Fenêtre réduite, les zones sont décalées : passer en plein écran', () => pleinEcran(true));
    /* la forme de l'image n'a de sens qu'en plein écran : dans une fenêtre, elle est forcément différente */
    else if (!sansLieu() && autreFormat(calage, window.innerWidth, window.innerHeight)) {
      alerte(`Calé pour une image ${calage.ecran[0]} × ${calage.ecran[1]}, celle-ci fait ${window.innerWidth} × ${window.innerHeight} : les zones peuvent être décalées`);
    }
    if (modifie()) action(jamaisEnregistre() ? 'Lieu pas encore enregistré : l\'enregistrer' : 'Calage modifié, pas encore enregistré : l\'enregistrer', () => enregistrer());
  }

  /* Le programme se déplie depuis la régie ; replié, il ne doit plus recevoir le curseur (inert) */
  function ouvrirProgramme(oui, cible = null) {
    programmeOuvert = oui;
    $('regie').classList.toggle('ouverte', oui);
    $('programme').inert = !oui;
    const b = $('b-choisir');
    b.setAttribute('aria-expanded', oui);
    b.classList.toggle('principal', !oui);                       // ouvert, ce sont les scènes qui deviennent l'action principale
    $('b-choisir-texte').textContent = oui ? 'Replier le programme' : 'Choisir la scène';
    $('b-choisir-picto').setAttribute('href', oui ? '#i-chevron-bas' : '#i-chevron-haut');
    if (oui) viser((cible && !cible.disabled && cible) || $('aventures').querySelector('button:not(:disabled)') || b);
  }

  /* Remplit le programme d'après ce que le moteur sait jouer. Refait quand le moteur a fini de se charger. */
  function construireProgramme() {
    const aventures = $('aventures'), saynetes = $('saynetes');
    aventures.replaceChildren(); saynetes.replaceChildren();
    for (const a of Moteur.programme.aventures) {
      const b = creer('button', 'aventure'); b.type = 'button'; b.dataset.sorte = 'aventure'; b.dataset.id = a.id;
      const image = creer('img'); image.alt = ''; image.decoding = 'async';
      if (a.vignette) image.src = a.vignette; else image.hidden = true;
      b.append(image, creer('span', '', a.titre));
      aventures.appendChild(b);
    }
    for (const s of Moteur.programme.saynetes) {
      const b = creer('button', 'saynete', s.titre); b.type = 'button'; b.dataset.sorte = 'saynete'; b.dataset.id = s.id;
      saynetes.appendChild(b);
    }
    for (const b of $('programme').querySelectorAll('[data-sorte], [data-jouer]')) b.disabled = !moteurPret;
    $('p-attente').hidden = moteurPret;
    $('champ-indice').value = Moteur.reglages.indice || '';
  }

  /* ============================================================
     LE SPECTACLE
     ============================================================ */
  function jouer(quoi) {
    if (!moteurPret) { dire('Le spectacle finit de se charger : encore un instant.'); return; }
    dernierJoue = quoi;
    cacherAnnonce();
    pleinEcran(true);
    montrer('spectacle');
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    try { Moteur.jouer(quoi, calage, { surFin: finSpectacle }); }
    catch (e) { console.error(e); finSpectacle('Le spectacle n\'a pas pu démarrer.'); return; }
    document.body.classList.add('souris-au-repos');              // la flèche disparaît tout de suite : le spectacle commence
  }
  /* Fin du spectacle (Échap, ou le moteur qui s'arrête) : on revient à la régie,
     programme ouvert, le curseur sur ce qu'on vient de jouer. */
  function finSpectacle(message) {
    if (ecran !== 'spectacle') return;
    Moteur.arreter();
    montrer('zones');
    const q = dernierJoue;
    const cible = q && (q.id !== undefined ? $('programme').querySelector(`[data-sorte="${q.sorte}"][data-id="${q.id}"]`) : $('programme').querySelector(`[data-jouer="${q.sorte}"]`));
    ouvrirProgramme(true, cible);
    if (typeof message === 'string' && message) dire(message, { duree: 9000 });
  }

  /* Pendant le spectacle, comme dans un lecteur vidéo : bouger la souris (ou appuyer
     sur une touche inconnue) fait apparaître les commandes ; elles repartent seules,
     et la flèche de la souris avec elles. */
  let minuteurSouris = 0;
  function sourisBouge() {
    clearTimeout(minuteurSouris);
    document.body.classList.remove('souris-au-repos');
    document.body.classList.toggle('commandes', ecran === 'spectacle');
    if (ecran === 'spectacle') minuteurSouris = setTimeout(() => { document.body.classList.add('souris-au-repos'); document.body.classList.remove('commandes'); }, 2600);
  }

  /* ============================================================
     L'ATELIER DE CALAGE (les gestes sont dans calage.js)
     ============================================================ */
  function ouvrirCalage() {
    montrer('calage');
    $('c-titre').textContent = 'Calage de « ' + lieu.nom + ' »';
    $('palette').classList.remove('reduite'); $('palette').removeAttribute('style'); majReduire();
    Calage.ouvrir($('atelier'), calage, { L: window.innerWidth, H: window.innerHeight, surChangement: calageChange, dire });
    majEtatCalage();
    $('atelier').focus({ preventScroll: true });
  }
  /* Appelé par l'atelier à chaque retouche */
  function calageChange() {
    calage.ecran = [window.innerWidth, window.innerHeight];      // on note pour quel écran ce calage est fait
    majEtatCalage(); garderBrouillon();
  }
  function majEtatCalage() {
    const change = modifie(), etat = $('c-etat');
    etat.textContent = jamaisEnregistre() ? 'Pas encore enregistré' : change ? 'Modifié, pas enregistré' : 'Enregistré';
    etat.classList.toggle('modifie', change);
    $('c-enregistrer').disabled = !change;
    $('c-revenir').disabled = !change || jamaisEnregistre();
    $('c-sans').hidden = !change;
    $('c-termine').textContent = change ? 'Enregistrer et terminer' : 'Terminé';
  }
  function majReduire() {
    const reduite = $('palette').classList.contains('reduite'), b = $('c-reduire');
    b.setAttribute('aria-expanded', !reduite);
    b.firstChild.textContent = reduite ? 'Agrandir ' : 'Réduire ';
  }
  /* Quitter l'atelier. « avecEnregistrement » : on enregistre d'abord, et on reste si ça échoue. */
  async function terminerCalage(avecEnregistrement) {
    if (avecEnregistrement && modifie() && !(await enregistrer())) return;
    clearTimeout(minuteurBrouillon); ecrireBrouillon();
    Calage.fermer();
    montrer('zones');
  }

  /* Enregistrer le calage sur le serveur. Renvoie true si c'est fait (ou mis en attente d'envoi).
     options.nom : enregistrer sous ce nom-là (une copie) plutôt que sous le nom du lieu. */
  async function enregistrer(options = {}) {
    const copieSous = options.nom && options.nom !== lieu.nom;
    const nom = options.nom || lieu.nom;
    const base = 'base' in options ? options.base : (copieSous ? 0 : lieu.maj);
    if (!calage.ecran) calage.ecran = [window.innerWidth, window.innerHeight];
    try {
      const maj = await Moteur.lieux.enregistrer(nom, calage, base);
      if (copieSous) oublierBrouillon(lieu.nom);                 // les réglages vivent désormais sous le nouveau nom
      lieu = { nom, maj }; reference = copie(calage);
      const connu = lieux.find(l => l.nom === nom);
      if (connu) { connu.maj = maj; connu.data = copie(calage); } else lieux.push({ nom, maj, data: copie(calage) });
      memoire.ecrire('lieux', lieux); memoire.ecrire('dernier', nom);
      oublierBrouillon(nom);
      dire('« ' + nom + ' » est enregistré');
      rafraichir();
      return true;
    } catch (e) {
      if (e.code === 'change') return conflit(nom, e.maj, base);
      if (e.code === 'reseau') {                                 // pas de réseau : on garde, et l'envoi partira tout seul
        if (copieSous) { oublierBrouillon(lieu.nom); lieu = { nom, maj: 0 }; reference = null; memoire.ecrire('dernier', nom); }
        clearTimeout(minuteurBrouillon); ecrireBrouillon(true);
        dire('Pas de connexion : « ' + nom + ' » est gardé sur cet appareil et partira en ligne tout seul.', { duree: 8000 });
        rafraichir();
        return true;
      }
      dire(SOUCIS[e.code] || SOUCIS.serveur, { duree: 8000 });
      return false;
    }
  }

  /* Le serveur a refusé : ce nom existe déjà, ou le lieu a changé depuis qu'on l'a lu.
     majServeur : la date de la version du serveur (0 = le lieu a été supprimé entre-temps). */
  async function conflit(nom, majServeur, base) {
    const disparu = !!base && !majServeur;
    const boutons = [{ texte: 'Annuler', valeur: null, classe: 'discret' }];
    if (!disparu) boutons.push({ texte: 'Choisir un autre nom', valeur: 'nom', defaut: true });
    boutons.push({ texte: disparu ? 'Recréer le lieu' : 'Remplacer', valeur: 'remplacer', classe: disparu ? 'principal' : 'danger' });
    const r = await demander({
      titre: !base ? 'Un lieu « ' + nom + ' » existe déjà' : disparu ? '« ' + nom + ' » a été supprimé entre-temps' : '« ' + nom + ' » a changé entre-temps',
      texte: !base ? 'Choisis un autre nom, ou remplace ce lieu par ton calage.'
        : disparu ? 'Quelqu\'un l\'a supprimé depuis que tu l\'as ouvert. Tu peux le recréer avec ton calage.'
        : 'Quelqu\'un a enregistré ce lieu depuis que tu l\'as ouvert. Garde ta version à côté, sous un autre nom, ou remplace la sienne.',
      boutons,
    });
    if (!r || !r.choix) return false;
    if (r.choix === 'nom') return enregistrerSous();
    return enregistrer({ nom, base: majServeur });               // on repart de la version du serveur : cette fois il acceptera
  }

  /* Enregistrer une copie sous un autre nom. Renvoie true si c'est fait. */
  async function enregistrerSous() {
    const r = await demander({
      titre: 'Enregistrer sous un autre nom',
      texte: jamaisEnregistre() ? '' : 'Le lieu d\'origine reste tel qu\'il est enregistré.',
      champ: { libelle: 'Nom du lieu', valeur: lieu.nom, verifier: nom => verifierNom(nom, jamaisEnregistre() ? lieu.nom : null) },
      boutons: [{ texte: 'Annuler', valeur: null, classe: 'discret' }, { texte: 'Enregistrer', valeur: 'oui', classe: 'principal', valide: true }],
    });
    if (!r || r.choix !== 'oui') return false;
    const fait = await enregistrer({ nom: r.saisie });
    $('c-titre').textContent = 'Calage de « ' + lieu.nom + ' »';
    return fait;
  }

  function revenirALEnregistre() {
    if (!reference) return;
    Calage.recharger(reference);
    dire('Retour à la version enregistrée', { action: 'Annuler', surAction: () => Calage.defaire() });
  }

  /* --- Fichiers : exporter, importer, copier (mêmes formes que dans l'ancienne version) --- */
  function exporter() {
    const nom = lieu.nom || 'mon-mur', nomFichier = 'calage-' + nom.replace(/[^\p{L}\p{N}_-]+/gu, '-') + '.json';
    const lien = creer('a'); lien.download = nomFichier;
    lien.href = URL.createObjectURL(new Blob([JSON.stringify({ nom, ...calage }, null, 1)], { type: 'application/json' }));
    lien.click(); setTimeout(() => URL.revokeObjectURL(lien.href), 5000);
    dire('Fichier « ' + nomFichier + ' » créé dans tes téléchargements');
  }
  async function importer(fichier) {
    try {
      const lu = JSON.parse(await fichier.text());
      const propre = assainir(lu && lu.data ? lu.data : lu);     // un calage (avec ou sans nom), ou { nom, data }
      if (!propre) throw new Error('illisible');
      Calage.recharger(propre);
      dire('Calage importé depuis « ' + fichier.name + ' »', { action: 'Annuler', surAction: () => Calage.defaire() });
    } catch { dire('Ce fichier n\'est pas un calage de Noël sur les murs.'); }
  }
  async function copier() {
    if (!calage.zones.length) { dire('Ajoute d\'abord une zone.'); return; }
    try { await navigator.clipboard.writeText(Calage.pourClaude()); dire('Copié ! Colle-le dans la conversation avec Claude (Ctrl + V).'); }
    catch { dire('Le navigateur refuse la copie ici : passe par « Exporter en fichier ».'); }
  }

  /* La palette se déplace en l'attrapant par sa poignée (double-clic : retour à sa place) */
  function rendreDeplacable(palette, prise) {
    let appui = null;
    prise.addEventListener('pointerdown', e => {
      const r = palette.getBoundingClientRect();
      appui = { x: e.clientX - r.left, y: e.clientY - r.top };
      prise.setPointerCapture(e.pointerId);
    });
    prise.addEventListener('pointermove', e => {
      if (!appui) return;
      const r = palette.getBoundingClientRect();
      const x = Math.max(6, Math.min(window.innerWidth - r.width - 6, e.clientX - appui.x));
      const y = Math.max(6, Math.min(window.innerHeight - 60, e.clientY - appui.y));       // sa tête reste toujours attrapable
      Object.assign(palette.style, { left: x + 'px', top: y + 'px', bottom: 'auto', translate: 'none' });
    });
    const lacher = () => { appui = null; };
    prise.addEventListener('pointerup', lacher); prise.addEventListener('pointercancel', lacher);
    prise.addEventListener('dblclick', () => palette.removeAttribute('style'));
  }

  /* ============================================================
     LE CLAVIER
     ============================================================ */

  /* Se déplacer aux flèches « comme sur une télé » : depuis l'élément qui a le
     curseur, on cherche le plus proche dans la direction demandée. */
  function voisin(depuis, touche, candidats) {
    const a = depuis.getBoundingClientRect();
    const horizontal = touche === 'ArrowLeft' || touche === 'ArrowRight';
    const avant = touche === 'ArrowRight' || touche === 'ArrowDown';
    let meilleur = null, mini = Infinity;
    for (const c of candidats) {
      if (c === depuis) continue;
      const b = c.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      // de combien il faut avancer dans la direction pour l'atteindre (négatif : il est derrière ou à côté)
      const avance = horizontal ? (avant ? b.left - a.right : a.left - b.right) : (avant ? b.top - a.bottom : a.top - b.bottom);
      if (avance < -2) continue;
      // de combien il est décalé sur l'autre axe (0 s'il est « en face »)
      const decalage = horizontal ? Math.max(0, b.top - a.bottom, a.top - b.bottom) : Math.max(0, b.left - a.right, a.left - b.right);
      const centres = horizontal ? Math.abs((b.top + b.bottom) - (a.top + a.bottom)) / 2 : Math.abs((b.left + b.right) - (a.left + a.right)) / 2;
      const note = avance + decalage * 3 + centres * .15;
      if (note < mini) { mini = note; meilleur = c; }
    }
    return meilleur;
  }
  function candidats() {
    const zone = ecran === 'lieux' ? '#lieux .lieu, .hors-liste button, .hors-liste a, .reglages button' : '.regie button, .regie input, .reglages button, #etape-lieu';
    return [...document.querySelectorAll(zone)].filter(e => !e.disabled && !e.closest('[inert]') && e.getClientRects().length);
  }

  function surTouche(e) {
    if ($('question').open) return;                                        // une question est posée : le navigateur s'en charge
    const dansChamp = e.target instanceof HTMLInputElement && e.target.type !== 'file';
    const touche = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const sansModif = !e.ctrlKey && !e.metaKey && !e.altKey;

    /* --- pendant le spectacle : quelques touches, pas plus --- */
    if (ecran === 'spectacle') {
      if (!sansModif) return;
      if (touche === 'Escape') { e.preventDefault(); finSpectacle(); }
      else if (touche === 'ArrowRight') { e.preventDefault(); Moteur.suite(); }
      else if (touche === 'ArrowLeft') { e.preventDefault(); Moteur.retour(); }
      else if (touche === 's') basculerSon();
      else if (touche === 'f') basculerPleinEcran();
      else if (touche.length === 1 || touche === 'Enter') sourisBouge();   // touche inconnue : on rappelle les commandes
      return;
    }

    /* --- en train d'écrire : on ne dérange pas (Échap sort du champ) --- */
    if (dansChamp) {
      if (touche === 'Escape') { e.preventDefault(); e.target.blur(); if (ecran === 'calage') $('atelier').focus({ preventScroll: true }); else viser($('b-choisir')); }
      if (ecran !== 'calage' && (touche === 'ArrowUp' || touche === 'ArrowDown')) { const v = voisin(e.target, touche, candidats()); if (v) { e.preventDefault(); v.focus(); } }
      return;
    }

    /* --- l'atelier de calage --- */
    if (ecran === 'calage') {
      if ((e.ctrlKey || e.metaKey) && touche === 's') { e.preventDefault(); if (modifie()) enregistrer(); return; }
      if (Calage.touche(e)) { e.preventDefault(); return; }
      if (!sansModif) return;
      if (touche === 'h') { $('palette').classList.toggle('reduite'); majReduire(); }
      else if (touche === 'f') basculerPleinEcran();
      else if (touche === 'Escape') { e.preventDefault(); if ($('c-plus').open) $('c-plus').open = false; else terminerCalage(false); }
      return;
    }

    /* --- partout ailleurs --- */
    if (!sansModif) return;
    if (touche === 'f') { basculerPleinEcran(); return; }
    if (touche === 's') { basculerSon(); return; }
    if (touche.startsWith('Arrow')) {
      const depuis = document.activeElement, liste = candidats();
      if (!liste.includes(depuis)) { e.preventDefault(); viser(liste[0]); return; }
      const v = voisin(depuis, touche, liste);
      if (v) { e.preventDefault(); v.focus(); }
      return;
    }

    if (ecran === 'lieux') {
      if (touche === 'n') { e.preventDefault(); nouveauLieu(); }
      else if (/^[1-9]$/.test(touche)) { const carte = $('lieux').querySelectorAll('.case .lieu')[Number(touche) - 1]; if (carte) carte.click(); }
      return;
    }

    if (ecran === 'zones') {
      if (document.body.classList.contains('regie-cachee')) {              // régie cachée : H, Échap ou Entrée la ramènent
        if (touche === 'h' || touche === 'Escape' || touche === 'Enter') { e.preventDefault(); cacherRegie(false); }
        return;
      }
      if (touche === 'Escape') { e.preventDefault(); if (programmeOuvert) { ouvrirProgramme(false); viser($('b-choisir')); } else montrer('lieux'); }
      else if (touche === 'h') cacherRegie(true);
      else if (touche === 'm') changerMire();
      else if (touche === 't') testerSon();
      else if (touche === 'c' && !programmeOuvert) ajuster();
    }
  }

  /* H : on retire tout pour ne voir que la mire sur le mur */
  function cacherRegie(oui) {
    document.body.classList.toggle('regie-cachee', oui);
    $('b-montrer').hidden = !oui;
    viser(oui ? $('b-montrer') : $('b-choisir'));
  }
  const ajuster = () => (sansLieu() ? nouveauLieu() : ouvrirCalage());

  /* Tout remettre d'aplomb quand la fenêtre change de taille ou qu'un état change */
  function rafraichir() {
    majBascules(); majEtapes();
    if (ecran === 'zones') { dessinerMire(); majRegie(); }
    if (ecran === 'calage') { Calage.redimensionner(window.innerWidth, window.innerHeight); majEtatCalage(); }
    if (ecran === 'lieux') {
      const garde = document.activeElement && document.activeElement.closest('.case'), rang = garde ? [...$('lieux').children].indexOf(garde) : -1;
      dessinerLieux();
      if (rang >= 0 && $('lieux').children[rang]) viser($('lieux').children[rang].querySelector('.lieu'));
    }
    if (ecran === 'spectacle' && Moteur.redimensionner) Moteur.redimensionner();
  }

  /* ============================================================
     MISE EN ROUTE
     ============================================================ */
  function demarrer() {
    construireProgramme();
    $('maquette').hidden = !Moteur.maquette;
    $('a-ancienne').hidden = !!Moteur.maquette;                     /* dans la maquette, il n'y a pas d'ancienne page */
    $('b-recharger').addEventListener('click', () => location.reload());

    /* le spectacle se charge à part (c'est lourd) : la régie est utilisable tout de suite */
    Moteur.pret.then(() => { moteurPret = true; construireProgramme(); majBascules(); })
      .catch(() => {                                   /* le gros fichier n'est pas arrivé : on le dit, et on propose de réessayer */
        $('p-attente-texte').textContent = 'Le spectacle n\'a pas pu se charger. Vérifie la connexion, puis recharge la page.';
        $('p-attente').classList.add('souci'); $('b-recharger').hidden = false;
      });

    /* le bandeau */
    $('b-son').addEventListener('click', basculerSon);
    $('b-musique').addEventListener('click', () => { Moteur.reglages.musique = !Moteur.reglages.musique; majBascules(); });
    $('b-plein').addEventListener('click', basculerPleinEcran);
    $('etape-lieu').addEventListener('click', () => { if (ecran === 'zones') montrer('lieux'); });

    /* écran 1 */
    $('b-sans-calage').addEventListener('click', sansCalage);
    $('b-relire').addEventListener('click', chargerLieux);

    /* écran 2 */
    $('b-choisir').addEventListener('click', () => ouvrirProgramme(!programmeOuvert));
    $('b-ajuster').addEventListener('click', ajuster);
    $('b-mire').addEventListener('click', changerMire);
    $('b-test-son').addEventListener('click', testerSon);
    $('b-masquer').addEventListener('click', () => cacherRegie(true));
    $('b-montrer').addEventListener('click', () => cacherRegie(false));
    /* un seul écouteur pour tout le programme : on regarde sur quoi le clic est tombé */
    $('programme').addEventListener('click', e => {
      const b = e.target.closest('[data-sorte], [data-jouer]');
      if (b && !b.disabled) jouer(b.dataset.jouer ? { sorte: b.dataset.jouer } : { sorte: b.dataset.sorte, id: b.dataset.id });
    });
    $('champ-indice').addEventListener('input', () => { Moteur.reglages.indice = $('champ-indice').value; });

    /* pendant le spectacle */
    $('p-regie').addEventListener('click', () => finSpectacle());
    $('p-suite').addEventListener('click', () => Moteur.suite());
    $('p-son').addEventListener('click', basculerSon);

    /* atelier de calage */
    $('c-termine').addEventListener('click', () => terminerCalage(true));
    $('c-sans').addEventListener('click', () => terminerCalage(false));
    $('c-reduire').addEventListener('click', () => { $('palette').classList.toggle('reduite'); majReduire(); });
    $('c-enregistrer').addEventListener('click', () => enregistrer());
    $('c-enregistrer-sous').addEventListener('click', enregistrerSous);
    $('c-revenir').addEventListener('click', revenirALEnregistre);
    $('c-exporter').addEventListener('click', () => { $('c-plus').open = false; exporter(); });
    $('c-importer').addEventListener('click', () => { $('c-plus').open = false; $('c-fichier').click(); });
    $('c-copier').addEventListener('click', () => { $('c-plus').open = false; copier(); });
    $('c-fichier').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) importer(f); });
    document.addEventListener('pointerdown', e => { if ($('c-plus').open && !e.target.closest('#c-plus')) $('c-plus').open = false; });
    rendreDeplacable($('palette'), $('prise'));

    /* tout le reste */
    document.addEventListener('keydown', surTouche);
    window.addEventListener('pointermove', sourisBouge);
    let attente = 0;
    const plusTard = () => { cancelAnimationFrame(attente); attente = requestAnimationFrame(rafraichir); };
    window.addEventListener('resize', plusTard);
    document.addEventListener('fullscreenchange', () => {
      /* sorti du plein écran en plein spectacle (Échap dans un navigateur qui garde cette touche pour lui) : retour à la régie */
      if (!document.fullscreenElement && ecran === 'spectacle') finSpectacle();
      plusTard();
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && ecran !== 'lieux') garderAllume(true); });
    window.addEventListener('online', () => { if (etatListe === 'panne') chargerLieux(); else envoyerEnAttente(); });

    montrer('lieux');
    chargerLieux();

    /* ?diag dans l'adresse : une ligne d'état technique, rafraîchie chaque seconde */
    if (new URLSearchParams(location.search).has('diag')) {
      $('diag').hidden = false;
      setInterval(() => { $('diag').textContent = 'régie ' + VERSION + ' · écran ' + ecran + ' · ' + window.innerWidth + '×' + window.innerHeight + ' · lieux ' + etatListe + ' (' + lieux.length + ') · ' + (Moteur.diagnostic ? Moteur.diagnostic() : 'maquette'); }, 1000);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();

  return { dire, demander };
})();

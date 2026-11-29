/* ============================================================
   Mes projets — script Google Apps Script
   Version 1.2.0
   ------------------------------------------------------------
   Relie la page « Mes projets » (baiji.fr/projets/) au Google Sheet
   « Mes projets » du Drive de Seb : les mêmes projets et idées sur le
   téléphone, sur le PC… et lisibles par Claude (connecteurs Google Sheets
   et Google Drive, y compris depuis le chat vocal).

   Pourquoi un Google Sheet et pas un fichier du dépôt ? Le dépôt GitHub
   est PUBLIC : tout ce qui y est écrit se lit par n'importe qui. Le Sheet,
   lui, reste privé dans le Drive, et le script exige une clé.

   LE TABLEAU (onglet « Projets ») : UNE LIGNE PAR PROJET, lisible à l'œil
   et modifiable à la main :
     id | Nom | Catégorie | Statut | Priorité | Actions | Notes |
     Lien outil | Dépôt GitHub | Fichier notes | Créé | Modifié
   • id        : identifiant fixe (ne pas le changer, la page s'en sert) ;
                 une ligne ajoutée à la main sans id en reçoit un tout seul ;
   • Catégorie : Pro / Perso / Louise ;
   • Statut    : En cours, À finaliser, À commencer, En pause, À vérifier,
                 Idée, Terminé (écrits en clair : le script les traduit en
                 codes pour la page, voir STATUTS) ;
   • Priorité  : P1, P2, P3 ou vide ;
   • Actions   : UNE ACTION PAR LIGNE dans la cellule, comme une liste de
                 cases à cocher en Markdown :
                   [ ] appeler le fournisseur      ← à faire
                   [x] envoyer le devis            ← faite
                 (une ligne sans crochets compte comme « à faire ») ;
   • Notes     : texte libre court (le gros des réflexions va dans le .md) ;
   • Lien outil, Dépôt GitHub : adresses (une adresse « /repas/ » = baiji.fr) ;
   • Fichier notes : adresse du fichier <id>.md rangé dans le dossier Drive
                 « Mes projets - notes » (rempli par le script) ;
   • dates au format AAAA-MM-JJ.
   Les colonnes sont retrouvées PAR LEUR NOM : on peut les déplacer à la main.

   LES NOTES .md : un fichier texte Markdown par projet, dans le dossier
   Drive « Mes projets - notes ». La page l'affiche et le modifie ; Claude
   (chat vocal compris) peut le lire et le compléter avec le connecteur
   Google Drive : c'est là qu'on note le fil des discussions sur un sujet.

   La page échange un « état » JSON :
     {projets: {id: {nom, cat, statut, prio, actions: [{t, fait}], note,
                     lien, github, notes, cree, maj}}}
   C'est ce script qui fait la traduction tableau ↔ JSON.

   INSTALLATION (une seule fois) :
    • ouvrir le Sheet → Extensions → Apps Script → coller ce code
      (ou projet Apps Script autonome : voir SHEET_ID plus bas) ;
    • Paramètres du projet → Propriétés du script → CLE = un mot de passe
      (et, si le script n'est pas lié au Sheet, SHEET_ID = l'identifiant du
      Sheet, la longue suite de caractères de son adresse entre /d/ et /edit) ;
    • choisir la fonction « autoriser » en haut de l'éditeur → Exécuter,
      et accepter l'accès au Drive (nécessaire pour les notes .md) ;
    • Déployer → Nouveau déploiement → Application web (Exécuter en tant que :
      Moi ; Accès : Tout le monde) → copier l'adresse /exec dans PROJETS_URL
      de projets/index.html. Sur chaque appareil : baiji.fr/projets/?cle=LA-CLE.
   MISE À JOUR : coller le code → Enregistrer → (si demandé : exécuter
   « autoriser ») → Gérer les déploiements → crayon → Version : Nouvelle
   version → Déployer. L'adresse /exec ne change pas.

   Historique :
    • 1.0.0 : tout l'état en JSON dans la cellule A1 (copie de repas.gs)
    • 1.1.0 : un vrai tableau, une ligne par projet (lisible et modifiable
              à la main, lisible par Claude)
    • 1.1.1 : le Sheet peut aussi être ouvert par son identifiant (propriété
              SHEET_ID) quand le script n'est pas lié au Sheet
    • 1.2.0 : colonnes retrouvées par leur nom ; colonne « Actions » (cases à
              cocher) ; « Lien » devient « Lien outil » ; colonnes « Dépôt
              GitHub » et « Fichier notes » ; notes .md dans le Drive
              (GET ?action=notes&id=, POST {action: "notes", id, texte}) ;
              au premier passage, les lignes « - … » des Notes deviennent
              des actions à faire (MIGRATION automatique, une seule fois)
   ============================================================ */

const ONGLET = "Projets";
/* Ordre des colonnes quand le script RÉÉCRIT le tableau */
const COLONNES = ["id", "Nom", "Catégorie", "Statut", "Priorité", "Actions", "Notes",
                  "Lien outil", "Dépôt GitHub", "Fichier notes", "Créé", "Modifié"];
/* Ancien nom accepté à la lecture : la v1.1 appelait « Lien » le lien de l'outil */
const ANCIENS_NOMS = { "Lien": "Lien outil" };
/* Dossier Drive des notes .md (créé au premier besoin, son id est ensuite
   gardé dans la propriété DOSSIER_NOTES pour ne plus le chercher) */
const NOM_DOSSIER = "Mes projets - notes";

/* Traductions texte du tableau ↔ code de la page */
const STATUTS = {
  "À finaliser": "a-finaliser", "En cours": "en-cours", "À commencer": "a-commencer",
  "En pause": "en-pause", "À vérifier": "a-verifier", "Idée": "idee", "Terminé": "termine",
};
const CATEGORIES = { "Pro": "pro", "Perso": "perso", "Louise": "louise" };

/* ============================================================
   POINTS D'ENTRÉE (appelés par la page)
   ============================================================ */

/* ---- Lecture ----
   GET ?cle=…                    → { ok, etat }
   GET ?cle=…&action=notes&id=…  → { ok, existe, texte, url } (le .md du projet) */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!cleValide(p.cle)) return repondre({ ok: false, erreur: "clé incorrecte" });
  if (p.action === "notes") {
    if (!p.id) return repondre({ ok: false, erreur: "id manquant" });
    return repondre(Object.assign({ ok: true }, lireNotes(p.id)));
  }
  return repondre({ ok: true, etat: lireTableau() });
}

/* ---- Enregistrement ----
   POST {cle, etat}                         → tableau réécrit, { ok }
   POST {cle, action: "notes", id, texte}  → .md créé ou remplacé, { ok, url }
   La page envoie en « text/plain » (sinon Apps Script refuse la requête
   de vérification CORS) : on lit donc e.postData.contents à la main. */
function doPost(e) {
  let corps;
  try { corps = JSON.parse(e.postData.contents); }
  catch (err) { return repondre({ ok: false, erreur: "requête illisible" }); }
  if (!cleValide(corps.cle)) return repondre({ ok: false, erreur: "clé incorrecte" });

  // Verrou : si deux appareils enregistrent en même temps, ils passent l'un après l'autre
  const verrou = LockService.getScriptLock();
  verrou.waitLock(15000);
  try {
    if (corps.action === "notes") {
      if (!corps.id || typeof corps.texte !== "string") {
        return repondre({ ok: false, erreur: "données manquantes" });
      }
      if (corps.texte.length > 500000) return repondre({ ok: false, erreur: "notes trop longues" });
      return repondre({ ok: true, url: ecrireNotes(corps.id, corps.texte) });
    }
    if (!corps.etat || typeof corps.etat !== "object" || !corps.etat.projets) {
      return repondre({ ok: false, erreur: "données manquantes" });
    }
    ecrireTableau(corps.etat.projets);
    return repondre({ ok: true });
  } finally { verrou.releaseLock(); }
}

/* À lancer UNE fois depuis l'éditeur (menu des fonctions → « autoriser » →
   Exécuter) : touche au Sheet et au Drive, pour que Google demande toutes
   les autorisations d'un coup. Sans ça, la page recevrait une erreur. */
function autoriser() {
  feuille();
  dossierNotes();
  Logger.log("Autorisations OK. Dossier des notes : " + dossierNotes().getUrl());
}

/* ============================================================
   LE TABLEAU
   ============================================================ */

/* Repère chaque colonne par son nom (ligne 1) : {"Nom": 1, "Actions": 5…}
   Les noms sont comparés sans tenir compte des espaces autour. */
function indexColonnes(entete) {
  const idx = {};
  entete.forEach(function (nom, i) {
    let n = texte(nom);
    if (ANCIENS_NOMS[n]) n = ANCIENS_NOMS[n];
    if (n && idx[n] === undefined) idx[n] = i;
  });
  return idx;
}

/* ---- Tableau → état de la page ---- */
function lireTableau() {
  const f = feuille();
  const valeurs = f.getDataRange().getValues();
  const idx = indexColonnes(valeurs[0] || []);
  // Petite fonction pour lire une cellule par le NOM de sa colonne
  const cellule = function (ligne, nom) { return idx[nom] === undefined ? "" : ligne[idx[nom]]; };

  // Pas encore de colonne « Actions » = tableau de la v1.1 : on le transforme
  const aMigrer = idx["Actions"] === undefined;

  const projets = {};
  let idsAjoutes = false;
  valeurs.slice(1).forEach(function (l, i) {
    const nom = texte(cellule(l, "Nom"));
    if (!nom) return;                       // ligne vide : ignorée
    let id = texte(cellule(l, "id"));
    if (!id && idx["id"] !== undefined) {   // ligne ajoutée à la main : on lui donne un id
      id = slug(nom) + "-" + Math.random().toString(36).slice(2, 6);
      f.getRange(i + 2, idx["id"] + 1).setValue(id);
      idsAjoutes = true;
    }
    let note = texte(cellule(l, "Notes"));
    let actions = lireActions(texte(cellule(l, "Actions")));
    if (aMigrer) {                          // ancienne ligne : on sort les actions des notes
      const m = migrerNotes(note);
      note = m.note; actions = m.actions;
    }
    projets[id] = {
      nom: nom,
      cat: CATEGORIES[texte(cellule(l, "Catégorie"))] || "perso",
      statut: STATUTS[texte(cellule(l, "Statut"))] || "en-cours",
      prio: texte(cellule(l, "Priorité")).toUpperCase(),
      actions: actions,
      note: note,
      lien: texte(cellule(l, "Lien outil")),
      github: texte(cellule(l, "Dépôt GitHub")),
      notes: texte(cellule(l, "Fichier notes")),
      cree: date(cellule(l, "Créé")),
      maj: date(cellule(l, "Modifié")),
    };
  });
  if (idsAjoutes) SpreadsheetApp.flush();
  // Migration : on réécrit tout de suite le tableau au nouveau format
  if (aMigrer) ecrireTableau(projets);
  // depart: 1 = la page ne remet jamais sa liste de départ par-dessus
  return { projets: projets, depart: 1 };
}

/* ---- État de la page → tableau (réécrit en entier, trié) ---- */
function ecrireTableau(projets) {
  const versTexte = inverser(STATUTS), versCat = inverser(CATEGORIES);
  const ordreStatut = Object.keys(STATUTS);              // ordre d'affichage des statuts
  const ordreCat = Object.keys(CATEGORIES);
  const rang = function (prio) { return prio ? ["P1", "P2", "P3"].indexOf(prio) : 9; };

  const f = feuille();
  // Le lien du .md est écrit par le script (ecrireNotes) : si la page envoie
  // un projet sans ce lien (elle ne le connaissait pas encore), on garde
  // celui qui est déjà dans le tableau au lieu de l'effacer.
  const dejaNotes = liensNotesActuels(f);

  // Chaque projet devient une ligne, dans l'ordre de COLONNES
  const lignes = Object.keys(projets).map(function (id) {
    const p = projets[id];
    return [id, p.nom || "", versCat[p.cat] || "Perso", versTexte[p.statut] || "En cours",
            p.prio || "", ecrireActions(p.actions), p.note || "",
            p.lien || "", p.github || "", p.notes || dejaNotes[id] || "",
            p.cree || "", p.maj || ""];
  });
  // Tri : catégorie, puis statut, puis priorité, puis nom
  lignes.sort(function (a, b) {
    return ordreCat.indexOf(a[2]) - ordreCat.indexOf(b[2])
        || ordreStatut.indexOf(a[3]) - ordreStatut.indexOf(b[3])
        || rang(a[4]) - rang(b[4])
        || a[1].localeCompare(b[1], "fr");
  });

  // On efface tout (y compris d'anciennes colonnes en trop) puis on réécrit
  const largeur = Math.max(COLONNES.length, f.getLastColumn());
  const dernier = f.getLastRow();
  if (dernier > 0) f.getRange(1, 1, dernier, largeur).clearContent();
  f.getRange(1, 1, 1, COLONNES.length).setValues([COLONNES]).setFontWeight("bold");
  f.setFrozenRows(1);
  if (lignes.length) {
    const zone = f.getRange(2, 1, lignes.length, COLONNES.length);
    // Dates gardées en TEXTE (sinon Sheets les transforme en dates à sa façon)
    zone.offset(0, COLONNES.indexOf("Créé"), lignes.length, 2).setNumberFormat("@");
    zone.setValues(lignes);
    // Retour à la ligne visible dans les cellules Actions et Notes
    zone.offset(0, COLONNES.indexOf("Actions"), lignes.length, 2).setWrap(true);
  }
}

/* {id: lien du .md} tel qu'il est actuellement dans le tableau */
function liensNotesActuels(f) {
  const valeurs = f.getDataRange().getValues();
  const idx = indexColonnes(valeurs[0] || []);
  const r = {};
  if (idx["id"] === undefined || idx["Fichier notes"] === undefined) return r;
  valeurs.slice(1).forEach(function (l) {
    const id = texte(l[idx["id"]]), lien = texte(l[idx["Fichier notes"]]);
    if (id && lien) r[id] = lien;
  });
  return r;
}

/* ============================================================
   LES ACTIONS (cases à cocher)
   ============================================================ */

/* Texte de la cellule → [{t: "texte", fait: true/false}]
   Accepte « [ ] texte », « [x] texte », « - [ ] texte », « ☐ / ☑ texte »
   et une ligne nue (= à faire). */
function lireActions(cellule) {
  return cellule.split(/\r?\n/).map(function (ligne) {
    const l = ligne.trim();
    if (!l) return null;
    let m = l.match(/^[-*•]?\s*\[( |x|X)\]\s*(.*)$/);
    if (m) return m[2].trim() ? { t: m[2].trim(), fait: m[1] !== " " } : null;
    m = l.match(/^([☐☑✓✔])\s*(.*)$/);
    if (m) return m[2].trim() ? { t: m[2].trim(), fait: m[1] !== "☐" } : null;
    return { t: l.replace(/^[-*•]\s*/, ""), fait: false };
  }).filter(Boolean);
}

/* [{t, fait}] → « [ ] texte » / « [x] texte », une par ligne */
function ecrireActions(actions) {
  if (!Array.isArray(actions)) return "";
  return actions.filter(function (a) { return a && texte(a.t); })
    .map(function (a) { return (a.fait ? "[x] " : "[ ] ") + texte(a.t).replace(/\s*\n\s*/g, " "); })
    .join("\n");
}

/* MIGRATION v1.1 → v1.2 : dans les anciennes notes, les lignes « - … »
   étaient des actions. Elles passent dans la colonne Actions (à faire) ;
   les titres « Prochaine(s) action(s) : » disparaissent ; le reste du texte
   reste dans Notes. */
function migrerNotes(note) {
  const actions = [], reste = [];
  note.split(/\r?\n/).forEach(function (ligne) {
    const l = ligne.trim();
    if (!l) return;
    if (/^prochaines?\s+actions?\s*:?$/i.test(l)) return;
    const m = l.match(/^[-*•]\s*(.+)$/);
    if (m) actions.push({ t: m[1].trim(), fait: false });
    else reste.push(l);
  });
  return { actions: actions, note: reste.join("\n") };
}

/* ============================================================
   LES NOTES .md DANS LE DRIVE
   ============================================================ */

/* Le dossier « Mes projets - notes » : retrouvé par son id (propriété
   DOSSIER_NOTES), sinon par son nom, sinon créé à côté du Sheet. */
function dossierNotes() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty("DOSSIER_NOTES");
  if (id) {
    try { return DriveApp.getFolderById(id); } catch (err) { /* supprimé : on en refait un */ }
  }
  const trouves = DriveApp.getFoldersByName(NOM_DOSSIER);
  const dossier = trouves.hasNext() ? trouves.next() : DriveApp.createFolder(NOM_DOSSIER);
  props.setProperty("DOSSIER_NOTES", dossier.getId());
  return dossier;
}

/* Le fichier <id>.md du projet (null s'il n'existe pas) */
function fichierNotes(id) {
  const fichiers = dossierNotes().getFilesByName(nomFichier(id));
  while (fichiers.hasNext()) {
    const f = fichiers.next();
    if (!f.isTrashed()) return f;
  }
  return null;
}

/* Nom du fichier : l'id du projet, sans caractère bizarre, + « .md » */
function nomFichier(id) { return String(id).replace(/[^a-zA-Z0-9_-]/g, "-") + ".md"; }

/* Lecture : { existe, texte, url } */
function lireNotes(id) {
  const f = fichierNotes(id);
  if (!f) return { existe: false, texte: "", url: "" };
  return { existe: true, texte: f.getBlob().getDataAsString("UTF-8"), url: f.getUrl() };
}

/* Écriture : remplace le contenu (ou crée le fichier), note son adresse dans
   la colonne « Fichier notes » du projet, renvoie l'adresse. */
function ecrireNotes(id, contenu) {
  let f = fichierNotes(id);
  if (f) f.setContent(contenu);
  else f = dossierNotes().createFile(nomFichier(id), contenu, "text/markdown");
  noterLienNotes(id, f.getUrl());
  return f.getUrl();
}

/* Écrit l'adresse du .md sur la ligne du projet (si la colonne existe) */
function noterLienNotes(id, url) {
  const f = feuille();
  const valeurs = f.getDataRange().getValues();
  const idx = indexColonnes(valeurs[0] || []);
  if (idx["id"] === undefined || idx["Fichier notes"] === undefined) return;
  for (let i = 1; i < valeurs.length; i++) {
    if (texte(valeurs[i][idx["id"]]) === id) {
      if (texte(valeurs[i][idx["Fichier notes"]]) !== url) {
        f.getRange(i + 1, idx["Fichier notes"] + 1).setValue(url);
      }
      return;
    }
  }
}

/* ============================================================
   PETITS OUTILS
   ============================================================ */

// Compare la clé reçue à la propriété CLE du script
function cleValide(cle) {
  const attendue = PropertiesService.getScriptProperties().getProperty("CLE");
  return !!attendue && cle === attendue;
}

// L'onglet « Projets » (créé avec son en-tête s'il n'existe pas)
function feuille() {
  // Script lié au Sheet : getActiveSpreadsheet() le donne. Sinon (script autonome),
  // on l'ouvre par son identifiant, rangé dans la propriété SHEET_ID — pas dans ce
  // fichier, qui est public.
  const id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
  const classeur = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  let f = classeur.getSheetByName(ONGLET);
  if (!f) {
    f = classeur.insertSheet(ONGLET);
    f.appendRow(COLONNES);
    f.setFrozenRows(1);
  }
  return f;
}

// Valeur de cellule → texte propre
function texte(v) { return v === null || v === undefined ? "" : String(v).trim(); }

// Une date tapée à la main devient un objet Date dans Sheets : on la remet en AAAA-MM-JJ
function date(v) {
  if (v instanceof Date) return Utilities.formatDate(v, "Europe/Paris", "yyyy-MM-dd");
  return texte(v);
}

// « Électronique ESP32 » → « electronique-esp32 »
function slug(t) {
  return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
          .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || "projet";
}

// {"En cours": "en-cours"} → {"en-cours": "En cours"}
function inverser(o) {
  const r = {};
  Object.keys(o).forEach(function (k) { r[o[k]] = k; });
  return r;
}

// Réponse JSON (Apps Script ajoute lui-même l'autorisation CORS)
function repondre(objet) {
  return ContentService.createTextOutput(JSON.stringify(objet))
    .setMimeType(ContentService.MimeType.JSON);
}

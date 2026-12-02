/* ============================================================
   Cadeaux — script Google Apps Script
   Version 2.0.0
   ------------------------------------------------------------
   Garde les données de l'appli « Cadeaux » (baiji.fr/cadeaux/) : idées de
   cadeaux, Noëls, personnes et leur carnet (mémoire de nos échanges).
   Les mêmes sur le téléphone ET sur le PC.

   Pourquoi un Google Sheet et pas un fichier du dépôt ? Le dépôt GitHub
   est PUBLIC : tout ce qui y est écrit se lit par n'importe qui. Le Sheet,
   lui, reste dans le Drive de Seb, et le script exige une clé.

   ------------------------------------------------------------
   v2.0.0 : RANGEMENT « BASE DE DONNÉES »
   ------------------------------------------------------------
   Avant (v1), tout l'état était un seul gros texte JSON découpé en morceaux
   de 45 000 caractères dans la colonne A de l'onglet « Cadeaux ». Ça marchait,
   mais : illisible à la main, et chaque cellule frôlait la limite de Google
   (50 000 caractères par cellule).

   Maintenant, chaque chose a SA ligne, comme dans une base de données :
     • onglet « Personnes » : une ligne par personne (prénom, rang, carnet…)
     • onglet « Idées »     : une ligne par idée (pour qui, statut, année…)
     • onglet « Réglages »  : le reste (analyse, numéro de lot…), en JSON,
                              une ligne par clé, découpé sur plusieurs
                              colonnes si c'est long
   Chaque onglet a une colonne « Autres » (JSON) qui garde les champs que le
   script ne connaît pas encore : une future version de l'appli peut ajouter
   un champ sans rien perdre.

   L'appli ne voit AUCUNE différence : elle reçoit et envoie toujours le même
   objet { personnes, idees, … }. C'est le script qui le range en tableaux.

   MIGRATION AUTOMATIQUE : au premier passage de la v2 (lecture ou écriture),
   si les onglets « Personnes » / « Idées » n'existent pas encore, le script
   lit l'ancien texte de l'onglet « Cadeaux », remplit les tableaux, puis
   renomme l'ancien onglet « Cadeaux (ancien v1) ». Il n'est PAS effacé :
   c'est une sauvegarde, à supprimer à la main quand tout va bien.
   On peut aussi lancer la fonction migrer() à la main depuis l'éditeur.

   INSTALLATION de la v2 (2 minutes) :
    1. Ouvrir le Google Sheet « Cadeaux » → Extensions → Apps Script.
    2. Remplacer tout le code par ce fichier, enregistrer (disquette).
    3. (Conseillé) Choisir la fonction « migrer » en haut puis « Exécuter » :
       les onglets Personnes / Idées / Réglages apparaissent.
    4. « Déployer » → « Gérer les déploiements » → crayon → Version :
       « Nouvelle version » → Déployer. L'adresse /exec ne change pas.

   Historique :
    • 1.0.0 : lecture (GET) et enregistrement (POST) protégés par la clé,
              données découpées en morceaux dans la colonne A
    • 1.0.1 : la coupe ne tombe plus jamais au milieu d'un emoji
    • 2.0.0 : rangement en tableaux (Personnes, Idées, Réglages), migration
              automatique depuis la v1, ancien onglet gardé en sauvegarde
   ============================================================ */

const VERSION = "2.0.0";

// --- Noms des onglets ---
const ONGLET_ANCIEN = "Cadeaux";              // stockage v1 (texte JSON découpé)
const ONGLET_SAUVEGARDE = "Cadeaux (ancien v1)";
const ONGLET_PERSONNES = "Personnes";
const ONGLET_IDEES = "Idées";
const ONGLET_REGLAGES = "Réglages";

const TAILLE_MORCEAU = 45000;   // marge sous la limite de 50 000 caractères d'une cellule
const MORCEAUX_MAX = 12;        // pour relire l'ancien onglet v1

/* --- Description des colonnes ---
   Chaque entrée : [titre affiché dans le Sheet, champ de l'objet, type].
   type : "texte" (par défaut), "nombre", "oui" (1 ↔ « oui », absent ↔ vide).
   La 1re colonne est toujours l'identifiant ; la dernière, « Autres » (JSON). */
const COLONNES_PERSONNES = [
  ["id", "id"],
  ["Prénom", "nom"],
  ["Rang", "rang", "nombre"],
  ["Archivée", "archive", "oui"],          // « oui » = plus dans mes listes
  ["Anniversaire (MM-JJ)", "anniv"],
  ["Mémoire", "memoire"],                   // carnet Markdown (v1.8.0 de l'appli)
  ["Mémoire modifiée", "memoireMaj"],
];
const COLONNES_IDEES = [
  ["id", "id"],
  ["Pour (id)", "qui"],
  ["Pour (prénom)", null],                  // colonne d'aide à la lecture, ignorée en lecture
  ["Idée", "texte"],
  ["Statut", "statut"],                     // inspiration / idee / a-acheter / achete / recu / abandonne
  ["Occasion", "occ"],                      // noel / anniv
  ["Année", "annee", "nombre"],
  ["Note", "note"],
  ["Lien", "lien"],
  ["Archivée", "archive", "oui"],
  ["Créée", "cree"],
  ["Modifiée", "maj"],
];

// Champs toujours présents dans les objets de l'appli, même vides
const TOUJOURS = new Set(["nom", "texte", "qui", "statut"]);

/* ---- Lecture : GET ?cle=… → { ok: true, etat: {...} | null } ---- */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!cleValide(p.cle)) return repondre({ ok: false, erreur: "clé incorrecte" });
  const verrou = LockService.getScriptLock();
  verrou.waitLock(10000);
  try {
    migrerSiBesoin();
    return repondre({ ok: true, etat: lireEtat(), version: VERSION });
  } finally {
    verrou.releaseLock();
  }
}

/* ---- Enregistrement : POST {cle, etat} → { ok: true } ----
   L'appli envoie en « text/plain » : on lit donc e.postData.contents à la main. */
function doPost(e) {
  let corps;
  try { corps = JSON.parse(e.postData.contents); }
  catch (err) { return repondre({ ok: false, erreur: "requête illisible" }); }

  if (!cleValide(corps.cle)) return repondre({ ok: false, erreur: "clé incorrecte" });
  if (!corps.etat || typeof corps.etat !== "object") return repondre({ ok: false, erreur: "données manquantes" });

  // Verrou : si deux téléphones enregistrent en même temps, ils passent l'un après l'autre
  const verrou = LockService.getScriptLock();
  verrou.waitLock(10000);
  try {
    migrerSiBesoin();          // sauvegarde de l'ancien onglet avant toute écriture v2
    ecrireEtat(corps.etat);
  } finally {
    verrou.releaseLock();
  }
  return repondre({ ok: true });
}

/* ============================================================
   MIGRATION v1 → v2
   ============================================================ */

// À lancer à la main depuis l'éditeur (ou appelée toute seule au 1er passage)
function migrer() {
  const fait = migrerSiBesoin();
  Logger.log(fait ? "Migration faite : onglets Personnes, Idées, Réglages créés."
                  : "Rien à faire : les tableaux existent déjà (ou pas d'ancien onglet).");
}

// Renvoie true si une migration a eu lieu
function migrerSiBesoin() {
  const classeur = SpreadsheetApp.getActiveSpreadsheet();
  if (classeur.getSheetByName(ONGLET_PERSONNES) && classeur.getSheetByName(ONGLET_IDEES)) return false;
  const ancien = classeur.getSheetByName(ONGLET_ANCIEN);
  if (!ancien) return false;                       // installation neuve : rien à migrer
  const texte = lireTexteAncien(ancien);
  if (!texte) return false;
  const etat = JSON.parse(texte);                   // si le texte est abîmé : erreur, on ne touche à rien
  ecrireEtat(etat);
  ancien.setName(ONGLET_SAUVEGARDE);                // gardé tel quel, en sauvegarde
  return true;
}

// Recolle les morceaux de la colonne A de l'onglet v1
function lireTexteAncien(f) {
  const valeurs = f.getRange(1, 1, MORCEAUX_MAX, 1).getValues();
  let texte = "";
  for (const ligne of valeurs) {
    if (ligne[0] === "") break;
    texte += String(ligne[0]);
  }
  return texte;
}

/* ============================================================
   LECTURE : tableaux → objet de l'appli
   ============================================================ */

function lireEtat() {
  const classeur = SpreadsheetApp.getActiveSpreadsheet();
  const fp = classeur.getSheetByName(ONGLET_PERSONNES);
  const fi = classeur.getSheetByName(ONGLET_IDEES);
  if (!fp || !fi) return null;                      // rien encore : l'appli partira de son état local

  const etat = { personnes: lireTableau(fp, COLONNES_PERSONNES),
                 idees: lireTableau(fi, COLONNES_IDEES) };

  // Réglages : une ligne par clé, valeur JSON (éventuellement découpée sur B, C, D…)
  const fr = classeur.getSheetByName(ONGLET_REGLAGES);
  if (fr && fr.getLastRow() > 1) {
    const valeurs = fr.getRange(2, 1, fr.getLastRow() - 1, fr.getLastColumn()).getValues();
    for (const ligne of valeurs) {
      const cle = String(ligne[0]).trim();
      if (!cle) continue;
      const json = ligne.slice(1).map(String).join("");
      try { etat[cle] = JSON.parse(json); } catch (err) { /* ligne abîmée : ignorée */ }
    }
  }
  return etat;
}

// Lit un onglet décrit par « colonnes » → { id: {champs…} }
function lireTableau(f, colonnes) {
  const resultat = {};
  const derniere = f.getLastRow();
  if (derniere < 2) return resultat;
  const nbCol = colonnes.length + 1;                // + « Autres »
  // getDisplayValues : on relit exactement le texte de la cellule (pas de date convertie)
  const valeurs = f.getRange(2, 1, derniere - 1, nbCol).getDisplayValues();
  for (const ligne of valeurs) {
    const id = String(ligne[0]).trim();
    if (!id) continue;                              // ligne vide (ou ajoutée sans id) : ignorée
    // Les champs inconnus d'abord, pour que les colonnes connues aient le dernier mot
    let objet = {};
    const autres = ligne[colonnes.length];
    if (autres) { try { objet = JSON.parse(autres) || {}; } catch (err) { objet = {}; } }
    colonnes.forEach(([, champ, type], i) => {
      if (!champ || champ === "id") return;
      const brut = String(ligne[i]);
      if (brut === "") {
        // Champs que l'appli attend toujours : gardés en texte vide
        // (ex. qui = "" pour une idée « sans destinataire »)
        if (TOUJOURS.has(champ)) objet[champ] = ""; else delete objet[champ];
        return;
      }
      if (type === "nombre") { const n = Number(brut); if (!isNaN(n)) objet[champ] = n; }
      else if (type === "oui") { if (/^(oui|1|vrai|true|x)$/i.test(brut.trim())) objet[champ] = 1; }
      else objet[champ] = brut;
    });
    resultat[id] = objet;
  }
  return resultat;
}

/* ============================================================
   ÉCRITURE : objet de l'appli → tableaux
   ============================================================ */

function ecrireEtat(etat) {
  const classeur = SpreadsheetApp.getActiveSpreadsheet();
  const personnes = etat.personnes || {};
  const idees = etat.idees || {};

  // Personnes, triées par rang (l'ordre de l'appli)
  const idsP = Object.keys(personnes).sort((a, b) =>
    (personnes[a].rang ?? 999) - (personnes[b].rang ?? 999) || a.localeCompare(b));
  ecrireTableau(onglet(classeur, ONGLET_PERSONNES), COLONNES_PERSONNES,
    idsP.map(id => ligneDe(id, personnes[id], COLONNES_PERSONNES)));

  // Idées, triées par année (récentes en haut), puis pour qui, puis date de création
  const nomDe = id => (personnes[id] && personnes[id].nom) || "";
  const idsI = Object.keys(idees).sort((a, b) => {
    const A = idees[a], B = idees[b];
    return (B.annee || 0) - (A.annee || 0)
      || nomDe(A.qui).localeCompare(nomDe(B.qui))
      || String(A.cree || "").localeCompare(String(B.cree || ""));
  });
  ecrireTableau(onglet(classeur, ONGLET_IDEES), COLONNES_IDEES,
    idsI.map(id => {
      const ligne = ligneDe(id, idees[id], COLONNES_IDEES);
      ligne[2] = nomDe(idees[id].qui);              // « Pour (prénom) », juste pour lire le Sheet
      return ligne;
    }));

  // Réglages : toutes les autres clés de l'état
  const lignesR = [];
  for (const cle of Object.keys(etat)) {
    if (cle === "personnes" || cle === "idees") continue;
    lignesR.push([cle].concat(decouper(JSON.stringify(etat[cle]))));
  }
  const largeur = Math.max(2, ...lignesR.map(l => l.length));
  lignesR.forEach(l => { while (l.length < largeur) l.push(""); });
  const fr = onglet(classeur, ONGLET_REGLAGES);
  fr.clearContents();
  const entete = ["Clé", "Valeur (JSON)"];
  while (entete.length < largeur) entete.push("(suite)");
  fr.getRange(1, 1, 1, largeur).setValues([entete]).setFontWeight("bold");
  if (lignesR.length) fr.getRange(2, 1, lignesR.length, largeur).setNumberFormat("@").setValues(lignesR);

  // Date du dernier enregistrement, en haut de l'onglet Personnes (cellule hors tableau)
  const fp = classeur.getSheetByName(ONGLET_PERSONNES);
  fp.getRange(1, COLONNES_PERSONNES.length + 3).setValue("Dernier enregistrement : " + new Date().toLocaleString("fr-FR"));
}

// Une ligne du tableau pour un objet : colonnes connues + « Autres » (JSON des champs inconnus)
function ligneDe(id, objet, colonnes) {
  objet = objet || {};
  const connus = new Set(colonnes.map(c => c[1]).filter(Boolean));
  const ligne = colonnes.map(([, champ, type]) => {
    if (champ === "id") return id;
    if (!champ) return "";
    const v = objet[champ];
    if (v === undefined || v === null || v === "") return "";
    if (type === "oui") return v ? "oui" : "";
    return String(v);
  });
  const autres = {};
  for (const k of Object.keys(objet)) if (!connus.has(k) && k !== "id") autres[k] = objet[k];
  ligne.push(Object.keys(autres).length ? JSON.stringify(autres) : "");
  return ligne;
}

// Réécrit tout un onglet : en-tête en gras + lignes, au format texte brut
function ecrireTableau(f, colonnes, lignes) {
  const entete = colonnes.map(c => c[0]).concat(["Autres (JSON)"]);
  const nbCol = entete.length;
  f.getRange(1, 1, Math.max(f.getMaxRows(), 1), nbCol).clearContent();
  f.getRange(1, 1, 1, nbCol).setValues([entete]).setFontWeight("bold");
  f.setFrozenRows(1);
  if (lignes.length) {
    // Format « texte brut » : sans lui, Sheets transformerait « 2026-12-01 » en date
    // ou un texte commençant par « = » en formule.
    f.getRange(2, 1, lignes.length, nbCol).setNumberFormat("@").setValues(lignes);
  }
}

// L'onglet demandé (créé s'il n'existe pas)
function onglet(classeur, nom) {
  return classeur.getSheetByName(nom) || classeur.insertSheet(nom);
}

// Découpe un long texte en morceaux de 45 000 caractères (sans couper un emoji en deux)
function decouper(texte) {
  const morceaux = [];
  let debut = 0;
  while (debut < texte.length) {
    let fin = Math.min(debut + TAILLE_MORCEAU, texte.length);
    const code = texte.charCodeAt(fin - 1);
    if (fin < texte.length && code >= 0xD800 && code <= 0xDBFF) fin--;
    morceaux.push(texte.slice(debut, fin));
    debut = fin;
  }
  return morceaux.length ? morceaux : [""];
}

/* ---- Petits outils ---- */

// Compare la clé reçue à la propriété CLE du script
function cleValide(cle) {
  const attendue = PropertiesService.getScriptProperties().getProperty("CLE");
  return !!attendue && cle === attendue;
}

// Réponse JSON (Apps Script ajoute lui-même l'autorisation CORS)
function repondre(objet) {
  return ContentService.createTextOutput(JSON.stringify(objet))
    .setMimeType(ContentService.MimeType.JSON);
}

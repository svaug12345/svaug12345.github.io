/* ============================================================
   ancetres.js — les générations ANCIENNES de l'arbre (données publiques)
   ------------------------------------------------------------
   ⚠️ Dépôt PUBLIC : ici, seulement des personnes décédées ou nées il y a
   plus de cent ans. Les générations d'aujourd'hui sont CHIFFRÉES dans
   vivants.json (voir outils/arbre-chiffrer.py) : ne jamais les écrire ici.

   PERSONNES : une ligne par personne
     nom, prenom (affiché sur l'étiquette), complet (tous les prénoms)
     fil         = couleur du fil : "v" Vaugoude, "m" Malherbaud, "g" Gaujal
     n / d       = naissance / décès : [date, lieu]
     x, r        = place sur le tissu : centre en x, rangée r (0 = la plus ancienne)
     notes       = phrases en plus ; doute = lecture à vérifier sur l'original
   UNIONS : parents [..], m = mariage [date, lieu], enfants [..]
   VISITE : les étapes de la visite guidée (qui = étiquettes à cadrer)
   ============================================================ */
window.ARBRE = {
  personnes: {
    /* ----- Rangée 0 ----- */
    christophe1: { nom: "Malherbaud", prenom: "Christophe", fil: "m", n: ["23/11/1794", "La Faye (Creuse)"], d: ["9/05/1871", "Saint-Silvain-Montaigut"], x: 1455, r: 0, notes: ["Cultivateur."], doute: "l'année de son décès" },
    fourgeau: { nom: "Fourgeau", prenom: "Léonarde", fil: "m", n: ["1/07/1791", "La Brionne"], d: ["27/10/1877", "Saint-Silvain-Montaigut"], x: 1625, r: 0 },
    /* ----- Rangée 1 ----- */
    jbv: { nom: "Vaugoude", prenom: "Jean Baptiste", fil: "v", d: ["26/03/1829", "Rueil (Eure)"], x: 310, r: 1, doute: "l'année et le lieu de son décès" },
    delfosse: { nom: "Delfosse", prenom: "Gabrielle", complet: "Gabrielle Anne", fil: "v", d: ["2/05/1845", "Pacy (Eure)"], x: 480, r: 1 },
    jacquesm: { nom: "Malherbaud", prenom: "Jacques", fil: "m", n: ["1818", "La Faye (Creuse)"], d: ["13/04/1885", "les Jarousses"], x: 1330, r: 1, notes: ["Maçon."] },
    inconnu: { nom: "Père", prenom: "inconnu", fil: "x", x: 1580, r: 1, fantome: 1 },
    leonarde: { nom: "Malherbaud", prenom: "Léonarde", fil: "m", n: ["12/04/1817", "La Faye (Creuse)"], d: ["23/11/1875", "les Jarousses"], x: 1750, r: 1, doute: "l'année de son décès" },
    pierrel: { nom: "Lascour-Giraud", prenom: "Pierre", fil: "m", n: ["8/03/1812", "les Jarousses"], d: ["14/09/1859", "les Jarousses"], x: 1975, r: 1, doute: "les jours de naissance et de décès" },
    roussy: { nom: "Roussy", prenom: "Marie", fil: "m", n: ["14/01/1813", "Le Grand-Bourg"], d: ["15/01/1868", "les Jarousses"], x: 2145, r: 1 },
    /* ----- Rangée 2 ----- */
    jacquesv1: { nom: "Vaugoude", prenom: "Jacques", complet: "Jacques Sévère", fil: "v", n: ["4/02/1820", "Hécourt (Eure)"], x: 395, r: 2, doute: "son deuxième prénom" },
    fendt: { nom: "Fendt", prenom: "Marguerite", fil: "v", n: ["15/03/1824", "Breistroff-la-Grande (Moselle)"], x: 565, r: 2, doute: "son lieu de naissance" },
    christophe2: { nom: "Malherbaud", prenom: "Christophe", fil: "m", n: ["23/03/1838", "La Faye (Creuse)"], d: ["24/12/1907", "Paris 15e"], x: 1665, r: 2, doute: "les jours de naissance et de décès",
      notes: ["Fondateur de l'entreprise Malherbaud.", "En 1905, il crée la société en nom collectif Malherbaud et Fils : trois quarts pour lui, un quart pour son fils Jean, au capital de 50 000 francs.", "Sa succession, en 1908, est évaluée à 738 026 francs, soit environ 2 400 000 euros de 2015."],
      achats: [
        ["13/01/1863", "64 ares aux Jarousses", "800 F"], ["11/03/1865", "1 ha 10 aux Jarousses", "2 000 F"],
        ["3/05/1869", "55 ares aux Jarousses", "1 000 F"], ["24/02/1872", "2 ares aux Jarousses", "100 F"],
        ["3/01/1874", "Reprise de droits de succession de Pierre Lascour-Giraud", "2 000 F"],
        ["20/01/1876", "3 ha 72 aux Jarousses", "6 700 F"], ["3/04/1876", "Une grange", ""],
        ["14/04/1884", "9 rue Plumet, Paris : 203 m²", "5 500 F"], ["7/06/1886", "9 ha", "13 000 F"],
        ["5/03/1890", "15 rue Plumet, Paris : 402 m²", "14 000 F"], ["8/07/1893", "55-59 rue d'Alleray, Paris : 3 117 m²", "81 000 F"],
        ["26/08/1896", "Un immeuble", "1 884 F"], ["15/02/1897", "Rue Hébert, Clamart : 352 m²", "5 600 F"],
        ["13/03/1906", "1 ha 97", "3 400 F"] ] },
    annel: { nom: "Lascour-Giraud", prenom: "Anne", fil: "m", n: ["28/06/1841", "les Jarousses"], d: ["1/06/1879", "les Jarousses"], x: 1835, r: 2, doute: "l'année de son décès" },
    /* ----- Rangée 3 ----- */
    jeannette: { nom: "Vaugoude", prenom: "Jeannette", fil: "v", n: ["25/01/1848"], x: 250, r: 3 },
    rosalie: { nom: "Vaugoude", prenom: "Rosalie", fil: "v", n: ["11/08/1862"], x: 426, r: 3 },
    victor: { nom: "Vaugoude", prenom: "Victor", fil: "v", n: ["31/08/1852", "Puteaux"], d: ["25/04/1920", "Puteaux"], x: 615, r: 3 },
    launay: { nom: "Launay", prenom: "Marceline", complet: "Marceline Anastasie Marie", fil: "v", n: ["4/02/1853", "Saint-Bômer (Orne)"], d: ["30/04/1945"], x: 785, r: 3, notes: ["Fille de François Launay et de Marie Poirier."], doute: "son lieu de naissance et son deuxième prénom" },
    jbm: { nom: "Malherbaud", prenom: "Jean Baptiste", fil: "m", n: ["4/10/1870", "les Jarousses"], d: ["2/03/1941", "Paris 15e"], x: 1205, r: 3, notes: ["Associé de son père dans la société Malherbaud et Fils."], doute: "la date de son décès" },
    granger: { nom: "Granger", prenom: "Marie Céleste", fil: "m", n: ["17/04/1872", "Paris 14e"], d: ["27/03/1905", "Paris 15e"], x: 1375, r: 3 },
    auguste: { nom: "Malherbaud", prenom: "Auguste", complet: "Auguste Antoine", fil: "m", n: ["25/11/1867", "les Jarousses"], d: ["13/03/1878", "les Jarousses"], x: 1600, r: 3, doute: "l'année de son décès" },
    alexandre: { nom: "Malherbaud", prenom: "Alexandre", complet: "Alexandre Jacques", fil: "m", n: ["29/11/1864", "les Jarousses"], d: ["21/01/1865", "les Jarousses"], x: 1776, r: 3 },
    genevieve: { nom: "Malherbaud", prenom: "Geneviève", fil: "m", n: ["30/11/1860", "les Jarousses"], d: ["23/05/1940", "Ceyroux (Creuse)"], x: 2215, r: 3, doute: "son lieu de décès" },
    barthelemy: { nom: "Ducoin", prenom: "Barthélemy", fil: "g", x: 2385, r: 3, notes: ["Le couple habitait 17 rue de la Procession, à Paris."] },
    /* ----- Rangée 4 ----- */
    victorm: { nom: "Vaugoude", prenom: "Victor", complet: "Victor Marcel Jacques Louis", fil: "v", n: ["10/03/1889", "Puteaux"], d: ["12/10/1953", "Neuilly"], x: 524, r: 4 },
    marcelf: { nom: "Vaugoude", prenom: "Marcel", complet: "Marcel François Eugène", fil: "v", n: ["2/09/1891", "Puteaux"], d: ["4/11/1892", "Puteaux"], x: 700, r: 4 },
    jacquesv2: { nom: "Vaugoude", prenom: "Jacques", complet: "Jacques Sévère", fil: "v", n: ["13/08/1893", "Puteaux"], d: ["14/06/1982", "Meulan"], x: 915, r: 4, doute: "sa date de naissance (1893 ou 1895)", notes: ["Adresses : 27 rue des Pincevins à Puteaux, puis 57 rue d'Alleray à Paris."] },
    annette: { nom: "Malherbaud", prenom: "Annette", complet: "Annette Marie Geneviève", fil: "m", n: ["10/10/1901", "Paris 15e"], d: ["5/06/1987", "Vaux-sur-Seine"], x: 1085, r: 4 },
    annette0: { nom: "Malherbaud", prenom: "Annette", fil: "m", n: ["1899"], d: ["1899"], x: 1290, r: 4 },
    augusted: { nom: "Ducoin", prenom: "Auguste", fil: "g", n: ["1882", "Paris 15e"], d: ["1883", "Paris 15e"], x: 2212, r: 4 },
    jeanemile: { nom: "Ducoin", prenom: "Jean Émile", fil: "g", n: ["3/04/1882"], d: ["7/10/1882"], x: 2388, r: 4, doute: "sa date de naissance" },
    maried: { nom: "Ducoin", prenom: "Marie", fil: "g", n: ["20/11/1883", "Paris 15e"], d: ["11/07/1973", "Saint-Mandé"], x: 2595, r: 4 },
    henrylouis: { nom: "Gaujal", prenom: "Henry-Louis", fil: "g", x: 2765, r: 4, notes: ["Avocat à Nice."] },
    /* ----- Rangée 5 ----- */
    jacquesv3: { nom: "Vaugoude", prenom: "Jacques", fil: "v", n: ["22/02/1922", "Paris 15e"], d: ["10/03/2003", "Bois-Guillaume"], x: 915, r: 5, deux: 1 },
    houet: { nom: "Houet", prenom: "Mylène", fil: "v", n: ["24/11/1931"], d: ["9/06/2002", "Dieppe"], x: 1085, r: 5, doute: "son année de naissance" },
    maurice: { nom: "Gaujal", prenom: "Maurice", fil: "g", n: ["14/07/1907", "Paris 15e"], d: ["20/10/1962", "Cérilly"], x: 2865, r: 5, notes: ["Travaille chez Malherbaud-Vaugoude."], doute: "son lieu de décès" },
    jumeau: { nom: "Jumeau", prenom: "Suzanne", complet: "Suzanne Marguerite", fil: "g", x: 3035, r: 5 }
  },
  unions: [
    { parents: ["christophe1", "fourgeau"], m: ["29/07/1813", "Saint-Silvain-Montaigut"], enfants: ["leonarde", "jacquesm"] },
    { parents: ["jbv", "delfosse"], enfants: ["jacquesv1"] },
    { parents: ["inconnu", "leonarde"], enfants: ["christophe2"] },
    { parents: ["pierrel", "roussy"], m: ["22/02/1838", "Montaigut"], enfants: ["annel"] },
    { parents: ["jacquesv1", "fendt"], m: ["2/05/1849"], enfants: ["jeannette", "victor", "rosalie"] },
    { parents: ["christophe2", "annel"], m: ["14/02/1860", "Montaigut-le-Blanc", "Contrat chez le notaire de Saint-Vaury, le 2 février 1860."], enfants: ["genevieve", "alexandre", "auguste", "jbm"] },
    { parents: ["victor", "launay"], enfants: ["victorm", "marcelf", "jacquesv2"] },
    { parents: ["jbm", "granger"], m: ["11/01/1898", "Paris 14e"], enfants: ["annette0", "annette"] },
    { parents: ["genevieve", "barthelemy"], m: ["5/02/1881", "Saint-Dizier-Leyrenne"], enfants: ["augusted", "jeanemile", "maried"] },
    { parents: ["jacquesv2", "annette"], m: ["23/04/1921", "Paris 15e"], enfants: ["jacquesv3"], deux: 1 },
    { parents: ["maried", "henrylouis"], m: ["7/10/1905", "Paris 15e"], enfants: ["maurice"] },
    { parents: ["jacquesv3", "houet"], m: ["25/06/1949", "Saint-Cloud"], enfants: [], deux: 1 },
    { parents: ["maurice", "jumeau"], m: ["18/09/1929", "Levallois-Perret"], enfants: [] }
  ],
  cible: "jacquesv3",
  visite: [
    { an: "1794", titre: "La Faye, dans la Creuse", texte: "Christophe Malherbaud y naît le 23 novembre. Il sera cultivateur. En 1813, il épouse Léonarde Fourgeau.", qui: ["christophe1", "fourgeau"] },
    { an: "1838", titre: "Père inconnu", texte: "Leur fille Léonarde met au monde un garçon sans déclarer le père. L'enfant porte le nom de sa mère et le prénom de son grand-père : Christophe Malherbaud.", qui: ["inconnu", "leonarde", "christophe2"] },
    { an: "1863", titre: "Des terres aux Jarousses", texte: "Christophe achète 64 ares, puis 1 hectare 10, puis 55 ares… jusqu'à 3 hectares 72 d'un coup en 1876, et une grange.", qui: ["christophe2", "annel"], fiche: "christophe2" },
    { an: "1884", titre: "De la Creuse à la rue Plumet", texte: "Il achète à Paris : le 9 rue Plumet, le 15 six ans plus tard, puis plus de 3 000 m² rue d'Alleray. L'entreprise Malherbaud est née. À sa mort, sa succession atteint 738 026 francs.", qui: ["christophe2", "jbm"], fiche: "christophe2" },
    { an: "1852", titre: "Les Vaugoude, de l'Eure à Puteaux", texte: "Côté Vaugoude, Jacques vient d'Hécourt, dans l'Eure, et Marguerite Fendt de Moselle. Leur fils Victor naît à Puteaux, et y restera.", qui: ["jacquesv1", "fendt", "victor", "launay"] },
    { an: "1921", titre: "Les deux fils se nouent", texte: "Le 23 avril, à Paris, Jacques Vaugoude épouse Annette Malherbaud, petite-fille de Christophe. À partir d'ici, le fil est jaune et rouge.", qui: ["jacquesv2", "annette", "jacquesv3"] },
    { an: "1929", titre: "Et les cousins Gaujal", texte: "Geneviève, fille aînée de Christophe, fonde l'autre branche. Son petit-fils Maurice Gaujal se marie en 1929 et travaille chez Malherbaud-Vaugoude.", qui: ["genevieve", "barthelemy", "maried", "maurice", "jumeau"] }
  ]
};

/* ============================================================
   donnees.js — la famille de Monique : personnes, histoire, lieux, documents.
   Pour corriger un fait, c'est ICI ; l'affichage est dans site.js.

   Le NUMÉRO d'une personne dit sa place : Monique = 1. Le père de n porte le numéro 2 × n, la mère 2 × n + 1.
   (père de Monique = 2, mère = 3, père de sa mère = 6…). Aucun lien n'est donc à écrire à la main.

   c = d'où vient l'information :
     "acte"  : le document a été lu ;
     "arbre" : repris d'un arbre en ligne, pas vérifié sur les registres ;
   d = les documents (clés de DOCUMENTS) ; doute = ce qui reste incertain.
   Une personne en vie n'a que son nom : ni date, ni lieu, ni note.
   ============================================================ */
"use strict";
const PERSONNES = {
  1: { p: "Monique", n: "Sirotenko" },
  2: { p: "Evdokime", n: "Sirotenko", ne: "31 août 1898, à Koursk (Russie)", mort: "14 mars 1991, à Saint-Girons (Ariège), à 92 ans", m: "Peintre en 1931, mécanicien en 1936, ouvrier agricole en 1946",
       t: "Il loge à l'hôtel du 165, rue de Grenelle quand il épouse Yvonne, la fille de l'hôtelière, le 25 août 1931.",
       doute: "L'acte de mariage écrit deux dates, « trente-un août / treize septembre 1898 » : la Russie avait alors douze ou treize jours de retard sur notre calendrier.", c: "acte", d: ["m1931", "r1931", "r1936", "r1946", "insee"] },
  3: { p: "Yvonne Élodie Fanny", n: "Poignant", ne: "24 octobre 1894, rue des Martyrs, à Paris (18e)", mort: "16 octobre 1970, à Villebon-sur-Yvette, à 75 ans", m: "Dactylo en 1936",
       t: "Née à cinq heures du soir. On ne lui a trouvé ni frère ni sœur, comme le dit la famille.", c: "acte", d: ["n1894", "m1931", "r1926", "r1931", "r1936", "r1946", "tombe"] },
  4: { p: "Parfiry", n: "Sirotenko", mort: "avant août 1931",
       t: "Son nom n'est connu que par l'acte de mariage de son fils.", doute: "La famille raconte qu'il a été tué pendant la Révolution russe. L'acte dit seulement qu'il est décédé, sans date ni lieu.", c: "acte", d: ["m1931"] },
  5: { p: "Anastasia", n: "Kusk", t: "En août 1931, l'acte de mariage de son fils la dit veuve, sans profession, et domiciliée à Kharkoff (aujourd'hui Kharkiv, en Ukraine).",
       doute: "Son nom est difficile à lire : « Amastasiay Kusk ». Et la famille la croyait morte pendant la Révolution, alors que ce papier la donne en vie en 1931.", c: "acte", d: ["m1931"] },
  6: { p: "Rémi", n: "Poignant", ne: "21 octobre 1864, à Brazey-en-Plaine (Côte-d'Or)", mort: "8 janvier 1923, au 165, rue de Grenelle, à Paris (7e), à 58 ans", m: "Hôtelier",
       t: "Fils d'un manouvrier et d'une journalière, il quitte la Bourgogne pour Paris. Soldat à cheval, puis conducteur de convois, il passe quatorze mois en Afrique, en 1888 et 1889. L'armée a noté son portrait : 1 m 64, les cheveux châtains, les yeux gris, le visage ovale. En 1890, il habite 6, rue Dancourt, à Montmartre. En juin 1903, il est au 165, rue de Grenelle. Il y tient son hôtel et y meurt. Des arbres en ligne le disent mort en décembre 1923 : c'est une faute de frappe de la mairie, qui a tapé « décembre » pour « janvier ».",
       c: "acte", d: ["n1864", "mil1884", "m1893", "d1923"] },
  7: { p: "Marie Élodie", n: "Paris", ne: "25 mars 1870, à Cousance (Jura)", mort: "1947, à Villebon-sur-Yvette (le 28 octobre, d'après un arbre en ligne)", m: "Hôtelière, patronne",
       t: "Fille d'un garçon meunier du Jura. Devenue veuve, elle dirige seule l'hôtel du 165, rue de Grenelle. En 1936, elle y vit avec sa fille et son gendre.", c: "acte", d: ["n1870", "m1893", "r1926", "r1931", "r1936", "tombe"] },
  12: { p: "Rémi", n: "Poignant", ne: "14 novembre 1826, à Brazey-en-Plaine", mort: "6 juin 1911", m: "Manouvrier", t: "Marié le 25 avril 1855 à Brazey-en-Plaine. Il signe l'acte de naissance de son fils.", doute: "Naissance et décès viennent d'arbres en ligne ; le mariage et le métier, de l'acte de 1864.", c: "acte", d: ["n1864"] },
  13: { p: "Marguerite", n: "Frizon", ne: "30 septembre 1823, à Brazey-en-Plaine", mort: "17 février 1907", m: "Journalière", doute: "Naissance et décès viennent d'arbres en ligne ; le mariage et le métier, de l'acte de 1864.", c: "acte", d: ["n1864"] },
  14: { p: "François", n: "Paris", ne: "5 avril 1842, à Châtenois (Jura)", mort: "avant décembre 1893", m: "Meunier, à Gizia puis à Cousance",
        t: "Il naît sans père déclaré. Ses parents se marient le 29 avril 1847 et son père le reconnaît ce jour-là : à cinq ans, il devient François Paris.", c: "acte", d: ["m1869", "n1870", "m1893"] },
  15: { p: "Marie Virginie", n: "Tamisier", ne: "6 janvier 1847, au hameau de Fléria, à Cousance (Jura)", mort: "31 mars 1920, au 165, rue de Grenelle, à 73 ans", m: "Domestique, puis cultivatrice",
        t: "Elle se marie le 30 décembre 1869 et déclare ne pas savoir signer. Elle finit sa vie à Paris, à l'hôtel de sa fille.", c: "acte", d: ["n1847", "m1869", "d1920"] },
  24: { p: "Bénigne", n: "Poignant", ne: "1800", mort: "1888", c: "arbre" },
  25: { p: "Anne", n: "Ruinet", ne: "1797", mort: "1879", c: "arbre" },
  27: { p: "Anne", n: "Frizon", ne: "1789", mort: "1871", t: "Le père de Marguerite n'est pas nommé : l'enfant porte le nom de sa mère.", c: "arbre" },
  28: { p: "François", n: "Paris, père", ne: "vers 1800", m: "Propriétaire à Châtenois", t: "Il épouse Catherine en 1847 et reconnaît leur fils. En 1869, à 69 ans, il envoie quelqu'un le représenter au mariage de François.", c: "acte", d: ["m1869"] },
  29: { p: "Catherine", n: "Perrot", mort: "20 août 1851, à Châtenois", t: "Veuve d'un premier mari quand naît François.", doute: "La lecture de son nom reste à confirmer.", c: "acte", d: ["m1869"] },
  30: { p: "Claude Marie Constantin", n: "Tamisier", ne: "8 février 1817, à Cousance", mort: "6 février 1897, à Cousance", m: "Propriétaire cultivateur à Fléria", doute: "Le jour de sa naissance et celui de son décès viennent d'un arbre en ligne.", c: "acte", d: ["n1847", "m1869"] },
  31: { p: "Marie Thérèse", n: "Cabut", ne: "vers 1824", mort: "avant 1897", m: "Cultivatrice", t: "Mariée le 2 février 1844 à Cousance, d'après un arbre en ligne.", c: "acte", d: ["n1847", "m1869"] },
  48: { p: "Pierre", n: "Poignant", mort: "1818", c: "arbre" }, 49: { p: "Marie", n: "Chapotet", c: "arbre" },
  50: { p: "Rémi", n: "Ruinet", c: "arbre" }, 51: { p: "Claudine", n: "Boule", mort: "1825", c: "arbre" },
  54: { p: "Pierre", n: "Frizon", ne: "1762", mort: "1831", c: "arbre" }, 55: { p: "Marguerite Claudine", n: "Lambelot", ne: "1764", mort: "1819", c: "arbre" },
  60: { p: "Pierre", n: "Tamisier", c: "arbre" }, 61: { p: "Marie", n: "Guyon", c: "arbre" },
  108: { p: "Pierre", n: "Frizon", ne: "1731", mort: "1768", c: "arbre" }, 109: { p: "Philippine", n: "Mignot", ne: "1728", mort: "1810", c: "arbre" },
  110: { p: "Claude", n: "Lambelot", ne: "1717", mort: "1772", c: "arbre" }, 111: { p: "Jeanne", n: "Gardey", ne: "1725", mort: "1791", c: "arbre" },
  216: { p: "Mathieu", n: "Frizon", ne: "1700", mort: "1734", c: "arbre" }, 217: { p: "Marie", n: "Dumilieu", ne: "1695", mort: "1767", c: "arbre" },
  218: { p: "Philibert", n: "Mignot", ne: "1693", mort: "1738", c: "arbre" }, 219: { p: "Denize", n: "François", ne: "1692", mort: "1744", c: "arbre" },
  220: { p: "Nicolas", n: "Lambelot", ne: "1672", mort: "1734", c: "arbre" }, 221: { p: "Jeanne", n: "Chat", ne: "1688", mort: "1751", c: "arbre" },
  222: { p: "Jean", n: "Gardey", ne: "vers 1700", mort: "1735", c: "arbre" }, 223: { p: "Claudine", n: "Bussière", ne: "1700", mort: "1750", c: "arbre" },
  432: { p: "Nicolas", n: "Frizon", ne: "vers 1675", mort: "1726", c: "arbre" }, 433: { p: "Françoise", n: "Corbier", ne: "1675", mort: "1735", c: "arbre" },
  434: { p: "Joseph", n: "Dumilieu", mort: "1728", c: "arbre" }, 435: { p: "Guillemette", n: "Morelot", ne: "1661", mort: "1709", c: "arbre" },
  440: { p: "Claude", n: "Lambelot", ne: "1642", mort: "1691", c: "arbre" }, 441: { p: "Marguerite", n: "Carrelet", ne: "1633", mort: "1706", c: "arbre" },
  442: { p: "Rémy", n: "Chat", mort: "1704", c: "arbre" }, 443: { p: "Reine", n: "Delafize", ne: "1657", mort: "1688", c: "arbre" },
  446: { p: "Jean", n: "Bussière", ne: "1678", mort: "1735", c: "arbre" }, 447: { p: "Claudine", n: "Baudot", ne: "1676", mort: "1747", c: "arbre" },
  864: { p: "Jean", n: "Frizon", mort: "1695", c: "arbre" }, 865: { p: "Reine", n: "Brizebarre", mort: "1699", c: "arbre" },
  868: { p: "Jean", n: "Dumilieu", c: "arbre" }, 869: { p: "Marie", n: "Bonjour", c: "arbre" },
  870: { p: "Jean", n: "Morelot, dit Pierregrand", ne: "1622", mort: "1684", c: "arbre" }, 871: { p: "Marguerite", n: "Capitain", c: "arbre" },
  880: { p: "Louis", n: "Lambelot", ne: "vers 1611", c: "arbre" }, 881: { p: "Jeanne", n: "Masson", ne: "vers 1615", c: "arbre" },
  882: { p: "Pierre", n: "Carrelet", c: "arbre" }, 883: { p: "Pierrette", n: "Porcherot", c: "arbre" },
  884: { p: "Jean", n: "Chat", c: "arbre" }, 885: { p: "Florence", n: "Leblanc", c: "arbre" },
  886: { p: "Rémy", n: "Delafize", ne: "1635", mort: "1680", c: "arbre" }, 887: { p: "Denise", n: "Mairet", ne: "1634", mort: "1700", c: "arbre" },
  892: { p: "Jean", n: "Bussière", ne: "1657", mort: "1685", c: "arbre" }, 893: { p: "Denise", n: "Lefèvre", mort: "1680", c: "arbre" },
  894: { p: "Pierre", n: "Baudot", c: "arbre" }, 895: { p: "Claudine", n: "Clerc", ne: "vers 1646", mort: "1698", c: "arbre" },
  1760: { p: "Denis", n: "Lambelot", ne: "vers 1591", mort: "1631", c: "arbre" }, 1761: { p: "Claudine", n: "Villerault", c: "arbre" },
  1762: { p: "Jean", n: "Masson", c: "arbre" }, 1763: { p: "Marguerite", n: "Moreaux", c: "arbre" },
  1772: { p: "Pierre", n: "Delafize", c: "arbre" }, 1773: { p: "Anne", n: "Parizon", c: "arbre" },
  1774: { p: "Jean", n: "Mairet", ne: "vers 1613", c: "arbre" }, 1775: { p: "Anne", n: "Theurel, dite Bernard", c: "arbre" },
  3550: { p: "Pierre", n: "Theurel, dit Bernard", mort: "1614", c: "arbre" }, 3551: { p: "Jehanne", n: "Philippon", ne: "vers 1590", mort: "1631", c: "arbre" }
};

/* L'histoire. qui = les numéros des personnes citées (elles deviennent des boutons sous le texte). */
const HISTOIRE = [
  { an: "1842 – 1870", titre: "Un moulin dans le Jura", qui: [14, 15, 28, 30], texte: [
    "En 1842, un petit François naît à Châtenois, dans le Jura. Aucun père n'est déclaré. Cinq ans plus tard, ses parents se marient, et son père le reconnaît le même jour. Il s'appellera François Paris.",
    "Il devient meunier. Le 30 décembre 1869, à Cousance, il épouse Virginie Tamisier, une fille de cultivateurs. Leur fille Élodie naît au printemps suivant."] },
  { an: "1864 – 1893", titre: "Un Bourguignon à Montmartre", qui: [6, 7, 12, 13], texte: [
    "Rémi Poignant naît en 1864 à Brazey-en-Plaine, en Côte-d'Or. Son père travaille à la journée dans les fermes, sa mère aussi. Lui part pour Paris et devient hôtelier.",
    "Le 7 décembre 1893, il épouse Élodie Paris à la mairie du 18e. Un cuisinier, un maître d'hôtel, un coupeur en cuir et un culottier signent comme témoins."] },
  { an: "1885 – 1889", titre: "Rémi, soldat à cheval", qui: [6], texte: [
    "À vingt et un ans, Rémi entre au 10e régiment de hussards, des soldats à cheval. Il passe ensuite aux équipages, qui conduisent les convois de l'armée.",
    "Du 12 juillet 1888 au 25 septembre 1889, il sert en Afrique. Sa fiche ne dit pas dans quel pays. Il rentre avec un certificat de bonne conduite."] },
  { an: "1894", titre: "Yvonne, l'enfant unique", qui: [3], texte: [
    "Yvonne Élodie Fanny naît le 24 octobre 1894, à cinq heures du soir, rue des Martyrs. On ne lui a trouvé ni frère ni sœur."] },
  { an: "1903 – 1931", titre: "L'hôtel du 165, rue de Grenelle", qui: [6, 15, 7, 3], texte: [
    "En juin 1903, la famille est au 165, rue de Grenelle, dans le 7e arrondissement. Rémi et Élodie y tiennent un hôtel. La grand-mère Virginie y meurt en 1920. Rémi y meurt à son tour le 8 janvier 1923. Élodie, veuve, en reste la patronne.",
    "On y loge des gens de partout. Au recensement de 1931, les chambres abritent un chauffeur, une vendeuse, un coiffeur, des maçons italiens, un artiste de cinéma. Et beaucoup de Russes, arrivés après la Révolution."] },
  { an: "1931", titre: "Le locataire venu de Koursk", qui: [2, 3, 4, 5], texte: [
    "L'un de ces Russes s'appelle Evdokime Sirotenko. Il est né à Koursk en 1898. Cette année-là, l'agent du recensement le trouve seul dans sa chambre, au 165, rue de Grenelle. À la première ligne de l'immeuble, il a inscrit la patronne, Élodie, et sa fille Yvonne.",
    "Quelques mois plus tard, le 25 août 1931, Evdokime épouse Yvonne. Il a trente-deux ans, elle en a trente-six. Il se dit peintre."] },
  { an: "1936", titre: "Sous le même toit", qui: [7, 3, 2], texte: [
    "Cinq ans après, la famille vit toujours à l'hôtel. Élodie est la patronne, Yvonne est dactylo. Evdokime est mécanicien, et toujours de nationalité russe."] },
  { an: "1946", titre: "La porte d'à côté", qui: [3, 2], texte: [
    "Après la guerre, la famille habite au 167, la porte d'à côté. Au 165, l'agent du recensement ne trouve plus ni patronne ni locataires russes : l'hôtel a sans doute fermé.",
    "Evdokime est toujours de nationalité russe. Il est devenu ouvrier agricole, et il est absent le jour du recensement. Le papier ne dit pas où il travaille."] },
  { an: "1947 – 1991", titre: "De Paris à l'Ariège", qui: [7, 3, 2], texte: [
    "Élodie puis Yvonne finissent leur vie à Villebon-sur-Yvette, en 1947 et en 1970. Elles reposent ensemble au cimetière du village. Evdokime meurt en 1991 à Saint-Girons, au pied des Pyrénées. Il avait quatre-vingt-douze ans, et 2 400 kilomètres le séparaient de Koursk."] }
];

/* Les lieux : [latitude, longitude]. pos = de quel côté écrire le nom sur la carte. */
const LIEUX = [
  { nom: "Paris", ll: [48.857, 2.31], pos: "g", texte: "Rue des Martyrs, où naît Yvonne en 1894. Rue Dancourt, où habite Rémi dès 1890. Et surtout le 165, rue de Grenelle : l'hôtel de la famille, au moins de 1903 à 1936.", qui: [6, 7, 3, 2, 15] },
  { nom: "Villebon-sur-Yvette", ll: [48.70, 2.24], pos: "gb", texte: "Élodie y meurt en 1947 et sa fille Yvonne en 1970. Elles ont la même tombe.", qui: [7, 3] },
  { nom: "Brazey-en-Plaine", ll: [47.137, 5.215], pos: "g", texte: "Un village de Côte-d'Or, près de Saint-Jean-de-Losne. C'est le berceau des Poignant et des Frizon, que des arbres en ligne font remonter aux années 1600.", qui: [6, 12, 13, 54] },
  { nom: "Châtenois", ll: [47.166, 5.55], pos: "d", texte: "Dans le Jura, près de Dole. François Paris y naît en 1842.", qui: [14, 28, 29] },
  { nom: "Cousance", ll: [46.53, 5.39], pos: "b", texte: "Dans le Jura, au sud de Lons-le-Saunier. Les Tamisier y cultivent la terre, au hameau de Fléria. Élodie y naît en 1870.", qui: [7, 15, 30, 31] },
  { nom: "Saint-Girons", ll: [42.985, 1.146], pos: "h", texte: "En Ariège, au pied des Pyrénées. Evdokime y meurt en 1991.", qui: [2] },
  { nom: "Koursk", ll: [51.73, 36.19], loin: true, texte: "En Russie, à environ 190 kilomètres au nord de Kharkiv. Evdokime y naît en 1898. La ville est souvent située en Ukraine, car la frontière est toute proche.", qui: [2] },
  { nom: "Kharkiv", ll: [49.99, 36.23], loin: true, texte: "En Ukraine. On disait Kharkoff. En 1931, l'acte de mariage y place la mère d'Evdokime.", qui: [5] }
];

const DOCUMENTS = {
  n1847: { t: "Naissance de Virginie Tamisier", quand: "7 janvier 1847, Cousance", dit: "Constantin Tamisier, cultivateur à Fléria, présente une fille née la veille à six heures du matin. Sa mère est Marie Cabut.", ref: "Archives du Jura, 3E/2903, vue 150", l: "https://archives39.fr/ark:/36595/qxdp67hfg28z/5540b29b-5d44-40df-a331-b26494fe7706" },
  n1864: { t: "Naissance de Rémi Poignant", quand: "21 octobre 1864, Brazey-en-Plaine", dit: "Le père, manouvrier, présente un garçon né le jour même à trois heures du soir. L'acte rappelle le mariage des parents, le 25 avril 1855.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/022, acte 70, vue 88" },
  m1869: { t: "Mariage de François Paris et Virginie Tamisier", quand: "30 décembre 1869, Cousance", dit: "Il nomme les quatre parents, et raconte la reconnaissance de François en 1847. La mariée et sa mère ne savent pas signer.", ref: "Archives du Jura, 3E/2912, acte 16, vue 207", l: "https://archives39.fr/ark:/36595/0dz1kw4qj6l3/2b4ccdbb-a110-4103-af41-56ca8f6cd0af" },
  n1870: { t: "Naissance de Marie Élodie Paris", quand: "26 mars 1870, Cousance", dit: "Le père, garçon meunier, déclare une fille née la veille, à onze heures du matin.", ref: "Archives du Jura, 3E/2905, acte 14, vue 160", l: "https://archives39.fr/ark:/36595/p57jwtx96hkl/215a1c67-8a3b-499b-9825-7fc97729620d" },
  m1893: { t: "Mariage de Rémi Poignant et Élodie Paris", quand: "7 décembre 1893, Paris (18e)", dit: "Rémi est hôtelier et habite 6, rue Dancourt. Le père d'Élodie est déjà mort.", ref: "Archives de Paris, V4E 10285, acte 2096, vue 12" },
  n1894: { t: "Naissance d'Yvonne Poignant", quand: "27 octobre 1894, Paris (18e)", dit: "Née le 24 à cinq heures du soir, rue des Martyrs. La marge indique son décès à Villebon-sur-Yvette, le 16 octobre 1970.", ref: "Archives de Paris, V4E 10300, acte 4988, vue 1" },
  d1920: { t: "Décès de Virginie Tamisier", quand: "31 mars 1920, Paris (7e)", dit: "Veuve de François Paris, elle meurt au 165, rue de Grenelle.", ref: "Archives de Paris, 7D 167, acte 674, vue 27" },
  mil1884: { t: "Fiche militaire de Rémi Poignant", quand: "classe 1884, bureau d'Auxonne", dit: "Hussard, puis conducteur du train des équipages. En Afrique de juillet 1888 à septembre 1889. Elle donne aussi son portrait et ses adresses à Paris en 1890 et 1903.", ref: "Archives de la Côte-d'Or, R 2197, matricule 1109, vue 118" },
  d1923: { t: "Décès de Rémi Poignant", quand: "8 janvier 1923, Paris (7e)", dit: "Il meurt chez lui, au 165, rue de Grenelle, à huit heures du soir. L'acte est daté par erreur de décembre ; la table des décès dit bien janvier.", ref: "Archives de Paris, 7D 177, acte 57, vue 6" },
  r1926: { t: "Recensement de 1926", quand: "165, rue de Grenelle, Paris (7e)", dit: "Élodie est patronne de l'hôtel, avec sa fille Yvonne et une femme de chambre. Plusieurs locataires viennent déjà de Russie.", ref: "Archives de Paris, D2M8 236, vue 303" },
  r1931: { t: "Recensement de 1931", quand: "165, rue de Grenelle, Paris (7e)", dit: "Élodie et Yvonne au premier logement, Evdokime Sirotenko au douzième.", ref: "Archives de Paris, D2M8 381, vue 330" },
  m1931: { t: "Mariage d'Evdokime Sirotenko et Yvonne Poignant", quand: "25 août 1931, Paris (7e)", dit: "Il donne la naissance d'Evdokime à Koursk et le nom de ses parents. Son père est décédé, sa mère habite Kharkoff.", ref: "Archives de Paris, 7M 240, acte 745, vue 19" },
  r1936: { t: "Recensement de 1936", quand: "165, rue de Grenelle, Paris (7e)", dit: "Élodie, patronne ; Yvonne, dactylo ; Evdokime, mécanicien, de nationalité russe.", ref: "Archives de Paris, D2M8 568, vue 334" },
  r1946: { t: "Recensement de 1946", quand: "167, rue de Grenelle, Paris (7e)", dit: "La famille habite la maison voisine. Evdokime est ouvrier agricole, de nationalité russe, absent ce jour-là.", ref: "Archives de Paris, D2M8 861, vue 102" },
  tombe: { t: "Tombe d'Élodie et Yvonne Poignant", quand: "cimetière de Villebon-sur-Yvette", dit: "« Yvonne Poignant 1894-1970 » et « Mme Élodie Poignant », morte en 1947.", ref: "Photos publiées sur Geneanet" },
  insee: { t: "Décès d'Evdokime Sirotenko", quand: "14 mars 1991, Saint-Girons (Ariège)", dit: "Relevé du fichier national des décès : né le 31 août 1898 à Koursk, en Russie.", ref: "Fichier des décès de l'INSEE, acte 19" }
};

// Les pistes : ce qui n'est PAS prouvé. Rien d'ici ne doit entrer dans PERSONNES tant qu'un registre n'a pas été lu.
// force = "Simple hypothèse" (ou un autre mot court) ; qui = les personnes concernées (un lien apparaît sur leur fiche).
const PISTES = [
  { id: "korotcha", t: "La famille d'Evdokime venait-elle de Korotcha ?", force: "Simple hypothèse", qui: [2, 4, 5],
    trouve: "Le papier du mariage dit « né à Kursk ». Ce mot désigne une ville, mais aussi toute une province. Korotcha, une petite ville entre Koursk et Kharkiv, en faisait partie. Plusieurs personnes nommées Sirotenko y sont nées, surtout au hameau de Dolgi.",
    manque: "Le baptême d'Evdokime, en 1898. Les registres de Korotcha sont aux archives de Belgorod, en Russie. Le nom Sirotenko est aussi courant en Ukraine.",
    ref: "Liste russe des victimes de la répression soviétique (openlist.wiki) ; archives de Belgorod, fonds 137" },
  { id: "konstantin", t: "Evdokime avait-il un frère, Konstantin ?", force: "Simple hypothèse", qui: [2, 4],
    trouve: "Un Konstantin Sirotenko, né en 1894 et mort en 1971, avait un père nommé Porfiri, presque comme Parfiry. Son fils est né à Korotcha en 1926. Lui-même a vécu tout près de Kharkiv, la ville où habitait la mère d'Evdokime en 1931.",
    manque: "Son acte de naissance, avec le nom de sa mère. Cette fiche vient d'un arbre en ligne aujourd'hui disparu : nous n'en avons lu qu'un résumé.",
    ref: "Arbre publié en ligne, vgdru.com" },
  { id: "naissance", t: "Evdokime est-il né un mois plus tôt ?", force: "Simple hypothèse", qui: [2],
    trouve: "En Russie, on donnait souvent à l'enfant le nom du saint fêté à ce moment-là. Or la Saint-Evdokime tombe le 31 juillet de l'ancien calendrier russe. Il est peut-être né le 31 juillet 1898, et non le 31 août.",
    manque: "Son baptême. En 1931, à Paris, sa date de naissance a été donnée par des témoins, sans papier russe.",
    ref: "Mariage de 1931 ; calendrier orthodoxe" }
];

const QUESTIONS = [
  { q: "Que sont devenus les parents d'Evdokime ?", r: "La famille raconte qu'ils ont été tués pendant la Révolution. En 1931, le papier du mariage dit le père décédé, mais la mère en vie, à Kharkiv. A-t-on reçu d'elle une lettre, une photo ?" },
  { q: "Quand Evdokime est-il arrivé en France ?", r: "On le trouve à Paris en 1931, pas avant. Les archives des réfugiés russes sont gardées par l'OFPRA. La famille peut demander son dossier." },
  { q: "A-t-on gardé ses peintures ?", r: "Il se dit peintre en 1931. Peignait-il des tableaux, ou des murs ? L'acte ne le précise pas." },
  { q: "Comment s'appelait l'hôtel ?", r: "On connaît l'adresse et la patronne, pas l'enseigne. Une vieille facture ou une carte postale le dirait." },
  { q: "Où est enterré Rémi Poignant ?", r: "Il est mort à Paris en janvier 1923. Il n'est inscrit dans aucun des dix-sept cimetières parisiens dont nous avons lu les registres. Est-il à Villebon, avec sa femme et sa fille ?" },
  { q: "Où Evdokime travaillait-il en 1946 ?", r: "Il est ouvrier agricole, loin de la rue de Grenelle. Dans quelle ferme, dans quel village ?" }
];

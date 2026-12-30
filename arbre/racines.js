/* ============================================================
   racines.js — les RACINES : les ancêtres d'avant 1794 (données publiques)
   ------------------------------------------------------------
   Ils ne sont pas sur la feuille de la famille : ils viennent d'arbres
   mis en ligne par d'autres généalogistes, à confirmer un jour avec les
   registres paroissiaux (gratuits sur le site des archives de la Creuse
   et de l'Eure).

   LA NUMÉROTATION « SOSA » évite d'écrire qui est l'enfant de qui :
   la personne de départ porte le n° 1, son père le n° 2, sa mère le n° 3 ;
   le père de n est toujours 2n, sa mère 2n + 1. Ex. : 12 et 13 = parents de 6.
   Trois départs :
     c = Christophe Malherbaud (1838)   → c12, c13, c24…
     a = Anne Lascour-Giraud (1841)     → a4, a5, a8…
     v = Jean Baptiste Vaugoude (1765)  → v2, v3, v4…

   Une ligne = [n°, nom, prénom, naissance, lieu, décès, lieu, note]
   Date connue « 21/10/1756 », ou « vers 1725 », « avant 1782 », « après 1813 ».
   mariages : n° du père → [date, lieu, note].
   Ajouter un ancêtre = ajouter une ligne : la page calcule sa place seule.
   ============================================================ */
window.RACINES = {
  c: {
    fil: "m",
    // Le bas de cette branche est déjà dans ancetres.js : n° sosa → identifiant
    deja: { 6: "christophe1", 7: "fourgeau" },
    gens: [
      [12, "Malherbaud", "Jean", "21/10/1756", "La Faye (Creuse)", "après 1813", "", "Maçon. Veuf, il se remarie le 5 mars 1806 avec Catherine Laviolette."],
      [13, "Novand", "Françoise", "2/04/1751", "Montaigut-le-Blanc", "24/03/1804", "Saint-Silvain-Montaigut"],
      [14, "Fourgeau", "Antoine", "28/08/1753", "moulin de Favalier, Saint-Victor-en-Marche", "19/11/1832", "Larpent, La Brionne", "Né au moulin, il devient maçon à Larpent."],
      [15, "Létang", "Catherine", "22/01/1761", "Larpent, La Brionne", "27/02/1825", "Larpent, La Brionne", "Cultivatrice à Larpent. D'après ces dates, elle se marie à 14 ans."],
      [24, "Malherbaud", "Jean", "9/04/1714", "Prunieux, Saint-Silvain-Montaigut", "avant 1782", "", "Laboureur et maçon : le premier maçon connu de la lignée. Veuf, il épouse Marguerite Forge le 11 février 1768."],
      [25, "Riffard", "Marie", "30/01/1719", "La Faye (Creuse)", "27/05/1762", "La Faye (Creuse)", "À son mariage, elle est servante au village du Mas, à Saint-Vaury."],
      [26, "Novand", "François", "vers 1725", "", "avant 1782", "", "Sans doute de Montaigut."],
      [27, "Laine", "Marie", "vers 1725", "", "", "", "Sans doute de Montaigut."],
      [28, "Fourgeau", "Léonard", "vers 1730", "", "avant 1762", "", "Meunier, comme son père et son beau-père."],
      [29, "Simonet", "Léonarde", "vers 1730", "", "", "", "Veuve, elle épouse André Bourliaud le 22 février 1762."],
      [30, "Létang", "Joseph", "12/12/1736", "Larpent, La Brionne", "19/12/1810", "Larpent, La Brionne"],
      [31, "Dulac", "Léonarde", "29/10/1740", "Le Lac, Saint-Victor-en-Marche", "8/06/1789", "Larpent, La Brionne"],
      [48, "Malherbaud", "Jean", "4/02/1690", "La Faye (Creuse)", "5/12/1746", "La Faye (Creuse)", "Maître maréchal, c'est-à-dire maréchal-ferrant."],
      [49, "Brulat", "Léonarde", "vers 1683", "", "15/06/1741", "Saint-Silvain-Montaigut", "Elle vient du Monteillard, un village de la paroisse."],
      [50, "Riffard", "Léonard", "vers 1684", "", "5/05/1735", "Charraud, Saint-Silvain-Montaigut", "Laboureur."],
      [51, "Marcaud", "Sylvine", "30/10/1695", "Genouillac (Creuse)", "avant 1735", ""],
      [56, "Fourgeau", "Pierre", "", "", "avant 1750", "", "Meunier au moulin de Favier."],
      [57, "Souchaud", "Claire", "", "", "après 1750", ""],
      [58, "Simonet", "Antoine", "vers 1713", "", "après 1753", "", "Meunier au moulin de Favalier. Veuf, il épouse Jeanne Maumit le 1er février 1753."],
      [59, "Chovet", "Berthe", "vers 1715", "", "14/08/1750", "moulin de Favalier", "Son nom est peut-être Chebros."],
      [60, "Létang", "Jean", "21/09/1708", "Larpent, La Brionne", "", "", "Laboureur à Larpent. Veuf, il épouse Marie Guéride le 2 mars 1745."],
      [61, "Guitard", "Jeanne", "vers 1708", "Saint-Victor-en-Marche", "10/12/1740", "Larpent, La Brionne", "Elle vient de Montpeyroux."],
      [62, "Dulac", "Pierre", "vers 1710"],
      [63, "Vacheron", "Catherine", "vers 1710", "", "", "", "Sans doute de Janaillat."],
      [96, "Malherbaud", "François", "vers 1644", "", "28/03/1709", "La Faye (Creuse)", "Laboureur, surnommé « Coucaud ». C'est le plus ancien Malherbaud retrouvé. Veuf, il épouse Marie Lizoir le 15 avril 1701."],
      [97, "Dumasbonson", "Louise", "vers 1656", "", "29/04/1696", "La Faye (Creuse)", "Son père, né vers 1630, était de Saint-Silvain-Montaigut."],
      [98, "Brulat", "Jacques", "20/07/1664", "Saint-Silvain-Montaigut", "12/05/1729", "Le Monteillard", "Laboureur et sabotier. Il se marie trois fois, la dernière à 57 ans, avec Antoinette Goumy."],
      [99, "Nadaud", "Magdeleine", "vers 1664", "La Chassagne, Gartempe", "26/11/1704", "Le Monteillard"],
      [102, "Marcaud", "Y…", "", "", "", "", "Fendeur de bois en 1695. Son prénom se lit mal : il commence par un Y."],
      [103, "Duchier", "Jeanne"],
      [120, "Létang", "Sylvain", "vers 1680", "", "", "", "De Larpent, paroisse de La Brionne."],
      [121, "Villard", "Marguerite", "vers 1685", "", "", "", "De Saint-Léger-le-Guérétois."],
      [122, "Guitard", "Guillaume", "vers 1681", "", "24/02/1742", "Montpeyroux, Saint-Victor-en-Marche"],
      [123, "Debeauvais", "Marie", "vers 1680", "Pradeau", "avant 1731", ""],
      [196, "Brulat", "Pierre", "vers 1635", "", "13/06/1685", "Le Monteillard"],
      [197, "Giraud", "Silvaine", "vers 1618", "", "7/03/1682", "Saint-Silvain-Montaigut", "C'est l'ancêtre la plus ancienne de tout l'arbre : elle naît sous Louis XIII."],
      [198, "Nadaud", "Jacques", "vers 1640", "", "après 1685", "", "Il habite La Chassagne, paroisse de Gartempe."],
      [199, "Dusouchaud", "Jeanne", "vers 1640", "", "avant 1685", ""],
      [240, "Létang", "Antoine", "vers 1650", "", "25/05/1719", "La Brionne"],
      [241, "Vurignon", "Marthe", "vers 1650", "", "après 1707", ""],
      [242, "Villard", "François", "vers 1655", "", "", "", "Sans doute de Saint-Léger-le-Guérétois."],
      [243, "Villard", "Jeanne", "vers 1655", "", "", "", "Elle porte le même nom que son mari."],
      [244, "Guitard", "Pierre", "vers 1640", "", "4/04/1720", "Montpeyroux, Saint-Victor-en-Marche"],
      [245, "Gloumy", "Françoise", "vers 1652", "", "15/01/1718", "Montpeyroux, Saint-Victor-en-Marche"]
    ],
    mariages: {
      12: ["11/02/1782", "Saint-Silvain-Montaigut"], 14: ["14/02/1775", "La Brionne"],
      24: ["14/02/1735", "Saint-Vaury"], 26: ["vers 1745"], 28: ["avant 1750"], 30: ["6/02/1758", "La Brionne"],
      48: ["8/02/1707", "Saint-Silvain-Montaigut", "Double noce : le même jour, Jacques Brulat, le père de la mariée, veuf, se remarie avec une Jeanne Malherbaud."],
      50: ["11/06/1715", "Saint-Silvain-Montaigut", "Lui vient de La Faye, elle du Masbonson."], 58: ["vers 1730"],
      60: ["18/01/1731", "La Brionne"], 62: ["13/02/1736", "Saint-Victor-en-Marche"], 96: ["vers 1683"],
      98: ["27/02/1685", "Saint-Silvain-Montaigut"], 120: ["7/06/1707", "La Brionne"],
      196: ["vers 1660"], 198: ["vers 1660"], 240: ["vers 1675"], 242: ["vers 1680"]
    }
  },
  a: {
    fil: "m",
    deja: { 2: "pierrel", 3: "roussy" },
    gens: [
      [4, "Lascour-Giraud", "Jacques", "1782", "", "1852", "", "Propriétaire aux Jarousses. Il assiste au mariage de son fils Pierre, en 1838."], [5, "Gorce", "Louise", "1784", "", "20/03/1828", "les Jarousses", "Le jour de sa mort est donné par l'acte de mariage de son fils, qui écrit Gorse."],
      [6, "Roussy", "Pierre", "1783", "", "11/09/1825", "Le Grand-Bourg", "Le jour de sa mort est donné par l'acte de mariage de sa fille. Un autre arbre le fait naître en 1786."], [7, "Biard", "Léonarde", "1791", "", "1857", "", "Veuve, elle vit à La Faye en 1838, comme son frère Jacques, maçon."],
      [8, "Lascour-Giraud", "Jean", "1754", "", "1804"], [9, "Valette", "Marie-Anne", "vers 1750", "", "avant 1805"],
      [10, "Gorce", "René", "vers 1750", "", "1790", "", "René Léonard de ses prénoms complets."], [11, "Lacôte", "Marie", "1753", "", "1790"],
      [12, "Roussy", "André", "vers 1754", "", "1826"], [13, "Suchaud", "Marie", "vers 1754", "", "1815"],
      [14, "Biard", "François"], [15, "Lavaud", "Marie", "vers 1764"],
      [16, "Lascour-Giraud", "Martial", "1728", "", "avant 1773", "", "Appelé aussi Mathias."], [17, "Huguet", "Françoise"],
      [18, "Valette", "Jacques", "vers 1725", "", "après 1773"], [19, "Fauconnier", "Marie-Anne", "vers 1733", "", "1773"],
      [20, "Gorce", "Silvain", "vers 1715", "", "après 1778"], [21, "Duthil", "Marie", "vers 1715", "", "avant 1757"],
      [22, "Lacôte", "André", "vers 1730", "", "1772"], [23, "Peyrot", "Catherine", "vers 1730", "", "1757"],
      [24, "Roussy", "Jacques", "vers 1730"], [25, "Pasty", "Léonarde", "vers 1730"],
      [26, "Suchaud", "Christophe", "vers 1725", "", "", "", "Un autre arbre donne 1731-1793."], [27, "Salot", "Anne", "1732", "", "avant 1777"],
      [28, "Biard", "Pierre", "1722", "", "1758"], [29, "Bataille", "Louise", "vers 1725", "", "après 1779"],
      [30, "Lavaud", "Jacques", "vers 1720", "", "après 1779"], [31, "Roussy", "Marie", "vers 1720", "", "après 1779"],
      [32, "Lascour-Giraud", "Silvain", "vers 1690", "", "avant 1748"], [33, "Dumont", "Gabrielle", "vers 1700", "", "après 1748"],
      [34, "Huguet", "Barthélémy", "vers 1700"], [35, "Ganon", "Anne", "vers 1710", "", "1745"],
      [40, "Gorce", "Jacques", "vers 1690", "", "après 1738"], [41, "Chabreron", "Françoise", "vers 1690", "", "avant 1738"],
      [42, "Duthil", "Joachim", "vers 1692", "", "1732"], [43, "Jabely", "Anne", "vers 1690", "", "avant 1738"],
      [44, "Lacôte", "Philippe", "vers 1705", "", "avant 1752"], [45, "Bonneval", "Catherine", "vers 1705", "", "après 1752"],
      [46, "Peyrot", "Jacques", "vers 1686", "", "1756"], [47, "Geay", "Anne", "vers 1689", "", "1759"],
      [52, "Suchaud", "Antoine", "vers 1700", "", "avant 1752"], [53, "Dupont", "Léonarde", "vers 1700", "", "après 1752"],
      [54, "Salot", "Louis", "vers 1700", "", "après 1752", "", "Un autre arbre donne 1698-1755."], [55, "Bry", "Anne", "vers 1700", "", "entre 1752 et 1760", "", "Un autre arbre donne 1709-1777."],
      [56, "Biard", "Jacques", "1692", "", "1750"], [57, "Desheraud", "Marie", "1689", "", "1741"],
      [58, "Bataille", "Léonard", "vers 1690"], [59, "Aumaume", "Jeanne", "vers 1690"],
      [64, "Lascour-Giraud", "Jean", "vers 1670", "", "", "", "Le plus ancien Lascour-Giraud retrouvé."], [65, "Rochette", "Marguerite", "1668"],
      [66, "Dumont", "Pierre", "vers 1670", "L'Isle, Le Grand-Bourg"], [67, "Dumont", "Jeanne", "vers 1670"],
      [68, "Huguet", "Rémy", "vers 1680"], [69, "Nadeau", "Jeanne", "vers 1680"],
      [70, "Ganon", "Pierre", "vers 1680", "", "avant 1738"], [71, "Peyrot", "Marguerite", "vers 1680", "", "avant 1738"],
      [92, "Peyrot", "Antoine", "vers 1650", "", "après 1705", "", "Avec Marguerite Fournier, il apparaît deux fois dans l'arbre : deux de leurs enfants, Jacques et Marguerite, sont des ancêtres."], [93, "Fournier", "Marguerite", "vers 1655", "", "après 1705", "", "Elle apparaît deux fois dans l'arbre, avec son mari."],
      [94, "Geay", "Louis", "vers 1645"], [95, "Brun", "Anne", "vers 1650"],
      [112, "Biard", "Jean", "vers 1645", "", "1710", "La Faye", "Appelé aussi Léonard."], [113, "Gorse", "Charlotte", "vers 1676", "", "1736"],
      [114, "Desheraud", "Sylvain", "vers 1660", "", "1700"], [115, "Merigaud", "Jeanne", "vers 1665", "", "après 1708"],
      [116, "Bataille", "Léonard", "vers 1665"], [118, "Aumaume", "Louis", "vers 1665"],
      [130, "Rochette", "Antoine", "vers 1640"], [131, "Gazounaud", "Marguerite", "vers 1645"],
      [140, "Ganon", "Jean", "vers 1650", "", "avant 1705"], [141, "Meriguet", "Catherine", "vers 1660", "", "après 1705"],
      [142, "Peyrot", "Antoine", "vers 1650", "", "après 1705", "", "Le même homme apparaît une seconde fois dans l'arbre, comme père de Jacques Peyrot."], [143, "Fournier", "Marguerite", "vers 1655", "", "après 1705", "", "La même femme apparaît une seconde fois dans l'arbre, comme mère de Jacques Peyrot."],
      [226, "Gorse", "Jacques", "vers 1656", "", "1718"], [227, "Dulac", "Jeanne", "vers 1656"]
    ],
    mariages: {}
  },
  v: {
    fil: "v",
    deja: { 1: "jbv" },
    gens: [
      [2, "Vaugoude", "Jean Baptiste", "10/05/1729", "Saint-Étienne-du-Vauvray (Eure)", "17/05/1807", "Breuilpont (Eure)", "Jardinier. Sa fille Julie se marie en 1785 avec Jean Blanchard."],
      [3, "Lamy", "Marie Anne", "19/02/1746", "Merey (Eure)", "25/07/1816", "Breuilpont (Eure)", "Marie Anne Thérèse de ses prénoms complets."],
      [4, "Vaugoude", "Jean", "vers 1708", "Saint-Germain-Langot (Calvados)", "31/07/1785", "Chanu", "Un autre fils, Claude, se marie en 1769 avec Marie-Anne Terrier. Le Chanu de son décès est sans doute celui de l'Eure, tout près de Breuilpont, et non celui de l'Orne."],
      [5, "Mesnier", "Geneviève", "15/02/1701", "Saint-Étienne-du-Vauvray (Eure)", "après octobre 1761", "", "Son nom s'écrit de bien des façons : Mainier, Maynier, Mesnier, Menier."],
      [6, "Lamy", "Pierre", "mars 1714", "La Boissière (Eure)", "après octobre 1761", ""],
      [7, "Le Blanc", "Marie", "vers 1708", "", "4/01/1747", "Merey (Eure)"]
    ],
    mariages: { 2: ["26/10/1761", "Merey (Eure)"], 4: ["3/02/1728", "Saint-Étienne-du-Vauvray (Eure)"], 6: ["21/11/1740", "Merey (Eure)"] }
  }
};

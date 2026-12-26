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
       c: "acte", d: ["n1864", "mil1884", "m1893", "d1907", "d1923"] },
  7: { p: "Marie Élodie", n: "Paris", ne: "25 mars 1870, à Cousance (Jura)", mort: "1947, à Villebon-sur-Yvette (le 28 octobre, d'après un arbre en ligne)", m: "Hôtelière, patronne",
       t: "Fille d'un garçon meunier du Jura. Devenue veuve, elle dirige seule l'hôtel du 165, rue de Grenelle. En 1936, elle y vit avec sa fille et son gendre.", c: "acte", d: ["n1870", "m1893", "r1926", "r1931", "r1936", "tombe"] },
  12: { p: "Rémi", n: "Poignant", ne: "14 novembre 1826, à Brazey-en-Plaine", mort: "6 juin 1911, à Brazey-en-Plaine, à 84 ans", m: "Manouvrier (il travaille à la journée)", t: "Il épouse Marguerite le 25 avril 1855. Ses parents ne savent pas signer ; lui, si.", c: "acte", d: ["n1826", "m1855", "n1864", "d1911"] },
  13: { p: "Marguerite", n: "Frizon", ne: "30 septembre 1823, à Brazey-en-Plaine", mort: "17 février 1907, à Brazey-en-Plaine, à 83 ans", m: "Journalière", t: "Elle porte le nom de sa mère, car son père n'est pas nommé. À son mariage, deux de ses frères sont témoins. En 1907, c'est son fils Rémi, venu de Paris, qui déclare sa mort.", c: "acte", d: ["n1823", "m1855", "n1864", "d1907"] },
  14: { p: "François", n: "Paris", ne: "5 avril 1842, à Châtenois (Jura)", mort: "avant décembre 1893", m: "Meunier, à Gizia puis à Cousance",
        t: "Il naît sans père déclaré. Ses parents se marient le 29 avril 1847 et son père le reconnaît ce jour-là : à cinq ans, il devient François Paris.", c: "acte", d: ["n1842", "m1847", "m1869", "n1870", "m1893"] },
  15: { p: "Marie Virginie", n: "Tamisier", ne: "6 janvier 1847, au hameau de Fléria, à Cousance (Jura)", mort: "31 mars 1920, au 165, rue de Grenelle, à 73 ans", m: "Domestique, puis cultivatrice",
        t: "Elle se marie le 30 décembre 1869 et déclare ne pas savoir signer. Elle finit sa vie à Paris, à l'hôtel de sa fille.", c: "acte", d: ["n1847", "m1869", "d1920"] },
  24: { p: "Bénigne", n: "Poignant", ne: "vers 1800, à Bessey-lès-Cîteaux (Côte-d'Or)", mort: "6 mai 1888, à Brazey-en-Plaine, à 88 ans environ", m: "Manouvrier", t: "Il vient travailler à Brazey et y épouse Anne le 24 mai 1826. Il ne sait pas signer. Il meurt veuf, chez lui, et son fils Rémi le déclare.", doute: "À sa mort, on le dit né le 6 mars 1800. Mais ce jour-là, le registre de Bessey inscrit une fille, sa sœur Claudine. Sa vraie date reste à trouver.", c: "acte", d: ["n1800", "m1826", "n1826", "m1855", "d1888"] },
  25: { p: "Anne", n: "Ruinet", ne: "5 mai 1797, à Brazey-en-Plaine", mort: "15 novembre 1879, à Brazey-en-Plaine, à 82 ans", t: "Deux de ses fils, Rémi et Pierre, vont ensemble déclarer sa mort.", c: "acte", d: ["n1797", "m1826", "n1826", "m1855", "d1879"] },
  27: { p: "Anne", n: "Frizon", ne: "18 octobre 1789, à Brazey-en-Plaine", mort: "10 janvier 1871, à Brazey-en-Plaine, à 81 ans", t: "Son mari, Jean Potot, meurt en 1817. Elle élève ses enfants seule. Marguerite naît six ans plus tard, et le nom du père n'est pas écrit. Anne meurt entourée : son fils et son gendre Rémi vont ensemble à la mairie.", c: "acte", d: ["n1789", "n1823", "m1855", "d1871"] },
  28: { p: "François", n: "Paris, père", ne: "8 janvier 1802, à Châtenois (Jura)", mort: "après décembre 1869", m: "Propriétaire cultivateur", t: "Veuf de Marguerite Dintroz, il épouse Catherine en 1847 et reconnaît leur fils. En 1869, il envoie quelqu'un le représenter au mariage de François.", doute: "Le nom de sa première femme est difficile à lire.", c: "acte", d: ["n1802", "m1847", "m1869", "d1823", "d1841e"] },
  29: { p: "Catherine", n: "Perrot", ne: "7 avril 1803, à Châtenois (Jura)", mort: "20 août 1851, à Châtenois, à 48 ans", m: "Cultivatrice", t: "Veuve de Jean-Baptiste Ravier depuis octobre 1839. Elle signe son acte de mariage.", c: "acte", d: ["n1803", "n1842", "m1847", "d1851"] },
  30: { p: "Claude Marie Constantin", n: "Tamisier", ne: "8 février 1817, à Cousance", mort: "6 février 1897, à l'hospice de Cousance, deux jours avant ses 80 ans", m: "Propriétaire cultivateur à Fléria", t: "En 1844, il est soldat au 48e régiment de ligne, rentré chez lui en congé. Il lui faut la permission de l'armée pour se marier.", c: "acte", d: ["m1844", "n1847", "m1869", "d1897"] },
  31: { p: "Marie Thérèse", n: "Cabut", ne: "15 septembre 1824, au hameau de Fléria, à Cousance", mort: "avant 1897", m: "Cultivatrice", t: "Elle se marie le 2 février 1844, à dix-neuf ans, avec un garçon du même hameau.", c: "acte", d: ["m1844", "n1847", "m1869"] },
  48: { p: "Pierre", n: "Poignant", ne: "nuit du 18 au 19 janvier 1762, à Bessey-lès-Cîteaux", mort: "14 avril 1818, à Bessey-lès-Cîteaux, à 56 ans", m: "Pâtre, puis manouvrier", t: "Il garde les bêtes du village. Il se marie à la mairie en 1793 et signe son nom.", doute: "Son acte de décès lui donne 47 ans, mais son baptême est de 1762.", c: "acte", d: ["n1762", "m1793", "n1800", "d1818", "m1826"] },
  49: { p: "Marie", n: "Chapotet", ne: "5 octobre 1768, à Bessey-lès-Cîteaux", mort: "après mai 1826", t: "Elle est veuve à 49 ans. Elle assiste au mariage de son fils Bénigne en 1826.", c: "acte", d: ["n1768", "m1793", "n1800", "d1818", "m1826"] },
  50: { p: "Rémi", n: "Ruinet", ne: "28 janvier 1762, à Brazey-en-Plaine", mort: "après mai 1826", m: "Manouvrier à Brazey-en-Plaine", t: "Son père s'appelait déjà Rémi. Son petit-fils, puis son arrière-petit-fils, portent le même prénom.", c: "acte", d: ["n1762r", "m1793r", "n1797", "m1826"] },
  51: { p: "Claudine", n: "Boule", ne: "5 janvier 1764, à Brazey-en-Plaine", mort: "6 août 1825, à Brazey-en-Plaine", t: "Son baptême est le premier acte de l'année 1764 au village.", c: "acte", d: ["n1764b", "m1793r", "n1797", "m1826", "d1879"] },
  54: { p: "Pierre", n: "Frizon", ne: "12 février 1762, à Brazey-en-Plaine", mort: "1831", m: "Manouvrier", t: "Il épouse Marguerite le 16 janvier 1786. Il ne sait pas signer.", doute: "L'année de son décès vient d'un arbre en ligne.", c: "acte", d: ["n1762f", "m1786", "n1789", "d1871"] },
  55: { p: "Marguerite", n: "Lambelot", ne: "25 avril 1764, à Brazey-en-Plaine", mort: "1819", t: "Elle se marie à vingt et un ans. Sa mère tient alors un cabaret au village.", doute: "L'année de son décès vient d'un arbre en ligne. Les actes écrivent « Lamblot ».", c: "acte", d: ["n1764", "m1786", "n1789", "d1871"] },
  56: { p: "Pierre Louis", n: "Paris", ne: "entre 1760 et 1764", mort: "20 décembre 1823, à Châtenois, à 59 ans d'après l'acte", m: "Vigneron", t: "On l'appelle Louis. Il signe la naissance de son fils François.", c: "acte", d: ["n1802", "d1823", "m1847"] },
  57: { p: "Étiennette", n: "Jean", ne: "vers 1767, à Lavans (Jura)", mort: "9 janvier 1841, à Châtenois, à 73 ans", doute: "Les actes hésitent sur son prénom : Antoinette en 1802, Françoise en 1823, Étiennette en 1841. Il y a plusieurs Lavans dans le Jura.", c: "acte", d: ["n1802", "d1841e", "m1847", "d1823"] },
  58: { p: "Pierre", n: "Perrot", ne: "baptisé le 8 juillet 1777, à Audelange (Jura)", mort: "6 avril 1816, à Châtenois, à 38 ans", m: "Propriétaire", t: "Sa fille Catherine a treize ans quand il meurt.", c: "acte", d: ["n1777", "n1803", "m1806", "d1816", "m1847"] },
  59: { p: "Anne Louise", n: "Ardiot", ne: "26 février 1783, à Châtenois", mort: "2 mai 1841, à Châtenois, à 58 ans", m: "Cultivatrice", c: "acte", d: ["n1783", "n1803", "d1841a", "m1847"] },
  60: { p: "Pierre", n: "Tamisier", ne: "vers 1794", m: "Cultivateur à Fléria", c: "acte", d: ["m1844"] },
  61: { p: "Marie Angélique", n: "Guyon", mort: "19 novembre 1834, à Cousance", c: "acte", d: ["m1844"] },
  62: { p: "Jacques", n: "Cabut", ne: "vers 1777", t: "Il signe le mariage de sa fille ; sa femme ne sait pas écrire.", c: "acte", d: ["m1844"] },
  63: { p: "Marie Claudine", n: "Guger", ne: "vers 1793", doute: "Son nom de famille est difficile à lire.", c: "acte", d: ["m1844"] },
  96: { p: "Claude", n: "Poignant", ne: "16 janvier 1725, à Bessey-lès-Cîteaux", mort: "avant avril 1793", m: "Tisserand à Bessey-lès-Cîteaux", t: "Il épouse Pierrette le 17 novembre 1750. Il sait signer, mais pas son père.", c: "acte", d: ["n1725c", "m1750", "n1762", "m1793"] },
  97: { p: "Pierrette", n: "Naudet", ne: "11 mars 1725, à Bessey-lès-Cîteaux", t: "Elle naît deux mois après son futur mari, dans le même village. En 1755, l'hôpital de Dijon lui confie un bébé à nourrir, le petit Claude. Il meurt chez elle à dix mois.", c: "acte", d: ["n1725p", "m1750", "n1762", "m1793"] },
  98: { p: "Étienne", n: "Chapotet", mort: "avant avril 1793", m: "Laboureur à Bessey-lès-Cîteaux", c: "acte", d: ["n1768", "m1793"] }, 99: { p: "Claudine", n: "Joanniez", c: "acte", d: ["n1768", "m1793"] },
  100: { p: "Rémi", n: "Ruinet", mort: "entre 1762 et 1793", m: "Manouvrier à Brazey-en-Plaine", t: "Le premier Rémi connu de la famille. On l'appelle « le jeune ». Il épouse Reine le 2 octobre 1753.", c: "acte", d: ["m1753", "n1762r", "m1793r"] }, 101: { p: "Reine", n: "Potot", mort: "après novembre 1793", t: "Veuve, elle habite Saint-Usage, tout près de Brazey, quand son fils Rémi se marie.", c: "acte", d: ["m1753", "n1762r", "m1793r"] },
  102: { p: "Jacques", n: "Boule", mort: "après novembre 1793", m: "Manouvrier à Brazey-en-Plaine", t: "Il est témoin au mariage de sa fille Claudine, en 1793.", c: "acte", d: ["m1763", "n1764b", "m1793r"] }, 103: { p: "Anne", n: "Modet", t: "Son frère Nicolas avait épousé en 1753 une Frizon, la sœur de Pierre.", c: "acte", d: ["m1763", "n1764b", "m1793r"] },
  108: { p: "Pierre", n: "Frizon", ne: "1731", mort: "1768", m: "Manouvrier à Brazey-en-Plaine", t: "Il se marie en octobre 1754. Son père est mort : sa mère donne son accord.", doute: "Son nom est dans les actes ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1754", "n1762f", "m1786"] }, 109: { p: "Philippine", n: "Mignot", ne: "1728", mort: "1810", t: "Orpheline, elle se marie avec l'accord de son tuteur, Pierre Mignot le jeune. Elle est présente au mariage de son fils, en 1786.", doute: "Son nom est dans les actes, écrit « Philippe » ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1754", "n1762f", "m1786"] },
  110: { p: "Claude", n: "Lambelot", ne: "1717", mort: "1772", m: "Manouvrier à Brazey-en-Plaine", doute: "Son nom est dans les actes ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1745", "n1764", "m1786"] }, 111: { p: "Jeanne", n: "Gardey", ne: "vers 1725", mort: "13 février 1791, à Brazey-en-Plaine, à 65 ans environ", m: "Cabaretière", t: "Veuve, elle tient un cabaret à Brazey en 1786. Deux Lambelot, Jacques et Claude, suivent son enterrement.", c: "acte", d: ["m1745", "n1764", "m1786", "d1791"] },
  112: { p: "Joseph", n: "Paris", c: "acte", d: ["d1823"] }, 113: { p: "Claudine", n: "Villemot", c: "acte", d: ["d1823"] },
  114: { p: "Jacques", n: "Jean", mort: "avant 1841", c: "acte", d: ["d1841e"] },
  116: { p: "Charles", n: "Perrot", mort: "après novembre 1806", m: "Laboureur à Audelange", t: "Il sait signer. Veuf, il se remarie avec Jeanne Claude Ardain. Leur fils Claude épouse en 1806 une Ardiot, comme son demi-frère Pierre.", c: "acte", d: ["n1777", "m1806", "d1816"] }, 117: { p: "Luce", n: "Fiquet", mort: "entre 1777 et 1786", c: "acte", d: ["n1777", "d1816"] },
  118: { p: "Joseph", n: "Ardiot", ne: "vers 1740", mort: "avant 1841", m: "Laboureur à Châtenois", t: "Il se marie à trente-sept ans environ. Il signe, comme ses deux frères.", c: "acte", d: ["m1777", "n1783", "d1841a"] }, 119: { p: "Marguerite", n: "Métadieu", ne: "vers 1750", t: "Elle se marie à vingt-sept ans. Deux ans plus tard, sa sœur Thérèse épouse elle aussi un Ardiot.", c: "acte", d: ["m1777", "n1783", "d1841a"] },
  192: { p: "Nicolas", n: "Poignant", mort: "après mai 1762", m: "Tisserand à Bessey-lès-Cîteaux", t: "Il épouse Nicole le 3 octobre 1719. Deux de leurs enfants meurent tout petits. Il assiste aux mariages de Claude, de Jean-Baptiste et de Nicole.", c: "acte", d: ["m1719", "n1725c", "m1750"] },
  193: { p: "Nicole", n: "Frerejean", mort: "entre 1750 et 1760", t: "Son père est déjà mort quand elle se marie. Elle est présente au mariage de son fils Claude, en 1750.", c: "acte", d: ["m1719", "n1725c", "m1750"] },
  194: { p: "Claude", n: "Naudet", mort: "avant novembre 1750", m: "Manouvrier, puis laboureur à Bessey-lès-Cîteaux", t: "Sa première femme, Pierrette Ramonet, meurt au printemps 1722. Il épouse Magdelaine le 20 juillet de la même année.", c: "acte", d: ["m1718", "m1722", "n1725p", "m1750"] }, 195: { p: "Magdelaine", n: "Pouilly", mort: "après novembre 1750", t: "Ses parents sont là le jour de son mariage.", c: "acte", d: ["m1722", "n1725p", "m1750"] },
  200: { p: "Jacques", n: "Ruinet", mort: "avant octobre 1753", m: "Manouvrier à Brazey-en-Plaine", c: "acte", d: ["m1753"] }, 201: { p: "Anne", n: "Pauthier", c: "acte", d: ["m1753"] },
  202: { p: "Jean", n: "Potot", mort: "avant octobre 1753", m: "Manouvrier à Brazey-en-Plaine", c: "acte", d: ["m1753"] }, 203: { p: "Antoinette", n: "Roy", c: "acte", d: ["m1753"] },
  204: { p: "Claude", n: "Boule", mort: "avant février 1763", m: "Manouvrier à Brazey-en-Plaine", c: "acte", d: ["m1763"] }, 205: { p: "Catherine", n: "Personnier", c: "acte", d: ["m1763"] },
  206: { p: "Nicolas", n: "Modet", ne: "vers 1694", mort: "13 octobre 1759, à Brazey-en-Plaine, à 65 ans environ", m: "Manouvrier", t: "On dit « l'aîné », car son fils porte le même nom.", c: "acte", d: ["d1759", "m1763"] }, 207: { p: "Catherine", n: "Bigolet", c: "acte", d: ["m1763"] },
  216: { p: "Mathieu", n: "Frizon", ne: "1700", mort: "1734", m: "Manouvrier à Brazey-en-Plaine", doute: "Son nom est dans un acte ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1754"] }, 217: { p: "Marie", n: "Dumilieu", ne: "1695", mort: "1767", doute: "Son nom est dans un acte ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1754"] },
  218: { p: "Philibert", n: "Mignot", ne: "1693", mort: "1738", m: "Laboureur à Brazey-en-Plaine", doute: "Son nom est dans un acte ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1754"] }, 219: { p: "Denise", n: "François", ne: "1692", mort: "1744", doute: "Son nom est dans un acte ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1754"] },
  220: { p: "Nicolas", n: "Lambelot", ne: "1672", mort: "1734", m: "Manouvrier à Brazey-en-Plaine", doute: "Son nom est dans un acte ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1745"] }, 221: { p: "Jeanne", n: "Chat", ne: "1688", mort: "1751", doute: "Son nom est dans un acte ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1745"] },
  222: { p: "Jean", n: "Gardey", ne: "vers 1700", mort: "1735", m: "Manouvrier à Brazey-en-Plaine", doute: "Son nom est dans un acte ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1745"] }, 223: { p: "Claudine", n: "Bussière", ne: "1700", mort: "1750", doute: "Son nom est dans un acte ; ses dates viennent d'un arbre en ligne.", c: "acte", d: ["m1745"] },
  236: { p: "François", n: "Ardiot", mort: "avant février 1777", m: "Laboureur et maréchal-ferrant à Châtenois", t: "Trois de ses fils savent signer.", c: "acte", d: ["m1777"] }, 237: { p: "Louise", n: "Manguet", doute: "Son nom de famille se lit mal.", c: "acte", d: ["m1777"] },
  238: { p: "Jacques", n: "Métadieu", mort: "après décembre 1779", m: "Fermier de la seigneurie de Châtenois", t: "Il loue et exploite les terres du seigneur.", c: "acte", d: ["m1777", "d1779"] }, 239: { p: "Anne", n: "Bouvier", ne: "vers 1719", mort: "28 décembre 1779, à Châtenois, à 60 ans", t: "Marraine de sa petite-fille Anne en 1777, elle signe le registre.", c: "acte", d: ["m1777", "d1779"] },
  384: { p: "Claude", n: "Poignant", mort: "17 juillet 1732, à Bessey-lès-Cîteaux", m: "Tisserand", t: "Le plus ancien Poignant connu. Trois de ses enfants se marient en 1719 : Anne, Pierre et Nicolas. Il avait un frère, Nicolas lui aussi.", c: "acte", d: ["m1719", "d1732"] },
  385: { p: "Jeanne", n: "Dessertaine", mort: "entre 1719 et 1729", doute: "Son nom s'écrit aussi « Dessertenne ».", c: "acte", d: ["m1719"] },
  386: { p: "François", n: "Frerejean", ne: "vers 1656", mort: "2 novembre 1716, au château de Bessey", t: "Il meurt pauvre, au château du village. Sa femme, sa fille et des voisins suivent son enterrement.", doute: "L'acte de décès ne nomme ni sa femme ni sa fille. Mais le nom est rare, et tout le reste concorde.", c: "acte", d: ["d1716", "m1719"] },
  387: { p: "Marguerite", n: "Tavernier", mort: "après octobre 1719", c: "acte", d: ["m1719"] },
  388: { p: "Claude", n: "Naudet", mort: "avant octobre 1718", c: "acte", d: ["m1718"] },
  389: { p: "Marguerite", n: "Tisserandot", mort: "avant octobre 1718", c: "acte", d: ["m1718"] },
  390: { p: "Pierre", n: "Pouilly", mort: "après juillet 1722", m: "Manouvrier à Bessey-lès-Cîteaux", c: "acte", d: ["m1722"] },
  391: { p: "Anne", n: "Chemizotte", mort: "après juillet 1722", c: "acte", d: ["m1722"] },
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
  { an: "1719 – 1818", titre: "Des tisserands à Bessey", qui: [384, 192, 193, 96, 97, 48, 49], texte: [
    "À Bessey-lès-Cîteaux, près de Dijon, les Poignant tissent la toile. En 1719, Claude, tisserand, marie trois de ses enfants. Le 3 octobre, c'est le tour de Nicolas, tisserand comme lui. Il épouse Nicole Frerejean, dont le père est déjà mort.",
    "Au début de 1725, deux bébés naissent dans le village à deux mois d'écart : Claude Poignant, le fils de Nicolas, et Pierrette Naudet. Vingt-cinq ans plus tard, ils se marient.",
    "Leur fils Pierre naît une nuit de janvier 1762. Il se marie le 15 avril 1793, en pleine Révolution. On ne passe plus par le curé : le mariage a lieu à la maison commune, à six heures du soir. Son oncle Jean-Baptiste et le maître d'école sont témoins.",
    "Pierre devient le pâtre du village : il garde les bêtes. Il meurt en 1818. Quelques années plus tard, son fils Bénigne est à Brazey, le village où naîtront les deux Rémi."] },
  { an: "1745 – 1764", titre: "Deux bébés, un registre", qui: [50, 54, 51, 55, 100, 101, 102, 103], texte: [
    "À Brazey-en-Plaine, quatre couples se marient entre 1745 et 1763 : Lambelot et Gardey, Ruinet et Potot, Frizon et Mignot, Boule et Modet. Presque tous sont manouvriers : ils louent leurs bras, à la journée. Aucun des mariés ne signe. Le maître d'école, Nicolas Sibert, signe comme témoin aux quatre noces.",
    "Le 28 janvier 1762, Rémi Ruinet vient au monde. Deux semaines plus tard, c'est Pierre Frizon. Leurs baptêmes sont dans le même registre, presque côte à côte. En 1764, deux filles : Claudine Boule en janvier, Marguerite Lambelot en avril.",
    "Rémi épousera Claudine, et Pierre épousera Marguerite. Un siècle plus tard, les quatre bébés sont les arrière-grands-parents d'un autre Rémi, l'hôtelier."] },
  { an: "1777 – 1779", titre: "Le laboureur et la fille du fermier", qui: [118, 119, 236, 238, 239], texte: [
    "À Châtenois, dans le Jura, Joseph Ardiot est laboureur. Son père ferrait aussi les chevaux. Le 4 février 1777, il épouse Marguerite Métadieu, la fille du fermier du seigneur. Il a environ trente-sept ans, elle en a vingt-sept.",
    "Elle ne sait pas écrire, mais sa mère, Anne Bouvier, signe son nom. En janvier 1779, Thérèse, la sœur de Marguerite, épouse à son tour un Ardiot. Anne meurt à la fin de la même année, à soixante ans."] },
  { an: "1786 – 1797", titre: "Un cabaret à Brazey", qui: [54, 55, 111, 50, 51, 27, 25], texte: [
    "À Brazey-en-Plaine, en janvier 1786, Pierre Frizon épouse Marguerite Lambelot. Leurs pères sont morts tous les deux, leurs mères sont là. Celle de la mariée, Jeanne Gardey, tient un cabaret.",
    "Anne, leur fille, naît le 18 octobre 1789, trois mois après la prise de la Bastille.",
    "Le 19 novembre 1793, Rémi Ruinet épouse Claudine Boule. Sur le papier, c'est le 29 brumaire de l'an II. Ils se marient à la maison commune, sans curé, devant un élu du village. Deux vieux oncles, de soixante-dix et soixante-douze ans, sont témoins. Leur fille Anne naît en mai 1797. Le registre est daté de floréal an V : la Révolution a changé jusqu'au nom des mois. Les deux Anne seront les grands-mères de Rémi, l'hôtelier."] },
  { an: "1839 – 1851", titre: "Deux veufs à Châtenois", qui: [28, 29, 14], texte: [
    "En octobre 1839, à Châtenois, dans le Jura, François Paris perd sa femme. Le même mois, Catherine Perrot perd son mari. Ils ont tous deux moins de quarante ans et habitent le même village.",
    "En avril 1842, Catherine met au monde un garçon, François. Aucun père n'est déclaré. Cinq ans plus tard, elle épouse François Paris, qui reconnaît l'enfant le jour même. Catherine meurt en 1851 : le petit garçon a neuf ans."] },
  { an: "1844 – 1870", titre: "Un moulin dans le Jura", qui: [14, 15, 30, 31], texte: [
    "Plus au sud, à Cousance, Constantin Tamisier est soldat. En 1844, il demande la permission de l'armée pour épouser Thérèse Cabut, dix-neuf ans, qui vit dans le même hameau que lui. Virginie est leur fille.",
    "Le petit François de Châtenois a grandi. Il est devenu meunier.",
    "Le 30 décembre 1869, à Cousance, François épouse Virginie. Leur fille Élodie naît au printemps suivant."] },
  { an: "1864 – 1893", titre: "Un Bourguignon à Montmartre", qui: [6, 7, 12, 13], texte: [
    "Rémi Poignant naît en 1864 à Brazey-en-Plaine, en Côte-d'Or. Son père travaille à la journée dans les fermes, sa mère aussi. Lui part pour Paris et devient hôtelier.",
    "Le 7 décembre 1893, il épouse Élodie Paris à la mairie du 18e. Un cuisinier, un maître d'hôtel, un coupeur en cuir et un culottier signent comme témoins."] },
  { an: "1885 – 1889", titre: "Rémi, soldat à cheval", qui: [6], texte: [
    "À vingt et un ans, Rémi entre au 10e régiment de hussards, des soldats à cheval. Il passe ensuite aux équipages, qui conduisent les convois de l'armée.",
    "Du 12 juillet 1888 au 25 septembre 1889, il sert en Afrique. Sa fiche ne dit pas dans quel pays. Il rentre avec un certificat de bonne conduite."] },
  { an: "1894", titre: "Yvonne, l'enfant unique", qui: [3], texte: [
    "Yvonne Élodie Fanny naît le 24 octobre 1894, à cinq heures du soir, rue des Martyrs. On ne lui a trouvé ni frère ni sœur."] },
  { an: "1907", titre: "Rémi revient au village", qui: [6, 13, 12], texte: [
    "Le 17 février 1907, à trois heures du matin, Marguerite Frizon meurt chez elle, à Brazey-en-Plaine. Elle avait quatre-vingt-trois ans.",
    "Le lendemain matin, son fils Rémi est à la mairie du village. Il se présente : hôtelier à Paris, 165, rue de Grenelle. Il signe « Poignant Rémy fils ». Son père meurt quatre ans plus tard, en juin 1911."] },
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
  { nom: "Brazey-en-Plaine", ll: [47.137, 5.215], pos: "g", texte: "Un village de Côte-d'Or, près de Saint-Jean-de-Losne. Les Ruinet, les Frizon, les Lambelot et les Boule y vivaient déjà avant 1760. Les Poignant y arrivent vers 1826. Ils viennent de Bessey-lès-Cîteaux, un village voisin, où ils étaient tisserands dès 1719. Des arbres en ligne font remonter les Frizon aux années 1600.", qui: [6, 12, 13, 27, 25, 50, 51, 54, 55] },
  { nom: "Châtenois", ll: [47.166, 5.55], pos: "d", texte: "Dans le Jura, près de Dole. François Paris y naît en 1842. Son père, sa mère et une de ses grands-mères y sont nés aussi. Au 18e siècle, les Ardiot y sont laboureurs et les Métadieu y tiennent la ferme du seigneur.", qui: [14, 28, 29, 56, 59, 118, 119] },
  { nom: "Cousance", ll: [46.53, 5.39], pos: "b", texte: "Dans le Jura, au sud de Lons-le-Saunier. Les Tamisier y cultivent la terre, au hameau de Fléria. Élodie y naît en 1870.", qui: [7, 15, 30, 31] },
  { nom: "Saint-Girons", ll: [42.985, 1.146], pos: "h", texte: "En Ariège, au pied des Pyrénées. Evdokime y meurt en 1991.", qui: [2] },
  { nom: "Koursk", ll: [51.73, 36.19], loin: true, texte: "En Russie, à environ 190 kilomètres au nord de Kharkiv. Evdokime y naît en 1898. La ville est souvent située en Ukraine, car la frontière est toute proche.", qui: [2] },
  { nom: "Kharkiv", ll: [49.99, 36.23], loin: true, texte: "En Ukraine. On disait Kharkoff. En 1931, l'acte de mariage y place la mère d'Evdokime.", qui: [5] }
];

const DOCUMENTS = {
  m1745: { t: "Mariage de Claude Lambelot et Jeanne Gardey", quand: "16 février 1745, Brazey-en-Plaine", dit: "Il nomme les quatre parents. Les deux pères sont morts.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/008, vue 179" },
  m1753: { t: "Mariage de Rémi Ruinet et Reine Potot", quand: "2 octobre 1753, Brazey-en-Plaine", dit: "Il nomme les quatre parents. Les deux pères, manouvriers au village, sont morts.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/008, vue 286" },
  m1754: { t: "Mariage de Pierre Frizon et Philippine Mignot", quand: "15 octobre 1754, Brazey-en-Plaine", dit: "Il nomme les quatre parents. La mère de Pierre est présente ; Philippine a un tuteur.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/008, vue 300" },
  d1759: { t: "Décès de Nicolas Modet l'aîné", quand: "13 octobre 1759, Brazey-en-Plaine", dit: "Il a environ soixante-cinq ans. Il est enterré le lendemain, au cimetière du village.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/009, vue 55" },
  n1762r: { t: "Baptême de Rémi Ruinet", quand: "28 janvier 1762, Brazey-en-Plaine", dit: "Fils de Rémi, manouvrier, et de Reine Potot. Il est baptisé le lendemain de sa naissance.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/009, vue 91" },
  m1763: { t: "Mariage de Jacques Boule et Anne Modet", quand: "1er février 1763, Brazey-en-Plaine", dit: "Il nomme les quatre parents. Un Modet, Claude, est témoin et signe.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/009, vues 106 et 107" },
  n1764b: { t: "Baptême de Claudine Boule", quand: "5 janvier 1764, Brazey-en-Plaine", dit: "Le premier acte de l'année. Sa marraine, Claudine Modée, est la fille d'un tisserand de Saint-Jean-de-Losne.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/009, vue 124" },
  m1777: { t: "Mariage de Joseph Ardiot et Marguerite Métadieu", quand: "4 février 1777, Châtenois", dit: "Il donne les âges des mariés et nomme les quatre parents. Le père de Joseph est mort.", ref: "Archives du Jura, 3E/219, vue 82", l: "https://archives39.fr/ark:/36595/7l6pbtfc1vm5/9fa9e4cf-ade3-4ea3-a47a-4cf3e34d4656" },
  d1779: { t: "Décès d'Anne Bouvier", quand: "28 décembre 1779, Châtenois", dit: "Elle a soixante ans. Son mari est fermier de la terre de Châtenois.", ref: "Archives du Jura, 3E/219, vue 98", l: "https://archives39.fr/ark:/36595/7l6pbtfc1vm5/d39fe362-4ae6-4d78-990d-4b0140be8b82" },
  m1793r: { t: "Mariage de Rémi Ruinet et Claudine Boule", quand: "29 brumaire an II (19 novembre 1793), Brazey-en-Plaine", dit: "Il donne leurs dates de naissance et nomme les quatre parents. Deux oncles de Rémi sont témoins.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/010, vue 294" },
  d1716: { t: "Décès de François Frerejean", quand: "2 novembre 1716, Bessey-lès-Cîteaux", dit: "Il a environ soixante ans et vit de charité. Il meurt au château, muni des sacrements.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/005, vue 113" },
  m1718: { t: "Premier mariage de Claude Naudet", quand: "25 octobre 1718, Bessey-lès-Cîteaux", dit: "Il épouse Pierrette Ramonet. L'acte nomme ses parents, morts tous les deux.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/005, vue 121" },
  m1719: { t: "Mariage de Nicolas Poignant et Nicole Frerejean", quand: "3 octobre 1719, Bessey-lès-Cîteaux", dit: "Il nomme les quatre parents. Le père de Nicole est mort ; un cousin, Claude Tavernier, signe.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/005, vue 126" },
  m1722: { t: "Mariage de Claude Naudet et Magdelaine Pouilly", quand: "20 juillet 1722, Bessey-lès-Cîteaux", dit: "Claude est veuf. Les parents de Magdelaine, manouvriers au village, sont présents.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/005, vue 137" },
  n1725c: { t: "Baptême de Claude Poignant", quand: "16 janvier 1725, Bessey-lès-Cîteaux", dit: "Fils de Nicolas et de Nicole Frerejean. Né et baptisé le même jour.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/005, vues 147 et 148" },
  n1725p: { t: "Baptême de Pierrette Naudet", quand: "11 mars 1725, Bessey-lès-Cîteaux", dit: "Fille de Claude Naudet, manouvrier. Née et baptisée le même jour.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/005, vue 148" },
  d1732: { t: "Décès de Claude Poignant, le tisserand", quand: "17 juillet 1732, Bessey-lès-Cîteaux", dit: "C'est le plus ancien Poignant trouvé pour l'instant.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/005, vue 177" },
  m1750: { t: "Mariage de Claude Poignant et Pierrette Naudet", quand: "17 novembre 1750, Bessey-lès-Cîteaux", dit: "Il nomme les quatre parents. Trois d'entre eux sont dans l'église ; le père de Pierrette est mort.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/005, vues 285 et 286" },
  n1762: { t: "Baptême de Pierre Poignant", quand: "19 janvier 1762, Bessey-lès-Cîteaux", dit: "Né la nuit précédente, fils de Claude, tisserand, et de Pierrette Naudet.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/005, vue 393" },
  n1762f: { t: "Baptême de Pierre Frizon", quand: "13 février 1762, Brazey-en-Plaine", dit: "Né la veille, fils d'un manouvrier. Son parrain et sa marraine signent.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/009, vues 91 et 92" },
  n1764: { t: "Baptême de Marguerite Lambelot", quand: "25 avril 1764, Brazey-en-Plaine", dit: "Née le même jour. Son parrain est domestique chez un laboureur.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/009, vues 128 et 129" },
  n1768: { t: "Baptême de Marie Chapotet", quand: "5 octobre 1768, Bessey-lès-Cîteaux", dit: "Née le même jour, fille d'un laboureur. Son oncle, charron, est son parrain.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/006, vue 24" },
  n1777: { t: "Baptême de Pierre Perrot", quand: "8 juillet 1777, Audelange", dit: "Fils de Charles Perrot et de Luce Fiquet. Son oncle Pierre Fiquet est son parrain.", ref: "Archives du Jura, 3E/92, vue 71", l: "https://archives39.fr/ark:/36595/cnqzgk8j6xh3/529f604a-962f-4671-abdd-22440a42fe07" },
  n1783: { t: "Baptême d'Anne Louise Ardiot", quand: "27 février 1783, Châtenois", dit: "Née la veille, fille d'un laboureur.", ref: "Archives du Jura, 3E/219, vue 130", l: "https://archives39.fr/ark:/36595/7l6pbtfc1vm5/a3d48824-f54b-47a5-a3d8-f46ca647022b" },
  m1786: { t: "Mariage de Pierre Frizon et Marguerite Lambelot", quand: "16 janvier 1786, Brazey-en-Plaine", dit: "Il nomme les quatre parents. Les deux pères sont morts. La mère de Marguerite est cabaretière.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/010, vue 148" },
  n1789: { t: "Baptême d'Anne Frizon", quand: "18 octobre 1789, Brazey-en-Plaine", dit: "Née le même jour. Sa marraine, Anne Thomas, est la femme d'un Ruinet.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/010, vue 208" },
  d1791: { t: "Sépulture de Jeanne Gardey", quand: "14 février 1791, Brazey-en-Plaine", dit: "Morte la veille, veuve de Claude Lambelot. Elle a environ soixante-cinq ans.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/010, vue 244" },
  m1793: { t: "Mariage de Pierre Poignant et Marie Chapotet", quand: "15 avril 1793, Bessey-lès-Cîteaux", dit: "Un mariage de la Révolution, à la maison commune. Il cite les baptêmes des deux mariés et nomme leurs parents.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/006, vue 308" },
  n1797: { t: "Naissance d'Anne Ruinet", quand: "6 mai 1797, Brazey-en-Plaine", dit: "Son père la déclare le 17 floréal an V : elle est née la veille, à trois heures de l'après-midi.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/011, vue 119" },
  n1800: { t: "Naissance de Claudine Poignant, sœur de Bénigne", quand: "6 mars 1800, Bessey-lès-Cîteaux", dit: "Datée du 15 ventôse an VIII, dans le calendrier de la Révolution. Le père est pâtre.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/006, vue 481" },
  n1802: { t: "Naissance de François Paris père", quand: "8 janvier 1802, Châtenois", dit: "Né à cinq heures du matin. Son père, Louis, est vigneron et signe.", ref: "Archives du Jura, 3E/2501, vue 99", l: "https://archives39.fr/ark:/36595/rkj974nl3gpq/0ea9b719-8b39-4397-9b63-ce14a2b17b38" },
  n1803: { t: "Naissance de Catherine Perrot", quand: "7 avril 1803, Châtenois", dit: "Fille de Pierre Perrot, cultivateur, et de Louise Ardiot.", ref: "Archives du Jura, 3E/2501, vue 113" },
  m1806: { t: "Mariage de Claude Perrot, demi-frère de Pierre", quand: "25 novembre 1806, Châtenois", dit: "Leur père Charles est présent avec sa seconde femme. Pierre est témoin.", ref: "Archives du Jura, 3E/2501, vues 270 et 271", l: "https://archives39.fr/ark:/36595/rkj974nl3gpq/d23dde58-db73-473f-92f6-0765077124d1" },
  d1816: { t: "Décès de Pierre Perrot", quand: "6 avril 1816, Châtenois", dit: "Il est propriétaire et n'a que trente-huit ans. L'acte dit qu'il est né à Audelange et nomme ses parents.", ref: "Archives du Jura, 3E/2502, vue 365", l: "https://archives39.fr/ark:/36595/j3kg8flv4b9q/a4092bdb-9ecf-4801-bfd6-82255504c0ac" },
  d1818: { t: "Décès de Pierre Poignant", quand: "14 avril 1818, Bessey-lès-Cîteaux", dit: "Il meurt chez lui, à huit heures du matin. Sa femme Marie le déclare.", ref: "Archives de la Côte-d'Or, FRAD021EC 70/007, acte 9, vue 325" },
  n1823: { t: "Naissance de Marguerite Frizon", quand: "30 septembre 1823, Brazey-en-Plaine", dit: "La sage-femme la déclare. Sa mère est veuve depuis 1817 ; le père n'est pas nommé.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/016, acte 55, vue 132" },
  d1823: { t: "Décès de Pierre Louis Paris", quand: "20 décembre 1823, Châtenois", dit: "Il meurt chez lui, à dix heures du soir. Son fils François, vingt-deux ans, le déclare et signe.", ref: "Archives du Jura, 3E/2502, acte 9, vue 427", l: "https://archives39.fr/ark:/36595/j3kg8flv4b9q/00a04bf6-f03e-413b-97f9-3ea845b344d4" },
  m1826: { t: "Mariage de Bénigne Poignant et Anne Ruinet", quand: "24 mai 1826, Brazey-en-Plaine", dit: "Il dit d'où viennent les Poignant : de Bessey-lès-Cîteaux.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/016, acte 43, vue 253" },
  n1826: { t: "Naissance de Rémi Poignant, le père", quand: "14 novembre 1826, Brazey-en-Plaine", dit: "Né à neuf heures du matin, six mois après le mariage de ses parents.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/016, acte 93, vue 268" },
  d1841e: { t: "Décès d'Étiennette Jean", quand: "9 janvier 1841, Châtenois", dit: "Veuve de Pierre Louis Paris, elle est née à Lavans et son père s'appelait Jacques Jean.", ref: "Archives du Jura, 3E/2503, acte 1, vue 306", l: "https://archives39.fr/ark:/36595/vt0nhk1rspjb/d29c67bc-3aa3-494b-98c2-a7ec0b2451dd" },
  d1841a: { t: "Décès d'Anne Louise Ardiot", quand: "2 mai 1841, Châtenois", dit: "L'acte donne le jour de sa naissance et le nom de ses parents.", ref: "Archives du Jura, 3E/2503, acte 9, vue 308", l: "https://archives39.fr/ark:/36595/vt0nhk1rspjb/666fbe0f-8b25-4f6f-85b0-29881f4ab036" },
  n1842: { t: "Naissance de François Paris", quand: "5 avril 1842, Châtenois", dit: "Il est d'abord inscrit sous le nom de sa mère, Perrot. Dans la marge, on a ajouté plus tard : « Paris ».", ref: "Archives du Jura, 3E/2503, acte 3, vue 57", l: "https://archives39.fr/ark:/36595/vt0nhk1rspjb/2f63f4e0-9501-4aad-a80a-222ac6abd40c" },
  m1844: { t: "Mariage de Constantin Tamisier et Marie Thérèse Cabut", quand: "2 février 1844, Cousance", dit: "Il est soldat, en congé. L'acte nomme les quatre parents.", ref: "Archives du Jura, 3E/2910, acte 2, vues 22 et 23", l: "https://archives39.fr/ark:/36595/scmb701gx9th/a4a64fd0-625b-43e2-8e0b-dc4ba11effaf" },
  n1847: { t: "Naissance de Virginie Tamisier", quand: "7 janvier 1847, Cousance", dit: "Constantin Tamisier, cultivateur à Fléria, présente une fille née la veille à six heures du matin. Sa mère est Marie Cabut.", ref: "Archives du Jura, 3E/2903, vue 150", l: "https://archives39.fr/ark:/36595/qxdp67hfg28z/5540b29b-5d44-40df-a331-b26494fe7706" },
  m1847: { t: "Mariage de François Paris père et Catherine Perrot", quand: "29 avril 1847, Châtenois", dit: "Tous deux sont veufs depuis octobre 1839. Ils reconnaissent leur fils François, cinq ans.", ref: "Archives du Jura, 3E/2503, vues 219 et 220", l: "https://archives39.fr/ark:/36595/vt0nhk1rspjb/005b6d56-cda7-436f-a16c-c7341cb31a96" },
  d1851: { t: "Décès de Catherine Perrot", quand: "20 août 1851, Châtenois", dit: "Elle meurt à quarante-huit ans.", ref: "Archives du Jura, 3E/2503, acte 13, vue 374", l: "https://archives39.fr/ark:/36595/vt0nhk1rspjb/6908a9c1-ee5d-42e7-9020-730bf219856a" },
  m1855: { t: "Mariage de Rémi Poignant père et Marguerite Frizon", quand: "25 avril 1855, Brazey-en-Plaine", dit: "Les mariés signent. Quatre jours plus tôt, ils sont passés chez le notaire à Saint-Jean-de-Losne.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/020, acte 36, vue 183" },
  n1864: { t: "Naissance de Rémi Poignant", quand: "21 octobre 1864, Brazey-en-Plaine", dit: "Le père, manouvrier, présente un garçon né le jour même à trois heures du soir. L'acte rappelle le mariage des parents, le 25 avril 1855.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/022, acte 70, vue 88" },
  m1869: { t: "Mariage de François Paris et Virginie Tamisier", quand: "30 décembre 1869, Cousance", dit: "Il nomme les quatre parents, et raconte la reconnaissance de François en 1847. La mariée et sa mère ne savent pas signer.", ref: "Archives du Jura, 3E/2912, acte 16, vue 207", l: "https://archives39.fr/ark:/36595/0dz1kw4qj6l3/2b4ccdbb-a110-4103-af41-56ca8f6cd0af" },
  n1870: { t: "Naissance de Marie Élodie Paris", quand: "26 mars 1870, Cousance", dit: "Le père, garçon meunier, déclare une fille née la veille, à onze heures du matin.", ref: "Archives du Jura, 3E/2905, acte 14, vue 160", l: "https://archives39.fr/ark:/36595/p57jwtx96hkl/215a1c67-8a3b-499b-9825-7fc97729620d" },
  d1871: { t: "Décès d'Anne Frizon", quand: "10 janvier 1871, Brazey-en-Plaine", dit: "Son fils et son gendre la déclarent. L'acte nomme ses parents et donne le jour de sa naissance.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/023, acte 2, vue 250" },
  d1879: { t: "Décès d'Anne Ruinet", quand: "15 novembre 1879, Brazey-en-Plaine", dit: "Elle a quatre-vingt-deux ans. L'acte donne le jour de sa naissance et le nom de ses parents.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/024, acte 66, vue 571" },
  mil1884: { t: "Fiche militaire de Rémi Poignant", quand: "classe 1884, bureau d'Auxonne", dit: "Hussard, puis conducteur du train des équipages. En Afrique de juillet 1888 à septembre 1889. Elle donne aussi son portrait et ses adresses à Paris en 1890 et 1903.", ref: "Archives de la Côte-d'Or, R 2197, matricule 1109, vue 118" },
  d1888: { t: "Décès de Bénigne Poignant", quand: "6 mai 1888, Brazey-en-Plaine", dit: "Veuf, il meurt chez lui à une heure de l'après-midi. L'acte dit qu'il est né à Bessey-lès-Cîteaux.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/025, acte 36, vue 454" },
  m1893: { t: "Mariage de Rémi Poignant et Élodie Paris", quand: "7 décembre 1893, Paris (18e)", dit: "Rémi est hôtelier et habite 6, rue Dancourt. Le père d'Élodie est déjà mort.", ref: "Archives de Paris, V4E 10285, acte 2096, vue 12" },
  n1894: { t: "Naissance d'Yvonne Poignant", quand: "27 octobre 1894, Paris (18e)", dit: "Née le 24 à cinq heures du soir, rue des Martyrs. La marge indique son décès à Villebon-sur-Yvette, le 16 octobre 1970.", ref: "Archives de Paris, V4E 10300, acte 4988, vue 1" },
  d1897: { t: "Décès de Constantin Tamisier", quand: "6 février 1897, Cousance", dit: "Il meurt à l'hospice, à quatre heures du matin. Il est veuf de Marie Thérèse Cabut.", ref: "Archives du Jura, 3E/9952, acte 5, vue 193" },
  d1907: { t: "Décès de Marguerite Frizon", quand: "17 février 1907, Brazey-en-Plaine", dit: "Déclaré par son fils Rémi, « hôtelier, domicilié à Paris, rue de Grenelle ».", ref: "Archives de la Côte-d'Or, FRAD021EC 106/028, acte 8, vue 294" },
  d1911: { t: "Décès de Rémi Poignant, le père", quand: "6 juin 1911, Brazey-en-Plaine", dit: "Veuf, il meurt chez lui à dix heures du matin. Un petit-fils, Eugène Curé, le déclare.", ref: "Archives de la Côte-d'Or, FRAD021EC 106/029, acte 43, vue 107" },
  d1920: { t: "Décès de Virginie Tamisier", quand: "31 mars 1920, Paris (7e)", dit: "Veuve de François Paris, elle meurt au 165, rue de Grenelle.", ref: "Archives de Paris, 7D 167, acte 674, vue 27" },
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

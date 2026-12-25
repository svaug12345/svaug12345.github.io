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
     trouve      = ce que les recherches en ligne ont ajouté : [phrase, nom de la source, adresse]
     notes       = phrases en plus ; doute = lecture à vérifier sur l'original
   UNIONS : parents [..], m = mariage [date, lieu], enfants [..]
   VISITE : les étapes de la visite guidée (qui = étiquettes à cadrer)
   ============================================================ */
window.ARBRE = {
  personnes: {
    /* ----- Rangée 0 ----- */
    christophe1: { nom: "Malherbaud", prenom: "Christophe", fil: "m", n: ["23/11/1794", "La Faye (Creuse)"], d: ["9/05/1871", "Saint-Silvain-Montaigut"], x: 1455, r: 0, notes: ["Cultivateur."], doute: "la date de son décès (7 mai 1871 dans un arbre en ligne)" },
    fourgeau: { nom: "Fourgeau", prenom: "Léonarde", fil: "m", n: ["1/07/1791", "La Brionne"], d: ["27/10/1877", "Saint-Silvain-Montaigut"], x: 1625, r: 0 },
    /* ----- Rangée 1 ----- */
    jbv: { nom: "Vaugoude", prenom: "Jean Baptiste", fil: "v", n: ["28/12/1765", "Breuilpont (Eure)"], d: ["26/03/1829", "Bueil (Eure)"], x: 310, r: 1, notes: ["Maître d'école, puis instituteur."], doute: "le jour de son décès (27 mars dans un arbre en ligne)", trouve: [["La feuille semblait dire « Rueil » : c'est Bueil, dans l'Eure. On y retrouve notre homme, maître d'école, et ses parents.", "Geneanet, arbres en ligne", "https://www.geneanet.org/fonds/individus/?go=1&nom=vaugoude&prenom=jean"]] },
    delfosse: { nom: "Delfosse", prenom: "Gabrielle", complet: "Gabrielle Anne", fil: "v", n: ["vers 1780"], d: ["2/05/1845", "Pacy (Eure)"], x: 480, r: 1, doute: "son année de naissance (1774, 1780 ou 1781 selon les arbres)", trouve: [["Elle est aussi appelée Jeanne Gabrielle Nols, dite Delfosse.", "Geneanet, arbres en ligne", "https://www.geneanet.org/fonds/individus/?go=1&nom=vaugoude&prenom=jean"], ["Une date de naissance, 1780, vient de l'arbre du champion Maurice Schilles, son arrière-petit-fils.", "Geneastar", "https://www.geneastar.org/celebrite/schillesmau/maurice-schilles"]] },
    jfendt: { nom: "Fendt", prenom: "Jean", fil: "v", x: 660, r: 1, trouve: [["Père de Marguerite : il n'est pas sur la feuille de la famille.", "Geneastar", "https://www.geneastar.org/celebrite/schillesmau/maurice-schilles"]] },
    han: { nom: "Han", prenom: "Anne-Marie", fil: "v", x: 830, r: 1, doute: "son nom, suivi d'un point d'interrogation dans la source", trouve: [["Mère de Marguerite : elle n'est pas sur la feuille de la famille.", "Geneastar", "https://www.geneastar.org/celebrite/schillesmau/maurice-schilles"]] },
    jacquesm: { nom: "Malherbaud", prenom: "Jacques", fil: "m", n: ["1818", "La Faye (Creuse)"], d: ["13/04/1885", "les Jarousses"], x: 1330, r: 1, notes: ["Maçon."] },
    inconnu: { nom: "Père", prenom: "inconnu", fil: "x", x: 1580, r: 1, fantome: 1 },
    leonarde: { nom: "Malherbaud", prenom: "Léonarde", fil: "m", n: ["12/04/1817", "La Faye (Creuse)"], d: ["23/11/1885", "les Jarousses"], x: 1750, r: 1, notes: ["Elle est restée célibataire."], doute: "l'année de son décès (1875 ou 1885, retenue car deux arbres en ligne la donnent)" },
    pierrel: { nom: "Lascour-Giraud", prenom: "Pierre", fil: "m", n: ["8/03/1812", "les Jarousses"], d: ["14/09/1859", "les Jarousses"], x: 1975, r: 1, doute: "les jours de naissance et de décès, et l'année de son mariage (1840 dans un arbre en ligne)" },
    roussy: { nom: "Roussy", prenom: "Marie", fil: "m", n: ["14/01/1813", "Le Grand-Bourg"], d: ["15/01/1868", "les Jarousses"], x: 2145, r: 1 },
    /* ----- Rangée 2 ----- */
    victorrene: { nom: "Vaugoude", prenom: "Victor René", complet: "François Victor René", fil: "v", n: ["1815"], d: ["1889"], x: 225, r: 2, notes: ["Journalier et berger dans l'Eure. Il épouse Marguerite Colombe le 19 septembre 1839."], trouve: [["Frère aîné de Jacques Sévère : il n'est pas sur la feuille de la famille.", "Geneanet, arbres en ligne", "https://www.geneanet.org/fonds/individus/?go=1&nom=vaugoude&prenom=victor"]] },
    jacquesv1: { nom: "Vaugoude", prenom: "Jacques", complet: "Jacques Sévère", fil: "v", n: ["4/02/1820", "Hécourt (Eure)"], d: ["15/04/1892"], x: 395, r: 2, doute: "l'année de son mariage (1849 sur la feuille, 2 mai 1848 à Neuilly-sur-Seine selon l'état civil relevé en ligne) et le lieu de son décès (Courbevoie ou Neuilly)", trouve: [["Sa succession, en 1892, le dit propriétaire. Ailleurs, on le trouve journalier : il a donc fait du chemin.", "Geneanet, tables de successions et arbres en ligne", "https://en.geneanet.org/fonds/individus/?go=1&nom=vaugoude&prenom=Jacques&size=50"], ["Son deuxième prénom est bien Sévère, écrit parfois Cévaire ou Césaire dans les registres.", "Geneanet", "https://en.geneanet.org/fonds/individus/?go=1&nom=vaugoude&prenom=Jacques&size=50"]] },
    fendt: { nom: "Fendt", prenom: "Marguerite", fil: "v", n: ["15/03/1824", "Breistroff-la-Grande (Moselle)"], x: 565, r: 2, doute: "son lieu de naissance" },
    christophe2: { nom: "Malherbaud", prenom: "Christophe", fil: "m", n: ["29/03/1838", "La Faye (Creuse)"], d: ["24/12/1907", "Paris 15e"], x: 1665, r: 2, doute: "son jour de naissance (29 mars dans un arbre en ligne)",
      trouve: [["Il est officier d'Académie, l'ancien nom des Palmes académiques. Il meurt au 57 rue d'Alleray et repose à Montaigut-le-Blanc.", "Geneanet, arbres en ligne", "https://www.geneanet.org/fonds/individus/?go=1&nom=malherbaud&prenom=christophe"], ["L'entreprise change de nom avec la famille : Christophe Malherbaud, rue Plumet ; C. Malherbaud et Fils, rue d'Alleray ; puis Malherbaud et Gendre.", "Geneanet, arbres en ligne", "https://www.geneanet.org/fonds/individus/?go=1&nom=malherbaud&prenom=christophe"], ["En 1903, un immeuble du 28 rue Traversière, à Paris, est l'œuvre de l'entrepreneur Malherbaud et de l'architecte E. Dubois.", "Wikipédia, rue Traversière", "https://fr.wikipedia.org/wiki/Rue_Traversi%C3%A8re_(Paris)"], ["Le 25 juillet 1904, le Journal officiel cite Christophe Malherbaud, entrepreneur de travaux publics à Paris.", "Geneanet, presse ancienne", "https://www.geneanet.org/fonds/bibliotheque/?go=1&lang=fr&nom=malherbaud&page=1&size=50&voisinage=0"], ["De 1893 à 1901, les annuaires donnent un Alfred Malherbaud, maçon, au 9 rue Plumet : sa propre adresse. Un parent, ou lui sous un autre prénom ? Mystère.", "Geneanet, annuaires", "https://www.geneanet.org/fonds/bibliotheque/?go=1&lang=fr&nom=malherbaud&page=1&size=50&voisinage=0"], ["Un parcours de son temps : en 1901, plus d'un tiers des maçons recensés à Paris venaient de la Creuse.", "Alain Faure, Les maçons creusois de Paris", "https://idhes.parisnanterre.fr/equipe/macons-de-paris"], ["La rue d'Alleray porte le nom du dernier seigneur de Vaugirard.", "Archives nationales", "https://rdf.archives-nationales.culture.gouv.fr/place/FRAN_RI_025-d3nz8givji-1h7vcdp5fw0v2"]],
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
    jeannette: { nom: "Vaugoude", prenom: "Jeannette", fil: "v", n: ["25/01/1848"], x: 74, r: 3 },
    rosalie: { nom: "Vaugoude", prenom: "Rosalie", fil: "v", n: ["11/08/1862"], x: 420, r: 3, trouve: [["Elle est la mère de Maurice Schilles, champion olympique de cyclisme en 1908.", "Geneastar", "https://www.geneastar.org/celebrite/schillesmau/maurice-schilles"]] },
    schilles: { nom: "Schilles", prenom: "Louis", complet: "Louis Auguste", fil: "v", n: ["1849"], x: 250, r: 3, trouve: [["Mari de Rosalie : il n'est pas sur la feuille de la famille.", "Geneastar", "https://www.geneastar.org/celebrite/schillesmau/maurice-schilles"]] },
    victor: { nom: "Vaugoude", prenom: "Victor", fil: "v", n: ["31/08/1852", "Puteaux"], d: ["25/04/1920", "Puteaux"], x: 615, r: 3 },
    launay: { nom: "Launay", prenom: "Marceline", complet: "Marceline Anastasie Marie", fil: "v", n: ["4/02/1853", "Saint-Bômer (Orne)"], d: ["30/04/1945"], x: 785, r: 3, notes: ["Fille de François Launay et de Marie Poirier."], doute: "son lieu de naissance et son deuxième prénom" },
    jbm: { nom: "Malherbaud", prenom: "Jean Baptiste", fil: "m", n: ["4/10/1870", "les Jarousses"], d: ["2/08/1949", "Paris 15e"], x: 1205, r: 3, notes: ["Associé de son père dans la société Malherbaud et Fils."], doute: "la date de son décès (2 mars 1941 lu sur la feuille, 2 août 1949 dans trois arbres en ligne) et le lieu de son mariage (Paris 14e ou 15e)", trouve: [["Dans la famille, on l'appelle « tonton Jean ». Il a le goût de la belle vie : entre les deux guerres, il achète un château à La Hallotière, en Normandie.", "Geneanet, arbres en ligne", "https://www.geneanet.org/fonds/individus/?go=1&nom=malherbaud&prenom=jean"], ["Chevalier de la Légion d'honneur, il est aussi expert auprès du tribunal civil.", "Geneanet, arbres en ligne", "https://www.geneanet.org/fonds/individus/?go=1&nom=malherbaud&prenom=jean"], ["En juin 1915, à 44 ans, il est caporal dans l'armée territoriale, à Guéret. Il repose au cimetière du Montparnasse.", "Geneanet, arbres en ligne", "https://www.geneanet.org/fonds/individus/?go=1&nom=malherbaud&prenom=jean"], ["En janvier 1929, le Journal officiel cite l'entrepreneur et ses 37 ans au service des associations professionnelles.", "Geneanet, presse ancienne", "https://www.geneanet.org/fonds/bibliotheque/?go=1&lang=fr&nom=malherbaud&page=1&size=50&voisinage=0"], ["Cette année-là, il est vice-président de la Chambre syndicale des entrepreneurs de maçonnerie de la Seine.", "Le Génie civil, via Geneanet", "https://www.geneanet.org/fonds/bibliotheque/?go=1&lang=fr&nom=malherbaud&page=1&size=50&voisinage=0"], ["L'entreprise devient « J. Malherbaud et Gendre ». Le gendre est sans doute Jacques Vaugoude, le mari d'Annette. Elle ne ferme que le 31 mars 1992.", "Societe.com", "https://www.societe.com/societe/entreprise-j-malherbaud-et-gendre-652002395.html"]] },
    granger: { nom: "Granger", prenom: "Marie Céleste", fil: "m", n: ["17/04/1872", "Paris 14e"], d: ["27/03/1905", "Paris 15e"], x: 1375, r: 3 },
    auguste: { nom: "Malherbaud", prenom: "Auguste", complet: "Auguste Antoine", fil: "m", n: ["25/11/1867", "les Jarousses"], d: ["13/03/1878", "les Jarousses"], x: 1600, r: 3, doute: "l'année de son décès" },
    alexandre: { nom: "Malherbaud", prenom: "Alexandre", complet: "Alexandre Jacques", fil: "m", n: ["29/11/1864", "les Jarousses"], d: ["21/01/1865", "les Jarousses"], x: 1776, r: 3 },
    genevieve: { nom: "Malherbaud", prenom: "Geneviève", fil: "m", n: ["30/11/1860", "les Jarousses"], d: ["23/05/1940", "Ceyroux (Creuse)"], x: 2215, r: 3, doute: "son lieu de décès" },
    barthelemy: { nom: "Ducoin", prenom: "Barthélemy", fil: "g", x: 2385, r: 3, notes: ["Le couple habitait 17 rue de la Procession, à Paris."] },
    /* ----- Rangée 4 ----- */
    maurices: { nom: "Schilles", prenom: "Maurice", complet: "Maurice Auguste", fil: "v", or: 1, n: ["25/02/1888", "Puteaux"], d: ["20/12/1957", "Paris 15e"], x: 335, r: 4, doute: "ses dates (26 février 1888 et 24 décembre 1957 à Suresnes selon Geneastar)", trouve: [["Champion olympique ! Aux Jeux de Londres, en 1908, il gagne l'or en tandem avec André Auffray, et l'argent sur 5 kilomètres.", "Wikipédia", "https://fr.wikipedia.org/wiki/Maurice_Schilles"], ["Fils de Rosalie Vaugoude, c'est le cousin germain de Jacques Sévère.", "Geneastar", "https://www.geneastar.org/celebrite/schillesmau/maurice-schilles"], ["En 1925, à 37 ans, il est encore vice-champion du monde de vitesse.", "Wikipédia", "https://en.wikipedia.org/wiki/Maurice_Schilles"]] },
    victorm: { nom: "Vaugoude", prenom: "Victor", complet: "Victor Marcel Jacques Louis", fil: "v", n: ["10/03/1889", "Puteaux"], d: ["12/10/1953", "Neuilly"], x: 524, r: 4, trouve: [["En mars 1931, le Journal officiel salue les services qu'il a rendus à l'enseignement professionnel.", "Geneanet, presse ancienne", "https://www.geneanet.org/fonds/bibliotheque/?go=1&name=vaugoude&lang=fr"], ["En 1926, un V. Vaugoude du 57 rue d'Alleray est membre de la Société mycologique de France. C'est peut-être lui, amateur de champignons.", "Geneanet, presse ancienne", "https://www.geneanet.org/fonds/bibliotheque/?go=1&name=vaugoude&lang=fr"]] },
    marcelf: { nom: "Vaugoude", prenom: "Marcel", complet: "Marcel François Eugène", fil: "v", n: ["2/09/1891", "Puteaux"], d: ["4/11/1892", "Puteaux"], x: 700, r: 4 },
    jacquesv2: { nom: "Vaugoude", prenom: "Jacques", complet: "Jacques Sévère", fil: "v", n: ["18/08/1893", "Puteaux"], d: ["14/06/1982", "Meulan"], x: 915, r: 4, doute: "le jour de son mariage (19 ou 21 avril selon les arbres en ligne)", trouve: [["Un arbre en ligne confirme sa naissance le 18 août 1893.", "Geneanet", "https://en.geneanet.org/fonds/individus/?go=1&nom=vaugoude&prenom=Jacques&size=50"], ["Il est sans doute le « gendre » de l'entreprise J. Malherbaud et Gendre, longtemps installée au 57 rue d'Alleray.", "Societe.com", "https://www.societe.com/entreprises/57_RUE%20D%20ALLERAY/75015_PARIS.html"]], notes: ["Adresses : 27 rue des Pincevins à Puteaux, puis 57 rue d'Alleray à Paris."] },
    annette: { nom: "Malherbaud", prenom: "Annette", complet: "Annette Marie Geneviève", fil: "m", n: ["10/10/1901", "Paris 15e"], d: ["5/06/1987", "Vaux-sur-Seine"], x: 1085, r: 4 },
    annette0: { nom: "Malherbaud", prenom: "Annette", fil: "m", n: ["1899"], d: ["1899"], x: 1290, r: 4 },
    augusted: { nom: "Ducoin", prenom: "Auguste", fil: "g", n: ["1882", "Paris 15e"], d: ["1883", "Paris 15e"], x: 2212, r: 4 },
    jeanemile: { nom: "Ducoin", prenom: "Jean Émile", fil: "g", n: ["3/04/1882"], d: ["7/10/1882"], x: 2388, r: 4, doute: "sa date de naissance" },
    maried: { nom: "Ducoin", prenom: "Marie", fil: "g", n: ["20/11/1883", "Paris 15e"], d: ["11/07/1973", "Saint-Mandé"], x: 2595, r: 4 },
    henrylouis: { nom: "Gaujal", prenom: "Henry-Louis", fil: "g", x: 2765, r: 4, notes: ["Avocat à Nice."] },
    /* ----- Rangée 5 ----- */
    jacquesv3: { nom: "Vaugoude", prenom: "Jacques", complet: "Jacques André", fil: "v", n: ["22/02/1922", "Paris 15e"], d: ["10/03/2003", "Bois-Guillaume"], x: 915, r: 5, deux: 1 },
    houet: { nom: "Houet", prenom: "Mylène", complet: "Mylène Anne", fil: "v", n: ["24/11/1931"], d: ["9/06/2002", "Dieppe"], x: 1085, r: 5, doute: "son année de naissance" },
    maurice: { nom: "Gaujal", prenom: "Maurice", fil: "g", n: ["14/07/1907", "Paris 15e"], d: ["20/10/1962", "Cérilly"], x: 2865, r: 5, notes: ["Travaille chez Malherbaud-Vaugoude."], doute: "son lieu de décès" },
    jumeau: { nom: "Jumeau", prenom: "Suzanne", complet: "Suzanne Marguerite", fil: "g", x: 3035, r: 5 }
  },
  unions: [
    { parents: ["christophe1", "fourgeau"], m: ["29/07/1813", "Saint-Silvain-Montaigut"], enfants: ["leonarde", "jacquesm"] },
    { parents: ["jbv", "delfosse"], m: ["21/01/1810", "Breuilpont (Eure)"], enfants: ["victorrene", "jacquesv1"] },
    { parents: ["jfendt", "han"], enfants: ["fendt"] },
    { parents: ["schilles", "rosalie"], enfants: ["maurices"] },
    { parents: ["inconnu", "leonarde"], enfants: ["christophe2"] },
    { parents: ["pierrel", "roussy"], m: ["22/02/1838", "Montaigut"], enfants: ["annel"] },
    { parents: ["jacquesv1", "fendt"], m: ["2/05/1849"], enfants: ["jeannette", "victor", "rosalie"] },
    { parents: ["christophe2", "annel"], m: ["14/02/1860", "Montaigut-le-Blanc", "Contrat chez le notaire de Saint-Vaury, le 2 février 1860."], enfants: ["genevieve", "alexandre", "auguste", "jbm"] },
    { parents: ["victor", "launay"], enfants: ["victorm", "marcelf", "jacquesv2"] },
    { parents: ["jbm", "granger"], m: ["11/01/1898", "Paris 14e"], enfants: ["annette0", "annette"] },
    { parents: ["genevieve", "barthelemy"], m: ["5/02/1881", "Saint-Dizier-Leyrenne"], enfants: ["augusted", "jeanemile", "maried"] },
    { parents: ["jacquesv2", "annette"], m: ["21/04/1921", "Paris 15e"], enfants: ["jacquesv3"], deux: 1 },
    { parents: ["maried", "henrylouis"], m: ["7/10/1905", "Paris 15e"], enfants: ["maurice"] },
    { parents: ["jacquesv3", "houet"], m: ["25/06/1949", "Saint-Cloud"], enfants: [], deux: 1 },
    { parents: ["maurice", "jumeau"], m: ["18/09/1929", "Levallois-Perret"], enfants: [] }
  ],
  cible: "jacquesv3",
  visite: [
    { an: "1618", titre: "La plus ancienne", texte: "Vers 1618, sous Louis XIII, naît Silvaine Giraud. C'est l'ancêtre la plus lointaine retrouvée. Elle épouse Pierre Brulat, du Monteillard, tout près de La Faye.", qui: ["c196", "c197", "c98"] },
    { an: "1707", titre: "Double noce au village", texte: "Le 8 février, Jean Malherbaud, maréchal-ferrant, épouse Léonarde Brulat. Le même jour, le père de la mariée, veuf, se remarie avec une Jeanne Malherbaud.", qui: ["c48", "c49"], fiche: "c48" },
    { an: "1753", titre: "Né au moulin", texte: "Antoine Fourgeau naît au moulin de Favalier. Son père et ses deux grands-pères sont meuniers. Lui sera maçon, comme tant d'hommes de la Creuse.", qui: ["c14", "c28", "c29"], fiche: "c14" },
    { an: "1794", titre: "La Faye, dans la Creuse", texte: "Christophe Malherbaud y naît le 23 novembre. Il sera cultivateur. En 1813, il épouse Léonarde Fourgeau.", qui: ["christophe1", "fourgeau"] },
    { an: "1838", titre: "Père inconnu", texte: "Leur fille Léonarde met au monde un garçon sans déclarer le père. L'enfant porte le nom de sa mère et le prénom de son grand-père : Christophe Malherbaud.", qui: ["inconnu", "leonarde", "christophe2"] },
    { an: "1863", titre: "Des terres aux Jarousses", texte: "Christophe achète 64 ares, puis 1 hectare 10, puis 55 ares… jusqu'à 3 hectares 72 d'un coup en 1876, et une grange.", qui: ["christophe2", "annel"], fiche: "christophe2" },
    { an: "1884", titre: "De la Creuse à la rue Plumet", texte: "Il achète à Paris : le 9 rue Plumet, le 15 six ans plus tard, puis plus de 3 000 m² rue d'Alleray. En 1903, il bâtit le 28 rue Traversière. À sa mort, sa succession atteint 738 026 francs.", qui: ["christophe2", "jbm"], fiche: "christophe2" },
    { an: "1765", titre: "Le maître d'école", texte: "Côté Vaugoude, Jean Baptiste naît à Breuilpont, dans l'Eure. Son père est jardinier. Lui apprendra à lire aux enfants du pays.", qui: ["v2", "v3", "jbv"], fiche: "jbv" },
    { an: "1852", titre: "Les Vaugoude, de l'Eure à Puteaux", texte: "Jacques, son fils, vient d'Hécourt, dans l'Eure, et Marguerite Fendt de Moselle. Leur fils Victor naît à Puteaux, et y restera.", qui: ["jacquesv1", "fendt", "victor", "launay"] },
    { an: "1908", titre: "Un champion olympique dans la famille", texte: "Rosalie, la sœur de Victor, a un fils : Maurice Schilles, né à Puteaux. Aux Jeux de Londres, il gagne la médaille d'or en tandem. La feuille de famille n'en disait rien.", qui: ["schilles", "rosalie", "maurices"], fiche: "maurices", bouton: "Voir sa fiche" },
    { an: "1921", titre: "Les deux fils se nouent", texte: "Le 21 avril, à Paris, Jacques Vaugoude épouse Annette Malherbaud, petite-fille de Christophe. À partir d'ici, le fil est jaune et rouge.", qui: ["jacquesv2", "annette", "jacquesv3"] },
    { an: "1929", titre: "Et les cousins Gaujal", texte: "Geneviève, fille aînée de Christophe, fonde l'autre branche. Son petit-fils Maurice Gaujal se marie en 1929 et travaille chez Malherbaud-Vaugoude.", qui: ["genevieve", "barthelemy", "maried", "maurice", "jumeau"] }
  ]
};

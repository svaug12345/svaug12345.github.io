/* ============================================================
   recits.js — ce qui rend l'arbre vivant : les sources, les figures,
   la visite guidée, la carte (données publiques)
   ------------------------------------------------------------
   ancetres.js et racines.js disent QUI est qui. Ce fichier-ci raconte :
     sources  : toutes les sources, une seule fois. Partout ailleurs on
                ne cite que leur clé ("faure", "olympedia"…).
     branches : la source de base de chaque branche des racines.
     plus     : ce qu'on ajoute à une personne (clé = son identifiant) :
                  figure      = [surnom, accroche] → étoile sur l'étiquette
                  notesPlus   = phrases ajoutées à ses notes
                  trouvePlus  = [phrase, clé de source] ajoutés à « Ce qu'on a retrouvé »
                  tout autre champ (trouve, doute…) REMPLACE celui d'ancetres.js
     visite   : les étapes de la visite (qui = étiquettes à cadrer, src = sources)
     lieux, trajets : la carte
     groupes, limites : la rubrique « Les sources »

   RÈGLE : pas une phrase sans sa source. Une information qu'on n'a pas
   pu vérifier se dit comme telle (voir « limites »).
   ⚠️ Dépôt PUBLIC : rien sur les vivants ici, pas même le nom des auteurs
   d'arbres en ligne qui sont de la famille.
   ============================================================ */
window.RECITS = {
  /* ----- Toutes les sources : clé → [nom affiché, adresse] ----- */
  sources: {
    feuille: ["La grande feuille manuscrite de la famille", ""],
    cousin: ["Geneanet, arbre en ligne d'un cousin de la branche Gaujal", "https://www.geneanet.org/fonds/individus/?go=1&nom=malherbaud"],
    arbre2: ["Geneanet, un second arbre en ligne, qui recoupe la lignée Roussy", "https://www.geneanet.org/fonds/individus/?go=1&nom=roussy&prenom=pierre"],
    voise: ["Geneanet, arbre « jvoise »", "https://gw.geneanet.org/jvoise?lang=fr&n=vaugoude+vaugonde+vangonde&p=jean+baptiste"],
    voise2: ["Geneanet, arbre « gillesvoise9 »", "https://gw.geneanet.org/gillesvoise9?lang=fr&m=N&v=vaugoude"],
    danieled: ["Geneanet, arbre « danieled1 »", "https://www.geneanet.org/fonds/individus/?go=1&nom=vaugoude&prenom=jean"],
    geneastar: ["Geneastar, arbre de Maurice Schilles", "https://www.geneastar.org/celebrite/schillesmau/maurice-schilles"],
    ad23: ["Archives de la Creuse, inventaire des archives de Saint-Silvain-Montaigut", "https://archives.creuse.fr/fichier/329628/25669"],
    leonore: ["Archives nationales, base Léonore (recherche du 25 décembre 2026)", "https://www.leonore.archives-nationales.culture.gouv.fr/ui/"],
    ia: ["Revues et livres numérisés, Internet Archive", "https://archive.org/search?query=Malherbaud&sin=TXT"],
    jo: ["Journal officiel et presse ancienne, bibliothèque de Geneanet", "https://www.geneanet.org/fonds/bibliotheque/?go=1&lang=fr&nom=malherbaud&page=1&size=50&voisinage=0"],
    societe: ["Societe.com, fiche de l'entreprise J. Malherbaud et Gendre", "https://www.societe.com/societe/entreprise-j-malherbaud-et-gendre-652002395.html"],
    olympedia: ["Olympedia, fiche de Maurice Schillès", "https://www.olympedia.org/athletes/16485"],
    tandem: ["Olympedia, le tandem des Jeux de 1908", "https://www.olympedia.org/results/153181"],
    sprint: ["Wikipédia (en anglais), le sprint des Jeux de 1908", "https://en.wikipedia.org/wiki/Cycling_at_the_1908_Summer_Olympics_%E2%80%93_Men%27s_sprint"],
    faure: ["Alain Faure, « Les maçons creusois de Paris au 19e siècle », université Paris-Nanterre", "https://idhes.parisnanterre.fr/equipe/macons-de-paris"],
    moulin: ["Annie Moulin, « Les maçons creusois de Paris », revue Siècles, 1995", "https://core.ac.uk/download/235161925.pdf"],
    macons23: ["FranceArchives, « Les maçons de la Creuse »", "https://francearchives.gouv.fr/article/899095171"],
    hiver: ["Geneawiki, « Le Grand Hiver »", "https://fr.geneawiki.com/wiki/Le_Grand_Hiver"],
    meteo: ["Météo-Paris, chronique de l'année 1709", "https://www.meteo-paris.com/chronique/annee/1709"],
    ecole: ["La Vie des idées, sur le livre de Côme Simien, « Le maître d'école du village »", "https://laviedesidees.fr/Simien-maitre-ecole-village-temps-Lumieres-Revolution"],
    instit: ["Geneawiki, « Les instituteurs »", "https://fr.geneawiki.com/wiki/Les_instituteurs"],
    guizot: ["Ministère de l'Éducation nationale, loi Guizot du 28 juin 1833", "https://education.gouv.fr/media/10307/download"],
    puteaux: ["Geneawiki, Puteaux (tableau de la population)", "https://fr.geneawiki.com/wiki/92062_-_Puteaux"],
    usines: ["Ville de Puteaux, « Puteaux et son patrimoine roulant »", "https://puteaux.fr/wp-content/uploads/2024/03/Puteaux-et-son-patrimoine-roulant-.pdf"],
    auto: ["Ville de Puteaux, « Puteaux et De Dion-Bouton »", "https://puteaux.fr/www/fileadmin/pdf-2024/Livret_Retromobile_2024.pdf"],
    alleray: ["Archives nationales, notice de la rue d'Alleray", "https://rdf.archives-nationales.culture.gouv.fr/place/FRAN_RI_025-d3nz8givji-1h7vcdp5fw0v2"],
    procession: ["Ville de Paris, jardin d'Alleray-Procession", "https://www.paris.fr/lieux/jardin-d-alleray-procession-2499"],
    paris15: ["Wikipédia (en anglais), 15e arrondissement de Paris", "https://en.wikipedia.org/wiki/15th_arrondissement_of_Paris"],
    traversiere: ["Wikipédia, rue Traversière", "https://fr.wikipedia.org/wiki/Rue_Traversi%C3%A8re_(Paris)"],
    palmes: ["Fondation Napoléon, « 1808 : création des Palmes académiques »", "https://www.napoleon.org/histoire-des-2-empires/articles/1808-creation-des-palmes-academiques"],
    noces: ["Insee, « Se marier en été est une habitude récente : 150 ans de saisonnalité des mariages », 2021", "https://www.insee.fr/fr/statistiques/5018214"],
    filaeV: ["Filae, le nom Vaugoude", "https://www.filae.com/nom-de-famille/VAUGOUDE.html"],
    filaeM: ["Filae, le nom Malherbaud", "https://www.filae.com/nom-de-famille/MALHERBAUD.html"],
    village: ["Insee, populations de référence au 1er janvier 2023, Saint-Silvain-Montaigut", "https://www.insee.fr/fr/statistiques/8643952?geo=COM-23242"],
    adCreuse: ["Archives de la Creuse, registres en ligne", "https://archives.creuse.fr/r/1/archives-numerises/"],
    adEure2: ["Archives départementales de l'Eure, registres de Breuilpont", "https://archives.eure.fr/"],
    ad92b: ["Archives départementales des Hauts-de-Seine, état civil", "https://archives.hauts-de-seine.fr/"],
    adEure: ["Archives de l'Eure, état civil en ligne", "https://archives.eure.fr/page/etat-civil-et-autres-documents-en-ligne"]
  },

  /* ----- La source de base de chaque branche des racines (lettre de racines.js) ----- */
  branches: { c: ["cousin"], a: ["cousin", "arbre2"], v: ["voise", "voise2", "danieled"] },

  /* ----- Ce qu'on ajoute aux personnes ----- */
  plus: {
    /* === Les racines === */
    c197: { figure: ["La doyenne des racines", "Née vers 1618, sous Louis XIII. C'est la plus ancienne ancêtre retrouvée : quatre siècles nous séparent."],
      doute: "son année de naissance : avec ces dates, elle aurait eu 46 ans à la naissance de son fils Jacques, en 1664",
      trouvePlus: [["Les registres de sa paroisse, Saint-Silvain-Montaigut, ne sont conservés que depuis 1638. Remonter plus haut sera difficile.", "ad23"],
        ["Le village compte aujourd'hui 194 habitants (population municipale de 2023).", "village"]] },
    c96: { figure: ["Le premier Malherbaud", "Laboureur à La Faye, surnommé « Coucaud ». Il meurt le 28 mars 1709, quand s'achève le terrible Grand Hiver."],
      trouvePlus: [["L'hiver 1709 commence dans la nuit du 6 janvier. À Paris, il gèle sans arrêt jusqu'au 24, avec des minimums de −18 °C.", "meteo"],
        ["Après le froid, la disette : entre 1709 et 1711, le royaume perd 810 000 habitants sur 22 millions. On ignore de quoi François est mort.", "hiver"],
        ["Malherbaud viendrait de « mâlesherbe » : les mauvais pâturages. Le nom reste rarissime : 24 naissances en France de 1891 à 1990, dont 13 dans la Creuse.", "filaeM"]] },
    c98: { figure: ["Trois fois marié", "Laboureur et sabotier au Monteillard. Veuf, il se remarie le jour des noces de sa fille, puis une dernière fois à 57 ans."] },
    c48: { figure: ["Marié à 17 ans", "Maître maréchal à La Faye. Il épouse Léonarde Brulat quatre jours après son dix-septième anniversaire."] },
    c24: { figure: ["Le premier maçon", "« Laboureur et maçon » : avec lui commence la tradition qui mènera la famille jusqu'à Paris."],
      trouvePlus: [["Au XVIIIe siècle, plus d'un tiers des hommes de 15 à 40 ans quittent chaque année la Creuse pour les chantiers : 15 000 à 20 000 hommes.", "moulin"],
        ["Ils montent à Paris à pied, le plus souvent entre 17 et 25 ans.", "moulin"],
        ["En 1793, sept Creusois de Paris sur dix ne savent pas signer leur nom.", "moulin"]] },
    c25: { figure: ["La servante", "Servante au village du Mas, elle se marie à 16 ans, un 14 février."] },
    c14: { figure: ["L'enfant du moulin", "Né au moulin de Favalier, fils et petit-fils de meuniers, il choisit la truelle : il sera maçon. Il meurt à 79 ans."] },
    c15: { figure: ["Mariée à 14 ans", "Elle épouse Antoine Fourgeau trois semaines après ses 14 ans. Leur fille Léonarde naît seize ans plus tard."] },
    c31: { notesPlus: ["Elle meurt le 8 juin 1789, cinq semaines avant la prise de la Bastille."] },
    a92: { figure: ["Deux fois notre ancêtre", "Avec sa femme Marguerite Fournier, il apparaît deux fois dans l'arbre : deux de leurs enfants sont nos ancêtres. Les généalogistes appellent cela un implexe."],
      doute: "qu'il s'agit bien du même couple aux deux endroits de l'arbre" },
    v2: { src: ["eureEC", "voise", "voise2", "danieled"], doute: "sa date de décès, qui vient d'arbres en ligne",
      actesPlus: [["Baptême de Jean Baptiste Vaugoude, Saint-Étienne-du-Vauvray, 11 mai 1729", "Archives départementales de l'Eure, Saint-Étienne-du-Vauvray, registre paroissial 1667-1730, 8 Mi 3660, vue 470 (page de gauche)"], ["Mariage de Jean Baptiste Vaugoude et de Marie Anne Lamy, Merey, 26 octobre 1761", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 414 (les deux pages)"], ["Baptême de Jean Baptiste Vaugoude, Breuilpont, 28 décembre 1765", "Archives départementales de l'Eure, 8 Mi 837, vue 181"], ["Mariage de Claude Vaugoude, frère de Jean Baptiste, Breuilpont, 30 janvier 1769", "Archives départementales de l'Eure, 8 Mi 837, vue 210"], ["Mariage Vaugoude × Nols, dite Delfosse, Breuilpont, 21 janvier 1810", "Archives départementales de l'Eure, 8 Mi 838, vues 335 et 336"]],
      trouvePlus: [["Il est baptisé le 11 mai 1729. Son parrain est un écuyer, Jean Baptiste Thorel, sieur de Landemare, chez qui son père habitait. Il lui donne son prénom.", "eureEC"], ["Il se marie à Merey le 26 octobre 1761. Il signe ; un autre Vaugoude signe aussi, sans doute son père. Sa mère fait une croix. Des arbres en ligne écrivent décembre : l'acte dit bien octobre.", "eureEC"], ["Jardinier à Breuilpont. Les actes de 1765 et de 1810 prouvent qu'il est le père du maître d'école ; il est mort quand son fils se marie.", "adEure2"]] },
    v3: { src: ["eureEC", "voise", "voise2", "danieled"], doute: "sa date de décès, qui vient d'arbres en ligne",
      actesPlus: [["Baptême de Marie Anne Thérèse Lamy, Merey, 20 février 1746", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 299 (page de droite)"], ["Mariage de Jean Baptiste Vaugoude et de Marie Anne Lamy, Merey, 26 octobre 1761", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 414 (les deux pages)"], ["Baptême de Jean Baptiste Vaugoude, Breuilpont, 28 décembre 1765", "Archives départementales de l'Eure, 8 Mi 837, vue 181"], ["Mariage Vaugoude × Nols, dite Delfosse, Breuilpont, 21 janvier 1810", "Archives départementales de l'Eure, 8 Mi 838, vues 335 et 336"]],
      trouvePlus: [["Elle n'a pas un an quand sa mère meurt. Elle se marie à quinze ans, et elle sait signer.", "eureEC"], ["En janvier 1810, veuve, elle vient au mariage de son fils, à Breuilpont, et signe.", "adEure2"]] },
    v5: { src: ["eureEC"], doute: "sa date de décès",
      actesPlus: [["Baptême de Geneviève Mesnier, Saint-Étienne-du-Vauvray, 16 février 1701", "Archives départementales de l'Eure, Saint-Étienne-du-Vauvray, registre paroissial 1667-1730, 8 Mi 3660, vue 270 (page de droite)"], ["Mariage de Jean Vaugoude et de Geneviève Mesnier, Saint-Étienne-du-Vauvray, 3 février 1728", "Archives départementales de l'Eure, Saint-Étienne-du-Vauvray, registre paroissial 1667-1730, 8 Mi 3660, vues 462 (page de droite) et 463 (page de gauche)"], ["Baptême de Jean Baptiste Vaugoude, Saint-Étienne-du-Vauvray, 11 mai 1729", "Archives départementales de l'Eure, Saint-Étienne-du-Vauvray, registre paroissial 1667-1730, 8 Mi 3660, vue 470 (page de gauche)"], ["Baptême de Louis Timothée Vaugoude, Saint-Étienne-du-Vauvray, 24 janvier 1731", "Archives départementales de l'Eure, Saint-Étienne-du-Vauvray, registre paroissial 1731-1791, 8 Mi 3661, vue 4 (page de gauche)"], ["Mariage de Jean Baptiste Vaugoude et de Marie Anne Lamy, Merey, 26 octobre 1761", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 414 (les deux pages)"], ["Mariage de Claude Vaugoude, frère de Jean Baptiste, Breuilpont, 30 janvier 1769", "Archives départementales de l'Eure, 8 Mi 837, vue 210"]],
      trouvePlus: [["Elle se marie à près de vingt-sept ans, avec un homme de sept ans plus jeune. Ses deux parents sont là. Son frère Louis est charpentier.", "eureEC"], ["En octobre 1761, elle vient au mariage de son fils Jean Baptiste et fait une croix.", "eureEC"]] },
    v6: { src: ["eureEC"], doute: "le jour de sa naissance ; et sa date de décès",
      actesPlus: [["Baptême de Pierre Lamy, La Boissière, 9 mars 1714", "Archives départementales de l'Eure, La Boissière, registre paroissial 1588-1716, 8 Mi 592, vue 357 (page de gauche)"], ["Mariage de Pierre Lamy et de Marie Le Blanc, Merey, 21 novembre 1740", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 278 (page de gauche)"], ["Mariage de Marie Lamy, sœur de Pierre, Breuilpont, 15 mai 1741", "Archives départementales de l'Eure, Breuilpont, registre paroissial 1741-1792, 8 Mi 837, vues 5 (page de droite) et 6 (page de gauche)"], ["Baptême de Pierre Lamy, frère de Marie Anne, Merey, 14 octobre 1742", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 286 (page de gauche)"], ["Baptême de Marie Françoise Lamy, Merey, 15 octobre 1744", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 293 (page de gauche)"], ["Mariage d'Hélène Lamy, demi-sœur de Pierre, Merey, 2 août 1745", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 298 (les deux pages)"], ["Baptême de Marie Anne Thérèse Lamy, Merey, 20 février 1746", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 299 (page de droite)"], ["Sépulture de Marie Le Blanc, Merey, 5 janvier 1747", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 306 (page de droite)"], ["Mariage de Jean Baptiste Vaugoude et de Marie Anne Lamy, Merey, 26 octobre 1761", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 414 (les deux pages)"], ["Baptême de Jean Baptiste Vaugoude, Breuilpont, 28 décembre 1765", "Archives départementales de l'Eure, 8 Mi 837, vue 181"]],
      trouvePlus: [["Il est baptisé le 9 mars 1714. Il perd sa mère avant sept ans, et son père avant vingt ans. Il habite Lorey, puis Merey après son mariage.", "eureEC"], ["Il sait signer, comme son père et son frère François.", "eureEC"], ["En 1765, sa fille Marie Madeleine est la marraine du petit Jean Baptiste.", "adEure2"]] },
    v7: { src: ["eureEC"], doute: "sa date de naissance, d'après son âge à son décès", pistes: [["Le garçon de son premier mariage est peut-être le Charles Rousseau qui signe en 1761 au mariage de Marie Anne.", "eureEC"]],
      actesPlus: [["Mariage de Pierre Lamy et de Marie Le Blanc, Merey, 21 novembre 1740", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 278 (page de gauche)"], ["Baptême de Pierre Lamy, frère de Marie Anne, Merey, 14 octobre 1742", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 286 (page de gauche)"], ["Baptême de Marie Françoise Lamy, Merey, 15 octobre 1744", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 293 (page de gauche)"], ["Baptême de Marie Anne Thérèse Lamy, Merey, 20 février 1746", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 299 (page de droite)"], ["Sépulture de Marie Le Blanc, Merey, 5 janvier 1747", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 306 (page de droite)"], ["Mariage de Jean Baptiste Vaugoude et de Marie Anne Lamy, Merey, 26 octobre 1761", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 414 (les deux pages)"]],
      trouvePlus: [["Elle a d'abord épousé Charles Rousseau. Veuve avec un garçon, elle se remarie avec Pierre Lamy en 1740. Ils ont au moins trois enfants.", "eureEC"], ["Elle meurt à environ trente-huit ans, moins d'un an après la naissance de Marie Anne.", "eureEC"]] },
    delfosse: { figure: ["L'enfant de la Maternité", "Née à Paris et abandonnée par ses parents, domestique sans toit fixe autour de Pacy, elle épouse le maître d'école à vingt-neuf ans."] },
    v4: { src: ["eureEC", "voise", "voise2", "danieled"], doute: "sa date de naissance, d'après son âge à son mariage ; son village de naissance, d'où vient son extrait de baptême ; et sa date de décès, qui vient d'arbres en ligne",
      actesPlus: [["Mariage de Jean Vaugoude et de Geneviève Mesnier, Saint-Étienne-du-Vauvray, 3 février 1728", "Archives départementales de l'Eure, Saint-Étienne-du-Vauvray, registre paroissial 1667-1730, 8 Mi 3660, vues 462 (page de droite) et 463 (page de gauche)"], ["Baptême de Jean Baptiste Vaugoude, Saint-Étienne-du-Vauvray, 11 mai 1729", "Archives départementales de l'Eure, Saint-Étienne-du-Vauvray, registre paroissial 1667-1730, 8 Mi 3660, vue 470 (page de gauche)"], ["Baptême de Louis Timothée Vaugoude, Saint-Étienne-du-Vauvray, 24 janvier 1731", "Archives départementales de l'Eure, Saint-Étienne-du-Vauvray, registre paroissial 1731-1791, 8 Mi 3661, vue 4 (page de gauche)"], ["Mariage de Jean Baptiste Vaugoude et de Marie Anne Lamy, Merey, 26 octobre 1761", "Archives départementales de l'Eure, Merey, registre paroissial 1617-1792, 8 Mi 2743, vue 414 (les deux pages)"], ["Baptême de Jean Baptiste Vaugoude, Breuilpont, 28 décembre 1765", "Archives départementales de l'Eure, 8 Mi 837, vue 181"], ["Mariage de Claude Vaugoude, frère de Jean Baptiste, Breuilpont, 30 janvier 1769", "Archives départementales de l'Eure, 8 Mi 837, vue 210"]], trouvePlus: [["Il vient de Saint-Germain-Langot, près de Falaise. Vers dix-huit ans, il est déjà dans l'Eure, chez le sieur Thorel de Landemare.", "eureEC"], ["Il se marie à vingt ans, le 3 février 1728, et signe avec un paraphe. Son père, resté au pays, a donné son accord devant un notaire de Falaise.", "eureEC"], ["En janvier 1731, il fait baptiser un autre fils, Louis Timothée.", "eureEC"], ["Le mariage de Claude, en 1769, et le baptême de 1765 le nomment. Il vit alors à Mercey, tout près de Breuilpont.", "adEure2"], ["Vaugoude est un nom rarissime : 21 naissances en France entre 1891 et 1990.", "filaeV"]] },

    /* === La feuille de la famille === */
    christophe1: { notesPlus: ["Le 23 novembre 1794 s'écrit alors « 3 frimaire an III » : on est en pleine Révolution.", "Il se marie à 18 ans. Léonarde en a 22."],
      trouvePlus: [["Ses parents, Jean Malherbaud et Françoise Novand, sont donnés par plusieurs arbres en ligne qui concordent.", "cousin"]] },
    leonarde: { figure: ["Mère célibataire en 1838", "À 20 ans, elle met au monde un fils sans père déclaré. Elle ne se mariera jamais. Lui deviendra l'un des entrepreneurs de Paris."] },
    jbv: { figure: ["Le maître d'école", "Fils de jardinier, il apprend à lire aux enfants de la vallée de l'Eure. Il se marie à 44 ans ; Jacques, notre ancêtre, naît quand il en a 54."],
      trouvePlus: [["Dans la seconde moitié du XVIIIe siècle, la grande majorité des villages ont une école. Les notables du village choisissent le maître, et l'assemblée des habitants approuve. Son revenu reste proche de celui des pauvres.", "ecole"],
        ["On disait « maître d'école » ou « régent ». Le mot « instituteur » arrive avec la Révolution : l'arbre qui le cite lui donne les deux titres.", "instit"],
        ["Il meurt en 1829, quatre ans avant la loi Guizot, qui oblige chaque commune, seule ou avec ses voisines, à entretenir au moins une école primaire.", "guizot"],
        ["C'est bien le père de notre Jacques : l'acte de mariage de celui-ci, en 1848, nomme Jean Baptiste, mort en mars 1829, et Gabrielle Delfosse.", "ad92b"]] },
    jacquesv1: { figure: ["De journalier à propriétaire", "Fils du maître d'école, il quitte l'Eure pour Puteaux. Journalier dans les actes, propriétaire à sa mort."],
      trouvePlus: [["Il voit la ville changer d'échelle : 4 346 habitants en 1851, 9 594 en 1872, 24 341 en 1901.", "puteaux"]] },
    victor: { figure: ["Un cultivateur parmi les usines", "Cultivateur à Puteaux, rue des Coutures, il voit son bourg de 4 346 habitants devenir une ville d'usines. L'armée ne le lâche qu'à quarante-six ans."],
      trouvePlus: [["Il naît dans un bourg de 4 346 habitants. En 1906, Puteaux en compte 29 131 : ateliers et usines se sont installés le long de la Seine.", "puteaux"]] },
    launay: { figure: ["De Napoléon III à 1945", "92 ans. Née sous Napoléon III, elle meurt le 30 avril 1945, huit jours avant la fin de la guerre en Europe."] },
    christophe2: { figure: ["Le bâtisseur", "Né de père inconnu dans un hameau de la Creuse, il meurt à Paris entrepreneur, décoré, à la tête d'une fortune de 738 026 francs."],
      trouvePlus: [["En 1891, les maçons venus du Limousin logent surtout dans les 4e et 5e arrondissements de Paris. Le 15e, le sien, vient ensuite, avec le 17e.", "faure"],
        ["En 1912, 11 des 25 entrepreneurs de maçonnerie de la liste consulaire viennent de la Creuse ou de la Haute-Vienne.", "faure"],
        ["Officier d'Académie : ce sont les Palmes académiques, créées par Napoléon en 1808. Son grade correspond à l'actuel chevalier des Palmes académiques.", "palmes"],
        ["Quand il achète rue Plumet, en 1884, le quartier n'est parisien que depuis 24 ans : le village de Vaugirard a été rattaché à Paris en 1860.", "paris15"],
        ["La rue d'Alleray porte ce nom depuis 1864. Avant, c'était le chemin des Tournelles.", "alleray"]] },
    jbm: { figure: ["Tonton Jean", "Le fils du bâtisseur : patron, expert au tribunal, amateur de belle vie. La famille raconte son château en Normandie."],
      trouvePlus: [["Sa Légion d'honneur reste à confirmer : aucun dossier à son nom dans la base Léonore, qui recense les décorés morts avant 1977. La base a des manques.", "leonore"],
        ["En février 1904, un journal de droit raconte un procès : le chantier lui avait été attribué, puis le propriétaire a renvoyé l'architecte.", "jo"],
        ["En juin 1928, à Paris, il prend la parole au congrès international de la maçonnerie et du béton armé. Le Temps cite « un entrepreneur parisien, M. Malherbaud ».", "jo"],
        ["En juin 1935, la revue L'Architecture d'aujourd'hui publie sa publicité : « J. Malherbaud & Gendre », 49, 55 et 57 rue d'Alleray, ciment armé et travaux publics. Dans le même numéro, « J. Malherbaud » fait partie du jury des récompenses de la Société d'encouragement à l'art et à l'industrie.", "ia"],
        ["En janvier 1939, à soixante-huit ans, il préside la chambre syndicale de la maçonnerie, qui ouvre un foyer rue Saint-Lambert, dans son quartier. D'après Le Temps, il lui donne « le meilleur de lui-même ».", "jo"],
        ["L'entreprise travaille pour la Ville de Paris après lui : en 1952, Malherbaud et Gendre obtient un chantier de 18,5 millions d'anciens francs.", "jo"],
        ["En 1957, l'entreprise reprend les fondations de l'immeuble du CNRS, quai Anatole-France : une revue du bâtiment raconte ce chantier délicat.", "ia"]] },
    granger: { figure: ["Céleste", "Fille d'un appareilleur de gaz, elle signe de son deuxième prénom, Céleste. Elle meurt à trente-deux ans. Son mari ne se remariera jamais : quarante-quatre ans plus tard, son acte de décès porte encore le nom de Céleste."] },
    genevieve: { figure: ["Une villa à son nom", "Née pendant que son père était sur les chantiers, elle suit un maçon à Paris. La fortune faite, le couple rentre en Creuse, dans une maison baptisée « Villa Sainte Geneviève »."] },
    maried: { figure: ["Cinquante-quatre ans de veuvage", "Née rue Bargue d'un maçon creusois, elle épouse un avocat à vingt et un ans. Il meurt en 1919 ; elle lui survit jusqu'en 1973."] },
    henrylouis: { figure: ["L'avocat, fils de tailleurs", "Ses parents cousent rue Mathurin-Régnier ; lui étudie le droit. Il plaide à Paris, puis s'installe à Nice. Les bronches fragiles depuis sa jeunesse, il meurt à trente-huit ans."] },
    jacquesv2: { figure: ["Une balle dans la poitrine", "Engagé à dix-neuf ans, un an avant la guerre, il est touché au thorax. La balle n'en sortira jamais. Il finit adjudant-chef dans l'aviation et vit jusqu'à quatre-vingt-huit ans."],
      trouvePlus: [["Le 27 avril 1921, huit jours après son mariage, un journal de Biarritz annonce l'arrivée de « M. et Mme Vaugoude », de Paris : sans doute leur voyage de noces.", "jo"],
        ["En septembre 1957, une revue du bâtiment cite « M. Vaugoude, directeur de l'entreprise Malherbaud ». Le chantier : l'immeuble du CNRS, quai Anatole-France à Paris. Il faut refaire les fondations sous un bâtiment debout. C'est sans doute lui.", "ia"],
        ["En 1959, un Jacques Vaugoude, à l'adresse de l'entreprise, fait partie d'une société savante qui étudie les monuments anciens. C'est peut-être lui.", "jo"]] },
    annette: { figure: ["La fille de l'entrepreneur", "Fille de « tonton Jean », elle perd sa mère à trois ans. Elle se marie à dix-neuf ans : l'entreprise deviendra « Malherbaud et Gendre »."],
      trouvePlus: [["En avril 1921, une semaine après son mariage, elle est sans doute à Biarritz : un journal y signale « M. et Mme Vaugoude », de Paris.", "jo"]] },
    barthelemy: { figure: ["Parti cultivateur, revenu rentier", "Ses parents ne savent pas signer. Maçon à Paris à vingt-huit ans, il devient entrepreneur, puis rentre finir ses jours au pays, dans sa villa de Chazelles."],
      trouvePlus: [["La rue de la Procession devrait son nom aux processions des paroissiens de l'église Saint-Lambert de Vaugirard.", "procession"]] },
    jacquesv3: { photos: [["jacques-vaugoude-1994.jpg", "Jacques Vaugoude en 1994, l'année de ses 72 ans. Photo de famille, recadrée."],
        ["jacques-et-mylene-vaugoude.jpg", "Jacques et Mylène Vaugoude à table, dans les années 1990. Photo de famille, recadrée."],
        ["jacques-et-mylene-vaugoude-1995.jpg", "Jacques Vaugoude, et Mylène derrière lui, à l'anniversaire de Mylène en 1995. Photo de famille, recadrée."]] },
    houet: { photos: [["jacques-et-mylene-vaugoude.jpg", "Jacques et Mylène Vaugoude à table, dans les années 1990. Photo de famille, recadrée."],
        ["jacques-et-mylene-vaugoude-1995.jpg", "Mylène Vaugoude, à droite, à son anniversaire en 1995. Devant elle, son mari Jacques. Photo de famille, recadrée."]] },
    maurices: { figure: ["Le champion olympique", "Médaille d'or en tandem aux Jeux de Londres, en 1908. Mécanicien, 1,88 m, il courait encore à 40 ans."],
      photos: [["schilles-1909.jpg", "Maurice Schilles au Grand Prix de Paris amateurs, le 11 juillet 1909, un an après sa médaille d'or. Il a vingt et un ans. Photo de la collection Jules Beau. Source : gallica.bnf.fr / BnF, par Wikimedia Commons, domaine public."],
        ["schilles-1908.jpg", "Maurice Schilles en 1908, l'année des Jeux de Londres. Photo de presse de l'Agence Rol. Source : gallica.bnf.fr / BnF, Rol 1653."],
        ["schilles-1909-piste.jpg", "Maurice Schilles sur la piste, en 1909. Photo de l'Agence Meurisse. Source : BnF, par Wikimedia Commons, domaine public."],
        ["schilles-1924.jpg", "Vincennes, 29 juin 1924, Grand Prix de Paris : Maurice Schilles est à droite, Michard au centre, Blanchonnet à gauche. Il a trente-six ans. Photo de presse de l'Agence Rol. Source : gallica.bnf.fr / BnF, Rol 93310."]],
      doute: "",
      trouve: [["Aux Jeux de Londres, en juillet 1908, il gagne la médaille d'or en tandem avec André Auffray. Les deux hommes n'avaient jamais roulé ensemble avant leur première série.", "tandem"],
        ["Il ajoute la médaille d'argent sur 5 000 mètres.", "olympedia"],
        ["En finale du sprint, il passe la ligne en tête, de quelques centimètres. Mais les coureurs se sont trop observés : le temps limite est dépassé, la course est annulée, sans médaille.", "sprint"],
        ["Mécanicien, il construit aussi des vélos légers. Il mesure 1,88 m et pratique la natation, la boxe et la course à pied.", "olympedia"],
        ["Il court longtemps : champion de France en 1923, troisième puis deuxième des championnats du monde en 1924 et 1925. Il a alors 37 ans.", "olympedia"],
        ["La feuille de la famille le dit mort le 20 décembre 1957 à Paris 15e. Olympedia donne la même date ; d'anciennes fiches indiquaient le 24 décembre, à Suresnes.", "olympedia"],
        ["Fils de Rosalie Vaugoude, c'est le cousin germain de Jacques Vaugoude, le marié de 1921.", "geneastar"],
        ["Puteaux se présente comme le berceau de l'automobile : De Dion-Bouton s'y installe en 1883, cinq ans avant sa naissance. Un bon endroit pour devenir mécanicien.", "auto"]] }
  },

  /* ----- La visite guidée ----- */
  visite: [
    { an: "1618", titre: "La plus ancienne", texte: "Vers 1618, sous Louis XIII, naît Silvaine Giraud. C'est l'ancêtre la plus lointaine retrouvée. Elle épouse Pierre Brulat, du Monteillard, tout près de La Faye. Les registres de la paroisse ne sont conservés que depuis 1638 : on n'ira sans doute pas plus haut.", qui: ["c196", "c197", "c98"], fiche: "c197", src: ["cousin", "ad23"] },
    { an: "1707", titre: "Double noce au village", texte: "Le 8 février, Jean Malherbaud épouse Léonarde Brulat. Il a 17 ans depuis quatre jours. Le même jour, le père de la mariée, veuf, se remarie avec une Jeanne Malherbaud.", qui: ["c48", "c49", "c98"], fiche: "c48", src: ["cousin"] },
    { an: "1709", titre: "Le Grand Hiver", texte: "Dans la nuit du 6 janvier, le froid tombe sur la France. À Paris, il gèle sans arrêt pendant plus de deux semaines, jusqu'à −18 °C. En deux ans, le royaume perd 810 000 habitants sur 22 millions. François Malherbaud, dit « Coucaud », le plus ancien du nom, meurt à La Faye le 28 mars.", qui: ["c96", "c48"], fiche: "c96", src: ["meteo", "hiver", "cousin"] },
    { an: "1735", titre: "Le premier maçon", texte: "Jean Malherbaud est « laboureur et maçon » : le premier maçon connu de la lignée. À cette époque, plus d'un tiers des hommes de 15 à 40 ans quittent chaque année la Creuse pour les chantiers. Ils montent à Paris à pied.", qui: ["c24", "c25"], fiche: "c24", src: ["cousin", "moulin"] },
    { an: "1775", titre: "L'enfant du moulin et la mariée de 14 ans", texte: "Antoine Fourgeau est né au moulin de Favalier : son père et ses deux grands-pères étaient meuniers. Le 14 février, il épouse Catherine Létang, qui vient d'avoir 14 ans. Lui sera maçon.", qui: ["c14", "c15", "c28", "c29"], fiche: "c15", src: ["cousin"] },
    { an: "1765", titre: "Le maître d'école", texte: "Côté Vaugoude, Jean Baptiste naît à Breuilpont, dans l'Eure. Son père est jardinier ; lui apprendra à lire aux enfants. La plupart des villages ont alors leur maître, choisi par les notables et accepté par l'assemblée des habitants. On l'appelle « maître d'école », puis « instituteur » : le mot nouveau de la Révolution.", qui: ["v2", "v3", "jbv"], fiche: "jbv", src: ["voise", "ecole", "instit"] },
    { an: "1794", titre: "La Faye, an III", texte: "Christophe Malherbaud naît le 23 novembre : le 3 frimaire an III, dit le calendrier de la Révolution. À 18 ans, il épouse Léonarde Fourgeau, qui en a 22. C'est avec eux que commence la feuille de la famille.", qui: ["christophe1", "fourgeau"], src: ["feuille", "cousin"] },
    { an: "1838", titre: "Père inconnu", texte: "Leur fille Léonarde, 20 ans, met au monde un garçon sans déclarer le père. L'enfant porte le nom de sa mère et le prénom de son grand-père : Christophe Malherbaud. Elle ne se mariera jamais.", qui: ["inconnu", "leonarde", "christophe2"], fiche: "leonarde", src: ["feuille", "cousin"] },
    { an: "1860", titre: "Monter à Paris", texte: "Christophe épouse Anne, une fille des Jarousses, puis fait comme tant de Creusois : il part sur les chantiers. À la naissance de ses trois premiers enfants, le maire écrit « maçon, absent ». En 1901, plus d'un maçon parisien sur trois est né dans la Creuse, et le 15e arrondissement est l'un de leurs quartiers. C'est là qu'il s'installe.", qui: ["christophe2", "annel"], fiche: "christophe2", src: ["feuille", "faure", "macons23"] },
    { an: "1863", titre: "Des terres aux Jarousses", texte: "Avec l'argent de Paris, Christophe achète au pays : 64 ares, puis 1 hectare 10, puis 55 ares… jusqu'à 3 hectares 72 d'un coup en 1876, et une grange.", qui: ["christophe2", "annel"], fiche: "christophe2", bouton: "Voir tous ses achats", src: ["feuille"] },
    { an: "1881", titre: "Encore une double noce", texte: "Le 5 février, à deux heures, Jean Ducoin et Anne Dubost marient deux enfants d'un coup. Marie épouse un employé du chemin de fer ; Barthélemy, Geneviève Malherbaud, la fille du maçon. Il deviendra entrepreneur à Paris, puis reviendra mourir au pays, dans une villa qui porte le prénom de sa femme.", qui: ["genevieve", "barthelemy"], fiche: "barthelemy", src: ["adCreuse"] },
    { an: "1884", titre: "De la Creuse à la rue Plumet", texte: "Il achète à Paris : le 9 rue Plumet, le 15 six ans plus tard, puis plus de 3 000 m² rue d'Alleray. Le quartier, l'ancien village de Vaugirard, n'est parisien que depuis 1860. En 1903, il bâtit le 28 rue Traversière. À sa mort, sa succession atteint 738 026 francs.", qui: ["christophe2", "jbm"], fiche: "christophe2", src: ["feuille", "paris15", "traversiere"] },
    { an: "1852", titre: "Les Vaugoude à Puteaux", texte: "Jacques, le fils du maître d'école, vient d'Hécourt, dans l'Eure, et Marguerite Fendt de Moselle. Leur fils Victor naît à Puteaux, un bourg de 4 346 habitants. En 1901, la ville en compte 24 341 : ateliers et usines se sont installés le long de la Seine.", qui: ["jacquesv1", "fendt", "victor", "launay"], fiche: "jacquesv1", src: ["feuille", "puteaux", "usines"] },
    { an: "1908", titre: "Un champion olympique", texte: "Rosalie, la sœur de Victor, a un fils : Maurice Schilles, mécanicien, né à Puteaux. Aux Jeux de Londres, il gagne l'or en tandem avec André Auffray : ils n'avaient jamais roulé ensemble. En sprint, il passe la ligne en tête de quelques centimètres… mais la course, trop lente, est annulée.", qui: ["schilles", "rosalie", "maurices"], fiche: "maurices", src: ["tandem", "sprint", "olympedia"] },
    { an: "1921", titre: "Les deux fils se nouent", texte: "Le 21 avril, à Paris, Jacques Vaugoude épouse Annette Malherbaud, petite-fille de Christophe. À partir d'ici, le fil est jaune et rouge. L'entreprise deviendra « J. Malherbaud et Gendre » ; elle ne ferme qu'en 1992.", qui: ["jacquesv2", "annette", "jacquesv3"], src: ["feuille", "societe"] },
    { an: "1929", titre: "Tonton Jean et les cousins Gaujal", texte: "Jean-Baptiste, le fils de Christophe, dirige l'entreprise et aime la belle vie : on raconte qu'il s'offre un château en Normandie. Sa sœur aînée, Geneviève, a fondé l'autre branche. Son petit-fils Maurice Gaujal se marie en 1929 et travaille chez Malherbaud-Vaugoude.", qui: ["jbm", "genevieve", "barthelemy", "maried", "maurice", "jumeau"], fiche: "jbm", src: ["feuille", "cousin", "jo"] }
  ],

  /* ----- La carte : re = ce qu'on cherche dans les lieux de naissance ; place = [décalage x, décalage y, alignement] du nom ----- */
  lieux: [
    { id: "creuse", nom: "Creuse", lat: 46.14, lon: 1.75, fil: "m", place: [11, 4, "start"], re: "Creuse|Faye|Jarousses|Montaigut|Brionne|Saint-Victor|Grand-Bourg|Larpent|Monteillard|Gartempe|Genouillac|Favalier|Prunieux|Pradeau", titre: "La Creuse, de 1618 à 1885", texte: "Le berceau des Malherbaud, des Fourgeau et des Lascour-Giraud : une poignée de hameaux à l'ouest de Guéret, La Faye, Larpent, les Jarousses. On y est laboureur, meunier, puis maçon." },
    { id: "eure", nom: "Eure", lat: 48.96, lon: 1.43, fil: "v", place: [-7, 19, "end"], re: "Eure|Breuilpont|Bueil|Hécourt|Pacy|Merey", titre: "La vallée de l'Eure", texte: "Breuilpont, Bueil, Hécourt, Pacy : les villages des Vaugoude, jardinier puis maître d'école, avant le départ pour Puteaux vers 1850." },
    { id: "moselle", nom: "Moselle", lat: 49.46, lon: 6.22, fil: "v", place: [0, -11, "middle"], re: "Moselle|Breistroff", titre: "Breistroff-la-Grande, en Moselle", texte: "Marguerite Fendt naît ici en 1824, tout près du Luxembourg. Elle épouse Jacques Vaugoude à Neuilly en 1848." },
    { id: "orne", nom: "Orne", lat: 48.64, lon: -0.63, fil: "v", place: [-10, 4, "end"], re: "Orne|Saint-Bômer", titre: "Saint-Bômer, dans l'Orne", texte: "Le village normand de Marceline Launay, la doyenne de l'arbre. Son acte de mariage, en 1889, le confirme." },
    { id: "paris", nom: "Paris · Puteaux", lat: 48.87, lon: 2.28, fil: "x", place: [10, 4, "start"], re: "Paris|Puteaux|Neuilly|Courbevoie", titre: "Paris et Puteaux", texte: "Tous les chemins y mènent entre 1850 et 1880 : les Vaugoude à Puteaux, les Malherbaud rue Plumet puis rue d'Alleray. Les deux familles s'y unissent en 1921." },
    { id: "londres", nom: "Londres 1908", lat: 51.51, lon: -0.22, fil: "or", place: [10, 4, "start"], gens: ["maurices"], titre: "Londres, juillet 1908", texte: "Au stade de White City, Maurice Schilles devient champion olympique de tandem." },
    { id: "nice", nom: "Nice", lat: 43.70, lon: 7.27, fil: "g", place: [-10, 4, "end"], gens: ["henrylouis", "maried"], titre: "Nice", texte: "Henry-Louis Gaujal, le mari de Marie Ducoin, y est avocat." }
  ],
  trajets: [["creuse", "paris", "m"], ["eure", "paris", "v"], ["moselle", "paris", "v"], ["orne", "paris", "v"], ["paris", "londres", "or"], ["paris", "nice", "g"]],

  /* ----- Pour la rubrique « En chiffres » ----- */
  metiers: "Laboureurs, meuniers, maçons, un maréchal-ferrant, un sabotier, un fendeur de bois, une servante, un jardinier, un maître d'école, des journaliers, deux entrepreneurs, un avocat et un mécanicien champion olympique.",

  /* ----- La rubrique « Les sources » ----- */
  groupes: [
    { titre: "Le point de départ", intro: "Tout part d'une grande feuille à carreaux, écrite à la main dans la famille. Elle couvre les générations de 1794 à aujourd'hui. Les lectures incertaines sont signalées « À vérifier » dans chaque fiche.", cles: ["feuille"] },
    { titre: "Les arbres en ligne", intro: "Les ancêtres d'avant 1794 viennent d'arbres publiés par d'autres généalogistes. Ils donnent des dates et des lieux précis, mais nous n'avons pas vérifié les actes un par un.", cles: ["cousin", "arbre2", "voise", "voise2", "danieled", "geneastar"] },
    { titre: "Archives et documents officiels", intro: "", cles: ["ad92b", "adEure2", "ad23", "leonore", "jo", "societe", "alleray", "village", "guizot"] },
    { titre: "Le champion olympique", intro: "", cles: ["olympedia", "tandem", "sprint"] },
    { titre: "Pour comprendre l'époque", intro: "Des travaux d'historiens et des dossiers d'archives, pour replacer chaque vie dans son temps.", cles: ["faure", "moulin", "macons23", "ecole", "instit", "hiver", "meteo", "puteaux", "usines", "auto", "paris15", "procession", "traversiere", "palmes", "noces", "filaeM", "filaeV"] },
    { titre: "Pour vérifier vous-même", intro: "Les registres paroissiaux et l'état civil sont en ligne, gratuitement, sur les sites des archives départementales.", cles: ["adCreuse", "adEure"] }
  ],
  limites: [
    "Presque tous les ancêtres d'avant 1794 viennent d'arbres en ligne et n'ont pas été vérifiés dans les registres. Les parents de Jean Baptiste Vaugoude, eux, sont prouvés par des actes.",
    "La Légion d'honneur de Jean-Baptiste Malherbaud et son château de La Hallotière viennent d'un arbre en ligne. La base Léonore n'a pas de dossier à son nom.",
    "Côté Ducoin, les actes remontent jusqu'à Pierre, né vers 1784 : à sa mort, les témoins ne savaient plus le nom de ses parents. Rien de plus ancien n'a été trouvé pour les Launay, dont les registres, dans l'Orne, ne sont plus en ligne jusqu'en mars 2027, ni pour les Fendt au-delà des parents de Marguerite.",
    "La presse ancienne de la Bibliothèque nationale (Gallica) n'a pas pu être consultée."
  ]
};

/* famille.js — la suite de l'arbre, EN CLAIR : le côté maternel, les familles alliées, les générations d'aujourd'hui.
   Même forme que ancetres.js : personnes { id: { nom, prenom, fil, r (rangée), x (centre), n, d, notes… } } et unions.

   LA RÈGLE (le dépôt est public) : pour une personne EN VIE (vivant: 1), on n'écrit ici que son nom, son prénom
   et sa place. Jamais de date, de lieu ni de note. Ses dates sont dans vivants.json, chiffré : un complément
   facultatif, qu'on lit avec le code famille (outils/arbre-chiffrer.py).

   annexe: 1 = une personne qui n'a pas de place sur la grande feuille : on la voit en affichant sa lignée seule.
   branches = les entrées du menu « Les lignées » : [personne, titre, sous-titre, mode (« anc », « desc » ou « tout »)]. */
window.FAMILLE = {
personnes: {
  "jeanmarc": {"nom":"Vaugoude","prenom":"Jean-Marc","fil":"v","r":6,"x":175,"deux":1,"vivant":1},
  "depoilly": {"nom":"Depoilly","prenom":"Michèle","fil":"v","r":6,"x":345,"vivant":1},
  "mchristine": {"nom":"Vaugoude","prenom":"Marie-Christine","fil":"v","deux":1,"n":["17/10/1953","Paris 15e"],"d":["9/09/2026","Chaumont-en-Vexin"],"x":685,"r":6},
  "philippeg": {"nom":"Guillemarre","prenom":"Philippe","fil":"l","r":6,"x":855,"vivant":1,"figure":["L'auteur de l'arbre Guillemarre","En août 2011, il dresse à la main l'arbre de sa famille : neuf générations, depuis un baptême de 1703."]},
  "francois": {"nom":"Vaugoude","prenom":"François","fil":"v","r":6,"x":5,"deux":1,"vivant":1},
  "florence": {"nom":"Mermet","prenom":"Florence","fil":"b","r":6,"x":-165,"vivant":1},
  "denise": {"nom":"Duhet","prenom":"Denise","fil":"g","r":6,"x":2523,"vivant":1},
  "henry": {"nom":"Gaujal","prenom":"Henry","fil":"g","r":6,"x":2693,"vivant":1},
  "antoinette": {"nom":"Potier","prenom":"Antoinette","fil":"g","r":6,"x":2863,"vivant":1},
  "monique": {"nom":"Gaujal","prenom":"Monique","fil":"g","r":6,"x":3181,"vivant":1},
  "cossard": {"nom":"Cossard","prenom":"Jacques","fil":"g","r":6,"x":3351,"vivant":1},
  "martin": {"nom":"Vaugoude","prenom":"Martin","fil":"v","r":7,"x":172,"deux":1,"vivant":1},
  "cecile": {"nom":"Vaugoude","prenom":"Cécile","fil":"v","r":7,"x":348,"deux":1,"vivant":1},
  "fabien": {"nom":"Guillemarre","prenom":"Fabien","fil":"v","r":7,"x":555,"deux":1,"vivant":1},
  "quilis": {"nom":"Quilis","prenom":"Marie-Dorothée","fil":"v","r":7,"x":725,"vivant":1},
  "felix": {"nom":"Guillemarre","prenom":"Félix","fil":"v","r":7,"x":905,"deux":1,"vivant":1},
  "sebastien": {"nom":"Vaugoude","prenom":"Sébastien","fil":"v","r":7,"x":-830,"deux":1,"vivant":1},
  "louise": {"nom":"Le Mière","prenom":"Louise","fil":"l","r":7,"x":-1000,"vivant":1},
  "julien": {"nom":"Vaugoude","prenom":"Julien","fil":"v","r":7,"x":-540,"deux":1,"vivant":1},
  "cathy": {"nom":"Pichol-Thievend","prenom":"Cathy","fil":"v","r":7,"x":-370,"vivant":1},
  "adrien": {"nom":"Vaugoude","prenom":"Adrien","fil":"v","r":7,"x":-170,"deux":1,"vivant":1},
  "pauline": {"nom":"Accelio","prenom":"Pauline","fil":"v","r":7,"x":0,"vivant":1},
  "martine": {"nom":"Gaujal","prenom":"Martine","fil":"g","r":7,"x":2336,"vivant":1},
  "dominique": {"nom":"Gaujal","prenom":"Dominique","fil":"g","r":7,"x":2512,"vivant":1},
  "christopheg": {"nom":"Gaujal","prenom":"Christophe","fil":"g","r":7,"x":2688,"vivant":1},
  "hugues": {"nom":"Gaujal","prenom":"Hugues","fil":"g","r":7,"x":2874,"vivant":1},
  "catherine": {"nom":"Cossard","prenom":"Catherine","fil":"g","r":7,"x":3090,"vivant":1},
  "patrick": {"nom":"Cossard","prenom":"Patrick","fil":"g","r":7,"x":3266,"vivant":1},
  "philippec": {"nom":"Cossard","prenom":"Philippe","fil":"g","r":7,"x":3442,"vivant":1},
  "theodore": {"nom":"Guillemarre","prenom":"Théodore","fil":"v","r":8,"x":552,"deux":1,"vivant":1},
  "apolline": {"nom":"Guillemarre","prenom":"Apolline","fil":"v","r":8,"x":728,"deux":1,"vivant":1},
  "nanon": {"nom":"Vaugoude","prenom":"Nanon","fil":"v","r":8,"x":-1091,"deux":1,"vivant":1},
  "gaby": {"nom":"Vaugoude","prenom":"Gaby","fil":"v","r":8,"x":-915,"deux":1,"vivant":1},
  "tom": {"nom":"Vaugoude","prenom":"Tom","fil":"v","r":8,"x":-739,"deux":1,"vivant":1},
  "titouan": {"nom":"Vaugoude","prenom":"Titouan","fil":"v","r":8,"x":-543,"deux":1,"vivant":1},
  "ava": {"nom":"Vaugoude","prenom":"Ava","fil":"v","r":8,"x":-367,"deux":1,"vivant":1},
  "malo": {"nom":"Vaugoude","prenom":"Malo","fil":"v","r":8,"x":-173,"deux":1,"vivant":1},
  "elouan": {"nom":"Vaugoude","prenom":"Elouan","fil":"v","r":8,"x":3,"deux":1,"vivant":1},
  "louisf": {"nom":"Mermet","prenom":"Louis","fil":"b","r":6,"x":-335,"vivant":1},
  "philippem": {"nom":"Mermet","prenom":"Philippe","fil":"b","r":5,"x":-845,"src":["papiers","captures"],"n":["10/02/1917","Romans (Drôme)"],"d":["31/07/2017","Dieppe"],"complet":"Philippe Alcide Amynthe","figure":["Le centenaire","Né pendant la Grande Guerre, il meurt à 100 ans passés. Dans les années 1950, il vit à Lomé, au Togo, où naissent deux de ses enfants."],"notes":["Il naît dix mois après la mort de son oncle Philippe Ceccaldi, tué à Douaumont : il porte son prénom.","Officier de la Légion d'honneur, d'après l'avis de décès publié par la famille.","Ses obsèques ont lieu le 3 août 2017 en l'église Saint-Jacques de Dieppe."],"trouve":[["Quand ses enfants naissent à Lomé, le Togo est un territoire sous tutelle, administré par la France. Il devient indépendant le 27 avril 1960.","togo"]],"photos":[["philippe-mermet-1936.jpg","Philippe Mermet vers 1936 : détail d'une photo de famille légendée."],["mermet-romans.jpg","À Romans, dans les années 1930. La légende de l'album nomme Philippe M., Eugène C., Georges M., Lyvie M., Théodore M. et Lyvia C."]]},
  "jane": {"nom":"Domissy","prenom":"Jane","fil":"b","r":5,"x":-675,"src":["papiers","captures"],"n":["18/07/1922","Dieppe"],"d":["30/12/2010","Cannes"],"complet":"Jane Maxe Cécile","notes":["Fille d'Edgard, armateur à Dieppe, qui donnera à l'un de ses bateaux le prénom de sa petite-fille : Florence.","D'après deux arbres en ligne, un premier mariage, en janvier 1946, précède celui de 1949."],"trouve":[["Son acte de décès, dressé à la mairie de Cannes, la dit née à Dieppe le 18 juillet 1922, fille d'Edgard Adrien Charles Domissy et de Rose Marie Yvonne Sanson.","actes"]]},
  "felixm": {"nom":"Mermet","prenom":"Félix","fil":"b","r":4,"x":-1500,"src":["papiers","papiersC","renaissance","dromeR"],"n":["28/06/1887","Romans (Drôme)"],"d":["5/12/1934","Romans (Drôme)"],"complet":"Félix Édouard Louis","notes":["Il meurt à 47 ans. Son fils Philippe en a 17.","D'une « famille d'industriels de Romans », écrit le journal qui annonce son mariage.","Fin 1915, il est de retour à Romans : son beau-frère Philippe, au front, s'en réjouit dans sa lettre du 1er janvier 1916."],"photos":[["felix-mermet.jpg","Portrait légendé « Félix Mermet » dans l'album de famille."]],"trouve":[["À vingt ans, il est employé de commerce à Paris, 7 rue Lebon, dans le 17e : 1 m 65, cheveux et yeux châtains. Il fait son service au 30e bataillon de chasseurs à pied (1908-1910) et y devient caporal infirmier.","dromeR"],["Rappelé le 3 août 1914, il part aussitôt aux armées. Le 18 novembre 1915, l'armée le détache à Romans, dans la maison « Mermet et Goguet » : l'entreprise de la famille travaille pour la guerre. Il y reste jusqu'en octobre 1917.","dromeR"],["En juillet 1918 il repart au front avec le 10e régiment d'infanterie. Démobilisé le 15 mars 1919, il se retire à Paris, où il habitait 14 rue Jouffroy depuis 1913 ; il revient à Romans en novembre 1921. Sa fiche le dit alors agent d'assurances.","dromeR"]],"actes":[["Fiche matricule de Félix Édouard Louis Mermet, classe 1907","Archives de la Drôme, registres matricules, bureau de Romans, 1 R 272, vue 180, matricule n° 614"]]},
  "livie": {"nom":"Ceccaldi","prenom":"Livie","fil":"b","r":4,"x":-1330,"src":["papiers","echo","livieG","papiersC","renaissance"],"n":["18/03/1885","San Pedro de Macorís (République dominicaine)"],"d":["28/06/1966","Romans (Drôme)"],"complet":"Livie Rose","figure":["Née sous les tropiques","Fille de Corses partis aux Antilles, elle naît en 1885 à San Pedro de Macorís, en République dominicaine, grandit en Corse, se marie à Paris et finit sa vie à Romans, dans la Drôme."],"notes":["Les registres de sa ville natale ont brûlé. Le 29 janvier 1907, à Stazzona, en Corse, sept témoins attestent devant le juge de paix qu'elle est née à « Saint-Pierre-de-Macoris » le 18 mars 1885 : cet acte de notoriété lui tient lieu d'acte de naissance.","Orpheline, elle est élevée en Corse par son oncle, l'abbé Eugène Ceccaldi, avec ses frères Eugène et Philippe.","En janvier 1916, elle a déjà un enfant : son frère Philippe, au front, fait embrasser « le petit neveu ».","Sa famille est corse : en 1916, « L'Écho de la Corse » range son frère Philippe parmi « les fils de la Corse » morts au front.","Elle perd son mari en 1934 et vit encore 31 ans à Romans."],"trouve":[["Deux arbres en ligne la connaissent, avec les mêmes parents. L'un date son mariage du 9 juillet 1913, l'autre du 10 ; l'un écrit « Saint-Domingue », l'autre « Haïti ».","livieG"],["« La jeune mariée est originaire de Piana, où sa famille jouit d'une notoriété méritée », écrit « La Renaissance de la Corse » en juillet 1913. Après le banquet, « les jeunes époux sont partis pour le Midi ».","renaissance"]],"photos":[["mermet-romans.jpg","À Romans, dans les années 1930. La légende de l'album nomme Philippe M., Eugène C., Georges M., Lyvie M., Théodore M. et Lyvia C."]]},
  "edgard": {"nom":"Domissy","prenom":"Edgard","fil":"b","r":4,"x":-420,"src":["papiers","captures","seinemaritime"],"n":["12/02/1892","Nesle (Somme)"],"d":["25/12/1971","Dieppe"],"complet":"Edgard Adrien Charles","figure":["L'armateur de Dieppe","Employé des contributions indirectes, il devient restaurateur, puis armateur de bateaux de pêche. L'un de ses bateaux s'appelle « La Florence », du prénom de sa petite-fille."],"notes":["Pendant la Grande Guerre, il sert au 161e régiment d'infanterie, puis comme infirmier militaire. Il habitait alors Saint-Quentin.","Il meurt le jour de Noël 1971, tombé dans un bassin du port de Dieppe. Yvonne, sa femme, était morte le 1er janvier de la même année.","Il repose au cimetière de Janval, à Dieppe, dans le caveau de la famille Sanson.","Le tableau de famille écrivait « 25/012/1971 » : deux arbres en ligne confirment le 25 décembre."],"trouve":[["À son mariage, le 14 mai 1919, il est employé aux Contributions indirectes et habite 59 Grande Rue, à Dieppe, à deux portes de sa fiancée. Il n'est pas encore rendu à la vie civile : l'acte le dit « actuellement mobilisé au bureau militaire central de Paris ». Sa mère, veuve, est venue de Beauvais.","seinemaritime"]],"actes":[["Mariage d'Edgard Domissy et Yvonne Sanson, Dieppe, 14 mai 1919","Archives de la Seine-Maritime, état civil de Dieppe, mariages de 1919, 4 E 18874, vue 60, acte n° 105"]]},
  "yvonne": {"nom":"Sanson","prenom":"Yvonne","fil":"b","r":4,"x":-250,"src":["papiers","captures","tableauO","seinemaritime"],"n":["4/05/1886","Dieppe"],"d":["1/01/1971","Dieppe"],"complet":"Rose Marie Yvonne","notes":["Sixième de huit enfants. Deux sœurs meurent petites, un frère en 1902, vers vingt ans ; restent Henri, Lucien, Julien et Max.","Son père tient une épicerie à Dieppe."],"trouve":[["Née le 4 mai 1886 à une heure et demie du matin, chez ses parents, 57 Grande Rue, à Dieppe. Son père, commerçant, a trente-cinq ans ; sa mère trente-trois.","seinemaritime"],["Quand elle se marie, le 14 mai 1919, elle est caissière et vit toujours au 57 Grande Rue. Ses deux parents sont morts. Deux de ses frères sont témoins : Julien, cheminot à Fécamp, et Max, tailleur, « décoré de la Croix de guerre et de la Médaille militaire ».","seinemaritime"]],"actes":[["Naissance de Rose Marie Yvonne Sanson, Dieppe, 4 mai 1886","Archives de la Seine-Maritime, état civil de Dieppe, naissances de 1886, 4 E 10612, vue 163, acte n° 286"],["Mariage d'Edgard Domissy et Yvonne Sanson, Dieppe, 14 mai 1919","Archives de la Seine-Maritime, état civil de Dieppe, mariages de 1919, 4 E 18874, vue 60, acte n° 105"]]},
  "pfelix": {"nom":"Mermet","prenom":"Pierre Félix","fil":"b","r":3,"x":-2040,"src":["papiers","dromeR"],"n":["16/04/1854","Romans (Drôme)"],"d":["1/07/1898","Romans (Drôme)"],"notes":["Le premier Mermet né à Romans. Il meurt à 44 ans.","Mécanicien, comme le seront deux de ses fils."],"trouve":[["À vingt ans il est mécanicien à Romans, chez ses parents : 1 m 67, cheveux châtain clair, yeux bleus, visage large. Il sait lire, écrire et compter.","dromeR"],["Artilleur : il part le 3 novembre 1875 pour la 2e batterie à pied du 19e régiment d'artillerie et rentre six mois plus tard, le 2 mai 1876, avec le grade de brigadier. L'armée le rappelle pour des périodes d'exercices en 1882, 1883 et 1887. Le registre s'arrête sur ces mots : « Décédé le 1er juillet 1898 à Romans. »","dromeR"]],"actes":[["Registre matricule : Pierre Félix Mermet, classe 1874","Archives de la Drôme, registres matricules, bureau de Romans, 1 R 38, vue 131, n° 644"]]},
  "hortense": {"nom":"Picat","prenom":"Hortense","fil":"b","r":3,"x":-1870,"src":["papiers","papiersC"],"n":["13/11/1853","Vinay (Isère)"],"d":["15/04/1930","Romans (Drôme)"],"complet":"Hortense Thérèse","notes":["Veuve à 44 ans, elle vit encore 32 ans à Romans.","Le faire-part de 1914 la nomme « Madame Veuve Mermet aîné » et cite ses enfants : Madame A. Goguet, Théodore, Félix et Charles.","Sa mère vit encore en 1914 : c'est « Madame Veuve Théodore Picat »."]},
  "jthomas": {"nom":"Ceccaldi","prenom":"Jean Thomas","fil":"b","r":3,"x":-1700,"src":["papiers","ajaccio","papiersC"],"n":["15/05/1839","Piana (Corse)"],"figure":["Un Corse aux Amériques","Propriétaire à Piana, en Corse, il part pour les Antilles : Livie et Philippe naissent en République dominicaine. Sa femme et lui meurent en Colombie, laissant trois orphelins."],"notes":["Il se marie en novembre 1874, à 35 ans.","Cultivateur dans sa jeunesse, d'après le registre militaire.","En 1874, il est propriétaire à Piana. Son oncle et homonyme, l'abbé Jean-Thomas Ceccaldi, meurt le 20 juillet et lui laisse tous ses biens.","Quatre mois plus tard, le 25 novembre 1874, il signe son contrat de mariage devant le notaire d'Evisa, sous le régime dotal.","Les actes de 1906 et 1907 le disent mort « à la Colombie », comme sa femme, et domicilié de son vivant à Piana."],"trouve":[["Un registre militaire d'Ajaccio cite un Jean Thomas Ceccaldi né le 15 mai 1839 à Piana, cultivateur, fils de Jean Baptiste Ceccaldi et de Livie Pietri : les mêmes parents que sur le tableau de famille.","ajaccio"],["Le testament de son oncle, écrit le 23 mars 1871 : « Je laisse et lègue comme mon héritier universel tout ce qui m'appartiendra au moment de ma mort […] à mon neveu Jean-Thomas Ceccaldi, fils de feu mon frère Jean-Baptiste et Marie-Levie née Pietri. »","papiersC"]],"doute":"sa naissance à Piana : les parents correspondent, mais l'acte reste à lire","d":["avant 1906","Colombie"]},
  "jmassimi": {"nom":"Massimi","prenom":"Jeanne Marie","fil":"b","r":3,"x":-1530,"src":["papiers","papiersC"],"d":["avant 1906","Colombie"],"notes":["Sans profession, elle vit à Ota, en Corse, chez ses parents, quand elle signe son contrat de mariage, le 25 novembre 1874. Elle est alors majeure.","Sa dot : des parcelles d'oliviers, d'amandiers et de vigne sur le territoire d'Ota, estimées 6 000 francs.","Elle meurt en Colombie, comme son mari, avant 1906."]},
  "lnsanson": {"nom":"Sanson","prenom":"Louis","fil":"b","r":3,"x":-420,"src":["papiers","captures","seinemaritimeR","seinemaritime"],"n":["17/04/1851","Dieppe"],"d":["31/05/1916","Dieppe"],"complet":"Louis Nicolas","notes":["Épicier à Dieppe, marchand d'eau minérale et gazeuse.","Il a huit enfants, nés entre 1877 et 1896."],"trouve":[["Né à Dieppe le 17 avril 1851. Le 12 janvier 1875, à Bolbec, il épouse Henriette Joutel, fille d'un épicier de la ville. Il est lui-même marchand épicier, Grande Rue à Dieppe. Il a vingt-trois ans et plus de parents : son père est mort en 1871, sa mère en 1873. C'est son grand-père maternel, Jean Louis Fouré, soixante-dix-neuf ans, qui l'assiste.","seinemaritime"],["La famille vit au 57 Grande Rue, à Dieppe : Yvonne y naît en 1886, Max y habite encore en 1919.","seinemaritime"],["Il naît le 17 avril 1851 à trois heures du matin, dans la Grande Rue de Dieppe, où son père est déjà marchand épicier. Les deux témoins sont épiciers eux aussi.","seinemaritime"],["Veuf depuis 1906, devenu rentier, il meurt chez lui, 57 Grande Rue, le 31 mai 1916 à onze heures et quart du soir. Deux voisines de la rue viennent déclarer le décès. Trois de ses fils sont alors à la guerre.","seinemaritime"],["En juin 1878, à vingt-sept ans, marchand épicier Grande Rue, il déclare le décès de son grand-père maternel, l'ancien boucher Jean Louis Fouré, qui habitait la même rue.","seinemaritime"]],"doute":"son acte de décès le dit né le 17 février 1851 : c'est une erreur, l'acte de naissance et l'acte de mariage disent le 17 avril","actes":[["Naissance de Louis Nicolas Sanson, Dieppe, 17 avril 1851","Archives de la Seine-Maritime, état civil de Dieppe, naissances de 1851, 4 E 4959, vue 102, acte n° 176"],["Mariage de Louis Nicolas Sanson et Henriette Joutel, Bolbec, 12 janvier 1875","Archives de la Seine-Maritime, état civil de Bolbec, mariages de 1875, 4 E 8086, vue 4, acte n° 3"],["Naissance de Rose Marie Yvonne Sanson, Dieppe, 4 mai 1886","Archives de la Seine-Maritime, état civil de Dieppe, naissances de 1886, 4 E 10612, vue 163, acte n° 286"],["Décès de Louis Nicolas Sanson, Dieppe, 31 mai 1916","Archives de la Seine-Maritime, état civil de Dieppe, décès de 1916, 4 E 18866, vue 187, acte n° 307"]]},
  "hjoutel": {"nom":"Joutel","prenom":"Henriette","fil":"b","r":3,"x":-250,"src":["papiers","captures","seinemaritime"],"n":["24/08/1853","Bolbec (Seine-Maritime)"],"d":["4/04/1906","Dieppe"],"complet":"Henriette Marie Aglaé","trouve":[["Née à Bolbec le 24 août 1853. Elle a vingt et un ans quand elle se marie, le 12 janvier 1875 ; elle vit alors chez ses parents, épiciers à Bolbec.","seinemaritime"],["Elle meurt à Dieppe le 4 avril 1906, à neuf heures du soir, à cinquante-deux ans, rue Asseline, « où elle se trouvait momentanément ». La famille habite alors Grande Rue. Son mari et un cousin, Alphonse François Massif, déclarent le décès. Son plus jeune fils, Max, n'a pas dix ans.","seinemaritime"],["Née le 24 août 1853 à deux heures du matin, rue Grande, à Bolbec, où son père est marchand épicier. Ses trois prénoms : Henriette Marie Aglaé.","seinemaritime"]],"actes":[["Naissance d'Henriette Marie Aglaé Joutel, Bolbec, 24 août 1853","Archives de la Seine-Maritime, état civil de Bolbec, registre de 1853, 4 E 8064, vue 51, naissance n° 193"],["Mariage de Louis Nicolas Sanson et Henriette Joutel, Bolbec, 12 janvier 1875","Archives de la Seine-Maritime, état civil de Bolbec, mariages de 1875, 4 E 8086, vue 4, acte n° 3"],["Naissance de Rose Marie Yvonne Sanson, Dieppe, 4 mai 1886","Archives de la Seine-Maritime, état civil de Dieppe, naissances de 1886, 4 E 10612, vue 163, acte n° 286"],["Décès d'Henriette Joutel, Dieppe, 4 avril 1906","Archives de la Seine-Maritime, état civil de Dieppe, décès de 1906, 4 E 13326, vue 108, acte n° 211"]]},
  "jpierre": {"nom":"Mermet","prenom":"Jean Pierre","fil":"b","r":2,"x":-2630,"src":["papiers"],"n":["3/01/1832","Biol (Isère)"],"d":["22/09/1894","Romans (Drôme)"],"figure":["Celui qui quitte le village","Il se marie à Biol en juin 1853. Dix mois plus tard, son fils naît à Romans : le couple a quitté le village pour la ville."]},
  "beranger": {"nom":"Béranger","prenom":"Félicie","fil":"b","r":2,"x":-2460,"src":["papiers"],"n":["19/09/1834"],"d":["1881"],"complet":"Félicie Joséphine","doute":"l'année de son décès"},
  "jbceccaldi": {"nom":"Ceccaldi","prenom":"Jean Baptiste","fil":"b","r":2,"x":-2290,"src":["papiers","papiersC"],"d":["avant 1871"],"notes":["Propriétaire à Piana, en Corse.","Il meurt avant mars 1871 : le testament de son frère l'appelle « feu mon frère Jean-Baptiste ».","Ce frère, l'abbé Jean-Thomas Ceccaldi, curé en retraite à Piana, meurt le 20 juillet 1874 et laisse tous ses biens à son neveu Jean Thomas.","Le même testament lui connaît un autre fils, Barthélemy, encore mineur en 1871."]},
  "pietri": {"nom":"Pietri","prenom":"Livie","fil":"b","r":2,"x":-2120,"src":["papiers","papiersC"],"notes":["Sa petite-fille Livie Ceccaldi porte son prénom.","Ménagère à Piana. Le testament de 1871 l'appelle « Marie-Levie née Pietri » ; elle est morte avant août 1874."],"complet":"Marie Livie","d":["avant 1874"]},
  "amassimi": {"nom":"Massimi","prenom":"Philippe Antoine","fil":"b","r":2,"x":-1950,"src":["papiers","papiersC"],"notes":["Propriétaire à Ota, en Corse.","Le tableau de famille l'appelait Antoine ; le contrat de mariage de sa fille écrit Philippe Antoine.","Son petit-fils Philippe Antoine Ceccaldi porte ses deux prénoms."]},
  "benedetti": {"nom":"de Benedetti","prenom":"Pauline","fil":"b","r":2,"x":-1780,"src":["papiers","papiersC"],"complet":"Pauline Antoinette","notes":["Ménagère à Ota. Au contrat de mariage de sa fille, en 1874, elle déclare ne pas savoir signer."]},
  "lesanson": {"nom":"Sanson","prenom":"Louis","fil":"b","r":2,"x":-760,"src":["papiers","seinemaritime"],"n":["4/02/1826","Varengeville-sur-Mer (Seine-Maritime)"],"d":["15/06/1871","Dieppe"],"complet":"Louis Eustache","trouve":[["Mort à Dieppe le 15 juin 1871, d'après l'acte de mariage de son fils.","seinemaritime"],["En avril 1851, il est marchand épicier Grande Rue, à Dieppe, et vient déclarer lui-même la naissance de son fils. Il a épousé Émélie Fouré à Dieppe le 10 juin 1850. Il signe « L. Sanson ».","seinemaritime"],["Né à Varengeville, près de Dieppe, le 4 février 1826, fils d'un cultivateur. Orphelin à quinze ans, il est à vingt-quatre ans marchand épicier dans la Grande Rue de Dieppe et épouse la fille d'un boucher de la rue de la Boucherie. Son frère aîné Antoine Victor, boucher dans la même rue, est son témoin, avec un oncle maternel, Nicolas Voisin, d'Arques.","seinemaritime"],["Son acte de naissance : né à Varengeville le 4 février 1826 à six heures du matin. Son père, cultivateur, a quarante-six ans. Un boucher de Dieppe est témoin : la famille a déjà un pied en ville.","seinemaritime"],["En juin 1869, « marchand épicier » Grande Rue à Dieppe, quarante-trois ans, il déclare le décès de sa belle-mère, Rose Émélie Gréboval.","seinemaritime"]],"notes":["Marchand épicier dans la Grande Rue de Dieppe."],"actes":[["Naissance de Louis Eustache Sanson, Varengeville, 4 février 1826","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1826, feuillet 8 verso (acte du 5 février)"],["Mariage de Louis Eustache Sanson et Émélie Fouré, Dieppe, 10 juin 1850","Archives de la Seine-Maritime, état civil de Dieppe, mariages de 1850, vue 78, acte n° 67"],["Naissance de Louis Nicolas Sanson, Dieppe, 17 avril 1851","Archives de la Seine-Maritime, état civil de Dieppe, naissances de 1851, 4 E 4959, vue 102, acte n° 176"],["Mariage de Louis Nicolas Sanson et Henriette Joutel, Bolbec, 12 janvier 1875","Archives de la Seine-Maritime, état civil de Bolbec, mariages de 1875, 4 E 8086, vue 4, acte n° 3"]]},
  "foure": {"nom":"Fouré","prenom":"Émilie","fil":"b","r":2,"x":-590,"src":["papiers","seinemaritime"],"n":["2/04/1830","Dieppe"],"d":["19/12/1873","Dieppe"],"complet":"Émilie Désirée","trouve":[["Morte à Dieppe le 19 décembre 1873, deux ans et demi après son mari. L'acte de mariage de son fils écrit son prénom « Émélie ».","seinemaritime"],["Mariée à Dieppe le 10 juin 1850 ; son fils Louis Nicolas naît dix mois plus tard.","seinemaritime"],["Née à Dieppe le 2 avril 1830. À vingt ans, elle vit chez ses parents, rue de la Boucherie, quand elle se marie, un lundi soir à sept heures.","seinemaritime"]],"actes":[["Mariage de Louis Eustache Sanson et Émélie Fouré, Dieppe, 10 juin 1850","Archives de la Seine-Maritime, état civil de Dieppe, mariages de 1850, vue 78, acte n° 67"],["Naissance de Louis Nicolas Sanson, Dieppe, 17 avril 1851","Archives de la Seine-Maritime, état civil de Dieppe, naissances de 1851, 4 E 4959, vue 102, acte n° 176"],["Mariage de Louis Nicolas Sanson et Henriette Joutel, Bolbec, 12 janvier 1875","Archives de la Seine-Maritime, état civil de Bolbec, mariages de 1875, 4 E 8086, vue 4, acte n° 3"]]},
  "hajoutel": {"nom":"Joutel","prenom":"Henri","fil":"b","r":2,"x":-420,"src":["papiers","captures","seinemaritime"],"n":["10/08/1828","Bernières (Seine-Maritime)"],"d":["avant 1906","Bolbec (Seine-Maritime)"],"complet":"Henri Arcade","notes":["Le tableau de famille le faisait mourir en 1906, comme sa femme et sa fille. Les arbres en ligne disent autre chose : lui meurt avant 1906, sa femme après.","Épicier à Bolbec."],"trouve":[["Épicier à Bolbec. Il a quarante-six ans au mariage de sa fille Henriette, en janvier 1875. L'acte écrit son prénom « Henry ».","seinemaritime"],["En avril 1906, à la mort de sa fille, il est déjà mort, à Bolbec.","seinemaritime"],["Né à Bernières, près de Bolbec, le 10 août 1828, fils d'un boucher. À son mariage, le 8 juillet 1851, il est déjà épicier à Bolbec ; l'acte écrit son deuxième prénom « Ercade ». Ses deux parents sont présents.","seinemaritime"],["En août 1853, il tient son épicerie rue Grande, à Bolbec : c'est là que naît sa fille Henriette.","seinemaritime"],["Son acte de naissance : né à Bernières le 10 août 1828 à cinq heures du soir. Son père, boucher, a vingt-cinq ans ; ses parents sont mariés depuis dix mois. L'acte écrit ses prénoms Henry Arcade.","seinemaritime"]],"actes":[["Naissance d'Henri Arcade Joutel, Bernières, 10 août 1828","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7979, registre de 1823-1829, acte du 11 août 1828"],["Mariage d'Henri Arcade Joutel et Aglaé Coelina Massif, Bolbec, 8 juillet 1851","Archives de la Seine-Maritime, état civil de Bolbec, registre de 1851, 4 E 8062, vue 202, mariage n° 26"],["Naissance d'Henriette Marie Aglaé Joutel, Bolbec, 24 août 1853","Archives de la Seine-Maritime, état civil de Bolbec, registre de 1853, 4 E 8064, vue 51, naissance n° 193"],["Mariage de Louis Nicolas Sanson et Henriette Joutel, Bolbec, 12 janvier 1875","Archives de la Seine-Maritime, état civil de Bolbec, mariages de 1875, 4 E 8086, vue 4, acte n° 3"],["Décès d'Henriette Joutel, Dieppe, 4 avril 1906","Archives de la Seine-Maritime, état civil de Dieppe, décès de 1906, 4 E 13326, vue 108, acte n° 211"]]},
  "massif": {"nom":"Massif","prenom":"Aglaé","fil":"b","r":2,"x":-250,"src":["papiers","captures","seinemaritime"],"n":["28/12/1832","Bolbec (Seine-Maritime)"],"d":["après 1906"],"complet":"Aglaé Coelina","trouve":[["Elle a quarante-deux ans au mariage de sa fille, en janvier 1875, à Bolbec. L'acte écrit son prénom « Célina ».","seinemaritime"],["En avril 1906, veuve et rentière, elle vit toujours à Bolbec : elle survit à sa fille.","seinemaritime"],["Née à Bolbec le 28 décembre 1832. Elle se marie à dix-huit ans, le 8 juillet 1851 ; son père est mort deux ans plus tôt, elle vit chez sa mère, qui consent au mariage. Un grand-oncle, Victor Osmont, propriétaire à Saint-Romain-de-Colbosc, et un cousin, Amand Tocqueville, cultivateur à Bolbec, sont ses témoins.","seinemaritime"],["Son acte de naissance : née à Bolbec le 28 décembre 1832 à onze heures du matin, chez son père, épicier quartier des Maréchaux. Ses parents se sont mariés en février de la même année. Elle reçoit les prénoms Aglaé Cœlina.","seinemaritime"]],"actes":[["Naissance d'Aglaé Cœlina Massif, Bolbec, 28 décembre 1832","Archives de la Seine-Maritime, état civil de Bolbec, 4 E 8044, registre de 1832, acte n° 632"],["Mariage d'Henri Arcade Joutel et Aglaé Coelina Massif, Bolbec, 8 juillet 1851","Archives de la Seine-Maritime, état civil de Bolbec, registre de 1851, 4 E 8062, vue 202, mariage n° 26"],["Naissance d'Henriette Marie Aglaé Joutel, Bolbec, 24 août 1853","Archives de la Seine-Maritime, état civil de Bolbec, registre de 1853, 4 E 8064, vue 51, naissance n° 193"],["Mariage de Louis Nicolas Sanson et Henriette Joutel, Bolbec, 12 janvier 1875","Archives de la Seine-Maritime, état civil de Bolbec, mariages de 1875, 4 E 8086, vue 4, acte n° 3"],["Décès d'Henriette Joutel, Dieppe, 4 avril 1906","Archives de la Seine-Maritime, état civil de Dieppe, décès de 1906, 4 E 13326, vue 108, acte n° 211"]]},
  "pierre2": {"nom":"Mermet","prenom":"Pierre","fil":"b","r":1,"x":-2630,"src":["papiers"],"n":["2/11/1792"],"d":["19/10/1847","Biol (Isère)"],"notes":["Sa femme et lui naissent à un mois d'écart, à l'automne 1792."]},
  "gandit": {"nom":"Gandit","prenom":"Marguerite","fil":"b","r":1,"x":-2460,"src":["papiers"],"n":["1/10/1792"],"d":["5/03/1843","Biol (Isère)"],"complet":"Marguerite Dorothée"},
  "pierre1": {"nom":"Mermet","prenom":"Pierre","fil":"b","r":0,"x":-2630,"src":["papiers"],"n":["vers 1760"],"d":["1832"],"figure":["Le plus ancien Mermet","Né vers 1760, sous Louis XV. Il se marie en février 1789, cinq mois avant la prise de la Bastille."],"notes":["Il meurt en juin 1832."],"trouve":[["Les familles de Biol ont été reconstituées par le Club de généalogie du Nord-Isère, d'après l'état civil de 1793 à 1906. On y trouve les Gandit et les Dechenaux : de quoi vérifier cette branche.","biol"]]},
  "dechenaux": {"nom":"Dechenaux","prenom":"Anne","fil":"b","r":0,"x":-2460,"src":["papiers"],"n":["1766"],"d":["1826"],"complet":"Anne Marguerite","notes":["Née en mars 1766, morte en février 1826."]},
  "philippecec": {"nom":"Ceccaldi","prenom":"Philippe","fil":"b","r":4,"x":-1160,"src":["papiers","echo","lettre1916","papiersC","mdh"],"n":["21/06/1889","Saint-Domingue (République dominicaine)"],"d":["12/04/1916","près de Douaumont (Meuse)"],"figure":["Tombé à Verdun","Adjudant, deux fois blessé depuis 1914, il est tué d'une balle au front le 12 avril 1916, près de Douaumont. Il a 26 ans."],"doute":"le jour de sa mort : le 12 avril d'après l'avis du régiment, le 13 d'après la lettre de son frère","notes":["Adjudant à la 1re compagnie du 5e régiment d'infanterie, dont le dépôt est à Falaise. Recruté dans la Seine (1er bureau), matricule 2611 : de quoi retrouver son registre matricule aux Archives de Paris.","Blessé au bras à la bataille de la Marne, puis à la poitrine à Neuville-Saint-Vaast, le 25 septembre 1915, il retourne chaque fois au front. Après sa seconde blessure, il est soigné à l'hôpital auxiliaire n° 10, à Nantes.","En 1906, il vit à Campana, en Corse, chez son oncle l'abbé. Les registres de Saint-Domingue ayant brûlé, un acte de notoriété lui tient lieu d'acte de naissance.","Il était fiancé. Proposé deux fois pour la médaille militaire, il avait été ajourné deux fois, écrit son frère.","Par un billet signé à Paris, il laisse à sa sœur Livie sa part de la propriété du Diamante, à Piana et Ota.","Le journal n'écrit que « V… » et « D… » : on reconnaît Verdun et Douaumont. Il repose, dit l'article, « dans les Carrières ».","Dix mois après sa mort, sa sœur Livie a un fils : elle l'appelle Philippe."],"trouve":[["« L'Écho de la Corse » du 28 mai 1916 publie sa photo en uniforme et le récit de sa mort, dans sa 35e liste des « morts au champ d'honneur ».","echo"],["Le 1er janvier 1916, il écrit du front à Félix et Livie : « Enfin, j'ai pu avoir une lettre de Livie après deux mois et demi d'absence. » Il signe « Ceccaldi P., adjudant au 5e de ligne ».","lettre1916"],["Son frère Eugène écrit à Livie le 15 avril 1916 : « Il a été tué avant-hier, 13 avril, dans l'après-midi, au bas de Douaumont, au moment où il visait un ennemi. Frappé au front par une balle, il est mort subitement, sans douleur. »","papiersC"],["L'avis de décès du 5e régiment d'infanterie, daté de Falaise le 3 mai 1916, le dit « tombé au Champ d'Honneur le 12 avril 1916 à Douaumont (Meuse) ». Dans le coin, à l'encre rouge : « Mort pour la France ».","papiersC"],["Sa fiche militaire le dit adjudant au 5e régiment d'infanterie, classe 1909, « tué à l'ennemi » à Douaumont-Vaux (Meuse) le 12 avril 1916. Son décès est transcrit à Paris 17e le 25 juillet 1916.","mdh"]],"complet":"Philippe Antoine","actes":[["Fiche « Mort pour la France » de Philippe Antoine Ceccaldi, 12 avril 1916","Mémoire des hommes (ministère des Armées), base des Morts pour la France de 1914-1918","https://www.memoiredeshommes.defense.gouv.fr/_recherche-images/show/2538280/image/1476957/0/full/full/0/default.jpg"]]},
  "eugenecec": {"nom":"Ceccaldi","prenom":"Eugène","fil":"b","r":4,"x":-990,"src":["echo","papiers","papiersC","renaissance","tableauO"],"figure":["Le frère qui voulut le remplacer","Payeur aux armées et journaliste, il demande au général de prendre la place de son frère, tué à la tête de sa section."],"notes":["Frère aîné de Philippe. Il écrit dans « L'Écho de la Corse ».","Il était à Verdun le jour où son frère est tombé : il l'avait embrassé la veille, au moment où Philippe rejoignait sa tranchée.","Le général accepte le jour même. Mais le ministre de la Guerre l'envoie d'abord suivre un cours, pour devenir sous-lieutenant.","En 1906, il est agent des Postes et vit à Campana, en Corse, chez son oncle l'abbé.","En 1912, il est rédacteur à la direction des Postes d'Évreux, et déjà marié ; en 1913, le journal le dit officier d'Académie.","En 1917, il est toujours payeur aux armées.","Le tableau de famille lui donne une fille, dont les descendants portent le nom Reymond."],"photos":[["eugene-ceccaldi-1936.jpg","Eugène Ceccaldi vers 1936 : détail d'une photo de famille légendée."],["mermet-romans.jpg","À Romans, dans les années 1930. La légende de l'album nomme Philippe M., Eugène C., Georges M., Lyvie M., Théodore M. et Lyvia C."]],"trouve":[["Dans sa lettre au général, qu'il recopie pour Livie le 15 avril 1916, il écrit que le dernier mot de son frère a été « Venge-moi ! » et demande à le remplacer.","papiersC"]]},
  "louisd": {"nom":"Domissy","prenom":"Louis","fil":"b","r":5,"x":-505,"src":["captures","tableauO"],"n":["2/01/1920","Dieppe"],"d":["17/04/2004","Cannes"],"complet":"Louis Charles Julien","notes":["Le frère de Jane. Administrateur aux colonies.","Il se marie en 1950 à Grand-Lahou, en Côte d'Ivoire, avec sa cousine Edith Sanson.","Il repose à Dieppe, dans le caveau de la famille Sanson."]},
  "julesd": {"nom":"Domissy","prenom":"Jules","fil":"b","r":3,"x":-760,"src":["papiers","captures","seinemaritime"],"complet":"Jules Léopold","n":["1861"],"d":["1919"],"notes":["Il meurt avant le mariage de son fils, le 14 mai 1919.","Le tableau de famille ne donnait pas son prénom : l'acte de mariage de son fils l'appelle Jules Léopold."],"doute":"l'année de sa mort vient du tableau de famille ; l'acte de mariage de son fils, le 14 mai 1919, le dit seulement « décédé »","actes":[["Mariage d'Edgard Domissy et Yvonne Sanson, Dieppe, 14 mai 1919","Archives de la Seine-Maritime, état civil de Dieppe, mariages de 1919, 4 E 18874, vue 60, acte n° 105"]]},
  "mmassot": {"nom":"Massot","prenom":"Marie","fil":"b","r":3,"x":-590,"src":["papiers","captures","seinemaritime"],"complet":"Marie Pauline Blanche","n":["2/10/1868","Gricourt (Aisne)"],"d":["8/02/1947","Saint-Quentin (Aisne)"],"figure":["L'institutrice","Née à Gricourt, dans l'Aisne, en 1868, elle est institutrice. Son fils Edgard deviendra armateur à Dieppe."],"notes":["Ses deux parents portent le même nom : Charles Massot et Pauline Alexandrine Massot.","Institutrice."],"trouve":[["Le tableau de famille l'appelait « Mansard ». L'acte de mariage de son fils, qu'elle signe, écrit bien Marie Pauline Blanche Massot. En mai 1919 elle est veuve et vit à Beauvais, 3 rue Saint-Laurent.","seinemaritime"]],"actes":[["Mariage d'Edgard Domissy et Yvonne Sanson, Dieppe, 14 mai 1919","Archives de la Seine-Maritime, état civil de Dieppe, mariages de 1919, 4 E 18874, vue 60, acte n° 105"]]},
  "emiled": {"nom":"Domissy","prenom":"Émile","fil":"b","r":2,"x":-1440,"src":["captures"],"complet":"Émile Adrien Jétude","n":["18/06/1837","Vermand (Aisne)"],"notes":["Tisseur, puis marchand.","Il a un frère, Cyrille Léopold, né en 1847."]},
  "croquet": {"nom":"Croquet","prenom":"Zéphora","fil":"b","r":2,"x":-1270,"src":["captures"],"complet":"Marie Angèle Zéphora","n":["1841"],"d":["1909"],"trouve":[["Les relevés de mariages de l'Aisne la nomment Marie Angèle Zéphora Croquet, mariée à Maissemy avec Émile Adrien Domissy.","geneaC"]]},
  "cmassot": {"nom":"Massot","prenom":"Charles","fil":"b","r":2,"x":-1100,"src":["captures"],"notes":["Tisseur, puis débitant."]},
  "pamassot": {"nom":"Massot","prenom":"Pauline","fil":"b","r":2,"x":-930,"src":["captures"],"complet":"Pauline Alexandrine"},
  "pfdomissy": {"nom":"Domissy","prenom":"Pierre François","fil":"b","r":1,"x":-1780,"src":["captures"],"n":["15/11/1812","Vermand (Aisne)"],"d":["24/02/1886","Vermand (Aisne)"],"notes":["Tisseur en coton.","Il a trois ans à la mort de son père."]},
  "morant": {"nom":"Morant","prenom":"Éléonore","fil":"b","r":1,"x":-1610,"src":["captures"],"complet":"Marie Anne Éléonore","n":["1812"],"d":["1882"]},
  "caadomissy": {"nom":"Domissy","prenom":"Charles","fil":"b","r":0,"x":-1780,"src":["captures"],"complet":"Charles Antoine Augustin","n":["27/08/1780","Vermand (Aisne)"],"d":["5/12/1815","Vermand (Aisne)"],"notes":["Manouvrier, puis boucher. Il meurt à 35 ans."]},
  "hennesen": {"nom":"Hennesen","prenom":"Pélagie","fil":"b","r":0,"x":-1610,"src":["captures"],"complet":"Marie Agnès Pélagie","n":["15/07/1777","Vermand"],"d":["30/06/1854","Vermand"],"notes":["Veuve à 38 ans avec un fils de trois ans, elle vit encore 39 ans."],"trouve":[["Deux arbres en ligne la disent fille de Pierre Hennesen et de Marie Reine Domissy : sa mère portait déjà le nom de son futur mari. Ils datent son mariage du 7 janvier 1807.","geneaH"]],"doute":"la date de son mariage : le 31 juillet 1807 dans les papiers de famille, le 7 janvier 1807 dans deux arbres en ligne"},
  "ladomissy": {"nom":"Domissy","prenom":"Louis Auguste","fil":"b","r":-1,"x":-1780,"src":["captures"],"racine":1,"n":["1729"],"d":["1806"]},
  "clerot": {"nom":"Clérot","prenom":"Marguerite","fil":"b","r":-1,"x":-1610,"src":["captures"],"racine":1,"n":["1737"],"d":["1785"]},
  "jeandomissy": {"nom":"Domissy","prenom":"Jean","fil":"b","r":-2,"x":-1780,"src":["captures"],"racine":1,"d":["6/11/1745","Vermand (Aisne)"],"notes":["Berger, comme son père."],"doute":"ses parents : l'arbre en ligne le dit fils d'un Pierre né en 1709, ce qui est impossible puisque son propre fils naît en 1729. On le rattache ici au couple marié en 1698 ; à vérifier dans les registres de Vermand"},
  "devraine": {"nom":"Devraine","prenom":"Marie","fil":"b","r":-2,"x":-1610,"src":["captures"],"racine":1,"n":["vers 1695"],"d":["1771"]},
  "pierredomissy": {"nom":"Domissy","prenom":"Pierre","fil":"b","r":-3,"x":-1780,"src":["captures"],"racine":1,"figure":["Le berger de Vermand","Le plus ancien Domissy connu. Berger, il se marie à Vermand, en Picardie, le 29 juillet 1698."]},
  "boinet": {"nom":"Boinet","prenom":"Barbe","fil":"b","r":-3,"x":-1610,"src":["captures"],"racine":1,"n":["1672"],"d":["1742"],"notes":["Un autre fils, Pierre, naît le 8 novembre 1709."]},
  "asanson": {"nom":"Sanson","prenom":"Antoine","fil":"b","r":1,"x":-1440,"src":["captures","seinemaritime"],"n":["15/11/1777","Varengeville-sur-Mer (Seine-Maritime)"],"d":["5/03/1841","Varengeville-sur-Mer (Seine-Maritime)"],"complet":"Antoine Louis","notes":["Cultivateur à Varengeville, près de Dieppe, où il est né et mort."],"trouve":[["L'acte de mariage de son fils, en 1850, l'appelle bien Antoine Louis : cultivateur, mort à Varengeville le 5 mars 1841.","seinemaritime"],["Son acte de décès : mort à Varengeville le 5 mars 1841 à deux heures de l'après-midi, cultivateur, né à Offranville, veuf depuis dix-huit mois. Son beau-frère Nicolas Voisin et un cousin germain, Louis Antoine Sanson, cultivateur à Varengeville, déclarent le décès.","seinemaritime"],["Il a épousé Catherine Voisin à Herbouville le 22 janvier 1822.","seinemaritime"],["Son acte de mariage : il se marie à quarante-quatre ans, le 22 janvier 1822, à Herbouville, où vit la future. Il est né à Varengeville le 15 novembre 1777. Deux frères, Louis et Joseph Sanson, cultivateurs à Varengeville, l'accompagnent.","seinemaritime"]],"doute":"son lieu de naissance : Varengeville d'après son acte de mariage, dressé sur son acte de naissance ; Offranville, le village voisin, d'après son acte de décès","actes":[["Mariage d'Antoine Louis Sanson et Catherine Voisin, Herbouville, 22 janvier 1822","Archives de la Seine-Maritime, état civil d'Herbouville (aujourd'hui Saint-Ouen-le-Mauger), registre de 1820-1823, premier feuillet de 1822"],["Naissance de Louis Eustache Sanson, Varengeville, 4 février 1826","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1826, feuillet 8 verso (acte du 5 février)"],["Décès de Catherine Voisin, Varengeville, 2 septembre 1839","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1839, acte n° 30"],["Décès d'Antoine Louis Sanson, Varengeville, 5 mars 1841","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1840-1841, acte n° 9 de 1841"],["Mariage de Louis Eustache Sanson et Émélie Fouré, Dieppe, 10 juin 1850","Archives de la Seine-Maritime, état civil de Dieppe, mariages de 1850, vue 78, acte n° 67"]]},
  "voisin": {"nom":"Voisin","prenom":"Catherine","fil":"b","r":1,"x":-1270,"src":["captures","seinemaritime"],"n":["9/12/1795","Crasville-la-Rocquefort (Seine-Maritime)"],"d":["2/09/1839","Varengeville-sur-Mer (Seine-Maritime)"],"trouve":[["Morte à Varengeville le 2 septembre 1839, dix-huit mois avant son mari : leur fils Louis Eustache a alors treize ans. Elle a un frère, Nicolas Voisin, établi à Arques.","seinemaritime"],["Son acte de décès : morte à Varengeville le 2 septembre 1839 à cinq heures du soir, à quarante-trois ans. Elle était née à Crasville-la-Rocquefort, dans le pays de Caux. L'acte la dit « propriétaire ». Son frère Nicolas, cultivateur à La Chaussée, déclare le décès.","seinemaritime"],["Son acte de mariage : née à Crasville le 9 décembre 1795, elle a vingt-six ans et vit à Herbouville, comme son frère Nicolas, quand elle épouse Antoine Louis Sanson, de dix-huit ans son aîné. Son père est présent et consent.","seinemaritime"]],"actes":[["Mariage d'Antoine Louis Sanson et Catherine Voisin, Herbouville, 22 janvier 1822","Archives de la Seine-Maritime, état civil d'Herbouville (aujourd'hui Saint-Ouen-le-Mauger), registre de 1820-1823, premier feuillet de 1822"],["Naissance de Louis Eustache Sanson, Varengeville, 4 février 1826","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1826, feuillet 8 verso (acte du 5 février)"],["Décès de Catherine Voisin, Varengeville, 2 septembre 1839","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1839, acte n° 30"],["Décès d'Antoine Louis Sanson, Varengeville, 5 mars 1841","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1840-1841, acte n° 9 de 1841"],["Mariage de Louis Eustache Sanson et Émélie Fouré, Dieppe, 10 juin 1850","Archives de la Seine-Maritime, état civil de Dieppe, mariages de 1850, vue 78, acte n° 67"]]},
  "jlfoure": {"nom":"Fouré","prenom":"Jean Louis","fil":"b","r":1,"x":-1100,"src":["captures","seinemaritime"],"n":["13/01/1798","Saint-Martin-en-Campagne (Seine-Maritime)"],"d":["5/06/1878","Dieppe"],"trouve":[["En janvier 1875, rentier à Dieppe, il a soixante-dix-neuf ans et accompagne à Bolbec son petit-fils orphelin, Louis Nicolas Sanson, qui s'y marie.","seinemaritime"],["En 1850, il est marchand boucher rue de la Boucherie, à Dieppe. Il est né à Saint-Martin-en-Campagne et s'est marié à Étran, le village de sa femme.","seinemaritime"],["Son acte de mariage : né à Saint-Martin-en-Campagne le 13 janvier 1798, il est marchand boucher à Dieppe quand il épouse, à trente et un ans, la fille d'un cultivateur d'Étran. L'acte écrit Fourré ; il signe Fouré. Un maître boulanger de Dieppe, beau-frère de la mariée, est son ami et son témoin.","seinemaritime"],["Son acte de décès : mort le 5 juin 1878 à huit heures du soir, chez lui, Grande Rue à Dieppe, à quatre-vingts ans et quatre mois, « propriétaire, ancien boucher ». Son petit-fils Louis Nicolas Sanson, épicier de vingt-sept ans dans la même rue, déclare le décès.","seinemaritime"]],"notes":["Marchand boucher à Dieppe, puis propriétaire. Fils de cordiers de Saint-Martin-en-Campagne, sur la côte entre Dieppe et Le Tréport. Il meurt à quatre-vingts ans, Grande Rue, près de son petit-fils."],"actes":[["Mariage de Jean Louis Fouré et Rose Émélie Gréboval, Étran, 1er mai 1829","Archives de la Seine-Maritime, état civil d'Étran (aujourd'hui Martin-Église), 4 E 520, registre de 1825-1829, derniers actes de 1829"],["Mariage de Louis Eustache Sanson et Émélie Fouré, Dieppe, 10 juin 1850","Archives de la Seine-Maritime, état civil de Dieppe, mariages de 1850, vue 78, acte n° 67"],["Décès de Rose Émélie Gréboval, Dieppe, 22 juin 1869","Archives de la Seine-Maritime, état civil de Dieppe, 4 E 5015, décès de 1869, acte n° 357"],["Mariage de Louis Nicolas Sanson et Henriette Joutel, Bolbec, 12 janvier 1875","Archives de la Seine-Maritime, état civil de Bolbec, mariages de 1875, 4 E 8086, vue 4, acte n° 3"],["Décès de Jean Louis Fouré, Dieppe, 5 juin 1878","Archives de la Seine-Maritime, état civil de Dieppe, décès de 1878, acte n° 272"]]},
  "greboval": {"nom":"Gréboval","prenom":"Rose","fil":"b","r":1,"x":-930,"src":["captures","seinemaritime"],"complet":"Rose Émélie","n":["4/12/1806","Étran (Seine-Maritime)"],"d":["22/06/1869","Dieppe"],"trouve":[["Née à Étran, près de Dieppe, où elle se marie. En 1850, elle assiste au mariage de sa fille ; l'acte l'appelle Rose Émélie.","seinemaritime"],["Son acte de mariage : née à Étran le 4 décembre 1807, elle vit chez ses parents, cultivateurs, et travaille avec eux. Elle signe « Émélie Gréboval » : c'est le prénom qu'elle porte. Un arbre en ligne écrivait « Elyse ».","seinemaritime"],["Son acte de décès : morte le 22 juin 1869 vers une heure de l'après-midi, chez elle, 28 rue de la Boucherie à Dieppe, à soixante-deux ans et six mois. Son gendre Louis Eustache Sanson, épicier Grande Rue, déclare le décès.","seinemaritime"]],"doute":"l'année de sa naissance : 1806 d'après son acte de décès et d'après son âge au mariage ; l'acte de mariage écrit pourtant « mil huit cent sept », d'un mot surchargé","notes":["Fille de cultivateurs d'Étran, femme d'un boucher de Dieppe. Elle meurt rentière, rue de la Boucherie."],"actes":[["Mariage de Jean Louis Fouré et Rose Émélie Gréboval, Étran, 1er mai 1829","Archives de la Seine-Maritime, état civil d'Étran (aujourd'hui Martin-Église), 4 E 520, registre de 1825-1829, derniers actes de 1829"],["Mariage de Louis Eustache Sanson et Émélie Fouré, Dieppe, 10 juin 1850","Archives de la Seine-Maritime, état civil de Dieppe, mariages de 1850, vue 78, acte n° 67"],["Décès de Rose Émélie Gréboval, Dieppe, 22 juin 1869","Archives de la Seine-Maritime, état civil de Dieppe, 4 E 5015, décès de 1869, acte n° 357"]]},
  "jbjoutel": {"nom":"Joutel","prenom":"Jean Baptiste","fil":"b","r":1,"x":-760,"src":["captures","seinemaritime"],"n":["24/04/1803","Bernières (Seine-Maritime)"],"complet":"Jean Baptiste Édouard","notes":["Boucher à Bernières, près de Bolbec."],"trouve":[["Boucher à Bernières. En juillet 1851, il vient à Bolbec avec sa femme pour le mariage de leur fils Henri.","seinemaritime"],["En août 1828, à vingt-cinq ans, il est déjà boucher à Bernières et déclare la naissance de son fils. Il signe « J. B. Joutel ».","seinemaritime"],["Son acte de mariage : né à Bernières le 4 floréal an XI (24 avril 1803), il est cultivateur chez ses parents quand il épouse Victoire Varin, le samedi 20 octobre 1827. Un an plus tard il est boucher. Son frère aîné Pierre Étienne et son beau-frère Michel Delauné sont ses témoins.","seinemaritime"],["Son acte de naissance : né à Bernières le 4 floréal an XI, à huit heures. Son père signe « Pierre Joutel ».","seinemaritime"]],"d":["après 1851"],"actes":[["Naissance de Jean Baptiste Édouard Joutel, Bernières, 4 floréal an XI (24 avril 1803)","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7978, registre de l'an XI"],["Mariage de Jean Baptiste Édouard Joutel et Victoire Françoise Varin, Bernières, 20 octobre 1827","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7979, registre de 1823-1829, acte du 20 octobre 1827"],["Naissance d'Henri Arcade Joutel, Bernières, 10 août 1828","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7979, registre de 1823-1829, acte du 11 août 1828"],["Mariage d'Henri Arcade Joutel et Aglaé Coelina Massif, Bolbec, 8 juillet 1851","Archives de la Seine-Maritime, état civil de Bolbec, registre de 1851, 4 E 8062, vue 202, mariage n° 26"]]},
  "varin": {"nom":"Varin","prenom":"Victoire","fil":"b","r":1,"x":-590,"src":["captures","seinemaritime"],"n":["2/03/1805","Virville (Seine-Maritime)"],"complet":"Victoire Françoise","trouve":[["En juillet 1851, elle vit à Bernières avec son mari, boucher, et assiste au mariage de leur fils à Bolbec.","seinemaritime"],["Elle a vingt-trois ans à la naissance de son fils Henri Arcade, en août 1828, dix mois après son mariage à Bernières.","seinemaritime"],["Son acte de mariage : née à Virville le 11 ventôse an XIII (2 mars 1805), cultivatrice à Bernières avec sa mère, veuve. Elle signe « Victoire Varin ».","seinemaritime"]],"d":["après 1851"],"actes":[["Mariage de Jean Baptiste Édouard Joutel et Victoire Françoise Varin, Bernières, 20 octobre 1827","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7979, registre de 1823-1829, acte du 20 octobre 1827"],["Naissance d'Henri Arcade Joutel, Bernières, 10 août 1828","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7979, registre de 1823-1829, acte du 11 août 1828"],["Mariage d'Henri Arcade Joutel et Aglaé Coelina Massif, Bolbec, 8 juillet 1851","Archives de la Seine-Maritime, état civil de Bolbec, registre de 1851, 4 E 8062, vue 202, mariage n° 26"]]},
  "umassif": {"nom":"Massif","prenom":"Ursin","fil":"b","r":1,"x":-420,"src":["captures","seinemaritime"],"complet":"Ursin Jean","n":["28/09/1808","Gruchet-le-Valasse (Seine-Maritime)"],"d":["20/03/1849","Bolbec (Seine-Maritime)"],"trouve":[["Mort à Bolbec le 20 mars 1849 : la date est rappelée dans l'acte de mariage de sa fille, deux ans plus tard.","seinemaritime"],["Son acte de décès : « marchand épicier », mort chez lui à Bolbec le 20 mars 1849 à six heures du soir, à quarante ans. Il était né à Gruchet-le-Valasse le 28 septembre 1808. Ses parents, cultivateurs à Thiouville, lui survivent. Deux amis déclarent le décès, dont un employé de la mairie déjà témoin à la naissance de sa fille.","seinemaritime"],["À la naissance de sa fille Aglaé, en décembre 1832, il a vingt-quatre ans et tient déjà l'épicerie.","seinemaritime"],["Son acte de mariage : à vingt-trois ans, déjà marchand épicier à Bolbec, il épouse à Saint-Romain-de-Colbosc, le 7 février 1832 à onze heures, une jeune employée de commerce d'Yvetot.","seinemaritime"],["Son acte de naissance : né à Gruchet le 28 septembre 1808 à deux heures du matin, chez ses parents. Son père le présente au maire l'après-midi même, avec un oncle Tocqueville et l'instituteur du village pour témoins.","seinemaritime"]],"notes":["Épicier à Bolbec, quartier des Maréchaux. Fils de cultivateurs du pays de Caux. Il meurt à quarante ans ; sa fille épousera un épicier."],"actes":[["Naissance d'Ursin Jean Massif, Gruchet, 28 septembre 1808","Archives de la Seine-Maritime, état civil de Gruchet (Gruchet-le-Valasse), registre de 1808-1811, acte n° 61 de 1808"],["Mariage d'Ursin Jean Massif et Catherine Aglaé Frémont, Saint-Romain-de-Colbosc, 7 février 1832","Archives de la Seine-Maritime, état civil de Saint-Romain-de-Colbosc, 4 E 9655, registre de 1832, acte n° 23"],["Naissance d'Aglaé Cœlina Massif, Bolbec, 28 décembre 1832","Archives de la Seine-Maritime, état civil de Bolbec, 4 E 8044, registre de 1832, acte n° 632"],["Décès d'Ursin Jean Massif, Bolbec, 20 mars 1849","Archives de la Seine-Maritime, état civil de Bolbec, 4 E 8060, registre de 1849, décès n° 64"],["Mariage d'Henri Arcade Joutel et Aglaé Coelina Massif, Bolbec, 8 juillet 1851","Archives de la Seine-Maritime, état civil de Bolbec, registre de 1851, 4 E 8062, vue 202, mariage n° 26"]]},
  "fremont": {"nom":"Fremont","prenom":"Catherine","fil":"b","r":1,"x":-250,"src":["captures","tableauO","seinemaritime"],"n":["1810","Yvetot (Seine-Maritime)"],"d":["1854"],"complet":"Catherine Aglaé","doute":"l'année de sa mort : 1854 sur les copies d'écran d'un arbre en ligne, 1845 dans le tableau de famille. Elle est vivante au mariage de sa fille, en juillet 1851 : 1845 est donc exclu, 1854 reste à lire sur l'acte","trouve":[["Veuve depuis 1849, elle est présente au mariage de sa fille Aglaé, le 8 juillet 1851 à Bolbec, et y consent.","seinemaritime"],["Elle a vingt-deux ans à la naissance de sa fille, en décembre 1832. Elle a épousé Ursin Massif à Saint-Romain-de-Colbosc le 7 février de la même année, et se trouve veuve à trente-huit ans, en mars 1849.","seinemaritime"],["Son acte de mariage : née à Yvetot en août 1810 (le jour est surchargé), orpheline de mère, elle est employée dans la maison de commerce de son oncle Osmont, chez qui elle vit à Saint-Romain-de-Colbosc. Elle épouse un épicier : elle connaît déjà le métier.","seinemaritime"]],"actes":[["Mariage d'Ursin Jean Massif et Catherine Aglaé Frémont, Saint-Romain-de-Colbosc, 7 février 1832","Archives de la Seine-Maritime, état civil de Saint-Romain-de-Colbosc, 4 E 9655, registre de 1832, acte n° 23"],["Naissance d'Aglaé Cœlina Massif, Bolbec, 28 décembre 1832","Archives de la Seine-Maritime, état civil de Bolbec, 4 E 8044, registre de 1832, acte n° 632"],["Décès d'Ursin Jean Massif, Bolbec, 20 mars 1849","Archives de la Seine-Maritime, état civil de Bolbec, 4 E 8060, registre de 1849, décès n° 64"],["Mariage d'Henri Arcade Joutel et Aglaé Coelina Massif, Bolbec, 8 juillet 1851","Archives de la Seine-Maritime, état civil de Bolbec, registre de 1851, 4 E 8062, vue 202, mariage n° 26"]]},
  "pascallm": {"nom":"Le Mière","prenom":"Pascal","complet":"Pascal Marie Denis François","fil":"l","r":6,"x":-1085,"src":["actes"],"n":["22/08/1947","Versailles"],"d":["10/05/2019","Saint-Sever-Calvados (Calvados)"]},
  "mariannelq": {"nom":"Lequiller","prenom":"Marianne","fil":"l","r":6,"x":-915,"vivant":1},
  "gulouis": {"nom":"Guillemarre","prenom":"Louis","fil":"l","r":5,"x":1600,"src":["guillemarre"],"n":["25/09/1912","Aumale"],"d":["9/07/1978","Aumale"],"notes":["Son frère Edmond, né en 1914, vit jusqu'en 2011."]},
  "gufournot": {"nom":"Fournot","prenom":"Lucienne","fil":"l","r":5,"x":1770,"src":["guillemarre"],"complet":"Lucienne Henriette","n":["20/10/1917","Illois"],"d":["22/06/2008","Aumale"]},
  "guemile": {"nom":"Guillemarre","prenom":"Émile","fil":"l","r":4,"x":1872,"src":["guillemarre","seinemaritimeR","seinemaritime"],"n":["8/08/1887","Aumale"],"d":["31/05/1947","Aumale"],"notes":["Il a une sœur aînée, Suzanne, et deux fils.","Employé de commerce, puis quincaillier à Aumale, rue du Vieux-Bourg."],"complet":"Edmond Émile Louis","trouve":[["Un arbre en ligne le dit quincaillier, et date du 9 octobre 1911 son mariage avec Eugénie Juliette Boulongne.","geneaG"],["À vingt ans il est employé de commerce à Aumale : blond, yeux bleus. Service au 1er cuirassiers, d'octobre 1908 à septembre 1910.","seinemaritimeR"],["Mobilisé le 3 août 1914 dans les commis et ouvriers d'administration ; sergent en mai 1915. Il part à l'armée d'Orient en décembre 1915, passe dans l'artillerie en novembre 1917 et finit la guerre maréchal des logis chef. Démobilisé le 2 avril 1919.","seinemaritimeR"],["En 1924 il est quincaillier à Aumale, 4 rue du Vieux-Bourg, père de deux enfants.","seinemaritimeR"],["Né le 8 août 1887 à onze heures et demie du soir, rue de l'Hôtel-de-Ville, à Aumale, dans la maison de son père, quincaillier. Un médecin et un faïencier de la ville sont témoins. (Sa fiche militaire, mal lisible, laissait hésiter entre avril et août : l'acte dit août.)","seinemaritime"],["En mars 1913, à vingt-cinq ans, il est quincaillier à Aumale, comme son père avant lui, et déclare son décès.","seinemaritime"]],"actes":[["Naissance d'Edmond Émile Louis Guillemarre, Aumale, 8 août 1887","Archives de la Seine-Maritime, état civil d'Aumale, registre de 1887, 4 E 11683, vue 56, acte n° 70"],["Registre matricule : Edmond Émile Louis Guillemarre, classe 1907","Archives de la Seine-Maritime, registres matricules, bureau de Rouen Nord, 1 R 3220, matricule 561"],["Décès d'Edmond Guillemarre, Aumale, 7 mars 1913","Archives de la Seine-Maritime, état civil d'Aumale, 4 E 18701, registre de 1913, acte n° 27"]]},
  "guboulongne": {"nom":"Boulongne","prenom":"Eugénie","fil":"l","r":4,"x":2042,"src":["guillemarre"],"n":["27/08/1886","Campneuseville"],"d":["28/04/1961","Aumale"]},
  "guedmond": {"nom":"Guillemarre","prenom":"Edmond","fil":"l","r":3,"x":2555,"src":["guillemarre","seinemaritime"],"n":["24/05/1850","Richemont"],"d":["7/03/1913","Aumale"],"notes":["Né à Richemont, il se marie à Pantin en 1884 et s'installe quincaillier à Aumale, rue de l'Hôtel-de-Ville.","Il a deux frères, Camille et Marius, et une sœur, Marie Amélie. L'arbre des Guillemarre suit les descendants de chacun, une couleur par branche."],"trouve":[["Un arbre en ligne donne le jour de son mariage avec Anna Émilie Duménil, le 29 août 1884, et trois lieux de sa vie : Richemont, Pantin et Aumale.","geneaG"],["En août 1887, il a trente-sept ans, il est quincaillier rue de l'Hôtel-de-Ville, à Aumale, et vient déclarer la naissance de son fils. Il signe « E. Guillemarre ». Son fils reprendra le métier.","seinemaritime"],["Son acte de naissance : né à Richemont le 24 mai 1850 à sept heures du matin, chez ses parents. Il ne reçoit qu'un prénom, Edmond.","seinemaritime"],["Son acte de décès : mort le 7 mars 1913 à dix heures du matin, chez lui, rue du Vieux-Bourg à Aumale. Il est alors rentier : la quincaillerie est passée à son fils Émile, vingt-cinq ans, qui déclare le décès avec son oncle Marius, quincaillier lui aussi.","seinemaritime"]],"actes":[["Naissance d'Edmond Guillemarre, Richemont, 24 mai 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 28 de 1850"],["Naissance d'Edmond Émile Louis Guillemarre, Aumale, 8 août 1887","Archives de la Seine-Maritime, état civil d'Aumale, registre de 1887, 4 E 11683, vue 56, acte n° 70"],["Décès d'Edmond Guillemarre, Aumale, 7 mars 1913","Archives de la Seine-Maritime, état civil d'Aumale, 4 E 18701, registre de 1913, acte n° 27"]]},
  "gudumenil": {"nom":"Dumenil","prenom":"Anna","fil":"l","r":3,"x":2725,"src":["guillemarre","seinemaritime"],"complet":"Anna Émilie","n":["11/06/1856","Pantin"],"d":["22/08/1935","Aumale"],"trouve":[["En août 1887, elle a trente et un ans. L'acte écrit son nom Duménil et son deuxième prénom Émélie.","seinemaritime"]],"actes":[["Naissance d'Edmond Émile Louis Guillemarre, Aumale, 8 août 1887","Archives de la Seine-Maritime, état civil d'Aumale, registre de 1887, 4 E 11683, vue 56, acte n° 70"],["Décès d'Edmond Guillemarre, Aumale, 7 mars 1913","Archives de la Seine-Maritime, état civil d'Aumale, 4 E 18701, registre de 1913, acte n° 27"]]},
  "gualphonse": {"nom":"Guillemarre","prenom":"Edmond Alphonse","fil":"l","r":2,"x":2555,"src":["guillemarre","seinemaritime"],"n":["8/11/1826","L'Aigle"],"d":["17/06/1910","Richemont"],"figure":["Soixante ans ensemble","Mariés à Richemont en janvier 1850, Edmond Alphonse et Marcelinne meurent tous les deux en 1910, après soixante ans de mariage."],"notes":["Il n'a pas deux ans à la mort de son père.","Quatre enfants : Edmond, Marie Amélie, Camille Brutus et Marius Frédéric."],"trouve":[["Un arbre en ligne le dit menuisier à Richemont. Il le fait naître à L'Aigle le 4 novembre 1826 et mourir à Richemont le 17 juin 1910.","geneaG"],["Son acte de mariage : né à L'Aigle, dans l'Orne, il est menuisier à Richemont quand il épouse Marceline Noblet, le 7 janvier 1850 à six heures du soir. Sa mère, veuve depuis 1828, « vivant de son revenu », est venue vivre à Richemont et consent au mariage. L'instituteur du village est son ami et son témoin.","seinemaritime"],["À la naissance de son fils Edmond, le 24 mai 1850, il a vingt-trois ans et il est toujours menuisier à Richemont.","seinemaritime"],["Le 24 novembre 1850, dix mois après son mariage et six mois après la naissance de son fils, il déclare la mort de sa mère à la mairie de Richemont.","seinemaritime"]],"doute":"le jour de sa naissance : le 8 novembre 1826 dans son acte de mariage, le 9 sur l'arbre de la famille, le 4 sur un arbre en ligne","actes":[["Mariage d'Edmond Alphonse Guillemarre et Marceline Noblet, Richemont, 7 janvier 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 1 de 1850"],["Naissance d'Edmond Guillemarre, Richemont, 24 mai 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 28 de 1850"],["Décès de Marie Françoise Pélagie Houllier, veuve Guillemarre, Richemont, 23 novembre 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 41 de 1850"]]},
  "gunoblet": {"nom":"Noblet","prenom":"Marcelinne","fil":"l","r":2,"x":2725,"src":["guillemarre","seinemaritime"],"n":["24/02/1828","Richemont"],"d":["1910","Richemont"],"trouve":[["Son acte de mariage : née à Richemont le 24 février 1828, sans profession, elle vit chez ses parents. Elle signe « M. Noblet ». L'acte écrit son prénom Marceline.","seinemaritime"]],"actes":[["Mariage d'Edmond Alphonse Guillemarre et Marceline Noblet, Richemont, 7 janvier 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 1 de 1850"],["Naissance d'Edmond Guillemarre, Richemont, 24 mai 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 28 de 1850"]]},
  "guljdumenil": {"nom":"Dumenil","prenom":"Louis Joseph","fil":"l","r":2,"x":2895,"src":["guillemarre"],"n":["13/10/1813","Paris"],"d":["29/01/1881","Pantin"]},
  "gusiroy": {"nom":"Siroy","prenom":"Olympe","fil":"l","r":2,"x":3065,"src":["guillemarre"],"complet":"Olympe Joséphine Dorothée","n":["22/10/1826"],"d":["1904"]},
  "gujnl": {"nom":"Guillemarre","prenom":"Jean Nicolas","fil":"l","r":1,"x":2385,"src":["guillemarre","seinemaritime"],"complet":"Jean Nicolas Louis","n":["6/06/1783","L'Aigle"],"d":["29/04/1828","L'Aigle"],"notes":["Il meurt à 44 ans. Son fils Edmond Alphonse a dix-sept mois."],"trouve":[["Les relevés de mariages de l'Eure le citent à La Guéroulde, avec Marie Anne Françoise Pélagie Houllier ; ceux de la Somme, pour le mariage d'un de leurs enfants.","geneaN"],["L'acte de mariage de son fils, en 1850, le dit mort à L'Aigle en 1828.","seinemaritime"],["L'acte de décès de sa veuve, en 1850, rappelle leur mariage à La Guéroulde, dans l'Eure, le 8 février 1820.","seinemaritime"]],"actes":[["Mariage d'Edmond Alphonse Guillemarre et Marceline Noblet, Richemont, 7 janvier 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 1 de 1850"],["Décès de Marie Françoise Pélagie Houllier, veuve Guillemarre, Richemont, 23 novembre 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 41 de 1850"]]},
  "guhoullier": {"nom":"Houllier","prenom":"Pélagie","fil":"l","r":1,"x":2555,"src":["guillemarre","seinemaritime"],"complet":"Marie Françoise Pélagie","n":["16/11/1791","Richemont"],"d":["23/11/1850","Richemont"],"notes":["Veuve à 36 ans.","Sa fille Pélagie Marie, née en 1821, vivra 90 ans."],"trouve":[["En janvier 1850, à cinquante-neuf ans, veuve, « vivant de son revenu », elle habite Richemont et consent au mariage de son fils. Elle signe « veuve Guillemarre ». Elle meurt dix mois plus tard.","seinemaritime"],["Son acte de décès : elle meurt chez elle, rue Mare-Guilbert à Richemont, le 23 novembre 1850 à dix heures du soir, à cinquante-neuf ans. L'acte, dressé le lendemain, la dit née à Richemont : veuve, elle était revenue de L'Aigle dans son village natal. Son fils Edmond Alphonse, menuisier, et un gendre voiturier déclarent le décès.","seinemaritime"],["Son acte de baptême : née et baptisée à Richemont le 16 novembre 1791, elle est nommée Marie Anne Françoise Pélagie ; le parrain est un curé voisin, la marraine ne sait pas signer. Le registre donne raison à l'arbre de la famille : son acte de décès, soixante ans plus tard, se trompe d'un mois (« 18 décembre »).","seinemaritime"]],"actes":[["Baptême de Marie Anne Françoise Pélagie Houllier, Richemont, 16 novembre 1791","Archives de la Seine-Maritime, registre paroissial de Richemont, 4 E 1263, 1790-1791, acte du 16 novembre 1791"],["Mariage d'Edmond Alphonse Guillemarre et Marceline Noblet, Richemont, 7 janvier 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 1 de 1850"],["Décès de Marie Françoise Pélagie Houllier, veuve Guillemarre, Richemont, 23 novembre 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 41 de 1850"]]},
  "gulenoblet": {"nom":"Noblet","prenom":"Louis Épiphane","fil":"l","r":1,"x":2725,"src":["guillemarre","seinemaritime"],"n":["12/05/1792","Richemont"],"d":["12/12/1865","Richemont"],"doute":"son année de naissance, corrigée à la main sur l'arbre","trouve":[["En janvier 1850, propriétaire à Richemont, cinquante-huit ans, il consent au mariage de sa fille Marceline.","seinemaritime"]],"actes":[["Mariage d'Edmond Alphonse Guillemarre et Marceline Noblet, Richemont, 7 janvier 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 1 de 1850"]]},
  "gucanaple": {"nom":"Canaple","prenom":"Célestine","fil":"l","r":1,"x":2895,"src":["guillemarre","seinemaritime"],"complet":"Marie Marguerite Célestine","n":["1802","Richemont"],"d":["29/10/1876","Richemont"],"trouve":[["En janvier 1850, ménagère à Richemont, quarante-huit ans, elle consent au mariage de sa fille et signe « Célestine Canaple ».","seinemaritime"]],"actes":[["Mariage d'Edmond Alphonse Guillemarre et Marceline Noblet, Richemont, 7 janvier 1850","Archives de la Seine-Maritime, état civil de Richemont, registre de 1850-1852, acte n° 1 de 1850"]]},
  "guljbdumenil": {"nom":"Dumenil","prenom":"Louis","fil":"l","r":1,"x":3065,"src":["guillemarre"],"complet":"Louis Jean Baptiste","n":["26/08/1790","Médan (Yvelines)"],"d":["28/05/1856","Pantin"]},
  "gubourgoin": {"nom":"Bourgoin","prenom":"Marie Catherine","fil":"l","r":1,"x":3235,"src":["guillemarre"],"n":["3/04/1787","Saint-Sauveur-sur-École"],"d":["28/06/1849","Pantin"]},
  "gufjsiroy": {"nom":"Siroy","prenom":"François Joseph","fil":"l","r":1,"x":3405,"src":["guillemarre"],"n":["1783"]},
  "gutoutin": {"nom":"Toutin","prenom":"Marie Nicole","fil":"l","r":1,"x":3575,"src":["guillemarre"],"n":["1790"]},
  "gunicolas2": {"nom":"Guillemarre","prenom":"Nicolas","fil":"l","r":0,"x":2215,"src":["guillemarre"],"n":["27/08/1746","Chandai (Orne)"],"d":["10/05/1816","L'Aigle"]},
  "gubordeaux": {"nom":"Bordeaux","prenom":"Marguerite","fil":"l","r":0,"x":2385,"src":["guillemarre"],"complet":"Marguerite Anne"},
  "gumfhoullier": {"nom":"Houllier","prenom":"Marie François","fil":"l","r":0,"x":2555,"src":["guillemarre","seinemaritime"],"n":["17/01/1753","Brémont"],"d":["18/12/1831","Richemont"],"notes":["Marie François est ici un prénom d'homme.","Sa femme meurt moins de trois mois après lui."],"trouve":[["Le baptême de sa fille Pélagie, le 16 novembre 1791 à Richemont, dix mois après son mariage, le nomme bien Marie François.","seinemaritime"]],"actes":[["Baptême de Marie Anne Françoise Pélagie Houllier, Richemont, 16 novembre 1791","Archives de la Seine-Maritime, registre paroissial de Richemont, 4 E 1263, 1790-1791, acte du 16 novembre 1791"]]},
  "gupetit": {"nom":"Petit","prenom":"Françoise","fil":"l","r":0,"x":2725,"src":["guillemarre","seinemaritime"],"complet":"Françoise Pélagie","n":["1769","Richemont"],"d":["7/03/1832"],"notes":["Fille de Jean Petit et de Marie Marguerite Laforce."],"trouve":[["Le baptême de sa fille, en novembre 1791, la nomme Françoise Pélagie Petit : elle donne son second prénom à l'enfant.","seinemaritime"]],"actes":[["Baptême de Marie Anne Françoise Pélagie Houllier, Richemont, 16 novembre 1791","Archives de la Seine-Maritime, registre paroissial de Richemont, 4 E 1263, 1790-1791, acte du 16 novembre 1791"]]},
  "gunicolas1": {"nom":"Guillemarre","prenom":"Nicolas","fil":"l","r":-1,"x":1990,"src":["guillemarre"],"n":["5/12/1703","Chandai (Orne)"],"figure":["Le plus ancien Guillemarre","Baptisé à Chandai, dans l'Orne, le 5 décembre 1703. Il s'y marie en 1739."],"notes":["La date est celle de son baptême.","Fils de Jean Guillemarre et de Jacqueline Lorette."],"racine":1,"trouve":[["Guillemarre serait une forme de Guillemard, tiré du prénom Guillaume. Le nom est rare : 60 naissances en France de 1891 à 1990, surtout en Seine-Maritime (19) et dans l'Eure (15).","filaeG"]]},
  "gugirard": {"nom":"Girard","prenom":"Anne","fil":"l","r":-1,"x":2160,"src":["guillemarre"],"n":["vers 1713"],"d":["21/05/1748","Chandai (Orne)"],"notes":["Elle meurt à 35 ans ; son fils Nicolas n'en a pas deux.","Fille de François Girard et de Michelle Le F…, dont le nom se lit mal."],"racine":1},
  "gudhoullier": {"nom":"Houllier","prenom":"Denis","fil":"l","r":-1,"x":2330,"src":["guillemarre"],"n":["1710"],"notes":["Fils de Denis Houllier, marchand, et d'Élisabeth Yvon."],"doute":"son lieu de naissance, mal lisible sur l'arbre","racine":1},
  "gucroise": {"nom":"Croisé","prenom":"Marie Anne","fil":"l","r":-1,"x":2500,"src":["guillemarre"],"notes":["Fille de Pierre Croisé et de Marie Magdelaine Boutin, de Vatierville."],"racine":1},
  "gumadhoullier": {"nom":"Houllier","prenom":"Marie Madeleine","fil":"l","r":1,"x":0,"annexe":1,"src":["guillemarre"],"notes":["Veuve de Louis François Vincent, mort à La Guéroulde le 30 janvier 1823, elle se remarie avec Jean Charles Philibert Revelle, né en 1807 et mort à Richemont le 6 novembre 1863."],"doute":"sa place : l'arbre de la famille la note près des Houllier de Richemont, on la suppose sœur de Marie Françoise Pélagie","n":["8/03/1793","Richemont"],"d":["14/11/1866","Richemont"]},
  "gupelagie": {"nom":"Guillemarre","prenom":"Pélagie","fil":"l","r":2,"x":0,"annexe":1,"src":["guillemarre"],"complet":"Pélagie Marie","notes":["La sœur aînée d'Edmond Alphonse."],"n":["13/02/1821","L'Aigle"],"d":["18/03/1911","Les Landes-Vieilles-et-Neuves"]},
  "gudaboval": {"nom":"Daboval","prenom":"François Auguste","fil":"l","r":2,"x":0,"annexe":1,"src":["guillemarre"],"n":["12/03/1816","Montmarquet"],"d":["14/05/1900","Richemont"]},
  "guamedee": {"nom":"Daboval","prenom":"Amédée","fil":"l","r":3,"x":0,"annexe":1,"src":["guillemarre"],"n":["1846",""]},
  "gumamelie": {"nom":"Guillemarre","prenom":"Marie Amélie","fil":"l","r":3,"x":0,"annexe":1,"src":["guillemarre"],"n":["8/03/1852","Richemont"],"d":["20/02/1944","Richemont"]},
  "gucamille": {"nom":"Guillemarre","prenom":"Camille","fil":"l","r":3,"x":0,"annexe":1,"src":["guillemarre"],"complet":"Camille Brutus","doute":"le lieu de sa mort, mal lisible sur l'arbre de la famille","n":["30/07/1853","Richemont"],"d":["14/07/1926",""]},
  "gudingreville": {"nom":"Dingreville","prenom":"Aurore","fil":"l","r":3,"x":0,"annexe":1,"src":["guillemarre"],"complet":"Aurore Sylvaine","n":["25/10/1850","Richemont"],"d":["20/10/1927",""],"trouve":[["Un relevé la marie le 30 janvier 1883 à Campneuseville, où une fiche de cimetière garde son nom ; l'arbre de la famille écrit le 31 janvier, à Richemont.","geneaD"]]},
  "gumarius": {"nom":"Guillemarre","prenom":"Marius","fil":"l","r":3,"x":0,"annexe":1,"src":["guillemarre","seinemaritime"],"complet":"Marius Frédéric","n":["20/04/1865","Richemont"],"d":["19/11/1948","Aumale"],"trouve":[["En mars 1913, à quarante-sept ans, il est quincaillier à Aumale et déclare le décès de son frère aîné Edmond.","seinemaritime"]],"actes":[["Décès d'Edmond Guillemarre, Aumale, 7 mars 1913","Archives de la Seine-Maritime, état civil d'Aumale, 4 E 18701, registre de 1913, acte n° 27"]]},
  "guduquesnoy": {"nom":"Duquesnoy","prenom":"Marie Pauline","fil":"l","r":3,"x":0,"annexe":1,"src":["guillemarre"],"notes":[],"n":["26/09/1876","Paris 3e"],"d":["28/09/1962","Aumale"]},
  "gusuzanne": {"nom":"Guillemarre","prenom":"Suzanne","fil":"l","r":4,"x":0,"annexe":1,"src":["guillemarre","seinemaritime"],"n":["25/09/1885","Aumale"],"d":["10/12/1960","Grugny"],"complet":"Suzanne Zélie Louise","trouve":[["La table des naissances d'Aumale donne ses trois prénoms : Suzanne Zélie Louise.","seinemaritime"]]},
  "gumadeleine": {"nom":"Guillemarre","prenom":"Madeleine","fil":"l","r":4,"x":0,"annexe":1,"src":["guillemarre"],"complet":"Madeleine Marie Rose","doute":"ses parents : Camille et Aurore, d'après la disposition de l'arbre de la famille","n":["2/05/1885","Campneuseville"],"d":["1952","Châteaudun"]},
  "gumoulin": {"nom":"Moulin","prenom":"Fernand","fil":"l","r":4,"x":0,"annexe":1,"src":["guillemarre","mdh"],"figure":["Tombé à la Vaux-Marie","Le 7 septembre 1914, à 30 ans, il meurt à Rembercourt-aux-Pots, le jour où commencent les combats de la Vaux-Marie."],"notes":["Il laisse une petite fille, née en 1912."],"trouve":[["Les combats de la Vaux-Marie se déroulent du 7 au 10 septembre 1914, pendant la première bataille de la Marne. Les Allemands veulent prendre Rembercourt-aux-Pots : ils n'atteignent jamais le village.","vauxmarie"],["La nécropole nationale de Rembercourt-aux-Pots réunit 5 510 soldats français, tombés à la Vaux-Marie ou à l'arrière du front de Verdun.","rembercourt"],["Soldat de 2e classe au 304e régiment d'infanterie, classe 1904, il est « tué à l'ennemi » à Rembercourt-aux-Pots le 7 septembre 1914. Son décès n'est établi qu'en 1917, par un jugement du tribunal d'Argentan.","mdh"]],"n":["20/04/1884","Saint-Évroult-Notre-Dame-du-Bois"],"d":["7/09/1914","Rembercourt-aux-Pots (Meuse)"],"complet":"Fernand Adolphe Joseph","actes":[["Fiche « Mort pour la France » de Fernand Adolphe Joseph Moulin, 7 septembre 1914","Mémoire des hommes (ministère des Armées), base des Morts pour la France de 1914-1918","https://www.memoiredeshommes.defense.gouv.fr/_recherche-images/show/5686268/image/6300544/0/full/full/0/default.jpg"]]},
  "gumaurice": {"nom":"Guillemarre","prenom":"Maurice","fil":"l","r":4,"x":0,"annexe":1,"sansDate":1},
  "gulapointe": {"nom":"Lapointe","prenom":"Renée","fil":"l","r":4,"x":0,"annexe":1,"sansDate":1},
  "guedmond2": {"nom":"Guillemarre","prenom":"Edmond","fil":"l","r":5,"x":0,"annexe":1,"sansDate":1},
  "gugenty": {"nom":"Genty","prenom":"Germaine","fil":"l","r":5,"x":0,"annexe":1,"sansDate":1},
  "gumvmoulin": {"nom":"Moulin","prenom":"Marie Valentine","fil":"l","r":5,"x":0,"annexe":1,"sansDate":1},
  "gupiedalu": {"nom":"Piedallu","prenom":"André","fil":"l","r":5,"x":0,"annexe":1,"sansDate":1},
  "guodette": {"nom":"Guillemarre","prenom":"Odette","fil":"l","r":5,"x":0,"annexe":1,"sansDate":1},
  "gujeggli": {"nom":"Jeggli","prenom":"René","fil":"l","r":5,"x":0,"annexe":1,"sansDate":1},
  "guchatelain": {"nom":"Chatelain","prenom":"Anne","fil":"l","r":6,"x":0,"annexe":1,"sansDate":1},
  "gulegendre": {"nom":"Legendre","prenom":"Pierre","fil":"l","r":6,"x":0,"annexe":1,"sansDate":1},
  "gumichel": {"nom":"Jeggli","prenom":"Michel","fil":"l","r":6,"x":0,"annexe":1,"sansDate":1},
  "gupiniau": {"nom":"Piniau","prenom":"Brigitte","fil":"l","r":6,"x":0,"annexe":1,"sansDate":1},
  "gujeanpierre": {"nom":"Guillemarre","prenom":"Jean-Pierre","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "guclaude": {"nom":"Guillemarre","prenom":"Claude","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "gualzieu": {"nom":"Alzieu","prenom":"Dominique","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "gudelage": {"nom":"Delage","prenom":"Anne","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "gumichele": {"nom":"Piedalu","prenom":"Michèle","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "gugenevieve": {"nom":"Jeggli","prenom":"Geneviève","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "gudesportes": {"nom":"Desportes","prenom":"Bernard","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "gumandel": {"nom":"Mandel","prenom":"Henri","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "guguinot": {"nom":"Guinot","prenom":"Lucien","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "gumalledant": {"nom":"Malledant","prenom":"Claude","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "gufrancis": {"nom":"Jeggli","prenom":"Francis","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "guwengue": {"nom":"Wengue","prenom":"Françoise","fil":"l","r":6,"x":0,"annexe":1,"vivant":1},
  "gustephane": {"nom":"Guillemarre","prenom":"Stéphane","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gugranier": {"nom":"Granier","prenom":"Marijke","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gudorothee": {"nom":"Guillemarre","prenom":"Dorothée","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "guacet": {"nom":"Acet","prenom":"Octay","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gumathilde": {"nom":"Guillemarre","prenom":"Mathilde","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "guregnault": {"nom":"Regnault","prenom":"Vincent","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "guromain": {"nom":"Guillemarre","prenom":"Romain","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gulaure": {"nom":"Guillemarre","prenom":"Laure","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gubonnot": {"nom":"Bonnot","prenom":"Alexandre","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gualdrick": {"nom":"Guillemarre","prenom":"Aldrick","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "guloic": {"nom":"Guillemarre","prenom":"Loïc","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "guletorch": {"nom":"Le Torch","prenom":"Caroline","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gujplegendre": {"nom":"Legendre","prenom":"Jean Pierre","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gudlegendre": {"nom":"Legendre","prenom":"Dominique","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gulavaine": {"nom":"Lavaine","prenom":"Hubert","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "guolivier": {"nom":"Desportes","prenom":"Olivier","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gulehurt": {"nom":"Lehurt","prenom":"Isabelle","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "guchristine": {"nom":"Scinacori","prenom":"Christine","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gulisa": {"nom":"Mandel","prenom":"Lisa","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gufelicie": {"nom":"Guinot","prenom":"Félicie","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gubarbara": {"nom":"Jeggli","prenom":"Barbara","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gucharpentier": {"nom":"Charpentier","prenom":"Sylvain","fil":"l","r":7,"x":0,"annexe":1,"vivant":1},
  "gueleonore": {"nom":"Guillemarre","prenom":"Eléonore","fil":"l","r":8,"x":0,"annexe":1,"vivant":1},
  "gunathan": {"nom":"Guillemarre","prenom":"Nathan","fil":"l","r":8,"x":0,"annexe":1,"vivant":1},
  "guleni": {"nom":"Acet","prenom":"Leni","fil":"l","r":8,"x":0,"annexe":1,"vivant":1},
  "guleonard": {"nom":"Regnault","prenom":"Léonard","fil":"l","r":8,"x":0,"annexe":1,"vivant":1},
  "gumaxime": {"nom":"Lavaine","prenom":"Maxime","fil":"l","r":8,"x":0,"annexe":1,"vivant":1},
  "guclement": {"nom":"Lavaine","prenom":"Clément","fil":"l","r":8,"x":0,"annexe":1,"vivant":1},
  "gujuliette": {"nom":"Lavaine","prenom":"Juliette","fil":"l","r":8,"x":0,"annexe":1,"vivant":1},
  "guantoine": {"nom":"Desportes","prenom":"Antoine","fil":"l","r":8,"x":0,"annexe":1,"vivant":1},
  "gumanon": {"nom":"?","prenom":"Manon","fil":"l","r":8,"x":0,"annexe":1,"vivant":1},
  "gutony": {"nom":"Scinacori","prenom":"Tony","fil":"l","r":8,"x":0,"annexe":1,"vivant":1},
  "gujean": {"nom":"Guillemarre","prenom":"Jean","fil":"l","r":-2,"x":0,"annexe":1,"src":["guillemarre"],"racine":1},
  "gulorette": {"nom":"Lorette","prenom":"Jacqueline","fil":"l","r":-2,"x":0,"annexe":1,"src":["guillemarre"],"racine":1},
  "gufgirard": {"nom":"Girard","prenom":"François","fil":"l","r":-2,"x":0,"annexe":1,"src":["guillemarre"],"racine":1},
  "gulef": {"nom":"Le F…","prenom":"Michelle","fil":"l","r":-2,"x":0,"annexe":1,"doute":"son nom de famille, qui se lit mal sur l'arbre de la famille","src":["guillemarre"],"racine":1},
  "gudenis": {"nom":"Houllier","prenom":"Denis","fil":"l","r":-2,"x":0,"annexe":1,"notes":["Marchand."],"src":["guillemarre"],"racine":1},
  "guyvon": {"nom":"Yvon","prenom":"Élisabeth","fil":"l","r":-2,"x":0,"annexe":1,"src":["guillemarre"],"racine":1},
  "gupcroise": {"nom":"Croisé","prenom":"Pierre","fil":"l","r":-2,"x":0,"annexe":1,"src":["guillemarre"],"racine":1},
  "guboutin": {"nom":"Boutin","prenom":"Marie Magdelaine","fil":"l","r":-2,"x":0,"annexe":1,"notes":["De Vatierville."],"src":["guillemarre"],"racine":1},
  "gujpetit": {"nom":"Petit","prenom":"Jean","fil":"l","r":-1,"x":0,"annexe":1,"src":["guillemarre"],"racine":1},
  "gulaforce": {"nom":"Laforce","prenom":"Marie Marguerite","fil":"l","r":-1,"x":0,"annexe":1,"src":["guillemarre"],"racine":1},
  "guleduquesnoy": {"nom":"Duquesnoy","prenom":"Louis Eugène","fil":"l","r":2,"x":0,"annexe":1,"src":["guillemarre"]},
  "gulallemand": {"nom":"Lallemand","prenom":"Marie Valentine","fil":"l","r":2,"x":0,"annexe":1,"src":["guillemarre"]},
  "flaunay": {"nom":"Launay","prenom":"François","fil":"v","r":2,"x":0,"annexe":1,"notes":["Le père de Marceline, l'épouse de Victor Vaugoude."],"hors":1},
  "poirier": {"nom":"Poirier","prenom":"Marie","fil":"v","r":2,"x":0,"annexe":1,"notes":["La mère de Marceline, l'épouse de Victor Vaugoude."],"hors":1},
  "jclemiere": {"nom":"Le Mière","prenom":"Jean Claude","complet":"Jean Claude Henri","fil":"l","r":5,"x":-1270,"src":["actes","paris","geneaLM"],"n":["28/02/1910","Paris 17e"],"d":["16/03/1975","Versailles"],"notes":["Des arbres en ligne lui donnent huit enfants."],"trouve":[["L'acte de décès de son fils Pascal le nomme, avec sa femme Cécile Coste : c'est lui qui a permis de remonter.","actes"],["Son acte de naissance : né le 28 février 1910 à sept heures du soir, 55 rue Cardinet, fils d'Auguste Pierre Alexis Le Mière, 38 ans, ingénieur, et d'Andrée Marie Renée Blot, 24 ans. Son grand-père Henri Blot est témoin. La marge donne son mariage à Lacenas et sa mort à Versailles le 16 mars 1975.","paris"]],"actes":[["Naissance de Jean Claude Henri Le Mière, 28 février 1910, Paris 17e","Archives de Paris, 17N 234, vue 2, acte n° 536","https://archives.paris.fr/_recherche-images/show/432998/image/310119/1/pct:0,0,52,100/1400,/0/default.jpg"]]},
  "coste": {"nom":"Coste","prenom":"Cécile","complet":"Cécile Marie Louise Stéphane","fil":"l","r":5,"x":-1100,"src":["actes","geneaCo","rhone","insee"],"n":["6/10/1912","New York (États-Unis)"],"d":["15/10/2000","Versailles"],"trouve":[["Le registre des naissances de Lacenas ne connaît qu'un enfant Coste entre 1903 et 1912 : Stéphane, né le 9 octobre 1910, sans doute son frère.","rhone"],["Le fichier des décès la dit née à New York le 6 octobre 1912 et morte à Versailles le 15 octobre 2000. C'est pourquoi elle n'est dans aucun registre de Lacenas : ses parents vivaient alors aux États-Unis.","insee"]]},
  "lmauguste": {"nom":"Le Mière","prenom":"Auguste","fil":"l","r":4,"x":0,"annexe":1,"src":["manche","paris","geneaLM","mancheR"],"complet":"Auguste Pierre Alexis","n":["27/03/1871","La Haye-du-Puits (Manche)"],"notes":["Polytechnicien, officier d'artillerie, puis ingénieur. Il finit la Grande Guerre lieutenant-colonel."],"trouve":[["Né le 27 mars 1871 à La Haye-du-Puits, rue de Carentan, dans la maison de son grand-père maternel, le docteur Levesque. Ses parents habitent alors Sainteny, près de Carentan, où son père est percepteur.","manche"],["À son mariage, le 21 avril 1908, il est capitaine au 32e régiment d'artillerie, à Bourges ; il lui faut une permission militaire pour se marier. Deux ans plus tard, à la naissance de son fils, il est ingénieur et habite 55 rue Cardinet, à Paris.","paris"],["À vingt ans, il est étudiant à Paris. Le 19 octobre 1892, il s'engage pour trois ans à la mairie du 5e arrondissement : c'est la règle pour entrer à l'École polytechnique. Sa fiche le décrit : 1 m 62, sourcils châtains, yeux châtain clair, « nez de travers ».","mancheR"],["Il sort de Polytechnique dans l'artillerie : sous-lieutenant élève en 1894, lieutenant en 1896, capitaine le 24 décembre 1907. En février 1909, il prend un congé de trois ans — c'est le moment où on le retrouve ingénieur à Paris.","mancheR"],["Rappelé en août 1914, il est envoyé le 22 août 1915 à la Direction du matériel chimique de guerre, à Paris, et devient le 14 septembre l'adjoint du général qui la dirige : quatre mois après la première attaque au gaz, l'armée organise sa riposte et sa protection.","mancheR"],["Chevalier de la Légion d'honneur par décret du 13 janvier 1916, chef d'escadron le 5 juillet 1916, puis lieutenant-colonel. Démobilisé le 20 janvier 1919, il se retire à Paris, rue Cardinet.","mancheR"]],"doute":"on ne sait pas encore où ni quand il est mort ; son régiment en 1908 : le 32e d'artillerie d'après son acte de mariage, le 9e d'après sa fiche matricule","actes":[["Naissance d'Auguste Pierre Alexis Le Mière, 27 mars 1871, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1149, La Haye-du-Puits 1868-1872, vue 242, acte n° 128 de 1871"],["Fiche matricule d'Auguste Pierre Alexis Lemière, classe 1891","Archives départementales de la Manche, registres matricules, bureau de Saint-Lô, 1 R 3/66, vues 91 et 92, matricule n° 113"],["Mariage Le Mière × Blot, 21 avril 1908, Paris 17e","Archives de Paris, 17M 303, vue 29, acte n° 768","https://archives.paris.fr/_recherche-images/show/445239/image/322360/28/pct:48,0,52,100/1400,/0/default.jpg"],["Naissance de Jean Claude Henri Le Mière, 28 février 1910, Paris 17e","Archives de Paris, 17N 234, vue 2, acte n° 536","https://archives.paris.fr/_recherche-images/show/432998/image/310119/1/pct:0,0,52,100/1400,/0/default.jpg"]]},
  "blot": {"nom":"Blot","prenom":"Andrée","fil":"l","r":4,"x":0,"annexe":1,"src":["paris","yvelines","geneaLM"],"complet":"Andrée Marie Renée","n":["3/02/1886","Versailles"],"d":["7/05/1974","Versailles"],"trouve":[["Née 52 rue de la Paroisse, à Versailles, où son père est miroitier. En 1908, elle habite avec ses parents 9 rue Gounod, à Paris, et se marie à la mairie du 17e. Un contrat de mariage est signé chez Me Vingtain, notaire à Paris, le 16 avril 1908.","paris"],["Son acte de naissance porte en marge son mariage et sa mort, à Versailles, le 7 mai 1974.","yvelines"]],"actes":[["Naissance d'Andrée Marie Renée Blot, 3 février 1886, Versailles","Archives départementales des Yvelines, 4E 5193, vue 23, acte n° 128"],["Mariage Le Mière × Blot, 21 avril 1908, Paris 17e","Archives de Paris, 17M 303, vue 29, acte n° 768","https://archives.paris.fr/_recherche-images/show/445239/image/322360/28/pct:48,0,52,100/1400,/0/default.jpg"],["Naissance de Jean Claude Henri Le Mière, 28 février 1910, Paris 17e","Archives de Paris, 17N 234, vue 2, acte n° 536","https://archives.paris.fr/_recherche-images/show/432998/image/310119/1/pct:0,0,52,100/1400,/0/default.jpg"]]},
  "phennesen": {"nom":"Hennesen","prenom":"Pierre","fil":"b","r":-1,"x":0,"annexe":1,"racine":1,"src":["geneaH"]},
  "mrdomissy": {"nom":"Domissy","prenom":"Marie Reine","fil":"b","r":-1,"x":0,"annexe":1,"racine":1,"src":["geneaH"]},
  "fcoste": {"nom":"Coste","prenom":"François","fil":"l","r":4,"x":0,"annexe":1,"src":["rhone","geneaCo","rhoneR"],"complet":"François Louis Marie Régis","n":["16/06/1879","Lyon 3e"],"notes":["Employé de soieries à Lyon en 1909. Exempté de service militaire, il s'engage pourtant dès août 1914, comme interprète d'anglais."],"doute":"on ne sait pas encore où ni quand il est mort","trouve":[["À son mariage, le 7 décembre 1909, il a trente ans et habite 2 rue Duroc, à Lyon, avec sa mère. Son oncle Louis Coste, ancien notaire à Saint-Étienne, est témoin. Un contrat de mariage est signé la veille chez deux notaires, à Villefranche et à Lyon.","rhone"],["À vingt ans, il est employé et vit chez ses parents à Villeurbanne, 54 chemin Saint-Antoine : 1 m 68, cheveux châtains, yeux marron, nez aquilin. L'armée ne veut pas de lui : ajourné pour « faiblesse » en 1900 et 1901, exempté en 1902 pour une bronchite.","rhoneR"],["Le 10 août 1914, une semaine après la déclaration de guerre, il s'engage quand même, à la mairie du 1er arrondissement de Lyon, « pour la durée de la guerre » : il est pris au 140e régiment d'infanterie comme interprète d'anglais. Il passe au 19e escadron du train en octobre 1915, devient brigadier le 1er septembre 1918 et rentre le 6 février 1919.","rhoneR"],["Après la guerre, il ne retourne pas à Lyon : en avril 1919, puis en mai 1923, sa fiche le note à Versailles, 71 bis boulevard de la Reine.","rhoneR"]],"actes":[["Fiche matricule de François Louis Marie Régis Coste, classe 1899","Archives du Rhône, registres matricules, Lyon Central, 1 RP 1018, vue 370, matricule n° 723"],["Mariage Coste × Germain de Montauzan, 7 décembre 1909, Lacenas","Archives du Rhône, 4E 12687, vues 3 et 4, acte n° 3"]]},
  "montauzan": {"nom":"Germain de Montauzan","prenom":"Raymonde","fil":"l","r":4,"x":0,"annexe":1,"src":["rhone","geneaMo"],"complet":"Marie Raymonde","n":["8/04/1881","Lacenas (Rhône)"],"d":["4/06/1970","Versailles"],"trouve":[["Née le 8 avril 1881 à six heures du matin, au lieu de Montauzan, à Lacenas : c'est la maison qui a donné son nom à la famille. Son père, qui la déclare, a cinquante-six ans.","rhone"],["La marge de son acte de naissance donne son mariage, le 7 décembre 1909, et sa mort à Versailles le 4 juin 1970.","rhone"]],"actes":[["Naissance de Marie Raymonde Germain de Montauzan, 8 avril 1881, Lacenas","Archives du Rhône, 4E 6473, vue 3, acte n° 5"],["Mariage Coste × Germain de Montauzan, 7 décembre 1909, Lacenas","Archives du Rhône, 4E 12687, vues 3 et 4, acte n° 3"]]},
  "gmstephane": {"nom":"Germain de Montauzan","prenom":"Stéphane","fil":"l","r":3,"x":0,"annexe":1,"src":["geneaMo","geneaGm","rhone"],"complet":"Claude Étienne Eugène Philippe Stéphane","n":["15/07/1824","Lacenas (Rhône)"],"d":["23/03/1911","Lacenas (Rhône)"],"trouve":[["Plusieurs arbres en ligne concordent : il est le fils de Philippe Germain de Montauzan et d'Amélie Poidebard. Son frère aîné, Philippe, est notaire à Saint-Étienne.","geneaGm"],["Sa fille Marie Amélie épouse son cousin germain Camille Germain de Montauzan, ingénieur des mines et archéologue.","wikiGm"],["En 1881, à cinquante-six ans, il déclare lui-même la naissance de sa fille Marie Raymonde ; en 1909, à quatre-vingt-quatre ans, il consent à son mariage.","rhone"]],"actes":[["Naissance de Marie Raymonde Germain de Montauzan, 8 avril 1881, Lacenas","Archives du Rhône, 4E 6473, vue 3, acte n° 5"],["Mariage Coste × Germain de Montauzan, 7 décembre 1909, Lacenas","Archives du Rhône, 4E 12687, vues 3 et 4, acte n° 3"]]},
  "dugas": {"nom":"Dugas du Villard","prenom":"Antonie","fil":"l","r":3,"x":0,"annexe":1,"src":["geneaMo","geneaDu","rhone"],"complet":"Marie Antoinette, dite Antonie","n":["10/02/1841","Sainte-Sigolène (Haute-Loire)"],"d":["13/02/1896","Lacenas (Rhône)"],"doute":"le jour de sa naissance : le 10 ou le 12 février 1841, selon les arbres en ligne","trouve":[["Un arbre en ligne la fait naître au château du Villard. Elle se marie à 25 ans, avec un homme de 42 ans.","geneaDu"],["L'acte de mariage de sa fille, en 1909, la dit morte à Lacenas le 13 février 1896.","rhone"]],"actes":[["Naissance de Marie Raymonde Germain de Montauzan, 8 avril 1881, Lacenas","Archives du Rhône, 4E 6473, vue 3, acte n° 5"],["Mariage Coste × Germain de Montauzan, 7 décembre 1909, Lacenas","Archives du Rhône, 4E 12687, vues 3 et 4, acte n° 3"]]},
  "gmphilippe2": {"nom":"Germain de Montauzan","prenom":"Philippe","fil":"l","r":2,"x":0,"annexe":1,"src":["geneaGm","wikiGm"],"complet":"Jean-Baptiste Philippe","n":["1787"],"d":["1862"],"notes":["Maire de Lacenas, négociant et propriétaire."],"trouve":[["Sa sœur épouse le frère de Pauline Jaricot.","wikiGm"],["Il se marie deux fois : Amélie Poidebard est sa seconde femme.","geneaGm"]]},
  "poidebard": {"nom":"Poidebard","prenom":"Amélie","fil":"l","r":2,"x":0,"annexe":1,"src":["geneaGm"],"complet":"Jeanne Marie Joséphine Amélie","n":["28/01/1806"],"d":["1867","Lacenas (Rhône)"],"notes":["D'après ces dates, elle se marie à 16 ans."]},
  "gmphilippe1": {"nom":"Germain de Montauzan","prenom":"Philippe","fil":"l","r":1,"x":0,"annexe":1,"src":["geneaGm"],"n":["1746"],"d":["1811"],"trouve":[["Avant lui, un autre Philippe (1707-1781), bourgeois de Lyon, achète le fief de Montauzan, qui donne son nom à la famille. La famille se rattache à Jean Germain (1560-1632), bourgeois de Lacenas. Aucune des pages lues ne dit le lien exact avec eux.","wikiGm"]]},
  "gourd": {"nom":"Gourd","prenom":"Étiennette","fil":"l","r":1,"x":0,"annexe":1,"src":["geneaGm"]},
  "duzenon": {"nom":"Dugas du Villard","prenom":"Zénon","fil":"l","r":2,"x":0,"annexe":1,"src":["geneaDu"],"complet":"Polyeucte Zénon","n":["15/05/1804","Sainte-Sigolène (Haute-Loire)"],"d":["8/10/1855","Sainte-Sigolène (Haute-Loire)"],"notes":["Baron du Villard."]},
  "layvillere": {"nom":"Humbert de Layvillère","prenom":"Alexandrine","fil":"l","r":2,"x":0,"annexe":1,"src":["geneaDu"],"complet":"Marie Antoinette Alexandrine","n":["1806"],"d":["1887"],"doute":"son année de naissance : 1806 dans la plupart des arbres en ligne, vers 1815 dans un autre"},
  "ducamille": {"nom":"Dugas du Villard","prenom":"Camille","fil":"l","r":1,"x":0,"annexe":1,"src":["geneaDu"],"complet":"Camille Catherin","n":["1774"],"d":["1860"],"notes":["Baron du Villard."]},
  "jacquet": {"nom":"Jacquet du Chaillou","prenom":"Jacqueline","fil":"l","r":1,"x":0,"annexe":1,"src":["geneaDu"],"complet":"Jacqueline Émilande","n":["1777"],"doute":"son année de naissance : 1777 ou vers 1780, selon les arbres en ligne"},
  "dujacques": {"nom":"Dugas du Villard","prenom":"Jacques","fil":"l","r":0,"x":0,"annexe":1,"src":["geneaDu"],"n":["1731"],"d":["1817"],"notes":["Seigneur du Villard."]},
  "regnault": {"nom":"Regnault","prenom":"Élisabeth","fil":"l","r":0,"x":0,"annexe":1,"src":["geneaDu"]},
  "abbeeugene": {"nom":"Ceccaldi","prenom":"Eugène Séraphin","fil":"b","r":3,"x":0,"annexe":1,"complet":"Eugène Séraphin, abbé","src":["papiersC","renaissance"],"n":["vers 1832"],"d":["26/10/1912","Paris 17e"],"figure":["Le missionnaire des Amériques","Prêtre corse, il part jeune prêcher aux Antilles et en Colombie. Revenu au pays, il élève ses deux neveux et sa nièce, orphelins."],"notes":["Frère de Jean Thomas. En mars 1871, le testament de leur oncle le dit « actuellement en Amérique ».","En 1906 et 1907, il est desservant de Campana, en Corse. Il y fait dresser les actes de notoriété qui tiennent lieu d'acte de naissance à Philippe et à Livie.","Il meurt à 80 ans à Paris, dans le 17e arrondissement. Il appartenait au clergé de Saint-Augustin : ses obsèques y sont célébrées le 29 octobre 1912, et il est inhumé au cimetière de Saint-Ouen.","Sa carte de visite porte : « Eugène S. Ceccaldi, curé »."],"trouve":[["« Il quitta, jeune encore, le clergé corse pour aller semer la parole divine dans les deux Amériques, et particulièrement dans les Antilles et en Colombie », écrit « La Renaissance de la Corse » le 31 octobre 1912. Revenu en Corse, il consacre sa vie « à l'éducation de ses deux neveux et de sa nièce ».","renaissance"],["En avril 1916, Eugène écrit à Livie que Philippe était « le plus aimé de l'oncle ».","papiersC"]],"doute":"son année de naissance, déduite de son âge au décès"},
  "tpicat": {"nom":"Picat","prenom":"Théodore","fil":"b","r":2,"x":0,"annexe":1,"src":["papiersC"],"d":["avant 1914"],"notes":["Père d'Hortense. On ne le connaît que par sa veuve, nommée au faire-part de 1914."],"doute":"son nom, en partie déchiré sur le faire-part : on lit « Madame Veuve Théodore P…AT »"},
  "mmepicat": {"nom":"Picat","prenom":"Madame","fil":"b","r":2,"x":0,"annexe":1,"src":["papiersC"],"notes":["Mère d'Hortense. Elle vit encore en août 1914 : le faire-part de son petit-fils Charles la nomme « Madame Veuve Théodore Picat »."],"doute":"son prénom et son nom de naissance, que le faire-part ne donne pas : Picat est le nom de son mari"},
  "charlesm": {"nom":"Mermet","prenom":"Charles","fil":"b","r":4,"x":0,"annexe":1,"src":["papiersC","mdh","dromeR"],"n":["23/07/1895","Romans (Drôme)"],"d":["13/08/1914","col de Sainte-Marie (Vosges)"],"figure":["Tué à 19 ans","Soldat au 75e de ligne, il tombe au col de Sainte-Marie, en Alsace, le 13 août 1914. La guerre a dix jours."],"notes":["Frère cadet de Félix.","Le faire-part, imprimé à Romans, est envoyé par sa mère, sa grand-mère Picat, sa sœur Félicie et son beau-frère Goguet, ses frères Théodore et Félix.","Mécanicien. Engagé volontaire à dix-huit ans."],"doute":"le jour de sa naissance : le 23 juillet d'après la base, mais le chiffre écrit sur la fiche peut se lire 28 ; sa fiche matricule se lit plutôt « 28 juillet 1895 » ; la citation de 1921 date sa mort du 22 août, la fiche et la base des Morts pour la France du 13","complet":"Charles Élie","trouve":[["Soldat de 2e classe au 75e régiment d'infanterie, classe 1913, il est « tué à l'ennemi » au col de Sainte-Marie le 13 août 1914, dix jours après la déclaration de guerre. Il avait dix-neuf ans. Son décès est transcrit à Romans le 3 juillet 1915.","mdh"],["Il n'a pas attendu son tour : le 2 août 1913, à dix-huit ans, il s'engage pour trois ans à la mairie de Romans, au 75e régiment d'infanterie. Mécanicien, 1 m 63, les yeux gris-bleu. Il part aux armées le 5 août 1914 et tombe huit jours plus tard, « le 13 août 1914 à 9 h du matin, tué à l'ennemi au combat du col de Sainte-Marie ».","dromeR"],["Sa mère reçoit un secours de 150 francs en mai 1915. En 1921, la Médaille militaire lui est donnée à titre posthume, avec la Croix de guerre : « Brave soldat. Glorieusement tué […] au col de Sainte-Marie-aux-Mines. »","dromeR"]],"actes":[["Fiche « Mort pour la France » de Charles Élie Mermet, 13 août 1914","Mémoire des hommes (ministère des Armées), base des Morts pour la France de 1914-1918","https://www.memoiredeshommes.defense.gouv.fr/_recherche-images/show/5597559/image/6166730/0/full/full/0/default.jpg"],["Fiche matricule de Charles Élie Mermet, engagé volontaire de 1913","Archives de la Drôme, registres matricules, bureau de Romans, 1 R 331, vue 872, matricule n° 1427"]]},
  "lcsanson": {"nom":"Sanson","prenom":"Louis","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"n":["1747"],"d":["18/01/1795","Varengeville-sur-Mer (Seine-Maritime)"],"complet":"Louis Charles Adrien","trouve":[["L'acte de décès de son fils, en 1841, donne ses trois prénoms : Louis Charles Adrien. Il est mort à Varengeville.","seinemaritime"],["Mort à Varengeville le 29 nivôse an III (18 janvier 1795), d'après l'acte de mariage de son fils. Les copies d'écran d'un arbre en ligne donnaient 1809 : c'est l'année de la mort de sa femme.","seinemaritime"]],"actes":[["Mariage d'Antoine Louis Sanson et Catherine Voisin, Herbouville, 22 janvier 1822","Archives de la Seine-Maritime, état civil d'Herbouville (aujourd'hui Saint-Ouen-le-Mauger), registre de 1820-1823, premier feuillet de 1822"],["Décès d'Antoine Louis Sanson, Varengeville, 5 mars 1841","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1840-1841, acte n° 9 de 1841"]]},
  "losme": {"nom":"Losme","prenom":"Marie","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"d":["10/12/1809","Varengeville-sur-Mer (Seine-Maritime)"],"doute":"son nom et ses prénoms : « Marie Cath… Losme » sur la copie d'écran d'un arbre en ligne, coupée ; l'acte de mariage de son fils, en 1822, écrit « Catherine Lomé »","trouve":[["L'acte de décès de son fils, en 1841, l'appelle Catherine et la dit morte à Varengeville.","seinemaritime"],["Morte à Varengeville le 10 décembre 1809, d'après l'acte de mariage de son fils, qui l'appelle Catherine Lomé. Les copies d'écran d'un arbre en ligne donnaient 1795 : c'est l'année de la mort de son mari.","seinemaritime"]],"actes":[["Mariage d'Antoine Louis Sanson et Catherine Voisin, Herbouville, 22 janvier 1822","Archives de la Seine-Maritime, état civil d'Herbouville (aujourd'hui Saint-Ouen-le-Mauger), registre de 1820-1823, premier feuillet de 1822"],["Décès d'Antoine Louis Sanson, Varengeville, 5 mars 1841","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1840-1841, acte n° 9 de 1841"]]},
  "nvoisin": {"nom":"Voisin","prenom":"Nicolas","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"d":["entre 1822 et 1839"],"trouve":[["En 1839, à la mort de sa fille Catherine, il est déjà mort. La famille vient de Crasville-la-Rocquefort ; son fils Nicolas est cultivateur à La Chaussée.","seinemaritime"],["En janvier 1822, cultivateur à Crasville-la-Rocquefort, il vient à Herbouville consentir au mariage de sa fille Catherine.","seinemaritime"]],"notes":["Cultivateur à Crasville-la-Rocquefort, dans le pays de Caux."],"actes":[["Mariage d'Antoine Louis Sanson et Catherine Voisin, Herbouville, 22 janvier 1822","Archives de la Seine-Maritime, état civil d'Herbouville (aujourd'hui Saint-Ouen-le-Mauger), registre de 1820-1823, premier feuillet de 1822"],["Décès de Catherine Voisin, Varengeville, 2 septembre 1839","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1839, acte n° 30"]]},
  "folenfant": {"nom":"Folenfant","prenom":"Catherine","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"complet":"Catherine Angélique Rose","d":["entre 1822 et 1839"],"trouve":[["L'acte de décès de sa fille, en 1839, donne ses trois prénoms : Catherine Angélique Rose. Le nom y est écrit Follenfant. Elle est déjà morte.","seinemaritime"],["En janvier 1822, elle vit à Crasville-la-Rocquefort avec son mari.","seinemaritime"]],"actes":[["Mariage d'Antoine Louis Sanson et Catherine Voisin, Herbouville, 22 janvier 1822","Archives de la Seine-Maritime, état civil d'Herbouville (aujourd'hui Saint-Ouen-le-Mauger), registre de 1820-1823, premier feuillet de 1822"],["Décès de Catherine Voisin, Varengeville, 2 septembre 1839","Archives de la Seine-Maritime, état civil de Varengeville-sur-Mer, registre de 1839, acte n° 30"]]},
  "jffoure": {"nom":"Fouré","prenom":"Jean François","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"d":["avant 1829"],"notes":["Cordier à Saint-Martin-en-Campagne."],"trouve":[["L'acte de mariage de son fils, en 1829, le dit mort et « pratiquant l'état de cordier » à Saint-Martin-en-Campagne, dont lui et sa femme sont originaires.","seinemaritime"]],"actes":[["Mariage de Jean Louis Fouré et Rose Émélie Gréboval, Étran, 1er mai 1829","Archives de la Seine-Maritime, état civil d'Étran (aujourd'hui Martin-Église), 4 E 520, registre de 1825-1829, derniers actes de 1829"],["Décès de Jean Louis Fouré, Dieppe, 5 juin 1878","Archives de la Seine-Maritime, état civil de Dieppe, décès de 1878, acte n° 272"]]},
  "benet": {"nom":"Benet","prenom":"Marie Madeleine","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"d":["avant 1829"],"notes":["De Saint-Martin-en-Campagne, comme son mari, cordier."],"trouve":[["L'acte de mariage de son fils, en 1829, la dit morte et originaire de Saint-Martin-en-Campagne.","seinemaritime"]],"actes":[["Mariage de Jean Louis Fouré et Rose Émélie Gréboval, Étran, 1er mai 1829","Archives de la Seine-Maritime, état civil d'Étran (aujourd'hui Martin-Église), 4 E 520, registre de 1825-1829, derniers actes de 1829"],["Décès de Jean Louis Fouré, Dieppe, 5 juin 1878","Archives de la Seine-Maritime, état civil de Dieppe, décès de 1878, acte n° 272"]]},
  "lagreboval": {"nom":"Gréboval","prenom":"Louis","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"complet":"Louis Augustin","n":["vers 1771"],"d":["entre 1829 et 1869"],"notes":["Cultivateur à Étran, aux portes de Dieppe."],"trouve":[["En mai 1829, cultivateur à Étran, cinquante-huit ans, il est le premier témoin du mariage de sa fille. Son fils, Louis Augustin comme lui, vingt-quatre ans, cultive avec lui.","seinemaritime"]],"actes":[["Mariage de Jean Louis Fouré et Rose Émélie Gréboval, Étran, 1er mai 1829","Archives de la Seine-Maritime, état civil d'Étran (aujourd'hui Martin-Église), 4 E 520, registre de 1825-1829, derniers actes de 1829"],["Décès de Rose Émélie Gréboval, Dieppe, 22 juin 1869","Archives de la Seine-Maritime, état civil de Dieppe, 4 E 5015, décès de 1869, acte n° 357"]]},
  "binet": {"nom":"Binet","prenom":"Marie","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"complet":"Marie Françoise","d":["entre 1829 et 1869"],"trouve":[["En mai 1829, elle vit à Étran avec son mari ; leur fille Rose Émélie demeure chez eux jusqu'à son mariage.","seinemaritime"],["L'acte de décès de sa fille, en 1869, écrit lisiblement son nom : Marie Françoise Binet.","seinemaritime"]],"actes":[["Mariage de Jean Louis Fouré et Rose Émélie Gréboval, Étran, 1er mai 1829","Archives de la Seine-Maritime, état civil d'Étran (aujourd'hui Martin-Église), 4 E 520, registre de 1825-1829, derniers actes de 1829"],["Décès de Rose Émélie Gréboval, Dieppe, 22 juin 1869","Archives de la Seine-Maritime, état civil de Dieppe, 4 E 5015, décès de 1869, acte n° 357"]]},
  "pejoutel": {"nom":"Joutel","prenom":"Pierre","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"n":["1757"],"d":["1830"],"complet":"Pierre Étienne","notes":["Cultivateur à Bernières, près de Bolbec."],"trouve":[["En octobre 1827, cultivateur à Bernières, il consent au mariage de son fils Jean Baptiste Édouard. L'acte donne ses deux prénoms, Pierre Étienne ; un fils aîné les porte aussi.","seinemaritime"],["Le 4 floréal an XI (24 avril 1803), il déclare à la mairie de Bernières la naissance de son fils Jean Baptiste Édouard et signe « Pierre Joutel ».","seinemaritime"]],"actes":[["Naissance de Jean Baptiste Édouard Joutel, Bernières, 4 floréal an XI (24 avril 1803)","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7978, registre de l'an XI"],["Mariage de Jean Baptiste Édouard Joutel et Victoire Françoise Varin, Bernières, 20 octobre 1827","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7979, registre de 1823-1829, acte du 20 octobre 1827"]]},
  "auvray": {"nom":"Auvray","prenom":"Marie Anne","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"n":["1763"],"d":["après 1827"],"trouve":[["Elle vit à Bernières en octobre 1827, au mariage de son fils.","seinemaritime"],["Elle met au monde Jean Baptiste Édouard à Bernières le 4 floréal an XI (24 avril 1803) ; elle a alors une quarantaine d'années.","seinemaritime"]],"actes":[["Naissance de Jean Baptiste Édouard Joutel, Bernières, 4 floréal an XI (24 avril 1803)","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7978, registre de l'an XI"],["Mariage de Jean Baptiste Édouard Joutel et Victoire Françoise Varin, Bernières, 20 octobre 1827","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7979, registre de 1823-1829, acte du 20 octobre 1827"]]},
  "npvarin": {"nom":"Varin","prenom":"Nicolas","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"n":["1754"],"d":["avant 1827"],"doute":"l'ordre de ses prénoms : « Pierre Nicolas » dans l'acte de mariage de sa fille, en 1827 ; « Nicolas Pi… » sur la copie d'écran, coupée, d'un arbre en ligne","complet":"Pierre Nicolas","trouve":[["L'acte de mariage de sa fille Victoire, en 1827, le dit mort ; son acte de décès a été remis au maire de Bernières.","seinemaritime"]],"actes":[["Mariage de Jean Baptiste Édouard Joutel et Victoire Françoise Varin, Bernières, 20 octobre 1827","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7979, registre de 1823-1829, acte du 20 octobre 1827"]]},
  "quesnel": {"nom":"Quesnel","prenom":"Madeleine","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"n":["1770"],"complet":"Madeleine Jeanne","d":["après 1827"],"notes":["Cultivatrice à Bernières, veuve en 1827."],"trouve":[["En octobre 1827, veuve, cultivatrice à Bernières, elle consent au mariage de sa fille Victoire. L'acte donne ses deux prénoms, Madeleine Jeanne.","seinemaritime"]],"actes":[["Mariage de Jean Baptiste Édouard Joutel et Victoire Françoise Varin, Bernières, 20 octobre 1827","Archives de la Seine-Maritime, état civil de Bernières, 4 E 7979, registre de 1823-1829, acte du 20 octobre 1827"]]},
  "jnmassif": {"nom":"Massif","prenom":"Jacques","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"n":["vers 1775","Gruchet (Gruchet-le-Valasse, Seine-Maritime)"],"d":["entre 1849 et 1855"],"complet":"Jacques Noël","notes":["Cultivateur à Gruchet, où il est né, puis à Thiouville, dans le pays de Caux."],"trouve":[["L'acte de décès de son fils Ursin, en mars 1849, donne ses deux prénoms, Jacques Noël, et le dit cultivateur à Thiouville, encore en vie.","seinemaritime"],["Au mariage de son fils, en février 1832, il vit déjà à Thiouville avec sa femme.","seinemaritime"],["En septembre 1808, cultivateur à Gruchet, trente-trois ans, il déclare la naissance de son fils Ursin et signe « J. Massif fils » : son propre père vit donc encore.","seinemaritime"]],"actes":[["Naissance d'Ursin Jean Massif, Gruchet, 28 septembre 1808","Archives de la Seine-Maritime, état civil de Gruchet (Gruchet-le-Valasse), registre de 1808-1811, acte n° 61 de 1808"],["Mariage d'Ursin Jean Massif et Catherine Aglaé Frémont, Saint-Romain-de-Colbosc, 7 février 1832","Archives de la Seine-Maritime, état civil de Saint-Romain-de-Colbosc, 4 E 9655, registre de 1832, acte n° 23"],["Décès d'Ursin Jean Massif, Bolbec, 20 mars 1849","Archives de la Seine-Maritime, état civil de Bolbec, 4 E 8060, registre de 1849, décès n° 64"]]},
  "tocqueville": {"nom":"Tocqueville","prenom":"Marie","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"n":["vers 1785","Mélamare (Seine-Maritime)"],"d":["après 1855"],"notes":["Née à Mélamare, mariée aux Trois-Pierres, cultivatrice à Gruchet puis à Thiouville avec son mari."],"trouve":[["L'acte de décès de son fils Ursin, en mars 1849, écrit son nom en entier, Tocqueville, et la dit cultivatrice à Thiouville.","seinemaritime"],["L'acte de mariage de son fils, en 1832, la nomme lui aussi Marie Charlotte Tocqueville.","seinemaritime"],["L'acte de naissance de son fils Ursin, en 1808, la dit âgée de vingt-trois ans, née à Mélamare, mariée aux Trois-Pierres le 8 juillet 1806. Un Jean Baptiste Tocqueville, cultivateur aux Trois-Pierres, sans doute son frère, est témoin.","seinemaritime"]],"complet":"Marie Charlotte","actes":[["Naissance d'Ursin Jean Massif, Gruchet, 28 septembre 1808","Archives de la Seine-Maritime, état civil de Gruchet (Gruchet-le-Valasse), registre de 1808-1811, acte n° 61 de 1808"],["Mariage d'Ursin Jean Massif et Catherine Aglaé Frémont, Saint-Romain-de-Colbosc, 7 février 1832","Archives de la Seine-Maritime, état civil de Saint-Romain-de-Colbosc, 4 E 9655, registre de 1832, acte n° 23"],["Décès d'Ursin Jean Massif, Bolbec, 20 mars 1849","Archives de la Seine-Maritime, état civil de Bolbec, 4 E 8060, registre de 1849, décès n° 64"]]},
  "nwfremont": {"nom":"Fremont","prenom":"Nicolas","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"n":["1772"],"complet":"Nicolas Wandrille","d":["après 1832"],"notes":["Il vit de son revenu à Yvetot. Wandrille est un prénom du pays de Caux, celui du saint de l'abbaye voisine."],"trouve":[["L'acte de mariage de sa fille Aglaé, en 1832, donne ses deux prénoms, Nicolas Wandrille, et le dit « vivant de son revenu » à Yvetot, veuf.","seinemaritime"]],"actes":[["Mariage d'Ursin Jean Massif et Catherine Aglaé Frémont, Saint-Romain-de-Colbosc, 7 février 1832","Archives de la Seine-Maritime, état civil de Saint-Romain-de-Colbosc, 4 E 9655, registre de 1832, acte n° 23"]]},
  "osmont": {"nom":"Osmont","prenom":"Catherine","fil":"b","r":0,"x":0,"annexe":1,"src":["captures","seinemaritime"],"n":["1783"],"d":["avant 1832","Yvetot (Seine-Maritime)"],"doute":"la suite de son prénom, coupée sur la copie d'écran de l'arbre : « Catherine … » ; l'acte de mariage de sa fille écrit seulement Catherine","trouve":[["L'acte de mariage de sa fille, en 1832, la dit morte à Yvetot ; son acte de décès a été remis au maire. Un de ses frères tient une maison de commerce à Saint-Romain-de-Colbosc et emploie sa nièce.","seinemaritime"]],"actes":[["Mariage d'Ursin Jean Massif et Catherine Aglaé Frémont, Saint-Romain-de-Colbosc, 7 février 1832","Archives de la Seine-Maritime, état civil de Saint-Romain-de-Colbosc, 4 E 9655, registre de 1832, acte n° 23"]]},
  "jfoure": {"nom":"Fouré","prenom":"Jean","fil":"b","r":-1,"x":0,"annexe":1,"src":["captures"],"d":["avant 1789"]},
  "jolly": {"nom":"Jolly","prenom":"Marguerite","fil":"b","r":-1,"x":0,"annexe":1,"src":["captures"]},
  "jbenet": {"nom":"Benet","prenom":"Jacques","fil":"b","r":-1,"x":0,"annexe":1,"src":["captures"],"d":["avant 1789"]},
  "sadee": {"nom":"Sadee","prenom":"Marie Madeleine","fil":"b","r":-1,"x":0,"annexe":1,"src":["captures"]},
  "feliciem": {"nom":"Mermet","prenom":"Félicie","fil":"b","r":4,"x":0,"annexe":1,"src":["papiers","papiersC","tableauO"],"notes":["Sœur de Félix. Mariée à un Goguet : le faire-part de 1914 la nomme « Madame A. Goguet ».","Elle porte le prénom de sa grand-mère, Félicie Béranger.","Son mari s'appelle Amynthe Goguet. Le tableau de famille leur donne trois enfants : Marguerite (1902), Raymond (1903) et Amynthe (1908)."]},
  "theodorem": {"nom":"Mermet","prenom":"Théodore","fil":"b","r":4,"x":0,"annexe":1,"complet":"Théodore Pierre","src":["papiersC","captures","dromeR"],"n":["7/07/1885","Romans (Drôme)"],"d":["1948"],"notes":["Frère aîné de Félix, cité au faire-part de 1914.","Il se marie en 1920 avec Marthe Marie Pauline Ogier (1895-1951).","Mécanicien, puis « constructeur mécanicien »."],"doute":"ses dates et son mariage : ils viennent de deux arbres en ligne relevés à Romans en 2018, pas d'un acte","trouve":[["Né le 7 juillet 1885 à Romans. À vingt ans il est mécanicien à Levallois-Perret, près de Paris : 1 m 71, yeux bleus. Il fait son service au 4e régiment du génie de Grenoble (1905-1908) et en sort caporal.","dromeR"],["Rappelé le 4 août 1914, il part aux armées le jour même. Un an plus tard, le 2 août 1915, l'armée le renvoie en usine « travaillant pour la défense nationale » : à Villeurbanne en 1916, puis dans la maison Mermet en décembre 1918. Démobilisé le 12 avril 1919, il se retire à Romans.","dromeR"]],"actes":[["Fiche matricule de Théodore Pierre Mermet, classe 1905","Archives de la Drôme, registres matricules, bureau de Romans, 1 R 256, vue 285, matricule n° 174"]]},
  "bgranger": {"nom":"Granger","prenom":"Ernest Benjamin","fil":"m","r":2,"x":0,"annexe":1,"src":["paris","geneaGr"],"n":["21/06/1831","Paris (ancien 11e)"],"d":["avant 1898","Paris 14e"],"notes":["Lampiste en 1869, appareilleur de gaz en 1872. Il signe « E. Granger ».","Ses actes l'appellent tantôt Ernest Benjamin (1869), tantôt Benjamin Ernest (1872, 1898, 1905).","Veuf d'Émélie Lambert, morte à Paris 14e le 14 janvier 1869, il se remarie six mois plus tard."],"doute":"la date et le lieu de sa mort : un relevé place son décès à Paris 14e avant 1876, l'acte reste à lire","trouve":[["Son acte de mariage de 1869 donne sa naissance : Paris, ancien 11e arrondissement, le 21 juin 1831. Il habite alors 84 rue Constantine, dans le 14e, avec sa mère.","paris"],["Père de Maria Céleste. En avril 1872, il habite 21 rue Vandamme et vient lui-même déclarer sa fille à la mairie. En 1898, au mariage de celle-ci, il est mort.","paris"]],"actes":[["Mariage Granger × Seignot, 10 juillet 1869, Paris 20e","Archives de Paris, V4E 2467, vue 28, acte n° 493","https://archives.paris.fr/_recherche-images/show/367774/image/244897/27/pct:48,0,52,100/1400,/0/default.jpg"],["Naissance de Maria Céleste Granger, 17 avril 1872, Paris 14e","Archives de Paris, V4E 4368, vue 19, acte n° 1164","https://archives.paris.fr/_recherche-images/show/377985/image/255106/18/pct:0,0,52,100/1400,/0/default.jpg"]]},
  "seignot": {"nom":"Seignot","prenom":"Joséphine","fil":"m","r":2,"x":0,"annexe":1,"src":["paris"],"n":["8/03/1838","Biesles (Haute-Marne)"],"d":["2/12/1909","Paris 14e"],"doute":"l'année de sa mort, donnée par un relevé du cimetière du Montparnasse : l'acte reste à lire","trouve":[["Elle naît à Biesles, en Haute-Marne, le 8 mars 1838. À son mariage, elle habite 6 rue des Cascades, à Belleville. Elle jure que son nom, écrit Seignof ou Seignoff dans les actes de Biesles, est bien Seignot.","paris"],["Mère de Maria Céleste. Veuve, elle habite 88 rue Vercingétorix en 1898 ; elle consent au mariage de sa fille et signe « Seignot ». Elle vit encore quand sa fille meurt, en mars 1905.","paris"],["Un relevé du cimetière du Montparnasse la dit morte en 1909.","geneaGr"],["Elle meurt chez elle, 210 rue de Vanves, à trois heures du matin. Elle est enterrée deux jours plus tard au cimetière du Montparnasse.","paris"]],"notes":["Piqueuse de bottines à Belleville en 1869, rentière en 1898."],"actes":[["Mariage Granger × Seignot, 10 juillet 1869, Paris 20e","Archives de Paris, V4E 2467, vue 28, acte n° 493","https://archives.paris.fr/_recherche-images/show/367774/image/244897/27/pct:48,0,52,100/1400,/0/default.jpg"],["Décès de Joséphine Seignot, 2 décembre 1909, Paris 14e","Archives de Paris, 14D 242, vue 9, acte n° 5659","https://archives.paris.fr/_recherche-images/show/416655/image/293776/8/pct:0,0,52,100/1400,/0/default.jpg"]]},
  "cgaujal": {"nom":"Gaujal","prenom":"Camille","fil":"g","r":3,"x":0,"annexe":1,"complet":"Camille Louis","src":["paris","geneaGa"],"n":["21/02/1845","Albi (Tarn)"],"d":["7/04/1919","Nice"],"doute":"ses dates : elles viennent d'un arbre en ligne tenu par un descendant, pas encore d'actes relus par nous ; sa naissance est donnée le 20 ou le 21 février 1845","trouve":[["Père d'Henri Louis. Tailleur rue Mathurin-Régnier en 1881, il est dit « propriétaire » en 1905. En 1907, il est témoin à la naissance de son petit-fils Maurice.","paris"],["Né à Albi le 21 février 1845, il vit déjà à Paris quand il épouse à Nantes, le 27 juillet 1868, une tailleuse de vingt ans. Leur fille aînée, Marie Camille, naît à Paris en 1869.","geneaGa"],["Il serait mort à Nice le 7 avril 1919 et enterré au cimetière du Montparnasse le 15. Sa mère, Mélanie Anne Virginie Gaujal, serait née en 1826 et morte en 1856.","geneaGa"]],"notes":["Tailleur. Né rue de la Croix-Verte, à Albi, d'une mère de dix-huit ans ; son acte de naissance ne nomme pas de père : il porte le nom de sa mère.","Sa mère, Mélanie Gaujal, tailleuse rue du Séminaire à Albi, meurt avant le mariage de son fils, en 1868."],"actes":[["Naissance d'Henri Louis Gaujal, 14 mai 1881, Paris 15e","Archives de Paris, V4E 4618, vue 15, acte n° 1060","https://archives.paris.fr/_recherche-images/show/379339/image/256460/14/pct:48,0,52,100/1400,/0/default.jpg"]]},
  "leveque": {"nom":"Lévêque","prenom":"Modeste","fil":"g","r":3,"x":0,"annexe":1,"complet":"Modeste Jeanne Françoise","src":["paris"],"n":["7/05/1848","Nantes"],"doute":"sa naissance, reprise d'un arbre en ligne qui cite son acte de mariage, pas encore relu par nous ; son année de décès, reprise d'un arbre en ligne","trouve":[["Mère d'Henri Louis. Tailleuse comme son mari en 1881, elle signe « M. Lévêque » au mariage de son fils en 1905.","paris"],["Née à Nantes le 7 mai 1848, fille d'un marinier de la Loire. À son mariage, elle habite rue de la Barrière-de-Couëron.","geneaGa"]],"d":["1932"],"actes":[["Naissance d'Henri Louis Gaujal, 14 mai 1881, Paris 15e","Archives de Paris, V4E 4618, vue 15, acte n° 1060","https://archives.paris.fr/_recherche-images/show/379339/image/256460/14/pct:48,0,52,100/1400,/0/default.jpg"]]},
  "bgranger0": {"nom":"Granger","prenom":"Benjamin","fil":"m","r":1,"x":0,"annexe":1,"src":["paris","geneaGr"],"d":["avant 1869","Paris 14e"],"doute":"tout le reste : un relevé le marie à Céleste Lenoble en 1820, paroisse Notre-Dame de Bonne-Nouvelle, à Paris","trouve":[["Père d'Ernest Benjamin. On ne le connaît que par l'acte de mariage de son fils, en 1869 : il est mort dans le 14e arrondissement.","paris"]]},
  "lenoble": {"nom":"Lenoble","prenom":"Céleste","fil":"m","r":1,"x":0,"annexe":1,"src":["paris"],"n":["vers 1794"],"d":["après 1869"],"doute":"son année de naissance (75 ans en juillet 1869)","trouve":[["Mère d'Ernest Benjamin. Veuve et rentière, elle vit chez son fils, 84 rue Constantine, et vient consentir à son mariage en 1869. Elle ne sait pas signer.","paris"],["C'est sans doute d'elle que sa petite-fille Maria Céleste tient son deuxième prénom.","paris"]]},
  "nseignot": {"nom":"Seignot","prenom":"Nicolas","fil":"m","r":1,"x":0,"annexe":1,"src":["paris"],"d":["après 1869"],"notes":["Tailleur de pierres à Biesles, en Haute-Marne. Son nom s'y écrit aussi Seignof ou Seignoff."],"trouve":[["Père de Joséphine. En 1869, il vit toujours à Biesles et consent au mariage de sa fille par un acte passé chez Me Barbier, notaire à Nogent.","paris"]]},
  "mdets": {"nom":"Diot","prenom":"Marie","fil":"m","r":1,"x":0,"annexe":1,"src":["paris"],"d":["avant 1869","Biesles (Haute-Marne)"],"trouve":[["Mère de Joséphine, morte à Biesles avant le mariage de sa fille.","paris"],["Son nom est écrit nettement « Diot » dans l'acte de décès de sa fille, en 1909. L'acte de mariage de 1869, mal lisible, nous avait d'abord fait lire « Dets ».","paris"]]},
  "fleveque": {"nom":"Lévêque","prenom":"François","fil":"g","r":2,"x":0,"annexe":1,"src":["geneaGa"],"d":["avant 1868","Nantes"],"notes":["Marinier à Nantes."],"doute":"tout vient d'un arbre en ligne qui cite l'acte de mariage de sa fille, pas encore relu par nous","trouve":[["Père de Modeste, mort avant le mariage de sa fille.","geneaGa"]]},
  "pridel": {"nom":"Pridel","prenom":"Modeste","fil":"g","r":2,"x":0,"annexe":1,"src":["geneaGa"],"n":["vers 1817"],"d":["après 1868"],"notes":["Journalière à Nantes."],"doute":"tout vient d'un arbre en ligne qui cite l'acte de mariage de sa fille, pas encore relu par nous","trouve":[["Mère de Modeste, à qui elle donne son prénom. Elle a 51 ans et assiste au mariage de sa fille en 1868.","geneaGa"]]},
  "jeanlq": {"nom":"Lequiller","prenom":"Jean","fil":"l","r":5,"x":0,"annexe":1,"src":["dit","insee","yvelines","somme"],"notes":["La famille le disait né à Saint-Cyr-l'École : son acte de naissance y est."],"complet":"Jean Raymond","n":["13/08/1916","Saint-Cyr-l'École"],"d":["4/12/1973","Oxford (Royaume-Uni)"],"trouve":[["Né le 13 août 1916 à quatre heures du soir, 2 rue Saint-Louis, à Saint-Cyr-l'École. Son père, capitaine, y est en garnison ; ses parents habitent d'ordinaire Paris, 12 rue Dupont-de-l'Eure. La marge dit qu'il est mort à Oxford le 4 décembre 1973 ; l'acte a été dressé au consulat de France à Londres.","yvelines"],["Le fichier des décès donne les mêmes dates.","insee"],["Saint-Cyr-l'École n'est pas un hasard : son père, mobilisé, y sert depuis août 1914 à la station-magasin de l'armée.","somme"]],"actes":[["Naissance de Jean Raymond Lequiller, 13 août 1916, Saint-Cyr-l'École","Archives départementales des Yvelines, 4E 7297, vue 15, acte n° 34"]]},
  "deniseblack": {"nom":"Black","prenom":"Denise","fil":"l","r":5,"x":0,"annexe":1,"src":["dit","insee","gro","familysearch"],"notes":["La famille la disait née à Londres : le fichier des décès le confirme, et la famille a reconnu la personne."],"complet":"Denise Rose Mary","n":["16/01/1926","Londres (Kensington)"],"d":["1/12/2001","Louveciennes"],"trouve":[["Le fichier des décès connaît une Denise Rose Mary Black, née à Londres le 16 janvier 1926 et morte à Louveciennes le 1er décembre 2001.","insee"],["L'index anglais a une Denise R. N. B. M. Black déclarée à Kensington, à Londres, au premier trimestre de 1926 ; sa mère est née Tyndall.","gro"],["Sa mère, Doris, meurt le 23 août 1927 : Denise a dix-neuf mois. Son père, Ian, finit sa vie à Paris, d'après un arbre en ligne.","familysearch"]],"doute":"l'index anglais lui donne cinq prénoms (D., R., N., B., M.) : on n'en connaît que trois","actes":[["Index des naissances, janvier-mars 1926, Kensington","General Register Office (index FreeBMD), Kensington, volume 1a, page 149"]]},
  "jducoin": {"nom":"Ducoin","prenom":"Jean","fil":"g","r":2,"x":0,"annexe":1,"src":["creuse","geneaGa"],"n":["vers 1832"],"d":["1900"],"notes":["Dit « le Jeune ». Maçon ; il ne sait pas signer."],"doute":"son année de naissance (23 ans en septembre 1855 ; un arbre en ligne écrit 1830) et celle de sa mort, reprise de cet arbre","trouve":[["En septembre 1855, il déclare la naissance de son fils Barthélemy, né au village de Bourdaleix.","creuse"]],"actes":[["Naissance de Barthélemy Ducoin, 11 septembre 1855, Saint-Dizier-Leyrenne","Archives départementales de la Creuse, 4E 210/22, vue 32, acte n° 25"]]},
  "dubost": {"nom":"Dubost","prenom":"Anne","fil":"g","r":2,"x":0,"annexe":1,"src":["creuse","geneaGa"],"n":["vers 1831"],"d":["1908"],"doute":"son année de naissance (24 ans en septembre 1855 ; un arbre en ligne écrit 1829) et celle de sa mort, reprise de cet arbre","actes":[["Naissance de Barthélemy Ducoin, 11 septembre 1855, Saint-Dizier-Leyrenne","Archives départementales de la Creuse, 4E 210/22, vue 32, acte n° 25"]]},
  "ljumeau": {"nom":"Jumeau","prenom":"Louis Alcide","fil":"g","r":4,"x":0,"annexe":1,"src":["paris","geneaGa"],"n":["22/04/1870","Loreux (Loir-et-Cher)"],"d":["8/12/1940","La Baule"],"doute":"son décès, repris d'un arbre en ligne","notes":["Fils d'Honorine Jumeau, marchande de chaussures à Romorantin ; son père n'est pas nommé.","Veuf de Louise Laurent quand il se remarie, en 1906."],"trouve":[["Représentant de commerce à son mariage, il est marchand de vin, rue Saussure, à la naissance de sa fille, dix mois plus tard.","paris"]],"actes":[["Mariage Jumeau × Daigneau, 25 janvier 1906, Paris 17e","Archives de Paris, 17M 281, vue 14, acte n° 149","https://archives.paris.fr/_recherche-images/show/445133/image/322254/13/pct:0,0,52,100/1400,/0/default.jpg"],["Naissance de Suzanne Marguerite Jumeau, 24 novembre 1906, Paris 17e","Archives de Paris, 17N 221, vue 11, acte n° 2760","https://archives.paris.fr/_recherche-images/show/432940/image/310061/10/pct:48,0,52,100/1400,/0/default.jpg"]]},
  "daigneau": {"nom":"Daigneau","prenom":"Madeleine","fil":"g","r":4,"x":0,"annexe":1,"complet":"Madeleine Isabelle","src":["paris","geneaGa"],"n":["6/10/1883","Paris 14e"],"d":["3/05/1969","Paris 15e"],"trouve":[["Elle naît rue Mouton-Duvernet, dans le 14e. La marge de son acte de naissance porte son mariage de 1906 et son décès.","paris"],["Comptable, elle vit avec son père rue Saussure quand elle se marie, à vingt-deux ans. Sa mère est déjà morte.","paris"]],"actes":[["Naissance de Madeleine Isabelle Daigneau, 6 octobre 1883, Paris 14e","Archives de Paris, V4E 6955, vue 34, acte n° 4741","https://archives.paris.fr/_recherche-images/show/391983/image/269104/33/pct:0,0,52,100/1400,/0/default.jpg"],["Mariage Jumeau × Daigneau, 25 janvier 1906, Paris 17e","Archives de Paris, 17M 281, vue 14, acte n° 149","https://archives.paris.fr/_recherche-images/show/445133/image/322254/13/pct:0,0,52,100/1400,/0/default.jpg"],["Naissance de Suzanne Marguerite Jumeau, 24 novembre 1906, Paris 17e","Archives de Paris, 17N 221, vue 11, acte n° 2760","https://archives.paris.fr/_recherche-images/show/432940/image/310061/10/pct:48,0,52,100/1400,/0/default.jpg"]]},
  "adaigneau": {"nom":"Daigneau","prenom":"Anatole","fil":"g","r":3,"x":0,"annexe":1,"complet":"Anatole Henri","src":["paris","geneaGa"],"n":["vers 1855"],"d":["1934"],"doute":"son année de décès, reprise d'un arbre en ligne","trouve":[["Peintre en bâtiments de vingt-huit ans à la naissance de sa fille, en 1883.","paris"],["Commissionnaire, il est présent au mariage de sa fille en 1906. En 1929, il est témoin au mariage de sa petite-fille Suzanne.","paris"]],"actes":[["Naissance de Madeleine Isabelle Daigneau, 6 octobre 1883, Paris 14e","Archives de Paris, V4E 6955, vue 34, acte n° 4741","https://archives.paris.fr/_recherche-images/show/391983/image/269104/33/pct:0,0,52,100/1400,/0/default.jpg"],["Mariage Jumeau × Daigneau, 25 janvier 1906, Paris 17e","Archives de Paris, 17M 281, vue 14, acte n° 149","https://archives.paris.fr/_recherche-images/show/445133/image/322254/13/pct:0,0,52,100/1400,/0/default.jpg"]]},
  "gardon": {"nom":"Gardon","prenom":"Juliette","fil":"g","r":3,"x":0,"annexe":1,"complet":"Juliette Marie","src":["paris","geneaGa"],"n":["vers 1854"],"d":["1885"],"doute":"son année de décès, reprise d'un arbre en ligne","trouve":[["Modiste de vingt-neuf ans à la naissance de sa fille, en 1883. Elle est morte avant le mariage de celle-ci, en 1906.","paris"]],"actes":[["Naissance de Madeleine Isabelle Daigneau, 6 octobre 1883, Paris 14e","Archives de Paris, V4E 6955, vue 34, acte n° 4741","https://archives.paris.fr/_recherche-images/show/391983/image/269104/33/pct:0,0,52,100/1400,/0/default.jpg"]]},
  "lmalfred": {"nom":"Le Mière","prenom":"Alfred","fil":"l","r":3,"x":0,"annexe":1,"complet":"Alfred Léon","src":["manche","paris"],"doute":"on ne sait pas encore où ni quand il est mort","trouve":[["Né le 21 juillet 1836 à cinq heures du soir, rue du Château, à La Haye-du-Puits. Son père vient le déclarer le lendemain.","manche"],["Il se marie à La Haye-du-Puits le mercredi 20 mars 1867 ; il a trente ans et il est percepteur à Sainteny. Un contrat de mariage est signé la veille chez un notaire du bourg.","manche"],["En 1908, il est nommé dans l'acte de mariage de son fils Auguste, à Paris.","paris"]],"n":["21/07/1836","La Haye-du-Puits (Manche)"],"notes":["Percepteur des contributions directes à Sainteny, près de Carentan, comme son père l'avait été à La Haye-du-Puits."],"d":["après 1871"],"actes":[["Naissance d'Alfred Léon Le Mière, 21 juillet 1836, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1147-1148, La Haye-du-Puits 1833-1842, vues 179 et 180, acte n° 33 de 1836"],["Mariage d'Alfred Léon Le Mière et d'Aimable Augustine Levesque, 20 mars 1867, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1149, La Haye-du-Puits 1863-1867, vues 208 et 209, acte n° 16 de 1867"],["Naissance d'Auguste Pierre Alexis Le Mière, 27 mars 1871, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1149, La Haye-du-Puits 1868-1872, vue 242, acte n° 128 de 1871"]]},
  "alevesque": {"nom":"Levesque","prenom":"Aimable","fil":"l","r":3,"x":0,"annexe":1,"complet":"Aimable Augustine","src":["manche","paris"],"doute":"on ne sait pas encore où ni quand elle est morte","n":["6/03/1838","La Haye-du-Puits (Manche)"],"d":["après 1871"],"trouve":[["Née le 6 mars 1838 à neuf heures et demie du soir, à La Haye-du-Puits ; son père, médecin du bourg, la déclare le lendemain.","manche"],["Fille du médecin de La Haye-du-Puits. À son mariage, en 1867, elle a vingt-neuf ans ; sa mère est morte depuis trois ans. Son frère Émile, notaire à Saint-Hilaire-du-Harcouët, est témoin.","manche"],["En mars 1871, elle accouche chez son père, rue de Carentan.","manche"]],"actes":[["Naissance d'Aimable Augustine Levesque, 6 mars 1838, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1147-1148, La Haye-du-Puits 1833-1842, vue 240, acte n° 11 de 1838"],["Mariage d'Alfred Léon Le Mière et d'Aimable Augustine Levesque, 20 mars 1867, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1149, La Haye-du-Puits 1863-1867, vues 208 et 209, acte n° 16 de 1867"],["Naissance d'Auguste Pierre Alexis Le Mière, 27 mars 1871, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1149, La Haye-du-Puits 1868-1872, vue 242, acte n° 128 de 1871"]]},
  "hblot": {"nom":"Blot","prenom":"Henri","fil":"l","r":3,"x":0,"annexe":1,"src":["yvelines","paris","parisR"],"n":["11/03/1852","Paris, ancien 1er arrondissement"],"d":["après 1910"],"notes":["Miroitier à Versailles, 52 rue de la Paroisse, puis rentier à Paris, 9 rue Gounod."],"doute":"on ne sait pas encore où ni quand il est mort","trouve":[["Né le 11 mars 1852 à onze heures du soir, 392 rue Saint-Honoré, à Paris, où son père est marchand de couleurs. Son grand-père Pierre Louis Fisanne, venu de Versailles, est témoin. L'acte a brûlé en 1871 avec tout l'état civil parisien : son père en a déposé une copie en 1872 pour le faire rétablir.","paris"],["Il épouse Yvonne Souchard le 5 novembre 1881 à Versailles. Ses parents sont présents. Un contrat de mariage est signé chez un notaire de Versailles le 27 octobre.","yvelines"],["En 1886, il déclare la naissance de sa fille Andrée. Le premier témoin est son père, Charles Eugène Blot, alors adjoint au maire de Versailles.","yvelines"],["En 1910, il est témoin à la naissance de son petit-fils Jean Claude.","paris"],["À vingt ans, il est employé de commerce et habite chez ses parents, 9 rue Duphot, près de la Madeleine : 1 m 62, cheveux châtains, yeux gris.","parisR"],["Il ne fait qu'un an de service, au 73e régiment d'infanterie, comme « engagé conditionnel » : la loi de 1872 le permet aux jeunes gens instruits qui paient leur équipement. En janvier 1880, le registre le note à Versailles, rue Neuve.","parisR"]],"actes":[["Naissance d'Henri Blot, 11 mars 1852, Paris (ancien 1er arrondissement)","Archives de Paris, état civil reconstitué, 5Mi1 738, naissances du 11 mars 1852","https://archives.paris.fr/_recherche-images/show/802118/image/508553/44/full/1400,/0/default.jpg"],["Henri Blot sur la liste du recrutement, classe 1872","Archives de Paris, recrutement de la Seine, D4R1 129, n° 203","https://archives.paris.fr/_recherche-images/show/10919137/image/11847157/0/full/1400,/0/default.jpg"],["Mariage Blot × Souchard, 5 novembre 1881, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1881, vue 132, acte n° 261"],["Naissance d'Andrée Marie Renée Blot, 3 février 1886, Versailles","Archives départementales des Yvelines, 4E 5193, vue 23, acte n° 128"],["Naissance de Jean Claude Henri Le Mière, 28 février 1910, Paris 17e","Archives de Paris, 17N 234, vue 2, acte n° 536","https://archives.paris.fr/_recherche-images/show/432998/image/310119/1/pct:0,0,52,100/1400,/0/default.jpg"]]},
  "souchard": {"nom":"Souchard","prenom":"Marie","fil":"l","r":3,"x":0,"annexe":1,"complet":"Marie Virginie Berthe Yvonne","src":["yvelines","paris","valdemarne"],"n":["28/02/1860","Boissy-Saint-Léger (Val-de-Marne)"],"d":["après 1908"],"doute":"on ne sait pas encore où ni quand elle est morte","trouve":[["Née le 28 février 1860 à huit heures du matin, rue de Paris, à Boissy-Saint-Léger. Son père la déclare le soir même à la mairie.","valdemarne"],["À son mariage, en 1881, elle a vingt et un ans et n'a plus ses parents. Elle habite 39 rue de la Paroisse, à Versailles, dans la rue de son futur mari. Un cousin, chef de bureau au Conseil d'État, et un beau-frère, marchand de fers, sont ses témoins.","yvelines"]],"actes":[["Naissance d'Yvonne Souchard, 28 février 1860, Boissy-Saint-Léger","Archives départementales du Val-de-Marne, 7E 28, Boissy-Saint-Léger 1855-1861, vue 124, acte n° 5 de 1860"],["Mariage Blot × Souchard, 5 novembre 1881, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1881, vue 132, acte n° 261"],["Naissance d'Andrée Marie Renée Blot, 3 février 1886, Versailles","Archives départementales des Yvelines, 4E 5193, vue 23, acte n° 128"]]},
  "alequiller": {"nom":"Lequiller","prenom":"Alphonse","fil":"l","r":4,"x":0,"annexe":1,"complet":"Alphonse Henri Gaston","src":["somme","paris","yvelines"],"n":["5/12/1869","Abbeville (Somme)"],"notes":["Instituteur à Rouen dans sa jeunesse, puis fondé de pouvoirs à Paris. Officier de réserve : capitaine en 1912, il passe toute la guerre de 1914-1918 sous l'uniforme, à l'arrière."],"doute":"on ne sait pas encore où ni quand il est mort","trouve":[["Né le 5 décembre 1869 à sept heures et demie du matin, 37 rue Ringois, à Abbeville. Son père a vingt-quatre ans et travaille dans le commerce, sa mère en a dix-huit.","somme"],["Il épouse Noémi Courtillat le 30 mai 1914 à la mairie du 2e arrondissement de Paris. Tous deux habitent 62 rue Tiquetonne. Un contrat de mariage est signé la veille chez Me Baudrier, notaire à Paris.","paris"],["En août 1916, capitaine, il est en garnison à Saint-Cyr-l'École, où naît son fils Jean Raymond.","yvelines"],["À vingt ans, il est instituteur à Rouen. Sa fiche le décrit : 1 m 77, cheveux blonds, yeux châtains, visage ovale. Comme il s'engage à enseigner dix ans, il ne fait qu'un an de service, au 128e régiment d'infanterie, de novembre 1890 à septembre 1891 ; il en sort caporal.","somme"],["Il gravit ensuite les grades dans la réserve : sergent en 1893, sous-lieutenant en 1896, lieutenant au 21e régiment territorial d'infanterie, capitaine le 2 avril 1912.","somme"],["Rappelé le 2 août 1914, à quarante-quatre ans, il est affecté à la station-magasin de Saint-Cyr, un dépôt de ravitaillement de l'armée, puis passe au 20e régiment territorial en mars 1915. Il n'est ni blessé ni envoyé au front, et il est rendu à la vie civile le 16 décembre 1918.","somme"]],"actes":[["Naissance d'Alphonse Henri Gaston Lequiller, 5 décembre 1869, Abbeville","Archives départementales de la Somme, 5MI_D273, Abbeville, 1869, vue 106, acte n° 422"],["Fiche matricule d'Alphonse Henri Gaston Léquiller, classe 1889, n° 556","Archives départementales de la Somme, 1R798, bureau de recrutement d'Abbeville"],["Mariage Lequiller × Courtillat, 30 mai 1914, Paris 2e","Archives de Paris, 2M 186, vue 1, acte n° 359"],["Naissance de Jean Raymond Lequiller, 13 août 1916, Saint-Cyr-l'École","Archives départementales des Yvelines, 4E 7297, vue 15, acte n° 34"]]},
  "courtillat": {"nom":"Courtillat","prenom":"Noémi","fil":"l","r":4,"x":0,"annexe":1,"complet":"Noémi Émilienne","src":["cher","paris","yvelines"],"n":["17/07/1884","Neuvy-sur-Barangeon (Cher)"],"notes":["Employée des Postes et Télégraphes, en 1914 comme en 1916."],"doute":"on ne sait pas encore où ni quand elle est morte","trouve":[["Née le 17 juillet 1884 à six heures du soir, au bourg de Neuvy-sur-Barangeon. Son père est maréchal-ferrant, sa mère épicière.","cher"],["À son mariage, en 1914, son père est présent ; sa mère a donné son accord par écrit. Sa sœur Eugénie, mariée à La Loupe (Eure-et-Loir), et une collègue des Postes sont ses témoins.","paris"],["Elle est la dernière de huit enfants nés à Neuvy entre 1865 et 1884 : Lucie, Alexandre, Alphonse, Ernest, Célestin, Ernestine, Alphonsine, puis elle. Chaque acte de naissance a été lu.","cher"]],"actes":[["Naissance de Noémi Émilienne Courtillat, 17 juillet 1884, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 215, acte n° 23 de 1884"],["Mariage Lequiller × Courtillat, 30 mai 1914, Paris 2e","Archives de Paris, 2M 186, vue 1, acte n° 359"],["Naissance de Jean Raymond Lequiller, 13 août 1916, Saint-Cyr-l'École","Archives départementales des Yvelines, 4E 7297, vue 15, acte n° 34"]]},
  "fecoste": {"nom":"Coste","prenom":"Félix","fil":"l","r":3,"x":0,"annexe":1,"complet":"Félix Marie Joseph Philippe","src":["rhone"],"d":["12/02/1902","Vaugneray (Rhône)"],"doute":"on ne connaît pas encore sa naissance","trouve":[["Père de François. L'acte de mariage de son fils, en 1909, dit qu'il est mort à Vaugneray le 12 février 1902.","rhone"]],"actes":[["Mariage Coste × Germain de Montauzan, 7 décembre 1909, Lacenas","Archives du Rhône, 4E 12687, vues 3 et 4, acte n° 3"]]},
  "cozon": {"nom":"Cozon","prenom":"Célestine","fil":"l","r":3,"x":0,"annexe":1,"complet":"Célestine Jeanne Modeste","src":["rhone"],"n":["vers 1854"],"d":["après 1909"],"doute":"son année de naissance, calculée d'après son âge (55 ans en décembre 1909)","trouve":[["Veuve en 1909, elle habite 2 rue Duroc, à Lyon, avec son fils François.","rhone"]],"actes":[["Mariage Coste × Germain de Montauzan, 7 décembre 1909, Lacenas","Archives du Rhône, 4E 12687, vues 3 et 4, acte n° 3"]]},
  "nlequiller": {"nom":"Lequiller","prenom":"Nicolas","fil":"l","r":3,"x":0,"annexe":1,"complet":"Nicolas Alexandre Alphonse","src":["somme","paris"],"d":["après 1914"],"doute":"on ne sait pas encore où ni quand il est mort ; son premier mariage, vers 1868, n'a pas eu lieu à Abbeville et reste à retrouver","trouve":[["Père d'Alphonse. En 1914, sans profession, il vit à Abbeville, quai de la Pointe.","paris"],["Né à Abbeville le 7 août 1845 à cinq heures du soir, rue Lédien. Son père, douanier, le déclare le lendemain avec un brigadier des douanes pour témoin.","somme"],["Veuf, il se remarie à Abbeville le 15 janvier 1881 avec Marie Louise Lefèvre, née à Veules (Seine-Maritime) en 1852. Les tables d'Abbeville ne montrent aucun enfant de ce second mariage jusqu'en 1892.","somme"],["Les tables d'Abbeville ne lui donnent ni frère ni sœur né dans la ville entre 1843 et 1849 ; avec sa première épouse, un seul enfant y est né : Alphonse, en 1869.","somme"],["En 1889, quand son fils passe le conseil de révision, il habite Sailly-le-Sec, dans le canton de Nouvion, au nord d'Abbeville.","somme"]],"n":["07/08/1845","Abbeville (Somme)"],"notes":["Employé de commerce à Abbeville, 37 rue Ringois, en 1869 ; comptable, 36 rue du Haut-Mesnil, en 1881."],"actes":[["Naissance de Nicolas Alexandre Alphonse Lequiller, 7 août 1845, Abbeville","Archives départementales de la Somme, 5MI_D532, Abbeville, naissances 1836-1845, vue 1197, acte n° 281"],["Naissance d'Alphonse Henri Gaston Lequiller, 5 décembre 1869, Abbeville","Archives départementales de la Somme, 5MI_D273, Abbeville, 1869, vue 106, acte n° 422"],["Second mariage de Nicolas Lequiller, avec Marie Louise Lefèvre, 15 janvier 1881, Abbeville","Archives départementales de la Somme, 5MI_D275, Abbeville, 1881, vue 122, mariage n° 4"],["Mariage Lequiller × Courtillat, 30 mai 1914, Paris 2e","Archives de Paris, 2M 186, vue 1, acte n° 359"]]},
  "herbet": {"nom":"Herbet","prenom":"Marie","fil":"l","r":3,"x":0,"annexe":1,"complet":"Marie Polixène Victorine","src":["somme","paris"],"d":["avant 1881","Abbeville (Somme)"],"doute":"son année de naissance, calculée d'après son âge (18 ans en décembre 1869) ; son deuxième prénom s'écrit Polixène en 1869, Philomène en 1881 et Philoxène dans la table des décès ; elle est morte à Abbeville entre 1873 et 1880, la date se lit mal dans la table et l'acte reste à retrouver","n":["vers 1851"],"trouve":[["En janvier 1881, son mari se remarie : l'acte le dit veuf. La table des décès d'Abbeville de 1873 à 1882 porte son nom.","somme"]],"actes":[["Naissance d'Alphonse Henri Gaston Lequiller, 5 décembre 1869, Abbeville","Archives départementales de la Somme, 5MI_D273, Abbeville, 1869, vue 106, acte n° 422"],["Second mariage de Nicolas Lequiller, avec Marie Louise Lefèvre, 15 janvier 1881, Abbeville","Archives départementales de la Somme, 5MI_D275, Abbeville, 1881, vue 122, mariage n° 4"],["Mariage Lequiller × Courtillat, 30 mai 1914, Paris 2e","Archives de Paris, 2M 186, vue 1, acte n° 359"]]},
  "acourtillat": {"nom":"Courtillat","prenom":"Alexandre","fil":"l","r":3,"x":0,"annexe":1,"src":["cher","paris"],"d":["après 1914"],"notes":["Maréchal-ferrant à Neuvy-sur-Barangeon, en Sologne, en 1884 ; marchand de bois en 1914."],"doute":"on ne sait pas encore où ni quand il est mort ; on l'appelle Alexandre dans tous les actes, sauf à son mariage","trouve":[["Père de Noémi. En 1914, il vient à Paris pour le mariage de sa fille et signe l'acte.","paris"],["Il se marie à Neuvy le 14 février 1865, à vingt et un ans, maréchal comme son père, qui est présent. Sa mère est morte. Un contrat de mariage est signé le jour même chez le notaire du bourg.","cher"],["Les tables de Neuvy lui donnent deux frères cadets, Isidore (1844) et Édouard Hippolyte (1846) : leurs actes restent à lire.","cher"],["De 1865 à 1884, il déclare lui-même à la mairie la naissance de ses huit enfants. Il est maréchal à Neuvy pendant ces vingt ans.","cher"]],"n":["25/02/1843","Neuvy-sur-Barangeon (Cher)"],"complet":"Jean-Baptiste Alexandre","actes":[["Mariage Courtillat × Dépêche, 14 février 1865, Neuvy-sur-Barangeon","Archives départementales du Cher, mariages de Neuvy-sur-Barangeon 1863-1872, vue 29, acte n° 3 de 1865"],["Naissance d'Alphonsine Juliette Courtillat, 11 janvier 1883, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 192, acte n° 1 de 1883"],["Naissance de Noémi Émilienne Courtillat, 17 juillet 1884, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 215, acte n° 23 de 1884"],["Mariage Lequiller × Courtillat, 30 mai 1914, Paris 2e","Archives de Paris, 2M 186, vue 1, acte n° 359"]]},
  "depeche": {"nom":"Dépêche","prenom":"Cécile","fil":"l","r":3,"x":0,"annexe":1,"complet":"Cécile Hortense Lucie","src":["cher","paris"],"d":["après 1914"],"doute":"on ne sait pas encore où ni quand elle est morte","n":["11/11/1843","Neuvy-sur-Barangeon (Cher)"],"notes":["Épicière à Neuvy-sur-Barangeon en 1884. Ses parents tiennent déjà commerce au bourg en 1865."],"trouve":[["Elle se marie à Neuvy le 14 février 1865, à vingt et un ans. Ses deux parents sont là et signent ; deux de ses oncles, un menuisier et un charron du bourg, sont témoins.","cher"],["Les tables de Neuvy montrent un frère, Hippolyte Pierre (1848), négociant et témoin aux naissances de ses nièces, et une sœur, Ernestine (1850) : leurs actes restent à lire.","cher"],["Huit enfants en dix-neuf ans. Les actes la disent ménagère jusqu'en 1872, puis épicière à partir de 1876.","cher"]],"actes":[["Mariage Courtillat × Dépêche, 14 février 1865, Neuvy-sur-Barangeon","Archives départementales du Cher, mariages de Neuvy-sur-Barangeon 1863-1872, vue 29, acte n° 3 de 1865"],["Naissance d'Alphonsine Juliette Courtillat, 11 janvier 1883, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 192, acte n° 1 de 1883"],["Naissance de Noémi Émilienne Courtillat, 17 juillet 1884, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 215, acte n° 23 de 1884"],["Mariage Lequiller × Courtillat, 30 mai 1914, Paris 2e","Archives de Paris, 2M 186, vue 1, acte n° 359"]]},
  "ceblot": {"nom":"Blot","prenom":"Charles","fil":"l","r":2,"x":0,"annexe":1,"complet":"Charles Eugène","src":["paris","yvelines"],"n":["16/05/1823","Paris, ancien 2e arrondissement"],"d":["après 1886"],"notes":["Marchand de couleurs à Paris, 392 rue Saint-Honoré, en 1852. Plus tard propriétaire à Versailles, 9 rue Neuve : conseiller municipal en 1881, adjoint au maire en 1886."],"doute":"on ne sait pas encore où ni quand il est mort","trouve":[["Né le 16 mai 1823 à trois heures du matin, 75 rue du Faubourg-Montmartre, à Paris, où son père est marchand épicier. Deux autres épiciers sont témoins.","paris"],["Il épouse Louise Amélie Fisanne le 3 juin 1848 à Versailles. Il a vingt-cinq ans, il est marchand de couleurs et vit chez ses parents, 392 rue Saint-Honoré, à Paris.","yvelines"],["En mars 1852, à vingt-huit ans, il déclare la naissance de son fils Henri à la mairie de l'ancien 1er arrondissement de Paris. L'acte dit qu'il s'est marié à Versailles.","paris"],["Père d'Henri. En 1881, il consent au mariage de son fils ; en 1886, il est témoin à la naissance de sa petite-fille Andrée.","yvelines"]],"actes":[["Naissance de Charles Eugène Blot, 16 mai 1823, Paris (ancien 2e arrondissement)","Archives de Paris, état civil reconstitué, 5Mi1 250, naissances du 16 mai 1823","https://archives.paris.fr/_recherche-images/show/771770/image/478205/42/full/1400,/0/default.jpg"],["Mariage Blot × Fisanne, 3 juin 1848, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1848, vue 81, acte n° 117"],["Naissance d'Henri Blot, 11 mars 1852, Paris (ancien 1er arrondissement)","Archives de Paris, état civil reconstitué, 5Mi1 738, naissances du 11 mars 1852","https://archives.paris.fr/_recherche-images/show/802118/image/508553/44/full/1400,/0/default.jpg"],["Mariage Blot × Souchard, 5 novembre 1881, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1881, vue 132, acte n° 261"],["Naissance d'Andrée Marie Renée Blot, 3 février 1886, Versailles","Archives départementales des Yvelines, 4E 5193, vue 23, acte n° 128"]]},
  "tisanne": {"nom":"Fisanne","prenom":"Louise","fil":"l","r":2,"x":0,"annexe":1,"complet":"Louise Amélie","src":["paris","yvelines"],"d":["après 1881"],"doute":"on ne sait pas encore où ni quand elle est morte","n":["11/04/1832","Versailles"],"trouve":[["Née le 11 avril 1832 à sept heures du matin, 52 rue de la Paroisse, à Versailles, où son père est miroitier. Son grand-père maternel, serrurier, est témoin.","yvelines"],["Elle se marie à seize ans, le 3 juin 1848, à Versailles, où elle vit chez ses parents, 52 rue de la Paroisse. Son père est marchand miroitier et conseiller municipal.","yvelines"],["En mars 1852, son père est témoin à la naissance de son fils Henri, à Paris. Trente ans plus tard, Henri sera miroitier à la même adresse de Versailles.","paris"]],"actes":[["Naissance de Louise Amélie Fisanne, 11 avril 1832, Versailles","Archives départementales des Yvelines, 4E 3933, naissances de Versailles, 1832, vue 49, acte n° 188"],["Mariage Blot × Fisanne, 3 juin 1848, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1848, vue 81, acte n° 117"],["Naissance d'Henri Blot, 11 mars 1852, Paris (ancien 1er arrondissement)","Archives de Paris, état civil reconstitué, 5Mi1 738, naissances du 11 mars 1852","https://archives.paris.fr/_recherche-images/show/802118/image/508553/44/full/1400,/0/default.jpg"],["Mariage Blot × Souchard, 5 novembre 1881, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1881, vue 132, acte n° 261"]]},
  "etsouchard": {"nom":"Souchard","prenom":"Eugène","fil":"l","r":2,"x":0,"annexe":1,"complet":"Eugène Théophile","src":["yvelines","valdemarne"],"d":["avant 1881"],"doute":"son année de naissance (35 ans en février 1860) ; on ne sait pas où il est né ; il meurt avant le mariage de sa fille, en 1881","n":["vers 1825"],"notes":["Percepteur des contributions directes à Boissy-Saint-Léger en 1860."],"trouve":[["Père d'Yvonne. En 1860 il est percepteur à Boissy-Saint-Léger et habite rue de Paris : le même métier que les Le Mière de la Manche, à la même époque.","valdemarne"]],"actes":[["Naissance d'Yvonne Souchard, 28 février 1860, Boissy-Saint-Léger","Archives départementales du Val-de-Marne, 7E 28, Boissy-Saint-Léger 1855-1861, vue 124, acte n° 5 de 1860"],["Mariage Blot × Souchard, 5 novembre 1881, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1881, vue 132, acte n° 261"]]},
  "boucher": {"nom":"Boucher","prenom":"Marie","fil":"l","r":2,"x":0,"annexe":1,"complet":"Marie Cécile","src":["yvelines","valdemarne"],"d":["avant 1881"],"doute":"son année de naissance (22 ans en février 1860) ; elle meurt avant le mariage de sa fille, en 1881","n":["vers 1838"],"trouve":[["Mère d'Yvonne, qu'elle met au monde à vingt-deux ans.","valdemarne"]],"actes":[["Naissance d'Yvonne Souchard, 28 février 1860, Boissy-Saint-Léger","Archives départementales du Val-de-Marne, 7E 28, Boissy-Saint-Léger 1855-1861, vue 124, acte n° 5 de 1860"],["Mariage Blot × Souchard, 5 novembre 1881, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1881, vue 132, acte n° 261"]]},
  "lmalexis": {"nom":"Le Mière","prenom":"Alexis","fil":"l","r":2,"x":0,"annexe":1,"complet":"Alexis Aimable","src":["manche"],"n":["17/12/1793","Gratot (Manche)"],"doute":"on ne sait pas encore où ni quand il est mort","d":["après 1867"],"notes":["Percepteur des contributions directes à La Haye-du-Puits."],"trouve":[["Né le 17 décembre 1793 à cinq heures du matin, au village de La Haulle, à Gratot, près de Coutances. C'est l'an II de la République : l'acte est dressé par un membre du conseil de la commune, et non plus par le curé.","manche"],["En juillet 1836, il a quarante et un ans, il est percepteur à La Haye-du-Puits et habite rue du Château ; l'acte le dit né à Gratot, près de Coutances. Il signe.","manche"],["En 1867, retraité, il assiste au mariage de son fils et y consent.","manche"]],"actes":[["Naissance d'Alexis Aimable Le Mière, 17 décembre 1793, Gratot","Archives départementales de la Manche, 5 Mi 1833, Gratot 1793-1803, vue 15"],["Naissance d'Alfred Léon Le Mière, 21 juillet 1836, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1147-1148, La Haye-du-Puits 1833-1842, vues 179 et 180, acte n° 33 de 1836"],["Mariage d'Alfred Léon Le Mière et d'Aimable Augustine Levesque, 20 mars 1867, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1149, La Haye-du-Puits 1863-1867, vues 208 et 209, acte n° 16 de 1867"]]},
  "lepoupet": {"nom":"Lepoupet","prenom":"Aimée","fil":"l","r":2,"x":0,"annexe":1,"complet":"Aimée Louise Marguerite","src":["manche"],"doute":"son année de naissance, calculée d'après son âge (57 ans en mars 1867)","n":["vers 1810"],"d":["après 1867"],"trouve":[["Mère d'Alfred Léon. En 1867, elle a cinquante-sept ans et vit avec son mari au bourg de La Haye-du-Puits ; elle consent au mariage de son fils.","manche"]],"actes":[["Naissance d'Alfred Léon Le Mière, 21 juillet 1836, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1147-1148, La Haye-du-Puits 1833-1842, vues 179 et 180, acte n° 33 de 1836"],["Mariage d'Alfred Léon Le Mière et d'Aimable Augustine Levesque, 20 mars 1867, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1149, La Haye-du-Puits 1863-1867, vues 208 et 209, acte n° 16 de 1867"]]},
  "jlblot": {"nom":"Blot","prenom":"Jean Louis","fil":"l","r":1,"x":0,"annexe":1,"complet":"Jean Louis Marin","src":["paris","yvelines"],"d":["après 1848"],"notes":["Marchand épicier à Paris, 75 rue du Faubourg-Montmartre, en 1823 ; propriétaire, 392 rue Saint-Honoré, en 1848."],"doute":"son année de naissance, calculée d'après son âge (25 ans en mai 1823)","n":["vers 1798"],"actes":[["Naissance de Charles Eugène Blot, 16 mai 1823, Paris (ancien 2e arrondissement)","Archives de Paris, état civil reconstitué, 5Mi1 250, naissances du 16 mai 1823","https://archives.paris.fr/_recherche-images/show/771770/image/478205/42/full/1400,/0/default.jpg"],["Mariage Blot × Fisanne, 3 juin 1848, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1848, vue 81, acte n° 117"]]},
  "adfisanne": {"nom":"Fisanne","prenom":"Amable","fil":"l","r":1,"x":0,"annexe":1,"complet":"Amable Dorothée","src":["paris","yvelines"],"d":["après 1848"],"doute":"son année de naissance (22 ans en mai 1823) ; elle porte le même nom que sa belle-fille : les mariés de 1848 sont sans doute parents, sans qu'on sache comment","n":["vers 1801"],"actes":[["Naissance de Charles Eugène Blot, 16 mai 1823, Paris (ancien 2e arrondissement)","Archives de Paris, état civil reconstitué, 5Mi1 250, naissances du 16 mai 1823","https://archives.paris.fr/_recherche-images/show/771770/image/478205/42/full/1400,/0/default.jpg"],["Mariage Blot × Fisanne, 3 juin 1848, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1848, vue 81, acte n° 117"]]},
  "plfisanne": {"nom":"Fisanne","prenom":"Pierre Louis","fil":"l","r":1,"x":0,"annexe":1,"src":["yvelines","paris","geneaFi"],"n":["1798"],"d":["1879"],"notes":["Marchand miroitier à Versailles, 52 rue de la Paroisse, et conseiller municipal en 1848 ; propriétaire en 1852."],"doute":"ses années de naissance et de décès viennent d'un relevé et d'un faire-part, pas encore des actes","actes":[["Naissance de Louise Amélie Fisanne, 11 avril 1832, Versailles","Archives départementales des Yvelines, 4E 3933, naissances de Versailles, 1832, vue 49, acte n° 188"],["Mariage Blot × Fisanne, 3 juin 1848, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1848, vue 81, acte n° 117"],["Naissance d'Henri Blot, 11 mars 1852, Paris (ancien 1er arrondissement)","Archives de Paris, état civil reconstitué, 5Mi1 738, naissances du 11 mars 1852","https://archives.paris.fr/_recherche-images/show/802118/image/508553/44/full/1400,/0/default.jpg"]]},
  "coudres": {"nom":"Coudret","prenom":"Louise","fil":"l","r":1,"x":0,"annexe":1,"complet":"Louise Caroline","src":["yvelines","geneaFi"],"d":["après 1848"],"doute":"on ne sait pas encore où ni quand elle est née ni morte","actes":[["Naissance de Louise Amélie Fisanne, 11 avril 1832, Versailles","Archives départementales des Yvelines, 4E 3933, naissances de Versailles, 1832, vue 49, acte n° 188"],["Mariage Blot × Fisanne, 3 juin 1848, Versailles","Archives départementales des Yvelines, mariages de Versailles, 1848, vue 81, acte n° 117"]]},
  "jfcoudret": {"nom":"Coudret","prenom":"Jean François","fil":"l","r":0,"x":0,"annexe":1,"src":["yvelines"],"n":["vers 1781"],"d":["après 1832"],"notes":["Entrepreneur de serrurerie à Versailles, 13 rue de la Pompe, en 1832."],"doute":"son année de naissance, calculée d'après son âge (51 ans en avril 1832) ; on ne connaît pas sa femme","actes":[["Naissance de Louise Amélie Fisanne, 11 avril 1832, Versailles","Archives départementales des Yvelines, 4E 3933, naissances de Versailles, 1832, vue 49, acte n° 188"]]},
  "jbcourtillat": {"nom":"Courtillat","prenom":"Jean-Baptiste","fil":"l","r":2,"x":0,"annexe":1,"src":["cher"],"n":["vers 1815"],"d":["après 1884"],"notes":["Maréchal-ferrant à Neuvy-sur-Barangeon."],"doute":"son année de naissance, calculée d'après son âge (50 ans en 1865, 69 ans en 1884)","trouve":[["En 1865, il a cinquante ans et marie son fils Alexandre, maréchal comme lui : l'acte le dit père du marié. Il est veuf.","cher"],["Il est encore témoin, à soixante-huit puis soixante-neuf ans, à la naissance de ses petites-filles Alphonsine (1883) et Noémi (1884).","cher"],["Un autre Courtillat, Baptiste, journalier, a des enfants à Neuvy dans les mêmes années : ce n'est pas lui, et leur parenté n'est pas établie.","cher"]],"actes":[["Mariage Courtillat × Dépêche, 14 février 1865, Neuvy-sur-Barangeon","Archives départementales du Cher, mariages de Neuvy-sur-Barangeon 1863-1872, vue 29, acte n° 3 de 1865"],["Naissance d'Alphonsine Juliette Courtillat, 11 janvier 1883, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 192, acte n° 1 de 1883"],["Naissance de Noémi Émilienne Courtillat, 17 juillet 1884, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 215, acte n° 23 de 1884"]]},
  "pflevesque": {"nom":"Levesque","prenom":"Pierre François","fil":"l","r":2,"x":0,"annexe":1,"src":["manche"],"n":["27/03/1803","Bretteville-sur-Ay (Manche)"],"d":["après 1871"],"notes":["Docteur en médecine à La Haye-du-Puits, rue de Carentan."],"doute":"sa date et son lieu de naissance sont écrits dans l'acte de naissance de sa fille ; son propre acte reste à lire","trouve":[["Père d'Aimable Augustine. Il consent à son mariage en 1867. En 1871, son petit-fils Auguste naît dans sa maison, et il signe l'acte comme témoin.","manche"]],"actes":[["Naissance d'Aimable Augustine Levesque, 6 mars 1838, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1147-1148, La Haye-du-Puits 1833-1842, vue 240, acte n° 11 de 1838"],["Mariage d'Alfred Léon Le Mière et d'Aimable Augustine Levesque, 20 mars 1867, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1149, La Haye-du-Puits 1863-1867, vues 208 et 209, acte n° 16 de 1867"],["Naissance d'Auguste Pierre Alexis Le Mière, 27 mars 1871, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1149, La Haye-du-Puits 1868-1872, vue 242, acte n° 128 de 1871"]]},
  "rflemiere": {"nom":"Lemière","prenom":"Rose Félicité","fil":"l","r":2,"x":0,"annexe":1,"src":["manche"],"d":["17/10/1864","La Haye-du-Puits (Manche)"],"doute":"son prénom (Rose en 1815 et 1838, Rosa en 1867) ; sa parenté avec la famille de son gendre, probable et non prouvée : son père est un Le Mière de Saint-Malo-de-la-Lande, la commune voisine de Gratot où est né Alexis Aimable Le Mière","trouve":[["Née le 4 juin 1815 à neuf heures du matin, à Saint-Malo-de-la-Lande, près de Coutances. Son père, marin, est absent : c'est sa grand-mère qui la déclare à la mairie.","manche"],["Mère d'Aimable Augustine, morte à La Haye-du-Puits le 17 octobre 1864, d'après l'acte de mariage de sa fille.","manche"]],"n":["4/06/1815","Saint-Malo-de-la-Lande (Manche)"],"actes":[["Naissance de Rose Félicité Lemière, 4 juin 1815, Saint-Malo-de-la-Lande","Archives départementales de la Manche, 5 Mi 1318, Saint-Malo-de-la-Lande 1813-1822, vue 42"],["Naissance d'Aimable Augustine Levesque, 6 mars 1838, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1147-1148, La Haye-du-Puits 1833-1842, vue 240, acte n° 11 de 1838"],["Mariage d'Alfred Léon Le Mière et d'Aimable Augustine Levesque, 20 mars 1867, La Haye-du-Puits","Archives départementales de la Manche, 5 Mi 1149, La Haye-du-Puits 1863-1867, vues 208 et 209, acte n° 16 de 1867"]]},
  "vlemiere": {"nom":"Le Mière","prenom":"Victor","fil":"l","r":1,"x":0,"annexe":1,"src":["manche"],"n":["vers 1788"],"d":["après 1815"],"notes":["Marin, à Saint-Malo-de-la-Lande."],"doute":"son année de naissance (26 ans en août 1814) ; on ne sait pas où ni quand il est mort","trouve":[["Père de Rose Félicité. Le jour de la naissance, en juin 1815, il est absent — sans doute en mer.","manche"],["Il se marie à vingt-six ans, le 4 août 1814, à Saint-Malo-de-la-Lande. Il est marin, comme l'était son père, déjà mort.","manche"]],"actes":[["Naissance de Rose Félicité Lemière, 4 juin 1815, Saint-Malo-de-la-Lande","Archives départementales de la Manche, 5 Mi 1318, Saint-Malo-de-la-Lande 1813-1822, vue 42"],["Mariage de Victor Le Mière et de Constance Quentin, 4 août 1814, Saint-Malo-de-la-Lande","Archives départementales de la Manche, 5 Mi 1318, Saint-Malo-de-la-Lande 1813-1822, vues 29-30"]]},
  "cquentin": {"nom":"Quentin","prenom":"Constance","fil":"l","r":1,"x":0,"annexe":1,"complet":"Constance Marie","src":["manche"],"d":["après 1815"],"doute":"son nom : l'acte de mariage dit Quentin, sur une rature, et « dite Catin » ; les tables écrivent Catin ; elle signe Quintin. Son année de naissance (28 ans en août 1814)","n":["vers 1786"],"notes":["Cultivatrice à Saint-Malo-de-la-Lande."],"trouve":[["Elle se marie à vingt-huit ans, le 4 août 1814. Elle est « fille naturelle » de Marie Quentin : son père n'est pas nommé. Elle sait signer.","manche"]],"actes":[["Naissance de Rose Félicité Lemière, 4 juin 1815, Saint-Malo-de-la-Lande","Archives départementales de la Manche, 5 Mi 1318, Saint-Malo-de-la-Lande 1813-1822, vue 42"],["Mariage de Victor Le Mière et de Constance Quentin, 4 août 1814, Saint-Malo-de-la-Lande","Archives départementales de la Manche, 5 Mi 1318, Saint-Malo-de-la-Lande 1813-1822, vues 29-30"]]},
  "rdurand": {"nom":"Durand","prenom":"Rose","fil":"l","r":0,"x":0,"annexe":1,"src":["manche"],"n":["vers 1765"],"d":["après 1815"],"notes":["Cultivatrice à Saint-Malo-de-la-Lande. Elle sait signer."],"doute":"son année de naissance (50 ans en juin 1815)","trouve":[["Mère de Victor Le Mière. En juin 1815, son fils étant absent, elle vient elle-même déclarer la naissance de sa petite-fille et signe « Rose Durand ».","manche"],["Veuve de Julien Joachim Le Mière, marin, elle est présente au mariage de son fils en août 1814 et signe l'acte.","manche"]],"actes":[["Naissance de Rose Félicité Lemière, 4 juin 1815, Saint-Malo-de-la-Lande","Archives départementales de la Manche, 5 Mi 1318, Saint-Malo-de-la-Lande 1813-1822, vue 42"],["Mariage de Victor Le Mière et de Constance Quentin, 4 août 1814, Saint-Malo-de-la-Lande","Archives départementales de la Manche, 5 Mi 1318, Saint-Malo-de-la-Lande 1813-1822, vues 29-30"]]},
  "hlsanson": {"nom":"Sanson","prenom":"Henriette","fil":"b","r":4,"x":0,"annexe":1,"complet":"Henriette Louise Émélie","src":["tableauO","seinemaritime"],"n":["1877","Dieppe"],"d":["1883"],"doute":"ses dates viennent d'un tableau de famille, pas d'un acte","notes":["Sœur aînée d'Yvonne. Elle meurt à six ans."],"trouve":[["La table des naissances de Dieppe date son acte de naissance du 17 juillet 1877 : la naissance est du jour même ou de la veille. L'acte lui-même reste à lire.","seinemaritime"]]},
  "lhsanson": {"nom":"Sanson","prenom":"Louis","fil":"b","r":4,"x":0,"annexe":1,"complet":"Louis Henri Marie","src":["tableauO","seinemaritime"],"n":["1879","Dieppe"],"d":["1902"],"doute":"ses dates viennent d'un tableau de famille, pas d'un acte","notes":["Frère d'Yvonne. Il meurt vers vingt-trois ans."],"trouve":[["La table des naissances de Dieppe date son acte de naissance du 12 août 1879 : la naissance est du jour même ou de la veille. L'acte lui-même reste à lire.","seinemaritime"]]},
  "hfsanson": {"nom":"Sanson","prenom":"Henri","fil":"b","r":4,"x":0,"annexe":1,"complet":"Henri François Antoine","src":["tableauO","seinemaritimeR"],"n":["31/05/1881","Dieppe"],"d":["1954"],"doute":"ses dates viennent d'un tableau de famille, pas d'un acte","notes":["Frère d'Yvonne.","Cuisinier pâtissier, il part vivre à Londres dès 1905."],"trouve":[["Né le 31 mai 1881 à Dieppe. À vingt ans il est cuisinier pâtissier : 1 m 72, yeux gris. Il fait son service au 16e dragons, de novembre 1902 à septembre 1905.","seinemaritimeR"],["Sitôt libéré, il s'installe à Londres : Charlwood Street en novembre 1905, Gloucester Street en 1920, Churton Street en 1925. L'armée le note « résidant à l'étranger ».","seinemaritimeR"],["Mobilisé le 3 août 1914, il sert au train des équipages comme cuisinier des quartiers généraux, puis dans l'artillerie à partir d'avril 1917. Aux armées du 2 décembre 1914 au 10 mars 1919 ; médaille de la Victoire.","seinemaritimeR"]],"actes":[["Registre matricule : Henri François Antoine Sanson, classe 1901","Archives de la Seine-Maritime, registres matricules, bureau de Rouen Nord, 1 R 3103, matricule 1533"]]},
  "nisson": {"nom":"Nisson","prenom":"Marie Antoinette","fil":"b","r":4,"x":0,"annexe":1,"complet":"Marie Antoinette Marguerite","src":["tableauO"],"n":["1879"],"d":["1963"],"doute":"ses dates viennent d'un tableau de famille, pas d'un acte"},
  "lusanson": {"nom":"Sanson","prenom":"Lucien","fil":"b","r":4,"x":0,"annexe":1,"complet":"Lucien Émile René","src":["tableauO","seinemaritimeR","seinemaritime"],"n":["1884","Dieppe"],"d":["1957"],"doute":"ses dates viennent d'un tableau de famille, pas d'un acte","notes":["Frère d'Yvonne.","Employé de commerce à Dieppe. Grièvement blessé en 1915, il reçoit la Médaille militaire en 1934."],"trouve":[["Né en décembre 1884 à Dieppe, employé de commerce : 1 m 69, yeux gris-bleu. Son service est réduit à un an, au 79e régiment d'infanterie (1905-1906), parce que son frère Henri est déjà sous les drapeaux. En 1908 il habite 17 rue du Haut-Pas, à Dieppe.","seinemaritimeR"],["Mobilisé au 36e régiment d'infanterie le 4 août 1914. Blessé une première fois en septembre 1914 dans la Marne, puis très grièvement le 23 avril 1915 dans l'Aisne : un éclat d'obus lui bloque le coude droit pour toujours. Il est réformé.","seinemaritimeR"],["Médaille militaire par décret du 18 mai 1934 : « Soldat dévoué et brave. A été très grièvement blessé le 23 avril 1915 ».","seinemaritimeR"],["La table des naissances de Dieppe inscrit son acte au 4 décembre 1884, sous les prénoms Louis Émile René ; l'armée l'appellera Lucien.","seinemaritime"]],"actes":[["Registre matricule : Lucien Émile René Sanson, classe 1904","Archives de la Seine-Maritime, registres matricules, bureau de Rouen Nord, 1 R 3162, matricule 1199"]]},
  "hlion": {"nom":"Lion","prenom":"Henriette","fil":"b","r":4,"x":0,"annexe":1,"complet":"Henriette Marie Suzanne","src":["tableauO"],"n":["1885"],"d":["1960"],"doute":"ses dates viennent d'un tableau de famille, pas d'un acte"},
  "jusanson": {"nom":"Sanson","prenom":"Julien","fil":"b","r":4,"x":0,"annexe":1,"complet":"Julien Étienne","src":["tableauO","seinemaritimeR"],"n":["17/03/1890","Dieppe"],"d":["1976"],"doute":"ses dates viennent d'un tableau de famille, pas d'un acte","notes":["Frère d'Yvonne. Sa fille Édith épousera son cousin Louis Domissy, le fils d'Yvonne.","Cheminot : piqueur au service de la voie. Téléphoniste dans l'artillerie pendant la Grande Guerre, deux fois cité."],"trouve":[["Né le 17 mars 1890 à Dieppe. À vingt ans il travaille aux chemins de fer, piqueur au service de la voie : 1 m 79. Service au 11e régiment d'artillerie de 1911 à 1913, dont il sort maréchal des logis.","seinemaritimeR"],["Mobilisé le 3 août 1914. Cité à l'ordre du régiment le 18 octobre 1915 : « Chef d'équipe téléphonique remarquable, n'hésite pas à se porter bravement sur tous les points où les lignes sont menacées, quel que soit le danger. » Une seconde citation, à l'ordre de la division, le dit blessé en réparant les lignes sous un bombardement. Croix de guerre.","seinemaritimeR"],["En janvier 1917 l'armée le rend aux Chemins de fer de l'État. Il habite Fécamp en 1919, Asnières en 1937. Médaille militaire par décret du 31 décembre 1936.","seinemaritimeR"]],"actes":[["Registre matricule : Julien Étienne Sanson, classe 1910","Archives de la Seine-Maritime, registres matricules, bureau de Rouen Nord, 1 R 3283, matricule 648"]]},
  "yjoseph": {"nom":"Joseph","prenom":"Yvonne","fil":"b","r":4,"x":0,"annexe":1,"complet":"Yvonne Marguerite Augusta","src":["tableauO","insee"],"n":["30/04/1902","Morlaix (Finistère)"],"d":["14/02/1989","Nantes"],"trouve":[["Née à Morlaix le 30 avril 1902, morte à Nantes le 14 février 1989, d'après le fichier des décès (mêmes trois prénoms).","insee"]]},
  "masanson": {"nom":"Sanson","prenom":"Max","fil":"b","r":4,"x":0,"annexe":1,"complet":"Max Robert","src":["tableauO","seinemaritimeR","seinemaritime"],"n":["1896","Dieppe"],"d":["1959"],"doute":"ses dates viennent d'un tableau de famille, pas d'un acte","notes":["Le plus jeune frère d'Yvonne.","Tailleur d'habits à Dieppe. Caporal à vingt ans, Médaille militaire en avril 1917."],"trouve":[["Né en mai 1896 à Dieppe, tailleur d'habits, yeux bleus. Appelé à dix-huit ans, le 11 avril 1915 ; au front à partir d'août 1915, caporal dans l'infanterie.","seinemaritimeR"],["Volontaire pour les coups de main : le 25 mars 1917, il traverse un marais et une rivière pour aller reconnaître les positions ennemies. Très grièvement blessé le 9 avril 1917 (un éclat dans le poumon), il reçoit la Médaille militaire dix jours plus tard : « excellent caporal, d'un allant et d'une bravoure remarquables ».","seinemaritimeR"],["Déclaré inapte à l'infanterie, il repart en 1918 dans l'artillerie et finit maréchal des logis. Démobilisé en septembre 1919, il rentre à Dieppe, 57 Grande Rue ; en 1928 il habite Ouville-la-Rivière.","seinemaritimeR"],["La table des naissances de Dieppe date son acte de naissance du 12 mai 1896 : la naissance est du jour même ou de la veille. L'acte lui-même reste à lire.","seinemaritime"]],"actes":[["Registre matricule : Max Robert Sanson, classe 1916","Archives de la Seine-Maritime, registres matricules, bureau de Rouen Nord, 1 R 3409, matricule 959"]]},
  "perot": {"nom":"Perot","prenom":"Léontine","fil":"b","r":4,"x":0,"annexe":1,"complet":"Léontine Eugénie","src":["tableauO","insee"],"n":["13/03/1901","Neuville-lès-Dieppe (Seine-Maritime)"],"d":["20/08/1991","Saint-Jean (Haute-Garonne)"],"trouve":[["Née à Neuville-lès-Dieppe le 13 mars 1901, morte à Saint-Jean, près de Toulouse, le 20 août 1991, d'après le fichier des décès (mêmes prénoms).","insee"]]},
  "edithsanson": {"nom":"Sanson","prenom":"Édith","fil":"b","r":5,"x":0,"annexe":1,"complet":"Édith Aline","src":["tableauO"],"n":["22/02/1921","Le Havre"],"d":["19/01/2002","Mougins (Alpes-Maritimes)"],"doute":"ses dates viennent d'un tableau de famille, pas d'un acte","notes":["Fille de Julien Sanson, cousine germaine de Louis Domissy, qu'elle épouse en 1950 en Côte d'Ivoire."]},
  "felixeug": {"nom":"Mermet","prenom":"Félix","fil":"b","r":5,"x":0,"annexe":1,"complet":"Félix Eugène","src":["tableauO"],"n":["1914"],"doute":"le tableau de famille le dit mort en Australie, sans date","notes":["Fils aîné de Félix et de Livie, frère de Philippe. Il porte les prénoms de son père et de son oncle Eugène Ceccaldi.","Il meurt en Australie."]},
  "georgesm": {"nom":"Mermet","prenom":"Georges","fil":"b","r":5,"x":0,"annexe":1,"sansDate":1},
  "cflemiere": {"nom":"Le Mière","prenom":"Charles François","fil":"l","r":1,"x":0,"annexe":1,"src":["manche"],"n":["vers 1755"],"d":["après 1793"],"doute":"son année de naissance (38 ans en décembre 1793) ; sa qualité : l'acte le dit « capitaine » dans sa commune, un mot est mal lu","trouve":[["Père d'Alexis Aimable. Il habite le village de La Haulle, à Gratot, et déclare lui-même la naissance de son fils.","manche"]],"actes":[["Naissance d'Alexis Aimable Le Mière, 17 décembre 1793, Gratot","Archives départementales de la Manche, 5 Mi 1833, Gratot 1793-1803, vue 15"]]},
  "mjfillastre": {"nom":"Fillastre","prenom":"Marie Jeanne","fil":"l","r":1,"x":0,"annexe":1,"src":["manche"],"d":["après 1793"],"doute":"son nom, lu Fillastre dans l'acte de naissance de son fils ; on ne connaît d'elle que cet acte","actes":[["Naissance d'Alexis Aimable Le Mière, 17 décembre 1793, Gratot","Archives départementales de la Manche, 5 Mi 1833, Gratot 1793-1803, vue 15"]]},
  "jjlemiere": {"nom":"Le Mière","prenom":"Julien Joachim","fil":"l","r":0,"x":0,"annexe":1,"src":["manche"],"d":["avant 1814"],"notes":["Marin."],"doute":"on ne connaît de lui que l'acte de mariage de son fils, qui le dit mort","trouve":[["Père de Victor Le Mière. En août 1814, au mariage de son fils, il est mort ; l'acte le dit « en son vivant marin ».","manche"]],"actes":[["Mariage de Victor Le Mière et de Constance Quentin, 4 août 1814, Saint-Malo-de-la-Lande","Archives départementales de la Manche, 5 Mi 1318, Saint-Malo-de-la-Lande 1813-1822, vues 29-30"]]},
  "mquentin": {"nom":"Quentin","prenom":"Marie","fil":"l","r":0,"x":0,"annexe":1,"src":["manche"],"d":["après 1814"],"doute":"son nom (Quentin, « dite Catin ») ; on ne sait rien d'autre d'elle","trouve":[["Mère de Constance. Elle est présente au mariage de sa fille, en août 1814, et y consent.","manche"]],"actes":[["Mariage de Victor Le Mière et de Constance Quentin, 4 août 1814, Saint-Malo-de-la-Lande","Archives départementales de la Manche, 5 Mi 1318, Saint-Malo-de-la-Lande 1813-1822, vues 29-30"]]},
  "ianblack": {"nom":"Black","prenom":"Ian","fil":"l","r":4,"x":0,"annexe":1,"complet":"Ian Embleton","src":["gro","familysearch","fsArbre"],"doute":"l'acte de mariage de 1924, à commander en Angleterre, prouverait que le marié est bien Ian Embleton Black (c'est le seul de ce nom, et il est nommé dans la succession de Doris) ; le jour de sa naissance et sa mort à Paris en 1961 viennent d'un arbre collaboratif, à vérifier","trouve":[["Ian E. Black épouse Doris M. Tyndall à Kensington, à Londres, à l'été 1924.","gro"],["Ian Embleton Black est baptisé le 23 mars 1901 à Guildford, dans le Surrey, fils de John Embleton Black et d'Emily Euretta.","familysearch"],["Au recensement de 1911, il a dix ans et il est élève à Bowden House, une école d'East Blatchington, sur la côte du Sussex.","familysearch"],["Il débarque à New York en 1929, à vingt-huit ans, du paquebot Berengaria, puis en 1935 du Normandie, l'année de sa mise en service.","familysearch"],["Un arbre en ligne le dit né le 27 février 1901 et mort à Paris le 25 octobre 1961.","fsArbre"]],"actes":[["Index des mariages, juillet-septembre 1924, Kensington","General Register Office (index FreeBMD), Kensington, volume 1a, page 546"],["Baptême d'Ian Embleton Black, 23 mars 1901, Guildford","FamilySearch, « England Births and Christenings, 1538-1975 », fiche JS2Y-4P1"],["Recensement de 1911 : élève à Bowden House, East Blatchington","FamilySearch, « England and Wales Census, 1911 », RG14/05072, fiche X7BR-NWZ"]],"n":["27/02/1901","Guildford (Angleterre)"],"d":["25/10/1961","Paris"],"notes":["Anglais, élevé dans le Surrey ; pensionnaire à dix ans dans une école du bord de mer, dans le Sussex. Il traverse deux fois l'Atlantique, en 1929 et en 1935."]},
  "dtyndall": {"nom":"Tyndall","prenom":"Doris","fil":"l","r":4,"x":0,"annexe":1,"complet":"Doris Margaret","src":["gro","familysearch","fsArbre"],"doute":"le jour de sa naissance vient d'un arbre collaboratif ; le lieu exact de sa mort n'est pas dans l'index des successions (enregistrée dans le Middlesex)","trouve":[["Doris M. Tyndall épouse Ian E. Black à Kensington à l'été 1924. Denise est leur seul enfant dans l'index.","gro"],["Au recensement de 1901, elle a un an et vit au presbytère de Washford Pyne, dans le Devon, avec ses parents et deux jeunes domestiques.","familysearch"],["L'index des successions d'Angleterre enregistre le 24 novembre 1927 celle de Doris Black, morte le 23 août 1927 ; Ian Embleton Black y est nommé.","familysearch"]],"actes":[["Index des mariages, juillet-septembre 1924, Kensington","General Register Office (index FreeBMD), Kensington, volume 1a, page 546"],["Recensement de 1901 : le presbytère de Washford Pyne (Devon)","FamilySearch, « England and Wales Census, 1901 », district de Crediton, fiche XSWV-T8J"],["Succession de Doris Black, morte le 23 août 1927","FamilySearch, « England and Wales, National Index of Wills and Administrations », 24 novembre 1927, fiche QPLD-QB62"]],"n":["28/09/1899","Washford Pyne (Devon, Angleterre)"],"d":["23/08/1927","Angleterre"],"notes":["Fille unique d'un pasteur de campagne du Devon. Elle meurt à vingt-sept ans, quand sa fille Denise a dix-neuf mois."]},
  "aalequiller": {"nom":"Lequiller","prenom":"Alexandre","fil":"l","r":2,"x":0,"annexe":1,"complet":"Alexandre Alphonse","src":["somme"],"n":["vers 1816"],"d":["après 1881"],"notes":["Douanier à Abbeville en 1845, puis garde champêtre à Grand-Laviers, tout près, en 1881."],"doute":"son année de naissance, calculée d'après son âge (29 ans en 1845, 64 ans en 1881) ; on ne sait pas où il est né : un douanier change souvent de poste","trouve":[["En août 1845, il a vingt-neuf ans, sert dans les douanes et habite rue Lédien, à Abbeville. Il déclare lui-même la naissance de son fils Nicolas.","somme"],["En janvier 1881, il a soixante-quatre ans : il est garde champêtre à Grand-Laviers, où il vit avec sa femme.","somme"]],"actes":[["Naissance de Nicolas Alexandre Alphonse Lequiller, 7 août 1845, Abbeville","Archives départementales de la Somme, 5MI_D532, Abbeville, naissances 1836-1845, vue 1197, acte n° 281"],["Second mariage de Nicolas Lequiller, avec Marie Louise Lefèvre, 15 janvier 1881, Abbeville","Archives départementales de la Somme, 5MI_D275, Abbeville, 1881, vue 122, mariage n° 4"]]},
  "acordier": {"nom":"Cordier","prenom":"Ambroisine","fil":"l","r":2,"x":0,"annexe":1,"src":["somme"],"n":["vers 1814"],"d":["après 1881"],"doute":"son année de naissance, calculée d'après son âge (66 ans en 1881) ; on ne sait pas où elle est née","trouve":[["Mère de Nicolas, né à Abbeville en 1845. En 1881, elle a soixante-six ans et vit à Grand-Laviers avec son mari.","somme"]],"actes":[["Naissance de Nicolas Alexandre Alphonse Lequiller, 7 août 1845, Abbeville","Archives départementales de la Somme, 5MI_D532, Abbeville, naissances 1836-1845, vue 1197, acte n° 281"],["Second mariage de Nicolas Lequiller, avec Marie Louise Lefèvre, 15 janvier 1881, Abbeville","Archives départementales de la Somme, 5MI_D275, Abbeville, 1881, vue 122, mariage n° 4"]]},
  "rduvau": {"nom":"Duvau","prenom":"Rose","fil":"l","r":2,"x":0,"annexe":1,"complet":"Rose Silvine","src":["cher"],"d":["08/12/1846","Neuvy-sur-Barangeon (Cher)"],"doute":"l'année de sa mort se lit mal dans l'acte de mariage de son fils (« quarante-six ») : à confirmer sur son acte de décès ; on ne sait ni où ni quand elle est née","trouve":[["Mère d'Alexandre. Elle est morte à Neuvy bien avant le mariage de son fils, en 1865 : il n'avait sans doute pas quatre ans.","cher"]],"actes":[["Mariage Courtillat × Dépêche, 14 février 1865, Neuvy-sur-Barangeon","Archives départementales du Cher, mariages de Neuvy-sur-Barangeon 1863-1872, vue 29, acte n° 3 de 1865"]]},
  "pdepeche": {"nom":"Dépêche","prenom":"Pierre","fil":"l","r":2,"x":0,"annexe":1,"src":["cher"],"d":["après 1865"],"notes":["Tailleur d'habits et marchand à Neuvy-sur-Barangeon."],"doute":"son année de naissance, calculée d'après son âge (57 ans en 1865, 59 ans en 1867) ; on ne sait pas quand il est mort","trouve":[["Père de Cécile. En 1865, il est marchand au bourg de Neuvy et signe au mariage de sa fille.","cher"],["Témoin à la naissance de ses petits-enfants Lucie (1865) et Alexandre (1867) : marchand dans un acte, tailleur d'habits dans l'autre.","cher"]],"n":["vers 1808"],"actes":[["Mariage Courtillat × Dépêche, 14 février 1865, Neuvy-sur-Barangeon","Archives départementales du Cher, mariages de Neuvy-sur-Barangeon 1863-1872, vue 29, acte n° 3 de 1865"]]},
  "mlarive": {"nom":"Larivé","prenom":"Marie-Madeleine","fil":"l","r":2,"x":0,"annexe":1,"src":["cher"],"d":["après 1865"],"doute":"on ne connaît d'elle que ce que dit l'acte de mariage de sa fille","trouve":[["Mère de Cécile. En 1865, elle tient le commerce avec son mari et signe « femme Dépêche » au mariage de sa fille.","cher"]],"actes":[["Mariage Courtillat × Dépêche, 14 février 1865, Neuvy-sur-Barangeon","Archives départementales du Cher, mariages de Neuvy-sur-Barangeon 1863-1872, vue 29, acte n° 3 de 1865"]]},
  "ajcourtillat": {"nom":"Courtillat","prenom":"Alphonsine","fil":"l","r":4,"x":0,"annexe":1,"complet":"Alphonsine Juliette","src":["cher"],"n":["11/01/1883","Neuvy-sur-Barangeon (Cher)"],"d":["21/09/1963","Le Kremlin-Bicêtre (Val-de-Marne)"],"doute":"le nom de son mari se lit mal en marge de son acte de naissance","trouve":[["Sœur aînée de Noémi, née dix-huit mois avant elle. Elle se marie à Neuvy le 21 septembre 1908 et meurt au Kremlin-Bicêtre cinquante-cinq ans plus tard, jour pour jour.","cher"]],"actes":[["Naissance d'Alphonsine Juliette Courtillat, 11 janvier 1883, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 192, acte n° 1 de 1883"]]},
  "lmcourtillat": {"nom":"Courtillat","prenom":"Lucie","fil":"l","r":4,"x":0,"annexe":1,"complet":"Lucie Marie","src":["cher"],"n":["24/12/1865","Neuvy-sur-Barangeon (Cher)"],"doute":"on ne sait pas encore ce qu'elle est devenue","trouve":[["Première enfant d'Alexandre et de Cécile, née la veille de Noël 1865, dix mois après leur mariage. Ses deux grands-pères la déclarent avec son père.","cher"]],"actes":[["Naissance de Lucie Marie Courtillat, 24 décembre 1865, Neuvy-sur-Barangeon","Archives départementales du Cher, naissances de Neuvy-sur-Barangeon 1863-1872, vue 29, acte n° 28 de 1865"]]},
  "alcourtillat": {"nom":"Courtillat","prenom":"Alexandre","fil":"l","r":4,"x":0,"annexe":1,"src":["cher","cherR"],"n":["31/10/1867","Neuvy-sur-Barangeon (Cher)"],"doute":"on ne sait pas encore ce qu'il est devenu","trouve":[["Né le 31 octobre 1867 à huit heures du matin. Ses deux grands-pères, le maréchal et le tailleur d'habits, sont témoins.","cher"],["Le 2 mai 1888, à vingt ans, il s'engage pour cinq ans ; il est caporal dès le 27 décembre. Mais le 4 septembre 1890 l'armée le renvoie chez lui « comme fils aîné d'une famille de sept enfants vivants » : c'est la règle de l'époque, l'aîné d'une famille nombreuse est rendu aux siens.","cherR"],["Sergent dans la réserve en 1894, il change sans cesse de domicile, toujours à la campagne : Nouzilly en Touraine (1895), Vendœuvres dans l'Indre (1897), Selles-Saint-Denis en Sologne (1898), Jouy-le-Potier près d'Orléans (1902), La Brosse-Montceaux près de Fontainebleau (1908).","cherR"]],"notes":["Maréchal-ferrant comme son père. Engagé volontaire à vingt ans, caporal, puis sergent de réserve."],"actes":[["Fiche matricule d'Alexandre Courtillat, classe 1887","Archives du Cher, registres matricules, 2 R 545, image 487, matricule n° 974"],["Naissance d'Alexandre Courtillat, 31 octobre 1867, Neuvy-sur-Barangeon","Archives départementales du Cher, naissances de Neuvy-sur-Barangeon 1863-1872, vue 50, acte n° 31 de 1867"]]},
  "aecourtillat": {"nom":"Courtillat","prenom":"Alphonse","fil":"l","r":4,"x":0,"annexe":1,"complet":"Alphonse Eugène","src":["cher","cherR"],"n":["13/05/1872","Neuvy-sur-Barangeon (Cher)"],"doute":"on ne sait pas encore ce qu'il est devenu","trouve":[["Né le 13 mai 1872 dans la maison de son père, maréchal à Neuvy.","cher"],["À vingt ans, il est maréchal-ferrant à La Rochelle : 1 m 58, cheveux châtain foncé, nez pointu, visage rond. Il fait trois ans au 37e régiment d'artillerie de Bourges comme canonnier conducteur (1893-1896) et en sort avec un certificat de bonne conduite.","cherR"],["Sa fiche le suit ensuite à Paris, 34 rue des Belles-Feuilles (1895), de retour à Neuvy (1898), à Puiseaux dans le Loiret (1901), puis à Villevoques, près de Montargis (1913).","cherR"],["Rappelé en août 1914, à quarante-deux ans, il rejoint son corps en janvier 1915 et passe presque toute la guerre détaché dans des usines. Démobilisé le 14 février 1919, il se retire à Villevoques.","cherR"]],"notes":["Maréchal-ferrant. Il quitte le Berry pour le Gâtinais."],"actes":[["Fiche matricule d'Alphonse Eugène Courtillat, classe 1892","Archives du Cher, registres matricules, 2 R 569, image 352, matricule n° 822"],["Naissance d'Alphonse Eugène Courtillat, 13 mai 1872, Neuvy-sur-Barangeon","Archives départementales du Cher, naissances de Neuvy-sur-Barangeon 1863-1872, vue 112, acte n° 15 de 1872"]]},
  "eocourtillat": {"nom":"Courtillat","prenom":"Ernest","fil":"l","r":4,"x":0,"annexe":1,"complet":"Ernest Octave","src":["cher"],"n":["15/05/1874","Neuvy-sur-Barangeon (Cher)"],"doute":"on ne sait pas encore ce qu'il est devenu","trouve":[["Né le 15 mai 1874 à quatre heures du matin, au bourg de Neuvy.","cher"]],"actes":[["Naissance d'Ernest Octave Courtillat, 15 mai 1874, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 29, acte n° 15 de 1874"]]},
  "cecourtillat": {"nom":"Courtillat","prenom":"Célestin","fil":"l","r":4,"x":0,"annexe":1,"complet":"Célestin Charles Ernest","src":["cher","cherR"],"n":["2/04/1876","Neuvy-sur-Barangeon (Cher)"],"doute":"on ne sait pas encore ce qu'il est devenu","trouve":[["Né le 2 avril 1876. Sa mère est dite épicière pour la première fois : la boutique du bourg existe donc dès 1876.","cher"],["Menuisier, il s'engage pour trois ans le 1er avril 1897 dans une compagnie d'artificiers ; il devient premier artificier le 17 septembre 1898 et rentre en avril 1900, certificat de bonne conduite en poche.","cherR"],["Dès août 1900 il est en banlieue parisienne : Noisy-le-Sec, 100 rue de la Forge, puis Saint-Maur, rue de la République, en 1904.","cherR"],["Mobilisé le 12 août 1914, il est détaché le 30 juillet 1915 à l'atelier de Mehun-sur-Yèvre, dans le Cher. Démobilisé le 16 février 1919, il se retire à Neuvy-sur-Barangeon, son village natal.","cherR"]],"notes":["Menuisier. Artificier pendant son service, il passe la Grande Guerre dans un atelier d'armement du Cher."],"actes":[["Fiche matricule de Célestin Charles Ernest Courtillat, classe 1896","Archives du Cher, registres matricules, 2 R 593, image 472, matricule n° 1889"],["Naissance de Célestin Charles Ernest Courtillat, 2 avril 1876, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 67, acte n° 22 de 1876"]]},
  "epcourtillat": {"nom":"Courtillat","prenom":"Ernestine","fil":"l","r":4,"x":0,"annexe":1,"complet":"Ernestine Pauline","src":["cher","paris"],"n":["3/10/1879","Neuvy-sur-Barangeon (Cher)"],"d":["29/12/1959","Paris 14e"],"doute":"son mariage avec Louis Malichaud n'est pas retrouvé","trouve":[["Née le 3 octobre 1879. Son oncle Hippolyte Dépêche, tailleur, est témoin avec son grand-père. Une mention en marge dit qu'elle est morte à Paris, dans le 14e arrondissement, un 29 décembre.","cher"],["Morte chez elle, 4 rue Thibaud, le 29 décembre 1959 à trois heures et demie du matin, à quatre-vingts ans. Elle est veuve de Louis Malichaud.","paris"]],"actes":[["Naissance d'Ernestine Pauline Courtillat, 3 octobre 1879, Neuvy-sur-Barangeon","Archives départementales du Cher, 3E 5118, naissances de Neuvy-sur-Barangeon, vue 131, acte n° 36 de 1879"],["Décès d'Ernestine Pauline Courtillat, 29 décembre 1959, Paris 14e","Archives de Paris, 14D 520, vue 13, acte n° 5093","https://archives.paris.fr/_recherche-images/show/424985/image/302106/12/pct:48,0,52,100/1400,/0/default.jpg"]]},
  "jeblack": {"nom":"Black","prenom":"John","fil":"l","r":3,"x":0,"annexe":1,"complet":"John Embleton","src":["familysearch","fsArbre"],"n":["27/08/1873","Lambeth (Londres)"],"d":["10/08/1961","Sussex (Angleterre)"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte","trouve":[["Père d'Ian, d'après son acte de baptême. En 1901, la famille vit à Stoke, un quartier de Guildford.","familysearch"],["Un arbre en ligne le suit de recensement en recensement : Clapham en 1881, Wandsworth en 1891, Guildford en 1901, Rickmansworth en 1911. Il meurt en août 1961, deux mois avant son fils.","fsArbre"]],"actes":[["Baptême d'Ian Embleton Black, 23 mars 1901, Guildford","FamilySearch, « England Births and Christenings, 1538-1975 », fiche JS2Y-4P1"]]},
  "eporter": {"nom":"Porter","prenom":"Emily","fil":"l","r":3,"x":0,"annexe":1,"complet":"Emily Euretta","src":["familysearch","fsArbre"],"n":["10/11/1874","Norbiton (Surrey, Angleterre)"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte ; on ne sait pas quand elle est morte","trouve":[["Mère d'Ian, d'après son acte de baptême et le recensement de 1901.","familysearch"]],"actes":[["Baptême d'Ian Embleton Black, 23 mars 1901, Guildford","FamilySearch, « England Births and Christenings, 1538-1975 », fiche JS2Y-4P1"]]},
  "gblack": {"nom":"Black","prenom":"Gordon","fil":"l","r":4,"x":0,"annexe":1,"complet":"Gordon Embleton","src":["fsArbre"],"n":["1904"],"d":["1984"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte"},
  "sblack": {"nom":"Black","prenom":"Shirley","fil":"l","r":4,"x":0,"annexe":1,"complet":"Shirley Embleton","src":["fsArbre"],"n":["1907"],"d":["2004"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte"},
  "algblack": {"nom":"Black","prenom":"Algernon","fil":"l","r":2,"x":0,"annexe":1,"src":["fsArbre"],"n":["1828"],"d":["1910"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte"},
  "ecantor": {"nom":"Cantor","prenom":"Elizabeth","fil":"l","r":2,"x":0,"annexe":1,"src":["fsArbre"],"n":["1839"],"d":["1919"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte","trouve":[["Onze enfants d'après un arbre en ligne ; John Embleton, le père d'Ian, est né en 1873.","fsArbre"]]},
  "aporter": {"nom":"Porter","prenom":"Arthur","fil":"l","r":2,"x":0,"annexe":1,"src":["fsArbre"],"n":["1832"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte"},
  "sasimpson": {"nom":"Simpson","prenom":"Sarah","fil":"l","r":2,"x":0,"annexe":1,"complet":"Sarah Alicia","src":["fsArbre"],"n":["1851"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte"},
  "ctyndall": {"nom":"Tyndall","prenom":"Cecil","fil":"l","r":3,"x":0,"annexe":1,"complet":"Cecil Charles Robert","src":["familysearch","fsArbre"],"n":["8/11/1868","Kamptee (Inde)"],"d":["14/01/1917","Londres (Kensington)"],"notes":["Pasteur de l'Église d'Angleterre, né aux Indes dans une ville de garnison ; en 1901, il tient la paroisse de Washford Pyne, un village du Devon."],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte","trouve":[["Au recensement de 1901 : trente-deux ans, né à Kamptee, aux Indes, sujet britannique, « clergyman, Church of England », à Washford Pyne.","familysearch"],["Un arbre en ligne le dit né le 8 novembre 1868 et mort à Kensington le 14 janvier 1917 ; sa fille Doris avait dix-sept ans.","fsArbre"]],"actes":[["Recensement de 1901 : le presbytère de Washford Pyne (Devon)","FamilySearch, « England and Wales Census, 1901 », district de Crediton, fiche XSWV-T8J"]]},
  "mferens": {"nom":"Ferens","prenom":"Margaret","fil":"l","r":3,"x":0,"annexe":1,"complet":"Margaret Pickernell","src":["familysearch","fsArbre"],"n":["1866","Durham (Angleterre)"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte ; on ne sait pas quand elle est morte","trouve":[["Au recensement de 1901 : trente-quatre ans, née à Durham, femme du pasteur de Washford Pyne.","familysearch"],["Veuve en 1917, elle se remarie à Kensington en 1925, un an après le mariage de sa fille.","fsArbre"]],"actes":[["Recensement de 1901 : le presbytère de Washford Pyne (Devon)","FamilySearch, « England and Wales Census, 1901 », district de Crediton, fiche XSWV-T8J"]]},
  "thtyndall": {"nom":"Tyndall","prenom":"Thomas","fil":"l","r":2,"x":0,"annexe":1,"complet":"Thomas Harman","src":["fsArbre"],"n":["1842"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte"},
  "clwebb": {"nom":"Webb","prenom":"Cecilia","fil":"l","r":2,"x":0,"annexe":1,"complet":"Cecilia Lucy","src":["fsArbre"],"n":["1844"],"d":["1931"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte","trouve":[["Mariée à Dawlish, dans le Devon, en novembre 1867 ; son premier fils naît un an plus tard aux Indes.","fsArbre"]]},
  "whferens": {"nom":"Ferens","prenom":"William","fil":"l","r":2,"x":0,"annexe":1,"complet":"William Henry","src":["fsArbre"],"n":["1826"],"d":["1881"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte"},
  "mjsimpson": {"nom":"Simpson","prenom":"Margaret","fil":"l","r":2,"x":0,"annexe":1,"complet":"Margaret Jane","src":["fsArbre"],"n":["1837"],"d":["1889"],"doute":"ses dates viennent d'un arbre collaboratif en ligne, pas d'un acte"}
},
unions: [
  {"parents":["jacquesv3","houet"],"ajout":["jeanmarc","mchristine","francois"]},
  {"parents":["maurice","jumeau"],"ajout":["henry","monique"]},
  {"parents":["jeanmarc","depoilly"],"enfants":["martin","cecile"]},
  {"parents":["mchristine","philippeg"],"enfants":["fabien","felix"]},
  {"parents":["florence","francois"],"enfants":["sebastien","julien","adrien"]},
  {"parents":["denise","henry"],"enfants":["martine","dominique","christopheg"]},
  {"parents":["henry","antoinette"],"enfants":["hugues"]},
  {"parents":["monique","cossard"],"enfants":["catherine","patrick","philippec"]},
  {"parents":["fabien","quilis"],"enfants":["theodore","apolline"]},
  {"parents":["sebastien","louise"],"enfants":["nanon","gaby","tom"]},
  {"parents":["julien","cathy"],"enfants":["titouan","ava"]},
  {"parents":["adrien","pauline"],"enfants":["malo","elouan"]},
  {"parents":["pierre1","dechenaux"],"enfants":["pierre2"],"m":["1789","","Mariés en février 1789."]},
  {"parents":["pierre2","gandit"],"enfants":["jpierre"],"m":["27/01/1816","Biol (Isère)"]},
  {"parents":["jpierre","beranger"],"enfants":["pfelix"],"m":["11/06/1853","Biol (Isère)"]},
  {"parents":["pfelix","hortense"],"enfants":["feliciem","theodorem","felixm","charlesm"]},
  {"parents":["jbceccaldi","pietri"],"enfants":["abbeeugene","jthomas"]},
  {"parents":["amassimi","benedetti"],"enfants":["jmassimi"]},
  {"parents":["jthomas","jmassimi"],"enfants":["livie","philippecec","eugenecec"],"m":["1874","","Contrat de mariage signé le 25 novembre 1874 devant le notaire d'Evisa ; le mariage suit."]},
  {"parents":["felixm","livie"],"enfants":["felixeug","philippem","georgesm"],"m":["10/07/1913","Paris 17e","Bénédiction nuptiale à Sainte-Marie des Batignolles, d'après le faire-part. Un arbre en ligne retient le 9 juillet : peut-être le mariage civil."]},
  {"parents":["lesanson","foure"],"enfants":["lnsanson"],"m":["10/06/1850","Dieppe"]},
  {"parents":["hajoutel","massif"],"enfants":["hjoutel"],"m":["8/07/1851","Bolbec (Seine-Maritime)","Contrat de mariage chez Me Letellier, notaire à Bolbec, le 3 juin 1851."]},
  {"parents":["lnsanson","hjoutel"],"enfants":["hlsanson","lhsanson","hfsanson","lusanson","yvonne","jusanson","masanson"],"m":["12/01/1875","Bolbec (Seine-Maritime)","Contrat de mariage signé le 29 décembre 1874 chez un notaire de Bolbec."]},
  {"parents":["edgard","yvonne"],"enfants":["louisd","jane"],"m":["14/05/1919","Dieppe","Le contrat de mariage est signé le même jour chez un notaire de Dieppe. Le tableau de famille disait le 19 mai : l'acte dit le 14."]},
  {"parents":["philippem","jane"],"enfants":["louisf","florence"],"m":["24/11/1949","Dieppe"]},
  {"parents":["julesd","mmassot"],"enfants":["edgard"],"m":["18/09/1890","Gricourt (Aisne)","Contrat de mariage signé deux jours plus tôt chez un notaire de Saint-Quentin."]},
  {"parents":["emiled","croquet"],"enfants":["julesd"],"m":["22/08/1860","Maissemy (Aisne)"]},
  {"parents":["cmassot","pamassot"],"enfants":["mmassot"]},
  {"parents":["pfdomissy","morant"],"enfants":["emiled"],"m":["1/06/1836","Vermand (Aisne)"]},
  {"parents":["caadomissy","hennesen"],"enfants":["pfdomissy"],"m":["31/07/1807","Vermand (Aisne)"]},
  {"parents":["ladomissy","clerot"],"enfants":["caadomissy"],"m":["1759"]},
  {"parents":["jeandomissy","devraine"],"enfants":["ladomissy"]},
  {"parents":["pierredomissy","boinet"],"enfants":["jeandomissy"],"m":["29/07/1698","Vermand (Aisne)"]},
  {"parents":["asanson","voisin"],"enfants":["lesanson"],"m":["22/01/1822","Herbouville (Seine-Maritime)","Herbouville est aujourd'hui rattachée à Saint-Ouen-le-Mauger."]},
  {"parents":["jlfoure","greboval"],"enfants":["foure"],"m":["1/05/1829","Étran (Seine-Maritime)","Étran est aujourd'hui rattachée à Martin-Église, aux portes de Dieppe. Le mariage est célébré à neuf heures du soir."]},
  {"parents":["jbjoutel","varin"],"enfants":["hajoutel"],"m":["20/10/1827","Bernières (Seine-Maritime)"]},
  {"parents":["umassif","fremont"],"enfants":["massif"],"m":["7/02/1832","Saint-Romain-de-Colbosc (Seine-Maritime)"]},
  {"parents":["pascallm","mariannelq"],"enfants":["louise"]},
  {"parents":["gulouis","gufournot"],"enfants":["philippeg"],"m":["25/08/1947","Illois"]},
  {"parents":["guemile","guboulongne"],"enfants":["gulouis","guedmond2"],"m":["9/10/1911","","Date relevée dans un arbre en ligne."]},
  {"parents":["guedmond","gudumenil"],"enfants":["gusuzanne","guemile"],"m":["28/08/1884","Pantin","L'acte de naissance de leur fils, en 1887, les dit mariés à Pantin le 28 août 1884 ; un arbre en ligne donnait le 29, à Paris. L'acte de mariage lui-même reste à lire."]},
  {"parents":["gualphonse","gunoblet"],"enfants":["guedmond","gumamelie","gucamille","gumarius"],"m":["7/01/1850","Richemont"]},
  {"parents":["guljdumenil","gusiroy"],"enfants":["gudumenil"],"m":["24/03/1844","Paris 9e"]},
  {"parents":["gujnl","guhoullier"],"enfants":["gupelagie","gualphonse"],"m":["8/02/1820","La Guéroulde"]},
  {"parents":["gulenoblet","gucanaple"],"enfants":["gunoblet"],"m":["4/04/1826","Lignières ou Foucaucourt"]},
  {"parents":["guljbdumenil","gubourgoin"],"enfants":["guljdumenil"]},
  {"parents":["gufjsiroy","gutoutin"],"enfants":["gusiroy"]},
  {"parents":["gunicolas2","gubordeaux"],"enfants":["gujnl"]},
  {"parents":["gumfhoullier","gupetit"],"enfants":["guhoullier","gumadhoullier"],"m":["18/01/1791","Richemont"]},
  {"parents":["gunicolas1","gugirard"],"enfants":["gunicolas2"],"m":["27/07/1739","Chandai (Orne)"]},
  {"parents":["gudhoullier","gucroise"],"enfants":["gumfhoullier"],"m":["26/04/1740","Aubermesnil-aux-Érables"]},
  {"parents":["gudaboval","gupelagie"],"enfants":["guamedee"],"m":["25/06/1844","Montmarquet"]},
  {"parents":["gucamille","gudingreville"],"enfants":["gumadeleine"],"m":["31/01/1883","Richemont"]},
  {"parents":["gumarius","guduquesnoy"],"enfants":["gumaurice"],"m":["22/06/1896","Paris"]},
  {"parents":["gumoulin","gumadeleine"],"enfants":["gumvmoulin"]},
  {"parents":["gumaurice","gulapointe"],"enfants":["guodette"]},
  {"parents":["guedmond2","gugenty"],"enfants":["gujeanpierre","guclaude"]},
  {"parents":["gupiedalu","gumvmoulin"],"enfants":["gumichele"]},
  {"parents":["gujeggli","guodette"],"enfants":["gugenevieve","gumichel","gufrancis"]},
  {"parents":["gujeanpierre","guchatelain"],"enfants":["gustephane","gudorothee"]},
  {"parents":["guclaude","gualzieu"],"enfants":["gumathilde","guromain","gulaure"]},
  {"parents":["philippeg","gudelage"],"enfants":["gualdrick","guloic"]},
  {"parents":["gulegendre","gumichele"],"enfants":["gujplegendre","gudlegendre"]},
  {"parents":["gudesportes","gugenevieve"],"enfants":["guolivier"]},
  {"parents":["gumandel","gugenevieve"],"enfants":["gulisa"]},
  {"parents":["guguinot","gugenevieve"],"enfants":["gufelicie"]},
  {"parents":["gumichel","gumalledant"],"enfants":[]},
  {"parents":["gufrancis","gupiniau"],"enfants":[]},
  {"parents":["gufrancis","guwengue"],"enfants":["gubarbara"]},
  {"parents":["gustephane","gugranier"],"enfants":["gueleonore","gunathan"]},
  {"parents":["guacet","gudorothee"],"enfants":["guleni"]},
  {"parents":["guregnault","gumathilde"],"enfants":["guleonard"]},
  {"parents":["gubonnot","gulaure"],"enfants":[]},
  {"parents":["guloic","guletorch"],"enfants":[]},
  {"parents":["gulavaine","gudlegendre"],"enfants":["gumaxime","guclement","gujuliette"]},
  {"parents":["guolivier","gulehurt"],"enfants":["guantoine"]},
  {"parents":["guolivier","guchristine"],"enfants":["gutony"]},
  {"parents":["gucharpentier","gubarbara"],"enfants":[]},
  {"parents":["guantoine","gumanon"],"enfants":[]},
  {"parents":["gujean","gulorette"],"enfants":["gunicolas1"]},
  {"parents":["gufgirard","gulef"],"enfants":["gugirard"]},
  {"parents":["gudenis","guyvon"],"enfants":["gudhoullier"]},
  {"parents":["gupcroise","guboutin"],"enfants":["gucroise"]},
  {"parents":["gujpetit","gulaforce"],"enfants":["gupetit"]},
  {"parents":["guleduquesnoy","gulallemand"],"enfants":["guduquesnoy"]},
  {"parents":["flaunay","poirier"],"enfants":["launay"]},
  {"parents":["jclemiere","coste"],"enfants":["pascallm"],"m":["28/09/1936","Lacenas (Rhône)","C'est la date écrite en marge de son acte de naissance. La famille retenait le 29, des arbres en ligne le 25 ou le 26. Le registre de Lacenas de 1936 n'est pas en ligne : il se lit seulement en salle, aux archives du Rhône."]},
  {"parents":["lmauguste","blot"],"enfants":["jclemiere"],"m":["21/04/1908","Paris 17e"]},
  {"parents":["phennesen","mrdomissy"],"enfants":["hennesen"]},
  {"parents":["fcoste","montauzan"],"enfants":["coste"],"m":["7/12/1909","Lacenas (Rhône)"]},
  {"parents":["gmstephane","dugas"],"enfants":["montauzan"],"m":["23/10/1866","Aurec-sur-Loire (Haute-Loire)","Un arbre en ligne écrit le 22 octobre."]},
  {"parents":["gmphilippe2","poidebard"],"enfants":["gmstephane"],"m":["1822"]},
  {"parents":["gmphilippe1","gourd"],"enfants":["gmphilippe2"]},
  {"parents":["duzenon","layvillere"],"enfants":["dugas"],"m":["21/11/1835"]},
  {"parents":["ducamille","jacquet"],"enfants":["duzenon"],"m":["1798"]},
  {"parents":["dujacques","regnault"],"enfants":["ducamille"]},
  {"parents":["tpicat","mmepicat"],"enfants":["hortense"]},
  {"parents":["lcsanson","losme"],"enfants":["asanson"]},
  {"parents":["nvoisin","folenfant"],"enfants":["voisin"]},
  {"parents":["jffoure","benet"],"enfants":["jlfoure"]},
  {"parents":["lagreboval","binet"],"enfants":["greboval"]},
  {"parents":["pejoutel","auvray"],"enfants":["jbjoutel"]},
  {"parents":["npvarin","quesnel"],"enfants":["varin"]},
  {"parents":["jnmassif","tocqueville"],"enfants":["umassif"],"m":["8/07/1806","Les Trois-Pierres (Seine-Maritime)","Date rappelée dans l'acte de naissance de leur fils Ursin, en 1808 ; l'acte de mariage lui-même reste à lire."]},
  {"parents":["nwfremont","osmont"],"enfants":["fremont"]},
  {"parents":["jfoure","jolly"],"enfants":["jffoure"]},
  {"parents":["jbenet","sadee"],"enfants":["benet"]},
  {"parents":["bgranger","seignot"],"enfants":["granger"],"m":["10/07/1869","Paris 20e","Contrat de mariage du 1er juillet 1869 chez Me Meunié, notaire à Paris : le même notaire que pour leur fille, en 1898."]},
  {"parents":["cgaujal","leveque"],"enfants":["henrylouis"],"m":["27/07/1868","Nantes","Selon un arbre en ligne qui cite l'acte (n° 91) : pas encore relu par nous. Pas de contrat de mariage."]},
  {"parents":["bgranger0","lenoble"],"enfants":["bgranger"],"m":["1820","Paris","Selon un relevé de la paroisse Notre-Dame de Bonne-Nouvelle : acte à retrouver."]},
  {"parents":["nseignot","mdets"],"enfants":["seignot"]},
  {"parents":["fleveque","pridel"],"enfants":["leveque"]},
  {"parents":["jeanlq","deniseblack"],"enfants":["mariannelq"]},
  {"parents":["jducoin","dubost"],"enfants":["barthelemy"]},
  {"parents":["ljumeau","daigneau"],"enfants":["jumeau"],"m":["25/01/1906","Paris 17e"]},
  {"parents":["adaigneau","gardon"],"enfants":["daigneau"]},
  {"parents":["lmalfred","alevesque"],"enfants":["lmauguste"],"m":["20/03/1867","La Haye-du-Puits (Manche)"]},
  {"parents":["hblot","souchard"],"enfants":["blot"],"m":["5/11/1881","Versailles"]},
  {"parents":["alequiller","courtillat"],"enfants":["jeanlq"],"m":["30/05/1914","Paris 2e"]},
  {"parents":["fecoste","cozon"],"enfants":["fcoste"]},
  {"parents":["nlequiller","herbet"],"enfants":["alequiller"]},
  {"parents":["acourtillat","depeche"],"enfants":["lmcourtillat","alcourtillat","aecourtillat","eocourtillat","cecourtillat","epcourtillat","ajcourtillat","courtillat"],"m":["14/02/1865","Neuvy-sur-Barangeon (Cher)"]},
  {"parents":["ceblot","tisanne"],"enfants":["hblot"],"m":["3/06/1848","Versailles"]},
  {"parents":["etsouchard","boucher"],"enfants":["souchard"]},
  {"parents":["lmalexis","lepoupet"],"enfants":["lmalfred"]},
  {"parents":["jlblot","adfisanne"],"enfants":["ceblot"]},
  {"parents":["plfisanne","coudres"],"enfants":["tisanne"],"m":["1826","Versailles","d'après un relevé des mariages"]},
  {"parents":["jfcoudret"],"enfants":["coudres"]},
  {"parents":["jbcourtillat","rduvau"],"enfants":["acourtillat"]},
  {"parents":["pflevesque","rflemiere"],"enfants":["alevesque"]},
  {"parents":["vlemiere","cquentin"],"enfants":["rflemiere"],"m":["4/08/1814","Saint-Malo-de-la-Lande (Manche)"]},
  {"parents":["jjlemiere","rdurand"],"enfants":["vlemiere"]},
  {"parents":["hfsanson","nisson"],"enfants":[]},
  {"parents":["lusanson","hlion"],"enfants":[]},
  {"parents":["masanson","perot"],"enfants":[]},
  {"parents":["jusanson","yjoseph"],"enfants":["edithsanson"]},
  {"parents":["louisd","edithsanson"],"enfants":[],"m":["22/04/1950","Grand-Lahou (Côte d'Ivoire)"]},
  {"parents":["cflemiere","mjfillastre"],"enfants":["lmalexis"]},
  {"parents":["mquentin"],"enfants":["cquentin"]},
  {"parents":["ianblack","dtyndall"],"enfants":["deniseblack"],"m":["été 1924","Londres (Kensington)"]},
  {"parents":["aalequiller","acordier"],"enfants":["nlequiller"]},
  {"parents":["pdepeche","mlarive"],"enfants":["depeche"]},
  {"parents":["jeblack","eporter"],"enfants":["ianblack","gblack","sblack"],"m":["1898"]},
  {"parents":["algblack","ecantor"],"enfants":["jeblack"],"m":["27/08/1859","Prittlewell (Essex, Angleterre)"]},
  {"parents":["aporter","sasimpson"],"enfants":["eporter"],"m":["23/09/1873","Kingston upon Thames (Angleterre)"]},
  {"parents":["ctyndall","mferens"],"enfants":["dtyndall"],"m":["9/10/1898","Morpeth (Northumberland, Angleterre)"]},
  {"parents":["thtyndall","clwebb"],"enfants":["ctyndall"],"m":["7/11/1867","Dawlish (Devon, Angleterre)"]},
  {"parents":["whferens","mjsimpson"],"enfants":["mferens"],"m":["8/11/1858","York (Angleterre)"]}
],
visite: [
 {
  "an": "1698",
  "titre": "Côté maternel : les bergers de Vermand",
  "texte": "Le 29 juillet 1698, à Vermand, en Picardie, le berger Pierre Domissy épouse Barbe Boinet. Leurs descendants restent au village plus d'un siècle et demi : berger, manouvrier et boucher, puis tisseurs de coton. En 1890, Jules Domissy épouse une institutrice ; leur fils finira armateur à Dieppe.",
  "qui": [
   "pierredomissy",
   "boinet",
   "jeandomissy",
   "ladomissy",
   "caadomissy",
   "pfdomissy",
   "emiled",
   "julesd",
   "mmassot"
  ],
  "fiche": "pierredomissy",
  "src": [
   "captures"
  ]
 },
 {
  "an": "1739",
  "titre": "Les Guillemarre, de l'Orne à Aumale",
  "texte": "Une autre famille rejoint l'arbre par un mariage : les Guillemarre. Nicolas, baptisé à Chandai en 1703, s'y marie le 27 juillet 1739. Ses descendants vivent à L'Aigle, puis à Richemont et à Aumale : un menuisier, puis un quincaillier. Leur arbre a été dressé à la main par Philippe Guillemarre, en août 2011.",
  "qui": [
   "gunicolas1",
   "gugirard",
   "gunicolas2",
   "gujnl",
   "gualphonse",
   "guedmond",
   "guemile",
   "gulouis",
   "philippeg"
  ],
  "fiche": "gunicolas1",
  "src": [
   "guillemarre",
   "geneaG"
  ]
 },
 {
  "an": "1789",
  "titre": "Côté maternel : les Mermet de Biol",
  "texte": "En février 1789, Pierre Mermet épouse Anne Marguerite Dechenaux. La famille vit à Biol, un village de l'Isère. En juin 1853, leur petit-fils Jean Pierre s'y marie ; dix mois plus tard, son fils naît à Romans, dans la Drôme. Les Mermet ont quitté le village.",
  "qui": [
   "pierre1",
   "dechenaux",
   "pierre2",
   "gandit",
   "jpierre",
   "beranger",
   "pfelix"
  ],
  "fiche": "jpierre",
  "src": [
   "papiers",
   "biol"
  ]
 },
 {
  "an": "1906",
  "titre": "L'abbé et les trois orphelins",
  "texte": "Jean Thomas Ceccaldi et Jeanne Marie Massimi, propriétaires à Piana, sont partis pour les Antilles ; ils meurent en Colombie. Leurs trois enfants, Eugène, Livie et Philippe, sont élevés en Corse par leur oncle, l'abbé Eugène Ceccaldi, ancien missionnaire aux Amériques. Les registres de Saint-Domingue ont brûlé : en 1906 et 1907, dans le canton de Piedicroce, des témoins attestent devant le juge de paix de la naissance de Philippe, puis de Livie.",
  "qui": [
   "jthomas",
   "jmassimi",
   "abbeeugene",
   "eugenecec",
   "livie",
   "philippecec"
  ],
  "fiche": "abbeeugene",
  "src": [
   "papiersC",
   "renaissance"
  ]
 },
 {
  "an": "1913",
  "titre": "Romans, la Corse, Saint-Domingue",
  "texte": "Le 10 juillet 1913, à Paris, en l'église Sainte-Marie des Batignolles, Félix Mermet, fils d'industriels de Romans, épouse Livie Ceccaldi. Elle est née à San Pedro de Macorís, en République dominicaine, de parents corses ; orpheline, elle a grandi en Corse chez son oncle l'abbé. Leur fils Philippe naîtra en 1917 : il portera le prénom de l'oncle qu'il n'a pas connu.",
  "qui": [
   "felixm",
   "livie",
   "jthomas",
   "jmassimi",
   "philippem"
  ],
  "fiche": "livie",
  "src": [
   "papiers",
   "papiersC",
   "renaissance"
  ]
 },
 {
  "an": "1914",
  "titre": "Dix jours après la déclaration de guerre",
  "texte": "Le 13 août 1914, Charles Mermet, soldat au 75e de ligne, est tué au col de Sainte-Marie, en Alsace. Il a 19 ans ; c'est le frère cadet de Félix. À Romans, sa mère Hortense, veuve depuis seize ans, fait imprimer le faire-part.",
  "qui": [
   "charlesm",
   "hortense",
   "felixm",
   "pfelix"
  ],
  "fiche": "charlesm",
  "src": [
   "papiersC"
  ]
 },
 {
  "an": "1916",
  "titre": "Deux frères à Verdun",
  "texte": "Avril 1916. L'adjudant Philippe Ceccaldi, déjà blessé deux fois, est tué d'une balle au front près de Douaumont. Son frère Eugène, payeur aux armées, l'avait embrassé la veille. Il écrit aussitôt au général pour prendre sa place à la tête de la section. « L'Écho de la Corse » raconte l'histoire le 28 mai.",
  "qui": [
   "philippecec",
   "eugenecec",
   "livie",
   "felixm"
  ],
  "fiche": "philippecec",
  "src": [
   "echo",
   "papiers"
  ]
 },
 {
  "an": "1919",
  "titre": "Dieppe, le port",
  "texte": "Le 14 mai 1919, à Dieppe, Edgard Domissy, encore mobilisé, épouse Yvonne Sanson, fille d'un épicier de la ville. Employé des contributions, il devient restaurateur, puis armateur de bateaux de pêche. L'un d'eux s'appellera « La Florence », comme sa petite-fille.",
  "qui": [
   "edgard",
   "yvonne",
   "lnsanson",
   "hjoutel",
   "louisd",
   "jane"
  ],
  "fiche": "edgard",
  "src": [
   "papiers",
   "captures",
   "seinemaritime"
  ]
 },
 {
  "an": "1949",
  "titre": "De Dieppe à Lomé",
  "texte": "Le 24 novembre 1949, à Dieppe, Philippe Mermet épouse Jane Domissy. Dans les années 1950, ils vivent à Lomé, au Togo, alors administré par la France : leurs deux enfants y naissent. Philippe, lui, vivra 100 ans.",
  "qui": [
   "philippem",
   "jane",
   "louisf",
   "florence"
  ],
  "fiche": "philippem",
  "bouton": "Voir la fiche de Philippe",
  "src": [
   "papiers",
   "togo"
  ]
 },
 {
  "an": "2026",
  "titre": "La quatorzième génération",
  "texte": "Neuf cousins et cousines, de Théodore à Elouan. Au-dessus d'eux, les fils remontent sans se rompre : côté paternel jusqu'à la Creuse des années 1610, côté maternel jusqu'à la Picardie de 1698.",
  "qui": [
   "theodore",
   "apolline",
   "nanon",
   "gaby",
   "tom",
   "titouan",
   "ava",
   "malo",
   "elouan"
  ],
  "src": [
   "feuille",
   "papiers"
  ]
 }
],
sources: {
 "papiers": [
  "Tableau « Généalogie famille », dressé dans la famille en 2018",
  ""
 ],
 "biol": [
  "Geneanet, généalogie collective des familles de Biol, par le Club de généalogie du Nord-Isère",
  "https://gw.geneanet.org/biolois_w"
 ],
 "akan": [
  "Wikipédia (en anglais), les prénoms du jour de naissance",
  "https://wikipedia.com/wiki/Akan_name"
 ],
 "togo": [
  "Wikipédia (en anglais), le peuple éwé et l'indépendance du Togo",
  "https://en.wikipedia.com/wiki/Ewe_tribe"
 ],
 "captures": [
  "Arbres en ligne de cousins Domissy et Sanson (Geneanet), copiés dans le dossier de famille en août 2018",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=domissy&prenom=edgard"
 ],
 "echo": [
  "« L'Écho de la Corse » du 28 mai 1916, coupure gardée dans la famille",
  ""
 ],
 "lettre1916": [
  "Lettre du front à Félix et Livie, janvier 1916, gardée dans la famille",
  ""
 ],
 "ajaccio": [
  "Geneanet, relevé d'un registre militaire d'Ajaccio",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=ceccaldi&prenom=jean+thomas"
 ],
 "livieG": [
  "Geneanet, arbres en ligne où figure Livie Ceccaldi",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=ceccaldi&prenom=livie"
 ],
 "dit": [
  "Indiqué par la famille",
  ""
 ],
 "fairepart": [
  "Geneanet, faire-part de mariage indexés",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=lequiller&prenom=marianne"
 ],
 "guillemarre": [
  "Arbre de la famille Guillemarre, dressé à la main par Philippe Guillemarre en août 2011 : la source d'origine de cette branche",
  ""
 ],
 "geneaG": [
  "Geneanet, arbres en ligne où figurent les Guillemarre de Richemont et d'Aumale",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=guillemarre&prenom=edmond"
 ],
 "geneaN": [
  "Geneanet, relevés de mariages de l'Eure et de la Somme",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=guillemarre&prenom=nicolas"
 ],
 "filaeG": [
  "Filae, le nom Guillemarre",
  "https://www.filae.com/nom-de-famille/GUILLEMARRE.html"
 ],
 "vauxmarie": [
  "Cirkwi, le monument de la bataille de la Vaux-Marie",
  "https://www.cirkwi.com/en/point-interet/1627876-monuments-de-la-bataille-de-vaux-marie"
 ],
 "rembercourt": [
  "Chemins de mémoire, la nécropole nationale de Rembercourt-aux-Pots",
  "https://www.cheminsdememoire.gouv.fr/en/node/3517"
 ],
 "geneaC": [
  "Geneanet, relevés de mariages de l'Aisne",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=croquet&prenom=zephora"
 ],
 "actes": [
  "Actes d'état civil gardés dans la famille",
  ""
 ],
 "geneaLM": [
  "Geneanet, arbres en ligne et avis de décès où figurent les Le Mière",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=le+miere&prenom=jean+claude"
 ],
 "geneaH": [
  "Geneanet, arbres en ligne où figure Pélagie Hennesen",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=hennesen&prenom=pelagie"
 ],
 "geneaD": [
  "Geneanet, relevés de Campneuseville (mariage, cimetière)",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=dingreville&prenom=aurore"
 ],
 "filaeMe": [
  "Filae, le nom Mermet",
  "https://www.filae.com/nom-de-famille/MERMET.html"
 ],
 "filaeDo": [
  "Filae, le nom Domissy",
  "https://www.filae.com/nom-de-famille/DOMISSY.html"
 ],
 "filaeCe": [
  "Filae, le nom Ceccaldi",
  "https://www.filae.com/nom-de-famille/CECCALDI.html"
 ],
 "filaeGa": [
  "Filae, le nom Gaujal",
  "https://www.filae.com/nom-de-famille/GAUJAL.html"
 ],
 "filaeFo": [
  "Filae, le nom Fourgeau",
  "https://www.filae.com/nom-de-famille/FOURGEAU.html"
 ],
 "filaeHo": [
  "Filae, le nom Houllier",
  "https://www.filae.com/nom-de-famille/HOULLIER.html"
 ],
 "filaeLe": [
  "Filae, le nom Lequiller",
  "https://www.filae.com/nom-de-famille/LEQUILLER.html"
 ],
 "filaeSc": [
  "Filae, le nom Schilles",
  "https://www.filae.com/nom-de-famille/SCHILLES.html"
 ],
 "geneaCo": [
  "Geneanet, arbres en ligne où figure Cécile Coste",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=coste&prenom=cecile+marie+louise+stephane"
 ],
 "geneaMo": [
  "Geneanet, arbres en ligne et registre de mariage du Rhône où figurent les Germain de Montauzan",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=germain+de+montauzan&prenom=raymonde"
 ],
 "geneaGm": [
  "Geneanet, arbres en ligne où figure Stéphane Germain de Montauzan",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=germain+de+montauzan&prenom=stephane"
 ],
 "geneaDu": [
  "Geneanet, arbres en ligne où figurent les Dugas du Villard",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=dugas+du+villard"
 ],
 "wikiGm": [
  "Wikipédia, Camille Germain de Montauzan",
  "https://fr.wikipedia.org/wiki/Camille_Germain_de_Montauzan"
 ],
 "papiersC": [
  "Papiers Ceccaldi et Mermet gardés dans la famille : testament de 1871, acte de notoriété et contrat de mariage de 1874, actes de notoriété de 1906 et 1907, avis du 5e régiment d'infanterie, lettres du front de 1916, faire-part",
  ""
 ],
 "renaissance": [
  "« La Renaissance de la Corse », 31 octobre 1912 et juillet 1913, coupures gardées dans la famille",
  ""
 ],
 "paris": [
  "Archives de Paris, état civil en ligne (naissances, mariages, décès des 14e, 15e, 17e et 20e arrondissements, 1869-1949)",
  "https://archives.paris.fr/archives-numerisees/etat-civil-de-paris/etat-civil-a-partir-de-1860/consulter-les-actes-detat-civil"
 ],
 "geneaGr": [
  "Geneanet, relevés de mariages de Paris",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=granger&prenom=benjamin"
 ],
 "geneaGa": [
  "Geneanet, arbres en ligne et relevés pour le nom Gaujal",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=gaujal&prenom=camille"
 ],
 "insee": [
  "Fichier des personnes décédées de l'INSEE (données ouvertes, décès depuis 1970)",
  "https://deces.matchid.io/"
 ],
 "mdh": [
  "Mémoire des hommes (ministère des Armées), base des Morts pour la France de la Première Guerre mondiale",
  "https://www.memoiredeshommes.defense.gouv.fr/"
 ],
 "yvelines": [
  "Archives départementales des Yvelines, état civil en ligne",
  "https://archives.yvelines.fr/"
 ],
 "creuse": [
  "Archives départementales de la Creuse, état civil en ligne",
  "https://archives.creuse.fr/"
 ],
 "rhone": [
  "Archives du département du Rhône et de la métropole de Lyon, état civil en ligne",
  "https://archives.rhone.fr/"
 ],
 "geneaFi": [
  "Geneanet, relevés d'état civil des Yvelines et faire-part de décès pour le nom Fisanne",
  "https://www.geneanet.org/fonds/individus/?go=1&nom=fisanne&prenom=pierre+louis"
 ],
 "somme": [
  "Archives départementales de la Somme, état civil en ligne",
  "https://archives.somme.fr/"
 ],
 "cher": [
  "Archives départementales du Cher, état civil en ligne",
  "https://www.archives18.fr/"
 ],
 "manche": [
  "Archives départementales de la Manche, état civil en ligne",
  "https://www.archives-manche.fr/"
 ],
 "tableauO": [
  "Tableau de famille dressé par un oncle (décembre 2026), papiers de famille",
  ""
 ],
 "valdemarne": [
  "Archives départementales du Val-de-Marne, état civil en ligne",
  "https://archives.valdemarne.fr/"
 ],
 "gro": [
  "Index de l'état civil d'Angleterre et du pays de Galles (General Register Office), transcrit par FreeBMD",
  "https://www.freebmd.org.uk/"
 ],
 "familysearch": [
  "Relevés de FamilySearch : recensements anglais de 1901 et 1911, baptêmes, index des successions, listes de passagers de New York",
  "https://www.familysearch.org/"
 ],
 "fsArbre": [
  "Arbre collaboratif de FamilySearch, rempli par des particuliers : à confirmer sur les actes",
  "https://www.familysearch.org/"
 ],
 "parisR": [
  "Archives de Paris, recrutement militaire",
  "https://archives.paris.fr/archives-numerisees/sources-genealogiques-complementaires/recrutement-militaire-de-la-seine/consulter-les-registres-matricules-du-recrutement-1887-1921"
 ],
 "mancheR": [
  "Archives départementales de la Manche, registres matricules",
  "https://www.archives-manche.fr/recherche/registres-matricules-militaires"
 ],
 "rhoneR": [
  "Archives du département du Rhône et de la métropole de Lyon, registres matricules",
  "https://archives.rhone.fr/search/form/f125efe6-0734-4542-9ee0-176ee4b3b464"
 ],
 "cherR": [
  "Archives départementales du Cher, registres matricules",
  "https://www.archives18.fr/archives-numerisees/registres-matricules-militaires"
 ],
 "dromeR": [
  "Archives départementales de la Drôme, registres matricules",
  "https://archives.ladrome.fr/search/form/49e77115-e54f-4746-ab2a-2c1bb8897af1"
 ],
 "seinemaritimeR": [
  "Archives de la Seine-Maritime, registres matricules",
  "https://www.archivesdepartementales76.net/archive/recherche/soldats/n:243"
 ],
 "seinemaritime": [
  "Archives de la Seine-Maritime, état civil en ligne",
  "https://www.archivesdepartementales76.net/archive/recherche/etatcivil/n:113"
 ]
},
branches: [
 [
  "philippem",
  "Les Mermet et les Ceccaldi",
  "De Biol à Romans, avec la Corse et Saint-Domingue"
 ],
 [
  "jane",
  "Les Domissy et les Sanson",
  "Des bergers de Vermand au port de Dieppe"
 ],
 [
  "gualphonse",
  "Les Guillemarre",
  "De Chandai à Aumale depuis 1703, ancêtres et descendants",
  "tout"
 ],
 [
  "pascallm",
  "Les Le Mière et les Coste",
  "De Versailles à Lacenas, dans le Rhône"
 ],
 [
  "montauzan",
  "Les Germain de Montauzan et les Dugas du Villard",
  "Du Beaujolais au Velay, jusqu'en 1731",
  "anc"
 ]
],
lieux: [
 {
  "id": "dauphine",
  "nom": "Dauphiné",
  "lat": 45.2,
  "lon": 5.15,
  "fil": "b",
  "place": [
   10,
   4,
   "start"
  ],
  "re": "Romans|Biol|Vinay",
  "titre": "Biol et Romans, en Dauphiné",
  "texte": "Le côté maternel : les Mermet vivent à Biol, un village de l'Isère, puis à Romans, dans la Drôme, à partir de 1854."
 },
 {
  "id": "dieppe",
  "nom": "Dieppe",
  "lat": 49.92,
  "lon": 1.08,
  "fil": "b",
  "place": [
   -10,
   4,
   "end"
  ],
  "re": "Dieppe",
  "titre": "Dieppe",
  "texte": "La ville des Sanson, épiciers, puis des Domissy, armateurs. Philippe Mermet et Jane Domissy s'y marient en 1949 ; il y meurt à 100 ans."
 },
 {
  "id": "vermand",
  "nom": "Vermand",
  "lat": 49.87,
  "lon": 3.15,
  "fil": "b",
  "place": [
   0,
   -13,
   "middle"
  ],
  "re": "Vermand|Maissemy|Gricourt|Saint-Quentin|Nesle",
  "titre": "Vermand, en Picardie",
  "texte": "Le pays des Domissy, de 1698 aux années 1860 : bergers, puis tisseurs de coton. Leurs épouses viennent des villages voisins, autour de Saint-Quentin."
 }
],
trajets: [
 [
  "dauphine",
  "paris",
  "b"
 ],
 [
  "dieppe",
  "paris",
  "b"
 ],
 [
  "vermand",
  "dieppe",
  "b"
 ]
],
groupes: [
 {
  "titre": "Le côté maternel et les familles alliées",
  "intro": "Des papiers gardés dans la famille, des arbres en ligne de cousins, et de quoi replacer chacun dans son temps.",
  "cles": [
   "papiers",
   "captures",
   "echo",
   "lettre1916",
   "ajaccio",
   "livieG",
   "biol",
   "togo",
   "dit",
   "guillemarre",
   "geneaG",
   "geneaN",
   "filaeG",
   "vauxmarie",
   "rembercourt",
   "geneaC",
   "actes",
   "geneaLM",
   "geneaH",
   "geneaD",
   "geneaCo",
   "geneaMo",
   "geneaGm",
   "geneaDu",
   "wikiGm",
   "papiersC",
   "renaissance",
   "paris",
   "geneaGr",
   "geneaGa",
   "insee",
   "mdh",
   "yvelines",
   "creuse",
   "rhone",
   "tableauO",
   "valdemarne",
   "gro"
  ]
 },
 {
  "titre": "D'où viennent les noms",
  "intro": "Le sens des noms de famille et le nombre de naissances en France de 1891 à 1990.",
  "cles": [
   "filaeMe",
   "filaeDo",
   "filaeCe",
   "filaeGa",
   "filaeFo",
   "filaeHo",
   "filaeLe",
   "filaeSc",
   "filaeG"
  ]
 }
],
limites: [
 "Côté maternel, la lignée Domissy vient d'arbres en ligne de cousins : les registres de Vermand restent à lire, surtout pour Jean, mort en 1745, dont le lien avec ses parents est déduit.",
 "La naissance de Jean Thomas Ceccaldi à Piana est probable, pas prouvée : les actes de famille le disent propriétaire à Piana, son acte de naissance reste à lire.",
 "Les frères et sœurs de Philippe Mermet, cités sur le tableau de famille, ne sont pas placés sur l'arbre.",
 "Chez les Guillemarre, les branches de Camille et de Marius sont placées d'après la disposition de l'arbre dressé par Philippe Guillemarre : aucun acte n'a encore été lu.",
 "Les personnes en vie n'ont ici ni date ni lieu : seulement leur nom et leur place dans l'arbre.",
 "Pour beaucoup d'épouses, on ne connaît pas encore les parents : leurs actes de mariage, qui les nomment, restent à lire dans les registres.",
 "Côté Le Mière, les actes sont lus jusqu'aux parents de Jean Claude (naissance de 1910, mariage de 1908, naissance d'Andrée Blot en 1886) ; le mariage de ses grands-parents Blot et Souchard est lu à Versailles (1881), ses grands-parents Le Mière et leurs parents ne sont connus que par des arbres en ligne (La Haye-du-Puits, dans la Manche). Chez les Coste et les Montauzan, le mariage de 1909 et la naissance de Marie Raymonde sont lus à Lacenas ; plus haut, les Germain de Montauzan jusqu'à Philippe, né en 1746, et les Dugas du Villard jusqu'à Jacques, né en 1731 viennent toujours d'arbres en ligne. Côté Lequiller, le mariage des parents de Jean est lu à Paris (1914) : il mène à Abbeville, dans la Somme, et à Neuvy-sur-Barangeon, dans le Cher, où leurs actes de naissance restent à lire.",
 "La génération ajoutée au-dessus des Sanson, Fouré, Joutel et Massif (nés vers 1750-1790) vient de copies d'écran d'un arbre en ligne : plusieurs prénoms y sont coupés, et aucun acte n'a été relu."
],
noms: {
 "Germain de Montauzan": [
  "Les Germain ajoutent à leur nom celui du château de Montauzan, à Lacenas, dans le Rhône.",
  "wikiGm"
 ],
 "Vaugoude": [
  "Un nom rarissime : 21 naissances en France de 1891 à 1990.",
  "filaeV"
 ],
 "Malherbaud": [
  "Il viendrait de « mâlesherbe », les mauvais pâturages. 24 naissances en France de 1891 à 1990, dont 13 dans la Creuse.",
  "filaeM"
 ],
 "Mermet": [
  "Un diminutif de « merme », vieux mot pour « le plus petit » : le surnom du dernier-né. 2 924 naissances en France de 1891 à 1990.",
  "filaeMe"
 ],
 "Domissy": [
  "Un nom très rare : 50 naissances en France de 1891 à 1990, dont 36 dans l'Aisne.",
  "filaeDo"
 ],
 "Ceccaldi": [
  "Un nom corse et italien, tiré de « Cecco », la forme courte de Francesco. 1 761 naissances en France de 1891 à 1990, dont 615 en Corse-du-Sud.",
  "filaeCe"
 ],
 "Gaujal": [
  "Il viendrait d'un ancien nom de personne d'origine franque. 180 naissances en France de 1891 à 1990, surtout dans l'Hérault (62) et le Tarn (55).",
  "filaeGa"
 ],
 "Fourgeau": [
  "Une forme régionale de Fargeau, du latin Ferreolus : le nom d'un évêque de Limoges au VIe siècle. 133 naissances de 1891 à 1990, dont 21 dans la Creuse.",
  "filaeFo"
 ],
 "Houllier": [
  "Un nom d'origine médiévale. 1 485 naissances en France de 1891 à 1990, d'abord en Seine-Maritime (235).",
  "filaeHo"
 ],
 "Lequiller": [
  "Un nom rare : 29 naissances en France de 1891 à 1990, dont 21 en Mayenne.",
  "filaeLe"
 ],
 "Schilles": [
  "48 naissances en France de 1891 à 1990, surtout dans le Bas-Rhin (21) et en Moselle (17).",
  "filaeSc"
 ],
 "Guillemarre": [
  "Il serait une forme de Guillemard, tiré du prénom Guillaume. 60 naissances en France de 1891 à 1990, surtout en Seine-Maritime (19) et dans l'Eure (15).",
  "filaeG"
 ]
}
};

/* Le chemin : la scène conseillée pour chaque pas, et le point de fin de semaine. */
const SCP={e:['matin','ecole','repas','demain','cri','sortie','','fratrie','coucher',''],a:['corvee','imprevu','repas','demain','remarque','soiree','retard','','heure','']};
/* pas à faire une seule fois dans la semaine (les autres : cinq jours) */
const UNE={e:{3:1,6:1,7:'grave',9:1},a:{3:1,6:1,7:'grave',8:1,9:1}};
const PT={a:['Plutôt bien','Par moments seulement','Non, c\'était trop difficile'],b:['Il n\'y en a pas eu, ou presque','Un peu moins fortes, ou moins fréquentes','À peu près pareilles','Plus fortes, ou plus fréquentes']};
/* a = réussite du pas, b = crises, i = pas, g = âge, enc = déjà plus fortes au point précédent */
const PTR=(a,b,i,g,enc)=>b==3?(enc?"Les crises augmentent depuis plus d'une semaine. N'attendez plus : parlez-en au médecin de votre enfant ou à un psychologue."
  :g=='e'&&i==6?"Arrêtez le temps mort pour l'instant, et demandez conseil à un professionnel avant de le reprendre."
  :a==2?"La semaine a été rude. Mettez ce petit pas en pause, et gardez seulement les bons moments ensemble. Parlez de ces crises à un professionnel."
  :(i==4||i==5?"Quand on change sa façon de faire, la colère peut augmenter un peu au début, avant de redescendre. N'ajoutez rien de nouveau.":"Les crises ont été plus fortes cette semaine. N'ajoutez rien de nouveau.")+" S'il y a des coups, des menaces ou un danger, ou si cela continue, parlez-en à un professionnel sans attendre.")
 :a==2?"Ce petit pas était peut-être encore trop grand pour cette semaine. Gardez-le encore un peu, mais à un seul moment de la journée, le plus facile."
 :a==1?"C'est un vrai début : une habitude ne s'installe pas en sept jours. Vous pouvez garder ce petit pas une semaine de plus, ou passer au suivant."
 :"L'habitude commence à s'installer. Gardez-la, et passez au petit pas suivant quand vous le souhaitez.";

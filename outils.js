/* Nouvelles scènes, pause du parent et outils « Préparer » */
Object.assign(SCN.e,{
 repas:{t:"À table !",c:"#c2410c",i:"repas",m:1,k:"On mange dans 5 minutes. Tu mettras les verres ?",s:[
  {a:"Le dîner est prêt. {n} joue dans sa chambre.",e:["J'ai pas faim !"],q:[
   ["Crier : « À table ! Ça fait trois fois ! »",1,-1,"Mais j'arrive !","De loin et en criant, on répète beaucoup et on est peu écouté."],
   ["Aller dans sa chambre : « On mange dans 5 minutes. Tu mettras les verres ? »",-1,1,"… Les verres bleus ?","Prévenir laisse le temps de finir le jeu. Et une petite mission donne une raison de venir."],
   ["« Tant pis, tu mangeras plus tard. »",-1,-1,"Super !","Ce soir, c'est plus calme. Mais votre enfant apprend que refuser suffit pour ne pas venir à table."]]},
  {a:"Un peu plus tard, devant l'assiette, {n} fait la grimace.",e:["Beurk, c'est vert.","J'EN VEUX PAS !"],q:[
   ["« Tu restes là tant que l'assiette n'est pas vide. »",1,-1,"Alors je vais dormir ici !","Forcer à finir transforme le repas en lutte, et l'aliment devient encore moins attirant."],
   ["« Rien ne t'oblige à finir. Il y a aussi du pain et du fromage. »",-1,1,"Je peux avoir du pain ?","Un seul repas pour tous, avec au moins un aliment que votre enfant aime. Si presque tout est refusé, parlez-en à son médecin."],
   ["Préparer un autre plat exprès.",-1,-1,"Des pâtes ! Ouais !","Le dîner est sauvé. Mais vous risquez de cuisiner bientôt deux repas chaque soir."]]},
  {a:"Le repas dure. {n} se lève sans arrêt.",e:["J'ai fini, je peux y aller ?","J'EN AI MARRE !"],q:[
   ["Répéter : « Assieds-toi ! Assieds-toi ! »",1,-1,"Mais c'est bon !","Répéter fatigue tout le monde. Une durée décidée d'avance remplace bien des rappels."],
   ["« Encore cinq minutes avec nous, puis tu débarrasses ton assiette et tu files. »",-1,1,"Cinq minutes, pas plus !","La durée est claire et la fin est proche. Rester longtemps à table est vraiment difficile pour certains enfants."],
   ["Allumer la télé pour avoir la paix.",-1,-1,"C'est moi qui choisis !","Le calme revient, mais on ne se parle plus. Et demain, sans écran, ce sera plus difficile."]]}]},
 matin:{t:"Partir à l'école",c:"#b7791f",i:"matin",m:1,k:"Les habits, c'est fait, bravo ! Ensuite, ce sont les dents.",s:[
  {a:"Il est 7 h 40. {n} est encore en pyjama.",e:["Je trouve pas mes chaussettes."],q:[
   ["« Dépêche-toi, on va encore être en retard ! »",1,-1,"Tu me stresses !","La pression monte, mais les chaussettes restent introuvables."],
   ["« D'abord les habits. Je reste à côté pendant que tu commences. »",-1,1,"… OK. Je mets le rouge.","Une seule étape à la fois. Et votre présence aide à démarrer."],
   ["L'habiller vous-même pour aller plus vite.",-1,0,"T'as mis le pull à l'envers.","Un matin de panique, cela dépanne. Si c'est tous les jours, préparez plutôt les habits ensemble la veille."]]},
  {a:"Les habits sont mis. {n} s'arrête devant un jouet.",e:["Attends, je finis juste ça.","LAISSE-MOI JOUER !"],q:[
   ["Énumérer tout ce qui reste à faire.",1,-1,"C'est trop !","Cinq consignes d'un coup, c'est difficile à retenir. On en oublie la plupart."],
   ["« Les habits, c'est fait, bravo ! Ensuite, ce sont les dents. »",-1,1,"Et après, on part ?","Vous remarquez ce qui est fini, puis vous donnez l'étape suivante. C'est encourageant et court."],
   ["« Si tu continues, je pars sans toi. »",2,-1,"NON ! ATTENDS-MOI !","La peur fait parfois avancer, mais elle inquiète. Et une menace qu'on ne tient pas perd vite son effet."]]},
  {a:"Devant la porte, il manque une chaussure.",e:["Elle a disparu.","C'EST TOI QUI L'AS PERDUE !"],q:[
   ["« Tu perds toujours tout ! »",1,-1,"C'est même pas vrai !","« Toujours » blesse, et cela ne retrouve pas la chaussure."],
   ["« On cherche ensemble une minute. Sinon, tu mets les autres. »",-1,1,"Elle était sous le canapé !","Un temps limité et une solution de secours : personne ne reste coincé."],
   ["La chercher à sa place, en soupirant.",0,0,"…","Vous gagnez du temps, et c'est humain. Un panier à chaussures près de la porte évitera la même scène demain."]]}]},
 coucher:{t:"L'heure du coucher",c:"#3a3fb0",i:"coucher",m:1,k:"Je suis là. C'est l'heure de dormir. À demain.",s:[
  {a:"Les dents sont lavées. {n} ressort de son lit.",e:["J'ai soif !"],q:[
   ["« Encore ? Au lit, et plus un mot ! »",1,-1,"Mais j'ai vraiment soif !","La soif est peut-être vraie. C'est aussi, parfois, une façon de vous garder un peu. Se fâcher réveille tout le monde."],
   ["Lui donner un peu d'eau, sans discuter, puis retour au lit.",-1,1,"Tu restes ?","C'est calme, et un peu ennuyeux : exactement ce qu'il faut le soir. Demain, le verre d'eau sera près du lit."],
   ["« D'accord, viens un moment avec nous au salon. »",-1,-1,"Ouais !","C'est tentant. Mais se relever devient intéressant, et l'heure du coucher recule chaque soir."]]},
  {a:"De retour au lit, la lumière s'éteint.",e:["J'ai peur du noir.","JE VEUX PAS DORMIR ! J'AI PEUR !"],q:[
   ["« Il n'y a rien du tout. Tu as passé l'âge ! »",1,-1,"Si, il y a un bruit !","La peur est réelle, même sans danger. La moquerie ne la fait pas partir."],
   ["« Tu as peur, je comprends. Je laisse la veilleuse et je repasse dans cinq minutes. »",-1,1,"Promis ?","Vous prenez la peur au sérieux, avec une aide concrète. Et vous repassez vraiment."],
   ["S'allonger à côté jusqu'à l'endormissement.",-1,0,"…","Un soir difficile, cela rassure. Si c'est tous les soirs et que cela vous pèse, éloignez-vous petit à petit : au bord du lit, sur une chaise, puis à la porte."]]},
  {a:"Un peu plus tard, une petite voix appelle.",e:["T'es là ?","REVIENS !"],q:[
   ["Ne pas répondre, pour que ça passe.",1,-1,"T'ES OÙ ?!","Sans réponse, l'inquiétude grandit et la voix monte. Un mot court suffit souvent."],
   ["« Je suis là. C'est l'heure de dormir. À demain. »",-1,1,"… À demain.","Toujours la même petite phrase, d'une voix tranquille. C'est la répétition qui rassure."],
   ["« Si tu appelles encore, plus d'histoire de toute la semaine ! »",1,-1,"C'EST PAS JUSTE !","L'histoire est justement ce qui aide à s'endormir. Gardez-la, surtout les soirs difficiles."]]}]},
 ecole:{t:"Le retour de l'école",c:"#0b7fa8",i:"ecole",m:2,k:"Ça me fait plaisir de te voir. J'ai ton goûter.",s:[
  {a:"C'est la sortie de l'école. {n} jette son cartable par terre.",e:["C'était nul."],q:[
   ["« Alors, raconte ! Tu as fait quoi ? Tu as eu ta note ? »",1,-1,"Mais laisse-moi !","Vos questions sont affectueuses, mais la tête est pleine. Elles tombent au mauvais moment."],
   ["« Ça me fait plaisir de te voir. J'ai ton goûter. »",-1,1,"… C'est quoi ?","Un accueil, un goûter, et rien à raconter. Après une journée d'efforts, c'est un vrai soulagement."],
   ["« On ne jette pas ses affaires ! Ramasse ! »",1,-1,"NON !","La règle est juste. Mais à cet instant, la fatigue déborde. Le cartable peut attendre dix minutes."]]},
  {a:"À la maison, un rien fait déborder {n}.",e:["Mon gâteau est cassé…","IL EST CASSÉ ! J'EN VEUX PLUS !"],q:[
   ["« Tu ne vas pas pleurer pour un gâteau ! »",1,-1,"SI !","Ce n'est sans doute pas le gâteau : c'est toute la journée qui sort."],
   ["« Ah, c'est rageant. Grosse journée ? » Puis rester à côté.",-1,1,"… Oui.","Beaucoup d'enfants se retiennent à l'école et relâchent tout à la maison. Si c'est presque chaque jour, parlez-en à l'école : fatigue, difficultés ou harcèlement."],
   ["Lui donner vite un autre gâteau.",-1,0,"Celui-là, il est bien.","Ce n'est pas grave. Mais une déception peut aussi se traverser, avec vous à côté."]]},
  {z:1,a:"Une demi-heure plus tard, tout est plus calme. Il y a des devoirs.",e:["Encore un peu…","J'en ai marre de l'école !"],q:[
   ["« Allez, au travail, on a assez perdu de temps ! »",1,-1,"J'ai même pas joué !","Une pause n'est pas du temps perdu. Une annonce brutale gâche ce qu'elle a apporté."],
   ["« Encore dix minutes, puis on s'y met ensemble. Tu commenceras par quoi ? »",-1,1,"Par la poésie.","Vous prévenez, vous restez à côté, et votre enfant choisit l'ordre."],
   ["« Laisse tomber les devoirs pour ce soir. »",-1,0,"Trop bien !","Un soir d'épuisement, un mot dans le cahier suffit. Si cela revient chaque semaine, parlez-en à l'école."]]}]}});
Object.assign(SCN.a,{
 repas:{t:"Venir à table",c:"#c2410c",i:"repas",m:1,k:"On mange dans dix minutes. Tu finis et tu nous rejoins ?",s:[
  {a:"Le dîner est prêt. La porte de la chambre est fermée.",e:["J'ai pas faim."],q:[
   ["Couper le wifi pour faire sortir tout le monde.",2,-1,"MAIS J'ÉTAIS EN PLEINE PARTIE !","Votre ado sortira, mais en colère. Le dîner commence par une dispute."],
   ["Frapper : « On mange dans dix minutes. Tu finis et tu nous rejoins ? »",-1,1,"Ouais, j'arrive.","Vous prévenez, et vous laissez le temps de terminer, comme avec un adulte."],
   ["« Comme tu veux. Viens quand tu voudras. »",-1,0,"Cool.","Un soir, pourquoi pas. Mais gardez quelques repas ensemble. Si les repas sautés se répètent ou si votre ado maigrit, parlez-en à son médecin."]]},
  {a:"Tout le monde a fini par s'asseoir. Votre ado regarde son téléphone.",e:["Deux secondes.","Tu me soûles, sérieux."],q:[
   ["« Tu ne peux pas vivre sans ce truc ! »",1,-1,"Et toi, alors ?","C'est une critique, pas une demande. Et votre propre téléphone n'est peut-être pas loin."],
   ["« Les téléphones vont sur le buffet. Le mien aussi. »",0,1,"Pff. OK.","La règle vaut pour tout le monde. C'est ce qui la rend acceptable."],
   ["Ne rien dire, et sortir le vôtre.",-1,-1,"…","Personne ne se dispute, et personne ne se parle."]]},
  {a:"Un silence s'installe.",e:["…","C'est bon, je peux y aller ?"],q:[
   ["« Et les maths, ça avance ? »",1,-1,"On peut manger tranquille ?","Les sujets qui fâchent vont mal avec le repas. Choisissez un autre moment."],
   ["Raconter une petite chose drôle de votre journée.",-1,1,"Sérieux ? Il a dit ça ?","Vous ne demandez rien, vous partagez. C'est souvent ainsi que la parole revient."],
   ["« Tu pourrais faire un effort, quand même. »",1,-1,"Je suis là, non ?","Venir à table était déjà un effort. Le remarquer aiderait davantage."]]}]},
 corvee:{t:"La corvée oubliée",c:"#0f766e",i:"consigne",m:1,k:"La poubelle doit être sortie avant 19 h. Tu choisis quand.",s:[
  {a:"La poubelle déborde. C'est le tour de votre ado.",e:["Ouais, plus tard."],q:[
   ["« Je fais tout, dans cette maison ! »",1,-1,"Ça y est, ça recommence.","Vous avez peut-être raison. Mais votre ado entend un reproche, et aucune demande précise."],
   ["« La poubelle doit être sortie avant 19 h. Tu choisis quand. »",-1,1,"OK, tout à l'heure.","Une seule demande, une limite et un choix. C'est clair, et cela respecte son autonomie."],
   ["Ne rien ajouter, et espérer que ce sera fait.",0,-1,"…","Votre ado ne sait pas pour quand c'est. Et votre agacement, lui, s'accumule."]]},
  {a:"Il est 19 h. La poubelle est toujours là.",e:["Ah oui, j'ai oublié.","C'EST BON, JE VAIS LE FAIRE !"],q:[
   ["« Évidemment ! On ne peut pas compter sur toi. »",1,-1,"T'as qu'à le faire, alors !","À force d'entendre cela, on finit par ne plus essayer."],
   ["« Il est 19 h. Tu t'en occupes maintenant, et on met la table après. »",-1,1,"J'y vais, j'y vais.","Vous dites ce qu'il faut faire et quand, sans commenter l'oubli."],
   ["Lui retirer son casque des oreilles.",2,-1,"MAIS ME TOUCHE PAS !","Toucher à ses affaires ou à son corps fait exploser la dispute. La poubelle est déjà oubliée."]]},
  {a:"Votre ado a fini par sortir la poubelle.",e:["Voilà.","C'est bon, t'as gagné ?"],q:[
   ["« Merci. »",-1,1,"… De rien.","Un seul mot suffit. Même fait en râlant, le travail est fait."],
   ["« Tu vois, ce n'était pas si compliqué ! »",1,-1,"Toujours un commentaire.","Votre ado retiendra la pique, et l'effort passera inaperçu."],
   ["« La prochaine fois, n'attends pas que je demande. »",1,-1,"C'est jamais assez.","L'effort disparaît derrière le suivant. Remerciez d'abord, et reparlez des tours un autre jour."]]}]},
 soiree:{t:"« Tout le monde y va ! »",c:"#a21caf",i:"non",m:2,k:"J'entends ta déception. Ma réponse ne change pas.",s:[
  {a:"Votre ado veut sortir ce soir. Il y a cours demain.",e:["Tout le monde y va !"],q:[
   ["« Non, c'est non, point. »",1,-1,"POURQUOI ?!","Refuser est votre droit. Mais sans aucune raison, votre ado va en demander une toute la soirée."],
   ["« C'est non pour ce soir, parce que tu te lèves tôt. On peut parler de samedi. »",0,1,"C'est n'importe quoi.","Une raison, une seule fois, et une ouverture. La déception ne veut pas dire que vous avez tort."],
   ["« On verra… On en reparle tout à l'heure. »",0,-1,"Donc c'est pas non ?","Si votre décision est prise, dites-la. Sinon, annoncez une heure précise pour répondre."]]},
  {a:"C'est non, et votre ado le sait. Mais il y a encore une tentative.",e:["Allez, juste une heure.","TU ME POURRIS LA VIE !"],q:[
   ["Donner toutes vos raisons, une par une.",1,-1,"Et alors ?!","Chaque nouvelle raison relance la discussion."],
   ["« J'entends ta déception. Ma réponse ne change pas. » Puis se taire.",0,1,"… Tu comprends rien.","Vous reconnaissez ce que votre ado ressent, sans rouvrir le débat."],
   ["« Bon… laisse-moi y réfléchir encore. »",-1,-1,"Donc peut-être ?","La tension baisse, mais l'espoir repart. Votre ado reviendra à la charge toute la soirée."]]},
  {a:"Finalement, votre ado reste à la maison et boude au salon.",e:["Super soirée.","Je te déteste."],q:[
   ["« Arrête de faire la tête, ce n'est pas si grave. »",1,-1,"Pour toi, non.","Pour votre ado, manquer cette soirée compte vraiment. Et bouder est une façon plutôt calme d'être en colère."],
   ["Laisser passer un moment, puis : « Je lance un film. Il y a une place. »",-1,1,"… C'est quoi, le film ?","Vous n'avez pas cédé, et le lien reste là. Votre ado vient ou ne vient pas : la porte est ouverte."],
   ["« Puisque tu boudes, la prochaine sortie, c'est non aussi. »",2,-1,"QUOI ?!","Bouder n'est pas une faute. Et la prochaine sortie n'a rien à voir avec ce soir."]]}]},
 note:{t:"La mauvaise note",c:"#b7791f",i:"devoirs",m:1,k:"De quoi tu aurais besoin pour la prochaine fois ?",s:[
  {a:"Un 6 en maths s'affiche sur votre téléphone. Votre ado rentre.",e:["C'est bon, j'ai vu."],q:[
   ["« Tu peux m'expliquer ça ? »",1,-1,"Laisse tomber.","Votre ado redoutait cette phrase. Sa défense est déjà prête."],
   ["« J'ai vu ta note. Tu veux en parler ce soir ou demain ? »",-1,1,"Demain.","Vous ne cachez rien, et votre ado choisit le moment. La discussion a plus de chances d'avoir lieu."],
   ["Ne rien dire, et attendre.",0,0,"…","Vous évitez la dispute. Mais votre ado se demande si vous savez, ou si cela vous est égal."]]},
  {a:"Le lendemain, vous en parlez.",e:["Le prof explique mal.","C'EST LE PROF QUI EST NUL !"],q:[
   ["« C'est toujours la faute des autres ! »",1,-1,"Voilà, tu me crois pas.","Même s'il y a une excuse là-dedans, l'accusation ferme la discussion."],
   ["« C'est dur, on dirait. Qu'est-ce qui te bloque ? »",-1,1,"J'ai rien compris aux fonctions.","Vous cherchez la difficulté, pas un coupable. C'est là que l'aide peut commencer."],
   ["« À ton âge, je travaillais sans qu'on me le dise. »",1,-1,"Bravo.","La comparaison blesse, même quand elle est dite pour motiver."]]},
  {a:"Un autre contrôle est prévu dans deux semaines.",e:["Je vais encore rater.","Lâche-moi avec ça."],q:[
   ["« Plus de téléphone jusqu'à ce que tu aies la moyenne ! »",2,-1,"SÉRIEUX ?!","La moyenne peut prendre des mois. Et retirer le téléphone n'explique pas les maths."],
   ["« De quoi tu aurais besoin ? Un cours avec quelqu'un, un quart d'heure ensemble ? »",-1,1,"Ma cousine est forte en maths…","Vous proposez des pistes, votre ado choisit. L'aide de quelqu'un d'autre évite souvent les disputes."],
   ["Prévoir une heure de révisions ensemble chaque soir.",1,0,"Chaque soir ?!","L'intention est belle, mais c'est beaucoup. Deux petites séances par semaine ont plus de chances de tenir."]]}]}});
/* la bonne réponse change de place */
['e','a'].forEach(g=>(g=='e'?['repas','matin','coucher','ecole']:['repas','corvee','soiree','note']).forEach((k,j)=>SCN[g][k].s.forEach((x,i)=>{for(let n=(i*2+j)%3;n--;)x.q.push(x.q.shift())})));

/* la pause du parent : [texte, secondes] ; 'R' = respiration guidée */
const PAUSE=[["Posez vos deux pieds au sol. Laissez descendre vos épaules.",11],["Desserrez les mâchoires. Ouvrez les mains.",10],["R",60],["Vous êtes à bout, et cela arrive à beaucoup de parents. Cela ne fait pas de vous un mauvais parent.",14],["Une colère finit toujours par redescendre. La vôtre aussi. Tout ne doit pas se régler ce soir.",14],["Avant d'y retourner, choisissez une seule phrase, courte.",11]];/* calé sur son/pause.mp3 (voix de Sophie Garcia et nappe) */

const SIMONTE={e:["Je dis ma phrase une fois, puis je me tais.","Je propose un endroit calme, sans insister.","Je passe le relais, ou je m'éloigne un peu, à portée de voix."],a:["Je dis ma phrase une fois, puis je me tais.","Je propose une pause, chacun de son côté.","Je passe le relais, ou je m'éloigne un peu, à portée de voix."]};
const REGLES={e:{r:["On parle sans insulter","On ne tape pas","L'écran s'éteint à l'heure prévue","On range ce qu'on a sorti"],c:["On répare ce qu'on a abîmé","L'écran s'arrête un peu plus tôt le lendemain","Le jeu est rangé jusqu'au lendemain","On fait une pause, puis on répare"]},
 a:{r:["Ni coups, ni insultes","Les téléphones dorment au salon","On prévient en cas de retard","On frappe avant d'entrer"],c:["On répare ou on rembourse une partie","Le téléphone est posé une heure plus tôt le lendemain","La prochaine sortie finit une heure plus tôt","On fait une pause, et on en reparle le lendemain"]}};

/* outils « au fil des jours » : jouer sans interrompre (6-11 ans), geste de réconciliation, sit-in */
IC.deranger=IC.dire;
const ENF_DER={n:"Les interruptions",c:"#0f766e",p:"Attendre est difficile. Et interrompre marche souvent : on finit par répondre.",av:["Dites avant de commencer combien de temps cela va durer, avec un minuteur visible.","Proposez une activité agréable, sans écran.","Allez voir votre enfant pendant un moment de jeu tranquille, sans attendre qu'on vous appelle.","Commencez par cinq minutes, pas plus."],di:"Je téléphone cinq minutes. Tu joues ici, et je viens te voir."};
{const {autre,...o}=DECL;DECL={...o,deranger:ENF_DER,autre}}
const OUT={
deranger:{t:"Jouer sans interrompre",c:"#0f766e",o:"coquillage",s:"Pour téléphoner ou cuisiner plus tranquillement",
 e:{id:"Un enfant qui interrompt a souvent appris une chose : c'est à ce moment-là qu'on lui répond. Ici, on fait l'inverse : vous y allez quand le jeu est tranquille.",
  f:["Choisissez un moment court : cinq minutes, le temps d'un appel ou d'éplucher les légumes.","Installez une activité qui plaît, sans écran : dessin, figurines, jeu de construction.","Dites ce que vous attendez, et montrez la durée avec un minuteur.","N'attendez pas qu'on vous appelle. Allez voir {n}, dites un mot gentil sur son jeu, puis repartez.","{n} vous suit ? Ce n'est pas grave. Montrez-lui son activité avec un mot gentil, puis reprenez la vôtre.","À la fin, prenez une vraie minute pour dire ce qui était bien.","Quand cela marche, passez moins souvent, puis allongez la durée peu à peu."],
  z:"Dites aussi quand on peut toujours vous interrompre : un danger, une douleur, une grosse peur.",
  d:"Tu joues depuis tout à l'heure sans m'appeler. Merci, ça m'aide. Je finis, et j'arrive.",m:"Mais laisse-moi tranquille deux minutes !"}},
geste:{t:"Un geste de réconciliation",c:"#b83280",o:"bouteille",s:"Une attention, sans rien attendre en retour",
 e:{id:"Quand les disputes prennent toute la place, on n'ose plus les petites attentions. Un geste gratuit rappelle à votre enfant que vous l'aimez, même quand c'est difficile.",
  g:["Préparer son plat préféré","Glisser un mot gentil dans son cartable","Mettre sa chanson dans la voiture","Regarder ensemble de vieilles photos","Rapporter un livre sur ce qui lui plaît"],
  f:["Choisissez un geste simple, qui coûte peu ou rien.","Faites-le un jour calme. Juste après une crise, il ressemblerait à une récompense.","N'attendez ni merci, ni sourire, ni effort en échange.","C'est refusé ? Ne vous fâchez pas, et n'insistez pas. Recommencez quelques jours plus tard.","Les règles restent les mêmes. Une réparation prévue reste prévue."],
  d:"Je l'ai fait parce que je t'aime. Tu as le droit de ne pas en vouloir.",m:"Tu pourrais au moins dire merci !"},
 a:{id:"Quand les disputes prennent toute la place, on n'ose plus les petites attentions. Un geste gratuit rappelle à votre ado que le lien est toujours là, même quand tout semble bloqué.",
  g:["Préparer son plat préféré","Envoyer un message gentil, sans question","Rapporter son goûter préféré","Proposer de l'emmener quelque part","Demander sa musique dans la voiture"],
  f:["Choisissez un geste simple et discret, qui coûte peu ou rien.","Faites-le un jour calme. Juste après une crise, il ressemblerait à une récompense.","N'attendez ni merci, ni discussion, ni effort en échange.","C'est refusé, ou accueilli par une moquerie ? Ne vous fâchez pas, et n'insistez pas. Recommencez quelques jours plus tard.","Les règles restent les mêmes. Une réparation prévue reste prévue."],
  d:"Je l'ai fait parce que je t'aime. Tu n'as pas à l'accepter.",m:"Après tout ce que je fais pour toi !"}},
sitin:{t:"S'asseoir et chercher une solution",c:"#4338ca",o:"tente",s:"Le « sit-in », pour revenir sur un acte grave",
 e:{id:"Votre enfant a frappé, insulté ou cassé quelque chose exprès ? Le lendemain, vous vous asseyez à ses côtés, vous dites une phrase, puis vous attendez en silence. Vous montrez que cela compte, sans crier ni punir.",
  f:["Attendez le lendemain, quand tout le monde est calme. Un temps mort ou une réparation a déjà eu lieu ? C'est réglé, n'ajoutez rien.","Asseyez-vous près de {n}, à sa hauteur. Laissez toujours la porte libre.","Dites une seule phrase : ce qui s'est passé, et que vous cherchez une solution.","Puis taisez-vous. Deux ou trois minutes suffisent. Le silence doit rester tranquille, pas menaçant. {n} s'en va ? Laissez faire.","Une idée arrive, même petite ? Répondez simplement : « D'accord, on essaie. »","L'idée est impossible, ou c'est du chantage ? Dites non calmement, sans vous justifier.","Rien ne vient ? « On n'a pas encore trouvé. On cherchera encore. » Puis levez-vous, et reprenez la journée normalement."],
  z:"{n} pleure, panique ou s'énerve ? Arrêtez tout de suite. Et si {n} va très mal ou parle de mourir, ne faites pas de sit-in : cherchez de l'aide. Votre enfant est autiste, a vécu des violences ou panique facilement ? Demandez d'abord conseil à un professionnel.",
  d:"Hier, il y a eu des coups. Je ne veux plus que cela arrive. On cherche ensemble comment faire la prochaine fois.",m:"Alors, tu as réfléchi à ce que tu as fait ?"},
 a:{id:"Après des insultes, des coups ou des objets cassés, vous revenez un ou deux jours plus tard. Vous vous asseyez, vous dites une phrase, puis vous attendez en silence. Vous montrez que cela compte, sans crier ni menacer.",
  f:["Attendez un ou deux jours, que tout le monde soit calme. Une réparation est déjà prévue ? Elle suffit, n'ajoutez pas de sit-in.","Venez à deux si possible. Toquez, et demandez si vous pouvez entrer. C'est non ? Reproposez un autre jour. Sinon, asseyez-vous à distance, sans bloquer la porte.","Dites une seule phrase : ce qui s'est passé, et que vous cherchez une solution.","Puis taisez-vous. Ne répondez ni aux moqueries, ni aux reproches.","Une idée arrive ? Restez sobre : « On va laisser une chance à cette idée. »","L'idée est impossible, ou c'est du chantage ? « Non, ce n'est pas possible. » Sans vous justifier.","Votre ado sort ? Laissez faire, et ne suivez pas.","Rien ne vient ? Au bout d'une demi-heure au maximum, levez-vous : « On n'a pas trouvé. On continuera à chercher. »"],
  z:"La colère monte ? Sortez : « On en reparlera un autre jour. » Si vous avez peur de sa réaction, s'il y a déjà eu des coups qui blessent, ou si votre ado va très mal ou parle de mourir, ne faites pas de sit-in : demandez d'abord l'aide d'un professionnel.",
  d:"Il y a deux jours, il y a eu des coups. Je ne l'accepte pas. J'aimerais qu'on trouve une solution, et j'ai le temps.",m:"Tu ne sortiras pas d'ici tant que tu n'auras pas parlé !"}}};

/* S'ENTRAÎNER : des scènes à jouer. Chaque étape : a = situation, e = [ce que dit l'enfant si c'est plutôt calme, si c'est chaud],
   q = choix [texte, effet sur la colère, valeur (1 aide, 0 ça dépend, -1 n'aide pas), réaction, explication]. */
const SCN={e:{
 ecran:{t:"Éteindre l'écran",c:"#7a3ff2",i:"ecran",m:1,k:"Encore 2 minutes, puis tu éteins et on goûte.",s:[
  {a:"C'est l'heure d'arrêter. {n} joue encore.",e:["Attends, j'ai pas fini !"],q:[
   ["Appeler de la cuisine : « Éteins, maintenant ! »",1,-1,"Non ! Encore cinq minutes !","De loin, la consigne se perd. Et une voix forte fait monter la sienne."],
   ["S'approcher : « Encore 2 minutes, puis tu éteins et on goûte. »",-1,1,"Bon… deux minutes alors.","Vous êtes tout près, c'est court, et la suite est prévue. S'arrêter devient plus facile."],
   ["« Allez, encore une demi-heure, mais après c'est fini ! »",-1,-1,"Ouais !","La colère retombe tout de suite. Mais votre enfant apprend qu'insister marche, et demain sera plus dur."]]},
  {a:"Le temps est passé. L'écran est toujours allumé.",e:["Juste une dernière !","Tu m'embêtes ! J'arrête pas !"],q:[
   ["Lui prendre la tablette des mains.",2,-1,"RENDS-LA-MOI !","Le geste surprend et ouvre une lutte. C'est souvent là que tout explose."],
   ["Expliquer pourquoi trop d'écran n'est pas bon.",1,-1,"M'en fiche ! Tu comprends rien !","L'explication est juste, mais le moment ne l'est pas. Gardez-la pour un moment calme."],
   ["« C'est l'heure. Tu éteins, ou c'est moi ? » Puis attendre à côté.",0,1,"Pfff… c'est nul.","Un choix simple, et pas de débat. Râler est permis : ce qui compte, c'est que l'écran s'éteigne."]]},
  {a:"L'écran a fini par s'éteindre. {n} vous en veut.",e:["C'est toujours toi qui décides.","Je te déteste !"],q:[
   ["« C'est dur de s'arrêter en plein jeu. Tu viens goûter ? »",-1,1,"… Y a quoi à manger ?","Vous reconnaissez sa déception sans changer la règle. Et vous passez à la suite."],
   ["« Tu vois, quand tu veux ! »",1,-1,"Laisse-moi tranquille !","Un compliment avec une pique devient un reproche. « Tu as éteint, merci » suffit."],
   ["« Puisque c'est comme ça, plus d'écran de la semaine ! »",2,-1,"C'EST PAS JUSTE !","L'écran est éteint : c'était le but. Une punition de plus relance la dispute."]]}]},
 sortie:{t:"Le jouet au magasin",c:"#008b8b",i:"sortie",m:2,k:"C'est décevant, je comprends. La réponse reste non.",s:[
  {a:"Au rayon jouets, {n} s'accroche à une boîte.",e:["Je la veux ! S'il te plaît !"],q:[
   ["« On verra, si tu es sage… »",0,-1,"Mais je suis sage ! Alors, je l'ai ?","Un « on verra » ressemble à un oui. La déception sera plus grande à la caisse."],
   ["« C'est non pour aujourd'hui. C'est décevant, je comprends. »",1,1,"Mais-euh ! C'est pas juste !","La colère monte un peu, et c'est normal. Vous avez répondu clairement, une seule fois."],
   ["« Tu as déjà cent jouets, tu ne joues avec aucun ! »",1,-1,"C'est même pas vrai !","C'est un reproche, et il appelle une réponse. Le débat commence."]]},
  {a:"{n} insiste, de plus en plus fort. Les gens regardent.",e:["Allez ! Juste celui-là !","JE LE VEUX !"],q:[
   ["Acheter le jouet pour que ça s'arrête.",-2,-1,"Ouais, merci !","Le calme revient, et tous les parents l'ont fait un jour. Mais crier a fonctionné : la prochaine fois, ce sera plus fort."],
   ["« Arrête, tout le monde te regarde ! »",1,-1,"M'EN FICHE !","La honte ajoute une émotion à la colère. Les passants, eux, auront oublié dans cinq minutes."],
   ["Se mettre à sa hauteur : « C'est non aujourd'hui. » Puis se taire.",0,1,"… Je le veux quand même.","Vous ne nourrissez plus la dispute. Se taire n'est pas céder : c'est non, et cela reste non."]]},
  {a:"Quelques rayons plus loin, {n} craque.",e:["Je veux plus marcher !","LAISSE-MOI !"],q:[
   ["Laisser le chariot et sortir au calme, ensemble.",-1,1,"… On rentre à la maison ?","Moins de bruit, moins de monde, plus rien à réclamer. Les courses attendront."],
   ["Faire semblant de partir sans {n}.",2,-1,"NON ! ATTENDS !","La peur de l'abandon fait grimper la panique. Et dans un magasin, mieux vaut garder l'enfant sous les yeux."],
   ["« Si tu te calmes, je t'achète des bonbons. »",-1,-1,"D'accord… lesquels ?","C'est efficace tout de suite, mais la crise finit par une récompense. Une récompense se prévoit avant, pas pendant."]]}]},
 devoirs:{t:"Les devoirs",c:"#d06a00",i:"devoirs",m:1,k:"Tu commences par la lecture ou par les maths ?",s:[
  {a:"Il est 17 h. Le cahier reste dans le cartable.",e:["J'ai pas envie."],q:[
   ["« Tu commences par la lecture ou par les maths ? »",-1,1,"… Les maths.","Les devoirs ne se discutent pas, mais l'ordre se choisit. Garder un petit choix aide à se lancer."],
   ["« Tu n'as jamais envie de rien ! »",1,-1,"N'importe quoi !","« Jamais », « toujours » : on ne parle plus du cahier, on juge l'enfant."],
   ["« Bon, on verra ça après le dîner. »",-1,-1,"Super !","Repousser soulage tout le monde. Mais le soir, la fatigue monte, et le cahier est encore plus dur à ouvrir."]]},
  {a:"Le cahier finit par s'ouvrir. Une erreur, le crayon vole.",e:["J'y arrive pas ! C'est trop dur !","C'EST NUL ! J'ARRÊTE !"],q:[
   ["« Mais c'est facile, regarde ! »",1,-1,"Ben pas pour moi !","Vous voulez rassurer. Mais ce que l'on entend, c'est : même le facile, je n'y arrive pas."],
   ["« C'est difficile, celui-là. Trois minutes de pause, et on le reprend à deux. »",-1,1,"… Tu restes avec moi ?","Vous croyez à sa difficulté et vous découpez. La pause est courte, avec un retour prévu."],
   ["Faire l'exercice à sa place.",-1,-1,"Merci !","La soirée est sauvée. Mais l'école ne saura pas qu'il y a une difficulté. Mieux vaut l'écrire dans le cahier."]]},
  {a:"Il reste un exercice, et la fatigue est là.",e:["J'en ai marre…","JE FERAI RIEN !"],q:[
   ["« Tu ne sortiras pas de table avant d'avoir fini. »",1,-1,"Alors j'y passerai la nuit !","Cela devient un bras de fer, et un enfant épuisé n'apprend plus rien."],
   ["« Tu as tenu vingt minutes, bravo. On fait la première question à deux, et on s'arrête. »",-1,1,"Juste une, alors ?","Vous remarquez l'effort, et c'est vous qui fixez la fin. Un mot dans le cahier pour le reste. Si c'est tous les soirs, parlez-en à l'école."],
   ["« Ta sœur, elle, les fait toute seule. »",2,-1,"T'AS QU'À PRENDRE ELLE !","La comparaison blesse deux enfants d'un coup, et elle n'aide à finir aucun exercice."]]}]},
 fratrie:{t:"Le coup dans la fratrie",c:"#c22f8a",i:"fratrie",m:3,k:"Stop. Chacun de son côté. On en reparlera au calme.",s:[
  {a:"Dispute pour un jeu. {n} vient de taper sa petite sœur.",e:["C'EST ELLE QUI A COMMENCÉ !"],q:[
   ["« Alors, qui a commencé ? Je veux la vérité ! »",1,-1,"C'EST ELLE ! ELLE M'A FAIT MAL !","Vous voilà juge, sans avoir rien vu. Chacun va crier sa version."],
   ["Se mettre entre les deux : « Stop. Chacun de son côté. »",-1,1,"Mais c'est mon jeu…","La sécurité d'abord. Peu de mots, une distance, et pas d'enquête."],
   ["Lui donner une tape : « Tu vois ce que ça fait ? »",1,-1,"AÏE ! TOI AUSSI TU TAPES !","On ne peut pas interdire les coups en tapant. Cela fait mal, cela fait peur, et cela n'apprend pas à s'arrêter."]]},
  {a:"Ils sont séparés. Sa sœur pleure.",e:["Elle fait semblant !","JE LA DÉTESTE !"],q:[
   ["S'occuper d'abord de sa sœur, calmement.",-1,1,"… Elle a mal ?","Votre attention va à qui a reçu le coup. {n} vous voit prendre soin, sans leçon."],
   ["« Demande pardon tout de suite ! »",1,-1,"NON ! JAMAIS !","Un pardon arraché sous la colère ne répare rien. Il viendra mieux plus tard."],
   ["« Tu es vraiment insupportable avec elle ! »",1,-1,"C'EST TOUJOURS MOI !","Cela vise l'enfant, pas le geste. Dites plutôt : « Taper, c'est non. »"]]},
  {z:1,a:"Une heure plus tard, tout est calme.",e:["Je peux aller jouer ?","J'ai rien fait, moi."],q:[
   ["Ne rien dire, pour ne pas relancer.",0,0,"Bon, j'y vais.","On souffle, c'est humain. Mais le geste reste sans suite. Reprenez-en deux mots demain."],
   ["« Privé de tout pendant un mois ! »",2,-1,"C'EST TROP INJUSTE !","Un mois, cela ne se tient pas, et on oublie vite pourquoi. Une petite réparation a plus de sens."],
   ["« Tu as tapé ta sœur. Taper, c'est non. Comment tu pourrais réparer ? »",-1,1,"… Je peux lui faire un dessin ?","C'est court, sans humiliation. Réparer apprend plus que subir une longue punition."]]}]},
 cri:{t:"« Je te déteste ! »",c:"#e0213f",i:"boum",m:3,k:"Je vois que tu es très en colère. Je reste là.",s:[
  {a:"Vous avez dit non. {n} hurle.",e:["JE TE DÉTESTE !"],q:[
   ["« Après tout ce que je fais pour toi ! »",1,-1,"J'M'EN FICHE !","Ces mots font mal, c'est vrai. Mais répondre à la blessure, c'est ajouter la vôtre à sa colère."],
   ["« Je vois que tu es très en colère. Je reste là. »",0,1,"VA-T'EN !","Rien ne s'apaise encore, et c'est normal. Vous montrez que sa colère ne vous fait pas disparaître."],
   ["« Eh bien, moi aussi ! »",1,-1,"TU VOIS !","C'est sorti trop vite ? Cela arrive. Dites-lui dès que possible que ce n'était pas vrai."]]},
  {a:"{n} donne des coups de pied dans la porte.",e:["C'est nul, cette maison !","AAAAAH !"],q:[
   ["Lui tenir les bras pour que ça cesse.",1,-1,"LÂCHE-MOI !","Tenir un enfant augmente souvent la lutte. On ne le fait que devant un danger immédiat, et le moins longtemps possible."],
   ["Énumérer les punitions qui l'attendent.",1,-1,"RIEN À FAIRE !","En pleine crise, une menace n'est plus entendue. Et vous devrez la tenir demain."],
   ["Reculer de quelques pas, écarter les objets, se taire.",-1,1,"… Laisse-moi.","Moins de mots, plus d'espace, sans perdre l'enfant de vue. La crise finit presque toujours par redescendre."]]},
  {z:2,a:"Les cris baissent. {n} s'assoit par terre.",e:["…","… C'est ta faute."],q:[
   ["« C'est fini. Je suis là. On en reparlera demain. »",-1,1,"… Tu peux venir ?","Une phrase, et c'est tout. Le retour au calme est fragile : on ne le charge pas."],
   ["« Tu as vu dans quel état tu te mets ? »",1,-1,"ARRÊTE !","La leçon arrive trop tôt, et la colère peut repartir. Demain, elle sera entendue."],
   ["« Allez, on oublie tout ! »",-1,0,"D'accord…","Le geste est tendre. Gardez-le, mais reparlez-en demain : les coups dans la porte ne s'effacent pas tout seuls."]]}]},
 demain:{t:"Le lendemain",c:"#1b8f5a",i:"ok",m:0,k:"Qu'est-ce qui pourrait t'aider la prochaine fois ?",s:[
  {a:"Hier, en colère, {n} a cassé la petite voiture de sa sœur. Aujourd'hui, tout est calme.",e:["Tu veux quoi ?"],q:[
   ["« Alors, tu as réfléchi à ce que tu as fait ? »",1,-1,"Pfff… Oui, oui.","C'est une question piège, il n'y a pas de bonne réponse. On se ferme."],
   ["« Hier, tu as cassé la petite voiture. Je ne veux plus que ça arrive. »",0,1,"… Je sais.","Un fait, une limite, et pas de procès. En deux phrases, tout est dit."],
   ["Ne pas en parler : la journée est si belle.",0,0,"On fait quoi aujourd'hui ?","On a envie de protéger ce calme. C'est pourtant le meilleur moment : deux minutes suffisent."]]},
  {a:"Vous cherchez comment faire autrement.",e:["Je sais pas comment faire, moi.","C'est pas ma faute !"],q:[
   ["« Qu'est-ce qui pourrait t'aider, la prochaine fois ? »",-1,1,"Peut-être… aller dans mon coin ?","Vous cherchez ensemble. Une idée qui vient de l'enfant a plus de chances de servir."],
   ["« Il suffit de te contrôler, à ton âge. »",1,-1,"J'essaie, mais j'y arrive pas !","S'il suffisait de vouloir, ce serait déjà fait. Se calmer s'apprend, petit à petit."],
   ["Lui donner vos cinq conseils pour rester calme.",1,0,"Oui, oui… Je peux y aller ?","Vos idées sont bonnes, mais il y en a trop. Une seule, choisie ensemble, suffit."]]},
  {a:"Reste la petite voiture cassée.",e:["Elle est fichue, de toute façon.","Je m'en fiche de sa voiture."],q:[
   ["« Tu la rembourseras jusqu'à Noël ! »",1,-1,"C'est trop long !","Trop long, trop lourd : on ne pense plus qu'à l'injustice."],
   ["La recoller vous-même, en silence.",0,-1,"… Merci.","C'est vous qui réparez. {n} n'a pas eu l'occasion de le faire."],
   ["« On la recolle ensemble cet après-midi. »",-1,1,"Je tiens la colle !","Une réparation courte, faite à deux. {n} reste quelqu'un de bien, qui répare."]]}]}},
a:{
 heure:{t:"Le téléphone, la nuit",c:"#3a3fb0",i:"ecran",m:1,k:"Il est 23 h. Le téléphone dort au salon, comme on l'avait dit.",s:[
  {a:"Il est 23 h. De la lumière passe sous la porte.",e:["Je finis juste de répondre."],q:[
   ["Entrer sans frapper : « Donne-moi ça tout de suite ! »",2,-1,"MAIS ÇA VA PAS, LÀ ?!","Sa vie privée est touchée, et l'ordre crié ouvre une lutte. Le téléphone, lui, reste dans sa main."],
   ["Frapper : « Il est 23 h. Le téléphone dort au salon, comme on l'avait dit. »",0,1,"Deux minutes, c'est bon…","Vous frappez, et vous rappelez un accord déjà passé. C'est court."],
   ["Ne rien dire, pour éviter une scène.",-1,-1,"…","La soirée est tranquille. Mais la règle s'efface, et le réveil sera difficile."]]},
  {a:"Dix minutes plus tard, rien n'a bougé.",e:["T'inquiète, j'éteins bientôt.","Lâche-moi avec ça !"],q:[
   ["« Je te l'ai dit dix fois ! Tu te moques de moi ? »",1,-1,"Tu cries toujours, aussi !","On parle maintenant du ton, plus du téléphone. Vous avez perdu le fil."],
   ["« Les écrans, ça détruit le sommeil, tu le sais très bien. »",1,-1,"Ouais, ouais, je sais.","Votre ado le sait déjà. À 23 h, ce n'est pas une information qui manque."],
   ["« J'attends ici. Tu me le donnes, je le pose au salon et je vais me coucher. »",0,1,"Pff… Tiens.","Vous restez là, sans menace. La demande est précise, et la fin est proche."]]},
  {a:"Le téléphone a fini au salon. Votre ado râle encore.",e:["Tous les autres le gardent.","T'es vraiment relou."],q:[
   ["« Je comprends que ça t'énerve. On peut rediscuter de l'heure samedi. »",-1,1,"… OK. Samedi, alors.","La règle tient ce soir, et il y a une vraie porte ouverte. À condition de tenir parole samedi."],
   ["« Les autres, je m'en fiche ! »",1,-1,"Comme d'hab, tu t'en fous.","Pour un ado, les amis comptent énormément. Votre ado entend que sa vie ne vous intéresse pas."],
   ["« Allez, reprends-le, mais juste ce soir. »",-1,-1,"Merci !","Après avoir tenu jusque-là… C'est la fin de l'échange qui sera retenue : insister marche."]]}]},
 lever:{t:"Se lever pour les cours",c:"#e2570c",i:"lever",m:1,k:"Il est 7 h. Je t'ai ouvert les volets. Le petit déjeuner est prêt.",s:[
  {a:"Le réveil a sonné deux fois. Votre ado est toujours au lit.",e:["Mmmh… J'y vais pas."],q:[
   ["Tirer la couette.",2,-1,"MAIS ÇA VA PAS ?!","Personne n'aime être découvert de force. La journée commence par une dispute."],
   ["« Il est 7 h. J'ouvre les volets, le petit déjeuner est prêt. »",0,1,"Mmmh… Cinq minutes.","La lumière aide à se réveiller. Vous informez, vous ne vous battez pas."],
   ["« Tu te rends compte de la chance que tu as d'aller en cours ? »",1,-1,"Pas de morale à 7 h, stop.","La morale ne réveille personne. Une phrase utile vaut mieux qu'un discours."]]},
  {a:"7 h 20. Toujours dans la chambre.",e:["J'ai mal au ventre.","J'AI MAL AU VENTRE, J'AI DIT !"],q:[
   ["« Arrête ton cinéma. »",1,-1,"Tu me crois jamais !","Un mal de ventre le matin peut cacher une peur, un conflit ou un harcèlement. On ne le balaie pas."],
   ["« Bon… reste encore un peu au lit, on verra. »",-1,-1,"Merci…","Le soulagement est réel. Mais plus on évite les cours, plus y retourner devient difficile."],
   ["« Je te crois. Est-ce qu'il y a quelque chose là-bas qui rend ça difficile ? »",-1,1,"… Peut-être. J'ai pas envie d'en parler.","La porte est ouverte. Fièvre ou forte douleur : on consulte. Si cela revient souvent, voyez son médecin et l'établissement."]]},
  {a:"Il faut partir dans dix minutes.",e:["De toute façon, je serai en retard.","Vas-y sans moi !"],q:[
   ["« Même avec une heure de retard, ça compte. Tu y vas pour la deuxième heure ? »",-1,1,"… Ouais. Je peux faire ça.","Une petite marche plutôt que tout ou rien. Mais s'il y a harcèlement ou menace, appelez d'abord l'établissement."],
   ["« Tu vas finir sans rien, avec une attitude pareille ! »",1,-1,"Sympa. Merci.","La peur parle à votre place. Votre ado retient surtout que vous n'y croyez pas."],
   ["Partir en claquant la porte.",1,-1,"C'est ça, salut.","Vous étiez à bout, et vous avez quitté la dispute. La prochaine fois, dites juste : « Je t'appelle à 10 h. »"]]}]},
 retard:{t:"Une heure de retard",c:"#7a3ff2",i:"heure",m:1,k:"Ça me soulage de te voir. On parlera du retard demain.",s:[
  {a:"Le retour était prévu à 22 h. Il est 23 h, la porte s'ouvre.",e:["Ça va, c'est qu'une heure."],q:[
   ["« T'ÉTAIS OÙ ?! »",2,-1,"MAIS CALME-TOI !","C'est votre peur qui crie. Votre ado n'entend que la colère."],
   ["« Ça me soulage de te voir. J'ai eu peur. »",-1,1,"… Ouais, pardon.","Vous dites ce qu'il y a dessous : la peur. Cela désarme bien plus qu'un interrogatoire."],
   ["Soupirer et retourner au salon sans un mot.",0,-1,"Quoi ? Tu dis rien ?","Votre ado devine un reproche, mais pas votre peur. Une phrase suffit : « J'ai eu peur. »"]]},
  {a:"Votre ado cherche à se justifier.",e:["J'avais plus de batterie.","Tu me fais jamais confiance !"],q:[
   ["« Tu mens encore ! »",1,-1,"Vas-y, crois ce que tu veux.","Peut-être. Mais vous ne le prouverez pas à 23 h, et l'accusation ferme tout."],
   ["Demander tous les détails, maintenant.",1,-1,"C'est un interrogatoire ?","Fatigue des deux côtés : c'est le pire moment pour une enquête."],
   ["« On en parle demain. Tu as mangé ? »",-1,1,"Non. Il reste des pâtes ?","Remettre à demain n'est pas laisser tomber. Et vous vérifiez que tout va bien."]]},
  {z:1,a:"Le lendemain, au calme.",e:["Je sais, j'ai abusé.","Tu vas encore me faire la morale."],q:[
   ["« Hier, une heure de retard, sans nouvelles. Comment on fait la prochaine fois ? »",-1,1,"Je t'envoie un message. Et je prends un chargeur.","Un fait, puis une solution cherchée à deux. Votre ado a plus de chances de tenir un accord construit ensemble."],
   ["« Plus de sorties jusqu'à l'été. »",2,-1,"TU RIGOLES ?!","Impossible à tenir, et votre ado n'a plus rien à perdre. Mieux vaut court et précis : la prochaine sortie finit plus tôt."],
   ["« Bon, c'est pas grave. »",-1,0,"Merci !","Une fois, pourquoi pas. Mais dites quand même que vous attendez un message en cas de retard."]]}]},
 remarque:{t:"« C'est ta faute ! »",c:"#e0213f",i:"boum",m:3,k:"Je n'accepte pas ces mots. On en parlera demain.",s:[
  {a:"Une remarque sur la chambre, et tout part.",e:["C'EST TA FAUTE SI JE VAIS MAL !"],q:[
   ["« Après tout ce que j'ai fait pour toi ! »",1,-1,"J'AI RIEN DEMANDÉ !","C'est blessant, et vous vous défendez. Mais chaque argument relance le suivant."],
   ["« Si tu vas mal, ça compte pour moi. On en parle dès qu'on est plus calmes. »",0,1,"Évidemment, tu fuis !","Vous ne vous défendez pas, et vous retenez le « je vais mal ». Revenez-y vite. S'il est question de mourir ou de se faire mal, restez là : le bouton « Crise » vous dit qui appeler."],
   ["Lister tout ce qui ne va pas depuis la rentrée.",1,-1,"MAIS TAIS-TOI !","Un sujet à la fois. Là, il y en a dix, et aucun n'avancera."]]},
  {a:"Les insultes arrivent.",e:["Tu sers à rien.","TA GUEULE !"],q:[
   ["« Je n'accepte pas ces mots. Je sors de la pièce. »",-1,1,"… C'est ça, va-t'en.","La limite est posée, et vous l'appliquez vous-même. Vous n'avez besoin de l'accord de personne."],
   ["L'insulter aussi.",1,-1,"T'AS VU COMMENT TU PARLES ?","Cela sort parfois quand on est à bout. Excusez-vous ensuite : votre autorité n'y perd rien."],
   ["Se mettre devant la porte : « Tu restes ici, on termine. »",1,-1,"BOUGE DE LÀ !","Bloquer la sortie peut mener aux coups. Chacun doit toujours pouvoir partir."]]},
  {a:"Votre ado s'enferme et claque la porte.",e:["Laisse-moi.","DÉGAGE !"],q:[
   ["Parler derrière la porte jusqu'à ce qu'elle s'ouvre.",1,-1,"ARRÊTE !","Votre ado a trouvé une façon de se calmer. Laissez-la fonctionner."],
   ["Lui dire une fois : « Je suis là si tu veux », et s'éloigner.",-1,1,"… OK.","Le lien reste ouvert, sans forcer. Si vous craignez pour sa sécurité, ne vous éloignez pas."],
   ["Couper le wifi pour lui apprendre.",2,-1,"NON MAIS SÉRIEUX !","La colère était en train de retomber. Une punition à chaud la relance."]]}]},
 imprevu:{t:"« Laisse, ça va. »",c:"#0b7fa8",i:"mots",m:0,k:"Je te trouve triste en ce moment. Est-ce que je me trompe ?",s:[
  {a:"Votre ado parle peu depuis quelques jours. Ce soir, vous êtes en voiture.",e:["Laisse, ça va."],q:[
   ["« Tu fais encore la tête ? »",1,-1,"Non. Laisse tomber.","Une humeur devient un reproche. La porte se referme."],
   ["« Je te trouve triste en ce moment. Est-ce que je me trompe ? »",0,1,"… J'sais pas.","Vous dites ce que vous voyez, sans affirmer. Côte à côte en voiture, c'est souvent plus facile."],
   ["« Tu n'as aucune raison d'être triste, pourtant. »",1,-1,"Tu comprends pas.","Vous voulez consoler. Votre ado entend que sa tristesse n'est pas permise."]]},
  {a:"Un silence. Puis :",e:["C'est en cours… C'est compliqué.","C'est en cours. Et tu vas en faire toute une histoire."],q:[
   ["« Qui t'embête ? J'appelle l'établissement demain ! »",1,-1,"NON ! Surtout pas !","Vous voulez protéger. Écoutez d'abord. S'il y a harcèlement ou danger, il faudra agir, mais en le lui disant."],
   ["« Moi, à ton âge, c'était bien pire. »",1,-1,"Super. Merci.","L'attention passe de votre ado à vous. Gardez votre histoire pour plus tard."],
   ["Se taire un peu, puis : « Je t'écoute. »",-1,1,"Y a des gens qui parlent sur moi.","Le silence laisse la place. Vous n'avez pas besoin d'avoir la solution."]]},
  {a:"Votre ado a fini par vous en dire un peu.",e:["Voilà. Ça te va ?","Bon, c'est fini, l'interrogatoire ?"],q:[
   ["« Merci de m'en parler. Tu veux qu'on cherche ensemble, ou juste que je sache ? »",-1,1,"Juste que tu saches. Pour l'instant.","Vous laissez le choix. Mais si cela dure ou ressemble à du harcèlement, il faut agir, en le lui disant. Vous trouverez à qui en parler dans « Trouver de l'aide »."],
   ["« Il faut que tu te défendes, enfin ! »",1,-1,"Je savais que tu dirais ça.","C'est un conseil qui sonne comme un reproche. Et se défendre seul n'est pas toujours possible."],
   ["En parler le soir même à toute la famille.",2,-1,"PLUS JAMAIS JE TE DIS UN TRUC !","La confiance était fragile. Demandez d'abord à qui vous pouvez en parler."]]}]},
 demain:{t:"Le lendemain",c:"#1b8f5a",i:"ok",m:1,k:"Qu'est-ce qui aurait pu t'aider, à ce moment-là ?",s:[
  {a:"Hier, il y a eu des insultes. Ce soir, tout le monde est calme.",e:["Quoi, encore ?"],q:[
   ["« Alors, on est de meilleure humeur ? »",1,-1,"Très drôle.","L'ironie rouvre la dispute avant même la discussion."],
   ["« Hier, il y a eu des insultes. Je ne l'accepte pas, et je ne veux pas qu'on en reste là. »",0,1,"… Ouais. J'étais à bout.","Un fait, une limite, une envie de réparer. C'est clair, et cela tient en deux phrases."],
   ["Faire comme si de rien n'était.",-1,0,"Y a quoi à manger ?","La paix fait du bien. Mais sans un mot, chacun garde sa version."]]},
  {a:"Vous cherchez une autre façon de faire.",e:["Tu m'as crié dessus aussi.","C'est toi qui as commencé !"],q:[
   ["« C'est vrai, j'ai crié. Je n'aurais pas dû, je te demande pardon. »",-1,1,"… Moi aussi, j'aurais pas dû.","S'excuser n'enlève rien à votre autorité. Et votre ado voit comment on fait."],
   ["« Je suis ton parent, j'ai le droit. »",1,-1,"Donc toi, t'as tous les droits.","La règle ne vaut plus que pour un seul des deux. Votre ado ne retiendra que l'injustice."],
   ["« On ne parle pas de moi, là. »",1,-1,"Comme par hasard.","Sa remarque est une perche tendue, même maladroite. Reconnaître sa part ouvre la discussion."]]},
  {a:"Reste à éviter que cela recommence.",e:["Et on fait quoi, alors ?","Ça sert à rien, de parler."],q:[
   ["« À la prochaine insulte, plus de téléphone pendant un mois ! »",1,-1,"Super, l'ambiance.","Un mois, cela ne se tient pas. Une conséquence courte, décidée au calme, fonctionne mieux."],
   ["Lui rappeler toutes les fois précédentes.",1,-1,"C'est bon, j'ai compris.","Hier suffit. Ressortir tout le dossier décourage."],
   ["« Choisissons un mot pour dire stop. Celui qui le dit s'éloigne, l'autre ne suit pas. »",-1,1,"« Ananas ». Personne dira ça par hasard.","Un signal choisi ensemble, qui vaut pour vous aussi. Vous pouvez l'essayer dès ce soir."]]}]}}};

/* ===== dessins ===== */
const ETAT=['Calme','Agacement','Colère','Forte colère','Explosion'];
/* le tableau : décor peint (cinq états du volcan) et personnage ; on passe en fondu de m0 (avant) à m (maintenant) */
const perso={f:0},qui=(m,g)=>`img/${g}${perso.f}${m}.webp`;
function tableau(m,g,m0=m,z={}){const ETAT_=z.et||ETAT;return `<div class="vue" role="img" aria-label="${ETAT_[m]} : ${g=='a'?"l'ado":"l'enfant"} devant le volcan de l'île"><img src="img/v${m0}.webp" alt="">${m!=m0?`<img class="fondu" src="img/v${m}.webp" alt="">`:''}<img class="gens ${m>m0?'secoue':m<m0?'doux':''}" src="${qui(z.pf?z.pf[m]:m,g)}" alt=""></div>`}
const precharge=g=>[0,1,2,3,4,5].forEach(m=>{if(m<5)new Image().src=`img/v${m}.webp`;new Image().src=qui(m,g)});

/* illustrations des trois étapes pendant la crise */
const P=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="-34" r="13"/><path d="M-17 34v-34q0-17 17-17t17 17v34z"/></g>`;
const DICO={e:['monte','boum','danger','non','souffle','ok','imprevu','fratrie'],a:['monte','boum','danger','remarque','non','chambre','ok','mots','coeur','sortie','imprevu']};
/* conseils à garder toujours visibles sous les cartes (précautions) */
const PREC={e:{4:[4],5:[4],6:[7],9:[4]},a:{4:[4,5],5:[4],9:[4]}};

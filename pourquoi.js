/* ===== « Pourquoi ça explose aujourd'hui ? » =====
   Chaque cause : [titre à cocher, poids sur le volcan, ce que ça change, quoi faire ce soir, étiquette courte, dessin]. Le volcan est une image, pas une mesure. */
const PQ={
e:[
 ['nuit','Une nuit trop courte',2,"Un enfant qui a mal dormi supporte moins bien les contrariétés, surtout le matin.","Avancez le coucher d'un quart d'heure, et demandez le strict minimum d'ici là.","Mal dormi","coucher"],
 ['faim','Le ventre vide',1,"Avec la faim, on s'énerve plus vite. C'est montré chez l'adulte, et beaucoup de parents le remarquent chez leur enfant.","Proposez à manger avant toute demande. Ce n'est pas une récompense, c'est un besoin.","Ventre vide","repas"],
 ['ecole',"Une grosse journée d'école",1,"Beaucoup d'enfants se retiennent toute la journée. À la maison, ils relâchent tout.","Vingt minutes tranquilles, sans questions ni devoirs. Si cela arrive souvent, ou si votre enfant a peur d'aller à l'école, parlez-en ensemble un jour calme, puis avec l'école.","L'école","ecole"],
 ['dispute','Une dispute, même entre adultes',1,"Avec un copain, un frère, une sœur, vous, ou entre adultes devant votre enfant. Même finie, une dispute peut rester sur le cœur.","Dites simplement : « Cette dispute, ce n'était pas facile. » Puis laissez venir.","Une dispute","boum"],
 ['bruit','Du bruit, du monde, trop de choses',1,"Quand il y a trop à voir et à entendre, il reste moins de place pour se contrôler.","Baissez la lumière, prévoyez un coin tranquille, et prévenez avant d'éteindre les écrans.","Trop de bruit","musique"],
 ['change','Un changement ou une attente',1,"Un départ, une séparation, un bébé, un anniversaire demain : même une bonne nouvelle peut mettre les nerfs à vif.","Dites ce qui va changer, et surtout ce qui ne change pas.","Un changement","imprevu"],
 ['mal','Quelque chose fait mal',2,"Une dent, le ventre, un début de rhume. Un enfant ne pense pas toujours à le dire.","Demandez : « Est-ce que tu as mal quelque part ? » En cas de doute, voyez son médecin.","Mal quelque part","danger"],
 ['bouger','Une journée sans bouger',1,"Beaucoup d'enfants ont besoin de courir et de sauter pour se sentir bien.","Dix minutes dehors, un jeu qui bouge ou de la musique, assez tôt avant le coucher.","Pas bougé","marche"],
 ['corps','Un corps qui commence à changer',1,"La puberté démarre souvent avant le collège. Les émotions peuvent devenir plus vives.","Parlez-en simplement. Avant 8 ans chez une fille ou 9 ans chez un garçon, demandez l'avis de son médecin.","La puberté","monte"]],
a:[
 ['nuit','Une nuit trop courte',2,"À l'adolescence, le sommeil vient plus tard, mais le réveil sonne aussi tôt. Et après une nuit courte, on s'énerve plus vite.","Pas de grande discussion, et un coucher un peu plus tôt si c'est possible. Le téléphone hors de la chambre, parlez-en un jour calme.","Mal dormi","coucher"],
 ['faim','Un repas sauté',1,"Avec la faim, l'énervement vient plus vite. C'est vrai aussi pour vous.","Posez quelque chose à manger, sans commentaire. Votre ado saute souvent des repas, maigrit ou s'inquiète de son poids ? Parlez-en vite à son médecin.","Repas sauté","repas"],
 ['cours','Un contrôle, une note, un prof',1,"La pression s'accumule pendant la journée, et elle sort souvent à la maison, une fois la porte fermée.","Ne parlez pas des notes ce soir. « Dure journée ? » suffit.","Les cours","ecole"],
 ['amis','Une histoire avec des amis ou un amour',2,"À cet âge, la place dans le groupe compte énormément. Un message sans réponse peut gâcher une soirée.","Ne minimisez pas, n'insistez pas : « Si tu veux en parler, je suis là. » Mais s'il est question de menaces, de moqueries répétées ou de photos, ne laissez pas passer. La page « Trouver de l'aide » vous dit qui appeler.","Amis, amour","mots"],
 ['conflit','Une dispute à la maison',1,"Avec vous, un frère, une sœur, ou entre adultes. Une dispute peut peser toute la journée, surtout quand on croit que c'est sa faute.","Si c'était avec vous, dites-le : « On s'est disputés, et je t'aime toujours autant. »","Une dispute","boum"],
 ['corps','La puberté',1,"Le corps et le cerveau changent. Les hormones jouent un rôle, mais elles n'expliquent pas tout : le sommeil, les amis et l'ambiance à la maison comptent aussi.","Évitez « C'est les hormones ! ». C'est souvent vécu comme une moquerie.","La puberté","monte"],
 ['regles','Des règles difficiles',1,"Certaines personnes sont plus vite en colère à ce moment-là, d'autres pas du tout. Et la douleur use la patience.","Une bouillotte, du calme, et pas de remarque. Des règles qui font manquer les cours ou rester au lit, ce n'est pas normal : parlez-en à un médecin.","Les règles","eau"],
 ['mal','Un début de maladie, une douleur',1,"Quand le corps lutte, il reste moins d'énergie pour se contrôler.","Demandez si quelque chose fait mal, et allégez la soirée. Si la douleur est forte, dure ou revient, voyez son médecin.","Malade, douleur","danger"],
 ['change','Un changement ou une attente',1,"Une séparation, un déménagement, une orientation à choisir : on y pense souvent sans le dire.","Dites ce que vous savez, et aussi ce que vous ne savez pas encore.","Un changement","imprevu"]]};
const PV=[['dodo','J\'ai mal dormi'],['mange','J\'ai à peine mangé'],['travail','Grosse journée de travail'],['dispute','Je sors d\'une dispute'],['malade','Je suis malade, ou j\'ai mal'],['seul','Je gère tout sans aide']];
/* les études de cette page, ajoutées en tête de la liste des réglages */
SRC.unshift(
 ["Après une nuit courte, plus de colère le matin","Chez 125 jeunes de 8 à 18 ans, dont une grande partie était suivie pour un TDAH, une anxiété ou une forte irritabilité, les nuits plus courtes étaient suivies de matins plus irritables. Et les soirs de colère étaient suivis de nuits plus courtes.","Meigs et coll., 2024","10.1111/jcpp.13959"],
 ["Quarante minutes de sommeil en moins, cela se sent","Cent enfants de 8 à 12 ans ont dormi une semaine un peu plus, puis une semaine un peu moins, ou l'inverse. Avec environ 40 minutes de moins par nuit, ils se disaient moins en forme et avaient plus de mal à l'école. L'effet est réel, mais petit.","Taylor et coll., 2023","10.1001/jamanetworkopen.2023.3005"],
 ["La faim et l'énervement","Chez 64 adultes suivis pendant trois semaines, les moments de faim étaient aussi des moments de plus grande colère. Nous n'avons pas trouvé d'étude équivalente chez l'enfant.","Swami et coll., 2022","10.1371/journal.pone.0269629"],
 ["Les parents aussi ont besoin de dormir","Chez 75 parents d'enfants autistes, une meilleure nuit était suivie d'une journée moins stressante avec leur enfant.","Wang et coll., 2025","10.1007/s10803-025-06806-y"]);
SRC_ADO.unshift(
 ["La puberté change aussi le cerveau","Chez des jeunes suivis aux Pays-Bas, les étapes de la puberté accompagnent des changements du cerveau. Le lien avec l'humeur reste à confirmer.","Human Brain Mapping, 2024","10.1002/hbm.26766"],
 ["Les jours de conflit pèsent sur l'humeur","Des ados suivis au jour le jour en Chine allaient moins bien les jours de conflit avec leurs parents, surtout quand ils se le reprochaient.","Research on Child and Adolescent Psychopathology, 2025","10.1007/s10802-025-01291-4"],
 ["Les règles et la colère : cela dépend des personnes","Une étude auprès de 51 femmes trouve un peu plus de colère autour des règles. Une autre, plus grande, ne trouve pas de changement net. Elles portent sur de jeunes adultes, pas sur des ados.","Journal of Sleep Research, 2024 ; Psychoneuroendocrinology, 2025","10.1111/jsr.14185|10.1016/j.psyneuen.2025.107613"]);
/* pour chaque cause : [à faire ce soir, à dire, à éviter] */
const PQT={e:{
 nuit:["Un coucher un quart d'heure plus tôt","La nuit a été courte. On fait simple ce soir.","Tu es de mauvaise humeur depuis ce matin !"],
 faim:["Lui donner à manger avant de lui demander quoi que ce soit","On mange d'abord, on parlera après.","Calme-toi, et après tu mangeras."],
 ecole:["Vingt minutes tranquilles, sans questions ni devoirs","La journée a été longue. Tu peux souffler un peu.","Alors, qu'est-ce qui s'est encore passé à l'école ?"],
 dispute:["Un moment calme. C'était entre adultes ? Dites-lui que ce n'est pas sa faute.","Cette dispute, ce n'était pas facile.","C'est fini, on n'en parle plus."],
 bruit:["Lumière douce et coin tranquille","Il y a eu beaucoup de bruit. On se met au calme.","Tu ne peux pas te tenir tranquille ?"],
 change:["Dire ce qui va changer, et ce qui ne change pas","Ça fait beaucoup d'un coup. On regarde ensemble comment ça va se passer ?","Il n'y a pas de quoi s'inquiéter."],
 mal:["Chercher où ça fait mal, et appeler un médecin en cas de doute","Est-ce que tu as mal quelque part ?","Ce n'est rien, ça va passer."],
 bouger:["Dix minutes pour bouger, pas trop tard","On sort dix minutes, ou on met de la musique ?","Arrête de gigoter !"],
 corps:["Du calme ce soir, et en parler simplement un autre jour","Si tu te poses des questions sur ton corps, on peut en parler quand tu veux.","Tu nous fais déjà ta crise d'ado ?"]},a:{
 nuit:["Un coucher un peu plus tôt, si possible","La nuit a été courte. Le reste peut attendre demain.","Si tu lâchais un peu ton téléphone, aussi…"],
 faim:["Quelque chose à manger, sans commentaire","Il y a de quoi manger dans la cuisine, si tu veux.","Tu n'as encore rien mangé !"],
 cours:["Une soirée sans parler des notes","Dure journée ?","Alors, cette note ?"],
 amis:["Rester disponible, sans insister","Si tu veux en parler, je suis là.","Ce n'est pas la fin du monde."],
 conflit:["Un petit geste vers votre ado. C'était entre adultes ? Dites-lui que ce n'est pas sa faute.","Cette dispute, c'était dur. Je t'aime toujours autant.","Tu vois dans quel état tu nous mets ?"],
 corps:["Frapper avant d'entrer, et ne rien dire sur son physique","Je te laisse tranquille. Si tu as besoin de quelque chose, je suis là.","C'est les hormones !"],
 regles:["Une bouillotte et du calme","Tu veux une bouillotte, ou que je te laisse au calme ?","Tu as tes règles, ou quoi ?"],
 mal:["Une soirée légère, et un médecin si ça dure","Est-ce que tu as mal quelque part ?","Tu exagères."],
 change:["Dire ce que vous savez, et ce que vous ne savez pas encore","On n'a pas encore toutes les réponses. Dès que j'en sais plus, je te le dis.","Arrête de te prendre la tête avec ça."]}};
/* reste affiché même quand beaucoup de choses sont cochées */
const PQA="Menaces, moqueries, photos ? Voyez « Quand s'inquiéter ? »";
/* une seule phrase à l'écran : celle de la cause la plus parlante */
const PQO=['mal','dispute','conflit','amis','ecole','cours','change','faim','regles','nuit','bruit','bouger','corps'];
const PQP={rien:{e:["Je vois que c'est difficile. On fait une pause.","Pourquoi tu te mets dans cet état ?"],a:["Ça n'a pas l'air d'aller. On n'est pas obligés d'en parler maintenant.","Pourquoi tu te mets dans cet état ?"]},trop:["Je vois que c'est dur ce soir. On se pose, on en reparle au calme.","Mais qu'est-ce que tu as, encore ?"]};

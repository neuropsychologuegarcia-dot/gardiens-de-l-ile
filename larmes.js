/* LES LARMES : quand la crise part de la tristesse ou de la frustration. e = 6 à 11 ans, a = 12 à 17 ans. */
const LARM={
 e:{p:[
  ["Approchez-vous doucement.","Vérifiez qu'il n'y a ni blessure, ni douleur. Mettez-vous à sa hauteur, puis demandez une seule fois :","Tu veux un câlin, ou que je reste à côté ?","C'est non, ou pas de réponse ? Ne touchez pas, et restez à quelques pas, en silence. S'il y a des coups, reculez."],
  ["Mettez un mot sur sa peine.","Une phrase courte suffit. Pas de question, pas de conseil.","C'est dur. Tu as beaucoup de peine.","La raison n'est pas claire ? Vous en reparlerez plus tard. Votre enfant parle de mourir ou de disparaître ? Prenez-le au sérieux, et touchez « Quelqu'un est en danger »."],
  ["Laissez pleurer.","Le plus souvent, les larmes ralentissent d'elles-mêmes. Évitez « Ce n'est rien » et « Arrête de pleurer ». Votre présence suffit.","","Tout a commencé par un « non » ? Vous pouvez consoler sa peine sans changer votre réponse."]],
 f:[["Restez encore un peu.","De l'eau, un mouchoir, un moment calme à deux."],["Pas de leçon maintenant.","Pas de « Tu vois, ce n'était pas si grave ». Demain, au calme, demandez ce qui s'est passé, sans insister. Pas de réponse ? Redemandez un autre jour."],["Une phrase suffit.","« Tu as eu beaucoup de peine. Je suis là. »"]]},
 a:{p:[
  ["Soyez là, sans envahir.","Frappez avant d'entrer. Asseyez-vous un peu à l'écart, ou restez près de la porte.","Je suis là. Tu peux parler, ou pas.","Votre ado veut que vous partiez ? Dites que vous revenez dans dix minutes, et revenez. Aucune réponse, ou une inquiétude pour sa sécurité ? Entrez, et restez."],
  ["Montrez que vous avez compris.","Une phrase courte suffit. Pas de conseil, pas de « À ton âge… ».","Ça a l'air vraiment dur.","Ne cherchez pas la raison tout de suite. Reposez la question demain, au calme : il y a peut-être un problème avec quelqu'un."],
  ["Laissez du temps.","Proposez une seule chose : un verre d'eau, un tour dehors, rester à côté. Si c'est non, n'insistez pas.","","Votre ado parle de disparaître, dit que plus rien ne sert à rien, ou vous avez un doute ? Demandez directement : « Est-ce que tu penses à mourir ? » Poser la question ne donne pas l'idée. Si c'est oui, restez là et touchez « Quelqu'un est en danger »."]],
 f:[["Laissez la porte ouverte.","À manger, de l'eau, le calme. Dites où vous êtes dans la maison."],["Pas de leçon ce soir.","Pas de « Tu vois, ce n'était pas la peine de te mettre dans cet état »."],["Une phrase suffit.","« Je suis là si tu veux en parler, ce soir ou un autre jour. » Un message écrit marche aussi."]]}};
const ORIG={l:"Par des larmes",c:"Par de la colère",x:"Je ne sais pas"};

/* Quoi dire : deux situations de plus, juste après « Quand la colère monte » */
DIRE.splice(1,0,
 ["Quand les larmes arrivent",["Tu as beaucoup de peine.","Tu veux un câlin, ou que je reste à côté ?","Tu as le droit de pleurer.","(Le silence, à côté.)"],["Ce n'est rien.","Arrête de pleurer, tu n'es plus un bébé.","Tu pleures pour un rien."]],
 ["Quand la peine tourne à la colère",["Tu as de la peine, et ça sort en colère. Je suis là.","Tu as le droit d'être en colère. Taper, c'est non."],["Voilà, maintenant tu t'énerves !","Tu l'as bien cherché."]]);
ADO.DIRE.splice(1,0,
 ["Quand les larmes arrivent",["Je suis là. Tu peux parler, ou pas.","Ça a l'air vraiment dur.","Tu veux que je reste, ou que je revienne dans dix minutes ?"],["Ce n'est pas si grave.","À ton âge, j'ai vécu pire.","Arrête ton cinéma."]],
 ["Quand la peine tourne à la colère",["Je vois que ça fait mal. On reparlera du reste demain.","Tu peux m'en vouloir. Je suis à côté si tu veux parler."],["C'est facile de t'en prendre à moi !","Et voilà, tu recommences."]]);
DICO.e.splice(1,0,'eau','coeur2');DICO.a.splice(1,0,'eau','coeur2');
IC.coeur2='<path d="M12 20l-8-8q-2-6 4-7 3 0 4 3 1-3 4-3 6 1 4 7zM12 8l-2 4 4 2-2 4"/>';

/* le carnet : les pleurs à part */
{const f=(o,c)=>{const r={cris:c,pleurs:"Pleurs, sanglots"};for(const k in o)if(k!='cris')r[k]=o[k];return r};SIGNES=f(SIGNES,"Cris");ADO.SIGNES=f(ADO.SIGNES,"Cris, portes claquées")}
REAC.console="J'ai consolé";

/* deux scènes de plus. mi = niveau minimum au début du moment ; pf = visage montré à chaque niveau */
const LET=['Ça se calme','De la peine','Larmes','Colère','Explosion'];
SCN.e.peine={t:"Pas d'invitation",c:"#2a6fa8",i:"eau",m:1,et:LET,pf:[5,5,5,3,4],k:"Tu veux un câlin, ou que je reste à côté ?",s:[
  {a:"Au retour de l'école, {n} jette son sac, les yeux rouges.",e:["Tout le monde va à l'anniversaire de Léo. Sauf moi."],q:[
   ["« Ce n'est pas grave, il y en aura d'autres ! »",1,-1,"SI, C'EST GRAVE !","Vous voulez consoler vite. Mais votre enfant entend que sa peine ne compte pas."],
   ["S'asseoir à côté : « Oh. Ça fait de la peine, ça. »",-1,1,"… Je croyais que c'était mon copain.","Vous dites ce que vous voyez, sans chercher à réparer. Cela aide souvent à en dire un peu plus. Si ces mises à l'écart se répètent, parlez-en à l'école : c'est peut-être du harcèlement."],
   ["« Vous vous êtes disputés ? Qu'est-ce que tu lui as fait ? »",1,-1,"Mais rien ! Pourquoi tu dis ça ?","Vous cherchez à comprendre. Votre enfant, lui, entend que c'est sa faute."]]},
  {mi:2,a:"Les larmes arrivent, et elles ne s'arrêtent plus.",e:["Personne m'aime, de toute façon…","PERSONNE M'AIME !"],q:[
   ["« Tu veux un câlin, ou que je reste à côté ? » Puis se taire.",-1,1,"… Reste là.","Vous proposez, sans imposer. Pleurer n'est pas un problème à régler. Mais si votre enfant dit souvent que personne ne l'aime, parlez-en à son médecin."],
   ["« Mais si, tout le monde t'aime ! Allez, arrête de pleurer. »",1,-1,"C'EST PAS VRAI !","C'est dit avec tendresse. Mais votre enfant peut croire que sa peine n'a pas été entendue."],
   ["Proposer tout de suite un film et des bonbons.",-1,0,"D'accord…","Un peu de douceur ne fait pas de mal. Mais laissez d'abord un peu de place aux larmes. Le film peut venir après."]]},
  {mi:3,a:"Sa petite sœur passe en riant. D'un coup, la peine devient de la colère.",e:["Te moque pas de moi !","DÉGAGE ! JE TE DÉTESTE !"],q:[
   ["« Tu n'as pas à lui parler comme ça ! File dans ta chambre ! »",2,-1,"C'EST TOUJOURS MOI !","Vous avez raison, ces mots ne sont pas acceptables. Mais vous en reparlerez demain : punir maintenant ajoute de la colère à la peine."],
   ["« Raconte-moi exactement ce qui s'est passé à l'école. »",1,-1,"J'EN SAIS RIEN !","C'est une bonne question, mais trop tôt. Elle attendra ce soir ou demain."],
   ["Éloigner la petite sœur, puis : « Tu as de la peine, et ça sort en colère. Je suis là. »",-2,1,"… J'avais même une idée de cadeau.","Vous protégez sa sœur, et vous parlez à la peine qui est derrière. S'il y a des coups, mettez d'abord sa sœur à l'abri, puis reculez."]]}]};
SCN.a.peine={t:"Des larmes derrière la porte",c:"#2a6fa8",i:"eau",m:1,et:LET,pf:[5,5,5,3,4],k:"Je suis là. Tu peux parler, ou pas.",s:[
  {a:"Votre ado rentre et claque la porte de sa chambre. Vous entendez pleurer.",e:["Laissez-moi !"],q:[
   ["Frapper, puis : « Je suis là. Tu peux parler, ou pas. »",-1,1,"… C'est bon.","Vous ne forcez ni la porte, ni les mots. Votre ado sait où vous trouver."],
   ["Entrer : « Qu'est-ce qui se passe encore ? »",2,-1,"SORS DE MA CHAMBRE !","Entrer sans frapper, et ce « encore », ferment la discussion avant qu'elle commence."],
   ["Ne rien dire et attendre que ça passe.",0,0,"…","Laisser de l'espace aide parfois. Mais sans un mot, votre ado peut croire que personne n'a rien vu."]]},
  {mi:2,a:"Un peu plus tard, la porte s'entrouvre.",e:["Ils sont tous partis en week-end. Personne m'a rien dit.","ILS SONT TOUS PARTIS SANS MOI !"],q:[
   ["« Ce sont des idiots. Trouve-toi d'autres amis. »",1,-1,"C'est MES amis !","Vous prenez sa défense. Mais votre ado tient à eux, et se retrouve à les défendre."],
   ["« À ton âge, j'ai vécu pire, tu sais. »",1,-1,"On parle pas de toi !","Vous voulez montrer que l'on s'en remet. Mais la conversation vient de changer de personne."],
   ["« Aïe. Ça fait vraiment mal, ça. »",-1,1,"… Ouais.","Une phrase courte, et aucun conseil. Si ces mises à l'écart se répètent, c'est peut-être du harcèlement : parlez-en au calme avec votre ado, puis avec son établissement."]]},
  {mi:3,a:"Les larmes reviennent, puis tournent à la colère. Contre vous, cette fois.",e:["De toute façon, vous me laissez jamais sortir.","C'EST À CAUSE DE VOUS !"],q:[
   ["« Ah non, là, tu exagères ! »",2,-1,"VOUS COMPRENEZ RIEN !","Le reproche est injuste, et il pique. Mais y répondre maintenant fait oublier la peine."],
   ["« Je vois que ça fait mal. On reparlera des sorties demain. »",-2,1,"… Je peux manger dans ma chambre ?","Vous entendez la peine, et vous remettez le débat à plus tard. Rien n'est accordé, rien n'est refusé."],
   ["« Bon, samedi prochain, tu sors jusqu'à minuit. »",-2,-1,"Sérieux ?!","La soirée est sauvée. Mais la règle a changé à cause des larmes, et sa peine, elle, est toujours là."]]}]};

SRC.push(
 ["Tristesse et colère vont souvent ensemble","152 jeunes de 8 à 18 ans ont noté leurs émotions trois fois par jour pendant une semaine. La plupart avaient un TDAH, un trouble anxieux, une forte irritabilité ou un trouble oppositionnel. Quand ils se sentaient en colère, ils se sentaient souvent tristes au même moment. L'étude ne dit pas laquelle provoque l'autre.","Tseng et coll., 2023","10.1111/jcpp.13794"],
 ["Accueillir une émotion peut aider à persévérer","93 enfants de 4 à 6 ans ont fait une activité frustrante. Ceux dont l'émotion était accueillie ont persévéré plus longtemps que ceux dont l'émotion était minimisée, et que ceux à qui l'on ne disait rien. Ils étaient plus jeunes que les enfants de cette application, et l'étude ne portait pas sur les crises.","Jeon et coll., 2024","10.1111/desc.13523"]);

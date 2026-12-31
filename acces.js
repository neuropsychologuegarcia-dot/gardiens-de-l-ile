/* ===== accès : un code de 12 mois, même format signé que NeuroQuête =====
   Types : 9 NeuroWatt, 10 NeuroClock, 11 L'île des émotions, 12 libre (NeuroNoct), 13 Les gardiens de l'île, 14 le lot des deux îles.
   Gardé à part des notes : la fin de l'accès n'efface rien, et le mode crise reste ouvert.
   MODE : apercu = la version de Sophie, jamais bloquée ; vente = il faut un code. */
const MODE='vente',ACHAT='https://payhip.com/b/N2jWM',PRIX='19,90 €',TYPES=[13,14,16,17],API='https://neuroquete-acces.neuropsychologue-garcia.workers.dev',PK='uyXZdWh6hIUXddH6llxClPlMTbNWJMI0lRwxG4VqoaQ=',CGV='https://sophiegarcia38200.wixsite.com/neuropsychologue/cgv',KA='gardiens-ile-acces';
let rouvre=()=>{};
let SIM='',ac0={};
const lireA=()=>{try{return JSON.parse(localStorage.getItem(KA))||{}}catch(e){return ac0}},ecrireA=a=>{ac0=a;try{localStorage.setItem(KA,JSON.stringify(a))}catch(e){}};
/* l'heure ne revient jamais en arrière, même si l'horloge de l'appareil est reculée */
const heure=()=>{const a=lireA(),n=Date.now();if(!a.vu||n>a.vu){a.vu=n;ecrireA(a);return n}return a.vu};
const finA=m=>{if(m.fin)return m.fin;const d=new Date(m.act);d.setMonth(d.getMonth()+m.mois);return d.getTime()+(m.bonus||0)};
const acces=()=>{if(MODE!='vente')return{k:SIM||'libre',fin:Date.now()};const a=lireA(),n=heure();if(a.m){const f=finA(a.m);return{k:n<f?'code':'fini',fin:f}}return{k:'neuf'}};
const verrou=()=>['fini','neuf'].includes(acces().k),jourL=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
const b64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),hx=u=>Array.from(u,x=>x.toString(16).padStart(2,'0')).join('');
const lireCode=t=>{try{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const w=b64(t);if(w.length!=74)return null;const p=w.slice(0,10);if(!nacl.sign.detached.verify(p,w.slice(10),b64(PK))||p[0]!=1)return null;return{type:p[1],mois:p[3],serie:hx(p.slice(6,10))}}catch(e){return null}};
const appareil=()=>{const a=lireA();if(!a.id){a.id=hx(crypto.getRandomValues(new Uint8Array(12)));ecrireA(a)}return a.id};
const appel=async(q,code,avant)=>{try{const x=await fetch(API+'/'+q,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({app:'gardiens',appareil:appareil(),code,avant})});if(x.status>=500)throw 0;return await x.json()}catch(e){return null}};
const RES='Il faut internet pour vérifier le code. Regardez votre connexion, puis réessayez.',KOC='Ce code n\'est pas reconnu. Copiez-le en entier depuis votre e-mail.';
const activer=async t=>{t=String(t||'').replace(/\s+/g,'');if(!t)return'Collez d\'abord votre code.';if(MODE!='vente')return'Aperçu : dans l\'application en vente, le code est vérifié ici.';
  if(/^AQ[\w-]*$/.test(t)&&t.length<99)return'Il manque la fin du code. Copiez-le en entier depuis votre e-mail.';const c=lireCode(t);if(!c)return KOC;if(!TYPES.includes(c.type))return'Ce code est prévu pour une autre application.';
  let a=lireA();if(a.m&&a.m.serie==c.serie)return acces().k=='code'?'':'Ce code a déjà servi, et ses 12 mois sont finis.';if((a.vus||[]).includes(c.serie))return'Ce code a déjà servi sur cet appareil.';
  const x=await appel('activer',t,a.m?.code);if(!x)return RES;if(!x.ok)return x.msg||KOC;
  a=lireA();if(x.now){a.vu=x.now;ecrireA(a)}/* la date de fin vient du service en ligne : la même sur tous les appareils */const e=acces(),n=heure();a=lireA();a.vus=[...(a.vus||[]),c.serie];a.m={serie:c.serie,mois:c.mois,fin:x.fin||0,act:n,bonus:e.k=='code'?e.fin-n:0,code:t};ecrireA(a);try{navigator.storage?.persist?.()}catch(e){}return''};
/* accès terminé alors qu'il y a internet : on redemande la date au service, au cas où l'horloge de l'appareil s'est trompée */
const recale=async()=>{if(MODE!='vente'||acces().k!='fini')return;const a=lireA(),x=await appel('etat',a.m.code);if(!x?.ok||!x.now||!x.fin||!x.ici)return;const b=lireA();if(!b.m)return;b.vu=x.now;b.m.fin=x.fin;ecrireA(b);if(!verrou())rouvre()};
const liberer=async()=>{const a=lireA();if(!a.m)return'';const x=await appel('liberer',a.m.code);if(!x)return'Il faut internet pour libérer l\'appareil. Regardez votre connexion, puis réessayez.';if(!x.ok)return x.msg||'Ça n\'a pas marché. Réessayez.';const b=lireA();b.vus=(b.vus||[]).filter(z=>z!=b.m.serie);delete b.m;ecrireA(b);return''};
const IOS=()=>(/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)&&!navigator.standalone;
const garde=()=>{if(MODE=='vente'&&!verrou()&&'serviceWorker'in navigator)navigator.serviceWorker.ready.then(r=>r.active?.postMessage('tout')).catch(()=>{})};
if(MODE=='vente'&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').then(garde).catch(()=>{});
/* mise à jour : si rien n'a encore été touché, la nouvelle version s'affiche toute seule ; sinon, à la prochaine ouverture */
if(MODE=='vente'&&'serviceWorker'in navigator){let la=!!navigator.serviceWorker.controller,tch=0;addEventListener('pointerdown',()=>tch=1,true);addEventListener('keydown',()=>tch=1,true);navigator.serviceWorker.addEventListener('controllerchange',()=>{if(la&&!tch)location.reload();la=true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})})}

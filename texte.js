/* Le texte d'aide s'écrit au fil de la lecture ; toucher le cadre l'affiche en entier. */
const cam=t=>`<div class="cam"><div class="bub" data-a="tout"><p>${t}</p></div></div>`;
let ty=0;const dit=new Set();
const parle={all(){},go(){
 clearInterval(ty);const p=document.querySelector('#app .bub p');if(!p){this.all=()=>{};return}
 const t=p.textContent,l=[...t],fin=()=>{clearInterval(ty);p.textContent=t;p.removeAttribute('aria-label');p.closest('.cam').classList.remove('talk')};this.all=fin;
 if(dit.has(t)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 dit.add(t);let n=0;const x=document.createElement('span'),y=document.createElement('span');y.className='off';x.ariaHidden=y.ariaHidden='true';y.textContent=t;p.setAttribute('role','text');p.setAttribute('aria-label',t);p.replaceChildren(x,y);p.closest('.cam').classList.add('talk');
 ty=setInterval(()=>{n+=1;x.textContent=l.slice(0,n).join('');y.textContent=l.slice(n).join('');if(n>=l.length)fin()},26)}};

/* Éclosion : rendu, actions et démarrage */
/* ---------- Rendu ---------- */
let breathOn=false,breathT=null;
function render(){shell();const r=route();const m=$('main');
  if(breathT&&r!=='reconstruction'){clearInterval(breathT);breathT=null;breathOn=false}
  m.innerHTML=r.startsWith('cours-')?P.cours(r.slice(6)):(P[r]||P.accueil)();
  const gs=$('gsearch');if(gs)gs.addEventListener('keydown',e=>{if(e.key==='Enter'){ui.q=gs.value;if(route()==='recherche')render();else location.hash='recherche'}});
  const jq=$('jq');if(jq)jq.addEventListener('input',()=>{ui.jq=jq.value;clearTimeout(jq._t);jq._t=setTimeout(()=>{const p=jq.selectionStart;render();const n=$('jq');n.focus();n.setSelectionRange(p,p)},250)});
  const imp=$('impfile');if(imp)imp.addEventListener('change',()=>{const f=imp.files[0];if(!f)return;f.text().then(importText)});
}

/* ---------- Export, import, chiffrement ---------- */
async function download(name,text,mime){
  if(window.claude&&window.claude.use){try{const d=await Promise.race([window.claude.use('downloads'),new Promise(r=>setTimeout(()=>r(null),5000))]);if(d){await d.save({filename:name,data:text});toast('Fichier proposé au téléchargement');return}}catch(e){}
    return copyBox(name,text)}
  try{const u=URL.createObjectURL(new Blob([text],{type:mime||'application/json'}));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);toast('Fichier téléchargé')}catch(e){copyBox(name,text)}}
let copyText='';
function copyBox(name,text){copyText=text;modal(`<h3>Copier ma sauvegarde</h3><p class="small">Le téléchargement direct n'est pas disponible ici. Copie ce contenu et colle-le dans un fichier texte nommé <strong>${esc(name)}</strong>.</p><textarea readonly style="min-height:200px;font-size:12px">${esc(text)}</textarea><div class="row"><button class="btn pri" data-a="copy">Copier</button><button class="btn" data-a="close">Fermer</button></div>`)}
const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function deriveKey(pw,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function encrypt(text,pw){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),k=await deriveKey(pw,salt);const c=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(text));return JSON.stringify({app:'eclosion',enc:1,salt:b64(salt),iv:b64(iv),data:b64(c)})}
async function decrypt(o,pw){const k=await deriveKey(pw,unb64(o.salt));const p=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(o.iv)},k,unb64(o.data));return new TextDecoder().decode(p)}
let pendingEnc=null;
function importText(t){let o;try{o=JSON.parse(t)}catch(e){return toast('Fichier illisible : ce n\'est pas une sauvegarde Éclosion')}
  if(o.enc){pendingEnc=o;return modal(`<h3>Sauvegarde chiffrée</h3><label class="f">Mot de passe</label><input type="password" id="decpw"><div class="row" style="margin-top:12px"><button class="btn pri" data-a="decrypt">Déchiffrer et restaurer</button><button class="btn" data-a="close">Annuler</button></div>`)}
  restore(o)}
function restore(o){if(!o||!o.state||o.app!=='eclosion')return toast('Ce fichier n\'est pas une sauvegarde Éclosion');confirmBox('Remplacer toutes les données actuelles par cette sauvegarde du '+esc(o.date||'')+' ?',()=>{state=Object.assign(DEF(),o.state);save();applyTheme();render();toast('Données restaurées')},'Restaurer')}
async function sha(t){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return b64(h)}

/* ---------- Actions ---------- */
const A={
collapse(){state.settings.collapsed=!state.settings.collapsed;save();shell()},
drawer(){$('drawer').classList.add('open')},closedrawer(){$('drawer').classList.remove('open')},
modalbg(d,el,e){if(e.target===el)closeModal()},close(){closeModal()},yes(){const f=onYes;closeModal();f&&f()},
mode(d){day().mode=d.m;save();render()},
lowenergy(){const s=T(),x=day(s);if(x.low){x.low=false;x.mode='equilibre';delete state.skip[s];toast('Programme habituel rétabli')}else{x.low=true;x.mode='recuperation';state.skip[s]=evOn(s).filter(e=>e.cat!=='repos').map(e=>e.id);toast('Programme allégé. Rien n\'est à rattraper.')}save();render()},
mood(d){const x=day();x.mood=x.mood===d.v?'':d.v;save();render()},
energy(d){day().energy=+d.v;save();render()},
hlog(d){const L=state.hlog[d.d]||(state.hlog[d.d]={});L[d.h]=L[d.h]===d.v?undefined:d.v;if(!L[d.h])delete L[d.h];save();render()},
hcycle(d){const L=state.hlog[d.d]||(state.hlog[d.d]={});L[d.h]=!L[d.h]?'full':L[d.h]==='full'?'min':undefined;if(!L[d.h])delete L[d.h];save();render()},
sgcheck(d,el){const g=state.sgoals.find(x=>x.id===d.id);g.log=g.log||{};if(el.checked)g.log[T()]=true;else delete g.log[T()];save()},
favtext(d){const L=state.favs.texts,i=L.indexOf(d.id);i<0?L.push(d.id):L.splice(i,1);save();render()},
favcourse(d){const L=state.favs.courses,i=L.indexOf(d.id);i<0?L.push(d.id):L.splice(i,1);save();render()},
ufav(){ui.uFav=!ui.uFav;render()},
gostep(d,el,e){e.preventDefault();const id=route().slice(6);course(id).step=+d.i;save();render();scrollTo(0,0)},
gostepext(d,el,e){course(d.c).step=+d.i;save()},
saveprog(){flush();toast('Progression enregistrée')},
sit(d){course(d.c).ans.sit=+d.i;save();render()},
quiz(d){const c=course(d.c);if(c.quiz[d.q]!=null)return;c.quiz[d.q]=+d.o;save();render()},
quizreset(d){course(d.c).quiz={};save();render()},
skipq(d){const c=course(d.c);c.skip[d.q]=!c.skip[d.q];save();render()},
done(d){const c=course(d.c);c.done=true;c.doneAt=T();save();render();toast('Cours terminé. Belle étape !')},
undone(d){const c=course(d.c);c.done=false;c.doneAt=null;save();render()},
breath(){const el=$('breath');if(breathOn){clearInterval(breathT);breathT=null;breathOn=false;render();return}breathOn=true;render();let inh=true;const step=()=>{const b=$('breath');if(!b)return;b.style.transitionDuration=(inh?4:6)+'s';b.style.transform=inh?'scale(1.3)':'scale(.85)';b.textContent=inh?'Inspire':'Expire';const dly=inh?4000:6000;inh=!inh;breathT=setTimeout(step,dly)};step()},
freetojournal(){if(!state.freeWrite.trim())return toast('Rien à enregistrer pour l\'instant');state.journal.push({id:uid(),type:'libre',date:T(),title:'Écriture libre',text:state.freeWrite,mood:'',cats:[],tags:[],fav:false,created:Date.now()});state.freeWrite='';save();render();toast('Ajouté à ton journal')},
sptab(d){ui.spTab=d.v;render()},spf(d){ui.spFilter=d.v;render()},
favdua(d){const L=state.favs.duas,i=L.indexOf(d.id);i<0?L.push(d.id):L.splice(i,1);save();render()},
duast(d){state.duaStatus[d.id]=d.v;save();render()},
adddua(){const fr=$('nd-fr').value.trim();if(!fr)return toast('Indique au moins la traduction ou le sens');state.duas.push({id:uid(),own:true,theme:$('nd-theme').value,ar:$('nd-ar').value.trim(),fr,ref:$('nd-ref').value.trim()});save();render();toast('Invocation ajoutée')},
deldua(d){confirmBox('Supprimer cette invocation ?',()=>{state.duas=state.duas.filter(x=>x.id!==d.id);save();render()},'Supprimer')},
addsg(){const v=$('sg-new').value.trim();if(!v)return;state.sgoals.push({id:uid(),text:v,log:{}});save();render()},
delsg(d){confirmBox('Supprimer cet objectif ?',()=>{state.sgoals=state.sgoals.filter(x=>x.id!==d.id);save();render()},'Supprimer')},
setlevel(d){state.defi.level=+d.v;save();render()},
defilog(){modal(`<h3>Noter une tentative</h3><p class="small muted">${esc(DEFIS[state.defi.level-1][0])}. Évaluer ta peur est facultatif.</p><div class="grid g2"><div><label class="f">Peur avant (0 à 10)</label><input type="number" min="0" max="10" id="df-b"></div><div><label class="f">Peur après (0 à 10)</label><input type="number" min="0" max="10" id="df-a"></div></div><label class="f">Bilan : comment ça s'est passé, ce que j'en retire</label><textarea id="df-n"></textarea><div class="row" style="margin-top:12px"><button class="btn pri" data-a="savedefi">Enregistrer</button><button class="btn" data-a="close">Annuler</button></div>`)},
savedefi(){state.defi.log.push({date:T(),level:state.defi.level,before:$('df-b').value,after:$('df-a').value,note:$('df-n').value.trim()});save();closeModal();render();toast('Tentative notée. Bravo d\'avoir essayé.')},
favphrase(d){const L=state.favs.phrases,i=L.indexOf(d.id);i<0?L.push(d.id):L.splice(i,1);save();render()},
addphrase(){const v=$('ph-new').value.trim();if(!v)return;state.phrases.push({id:uid(),t:v,own:true});save();render()},
delphrase(d){state.phrases=state.phrases.filter(x=>x.id!==d.id);save();render()},
pview(d){ui.planView=d.v;render()},
pnav(d){const n=+d.v;if(!n)ui.planDate=T();else if(ui.planView==='jour')ui.planDate=addD(ui.planDate,n);else if(ui.planView==='semaine')ui.planDate=addD(ui.planDate,7*n);else{const x=pd(ui.planDate);ui.planDate=ds(new Date(x.getFullYear(),x.getMonth()+n,1))}render()},
gotoday(d){ui.planDate=d.d;ui.planView='jour';render()},
newev(){evForm()},
editev(d,el){const col=el.closest('.col');if(col){}evForm(state.events.find(e=>e.id===d.id))},
saveev(d){const t=$('ev-title').value.trim();if(!t)return toast('Donne un titre à l\'activité');const rec=$('ev-rec').value==='1';const e={id:d.id||uid(),title:t,cat:$('ev-cat').value,start:$('ev-start').value||'19:00',dur:Math.max(5,+$('ev-dur').value||30),note:$('ev-note').value};if(rec){e.dow=+$('ev-dow').value}else{e.date=$('ev-date').value||T()}const i=state.events.findIndex(x=>x.id===e.id);i<0?state.events.push(e):state.events.splice(i,1,e);save();closeModal();render();toast('Activité enregistrée')},
skipev(d){const L=state.skip[d.d]||(state.skip[d.d]=[]);const i=L.indexOf(d.id);i<0?L.push(d.id):L.splice(i,1);save();closeModal();render()},
delev(d){confirmBox('Supprimer cette activité du planning ? Si elle est récurrente, toutes les semaines sont concernées.',()=>{state.events=state.events.filter(e=>e.id!==d.id);save();render()},'Supprimer')},
ics(){download('eclosion-planning.ics',buildICS(),'text/calendar')},
newentry(d){ui.newType=d&&d.t||'quotidien';entryForm(null)},
editentry(d){entryForm(state.journal.find(e=>e.id===d.id))},
openjournal(d,el,e){setTimeout(()=>entryForm(state.journal.find(x=>x.id===d.id)),200)},
prompt(){const t=$('je-type').value,L=(JTYPES.find(x=>x[0]===t)||JTYPES[9])[2];$('je-prompt').textContent=L[Math.floor(Math.random()*L.length)]},
saveentry(d){const sp=v=>v.split(',').map(x=>x.trim()).filter(Boolean);const e={id:d.id||uid(),type:$('je-type').value,date:$('je-date').value||T(),title:$('je-title').value.trim(),text:$('je-text').value,mood:$('je-mood').value,cats:sp($('je-cats').value),tags:sp($('je-tags').value),fav:$('je-fav').checked};const i=state.journal.findIndex(x=>x.id===e.id);if(i<0){e.created=Date.now();state.journal.push(e)}else{e.created=state.journal[i].created;e.updated=Date.now();state.journal.splice(i,1,e)}save();closeModal();render();toast('Entrée enregistrée')},
delentry(d){confirmBox('Supprimer définitivement cette entrée ?',()=>{state.journal=state.journal.filter(e=>e.id!==d.id);save();render()},'Supprimer')},
jtype(d){ui.jType=d.v;render()},jfav(){ui.jFav=!ui.jFav;render()},jday(d){ui.jDay=d.d===ui.jDay?'':d.d;render()},
jmonth(d){const x=pd(ui.jMonth+'-01');ui.jMonth=ds(new Date(x.getFullYear(),x.getMonth()+(+d.v),1)).slice(0,7);render()},
jexport(d){const L=state.journal.slice().sort((a,b)=>a.date.localeCompare(b.date));if(d.v==='json')download('eclosion-journal-'+T()+'.json',JSON.stringify(L,null,2));else download('eclosion-journal-'+T()+'.txt',L.map(e=>`${e.date} · ${(JTYPES.find(t=>t[0]===e.type)||['','Libre'])[1]}${e.mood?' · '+e.mood:''}\n${e.title||'Sans titre'}\n\n${e.text}\n${e.tags&&e.tags.length?'\nMots-clés : '+e.tags.join(', '):''}\n\n-----\n`).join('\n'),'text/plain')},
htoggle(d){const h=state.habits.find(x=>x.id===d.id);h.active=!h.active;save();render()},
hedit(d){habitForm(state.habits.find(x=>x.id===d.id))},
savehabit(d){const h=state.habits.find(x=>x.id===d.id);h.name=$('eh-name').value.trim()||h.name;h.goal=$('eh-goal').value.trim();h.min=$('eh-min').value.trim();save();closeModal();render()},
delhabit(d){confirmBox('Supprimer cette habitude et son historique ? Tu peux aussi simplement la désactiver.',()=>{state.habits=state.habits.filter(x=>x.id!==d.id);Object.values(state.hlog).forEach(L=>delete L[d.id]);save();render()},'Supprimer')},
addhabit(){const n=$('nh-name').value.trim();if(!n)return toast('Donne un nom à l\'habitude');state.habits.push({id:uid(),name:n,goal:$('nh-goal').value.trim(),min:$('nh-min').value.trim()||'Version très courte',active:true});save();render();toast('Habitude ajoutée')},
bilan(d){ui.bilan=d.v;render()},
theme(d){state.settings.theme=d.v;save();applyTheme();render()},
async pinon(){const a=$('pin1').value,b=$('pin2').value;if(a.length<4)return toast('Le code doit contenir au moins 4 caractères');if(a!==b)return toast('Les deux codes ne correspondent pas');if(!crypto.subtle)return toast('Fonction indisponible dans ce navigateur');const salt=b64(crypto.getRandomValues(new Uint8Array(12)));state.settings.pinSalt=salt;state.settings.pinHash=await sha(salt+a);save();render();toast('Code d\'accès activé')},
pinoff(){confirmBox('Retirer le code d\'accès ?',()=>{state.settings.pinHash=null;state.settings.pinSalt=null;save();render()},'Retirer')},
export(){download('eclosion-sauvegarde-'+T()+'.json',JSON.stringify({app:'eclosion',v:1,date:T(),state},null,1))},
async exportenc(){const pw=$('encpw').value;if(pw.length<8)return toast('Mot de passe trop court (8 caractères minimum)');if(!crypto.subtle)return toast('Chiffrement indisponible dans ce navigateur');const t=await encrypt(JSON.stringify({app:'eclosion',v:1,date:T(),state}),pw);download('eclosion-sauvegarde-chiffree-'+T()+'.json',t)},
async decrypt(){try{const t=await decrypt(pendingEnc,$('decpw').value);closeModal();restore(JSON.parse(t))}catch(e){toast('Mot de passe incorrect ou fichier endommagé')}},
async copy(){try{await navigator.clipboard.writeText(copyText);toast('Copié')}catch(e){toast('Sélectionne le texte et copie-le manuellement')}},
wipe(){if($('delconf').value!=='SUPPRIMER')return toast('Tape SUPPRIMER pour confirmer');confirmBox('Dernière confirmation : toutes tes données d\'Éclosion seront effacées de ce navigateur. Cette action est irréversible.',async()=>{state=DEF();await flush();try{localStorage.removeItem(KEY)}catch(e){}applyTheme();location.hash='accueil';render();toast('Données supprimées')},'Tout effacer')}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const a=A[el.dataset.a];if(!a)return;if(el.tagName==='A'&&el.dataset.a==='closedrawer'){A.closedrawer();return}if(el.type==='checkbox'){a(el.dataset,el,e);return}a(el.dataset,el,e)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();A.closedrawer()}if((e.key==='Enter'||e.key===' ')&&e.target.getAttribute&&e.target.getAttribute('role')==='button'){e.preventDefault();e.target.click()}});
document.addEventListener('input',e=>{const b=e.target.dataset&&e.target.dataset.bind;if(!b)return;setP(state,b,e.target.type==='checkbox'?e.target.checked:e.target.value);save()});
document.addEventListener('change',e=>{if(e.target.id==='ev-rec'){const r=e.target.value==='1';$('ev-recw').hidden=!r;$('ev-oncew').hidden=r}});
$('drawer').addEventListener('click',e=>{if(e.target.id==='drawer')A.closedrawer()});
addEventListener('hashchange',()=>{closeModal();A.closedrawer();render();scrollTo(0,0)});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);

/* ---------- Démarrage ---------- */
async function boot(){const raw=await loadRaw();if(raw){try{const o=JSON.parse(raw);state=Object.assign(DEF(),o);state.settings=Object.assign(DEF().settings,o.settings);state.favs=Object.assign(DEF().favs,o.favs)}catch(e){}}
  applyTheme();
  if(state.settings.pinHash){$('lock').innerHTML=`<div class="lock"><form class="card" id="lockf"><h2>Éclosion</h2><p class="small muted">Saisis ton code d'accès.</p><input type="password" id="lockpin" inputmode="numeric" autocomplete="current-password" aria-label="Code d'accès"><p class="small" id="lockerr" style="color:var(--burg)"></p><button class="btn pri" type="submit">Ouvrir</button><p class="small muted" style="margin-top:14px">Code oublié ? Sans le code, il faut effacer les données du site dans le navigateur puis restaurer une sauvegarde.</p></form></div>`;
    $('lockf').addEventListener('submit',async e=>{e.preventDefault();const h=await sha(state.settings.pinSalt+$('lockpin').value);if(h===state.settings.pinHash){$('lock').innerHTML='';render()}else $('lockerr').textContent='Code incorrect.'});$('lockpin').focus();return}
  render();if(!raw)flush();
  if(backend==='memoire'){toast('Stockage indisponible : tes données ne seront pas conservées')}}
boot();

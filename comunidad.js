const comunidad=(()=>{
const cfg=window.fazConfig, enabled=Boolean(cfg.url&&cfg.key);
let api,session,init,connected=false,thread=null,busy=false,pending='',status='',cache={posts:[],read:[],counts:{}},before=null,pages=[];
const endings=['Ascensor','Scooper','Colina'];
function get(k,f){try{return JSON.parse(privacidad.get('af3:'+k))??f}catch{return f}}
function put(k,v){try{return privacidad.put('af3:'+k,JSON.stringify(v))}catch{return false}}
const stored=get('read',[]),savedDraft=get('draft',{});
let read=new Set(Array.isArray(stored)?stored.filter(id=>typeof id==='string'):[]);
let draft={title:typeof savedDraft.title==='string'?savedDraft.title.slice(0,95):'',body:typeof savedDraft.body==='string'?savedDraft.body.slice(0,1400):''},choice=get('ending','');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function vista(){return title('Comunidad','Sigue tus avances, comparte teorías y compara los finales de RUIN.')+sala.miniProfile()+'<section id="club"></section>'}
const button=(action,label,attrs='')=>`<button class="btn small" data-club="${action}" ${attrs}>${label}</button>`;
function account(){
 if(!enabled)return '<p>Modo local. Tus avances, tu elección y tus borradores se guardan en este navegador. La comunidad en línea aún no está conectada.</p>';
 if(!connected)return '<p>Tu progreso se queda en la página en modo temporal o en este navegador con el guardado local.</p><a href="#privacidad" class="privacyLink">Privacidad y datos locales</a>';
 if(!session&&!cfg.emailReady)return '<p>El registro por correo aún no está disponible. Puedes personalizar tu perfil local, guardar borradores y leer teorías públicas.</p><a class="btn small" href="#perfil">Personalizar perfil</a>';
 if(!session)return `<form data-do="login"><label>${pending?'Código enviado a tu correo':'Entrar o crear una cuenta'}<input name="value" type="${pending?'text':'email'}" ${pending?'inputmode="numeric" autocomplete="one-time-code" placeholder="Código"':'placeholder="Correo electrónico" autocomplete="email"'} required></label><button class="btn primary">${pending?'Confirmar código':'Recibir código'}</button>${pending?button('reset','Cambiar correo'):''}</form><p>El correo es privado. El alias, las publicaciones y los comentarios son públicos.</p>`;
 return `<form data-do="alias"><label>Alias público<input name="alias" value="${esc(cache.alias)}" pattern="[a-z0-9_]{3,22}" title="De 3 a 22 letras minúsculas, números o guiones bajos" placeholder="ej. pista_87" required></label><button class="btn small">Guardar alias</button></form>${button('out','Cerrar sesión')}`
}
function post(r,root=false){
 return `<article class="theory"><div class="author">@${esc(r.alias)} · ${new Date(r.created).toLocaleDateString('es-MX')}${r.own?' · Tú':''}</div>${r.title?`<h3>${esc(r.title)}</h3>`:''}<p>${esc(r.body)}</p>
 <div class="row">${r.title&&!root?button('thread','Comentarios ('+r.replies+')','data-key="'+r.id+'"'):''}
 ${r.title&&!root&&cache.alias&&!r.own?button('like',(r.liked?'Retirar voto':'Apoyar')+' · '+r.likes,'data-key="'+r.id+'"'):r.title?'Apoyos · '+r.likes:''}
 ${cache.alias&&!root?button(r.own?'remove':'flag',r.own?'Eliminar':'Reportar','data-key="'+r.id+'"'):''}</div></article>`
}
function render(){
 const el=document.getElementById('club');if(!el)return;
 const ids=events.filter(e=>read.has(e.id)),n=ids.length, total=events.length,alias=cache.alias;
 const rank=n===total?'Jefe de archivo':n>=18?'Detective':n>=5?'Investigador':'Aspirante';
 const achievements=[[n>0,'Primera pista'],[read.has('voz')&&read.has('radio'),'Voz prestada'],[read.has('traje')&&read.has('incendio')&&read.has('atraccion'),'Tras las cenizas'],[n===total,'Archivo completo']];
 const remaining=events.find(e=>!read.has(e.id));
 const data=thread?get('reply'+thread.id,{}):draft;
 const poll=cache.vote||choice;
 const rows=cache.posts.slice(0,15);
 el.innerHTML=`<div class="status" role="status">${esc(status)}</div><div class="layout">
 <aside><section class="panel"><div class="eyebrow">Progreso de lectura</div><h2>${esc(alias?'@'+alias:rank)}</h2><p>${alias?rank+' · ':''}${n} de ${total} fichas leídas</p><progress max="${total}" value="${n}"></progress><div class="row">${achievements.map(([ok,name])=>`<span class="medal ${ok?'earned':''}">${ok?'✓ ':''}${name}</span>`).join('')}</div><details><summary>Cómo ganar insignias</summary><p>Abre una ficha. Sigue la llamada y al falso Gregory. Investiga el traje de Springtrap y ambos incendios. Por último, lee las ${total} entradas.</p></details>
 ${remaining?`<button class="btn small" data-id="${remaining.id}">Siguiente pista · ${remaining.title}</button>`:''}${account()}</section>
 <section class="panel"><h3>¿Qué final de RUIN crees que continuará la historia?</h3>${endings.map((v,i)=>`<button class="ballot" data-club="vote" data-key="${i}" aria-pressed="${poll===v}">${v}<span>${v===poll?'✓ ':''}${connected?(cache.counts[v]||0)+((cache.counts[v]||0)===1?' voto':' votos'):''}</span></button>`).join('')}<p>${alias?'Un voto por cuenta. Puedes cambiarlo.':choice?'Tu elección es local. Para votar en la comunidad necesitas un alias.':'Elige tu final favorito. Es una encuesta de fans.'}</p></section></aside>
 <div><section class="panel"><div class="row between"><h2>${thread?'Comentarios':'Teorías de fans'}</h2>${thread?button('return','Volver a teorías'):connected?button('reload','Actualizar'):''}</div>
 ${thread?post(thread,true):sala.challenge()}
 ${enabled&&!connected?`<div class="privateCall"><p>Las teorías públicas se cargan desde Supabase. Al conectarte, el servicio recibe tu IP. Tus borradores y notas se quedan aquí. <a href="#privacidad">Más información</a></p>${button('reload','Cargar teorías públicas')}</div>`:''}
 <form data-do="write">${thread?'':`<label>Título de tu teoría<input name="title" required minlength="4" maxlength="95" value="${esc(data.title)}" placeholder="¿Quién llamó desde el ascensor?"></label>`}
 <label>${thread?'Tu comentario':'Pistas que la respaldan'}<textarea name="body" rows="4" required minlength="2" maxlength="1400" placeholder="Relaciona una escena con otra…">${esc(data.body)}</textarea></label>
 <p>Evita compartir datos personales. ${privacidad.temporary?'El borrador se pierde al recargar.':'El borrador se guarda en este navegador.'}</p>
 <div class="row">${alias?'<button class="btn primary">Publicar</button>':''}${button('save','Guardar borrador')}${thread?'':'<button type="button" data-sala="theory" class="btn small">Crear tarjeta</button>'}</div></form>
 ${connected&&!alias?'<p>Para publicar, comentar y apoyar teorías se necesita una cuenta con alias.</p>':''}
 ${connected?rows.map(r=>post(r)).join('')||'<p>Aún no hay publicaciones en esta página.</p>':''}
 <div class="row">${pages.length?button('prev','Anterior'):''}${cache.posts.length>15?button('next','Siguiente'):''}</div></section></div></div>`;
 el.querySelectorAll('button[data-club]').forEach(b=>b.type='button')
}
async function rpc(op,params={}){
 const {data,error}=await api.rpc('archivo_fazbear',{op,params:{thread:thread?.id,before,...params}});
 if(error)throw error;
 if(op==='track')return {};
 if(!Array.isArray(data?.posts)||!Array.isArray(data.read)||!data.counts)throw Error('format');
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 return {alias:typeof data.alias==='string'?data.alias:null,read:data.read.filter(s=>typeof s==='string'),
 vote:endings.includes(data.vote)?data.vote:null,counts:Object.fromEntries(endings.map(k=>[k,count(data.counts[k])])),
 posts:data.posts.slice(0,16).filter(r=>r&&count(r.id)>0&&typeof r.body==='string'&&typeof r.alias==='string').map(r=>({
  id:r.id,alias:r.alias.slice(0,22),body:r.body.slice(0,1400),title:typeof r.title==='string'?r.title.slice(0,95):null,
  created:String(r.created),liked:r.liked===true,own:r.own===true,replies:count(r.replies),likes:count(r.likes)
 }))}
}
async function sync(){
 if(!cache.alias)return;
 for(const k of cache.read)read.add(k);put('read',[...read]);
 for(const id of read)if(!cache.read.includes(id)&&events.some(e=>e.id===id))await rpc('track',{clue:id})
}
function leer(id){if(read.has(id))return;read.add(id);put('read',[...read]);if(cache.alias)rpc('track',{clue:id}).catch(()=>toast('Avance guardado solo en este navegador.'));if($('#club'))render()}
function errorText(e){
 if(e.message==='quota')return 'Has alcanzado el límite de actividad. Espera unos minutos.';
 if(e.code==='23505')return 'Este alias ya está ocupado.';
 if(e.message==='too_fast')return 'Espera 12 segundos entre publicaciones.';
 if(e.message==='blocked')return 'La cuenta está suspendida.';
 if(e.code==='otp_expired')return 'El código ha caducado o es incorrecto.';
 if(e.status===429)return 'Demasiadas solicitudes. Espera antes de intentar de nuevo.';
 return 'No se pudo completar la operación. Revisa la conexión y los datos e inténtalo otra vez.'
}
async function iniciar(){
 render()
}
function stash(f){
 if(!f)return false;
 const obj=Object.fromEntries(new FormData(f));
 if(!thread)draft=obj;
 return put(thread?'reply'+thread.id:'draft',obj);
}
async function action(op,key,form){
 if(busy&&op!=='save'&&!(op==='vote'&&!cache.alias))return;
 const wasBusy=busy;busy=true;status='';
 const prev={thread,before,pages:[...pages]};
 try{
 const inp=form?Object.fromEntries(new FormData(form)):{};
 if(op==='save'){toast(stash(document.querySelector('#club form[data-do=write]'))?(privacidad.temporary?'Borrador temporal':'Borrador guardado'):'No se pudo guardar');return}
 if(op==='reset'){pending='';render();return}
 if(op==='vote'&&!cache.alias){choice=endings[key];put('ending',choice);render();toast(privacidad.temporary?'Elección temporal':'Elección guardada en este navegador');return}
 if(op==='write'&&!cache.alias){stash(form);toast('El borrador es local. El registro está cerrado.');return}
 if(!enabled){if(form)stash(form);return}
 if(op==='reload'){const b=document.querySelector('#club [data-club=reload]');if(b){b.disabled=true;b.textContent='Cargando…'}}
 if(op==='login'&&!cfg.emailReady)return;
 if(!api){
  if(!window.fazClient)await new Promise((ok,fail)=>{const s=document.createElement('script');s.src='supabase.js';s.integrity='sha384-miWG8UegM9IWoIbbJcw/AXzoj0pEq8XCpgF6LT+2FWU7U5UULOCKRmKWr0b9K4yY';s.onload=ok;s.onerror=fail;document.head.append(s)});
  api=window.fazClient(cfg.url,cfg.key,{auth:{detectSessionInUrl:false,persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>fetch(input,{...init,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'})}})
 }
 if(op==='login'){
  const v=inp.value.trim();
  if(!pending){const {error}=await api.auth.signInWithOtp({email:v});if(error)throw error;pending=v;render();return}
  const {error}=await api.auth.verifyOtp({email:pending,token:v,type:'email'});if(error)throw error;
  pending='';status='Cuenta verificada. Elige tu alias si es tu primera visita.'
 }
 if(op==='out'){
  const {error}=await api.auth.signOut({scope:'local'});if(error)throw error;cache={posts:[],counts:{},read:[]};session=null;thread=null;pages=[];before=null;status='Sesión cerrada.'
 }
 session=(await api.auth.getSession()).data.session;
 if(op==='thread'){thread=cache.posts.find(x=>x.id===+key);before=null;pages=[]}
 if(op==='return'){thread=null;before=null;pages=[]}
 if(op==='next'){pages.push(before);before=cache.posts[14].id}
 if(op==='prev')before=pages.pop();
 if(op==='remove'&&!confirm('¿Eliminar tu publicación y ocultar sus respuestas?'))return;
 if(op==='flag'&&!confirm('¿Reportar y ocultar esta publicación?'))return;
 if(op==='write'){before=null;pages=[]}
 if(op==='write'&&!cache.alias){stash(form);toast('Inicia sesión para publicar.');return}
 const command=({write:thread?'reply':'theory',alias:'profile',vote:'vote',flag:'flag',remove:'remove',like:'like'})[op]||'feed';
 const extra=op==='vote'?{ending:endings[key]}:op==='like'?{id:+key,active:!cache.posts.find(x=>x.id===+key).liked}:['remove','flag'].includes(op)?{id:+key}:['write','alias'].includes(op)?inp:{};
 const response=await rpc(command,extra);
 cache=response;connected=true;
 if(op==='write'){if(!thread)draft={};put(thread?'reply'+thread.id:'draft',{});status='Publicado.'}
 if(op==='vote'){choice='';put('ending','')}
 if(['reload','login','alias'].includes(op))await sync();
 render();
 if(status)toast(status)
 }catch(e){
  thread=prev.thread;before=prev.before;pages=prev.pages;
  status=errorText(e);if(op==='reload')status='No se pudo actualizar la comunidad. Tu expediente local sigue disponible.';
  if($('#club .status'))$('#club .status').textContent=status;toast(status)
 }finally{busy=wasBusy;if(op==='reload'){const b=document.querySelector('#club [data-club=reload]');if(b?.disabled){b.disabled=false;b.textContent='Volver a intentar'}}}
}
document.addEventListener('input',e=>{const f=e.target.closest('#club form[data-do="write"]');if(f)stash(f)});
document.addEventListener('submit',e=>{if(!e.target.closest('#club'))return;e.preventDefault();action(e.target.dataset.do,null,e.target)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-club]');if(b)action(b.dataset.club,b.dataset.key)});
return {vista,iniciar,leer}
})();

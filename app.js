'use strict';
const $=s=>document.querySelector(s);
const paths={
 camera:'<rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-4v12l-6-4"/>',
 bookmark:'<path d="M6 3h12v18l-6-4-6 4Z"/>',
 lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
 time:'<path d="M3 11a9 9 0 1 1 2 7M3 5v6h5M12 7v5l3 2"/>',
 users:'<circle cx="9" cy="7.5" r="3.6"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 4a3.5 3.5 0 0 1 0 7M18 14a5.4 5.4 0 0 1 4 5v1"/>',
 map:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="M12 8v4m-7 3v-3h14v3"/>',
 news:'<path d="M3 11v3a1 1 0 0 0 1 1h4l11 4V4L8 8H4a1 1 0 0 0-1 1v2ZM8 8v7l2 6H6l-2-6M22 9v5"/>',
 book:'<path d="M12 6C9 3 5 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-7-1-10 2v14"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/>',
 mute:'<path d="M11 4 6 9H2v6h4l5 5V4Zm5 6 5 5m0-5-5 5"/>',
 sound:'<path d="M11 4 6 9H2v6h4l5 5V4Zm4 5a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',
 confirmed:'<circle cx="12" cy="12" r="9"/><path d="m8 12 2.7 2.7L16 9"/>',
 theory:'<path d="M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zm1 4h4m-2-4v-6m-2-2 2 2 2-2"/>',
 question:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 3.2 2.6c-.7.2-.7.8-.7 1.7m0 3.3v.05"/>',
 folder:'<path d="M2 6a2 2 0 0 1 2-2h6l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20"/>',
 link:'<path d="m10 14 4-4m-6 1-3 3a4 4 0 1 0 5 6l4-4m2-3 3-3a4 4 0 1 0-5-6l-4 4"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
 signal:'<path d="M4 19v-3M9 19v-7M14 19V8M19 19V4" stroke-width="3" stroke-linecap="square"/>',
 file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h6"/>',
 filter:'<path d="M3 6h5m4 0h9M3 18h9m4 0h5M8 4h4v4H8zm4 12h4v4h-4z"/>',
 grid:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>'
};
function icon(name,size=20){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`}
const nav=[['cronologia','Cronología','time'],['casos','Casos','folder'],['personajes','Personajes','users'],['mapa','Mapa de pistas','map'],['novedades','Novedades','news'],['comunidad','Comunidad','signal'],['fuentes','Fuentes','book']];
const filterNames=['Todos','Confirmados','Teorías','Sin resolver'],typeNames=['','Confirmado','Teoría','Sin resolver'],typeIcon=['grid','confirmed','theory','question'];
const dict=Object.fromEntries([...events,...profiles].map(e=>[e.id,e]));
const main=$('#main'),modal=$('#viewer');
let page='cronologia',era=2,type=0,all=false,chosen=0,point=3,feed=0,activeSound=false,audio,volume,stack=[],messageTimer;
const picture=(img,loading='lazy')=>`<img loading="${loading}" draggable="false" src="assets/${img}.webp" class="img-${img}" alt="">`;
const stripes='<i class="slashes" aria-hidden="true"></i>';
function badge(type){return `<span class="badge type${type}">${icon(typeIcon[type],15)}${typeNames[type]}</span>`}
function toast(message){clearTimeout(messageTimer);$('#notice').textContent=message;$('#notice').classList.add('show');messageTimer=setTimeout(()=>$('#notice').classList.remove('show'),2200)}
function header(){
 $('#bar').innerHTML=`<div class="wrap navwrap">
 <a href="#inicio" class="brand" aria-label="Archivo Fazbear, inicio"><img src="assets/mark.svg" alt="">FNAF</a>
 <nav id="nav" aria-label="Secciones">${nav.map(([id,title,n])=>`<a href="#${id}" ${page===id?'aria-current="page"':''}>${icon(n,19)}${title}</a>`).join('')}</nav>
 <div class="tools"><button class="tool" data-act="search" title="Buscar en el archivo (/)" aria-label="Buscar en el archivo">${icon('search',22)}</button><i></i>
 <button id="audio" class="tool ${activeSound?'on':''}" data-act="audio" title="${activeSound?'Silenciar':'Activar'} sonido ambiente" aria-label="Sonido ambiente" aria-pressed="${activeSound}">${icon(activeSound?'sound':'mute',22)}</button>
 <button class="tool menu" aria-controls="nav" aria-label="Menú" aria-expanded="false" data-act="menu">${icon('menu',22)}</button></div></div>`;
}
function hero(){return `<section class="hero">
 <div class="art"></div><div class="scan"></div>
 <div class="wrap heroIn">
 <div class="caption"><div class="eyebrow">${stripes} Five Nights at Freddy’s</div>
 <h1 class="worn">Archivo <span>Fazbear</span></h1>
 <p>Reconstruye la historia de <b>Security Breach</b> y <b>RUIN</b>. Conecta las pistas y descubre qué se esconde bajo el Pizzaplex.</p>
 <div class="cta"><a href="#casos" class="btn primary">${icon('folder')}Resolver casos</a><a href="#mapa" class="btn">${icon('map')}Mapa de pistas</a></div></div>
 <div class="record" aria-hidden="true"><i></i> REC</div>
 <a class="cam" href="#camaras" aria-label="Abrir cámaras del Pizzaplex">CAM 01 <em></em> <span id="counter">00:00:00</span> ${icon('signal',16)}</a>
 </div>
 </section>`}
function timeCode(){
 const counter=$('#counter');if(!counter)return;
 const seconds=Math.floor(performance.now()/1000);
 counter.textContent=[Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
}
setInterval(timeCode,1000);
function card(e){
 return `<button type="button" class="event" data-id="${e.id}">
 <span class="scene">${picture(e.img)}${badge(e.type)}</span>
 <span class="copy"><span class="meta">${e.tag.split(' · ').at(-1)}</span><span class="cardTitle">${e.title}</span><span class="intro">${e.short}</span></span>
 </button>`
}
function filters(items,what,sel){
 return `<div class="filters" aria-label="Filtrar ${what==='filter'?'acontecimientos':'novedades'}" role="group">${items.map((n,i)=>`<button class="filter type${i}" data-${what}="${i}" aria-pressed="${i===sel}">${i&&what==='filter'?icon(typeIcon[i],17):''}${n}</button>`).join('')}</div>`;
}
function timeline(){
 const found=events.filter(e=>!type||e.type===type);
 $('#timeline').innerHTML=`<div class="headrow"><h2>${stripes}Línea temporal</h2>${filters(filterNames,'filter',type)}</div>
 <div class="rail">
 <button class="step" data-step="-1" aria-label="Etapa anterior" ${era===0&&!all?'disabled':''}>${icon('left',22)}</button>
 <div class="stops" role="group" aria-label="Etapas de la historia">${eras.map((n,i)=>`<button data-era="${i}" class="stop" aria-pressed="${!all&&era===i}"><i></i><span>${n}</span></button>`).join('')}</div>
 <button class="step" data-step="1" aria-label="Etapa siguiente" ${era===4&&!all?'disabled':''}>${icon('right',22)}</button></div>
 <div id="results" aria-live="polite">${(all?eras.map((_,i)=>i):[era]).map(i=>{
  let list=found.filter(e=>e.era===i);
  return `${all?`<h3 class="eraTitle">${eras[i]}</h3>`:''}<div class="cards">${list.map(card).join('')}</div>`
 }).join('')}</div>
 <div class="under"><button data-act="all" class="btn small">${icon(all?'time':'grid',17)}${all?'Volver a '+eras[era]:'Ver todas las etapas ('+found.length+')'}</button>
 ${!all&&era<4?`<button class="btn small" data-step="1">Siguiente etapa · ${eras[era+1]} ${icon('right',16)}</button>`:''}</div>`;
}
function title(h,sub){return `<div class="pageIntro"><div class="eyebrow">${stripes} Archivo Fazbear</div><h1 class="worn">${h}</h1><p>${sub}</p></div>`}
function people(){return `${title('Personajes','Abre una ficha para conocer su papel en la historia y seguir los acontecimientos que los conectan.')}
<div class="people">${profiles.map(p=>`<button class="profile" data-id="${p.id}">${picture(p.img)}<span class="bio"><span class="meta">${p.tag.split(' · ')[0]}</span><span class="cardTitle">${p.title}</span><span class="intro">${p.short}</span></span></button>`).join('')}</div>`}
function extLink(r){const [group,author,label,url]=sources[r];return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="ext">${icon(group===1?'play':'link',19)}<span><small>${author}</small>${label}</span></a>`}
function refList(list){return `<div class="refs">${list.map(extLink).join('')}</div>`}
const groups=['Fuentes oficiales','Escenas de los juegos','Entrevistas y análisis'];
function references(){
 return title('Fuentes y créditos','Las escenas documentan lo que ocurre en cada ruta. Los análisis proponen interpretaciones. Los anuncios se contrastan con lo publicado por los estudios.')+`<div class="method">${[1,2,3].map((i)=>`<section>${badge(i)}<p>${['Una escena o una fuente oficial lo muestra. Un final jugable solo confirma lo que sucede en esa ruta.','Una interpretación une varias pistas, pero todavía requiere supuestos.','La respuesta queda fuera de cámara, faltan datos o existen lecturas incompatibles.'][i-1]}</p></section>`).join('')}</div><p class="note">El orden es narrativo. Las fechas de publicación de los juegos y de los comunicados se distinguen de los años que aparecen dentro de la historia. El archivo sigue los videojuegos y evita mezclar sus sucesos con los de las películas o novelas.</p>
 <div class="reference">${groups.map((g,i)=>`<details ${i===0?'open':''}><summary>${g} <small>${Object.keys(sources).filter(k=>sources[k][0]===i).length}</small>${icon('right')}</summary>${i===1?'<p>Grabaciones de jugadores. Los enlaces con tiempos abren el fragmento correspondiente. Las opiniones del canal son suyas.</p>':''}${refList(Object.keys(sources).filter(k=>sources[k][0]===i))}</details>`).join('')}
 <details><summary>Créditos visuales ${icon('right')}</summary><p>Archivo independiente de fans. Five Nights at Freddy’s y sus personajes pertenecen a sus titulares. Las imágenes de fichas incluyen arte promocional, capturas, modelos y recreaciones de la comunidad. Son ilustrativas y no se usan como prueba. La imagen del Mimic incluye una modificación visual de los ojos.</p>
 <div class="creditGrid">${imageCredits.filter(a=>!['murray','rock'].includes(a[0])).map(([img,label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${picture(img)}${label}</a>`).join('')}</div>
 <p>Tipografías bajo licencia SIL Open Font License · <a href="assets/Anton-OFL.txt">Anton</a>, <a href="assets/Barlow-OFL.txt">Barlow</a>, <a href="assets/BarlowCondensed-OFL.txt">Barlow Condensed</a> e <a href="assets/IBMPlexMono-OFL.txt">IBM Plex Mono</a>.</p></details></div>`
}
function newsView(){
 const categories=['Todas','Anuncio oficial','Pista oficial','Especulación'];
 return title('Novedades','¿Qué sigue después de RUIN? Revisión del 14 de diciembre de 2026.')+
 filters(['Todas','Anuncios oficiales','Pistas oficiales','Especulaciones'],'feed',feed)+`<div class="feed">${news.filter(n=>!feed||n[0]===categories[feed]).map(([cat,date,h,txt,note,refs,img])=>`<article class="story"><div class="storyImg">${picture(img)}</div><div class="storyText"><div class="articleTop"><span class="badge type${categories.indexOf(cat)}">${cat}</span><span class="meta">${date}</span></div><h2>${h}</h2><p>${txt}</p><p class="limit">${note}</p><details><summary>Consultar fuentes ${icon('right',18)}</summary>${refList(refs.split(' '))}</details></div></article>`).join('')}</div>`;
}
function mapView(){
 const c=cases[chosen];
 const pts=[[24,18],[76,18],[24,82],[50,50],[76,82]];
 const lines=chosen===1?[[0,1],[1,2],[2,3],[3,4]]:[[0,3],[1,3],[2,3],[3,4]];
 if(chosen===1)[pts[2],pts[3]]=[pts[3],pts[2]];
 return title('Mapa de pistas','Elige un caso y selecciona las pistas conectadas para consultar las escenas y sus fuentes.')+
 `<div class="caseTabs" role="group" aria-label="Investigaciones">${cases.map((m,i)=>`<button aria-pressed="${chosen===i}" data-case="${i}">${icon('folder',18)}${m.title}</button>`).join('')}</div>
 <section class="caseHead"><h2>${c.question}</h2><p>${c.answer}</p></section>
 <div class="investigation">
 <div class="board" aria-label="Conexiones del caso">
 <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines.map(([a,b])=>`<line x1="${pts[a][0]}" x2="${pts[b][0]}" y1="${pts[a][1]}" y2="${pts[b][1]}" class="${a===point||b===point?'lit':''} ${dict[c.nodes[a]].type!==1||dict[c.nodes[b]].type!==1?'dashed':''}"/>`).join('')}</svg>
 ${pts.map(([x,y],i)=>{const e=dict[c.nodes[i]];return `<button class="pin type${e.type} x${x} y${y}" aria-pressed="${point===i}" data-point="${i}"><span>${picture(e.img)}</span><b>${icon(typeIcon[e.type],16)}${c.labels[i]}</b></button>`}).join('')}
 </div><div class="caseSide" id="caseSide" aria-live="polite">${mapDetail()}</div></div>
 <div class="legend"><a class="btn small" href="#caso-${chosen+1}">${icon('folder',17)} Investigar este caso</a><span><i></i>Hechos relacionados</span><span><i></i>Conexión por aclarar</span></div>`;
}
function mapDetail(){
 const e=dict[cases[chosen].nodes[point]];
 return `${badge(e.type)}<h3>${e.title}</h3><p>${e.detail}</p><p class="limit">${e.evidence}</p><button class="btn primary" data-id="${e.id}">${icon('file',18)}Ver ficha y fuentes</button>`
}
function related(id){
 const e=dict[id];return `<button class="relation" data-id="${e.id}">${picture(e.img)}<span>${e.title}<small>${e.profile?e.tag:typeNames[e.type]+' · '+eras[e.era]}</small></span>${icon('right',18)}</button>`;
}
function dbar(){return `<div class="dbar">${stack.length>1?`<button class="back" data-act="back">${icon('left',17)}Volver</button>`:'<span></span>'}<button class="tool" data-act="close" aria-label="Cerrar">${icon('close',21)}</button></div>`}
function detail(e){
 const m=cases.findIndex(c=>c.nodes.includes(e.id));
 return `${dbar()}<div class="dimg">${picture(e.img,'eager')}</div>
 <div class="dcont"><div class="dmeta">${e.profile?'':badge(e.type)}<span class="meta">${e.tag}</span></div>
 <h2 id="dtitle">${e.title}</h2><div class="labRow">${sala.saveBtn(e.id)}<a class="sourceBtn" href="#perfil">Mi archivo ${icon('right',15)}</a></div><p class="lead">${e.short}</p><p>${e.detail}</p>
 ${e.evidence?`<p class="limit">${e.evidence}</p>`:''}
 ${e.people?.length?`<h3>Personajes y entidades</h3><div class="chips">${e.people.map(k=>`<button data-id="p-${k}">${picture(dict['p-'+k].img)}${dict['p-'+k].title}</button>`).join('')}</div>`:''}
 <h3>${e.profile?'Acontecimientos vinculados':'Pistas conectadas'}</h3><div class="relations">${e.links.map(related).join('')}</div>
 ${m>=0?`<button class="btn toMap small" data-gocase="${m}" data-which="${e.id}">${icon('map',17)}Abrir en el mapa</button>`:''}
 <h3>Fuentes de la ficha</h3>${refList(e.refs)}
 </div>`
}
function normalize(str){return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f¿?.,'’"\-]/g,'').trim()}
function searchResults(q){
 const terms=normalize(q).split(/\s+/);
 const ranked=[...profiles,...events].map(e=>{
  const s=[e.title,e.short,e.tag,e.detail,e.evidence||'',e.people?.join(' ')||''].map(normalize);
  let score=0;
  for(const t of terms){const hit=s.findIndex(a=>a.includes(t));if(hit<0)return [e,-1];score+=6-hit}
  return [e,score];
 }).filter(([,s])=>s>0).sort((a,b)=>b[1]-a[1]);
 return `<h3>${q?'Resultados ('+ranked.length+')':'Casos destacados'}</h3><div class="relations">${q?ranked.map(([e])=>related(e.id)).join('')||'<p>No hay coincidencias. Prueba con Gregory, Afton o el ascensor.</p>':['voz','traje','destino','princesa'].map(related).join('')}</div>`
}
function show(id,back=false){
 if(dict[id]&&!dict[id].profile) comunidad.leer(id);
 if(!back)stack.push({id,q:''});
 const item=stack.at(-1);
 modal.className=id==='search'?'searchbox':'';
 modal.innerHTML=id==='search'?dbar()+`<div class="dcont"><h2 id="dtitle">Buscar en el archivo</h2><label class="searchField">${icon('search')}<input type="search" placeholder="Personajes, pistas o sucesos…" autocomplete="off" aria-label="Texto de búsqueda" maxlength="100"></label><div id="matches" aria-live="polite">${searchResults(item.q)}</div></div>`:detail(dict[id]);
 if(!modal.open){modal.showModal();document.body.classList.add('open')}
 modal.scrollTop=0;
 if(id==='search'){
   const input=modal.querySelector('input');input.value=item.q;input.focus();
   input.oninput=()=>{item.q=input.value.trim();$('#matches').innerHTML=searchResults(item.q)}
 }else modal.querySelector('[data-act="close"]').focus({preventScroll:true});
}
modal.addEventListener('close',()=>{stack=[];document.body.classList.remove('open')});
modal.addEventListener('click',e=>{if(e.target===modal){let a=modal.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)modal.close()}});
function jumpToTime(){if($('#timeline'))$('#timeline').scrollIntoView({block:'start'})}
function route(){
 if(window.self!==window.top)return;
 if(modal.open)modal.close();
 const target=location.hash.slice(1);
 page=target==='privacidad'?'privacidad':sala.valid(target)?'casos':nav.find(o=>o[0]===target)?.[0]||'cronologia';
 document.title=page==='privacidad'?'Privacidad · Archivo Fazbear':(page==='cronologia'?'Archivo Fazbear · FNAF':nav.find(o=>o[0]===page)[1]+' · Archivo Fazbear');
 header();
 if(privacidad.temporary)$('#bar').insertAdjacentHTML('beforeend','<a class="tempNote" href="#privacidad">Modo temporal · Los cambios se pierden al recargar</a>');
 if(page==='privacidad'){
   main.innerHTML='<div class="wrap subpage">'+privacidad.view()+'</div>';privacidad.notice()
 }else if(page==='casos'){
   const section=sala.tabs.find(t=>t[0]===target)?.[1]||archivos[Number(target.at(-1))-1].name;
   document.title=section+' · Archivo Fazbear';
   main.innerHTML='<div class="wrap subpage labPage">'+sala.routeTo(target)+'</div>';timeCode()
 }else if(page==='cronologia'){
   main.innerHTML=hero()+'<section id="timeline" class="wrap"></section>';timeline();timeCode()
 }else{
   main.innerHTML='<div class="wrap subpage">'+({comunidad:comunidad.vista,personajes:people,mapa:mapView,novedades:newsView,fuentes:references})[page]()+'</div>'
 }
 if(page==='comunidad')comunidad.iniciar();
 if(target==='cronologia')jumpToTime();else window.scrollTo(0,0)
}
function go(hash){
 if(location.hash==='#'+hash)route();else location.hash=hash;
}
async function toggleAudio(){
 try{
  if(!audio){
   const Ctx=window.AudioContext||window.webkitAudioContext;
   audio=new Ctx();volume=audio.createGain();volume.gain.value=0;volume.connect(audio.destination);
   for(const [f,v] of [[49,.28],[49.4,.18],[98,.05],[147,.018],[196.5,.015]]){
    const osc=audio.createOscillator(),g=audio.createGain();
    osc.frequency.value=f;g.gain.value=v;osc.connect(g);g.connect(volume);osc.start();
   }
   const buf=audio.createBuffer(1,audio.sampleRate*4,audio.sampleRate);
   const data=buf.getChannelData(0);
   for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.14;
   const hum=audio.createBufferSource(),low=audio.createBiquadFilter();
   low.type='lowpass';low.frequency.value=1100;hum.buffer=buf;hum.loop=true;hum.connect(low);low.connect(volume);hum.start()
  }
  await audio.resume();activeSound=!activeSound;
  volume.gain.setTargetAtTime(activeSound ? .4 : 0,audio.currentTime,.08);
  const button=$('#audio');button.innerHTML=icon(activeSound?'sound':'mute',22);button.title=(activeSound?'Silenciar':'Activar')+' sonido ambiente';button.classList.toggle('on',activeSound);button.setAttribute('aria-pressed',String(activeSound));toast(activeSound?'Sonido ambiente activado':'Sonido silenciado');
 }catch{toast('El navegador no permite reproducir el audio.')}
}
function menu(open){$('#nav').classList.toggle('opened',open);$('.menu').innerHTML=icon(open?'close':'menu',22);$('.menu').setAttribute('aria-expanded',String(open))}
function updateTime(btn){
 const top=btn.getBoundingClientRect().top;
 const wasKeyboard=btn.matches(':focus-visible');
 timeline();
 if(wasKeyboard){const key=btn.hasAttribute('data-filter')?'.filter[aria-pressed="true"]':btn.hasAttribute('data-act')?'[data-act="all"]':'.stop[aria-pressed="true"]';$(key)?.focus({preventScroll:true})}
 if(btn.dataset.step&&btn.closest('.under')||btn.dataset.act==='all'||top<0)jumpToTime();
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button,a');
 if(!e.target.closest('#bar')&&$('#nav').classList.contains('opened'))menu(false);
 if(!btn)return;
 if(btn.matches('a[href^="#"]')){
   e.preventDefault();
   if(btn.hash==='#inicio'){type=0;era=2;all=false}
   go(btn.hash.slice(1));return
 }
 const d=btn.dataset;
 if(d.id){show(d.id);return}
 if(d.filter!==undefined){type=Number(d.filter);updateTime(btn)}
 if(d.era!==undefined){era=Number(d.era);all=false;updateTime(btn)}
 if(d.step){era=all?(+d.step>0?0:4):Math.max(0,Math.min(4,era+Number(d.step)));all=false;updateTime(btn)}
 if(d.feed!==undefined){feed=+d.feed;$('.subpage').innerHTML=newsView();$('.filter[aria-pressed=true]').focus({preventScroll:true})}
 if(d.case!==undefined){chosen=+d.case;point=3;$('.subpage').innerHTML=mapView();$('.caseTabs [aria-pressed=true]').focus({preventScroll:true})}
 if(d.point!==undefined){
  point=+d.point;
  $('.subpage').innerHTML=mapView();
  if(matchMedia('(max-width:840px)').matches)$('#caseSide').scrollIntoView({block:'nearest'});
  else $('[data-point="'+point+'"]').focus({preventScroll:true});
 }
 if(d.gocase!==undefined){
  chosen=+d.gocase;point=cases[chosen].nodes.indexOf(d.which);go('mapa')
 }
 switch(d.act){
  case 'search':menu(false);show('search');break;
  case 'back':stack.pop();show(stack.at(-1).id,true);break;
  case 'close':modal.close();break;
  case 'audio':toggleAudio();break;
  case 'menu':menu(!$('#nav').classList.contains('opened'));break;
  case 'all':all=!all;updateTime(btn);break;
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!modal.open)menu(false);
 if(e.key==='/'&&!e.target.matches('input,textarea,[contenteditable]')&&!modal.open&&!e.ctrlKey&&!e.metaKey){e.preventDefault();show('search')}
 if(!modal.open&&e.target.matches('.stop')&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();era=Math.max(0,Math.min(4,Number(e.target.dataset.era)+(e.key==='ArrowLeft'?-1:1)));all=false;timeline();$('[data-era="'+era+'"]').focus()
 }
});
window.addEventListener('hashchange',route);
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(window.top===window.self)route();
else document.body.replaceChildren(document.createTextNode('Abre Archivo Fazbear en una pestaña propia.'));

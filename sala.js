'use strict';
const sala=(()=>{
 const tabs=[['casos','Expedientes','folder'],['camaras','Cámaras','camera'],['test','Test de FNAF','question'],['perfil','Mi archivo','book']];
 const portraits=['freddy','roxy','vanny','springtrap','mimic','mxes'];
 const escape=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const storage='af4:archivo';
 let saved={};
 try{saved=JSON.parse(privacidad.get(storage))||{}}catch{}
 const within=(v,max)=>Number.isInteger(v)&&v>=0&&v<max;
 const list=(xs,valid)=>Array.isArray(xs)?[...new Set(xs.filter(valid))]:[];
 const ids=new Set([...events,...profiles].map(e=>e.id));
 const state={
  name:typeof saved.name==='string'&&saved.name.trim()?saved.name.slice(0,22):'Agente 87',
  avatar:within(saved.avatar,portraits.length)?saved.avatar:0,
  marks:list(saved.marks,id=>ids.has(id)),logs:{},
  visited:list(saved.visited,i=>within(i,salas.length)),secret:saved.secret===true,
  best:within(saved.best,7)?saved.best:0,quiz:null
 };
 archivos.forEach((_,i)=>{
  const prev=saved.logs?.[i];
  if(!prev)return;
  const seen=list(prev.seen,j=>within(j,4));
  state.logs[i]={seen,solved:prev.solved===true&&seen.length===4,notes:typeof prev.notes==='string'?prev.notes.slice(0,1500):''}
 });
 const q0=saved.quiz;
 if(q0&&within(q0.pos,7)&&within(q0.score,7)&&Array.isArray(q0.items)&&q0.items.length===6&&q0.items.every((it,i)=>
  it&&within(it.i,banco.length)&&Array.isArray(it.order)&&it.order.length===3&&list(it.order,n=>within(n,3)).length===3&&
  ((i>=q0.pos&&it.pick===undefined)||within(it.pick,3))))state.quiz=q0;
 saved=null;
 function save(){
  if(!privacidad.put(storage,JSON.stringify(state))){toast('No hay almacenamiento disponible. El avance durará esta sesión.')}
 }
 const num=(n,len=2)=>String(n+1).padStart(len,'0');
 const log=i=>state.logs[i]??={seen:[],notes:'',solved:false};
 const done=()=>archivos.filter((a,i)=>log(i).solved).length;
 const rank=()=>['Aspirante','Investigador','Detective','Inspector','Jefe de casos'][done()];
 const awards=()=>[...archivos.map((a,i)=>[log(i).solved,a.medal]),[state.secret,'Turno fantasma'],[state.best===6,'Memoria perfecta']];
 const link=(href,t,ico='',cls='')=>`<a class="btn small ${cls}" href="#${href}">${ico?icon(ico,18):''}${t}</a>`;
 const action=(k,t,cls='',extra='')=>`<button type="button" class="btn small ${cls}" data-sala="${k}" ${extra}>${t}</button>`;
 const fileBtn=id=>`<button class="sourceBtn" data-id="${id}">${icon('file',17)} Ficha y fuentes ${icon('right',15)}</button>`;
 const saveBtn=id=>`<button class="saveClue btn small" data-sala="mark" data-ref="${id}" aria-pressed="${state.marks.includes(id)}">${icon('bookmark',16)}${state.marks.includes(id)?'Guardada':'Guardar ficha'}</button>`;
 const count=(a,b)=>`<span class="caseMeter" aria-hidden="true">${Array.from({length:b},(_,i)=>`<i class="${i<a?'filled':''}"></i>`).join('')}</span>`;
 const code=i=>'Exp. '+num(i,3);
 let view='casos',idx=0,focus=0,stage='desk',wrong=-1,camera=0,decoded=false;
 const valid=hash=>tabs.some(t=>hash===t[0])||/^caso-[1-4]$/.test(hash);
 function routeTo(hash){
  view=hash.startsWith('caso-')?'caso':hash;
  if(view==='caso'){
   idx=Number(hash.at(-1))-1;wrong=-1;
   focus=[0,1,2,3].find(n=>!log(idx).seen.includes(n))??0;
   stage=log(idx).solved?'solved':log(idx).seen.length===4?'compare':'desk';
  }
  if(view==='camaras'){camera=state.visited.length===7?0:salas.findIndex((s,i)=>!state.visited.includes(i));decoded=false}
  return render()
 }
 function render(){
  const active=view==='caso'?'casos':view;
  return `<div id="sala"><div class="labNav" role="navigation" aria-label="Sala de investigación">${tabs.map(([key,t,ico])=>`<a href="#${key}" ${active===key?'aria-current="page"':''}>${icon(ico,18)}${t}</a>`).join('')}</div><div id="work">${content()}</div></div>`
 }
 const content=()=>({casos:hub,caso:desk,camaras:cctv,perfil:profile,test:quiz})[view]();
 function update(selector,scroll=false){
  if(!$('#work'))return;
  $('#work').innerHTML=content();
  const el=selector?$(selector):null;
  if(el){el.focus({preventScroll:true});if(scroll||el.getBoundingClientRect().bottom>innerHeight||el.getBoundingClientRect().top<75)el.scrollIntoView({block:scroll?'start':'nearest'})}
  else if(scroll)$('#work').scrollIntoView({block:'start'})
 }
 function heading(h,tag){return `<div class="labHead"><h1 class="worn">${h}</h1><span class="labTag">${tag}</span></div>`}
 function hub(){
  return heading('Sala de casos',done()+' / 4 resueltos')+`<p class="labIntro">Examina cuatro pistas, compara dos hipótesis y presenta tu conclusión. Cada expediente contiene spoilers.</p>
  <div class="folders">${archivos.map((a,i)=>{
   const l=log(i),n=l.seen.length;
   return `<a class="folderCard" href="#caso-${i+1}">${picture(a.img,'eager')}<span class="folderCode">${stripes} ${code(i)}</span>
   <span class="folderDate">${a.era}</span><strong>${a.name}</strong><span class="synopsis">${a.mission}</span>
   <span class="folderFoot"><span>${l.solved?icon('confirmed',17)+' Resuelto':n?'Continuar':'Abrir caso'} ${icon('right',16)}</span>${count(n,4)} ${n}/4</span></a>`
  }).join('')}</div>${miniProfile()}`
 }
 function miniProfile(){
  return `<a class="miniID" href="#perfil">${picture(portraits[state.avatar])}<span><b>${escape(state.name)}</b><small>${rank()} · ${awards().filter(a=>a[0]).length} insignias</small></span><span>Mi archivo ${icon('right',16)}</span></a>`
 }
 function notes(l){return `<details class="labNotes" ${l.notes?'open':''}><summary>${icon('book',17)} Libreta privada ${icon('right',16)}</summary><label>¿Qué detalle te hizo cambiar de opinión?<textarea rows="3" maxlength="1500" placeholder="Anota lo que descubriste…" id="privateNote">${escape(l.notes)}</textarea></label><small>${privacidad.temporary?'Solo hasta que recargues.':'Se guarda en este navegador.'} No se incluye al compartir.</small></details>`}
 function desk(){
  const a=archivos[idx],l=log(idx),n=l.seen.length;
  return `<div class="deskBar"><a class="sourceBtn" href="#casos">${icon('left',16)} Expedientes</a><span class="meta">${code(idx)} &nbsp; / &nbsp; ${a.era}</span></div>
   ${heading(a.name,l.solved?'✓ Resuelto':n+' / 4 pistas')}
   ${stage==='desk'?`<p class="labIntro">${a.mission}</p><div class="workPair"><div class="strings">
   <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M25 12L75 60L25 60L75 12Z M25 12L25 60 M75 60L75 12"/></svg>
   ${a.clues.map(([id,name],i)=>`<button data-sala="select" data-index="${i}" class="photoPin" aria-pressed="${focus===i}"><i></i>${picture(dict[id].img,'eager')}<span>${num(i)} / ${name}</span>${l.seen.includes(i)?'<b aria-label="Registrada">✓</b>':''}</button>`).join('')}
   </div>${evidence(a,l)}</div>`:stage==='compare'?compare(a):resolution(a)}
   ${notes(l)}`
 }
 function evidence(a,l){
  const [id,name,note]=a.clues[focus],has=l.seen.includes(focus);
  return `<section class="reader" id="currentClue" tabindex="-1" aria-live="polite"><div class="labLabel">${icon('file',17)} Pista ${num(focus)} ${has?'· Registrada':''}</div><h2>${name}</h2><p>${note}</p><div class="labRow">${fileBtn(id)}${saveBtn(id)}</div>
   <div class="readerFoot">${count(l.seen.length,4)}<div class="labRow">${l.seen.length===4?action('compare','Comparar hipótesis '+icon('right',17),'primary'):action('record',(has?'Siguiente pista':'Registrar pista')+' '+icon('right',17),'primary')}${l.solved?action('resolved','Ver resolución'):''}</div></div></section>`
 }
 function compare(a){
  return `<div class="labRow">${action('desk',icon('left',15)+' Revisar pistas')}</div><div class="compareGrid">${a.compare.map(([h,yes,but],i)=>`<article class="reader"><div class="labLabel">Hipótesis ${'AB'[i]}</div><h2>${h}</h2><p><b>A favor</b>${yes}</p><p><b>Límite</b>${but}</p></article>`).join('')}</div>
  <section id="verdict" class="reader"><div class="labLabel">Tu conclusión</div><h2>${a.ask}</h2>${options(a.options,'answer',wrong)}${wrong>=0?`<p class="testHint" role="status" tabindex="-1">Esa conclusión va más allá de las pruebas. ${a.hint} Inténtalo de nuevo.</p>`:''}</section>`
 }
 function options(list,k,sel=-1,right=-1){
  return `<div class="answers">${list.map((o,i)=>`<button data-sala="${k}" data-index="${i}" class="${right===i?'good':sel===i?'bad':''}" ${right>=0?'disabled':''}><span>${'ABC'[i]}</span>${escape(o)}${right===i||sel===i?icon(right===i?'confirmed':'close',18):''}</button>`).join('')}</div>`
 }
 function resolution(a){
  return `<section class="resolution"><div class="seal">${icon('confirmed',46)}<b>Exp. ${num(idx,3)}</b>Resuelto</div><div>${badge(dict[a.key].type)}<h2>${cases[idx].question}</h2><p>${cases[idx].answer}</p>${fileBtn(a.key)}
  <div class="labLabel">Insignia obtenida · ${a.medal}</div><div class="labRow">${action('desk','Revisar pistas')}${action('map','Mapa de pistas')}${link(idx<3?'caso-'+(idx+2):'test',idx<3?'Siguiente caso':'Ir al test','right','primary')}</div></div></section>${shareBox('case','Expediente '+num(idx,3)+' · '+a.name,a.medal)}`
 }
 function profile(){
  return heading('Mi archivo',rank())+`<div class="workPair profilePair"><div><section class="reader"><div class="labLabel">Credencial local</div>
   <div class="idName">${picture(portraits[state.avatar])}<div><h2>${escape(state.name)}</h2><span>${done()} casos · ${state.visited.length}/7 cámaras · Récord ${state.best}/6</span></div></div>
   <form id="idForm"><label>Alias de investigador<input name="agent" value="${escape(state.name)}" maxlength="22" required pattern=".*\\S.*"></label>
   <div class="avatars">${portraits.map((img,i)=>`<label><input type="radio" name="portrait" value="${i}" ${state.avatar===i?'checked':''} aria-label="${img}">${picture(img)}</label>`).join('')}</div>
   <button class="btn primary small">Guardar perfil</button></form><p>Solo en este navegador. Usa un apodo. Este perfil es independiente de tu cuenta de Comunidad.</p><a href="#privacidad" class="privacyLink">${icon('lock',16)} Privacidad y datos locales</a></section>
   <section class="reader"><div class="labLabel">Insignias · ${awards().filter(a=>a[0]).length}/6</div>
    <div class="medals">${awards().map(([yes,t],i)=>`<a href="#${i<4?'caso-'+(i+1):i===4?'camaras':'test'}" class="${yes?'earned':''}">${icon(yes?'confirmed':'lock',20)}<span>${t}<small>${yes?'Conseguida':i<4?'Resuelve el '+code(i):i===4?'Descifra el mensaje':'Acierta 6 de 6'}</small></span></a>`).join('')}</div></section></div>
   <div><section class="reader"><div class="labLabel">${icon('bookmark',16)} Fichas guardadas · ${state.marks.length}</div><div class="relations">${state.marks.map(id=>`<div class="savedLine">${related(id)}<button class="tool" data-sala="mark" data-ref="${id}" aria-label="Quitar ${dict[id].title}">${icon('close',17)}</button></div>`).join('')||'<p>Pulsa «Guardar ficha» en un personaje o una pista para consultarla aquí.</p>'}</div><div class="labRow">${action('search',icon('search',17)+' Buscar ficha')}${link('comunidad','Comunidad','users')}</div></section>
   <section class="reader"><div class="labLabel">Notas de campo</div>${archivos.map((a,i)=>log(i).notes?`<a class="notePreview" href="#caso-${i+1}"><b>${a.name}</b><p>${escape(log(i).notes)}</p></a>`:'').join('')||'<p>Abre la libreta privada de cualquier expediente para dejar una nota.</p>'}</section></div></div>`
 }
 function cctv(){
  const [name,img,id,game,note]=salas[camera];
  const seen=state.visited.includes(camera),n=state.visited.length;
  return heading('Cámaras',n+' / 7 registros')+`<p class="labIntro">Elige una zona del Pizzaplex y registra su señal. Las siete contienen un mensaje oculto creado para el archivo.</p>
   <div class="cameraGrid"><div class="monitor"><div class="frame">${picture(img,'eager')}<div class="recTop"><span>● REC</span> CAM ${num(camera)} ${icon('signal',17)}</div><span class="recTime" id="counter">00:00:00</span><span class="recGame">${game}</span></div>
   <div class="camStrip"><button class="tool" data-sala="prevCam" aria-label="Cámara anterior">${icon('left')}</button><h2>${name}</h2><button class="tool" data-sala="nextCam" aria-label="Cámara siguiente">${icon('right')}</button></div></div>
   <section class="reader camSide"><div class="labLabel">Plano de zonas · Sin escala</div>
   <div class="floor">${salas.map(([room],i)=>`<button data-sala="cam" data-index="${i}" aria-pressed="${i===camera}"><small>CAM ${num(i)} ${state.visited.includes(i)?'✓':''}</small>${room}</button>`).join('')}</div>
   <p aria-live="polite">${note}</p><div class="labRow">${seen?n===7?action('decode','Leer mensaje','primary'):action('nextNew','Siguiente señal','primary'):action('registerCam',icon('signal',17)+' Registrar señal','primary')}${fileBtn(id)}</div></section></div>
   <section id="decoder" class="reader" tabindex="-1"><div class="labLabel">${icon(state.secret?'confirmed':'lock',17)} Canal oculto · ${n}/7</div>
   <div class="bits">${salas.map((s,i)=>`<span>${state.visited.includes(i)?s[5].charCodeAt().toString(2).padStart(8,'0'):'········'}${decoded||state.secret?'<b>'+s[5]+'</b>':''}</span>`).join('')}</div>
   ${n<7?'<p>Registra cada cámara para recuperar los siete bytes.</p>':state.secret?`<h2>Turno fantasma</h2><p>Insignia desbloqueada · Documento de ficción del archivo</p><blockquote>03:17. Revisé las siete cámaras. En todas aparecía mi silla vacía. En la última, alguien había escrito mi nombre en el polvo de la pantalla. Lo raro es que lo escribió de mi lado.</blockquote>${link('perfil','Ver insignia','confirmed')}`:`<form id="decodeForm"><label>Escribe la palabra oculta<input name="word" maxlength="12" autocomplete="off" required></label><div class="labRow"><button class="btn primary small">Desbloquear</button>${action('translate','Traducir binario a texto')}</div><p id="decodeMsg" role="status"></p></form>`}</section>`
 }
 function shuffled(values){
  const list=values.slice();
  for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
  return list
 }
 function startTest(){
  state.quiz={items:shuffled(banco.map((_,i)=>i)).slice(0,6).map(i=>({i,order:shuffled([0,1,2])})),pos:0,score:0};save();update(null,true)
 }
 function quiz(){
  const q=state.quiz;
  const h=heading('Test de FNAF','Récord · '+state.best+'/6');
  if(!q)return h+`<section class="testCover">${picture('together','eager')}<div><div class="labLabel">Prueba de archivo</div><h2>¿Cuánto recuerdas?</h2><p>Seis preguntas al azar sobre FNAF, Security Breach y RUIN. Cada respuesta incluye su escena. Acierta todas para ganar «Memoria perfecta».</p>${action('start','Empezar test '+icon('right',17),'primary')}</div></section>`;
  if(q.pos===6)return h+`<section class="resolution"><div class="seal"><b>${q.score}/6</b>Aciertos</div><div><div class="labLabel">Informe final</div><h2>${q.score===6?'Memoria perfecta':q.score>=4?'Buen ojo':'Quedan pistas por seguir'}</h2><p>${q.score===6?'Has conseguido la insignia del test.':'Repasa las fichas de las preguntas que se te escaparon.'}</p><div class="labRow">${action('start','Nuevo test','primary')}${link('perfil','Mis insignias','confirmed')}</div></div></section>
   ${shareBox('test','Test de FNAF',q.score+' de 6 aciertos')}<div class="reader"><div class="labLabel">Repasar respuestas</div>${q.items.map(({i,order,pick})=>`<button class="review" data-id="${banco[i][0]}">${icon(order[pick]===0?'confirmed':'close',19)}<span>${banco[i][1]}<b>${banco[i][2]}</b></span>${icon('right',16)}</button>`).join('')}</div>`;
  const {i,order,pick}=q.items[q.pos],item=banco[i],id=item[0],answered=pick!==undefined;
  return h+`<div class="questionGrid"><div class="testImage">${picture(dict[id].img,'eager')}</div><section class="reader"><div class="labLabel">Pregunta ${q.pos+1} / 6 &nbsp; · &nbsp; ${q.score} aciertos</div>${count(q.pos+Number(answered),6)}<h2>${item[1]}</h2>
   ${options(order.map(x=>item[2+x]),'pick',pick,answered?order.indexOf(0):-1)}
   ${answered?`<div id="feedback" tabindex="-1" role="status"><p><strong>${order[pick]===0?'¡Correcto!':'Respuesta incorrecta.'}</strong> ${item[5]}</p><div class="labRow">${action('advance',q.pos===5?'Ver resultado':'Siguiente pregunta','primary')}${fileBtn(id)}</div></div>`:''}</section></div>`
 }
 function shareBox(kind,head,sub){
  return `<section class="shareBox" data-title="${escape(head)}" data-sub="${escape(sub)}" data-kind="${kind}"><div><div class="labLabel">Tarjeta para compartir</div><p>${escape(head)} · ${escape(sub)}</p></div><div class="labRow">${action('png','Descargar PNG')}${action('share',icon('link',16)+' Compartir')}</div></section>`
 }
 async function share(button){
  const box=button.closest('.shareBox'),{title:head,sub,kind}=box.dataset;
  const url=location.origin+location.pathname+location.hash,text='Archivo Fazbear · '+head+' · '+sub+'. ¿Te atreves a intentarlo?';
  if(button.dataset.sala==='share'){
   if(navigator.share)try{await navigator.share({title:'Archivo Fazbear',text,url});return}catch(e){if(e.name==='AbortError')return}
   try{await navigator.clipboard.writeText(text+' '+url);toast('Reto y enlace copiados')}catch{prompt('Copia el reto y su enlace',text+' '+url)}
   return
  }
  try{
   await document.fonts.ready;
   const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;
   const ctx=canvas.getContext('2d'),gold='#ffc23e',white='#f5f3ed';
   ctx.fillStyle='#0b0d10';ctx.fillRect(0,0,1080,1350);
   const img=new Image();img.src='assets/'+(kind==='case'?archivos[idx].img:'together')+'.webp';await img.decode();
   const scale=Math.max(1080/img.width,720/img.height);
   ctx.drawImage(img,(1080-img.width*scale)/2,0,img.width*scale,img.height*scale);
   const fade=ctx.createLinearGradient(0,0,0,720);fade.addColorStop(0,'#0b0d10dc');fade.addColorStop(.44,'#0b0d1022');fade.addColorStop(1,'#0b0d10');ctx.fillStyle=fade;ctx.fillRect(0,0,1080,720);
   ctx.fillStyle='#0002';for(let y=0;y<720;y+=7)ctx.fillRect(0,y,1080,3);
   function line(s,y,font,color=white){ctx.fillStyle=color;ctx.font=font;ctx.fillText(s,78,y,925)}
   line('///   ARCHIVO FAZBEAR     /     FNAF',116,'34px Plex',gold);
   line(kind==='case'?'EXPEDIENTE RESUELTO':'PRUEBA DE ARCHIVO',650,'35px Plex',gold);
   line(head.split(' · ').at(-1).toUpperCase(),795,'110px Anton');
   line(sub.toUpperCase(),927,'bold 80px Condensed',gold);
   ctx.fillRect(78,1022,920,4);
   line('¿Puedes resolverlo tú?',1130,'bold 64px Barlow');
   line('dxlan777.github.io/Archivo-Fazbear/',1230,'34px Plex');
   const a=document.createElement('a');a.download='Archivo-Fazbear-'+kind+'.png';a.href=canvas.toDataURL('image/png');a.click()
  }catch{toast('No se pudo generar la tarjeta. Prueba a compartir el enlace.')}
 }
 document.addEventListener('input',e=>{if(e.target.id==='privateNote'){log(idx).notes=e.target.value;save()}});
 document.addEventListener('submit',e=>{
  if(!e.target.closest('#sala'))return;e.preventDefault();
  const data=new FormData(e.target);
  if(e.target.id==='idForm'){
   const name=data.get('agent').trim();if(!name)return;
   state.name=name;state.avatar=+data.get('portrait');save();update();toast('Perfil local actualizado')
  }else if(e.target.id==='decodeForm'){
   if(data.get('word').trim().toUpperCase()!==salas.map(s=>s[5]).join('')){$('#decodeMsg').textContent='La palabra no coincide. Traduce los bytes y léelos en orden.';return}
   state.secret=true;save();update('#decoder');toast('Insignia obtenida · Turno fantasma')
  }
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-sala]');if(!b)return;
  const k=b.dataset.sala,i=+b.dataset.index,l=log(idx),a=archivos[idx],q=state.quiz;
  switch(k){
   case 'theory':theoryCard(b.form);return;
   case 'mark':{
    const id=b.dataset.ref,had=state.marks.includes(id);
    state.marks=had?state.marks.filter(x=>x!==id):[id,...state.marks];save();
    if(modal.open){b.outerHTML=saveBtn(id);modal.querySelector('.saveClue').focus({preventScroll:true})}
    if($('#work')&&['perfil','caso'].includes(view))update();
    toast(had?'Ficha retirada':'Guardada en Mi archivo');return
   }
   case 'select':focus=i;update('#currentClue');return;
   case 'record':
    if(!l.seen.includes(focus))l.seen.push(focus);
    save();if(l.seen.length===4){stage='compare';wrong=-1;update(null,true);return}
    focus=[0,1,2,3].find(x=>!l.seen.includes(x));update('#currentClue',innerWidth<841);return;
   case 'compare':stage='compare';wrong=-1;break;
   case 'desk':stage='desk';focus=0;break;
   case 'resolved':stage='solved';break;
   case 'answer':
    if(i!==a.right){wrong=i;update('.testHint');return}
    l.solved=true;save();stage='solved';break;
   case 'map':chosen=idx;point=3;go('mapa');return;
   case 'search':show('search');return;
   case 'registerCam':
    if(!state.visited.includes(camera))state.visited.push(camera);
    save();update();toast('Señal registrada · '+state.visited.length+'/7');
    if(state.visited.length===7)$('#decoder').scrollIntoView({block:'nearest'});
    return;
   case 'cam':case 'prevCam':case 'nextCam':case 'nextNew':
    camera=k==='cam'?i:k==='prevCam'?(camera+6)%7:k==='nextCam'?(camera+1)%7:salas.findIndex((s,j)=>!state.visited.includes(j));
    update();timeCode();if(innerWidth<=840)$('.cameraGrid').scrollIntoView({block:'start'});return;
   case 'decode':$('#decoder').scrollIntoView({block:'start'});return;
   case 'translate':decoded=true;update();$('#decodeForm input')?.focus();return;
   case 'start':startTest();return;
   case 'pick':{
    const item=q.items[q.pos];if(item.pick!==undefined)return;
    item.pick=i;if(item.order[i]===0)q.score++;save();update('#feedback');return
   }
   case 'advance':q.pos++;if(q.pos===6)state.best=Math.max(q.score,state.best);save();break;
   case 'png':case 'share':share(b);return;
   default:return
  }
  update(null,true)
 });
 // El tema cambia los lunes a las 00:00 UTC. No se envían borradores al servidor.
 function challenge(){
  const prompts=[
   ['¿En qué momento empezó a imitarlo?','Elige el primer mensaje que te parece sospechoso y explica qué señal lo delata.',0],
   ['¿Qué conecta a Burntrap con Afton?','Defiende una identidad para Burntrap e incluye una pista que debilite tu propia teoría.',1],
   ['¿Qué ocurrió después de la caída?','Parte del sonido después de los créditos. Separa lo que escuchaste de lo que imaginas.',2],
   ['¿A quién pertenece el cuerpo sin cabeza?','Compara la inscripción del pie con la salida de Princess Quest. ¿Qué dato resolvería el caso?',3],
   ['¿Por qué el cuento habla de una canción?','Relaciona al niño del cuento con Cassie y explica dónde deja de funcionar el paralelo.',0],
   ['¿Son suficientes dos incendios?','Compara las dos escenas finales de Afton. ¿Qué prueba de supervivencia faltaría?',1],
   ['¿Una interferencia o un cambio de voz?','Busca otra explicación para el corte de radio. ¿Cómo podrías comprobarla?',2],
   ['¿Qué historia cuentan los dibujos?','Revisa las rutas que aparecen en los cómics. ¿Qué significa que falte una?',3]
  ];
  const [q,n,i]=prompts[Math.floor((Date.now()-345600000)/604800000)%prompts.length];
  return `<section class="promptWeek"><div class="labLabel">${stripes} Debate de la semana</div><h3>${q}</h3><p>${n}</p><a href="#caso-${i+1}" class="sourceBtn">Consultar el expediente ${num(i,3)} ${icon('right',16)}</a></section>`
 }
 async function theoryCard(form){
  if(!form.reportValidity())return;
  const titleText=form.elements.title.value.trim(),body=form.elements.body.value.trim().replace(/\s+/g,' ');
  if(!titleText||!body){toast('Escribe tu teoría y una pista.');return}
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  canvas.width=1080;canvas.height=1350;
  const img=new Image();img.src='assets/mimic.webp';
  try{await Promise.all([img.decode(),document.fonts.ready])}catch{toast('No se pudo preparar la imagen.');return}
  if(!form.isConnected||modal.open)return;
  ctx.fillStyle='#0b0d11';ctx.fillRect(0,0,1080,1350);ctx.drawImage(img,0,-90,1080,753);
  const gradient=ctx.createLinearGradient(0,0,0,645);
  gradient.addColorStop(0,'#06080ca8');gradient.addColorStop(.3,'#090a0c18');gradient.addColorStop(1,'#0b0d11');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,665);
  ctx.fillStyle='#ffc23e';ctx.font='34px Plex';ctx.fillText('///  ARCHIVO FAZBEAR    /    TEORÍA DE FAN',70,93);
  function lines(str){
   const list=[];let row='';
   for(const word of str.split(/\s+/)){
    if(row&&ctx.measureText(row+' '+word).width>930){list.push(row);row=''}
    if(row)row+=' ';
    for(const c of word){if(ctx.measureText(row+c).width>930){list.push(row);row=''}row+=c}
   }
   if(row)list.push(row);return list
  }
  let font=78,headline;
  do{ctx.font='bold '+font+'px Condensed';headline=lines(titleText.toUpperCase());font-=3}while(headline.length>3&&font>27);
  let y=490;ctx.fillStyle='#fff';
  for(const line of headline){ctx.fillText(line,70,y,935);y+=font+9}
  ctx.fillStyle='#ffc23e';ctx.fillRect(70,y-20,124,6);y+=47;
  ctx.fillStyle='#eeedea';ctx.font='500 42px Barlow';
  const copy=lines(body),limit=Math.floor((1170-y)/54)+1;
  const truncated=copy.length>limit;
  copy.slice(0,limit).forEach((line,j)=>{ctx.fillText(line+(j===limit-1&&truncated?'…':''),70,y,930);y+=54});
  ctx.fillStyle='#ffc23e';ctx.fillRect(70,1215,935,3);ctx.font='35px Plex';ctx.fillText('dxlan777.github.io/Archivo-Fazbear/',70,1290);
  const png=canvas.toDataURL('image/png');
  modal.className='cardPreview';
  modal.innerHTML=dbar()+'<div class="dcont"><h2 id="dtitle">Tu teoría</h2><img alt="Vista previa de la tarjeta de teoría"><p>'+(truncated?'La tarjeta muestra un extracto. Tu borrador sigue completo. ':'')+'Revisa que no incluya datos personales. Descargarla no la publica.</p><a class="btn primary" download="Teoria-Fazbear.png">Descargar PNG</a></div>';
  modal.querySelector('img').src=png;modal.querySelector('a').href=png;
  modal.showModal();modal.scrollTop=0;document.body.classList.add('open')
 }
 return {valid,routeTo,miniProfile,saveBtn,tabs,challenge}
})();

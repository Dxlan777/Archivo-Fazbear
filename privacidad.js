'use strict';
// El almacenamiento de GitHub Pages puede compartirse con otros proyectos del mismo origen.
// Solo accedemos a las claves de esta web.
const privacidad=(()=>{
 const scope=/^(?:af4:archivo|af3:(?:read|draft|ending|reply[1-9][0-9]*)|sb-qtlkepitvnrpsgwuhlsb-auth-token(?:-code-verifier|-user)?)$/;
 const modeKey='af5:temporal',syncKey='af5:reinicio';
 let temporary=true;
 const memory=new Map();
 try{temporary=sessionStorage.getItem(modeKey)==='1'}catch{}
 const get=key=>{
  if(!scope.test(key))return null;
  if(temporary)return memory.get(key)??null;
  try{return localStorage.getItem(key)}catch{return null}
 };
 const put=(key,value)=>{
  if(!scope.test(key))return false;
  if(temporary){memory.set(key,value);return true}
  try{localStorage.setItem(key,value);return true}catch{return false}
 };
 function view(){
  return title('Privacidad','Tú eliges qué conservar en este navegador. Evita guardar información personal si alguien más usa el equipo.')+
   `<div class="privacyGrid">
    <section><div class="eyebrow">${icon('lock',17)} Este dispositivo</div>
     <h2>${temporary?'Modo temporal':'Guardado local'}</h2>
     <p>${temporary?'Tus cambios duran hasta que recargues o salgas de la página. Los avances anteriores siguen guardados y volverán al desactivar este modo.':'El alias local, el avatar, las notas, los borradores, el voto local, las lecturas y el progreso se guardan sin cifrar en el navegador. Siguen aquí al cerrar la pestaña.'}</p>
     <button class="btn small primary" data-private="mode">${temporary?'Volver al guardado local':'Usar modo temporal'}</button>
     <p class="disclaimer">El modo temporal se aplica en esta pestaña. El navegador recuerda esta preferencia durante la sesión.</p>
     <hr><h3>Borrar el archivo local</h3>
     <p>Elimina los datos de Archivo Fazbear de este navegador, incluidos los guardados antes de usar el modo temporal. Se reiniciarán las pestañas abiertas del archivo. Los archivos descargados y las aportaciones públicas se conservan.</p>
     <button class="btn small" data-private="clear">Borrar mis datos locales</button>
     <p role="status" id="privacyStatus"></p>
    </section>
    <div><section><div class="eyebrow">${icon('link',17)} Conexiones</div><h2>Quién recibe datos</h2>
     <p><b>GitHub Pages</b> sirve la página, las imágenes y las tipografías. Registra la dirección IP por seguridad. Esta web no incluye publicidad ni herramientas de seguimiento publicitario.</p>
     <p><b>Supabase</b> recibe tu dirección IP y la solicitud de lectura cuando decides cargar las teorías públicas, consultar comentarios o actualizar la lista. La red de protección puede usar una cookie técnica contra bots. El registro por correo está cerrado.</p>
     <p><b>Enlaces externos</b> como YouTube y Steam se abren cuando los eliges y tienen sus propias políticas. Las tarjetas PNG se crean en el dispositivo. Revisa su contenido antes de compartirlas.</p>
     <div class="labRow"><a class="sourceBtn" target="_blank" rel="noopener noreferrer" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">Privacidad de GitHub ${icon('link',15)}</a>
     <a class="sourceBtn" target="_blank" rel="noopener noreferrer" href="https://supabase.com/privacy">Privacidad de Supabase ${icon('link',15)}</a></div></section>
     <section><h3>Cuida lo que compartes</h3><p>Usa un apodo. Deja fuera nombres completos, teléfonos, escuela, dirección y contraseñas. Puedes investigar y redactar una teoría sin conectar con la comunidad.</p><a class="sourceBtn" href="#perfil">Volver a mi archivo ${icon('right',15)}</a></section></div>
   </div>`
 }
 function reload(){
  document.body.hidden=true;
  location.reload()
 }
 window.addEventListener('storage',ev=>{if(ev.key===syncKey||ev.key===null)reload()});
 window.addEventListener('pageshow',ev=>{if(ev.persisted)reload()});
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-private]');if(!b)return;e.stopImmediatePropagation();
  try{
   if(b.dataset.private==='mode'){
    if(temporary&&!confirm('¿Volver al guardado local? Se perderán los cambios de esta sesión temporal.'))return;
    if(temporary)sessionStorage.removeItem(modeKey);else sessionStorage.setItem(modeKey,'1')
   }else if(b.dataset.private==='clear'){
    if(!confirm('Se perderán tu perfil local, notas, borradores, progreso y elecciones en este navegador. No se puede deshacer. ¿Borrar los datos de Archivo Fazbear?'))return;
    memory.clear();
    for(const key of Object.keys(localStorage))if(scope.test(key))localStorage.removeItem(key);
    localStorage.setItem(syncKey,String(Date.now()));localStorage.removeItem(syncKey);
    sessionStorage.setItem('af5:aviso','1')
   }else return;
   reload()
  }catch{document.getElementById('privacyStatus').textContent='El navegador impidió completar la operación. Revisa los permisos de almacenamiento.'}
 });
 function notice(){
  try{
   if(sessionStorage.getItem('af5:aviso')&&document.getElementById('privacyStatus')){
    sessionStorage.removeItem('af5:aviso');
    document.getElementById('privacyStatus').textContent='Datos locales eliminados.'
   }
  }catch{}
 }
 return Object.freeze({get,put,temporary,view,notice})
})();

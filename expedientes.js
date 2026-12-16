'use strict';
// Notas editoriales. Los identificadores remiten a las fichas y fuentes de data.js.
const archivos=[
 {
  name:'La llamada de Gregory',img:'call',era:'RUIN',medal:'Oído de detective',
  mission:'Sigue la señal del Roxy-Talky hasta la sala sellada. ¿A quién estaba ayudando Cassie?',
  clues:[
   ['radio','Roxy-Talky','Una voz conoce el nombre de Cassie y dice estar bajo la pista de carreras. Identificar una voz y localizar a su dueño son dos pasos distintos.'],
   ['cuento','La canción','El monstruo de Candy Cadet aprende una canción escuchando a la madre. Cuando la repite, el niño abre la puerta. Busca quién necesita que Cassie abra la suya.'],
   ['bloqueo','La barrera','Cada nodo que Cassie apaga acerca el supuesto rescate. Al desconectar M.X.E.S. se abre el paso desde el otro lado.'],
   ['voz','El comunicador','En la habitación hay un endoesqueleto con un comunicador. Cassie lo oye hablar como Gregory. El niño que esperaba encontrar no está ahí.']
  ],
  compare:[
   ['Gregory pidió el rescate','La voz sabe quién es Cassie y conoce el camino.','En la sala no aparece Gregory. Alguien más pronuncia sus palabras.'],
   ['El Mimic tendió una trampa','El endoesqueleto puede reproducir la voz y se beneficia del apagado.','La escena solo permite atribuirle el engaño inicial. Hay que investigar el ascensor por separado.']
  ],
  ask:'¿Qué conclusión respalda el hallazgo del comunicador?',
  options:['Gregory estaba encerrado con el endoesqueleto.','El Mimic copió a Gregory para conseguir que Cassie lo liberara.','M.X.E.S. llamó a Cassie para pedir que lo apagara.'],
  right:1,hint:'Fíjate en quién tiene la radio al otro lado de la barrera.',key:'voz'
 },
 {
  name:'Después del incendio',img:'springtrap',era:'FNAF 3  /  Pizzeria Simulator',medal:'Rastro de ceniza',
  mission:'Hay dos incendios y un tercer conejo. Determina hasta dónde se puede seguir a William Afton.',
  clues:[
   ['traje','Spring Bonnie','El traje amarillo se cierra sobre Afton. La relación entre el hombre y Springtrap se establece en la sala oculta.'],
   ['atraccion','Los escombros','El periódico anuncia el incendio de Fazbear’s Fright. La escena de Michael añade un dato que el periódico no podía dar. Springtrap se levanta entre los restos.'],
   ['incendio','La trampa','En el final de culminación, Henry reúne a los animatrónicos y prende fuego al local. Vemos a Afton atrapado, sin una escena equivalente de su salida.'],
   ['abajo','La cápsula','En una ruta de Security Breach aparece un conejo deteriorado bajo el complejo. Tangle se lo lleva. La escena comienza cuando ya está en la cápsula.']
  ],
  compare:[
   ['Burntrap es Afton','El traje y la silueta recuerdan a Springtrap.','Falta la conexión entre el incendio de Henry y la cápsula.'],
   ['Burntrap es una imitación','El Mimic puede adaptarse a trajes y también aparece en el subsuelo.','No se muestra el cambio de cuerpo. La ubicación compartida no prueba identidad.']
  ],
  ask:'¿Hasta dónde llega la evidencia sobre Afton?',
  options:['Sobrevivió a ambos incendios y despertó en la cápsula.','Desapareció en el incendio de la atracción.','Sobrevivió al primero y quedó atrapado en el segundo. Su regreso sigue abierto.'],
  right:2,hint:'Solo uno de los incendios tiene una escena posterior de Springtrap levantándose.',key:'regreso'
 },
 {
  name:'La última transmisión',img:'cassie',era:'RUIN  /  Ascensor',medal:'Señal perdida',
  mission:'Reconstruye los últimos segundos del ascensor. ¿Se puede identificar a quien provocó la caída?',
  clues:[
   ['roxy','El cumpleaños','Roxy reconoce a Cassie por la voz y recuerda su fiesta. Más adelante vuelve para protegerla.'],
   ['voz','La huida','Cassie acaba de oír a un endoesqueleto hablar como Gregory. Luego recibe instrucciones para escapar. Dos mensajes pueden sonar iguales y venir de lugares distintos.'],
   ['ascensor','El corte','En la cabina se interrumpe el audio. El tono cambia, llega una advertencia y cae el ascensor. La imagen nunca muestra a alguien accionando los controles.'],
   ['destino','Tras los créditos','Roxy llama a Cassie en la oscuridad. Escuchamos una voz, pero falta la respuesta de Cassie.']
  ],
  compare:[
   ['Gregory tomó la decisión','El mensaje menciona el peligro de que los sigan. Eso ofrece un posible motivo.','No vemos a Gregory en los controles ni sabemos si conserva la señal.'],
   ['El Mimic volvió a intervenir','Hay un corte y la criatura ya imitó a Gregory.','La interferencia tiene otras explicaciones. Tampoco vemos al Mimic operar el ascensor.']
  ],
  ask:'¿Qué debería decir el informe de la caída?',
  options:['El responsable sigue sin identificar. Ninguna voz demuestra quién controló la cabina.','La interferencia prueba que el Mimic cortó el cable.','Roxy confirma que Cassie salió ilesa.'],
  right:0,hint:'Separa lo que se oye de lo que se alcanza a ver.',key:'ascensor'
 },
 {
  name:'La espada y la máscara',img:'quest',era:'Security Breach  /  RUIN',medal:'Última partida',
  mission:'Compara las rutas de salida de Gregory con las huellas que quedaron en el Pizzaplex.',
  clues:[
   ['vanny','La azotea','En la ruta del incendio Gregory descubre el rostro de Vanessa tras la máscara. Recuerda que estás viendo uno de varios desenlaces.'],
   ['princesa','Las recreativas','Tras completar Princess Quest, Gregory se lleva la cabeza de Freddy y Vanessa lo espera. En RUIN se ve una espada en la máquina y hay dibujos de otros finales.'],
   ['prototipo','El pie de Freddy','En RUIN hay un cuerpo de Freddy sin cabeza. En la planta del pie se lee «Prototype». ¿Es el mismo que conoció Gregory?'],
   ['colapso','El derrumbe','El edificio está en ruinas. Un periódico habla de un terremoto. No hay una grabación que conecte la destrucción del complejo con una pelea concreta.']
  ],
  compare:[
   ['Gregory completó Princess Quest','La espada y el cuerpo sin cabeza son compatibles con esta salida.','La inscripción «Prototype» deja dudas sobre el cuerpo y falta una confirmación explícita.'],
   ['Gregory luchó contra Burntrap','El deterioro del subsuelo recuerda el desenlace de esa batalla.','También hay un dibujo de esta ruta. El derrumbe por sí solo admite varias causas.']
  ],
  ask:'¿Cómo clasificarías la ruta de Princess Quest como antecedente de RUIN?',
  options:['Descartada porque aparece un cuerpo de Freddy.','Una teoría respaldada por varios indicios.','El único final confirmado por la inscripción del pie.'],
  right:1,hint:'Una coincidencia puede apoyar una lectura sin demostrarla.',key:'princesa'
 }
];
// Plano temático de escenas, no una réplica a escala de la planta del juego.
const salas=[
 ['Vestíbulo','mall','cierre','Security Breach','Gregory llega tarde a la salida. La persiana baja y la noche empieza dentro del complejo.','F'],
 ['Camerino','freddy','aliado','Security Breach','Freddy entrega el Fazwatch. Esta primera comunicación ayuda a entender por qué confiar en una voz resulta tan natural en RUIN.','A'],
 ['Arcade','quest','princesa','Security Breach','Tres máquinas y una máscara abandonada. Sigue el destino de la última recreativa cuando Cassie vuelve al complejo.','Z'],
 ['Roxy Raceway','race','roxy','RUIN','Roxy busca a Gregory, pero reconoce a Cassie al escucharla. Hay una diferencia entre reconocer y reproducir una voz.','B'],
 ['Subsuelo','nodes','bloqueo','RUIN','Al apagarse la barrera, la ruta hacia la habitación queda libre en ambos sentidos.','E'],
 ['Ascensor','elevator','ascensor','RUIN','La señal se interrumpe antes de la caída. La pantalla a oscuras deja fuera de cuadro la pieza clave del caso.','A'],
 ['Sala sellada','deep','voz','RUIN','Un comunicador del otro lado de la pared cambia lo que sabemos sobre la llamada de auxilio.','R']
];
const banco=[
 ['radio','¿Qué dispositivo sigue Cassie para encontrar a Gregory?','Roxy-Talky','Fazwatch','Una máquina de Princess Quest','La petición de ayuda llega a través de la radio.'],
 ['cuento','¿Qué aprende a copiar el monstruo de Candy Cadet?','Una canción','El ruido de un kart','Un mensaje de Henry','La canción familiar convence al niño de abrir la puerta.'],
 ['bloqueo','¿Qué consigue Cassie sin querer al apagar M.X.E.S.?','Abrirle paso al Mimic','Reparar el kart','Reiniciar a Freddy','El sistema también mantenía encerrada a la criatura.'],
 ['ascensor','¿Quién activa el mecanismo de caída en pantalla?','No se muestra','Gregory','El Mimic','La voz cambia de tono, pero los controles quedan fuera de plano.'],
 ['atraccion','¿Qué prueba que Springtrap sobrevivió al primer incendio?','Se incorpora entre los restos','El color del traje de Burntrap','Una máquina recreativa','La escena de Sister Location muestra a Springtrap al final del mensaje de Michael.'],
 ['incendio','¿Quién explica el propósito de la trampa en Pizzeria Simulator?','Henry','Michael','Gregory','Henry habla mientras arde la pizzería.'],
 ['prototipo','¿Qué inscripción complica identificar al Freddy de RUIN?','Prototype','M.X.E.S.','Fazwatch','La marca del pie deja abierta la posibilidad de un segundo cuerpo.'],
 ['ojos','¿Qué mejora de Freddy procede de Roxy?','Los ojos','Las garras','La caja de voz','Con sus ojos puede detectar objetos ocultos.'],
 ['princesa','¿Qué se lleva Gregory al salir en la ruta de Princess Quest?','La cabeza de Freddy','La espada de la máquina','El kart de Roxy','El resto del cuerpo se queda atrás.'],
 ['abajo','¿Quién arrastra a Burntrap fuera del plano en su ruta?','Tangle','Mask Bot','Vanessa','La masa de cables también se conoce como Blob.'],
 ['roxy','¿Qué recuerdo comparte Roxy con Cassie?','Su fiesta de cumpleaños','Su primer turno nocturno','El taller de Edwin','Roxy recuerda su fiesta al reconocerla.'],
 ['destino','¿Qué se oye después de los créditos de la ruta del ascensor?','Roxy llama a Cassie','Vanessa pide refuerzos','Cassie responde a Gregory','Oír a Roxy deja sin resolver el estado de Cassie.'],
 ['taller','¿A quién pertenecía el taller del prototipo Mimic?','Edwin Murray','Jeremy Fitzgerald','Michael Afton','Secret of the Mimic explora el taller de Murray.'],
 ['mascara','¿Qué ayuda a Cassie a localizar los nodos?','La máscara V.A.N.N.I.','El teléfono de la oficina','El kart','El visor revela otra capa del complejo.'],
 ['rutas','¿Qué atrapa al Mimic disfrazado en una ruta alternativa?','El Scooper','El ascensor','La máquina Princess Quest','La escena pertenece a una ruta distinta de la caída.'],
 ['aliado','¿Qué recibe Gregory de Glamrock Freddy?','Un Fazwatch','Una máscara de Bonnie','Un Roxy-Talky','El reloj le permite mantenerse en contacto con Freddy.']
];

const video = (id,t) => 'https://www.youtube.com/watch?v='+id+(t?'&t='+t+'s':'');
const tour = t => video('WIqovlVkO9U',t);
const sources = {
one:[0,'Scott Cawthon · Steam','FNAF · El turno nocturno de la pizzería','https://store.steampowered.com/app/319510/?l=spanish'],
two:[0,'Scott Cawthon · Steam','FNAF 2 · Los nuevos animatrónicos y la cabeza de Freddy','https://store.steampowered.com/app/332800/?l=spanish'],
jeremy:[1,'FNAF 2 · Dawko','El cheque de Jeremy Fitzgerald al terminar la quinta noche',video('VExjSLZCNqc')],
comparison:[1,'RUIN · Cheng Teoh','Princess Quest y el cuerpo de Freddy · 19:10',video('W0uUelSciSQ',1150)],
farewell:[1,'RUIN · Cheng Teoh','Cassie debe desactivar a Roxy · 20:42',video('W0uUelSciSQ',1242)],
choice:[1,'RUIN · Cheng Teoh','El encuentro con el Mimic y los finales · 24:13',video('W0uUelSciSQ',1453)],
crash:[1,'RUIN · Cheng Teoh','La huida y el ascensor · 27:54',video('W0uUelSciSQ',1674)],
raceway:[2,'Nivala Game Guides','Roxy Raceway · El kart y la mejora de Freddy','https://nivalagameguides.com/decommission-roxy-fnaf-security-breach/'],
sb: [0,'Steel Wool Studios · PlayStation Blog','La noche de Gregory y la ayuda de Freddy','https://blog.playstation.com/2021/10/27/new-five-nights-at-freddys-security-breach-gameplay-revealed/'],
ruin: [0,'Steel Wool Studios','RUIN · El regreso de Cassie al Mega Pizzaplex','https://steelwoolstudios.com/game/five-nights-at-freddys-security-breach-ruin/'],
ruines: [0,'Steel Wool Studios · Steam en español','RUIN · La llamada de auxilio y el equipo de Cassie','https://store.steampowered.com/app/1924720/?l=spanish'],
sotm: [0,'PlayStation México','Secret of the Mimic · El prototipo de Edwin Murray','https://www.playstation.com/es-mx/games/five-nights-at-freddys-secret-of-the-mimic/'],
three: [0,'Scott Cawthon · Steam','FNAF 3 · La atracción de terror','https://store.steampowered.com/app/354140/?l=spanish'],
six: [0,'Scott Cawthon · Steam','Freddy Fazbear’s Pizzeria Simulator','https://store.steampowered.com/app/738060/?l=spanish'],
hw: [0,'Steel Wool Studios · Steam','Help Wanted 2 · Lanzamiento y minijuegos','https://store.steampowered.com/app/2287520/?l=spanish'],
sotmdate:[0,'Steel Wool Studios · Steam','Secret of the Mimic · Lanzamiento del 13 de junio de 2025','https://store.steampowered.com/app/2215390/?l=spanish'],
vr:[0,'Steel Wool Studios','Secret of the Mimic · Versión para PC VR','https://steelwoolstudios.com/sotm_pcvr/'],
updates:[0,'Steel Wool Studios','Noticias y comunicados del estudio','https://steelwoolstudios.com/news/'],
teaser:[0,'Steel Wool Studios · X','Video del aniversario del 8 de agosto de 2026','https://x.com/SteelWoolStudio/status/2086165663043690534'],
post:[0,'Steel Wool Studios · X','Comentario sobre los cinco años de Security Breach','https://x.com/SteelWoolStudio/status/2131190634040172591'],
laps:[0,'ScottGames · X','Actualización sobre Five Laps at Freddy’s','https://x.com/FNAF_ScottGames/status/2130014482479165860'],
bite:[1,'FNAF 4 · Maruron Games','Minijuego de la quinta noche · 1:12:12',video('y_hQCFDivYE',4332)],
papers:[1,'FNAF · Сэм','Los recortes de periódico en la pared',video('DDKfDtpLFZo')],
spr:[1,'FNAF 3 · Partida grabada','Quinta noche y desenlace de la atracción · 30:53',video('J9AAld0CykI',1853)],
sl:[1,'Sister Location · Escena del juego','Custom Night · Mensaje de Michael y aparición de Springtrap',video('2tRKm0t2l5Q')],
pizza:[1,'Pizzeria Simulator · Escena del juego','El mensaje final de Henry y el incendio',video('BrYmbf1rVhg')],
tapes:[1,'Help Wanted · SuperHorrorBro','Las 16 cintas y el conejo digital',video('bDCHh1sNmYg')],
base:[1,'Security Breach · 99TH VR','La noche completa de Gregory y las rutas de salida',tour(0)],
pq:[1,'Security Breach · 99TH VR','Final de Princess Quest · 4:21:14',tour(15674)],
roof:[1,'Security Breach · 99TH VR','Final de la azotea · 3:57:18',tour(14238)],
burn:[1,'Security Breach · 99TH VR','Ruta de Burntrap · 4:42:48',tour(16968)],
dlc:[1,'RUIN · 99TH VR','Entrada al Pizzaplex y recorrido completo · 4:59:45',tour(17985)],
end:[1,'RUIN · 99TH VR','El subsuelo y los tres finales · Desde 7:53:45',tour(28425)],
candy:[1,'RUIN · NotRealName NotAtAll','Relato de Candy Cadet y comentario · 11:07',video('9VQL8FLyxh4',667)],
mask:[1,'Help Wanted 2 · Alec Scott','Faztron y el final de Mask Bot · 3:43:07',video('1w-JkgkuksA',13387)],
pq4:[1,'Help Wanted 2 · Alec Scott','Princess Quest IV · 3:51:50',video('1w-JkgkuksA',13910)],
scott:[2,'Dawko · Entrevista a Scott Cawthon','El diseño de Burntrap y los cambios durante el desarrollo',video('lrgSbteWMC8')],
guide:[2,'We Got This Covered · E. Sudario y A. Malik','Comparación de los tres finales de RUIN','https://wegotthiscovered.com/gaming/all-five-nights-at-freddys-security-breach-ruin-endings-explained/'],
comics:[2,'Gamer Journalist · Hadley Vincent','Indicios a favor de la ruta de Princess Quest','https://gamerjournalist.com/ruin-dlc-confirms-canon-ending-for-fnaf-security-breach-with-three-important-details/'],
year:[2,'Destructoid','Secret of the Mimic · Historia del taller en 1979','https://www.destructoid.com/fnaf-secret-of-the-mimic-story-explained/'],
vanny2:[2,'Nintendúo · Álvaro Rodríguez Estruel','El fotograma de Vanny y la hipótesis de una secuela','https://nintenduo.com/fnaf-security-breach-2-teaser-vanny-frame-oculto/'],
laps2:[2,'Nintendúo','Qué se canceló de Five Laps at Freddy’s','https://nintenduo.com/five-laps-at-freddys-cancelado-volvera/'],
world:[2,'Nintendúo · Álvaro Rodríguez Estruel','El avance de Mega Cat Studios y las pistas de FNAF World','https://nintenduo.com/fnaf-world-2-teaser-mega-cat-studios/']
};
const eras=['Orígenes','La era de Afton','Security Breach','RUIN','El subsuelo'];
const events=[];
function add(id,era,type,title,img,tag,short,detail,evidence,links,people,refs){
 events.push({id,era,type,title,img,tag,short,detail,evidence,links:links.split(' ').filter(Boolean),people:people.split(' ').filter(Boolean),refs:refs.split(' ')});
}
add('taller',0,1,'El taller de Edwin Murray','workshop','1979 · Secret of the Mimic',
'Antes del Pizzaplex, Fazbear busca un prototipo en un taller de disfraces.',
'En Murray’s Costume Manor, un endoesqueleto puede adaptar su cuerpo a distintos personajes. Edwin Murray lo llama Mimic. Décadas después, en las ruinas del Pizzaplex, otra puerta se abrirá gracias a una voz prestada.',
'El taller muestra cómo opera el prototipo. Aún faltan detalles de cómo llegó esa tecnología al subsuelo.','prototipo voz','mimic','sotm year');
add('mordida',0,1,'La fiesta de Fredbear','old','1983 · FNAF 4',
'Una broma durante un cumpleaños termina con la mordida de Fredbear.',
'Un grupo de chicos levanta al niño que llora y acerca su cabeza a la boca del animatrónico. La mandíbula se cierra. Los minijuegos muestran el entorno familiar del niño y un televisor con la fecha de 1983.',
'La mordida de 1987 se menciona por separado en la primera llamada de FNAF. Mezclar las dos cambia quién pudo estar presente.','nombre recortes','','bite');
add('nombre',0,3,'¿Cómo se llamaba el niño?','office','FNAF 4 · Minijuegos',
'La fiesta da pistas sobre su familia, pero nadie pronuncia su nombre en esa escena.',
'Los aficionados usan el apodo Crying Child. Los nombres que circulan a partir de acertijos y otras continuidades no se desprenden directamente del minijuego del cumpleaños.',
'Para cerrar el caso haría falta una identificación inequívoca del niño en esa continuidad.','mordida','','bite');
add('recortes',0,1,'Los niños desaparecidos','band','Freddy Fazbear’s Pizza · FNAF',
'Los periódicos relacionan cinco desapariciones con un disfraz de mascota.',
'Los avisos de la pared cuentan cómo un hombre disfrazado atrajo a varios niños a una zona apartada de la pizzería. Los recortes vinculan cinco desapariciones con el incidente y mencionan que los cuerpos no aparecieron.',
'Los periódicos no dan un año explícito para el incidente. Aquí se conserva ese límite.','traje turno ecos','','papers');
add('ecos',0,2,'Los espíritus del local','vent','FNAF y FNAF 3',
'Una lectura de los minijuegos vincula a los niños con las figuras que acorralan a Afton.',
'En Follow Me, tras el desmantelamiento de los animatrónicos, aparecen figuras infantiles. Su número y el vínculo con el restaurante encajan con la historia de las desapariciones.',
'Los recortes y los minijuegos se complementan. La correspondencia exacta entre cada aparición y cada víctima exige más pistas.','recortes traje','springtrap','papers spr');
add('cheque',0,1,'El cheque de Jeremy','toy','1987 · FNAF 2',
'La fecha del cheque del guardia sitúa este local en 1987.',
'En esta pizzería conviven animatrónicos antiguos y modelos nuevos con reconocimiento facial. Para confundirlos, Jeremy Fitzgerald se cubre con una cabeza de Freddy. Al completar la quinta noche recibe un cheque con su nombre y la fecha.',
'La fecha ubica el turno de Jeremy. Por sí sola no identifica al responsable de la mordida del 87.','mordida turno mascara','','jeremy two');
add('turno',0,1,'Las cámaras de la pizzería','turno','Five Nights at Freddy’s',
'El guardia tiene que repartir la energía entre las cámaras, las luces y las puertas.',
'En el primer juego, seguir a Freddy y sus compañeros por las cámaras es la única manera de anticipar por dónde llegarán. Revisar las paredes de los pasillos también permite descubrir los recortes sobre las desapariciones.',
'El mismo acto de observar que protege al guardia sirve para reconstruir lo ocurrido en el local. En el Pizzaplex, Gregory lleva esas cámaras en la muñeca.','recortes cheque aliado','','one papers sb');
add('traje',1,1,'El origen de Springtrap','afton','FNAF 3 · Follow Me',
'William Afton se esconde en el traje de Spring Bonnie. Los seguros fallan.',
'En el último minijuego, las figuras infantiles rodean a Afton en la sala oculta. Él se pone el traje amarillo y se desploma cuando ceden los mecanismos. Años después, el equipo de Fazbear’s Fright encuentra un animatrónico real. Es Springtrap.',
'Spring Bonnie es el traje. Springtrap es lo que queda de Afton dentro de él. La historia del conejo empieza mucho antes que la de Burntrap.','atraccion ecos','springtrap','spr three');
add('atraccion',1,1,'Sobrevive al primer incendio','springtrap','FNAF 3 · Sister Location',
'Fazbear’s Fright se incendia. Una escena posterior muestra a Springtrap en pie.',
'El periódico de la sexta noche anuncia que la atracción se quemó. En el cierre de Custom Night de Sister Location, Michael habla a su padre. Entre los restos de la atracción, Springtrap se incorpora.',
'La silueta que se incorpora entre los escombros resuelve la duda del periódico. Springtrap salió del incendio con vida.','traje michael incendio','springtrap','spr sl');
add('michael',1,1,'El mensaje de Michael','location','Sister Location · Custom Night',
'Michael cuenta a su padre que cumplió su encargo y que ahora irá a buscarlo.',
'El mensaje se escucha mientras vemos los restos de Fazbear’s Fright. Michael dice que encontró a la persona que su padre le pidió buscar y que los animatrónicos lo confundieron con él. Entonces aparece Springtrap.',
'La escena enlaza a la familia Afton con el incendio. La imagen final no fija el año de toda la aventura subterránea de Sister Location.','atraccion incendio','springtrap','sl');
add('incendio',1,1,'La trampa de Henry','fire','Pizzeria Simulator · Final de culminación',
'Afton vuelve con el aspecto conocido como Scraptrap. Henry reúne a los animatrónicos y prende fuego al lugar.',
'En la ruta de culminación, Henry revela que la pizzería era una trampa. Su discurso acompaña las imágenes del incendio. Afton, con un traje distinto al de la atracción, está entre los atrapados.',
'Se ve a Afton arder. El discurso explica la intención de Henry, pero no permite seguir la conciencia de Afton después del incendio.','atraccion regreso identidad','springtrap','pizza six');
add('regreso',1,3,'¿Fue el final de Afton?','horror','Después de Pizzeria Simulator',
'La historia física de Springtrap se puede seguir hasta el incendio de Henry. Después faltan pruebas.',
'El conejo digital de Help Wanted y el cuerpo de Burntrap evocan a Afton. Que compartan imágenes o conductas no demuestra que una misma conciencia haya sobrevivido y pasado de un soporte al otro.',
'Para probar un regreso haría falta un enlace directo entre Afton y el cuerpo o programa posterior.','incendio codigo identidad','springtrap burntrap','pizza tapes burn scott');
add('codigo',1,2,'Una copia digital de Afton','bot','Help Wanted · Cintas',
'Glitchtrap podría reproducir un patrón de conducta asociado a Afton.',
'Las cintas hablan del escaneo de circuitos para acelerar el desarrollo de una experiencia virtual. Un conejo digital aparece en el programa. La teoría propone que el software reconstruyó conductas conocidas a partir de los datos.',
'El escaneo y el personaje están en el juego. La identidad exacta del programa y su relación con el Mimic siguen en discusión.','regreso identidad vanny','springtrap mimic','tapes pq4');
add('cierre',2,1,'El cierre del Pizzaplex','mall','Security Breach · Entrada principal',
'Gregory queda atrapado en el Mega Pizzaplex. Las puertas no abrirán hasta las seis.',
'Durante el espectáculo, Glamrock Freddy falla y se desploma. Al reiniciarse en su camerino descubre que un niño se ocultó dentro de él. Gregory llega a la entrada justo cuando se cierran las puertas.',
'Es una noche con un plazo concreto. La fecha exacta dentro de la ficción no se deduce del año de lanzamiento del juego.','aliado vanny','gregory freddy','sb base');
add('aliado',2,1,'Un aliado inesperado','together','Security Breach · Camerinos',
'Glamrock Freddy ayuda a Gregory a ocultarse mientras los demás lo buscan.',
'Freddy le da a Gregory el Fazwatch para comunicarse. El niño puede refugiarse en el compartimento de su pecho y cruzar junto a otros animatrónicos. Cada recarga obliga a decidir cuándo separarse.',
'En Security Breach, Gregory escucha una voz amiga por un dispositivo. RUIN invierte esa confianza cuando la que recibe las instrucciones es Cassie.','cierre radio prototipo','gregory freddy','sb base');
add('ojos',2,1,'Los ojos de Roxy','roxy','Security Breach · Roxy Raceway',
'Tras un choque en la pista, Gregory usa los ojos de Roxy para mejorar a Freddy.',
'Gregory instala una cabeza de robot en el kart para hacerlo funcionar. Roxy se cruza en su camino y queda dañada. Sus ojos permiten a Freddy detectar objetos que estaban ocultos.',
'Cuando Cassie vuelve a la pista en RUIN, Roxy todavía busca a Gregory. Al escuchar la voz de Cassie se da cuenta de que se equivocó de persona.','aliado roxy','roxy gregory freddy','base raceway farewell');
add('vanny',2,1,'La máscara de Vanny','vanny','Security Breach · Azotea',
'Una figura con traje de conejo persigue a Gregory. Un final permite verle la cara.',
'En la ruta de la azotea, Gregory levanta la máscara y ve el rostro de Vanessa. La escena posterior muestra otra imagen de la guardia en lo alto del edificio en llamas.',
'La revelación ocurre en esa ruta. La imagen final, por sí sola, tampoco demuestra que existan dos Vanessas.','princesa codigo cuarta','vanny gregory','roof pq pq4');
add('abajo',2,1,'Burntrap despierta','burntrap','Security Breach · Ruta opcional',
'Bajo Roxy Raceway, una cápsula se abre y revela a un conejo deteriorado.',
'En esta ruta, Gregory y Freddy bajan a una pizzería enterrada. Burntrap intenta tomar el control de Freddy a través de los monitores. Una masa de cables, conocida como Tangle o Blob, lo arrastra fuera de plano.',
'Es un final jugable. Verlo en pantalla confirma su contenido, pero no establece que sea la ruta que conduce a RUIN.','identidad incendio princesa','burntrap freddy','burn scott');
add('princesa',2,2,'La salida de Princess Quest','quest','Security Breach · Tres arcades',
'La espada y los cómics de RUIN apuntan a que Gregory liberó a Vanessa.',
'Al completar las tres máquinas se ve la máscara de Vanny en el suelo. Gregory sale con la cabeza de Freddy y Vanessa los espera. En RUIN, una espada atraviesa la última máquina al usar la máscara y los dibujos de Gregory recrean otros finales.',
'La ausencia de un cómic equivalente de Princess Quest refuerza la lectura. Ninguna de estas pistas declara por sí sola que esta ruta sea la única válida.','vanny prototipo abajo','vanny gregory freddy','pq comparison comics');
add('identidad',2,3,'¿Quién es Burntrap?','burntrap','Security Breach · Cámara subterránea',
'¿Sobrevivió Afton o algo aprendió a parecerse a él?',
'El traje deteriorado recuerda a Springtrap. El subsuelo y la capacidad de copiar conductas hacen pensar en el Mimic. Ambas lecturas necesitan explicar qué cuerpo salió de la cápsula y cómo llegó hasta ahí.',
'Scott Cawthon habló de cambios en el papel de Burntrap durante el desarrollo. Eso no identifica a quien ocupa el traje.','incendio abajo copia regreso','burntrap springtrap mimic','burn scott sotm');
add('copia',2,2,'El Mimic bajo el disfraz','mimic','Lectura de la ruta de Burntrap',
'Una hipótesis propone que la máquina copiaba la apariencia de Springtrap.',
'El prototipo de Murray puede adaptarse a trajes distintos. Burntrap y el Mimic aparecen bajo el Pizzaplex, por lo que algunos jugadores interpretan la apariencia de Afton como otro disfraz.',
'Compartir lugar y capacidad no basta. Falta una escena que muestre la transformación o identifique las piezas de ambos cuerpos.','identidad taller voz','burntrap mimic','sotm burn end');
add('radio',3,1,'La llamada de auxilio','call','RUIN · Entrada principal',
'Cassie vuelve al Pizzaplex en ruinas para buscar a su amigo Gregory.',
'Una voz idéntica a la de Gregory pide ayuda. Cassie entra en el complejo cerrado y sigue las indicaciones que recibe por el Roxy-Talky. La voz conoce su nombre y dice estar atrapada bajo Roxy Raceway.',
'Lo comprobable al entrar es que Cassie oye la voz de su amigo. Saber quién la emite requiere llegar al final.','colapso mascara cuento voz','gregory cassie mimic','ruin ruines dlc end');
add('mascara',3,1,'La máscara V.A.N.N.I.','mask','RUIN · Mask Bot',
'Un robot entrega a Cassie la máscara que le da acceso a la red del edificio.',
'Con la máscara, Cassie ve otra capa del Pizzaplex y recibe instrucciones de Helpi. Ahora puede localizar nodos y desactivarlos. Help Wanted 2 vuelve a mostrar la entrega de la máscara desde la perspectiva del robot.',
'Las dos escenas comparten un momento concreto. Eso permite conectarlas sin imponer una fecha al resto de los minijuegos.','radio nodos padre','cassie mxes','dlc mask hw');
add('nodos',3,1,'El conejo de la red','mxes','RUIN · Nodos de seguridad',
'La entidad digital persigue a Cassie mientras ella desconecta la seguridad.',
'El conejo aparece cuando Cassie usa la máscara. Puede alertar a los animatrónicos de su posición. La voz del Roxy-Talky presenta la seguridad como un obstáculo para llegar a Gregory.',
'La forma de conejo recuerda a Glitchtrap, pero la función de M.X.E.S. se revela en el subsuelo. No conviene confundirlos solo por la silueta.','mascara bloqueo roxy','mxes cassie','dlc end');
add('roxy',3,1,'Roxy reconoce a Cassie','roxyruin','RUIN · Roxy Raceway',
'Roxanne recuerda el cumpleaños de Cassie. Ella debe desconectarla para seguir.',
'Cuando la reconoce, Roxy cambia de actitud y le habla de su fiesta. Es uno de los últimos obstáculos de seguridad que Cassie debe desactivar. La decisión parece dejar a su animatrónica favorita fuera de combate.',
'Roxy reaparece justo cuando Cassie descubre el engaño. El vínculo importa de nuevo después de los créditos.','ojos voz destino nodos','roxy cassie','farewell end');
add('colapso',3,3,'¿Qué destruyó el Pizzaplex?','race','Entre Security Breach y RUIN',
'La prensa local habla de un terremoto. El origen de los daños bajo el edificio queda abierto.',
'Cassie encuentra letreros de cierre y un edificio hundido. Un periódico atribuye el desastre a un terremoto. Las ruinas del subsuelo y el paso de una gran criatura por el complejo han dado lugar a otras interpretaciones.',
'El estado del edificio no demuestra que la batalla contra Burntrap haya sucedido. Para identificar la causa faltaría ver el derrumbe o encontrar un testimonio directo.','abajo princesa radio','cassie burntrap','dlc ruin burn');
add('prototipo',3,3,'¿Es el mismo Freddy?','ruins','RUIN · Fazer Blast',
'Un cuerpo de Freddy sin cabeza persigue a Cassie. En un pie se lee PROTOTYPE.',
'La falta de cabeza encaja con la huida de Princess Quest, en la que Gregory se llevó solo esa parte de Freddy. La inscripción del pie y el estado del compartimento admiten una segunda lectura.',
'Un cuerpo parecido no ofrece un número de serie que enlace de forma inequívoca a los dos Freddys.','princesa aliado','freddy cassie','comparison pq comics');
add('cuarta',3,1,'La cuarta máquina','pqfour','Help Wanted 2 · Princess Quest IV',
'En otro final, una Vanny gigantesca toma a Glitchtrap entre sus dedos.',
'La ruta de Princess Quest IV culmina con la entrega de una pequeña figura del conejo digital a Vanny. Ella la aplasta y se despide. La escena retoma la imagen de la lucha contra el programa de Help Wanted.',
'Es un desenlace alternativo de Help Wanted 2. Se agrupa con la entrega de la máscara por su conexión temática, sin asignarle un lugar exacto en la noche de Cassie.','codigo mascara princesa','vanny','pq4 hw');
add('padre',3,2,'El padre de Cassie y Mask Bot','arcade','Help Wanted 2 · Ruta de Faztron',
'El trabajo de su papá y los recuerdos de Bonnie dan pie a una teoría sobre el jugador.',
'Cassie recuerda la herramienta de su padre y su afición por Bonnie. En Help Wanted 2 aparecen una máscara de Bonnie y una perspectiva ligada al robot que entrega el visor a Cassie. Una lectura popular pone al técnico en el lugar del jugador.',
'La entrega de la máscara sí se ve. Identificar al jugador como el padre de Cassie exige interpretar las pistas personales.','mascara princesa','cassie','mask pq4 dlc');
add('cuento',4,1,'El cuento de Candy Cadet','candy','RUIN · Pizzería enterrada',
'Un monstruo encerrado aprende una canción de cuna para que un niño abra la puerta.',
'Con las monedas suficientes, Candy Cadet cuenta la historia de una madre que encerró a un monstruo en el sótano. La criatura oyó la canción que ella cantaba y luego la repitió cuando el niño estaba solo.',
'El cuento anticipa el mecanismo del engaño. La prueba de quién habla por el Roxy-Talky llega al abrir la habitación.','radio voz','mimic cassie','candy end');
add('bloqueo',4,1,'Se apaga M.X.E.S.','nodes','RUIN · Capítulo 9',
'Cassie desconecta la última barrera digital que mantiene al Mimic aislado.',
'Cassie atraviesa el obstáculo de concreto y apaga el sistema. La entidad digital es absorbida por la máquina. Por fin puede llegar al lugar de donde sale la voz.',
'En la ruta del ascensor se explica la función de M.X.E.S. El sistema que impedía el rescate también impedía salir a la criatura.','nodos voz ascensor','cassie mxes mimic','dlc end');
add('voz',4,1,'El falso Gregory','mimic','RUIN · La habitación sellada',
'The Mimic usó la voz de Gregory para que Cassie lo liberara.',
'En lugar de su amigo, Cassie encuentra un endoesqueleto. Lo oye hablar como Gregory y ve el comunicador que usó para guiarla. Roxy se interpone y Cassie echa a correr. Otra transmisión le dice que Gregory nunca estuvo atrapado allí.',
'La revelación resuelve la llamada de auxilio. No autentica automáticamente cada palabra que se oye más tarde en el ascensor.','radio bloqueo cuento ascensor','mimic gregory cassie roxy','choice end guide sotm');
add('ascensor',4,3,'¿Quién hizo caer el ascensor?','elevator','RUIN · Final del ascensor',
'Una voz explica que no pueden arriesgarse a que los sigan. La cabina cae.',
'Tras la huida, una voz que suena como Gregory explica el encierro del Mimic. Se oye una interferencia y el mensaje se vuelve amenazante. La cabina se precipita y la imagen se corta.',
'No vemos a nadie accionar un mecanismo. La hipótesis de Gregory y la de otra suplantación explican el mismo audio de maneras distintas.','interferencia destino voz','gregory mimic cassie','crash end guide');
add('interferencia',4,2,'Una segunda imitación','retreat','RUIN · Intercomunicador',
'El ruido en el altavoz podría marcar el momento en que el Mimic vuelve a intervenir.',
'Quienes defienden esta hipótesis señalan la interrupción de la señal y el brusco cambio de tono. El Mimic ya demostró que puede engañar a Cassie. Otra lectura es que Gregory tomó una decisión desesperada para evitar que lo siguieran.',
'Una interferencia también puede ser un fallo de la transmisión. El sonido no identifica por sí mismo al hablante.','ascensor voz','gregory mimic','crash end guide');
add('destino',4,3,'¿Sobrevivió Cassie?','cassie','RUIN · Después de los créditos',
'Roxy llama a Cassie tras la caída, pero nunca escuchamos la respuesta.',
'La voz de Roxy se oye en la oscuridad. Sugiere que siguió buscando a su amiga. La cámara no vuelve a mostrar el interior del ascensor, así que no sabemos en qué estado quedó Cassie.',
'La voz es una pista sobre Roxy. No es una confirmación de que Cassie esté consciente ni de que haya salido del Pizzaplex.','roxy ascensor rutas','cassie roxy','crash end guide');
add('rutas',4,1,'Otras dos salidas','deep','RUIN · Finales alternativos',
'La sala del Scooper y el recorte de Freddy llevan a desenlaces distintos.',
'En una ruta, la máquina conocida como Scooper atrapa al Mimic disfrazado. En otra, Cassie usa la máscara junto a un recorte de Freddy y ve una colina soleada con Gregory y Helpi mientras se oye su respiración.',
'Los tres desenlaces son alternativas jugables. El juego no muestra que sucedan uno después del otro.','destino ascensor voz','cassie mimic gregory','choice guide end');
const profiles=[
['gregory','Gregory','gregory','Protagonista · Security Breach','El niño que se quedó después del cierre.','Para escapar, depende del Fazwatch y de la ayuda de Freddy. En RUIN su voz vuelve a ser una guía, esta vez para Cassie. La diferencia decisiva es quién tiene el comunicador.','cierre aliado radio voz ascensor','sb end'],
['cassie','Cassie','cassie','Protagonista · RUIN','La amiga que regresó para rescatar a Gregory.','Con una Faz-Wrench y la máscara de V.A.N.N.I., Cassie puede atravesar el Pizzaplex en ruinas. Confía en la voz de su amigo más que en un sistema que intenta detenerla. Su vínculo con Roxy le da una oportunidad para escapar.','radio mascara roxy destino padre colapso','ruin end'],
['freddy','Glamrock Freddy','freddy','Animatrónico · Security Breach','El único miembro de la banda que protege a Gregory durante la noche.','Su compartimento sirve de escondite y su batería limita el tiempo que puede ayudar al niño. Los desenlaces cambian qué parte de Freddy logra salir. Por eso un cuerpo sin cabeza en RUIN es una pista importante.','aliado ojos abajo princesa prototipo','sb pq comics'],
['mimic','The Mimic','mimic','Endoesqueleto · RUIN','El imitador que convirtió una petición de ayuda en una trampa.','El prototipo del taller de Murray podía adoptar personajes distintos. Bajo el Pizzaplex, un endoesqueleto copia la voz de Gregory. Su capacidad para imitar explica el engaño a Cassie, pero no resuelve por sí sola la identidad de Burntrap.','taller cuento voz copia interferencia','sotm end'],
['springtrap','Springtrap','springtrap','William Afton · FNAF 3','El hombre que quedó atrapado en Spring Bonnie.','Afton sobrevive al fuego de Fazbear’s Fright y reaparece con el aspecto apodado Scraptrap en Pizzeria Simulator. Su rastro físico se pierde en el incendio de Henry.','traje atraccion incendio regreso','spr sl pizza'],
['burntrap','Burntrap','burntrap','Animatrónico · Ruta alternativa','El conejo que sale de una cápsula bajo el Pizzaplex.','Intenta controlar a Glamrock Freddy y una maraña de cables se lo lleva. El parecido con Springtrap sostiene una lectura. La tecnología de imitación permite otra. El juego deja sin confirmar su identidad y el destino posterior del cuerpo.','abajo identidad copia','burn scott'],
['vanny','Vanessa y Vanny','vanny','Seguridad · Security Breach','Una guardia, una máscara y dos rutas que dan pistas distintas.','Vanessa busca a Gregory durante el cierre. Una mujer vestida de conejo también lo persigue. La azotea revela un rostro, mientras que Princess Quest asocia el abandono de la máscara con la salida de Vanessa.','vanny princesa codigo cuarta','roof pq pq4'],
['roxy','Roxanne Wolf','roxy','Animatrónica · Roxy Raceway','Persigue a Gregory, pero protege a Cassie.','Roxy recuerda detalles del cumpleaños de Cassie y acude en su ayuda cuando el Mimic la acorrala. En una de las rutas, su voz es la última pista que queda después de la caída.','ojos roxy voz destino','farewell end'],
['mxes','M.X.E.S.','mxes','Sistema de seguridad · RUIN','El guardián digital que parecía el enemigo.','Su avatar de conejo aparece en la red de la máscara. El sistema intenta mantener al Mimic encerrado, mientras la voz de Gregory convence a Cassie de que debe desconectarlo.','nodos bloqueo voz','dlc end']
].map(([id,title,img,tag,short,detail,links,refs])=>({id:'p-'+id,title,img,tag,short,detail,links:links.split(' '),refs:refs.split(' '),profile:true}));
const cases=[
{title:'La voz de Gregory',question:'¿Quién imitaba a Gregory?',answer:'The Mimic. La voz familiar hizo que Cassie desactivara las barreras que lo mantenían encerrado. La habitación sellada revela el engaño.',nodes:['radio','cuento','bloqueo','voz','ascensor'],labels:['La llamada','La canción','M.X.E.S.','The Mimic','El ascensor']},
{title:'Springtrap y Burntrap',question:'¿Qué pasó con Springtrap?',answer:'Afton sobrevivió al primer incendio y volvió como Scraptrap. Henry lo atrapó en un segundo incendio. El parecido con Burntrap no prueba que regresara.',nodes:['traje','atraccion','incendio','identidad','copia'],labels:['Spring Bonnie','El primer fuego','La trampa de Henry','¿Es Burntrap?','Otra hipótesis']},
{title:'El destino de Cassie',question:'¿Quién dejó caer a Cassie?',answer:'La cabina cae después de un mensaje con la voz de Gregory. Pudo ser él o una nueva imitación. No se ve a quien provoca la caída. Roxy llama a Cassie después de los créditos.',nodes:['roxy','voz','interferencia','ascensor','destino'],labels:['Roxy la reconoce','La imitación','La interferencia','La caída','¿Sigue viva?']},
{title:'El final de Security Breach',question:'¿Qué ruta conduce a RUIN?',answer:'Princess Quest encaja con los dibujos de Gregory y la espada que atraviesa la máquina. El cuerpo sin cabeza aporta otro indicio, aunque la inscripción de su pie complica la identificación.',nodes:['vanny','abajo','prototipo','princesa','mascara'],labels:['La máscara de Vanny','Ruta alternativa','Freddy sin cabeza','Princess Quest','Otra máscara']}
];
const news=[
['Pista oficial','11 DIC 2026','El guiño de Steel Wool','Al recordar los cinco años de Security Breach, el estudio bromeó con la idea de hacer otro. En agosto había publicado un video con Vanny y un aparente “2” en un ojo.','Los mensajes son del estudio. No dan un título definitivo, una fecha ni una sinopsis que retome el ascensor de Cassie.','post teaser vanny2','vanny'],
['Anuncio oficial','07 DIC 2026','Five Laps at Freddy’s cambia de rumbo','ScottGames comunicó la cancelación de la versión actual de su proyecto de carreras. Expresó la intención de retomarlo después de los juegos en curso.','No se fijó una fecha para su regreso. El anuncio tampoco enlaza este proyecto con el desenlace de RUIN.','laps laps2','race'],
['Especulación','08 AGO 2026','¿Security Breach 2 o un DLC de RUIN?','Parte de la comunidad interpreta el fotograma de Vanny como un avance de una secuela directa. También circula la idea de volver al Pizzaplex en otra expansión.','Las fuentes revisadas no establecen que el próximo juego siga a Cassie, ni confirman otra expansión. Un nombre usado por fans no equivale al título anunciado.','vanny2 teaser updates','hunt'],
['Especulación','08 AGO 2026','El “2” de Mega Cat Studios','Un avance con animatrónicos pequeños recordó a muchos jugadores el estilo de FNAF World. Es una pista de un proyecto distinto al de Steel Wool.','La interpretación de ese avance como FNAF World 2 no aporta información sobre la historia de Gregory.','world','band'],
['Anuncio oficial','20 MAY 2026','Secret of the Mimic en realidad virtual','Steel Wool anunció la llegada a Steam VR después de estrenar la versión de PS VR2 en abril. El juego original salió el 13 de junio de 2025.','La aventura de Murray explora el origen del prototipo. Estas versiones no avanzan la historia posterior a la caída del ascensor.','vr updates sotmdate sotm','workshop']
];
const imageCredits=[["candy", "Fnaf SB Ruined Candy Cadet - Download Free 3D model by skylajade69 [359cb9e] - Sketchfab", "https://sketchfab.com/3d-models/fnaf-sb-ruined-candy-cadet-359cb9e15bc0445192131b9e3c040523"], ["cassie", "Unveiling the Mystery of FNAF's Enigmatic Cassie Character", "https://en.hocmarketing.org/unveiling-the-mystery-of-fnafs-enigmatic-cassie-character-136872"], ["elevator", "All ‘Five Nights at Freddy’s: Security Breach Ruin’ Endings, Explained", "https://wegotthiscovered.com/gaming/all-five-nights-at-freddys-security-breach-ruin-endings-explained/"], ["together", "Play Five Nights at Freddy's: Security Breach | Xbox Cloud Gaming on  Xbox.com", "https://www.xbox.com/en-us/play/games/five-nights-at-freddy%27s-security-breach/9nmp8kfrtncd"], ["gregory", "Gregory (FNaF) Fan Casting", "https://www.mycast.io/talent/gregory-fnaf"], ["nodes", "FNAF Security Breach Ruin: el DLC que vuelve a cambiarlo todo - Softonic", "https://www.softonic.com/articulos/fnaf-security-breach-ruin-el-dlc-que-vuelve-a-cambiarlo-todo"], ["mimic", "Mimic Eye Emissive Restoration Mod for Five Nights at Freddy's Security Breach | FNaF: SB Mods", "https://gamebanana.com/mods/533835"], ["mxes", "FNaF Character of the Day! (@FNaFOTD) on X", "https://x.com/FNaFOTD/status/1704118143461839097"], ["mall", "『Five Nights at Freddy’s: Security Breach』のゲームプレイを初公開！ – PlayStation.Blog 日本語", "https://blog.ja.playstation.com/2021/02/26/20210226-fnafsb/"], ["quest", "Steam Community :: Guide :: Five Nights at Freddy's: Security Breach | Guía de Logros", "https://steamcommunity.com/sharedfiles/filedetails/?id=3053464518"], ["call", "Ruin DLC pre FNAF: Security Breach prvým trailerom odhaľuje rozpadajúce sa prostredie Pizzaplexu a tajomný príbeh  | Sector.sk", "https://www.sector.sk/novinka/288526/ruin-dlc-pre-fnaf-security-breach-prvym-trailerom-odhaluje-rozpadajuce-sa-prostredie-pizzaplexu-a-tajomny-pribeh.htm"], ["vanny", "\"Markiplier\" Five Nights at Freddy's: Security Breach - Part 7 (Episodio de TV 2021) - IMDb", "https://www.imdb.com/es/title/tt16590484/"], ["hunt", "Five Nights at Freddy's: Security Breach - All Glitches Guide", "https://gameplay.tips/guides/five-nights-at-freddys-security-breach-all-glitches-guide.html"], ["roxyruin", "Game Jolt - Share your creations", "https://gamejolt.com/p/some-discussion-on-fnaf-security-breach-ruin-dlc-spoilers-duh-zkk8ni8h"], ["freddy", "Steam Community :: Five Nights at Freddy's: Security Breach", "https://steamcommunity.com/app/747660/screenshots/"], ["burntrap", "FNAF Security Breach - Final Boss Stage", "https://rumble.com/v2pi3hu-fnaf-security-breach-final-boss-stage.html"], ["springtrap", "Five Nights at Freddy's 3 review | PC Gamer", "https://www.pcgamer.com/five-nights-at-freddys-3-review/"], ["afton", "Steam · Five Nights at Freddy's 3", "https://store.steampowered.com/app/354140/"], ["horror", "Steam · Five Nights at Freddy's 3", "https://store.steampowered.com/app/354140/"], ["office", "Steam · Five Nights at Freddy's", "https://store.steampowered.com/app/319510/"], ["band", "Steam · Five Nights at Freddy's", "https://store.steampowered.com/app/319510/"], ["old", "Steam · Five Nights at Freddy's", "https://store.steampowered.com/app/319510/"], ["vent", "Steam · FIVE NIGHTS AT FREDDY'S: HELP WANTED", "https://store.steampowered.com/app/732690/"], ["workshop", "Steam · Five Nights at Freddy's: Secret of the Mimic", "https://store.steampowered.com/app/2215390/"], ["ruins", "Steam · Five Nights at Freddy's: Security Breach - Ruin", "https://store.steampowered.com/app/1924720/"], ["deep", "Steam · Five Nights at Freddy's: Security Breach - Ruin", "https://store.steampowered.com/app/1924720/"], ["race", "Steam · Five Nights at Freddy's: Security Breach - Ruin", "https://store.steampowered.com/app/1924720/"], ["roxy", "Steam · Five Nights at Freddy's: Help Wanted 2", "https://store.steampowered.com/app/2287520/"], ["bot", "Steam · Five Nights at Freddy's: Security Breach", "https://store.steampowered.com/app/747660/"], ["fire", "Steam Community :: Freddy Fazbear's Pizzeria Simulator", "https://steamcommunity.com/app/738060/screenshots/"], ["mask", "Mask Bot + Mask + animations - Download Free 3D model by Jakss™ (@jakss) [3751125] - Sketchfab", "https://sketchfab.com/3d-models/mask-bot-mask-animations-3751125407aa41f0a5cc2459e1c45c76"], ["retreat", "Steam · Five Nights at Freddy's: Security Breach - Ruin", "https://store.steampowered.com/app/1924720/"], ["arcade", "Steam · Five Nights at Freddy's: Help Wanted 2", "https://store.steampowered.com/app/2287520/"], ["toy", "Steam · Five Nights at Freddy's 2", "https://store.steampowered.com/app/332800/"], ["turno", "Steam · Five Nights at Freddy's", "https://store.steampowered.com/app/319510/"], ["location", "Steam · Five Nights at Freddy's: Sister Location", "https://store.steampowered.com/app/506610/"], ["pqfour", "Steam · Five Nights at Freddy's: Help Wanted 2", "https://store.steampowered.com/app/2287520/"]];

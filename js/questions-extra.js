(function (global) {
  'use strict';

  /**
   * Expanded curated Spanish question bank (adds 3+ fresh questions per letter for every bracket,
   * bringing each of the 7 brackets to 5+ distinct questions per letter — 945+ total clues).
   */
  const EXTRA_QUESTIONS = {
    '4-6': {
      A: [
        { matchType: 'starts', answer: 'árbol', aliases: ['arbolito'], clue: 'Planta gigante con tronco de madera y muchas hojas verdes donde viven los pájaros.' },
        { matchType: 'starts', answer: 'azul', aliases: [], clue: 'Color del cielo despejado durante el día y del mar.' },
        { matchType: 'starts', answer: 'anillo', aliases: ['anillito'], clue: 'Joya pequeña y redonda que nos ponemos en un dedo.' }
      ],
      B: [
        { matchType: 'starts', answer: 'barco', aliases: ['barquito'], clue: 'Vehículo que flota y navega sobre el agua del mar o de los ríos.' },
        { matchType: 'starts', answer: 'boca', aliases: ['boquita'], clue: 'Parte de la cara por donde comemos, hablamos y sonreímos.' },
        { matchType: 'starts', answer: 'bota', aliases: ['botas'], clue: 'Zapato alto que cubre el pie y el tobillo para saltar en charcos.' }
      ],
      C: [
        { matchType: 'starts', answer: 'coche', aliases: ['auto', 'carro'], clue: 'Vehículo con cuatro ruedas y volante que conduce mamá o papá por la carretera.' },
        { matchType: 'starts', answer: 'conejo', aliases: ['conejito'], clue: 'Animal peludo con orejas muy largas al que le encantan las zanahorias.' },
        { matchType: 'starts', answer: 'cama', aliases: ['camita'], clue: 'Mueble blandito con almohada y sábanas donde dormimos por la noche.' }
      ],
      D: [
        { matchType: 'starts', answer: 'dedo', aliases: ['dedos', 'dedito'], clue: 'Cada una de las cinco puntitas que tenemos en cada mano y en cada pie.' },
        { matchType: 'starts', answer: 'dado', aliases: ['dados'], clue: 'Cubito con puntitos del uno al seis que tiramos en los juegos de mesa.' },
        { matchType: 'starts', answer: 'ducha', aliases: [], clue: 'Lugar del baño donde cae agua calentita desde arriba para lavarnos.' }
      ],
      E: [
        { matchType: 'starts', answer: 'escalera', aliases: ['escaleras'], clue: 'Serie de peldaños que subimos y bajamos para ir de un piso a otro.' },
        { matchType: 'starts', answer: 'escoba', aliases: [], clue: 'Palo largo con pelos abajo que sirve para barrer el suelo.' },
        { matchType: 'starts', answer: 'erizo', aliases: [], clue: 'Animalito pequeño que tiene la espalda cubierta de púas pinchudas.' }
      ],
      F: [
        { matchType: 'starts', answer: 'fuego', aliases: ['fueguito'], clue: 'Llama naranja y muy caliente que quema si la tocamos y da calor en la chimenea.' },
        { matchType: 'starts', answer: 'foca', aliases: [], clue: 'Animal marino con bigotes y aletas al que le gusta jugar con pelotas.' },
        { matchType: 'starts', answer: 'fútbol', aliases: [], clue: 'Deporte en el que dos equipos patean un balón para meter goles.' }
      ],
      G: [
        { matchType: 'starts', answer: 'gallina', aliases: [], clue: 'Ave de la granja que cacarea y pone los huevos que comemos.' },
        { matchType: 'starts', answer: 'gorro', aliases: ['gorra'], clue: 'Prenda que nos ponemos en la cabeza para abrigarnos del frío.' },
        { matchType: 'starts', answer: 'gafas', aliases: ['lentes', 'anteojos'], clue: 'Objeto con dos cristales que se apoya en la nariz para ver mejor o proteger del sol.' }
      ],
      H: [
        { matchType: 'starts', answer: 'huevo', aliases: ['huevos', 'huevito'], clue: 'Alimento ovalado de cáscara blanca o marrón que ponen las gallinas.' },
        { matchType: 'starts', answer: 'hoja', aliases: ['hojas', 'hojita'], clue: 'Parte verde y plana que crece en las ramas de los árboles y cae en otoño.' },
        { matchType: 'starts', answer: 'hueso', aliases: ['huesito'], clue: 'Parte dura de color blanco que les encanta morder a los perros.' }
      ],
      I: [
        { matchType: 'starts', answer: 'indio', aliases: [], clue: 'Personaje de los cuentos antiguos que vivía en tiendas cónicas y llevaba plumas.' },
        { matchType: 'starts', answer: 'iguana', aliases: [], clue: 'Lagarto verde grande con cola larga que toma el sol en las ramas.' },
        { matchType: 'starts', answer: 'iglesia', aliases: [], clue: 'Edificio antiguo con campanario y campanas grandes en la plaza del pueblo.' }
      ],
      J: [
        { matchType: 'starts', answer: 'juguete', aliases: ['juguetes'], clue: 'Objeto divertido como un peluche o un camión con el que jugamos.' },
        { matchType: 'starts', answer: 'jardín', aliases: [], clue: 'Espacio con césped, flores y plantas junto a una casa.' },
        { matchType: 'starts', answer: 'jamón', aliases: [], clue: 'Comida rosita y salada que ponemos dentro del bocadillo.' }
      ],
      K: [
        { matchType: 'starts', answer: 'ketchup', aliases: ['cátsup'], clue: 'Salsa roja de tomate que echamos a las patatas fritas y hamburguesas.' },
        { matchType: 'starts', answer: 'kimono', aliases: [], clue: 'Túnica larga y bonita con cinturón ancho que se viste en Japón.' },
        { matchType: 'starts', answer: 'kart', aliases: [], clue: 'Cochecito de carreras pequeñito y pegado al suelo para circuitos.' }
      ],
      L: [
        { matchType: 'starts', answer: 'lápiz', aliases: ['lapicero'], clue: 'Palito de madera con punta gris que usamos para dibujar y escribir.' },
        { matchType: 'starts', answer: 'libro', aliases: ['librito'], clue: 'Objeto con muchas páginas llenas de cuentos y dibujos para leer.' },
        { matchType: 'starts', answer: 'leche', aliases: ['lechita'], clue: 'Bebida blanca y nutritiva que nos da la vaca y tomamos en el desayuno.' }
      ],
      M: [
        { matchType: 'starts', answer: 'mono', aliases: ['monito'], clue: 'Animal muy travieso de la selva que salta de rama en rama y come plátanos.' },
        { matchType: 'starts', answer: 'mesa', aliases: ['mesita'], clue: 'Mueble con tablero plano y patas donde ponemos los platos para cenar.' },
        { matchType: 'starts', answer: 'mano', aliases: ['manita', 'manos'], clue: 'Parte al final del brazo con cinco dedos que sirve para saludar y agarrar.' }
      ],
      N: [
        { matchType: 'starts', answer: 'naranja', aliases: [], clue: 'Fruta redonda y jugosa con la que hacemos zumo por la mañana.' },
        { matchType: 'starts', answer: 'nieve', aliases: [], clue: 'Copitos blancos y helados que caen del cielo en invierno para hacer muñecos.' },
        { matchType: 'starts', answer: 'niño', aliases: ['niña'], clue: 'Persona pequeñita que va al colegio y le encanta jugar en el parque.' }
      ],
      'Ñ': [
        { matchType: 'contains', answer: 'baño', aliases: ['bañera'], clue: 'Habitación de casa donde nos lavamos los dientes y nos damos una ducha.' },
        { matchType: 'contains', answer: 'uña', aliases: ['uñas'], clue: 'Lámina dura que crece en la puntita de cada dedo.' },
        { matchType: 'contains', answer: 'pañuelo', aliases: [], clue: 'Trocito de papel o tela suave que usamos para sonarnos la nariz.' }
      ],
      O: [
        { matchType: 'starts', answer: 'ojo', aliases: ['ojos', 'ojito'], clue: 'Parte de la cara que abrimos al despertar y usamos para mirar todo.' },
        { matchType: 'starts', answer: 'oreja', aliases: ['orejas', 'orejita'], clue: 'Parte que tenemos a los dos lados de la cabeza y nos ayuda a escuchar.' },
        { matchType: 'starts', answer: 'ola', aliases: ['olas'], clue: 'Montaña de agua que sube y baja en la playa y nos moja los pies.' }
      ],
      P: [
        { matchType: 'starts', answer: 'pato', aliases: ['patito'], clue: 'Ave amarilla o blanca con pico ancho que nada en el estanque y dice cuac.' },
        { matchType: 'starts', answer: 'plátano', aliases: ['banana'], clue: 'Fruta larga, curva y amarilla que se pela antes de comer y adoran los monos.' },
        { matchType: 'starts', answer: 'puerta', aliases: ['puertita'], clue: 'Entrada de madera que abrimos y cerramos para pasar a una habitación.' }
      ],
      Q: [
        { matchType: 'contains', answer: 'barquito', aliases: [], clue: 'Nave pequeña de papel o madera que flota en la bañera.' },
        { matchType: 'contains', answer: 'mosquito', aliases: [], clue: 'Bichito volador diminuto que hace zumbido y pica en verano.' },
        { matchType: 'contains', answer: 'esquina', aliases: [], clue: 'Rincón donde se juntan dos paredes o dos calles.' }
      ],
      R: [
        { matchType: 'starts', answer: 'rojo', aliases: ['roja'], clue: 'Color brillante de las fresas, los tomates y los camiones de bomberos.' },
        { matchType: 'starts', answer: 'regalo', aliases: ['regalito'], clue: 'Caja envuelta con papel bonito y lazo que recibimos en nuestro cumpleaños.' },
        { matchType: 'starts', answer: 'rueda', aliases: ['ruedas'], clue: 'Pieza redonda que gira para que los coches y bicis puedan rodar.' }
      ],
      S: [
        { matchType: 'starts', answer: 'serpiente', aliases: ['culebra'], clue: 'Animal muy largo sin patas que se arrastra por el suelo y dice sss.' },
        { matchType: 'starts', answer: 'sopa', aliases: ['sopita'], clue: 'Comida calentita con caldo y fideos que se toma con cuchara.' },
        { matchType: 'starts', answer: 'sombrero', aliases: [], clue: 'Prenda con ala ancha que se coloca en la cabeza para proteger del sol.' }
      ],
      T: [
        { matchType: 'starts', answer: 'tigre', aliases: [], clue: 'Felino grande de color naranja con rayas negras que vive en la selva.' },
        { matchType: 'starts', answer: 'tomate', aliases: [], clue: 'Fruto redondo y rojo que usamos en ensaladas y en la salsa de la pizza.' },
        { matchType: 'starts', answer: 'tambor', aliases: [], clue: 'Instrumento redondo que hace pum pum cuando lo golpeas con palillos.' }
      ],
      U: [
        { matchType: 'starts', answer: 'uno', aliases: ['1'], clue: 'Primer número que decimos cuando empezamos a contar.' },
        { matchType: 'contains', answer: 'pulpo', aliases: [], clue: 'Animal del mar con cabeza redonda y ocho brazos largos con ventosas.' },
        { matchType: 'contains', answer: 'cuchara', aliases: ['cucharita'], clue: 'Cubierto con forma honda que usamos para comer yogur o sopa.' }
      ],
      V: [
        { matchType: 'starts', answer: 'vaso', aliases: ['vasito'], clue: 'Recipiente que llenamos de agua o leche para beber.' },
        { matchType: 'starts', answer: 'verde', aliases: [], clue: 'Color de la hierba del parque, las ranas y las hojas de los árboles.' },
        { matchType: 'starts', answer: 'vela', aliases: ['velita'], clue: 'Palito de cera con llamita que soplamos encima de la tarta de cumpleaños.' }
      ],
      W: [
        { matchType: 'contains', answer: 'clown', aliases: [], clue: 'Palabra en inglés muy usada en el circo para llamar al payaso.' },
        { matchType: 'starts', answer: 'wafle', aliases: ['gofre', 'waffle'], clue: 'Masa dulce y calentita con cuadritos a la que se echa chocolate o nata.' },
        { matchType: 'contains', answer: 'show', aliases: [], clue: 'Espectáculo divertido con música, magia o bailes sobre un escenario.' }
      ],
      X: [
        { matchType: 'contains', answer: 'boxeo', aliases: [], clue: 'Deporte en el que dos personas se ponen guantes grandes acolchados en un ring.' },
        { matchType: 'contains', answer: 'galaxia', aliases: [], clue: 'Lugar gigantesco del espacio lleno de millones de estrellas brillantes.' },
        { matchType: 'contains', answer: 'excursión', aliases: [], clue: 'Paseo especial en autobús con la clase para visitar el campo o una granja.' }
      ],
      Y: [
        { matchType: 'starts', answer: 'yoyo', aliases: ['yoyó'], clue: 'Juguete redondo atado a una cuerda que sube y baja en la mano.' },
        { matchType: 'contains', answer: 'playa', aliases: [], clue: 'Lugar junto al mar con arena donde hacemos castillos en verano.' },
        { matchType: 'contains', answer: 'rayo', aliases: [], clue: 'Luz brillante con forma de zigzag que cae del cielo en una tormenta.' }
      ],
      Z: [
        { matchType: 'starts', answer: 'zumo', aliases: ['jugo'], clue: 'Bebida dulce y fresca que sale al exprimir naranjas u otras frutas.' },
        { matchType: 'contains', answer: 'taza', aliases: ['tacita'], clue: 'Recipiente con asa donde tomamos el desayuno calentito.' },
        { matchType: 'contains', answer: 'corazón', aliases: [], clue: 'Parte dentro del pecho que late bum bum y dibujamos cuando queremos a alguien.' }
      ]
    },

    '7-9': {
      A: [
        { matchType: 'starts', answer: 'acuario', aliases: [], clue: 'Edificio o tanque gigante de cristal donde nadan peces, rayas y tiburones.' },
        { matchType: 'starts', answer: 'ambulancia', aliases: [], clue: 'Vehículo con sirena y luces que lleva rápido a las personas al hospital.' },
        { matchType: 'starts', answer: 'alfombra', aliases: [], clue: 'Tejido grueso que se coloca en el suelo para decorarlo y no pisar frío.' }
      ],
      B: [
        { matchType: 'starts', answer: 'baloncesto', aliases: ['básquet', 'basket'], clue: 'Deporte de equipo en el que se bota el balón para encestarlo en una canasta.' },
        { matchType: 'starts', answer: 'bombero', aliases: ['bombera'], clue: 'Profesional valiente con casco y manguera que apaga incendios y rescata personas.' },
        { matchType: 'starts', answer: 'bosque', aliases: [], clue: 'Gran terreno natural poblado por muchísimos árboles, arbustos y animales.' }
      ],
      C: [
        { matchType: 'starts', answer: 'cocodrilo', aliases: [], clue: 'Reptil enorme de piel escamosa y boca llena de dientes que vive en ríos tropicales.' },
        { matchType: 'starts', answer: 'calendario', aliases: [], clue: 'Cuadro o libreta donde aparecen ordenados todos los meses y días del año.' },
        { matchType: 'starts', answer: 'cometa', aliases: [], clue: 'Juguete de tela ligera que vuela atado a un hilo cuando hace viento.' }
      ],
      D: [
        { matchType: 'starts', answer: 'dragón', aliases: [], clue: 'Criatura fantástica gigante con alas y escamas que lanza fuego por la boca.' },
        { matchType: 'starts', answer: 'domingo', aliases: [], clue: 'Último día de la semana que forma parte del fin de semana.' },
        { matchType: 'starts', answer: 'dentista', aliases: [], clue: 'Médico especialista que revisa y cuida nuestros dientes y muelas.' }
      ],
      E: [
        { matchType: 'starts', answer: 'escudo', aliases: [], clue: 'Pieza dura que llevaban los caballeros antiguos en el brazo para protegerse.' },
        { matchType: 'starts', answer: 'equilibrio', aliases: [], clue: 'Habilidad de mantenerse de pie sobre una cuerda o en bici sin caerse.' },
        { matchType: 'starts', answer: 'estadio', aliases: [], clue: 'Recinto enorme con gradas donde miles de personas ven partidos de fútbol.' }
      ],
      F: [
        { matchType: 'starts', answer: 'farmacia', aliases: [], clue: 'Tienda con una cruz verde luminosa donde se compran medicinas.' },
        { matchType: 'starts', answer: 'fantasma', aliases: [], clue: 'Personaje blanco y transparente de las historias de miedo que atraviesa paredes.' },
        { matchType: 'starts', answer: 'flamenco', aliases: [], clue: 'Ave alta de color rosado que suele descansar apoyada sobre una sola pata.' }
      ],
      G: [
        { matchType: 'starts', answer: 'glaciar', aliases: [], clue: 'Río gigante de hielo muy antiguo que baja despacio por montañas heladas.' },
        { matchType: 'starts', answer: 'gorila', aliases: [], clue: 'Simio africano muy grande y fuerte de pelo oscuro que vive en la selva.' },
        { matchType: 'starts', answer: 'granizo', aliases: [], clue: 'Bolitas de hielo que caen desde las nubes durante una tormenta fuerte.' }
      ],
      H: [
        { matchType: 'starts', answer: 'héroe', aliases: ['heroína'], clue: 'Personaje valiente que ayuda a los demás y realiza grandes hazañas.' },
        { matchType: 'starts', answer: 'huerto', aliases: ['huerta'], clue: 'Terreno pequeño donde se plantan tomates, lechugas y otras verduras.' },
        { matchType: 'starts', answer: 'huella', aliases: ['huellas'], clue: 'Marca que dejan las patas de un animal o unos zapatos en la arena o el barro.' }
      ],
      I: [
        { matchType: 'starts', answer: 'iceberg', aliases: [], clue: 'Enorme bloque de hielo flotando en el mar cuya mayor parte está bajo el agua.' },
        { matchType: 'starts', answer: 'incendio', aliases: [], clue: 'Fuego grande y peligroso que quema un bosque o un edificio.' },
        { matchType: 'starts', answer: 'insecto', aliases: ['insectos'], clue: 'Animal pequeño con seis patas y antenas, como la mariquita o el saltamontes.' }
      ],
      J: [
        { matchType: 'starts', answer: 'jinete', aliases: [], clue: 'Persona que sabe montar y dirigir muy bien a un caballo.' },
        { matchType: 'starts', answer: 'joya', aliases: ['joyas'], clue: 'Objeto precioso de oro o diamantes que guardan los piratas en un cofre.' },
        { matchType: 'starts', answer: 'jabalí', aliases: [], clue: 'Mamífero salvaje parecido al cerdo con pelo duro y colmillos curvos.' }
      ],
      K: [
        { matchType: 'starts', answer: 'kiosco', aliases: ['quiosco'], clue: 'Caseta pequeña en la calle donde venden cómics, cromos y chuches.' },
        { matchType: 'starts', answer: 'kilómetro', aliases: ['kilómetros'], clue: 'Medida de longitud igual a mil metros que aparece en las señales de carretera.' },
        { matchType: 'starts', answer: 'kung fu', aliases: ['kungfu'], clue: 'Famoso arte marcial de China que practica un oso panda en el cine.' }
      ],
      L: [
        { matchType: 'starts', answer: 'lagarto', aliases: ['lagartija'], clue: 'Reptil ágil de cola larga que toma el sol sobre piedras y muros.' },
        { matchType: 'starts', answer: 'lupa', aliases: [], clue: 'Cristal con mango que hace que los bichitos y letras se vean mucho más grandes.' },
        { matchType: 'starts', answer: 'lluvia', aliases: [], clue: 'Gotas de agua que caen de las nubes y hacen que saquemos el paraguas.' }
      ],
      M: [
        { matchType: 'starts', answer: 'mapa', aliases: [], clue: 'Dibujo plano de países, ríos y caminos que ayuda a orientarse o hallar un tesoro.' },
        { matchType: 'starts', answer: 'magia', aliases: [], clue: 'Arte de hacer trucos asombrosos como sacar un conejo de una chistera.' },
        { matchType: 'starts', answer: 'medusa', aliases: [], clue: 'Animal marino transparente parecido a una sombrilla con tentáculos que pican.' }
      ],
      N: [
        { matchType: 'starts', answer: 'niebla', aliases: [], clue: 'Nube muy baja pegada al suelo que no deja ver bien de lejos.' },
        { matchType: 'starts', answer: 'nutria', aliases: [], clue: 'Animal peludo y juguetón que nada genial en los ríos y pesca peces.' },
        { matchType: 'starts', answer: 'navidad', aliases: [], clue: 'Fiesta de diciembre en la que se decora el árbol y se cantan villancicos.' }
      ],
      'Ñ': [
        { matchType: 'contains', answer: 'cabaña', aliases: [], clue: 'Casita acogedora hecha de troncos de madera en medio del bosque.' },
        { matchType: 'contains', answer: 'cumpleaños', aliases: [], clue: 'Día especial una vez al año en el que celebramos que somos un año mayores.' },
        { matchType: 'contains', answer: 'castaña', aliases: [], clue: 'Fruto seco marrón con cáscara brillante que se come asado en otoño.' }
      ],
      O: [
        { matchType: 'starts', answer: 'orangután', aliases: [], clue: 'Gran simio de pelo rojizo y brazos larguísimos que vive en los árboles de Asia.' },
        { matchType: 'starts', answer: 'oasis', aliases: [], clue: 'Lugar con agua y palmeras en medio de un desierto seco.' },
        { matchType: 'starts', answer: 'orquesta', aliases: [], clue: 'Grupo grande de músicos tocando violines, trompetas y tambores juntos.' }
      ],
      P: [
        { matchType: 'starts', answer: 'paracaídas', aliases: [], clue: 'Tela gigante que se abre en el aire para bajar despacio desde un avión.' },
        { matchType: 'starts', answer: 'pincel', aliases: [], clue: 'Palito con pelitos en la punta que mojas en pintura para hacer un cuadro.' },
        { matchType: 'starts', answer: 'planeta', aliases: [], clue: 'Cuerpo grande del espacio que gira alrededor de una estrella, como la Tierra o Marte.' }
      ],
      Q: [
        { matchType: 'contains', answer: 'maqueta', aliases: [], clue: 'Modelo en miniatura de un tren, barco o edificio construido a escala.' },
        { matchType: 'contains', answer: 'esquí', aliases: ['esquiar'], clue: 'Deporte de invierno en el que te deslizas por montañas nevadas sobre tablas.' },
        { matchType: 'contains', answer: 'equipo', aliases: [], clue: 'Grupo de jugadores que visten la misma camiseta y colaboran para ganar.' }
      ],
      R: [
        { matchType: 'starts', answer: 'robot', aliases: [], clue: 'Máquina inteligente programada para moverse y hacer tareas automáticamente.' },
        { matchType: 'starts', answer: 'rinoceronte', aliases: [], clue: 'Animal africano gris muy pesado que tiene uno o dos cuernos grandes sobre la nariz.' },
        { matchType: 'starts', answer: 'receta', aliases: [], clue: 'Lista de ingredientes y pasos escritos para cocinar un bizcocho o un plato.' }
      ],
      S: [
        { matchType: 'starts', answer: 'semáforo', aliases: [], clue: 'Poste de la calle con luces roja, amarilla y verde que ordena el tráfico.' },
        { matchType: 'starts', answer: 'selva', aliases: [], clue: 'Terreno muy húmedo lleno de árboles altísimos, monos, tucanes y jaguares.' },
        { matchType: 'starts', answer: 'sirena', aliases: [], clue: 'Criatura mágica de las leyendas marinas con cuerpo de mujer y cola de pez.' }
      ],
      T: [
        { matchType: 'starts', answer: 'tesoro', aliases: [], clue: 'Cofre secreto lleno de monedas de oro y joyas que buscan los piratas.' },
        { matchType: 'starts', answer: 'tornado', aliases: [], clue: 'Columna giratoria de viento fortísimo con forma de embudo que baja de una tormenta.' },
        { matchType: 'starts', answer: 'trampolín', aliases: [], clue: 'Tabla elástica junto a la piscina desde la que saltas dando un impulso.' }
      ],
      U: [
        { matchType: 'starts', answer: 'urraca', aliases: [], clue: 'Pájaro blanco y negro muy listo al que dicen que le atraen las cosas brillantes.' },
        { matchType: 'contains', answer: 'autobús', aliases: ['bus'], clue: 'Vehículo grande de transporte donde viajan muchos pasajeros sentados.' },
        { matchType: 'contains', answer: 'burbuja', aliases: ['burbujas'], clue: 'Bola ligera de agua y jabón llena de aire que flota y explota al tocarla.' }
      ],
      V: [
        { matchType: 'starts', answer: 'velero', aliases: [], clue: 'Barco que navega por el mar impulsado por el viento que empuja sus telas.' },
        { matchType: 'starts', answer: 'vampiro', aliases: [], clue: 'Personaje fantástico con capa y colmillos que se transforma en murciélago.' },
        { matchType: 'starts', answer: 'vecino', aliases: ['vecina'], clue: 'Persona que vive en la casa o el piso de al lado del nuestro.' }
      ],
      W: [
        { matchType: 'starts', answer: 'windsurf', aliases: [], clue: 'Deporte acuático que consiste en deslizarse sobre el mar en una tabla con vela.' },
        { matchType: 'contains', answer: 'sándwich', aliases: ['sandwich'], clue: 'Bocadillo hecho con dos rebanadas de pan de molde.' },
        { matchType: 'contains', answer: 'hawai', aliases: ['hawái'], clue: 'Famosas islas del Pacífico con volcanes, playas de surf y collares de flores.' }
      ],
      X: [
        { matchType: 'contains', answer: 'experimento', aliases: [], clue: 'Prueba práctica que haces en clase de ciencias para comprobar cómo funciona algo.' },
        { matchType: 'contains', answer: 'oxígeno', aliases: [], clue: 'Gas invisible del aire que respiramos para vivir y producen las plantas.' },
        { matchType: 'contains', answer: 'boxeador', aliases: [], clue: 'Deportista que combate con guantes acolchados dentro de un cuadrilátero.' }
      ],
      Y: [
        { matchType: 'starts', answer: 'yegua', aliases: [], clue: 'Hembra del caballo que cuida de su potro en la pradera.' },
        { matchType: 'contains', answer: 'desayuno', aliases: [], clue: 'Primera comida del día que tomamos antes de ir al colegio.' },
        { matchType: 'contains', answer: 'joyería', aliases: [], clue: 'Tienda donde se venden anillos, collares y relojes brillantes.' }
      ],
      Z: [
        { matchType: 'starts', answer: 'zafiro', aliases: [], clue: 'Piedra preciosa muy brillante de color azul intenso.' },
        { matchType: 'starts', answer: 'zumbido', aliases: [], clue: 'Ruido continuo que hacen las abejas y los mosquitos al mover sus alas.' },
        { matchType: 'contains', answer: 'ajedrez', aliases: [], clue: 'Juego de mesa de estrategia con reyes, torres y caballos en un tablero de cuadros.' }
      ]
    },

    '10-12': {
      A: [
        { matchType: 'starts', answer: 'acueducto', aliases: [], clue: 'Construcción de arcos de piedra que usaban los romanos para llevar agua a las ciudades.' },
        { matchType: 'starts', answer: 'anfibio', aliases: ['anfibios'], clue: 'Animal vertebrado como la rana o la salamandra que puede vivir tanto en el agua como en tierra.' },
        { matchType: 'starts', answer: 'asteroide', aliases: ['asteroides'], clue: 'Cuerpo rocoso que gira alrededor del Sol, sobre todo entre Marte y Júpiter.' }
      ],
      B: [
        { matchType: 'starts', answer: 'bronce', aliases: [], clue: 'Metal muy resistente que se obtiene mezclando cobre y estaño y da nombre a una edad prehistórica.' },
        { matchType: 'starts', answer: 'biografía', aliases: [], clue: 'Libro o relato escrito que cuenta los hechos principales de la vida de una persona real.' },
        { matchType: 'starts', answer: 'botánica', aliases: [], clue: 'Rama de la biología dedicada a estudiar las plantas, algas y árboles.' }
      ],
      C: [
        { matchType: 'starts', answer: 'cordillera', aliases: [], clue: 'Cadena larga de montañas unidas entre sí, como los Andes o el Himalaya.' },
        { matchType: 'starts', answer: 'célula', aliases: ['células'], clue: 'Unidad microscópica básica que forma a todos los seres vivos.' },
        { matchType: 'starts', answer: 'carabela', aliases: [], clue: 'Barco de vela ligero del siglo quince con el que Cristóbal Colón cruzó el Atlántico.' }
      ],
      D: [
        { matchType: 'starts', answer: 'diámetro', aliases: [], clue: 'Línea recta que cruza un círculo por su centro uniendo dos puntos opuestos.' },
        { matchType: 'starts', answer: 'delta', aliases: [], clue: 'Terreno triangular formado por sedimentos en la desembocadura de un río, como el del Ebro o el Nilo.' },
        { matchType: 'starts', answer: 'digestión', aliases: [], clue: 'Proceso por el que el estómago e intestinos transforman los alimentos en nutrientes.' }
      ],
      E: [
        { matchType: 'starts', answer: 'ecuador', aliases: [], clue: 'Línea imaginaria horizontal que divide la Tierra en hemisferio norte y hemisferio sur.' },
        { matchType: 'starts', answer: 'energía', aliases: [], clue: 'Capacidad de producir movimiento, luz o calor; puede ser solar, eólica o eléctrica.' },
        { matchType: 'starts', answer: 'escultura', aliases: [], clue: 'Obra de arte en tres dimensiones tallada en piedra, madera o modelada en bronce.' }
      ],
      F: [
        { matchType: 'starts', answer: 'fracción', aliases: ['fracciones'], clue: 'Expresión matemática con numerador y denominador que representa partes de una unidad.' },
        { matchType: 'starts', answer: 'faraón', aliases: ['faraones'], clue: 'Título que recibían los antiguos reyes de Egipto enterrados en pirámides o tumbas reales.' },
        { matchType: 'starts', answer: 'fauna', aliases: [], clue: 'Conjunto de todas las especies de animales que habitan en una región determinada.' }
      ],
      G: [
        { matchType: 'starts', answer: 'geografía', aliases: [], clue: 'Ciencia que estudia los relieves, ríos, climas y países de la superficie terrestre.' },
        { matchType: 'starts', answer: 'gladiador', aliases: ['gladiadores'], clue: 'Luchador de la antigua Roma que combatía ante el público en anfiteatros como el Coliseo.' },
        { matchType: 'starts', answer: 'géiser', aliases: [], clue: 'Fuente termal natural que lanza chorros de agua hirviendo y vapor hacia el cielo.' }
      ],
      H: [
        { matchType: 'starts', answer: 'hibernación', aliases: ['hibernar'], clue: 'Estado de sueño profundo durante el invierno en el que algunos animales ahorran energía.' },
        { matchType: 'starts', answer: 'hidrógeno', aliases: [], clue: 'Elemento químico más ligero del universo, que junto con el oxígeno forma el agua.' },
        { matchType: 'starts', answer: 'horizontes', aliases: ['horizonte'], clue: 'Línea lejana donde el cielo parece juntarse con el mar o la tierra.' }
      ],
      I: [
        { matchType: 'starts', answer: 'imperio', aliases: [], clue: 'Gran conjunto de territorios y pueblos gobernados por un solo emperador, como el romano.' },
        { matchType: 'starts', answer: 'instinto', aliases: [], clue: 'Comportamiento natural con el que nacen los animales sin necesidad de aprenderlo, como migrar.' },
        { matchType: 'starts', answer: 'ilustración', aliases: [], clue: 'Dibujo o imagen que acompaña un texto en un libro, y también movimiento cultural del siglo dieciocho.' }
      ],
      J: [
        { matchType: 'starts', answer: 'juglar', aliases: ['juglares'], clue: 'Artista ambulante de la Edad Media que recitaba poemas y cantaba historias por plazas y castillos.' },
        { matchType: 'starts', answer: 'jaguar', aliases: [], clue: 'Felino salvaje más grande de América, de pelaje dorado con manchas oscuras.' },
        { matchType: 'starts', answer: 'justicia', aliases: [], clue: 'Valor y sistema de leyes encargado de dar a cada persona lo que le corresponde.' }
      ],
      K: [
        { matchType: 'starts', answer: 'kilogramo', aliases: ['kilo'], clue: 'Unidad básica de masa del Sistema Internacional equivalente a mil gramos.' },
        { matchType: 'starts', answer: 'kimono', aliases: [], clue: 'Vestimenta tradicional japonesa de mangas anchas que se sujeta con un fajín.' },
        { matchType: 'starts', answer: 'koala', aliases: [], clue: 'Marsupial australiano que pasa casi todo el día en eucaliptos comiendo sus hojas.' }
      ],
      L: [
        { matchType: 'starts', answer: 'longitud', aliases: [], clue: 'Distancia en grados al este o al oeste del meridiano de Greenwich, o medida de largo de un objeto.' },
        { matchType: 'starts', answer: 'literatura', aliases: [], clue: 'Arte que utiliza la palabra escrita u oral para crear novelas, poemas y obras de teatro.' },
        { matchType: 'starts', answer: 'lava', aliases: [], clue: 'Roca fundida al rojo vivo que sale expulsada por el cráter de un volcán en erupción.' }
      ],
      M: [
        { matchType: 'starts', answer: 'meridiano', aliases: ['meridianos'], clue: 'Semicírculo imaginario que une el polo norte y el polo sur y marca los husos horarios.' },
        { matchType: 'starts', answer: 'mitología', aliases: [], clue: 'Conjunto de relatos antiguos sobre dioses y héroes, como Zeus, Atenea o Thor.' },
        { matchType: 'starts', answer: 'mamífero', aliases: ['mamíferos'], clue: 'Animal vertebrado de sangre caliente que alimenta a sus crías con leche.' }
      ],
      N: [
        { matchType: 'starts', answer: 'narrador', aliases: ['narradora'], clue: 'Voz que cuenta los acontecimientos y presenta a los personajes dentro de un cuento o novela.' },
        { matchType: 'starts', answer: 'neolítico', aliases: [], clue: 'Etapa de la Prehistoria en la que los humanos inventaron la agricultura y la ganadería.' },
        { matchType: 'starts', answer: 'nutriente', aliases: ['nutrientes'], clue: 'Sustancia útil de los alimentos, como proteínas o vitaminas, que necesita el cuerpo.' }
      ],
      'Ñ': [
        { matchType: 'contains', answer: 'compañero', aliases: ['compañera'], clue: 'Persona con la que compartes pupitre, equipo deportivo o proyecto en clase.' },
        { matchType: 'contains', answer: 'diseño', aliases: [], clue: 'Planificación creativa de la forma y aspecto de un objeto, cartel o videojuego.' },
        { matchType: 'contains', answer: 'cañón', aliases: [], clue: 'Valle muy profundo y estrecho excavado por un río entre paredes altas de roca, como el del Colorado.' }
      ],
      O: [
        { matchType: 'starts', answer: 'órbita', aliases: [], clue: 'Camino curvo que recorre un planeta alrededor del Sol o un satélite alrededor de su planeta.' },
        { matchType: 'starts', answer: 'olimpiada', aliases: ['olimpiadas'], clue: 'Gran competición deportiva internacional que se celebra cada cuatro años.' },
        { matchType: 'starts', answer: 'ortografía', aliases: [], clue: 'Conjunto de reglas que enseñan a escribir correctamente las palabras y las tildes.' }
      ],
      P: [
        { matchType: 'starts', answer: 'prehistoria', aliases: [], clue: 'Largo periodo de la humanidad anterior a la invención de la escritura.' },
        { matchType: 'starts', answer: 'polinización', aliases: [], clue: 'Transporte del polen de una flor a otra realizado por abejas o el viento para formar frutos.' },
        { matchType: 'starts', answer: 'paralelo', aliases: ['paralelos'], clue: 'Círculo imaginario que rodea la Tierra en horizontal, como los trópicos o el ecuador.' }
      ],
      Q: [
        { matchType: 'contains', answer: 'arquitectura', aliases: [], clue: 'Arte y técnica de proyectar y construir edificios, puentes y monumentos.' },
        { matchType: 'contains', answer: 'esquema', aliases: [], clue: 'Resumen visual organizado con llaves o flechas que ayuda a estudiar un tema.' },
        { matchType: 'contains', answer: 'orquesta', aliases: [], clue: 'Conjunto musical numeroso dividido en cuerda, viento y percusión.' }
      ],
      R: [
        { matchType: 'starts', answer: 'relieve', aliases: [], clue: 'Conjunto de formas de la superficie terrestre, como montañas, valles y llanuras.' },
        { matchType: 'starts', answer: 'rima', aliases: [], clue: 'Repetición de sonidos iguales o parecidos al final de los versos de un poema.' },
        { matchType: 'starts', answer: 'renovable', aliases: ['renovables'], clue: 'Tipo de energía limpia como la solar o la eólica que no se agota al usarla.' }
      ],
      S: [
        { matchType: 'starts', answer: 'sílaba', aliases: ['sílabas'], clue: 'Cada uno de los golpes de voz en los que se divide una palabra al pronunciarla.' },
        { matchType: 'starts', answer: 'sedentario', aliases: ['sedentarios'], clue: 'Pueblo antiguo que dejó de desplazarse y construyó aldeas fijas gracias a la agricultura.' },
        { matchType: 'starts', answer: 'sistema', aliases: [], clue: 'Conjunto de órganos que trabajan coordinados en el cuerpo, como el digestivo o el nervioso.' }
      ],
      T: [
        { matchType: 'starts', answer: 'trópico', aliases: ['trópicos'], clue: 'Cada uno de los dos paralelos terrestres famosos llamados de Cáncer y de Capricornio.' },
        { matchType: 'starts', answer: 'tsunami', aliases: [], clue: 'Serie de olas gigantescas provocadas por un terremoto o erupción bajo el océano.' },
        { matchType: 'starts', answer: 'tundra', aliases: [], clue: 'Paisaje frío cercano a los polos con suelo helado, musgos y casi sin árboles.' }
      ],
      U: [
        { matchType: 'starts', answer: 'unicelular', aliases: [], clue: 'Organismo vivo diminuto que está formado por una sola célula, como las bacterias.' },
        { matchType: 'starts', answer: 'urbanismo', aliases: [], clue: 'Disciplina que planifica calles, parques y barrios para organizar una ciudad.' },
        { matchType: 'contains', answer: 'brújula', aliases: [], clue: 'Instrumento de navegación que utiliza el magnetismo terrestre para indicar el norte.' }
      ],
      V: [
        { matchType: 'starts', answer: 'verbo', aliases: ['verbos'], clue: 'Clase de palabra que expresa acciones o estados y se conjuga en pasado, presente o futuro.' },
        { matchType: 'starts', answer: 'vikingo', aliases: ['vikingos'], clue: 'Navegante y guerrero del norte de Europa famoso en la Edad Media por sus barcos con dragones.' },
        { matchType: 'starts', answer: 'valle', aliases: [], clue: 'Terreno llano o alargado situado entre montañas por cuyo fondo suele pasar un río.' }
      ],
      W: [
        { matchType: 'contains', answer: 'software', aliases: [], clue: 'Conjunto de programas, aplicaciones y videojuegos que se ejecutan en un ordenador.' },
        { matchType: 'contains', answer: 'hardware', aliases: [], clue: 'Parte física que se puede tocar de un ordenador, como el teclado, la pantalla o el procesador.' },
        { matchType: 'starts', answer: 'waterpolo', aliases: [], clue: 'Deporte olímpico de pelota que se disputa nadando dentro de una piscina.' }
      ],
      X: [
        { matchType: 'contains', answer: 'explorador', aliases: ['exploradora'], clue: 'Persona aventurera que viaja a territorios desconocidos para descubrirlos y cartografiarlos.' },
        { matchType: 'contains', answer: 'flexible', aliases: [], clue: 'Material que puede doblarse fácilmente sin romperse, como la goma.' },
        { matchType: 'contains', answer: 'texto', aliases: [], clue: 'Conjunto ordenado de oraciones y párrafos que transmite un mensaje escrito.' }
      ],
      Y: [
        { matchType: 'contains', answer: 'proyecto', aliases: [], clue: 'Trabajo de investigación o creación que se planifica paso a paso en clase.' },
        { matchType: 'contains', answer: 'himalaya', aliases: [], clue: 'Cordillera más alta de la Tierra, situada en Asia, donde se encuentra el Everest.' },
        { matchType: 'contains', answer: 'guacamayo', aliases: [], clue: 'Loro tropical americano de gran tamaño, cola larga y plumas de colores vivos.' }
      ],
      Z: [
        { matchType: 'starts', answer: 'zepelín', aliases: ['dirigible'], clue: 'Gran globo alargado con motor que volaba por el cielo transportando pasajeros hace un siglo.' },
        { matchType: 'contains', answer: 'corteza', aliases: [], clue: 'Capa sólida más externa de la Tierra donde pisamos, y también la piel dura de los árboles.' },
        { matchType: 'contains', answer: 'ozono', aliases: [], clue: 'Capa de gas en la estratosfera que actúa como escudo frente a los rayos solares dañinos.' }
      ]
    },

    '13+': {
      A: [
        { matchType: 'starts', answer: 'astrofísica', aliases: [], clue: 'Rama de la ciencia que aplica las leyes de la física para estudiar estrellas, planetas y agujeros negros.' },
        { matchType: 'starts', answer: 'autótrofo', aliases: ['autótrofos'], clue: 'Organismo capaz de sintetizar su propia materia orgánica a partir de sustancias inorgánicas, como las plantas.' },
        { matchType: 'starts', answer: 'aristocracia', aliases: [], clue: 'Clase social noble o forma de gobierno ejercida por una élite privilegiada.' }
      ],
      B: [
        { matchType: 'starts', answer: 'bioma', aliases: ['biomas'], clue: 'Gran región ecológica del planeta definida por su clima, vegetación y fauna, como la sabana o la taiga.' },
        { matchType: 'starts', answer: 'binario', aliases: [], clue: 'Sistema de numeración que usa únicamente ceros y unos, base de toda la informática moderna.' },
        { matchType: 'starts', answer: 'burguesía', aliases: [], clue: 'Clase social urbana surgida en la Baja Edad Media vinculada al comercio y la industria.' }
      ],
      C: [
        { matchType: 'starts', answer: 'catalizador', aliases: [], clue: 'Sustancia química que acelera una reacción sin consumirse en el proceso.' },
        { matchType: 'starts', answer: 'cinemática', aliases: [], clue: 'Parte de la física mecánica que estudia el movimiento de los cuerpos sin atender a las fuerzas que lo causan.' },
        { matchType: 'starts', answer: 'constitución', aliases: [], clue: 'Ley fundamental y suprema que organiza los poderes y derechos de un Estado.' }
      ],
      D: [
        { matchType: 'starts', answer: 'difracción', aliases: [], clue: 'Fenómeno ondulatorio por el que la luz o el sonido se desvían al bordear un obstáculo o pasar por una rendija.' },
        { matchType: 'starts', answer: 'diplomacia', aliases: [], clue: 'Conjunto de relaciones y negociaciones pacíficas que mantienen los Estados entre sí.' },
        { matchType: 'starts', answer: 'diástole', aliases: [], clue: 'Fase del ciclo cardiaco en la que el corazón se relaja y se llena de sangre.' }
      ],
      E: [
        { matchType: 'starts', answer: 'enzima', aliases: ['enzimas'], clue: 'Proteína biológica que acelera reacciones químicas vitales dentro de las células.' },
        { matchType: 'starts', answer: 'estratósfera', aliases: ['estratosfera'], clue: 'Capa de la atmósfera situada sobre la troposfera donde se concentra la capa de ozono.' },
        { matchType: 'starts', answer: 'ética', aliases: [], clue: 'Rama filosófica que reflexiona sobre el bien, el mal y los principios morales que guían la conducta.' }
      ],
      F: [
        { matchType: 'starts', answer: 'fotón', aliases: ['fotones'], clue: 'Partícula elemental portadora de la radiación electromagnética y de la luz visible.' },
        { matchType: 'starts', answer: 'fenotipo', aliases: [], clue: 'Conjunto de rasgos observables de un organismo resultado de sus genes y del ambiente.' },
        { matchType: 'starts', answer: 'frecuencia', aliases: [], clue: 'Número de oscilaciones o ciclos completos de una onda por segundo, medido en hercios.' }
      ],
      G: [
        { matchType: 'starts', answer: 'genoma', aliases: [], clue: 'Secuencia completa de todo el ADN y material genético de una especie.' },
        { matchType: 'starts', answer: 'geometría', aliases: [], clue: 'Rama de las matemáticas que estudia las propiedades de puntos, rectas, planos y figuras.' },
        { matchType: 'starts', answer: 'gravitación', aliases: [], clue: 'Interacción física fundamental por la que toda masa atrae a otra masa en el universo.' }
      ],
      H: [
        { matchType: 'starts', answer: 'homeostasis', aliases: [], clue: 'Capacidad de un organismo vivo para mantener estable su medio interno pese a cambios externos.' },
        { matchType: 'starts', answer: 'humanismo', aliases: [], clue: 'Corriente intelectual del Renacimiento que situó al ser humano y los clásicos grecolatinos en el centro.' },
        { matchType: 'starts', answer: 'hemoglobina', aliases: [], clue: 'Proteína rica en hierro presente en los glóbulos rojos que transporta oxígeno por la sangre.' }
      ],
      I: [
        { matchType: 'starts', answer: 'ion', aliases: ['iones'], clue: 'Átomo o molécula que ha ganado o perdido electrones y posee carga eléctrica neta.' },
        { matchType: 'starts', answer: 'imperialismo', aliases: [], clue: 'Política de expansión territorial y dominio económico de potencias sobre colonias durante el siglo diecinueve.' },
        { matchType: 'starts', answer: 'ilustración', aliases: [], clue: 'Movimiento filosófico europeo del siglo dieciocho conocido como el Siglo de las Luces.' }
      ],
      J: [
        { matchType: 'starts', answer: 'julio', aliases: ['joule'], clue: 'Unidad del Sistema Internacional empleada para medir la energía y el trabajo físico.' },
        { matchType: 'starts', answer: 'jacobino', aliases: ['jacobinos'], clue: 'Miembro del ala más radical de la Revolución francesa liderada por Robespierre.' },
        { matchType: 'starts', answer: 'jónico', aliases: [], clue: 'Orden arquitectónico de la antigua Grecia reconocible por las volutas espirales en el capitel de sus columnas.' }
      ],
      K: [
        { matchType: 'starts', answer: 'kilobyte', aliases: ['kilobytes'], clue: 'Unidad de almacenamiento informático equivalente a mil veinticuatro o mil bytes.' },
        { matchType: 'starts', answer: 'karst', aliases: ['kárstico'], clue: 'Relieve geológico formado por la disolución de rocas calizas por el agua, creando cuevas y estalactitas.' },
        { matchType: 'starts', answer: 'kriptón', aliases: ['criptón'], clue: 'Gas noble de número atómico treinta y seis cuyo nombre recuerda al planeta ficticio de Superman.' }
      ],
      L: [
        { matchType: 'starts', answer: 'linfocito', aliases: ['linfocitos'], clue: 'Tipo de glóbulo blanco clave del sistema inmunitario que produce anticuerpos.' },
        { matchType: 'starts', answer: 'léxico', aliases: [], clue: 'Conjunto organizado de todas las palabras que integran una lengua o un ámbito del saber.' },
        { matchType: 'starts', answer: 'lírica', aliases: [], clue: 'Género literario en el que el autor expresa sentimientos y emociones íntimas, habitualmente en verso.' }
      ],
      M: [
        { matchType: 'starts', answer: 'mitosis', aliases: [], clue: 'Proceso de división celular por el que una célula madre origina dos células hijas genéticamente idénticas.' },
        { matchType: 'starts', answer: 'magnetismo', aliases: [], clue: 'Fenómeno físico por el cual ciertos materiales e imanes ejercen fuerzas de atracción o repulsión.' },
        { matchType: 'starts', answer: 'monarquía', aliases: [], clue: 'Forma de Estado cuya jefatura corresponde a un rey o reina, generalmente por sucesión hereditaria.' }
      ],
      N: [
        { matchType: 'starts', answer: 'neutrón', aliases: ['neutrones'], clue: 'Partícula subatómica sin carga eléctrica situada en el núcleo del átomo junto a los protones.' },
        { matchType: 'starts', answer: 'neoclasicismo', aliases: [], clue: 'Estilo artístico del siglo dieciocho que recuperó el equilibrio y sobriedad de Grecia y Roma.' },
        { matchType: 'starts', answer: 'nomenclatura', aliases: [], clue: 'Sistema de normas técnicas usado en química o biología para nombrar compuestos y especies.' }
      ],
      'Ñ': [
        { matchType: 'contains', answer: 'señal', aliases: [], clue: 'Onda eléctrica o electromagnética que transporta información en telecomunicaciones.' },
        { matchType: 'contains', answer: 'estaño', aliases: [], clue: 'Elemento químico metálico maleable de símbolo Sn utilizado en soldaduras y aleaciones de bronce.' },
        { matchType: 'contains', answer: 'español', aliases: ['castellano'], clue: 'Lengua romance hablada por cientos de millones de personas en Europa y América.' }
      ],
      O: [
        { matchType: 'starts', answer: 'onda', aliases: ['ondas'], clue: 'Perturbación que propaga energía a través de un medio o del vacío sin transportar materia.' },
        { matchType: 'starts', answer: 'orgánulo', aliases: ['orgánulos'], clue: 'Cada estructura especializada del interior celular, como el ribosoma o el aparato de Golgi.' },
        { matchType: 'starts', answer: 'oxidación', aliases: [], clue: 'Reacción química en la que un átomo o compuesto pierde electrones, como el hierro al herrumbrarse.' }
      ],
      P: [
        { matchType: 'starts', answer: 'protón', aliases: ['protones'], clue: 'Partícula del núcleo atómico con carga eléctrica positiva cuyo número define el elemento químico.' },
        { matchType: 'starts', answer: 'pangea', aliases: [], clue: 'Antiguo supercontinente único que agrupaba casi todas las tierras emergidas hace doscientos cincuenta millones de años.' },
        { matchType: 'starts', answer: 'probabilidad', aliases: [], clue: 'Rama de las matemáticas que cuantifica entre cero y uno la posibilidad de que ocurra un suceso.' }
      ],
      Q: [
        { matchType: 'contains', answer: 'equilibrio', aliases: [], clue: 'Estado físico o químico en el que las fuerzas o velocidades opuestas se compensan exactamente.' },
        { matchType: 'contains', answer: 'alquimia', aliases: [], clue: 'Disciplina antigua predecesora de la química moderna que intentaba transformar metales en oro.' },
        { matchType: 'contains', answer: 'arquímedes', aliases: [], clue: 'Sabio griego de Siracusa célebre por su principio sobre el empuje de los fluidos y gritar eureka.' }
      ],
      R: [
        { matchType: 'starts', answer: 'radiactividad', aliases: [], clue: 'Propiedad de ciertos núcleos atómicos inestables que emiten energía y partículas al desintegrarse.' },
        { matchType: 'starts', answer: 'romanticismo', aliases: [], clue: 'Movimiento cultural del siglo diecinueve que exaltó la libertad, la naturaleza salvaje y los sentimientos.' },
        { matchType: 'starts', answer: 'ribosoma', aliases: ['ribosomas'], clue: 'Pequeña estructura celular responsable de fabricar proteínas siguiendo las instrucciones del ARN.' }
      ],
      S: [
        { matchType: 'starts', answer: 'sinapsis', aliases: [], clue: 'Zona de comunicación especializada entre dos neuronas por donde se transmiten impulsos nerviosos.' },
        { matchType: 'starts', answer: 'semántica', aliases: [], clue: 'Rama de la lingüística que estudia el significado de las palabras y expresiones.' },
        { matchType: 'starts', answer: 'sístole', aliases: [], clue: 'Movimiento de contracción del corazón que impulsa la sangre hacia las arterias.' }
      ],
      T: [
        { matchType: 'starts', answer: 'termodinámica', aliases: [], clue: 'Rama de la física que estudia las relaciones entre el calor, la temperatura y el trabajo mecánico.' },
        { matchType: 'starts', answer: 'teorema', aliases: [], clue: 'Proposición matemática demostrada lógicamente a partir de axiomas, como el de Pitágoras.' },
        { matchType: 'starts', answer: 'transcripción', aliases: [], clue: 'Proceso celular mediante el cual se copia la información del ADN en una molécula de ARN.' }
      ],
      U: [
        { matchType: 'starts', answer: 'ultrasónico', aliases: ['ultrasonido'], clue: 'Onda sonora de frecuencia superior al límite audible humano utilizada en ecografías y sonares.' },
        { matchType: 'starts', answer: 'urbanización', aliases: [], clue: 'Proceso demográfico histórico de crecimiento de las ciudades y migración desde el campo.' },
        { matchType: 'contains', answer: 'núcleo', aliases: [], clue: 'Parte central del átomo donde se concentran protones y neutrones, o centro de control celular con ADN.' }
      ],
      V: [
        { matchType: 'starts', answer: 'vector', aliases: ['vectores'], clue: 'Magnitud matemática y física definida por su módulo, dirección y sentido, representada con una flecha.' },
        { matchType: 'starts', answer: 'voltio', aliases: ['voltios'], clue: 'Unidad del Sistema Internacional que mide la tensión o diferencia de potencial eléctrico.' },
        { matchType: 'starts', answer: 'virus', aliases: [], clue: 'Agente infeccioso microscópico acelular que necesita invadir una célula viva para multiplicarse.' }
      ],
      W: [
        { matchType: 'contains', answer: 'newton', aliases: ['isaac newton'], clue: 'Unidad de fuerza del Sistema Internacional nombrada en honor al físico inglés de las leyes del movimiento.' },
        { matchType: 'contains', answer: 'hawking', aliases: ['stephen hawking'], clue: 'Apellido del célebre astrofísico británico autor de Historia del tiempo y experto en agujeros negros.' },
        { matchType: 'starts', answer: 'wolframio', aliases: ['tungsteno'], clue: 'Metal muy denso de altísimo punto de fusión utilizado en filamentos de bombillas antiguas.' }
      ],
      X: [
        { matchType: 'contains', answer: 'axioma', aliases: ['axiomas'], clue: 'Principio matemático tan evidente que se acepta como verdadero sin necesidad de demostración.' },
        { matchType: 'contains', answer: 'galaxia', aliases: [], clue: 'Sistema astronómico gigantesco formado por miles de millones de estrellas, gas y materia oscura.' },
        { matchType: 'contains', answer: 'exponente', aliases: [], clue: 'Número pequeño escrito arriba a la derecha en una potencia que indica cuántas veces se multiplica la base.' }
      ],
      Y: [
        { matchType: 'starts', answer: 'yodo', aliases: [], clue: 'Elemento químico halógeno de número atómico cincuenta y tres esencial para la glándula tiroides.' },
        { matchType: 'contains', answer: 'ley', aliases: ['leyes'], clue: 'Regla científica universal o norma jurídica obligatoria aprobada por un parlamento.' },
        { matchType: 'contains', answer: 'proyección', aliases: [], clue: 'Representación geométrica de la superficie curva de la Tierra sobre un mapa plano.' }
      ],
      Z: [
        { matchType: 'starts', answer: 'zinc', aliases: ['cinc'], clue: 'Elemento químico metálico de símbolo Zn usado para galvanizar acero y evitar la corrosión.' },
        { matchType: 'starts', answer: 'zigoto', aliases: ['cigoto'], clue: 'Primera célula formada tras la fecundación al unirse un óvulo y un espermatozoide.' },
        { matchType: 'contains', answer: 'cuarzo', aliases: [], clue: 'Mineral abundante compuesto de sílice cuyos cristales se emplean en relojes de precisión.' }
      ]
    },

    'adult-easy': {
      A: [
        { matchType: 'starts', answer: 'anfitrión', aliases: ['anfitriona'], clue: 'Persona que recibe y atiende con hospitalidad a invitados en su casa o en un evento.' },
        { matchType: 'starts', answer: 'alergia', aliases: [], clue: 'Reacción exagerada del sistema inmunitario frente al polen, polvo o ciertos alimentos.' },
        { matchType: 'starts', answer: 'ascensor', aliases: [], clue: 'Cabina mecánica que sube y baja personas entre distintas plantas de un edificio.' }
      ],
      B: [
        { matchType: 'starts', answer: 'bodega', aliases: [], clue: 'Lugar subterráneo o instalación donde se elabora, cría y almacena el vino.' },
        { matchType: 'starts', answer: 'beca', aliases: [], clue: 'Ayuda económica concedida a estudiantes o investigadores para sufragar sus estudios.' },
        { matchType: 'starts', answer: 'báscula', aliases: ['balanza'], clue: 'Aparato empleado para medir el peso de personas, maletas o alimentos.' }
      ],
      C: [
        { matchType: 'starts', answer: 'contrato', aliases: [], clue: 'Acuerdo legal firmado entre dos o más partes en el que se fijan derechos y obligaciones.' },
        { matchType: 'starts', answer: 'comedia', aliases: [], clue: 'Género teatral y cinematográfico pensado para entretener y provocar la risa del público.' },
        { matchType: 'starts', answer: 'crédito', aliases: [], clue: 'Operación financiera en la que un banco presta dinero que debe devolverse con intereses.' }
      ],
      D: [
        { matchType: 'starts', answer: 'dieta', aliases: [], clue: 'Conjunto de alimentos y bebidas que consume habitualmente una persona.' },
        { matchType: 'starts', answer: 'debate', aliases: [], clue: 'Discusión ordenada entre varias personas que defienden opiniones distintas sobre un tema.' },
        { matchType: 'starts', answer: 'donación', aliases: [], clue: 'Entrega voluntaria y gratuita de sangre, dinero o bienes con fin solidario.' }
      ],
      E: [
        { matchType: 'starts', answer: 'entrevista', aliases: [], clue: 'Conversación de preguntas y respuestas para un medio de comunicación o un puesto de trabajo.' },
        { matchType: 'starts', answer: 'embajada', aliases: [], clue: 'Representación diplomática oficial de un país situada en la capital de otro.' },
        { matchType: 'starts', answer: 'encuesta', aliases: [], clue: 'Serie de preguntas hechas a un grupo de personas para conocer sus opiniones o hábitos.' }
      ],
      F: [
        { matchType: 'starts', answer: 'festival', aliases: [], clue: 'Certamen cultural o musical que reúne durante varios días conciertos, películas o artes.' },
        { matchType: 'starts', answer: 'fianza', aliases: [], clue: 'Cantidad de dinero que se deposita al alquilar un piso como garantía frente a posibles daños.' },
        { matchType: 'starts', answer: 'frontera', aliases: [], clue: 'Línea geográfica y política que separa el territorio de dos países.' }
      ],
      G: [
        { matchType: 'starts', answer: 'guion', aliases: ['guión'], clue: 'Texto escrito que contiene todos los diálogos y escenas de una película o serie.' },
        { matchType: 'starts', answer: 'gimnasio', aliases: [], clue: 'Local equipado con pesas, máquinas y salas para entrenar y mantenerse en forma.' },
        { matchType: 'starts', answer: 'galería', aliases: [], clue: 'Espacio dedicado a exhibir y vender cuadros, esculturas y obras de arte.' }
      ],
      H: [
        { matchType: 'starts', answer: 'herencia', aliases: [], clue: 'Conjunto de bienes, derechos o propiedades que se transmiten a los sucesores tras un fallecimiento.' },
        { matchType: 'starts', answer: 'horario', aliases: [], clue: 'Cuadro que establece las horas de apertura, salidas de trenes o turnos laborales.' },
        { matchType: 'starts', answer: 'huelga', aliases: [], clue: 'Interrupción colectiva del trabajo convocada para reclamar mejoras laborales.' }
      ],
      I: [
        { matchType: 'starts', answer: 'impuesto', aliases: ['impuestos'], clue: 'Tributo obligatorio que pagan ciudadanos y empresas para financiar servicios públicos.' },
        { matchType: 'starts', answer: 'inventario', aliases: [], clue: 'Recuento detallado de todos los artículos almacenados en una tienda o almacén.' },
        { matchType: 'starts', answer: 'inversión', aliases: [], clue: 'Empleo de capital en un negocio, acciones o vivienda con la expectativa de obtener rendimiento.' }
      ],
      J: [
        { matchType: 'starts', answer: 'jurado', aliases: [], clue: 'Grupo de personas encargadas de emitir un veredicto en un juicio o elegir al ganador de un premio.' },
        { matchType: 'starts', answer: 'jardinería', aliases: [], clue: 'Oficio y afición dedicados a cultivar y cuidar plantas, flores y parques.' },
        { matchType: 'starts', answer: 'juicio', aliases: [], clue: 'Proceso legal ante un tribunal para resolver un conflicto o juzgar un delito.' }
      ],
      K: [
        { matchType: 'starts', answer: 'kebab', aliases: [], clue: 'Plato popular de Oriente Medio hecho con carne asada en un pincho giratorio servida en pan de pita.' },
        { matchType: 'starts', answer: 'kárate', aliases: ['karate'], clue: 'Arte marcial japonés de defensa personal basado en golpes secos con manos y pies.' },
        { matchType: 'starts', answer: 'kayak', aliases: [], clue: 'Piragua estrecha y cerrada que se rema sentado con una pala de doble hoja.' }
      ],
      L: [
        { matchType: 'starts', answer: 'lotería', aliases: [], clue: 'Juego de azar público en el que se sortean premios en metálico mediante boletos numerados.' },
        { matchType: 'starts', answer: 'leyenda', aliases: [], clue: 'Narración tradicional popular que mezcla hechos antiguos con fantasía.' },
        { matchType: 'starts', answer: 'librería', aliases: [], clue: 'Comercio especializado en la venta de novelas, ensayos y todo tipo de libros.' }
      ],
      M: [
        { matchType: 'starts', answer: 'matrícula', aliases: [], clue: 'Placa con números y letras que identifica a un vehículo, o inscripción oficial en un curso.' },
        { matchType: 'starts', answer: 'menú', aliases: [], clue: 'Lista de platos disponibles en un restaurante, a menudo con primero, segundo y postre.' },
        { matchType: 'starts', answer: 'mudanza', aliases: [], clue: 'Traslado de muebles y pertenencias de una vivienda antigua a otra nueva.' }
      ],
      N: [
        { matchType: 'starts', answer: 'noticia', aliases: ['noticias'], clue: 'Información sobre un acontecimiento reciente de interés general difundida por la prensa.' },
        { matchType: 'starts', answer: 'novela', aliases: [], clue: 'Obra literaria extensa escrita en prosa que relata una historia de ficción.' },
        { matchType: 'starts', answer: 'notario', aliases: ['notaria'], clue: 'Funcionario jurídico que da fe pública en escrituras, testamentos y compraventas.' }
      ],
      'Ñ': [
        { matchType: 'contains', answer: 'diseño', aliases: [], clue: 'Actividad creativa dedicada a proyectar la estética y funcionalidad de objetos, ropa o interiores.' },
        { matchType: 'contains', answer: 'reseña', aliases: [], clue: 'Comentario breve que valora un restaurante, un libro o una película.' },
        { matchType: 'contains', answer: 'compañía', aliases: [], clue: 'Empresa mercantil o grupo artístico de teatro o danza.' }
      ],
      O: [
        { matchType: 'starts', answer: 'ópera', aliases: [], clue: 'Espectáculo teatral en el que los intérpretes cantan toda la obra acompañados de música sinfónica.' },
        { matchType: 'starts', answer: 'opinión', aliases: [], clue: 'Punto de vista o juicio personal que alguien forma sobre un asunto.' },
        { matchType: 'starts', answer: 'oficina', aliases: [], clue: 'Local equipado con mesas y ordenadores donde se realiza trabajo administrativo o profesional.' }
      ],
      P: [
        { matchType: 'starts', answer: 'préstamo', aliases: [], clue: 'Cantidad de dinero que una entidad entrega con la condición de devolverla en cuotas.' },
        { matchType: 'starts', answer: 'peaje', aliases: [], clue: 'Tarifa que se abona para circular por determinadas autopistas o cruzar ciertos puentes.' },
        { matchType: 'starts', answer: 'portada', aliases: [], clue: 'Primera página de un periódico o cubierta delantera de un libro o revista.' }
      ],
      Q: [
        { matchType: 'contains', answer: 'etiqueta', aliases: [], clue: 'Trozo de papel o tela adherido a una prenda o envase con su precio, talla o ingredientes.' },
        { matchType: 'contains', answer: 'banquete', aliases: [], clue: 'Comida espléndida y festiva celebrada en bodas o grandes ocasiones.' },
        { matchType: 'contains', answer: 'cheque', aliases: [], clue: 'Documento bancario firmado que ordena pagar una suma determinada de dinero.' }
      ],
      R: [
        { matchType: 'starts', answer: 'reserva', aliases: [], clue: 'Solicitud anticipada para asegurar mesa en un restaurante o habitación en un hotel.' },
        { matchType: 'starts', answer: 'reembolso', aliases: [], clue: 'Devolución del dinero pagado tras cancelar una compra o devolver un artículo.' },
        { matchType: 'starts', answer: 'reforma', aliases: [], clue: 'Obra de renovación que se hace en una vivienda para modernizar la cocina o el baño.' }
      ],
      S: [
        { matchType: 'starts', answer: 'salario', aliases: ['sueldo'], clue: 'Remuneración económica periódica que recibe un trabajador por su empleo.' },
        { matchType: 'starts', answer: 'seguro', aliases: [], clue: 'Póliza contratada para cubrir gastos imprevistos de coche, hogar o salud.' },
        { matchType: 'starts', answer: 'sinfonía', aliases: [], clue: 'Composición musical extensa dividida en varios movimientos pensada para muchos instrumentos.' }
      ],
      T: [
        { matchType: 'starts', answer: 'turismo', aliases: [], clue: 'Actividad de viajar por placer a otras ciudades o países para conocer su cultura y paisajes.' },
        { matchType: 'starts', answer: 'trámite', aliases: ['trámites'], clue: 'Gestión administrativa o papeleo necesario para completar un procedimiento oficial.' },
        { matchType: 'starts', answer: 'tarifa', aliases: [], clue: 'Precio oficial fijado para un billete de transporte, servicio eléctrico o telefonía.' }
      ],
      U: [
        { matchType: 'starts', answer: 'usuario', aliases: ['usuaria'], clue: 'Persona que utiliza habitualmente un servicio público, una aplicación o un ordenador.' },
        { matchType: 'starts', answer: 'utensilio', aliases: ['utensilios'], clue: 'Herramienta manual práctica empleada en la cocina, como una espátula o un colador.' },
        { matchType: 'contains', answer: 'currículum', aliases: ['curriculum'], clue: 'Documento que resume la formación académica y experiencia laboral de un candidato.' }
      ],
      V: [
        { matchType: 'starts', answer: 'visado', aliases: ['visa'], clue: 'Autorización oficial estampada en el pasaporte para entrar o permanecer en ciertos países.' },
        { matchType: 'starts', answer: 'vacaciones', aliases: [], clue: 'Días de descanso anual pagado lejos del trabajo habitual.' },
        { matchType: 'starts', answer: 'votación', aliases: [], clue: 'Acto democrático en el que ciudadanos o miembros de una junta eligen una opción.' }
      ],
      W: [
        { matchType: 'starts', answer: 'whisky', aliases: ['whiskey'], clue: 'Bebida alcohólica destilada de cereales malteados y envejecida en barricas, célebre en Escocia e Irlanda.' },
        { matchType: 'contains', answer: 'hardware', aliases: [], clue: 'Conjunto de componentes físicos de un equipo informático, como discos, pantalla y chips.' },
        { matchType: 'contains', answer: 'clown', aliases: [], clue: 'Término internacional usado en teatro y circo para referirse al arte del payaso.' }
      ],
      X: [
        { matchType: 'contains', answer: 'éxito', aliases: [], clue: 'Resultado feliz y sobresaliente de un proyecto, estreno o empresa.' },
        { matchType: 'contains', answer: 'próximo', aliases: ['próxima'], clue: 'Adjetivo que indica que algo está muy cercano en el tiempo o en la distancia.' },
        { matchType: 'contains', answer: 'contexto', aliases: [], clue: 'Entorno o conjunto de circunstancias que ayudan a comprender una frase o un hecho.' }
      ],
      Y: [
        { matchType: 'starts', answer: 'yacimiento', aliases: [], clue: 'Lugar natural o arqueológico donde se descubren restos antiguos o recursos minerales.' },
        { matchType: 'contains', answer: 'ensayo', aliases: [], clue: 'Género literario de reflexión o sesión previa de práctica antes de un concierto u obra teatral.' },
        { matchType: 'contains', answer: 'proyecto', aliases: [], clue: 'Plan organizado de trabajo con metas y presupuesto para llevar a cabo una idea.' }
      ],
      Z: [
        { matchType: 'starts', answer: 'zoco', aliases: [], clue: 'Mercado tradicional al aire libre o cubierto muy característico de las ciudades árabes.' },
        { matchType: 'contains', answer: 'plaza', aliases: [], clue: 'Espacio urbano abierto rodeado de edificios donde suele reunirse la gente en pueblos y ciudades.' },
        { matchType: 'contains', answer: 'belleza', aliases: [], clue: 'Cualidad estética de una obra, paisaje o persona que despierta admiración.' }
      ]
    },

    'adult-medium': {
      A: [
        { matchType: 'starts', answer: 'amnistía', aliases: [], clue: 'Medida legislativa excepcional que extingue la responsabilidad penal de determinados delitos políticos.' },
        { matchType: 'starts', answer: 'arancel', aliases: ['aranceles'], clue: 'Impuesto oficial aplicado por un país a la importación o exportación de mercancías en frontera.' },
        { matchType: 'starts', answer: 'aforismo', aliases: [], clue: 'Sentencia breve y doctrinal que resume una regla o reflexión filosófica en pocas palabras.' }
      ],
      B: [
        { matchType: 'starts', answer: 'bienal', aliases: [], clue: 'Exposición artística o congreso internacional que se celebra cada dos años, como la de Venecia.' },
        { matchType: 'starts', answer: 'boicot', aliases: [], clue: 'Acción colectiva de negarse a comprar productos o mantener relaciones comerciales como protesta.' },
        { matchType: 'starts', answer: 'bilingüismo', aliases: [], clue: 'Uso habitual y fluido de dos lenguas por parte de una persona o en una comunidad.' }
      ],
      C: [
        { matchType: 'starts', answer: 'consenso', aliases: [], clue: 'Acuerdo alcanzado por consentimiento general entre los distintos miembros de un grupo.' },
        { matchType: 'starts', answer: 'crónica', aliases: [], clue: 'Relato periodístico o histórico que narra acontecimientos siguiendo su orden temporal.' },
        { matchType: 'starts', answer: 'canon', aliases: [], clue: 'Regla o modelo de proporciones artísticas, o lista de obras consideradas clásicas esenciales.' }
      ],
      D: [
        { matchType: 'starts', answer: 'dogma', aliases: [], clue: 'Proposición que se asienta como principio firme, innegable y fuera de discusión.' },
        { matchType: 'starts', answer: 'demagogia', aliases: [], clue: 'Práctica política consistente en halagar con promesas fáciles los sentimientos populares para ganar poder.' },
        { matchType: 'starts', answer: 'distopía', aliases: [], clue: 'Representación ficticia de una sociedad futura indeseable marcada por la opresión o el desastre.' }
      ],
      E: [
        { matchType: 'starts', answer: 'eufemismo', aliases: [], clue: 'Expresión suave o decorosa empleada para sustituir otra considerada dura, malsonante o incómoda.' },
        { matchType: 'starts', answer: 'estoicismo', aliases: [], clue: 'Escuela filosófica grecorromana que promueve la fortaleza y dominio sereno frente a la adversidad.' },
        { matchType: 'starts', answer: 'escepticismo', aliases: [], clue: 'Actitud crítica de duda que exige pruebas sólidas antes de aceptar una afirmación como cierta.' }
      ],
      F: [
        { matchType: 'starts', answer: 'filología', aliases: [], clue: 'Ciencia humanística que estudia las lenguas y culturas a través de sus textos escritos.' },
        { matchType: 'starts', answer: 'fresco', aliases: [], clue: 'Técnica de pintura mural ejecutada sobre yeso húmedo, famosa en la Capilla Sixtina.' },
        { matchType: 'starts', answer: 'fuero', aliases: ['fueros'], clue: 'Estatuto jurídico histórico o privilegio normativo propio de un territorio o estamento.' }
      ],
      G: [
        { matchType: 'starts', answer: 'gótico', aliases: [], clue: 'Estilo arquitectónico medieval caracterizado por arcos apuntados, vidrieras luminosas y catedrales altas.' },
        { matchType: 'starts', answer: 'globalización', aliases: [], clue: 'Proceso mundial de creciente interdependencia económica, tecnológica y cultural entre países.' },
        { matchType: 'starts', answer: 'galicismo', aliases: [], clue: 'Palabra o giro lingüístico procedente del francés incorporado al idioma español, como bricolaje o chófer.' }
      ],
      H: [
        { matchType: 'starts', answer: 'hito', aliases: [], clue: 'Acontecimiento clave que marca un punto de inflexión en la historia, o mojón que señala un camino.' },
        { matchType: 'starts', answer: 'heterogéneo', aliases: ['heterogénea'], clue: 'Compuesto por partes o elementos de distinta naturaleza.' },
        { matchType: 'starts', answer: 'historiografía', aliases: [], clue: 'Disciplina que estudia los métodos, fuentes y escuelas con que se escribe la historia.' }
      ],
      I: [
        { matchType: 'starts', answer: 'inmunidad', aliases: [], clue: 'Resistencia biológica frente a una enfermedad o prerrogativa legal que protege a diplomáticos.' },
        { matchType: 'starts', answer: 'ironía', aliases: [], clue: 'Burla fina y disimulada que consiste en dar a entender lo contrario de lo que se dice literalmente.' },
        { matchType: 'starts', answer: 'intriga', aliases: [], clue: 'Trama llena de suspense y manejo cauteloso que mantiene en tensión a lectores o espectadores.' }
      ],
      J: [
        { matchType: 'starts', answer: 'jurisdicción', aliases: [], clue: 'Autoridad y ámbito territorial dentro del cual un juez o tribunal ejerce poder legal.' },
        { matchType: 'starts', answer: 'junta', aliases: [], clue: 'Asamblea de directivos, accionistas o representantes reunidos para tomar decisiones.' },
        { matchType: 'starts', answer: 'jovial', aliases: [], clue: 'Adjetivo que describe a una persona alegre, festiva y de trato apacible.' }
      ],
      K: [
        { matchType: 'starts', answer: 'kamikaze', aliases: [], clue: 'Piloto suicida japonés de la Segunda Guerra Mundial o, en sentido figurado, alguien temerario.' },
        { matchType: 'starts', answer: 'karma', aliases: [], clue: 'Concepto de religiones índicas según el cual cada acción genera consecuencias futuras equivalentes.' },
        { matchType: 'starts', answer: 'kremlin', aliases: [], clue: 'Conjunto monumental fortificado en el corazón de Moscú que sirve de sede presidencial rusa.' }
      ],
      L: [
        { matchType: 'starts', answer: 'laicismo', aliases: [], clue: 'Principio político que defiende la independencia y neutralidad del Estado frente a toda religión.' },
        { matchType: 'starts', answer: 'legado', aliases: [], clue: 'Herencia cultural, moral o material que una generación o figura ilustre deja a la posteridad.' },
        { matchType: 'starts', answer: 'linaje', aliases: [], clue: 'Ascendencia o descendencia histórica de una familia, especialmente noble.' }
      ],
      M: [
        { matchType: 'starts', answer: 'manifiesto', aliases: [], clue: 'Escrito público solemne mediante el cual un grupo político o artístico expone sus principios.' },
        { matchType: 'starts', answer: 'matiz', aliases: ['matices'], clue: 'Grado sutil de diferencia entre colores, sonidos o significados cercanos.' },
        { matchType: 'starts', answer: 'meritocracia', aliases: [], clue: 'Sistema social en el que los cargos y recompensas se asignan según el talento y esfuerzo individual.' }
      ],
      N: [
        { matchType: 'starts', answer: 'neologismo', aliases: [], clue: 'Vocablo o acepción nueva que se introduce en una lengua, a menudo por avances técnicos.' },
        { matchType: 'starts', answer: 'narrativa', aliases: [], clue: 'Conjunto de obras literarias de ficción en prosa y arte de contar historias.' },
        { matchType: 'starts', answer: 'nocivo', aliases: ['nociva'], clue: 'Adjetivo que señala que una sustancia o hábito resulta dañino o perjudicial.' }
      ],
      'Ñ': [
        { matchType: 'contains', answer: 'desempeño', aliases: [], clue: 'Cumplimiento y rendimiento con que una persona realiza las funciones de su cargo.' },
        { matchType: 'contains', answer: 'entraña', aliases: ['entrañas'], clue: 'Lo más íntimo y profundo de algo o cada órgano alojado en las cavidades del cuerpo.' },
        { matchType: 'contains', answer: 'viñeta', aliases: [], clue: 'Cada uno de los recuadros ilustrados que componen una historieta o cómic.' }
      ],
      O: [
        { matchType: 'starts', answer: 'obsoleto', aliases: ['obsoleta'], clue: 'Anticuado o inadecuado a las circunstancias, modas o tecnologías actuales.' },
        { matchType: 'starts', answer: 'omnisciente', aliases: [], clue: 'Tipo de narrador literario que conoce absolutamente todos los hechos y pensamientos de los personajes.' },
        { matchType: 'starts', answer: 'ortodoxia', aliases: [], clue: 'Conformidad estricta con los principios tradicionales de una doctrina o corriente.' }
      ],
      P: [
        { matchType: 'starts', answer: 'plebiscito', aliases: [], clue: 'Consulta popular directa sometida a votación ciudadana sobre una cuestión política fundamental.' },
        { matchType: 'starts', answer: 'polémica', aliases: [], clue: 'Controversia pública intensa entre opiniones enfrentadas sobre un asunto de actualidad.' },
        { matchType: 'starts', answer: 'preámbulo', aliases: [], clue: 'Exordio o introducción solemne que precede a una ley, constitución o discurso.' }
      ],
      Q: [
        { matchType: 'contains', answer: 'bosquejo', aliases: [], clue: 'Trazo inicial o primera idea poco perfilada de un dibujo o proyecto literario.' },
        { matchType: 'contains', answer: 'coloquio', aliases: [], clue: 'Conversación o debate organizado tras una conferencia o proyección de cine.' },
        { matchType: 'contains', answer: 'sequía', aliases: [], clue: 'Periodo prolongado de tiempo seco con escasez grave de lluvias y agua embalsada.' }
      ],
      R: [
        { matchType: 'starts', answer: 'referéndum', aliases: ['referendum'], clue: 'Procedimiento democrático mediante el cual los electores aprueban o rechazan una ley o reforma.' },
        { matchType: 'starts', answer: 'rigor', aliases: [], clue: 'Exactitud, severidad y precisión meticulosa en la investigación científica o periodística.' },
        { matchType: 'starts', answer: 'románico', aliases: [], clue: 'Estilo arquitectónico europeo de los siglos once y doce famoso por sus muros gruesos y arcos de medio punto.' }
      ],
      S: [
        { matchType: 'starts', answer: 'sátira', aliases: [], clue: 'Obra literaria o artística que ridiculiza vicios, costumbres o defectos políticos con ingenio.' },
        { matchType: 'starts', answer: 'sufragio', aliases: [], clue: 'Derecho constitucional al voto de los ciudadanos para elegir cargos públicos.' },
        { matchType: 'starts', answer: 'síntesis', aliases: [], clue: 'Composición de un todo por la reunión de sus partes, o resumen esencial de una materia.' }
      ],
      T: [
        { matchType: 'starts', answer: 'tregua', aliases: [], clue: 'Suspensión temporal de hostilidades acordada entre bandos enfrentados.' },
        { matchType: 'starts', answer: 'tecnocracia', aliases: [], clue: 'Modelo de gestión pública en el que predominan técnicos y especialistas sobre políticos tradicionales.' },
        { matchType: 'starts', answer: 'trascendencia', aliases: [], clue: 'Importancia grave y repercusión duradera de un hecho o decisión.' }
      ],
      U: [
        { matchType: 'starts', answer: 'ubicuidad', aliases: [], clue: 'Cualidad de estar presente simultáneamente en muchos lugares.' },
        { matchType: 'starts', answer: 'umbral', aliases: [], clue: 'Entrada o nivel mínimo a partir del cual comienza a percibirse un fenómeno o estímulo.' },
        { matchType: 'contains', answer: 'bula', aliases: [], clue: 'Documento pontificio sellado con plomo que concedía privilegios o dispensas en la historia.' }
      ],
      V: [
        { matchType: 'starts', answer: 'veto', aliases: [], clue: 'Facultad legal que permite a un jefe de Estado o miembro de un consejo bloquear una decisión.' },
        { matchType: 'starts', answer: 'virtuoso', aliases: ['virtuosa'], clue: 'Intérprete musical que domina su instrumento con técnica extraordinaria.' },
        { matchType: 'starts', answer: 'vanguardia', aliases: [], clue: 'Parte más avanzada de un movimiento artístico o intelectual que abre nuevos caminos.' }
      ],
      W: [
        { matchType: 'contains', answer: 'darwinismo', aliases: [], clue: 'Teoría biológica basada en la selección natural y evolución de las especies.' },
        { matchType: 'contains', answer: 'hollywood', aliases: [], clue: 'Barrio de Los Ángeles convertido en símbolo mundial de la industria cinematográfica.' },
        { matchType: 'contains', answer: 'hawái', aliases: ['hawai'], clue: 'Archipiélago volcánico del Pacífico incorporado como el quincuagésimo estado de Estados Unidos.' }
      ],
      X: [
        { matchType: 'contains', answer: 'axioma', aliases: [], clue: 'Principio fundamental tan claro que sirve de base lógica sin necesitar demostración.' },
        { matchType: 'contains', answer: 'anexo', aliases: [], clue: 'Documento o apéndice unido al final de un informe o contrato para ampliarlo.' },
        { matchType: 'contains', answer: 'léxico', aliases: [], clue: 'Caudal de palabras y expresiones que conforman el vocabulario de una lengua.' }
      ],
      Y: [
        { matchType: 'starts', answer: 'yugo', aliases: [], clue: 'Pieza de madera que une a dos bueyes o, en sentido figurado, dominio opresivo impuesto a un pueblo.' },
        { matchType: 'contains', answer: 'epopeya', aliases: [], clue: 'Poema narrativo extenso de estilo elevado que canta hazañas heroicas fundacionales.' },
        { matchType: 'contains', answer: 'ensayista', aliases: [], clue: 'Escritor dedicado a cultivar el género literario reflexivo e interpretativo.' }
      ],
      Z: [
        { matchType: 'starts', answer: 'zafarrancho', aliases: [], clue: 'Limpieza general rápida o preparación apresurada de la tripulación de un barco para una maniobra.' },
        { matchType: 'contains', answer: 'mecenazgo', aliases: [], clue: 'Protección económica y patrocinio cultural que una entidad brinda a artistas o investigadores.' },
        { matchType: 'contains', answer: 'esbozo', aliases: [], clue: 'Bosquejo inicial o exposición sumaria de los rasgos esenciales de una obra.' }
      ]
    },

    'adult-hard': {
      A: [
        { matchType: 'starts', answer: 'apología', aliases: [], clue: 'Discurso de palabra o por escrito en defensa encendida o alabanza de alguien o de una doctrina.' },
        { matchType: 'starts', answer: 'anfibología', aliases: [], clue: 'Doble sentido o vicio del lenguaje que permite interpretar una cláusula de dos modos distintos.' },
        { matchType: 'starts', answer: 'ascetismo', aliases: [], clue: 'Doctrina filosófica y religiosa que busca la perfección moral mediante la austeridad y renuncia material.' }
      ],
      B: [
        { matchType: 'starts', answer: 'bucólico', aliases: ['bucólica'], clue: 'Perteneciente a la poesía pastoril o relativo a la vida serena e idealizada del campo.' },
        { matchType: 'starts', answer: 'barroquismo', aliases: [], clue: 'Exceso de adorno, recargamiento expresivo o afectación en el estilo literario y artístico.' },
        { matchType: 'starts', answer: 'bipartidismo', aliases: [], clue: 'Sistema político dominado de manera estable por dos grandes partidos que se alternan en el poder.' }
      ],
      C: [
        { matchType: 'starts', answer: 'casuística', aliases: [], clue: 'Consideración minuciosa de los diversos casos particulares previsibles en ética o derecho.' },
        { matchType: 'starts', answer: 'cismático', aliases: ['cisma'], clue: 'División o discordia profunda que separa a los miembros de una iglesia o comunidad.' },
        { matchType: 'starts', answer: 'crematístico', aliases: ['crematística'], clue: 'Relativo al arte de acumular riqueza o únicamente orientado al interés pecuniario.' }
      ],
      D: [
        { matchType: 'starts', answer: 'dialéctica', aliases: [], clue: 'Arte de dialogar, argumentar y contrastar tesis contrapuestas para alcanzar una síntesis racional.' },
        { matchType: 'starts', answer: 'dicotomía', aliases: [], clue: 'División estricta de un concepto o materia en dos partes o categorías excluyentes.' },
        { matchType: 'starts', answer: 'disquisición', aliases: [], clue: 'Examen riguroso y extenso, a veces digresivo, sobre algún punto particular de una materia.' }
      ],
      E: [
        { matchType: 'starts', answer: 'eclecticismo', aliases: [], clue: 'Modo de juzgar u obrar que adopta una postura intermedia conciliando ideas de diversas escuelas.' },
        { matchType: 'starts', answer: 'escolástica', aliases: [], clue: 'Corriente filosófica y teológica medieval que procuró conciliar la razón aristotélica con la fe.' },
        { matchType: 'starts', answer: 'exacerbación', aliases: ['exacerbar'], clue: 'Agravamiento intenso de un síntoma, conflicto o sentimiento ya existente.' }
      ],
      F: [
        { matchType: 'starts', answer: 'fáctico', aliases: ['fáctica'], clue: 'Basado estrictamente en los hechos reales y comprobables, en oposición a lo meramente teórico.' },
        { matchType: 'starts', answer: 'filípica', aliases: [], clue: 'Invectiva o reprensión muy severa, llamada así por los discursos de Demóstenes contra Filipo de Macedonia.' },
        { matchType: 'starts', answer: 'frugal', aliases: ['frugalidad'], clue: 'Parco y moderado en comer y beber, o sencillo y carente de lujos.' }
      ],
      G: [
        { matchType: 'starts', answer: 'gerontocracia', aliases: [], clue: 'Forma de gobierno en la que la autoridad política está reservada a los ancianos.' },
        { matchType: 'starts', answer: 'gongorismo', aliases: [], clue: 'Estilo poético culterano del Siglo de Oro célebre por sus metáforas complejas e hipérbatos.' },
        { matchType: 'starts', answer: 'garrulería', aliases: ['gárrulo'], clue: 'Charla excesiva, vana e insustancial, o adjetivo aplicado a quien habla demasiado.' }
      ],
      H: [
        { matchType: 'starts', answer: 'hipérbaton', aliases: [], clue: 'Figura literaria que altera el orden sintáctico habitual de las palabras en la oración.' },
        { matchType: 'starts', answer: 'hagiografía', aliases: [], clue: 'Historia de la vida de los santos o biografía excesivamente elogiosa y acrítica.' },
        { matchType: 'starts', answer: 'hedonismo', aliases: [], clue: 'Doctrina ética que identifica el placer y la ausencia de dolor como fin supremo de la vida.' }
      ],
      I: [
        { matchType: 'starts', answer: 'inmarcesible', aliases: [], clue: 'Adjetivo poético culto que designa aquello que no puede marchitarse jamás.' },
        { matchType: 'starts', answer: 'iconoclasta', aliases: [], clue: 'Persona que niega y desafía el culto a las imágenes o rechaza la autoridad de los modelos consagrados.' },
        { matchType: 'starts', answer: 'iniquidad', aliases: [], clue: 'Maldad profunda o injusticia moral grave.' }
      ],
      J: [
        { matchType: 'starts', answer: 'jeremiada', aliases: [], clue: 'Lamentación exagerada y lastimera, en alusión al profeta bíblico.' },
        { matchType: 'starts', answer: 'jurisconsulto', aliases: [], clue: 'Jurista eminente dedicado al estudio, interpretación y resolución de cuestiones de derecho.' },
        { matchType: 'starts', answer: 'jansenismo', aliases: [], clue: 'Movimiento teológico católico del siglo diecisiete muy riguroso en moral, influyente en Pascal.' }
      ],
      K: [
        { matchType: 'starts', answer: 'katana', aliases: [], clue: 'Sable japonés curvo de un solo filo portado tradicionalmente por los samuráis.' },
        { matchType: 'starts', answer: 'kaiser', aliases: ['káiser'], clue: 'Título imperial utilizado por los soberanos de Alemania y Austria, derivado del latín Caesar.' },
        { matchType: 'starts', answer: 'krausismo', aliases: [], clue: 'Corriente filosófica alemana del siglo diecinueve de enorme influencia educativa en la España moderna.' }
      ],
      L: [
        { matchType: 'starts', answer: 'laconismo', aliases: [], clue: 'Cualidad de expresarse con extrema concisión y economía verbal.' },
        { matchType: 'starts', answer: 'logomaquia', aliases: [], clue: 'Discusión estéril en que se atiende más a las palabras que al fondo del asunto.' },
        { matchType: 'starts', answer: 'lúdico', aliases: ['lúdica'], clue: 'Perteneciente o relativo al juego y al esparcimiento.' }
      ],
      M: [
        { matchType: 'starts', answer: 'metonimia', aliases: [], clue: 'Tropo que designa una cosa con el nombre de otra con la que guarda relación de causa o proximidad.' },
        { matchType: 'starts', answer: 'mayéutica', aliases: [], clue: 'Método dialéctico atribuido a Sócrates que induce al interlocutor a descubrir la verdad mediante preguntas.' },
        { matchType: 'starts', answer: 'misantropía', aliases: [], clue: 'Aversión o desconfianza generalizada hacia el trato humano y la sociedad.' }
      ],
      N: [
        { matchType: 'starts', answer: 'narcisismo', aliases: [], clue: 'Excesiva complacencia en la consideración de las propias facultades o imagen.' },
        { matchType: 'starts', answer: 'némesis', aliases: [], clue: 'Rival implacable o justicia retributiva inspirada en la diosa griega de la venganza equilibradora.' },
        { matchType: 'starts', answer: 'nomotético', aliases: ['nomotética'], clue: 'Calificativo de las ciencias orientadas a formular leyes generales universales.' }
      ],
      'Ñ': [
        { matchType: 'contains', answer: 'saña', aliases: [], clue: 'Intención rencorosa, furor cruel y ensañamiento con que se ataca a alguien.' },
        { matchType: 'contains', answer: 'patraña', aliases: [], clue: 'Mentira o noticia fabulosa de pura invención.' },
        { matchType: 'contains', answer: 'ñandú', aliases: [], clue: 'Ave corredora sudamericana no voladora de gran tamaño emparentada con el avestruz.' }
      ],
      O: [
        { matchType: 'starts', answer: 'ontología', aliases: [], clue: 'Parte de la metafísica que trata del ser en general y de sus propiedades trascendentales.' },
        { matchType: 'starts', answer: 'oprobio', aliases: [], clue: 'Ignominia, afrenta o deshonra pública muy grave.' },
        { matchType: 'starts', answer: 'oráculo', aliases: [], clue: 'Respuesta divina consultada en santuarios antiguos como Delfos y lugar donde se pronunciaba.' }
      ],
      P: [
        { matchType: 'starts', answer: 'proselitismo', aliases: [], clue: 'Celo activo y constante por ganar seguidores o adeptos para una doctrina o partido.' },
        { matchType: 'starts', answer: 'paralogismo', aliases: [], clue: 'Razonamiento falso cometido de buena fe sin intención deliberada de engañar.' },
        { matchType: 'starts', answer: 'perspicacia', aliases: [], clue: 'Agudeza intelectual notable para penetrar y comprender asuntos complejos.' }
      ],
      Q: [
        { matchType: 'starts', answer: 'quintaesencia', aliases: [], clue: 'Lo más puro, acendrado y esencial de una doctrina, sustancia o cualidad.' },
        { matchType: 'contains', answer: 'inquisición', aliases: [], clue: 'Antiguo tribunal eclesiástico establecido en Europa para investigar y juzgar delitos contra la fe.' },
        { matchType: 'contains', answer: 'anarquía', aliases: [], clue: 'Ausencia de poder público o doctrina política que propugna la supresión de toda autoridad estatal.' }
      ],
      R: [
        { matchType: 'starts', answer: 'recóndito', aliases: ['recóndita'], clue: 'Muy escondido, reservado y oculto a la vista o al entendimiento.' },
        { matchType: 'starts', answer: 'reminiscencia', aliases: [], clue: 'Recuerdo vago e impreciso o eco estilístico de una obra anterior en otra.' },
        { matchType: 'starts', answer: 'refutación', aliases: ['refutar'], clue: 'Demostración argumentada de la falsedad o invalidez de una tesis ajena.' }
      ],
      S: [
        { matchType: 'starts', answer: 'silogismo', aliases: [], clue: 'Argumento deductivo clásico compuesto de dos premisas y una conclusión necesaria.' },
        { matchType: 'starts', answer: 'sincretismo', aliases: [], clue: 'Sistema filosófico o religioso que combina y concilia elementos de doctrinas diferentes.' },
        { matchType: 'starts', answer: 'sofisma', aliases: [], clue: 'Razón o argumento aparente empleado deliberadamente para defender una falsedad.' }
      ],
      T: [
        { matchType: 'starts', answer: 'teleología', aliases: [], clue: 'Doctrina filosófica que explica los fenómenos en función de sus causas finales o propósitos.' },
        { matchType: 'starts', answer: 'tergiversar', aliases: ['tergiversación'], clue: 'Dar una interpretación forzada o errónea a palabras o acontecimientos para distorsionar su sentido.' },
        { matchType: 'starts', answer: 'timocracia', aliases: [], clue: 'Forma de gobierno en la que solo participan los ciudadanos que poseen determinado capital o honor.' }
      ],
      U: [
        { matchType: 'starts', answer: 'unívoco', aliases: ['unívoca'], clue: 'Término o interpretación que tiene siempre el mismo significado sin ambigüedad posible.' },
        { matchType: 'starts', answer: 'usurpación', aliases: ['usurpar'], clue: 'Apoderamiento ilegítimo de una propiedad, dignidad o cargo que pertenece a otro.' },
        { matchType: 'contains', answer: 'augurio', aliases: [], clue: 'Presagio o señal interpretada en la antigüedad romana para vaticinar el porvenir.' }
      ],
      V: [
        { matchType: 'starts', answer: 'verosimilitud', aliases: [], clue: 'Apariencia de verdadero que hace creíble un relato dentro de las reglas de la ficción.' },
        { matchType: 'starts', answer: 'venalidad', aliases: ['venal'], clue: 'Cualidad deshonesta de quien se deja sobornar fácilmente con dádivas o dinero.' },
        { matchType: 'starts', answer: 'vaticinio', aliases: [], clue: 'Predicción o anuncio profético de acontecimientos futuros.' }
      ],
      W: [
        { matchType: 'contains', answer: 'swahili', aliases: ['suajili'], clue: 'Lengua bantú franca de África oriental muy hablada en Kenia y Tanzania.' },
        { matchType: 'contains', answer: 'newtoniano', aliases: ['newtoniana'], clue: 'Relativo a la mecánica clásica y la gravitación formuladas por el físico inglés del siglo diecisiete.' },
        { matchType: 'starts', answer: 'weberiano', aliases: ['weberiana'], clue: 'Perteneciente al pensamiento sociológico del autor alemán de La ética protestante y el espíritu del capitalismo.' }
      ],
      X: [
        { matchType: 'contains', answer: 'paroxismo', aliases: [], clue: 'Exaltación extrema de los afectos y pasiones o punto culminante de una crisis.' },
        { matchType: 'contains', answer: 'praxis', aliases: [], clue: 'Práctica concreta por oposición a la mera teoría abstracta.' },
        { matchType: 'contains', answer: 'heterodoxia', aliases: [], clue: 'Disconformidad con el dogma o la doctrina fundamental de una corriente establecida.' }
      ],
      Y: [
        { matchType: 'starts', answer: 'yacer', aliases: [], clue: 'Estar echada o tendida una persona, o reposar un cuerpo en una sepultura.' },
        { matchType: 'contains', answer: 'apoyatura', aliases: [], clue: 'Nota musical breve de adorno que se apoya sobre otra principal tomando parte de su valor.' },
        { matchType: 'contains', answer: 'epopeya', aliases: [], clue: 'Composición poética extensa de estilo grandioso que narra gestas legendarias de un pueblo.' }
      ],
      Z: [
        { matchType: 'starts', answer: 'zascandil', aliases: [], clue: 'Persona enredadora, informal e inquieta que pretende entrometerse en todo.' },
        { matchType: 'starts', answer: 'zootecnia', aliases: [], clue: 'Ciencia aplicada que estudia la cría, mejora genética y aprovechamiento racional de animales domésticos.' },
        { matchType: 'contains', answer: 'bizarría', aliases: [], clue: 'Gallardía, valor esforzado y generosidad caballeresca del ánimo.' }
      ]
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXTRA_QUESTIONS;
  } else if (global.RoscoKids && global.RoscoKids.Questions && typeof global.RoscoKids.Questions.addQuestions === 'function') {
    global.RoscoKids.Questions.addQuestions(EXTRA_QUESTIONS);
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';

  const BANK_DATA = {
    '4-6': {
      A: [
        {
          matchType: 'starts',
          answer: 'abuelo',
          aliases: ['abuelito'],
          clue: 'Papá de mamá o de papá que nos da abrazos y nos cuenta cuentos bonitos.'
        },
        {
          matchType: 'starts',
          answer: 'amarillo',
          aliases: ['amarilla'],
          clue: 'Color brillante del sol, de los pollitos y de los plátanos.'
        },
        {
          matchType: 'starts',
          answer: 'arcoíris',
          aliases: ['arco iris'],
          clue: 'Banda curva de siete colores que aparece en el cielo cuando llueve y sale el sol.'
        },
        {
          matchType: 'starts',
          answer: 'almohada',
          aliases: ['almohadita'],
          clue: 'Cojín blandito donde apoyamos la cabeza para dormir cómodos en la cama.'
        },
        {
          matchType: 'starts',
          answer: 'autobús',
          aliases: ['bus', 'autobus'],
          clue: 'Vehículo muy grande con muchos asientos que lleva a los niños al colegio.'
        },
        {
          matchType: 'starts',
          answer: 'ardilla',
          aliases: ['ardillita'],
          clue: 'Animalito rápido de cola esponjosa que sube a los árboles y guarda nueces.'
        },
        {
          matchType: 'starts',
          answer: 'abrigo',
          aliases: ['abriguito'],
          clue: 'Prenda gordita y calentita que nos ponemos encima cuando salimos y hace frío.'
        },
        {
          matchType: 'starts',
          answer: 'aguacate',
          aliases: ['palta'],
          clue: 'Fruta verde por fuera y cremosa por dentro con un hueso grande y redondo.'
        },
        {
          matchType: 'starts',
          answer: 'arroz',
          aliases: [],
          clue: 'Granitos blancos pequeñitos que cocinamos con salsa de tomate o en la paella.'
        },
        {
          matchType: 'starts',
          answer: 'aleta',
          aliases: ['aletas'],
          clue: 'Parte del cuerpo que mueven los peces y delfines para nadar por el agua.'
        },
        {
          matchType: 'starts',
          answer: 'ala',
          aliases: ['alas', 'alita'],
          clue: 'Parte del cuerpo que mueven los pájaros y las mariposas para volar por el cielo.'
        },
        {
          matchType: 'starts',
          answer: 'alfombra',
          aliases: ['alfombrita'],
          clue: 'Tela gruesa y suavecita que ponemos en el suelo para jugar sin pasar frío.'
        },
        {
          matchType: 'starts',
          answer: 'ambulancia',
          aliases: [],
          clue: 'Vehículo con luces y sirena que lleva muy rápido al hospital a quien está malito.'
        },
        {
          matchType: 'starts',
          answer: 'astronauta',
          aliases: [],
          clue: 'Persona con casco y traje especial que viaja en cohete hasta el espacio.'
        },
        {
          matchType: 'starts',
          answer: 'arena',
          aliases: ['arenita'],
          clue: 'Polvito suave de la playa con el que hacemos castillos usando un cubo y una pala.'
        },
        {
          matchType: 'starts',
          answer: 'armario',
          aliases: ['armarito'],
          clue: 'Mueble grande con puertas donde colgamos y guardamos toda nuestra ropa.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'bebé',
          aliases: ['bebe', 'bebito'],
          clue: 'Persona recién nacida muy pequeñita que usa pañal y toma leche en biberón.'
        },
        {
          matchType: 'starts',
          answer: 'bufanda',
          aliases: ['bufandita'],
          clue: 'Tira larga de lana que nos enrollamos en el cuello cuando hace mucho frío.'
        },
        {
          matchType: 'starts',
          answer: 'burbuja',
          aliases: ['burbujas', 'burbujita', 'pompa'],
          clue: 'Bolita brillante llena de aire que hacemos soplando agua con jabón.'
        },
        {
          matchType: 'starts',
          answer: 'bosque',
          aliases: ['bosquecito'],
          clue: 'Lugar de la naturaleza lleno de muchísimos árboles, hojas y animalitos.'
        },
        {
          matchType: 'starts',
          answer: 'bruja',
          aliases: ['brujita'],
          clue: 'Personaje de los cuentos con sombrero puntiagudo que vuela montada en una escoba.'
        },
        {
          matchType: 'starts',
          answer: 'bombero',
          aliases: ['bombera', 'bomberos'],
          clue: 'Persona valiente con casco y manguera que apaga incendios y rescata gatitos.'
        },
        {
          matchType: 'starts',
          answer: 'brazo',
          aliases: ['brazos', 'bracito'],
          clue: 'Parte larga del cuerpo que une el hombro con la mano y sirve para abrazar.'
        },
        {
          matchType: 'starts',
          answer: 'blanco',
          aliases: ['blanca'],
          clue: 'Color clarito de la leche, de las nubes y de los muñecos de nieve.'
        },
        {
          matchType: 'starts',
          answer: 'biberón',
          aliases: ['bibi', 'mamadera'],
          clue: 'Botellita con tetina de goma donde toman leche los bebés.'
        },
        {
          matchType: 'starts',
          answer: 'beso',
          aliases: ['besito', 'besos'],
          clue: 'Gesto de cariño que damos juntando los labios en la mejilla de mamá o papá.'
        },
        {
          matchType: 'starts',
          answer: 'botón',
          aliases: ['botones', 'botoncito'],
          clue: 'Pieza redonda pequeñita cosida en la ropa que sirve para abrochar camisas y abrigos.'
        },
        {
          matchType: 'starts',
          answer: 'bolsa',
          aliases: ['bolsita', 'bolsas'],
          clue: 'Recipiente ligero de papel o tela con asas donde metemos la compra.'
        },
        {
          matchType: 'starts',
          answer: 'búho',
          aliases: ['buho', 'buhito'],
          clue: 'Pájaro nocturno de ojos muy grandes y redondos que dice uh uh en los árboles.'
        },
        {
          matchType: 'starts',
          answer: 'burro',
          aliases: ['burrito', 'asno'],
          clue: 'Animal gris de granja parecido al caballo pero más pequeño y con orejas larguísimas.'
        },
        {
          matchType: 'starts',
          answer: 'bigote',
          aliases: ['bigotes', 'bigotito'],
          clue: 'Pelitos largos que tienen los gatos junto a la nariz y algunos papás encima de la boca.'
        },
        {
          matchType: 'starts',
          answer: 'barro',
          aliases: ['lodo'],
          clue: 'Mezcla marrón y blandita de tierra con agua de lluvia que mancha las botas.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'camión',
          aliases: ['camioncito'],
          clue: 'Vehículo enorme con ruedas grandes que transporta cajas, arena o cosas pesadas.'
        },
        {
          matchType: 'starts',
          answer: 'caracol',
          aliases: ['caracolito'],
          clue: 'Animalito muy lento con antenitas que lleva una concha en espiral en la espalda.'
        },
        {
          matchType: 'starts',
          answer: 'cerdo',
          aliases: ['cerdito', 'chancho', 'cochino'],
          clue: 'Animal rosita de la granja con cola rizada que dice oink oink.'
        },
        {
          matchType: 'starts',
          answer: 'cielo',
          aliases: ['cielito'],
          clue: 'Espacio azul enorme sobre nuestras cabezas donde están las nubes, el sol y las estrellas.'
        },
        {
          matchType: 'starts',
          answer: 'corona',
          aliases: ['coronita'],
          clue: 'Adorno brillante con puntas que llevan los reyes y las princesas en la cabeza.'
        },
        {
          matchType: 'starts',
          answer: 'cebra',
          aliases: ['cebrita'],
          clue: 'Animal parecido al caballo con el cuerpo lleno de rayas blancas y negras.'
        },
        {
          matchType: 'starts',
          answer: 'cohete',
          aliases: ['cohetito'],
          clue: 'Nave espacial muy rápida que sube echando fuego para viajar hasta la luna.'
        },
        {
          matchType: 'starts',
          answer: 'columpio',
          aliases: ['columpios'],
          clue: 'Asiento colgado de cadenas en el parque donde nos balanceamos arriba y abajo.'
        },
        {
          matchType: 'starts',
          answer: 'cuento',
          aliases: ['cuentito', 'cuentos'],
          clue: 'Historia bonita con dibujos que nos leen antes de irnos a dormir.'
        },
        {
          matchType: 'starts',
          answer: 'cuerda',
          aliases: ['cuerdita', 'soga'],
          clue: 'Hilo grueso y largo que sirve para atar cosas o para jugar a saltar.'
        },
        {
          matchType: 'starts',
          answer: 'campana',
          aliases: ['campanita'],
          clue: 'Objeto de metal que cuelga en las torres y suena din don al moverse.'
        },
        {
          matchType: 'starts',
          answer: 'camiseta',
          aliases: ['camisa', 'playera', 'remera'],
          clue: 'Prenda ligera de mangas cortas que llevamos en el pecho y la barriga en verano.'
        },
        {
          matchType: 'starts',
          answer: 'calcetín',
          aliases: ['calcetines', 'media', 'medias'],
          clue: 'Prenda suave de tela que ponemos en cada pie antes de calzarnos el zapato.'
        },
        {
          matchType: 'starts',
          answer: 'cepillo',
          aliases: ['cepillito'],
          clue: 'Objeto con mango y pelitos suaves que usamos para peinarnos o lavarnos los dientes.'
        },
        {
          matchType: 'starts',
          answer: 'cereza',
          aliases: ['cerezas', 'cerecita'],
          clue: 'Fruta redonda, pequeñita y roja con rabito largo que suele venir de dos en dos.'
        },
        {
          matchType: 'starts',
          answer: 'castillo',
          aliases: ['castillito'],
          clue: 'Palacio grande de piedra con torres altas donde viven reyes y dragones en los cuentos.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'delfín',
          aliases: ['delfincito'],
          clue: 'Animal gris muy simpático del mar que salta feliz por encima de las olas.'
        },
        {
          matchType: 'starts',
          answer: 'dragón',
          aliases: ['dragoncito'],
          clue: 'Monstruo gigante de los cuentos que tiene alas, escamas y echa fuego por la boca.'
        },
        {
          matchType: 'starts',
          answer: 'dibujo',
          aliases: ['dibujito', 'dibujos'],
          clue: 'Imagen bonita que hacemos en un papel usando lápices de colores o pinturas.'
        },
        {
          matchType: 'starts',
          answer: 'doctor',
          aliases: ['doctora', 'médico'],
          clue: 'Persona con bata blanca que nos escucha el pecho y nos cura cuando estamos malitos.'
        },
        {
          matchType: 'starts',
          answer: 'dos',
          aliases: ['2'],
          clue: 'Número que viene justo después del uno, como la cantidad de ojos y manos que tenemos.'
        },
        {
          matchType: 'starts',
          answer: 'diez',
          aliases: ['10'],
          clue: 'Número que corresponde a todos los dedos que tenemos juntando las dos manos.'
        },
        {
          matchType: 'starts',
          answer: 'domingo',
          aliases: [],
          clue: 'Último día de la semana en el que no hay colegio y descansamos en familia.'
        },
        {
          matchType: 'starts',
          answer: 'desayuno',
          aliases: [],
          clue: 'Primera comida rica del día que tomamos por la mañana antes de salir de casa.'
        },
        {
          matchType: 'starts',
          answer: 'dentista',
          aliases: [],
          clue: 'Médico especial que revisa los dientes y las muelas para cuidar nuestra sonrisa.'
        },
        {
          matchType: 'starts',
          answer: 'disfraz',
          aliases: ['disfraces'],
          clue: 'Traje divertido de pirata, princesa o superhéroe que nos ponemos en carnaval.'
        },
        {
          matchType: 'starts',
          answer: 'diamante',
          aliases: ['diamantes'],
          clue: 'Piedra brillante y transparente que reluce muchísimo en las coronas y tesoros.'
        },
        {
          matchType: 'starts',
          answer: 'desierto',
          aliases: [],
          clue: 'Lugar enorme cubierto de arena donde hace muchísimo calor y caminan los camellos.'
        },
        {
          matchType: 'starts',
          answer: 'duende',
          aliases: ['duendecito'],
          clue: 'Personaje pequeñito y travieso de los cuentos con gorro puntiagudo que ayuda a Papá Noel.'
        },
        {
          matchType: 'starts',
          answer: 'dinero',
          aliases: [],
          clue: 'Monedas y billetes que usamos en las tiendas para pagar las cosas que compramos.'
        },
        {
          matchType: 'starts',
          answer: 'dominó',
          aliases: ['domino'],
          clue: 'Juego de mesa con fichas rectangulares llenas de puntitos blancos y negros.'
        },
        {
          matchType: 'starts',
          answer: 'despertador',
          aliases: [],
          clue: 'Relojito que suena rin rin por la mañana para que nos levantemos de la cama.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'espejo',
          aliases: ['espejito'],
          clue: 'Cristal mágico de la pared donde te ves a ti mismo cuando te miras.'
        },
        {
          matchType: 'starts',
          answer: 'espalda',
          aliases: ['espaldita'],
          clue: 'Parte de atrás de nuestro cuerpo donde llevamos colgada la mochila.'
        },
        {
          matchType: 'starts',
          answer: 'espada',
          aliases: ['espadita'],
          clue: 'Juguete largo con empuñadura que llevan los piratas y caballeros en los cuentos.'
        },
        {
          matchType: 'starts',
          answer: 'escudo',
          aliases: ['escudito'],
          clue: 'Pieza dura y redonda que usan los caballeros y superhéroes para protegerse.'
        },
        {
          matchType: 'starts',
          answer: 'estuche',
          aliases: ['estuchito'],
          clue: 'Bolsita con cremallera donde guardamos los lápices, pinturas y la goma en el colegio.'
        },
        {
          matchType: 'starts',
          answer: 'ensalada',
          aliases: ['ensaladita'],
          clue: 'Plato fresco y sano hecho con lechuga, tomate y otras verduras.'
        },
        {
          matchType: 'starts',
          answer: 'esponja',
          aliases: ['esponjita'],
          clue: 'Cosa blandita llena de agujeritos que hace mucha espuma cuando nos bañamos.'
        },
        {
          matchType: 'starts',
          answer: 'enfermera',
          aliases: ['enfermero'],
          clue: 'Persona amable del hospital que ayuda a los médicos y nos pone tiritas.'
        },
        {
          matchType: 'starts',
          answer: 'escuela',
          aliases: ['escuelita', 'colegio', 'cole'],
          clue: 'Lugar divertido al que vamos a aprender letras, números y jugar con amigos.'
        },
        {
          matchType: 'starts',
          answer: 'espacio',
          aliases: [],
          clue: 'Lugar gigante y oscuro más allá del cielo donde flotan los planetas y las estrellas.'
        },
        {
          matchType: 'starts',
          answer: 'esqueleto',
          aliases: ['esqueletito'],
          clue: 'Conjunto de todos los huesos blancos que tenemos por dentro del cuerpo.'
        },
        {
          matchType: 'starts',
          answer: 'estanque',
          aliases: ['estanquito'],
          clue: 'Charca grande de agua en el parque donde nadan los patos y saltan las ranas.'
        },
        {
          matchType: 'starts',
          answer: 'escarabajo',
          aliases: ['escarabajito'],
          clue: 'Insecto pequeño de caparazón duro y brillante que camina por la tierra.'
        },
        {
          matchType: 'starts',
          answer: 'espagueti',
          aliases: ['espaguetis'],
          clue: 'Pasta larga y finita que enrollamos en el tenedor para comerla con salsa de tomate.'
        },
        {
          matchType: 'starts',
          answer: 'enano',
          aliases: ['enanito', 'enanitos'],
          clue: 'Personaje muy bajito y simpático de los cuentos, como los siete amigos de Blancanieves.'
        },
        {
          matchType: 'starts',
          answer: 'escondite',
          aliases: [],
          clue: 'Juego divertido donde uno cuenta con los ojos cerrados y los demás buscan un rincón secreto.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'familia',
          aliases: [],
          clue: 'Grupo de personas que viven juntas y se quieren mucho, como mamá, papá y hermanos.'
        },
        {
          matchType: 'starts',
          answer: 'fantasma',
          aliases: ['fantasmita'],
          clue: 'Personaje blanco de los cuentos de miedo que flota y dice buuu.'
        },
        {
          matchType: 'starts',
          answer: 'faro',
          aliases: ['farito'],
          clue: 'Torre alta junto al mar con una luz muy fuerte para guiar a los barcos de noche.'
        },
        {
          matchType: 'starts',
          answer: 'flauta',
          aliases: ['flautita'],
          clue: 'Instrumento musical alargado con agujeritos que suena cuando soplamos.'
        },
        {
          matchType: 'starts',
          answer: 'foto',
          aliases: ['fotografía', 'fotos'],
          clue: 'Recuerdo en imagen que hacemos con la cámara o el móvil cuando sonreímos.'
        },
        {
          matchType: 'starts',
          answer: 'frío',
          aliases: ['frio'],
          clue: 'Sensación del invierno que hace que nos pongamos abrigo, gorro y bufanda.'
        },
        {
          matchType: 'starts',
          answer: 'fruta',
          aliases: ['frutas', 'frutita'],
          clue: 'Alimento dulce y sano que crece en los árboles, como la manzana, la pera o el plátano.'
        },
        {
          matchType: 'starts',
          answer: 'fuente',
          aliases: ['fuentecita'],
          clue: 'Lugar bonito de la plaza o el parque del que sale un chorrito de agua para beber.'
        },
        {
          matchType: 'starts',
          answer: 'fideo',
          aliases: ['fideos', 'fideíto'],
          clue: 'Pasta finita y corta que flota dentro de la sopa calentita.'
        },
        {
          matchType: 'starts',
          answer: 'fiesta',
          aliases: ['fiestita'],
          clue: 'Celebración alegre con globos, música, tarta y amigos, como en un cumpleaños.'
        },
        {
          matchType: 'starts',
          answer: 'flamenco',
          aliases: [],
          clue: 'Ave alta de plumas rosas que descansa apoyada sobre una sola patita.'
        },
        {
          matchType: 'starts',
          answer: 'flecha',
          aliases: ['flechita'],
          clue: 'Palito con punta que se dispara con un arco o señala un camino en un cartel.'
        },
        {
          matchType: 'starts',
          answer: 'flan',
          aliases: ['flancito'],
          clue: 'Postre dulce y blandito con caramelo por encima que tiembla cuando mueves el plato.'
        },
        {
          matchType: 'starts',
          answer: 'frente',
          aliases: ['frentecita'],
          clue: 'Parte lisa de la cara encima de los ojos donde nos tocan cuando tenemos fiebre.'
        },
        {
          matchType: 'starts',
          answer: 'furgoneta',
          aliases: ['furgonetita', 'camioneta'],
          clue: 'Vehículo más grande que un coche con mucho espacio atrás para llevar paquetes o bicicletas.'
        },
        {
          matchType: 'starts',
          answer: 'falda',
          aliases: ['faldita'],
          clue: 'Prenda de vestir que se ajusta a la cintura y cuelga alrededor de las piernas.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'galleta',
          aliases: ['galletas', 'galletita'],
          clue: 'Dulce crujiente y redondito que mojamos en la leche del desayuno o la merienda.'
        },
        {
          matchType: 'starts',
          answer: 'gusano',
          aliases: ['gusanito'],
          clue: 'Animalito largo, blandito y sin patas que se arrastra por la tierra o vive en una manzana.'
        },
        {
          matchType: 'starts',
          answer: 'guante',
          aliases: ['guantes', 'guantecito'],
          clue: 'Prenda con espacio para cada dedo que nos ponemos en las manos cuando hace frío.'
        },
        {
          matchType: 'starts',
          answer: 'granja',
          aliases: ['granjita'],
          clue: 'Lugar en el campo donde viven las vacas, las ovejas, los cerdos y las gallinas.'
        },
        {
          matchType: 'starts',
          answer: 'gorila',
          aliases: ['gorilita'],
          clue: 'Mono enorme, peludo y muy fuerte que se golpea el pecho en la selva.'
        },
        {
          matchType: 'starts',
          answer: 'guitarra',
          aliases: ['guitarrita'],
          clue: 'Instrumento musical de madera con cuerdas que se toca rasgueando con los dedos.'
        },
        {
          matchType: 'starts',
          answer: 'girasol',
          aliases: [],
          clue: 'Planta alta con una flor amarilla grandota que siempre mira hacia la luz del sol.'
        },
        {
          matchType: 'starts',
          answer: 'gigante',
          aliases: ['gigantón'],
          clue: 'Personaje enorme y altísimo de los cuentos, mucho más grande que una casa.'
        },
        {
          matchType: 'starts',
          answer: 'gota',
          aliases: ['gotita', 'gotas'],
          clue: 'Bolita pequeñita de agua que cae del cielo cuando llueve o de un grifo mal cerrado.'
        },
        {
          matchType: 'starts',
          answer: 'goma',
          aliases: ['gomita', 'borrador'],
          clue: 'Pieza blandita que usamos en el colegio para borrar lo que dibujamos mal con lápiz.'
        },
        {
          matchType: 'starts',
          answer: 'gallo',
          aliases: ['gallito'],
          clue: 'Ave de la granja con cresta roja en la cabeza que canta quiquiriquí al amanecer.'
        },
        {
          matchType: 'starts',
          answer: 'gaviota',
          aliases: ['gaviotita'],
          clue: 'Pájaro blanco y gris que vuela sobre la playa y el mar buscando comida.'
        },
        {
          matchType: 'starts',
          answer: 'grillo',
          aliases: ['grillito'],
          clue: 'Insecto pequeñito que salta por la hierba y canta cri cri por las noches.'
        },
        {
          matchType: 'starts',
          answer: 'garaje',
          aliases: ['cochera'],
          clue: 'Lugar cubierto con puerta grande donde aparcamos el coche para guardarlo.'
        },
        {
          matchType: 'starts',
          answer: 'genio',
          aliases: [],
          clue: 'Personaje mágico de los cuentos que vive dentro de una lámpara y concede tres deseos.'
        },
        {
          matchType: 'starts',
          answer: 'gol',
          aliases: ['goles'],
          clue: 'Grito de alegría que damos en el fútbol cuando la pelota entra dentro de la portería.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hada',
          aliases: ['hadita'],
          clue: 'Personaje mágico de los cuentos con alitas y varita que concede deseos.'
        },
        {
          matchType: 'starts',
          answer: 'hipopótamo',
          aliases: ['hipo'],
          clue: 'Animal gris enorme, gordito y con boca gigante que pasa el día metido en el río.'
        },
        {
          matchType: 'starts',
          answer: 'helicóptero',
          aliases: [],
          clue: 'Vehículo volador que sube hacia el cielo girando unas aspas grandes en el techo.'
        },
        {
          matchType: 'starts',
          answer: 'hamburguesa',
          aliases: ['hamburguesita'],
          clue: 'Comida rica con pan redondo, carne a la plancha, queso y salsa de tomate.'
        },
        {
          matchType: 'starts',
          answer: 'hielo',
          aliases: ['hielito', 'cubito'],
          clue: 'Agua que se ha puesto muy dura y fría en el congelador para enfriar bebidas.'
        },
        {
          matchType: 'starts',
          answer: 'hierba',
          aliases: ['yerba', 'césped', 'pasto'],
          clue: 'Plantitas verdes y finas que cubren el suelo de los parques y los campos.'
        },
        {
          matchType: 'starts',
          answer: 'hermano',
          aliases: ['hermanito', 'hermana', 'hermanita'],
          clue: 'Otro hijo de mamá y papá con el que compartes casa, abrazos y juegos.'
        },
        {
          matchType: 'starts',
          answer: 'hospital',
          aliases: [],
          clue: 'Edificio grande donde trabajan médicos y enfermeras para curar a las personas.'
        },
        {
          matchType: 'starts',
          answer: 'hombro',
          aliases: ['hombros', 'hombrito'],
          clue: 'Parte del cuerpo donde se unen los brazos con el cuello y apoyamos la mochila.'
        },
        {
          matchType: 'starts',
          answer: 'harina',
          aliases: [],
          clue: 'Polvo blanco muy fino con el que hacemos pan, galletas, pizzas y bizcochos.'
        },
        {
          matchType: 'starts',
          answer: 'huerto',
          aliases: ['huerta', 'huertito'],
          clue: 'Pequeño terreno con tierra donde plantamos tomates, lechugas y zanahorias.'
        },
        {
          matchType: 'starts',
          answer: 'humo',
          aliases: ['humito'],
          clue: 'Nube gris que sube al aire desde una chimenea o cuando algo se quema.'
        },
        {
          matchType: 'starts',
          answer: 'huella',
          aliases: ['huellas', 'huellita'],
          clue: 'Marca que dejan nuestros pies en la arena o las patitas de un perro en el barro.'
        },
        {
          matchType: 'starts',
          answer: 'héroe',
          aliases: ['heroína'],
          clue: 'Personaje muy valiente con capa o poderes que siempre salva a los demás.'
        },
        {
          matchType: 'starts',
          answer: 'hámster',
          aliases: ['hamster'],
          clue: 'Mascota peludita muy pequeña con mejillas gorditas a la que le encanta correr en una rueda.'
        },
        {
          matchType: 'starts',
          answer: 'hilo',
          aliases: ['hilito'],
          clue: 'Cuerda muy finita de colores que usamos con una aguja para coser un botón.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'imán',
          aliases: ['imancito'],
          clue: 'Objeto mágico que se pega a la puerta de la nevera y atrae cosas de metal.'
        },
        {
          matchType: 'starts',
          answer: 'invierno',
          aliases: [],
          clue: 'Estación más fría del año, cuando nieva, nos ponemos abrigos y llega la Navidad.'
        },
        {
          matchType: 'starts',
          answer: 'insecto',
          aliases: ['insectos'],
          clue: 'Animal pequeñito de seis patas y antenas, como la mariquita o el saltamontes.'
        },
        {
          matchType: 'starts',
          answer: 'impermeable',
          aliases: ['chubasquero'],
          clue: 'Abrigo especial que no deja pasar el agua para salir a la calle cuando llueve.'
        },
        {
          matchType: 'starts',
          answer: 'idea',
          aliases: ['ideíta'],
          clue: 'Pensamiento genial que se nos ocurre de repente en la cabeza, como una bombilla encendida.'
        },
        {
          matchType: 'starts',
          answer: 'incendio',
          aliases: [],
          clue: 'Fuego muy grande que los bomberos apagan con sus mangueras de agua.'
        },
        {
          matchType: 'starts',
          answer: 'instrumento',
          aliases: ['instrumentos'],
          clue: 'Objeto que sirve para hacer música, como el tambor, la flauta o la guitarra.'
        },
        {
          matchType: 'starts',
          answer: 'iceberg',
          aliases: [],
          clue: 'Montaña gigante de hielo que flota en el mar helado cerca de los pingüinos.'
        },
        {
          matchType: 'starts',
          answer: 'interruptor',
          aliases: ['apagador'],
          clue: 'Botoncito en la pared que apretamos para encender y apagar la luz de la habitación.'
        },
        {
          matchType: 'starts',
          answer: 'inyección',
          aliases: ['vacuna', 'pinchazo'],
          clue: 'Pinchacito rápido que nos pone la enfermera en el brazo para protegernos y no estar malitos.'
        },
        {
          matchType: 'starts',
          answer: 'izquierda',
          aliases: [],
          clue: 'Mano y dirección que están en el lado contrario a la derecha.'
        },
        {
          matchType: 'starts',
          answer: 'invitación',
          aliases: ['invitaciones'],
          clue: 'Tarjeta bonita que damos a nuestros amigos para que vengan a nuestra fiesta de cumpleaños.'
        },
        {
          matchType: 'starts',
          answer: 'internet',
          aliases: [],
          clue: 'Red gigante donde vemos dibujos animados, canciones y vídeos en la tableta o el ordenador.'
        },
        {
          matchType: 'starts',
          answer: 'inglés',
          aliases: [],
          clue: 'Idioma que aprendemos en el colegio para decir hello, red, blue y cat.'
        },
        {
          matchType: 'starts',
          answer: 'invento',
          aliases: ['inventos'],
          clue: 'Cosa nueva y genial que alguien crea por primera vez para ayudar a las personas.'
        },
        {
          matchType: 'starts',
          answer: 'invisible',
          aliases: [],
          clue: 'Palabra mágica que significa que algo está delante de nosotros pero no se puede ver.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jaula',
          aliases: ['jaulita'],
          clue: 'Casita con barrotes donde viven algunos pajaritos o hámsteres en casa.'
        },
        {
          matchType: 'starts',
          answer: 'jarra',
          aliases: ['jarrita'],
          clue: 'Recipiente grande con asa que usamos para servir agua o limonada en los vasos.'
        },
        {
          matchType: 'starts',
          answer: 'jabalí',
          aliases: [],
          clue: 'Animal salvaje del bosque parecido a un cerdo peludo con colmillos curvos.'
        },
        {
          matchType: 'starts',
          answer: 'jaguar',
          aliases: [],
          clue: 'Gato gigante y muy rápido de la selva con piel amarilla llena de manchas negras.'
        },
        {
          matchType: 'starts',
          answer: 'jersey',
          aliases: ['suéter', 'pulóver'],
          clue: 'Prenda calentita de lana de manga larga que nos ponemos por la cabeza en invierno.'
        },
        {
          matchType: 'starts',
          answer: 'jueves',
          aliases: [],
          clue: 'Día de la semana que va después del miércoles y antes del viernes.'
        },
        {
          matchType: 'starts',
          answer: 'juego',
          aliases: ['juegos', 'jueguito'],
          clue: 'Actividad divertida con reglas, como el escondite o el parchís, para pasarlo bien con amigos.'
        },
        {
          matchType: 'starts',
          answer: 'jefe',
          aliases: ['jefa'],
          clue: 'Persona que manda y organiza a todo un equipo o a un barco pirata.'
        },
        {
          matchType: 'starts',
          answer: 'joya',
          aliases: ['joyas', 'joyita'],
          clue: 'Piedra preciosa, collar o anillo brillante que guardan los piratas en un cofre.'
        },
        {
          matchType: 'starts',
          answer: 'jeringa',
          aliases: ['jeringuilla'],
          clue: 'Tubito con émbolo que usamos para medir el jarabe cuando estamos malitos.'
        },
        {
          matchType: 'starts',
          answer: 'jarabe',
          aliases: ['jarabito'],
          clue: 'Medicina líquida y dulce que tomamos con cucharita cuando tenemos tos.'
        },
        {
          matchType: 'starts',
          answer: 'junio',
          aliases: [],
          clue: 'Mes en el que termina el colegio y empieza el calorcito del verano.'
        },
        {
          matchType: 'starts',
          answer: 'julio',
          aliases: [],
          clue: 'Mes muy caluroso de vacaciones de verano que viene justo después de junio.'
        },
        {
          matchType: 'starts',
          answer: 'jungla',
          aliases: [],
          clue: 'Bosque tropical con muchísimos árboles altos y lianas donde viven monos y tigres.'
        },
        {
          matchType: 'starts',
          answer: 'jinete',
          aliases: [],
          clue: 'Persona que sabe montar y galopar muy bien encima de un caballo.'
        },
        {
          matchType: 'starts',
          answer: 'judo',
          aliases: [],
          clue: 'Deporte japonés con traje blanco y cinturón de colores donde se aprende a caer sin hacerse daño.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kilo',
          aliases: ['kilogramo', 'kilos'],
          clue: 'Medida de peso que usamos en la tienda cuando compramos naranjas o patatas.'
        },
        {
          matchType: 'starts',
          answer: 'karate',
          aliases: ['kárate'],
          clue: 'Deporte con traje blanco donde se dan patadas al aire y se saluda con respeto.'
        },
        {
          matchType: 'starts',
          answer: 'kiosco',
          aliases: ['quiosco'],
          clue: 'Caseta pequeñita en la calle donde venden cromos, revistas y chucherías.'
        },
        {
          matchType: 'starts',
          answer: 'karaoke',
          aliases: [],
          clue: 'Juego musical divertido en el que cantas con micrófono siguiendo la letra en pantalla.'
        },
        {
          matchType: 'starts',
          answer: 'kayak',
          aliases: [],
          clue: 'Barquita estrecha y ligera que se mueve remando por el río o el mar.'
        },
        {
          matchType: 'starts',
          answer: 'kung fu',
          aliases: ['kungfu'],
          clue: 'Arte marcial de China muy famoso gracias a una película de un oso panda gracioso.'
        },
        {
          matchType: 'starts',
          answer: 'kebab',
          aliases: [],
          clue: 'Comida rica en pan enrollado con carne asada, lechuga y salsa blanca.'
        },
        {
          matchType: 'starts',
          answer: 'kilómetro',
          aliases: ['kilómetros'],
          clue: 'Medida muy larga que cuentan los coches cuando viajamos lejos por la carretera.'
        },
        {
          matchType: 'contains',
          answer: 'bikini',
          aliases: ['biquini'],
          clue: 'Traje de baño de dos piezas que se usa en la playa o en la piscina en verano.'
        },
        {
          matchType: 'contains',
          answer: 'vikingo',
          aliases: ['vikingos', 'vikinga'],
          clue: 'Marinero antiguo de los cuentos que viajaba en barcos de dragón con casco de cuernos.'
        },
        {
          matchType: 'contains',
          answer: 'skate',
          aliases: [],
          clue: 'Tabla con cuatro rueditas sobre la que nos subimos para patinar por el parque.'
        },
        {
          matchType: 'contains',
          answer: 'husky',
          aliases: [],
          clue: 'Perro peludo de ojos azules que vive en la nieve y tira de los trineos.'
        },
        {
          matchType: 'contains',
          answer: 'hockey',
          aliases: [],
          clue: 'Deporte divertido en el que se golpea un disco o una pelotita usando un palo curvo.'
        },
        {
          matchType: 'contains',
          answer: 'rock',
          aliases: [],
          clue: 'Estilo de música muy alegre y ruidoso con guitarras eléctricas y batería para bailar.'
        },
        {
          matchType: 'contains',
          answer: 'basket',
          aliases: ['básquet'],
          clue: 'Nombre corto y deportivo para el baloncesto, donde encestamos la pelota en una canasta.'
        },
        {
          matchType: 'contains',
          answer: 'anorak',
          aliases: [],
          clue: 'Abrigo gordito con capucha que nos ponemos cuando nieva o hace muchísimo frío.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'lobo',
          aliases: ['lobito'],
          clue: 'Animal gris del bosque parecido a un perro grande que aúlla en el cuento de Caperucita.'
        },
        {
          matchType: 'starts',
          answer: 'loro',
          aliases: ['lorito'],
          clue: 'Pájaro tropical de plumas muy coloridas que sabe repetir las palabras que decimos.'
        },
        {
          matchType: 'starts',
          answer: 'limón',
          aliases: ['limoncito'],
          clue: 'Fruta amarilla de sabor muy ácido cuyo zumo refrescante tomamos con agua y azúcar.'
        },
        {
          matchType: 'starts',
          answer: 'lámpara',
          aliases: ['lamparita'],
          clue: 'Objeto con bombilla que encendemos para iluminar la habitación cuando es de noche.'
        },
        {
          matchType: 'starts',
          answer: 'lago',
          aliases: ['laguito'],
          clue: 'Lugar grande lleno de agua dulce rodeado de tierra y montañas donde nadan los patos.'
        },
        {
          matchType: 'starts',
          answer: 'lazo',
          aliases: ['lacito'],
          clue: 'Cinta de colores atada de forma bonita que ponemos en el pelo o encima de un regalo.'
        },
        {
          matchType: 'starts',
          answer: 'lechuga',
          aliases: ['lechuguita'],
          clue: 'Verdura de hojas verdes y crujientes con la que preparamos las ensaladas.'
        },
        {
          matchType: 'starts',
          answer: 'lengua',
          aliases: ['lengüita'],
          clue: 'Parte blandita y rosada que tenemos dentro de la boca para saborear los helados.'
        },
        {
          matchType: 'starts',
          answer: 'linterna',
          aliases: ['linternita'],
          clue: 'Tubito con pilas y bombilla que llevamos en la mano para ver en la oscuridad.'
        },
        {
          matchType: 'starts',
          answer: 'lupa',
          aliases: ['lupita'],
          clue: 'Cristal redondo con mango que hace que las hormigas y las letras parezcan gigantes.'
        },
        {
          matchType: 'starts',
          answer: 'lagarto',
          aliases: ['lagartija', 'lagartito'],
          clue: 'Animal verde de cola larga y cuatro patitas que corre rápido por las piedras al sol.'
        },
        {
          matchType: 'starts',
          answer: 'lunes',
          aliases: [],
          clue: 'Primer día de la semana en el que volvemos al colegio después del fin de semana.'
        },
        {
          matchType: 'starts',
          answer: 'lana',
          aliases: ['lanita'],
          clue: 'Pelo suave y calentito de las ovejas con el que se tejen gorros y bufandas.'
        },
        {
          matchType: 'starts',
          answer: 'ladrillo',
          aliases: ['ladrillos', 'ladrillito'],
          clue: 'Bloque duro de color rojo con el que se construyen las casas, como la del tercer cerdito.'
        },
        {
          matchType: 'starts',
          answer: 'leopardo',
          aliases: [],
          clue: 'Felino muy rápido y trepador de color amarillo con manchas negras que vive en la sabana.'
        },
        {
          matchType: 'starts',
          answer: 'lavadora',
          aliases: [],
          clue: 'Máquina grande de casa que da vueltas con agua y jabón para dejar limpia nuestra ropa.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'mamá',
          aliases: ['mama', 'madre', 'mami'],
          clue: 'Mujer especial de nuestra familia que nos cuida, nos abraza y nos quiere muchísimo.'
        },
        {
          matchType: 'starts',
          answer: 'mar',
          aliases: ['océano'],
          clue: 'Agua azul gigantesca y salada con olas donde nadan las ballenas y vamos en verano.'
        },
        {
          matchType: 'starts',
          answer: 'miel',
          aliases: [],
          clue: 'Líquido dorado muy dulce y pegajoso que fabrican las abejas y adoran los osos.'
        },
        {
          matchType: 'starts',
          answer: 'mochila',
          aliases: ['mochilita'],
          clue: 'Bolsa con dos asas que nos colgamos a la espalda para llevar el almuerzo y los libros.'
        },
        {
          matchType: 'starts',
          answer: 'música',
          aliases: ['musiquita'],
          clue: 'Sonidos bonitos y canciones que escuchamos para bailar y cantar alegres.'
        },
        {
          matchType: 'starts',
          answer: 'mago',
          aliases: ['maga', 'maguito'],
          clue: 'Personaje con chistera y varita que hace trucos asombrosos como sacar un conejo de un sombrero.'
        },
        {
          matchType: 'starts',
          answer: 'manta',
          aliases: ['mantita', 'cobija'],
          clue: 'Tela grande y calentita con la que nos tapamos en el sofá o en la cama.'
        },
        {
          matchType: 'starts',
          answer: 'moto',
          aliases: ['motocicleta', 'motito'],
          clue: 'Vehículo muy rápido de dos ruedas que hace brum brum y obliga a ponerse casco.'
        },
        {
          matchType: 'starts',
          answer: 'mosca',
          aliases: ['mosquita'],
          clue: 'Bichito volador pequeño y oscuro que zumba y se posa en la comida.'
        },
        {
          matchType: 'starts',
          answer: 'martillo',
          aliases: ['martillito'],
          clue: 'Herramienta con mango y cabeza pesada que sirve para golpear clavos.'
        },
        {
          matchType: 'starts',
          answer: 'monstruo',
          aliases: ['monstruito'],
          clue: 'Criatura peluda o graciosa de los cuentos con muchos ojos o cuernos.'
        },
        {
          matchType: 'starts',
          answer: 'maestra',
          aliases: ['maestro', 'profe', 'profesora'],
          clue: 'Persona simpática del colegio que nos enseña a leer, dibujar y cantar canciones.'
        },
        {
          matchType: 'starts',
          answer: 'melón',
          aliases: ['meloncito'],
          clue: 'Fruta grande, redonda y muy dulce que comemos fresquita en verano.'
        },
        {
          matchType: 'starts',
          answer: 'maleta',
          aliases: ['maletita'],
          clue: 'Caja grande con ruedas y asa donde metemos la ropa cuando nos vamos de viaje.'
        },
        {
          matchType: 'starts',
          answer: 'medusa',
          aliases: ['medusita'],
          clue: 'Animal transparente del mar parecido a una sombrilla que flota con tentáculos.'
        },
        {
          matchType: 'starts',
          answer: 'mapa',
          aliases: ['mapita'],
          clue: 'Dibujo grande con caminos, islas y mares que usan los piratas para encontrar un tesoro.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nido',
          aliases: ['nidito'],
          clue: 'Casita redonda de ramitas que construyen los pájaros en los árboles para sus huevos.'
        },
        {
          matchType: 'starts',
          answer: 'noche',
          aliases: ['nochecita'],
          clue: 'Momento oscuro del día cuando se esconde el sol, salen las estrellas y dormimos.'
        },
        {
          matchType: 'starts',
          answer: 'negro',
          aliases: ['negra'],
          clue: 'Color muy oscuro del cielo nocturno, del carbón y de las rayas de la cebra.'
        },
        {
          matchType: 'starts',
          answer: 'nevera',
          aliases: ['refrigerador', 'frigorífico', 'heladera'],
          clue: 'Mueble grande de la cocina que enfría por dentro para guardar la leche y los yogures.'
        },
        {
          matchType: 'starts',
          answer: 'nuez',
          aliases: ['nueces', 'nuececita'],
          clue: 'Fruto seco de cáscara marrón muy dura que les encanta comer a las ardillas.'
        },
        {
          matchType: 'starts',
          answer: 'nave',
          aliases: ['nave espacial'],
          clue: 'Vehículo fantástico que viaja por el espacio entre estrellas y planetas.'
        },
        {
          matchType: 'starts',
          answer: 'número',
          aliases: ['números', 'numerito'],
          clue: 'Símbolo que usamos para contar cosas, como el uno, el dos y el tres.'
        },
        {
          matchType: 'starts',
          answer: 'nadar',
          aliases: [],
          clue: 'Mover brazos y piernas dentro de la piscina o el mar para avanzar sin hundirse.'
        },
        {
          matchType: 'starts',
          answer: 'nudo',
          aliases: ['nudito'],
          clue: 'Enredo apretado que hacemos con los cordones de los zapatos para que no se suelten.'
        },
        {
          matchType: 'starts',
          answer: 'navidad',
          aliases: [],
          clue: 'Fiesta mágica de diciembre cuando ponemos el árbol con luces y recibimos regalos.'
        },
        {
          matchType: 'starts',
          answer: 'nata',
          aliases: ['crema'],
          clue: 'Espuma blanca y muy dulce que ponemos encima de las fresas o de una tarta.'
        },
        {
          matchType: 'starts',
          answer: 'nota',
          aliases: ['notas', 'notita'],
          clue: 'Cada uno de los sonidos musicales que cantamos, como do, re, mi, fa y sol.'
        },
        {
          matchType: 'starts',
          answer: 'niebla',
          aliases: [],
          clue: 'Nube blanca muy baja pegada al suelo que nos impide ver las cosas de lejos.'
        },
        {
          matchType: 'starts',
          answer: 'nutria',
          aliases: ['nutrita'],
          clue: 'Animal peludo y juguetón que vive en los ríos, nada genial y juega con piedritas.'
        },
        {
          matchType: 'starts',
          answer: 'nueve',
          aliases: ['9'],
          clue: 'Número que va justo después del ocho y antes del diez.'
        },
        {
          matchType: 'starts',
          answer: 'noria',
          aliases: [],
          clue: 'Atracción gigante y redonda de la feria que da vueltas muy arriba para ver la ciudad.'
        }
      ],
      'Ñ': [
        {
          matchType: 'starts',
          answer: 'ñu',
          aliases: [],
          clue: 'Animal salvaje de África con cuernos curvos y barba que corre en manada por la sabana.'
        },
        {
          matchType: 'contains',
          answer: 'montaña',
          aliases: ['montañita'],
          clue: 'Elevación muy alta de rocas y tierra cuya cima a veces se cubre de nieve blanca.'
        },
        {
          matchType: 'contains',
          answer: 'cumpleaños',
          aliases: ['cumple'],
          clue: 'Día muy especial del año en el que soplamos las velas de la tarta y celebramos que crecemos.'
        },
        {
          matchType: 'contains',
          answer: 'pañal',
          aliases: ['pañales', 'pañalito'],
          clue: 'Prenda suave que llevan puesta los bebés para no mojar la ropa.'
        },
        {
          matchType: 'contains',
          answer: 'sueño',
          aliases: ['sueñito'],
          clue: 'Sensación que nos hace bostezar cuando llega la hora de ir a dormir.'
        },
        {
          matchType: 'contains',
          answer: 'cabaña',
          aliases: ['cabañita'],
          clue: 'Casita pequeña y acogedora construida con troncos de madera en medio del bosque.'
        },
        {
          matchType: 'contains',
          answer: 'castaña',
          aliases: ['castañas', 'castañita'],
          clue: 'Fruto marrón brillante que recogemos en otoño y comemos asado y calentito.'
        },
        {
          matchType: 'contains',
          answer: 'pestaña',
          aliases: ['pestañas', 'pestañita'],
          clue: 'Pelitos finos que tenemos en el borde de los párpados para proteger los ojos.'
        },
        {
          matchType: 'contains',
          answer: 'mañana',
          aliases: ['mañanita'],
          clue: 'Primera parte del día cuando sale el sol, nos despertamos y desayunamos.'
        },
        {
          matchType: 'contains',
          answer: 'otoño',
          aliases: [],
          clue: 'Estación del año en la que las hojas de los árboles se ponen marrones y caen al suelo.'
        },
        {
          matchType: 'contains',
          answer: 'leña',
          aliases: [],
          clue: 'Trozos de madera y troncos secos que ponemos en la chimenea para hacer fuego.'
        },
        {
          matchType: 'contains',
          answer: 'piñata',
          aliases: ['piñatita'],
          clue: 'Figura de cartón de colores colgada en las fiestas que rompemos para que caigan caramelos.'
        },
        {
          matchType: 'contains',
          answer: 'moño',
          aliases: ['moñito'],
          clue: 'Peinado redondo que se hace recogiendo todo el pelo en lo alto o detrás de la cabeza.'
        },
        {
          matchType: 'contains',
          answer: 'caña',
          aliases: ['cañita'],
          clue: 'Palo largo con hilo y anzuelo que se usa para pescar peces en el río o el mar.'
        },
        {
          matchType: 'contains',
          answer: 'bañador',
          aliases: ['traje de baño'],
          clue: 'Prenda que nos ponemos en verano para meternos en la piscina o en el mar.'
        },
        {
          matchType: 'contains',
          answer: 'pequeño',
          aliases: ['pequeña', 'pequeñito', 'chiquito'],
          clue: 'Lo contrario de grande, como una hormiga comparada con un elefante.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'oruga',
          aliases: ['oruguita'],
          clue: 'Bichito alargado y comilón que después de dormir en un capullo se convierte en mariposa.'
        },
        {
          matchType: 'starts',
          answer: 'ocho',
          aliases: ['8'],
          clue: 'Número de patas que tiene una araña y de brazos que tiene un pulpo.'
        },
        {
          matchType: 'starts',
          answer: 'oro',
          aliases: [],
          clue: 'Metal amarillo muy brillante con el que se hacen las coronas y las monedas de los piratas.'
        },
        {
          matchType: 'starts',
          answer: 'olla',
          aliases: ['ollita', 'cazuela'],
          clue: 'Recipiente grande con tapa que ponemos al fuego para cocinar sopa o macarrones.'
        },
        {
          matchType: 'starts',
          answer: 'ordenador',
          aliases: ['computadora', 'compu'],
          clue: 'Máquina con pantalla y teclado que usamos para escribir, dibujar o ver vídeos.'
        },
        {
          matchType: 'starts',
          answer: 'ombligo',
          aliases: ['ombliguito'],
          clue: 'Agujerito gracioso que todos tenemos justo en medio de la barriga.'
        },
        {
          matchType: 'starts',
          answer: 'ostra',
          aliases: ['ostrita'],
          clue: 'Concha dura del mar que a veces guarda dentro una bolita blanca llamada perla.'
        },
        {
          matchType: 'starts',
          answer: 'orca',
          aliases: ['orquita'],
          clue: 'Ballena grande de color blanco y negro que salta muy alto en el océano.'
        },
        {
          matchType: 'starts',
          answer: 'orquesta',
          aliases: [],
          clue: 'Grupo grande de músicos tocando violines, trompetas y tambores todos a la vez.'
        },
        {
          matchType: 'starts',
          answer: 'oscuro',
          aliases: ['oscura', 'oscuridad'],
          clue: 'Cómo queda una habitación cuando apagamos todas las luces por la noche.'
        },
        {
          matchType: 'starts',
          answer: 'olor',
          aliases: ['olorcito'],
          clue: 'Lo que percibimos por la nariz cuando nos acercamos a una flor o a un pastel recién hecho.'
        },
        {
          matchType: 'starts',
          answer: 'ovni',
          aliases: ['platillo volante'],
          clue: 'Nave espacial redonda con luces en la que viajan los marcianos de los cuentos.'
        },
        {
          matchType: 'starts',
          answer: 'orangután',
          aliases: [],
          clue: 'Mono grande de pelo naranja y brazos larguísimos que vive en los árboles de la selva.'
        },
        {
          matchType: 'starts',
          answer: 'once',
          aliases: ['11'],
          clue: 'Número que viene justo después del diez y antes del doce.'
        },
        {
          matchType: 'starts',
          answer: 'orilla',
          aliases: ['orillita'],
          clue: 'Parte de la playa donde el agua del mar toca suavemente la arena.'
        },
        {
          matchType: 'starts',
          answer: 'ogro',
          aliases: ['ogrito'],
          clue: 'Monstruo grandote, verde y gruñón que vive en un pantano en los cuentos.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'papá',
          aliases: ['papa', 'padre', 'papi'],
          clue: 'Hombre especial de nuestra familia que nos cuida, juega con nosotros y nos da abrazos.'
        },
        {
          matchType: 'starts',
          answer: 'pan',
          aliases: ['pancito', 'panecillo'],
          clue: 'Alimento crujiente por fuera y blandito por dentro con el que hacemos los bocadillos.'
        },
        {
          matchType: 'starts',
          answer: 'pera',
          aliases: ['perita'],
          clue: 'Fruta jugosa de color verde o amarillo que es estrecha arriba y gordita abajo.'
        },
        {
          matchType: 'starts',
          answer: 'pie',
          aliases: ['pies', 'piecito'],
          clue: 'Parte que está al final de la pierna donde nos ponemos los calcetines y zapatos.'
        },
        {
          matchType: 'starts',
          answer: 'pelo',
          aliases: ['pelito', 'cabello'],
          clue: 'Hebras que nos crecen en la cabeza y que peinamos cada mañana con el cepillo.'
        },
        {
          matchType: 'starts',
          answer: 'pájaro',
          aliases: ['pajarito', 'ave'],
          clue: 'Animal con plumas, pico y dos alas que hace nidos en los árboles y vuela por el cielo.'
        },
        {
          matchType: 'starts',
          answer: 'pingüino',
          aliases: ['pingüinito'],
          clue: 'Ave blanca y negra que camina graciosa por el hielo y nada muy rápido en el mar frío.'
        },
        {
          matchType: 'starts',
          answer: 'pirata',
          aliases: ['piratita'],
          clue: 'Aventurero del mar con parche en el ojo y loro en el hombro que busca cofres de oro.'
        },
        {
          matchType: 'starts',
          answer: 'princesa',
          aliases: ['princesita'],
          clue: 'Hija de los reyes en los cuentos que lleva vestido bonito y una corona brillante.'
        },
        {
          matchType: 'starts',
          answer: 'piscina',
          aliases: ['piscinita', 'pileta', 'alberca'],
          clue: 'Lugar grande lleno de agua azul donde nos bañamos y nadamos en verano.'
        },
        {
          matchType: 'starts',
          answer: 'pijama',
          aliases: ['pijamita'],
          clue: 'Ropa cómoda y suave que nos ponemos por la noche para meternos en la cama.'
        },
        {
          matchType: 'starts',
          answer: 'pollito',
          aliases: ['pollo'],
          clue: 'Cría pequeñita, amarilla y esponjosa de la gallina que acaba de salir del huevo.'
        },
        {
          matchType: 'starts',
          answer: 'pantalón',
          aliases: ['pantalones', 'pantaloncito'],
          clue: 'Prenda de vestir con dos tubos largos para cubrir nuestras piernas.'
        },
        {
          matchType: 'starts',
          answer: 'paraguas',
          aliases: ['paraguitas'],
          clue: 'Objeto que abrimos sobre la cabeza para no mojarnos cuando cae la lluvia.'
        },
        {
          matchType: 'starts',
          answer: 'peluche',
          aliases: ['peluchito'],
          clue: 'Muñeco muy suave y blandito con forma de osito o animal que abrazamos al dormir.'
        },
        {
          matchType: 'starts',
          answer: 'plato',
          aliases: ['platito'],
          clue: 'Objeto redondo donde mamá y papá nos sirven la comida en la mesa.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quince',
          aliases: ['15'],
          clue: 'Número que viene justo después del catorce y antes del dieciséis.'
        },
        {
          matchType: 'starts',
          answer: 'quieto',
          aliases: ['quieta', 'quietos'],
          clue: 'Cómo debemos quedarnos en el juego de las estatuas, sin movernos ni un poquito.'
        },
        {
          matchType: 'contains',
          answer: 'parque',
          aliases: ['parquecito'],
          clue: 'Lugar divertido al aire libre con columpios, toboganes y árboles para jugar.'
        },
        {
          matchType: 'contains',
          answer: 'mariquita',
          aliases: [],
          clue: 'Bichito pequeñito y redondo de color rojo con puntitos negros que vuela por el jardín.'
        },
        {
          matchType: 'contains',
          answer: 'paquete',
          aliases: ['paquetito'],
          clue: 'Caja envuelta y cerrada que trae el cartero o llega llena de sorpresas.'
        },
        {
          matchType: 'contains',
          answer: 'periquito',
          aliases: [],
          clue: 'Pajarito pequeño de colores verde, azul o amarillo que canta alegre en casa.'
        },
        {
          matchType: 'contains',
          answer: 'peluquero',
          aliases: ['peluquera'],
          clue: 'Persona simpática que usa tijeras y peine para cortarnos el pelo.'
        },
        {
          matchType: 'contains',
          answer: 'esquimal',
          aliases: [],
          clue: 'Persona muy abrigada que en los cuentos vive en un iglú rodeado de nieve.'
        },
        {
          matchType: 'contains',
          answer: 'esquí',
          aliases: ['esquís', 'esquiar'],
          clue: 'Deporte de invierno en el que bajas por la nieve deslizando dos tablas en los pies.'
        },
        {
          matchType: 'contains',
          answer: 'equipo',
          aliases: [],
          clue: 'Grupo de niños que juegan juntos con la misma camiseta para ganar un partido.'
        },
        {
          matchType: 'contains',
          answer: 'vaquero',
          aliases: ['vaquera', 'vaqueros'],
          clue: 'Personaje de cuentos con sombrero y botas que monta a caballo y lanza un lazo.'
        },
        {
          matchType: 'contains',
          answer: 'chaqueta',
          aliases: ['chaquetita'],
          clue: 'Prenda de manga larga que se abrocha por delante y nos ponemos cuando refresca.'
        },
        {
          matchType: 'contains',
          answer: 'croqueta',
          aliases: ['croquetas', 'croquetita'],
          clue: 'Bolita crujiente y calentita de bechamel con jamón o pollo que encanta a los niños.'
        },
        {
          matchType: 'contains',
          answer: 'mantequilla',
          aliases: [],
          clue: 'Alimento amarillo y blandito hecho con leche que untamos en las tostadas del desayuno.'
        },
        {
          matchType: 'contains',
          answer: 'rosquilla',
          aliases: ['rosquillas', 'rosquillita'],
          clue: 'Dulce redondo con un agujerito en el centro que comemos en la merienda.'
        },
        {
          matchType: 'contains',
          answer: 'maquillaje',
          aliases: [],
          clue: 'Pinturas especiales de colores para pintarnos la cara de tigre o mariposa en las fiestas.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'rey',
          aliases: ['reyes'],
          clue: 'Señor importante de los cuentos que lleva corona, capa roja y vive en un castillo.'
        },
        {
          matchType: 'starts',
          answer: 'reina',
          aliases: [],
          clue: 'Señora elegante de los cuentos que lleva corona y gobierna el castillo junto al monarca.'
        },
        {
          matchType: 'starts',
          answer: 'reloj',
          aliases: ['relojito'],
          clue: 'Aparato con números y agujas que llevamos en la muñeca o en la pared para saber la hora.'
        },
        {
          matchType: 'starts',
          answer: 'robot',
          aliases: ['robotito'],
          clue: 'Máquina divertida de metal que anda, habla con voz rara y hace tareas sola.'
        },
        {
          matchType: 'starts',
          answer: 'rosa',
          aliases: ['rosita', 'rosado'],
          clue: 'Color clarito y bonito de los flamencos, los cerditos y el algodón de azúcar.'
        },
        {
          matchType: 'starts',
          answer: 'río',
          aliases: ['rio', 'riachuelo'],
          clue: 'Corriente larga de agua dulce que baja desde las montañas hasta llegar al mar.'
        },
        {
          matchType: 'starts',
          answer: 'ropa',
          aliases: ['ropita'],
          clue: 'Todas las prendas que nos ponemos cada día para vestirnos, como camisetas y pantalones.'
        },
        {
          matchType: 'starts',
          answer: 'rama',
          aliases: ['ramas', 'ramita'],
          clue: 'Cada uno de los brazos de madera que salen del tronco de un árbol y tienen hojas.'
        },
        {
          matchType: 'starts',
          answer: 'rodilla',
          aliases: ['rodillas', 'rodillita'],
          clue: 'Parte que está justo en medio de la pierna y nos deja doblarla para sentarnos o correr.'
        },
        {
          matchType: 'starts',
          answer: 'risa',
          aliases: ['risita', 'carcajada'],
          clue: 'Sonido alegre de ja ja ja que hacemos cuando alguien nos hace cosquillas o cuenta un chiste.'
        },
        {
          matchType: 'starts',
          answer: 'rinoceronte',
          aliases: ['rino'],
          clue: 'Animal gris enorme y pesado de África que tiene un gran cuerno encima de la nariz.'
        },
        {
          matchType: 'starts',
          answer: 'reno',
          aliases: ['renito'],
          clue: 'Animal con grandes cuernos que tira del trineo de Papá Noel por el cielo nevado.'
        },
        {
          matchType: 'starts',
          answer: 'roca',
          aliases: ['rocas', 'roquita'],
          clue: 'Piedra muy grande y dura que encontramos en las montañas y junto a la playa.'
        },
        {
          matchType: 'starts',
          answer: 'regadera',
          aliases: [],
          clue: 'Recipiente con asa y boquilla llena de agujeritos que usamos para echar agua a las plantas.'
        },
        {
          matchType: 'starts',
          answer: 'regla',
          aliases: ['reglita'],
          clue: 'Palito plano con números que usamos en el colegio para dibujar líneas bien rectas.'
        },
        {
          matchType: 'starts',
          answer: 'recreo',
          aliases: [],
          clue: 'Momento súper divertido del colegio en el que salimos al patio a almorzar y jugar con amigos.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sofá',
          aliases: ['sofa', 'sillón'],
          clue: 'Asiento grande y mullido del salón donde nos sentamos toda la familia a ver dibujos.'
        },
        {
          matchType: 'starts',
          answer: 'sábana',
          aliases: ['sábanas', 'sabanita'],
          clue: 'Tela grande y suave que cubre el colchón de la cama para dormir cómodos.'
        },
        {
          matchType: 'starts',
          answer: 'sapo',
          aliases: ['sapito'],
          clue: 'Animalito gordito parecido a la rana que vive cerca de los charcos y atrapa moscas.'
        },
        {
          matchType: 'starts',
          answer: 'selva',
          aliases: [],
          clue: 'Bosque enorme, caluroso y verde donde viven los monos, los loros y los tigres.'
        },
        {
          matchType: 'starts',
          answer: 'semáforo',
          aliases: [],
          clue: 'Poste en la calle con luces roja, amarilla y verde que dice cuándo pueden pasar los coches.'
        },
        {
          matchType: 'starts',
          answer: 'sirena',
          aliases: ['sirenita'],
          clue: 'Personaje mágico de los cuentos marinos que tiene cuerpo de niña arriba y cola de pez abajo.'
        },
        {
          matchType: 'starts',
          answer: 'sandía',
          aliases: ['sandia'],
          clue: 'Fruta gigante de verano verde por fuera y roja con pepitas negras por dentro.'
        },
        {
          matchType: 'starts',
          answer: 'sal',
          aliases: [],
          clue: 'Granitos blancos que echamos un poquito en las patatas fritas o la comida para darle sabor.'
        },
        {
          matchType: 'starts',
          answer: 'salchicha',
          aliases: ['salchichas', 'salchichita'],
          clue: 'Alimento alargado de carne que comemos en los perritos calientes o con patatas.'
        },
        {
          matchType: 'starts',
          answer: 'silbato',
          aliases: ['pito'],
          clue: 'Objeto pequeñito en el que soplamos para hacer un sonido muy agudo, como los árbitros.'
        },
        {
          matchType: 'starts',
          answer: 'semilla',
          aliases: ['semillas', 'semillita'],
          clue: 'Granito pequeñito que plantamos en la tierra con agua para que crezca una planta o una flor.'
        },
        {
          matchType: 'starts',
          answer: 'sombra',
          aliases: ['sombrita'],
          clue: 'Figura oscura con nuestra forma que aparece en el suelo cuando nos da el sol.'
        },
        {
          matchType: 'starts',
          answer: 'sábado',
          aliases: [],
          clue: 'Primer día del fin de semana, después del viernes, en el que no hay colegio.'
        },
        {
          matchType: 'starts',
          answer: 'sonrisa',
          aliases: ['sonrisita'],
          clue: 'Gesto bonito que hacemos con la boca hacia arriba cuando estamos muy felices.'
        },
        {
          matchType: 'starts',
          answer: 'saltamontes',
          aliases: [],
          clue: 'Insecto verde con patas traseras larguísimas que da saltos enormes por el campo.'
        },
        {
          matchType: 'starts',
          answer: 'sombrilla',
          aliases: ['sombrillita'],
          clue: 'Paraguas gigante de colores que clavamos en la arena de la playa para taparnos del sol.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tarta',
          aliases: ['pastel', 'torta', 'tartita'],
          clue: 'Bizcocho grande y dulce con crema y velas que comemos en los cumpleaños.'
        },
        {
          matchType: 'starts',
          answer: 'tobogán',
          aliases: ['resbaladilla', 'resbalín'],
          clue: 'Rampa larga y divertida del parque por la que subimos la escalera y nos deslizamos sentados.'
        },
        {
          matchType: 'starts',
          answer: 'tiburón',
          aliases: ['tiburoncito'],
          clue: 'Pez gigante del mar con una aleta arriba y la boca llena de dientes afilados.'
        },
        {
          matchType: 'starts',
          answer: 'teléfono',
          aliases: ['móvil', 'celular'],
          clue: 'Aparato que usamos para llamar y hablar con los abuelos aunque estén lejos.'
        },
        {
          matchType: 'starts',
          answer: 'tele',
          aliases: ['televisión', 'televisor'],
          clue: 'Pantalla grande del salón donde vemos dibujos animados y películas en familia.'
        },
        {
          matchType: 'starts',
          answer: 'tenedor',
          aliases: ['tenedorcito'],
          clue: 'Cubierto con puntitas que usamos para pinchar la carne o enrollar los espaguetis.'
        },
        {
          matchType: 'starts',
          answer: 'tijeras',
          aliases: ['tijera', 'tijeritas'],
          clue: 'Herramienta con dos hojas y agujeros para los dedos que sirve para cortar papel.'
        },
        {
          matchType: 'starts',
          answer: 'toalla',
          aliases: ['toallita'],
          clue: 'Tela suave y esponjosa con la que nos secamos el cuerpo al salir de la ducha o la piscina.'
        },
        {
          matchType: 'starts',
          answer: 'tormenta',
          aliases: [],
          clue: 'Mal tiempo con nubes muy oscuras, lluvia fuerte, truenos y relámpagos.'
        },
        {
          matchType: 'starts',
          answer: 'tractor',
          aliases: ['tractorcito'],
          clue: 'Vehículo grande del campo con ruedas enormes atrás que ayuda a los granjeros.'
        },
        {
          matchType: 'starts',
          answer: 'trineo',
          aliases: ['trineíto'],
          clue: 'Vehículo sin ruedas que se desliza por la nieve y usa Papá Noel para repartir regalos.'
        },
        {
          matchType: 'starts',
          answer: 'trompeta',
          aliases: ['trompetita'],
          clue: 'Instrumento musical brillante y dorado en el que soplamos para que suene muy fuerte.'
        },
        {
          matchType: 'starts',
          answer: 'tesoro',
          aliases: ['tesorito'],
          clue: 'Cofre secreto escondido por los piratas lleno de monedas de oro y joyas brillantes.'
        },
        {
          matchType: 'starts',
          answer: 'tres',
          aliases: ['3'],
          clue: 'Número de cerditos famosos en el cuento del lobo feroz, justo después del dos.'
        },
        {
          matchType: 'starts',
          answer: 'tío',
          aliases: ['tito'],
          clue: 'Hermano de mamá o de papá que nos hace bromas y juega con nosotros.'
        },
        {
          matchType: 'starts',
          answer: 'tirita',
          aliases: ['curita', 'bandita'],
          clue: 'Pegatina pequeñita que nos ponen cuando nos hacemos una herida en la rodilla.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'universo',
          aliases: [],
          clue: 'Todo el espacio gigante donde están las estrellas, la luna, el sol y todos los planetas.'
        },
        {
          matchType: 'starts',
          answer: 'uniforme',
          aliases: [],
          clue: 'Ropa igualita que llevan los niños en algunos colegios o los policías y bomberos.'
        },
        {
          matchType: 'starts',
          answer: 'urraca',
          aliases: [],
          clue: 'Pájaro blanco y negro muy listo al que le encantan las cosas brillantes.'
        },
        {
          matchType: 'starts',
          answer: 'último',
          aliases: ['última', 'ultimo'],
          clue: 'Niño que va al final de la fila, justo lo contrario del primero.'
        },
        {
          matchType: 'starts',
          answer: 'ukelele',
          aliases: [],
          clue: 'Guitarra pequeñita de cuatro cuerdas que suena muy alegre en las canciones de playa.'
        },
        {
          matchType: 'contains',
          answer: 'canguro',
          aliases: ['cangurito'],
          clue: 'Animal saltador de Australia que lleva a su bebé metido en una bolsa en la barriga.'
        },
        {
          matchType: 'contains',
          answer: 'chupete',
          aliases: ['chupón', 'chupetito'],
          clue: 'Objeto de goma que chupan los bebés para calmarse y quedarse dormidos.'
        },
        {
          matchType: 'contains',
          answer: 'cucurucho',
          aliases: ['cono'],
          clue: 'Galleta crujiente con forma de triángulo donde ponen las bolas de helado.'
        },
        {
          matchType: 'contains',
          answer: 'cubo',
          aliases: ['cubito', 'balde'],
          clue: 'Recipiente con asa que llenamos de arena en la playa para hacer castillos.'
        },
        {
          matchType: 'contains',
          answer: 'cuna',
          aliases: ['cunita'],
          clue: 'Camita pequeña con barrotes altos donde duermen seguros los bebés.'
        },
        {
          matchType: 'contains',
          answer: 'churro',
          aliases: ['churros', 'churrito'],
          clue: 'Masa frita, alargada y crujiente con azúcar que mojamos en chocolate caliente.'
        },
        {
          matchType: 'contains',
          answer: 'tucán',
          aliases: ['tucancito'],
          clue: 'Pájaro de la selva con plumas negras y un pico enorme de muchos colores brillantes.'
        },
        {
          matchType: 'contains',
          answer: 'cuaderno',
          aliases: ['libreta', 'cuadernito'],
          clue: 'Conjunto de hojas de papel unidas donde dibujamos y escribimos nuestras primeras letras.'
        },
        {
          matchType: 'contains',
          answer: 'hucha',
          aliases: ['alcancía', 'huchita'],
          clue: 'Cerdito de cerámica con una ranura arriba donde guardamos las monedas para ahorrar.'
        },
        {
          matchType: 'contains',
          answer: 'aguja',
          aliases: ['agujita'],
          clue: 'Palito muy fino de metal con un ojito en la punta donde metemos el hilo para coser.'
        },
        {
          matchType: 'contains',
          answer: 'peluca',
          aliases: ['peluquita'],
          clue: 'Pelo de mentira y de colores que nos ponemos en la cabeza para disfrazarnos de payaso.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vestido',
          aliases: ['vestidito'],
          clue: 'Prenda bonita de una sola pieza que llevan las niñas y las princesas de los cuentos.'
        },
        {
          matchType: 'starts',
          answer: 'verano',
          aliases: [],
          clue: 'Estación más calurosa del año, cuando no hay colegio y vamos a la playa o la piscina.'
        },
        {
          matchType: 'starts',
          answer: 'viento',
          aliases: ['vientecito'],
          clue: 'Aire que sopla fuerte en la calle, mueve las hojas de los árboles y hace volar las cometas.'
        },
        {
          matchType: 'starts',
          answer: 'volcán',
          aliases: ['volcancito'],
          clue: 'Montaña con un agujero arriba por donde a veces sale lava roja y humo.'
        },
        {
          matchType: 'starts',
          answer: 'violín',
          aliases: ['violincito'],
          clue: 'Instrumento musical pequeño de madera con cuerdas que se apoya en el hombro y se toca con arco.'
        },
        {
          matchType: 'starts',
          answer: 'viaje',
          aliases: ['viajecito'],
          clue: 'Aventura que hacemos en coche, tren o avión con maletas para visitar otro lugar.'
        },
        {
          matchType: 'starts',
          answer: 'vampiro',
          aliases: ['vampirito'],
          clue: 'Personaje de los cuentos con capa negra y colmillos que se convierte en murciélago.'
        },
        {
          matchType: 'starts',
          answer: 'vecino',
          aliases: ['vecina', 'vecinos'],
          clue: 'Persona simpática que vive en la casa o el piso justo al lado del nuestro.'
        },
        {
          matchType: 'starts',
          answer: 'viernes',
          aliases: [],
          clue: 'Último día de colegio de la semana, justo antes de empezar el sábado y el domingo.'
        },
        {
          matchType: 'starts',
          answer: 'velero',
          aliases: ['velerito'],
          clue: 'Barco bonito que navega por el mar empujado por el viento en sus telas blancas.'
        },
        {
          matchType: 'starts',
          answer: 'volante',
          aliases: ['volantito'],
          clue: 'Rueda que giran mamá y papá con las manos dentro del coche para doblar a los lados.'
        },
        {
          matchType: 'starts',
          answer: 'verdura',
          aliases: ['verduras', 'verdurita'],
          clue: 'Alimento muy sano que crece en la huerta, como la lechuga, el brócoli y la zanahoria.'
        },
        {
          matchType: 'starts',
          answer: 'vacaciones',
          aliases: [],
          clue: 'Días felices sin colegio en los que descansamos, jugamos y viajamos con la familia.'
        },
        {
          matchType: 'starts',
          answer: 'vagón',
          aliases: ['vagoncito'],
          clue: 'Cada una de las casitas con ruedas que van enganchadas unas detrás de otras formando un tren.'
        },
        {
          matchType: 'starts',
          answer: 'varita',
          aliases: ['varita mágica'],
          clue: 'Palito con una estrella en la punta que agitan las hadas y los magos para hacer magia.'
        },
        {
          matchType: 'starts',
          answer: 'valiente',
          aliases: [],
          clue: 'Persona que no tiene miedo y se atreve a hacer cosas difíciles, como un caballero o un bombero.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'wáter',
          aliases: ['water', 'váter'],
          clue: 'Asiento blanco del cuarto de baño donde hacemos pis y luego tiramos de la cadena.'
        },
        {
          matchType: 'starts',
          answer: 'wombat',
          aliases: [],
          clue: 'Animalito peludo y gordito de Australia parecido a un osito que cava túneles en la tierra.'
        },
        {
          matchType: 'starts',
          answer: 'walkie-talkie',
          aliases: ['walkie', 'walkietalkie'],
          clue: 'Aparatito de juguete con antena que sirve para hablar desde otra habitación diciendo cambio y corto.'
        },
        {
          matchType: 'starts',
          answer: 'windsurf',
          aliases: [],
          clue: 'Deporte de playa en el que navegas de pie sobre una tabla con una vela de colores.'
        },
        {
          matchType: 'starts',
          answer: 'waterpolo',
          aliases: [],
          clue: 'Deporte muy divertido que se juega nadando en la piscina y metiendo goles con una pelota.'
        },
        {
          matchType: 'starts',
          answer: 'webcam',
          aliases: [],
          clue: 'Cámara pequeñita del ordenador que sirve para ver a la familia en las videollamadas.'
        },
        {
          matchType: 'starts',
          answer: 'web',
          aliases: [],
          clue: 'Sitio de internet con juegos, cuentos y vídeos que abrimos en la tableta o el ordenador.'
        },
        {
          matchType: 'contains',
          answer: 'brownie',
          aliases: [],
          clue: 'Bizcocho cuadrado y blandito de chocolate muy rico que comemos de postre.'
        },
        {
          matchType: 'contains',
          answer: 'halloween',
          aliases: [],
          clue: 'Fiesta divertida de octubre en la que nos disfrazamos de fantasmas y brujas para pedir caramelos.'
        },
        {
          matchType: 'contains',
          answer: 'cowboy',
          aliases: [],
          clue: 'Palabra en inglés para el vaquero de los cuentos con sombrero y botas que monta a caballo.'
        },
        {
          matchType: 'contains',
          answer: 'snowboard',
          aliases: ['snow'],
          clue: 'Deporte de invierno en el que bajas por la nieve de pie encima de una sola tabla.'
        },
        {
          matchType: 'contains',
          answer: 'bowling',
          aliases: [],
          clue: 'Palabra en inglés para el juego donde lanzamos una bola pesada para tirar diez bolos.'
        },
        {
          matchType: 'contains',
          answer: 'hawái',
          aliases: ['hawai'],
          clue: 'Islas muy bonitas del océano con volcanes, playas de surf y collares de flores.'
        },
        {
          matchType: 'contains',
          answer: 'taekwondo',
          aliases: [],
          clue: 'Deporte con traje blanco y cinturones de colores en el que se practican patadas muy altas.'
        },
        {
          matchType: 'contains',
          answer: 'bungalow',
          aliases: ['bungaló'],
          clue: 'Casita bajita y acogedora de madera donde dormimos con la familia en un camping de vacaciones.'
        },
        {
          matchType: 'contains',
          answer: 'smartwatch',
          aliases: [],
          clue: 'Reloj moderno de muñeca con pantalla táctil que avisa de llamadas y cuenta nuestros pasos.'
        }
      ],
      X: [
        {
          matchType: 'contains',
          answer: 'excavadora',
          aliases: [],
          clue: 'Máquina amarilla gigante de las obras con una pala enorme para hacer agujeros en la tierra.'
        },
        {
          matchType: 'contains',
          answer: 'extintor',
          aliases: [],
          clue: 'Botella roja pesada colgada en la pared que echa espuma para apagar un fuego.'
        },
        {
          matchType: 'contains',
          answer: 'saxofón',
          aliases: ['saxo'],
          clue: 'Instrumento musical dorado y brillante con forma curvada que suena muy bien al soplar.'
        },
        {
          matchType: 'contains',
          answer: 'explorador',
          aliases: ['exploradora'],
          clue: 'Aventurero con sombrero y prismáticos que viaja por la selva descubriendo animales y tesoros.'
        },
        {
          matchType: 'contains',
          answer: 'extraterrestre',
          aliases: ['marciano', 'alien'],
          clue: 'Ser simpático de color verde con antenas que viene de otro planeta en un platillo volante.'
        },
        {
          matchType: 'contains',
          answer: 'experimento',
          aliases: [],
          clue: 'Prueba divertida que hacemos mezclando agua, colores o espuma para descubrir cómo pasan las cosas.'
        },
        {
          matchType: 'contains',
          answer: 'explosión',
          aliases: [],
          clue: 'Ruido fuertísimo de bum que ocurre cuando estalla un globo gigante o un fuego artificial.'
        },
        {
          matchType: 'contains',
          answer: 'claxon',
          aliases: ['bocina'],
          clue: 'Botón en el centro del volante del coche que apretamos para hacer pi pi.'
        },
        {
          matchType: 'contains',
          answer: 'examen',
          aliases: ['exámenes'],
          clue: 'Prueba con preguntas o dibujos que hacemos en el colegio para demostrar lo que aprendimos.'
        },
        {
          matchType: 'contains',
          answer: 'oxígeno',
          aliases: [],
          clue: 'Aire invisible y mágico que respiramos por la nariz para poder vivir y correr.'
        },
        {
          matchType: 'contains',
          answer: 'boxeador',
          aliases: ['boxeadora'],
          clue: 'Deportista que entrena golpeando un saco grande con dos guantes muy acolchados.'
        },
        {
          matchType: 'contains',
          answer: 'méxico',
          aliases: ['méjico'],
          clue: 'País alegre de América famoso por los tacos, los sombreros grandes y las piñatas.'
        },
        {
          matchType: 'contains',
          answer: 'sexto',
          aliases: ['sexta'],
          clue: 'Número de orden en la fila que va justo después del quinto y antes del séptimo.'
        },
        {
          matchType: 'contains',
          answer: 'fénix',
          aliases: ['ave fénix'],
          clue: 'Pájaro mágico de los cuentos con plumas brillantes de fuego que renace de sus cenizas.'
        },
        {
          matchType: 'contains',
          answer: 'texto',
          aliases: [],
          clue: 'Conjunto de letras y palabras escritas juntas en la página de un cuento.'
        },
        {
          matchType: 'contains',
          answer: 'exacto',
          aliases: ['exacta'],
          clue: 'Palabra que decimos cuando algo está perfecto, sin sobrar ni faltar nada.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yema',
          aliases: ['yemita'],
          clue: 'Bolita redonda de color amarillo que está en el centro del huevo.'
        },
        {
          matchType: 'starts',
          answer: 'yegua',
          aliases: [],
          clue: 'Mamá del potro, la hembra del caballo que corre feliz por el campo.'
        },
        {
          matchType: 'starts',
          answer: 'yate',
          aliases: [],
          clue: 'Barco blanco muy bonito y elegante en el que la gente pasea por el mar.'
        },
        {
          matchType: 'starts',
          answer: 'yoga',
          aliases: [],
          clue: 'Ejercicio tranquilo donde respiramos hondo y hacemos posturas divertidas como el perro o el árbol.'
        },
        {
          matchType: 'starts',
          answer: 'yeso',
          aliases: ['escayola'],
          clue: 'Pasta blanca que se pone dura para proteger un brazo o una pierna cuando se rompe un hueso.'
        },
        {
          matchType: 'starts',
          answer: 'yak',
          aliases: [],
          clue: 'Animal grandote y muy peludo con cuernos largos que vive en montañas altas con nieve.'
        },
        {
          matchType: 'contains',
          answer: 'raya',
          aliases: ['rayas', 'rayita'],
          clue: 'Línea recta de color que tienen las cebras y los tigres dibujada en el cuerpo.'
        },
        {
          matchType: 'contains',
          answer: 'ayuda',
          aliases: [],
          clue: 'Mano que tendemos a un amigo cuando necesita apoyo para hacer algo difícil.'
        },
        {
          matchType: 'contains',
          answer: 'mayo',
          aliases: [],
          clue: 'Mes bonito de la primavera lleno de flores que viene justo después de abril.'
        },
        {
          matchType: 'contains',
          answer: 'ayer',
          aliases: [],
          clue: 'Día que ya terminó y estuvo justo antes del día de hoy.'
        },
        {
          matchType: 'contains',
          answer: 'hoy',
          aliases: [],
          clue: 'Día que estamos viviendo en este momento, justo después de ayer.'
        },
        {
          matchType: 'contains',
          answer: 'coyote',
          aliases: [],
          clue: 'Animal salvaje del desierto parecido a un lobo que persigue al correcaminos en los dibujos.'
        },
        {
          matchType: 'contains',
          answer: 'papaya',
          aliases: [],
          clue: 'Fruta tropical dulce de color naranja por dentro con muchas semillitas negras en el centro.'
        },
        {
          matchType: 'contains',
          answer: 'mayonesa',
          aliases: ['mahonesa'],
          clue: 'Salsa blanca y suave hecha con huevo y aceite que echamos en bocadillos y ensaladillas.'
        },
        {
          matchType: 'contains',
          answer: 'boya',
          aliases: ['boyas'],
          clue: 'Pelota grande de color brillante que flota en el mar para marcar hasta dónde podemos nadar.'
        },
        {
          matchType: 'contains',
          answer: 'guacamayo',
          aliases: [],
          clue: 'Loro grandote de la selva con cola muy larga y plumas de colores rojo, azul y amarillo.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zorro',
          aliases: ['zorrito'],
          clue: 'Animal listo del bosque de pelo naranja y cola larga y esponjosa.'
        },
        {
          matchType: 'starts',
          answer: 'zoo',
          aliases: ['zoológico'],
          clue: 'Parque muy grande donde vamos de visita para ver leones, elefantes, jirafas y monos.'
        },
        {
          matchType: 'starts',
          answer: 'zumbido',
          aliases: [],
          clue: 'Ruido seguido de bzzz que hacen las abejas y los mosquitos al mover sus alitas.'
        },
        {
          matchType: 'starts',
          answer: 'zigzag',
          aliases: ['zig zag'],
          clue: 'Línea divertida que sube y baja haciendo picos seguidos, como la forma de un rayo.'
        },
        {
          matchType: 'contains',
          answer: 'pez',
          aliases: ['pececito', 'peces'],
          clue: 'Animal de colores con aletas y escamas que vive nadando dentro del agua.'
        },
        {
          matchType: 'contains',
          answer: 'pizza',
          aliases: ['pizzita'],
          clue: 'Comida redonda y riquísima de Italia con masa, salsa de tomate y queso derretido.'
        },
        {
          matchType: 'contains',
          answer: 'luz',
          aliases: ['luces', 'lucecita'],
          clue: 'Claridad que nos dan el sol de día y las lámparas de noche para poder ver.'
        },
        {
          matchType: 'contains',
          answer: 'cabeza',
          aliases: ['cabecita'],
          clue: 'Parte de arriba de nuestro cuerpo donde están el pelo, los ojos, la nariz y la boca.'
        },
        {
          matchType: 'contains',
          answer: 'azúcar',
          aliases: ['azucar'],
          clue: 'Granitos blancos muy dulces que echamos en los pasteles, galletas y bizcochos.'
        },
        {
          matchType: 'contains',
          answer: 'calabaza',
          aliases: ['calabacita'],
          clue: 'Fruto enorme, redondo y naranja con el que hacemos puré y decoramos en Halloween.'
        },
        {
          matchType: 'contains',
          answer: 'avestruz',
          aliases: [],
          clue: 'Pájaro gigante de cuello muy largo que corre rapidísimo por la sabana y pone huevos enormes.'
        },
        {
          matchType: 'contains',
          answer: 'bizcocho',
          aliases: ['bizcochito', 'queque'],
          clue: 'Dulce esponjoso y calentito hecho al horno con harina, huevos y leche para merendar.'
        },
        {
          matchType: 'contains',
          answer: 'buzón',
          aliases: ['buzoncito'],
          clue: 'Caja con ranura en la calle donde echamos las cartas para los Reyes Magos o los abuelos.'
        },
        {
          matchType: 'contains',
          answer: 'pizarra',
          aliases: ['pizarrón', 'pizarrita'],
          clue: 'Tablero grande colgado en la clase donde la maestra dibuja y escribe para todos los niños.'
        },
        {
          matchType: 'contains',
          answer: 'tiza',
          aliases: ['tizas'],
          clue: 'Barrita blanca o de colores que se gasta al dibujar en la pizarra o en el suelo.'
        },
        {
          matchType: 'contains',
          answer: 'maíz',
          aliases: ['choclo', 'elote'],
          clue: 'Granitos amarillos y dulces que crecen en mazorcas y explotan para hacer palomitas.'
        }
      ]
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BANK_DATA;
  } else if (global.RoscoKids && global.RoscoKids.Questions && typeof global.RoscoKids.Questions.addQuestions === 'function') {
    global.RoscoKids.Questions.addQuestions(BANK_DATA);
  }
})(typeof window !== 'undefined' ? window : globalThis);

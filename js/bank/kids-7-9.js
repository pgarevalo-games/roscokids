(function (global) {
  'use strict';

  const BANK_DATA = {
    '7-9': {
      A: [
        {
          matchType: 'starts',
          answer: 'águila',
          aliases: [],
          clue: 'Ave rapaz grande con pico curvo y una vista extraordinaria que vuela muy alto sobre las montañas.'
        },
        {
          matchType: 'starts',
          answer: 'ancla',
          aliases: [],
          clue: 'Pieza pesada de hierro que se lanza desde un barco al fondo del mar para que no se mueva.'
        },
        {
          matchType: 'starts',
          answer: 'avestruz',
          aliases: [],
          clue: 'Ave africana enorme que no puede volar, pero corre a gran velocidad y pone huevos gigantes.'
        },
        {
          matchType: 'starts',
          answer: 'arpa',
          aliases: [],
          clue: 'Instrumento musical triangular con muchas cuerdas verticales que se toca con los dedos de ambas manos.'
        },
        {
          matchType: 'starts',
          answer: 'asteroide',
          aliases: [],
          clue: 'Roca grande que viaja por el espacio girando alrededor del Sol y es más pequeña que un planeta.'
        },
        {
          matchType: 'starts',
          answer: 'almohada',
          aliases: [],
          clue: 'Cojín blando y alargado donde apoyamos la cabeza para dormir cómodos en la cama.'
        },
        {
          matchType: 'starts',
          answer: 'acordeón',
          aliases: [],
          clue: 'Instrumento musical con teclas y un fuelle que se abre y se cierra con las manos para producir sonido.'
        },
        {
          matchType: 'starts',
          answer: 'ardilla',
          aliases: [],
          clue: 'Roedor pequeño de cola larga y peluda que trepa a los árboles y guarda bellotas y nueces.'
        },
        {
          matchType: 'starts',
          answer: 'arroz',
          aliases: [],
          clue: 'Cereal de granos pequeños y blancos que es el ingrediente principal de la paella.'
        },
        {
          matchType: 'starts',
          answer: 'alcalde',
          aliases: ['alcaldesa'],
          clue: 'Persona elegida para dirigir y gobernar el ayuntamiento de un pueblo o una ciudad.'
        },
        {
          matchType: 'starts',
          answer: 'atletismo',
          aliases: [],
          clue: 'Deporte olímpico que reúne pruebas de carreras, saltos y lanzamientos en una pista.'
        },
        {
          matchType: 'starts',
          answer: 'azúcar',
          aliases: [],
          clue: 'Sustancia blanca de granitos finos que sirve para endulzar tartas, bizcochos y bebidas.'
        },
        {
          matchType: 'starts',
          answer: 'algodón',
          aliases: [],
          clue: 'Fibra vegetal blanca y muy suave con la que se fabrican camisetas y toallas.'
        },
        {
          matchType: 'starts',
          answer: 'armadura',
          aliases: [],
          clue: 'Traje metálico muy resistente que protegía a los caballeros medievales en las batallas.'
        },
        {
          matchType: 'starts',
          answer: 'aeropuerto',
          aliases: [],
          clue: 'Recinto enorme con pistas de aterrizaje donde despegan y llegan los aviones de pasajeros.'
        },
        {
          matchType: 'starts',
          answer: 'abril',
          aliases: [],
          clue: 'Cuarto mes del año, famoso por sus lluvias primaverales y por ir justo después de marzo.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'batería',
          aliases: [],
          clue: 'Conjunto de tambores y platillos que se golpea con baquetas para marcar el ritmo en un grupo musical.'
        },
        {
          matchType: 'starts',
          answer: 'ballena',
          aliases: [],
          clue: 'Mamífero marino gigantesco que respira aire por un orificio en la cabeza y canta bajo el mar.'
        },
        {
          matchType: 'starts',
          answer: 'búho',
          aliases: [],
          clue: 'Ave nocturna de ojos redondos muy grandes que puede girar casi toda la cabeza y ulula de noche.'
        },
        {
          matchType: 'starts',
          answer: 'bicicleta',
          aliases: ['bici'],
          clue: 'Vehículo ecológico de dos ruedas que avanza gracias a una cadena y dos pedales.'
        },
        {
          matchType: 'starts',
          answer: 'baúl',
          aliases: [],
          clue: 'Caja grande y resistente con tapa donde se guardan disfraces o riquezas en los cuentos de piratas.'
        },
        {
          matchType: 'starts',
          answer: 'bufanda',
          aliases: [],
          clue: 'Prenda larga de lana o tela que se enrolla alrededor del cuello para protegerse del frío.'
        },
        {
          matchType: 'starts',
          answer: 'bádminton',
          aliases: [],
          clue: 'Deporte de raqueta en el que se golpea un volante con plumas por encima de una red.'
        },
        {
          matchType: 'starts',
          answer: 'ballet',
          aliases: [],
          clue: 'Danza clásica elegante en la que los bailarines se mueven de puntillas y hacen piruetas.'
        },
        {
          matchType: 'starts',
          answer: 'balcón',
          aliases: [],
          clue: 'Plataforma con barandilla que sobresale de la fachada de una casa para asomarse a la calle.'
        },
        {
          matchType: 'starts',
          answer: 'béisbol',
          aliases: [],
          clue: 'Deporte de equipo que se juega con un bate de madera, una pelota dura y un guante de cuero.'
        },
        {
          matchType: 'starts',
          answer: 'biberón',
          aliases: [],
          clue: 'Botella con tetina de goma que sirve para dar leche a los bebés.'
        },
        {
          matchType: 'starts',
          answer: 'brócoli',
          aliases: ['brocoli'],
          clue: 'Verdura de color verde que parece un arbolito en miniatura y aporta muchas vitaminas.'
        },
        {
          matchType: 'starts',
          answer: 'bumerán',
          aliases: ['bumerang', 'boomerang'],
          clue: 'Objeto curvo originario de Australia que, si se lanza bien, gira en el aire y vuelve hacia ti.'
        },
        {
          matchType: 'starts',
          answer: 'bruja',
          aliases: [],
          clue: 'Personaje mágico de los cuentos que lleva sombrero puntiagudo, prepara pociones y vuela en escoba.'
        },
        {
          matchType: 'starts',
          answer: 'bandera',
          aliases: [],
          clue: 'Tela rectangular con colores o escudos que representa a un país, una región o un equipo.'
        },
        {
          matchType: 'starts',
          answer: 'bellota',
          aliases: [],
          clue: 'Fruto pequeño con capuchón que nace en encinas y robles y encanta a las ardillas.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'canguro',
          aliases: [],
          clue: 'Mamífero australiano que avanza dando grandes saltos y lleva a su cría en una bolsa en la barriga.'
        },
        {
          matchType: 'starts',
          answer: 'caracol',
          aliases: [],
          clue: 'Pequeño molusco muy lento que saca unos cuernitos y lleva su concha en espiral a cuestas.'
        },
        {
          matchType: 'starts',
          answer: 'ciclismo',
          aliases: [],
          clue: 'Deporte que consiste en recorrer carreteras, montañas o pistas dando pedales sobre dos ruedas.'
        },
        {
          matchType: 'starts',
          answer: 'cohete',
          aliases: [],
          clue: 'Nave espacial muy potente que despega hacia el espacio expulsando fuego y humo por debajo.'
        },
        {
          matchType: 'starts',
          answer: 'chocolate',
          aliases: [],
          clue: 'Dulce marrón hecho con semillas de cacao que se toma en tableta, en bombones o caliente en taza.'
        },
        {
          matchType: 'starts',
          answer: 'corona',
          aliases: [],
          clue: 'Aro de oro con piedras preciosas que llevan los reyes y las reinas sobre la cabeza.'
        },
        {
          matchType: 'starts',
          answer: 'cascada',
          aliases: ['catarata'],
          clue: 'Caída de agua de un río desde un lugar muy alto formando mucha espuma blanca.'
        },
        {
          matchType: 'starts',
          answer: 'catedral',
          aliases: [],
          clue: 'Iglesia principal y muy grande de una ciudad, normalmente con torres altísimas y vidrieras de colores.'
        },
        {
          matchType: 'starts',
          answer: 'cebra',
          aliases: [],
          clue: 'Animal africano parecido al caballo que tiene todo el cuerpo cubierto de rayas blancas y negras.'
        },
        {
          matchType: 'starts',
          answer: 'columpio',
          aliases: [],
          clue: 'Asiento colgante sujeto con cadenas o cuerdas en los parques infantiles para balancearse.'
        },
        {
          matchType: 'starts',
          answer: 'cráter',
          aliases: [],
          clue: 'Hoyo grande y redondo en la superficie de la Luna o en la cima de un volcán.'
        },
        {
          matchType: 'starts',
          answer: 'cangrejo',
          aliases: [],
          clue: 'Crustáceo de caparazón duro con dos pinzas fuertes que suele caminar de lado por la arena.'
        },
        {
          matchType: 'starts',
          answer: 'clarinete',
          aliases: [],
          clue: 'Instrumento musical de viento, largo y negro, con lengüeta y llaves plateadas.'
        },
        {
          matchType: 'starts',
          answer: 'continente',
          aliases: [],
          clue: 'Gran extensión de tierra rodeada de océanos, como Europa, África o América.'
        },
        {
          matchType: 'starts',
          answer: 'cinturón',
          aliases: [],
          clue: 'Tira de cuero o tela con hebilla que se abrocha en los pantalones para que no se caigan.'
        },
        {
          matchType: 'starts',
          answer: 'ciempiés',
          aliases: [],
          clue: 'Animal alargado parecido a un gusano que tiene muchísimos pares de patas para correr.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'dinosaurio',
          aliases: ['dino'],
          clue: 'Reptil gigante que dominó el planeta hace millones de años, como el tiranosaurio o el diplodocus.'
        },
        {
          matchType: 'starts',
          answer: 'diamante',
          aliases: [],
          clue: 'Piedra preciosa transparente, brillante y la más dura que existe en la naturaleza.'
        },
        {
          matchType: 'starts',
          answer: 'diccionario',
          aliases: [],
          clue: 'Libro gordo donde las palabras aparecen por orden alfabético para explicar qué significan.'
        },
        {
          matchType: 'starts',
          answer: 'dominó',
          aliases: [],
          clue: 'Juego de mesa con fichas rectangulares divididas en dos mitades marcadas con puntos blancos o negros.'
        },
        {
          matchType: 'starts',
          answer: 'duna',
          aliases: [],
          clue: 'Montaña de arena que el viento va formando y moviendo en los desiertos y en algunas playas.'
        },
        {
          matchType: 'starts',
          answer: 'duende',
          aliases: [],
          clue: 'Ser fantástico muy bajito y travieso de los cuentos, con orejas puntiagudas y gorro verde.'
        },
        {
          matchType: 'starts',
          answer: 'diciembre',
          aliases: [],
          clue: 'Último mes del año, en el que empieza el invierno en el hemisferio norte y se celebra la Navidad.'
        },
        {
          matchType: 'starts',
          answer: 'dromedario',
          aliases: [],
          clue: 'Animal del desierto muy parecido al camello, pero que tiene una sola joroba en el lomo.'
        },
        {
          matchType: 'starts',
          answer: 'disfraz',
          aliases: [],
          clue: 'Traje especial que nos ponemos en carnaval o en fiestas para parecer otro personaje o animal.'
        },
        {
          matchType: 'starts',
          answer: 'diana',
          aliases: [],
          clue: 'Tablero circular con anillos de colores al que se lanzan dardos o flechas intentando acertar en el centro.'
        },
        {
          matchType: 'starts',
          answer: 'dardo',
          aliases: [],
          clue: 'Pequeña flecha corta con punta y aletas que se lanza con la mano hacia un tablero circular.'
        },
        {
          matchType: 'starts',
          answer: 'danza',
          aliases: ['baile'],
          clue: 'Arte de mover el cuerpo con ritmo y gracia al compás de la música.'
        },
        {
          matchType: 'starts',
          answer: 'dálmata',
          aliases: [],
          clue: 'Raza de perro famosa por su pelaje blanco lleno de manchas redondas de color negro.'
        },
        {
          matchType: 'starts',
          answer: 'delantal',
          aliases: ['mandil'],
          clue: 'Prenda de tela que se ata al cuerpo para no mancharse la ropa mientras se cocina o se pinta.'
        },
        {
          matchType: 'starts',
          answer: 'diploma',
          aliases: [],
          clue: 'Documento oficial con tu nombre que te entregan como premio cuando terminas un curso o ganas un concurso.'
        },
        {
          matchType: 'starts',
          answer: 'despertador',
          aliases: [],
          clue: 'Reloj con alarma que suena a la hora elegida para avisarte de que debes levantarte de la cama.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'eclipse',
          aliases: [],
          clue: 'Fenómeno astronómico en el que la Luna tapa al Sol o la sombra de la Tierra oscurece a la Luna.'
        },
        {
          matchType: 'starts',
          answer: 'erizo',
          aliases: [],
          clue: 'Pequeño mamífero cubierto de púas afiladas que se hace una bola cuando siente peligro.'
        },
        {
          matchType: 'starts',
          answer: 'estrella',
          aliases: [],
          clue: 'Astro enorme que brilla con luz propia en el universo, como nuestro Sol.'
        },
        {
          matchType: 'starts',
          answer: 'elefante',
          aliases: [],
          clue: 'Mamífero terrestre más grande del mundo, con orejas enormes, colmillos de marfil y trompa larga.'
        },
        {
          matchType: 'starts',
          answer: 'esmeralda',
          aliases: [],
          clue: 'Piedra preciosa muy valiosa de un color verde brillante e intenso.'
        },
        {
          matchType: 'starts',
          answer: 'esgrima',
          aliases: [],
          clue: 'Deporte olímpico en el que dos rivales con careta y traje blanco luchan usando florete, espada o sable.'
        },
        {
          matchType: 'starts',
          answer: 'estatua',
          aliases: [],
          clue: 'Figura esculpida en piedra, bronce o mármol que representa a una persona o un animal.'
        },
        {
          matchType: 'starts',
          answer: 'escalera',
          aliases: [],
          clue: 'Construcción con peldaños que sirve para subir o bajar de un piso a otro.'
        },
        {
          matchType: 'starts',
          answer: 'esponja',
          aliases: [],
          clue: 'Objeto blando y lleno de agujeritos que absorbe agua y jabón para ducharse o fregar.'
        },
        {
          matchType: 'starts',
          answer: 'estuche',
          aliases: [],
          clue: 'Bolsa pequeña con cremallera donde los escolares guardan lápices, bolígrafos, goma y sacapuntas.'
        },
        {
          matchType: 'starts',
          answer: 'espantapájaros',
          aliases: [],
          clue: 'Muñeco de paja y ropa vieja que se coloca en los campos de cultivo para ahuyentar a las aves.'
        },
        {
          matchType: 'starts',
          answer: 'escorpión',
          aliases: ['alacrán'],
          clue: 'Arácnido con dos pinzas y una cola curva terminada en un aguijón venenoso.'
        },
        {
          matchType: 'starts',
          answer: 'espagueti',
          aliases: ['espaguetis'],
          clue: 'Pasta italiana muy larga y finita que suele servirse con salsa de tomate y queso rallado.'
        },
        {
          matchType: 'starts',
          answer: 'escoba',
          aliases: [],
          clue: 'Utensilio con palo largo y cerdas en el extremo que sirve para barrer el suelo.'
        },
        {
          matchType: 'starts',
          answer: 'espinaca',
          aliases: ['espinacas'],
          clue: 'Verdura de hojas muy verdes y ricas en hierro que daba fuerza a un famoso marinero de dibujos.'
        },
        {
          matchType: 'starts',
          answer: 'elfo',
          aliases: [],
          clue: 'Criatura fantástica de los cuentos, ágil y sabia, famosa por sus orejas puntiagudas y vivir en bosques mágicos.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'fósil',
          aliases: [],
          clue: 'Resto o marca de un animal o planta prehistórica que quedó conservado dentro de una roca.'
        },
        {
          matchType: 'starts',
          answer: 'fútbol',
          aliases: ['futbol'],
          clue: 'Deporte de equipo muy popular en el que se intenta meter un balón en la portería con los pies.'
        },
        {
          matchType: 'starts',
          answer: 'foca',
          aliases: [],
          clue: 'Mamífero marino con bigotes y aletas al que le encanta tumbarse sobre rocas o bloques de hielo.'
        },
        {
          matchType: 'starts',
          answer: 'febrero',
          aliases: [],
          clue: 'Segundo mes del año y el más corto de todos, con veintiocho días o veintinueve en año bisiesto.'
        },
        {
          matchType: 'starts',
          answer: 'faraón',
          aliases: [],
          clue: 'Título que recibían los antiguos reyes de Egipto que mandaban construir grandes pirámides.'
        },
        {
          matchType: 'starts',
          answer: 'flecha',
          aliases: [],
          clue: 'Vara fina con punta afilada y plumas detrás que se dispara con un arco.'
        },
        {
          matchType: 'starts',
          answer: 'frambuesa',
          aliases: [],
          clue: 'Fruta pequeña, roja y dulce formada por muchos granitos juntos que crece en arbustos del bosque.'
        },
        {
          matchType: 'starts',
          answer: 'fábrica',
          aliases: [],
          clue: 'Edificio grande lleno de máquinas donde trabajan muchas personas elaborando productos.'
        },
        {
          matchType: 'starts',
          answer: 'fuego',
          aliases: [],
          clue: 'Llamas brillantes que desprenden luz y calor cuando arde la madera o el carbón.'
        },
        {
          matchType: 'starts',
          answer: 'fuente',
          aliases: [],
          clue: 'Construcción en plazas y parques de la que brota agua en chorros para beber o decorar.'
        },
        {
          matchType: 'starts',
          answer: 'furgoneta',
          aliases: [],
          clue: 'Vehículo más grande que un coche pero más pequeño que un camión, usado para repartir paquetes.'
        },
        {
          matchType: 'starts',
          answer: 'fotografía',
          aliases: ['foto'],
          clue: 'Imagen real de una persona o paisaje capturada con una cámara.'
        },
        {
          matchType: 'starts',
          answer: 'flan',
          aliases: [],
          clue: 'Postre dulce y tembloroso hecho con huevo, leche y azúcar que suele llevar caramelo por encima.'
        },
        {
          matchType: 'starts',
          answer: 'frontera',
          aliases: [],
          clue: 'Línea invisible o marcada en los mapas que separa un país de otro país vecino.'
        },
        {
          matchType: 'starts',
          answer: 'feria',
          aliases: [],
          clue: 'Fiesta popular llena de casetas, música, tómbolas y atracciones como la noria o los coches de choque.'
        },
        {
          matchType: 'starts',
          answer: 'felino',
          aliases: [],
          clue: 'Familia de mamíferos carnívoros y ágiles a la que pertenecen el gato, el tigre, el león y la pantera.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'galaxia',
          aliases: [],
          clue: 'Conjunto gigantesco de miles de millones de estrellas y planetas, como la Vía Láctea.'
        },
        {
          matchType: 'starts',
          answer: 'gaviota',
          aliases: [],
          clue: 'Ave marina blanca y gris muy común en las costas que vuela sobre los barcos pesqueros.'
        },
        {
          matchType: 'starts',
          answer: 'gimnasia',
          aliases: [],
          clue: 'Deporte en el que se hacen volteretas, saltos, equilibrios y ejercicios de flexibilidad.'
        },
        {
          matchType: 'starts',
          answer: 'globo',
          aliases: [],
          clue: 'Esfera de goma llena de aire que decora las fiestas, o aeronave gigante con cesta que sube con aire caliente.'
        },
        {
          matchType: 'starts',
          answer: 'guante',
          aliases: ['guantes'],
          clue: 'Prenda con cinco dedos que abriga las manos del frío o usan los porteros para atrapar balones.'
        },
        {
          matchType: 'starts',
          answer: 'guepardo',
          aliases: [],
          clue: 'Felino africano con manchas negras que es el animal terrestre más veloz del planeta.'
        },
        {
          matchType: 'starts',
          answer: 'góndola',
          aliases: [],
          clue: 'Barca alargada y negra impulsada con un remo que recorre los canales de la ciudad italiana de Venecia.'
        },
        {
          matchType: 'starts',
          answer: 'gallo',
          aliases: [],
          clue: 'Ave de corral de cresta roja que canta al amanecer para anunciar la llegada del día.'
        },
        {
          matchType: 'starts',
          answer: 'goma',
          aliases: ['borrador'],
          clue: 'Objeto blando que llevamos en el estuche y sirve para borrar lo que escribimos con lápiz.'
        },
        {
          matchType: 'starts',
          answer: 'gigante',
          aliases: [],
          clue: 'Personaje fantástico de los cuentos que tiene una estatura descomunal y da pasos enormes.'
        },
        {
          matchType: 'starts',
          answer: 'grillo',
          aliases: [],
          clue: 'Insecto saltador de color oscuro que frota sus alas en las noches de verano produciendo un sonido repetitivo.'
        },
        {
          matchType: 'starts',
          answer: 'granja',
          aliases: [],
          clue: 'Terreno en el campo con corrales y establos donde se crían vacas, gallinas, ovejas y cerdos.'
        },
        {
          matchType: 'starts',
          answer: 'gacela',
          aliases: [],
          clue: 'Antílope africano muy esbelto, con cuernos finos, famoso por correr dando saltos rapidísimos.'
        },
        {
          matchType: 'starts',
          answer: 'galleta',
          aliases: ['galletas'],
          clue: 'Dulce crujiente horneado con harina y azúcar que se suele mojar en la leche por la mañana.'
        },
        {
          matchType: 'starts',
          answer: 'gaita',
          aliases: [],
          clue: 'Instrumento musical de viento tradicional con una bolsa de aire y tubos que suena mucho en Galicia y Escocia.'
        },
        {
          matchType: 'starts',
          answer: 'guisante',
          aliases: ['guisantes', 'chícharo'],
          clue: 'Semilla verde pequeña y redonda que crece en fila dentro de una vaina y se come como verdura.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hormiga',
          aliases: [],
          clue: 'Insecto pequeñísimo y muy trabajador que vive en colonias subterráneas y carga hojas mucho más pesadas que él.'
        },
        {
          matchType: 'starts',
          answer: 'hielo',
          aliases: [],
          clue: 'Agua en estado sólido y muy fría que se forma cuando la temperatura baja de cero grados.'
        },
        {
          matchType: 'starts',
          answer: 'hada',
          aliases: [],
          clue: 'Ser mágico de los cuentos, con pequeñas alas brillantes y una varita que concede deseos.'
        },
        {
          matchType: 'starts',
          answer: 'halcón',
          aliases: [],
          clue: 'Ave rapaz muy veloz que se lanza en picado desde el cielo para atrapar a sus presas.'
        },
        {
          matchType: 'starts',
          answer: 'hamburguesa',
          aliases: [],
          clue: 'Comida muy popular hecha con carne picada en forma redonda dentro de un panecillo con queso o lechuga.'
        },
        {
          matchType: 'starts',
          answer: 'hospital',
          aliases: [],
          clue: 'Edificio sanitario grande donde médicos y enfermeras cuidan y curan a las personas enfermas o heridas.'
        },
        {
          matchType: 'starts',
          answer: 'hamaca',
          aliases: [],
          clue: 'Red o tela colgada entre dos árboles o postes para tumbarse a descansar balanceándose suavemente.'
        },
        {
          matchType: 'starts',
          answer: 'hiena',
          aliases: [],
          clue: 'Mamífero salvaje de la sabana africana famoso porque sus sonidos parecen una carcajada.'
        },
        {
          matchType: 'starts',
          answer: 'huracán',
          aliases: [],
          clue: 'Tormenta tropical gigante con vientos fortísimos que giran en espiral sobre el océano.'
        },
        {
          matchType: 'starts',
          answer: 'hámster',
          aliases: ['hamster'],
          clue: 'Pequeño roedor rechoncho que suele guardarse comida en las mejillas y correr en una rueda como mascota.'
        },
        {
          matchType: 'starts',
          answer: 'hueso',
          aliases: [],
          clue: 'Cada una de las piezas duras y blanquecinas que forman el esqueleto por dentro del cuerpo.'
        },
        {
          matchType: 'starts',
          answer: 'harina',
          aliases: [],
          clue: 'Polvo blanco que se obtiene al moler granos de trigo y sirve para hacer pan, bizcochos y masas.'
        },
        {
          matchType: 'starts',
          answer: 'helecho',
          aliases: [],
          clue: 'Planta verde sin flores, de hojas largas y divididas, que crece en bosques húmedos desde tiempos prehistóricos.'
        },
        {
          matchType: 'starts',
          answer: 'horizonte',
          aliases: [],
          clue: 'Línea lejana donde parece que se juntan el cielo y la tierra o el mar.'
        },
        {
          matchType: 'starts',
          answer: 'hucha',
          aliases: ['alcancía'],
          clue: 'Recipiente cerrado con una ranura arriba, muchas veces con forma de cerdito, donde se ahorran monedas.'
        },
        {
          matchType: 'starts',
          answer: 'hélice',
          aliases: [],
          clue: 'Pieza con aspas que gira a gran velocidad para impulsar aviones, helicópteros o barcos.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'iguana',
          aliases: [],
          clue: 'Reptil verde tropical con una cresta de púas en la espalda y una cola muy larga.'
        },
        {
          matchType: 'starts',
          answer: 'iglú',
          aliases: [],
          clue: 'Refugio semiesférico construido con bloques de nieve compacta en las regiones polares.'
        },
        {
          matchType: 'starts',
          answer: 'isla',
          aliases: [],
          clue: 'Porción de tierra firme rodeada completamente de agua por todos sus lados.'
        },
        {
          matchType: 'starts',
          answer: 'imprenta',
          aliases: [],
          clue: 'Máquina inventada hace siglos que permitió reproducir libros y periódicos rápidamente en papel.'
        },
        {
          matchType: 'starts',
          answer: 'invernadero',
          aliases: [],
          clue: 'Construcción con paredes y techo de cristal o plástico donde se cultivan plantas protegidas del frío.'
        },
        {
          matchType: 'starts',
          answer: 'inundación',
          aliases: [],
          clue: 'Desbordamiento de agua que cubre calles o campos cuando llueve demasiado o se sale un río.'
        },
        {
          matchType: 'starts',
          answer: 'invento',
          aliases: [],
          clue: 'Objeto o máquina totalmente nueva que alguien crea por primera vez para ayudar a las personas.'
        },
        {
          matchType: 'starts',
          answer: 'iris',
          aliases: [],
          clue: 'Parte redonda y de color del ojo humano, que puede ser marrón, verde o azul.'
        },
        {
          matchType: 'starts',
          answer: 'imperio',
          aliases: [],
          clue: 'Territorio enorme gobernado por un emperador, como el de los antiguos romanos.'
        },
        {
          matchType: 'starts',
          answer: 'instrumento',
          aliases: [],
          clue: 'Objeto fabricado para producir música, como el piano, la trompeta o el tambor.'
        },
        {
          matchType: 'starts',
          answer: 'internet',
          aliases: [],
          clue: 'Red mundial que conecta ordenadores y teléfonos para buscar información, aprender o enviar mensajes.'
        },
        {
          matchType: 'starts',
          answer: 'ilusionista',
          aliases: ['mago'],
          clue: 'Artista que hace trucos sorprendentes sobre un escenario para hacer creer al público que ocurren cosas imposibles.'
        },
        {
          matchType: 'starts',
          answer: 'insectívoro',
          aliases: ['insectívora'],
          clue: 'Animal o planta que se alimenta principalmente de bichos pequeños como moscas, hormigas y escarabajos.'
        },
        {
          matchType: 'starts',
          answer: 'inyección',
          aliases: ['vacuna'],
          clue: 'Pinchazo con una jeringuilla que pone una enfermera para introducir un medicamento en el cuerpo.'
        },
        {
          matchType: 'starts',
          answer: 'interruptor',
          aliases: [],
          clue: 'Botón o palanquita en la pared que pulsamos para encender o apagar la luz de una habitación.'
        },
        {
          matchType: 'starts',
          answer: 'impermeable',
          aliases: ['chubasquero'],
          clue: 'Abrigo de tela especial que no deja pasar el agua y nos mantiene secos cuando llueve.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jirafa',
          aliases: [],
          clue: 'Animal más alto de la Tierra, de piel manchada, que alcanza las hojas de los árboles con su larguísimo cuello.'
        },
        {
          matchType: 'starts',
          answer: 'júpiter',
          aliases: [],
          clue: 'Planeta más grande de todo el sistema solar, famoso por su enorme tormenta llamada Gran Mancha Roja.'
        },
        {
          matchType: 'starts',
          answer: 'judo',
          aliases: [],
          clue: 'Arte marcial y deporte olímpico japonés en el que los rivales intentan derribarse sobre un tatami.'
        },
        {
          matchType: 'starts',
          answer: 'jaguar',
          aliases: [],
          clue: 'Gran felino manchado y muy fuerte que vive en las selvas de América y sabe nadar muy bien.'
        },
        {
          matchType: 'starts',
          answer: 'jardín',
          aliases: [],
          clue: 'Terreno cuidado junto a una casa o en una ciudad donde crecen flores, césped y árboles ornamentales.'
        },
        {
          matchType: 'starts',
          answer: 'jaula',
          aliases: [],
          clue: 'Recinto cerrado con barrotes donde suelen vivir algunos pájaros domésticos o pequeños roedores.'
        },
        {
          matchType: 'starts',
          answer: 'jersey',
          aliases: ['suéter'],
          clue: 'Prenda de punto con mangas largas que nos ponemos por encima de la camiseta cuando hace fresco.'
        },
        {
          matchType: 'starts',
          answer: 'julio',
          aliases: [],
          clue: 'Séptimo mes del año, en pleno verano en España, situado justo entre junio y agosto.'
        },
        {
          matchType: 'starts',
          answer: 'junio',
          aliases: [],
          clue: 'Sexto mes del año, cuando terminan las clases del colegio y empieza el verano en el hemisferio norte.'
        },
        {
          matchType: 'starts',
          answer: 'joroba',
          aliases: [],
          clue: 'Bulto grande en el lomo de los camellos y dromedarios donde almacenan reservas de grasa.'
        },
        {
          matchType: 'starts',
          answer: 'juguete',
          aliases: [],
          clue: 'Objeto diseñado especialmente para que los niños y las niñas se diviertan en su tiempo libre.'
        },
        {
          matchType: 'starts',
          answer: 'jarra',
          aliases: [],
          clue: 'Recipiente alto con asa y pico que se coloca en la mesa para servir agua o limonada.'
        },
        {
          matchType: 'starts',
          answer: 'jeringuilla',
          aliases: ['jeringa'],
          clue: 'Tubito graduado con émbolo y aguja fina que usan los médicos para poner vacunas.'
        },
        {
          matchType: 'starts',
          answer: 'jamón',
          aliases: [],
          clue: 'Alimento curado y muy sabroso en lonchas finas que se obtiene de la pata del cerdo.'
        },
        {
          matchType: 'starts',
          answer: 'juez',
          aliases: ['jueza'],
          clue: 'Persona encargada de hacer cumplir las leyes en un juicio o de decidir puntuaciones en una competición.'
        },
        {
          matchType: 'starts',
          answer: 'jabón',
          aliases: [],
          clue: 'Producto en pastilla o líquido que produce espuma con el agua para limpiar las manos y la ropa.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'koala',
          aliases: [],
          clue: 'Marsupial gris y dormilón de Australia que vive abrazado a los eucaliptos y come sus hojas.'
        },
        {
          matchType: 'starts',
          answer: 'kiwi',
          aliases: [],
          clue: 'Fruta marrón de piel peluda y pulpa verde brillante con semillitas negras, y también un ave de Nueva Zelanda.'
        },
        {
          matchType: 'starts',
          answer: 'kayak',
          aliases: [],
          clue: 'Embarcación deportiva estrecha y ligera que se impulsa remando con una pala de dos hojas.'
        },
        {
          matchType: 'starts',
          answer: 'kétchup',
          aliases: ['ketchup', 'catsup'],
          clue: 'Salsa roja espesa hecha con tomate, azúcar y especias que suele ponerse en patatas fritas y hamburguesas.'
        },
        {
          matchType: 'starts',
          answer: 'kimono',
          aliases: [],
          clue: 'Traje tradicional japonés largo y amplio que se cruza por delante y se sujeta con un cinturón ancho.'
        },
        {
          matchType: 'starts',
          answer: 'karaoke',
          aliases: [],
          clue: 'Diversión musical en la que cantas con micrófono siguiendo la letra de una canción en una pantalla.'
        },
        {
          matchType: 'starts',
          answer: 'kart',
          aliases: [],
          clue: 'Coche pequeño, bajito y sin techo con el que se corre en circuitos de carreras de iniciación.'
        },
        {
          matchType: 'starts',
          answer: 'kenia',
          aliases: [],
          clue: 'País del este de África famoso por sus grandes safaris, sus sabanas y sus velocísimos corredores.'
        },
        {
          matchType: 'contains',
          answer: 'vikingo',
          aliases: ['vikinga'],
          clue: 'Antiguo navegante y guerrero del norte de Europa que surcaba el mar en barcos con proa de dragón.'
        },
        {
          matchType: 'contains',
          answer: 'anorak',
          aliases: [],
          clue: 'Abrigo grueso y acolchado con capucha que protege muy bien del viento, la lluvia y la nieve.'
        },
        {
          matchType: 'contains',
          answer: 'hockey',
          aliases: [],
          clue: 'Deporte de equipo que se juega sobre hierba, patines o hielo golpeando una bola o disco con un palo curvo.'
        },
        {
          matchType: 'contains',
          answer: 'tokio',
          aliases: [],
          clue: 'Capital gigantesca y moderna de Japón, famosa por sus trenes bala y sus rascacielos iluminados.'
        },
        {
          matchType: 'contains',
          answer: 'sudoku',
          aliases: [],
          clue: 'Pasatiempo matemático japonés con una cuadrícula de nueve por nueve que se completa con números del uno al nueve sin repetir.'
        },
        {
          matchType: 'contains',
          answer: 'ukelele',
          aliases: [],
          clue: 'Instrumento musical pequeño de cuatro cuerdas, parecido a una guitarra diminuta, muy típico de las islas del Pacífico.'
        },
        {
          matchType: 'contains',
          answer: 'husky',
          aliases: [],
          clue: 'Raza de perro nórdico de pelaje espeso y a menudo ojos azules que tira de trineos sobre la nieve.'
        },
        {
          matchType: 'contains',
          answer: 'alaska',
          aliases: [],
          clue: 'Enorme territorio helado del noroeste de América famoso por sus glaciares, osos y auroras boreales.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'león',
          aliases: [],
          clue: 'Gran felino de la sabana africana conocido como el rey de la selva por su melena y su potente rugido.'
        },
        {
          matchType: 'starts',
          answer: 'luna',
          aliases: [],
          clue: 'Único satélite natural de la Tierra que refleja la luz del Sol y cambia de fase cada mes.'
        },
        {
          matchType: 'starts',
          answer: 'luciérnaga',
          aliases: [],
          clue: 'Pequeño insecto volador que enciende una luz verde o amarilla en su abdomen por la noche.'
        },
        {
          matchType: 'starts',
          answer: 'lechuza',
          aliases: [],
          clue: 'Ave rapaz nocturna de plumas blancas y cara en forma de corazón que caza en silencio.'
        },
        {
          matchType: 'starts',
          answer: 'libélula',
          aliases: [],
          clue: 'Insecto de cuerpo muy largo y fino con cuatro alas transparentes que vuela veloz junto a ríos y estanques.'
        },
        {
          matchType: 'starts',
          answer: 'lápiz',
          aliases: [],
          clue: 'Útil escolar de madera con una mina de grafito en el centro que sirve para escribir y dibujar.'
        },
        {
          matchType: 'starts',
          answer: 'limón',
          aliases: [],
          clue: 'Fruta cítrica de piel amarilla y sabor muy ácido con la que se prepara una refrescante bebida de verano.'
        },
        {
          matchType: 'starts',
          answer: 'lombriz',
          aliases: [],
          clue: 'Gusano rosado y alargado sin patas que vive bajo tierra removiendo el suelo del campo.'
        },
        {
          matchType: 'starts',
          answer: 'locomotora',
          aliases: [],
          clue: 'Máquina potente que va al frente de un tren arrastrando todos los vagones.'
        },
        {
          matchType: 'starts',
          answer: 'leopardo',
          aliases: [],
          clue: 'Felino ágil con pelaje dorado lleno de manchas oscuras que suele subir sus presas a los árboles.'
        },
        {
          matchType: 'starts',
          answer: 'lunes',
          aliases: [],
          clue: 'Primer día de la semana escolar, el que viene justo después del fin de semana.'
        },
        {
          matchType: 'starts',
          answer: 'lámpara',
          aliases: [],
          clue: 'Objeto que sostiene una bombilla para iluminar una mesa, una habitación o una calle.'
        },
        {
          matchType: 'starts',
          answer: 'lago',
          aliases: [],
          clue: 'Gran masa de agua dulce rodeada completamente de tierra firme, mucho más grande que un estanque.'
        },
        {
          matchType: 'starts',
          answer: 'ladrillo',
          aliases: [],
          clue: 'Pieza rectangular de barro cocido de color rojizo con la que los albañiles construyen muros y casas.'
        },
        {
          matchType: 'starts',
          answer: 'lenteja',
          aliases: ['lentejas'],
          clue: 'Legumbre pequeña, redonda y aplanada de color marrón con la que se prepara un guiso muy nutritivo.'
        },
        {
          matchType: 'starts',
          answer: 'lobo',
          aliases: [],
          clue: 'Mamífero salvaje parecido a un perro grande que vive en manadas y aúlla por la noche.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'mariposa',
          aliases: [],
          clue: 'Insecto con grandes alas de colores llamativos que antes de volar fue una oruga dentro de una crisálida.'
        },
        {
          matchType: 'starts',
          answer: 'marte',
          aliases: [],
          clue: 'Cuarto planeta del sistema solar, llamado el planeta rojo por el color oxidado de su suelo.'
        },
        {
          matchType: 'starts',
          answer: 'martillo',
          aliases: [],
          clue: 'Herramienta con mango y cabeza pesada de metal que sirve para clavar clavos.'
        },
        {
          matchType: 'starts',
          answer: 'marioneta',
          aliases: ['títere'],
          clue: 'Muñeco articulado que se mueve desde arriba tirando de unos hilos en un teatrillo.'
        },
        {
          matchType: 'starts',
          answer: 'molino',
          aliases: [],
          clue: 'Construcción con grandes aspas que giran con el viento o el agua para moler grano o generar energía.'
        },
        {
          matchType: 'starts',
          answer: 'museo',
          aliases: [],
          clue: 'Edificio cultural donde se guardan y exponen cuadros, esculturas, esqueletos prehistóricos u objetos antiguos.'
        },
        {
          matchType: 'starts',
          answer: 'miel',
          aliases: [],
          clue: 'Alimento dulce, dorado y pegajoso que fabrican las abejas con el néctar de las flores.'
        },
        {
          matchType: 'starts',
          answer: 'meteorito',
          aliases: [],
          clue: 'Fragmento de roca del espacio que atraviesa la atmósfera brillando y logra caer a la Tierra.'
        },
        {
          matchType: 'starts',
          answer: 'micrófono',
          aliases: [],
          clue: 'Aparato electrónico que recoge la voz para amplificarla por altavoces o grabarla.'
        },
        {
          matchType: 'starts',
          answer: 'microscopio',
          aliases: [],
          clue: 'Instrumento de laboratorio con lentes potentes que permite observar cosas diminutas invisibles a simple vista.'
        },
        {
          matchType: 'starts',
          answer: 'mariquita',
          aliases: [],
          clue: 'Pequeño escarabajo redondeado de color rojo con puntitos negros que ayuda a proteger las plantas.'
        },
        {
          matchType: 'starts',
          answer: 'manzana',
          aliases: [],
          clue: 'Fruta redonda y crujiente, roja, verde o amarilla, famosa en el cuento de Blancanieves.'
        },
        {
          matchType: 'starts',
          answer: 'monopatín',
          aliases: ['skate', 'patineta'],
          clue: 'Tabla alargada con cuatro ruedas pequeñas sobre la que se avanza impulsándose con un pie.'
        },
        {
          matchType: 'starts',
          answer: 'mercurio',
          aliases: [],
          clue: 'Planeta más pequeño y más cercano al Sol en nuestro sistema solar.'
        },
        {
          matchType: 'starts',
          answer: 'morsa',
          aliases: [],
          clue: 'Gran mamífero marino del Ártico con largos bigotes y dos enormes colmillos blancos.'
        },
        {
          matchType: 'starts',
          answer: 'mandarina',
          aliases: [],
          clue: 'Fruta cítrica dulce y fácil de pelar con las manos, parecida a la naranja pero más pequeña.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nube',
          aliases: [],
          clue: 'Masa blanca o gris formada por millones de gotitas de agua que flota en el cielo.'
        },
        {
          matchType: 'starts',
          answer: 'nieve',
          aliases: [],
          clue: 'Precipitación de pequeños cristales blancos y helados que cae en invierno y permite hacer muñecos.'
        },
        {
          matchType: 'starts',
          answer: 'natación',
          aliases: [],
          clue: 'Deporte acuático que consiste en desplazarse lo más rápido posible por la piscina usando brazos y piernas.'
        },
        {
          matchType: 'starts',
          answer: 'naranja',
          aliases: [],
          clue: 'Fruta cítrica redonda de piel rugosa y color entre rojo y amarillo con la que se hace un zumo delicioso.'
        },
        {
          matchType: 'starts',
          answer: 'noria',
          aliases: [],
          clue: 'Atracción gigante de feria en forma de rueda vertical con cabinas que giran lentamente subiendo muy alto.'
        },
        {
          matchType: 'starts',
          answer: 'noviembre',
          aliases: [],
          clue: 'Undécimo mes del año, situado en otoño justo entre octubre y diciembre.'
        },
        {
          matchType: 'starts',
          answer: 'nuez',
          aliases: ['nueces'],
          clue: 'Fruto seco de cáscara dura y rugosa cuyo interior comestible recuerda la forma de un pequeño cerebro.'
        },
        {
          matchType: 'starts',
          answer: 'narval',
          aliases: [],
          clue: 'Ballena del océano Ártico famosa por tener un larguísimo colmillo en espiral que parece un cuerno de unicornio.'
        },
        {
          matchType: 'starts',
          answer: 'norte',
          aliases: [],
          clue: 'Punto cardinal que siempre señala la aguja roja de la brújula y aparece arriba en los mapas.'
        },
        {
          matchType: 'starts',
          answer: 'nevera',
          aliases: ['frigorífico'],
          clue: 'Electrodoméstico de la cocina que mantiene fríos los alimentos y las bebidas para que no se estropeen.'
        },
        {
          matchType: 'starts',
          answer: 'nudo',
          aliases: [],
          clue: 'Lazo apretado que se hace entrelazando una cuerda o los cordones de las zapatillas para que no se suelten.'
        },
        {
          matchType: 'starts',
          answer: 'néctar',
          aliases: [],
          clue: 'Líquido dulce que producen las flores y que beben las abejas, mariposas y colibríes.'
        },
        {
          matchType: 'starts',
          answer: 'nómada',
          aliases: [],
          clue: 'Persona o pueblo que no vive siempre en el mismo lugar y va cambiando de territorio buscando pastos o alimento.'
        },
        {
          matchType: 'starts',
          answer: 'nenúfar',
          aliases: [],
          clue: 'Planta acuática con grandes hojas redondas que flotan en los estanques y donde suelen posarse las ranas.'
        },
        {
          matchType: 'starts',
          answer: 'novela',
          aliases: [],
          clue: 'Libro largo de ficción que cuenta una historia inventada con capítulos y varios personajes.'
        },
        {
          matchType: 'starts',
          answer: 'noche',
          aliases: [],
          clue: 'Parte del día en la que se oculta el Sol, el cielo se oscurece y aparecen las estrellas.'
        }
      ],
      'Ñ': [
        {
          matchType: 'starts',
          answer: 'ñu',
          aliases: [],
          clue: 'Gran antílope africano con barbas y cuernos curvos que viaja en enormes manadas por la sabana.'
        },
        {
          matchType: 'starts',
          answer: 'ñandú',
          aliases: [],
          clue: 'Ave sudamericana muy grande y corredora parecida al avestruz que no puede volar.'
        },
        {
          matchType: 'contains',
          answer: 'araña',
          aliases: [],
          clue: 'Animal pequeño de ocho patas que fabrica redes de seda muy finas para atrapar insectos.'
        },
        {
          matchType: 'contains',
          answer: 'piña',
          aliases: [],
          clue: 'Fruta tropical amarilla de cáscara rugosa con una corona de hojas verdes arriba.'
        },
        {
          matchType: 'contains',
          answer: 'muñeca',
          aliases: ['muñeco'],
          clue: 'Juguete con figura de persona o bebé al que se puede vestir, peinar y abrazar.'
        },
        {
          matchType: 'contains',
          answer: 'pañuelo',
          aliases: [],
          clue: 'Cuadrado de tela o papel que usamos para sonarnos la nariz o atarnos al cuello.'
        },
        {
          matchType: 'contains',
          answer: 'bañera',
          aliases: [],
          clue: 'Recipiente grande del cuarto de aseo que se llena de agua caliente y espuma para sumergirse y lavarse.'
        },
        {
          matchType: 'contains',
          answer: 'otoño',
          aliases: [],
          clue: 'Estación del año que llega después del verano, cuando las hojas de muchos árboles cambian de color y caen.'
        },
        {
          matchType: 'contains',
          answer: 'españa',
          aliases: [],
          clue: 'País europeo de la península ibérica cuya capital es Madrid.'
        },
        {
          matchType: 'contains',
          answer: 'sueño',
          aliases: [],
          clue: 'Ganas de dormir, o historia imaginaria que aparece en nuestra mente mientras dormimos por la noche.'
        },
        {
          matchType: 'contains',
          answer: 'pestaña',
          aliases: ['pestañas'],
          clue: 'Cada uno de los pelitos que crecen en el borde de los párpados para proteger los ojos del polvo.'
        },
        {
          matchType: 'contains',
          answer: 'albañil',
          aliases: [],
          clue: 'Profesional de la construcción que levanta muros y paredes colocando ladrillos y cemento.'
        },
        {
          matchType: 'contains',
          answer: 'ruiseñor',
          aliases: [],
          clue: 'Pájaro pequeño de plumaje discreto famoso en todo el mundo por su canto melodioso y alegre.'
        },
        {
          matchType: 'contains',
          answer: 'piñata',
          aliases: [],
          clue: 'Figura de cartón y papel de colores rellena de caramelos que se rompe en las fiestas infantiles.'
        },
        {
          matchType: 'contains',
          answer: 'piraña',
          aliases: [],
          clue: 'Pez carnívoro de los ríos de Sudamérica famoso por sus dientes triangulares muy afilados.'
        },
        {
          matchType: 'contains',
          answer: 'cigüeña',
          aliases: [],
          clue: 'Ave blanca de patas y pico largos de color rojo que construye enormes nidos en los campanarios.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'oso',
          aliases: [],
          clue: 'Mamífero grande, peludo y muy fuerte que puede ser pardo, polar o panda.'
        },
        {
          matchType: 'starts',
          answer: 'oveja',
          aliases: [],
          clue: 'Animal de granja cubierto de lana rizada y suave que pasta en rebaños.'
        },
        {
          matchType: 'starts',
          answer: 'octubre',
          aliases: [],
          clue: 'Décimo mes del año, en pleno otoño, en el que se celebran fiestas de disfraces el día treinta y uno.'
        },
        {
          matchType: 'starts',
          answer: 'ola',
          aliases: [],
          clue: 'Onda de agua que se levanta y avanza en la superficie del mar hasta romper en la orilla.'
        },
        {
          matchType: 'starts',
          answer: 'oro',
          aliases: [],
          clue: 'Metal precioso de color amarillo brillante con el que se fabrican joyas, coronas y medallas de campeón.'
        },
        {
          matchType: 'starts',
          answer: 'ordenador',
          aliases: ['computadora', 'computador'],
          clue: 'Máquina electrónica con pantalla y teclado que sirve para estudiar, escribir, programar y entretenerse.'
        },
        {
          matchType: 'starts',
          answer: 'ornitorrinco',
          aliases: [],
          clue: 'Curioso mamífero australiano que tiene pico de pato, cola de castor y pone huevos.'
        },
        {
          matchType: 'starts',
          answer: 'orca',
          aliases: [],
          clue: 'Gran cetáceo marino blanco y negro de la familia de los delfines que vive y caza en grupo.'
        },
        {
          matchType: 'starts',
          answer: 'ogro',
          aliases: [],
          clue: 'Monstruo enorme y gruñón que suele vivir en pantanos o castillos en los cuentos clásicos de fantasía.'
        },
        {
          matchType: 'starts',
          answer: 'olivo',
          aliases: [],
          clue: 'Árbol mediterráneo de tronco retorcido cuyo fruto es la aceituna, con la que se elabora aceite.'
        },
        {
          matchType: 'starts',
          answer: 'oreja',
          aliases: [],
          clue: 'Parte externa a cada lado de la cabeza que nos permite captar los sonidos.'
        },
        {
          matchType: 'starts',
          answer: 'ostra',
          aliases: [],
          clue: 'Molusco marino de dos conchas duras en cuyo interior a veces se forma una perla brillante.'
        },
        {
          matchType: 'starts',
          answer: 'ovni',
          aliases: [],
          clue: 'Sigla que significa objeto volador no identificado y que muchos asocian con platillos volantes.'
        },
        {
          matchType: 'starts',
          answer: 'olimpiada',
          aliases: ['olimpiadas', 'juegos olímpicos'],
          clue: 'Gran competición deportiva internacional que reúne a atletas de todo el mundo cada cuatro años.'
        },
        {
          matchType: 'starts',
          answer: 'oboe',
          aliases: [],
          clue: 'Instrumento musical de viento madera con sonido dulce que da la nota para afinar a toda la orquesta.'
        },
        {
          matchType: 'starts',
          answer: 'orilla',
          aliases: [],
          clue: 'Borde de tierra donde terminan las aguas de un río, un lago o el mar.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'piano',
          aliases: [],
          clue: 'Instrumento musical grande con teclas blancas y negras que suenan al golpear cuerdas en su interior.'
        },
        {
          matchType: 'starts',
          answer: 'pulpo',
          aliases: [],
          clue: 'Molusco marino muy inteligente que tiene ocho tentáculos con ventosas y suelta tinta si se asusta.'
        },
        {
          matchType: 'starts',
          answer: 'palmera',
          aliases: [],
          clue: 'Árbol alto de tronco delgado y grandes hojas arriba donde crecen cocos o dátiles.'
        },
        {
          matchType: 'starts',
          answer: 'pirata',
          aliases: [],
          clue: 'Aventurero de los mares en las historias clásicas que navega buscando tesoros con bandera de calavera.'
        },
        {
          matchType: 'starts',
          answer: 'primavera',
          aliases: [],
          clue: 'Estación del año que sigue al invierno, cuando brotan las flores y los días se hacen más largos.'
        },
        {
          matchType: 'starts',
          answer: 'panadero',
          aliases: ['panadera'],
          clue: 'Persona que amasa harina y hornea barras, bollos y hogazas cada mañana.'
        },
        {
          matchType: 'starts',
          answer: 'patinaje',
          aliases: [],
          clue: 'Deporte que consiste en deslizarse sobre hielo o pavimento usando botas con cuchillas o ruedas.'
        },
        {
          matchType: 'starts',
          answer: 'panda',
          aliases: ['oso panda'],
          clue: 'Oso blanco y negro originario de China al que le encanta comer tallos de bambú.'
        },
        {
          matchType: 'starts',
          answer: 'paraguas',
          aliases: [],
          clue: 'Objeto plegable con tela impermeable y varillas que abrimos sobre la cabeza para no mojarnos.'
        },
        {
          matchType: 'starts',
          answer: 'pelícano',
          aliases: [],
          clue: 'Ave marina grande que tiene una bolsa elástica debajo del pico para atrapar peces.'
        },
        {
          matchType: 'starts',
          answer: 'pizarra',
          aliases: [],
          clue: 'Superficie grande colgada en la clase donde el profesor escribe con tiza o rotulador.'
        },
        {
          matchType: 'starts',
          answer: 'plátano',
          aliases: ['banana'],
          clue: 'Fruta tropical alargada, dulce y de piel amarilla que comen mucho los monos y los deportistas.'
        },
        {
          matchType: 'starts',
          answer: 'puente',
          aliases: [],
          clue: 'Construcción elevada que permite cruzar un río, una carretera o un valle de un lado a otro.'
        },
        {
          matchType: 'starts',
          answer: 'princesa',
          aliases: [],
          clue: 'Hija de un rey y una reina que vive en un palacio y protagoniza muchos cuentos tradicionales.'
        },
        {
          matchType: 'starts',
          answer: 'puerto',
          aliases: [],
          clue: 'Lugar resguardado en la costa donde atracan los barcos para cargar mercancías o recoger pasajeros.'
        },
        {
          matchType: 'starts',
          answer: 'paloma',
          aliases: [],
          clue: 'Ave gris o blanca muy común en las plazas de las ciudades y símbolo universal de la paz.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'queso',
          aliases: [],
          clue: 'Alimento sólido o cremoso elaborado con leche cuajada que se pone en bocadillos y platos gratinados.'
        },
        {
          matchType: 'starts',
          answer: 'quinientos',
          aliases: ['500'],
          clue: 'Número equivalente a cinco centenas, justo la mitad de mil.'
        },
        {
          matchType: 'starts',
          answer: 'química',
          aliases: [],
          clue: 'Ciencia que estudia de qué están hechas las sustancias y cómo cambian al mezclarse entre sí.'
        },
        {
          matchType: 'starts',
          answer: 'quirófano',
          aliases: [],
          clue: 'Sala muy limpia y equipada de un hospital donde los cirujanos operan a los pacientes.'
        },
        {
          matchType: 'starts',
          answer: 'quinto',
          aliases: ['quinta'],
          clue: 'Posición ordinal que ocupa alguien que llega justo después del cuarto en una carrera.'
        },
        {
          matchType: 'starts',
          answer: 'quijote',
          aliases: ['don quijote'],
          clue: 'Nombre del famoso caballero soñador creado por Cervantes que confundía molinos con gigantes.'
        },
        {
          matchType: 'starts',
          answer: 'quemadura',
          aliases: [],
          clue: 'Lesión en la piel causada por tocar algo muy caliente o por pasar demasiado tiempo bajo el sol sin crema.'
        },
        {
          matchType: 'contains',
          answer: 'raqueta',
          aliases: [],
          clue: 'Objeto con mango y un marco con cuerdas tensas que se usa para golpear la pelota en el tenis.'
        },
        {
          matchType: 'contains',
          answer: 'mosquito',
          aliases: [],
          clue: 'Pequeño insecto volador que zumba en verano y produce ronchas que pican en la piel.'
        },
        {
          matchType: 'contains',
          answer: 'peluquero',
          aliases: ['peluquera'],
          clue: 'Profesional que corta, lava y peina el cabello de las personas.'
        },
        {
          matchType: 'contains',
          answer: 'orquídea',
          aliases: [],
          clue: 'Flor tropical muy elegante y colorida cuyos pétalos tienen formas sorprendentes.'
        },
        {
          matchType: 'contains',
          answer: 'paquete',
          aliases: [],
          clue: 'Caja o envoltorio cerrado que entrega un cartero o repartidor con un regalo o pedido dentro.'
        },
        {
          matchType: 'contains',
          answer: 'arquero',
          aliases: ['arquera'],
          clue: 'Deportista que dispara flechas intentando acertar en el centro de la diana.'
        },
        {
          matchType: 'contains',
          answer: 'estanque',
          aliases: [],
          clue: 'Depósito de agua en un parque o jardín donde nadan patos y peces de colores.'
        },
        {
          matchType: 'contains',
          answer: 'chaqueta',
          aliases: [],
          clue: 'Prenda de manga larga abierta por delante que se pone sobre la ropa cuando refresca.'
        },
        {
          matchType: 'contains',
          answer: 'mantequilla',
          aliases: [],
          clue: 'Alimento cremoso y amarillo hecho con nata de leche que se unta en las tostadas por la mañana.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'rana',
          aliases: [],
          clue: 'Anfibio verde de piel húmeda que da grandes saltos junto a los charcos y atrapa moscas con su lengua.'
        },
        {
          matchType: 'starts',
          answer: 'río',
          aliases: [],
          clue: 'Corriente continua de agua dulce que nace en las montañas y viaja hasta desembocar en el mar o en otro cauce.'
        },
        {
          matchType: 'starts',
          answer: 'rosa',
          aliases: [],
          clue: 'Flor muy perfumada de pétalos suaves cuyo tallo suele tener espinas.'
        },
        {
          matchType: 'starts',
          answer: 'rey',
          aliases: [],
          clue: 'Monarca que lleva corona y gobernaba antiguamente los reinos y castillos.'
        },
        {
          matchType: 'starts',
          answer: 'rueda',
          aliases: [],
          clue: 'Pieza circular inventada hace miles de años que gira sobre un eje y permite mover carros, bicis y coches.'
        },
        {
          matchType: 'starts',
          answer: 'ratón',
          aliases: [],
          clue: 'Roedor pequeñito de cola larga y también el aparato que movemos con la mano para manejar el ordenador.'
        },
        {
          matchType: 'starts',
          answer: 'regla',
          aliases: [],
          clue: 'Instrumento escolar plano y graduado en centímetros que sirve para medir y trazar líneas rectas.'
        },
        {
          matchType: 'starts',
          answer: 'remolino',
          aliases: [],
          clue: 'Movimiento giratorio muy rápido que forma el viento con hojas secas o el agua en un cauce.'
        },
        {
          matchType: 'starts',
          answer: 'raíz',
          aliases: ['raíces'],
          clue: 'Parte subterránea de las plantas y los árboles que los sujeta al suelo y absorbe agua y nutrientes.'
        },
        {
          matchType: 'starts',
          answer: 'remo',
          aliases: [],
          clue: 'Palo largo con una pala plana en el extremo que se mete en el agua para impulsar una barca.'
        },
        {
          matchType: 'starts',
          answer: 'recreo',
          aliases: [],
          clue: 'Tiempo libre en el patio del colegio entre clases para correr, merendar y descansar con los amigos.'
        },
        {
          matchType: 'starts',
          answer: 'rompecabezas',
          aliases: ['puzle', 'puzzle'],
          clue: 'Juego de mesa formado por muchas piezas encajables que hay que unir hasta completar una imagen.'
        },
        {
          matchType: 'starts',
          answer: 'renacuajo',
          aliases: [],
          clue: 'Cría pequeña y con cola que nace de los huevos de la rana y respira bajo el agua antes de que le salgan patas.'
        },
        {
          matchType: 'starts',
          answer: 'reno',
          aliases: [],
          clue: 'Ciervo de las zonas heladas del norte con grandes astas que en los cuentos tira del trineo de Papá Noel.'
        },
        {
          matchType: 'starts',
          answer: 'radiografía',
          aliases: [],
          clue: 'Fotografía médica especial que permite ver los huesos por dentro del cuerpo.'
        },
        {
          matchType: 'starts',
          answer: 'red',
          aliases: [],
          clue: 'Tejido de hilos cruzados que se coloca en las porterías de fútbol, en las pistas de tenis o usan los pescadores.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sol',
          aliases: [],
          clue: 'Estrella gigante en el centro de nuestro sistema planetario que da luz y calor a la Tierra.'
        },
        {
          matchType: 'starts',
          answer: 'serpiente',
          aliases: [],
          clue: 'Reptil de cuerpo muy alargado y sin patas que se desliza por el suelo y saca una lengua bífida.'
        },
        {
          matchType: 'starts',
          answer: 'sombrero',
          aliases: [],
          clue: 'Prenda con ala alrededor que se lleva en la cabeza para protegerse del calor o completar un disfraz.'
        },
        {
          matchType: 'starts',
          answer: 'sábado',
          aliases: [],
          clue: 'Sexto día de la semana, el primero del fin de semana, justo entre el viernes y el domingo.'
        },
        {
          matchType: 'starts',
          answer: 'sandía',
          aliases: [],
          clue: 'Fruta enorme de verano, verde por fuera y roja, jugosa y llena de pepitas negras por dentro.'
        },
        {
          matchType: 'starts',
          answer: 'semilla',
          aliases: ['semillas'],
          clue: 'Pequeño grano dentro de los frutos que, si se planta en la tierra y se riega, hace nacer una nueva planta.'
        },
        {
          matchType: 'starts',
          answer: 'saltamontes',
          aliases: [],
          clue: 'Insecto verde o marrón con patas traseras larguísimas capaces de impulsarlo a grandes distancias.'
        },
        {
          matchType: 'starts',
          answer: 'sabana',
          aliases: [],
          clue: 'Gran llanura africana con hierba alta y pocos árboles donde viven leones, jirafas y elefantes.'
        },
        {
          matchType: 'starts',
          answer: 'sacapuntas',
          aliases: [],
          clue: 'Pequeño objeto escolar con cuchilla que sirve para afilar los lápices de madera.'
        },
        {
          matchType: 'starts',
          answer: 'sardina',
          aliases: [],
          clue: 'Pez marino pequeño y plateado que suele viajar en grandes bancos y se come asado o en lata.'
        },
        {
          matchType: 'starts',
          answer: 'sartén',
          aliases: [],
          clue: 'Utensilio de cocina plano y con mango largo que se pone al fuego para freír huevos o hacer tortillas.'
        },
        {
          matchType: 'starts',
          answer: 'silbato',
          aliases: [],
          clue: 'Instrumento pequeñito en el que soplan los árbitros y socorristas para emitir un pitido agudo.'
        },
        {
          matchType: 'starts',
          answer: 'sombrilla',
          aliases: [],
          clue: 'Especie de paraguas grande que se clava en la arena de la playa para protegerse de los rayos solares.'
        },
        {
          matchType: 'starts',
          answer: 'satélite',
          aliases: [],
          clue: 'Cuerpo que gira alrededor de un planeta, como la Luna, o aparato enviado al espacio para transmitir señales.'
        },
        {
          matchType: 'starts',
          answer: 'septiembre',
          aliases: [],
          clue: 'Noveno mes del año, cuando normalmente empieza el nuevo curso escolar y comienza el otoño.'
        },
        {
          matchType: 'starts',
          answer: 'surf',
          aliases: [],
          clue: 'Deporte acuático que consiste en deslizarse de pie sobre una tabla aprovechando la fuerza de las olas.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tortuga',
          aliases: [],
          clue: 'Reptil tranquilo que camina muy despacio en tierra y esconde la cabeza dentro de su duro caparazón.'
        },
        {
          matchType: 'starts',
          answer: 'tigre',
          aliases: [],
          clue: 'Gran felino asiático de pelaje naranja con rayas negras que sabe nadar muy bien.'
        },
        {
          matchType: 'starts',
          answer: 'trompeta',
          aliases: [],
          clue: 'Instrumento musical de viento metal de sonido brillante que tiene tres pistones y una campana delantera.'
        },
        {
          matchType: 'starts',
          answer: 'tenis',
          aliases: [],
          clue: 'Deporte que se juega con raqueta golpeando una pelota amarilla sobre una red en una pista.'
        },
        {
          matchType: 'starts',
          answer: 'tren',
          aliases: [],
          clue: 'Medio de transporte formado por varios vagones unidos que circula sobre vías de acero.'
        },
        {
          matchType: 'starts',
          answer: 'tambor',
          aliases: [],
          clue: 'Instrumento musical de percusión con un parche tenso que suena al golpearlo con manos o palillos.'
        },
        {
          matchType: 'starts',
          answer: 'termómetro',
          aliases: [],
          clue: 'Instrumento que mide la temperatura del aire o comprueba si una persona tiene fiebre.'
        },
        {
          matchType: 'starts',
          answer: 'tucán',
          aliases: [],
          clue: 'Ave tropical de las selvas de América muy famosa por su pico enorme y de colores llamativos.'
        },
        {
          matchType: 'starts',
          answer: 'trineo',
          aliases: [],
          clue: 'Vehículo sin ruedas, con dos patines debajo, que se desliza por la nieve o el hielo.'
        },
        {
          matchType: 'starts',
          answer: 'tijeras',
          aliases: ['tijera'],
          clue: 'Herramienta formada por dos hojas metálicas cruzadas que sirve para cortar papel, cartulina o tela.'
        },
        {
          matchType: 'starts',
          answer: 'tomate',
          aliases: [],
          clue: 'Fruto rojo y jugoso con el que se preparan ensaladas, gazpacho y salsa para la pasta.'
        },
        {
          matchType: 'starts',
          answer: 'trofeo',
          aliases: [],
          clue: 'Premio en forma de figura o copa que recibe el ganador de un torneo o campeonato.'
        },
        {
          matchType: 'starts',
          answer: 'trueno',
          aliases: [],
          clue: 'Sonido muy fuerte y retumbante que se escucha en el cielo durante una tormenta después del relámpago.'
        },
        {
          matchType: 'starts',
          answer: 'teatro',
          aliases: [],
          clue: 'Edificio con escenario y butacas donde actores y actrices representan obras en directo ante el público.'
        },
        {
          matchType: 'starts',
          answer: 'túnel',
          aliases: [],
          clue: 'Paso subterráneo excavado a través de una montaña o debajo del mar por el que circulan coches o trenes.'
        },
        {
          matchType: 'starts',
          answer: 'tierra',
          aliases: [],
          clue: 'Tercer planeta de nuestro sistema planetario y el único que conocemos donde existe vida, océanos y bosques.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'unicornio',
          aliases: [],
          clue: 'Criatura fantástica de los cuentos con forma de caballo blanco y un solo cuerno mágico en la frente.'
        },
        {
          matchType: 'starts',
          answer: 'uva',
          aliases: ['uvas'],
          clue: 'Fruta pequeña, jugosa y redonda que crece en racimos en las vides y se come en Nochevieja.'
        },
        {
          matchType: 'starts',
          answer: 'urano',
          aliases: [],
          clue: 'Séptimo planeta del sistema solar, de color azul verdoso claro y que gira tumbado de lado.'
        },
        {
          matchType: 'starts',
          answer: 'uña',
          aliases: ['uñas'],
          clue: 'Placa dura y brillante que crece en la punta de los dedos de las manos y de los pies.'
        },
        {
          matchType: 'starts',
          answer: 'urgencias',
          aliases: [],
          clue: 'Zona de un hospital a la que se acude rápidamente cuando ocurre un accidente o una enfermedad repentina.'
        },
        {
          matchType: 'starts',
          answer: 'uno',
          aliases: ['1'],
          clue: 'Primer número natural, representa la unidad y se escribe con un trazo vertical.'
        },
        {
          matchType: 'starts',
          answer: 'último',
          aliases: ['última'],
          clue: 'Adjetivo que describe a quien va al final de una fila o llega detrás de todos los demás.'
        },
        {
          matchType: 'starts',
          answer: 'uruguay',
          aliases: [],
          clue: 'País de Sudamérica situado entre Argentina y Brasil cuya capital es Montevideo.'
        },
        {
          matchType: 'contains',
          answer: 'cueva',
          aliases: ['gruta'],
          clue: 'Cavidad natural profunda dentro de una montaña donde vivían los humanos prehistóricos y duermen los murciélagos.'
        },
        {
          matchType: 'contains',
          answer: 'escuela',
          aliases: ['colegio'],
          clue: 'Centro educativo al que acuden los niños y las niñas para aprender a leer, calcular y convivir.'
        },
        {
          matchType: 'contains',
          answer: 'estufa',
          aliases: [],
          clue: 'Aparato doméstico que desprende calor para calentar una habitación durante los días fríos de invierno.'
        },
        {
          matchType: 'contains',
          answer: 'azulejo',
          aliases: [],
          clue: 'Pieza cuadrada de cerámica brillante y decorada con la que se recubren las paredes de aseos y cocinas.'
        },
        {
          matchType: 'contains',
          answer: 'peluche',
          aliases: [],
          clue: 'Juguete muy suave y blandito con forma de oso u otro animal al que se abraza para dormir.'
        },
        {
          matchType: 'contains',
          answer: 'escultura',
          aliases: [],
          clue: 'Obra de arte en tres dimensiones tallada en piedra, madera o bronce por un artista.'
        },
        {
          matchType: 'contains',
          answer: 'cuchara',
          aliases: [],
          clue: 'Cubierto de mesa con una parte honda y redondeada que se usa para tomar sopa, cereales o yogur.'
        },
        {
          matchType: 'contains',
          answer: 'cuerda',
          aliases: [],
          clue: 'Conjunto de hilos trenzados y resistentes que sirve para atar cosas, escalar o saltar a la comba.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vaca',
          aliases: [],
          clue: 'Mamífero grande de granja que pasta en los prados y nos da la leche para hacer queso y yogur.'
        },
        {
          matchType: 'starts',
          answer: 'verano',
          aliases: [],
          clue: 'Estación más calurosa del año, cuando los días son muy largos y suele haber vacaciones escolares.'
        },
        {
          matchType: 'starts',
          answer: 'venus',
          aliases: [],
          clue: 'Segundo planeta del sistema solar, el más caluroso y el astro más brillante en el cielo nocturno después de la Luna.'
        },
        {
          matchType: 'starts',
          answer: 'viernes',
          aliases: [],
          clue: 'Quinto día de la semana, el último día de colegio antes de que llegue el fin de semana.'
        },
        {
          matchType: 'starts',
          answer: 'ventana',
          aliases: [],
          clue: 'Abertura con cristal en la pared de una casa por donde entran la luz del día y el aire fresco.'
        },
        {
          matchType: 'starts',
          answer: 'vestido',
          aliases: [],
          clue: 'Prenda de ropa de una sola pieza que cubre desde los hombros hasta las piernas.'
        },
        {
          matchType: 'starts',
          answer: 'viento',
          aliases: [],
          clue: 'Aire en movimiento que hace girar las aspas de los molinos, volar las cometas y mover las hojas.'
        },
        {
          matchType: 'starts',
          answer: 'vela',
          aliases: [],
          clue: 'Cilindro de cera con una mecha que se enciende en las tartas, o tela grande que impulsa un barco.'
        },
        {
          matchType: 'starts',
          answer: 'voleibol',
          aliases: ['vóley', 'voley'],
          clue: 'Deporte en el que dos equipos se pasan un balón por encima de una red alta usando solo las manos y los brazos.'
        },
        {
          matchType: 'starts',
          answer: 'veterinario',
          aliases: ['veterinaria'],
          clue: 'Médico especialista que examina, vacuna y cura a las mascotas y otros animales.'
        },
        {
          matchType: 'starts',
          answer: 'valle',
          aliases: [],
          clue: 'Terreno llano y verde situado entre montañas por el que suele correr un río.'
        },
        {
          matchType: 'starts',
          answer: 'vagón',
          aliases: [],
          clue: 'Cada uno de los coches unidos que forman un tren para llevar pasajeros o mercancías.'
        },
        {
          matchType: 'starts',
          answer: 'verdura',
          aliases: ['verduras'],
          clue: 'Alimento vegetal saludable cultivado en huertas, como la lechuga, el pimiento o el calabacín.'
        },
        {
          matchType: 'starts',
          answer: 'víbora',
          aliases: [],
          clue: 'Serpiente venenosa de cabeza triangular y cuerpo corto que habita en campos y zonas rocosas.'
        },
        {
          matchType: 'starts',
          answer: 'veleta',
          aliases: [],
          clue: 'Pieza metálica que gira en lo alto de los tejados y señala desde qué dirección sopla el viento.'
        },
        {
          matchType: 'starts',
          answer: 'vitamina',
          aliases: ['vitaminas'],
          clue: 'Sustancia muy importante presente en frutas y hortalizas que ayuda al cuerpo a crecer sano y fuerte.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'web',
          aliases: ['página web'],
          clue: 'Página o sitio de internet donde buscamos información, leemos noticias o vemos vídeos.'
        },
        {
          matchType: 'starts',
          answer: 'webcam',
          aliases: [],
          clue: 'Pequeña cámara conectada al ordenador que sirve para hacer videollamadas con amigos o familiares.'
        },
        {
          matchType: 'starts',
          answer: 'wombat',
          aliases: [],
          clue: 'Mamífero marsupial rechoncho y peludo de Australia que excava madrigueras y hace cacas cuadradas.'
        },
        {
          matchType: 'starts',
          answer: 'wasabi',
          aliases: [],
          clue: 'Pasta de color verde brillante y sabor muy picante que suele acompañar al sushi japonés.'
        },
        {
          matchType: 'starts',
          answer: 'wok',
          aliases: [],
          clue: 'Sartén grande, redonda y honda originaria de Asia que se usa para saltear verduras y fideos.'
        },
        {
          matchType: 'starts',
          answer: 'wéstern',
          aliases: ['western'],
          clue: 'Género de películas y cuentos de aventuras ambientados en el antiguo Oeste americano con vaqueros y caballos.'
        },
        {
          matchType: 'starts',
          answer: 'washington',
          aliases: [],
          clue: 'Capital de los Estados Unidos de América donde se encuentra la Casa Blanca.'
        },
        {
          matchType: 'starts',
          answer: 'wimbledon',
          aliases: [],
          clue: 'Torneo de tenis más antiguo y famoso del mundo, que se juega sobre hierba en Inglaterra.'
        },
        {
          matchType: 'contains',
          answer: 'halloween',
          aliases: [],
          clue: 'Fiesta del treinta y uno de octubre en la que los niños se disfrazan, tallan calabazas y piden caramelos.'
        },
        {
          matchType: 'contains',
          answer: 'taekwondo',
          aliases: [],
          clue: 'Arte marcial y deporte olímpico de origen coreano famoso por sus espectaculares patadas altas.'
        },
        {
          matchType: 'contains',
          answer: 'snowboard',
          aliases: [],
          clue: 'Deporte de invierno que consiste en deslizarse por montañas nevadas de pie sobre una sola tabla.'
        },
        {
          matchType: 'contains',
          answer: 'brownie',
          aliases: [],
          clue: 'Bizcocho cuadrado y muy sabroso de chocolate intenso, a menudo con trocitos de nuez, típico de Estados Unidos.'
        },
        {
          matchType: 'contains',
          answer: 'cowboy',
          aliases: [],
          clue: 'Palabra inglesa muy famosa con la que se conoce al vaquero del antiguo Oeste americano.'
        },
        {
          matchType: 'contains',
          answer: 'newton',
          aliases: [],
          clue: 'Apellido del célebre científico inglés que explicó la ley de la gravedad tras observar caer una manzana.'
        },
        {
          matchType: 'contains',
          answer: 'darwin',
          aliases: [],
          clue: 'Apellido del famoso naturalista inglés que estudió las islas Galápagos y explicó la evolución de las especies.'
        },
        {
          matchType: 'contains',
          answer: 'software',
          aliases: [],
          clue: 'Conjunto de programas y aplicaciones que hacen funcionar un ordenador, una tableta o un móvil.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xilófono',
          aliases: [],
          clue: 'Instrumento musical con láminas de madera o metal de distintos tamaños que se golpea con baquetas.'
        },
        {
          matchType: 'contains',
          answer: 'taxi',
          aliases: [],
          clue: 'Coche de servicio público que lleva a los pasajeros a cualquier dirección cobrando por el recorrido.'
        },
        {
          matchType: 'contains',
          answer: 'saxofón',
          aliases: ['saxo'],
          clue: 'Instrumento musical de viento metal con tubo curvo dorado muy famoso en bandas de jazz.'
        },
        {
          matchType: 'contains',
          answer: 'explosión',
          aliases: [],
          clue: 'Estallido muy fuerte y repentino con gran ruido, como el de un globo gigante o un fuego artificial.'
        },
        {
          matchType: 'contains',
          answer: 'explorador',
          aliases: ['exploradora'],
          clue: 'Persona aventurera que viaja a tierras desconocidas, selvas o polos para descubrir lugares nuevos.'
        },
        {
          matchType: 'contains',
          answer: 'extintor',
          aliases: [],
          clue: 'Cilindro rojo lleno de espuma o polvo especial que se usa para apagar fuegos rápidamente.'
        },
        {
          matchType: 'contains',
          answer: 'texto',
          aliases: [],
          clue: 'Conjunto de frases y párrafos escritos que forman un cuento, una noticia o una lectura del colegio.'
        },
        {
          matchType: 'contains',
          answer: 'éxito',
          aliases: [],
          clue: 'Resultado muy bueno y feliz que se consigue cuando algo sale genial tras esforzarse.'
        },
        {
          matchType: 'contains',
          answer: 'sexto',
          aliases: ['sexta'],
          clue: 'Posición ordinal que ocupa quien llega justo después del quinto en una carrera.'
        },
        {
          matchType: 'contains',
          answer: 'hexágono',
          aliases: [],
          clue: 'Figura geométrica plana que tiene exactamente seis lados iguales, como las celdas de un panal de abejas.'
        },
        {
          matchType: 'contains',
          answer: 'máximo',
          aliases: ['máxima'],
          clue: 'Lo más grande, alto o elevado que puede alcanzar una cantidad o una velocidad.'
        },
        {
          matchType: 'contains',
          answer: 'extraterrestre',
          aliases: ['alien', 'alienígena'],
          clue: 'Ser imaginario de las películas de ciencia ficción que proviene de otro planeta fuera de la Tierra.'
        },
        {
          matchType: 'contains',
          answer: 'excavadora',
          aliases: [],
          clue: 'Máquina grande de obra con un brazo mecánico y una pala que sirve para hacer zanjas y agujeros en el suelo.'
        },
        {
          matchType: 'contains',
          answer: 'exposición',
          aliases: [],
          clue: 'Muestra abierta al público donde se presentan cuadros, fotos, inventos o colecciones para que todos los vean.'
        },
        {
          matchType: 'contains',
          answer: 'méxico',
          aliases: ['méjico'],
          clue: 'Gran país de Norteamérica famoso por sus pirámides mayas, los mariachis y los tacos.'
        },
        {
          matchType: 'contains',
          answer: 'fénix',
          aliases: ['ave fénix'],
          clue: 'Ave mitológica de plumas ardientes que, según las leyendas antiguas, renace de sus propias cenizas.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yogur',
          aliases: ['yogurt'],
          clue: 'Postre cremoso y saludable hecho con leche fermentada que puede ser natural o de sabores de frutas.'
        },
        {
          matchType: 'starts',
          answer: 'yoyo',
          aliases: ['yoyó'],
          clue: 'Juguete redondo formado por dos discos unidos con una cuerda que sube y baja al lanzarlo desde la mano.'
        },
        {
          matchType: 'starts',
          answer: 'yoga',
          aliases: [],
          clue: 'Práctica originaria de la India que combina posturas físicas, estiramientos y respiración tranquila.'
        },
        {
          matchType: 'starts',
          answer: 'yeso',
          aliases: [],
          clue: 'Polvo blanco que al mezclarse con agua se endurece y se usa en paredes o para inmovilizar un brazo roto.'
        },
        {
          matchType: 'starts',
          answer: 'yunque',
          aliases: [],
          clue: 'Bloque pesado de hierro sobre el que los herreros golpeaban metal caliente, y también un huesecillo del oído.'
        },
        {
          matchType: 'starts',
          answer: 'yak',
          aliases: [],
          clue: 'Mamífero grande de pelo larguísimo y cuernos curvos que vive en las altas montañas heladas de Asia.'
        },
        {
          matchType: 'starts',
          answer: 'yacimiento',
          aliases: [],
          clue: 'Lugar donde los arqueólogos excavan la tierra para encontrar restos antiguos, ruinas o fósiles.'
        },
        {
          matchType: 'contains',
          answer: 'payaso',
          aliases: ['payasa'],
          clue: 'Personaje gracioso del circo con maquillaje de colores, nariz roja y zapatos gigantes que hace reír.'
        },
        {
          matchType: 'contains',
          answer: 'playa',
          aliases: [],
          clue: 'Orilla de arena o piedrecitas junto al mar adonde vamos en verano a bañarnos y hacer castillos.'
        },
        {
          matchType: 'contains',
          answer: 'rayuela',
          aliases: [],
          clue: 'Juego tradicional infantil pintado con tiza en el suelo con casillas numeradas por las que se salta a la pata coja.'
        },
        {
          matchType: 'contains',
          answer: 'mayo',
          aliases: [],
          clue: 'Quinto mes del año, en plena primavera, famoso porque brotan muchísimas flores.'
        },
        {
          matchType: 'contains',
          answer: 'coyote',
          aliases: [],
          clue: 'Mamífero salvaje de Norteamérica parecido a un lobo pequeño que aúlla por las noches en el desierto.'
        },
        {
          matchType: 'contains',
          answer: 'papaya',
          aliases: [],
          clue: 'Fruta tropical dulce de forma ovalada, pulpa anaranjada y muchas semillitas negras en el centro.'
        },
        {
          matchType: 'contains',
          answer: 'proyecto',
          aliases: [],
          clue: 'Trabajo organizado en equipo o plan detallado que preparan los alumnos para investigar y presentar un tema.'
        },
        {
          matchType: 'contains',
          answer: 'buey',
          aliases: [],
          clue: 'Animal grande y muy fuerte de la familia de las vacas que antiguamente tiraba de carretas y arados en el campo.'
        },
        {
          matchType: 'contains',
          answer: 'leyenda',
          aliases: [],
          clue: 'Relato antiguo transmitido de generación en generación que mezcla hechos históricos con magia o fantasía.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zanahoria',
          aliases: [],
          clue: 'Raíz comestible alargada y de color naranja muy crujiente que encanta a los conejos.'
        },
        {
          matchType: 'starts',
          answer: 'zapato',
          aliases: ['zapatos'],
          clue: 'Calzado que cubre y protege el pie para caminar por la calle.'
        },
        {
          matchType: 'starts',
          answer: 'zumo',
          aliases: ['jugo'],
          clue: 'Bebida líquida y natural que se obtiene exprimiendo frutas como naranjas, manzanas o limones.'
        },
        {
          matchType: 'starts',
          answer: 'zarzamora',
          aliases: ['mora'],
          clue: 'Arbusto silvestre con espinas en el que crecen frutos pequeños, dulces y de color morado muy oscuro.'
        },
        {
          matchType: 'starts',
          answer: 'zueco',
          aliases: ['zuecos'],
          clue: 'Calzado tradicional tallado en madera, muy famoso en Holanda y en el norte de España.'
        },
        {
          matchType: 'starts',
          answer: 'zepelín',
          aliases: ['dirigible'],
          clue: 'Enorme globo alargado con motor que flotaba por el cielo transportando pasajeros hace un siglo.'
        },
        {
          matchType: 'starts',
          answer: 'zancos',
          aliases: ['zanco'],
          clue: 'Palos largos con apoyo para los pies sobre los que suben los artistas de circo para caminar muy alto.'
        },
        {
          matchType: 'starts',
          answer: 'zurdo',
          aliases: ['zurda'],
          clue: 'Persona que escribe, dibuja o chuta el balón con más habilidad usando la mano o el pie izquierdo.'
        },
        {
          matchType: 'contains',
          answer: 'calabaza',
          aliases: [],
          clue: 'Fruto muy grande, redondo y de color naranja con el que se hacen cremas y faroles en otoño.'
        },
        {
          matchType: 'contains',
          answer: 'corazón',
          aliases: [],
          clue: 'Órgano muscular del pecho que late sin parar bombeando sangre por todo el cuerpo.'
        },
        {
          matchType: 'contains',
          answer: 'pez',
          aliases: [],
          clue: 'Animal acuático con escamas, aletas y branquias que respira bajo el agua.'
        },
        {
          matchType: 'contains',
          answer: 'cereza',
          aliases: ['cerezas'],
          clue: 'Fruta pequeña, redonda y de color rojo oscuro con un hueso dentro que suele venir colgada de dos en dos.'
        },
        {
          matchType: 'contains',
          answer: 'nariz',
          aliases: [],
          clue: 'Parte saliente en el centro de la cara que sirve para respirar y percibir los olores.'
        },
        {
          matchType: 'contains',
          answer: 'tiza',
          aliases: [],
          clue: 'Barrita blanca o de colores hecha de yeso con la que se escribe en la pizarra del colegio.'
        },
        {
          matchType: 'contains',
          answer: 'pizza',
          aliases: [],
          clue: 'Comida italiana redonda de masa horneada cubierta con salsa de tomate, queso fundido e ingredientes al gusto.'
        },
        {
          matchType: 'contains',
          answer: 'buzón',
          aliases: [],
          clue: 'Caja con una ranura instalada en las calles o portales donde se depositan las cartas para enviarlas por correo.'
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

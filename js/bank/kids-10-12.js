(function (global) {
  'use strict';

  const BANK_DATA = {
    '10-12': {
      A: [
        {
          matchType: 'starts',
          answer: 'antónimo',
          aliases: ['antónimos'],
          clue: 'Palabra cuyo significado es totalmente opuesto o contrario al de otra, como frío respecto a calor.'
        },
        {
          matchType: 'starts',
          answer: 'adjetivo',
          aliases: ['adjetivos'],
          clue: 'Clase de palabra que acompaña al sustantivo para expresar cualidades o características suyas.'
        },
        {
          matchType: 'starts',
          answer: 'arteria',
          aliases: ['arterias'],
          clue: 'Vaso sanguíneo grueso que lleva la sangre desde el corazón hacia el resto de los órganos del cuerpo.'
        },
        {
          matchType: 'starts',
          answer: 'átomo',
          aliases: ['átomos'],
          clue: 'Partícula diminuta e invisible a simple vista que constituye la unidad básica de toda la materia.'
        },
        {
          matchType: 'starts',
          answer: 'afluente',
          aliases: ['afluentes'],
          clue: 'Río secundario que desemboca y vierte sus aguas en otro río principal más caudaloso.'
        },
        {
          matchType: 'starts',
          answer: 'alga',
          aliases: ['algas'],
          clue: 'Organismo acuático fotosintético que crece en mares, ríos o lagos y produce gran parte del oxígeno terrestre.'
        },
        {
          matchType: 'starts',
          answer: 'ángulo',
          aliases: ['ángulos'],
          clue: 'Abertura geométrica formada por dos semirrectas que parten de un mismo punto llamado vértice.'
        },
        {
          matchType: 'starts',
          answer: 'antártida',
          aliases: [],
          clue: 'Continente helado situado en el extremo sur del planeta, hogar de pingüinos emperador y bases científicas.'
        },
        {
          matchType: 'starts',
          answer: 'atlas',
          aliases: [],
          clue: 'Libro que reúne una colección ordenada de mapas geográficos del mundo o de distintas regiones.'
        },
        {
          matchType: 'starts',
          answer: 'acantilado',
          aliases: ['acantilados'],
          clue: 'Pared rocosa muy alta y casi vertical situada en la costa, justo frente al mar.'
        },
        {
          matchType: 'starts',
          answer: 'atletismo',
          aliases: [],
          clue: 'Deporte olímpico que agrupa pruebas de carreras, saltos y lanzamientos en pista o campo.'
        },
        {
          matchType: 'starts',
          answer: 'adverbio',
          aliases: ['adverbios'],
          clue: 'Palabra invariable que modifica a un verbo o a un adjetivo indicando circunstancias como tiempo, modo o lugar.'
        },
        {
          matchType: 'starts',
          answer: 'arácnido',
          aliases: ['arácnidos'],
          clue: 'Animal artrópodo de ocho patas y sin antenas, grupo al que pertenecen las arañas y los escorpiones.'
        },
        {
          matchType: 'starts',
          answer: 'amazonas',
          aliases: ['río amazonas'],
          clue: 'El río más caudaloso del mundo, que atraviesa la mayor selva tropical de América del Sur.'
        },
        {
          matchType: 'starts',
          answer: 'alpinismo',
          aliases: [],
          clue: 'Deporte de aventura que consiste en escalar y ascender a las cumbres de montañas muy altas y escarpadas.'
        },
        {
          matchType: 'starts',
          answer: 'astrónomo',
          aliases: ['astrónoma', 'astrónomos', 'astrónomas'],
          clue: 'Científico que observa y estudia las estrellas, los planetas, las galaxias y el universo.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'branquias',
          aliases: ['branquia'],
          clue: 'Órganos respiratorios con forma de láminas que permiten a los peces obtener oxígeno disuelto en el agua.'
        },
        {
          matchType: 'starts',
          answer: 'bahía',
          aliases: ['bahías'],
          clue: 'Entrada natural del mar en la costa, más pequeña que un golfo, que suele proteger a los barcos del viento.'
        },
        {
          matchType: 'starts',
          answer: 'barómetro',
          aliases: ['barómetros'],
          clue: 'Instrumento meteorológico utilizado para medir la presión del aire y prever cambios en el tiempo.'
        },
        {
          matchType: 'starts',
          answer: 'biodiversidad',
          aliases: [],
          clue: 'Gran variedad de especies de plantas, animales y microorganismos que conviven en un ecosistema o en todo el planeta.'
        },
        {
          matchType: 'starts',
          answer: 'bisectriz',
          aliases: ['bisectrices'],
          clue: 'Semirrecta que nace en el vértice de un ángulo y lo divide en dos partes exactamente iguales.'
        },
        {
          matchType: 'starts',
          answer: 'bisiesto',
          aliases: ['año bisiesto'],
          clue: 'Año de trescientos sesenta y seis días que ocurre cada cuatro años al añadir un día extra al mes de febrero.'
        },
        {
          matchType: 'starts',
          answer: 'bosque',
          aliases: ['bosques'],
          clue: 'Ecosistema terrestre cubierto de numerosos árboles y arbustos que sirve de refugio a mucha fauna.'
        },
        {
          matchType: 'starts',
          answer: 'búho',
          aliases: ['búhos'],
          clue: 'Ave rapaz nocturna de grandes ojos frontales, plumas parecidas a orejas y vuelo casi silencioso.'
        },
        {
          matchType: 'starts',
          answer: 'baloncesto',
          aliases: ['básquet', 'básquetbol'],
          clue: 'Deporte de equipo en el que cinco jugadores por bando intentan encestar una pelota en una canasta elevada.'
        },
        {
          matchType: 'starts',
          answer: 'bádminton',
          aliases: [],
          clue: 'Deporte de raqueta en el que se golpea un volante con plumas por encima de una red sin dejarlo caer al suelo.'
        },
        {
          matchType: 'starts',
          answer: 'batuta',
          aliases: ['batutas'],
          clue: 'Varilla delgada con la que el director marca el ritmo y las entradas a los músicos de una orquesta.'
        },
        {
          matchType: 'starts',
          answer: 'barroco',
          aliases: ['arte barroco'],
          clue: 'Estilo artístico y arquitectónico de los siglos diecisiete y dieciocho famoso por su abundante decoración y dramatismo.'
        },
        {
          matchType: 'starts',
          answer: 'babilonia',
          aliases: [],
          clue: 'Célebre ciudad de la antigua Mesopotamia famosa por sus Jardines Colgantes y el código de Hammurabi.'
        },
        {
          matchType: 'starts',
          answer: 'batería',
          aliases: ['baterías'],
          clue: 'Dispositivo que almacena energía química y la transforma en corriente eléctrica para hacer funcionar móviles o coches eléctricos.'
        },
        {
          matchType: 'starts',
          answer: 'brisa',
          aliases: ['brisas'],
          clue: 'Viento suave y agradable que suele soplar junto a la costa entre el mar y la tierra.'
        },
        {
          matchType: 'starts',
          answer: 'bambú',
          aliases: ['bambúes'],
          clue: 'Planta asiática de tallo alto, hueco y muy resistente que crece rapidísimo y es el alimento favorito del oso panda.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'carnívoro',
          aliases: ['carnívoros'],
          clue: 'Animal que se alimenta principalmente de la carne de otros animales, como el león o el lobo.'
        },
        {
          matchType: 'starts',
          answer: 'continente',
          aliases: ['continentes'],
          clue: 'Cada una de las grandes extensiones de tierra firme en que se divide la superficie del planeta, como Europa o Asia.'
        },
        {
          matchType: 'starts',
          answer: 'cometa',
          aliases: ['cometas'],
          clue: 'Astro formado por hielo, polvo y roca que desarrolla una larga cola luminosa cuando se acerca al Sol.'
        },
        {
          matchType: 'starts',
          answer: 'cráter',
          aliases: ['cráteres'],
          clue: 'Depresión circular en la superficie de un planeta o en la cima de un volcán causada por una erupción o un impacto.'
        },
        {
          matchType: 'starts',
          answer: 'cartografía',
          aliases: [],
          clue: 'Ciencia y técnica encargada de diseñar, dibujar e interpretar mapas geográficos.'
        },
        {
          matchType: 'starts',
          answer: 'coliseo',
          aliases: ['coliseo romano'],
          clue: 'Enorme anfiteatro de la antigua Roma donde se celebraban espectáculos públicos y combates de gladiadores.'
        },
        {
          matchType: 'starts',
          answer: 'circunferencia',
          aliases: ['circunferencias'],
          clue: 'Línea curva cerrada cuyos puntos están todos exactamente a la misma distancia del centro.'
        },
        {
          matchType: 'starts',
          answer: 'crustáceo',
          aliases: ['crustáceos'],
          clue: 'Animal artrópodo generalmente acuático con caparazón duro y patas articuladas, como el cangrejo o la langosta.'
        },
        {
          matchType: 'starts',
          answer: 'condensación',
          aliases: [],
          clue: 'Cambio de estado por el cual el vapor de agua se enfría y se transforma en gotitas líquidas formando nubes.'
        },
        {
          matchType: 'starts',
          answer: 'conjunción',
          aliases: ['conjunciones'],
          clue: 'Palabra invariable como y, pero o porque que sirve para enlazar palabras u oraciones.'
        },
        {
          matchType: 'starts',
          answer: 'ciclón',
          aliases: ['ciclones'],
          clue: 'Sistema tormentoso de baja presión atmosférica con vientos muy fuertes que giran en espiral sobre los océanos.'
        },
        {
          matchType: 'starts',
          answer: 'catapulta',
          aliases: ['catapultas'],
          clue: 'Antigua máquina de guerra que utilizaba palancas o cuerdas tensadas para lanzar grandes piedras a distancia.'
        },
        {
          matchType: 'starts',
          answer: 'catarata',
          aliases: ['cataratas'],
          clue: 'Salto de agua muy grande y caudaloso por el que un río cae desde una gran altura, como las de Iguazú.'
        },
        {
          matchType: 'starts',
          answer: 'catedral',
          aliases: ['catedrales'],
          clue: 'Templo cristiano principal de una ciudad donde tiene su sede un obispo, famoso por sus altas torres y vidrieras.'
        },
        {
          matchType: 'starts',
          answer: 'código',
          aliases: ['códigos'],
          clue: 'Conjunto ordenado de símbolos, reglas o instrucciones usado para cifrar mensajes o programar ordenadores.'
        },
        {
          matchType: 'starts',
          answer: 'cobre',
          aliases: [],
          clue: 'Metal de color rojizo excelente conductor eléctrico que se utiliza en la fabricación de casi todos los cables.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'densidad',
          aliases: [],
          clue: 'Propiedad física de la materia que relaciona la masa de un objeto con el volumen que ocupa.'
        },
        {
          matchType: 'starts',
          answer: 'decimal',
          aliases: ['decimales', 'número decimal'],
          clue: 'Número que tiene una parte entera y otra menor que la unidad separadas por una coma.'
        },
        {
          matchType: 'starts',
          answer: 'deforestación',
          aliases: [],
          clue: 'Destrucción o tala masiva de bosques y selvas que reduce el hábitat de miles de especies.'
        },
        {
          matchType: 'starts',
          answer: 'duna',
          aliases: ['dunas'],
          clue: 'Montículo de arena fina acumulado y modelado continuamente por la acción del viento en desiertos y playas.'
        },
        {
          matchType: 'starts',
          answer: 'diptongo',
          aliases: ['diptongos'],
          clue: 'Unión de dos vocales que se pronuncian juntas dentro de una misma sílaba, como en tierra o aire.'
        },
        {
          matchType: 'starts',
          answer: 'divisor',
          aliases: ['divisores'],
          clue: 'Número que divide a otro de manera exacta sin dejar ningún resto.'
        },
        {
          matchType: 'starts',
          answer: 'dinastía',
          aliases: ['dinastías'],
          clue: 'Serie de reyes, emperadores o gobernantes pertenecientes a una misma familia que se suceden en el poder.'
        },
        {
          matchType: 'starts',
          answer: 'década',
          aliases: ['décadas', 'decenio'],
          clue: 'Periodo de tiempo que abarca exactamente diez años seguidos.'
        },
        {
          matchType: 'starts',
          answer: 'diamante',
          aliases: ['diamantes'],
          clue: 'Mineral transparente formado por carbono puro que es la sustancia natural más dura que existe.'
        },
        {
          matchType: 'starts',
          answer: 'desembocadura',
          aliases: ['desembocaduras'],
          clue: 'Lugar donde las aguas de un río llegan a su final y se vierten en el mar, en un lago o en otro río.'
        },
        {
          matchType: 'starts',
          answer: 'diafragma',
          aliases: [],
          clue: 'Músculo con forma de cúpula situado debajo de los pulmones que se contrae y relaja para ayudarnos a respirar.'
        },
        {
          matchType: 'starts',
          answer: 'diálogo',
          aliases: ['diálogos'],
          clue: 'Conversación escrita o hablada entre dos o más personajes en una obra teatral o en una narración.'
        },
        {
          matchType: 'starts',
          answer: 'dividendo',
          aliases: ['dividendos'],
          clue: 'En una división matemática, cantidad total que vamos a repartir en partes iguales.'
        },
        {
          matchType: 'starts',
          answer: 'dromedario',
          aliases: ['dromedarios'],
          clue: 'Mamífero adaptado a los desiertos de África y Arabia que se diferencia del camello porque solo tiene una joroba.'
        },
        {
          matchType: 'starts',
          answer: 'dinamita',
          aliases: [],
          clue: 'Potente explosivo inventado por Alfred Nobel en el siglo diecinueve para abrir túneles y canteras.'
        },
        {
          matchType: 'starts',
          answer: 'dialecto',
          aliases: ['dialectos'],
          clue: 'Variedad geográfica de una misma lengua que presenta acentos y vocabulario propios de una región.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'evaporación',
          aliases: ['evaporar'],
          clue: 'Paso del agua de estado líquido a gas gracias al calor del sol, fundamental en el ciclo del agua.'
        },
        {
          matchType: 'starts',
          answer: 'erosión',
          aliases: [],
          clue: 'Desgaste lento de las rocas y del suelo producido por el viento, el agua de los ríos, el mar o el hielo.'
        },
        {
          matchType: 'starts',
          answer: 'estambre',
          aliases: ['estambres'],
          clue: 'Órgano reproductor masculino de una flor donde se produce el polen.'
        },
        {
          matchType: 'starts',
          answer: 'equinoccio',
          aliases: ['equinoccios'],
          clue: 'Momento del año en primavera y otoño en el que el día y la noche duran exactamente lo mismo.'
        },
        {
          matchType: 'starts',
          answer: 'esdrújula',
          aliases: ['esdrújulas', 'palabra esdrújula'],
          clue: 'Palabra cuya sílaba tónica es la antepenúltima y que en español siempre lleva tilde, como brújula o música.'
        },
        {
          matchType: 'starts',
          answer: 'estrofa',
          aliases: ['estrofas'],
          clue: 'Conjunto de versos agrupados que forman una parte separada dentro de un poema.'
        },
        {
          matchType: 'starts',
          answer: 'esfinge',
          aliases: ['gran esfinge'],
          clue: 'Estatua monumental egipcia con cuerpo de león y cabeza humana situada junto a las pirámides de Guiza.'
        },
        {
          matchType: 'starts',
          answer: 'estrecho',
          aliases: ['estrechos'],
          clue: 'Paso marino angosto que separa dos tierras y comunica dos mares u océanos, como el de Gibraltar.'
        },
        {
          matchType: 'starts',
          answer: 'equilátero',
          aliases: ['triángulo equilátero'],
          clue: 'Tipo de triángulo que tiene sus tres lados y sus tres ángulos exactamente iguales.'
        },
        {
          matchType: 'starts',
          answer: 'estómago',
          aliases: ['estómagos'],
          clue: 'Órgano muscular con forma de bolsa donde los jugos gástricos descomponen los alimentos tras tragarlos.'
        },
        {
          matchType: 'starts',
          answer: 'estepa',
          aliases: ['estepas'],
          clue: 'Extensa llanura árida de clima extremo con escasas lluvias y vegetación formada sobre todo por hierbas bajas.'
        },
        {
          matchType: 'starts',
          answer: 'esgrima',
          aliases: [],
          clue: 'Deporte olímpico de combate en el que dos oponentes con máscara compiten usando florete, espada o sable.'
        },
        {
          matchType: 'starts',
          answer: 'electricidad',
          aliases: [],
          clue: 'Forma de energía que viaja por cables, origina los rayos en las tormentas e ilumina nuestras casas.'
        },
        {
          matchType: 'starts',
          answer: 'epopeya',
          aliases: ['epopeyas'],
          clue: 'Poema narrativo antiguo muy extenso que cuenta las hazañas heroicas de un pueblo o un guerrero, como la Odisea.'
        },
        {
          matchType: 'starts',
          answer: 'esmeralda',
          aliases: ['esmeraldas'],
          clue: 'Piedra preciosa muy valiosa conocida por su intenso y brillante color verde.'
        },
        {
          matchType: 'starts',
          answer: 'espejismo',
          aliases: ['espejismos'],
          clue: 'Ilusión óptica frecuente en desiertos y carreteras calurosas que hace ver agua donde solo hay aire caliente.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'flora',
          aliases: [],
          clue: 'Conjunto de todas las plantas, árboles y vegetación propios de una región o ecosistema.'
        },
        {
          matchType: 'starts',
          answer: 'fábula',
          aliases: ['fábulas'],
          clue: 'Relato breve en el que los animales hablan y actúan como personas para enseñar una moraleja al final.'
        },
        {
          matchType: 'starts',
          answer: 'fémur',
          aliases: ['fémures'],
          clue: 'Hueso más largo y fuerte del cuerpo humano, situado en la parte superior de la pierna entre la cadera y la rodilla.'
        },
        {
          matchType: 'starts',
          answer: 'feudalismo',
          aliases: [],
          clue: 'Sistema social y económico de la Edad Media basado en señores dueños de castillos y tierras y vasallos que las trabajaban.'
        },
        {
          matchType: 'starts',
          answer: 'fricción',
          aliases: ['rozamiento'],
          clue: 'Fuerza de resistencia que surge cuando dos superficies se deslizan o frotan una contra otra, frenando el movimiento.'
        },
        {
          matchType: 'starts',
          answer: 'fusión',
          aliases: [],
          clue: 'Cambio de estado por el cual un sólido, como el hielo o la cera, se derrite y pasa a estado líquido al calentarse.'
        },
        {
          matchType: 'starts',
          answer: 'fiordo',
          aliases: ['fiordos'],
          clue: 'Valle glaciar profundo y estrecho invadido por el mar, muy típico de la costa de Noruega.'
        },
        {
          matchType: 'starts',
          answer: 'filosofía',
          aliases: [],
          clue: 'Disciplina nacida en la antigua Grecia dedicada a reflexionar con la razón sobre el mundo, la verdad y cómo vivir bien.'
        },
        {
          matchType: 'starts',
          answer: 'frecuencia',
          aliases: ['frecuencias'],
          clue: 'En física y música, número de vibraciones u ondas completas que se repiten en un solo segundo.'
        },
        {
          matchType: 'starts',
          answer: 'fonógrafo',
          aliases: ['fonógrafos'],
          clue: 'Aparato inventado por Thomas Edison en el siglo diecinueve que logró grabar y reproducir sonidos por primera vez.'
        },
        {
          matchType: 'starts',
          answer: 'faringe',
          aliases: [],
          clue: 'Conducto muscular de la garganta que comparten el aparato digestivo y el respiratorio para el paso de comida y aire.'
        },
        {
          matchType: 'starts',
          answer: 'fenicios',
          aliases: ['fenicio'],
          clue: 'Antiguo pueblo marinero del Mediterráneo oriental que destacó por el comercio y por difundir uno de los primeros alfabetos.'
        },
        {
          matchType: 'starts',
          answer: 'flamenco',
          aliases: ['flamencos'],
          clue: 'Ave zancuda de cuello largo y plumaje rosado debido a los crustáceos y algas que come en las lagunas.'
        },
        {
          matchType: 'starts',
          answer: 'falange',
          aliases: ['falanges'],
          clue: 'Cada uno de los pequeños huesos articulados que forman los dedos de nuestras manos y pies.'
        },
        {
          matchType: 'starts',
          answer: 'física',
          aliases: [],
          clue: 'Ciencia natural que estudia la materia, el movimiento, las fuerzas, la luz y el calor.'
        },
        {
          matchType: 'starts',
          answer: 'fermentación',
          aliases: [],
          clue: 'Proceso biológico realizado por levaduras o bacterias que permite fabricar pan, queso o yogur.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'glaciar',
          aliases: ['glaciares'],
          clue: 'Gigantesca masa de hielo acumulado durante siglos que se desliza lentamente por altas montañas o zonas polares.'
        },
        {
          matchType: 'starts',
          answer: 'golfo',
          aliases: ['golfos'],
          clue: 'Gran porción de mar que se adentra profundamente en la costa entre dos cabos, como el de México o el de Vizcaya.'
        },
        {
          matchType: 'starts',
          answer: 'gramática',
          aliases: [],
          clue: 'Parte de la lengua que estudia las normas para combinar y usar correctamente las palabras y las oraciones.'
        },
        {
          matchType: 'starts',
          answer: 'geometría',
          aliases: [],
          clue: 'Rama de las matemáticas que estudia las figuras, los ángulos, los cuerpos y sus medidas en el plano y el espacio.'
        },
        {
          matchType: 'starts',
          answer: 'geología',
          aliases: [],
          clue: 'Ciencia que investiga el origen, las capas internas, las rocas y los cambios de la Tierra a lo largo de millones de años.'
        },
        {
          matchType: 'starts',
          answer: 'gótico',
          aliases: ['arte gótico'],
          clue: 'Estilo arquitectónico medieval reconocible por sus arcos apuntados, bóvedas altísimas y enormes vidrieras de colores.'
        },
        {
          matchType: 'starts',
          answer: 'gremio',
          aliases: ['gremios'],
          clue: 'Asociación de artesanos del mismo oficio, como herreros o zapateros, que regulaba su trabajo en la Edad Media.'
        },
        {
          matchType: 'starts',
          answer: 'glóbulo',
          aliases: ['glóbulos', 'glóbulo rojo', 'glóbulo blanco'],
          clue: 'Célula microscópica de la sangre; los rojos transportan oxígeno y los blancos defienden al cuerpo de infecciones.'
        },
        {
          matchType: 'starts',
          answer: 'germinación',
          aliases: ['germinar'],
          clue: 'Proceso mediante el cual una semilla despierta con agua y calor para brotar y convertirse en una nueva planta.'
        },
        {
          matchType: 'starts',
          answer: 'granizo',
          aliases: [],
          clue: 'Precipitación atmosférica formada por bolitas o piedras de hielo que caen desde las nubes de tormenta.'
        },
        {
          matchType: 'starts',
          answer: 'grecia',
          aliases: [],
          clue: 'País mediterráneo cuna de los Juegos Olímpicos, el teatro clásico y la filosofía antigua.'
        },
        {
          matchType: 'starts',
          answer: 'góndola',
          aliases: ['góndolas'],
          clue: 'Embarcación tradicional larga, estrecha y de color negro que recorre los canales de la ciudad de Venecia.'
        },
        {
          matchType: 'starts',
          answer: 'grafito',
          aliases: [],
          clue: 'Mineral gris oscuro muy blando formado por carbono con el que se fabrican las minas de los lápices.'
        },
        {
          matchType: 'starts',
          answer: 'gimnasia',
          aliases: ['gimnasia artística', 'gimnasia rítmica'],
          clue: 'Deporte que combina fuerza, agilidad, equilibrio y acrobacias en suelo o con aparatos como las barras y el potro.'
        },
        {
          matchType: 'starts',
          answer: 'gorila',
          aliases: ['gorilas'],
          clue: 'El primate más grande y fuerte del mundo, que vive en grupos familiares en las selvas de África central.'
        },
        {
          matchType: 'starts',
          answer: 'gaita',
          aliases: ['gaitas'],
          clue: 'Instrumento musical tradicional de viento formado por un saco de aire y varios tubos, muy típico de Galicia y Escocia.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hidrosfera',
          aliases: ['hidrósfera'],
          clue: 'Conjunto de toda el agua que existe en la Tierra, incluyendo océanos, ríos, lagos, glaciares y aguas subterráneas.'
        },
        {
          matchType: 'starts',
          answer: 'hongo',
          aliases: ['hongos'],
          clue: 'Ser vivo de un reino propio, distinto de animales y plantas, que incluye setas, mohos y levaduras.'
        },
        {
          matchType: 'starts',
          answer: 'hiato',
          aliases: ['hiatos'],
          clue: 'Encuentro de dos vocales seguidas en una palabra que se pronuncian en sílabas separadas, como en país o teatro.'
        },
        {
          matchType: 'starts',
          answer: 'huracán',
          aliases: ['huracanes'],
          clue: 'Fenómeno meteorológico tropical de vientos destructivos y lluvias torrenciales con un ojo calmado en su centro.'
        },
        {
          matchType: 'starts',
          answer: 'hígado',
          aliases: [],
          clue: 'Órgano interno grande situado en el abdomen que produce bilis y limpia sustancias tóxicas de la sangre.'
        },
        {
          matchType: 'starts',
          answer: 'helio',
          aliases: [],
          clue: 'Gas más ligero que el aire que hace flotar globos y que abunda en el Sol y en las estrellas.'
        },
        {
          matchType: 'starts',
          answer: 'hipótesis',
          aliases: [],
          clue: 'Idea o suposición razonada que plantea un científico antes de realizar un experimento para comprobar si es cierta.'
        },
        {
          matchType: 'starts',
          answer: 'hércules',
          aliases: ['heracles'],
          clue: 'Semidiós de la mitología clásica célebre por su fuerza sobrehumana y por completar doce trabajos imposibles.'
        },
        {
          matchType: 'starts',
          answer: 'húmero',
          aliases: ['húmeros'],
          clue: 'Hueso largo del brazo que une el hombro con el codo.'
        },
        {
          matchType: 'starts',
          answer: 'heptágono',
          aliases: ['heptágonos'],
          clue: 'Polígono geométrico plano que tiene exactamente siete lados y siete ángulos.'
        },
        {
          matchType: 'starts',
          answer: 'hipotenusa',
          aliases: [],
          clue: 'Lado más largo de un triángulo rectángulo, ubicado justo enfrente del ángulo de noventa grados.'
        },
        {
          matchType: 'starts',
          answer: 'hierro',
          aliases: [],
          clue: 'Metal magnético muy abundante que da color rojizo a nuestra sangre y sirve para fabricar acero.'
        },
        {
          matchType: 'starts',
          answer: 'homófono',
          aliases: ['homófonos', 'homófona', 'homófonas'],
          clue: 'Palabra que suena exactamente igual que otra al pronunciarla, aunque se escribe diferente y significa otra cosa, como hola y ola.'
        },
        {
          matchType: 'starts',
          answer: 'hockey',
          aliases: ['hockey sobre hielo', 'hockey sobre hierba'],
          clue: 'Deporte de equipo en el que se golpea un disco o una pelota pequeña con un palo curvado para marcar gol.'
        },
        {
          matchType: 'starts',
          answer: 'hélice',
          aliases: ['hélices'],
          clue: 'Conjunto de palas giratorias que impulsa por el aire a muchos aviones o mueve barcos bajo el agua.'
        },
        {
          matchType: 'starts',
          answer: 'historiador',
          aliases: ['historiadora', 'historiadores', 'historiadoras'],
          clue: 'Especialista que investiga documentos, restos y testimonios del pasado para explicar cómo vivieron otras épocas.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'isósceles',
          aliases: ['triángulo isósceles'],
          clue: 'Tipo de triángulo que tiene dos lados de igual longitud y un tercer lado diferente.'
        },
        {
          matchType: 'starts',
          answer: 'iceberg',
          aliases: ['icebergs'],
          clue: 'Gran bloque de hielo de agua dulce desprendido de un glaciar que flota a la deriva en los mares polares.'
        },
        {
          matchType: 'starts',
          answer: 'incas',
          aliases: ['inca'],
          clue: 'Antigua civilización sudamericana de la cordillera de los Andes que construyó la ciudad de Machu Picchu.'
        },
        {
          matchType: 'starts',
          answer: 'intestino',
          aliases: ['intestinos', 'intestino delgado', 'intestino grueso'],
          clue: 'Órgano tubular muy largo del aparato digestivo donde se absorben los nutrientes de los alimentos.'
        },
        {
          matchType: 'starts',
          answer: 'infinitivo',
          aliases: ['infinitivos'],
          clue: 'Forma básica y sin conjugar de un verbo que en español termina en ar, er o ir, como cantar o vivir.'
        },
        {
          matchType: 'starts',
          answer: 'inercia',
          aliases: [],
          clue: 'Propiedad física por la que un objeto tiende a seguir quieto o en movimiento si ninguna fuerza lo detiene o empuja.'
        },
        {
          matchType: 'starts',
          answer: 'istmo',
          aliases: ['istmos'],
          clue: 'Franja estrecha de tierra que une dos continentes o una península con tierra firme, como el de Panamá.'
        },
        {
          matchType: 'starts',
          answer: 'insecto',
          aliases: ['insectos'],
          clue: 'Animal artrópodo con el cuerpo dividido en cabeza, tórax y abdomen, seis patas y generalmente dos alas.'
        },
        {
          matchType: 'starts',
          answer: 'ícaro',
          aliases: [],
          clue: 'Personaje de la mitología griega que voló demasiado cerca del sol con alas de plumas pegadas con cera.'
        },
        {
          matchType: 'starts',
          answer: 'iris',
          aliases: [],
          clue: 'Parte circular y coloreada del ojo que rodea la pupila y regula cuánta luz entra en su interior.'
        },
        {
          matchType: 'starts',
          answer: 'internet',
          aliases: [],
          clue: 'Red mundial descentralizada que conecta millones de ordenadores y dispositivos para compartir información al instante.'
        },
        {
          matchType: 'starts',
          answer: 'inmigrante',
          aliases: ['inmigrantes'],
          clue: 'Persona que llega a un país extranjero diferente del suyo para establecerse y vivir en él.'
        },
        {
          matchType: 'starts',
          answer: 'ilíada',
          aliases: ['la ilíada'],
          clue: 'Famoso poema épico atribuido a Homero que narra episodios de la legendaria guerra de Troya.'
        },
        {
          matchType: 'starts',
          answer: 'impresionismo',
          aliases: [],
          clue: 'Movimiento pictórico del siglo diecinueve liderado por artistas como Monet que buscaba captar la luz al aire libre.'
        },
        {
          matchType: 'starts',
          answer: 'interjección',
          aliases: ['interjecciones'],
          clue: 'Palabra invariable que expresa emociones, sorpresa o saludos y suele escribirse entre signos de exclamación, como ay o bravo.'
        },
        {
          matchType: 'starts',
          answer: 'invernadero',
          aliases: ['invernaderos'],
          clue: 'Recinto cubierto de cristal o plástico que conserva el calor y protege las plantas del frío para cultivarlas todo el año.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jurásico',
          aliases: [],
          clue: 'Periodo prehistórico famoso por el esplendor de enormes dinosaurios como el diplodocus y el estegosaurio.'
        },
        {
          matchType: 'starts',
          answer: 'japón',
          aliases: [],
          clue: 'País insular del este de Asia conocido como la tierra del sol naciente y cuya capital es Tokio.'
        },
        {
          matchType: 'starts',
          answer: 'jabalina',
          aliases: ['jabalinas'],
          clue: 'Lanza larga y ligera que los atletas arrojan lo más lejos posible en una prueba olímpica de atletismo.'
        },
        {
          matchType: 'starts',
          answer: 'judo',
          aliases: ['yudo'],
          clue: 'Arte marcial y deporte olímpico de origen japonés basado en llaves, equilibrio y derribos sobre un tatami.'
        },
        {
          matchType: 'starts',
          answer: 'jerarquía',
          aliases: ['jerarquías'],
          clue: 'Organización por niveles de importancia o autoridad dentro de una sociedad, una institución o un grupo animal.'
        },
        {
          matchType: 'starts',
          answer: 'jinete',
          aliases: ['jinetes'],
          clue: 'Persona experta que monta y dirige un caballo en competiciones hípicas o desfiles.'
        },
        {
          matchType: 'starts',
          answer: 'jade',
          aliases: [],
          clue: 'Piedra ornamental muy apreciada de color verde que usaban antiguas culturas de China y Mesoamérica para tallar figuras.'
        },
        {
          matchType: 'starts',
          answer: 'junco',
          aliases: ['juncos'],
          clue: 'Planta de tallos largos, flexibles y cilíndricos que crece en las orillas de ríos y lagunas.'
        },
        {
          matchType: 'starts',
          answer: 'jabalí',
          aliases: ['jabalíes'],
          clue: 'Mamífero salvaje pariente del cerdo, cubierto de pelo áspero oscuro y con colmillos curvados que vive en los bosques.'
        },
        {
          matchType: 'starts',
          answer: 'juez',
          aliases: ['jueza', 'jueces'],
          clue: 'Persona con autoridad encargada de aplicar las leyes en un tribunal o de valorar puntuaciones en una competición.'
        },
        {
          matchType: 'starts',
          answer: 'jalea',
          aliases: ['jalea real'],
          clue: 'Sustancia nutritiva blanquecina que producen las abejas obreras para alimentar exclusivamente a la abeja reina.'
        },
        {
          matchType: 'starts',
          answer: 'joroba',
          aliases: ['jorobas'],
          clue: 'Abultamiento en el lomo de camellos y dromedarios donde acumulan reservas de grasa para sobrevivir en el desierto.'
        },
        {
          matchType: 'starts',
          answer: 'jeringa',
          aliases: ['jeringuilla', 'jeringas'],
          clue: 'Tubo graduado con un émbolo y una aguja fina que sirve para inyectar vacunas o medicamentos.'
        },
        {
          matchType: 'starts',
          answer: 'jazz',
          aliases: [],
          clue: 'Género musical nacido en Estados Unidos a principios del siglo veinte famoso por la improvisación y el saxofón.'
        },
        {
          matchType: 'starts',
          answer: 'jerusalén',
          aliases: [],
          clue: 'Ciudad histórica de Oriente Próximo considerada sagrada por las religiones judía, cristiana e islámica.'
        },
        {
          matchType: 'starts',
          answer: 'jaque',
          aliases: ['jaque mate'],
          clue: 'En el ajedrez, aviso que se pronuncia cuando una pieza amenaza directamente con capturar al rey rival.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'karate',
          aliases: ['kárate'],
          clue: 'Arte marcial japonés sin armas en el que se practican golpes precisos, defensas y katas con cinturones de colores.'
        },
        {
          matchType: 'starts',
          answer: 'kiwi',
          aliases: ['kiwis'],
          clue: 'Ave no voladora de pico largo típica de Nueva Zelanda que también da nombre a una fruta verde por dentro.'
        },
        {
          matchType: 'starts',
          answer: 'katana',
          aliases: ['katanas'],
          clue: 'Espada japonesa tradicional de hoja ligeramente curva y un solo filo que llevaban los samuráis.'
        },
        {
          matchType: 'starts',
          answer: 'kelvin',
          aliases: [],
          clue: 'Escala científica de temperatura utilizada en física cuyo cero representa el frío más extremo posible.'
        },
        {
          matchType: 'starts',
          answer: 'kenia',
          aliases: [],
          clue: 'País de África oriental célebre por sus sabanas, safaris y grandes corredores de fondo, cuya capital es Nairobi.'
        },
        {
          matchType: 'starts',
          answer: 'kilovatio',
          aliases: ['kilovatios'],
          clue: 'Unidad de potencia eléctrica equivalente a mil vatios que sirve para medir el consumo energético de una casa.'
        },
        {
          matchType: 'starts',
          answer: 'kilobyte',
          aliases: ['kilobytes'],
          clue: 'Unidad de almacenamiento informático utilizada para medir el tamaño de pequeños archivos digitales.'
        },
        {
          matchType: 'starts',
          answer: 'karaoke',
          aliases: [],
          clue: 'Entretenimiento originario de Japón en el que se canta una canción siguiendo la letra en una pantalla sobre música grabada.'
        },
        {
          matchType: 'starts',
          answer: 'komodo',
          aliases: ['dragón de komodo'],
          clue: 'Isla de Indonesia que da nombre al lagarto gigante más grande y pesado que vive actualmente en la Tierra.'
        },
        {
          matchType: 'starts',
          answer: 'kril',
          aliases: ['krill'],
          clue: 'Diminuto crustáceo parecido a una gamba que vive en bancos gigantescos en aguas polares y alimenta a las ballenas.'
        },
        {
          matchType: 'contains',
          answer: 'tokio',
          aliases: [],
          clue: 'Capital de Japón, una de las metrópolis más pobladas y tecnológicas del mundo.'
        },
        {
          matchType: 'contains',
          answer: 'alaska',
          aliases: [],
          clue: 'El estado más grande y frío de Estados Unidos, situado en el extremo noroeste de América del Norte.'
        },
        {
          matchType: 'contains',
          answer: 'eureka',
          aliases: [],
          clue: 'Famosa exclamación griega atribuida a Arquímedes que significa lo encontré y se dice al descubrir algo importante.'
        },
        {
          matchType: 'contains',
          answer: 'ukelele',
          aliases: ['ukeleles'],
          clue: 'Pequeño instrumento musical de cuatro cuerdas similar a una guitarra diminuta, muy popular en Hawái.'
        },
        {
          matchType: 'contains',
          answer: 'sudoku',
          aliases: ['sudokus'],
          clue: 'Pasatiempo matemático japonés en el que hay que rellenar una cuadrícula con números del uno al nueve sin repetirlos.'
        },
        {
          matchType: 'contains',
          answer: 'pakistán',
          aliases: [],
          clue: 'País del sur de Asia situado al oeste de la India que alberga grandes cumbres del Himalaya y del Karakórum.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'litosfera',
          aliases: ['litósfera'],
          clue: 'Capa sólida más externa de la Tierra formada por la corteza y la parte superior del manto.'
        },
        {
          matchType: 'starts',
          answer: 'laringe',
          aliases: [],
          clue: 'Órgano tubular de la garganta donde se encuentran las cuerdas vocales que nos permiten hablar y cantar.'
        },
        {
          matchType: 'starts',
          answer: 'levadura',
          aliases: ['levaduras'],
          clue: 'Hongo microscópico unicelular que hace crecer y esponjar la masa del pan y los bizcochos.'
        },
        {
          matchType: 'starts',
          answer: 'llanura',
          aliases: ['llanuras'],
          clue: 'Gran extensión de terreno plano o con ondulaciones muy suaves situada a poca altitud sobre el mar.'
        },
        {
          matchType: 'starts',
          answer: 'lente',
          aliases: ['lentes'],
          clue: 'Pieza transparente y curva de vidrio o plástico que desvía la luz en gafas, lupas y telescopios.'
        },
        {
          matchType: 'starts',
          answer: 'lombriz',
          aliases: ['lombrices'],
          clue: 'Gusano invertebrado de cuerpo anillado que excava galerías bajo tierra y mejora la fertilidad del suelo.'
        },
        {
          matchType: 'starts',
          answer: 'legión',
          aliases: ['legiones'],
          clue: 'Principal unidad militar del ejército de la antigua Roma compuesta por varios miles de soldados.'
        },
        {
          matchType: 'starts',
          answer: 'lírica',
          aliases: ['género lírico'],
          clue: 'Género literario escrito habitualmente en verso en el que el autor expresa sus sentimientos y emociones.'
        },
        {
          matchType: 'starts',
          answer: 'lince',
          aliases: ['linces', 'lince ibérico'],
          clue: 'Felino salvaje de orejas terminadas en pinceles de pelo negro, especie emblemática de la península ibérica.'
        },
        {
          matchType: 'starts',
          answer: 'litro',
          aliases: ['litros'],
          clue: 'Unidad básica de medida de capacidad utilizada para medir líquidos como el agua o la leche.'
        },
        {
          matchType: 'starts',
          answer: 'londres',
          aliases: [],
          clue: 'Capital del Reino Unido atravesada por el río Támesis y famosa por la torre del reloj conocida como Big Ben.'
        },
        {
          matchType: 'starts',
          answer: 'liquen',
          aliases: ['líquenes'],
          clue: 'Organismo formado por la unión inseparable de un hongo y un alga que suele crecer sobre rocas y cortezas de árboles.'
        },
        {
          matchType: 'starts',
          answer: 'locomotora',
          aliases: ['locomotoras'],
          clue: 'Máquina ferroviaria con motor que va a la cabeza de un tren y arrastra todos los vagones.'
        },
        {
          matchType: 'starts',
          answer: 'laguna',
          aliases: ['lagunas'],
          clue: 'Depósito natural de agua dulce o salada más pequeño y menos profundo que un lago.'
        },
        {
          matchType: 'starts',
          answer: 'latín',
          aliases: [],
          clue: 'Lengua antigua hablada en el Imperio romano de la que nacieron el español, el francés y el italiano.'
        },
        {
          matchType: 'starts',
          answer: 'láser',
          aliases: ['láseres'],
          clue: 'Dispositivo que emite un rayo de luz muy concentrado y preciso usado en medicina, industria y lectores ópticos.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'magma',
          aliases: [],
          clue: 'Roca fundida a altísima temperatura que se encuentra en el interior de la Tierra antes de salir por un volcán.'
        },
        {
          matchType: 'starts',
          answer: 'molusco',
          aliases: ['moluscos'],
          clue: 'Animal invertebrado de cuerpo blando que a menudo posee una concha protectora, como el caracol, el mejillón o el pulpo.'
        },
        {
          matchType: 'starts',
          answer: 'metáfora',
          aliases: ['metáforas'],
          clue: 'Figura literaria que identifica una realidad con otra por semejanza, como llamar perlas a los dientes.'
        },
        {
          matchType: 'starts',
          answer: 'múltiplo',
          aliases: ['múltiplos'],
          clue: 'Número que contiene a otro una cantidad exacta de veces sin dejar resto, como quince respecto a cinco.'
        },
        {
          matchType: 'starts',
          answer: 'meseta',
          aliases: ['mesetas'],
          clue: 'Llanura elevada situada a bastante altitud sobre el nivel del mar, como la que ocupa el centro de España.'
        },
        {
          matchType: 'starts',
          answer: 'marea',
          aliases: ['mareas'],
          clue: 'Subida y bajada periódica del nivel del mar provocada principalmente por la atracción gravitatoria de la Luna.'
        },
        {
          matchType: 'starts',
          answer: 'magnetismo',
          aliases: [],
          clue: 'Fenómeno físico por el cual ciertos materiales e imanes atraen o repelen metales como el hierro.'
        },
        {
          matchType: 'starts',
          answer: 'meteorito',
          aliases: ['meteoritos'],
          clue: 'Fragmento de roca o metal procedente del espacio que atraviesa la atmósfera y logra caer sobre la superficie terrestre.'
        },
        {
          matchType: 'starts',
          answer: 'monarquía',
          aliases: ['monarquías'],
          clue: 'Forma de gobierno en la que la jefatura del Estado corresponde a un rey o una reina.'
        },
        {
          matchType: 'starts',
          answer: 'músculo',
          aliases: ['músculos'],
          clue: 'Órgano elástico capaz de contraerse y relajarse que tira de los huesos para producir el movimiento del cuerpo.'
        },
        {
          matchType: 'starts',
          answer: 'migración',
          aliases: ['migraciones', 'migrar'],
          clue: 'Desplazamiento periódico de larga distancia que realizan aves, ballenas o mariposas buscando alimento o mejor clima.'
        },
        {
          matchType: 'starts',
          answer: 'mercurio',
          aliases: [],
          clue: 'El planeta más pequeño del sistema solar y el más cercano al Sol, y también un metal líquido a temperatura ambiente.'
        },
        {
          matchType: 'starts',
          answer: 'mezquita',
          aliases: ['mezquitas'],
          clue: 'Templo donde se reúnen los musulmanes para rezar, como la célebre de Córdoba con sus arcos bicolores.'
        },
        {
          matchType: 'starts',
          answer: 'mosaico',
          aliases: ['mosaicos'],
          clue: 'Obra artística decorativa formada al encajar multitud de pequeñas piezas de piedra, vidrio o cerámica de colores.'
        },
        {
          matchType: 'starts',
          answer: 'médula',
          aliases: ['médula espinal', 'médula ósea'],
          clue: 'Cordón nervioso protegido dentro de la columna vertebral que conecta el cerebro con el resto del organismo.'
        },
        {
          matchType: 'starts',
          answer: 'maratón',
          aliases: ['maratones'],
          clue: 'Carrera de atletismo de larga distancia que recorre cuarenta y dos kilómetros inspirada en una hazaña de la antigua Grecia.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nebulosa',
          aliases: ['nebulosas'],
          clue: 'Inmensa nube cósmica de gas y polvo en el espacio donde suelen formarse nuevas estrellas.'
        },
        {
          matchType: 'starts',
          answer: 'nitrógeno',
          aliases: [],
          clue: 'Elemento químico gaseoso que constituye casi cuatro quintas partes del aire que respiramos.'
        },
        {
          matchType: 'starts',
          answer: 'núcleo',
          aliases: ['núcleos'],
          clue: 'Parte central de la Tierra, de una célula o de un átomo donde se concentra un elemento esencial.'
        },
        {
          matchType: 'starts',
          answer: 'numerador',
          aliases: ['numeradores'],
          clue: 'En una fracción matemática, número escrito en la parte superior que indica cuántas partes tomamos.'
        },
        {
          matchType: 'starts',
          answer: 'novela',
          aliases: ['novelas'],
          clue: 'Obra literaria extensa escrita en prosa que narra una historia de ficción con personajes y capítulos.'
        },
        {
          matchType: 'starts',
          answer: 'nilo',
          aliases: ['río nilo'],
          clue: 'Gran río africano cuyas crecidas anuales hicieron posible el florecimiento de la civilización del antiguo Egipto.'
        },
        {
          matchType: 'starts',
          answer: 'neptuno',
          aliases: [],
          clue: 'Octavo y más lejano planeta del sistema solar, un gigante helado de color azul azotado por vientos fortísimos.'
        },
        {
          matchType: 'starts',
          answer: 'nervio',
          aliases: ['nervios'],
          clue: 'Cordón formado por fibras de neuronas que transmite señales entre el cerebro y todas las partes del organismo.'
        },
        {
          matchType: 'starts',
          answer: 'náufrago',
          aliases: ['náufraga', 'náufragos', 'náufragas'],
          clue: 'Persona que sobrevive al hundimiento de un barco y queda a la deriva o atrapada en una isla solitaria.'
        },
        {
          matchType: 'starts',
          answer: 'néctar',
          aliases: [],
          clue: 'Líquido azucarado que producen las flores en su interior para atraer a abejas, mariposas y colibríes.'
        },
        {
          matchType: 'starts',
          answer: 'natación',
          aliases: [],
          clue: 'Deporte olímpico acuático en el que se compite recorriendo distancias en estilos como crol, braza, espalda o mariposa.'
        },
        {
          matchType: 'starts',
          answer: 'noruega',
          aliases: [],
          clue: 'País escandinavo del norte de Europa famoso por sus fiordos y los vikingos, cuya capital es Oslo.'
        },
        {
          matchType: 'starts',
          answer: 'neandertal',
          aliases: ['neandertales'],
          clue: 'Especie humana prehistórica extinguida hace unos cuarenta mil años que convivió con los primeros humanos modernos en Europa.'
        },
        {
          matchType: 'starts',
          answer: 'nudo',
          aliases: ['nudos'],
          clue: 'Unidad de velocidad utilizada en navegación marítima y aérea equivalente a una milla marina por hora.'
        },
        {
          matchType: 'starts',
          answer: 'neutrón',
          aliases: ['neutrones'],
          clue: 'Partícula subatómica sin carga eléctrica que se encuentra en el centro del átomo junto a los protones.'
        },
        {
          matchType: 'starts',
          answer: 'narval',
          aliases: ['narvales'],
          clue: 'Cetáceo del océano Ártico célebre porque los machos poseen un larguísimo colmillo en espiral parecido a un cuerno.'
        }
      ],
      'Ñ': [
        {
          matchType: 'starts',
          answer: 'ñandú',
          aliases: ['ñandúes', 'ñandús'],
          clue: 'Ave corredora sudamericana de gran tamaño que no puede volar y se parece mucho al avestruz africano.'
        },
        {
          matchType: 'starts',
          answer: 'ñu',
          aliases: ['ñus', 'ñúes'],
          clue: 'Antílope africano con barbas y cuernos curvados célebre por sus gigantescas migraciones por la sabana junto a las cebras.'
        },
        {
          matchType: 'contains',
          answer: 'montaña',
          aliases: ['montañas'],
          clue: 'Gran elevación natural del terreno de mucha altura cuya cumbre suele superar los setecientos metros.'
        },
        {
          matchType: 'contains',
          answer: 'telaraña',
          aliases: ['telarañas'],
          clue: 'Red geométrica de hilos finísimos y pegajosos que fabrican ciertos artrópodos para cazar presas.'
        },
        {
          matchType: 'contains',
          answer: 'piraña',
          aliases: ['pirañas'],
          clue: 'Pez carnívoro de agua dulce de los ríos de Sudamérica famoso por sus dientes triangulares muy afilados.'
        },
        {
          matchType: 'contains',
          answer: 'enseñanza',
          aliases: [],
          clue: 'Actividad dedicada a transmitir conocimientos, habilidades y valores a los alumnos en escuelas y universidades.'
        },
        {
          matchType: 'contains',
          answer: 'español',
          aliases: ['idioma español', 'lengua española'],
          clue: 'Lengua romance hablada por cientos de millones de personas en América, Europa y Guinea Ecuatorial.'
        },
        {
          matchType: 'contains',
          answer: 'año luz',
          aliases: ['años luz'],
          clue: 'Medida astronómica equivalente a la enorme distancia que recorre la luz en el espacio durante doce meses.'
        },
        {
          matchType: 'contains',
          answer: 'peñasco',
          aliases: ['peñascos'],
          clue: 'Roca grande y escarpada que sobresale en una ladera montañosa o junto al mar.'
        },
        {
          matchType: 'contains',
          answer: 'riñón',
          aliases: ['riñones'],
          clue: 'Cada uno de los dos órganos con forma de alubia encargados de filtrar la sangre y producir la orina.'
        },
        {
          matchType: 'contains',
          answer: 'albañil',
          aliases: ['albañiles'],
          clue: 'Profesional de la construcción que levanta muros, coloca ladrillos y realiza reformas en edificios.'
        },
        {
          matchType: 'contains',
          answer: 'cabaña',
          aliases: ['cabañas'],
          clue: 'Vivienda pequeña y sencilla construida tradicionalmente con madera, troncos o ramas en el campo o en la sierra.'
        },
        {
          matchType: 'contains',
          answer: 'señal',
          aliases: ['señales'],
          clue: 'Símbolo, gesto, luz o placa de tráfico que sirve para avisar, orientar o transmitir una información.'
        },
        {
          matchType: 'contains',
          answer: 'hazaña',
          aliases: ['hazañas'],
          clue: 'Acción extraordinaria, valiente y difícil digna de ser recordada en la historia o en los relatos épicos.'
        },
        {
          matchType: 'contains',
          answer: 'pestaña',
          aliases: ['pestañas'],
          clue: 'Cada uno de los pelitos que crecen en el borde de los párpados para proteger los ojos del polvo.'
        },
        {
          matchType: 'contains',
          answer: 'viñeta',
          aliases: ['viñetas'],
          clue: 'Cada uno de los recuadros ilustrados que forman la secuencia de una historia en un cómic o tebeo.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'océano',
          aliases: ['océanos'],
          clue: 'Inmensa masa de agua salada que cubre la mayor parte de la superficie terrestre y separa continentes.'
        },
        {
          matchType: 'starts',
          answer: 'ovíparo',
          aliases: ['ovíparos'],
          clue: 'Animal que se reproduce poniendo huevos fuera del cuerpo de la madre, como las aves, los reptiles y casi todos los peces.'
        },
        {
          matchType: 'starts',
          answer: 'octógono',
          aliases: ['octágono', 'octógonos', 'octágonos'],
          clue: 'Polígono geométrico que tiene exactamente ocho lados y ocho vértices, como la señal de stop.'
        },
        {
          matchType: 'starts',
          answer: 'onomatopeya',
          aliases: ['onomatopeyas'],
          clue: 'Palabra que imita o reproduce un sonido real de la naturaleza o de un objeto, como guau, tictac o plum.'
        },
        {
          matchType: 'starts',
          answer: 'obtuso',
          aliases: ['ángulo obtuso'],
          clue: 'Tipo de ángulo que mide más de noventa grados y menos de ciento ochenta grados.'
        },
        {
          matchType: 'starts',
          answer: 'olimpo',
          aliases: ['monte olimpo'],
          clue: 'La montaña más alta de Grecia, considerada en la mitología antigua el hogar de los doce grandes dioses.'
        },
        {
          matchType: 'starts',
          answer: 'oasis',
          aliases: [],
          clue: 'Paraje aislado en medio de un desierto donde brota agua y crecen palmeras y vegetación.'
        },
        {
          matchType: 'starts',
          answer: 'oración',
          aliases: ['oraciones'],
          clue: 'Conjunto ordenado de palabras con sentido completo que normalmente contiene al menos un verbo conjugado.'
        },
        {
          matchType: 'starts',
          answer: 'ópera',
          aliases: ['óperas'],
          clue: 'Obra teatral de música clásica en la que todos los diálogos se interpretan cantando con acompañamiento de orquesta.'
        },
        {
          matchType: 'starts',
          answer: 'origami',
          aliases: [],
          clue: 'Arte tradicional japonés que consiste en doblar papel sin cortarlo ni pegarlo para crear figuras como grullas.'
        },
        {
          matchType: 'starts',
          answer: 'ornitorrinco',
          aliases: ['ornitorrincos'],
          clue: 'Curioso mamífero australiano semiacuático que tiene pico de pato, cola de castor y pone huevos.'
        },
        {
          matchType: 'starts',
          answer: 'odisea',
          aliases: ['la odisea'],
          clue: 'Famoso poema épico griego que relata el largo y peligroso viaje de regreso a casa del héroe Ulises.'
        },
        {
          matchType: 'starts',
          answer: 'orca',
          aliases: ['orcas'],
          clue: 'Gran mamífero marino blanco y negro perteneciente a la familia de los delfines que caza en grupo en todos los océanos.'
        },
        {
          matchType: 'starts',
          answer: 'óptica',
          aliases: [],
          clue: 'Rama de la física que estudia el comportamiento de la luz, los espejos, las lentes y los colores.'
        },
        {
          matchType: 'starts',
          answer: 'oro',
          aliases: [],
          clue: 'Metal precioso de color amarillo brillante muy maleable que no se oxida y se usa en joyería y electrónica.'
        },
        {
          matchType: 'starts',
          answer: 'observatorio',
          aliases: ['observatorios'],
          clue: 'Edificio coronado normalmente por una cúpula que alberga grandes telescopios para estudiar el cielo y el universo.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'perímetro',
          aliases: ['perímetros'],
          clue: 'Medida total del contorno de una figura geométrica plana que se calcula sumando la longitud de todos sus lados.'
        },
        {
          matchType: 'starts',
          answer: 'paleolítico',
          aliases: [],
          clue: 'Primera y más larga etapa de la prehistoria en la que los seres humanos eran nómadas y tallaban piedra.'
        },
        {
          matchType: 'starts',
          answer: 'planeta',
          aliases: ['planetas'],
          clue: 'Cuerpo celeste esférico que gira alrededor de una estrella y no emite luz propia, como Marte o Saturno.'
        },
        {
          matchType: 'starts',
          answer: 'papiro',
          aliases: ['papiros'],
          clue: 'Lámina fabricada con el tallo de una planta acuática del río Nilo sobre la que escribían los antiguos egipcios.'
        },
        {
          matchType: 'starts',
          answer: 'pentágono',
          aliases: ['pentágonos'],
          clue: 'Polígono geométrico plano formado exactamente por cinco lados y cinco ángulos.'
        },
        {
          matchType: 'starts',
          answer: 'predicado',
          aliases: ['predicados'],
          clue: 'Parte de una oración que contiene el verbo y expresa lo que hace o lo que se dice del sujeto.'
        },
        {
          matchType: 'starts',
          answer: 'pulmón',
          aliases: ['pulmones'],
          clue: 'Cada uno de los dos órganos esponjosos situados en el pecho encargados de intercambiar oxígeno y dióxido de carbono al respirar.'
        },
        {
          matchType: 'starts',
          answer: 'pirámide',
          aliases: ['pirámides'],
          clue: 'Cuerpo geométrico con base poligonal y caras triangulares unidas en un vértice, y famoso monumento funerario egipcio.'
        },
        {
          matchType: 'starts',
          answer: 'palanca',
          aliases: ['palancas'],
          clue: 'Máquina simple formada por una barra rígida que gira sobre un punto de apoyo para levantar grandes pesos con menos esfuerzo.'
        },
        {
          matchType: 'starts',
          answer: 'partenón',
          aliases: [],
          clue: 'Famoso templo griego dedicado a la diosa Atenea construido con columnas de mármol en la Acrópolis de Atenas.'
        },
        {
          matchType: 'starts',
          answer: 'pradera',
          aliases: ['praderas'],
          clue: 'Ecosistema llano y templado cubierto principalmente de hierbas altas y pastos con muy pocos árboles.'
        },
        {
          matchType: 'starts',
          answer: 'pronombre',
          aliases: ['pronombres'],
          clue: 'Palabra que sustituye al sustantivo en una oración para evitar repetirlo, como él, nosotros o aquello.'
        },
        {
          matchType: 'starts',
          answer: 'prefijo',
          aliases: ['prefijos'],
          clue: 'Partícula que se añade al principio de una palabra para formar otra nueva, como sub en submarino o re en releer.'
        },
        {
          matchType: 'starts',
          answer: 'polea',
          aliases: ['poleas'],
          clue: 'Máquina simple formada por una rueda acanalada por la que pasa una cuerda para elevar objetos pesados.'
        },
        {
          matchType: 'starts',
          answer: 'plutón',
          aliases: [],
          clue: 'Famoso planeta enano helado situado en el cinturón de Kuiper que hasta dos mil seis se contaba como el noveno planeta.'
        },
        {
          matchType: 'starts',
          answer: 'pólvora',
          aliases: [],
          clue: 'Mezcla explosiva inventada en la antigua China que se utilizó primero en fuegos artificiales y luego en cañones.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quilate',
          aliases: ['quilates'],
          clue: 'Unidad de medida utilizada para expresar la pureza del oro o el peso de diamantes y piedras preciosas.'
        },
        {
          matchType: 'starts',
          answer: 'quetzal',
          aliases: ['quetzales'],
          clue: 'Ave tropical de plumaje verde esmeralda brillante y cola larguísima venerada por los antiguos mayas y símbolo de Guatemala.'
        },
        {
          matchType: 'starts',
          answer: 'quirófano',
          aliases: ['quirófanos'],
          clue: 'Sala especial de un hospital equipada con material estéril donde los cirujanos realizan operaciones médicas.'
        },
        {
          matchType: 'starts',
          answer: 'quechua',
          aliases: [],
          clue: 'Antigua lengua originaria de los Andes que hablaban los incas y que aún usan millones de personas en Sudamérica.'
        },
        {
          matchType: 'starts',
          answer: 'queratina',
          aliases: [],
          clue: 'Proteína resistente que forma nuestro pelo, nuestras uñas y los cuernos o plumas de muchos animales.'
        },
        {
          matchType: 'starts',
          answer: 'quito',
          aliases: [],
          clue: 'Capital de Ecuador, una de las ciudades capitales situadas a mayor altitud del mundo en plena cordillera de los Andes.'
        },
        {
          matchType: 'starts',
          answer: 'quásar',
          aliases: ['cuásar', 'quásares'],
          clue: 'Objeto astronómico lejanísimo y extraordinariamente brillante situado en el centro de algunas galaxias activas.'
        },
        {
          matchType: 'starts',
          answer: 'quinoa',
          aliases: ['quinua'],
          clue: 'Semilla andina muy nutritiva rica en proteínas que se cocina como un cereal y fue cultivada por los incas.'
        },
        {
          matchType: 'contains',
          answer: 'arqueología',
          aliases: [],
          clue: 'Ciencia que estudia las civilizaciones del pasado excavando y analizando sus ruinas, herramientas y objetos antiguos.'
        },
        {
          matchType: 'contains',
          answer: 'esqueleto',
          aliases: ['esqueletos'],
          clue: 'Armazón interno formado por todos los huesos que sostiene el cuerpo de los vertebrados y protege sus órganos.'
        },
        {
          matchType: 'contains',
          answer: 'equilibrio',
          aliases: [],
          clue: 'Estado físico en el que las fuerzas sobre un cuerpo se compensan y este se mantiene estable sin caerse.'
        },
        {
          matchType: 'contains',
          answer: 'líquido',
          aliases: ['líquidos'],
          clue: 'Estado de la materia con volumen constante pero sin forma fija, que se adapta al recipiente que lo contiene.'
        },
        {
          matchType: 'contains',
          answer: 'máquina',
          aliases: ['máquinas'],
          clue: 'Conjunto de piezas y mecanismos ideado para transformar energía o facilitar un trabajo humano.'
        },
        {
          matchType: 'contains',
          answer: 'tráquea',
          aliases: [],
          clue: 'Tubo reforzado con anillos de cartílago que lleva el aire desde la laringe hasta los bronquios y pulmones.'
        },
        {
          matchType: 'contains',
          answer: 'alquimia',
          aliases: [],
          clue: 'Antigua práctica medieval precursora de la química moderna que buscaba transformar metales comunes en oro.'
        },
        {
          matchType: 'contains',
          answer: 'esquí',
          aliases: ['esquiar'],
          clue: 'Deporte de invierno en el que los atletas se deslizan por laderas nevadas sobre dos tablas largas sujetas a las botas.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'renacimiento',
          aliases: [],
          clue: 'Gran movimiento cultural, artístico y científico nacido en Italia en el siglo quince que redescubrió la antigüedad clásica.'
        },
        {
          matchType: 'starts',
          answer: 'rotación',
          aliases: [],
          clue: 'Movimiento que realiza un planeta al girar sobre su propio eje, provocando la sucesión del día y la noche.'
        },
        {
          matchType: 'starts',
          answer: 'radio',
          aliases: ['radios'],
          clue: 'Segmento geométrico que une el centro de una circunferencia con cualquier punto de su borde.'
        },
        {
          matchType: 'starts',
          answer: 'refracción',
          aliases: [],
          clue: 'Cambio de dirección que experimenta un rayo de luz al pasar del aire al agua o a través de una lente.'
        },
        {
          matchType: 'starts',
          answer: 'rombo',
          aliases: ['rombos'],
          clue: 'Cuadrilátero que tiene sus cuatro lados de igual longitud y dos ángulos agudos y dos obtusos.'
        },
        {
          matchType: 'starts',
          answer: 'raíz',
          aliases: ['raíces'],
          clue: 'Parte subterránea de una planta que la sujeta al suelo y absorbe agua y sales minerales.'
        },
        {
          matchType: 'starts',
          answer: 'retina',
          aliases: [],
          clue: 'Membrana situada en el fondo del ojo que capta las imágenes de luz y las envía al cerebro por el nervio óptico.'
        },
        {
          matchType: 'starts',
          answer: 'roma',
          aliases: [],
          clue: 'Capital de Italia fundada según la leyenda por Rómulo y Remo y centro de uno de los mayores imperios de la historia.'
        },
        {
          matchType: 'starts',
          answer: 'robótica',
          aliases: [],
          clue: 'Rama de la tecnología e ingeniería dedicada a diseñar, construir y programar máquinas automáticas inteligentes.'
        },
        {
          matchType: 'starts',
          answer: 'románico',
          aliases: ['arte románico'],
          clue: 'Estilo arquitectónico medieval europeo anterior al gótico, reconocible por sus muros gruesos y arcos de medio punto.'
        },
        {
          matchType: 'starts',
          answer: 'rumiante',
          aliases: ['rumiantes'],
          clue: 'Mamífero herbívoro con el estómago dividido en varias cavidades que remastica su alimento, como la vaca o la jirafa.'
        },
        {
          matchType: 'starts',
          answer: 'radar',
          aliases: ['radares'],
          clue: 'Sistema electrónico que utiliza ondas para detectar la posición y velocidad de aviones, barcos o tormentas.'
        },
        {
          matchType: 'starts',
          answer: 'relámpago',
          aliases: ['relámpagos'],
          clue: 'Resplandor luminoso instantáneo que cruza el cielo durante una tormenta antes de que se oiga el trueno.'
        },
        {
          matchType: 'starts',
          answer: 'rectángulo',
          aliases: ['rectángulos'],
          clue: 'Paralelogramo de cuatro ángulos rectos cuyos lados opuestos son iguales dos a dos.'
        },
        {
          matchType: 'starts',
          answer: 'reino',
          aliases: ['reinos'],
          clue: 'En biología, cada uno de los grandes grupos en que se clasifican los seres vivos, como el animal, el vegetal o el de los hongos.'
        },
        {
          matchType: 'starts',
          answer: 'rugby',
          aliases: [],
          clue: 'Deporte de equipo jugado con un balón ovalado que se avanza corriendo con él en las manos o pasándolo hacia atrás.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'solsticio',
          aliases: ['solsticios'],
          clue: 'Momento astronómico que marca el inicio del verano o del invierno, con el día más largo o la noche más larga del año.'
        },
        {
          matchType: 'starts',
          answer: 'sustantivo',
          aliases: ['sustantivos'],
          clue: 'Clase de palabra que sirve para nombrar personas, animales, cosas, lugares o sentimientos.'
        },
        {
          matchType: 'starts',
          answer: 'sujeto',
          aliases: ['sujetos'],
          clue: 'Parte de la oración que indica la persona, animal o cosa que realiza la acción del verbo o de quien se habla.'
        },
        {
          matchType: 'starts',
          answer: 'simetría',
          aliases: [],
          clue: 'Correspondencia exacta en forma y tamaño de dos mitades de una figura respecto a un eje central, como las alas de una mariposa.'
        },
        {
          matchType: 'starts',
          answer: 'sabana',
          aliases: ['sabanas'],
          clue: 'Gran llanura tropical africana de clima cálido con hierbas altas y árboles dispersos donde viven leones y jirafas.'
        },
        {
          matchType: 'starts',
          answer: 'selva',
          aliases: ['selvas'],
          clue: 'Bosque tropical muy denso, cálido y lluvioso que concentra la mayor diversidad de especies del planeta.'
        },
        {
          matchType: 'starts',
          answer: 'simbiosis',
          aliases: [],
          clue: 'Relación estrecha entre dos seres vivos de especies diferentes en la que ambos colaboran y salen beneficiados.'
        },
        {
          matchType: 'starts',
          answer: 'saturno',
          aliases: [],
          clue: 'Sexto planeta del sistema solar, un gigante gaseoso mundialmente famoso por su espectacular sistema de anillos.'
        },
        {
          matchType: 'starts',
          answer: 'sufijo',
          aliases: ['sufijos'],
          clue: 'Partícula que se añade al final de una palabra para formar otra derivada, como ero en panadero o ito en arbolito.'
        },
        {
          matchType: 'starts',
          answer: 'sismógrafo',
          aliases: ['sismógrafos'],
          clue: 'Instrumento científico muy sensible que registra las vibraciones de la corteza terrestre durante un terremoto.'
        },
        {
          matchType: 'starts',
          answer: 'sáhara',
          aliases: ['sahara', 'desierto del sáhara'],
          clue: 'El mayor desierto cálido del mundo, que se extiende por todo el norte del continente africano.'
        },
        {
          matchType: 'starts',
          answer: 'samurái',
          aliases: ['samuráis'],
          clue: 'Guerrero noble del Japón feudal célebre por su código de honor, su armadura y su dominio de la espada.'
        },
        {
          matchType: 'starts',
          answer: 'sinfonía',
          aliases: ['sinfonías'],
          clue: 'Composición musical extensa dividida en varios movimientos pensada para ser interpretada por una gran orquesta.'
        },
        {
          matchType: 'starts',
          answer: 'sólido',
          aliases: ['sólidos'],
          clue: 'Estado de la materia en el que las partículas están muy unidas, por lo que el cuerpo mantiene forma y volumen propios.'
        },
        {
          matchType: 'starts',
          answer: 'sequía',
          aliases: ['sequías'],
          clue: 'Periodo prolongado de tiempo en el que apenas llueve, provocando escasez de agua en ríos, embalses y cultivos.'
        },
        {
          matchType: 'starts',
          answer: 'savia',
          aliases: [],
          clue: 'Líquido nutritivo que circula por los vasos del interior de las plantas transportando agua, minerales y alimento.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'traslación',
          aliases: [],
          clue: 'Movimiento que realiza la Tierra al girar alrededor del Sol durante un año, dando origen a las estaciones.'
        },
        {
          matchType: 'starts',
          answer: 'telescopio',
          aliases: ['telescopios'],
          clue: 'Instrumento óptico con lentes o espejos que permite observar planetas, galaxias y estrellas muy lejanas.'
        },
        {
          matchType: 'starts',
          answer: 'terremoto',
          aliases: ['terremotos', 'sismo', 'seísmo'],
          clue: 'Sacudida brusca de la corteza terrestre provocada por el choque o deslizamiento de placas subterráneas.'
        },
        {
          matchType: 'starts',
          answer: 'troposfera',
          aliases: ['tropósfera'],
          clue: 'Capa más baja de la atmósfera, pegada a la superficie de la Tierra, donde se forman las nubes y ocurren las lluvias.'
        },
        {
          matchType: 'starts',
          answer: 'trapecio',
          aliases: ['trapecios'],
          clue: 'Cuadrilátero geométrico que tiene solo dos lados paralelos entre sí y los otros dos no paralelos.'
        },
        {
          matchType: 'starts',
          answer: 'teatro',
          aliases: [],
          clue: 'Género literario escrito con diálogos y acotaciones para ser representado por actores sobre un escenario.'
        },
        {
          matchType: 'starts',
          answer: 'taiga',
          aliases: [],
          clue: 'Extenso bosque frío de coníferas como pinos y abetos que cubre amplias zonas de Canadá, Rusia y Escandinavia.'
        },
        {
          matchType: 'starts',
          answer: 'tímpano',
          aliases: ['tímpanos'],
          clue: 'Membrana fina y tensa situada en el interior del oído que vibra cuando llegan las ondas sonoras.'
        },
        {
          matchType: 'starts',
          answer: 'tilde',
          aliases: ['tildes', 'acento gráfico'],
          clue: 'Signo ortográfico oblicuo que se coloca sobre ciertas vocales para indicar la sílaba tónica de una palabra.'
        },
        {
          matchType: 'starts',
          answer: 'telégrafo',
          aliases: ['telégrafos'],
          clue: 'Invento del siglo diecinueve que permitió enviar mensajes a larga distancia mediante señales eléctricas en código morse.'
        },
        {
          matchType: 'starts',
          answer: 'tornado',
          aliases: ['tornados'],
          clue: 'Columna giratoria de viento violentísimo con forma de embudo que desciende desde una nube de tormenta hasta el suelo.'
        },
        {
          matchType: 'starts',
          answer: 'tendón',
          aliases: ['tendones'],
          clue: 'Tejido fibroso y muy resistente que une los músculos con los huesos para transmitir la fuerza del movimiento.'
        },
        {
          matchType: 'starts',
          answer: 'troya',
          aliases: [],
          clue: 'Legendaria ciudad antigua de Asia Menor conquistada por los griegos gracias a la astuta trampa de un gigantesco caballo de madera.'
        },
        {
          matchType: 'starts',
          answer: 'temperatura',
          aliases: [],
          clue: 'Magnitud física que indica el grado de calor o frío de un cuerpo o del ambiente y suele medirse en grados Celsius.'
        },
        {
          matchType: 'starts',
          answer: 'tragedia',
          aliases: ['tragedias'],
          clue: 'Obra teatral de origen griego que trata conflictos serios y suele tener un desenlace triste o dramático.'
        },
        {
          matchType: 'starts',
          answer: 'tibia',
          aliases: [],
          clue: 'Hueso largo y resistente de la parte delantera de la pierna, situado entre la rodilla y el tobillo.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'universo',
          aliases: [],
          clue: 'Conjunto inmenso de toda la materia, la energía, el espacio, las galaxias y el tiempo que existen.'
        },
        {
          matchType: 'starts',
          answer: 'uranio',
          aliases: [],
          clue: 'Elemento químico metálico y radiactivo utilizado como combustible en las centrales nucleares para generar energía.'
        },
        {
          matchType: 'starts',
          answer: 'utopía',
          aliases: ['utopías'],
          clue: 'Plan o sociedad imaginaria ideal y perfecta donde todo funciona en armonía, muy difícil de hacer realidad.'
        },
        {
          matchType: 'starts',
          answer: 'ulises',
          aliases: ['odiseo'],
          clue: 'Astuto rey de Ítaca en la mitología griega que ideó el caballo de Troya y tardó diez años en volver a su isla.'
        },
        {
          matchType: 'starts',
          answer: 'ultrasonido',
          aliases: ['ultrasonidos'],
          clue: 'Onda sonora de frecuencia tan alta que el oído humano no la escucha, usada por murciélagos y en ecografías médicas.'
        },
        {
          matchType: 'starts',
          answer: 'ucrania',
          aliases: [],
          clue: 'Gran país de Europa del Este con extensas llanuras de cultivo cuya capital es Kiev.'
        },
        {
          matchType: 'starts',
          answer: 'uruguay',
          aliases: [],
          clue: 'País de América del Sur situado entre Brasil y Argentina cuya capital es Montevideo.'
        },
        {
          matchType: 'starts',
          answer: 'unidad',
          aliases: ['unidades'],
          clue: 'Cantidad básica que se toma como referencia para contar o medir cualquier magnitud, como el metro o el segundo.'
        },
        {
          matchType: 'starts',
          answer: 'universidad',
          aliases: ['universidades'],
          clue: 'Institución de educación superior donde se cursan carreras profesionales y se realiza investigación científica.'
        },
        {
          matchType: 'starts',
          answer: 'urbe',
          aliases: ['urbes'],
          clue: 'Ciudad de gran tamaño, muy poblada y con numerosos edificios, transportes y servicios.'
        },
        {
          matchType: 'starts',
          answer: 'utensilio',
          aliases: ['utensilios'],
          clue: 'Herramienta u objeto manejable que se utiliza en la cocina, en un taller o en un laboratorio para realizar una tarea.'
        },
        {
          matchType: 'contains',
          answer: 'acústica',
          aliases: [],
          clue: 'Rama de la física que estudia la producción, propagación y cualidades del sonido en los distintos espacios.'
        },
        {
          matchType: 'contains',
          answer: 'cúspide',
          aliases: ['cúspides'],
          clue: 'Punto más alto de una montaña, de una pirámide o de una figura geométrica terminada en punta.'
        },
        {
          matchType: 'contains',
          answer: 'estuario',
          aliases: ['estuarios'],
          clue: 'Desembocadura ancha y profunda de un río en el mar donde se mezclan el agua dulce y el agua salada.'
        },
        {
          matchType: 'contains',
          answer: 'penumbra',
          aliases: [],
          clue: 'Zona de sombra suave y parcial que rodea la oscuridad total durante un eclipse o al atardecer.'
        },
        {
          matchType: 'contains',
          answer: 'erupción',
          aliases: ['erupciones'],
          clue: 'Expulsión violenta de lava, cenizas y gases desde el interior de la Tierra a través de un volcán.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'velocidad',
          aliases: ['velocidades'],
          clue: 'Magnitud física que mide la distancia que recorre un móvil dividida entre el tiempo que tarda en hacerlo.'
        },
        {
          matchType: 'starts',
          answer: 'volumen',
          aliases: ['volúmenes'],
          clue: 'Espacio tridimensional que ocupa un cuerpo, medido en unidades como los litros o los metros cúbicos.'
        },
        {
          matchType: 'starts',
          answer: 'vértice',
          aliases: ['vértices'],
          clue: 'Punto geométrico donde se unen dos lados de un ángulo o dos aristas de un polígono o poliedro.'
        },
        {
          matchType: 'starts',
          answer: 'vena',
          aliases: ['venas'],
          clue: 'Vaso sanguíneo que recoge la sangre del cuerpo y la conduce de regreso hacia el corazón.'
        },
        {
          matchType: 'starts',
          answer: 'venus',
          aliases: [],
          clue: 'Segundo planeta desde el Sol, el más caluroso del sistema solar por su densa atmósfera y muy brillante al atardecer.'
        },
        {
          matchType: 'starts',
          answer: 'vivíparo',
          aliases: ['vivíparos'],
          clue: 'Animal cuyo embrión se desarrolla dentro del vientre de la madre hasta el momento de nacer, como casi todos los mamíferos.'
        },
        {
          matchType: 'starts',
          answer: 'verso',
          aliases: ['versos'],
          clue: 'Cada una de las líneas escritas que componen una estrofa dentro de un poema.'
        },
        {
          matchType: 'starts',
          answer: 'volcán',
          aliases: ['volcanes'],
          clue: 'Abertura en la corteza terrestre, a menudo en forma de montaña, por la que ascienden magma, gases y cenizas.'
        },
        {
          matchType: 'starts',
          answer: 'virus',
          aliases: [],
          clue: 'Agente infeccioso microscópico más pequeño que una bacteria que necesita invadir células vivas para multiplicarse.'
        },
        {
          matchType: 'starts',
          answer: 'vitamina',
          aliases: ['vitaminas'],
          clue: 'Sustancia esencial presente en frutas y alimentos que nuestro cuerpo necesita en pequeñas dosis para mantenerse sano.'
        },
        {
          matchType: 'starts',
          answer: 'vatio',
          aliases: ['vatios'],
          clue: 'Unidad de potencia eléctrica del Sistema Internacional nombrada en honor al ingeniero James Watt.'
        },
        {
          matchType: 'starts',
          answer: 'vasallo',
          aliases: ['vasallos'],
          clue: 'En la Edad Media, persona que juraba fidelidad y servicio a un señor feudal a cambio de protección y tierras.'
        },
        {
          matchType: 'starts',
          answer: 'veleta',
          aliases: ['veletas'],
          clue: 'Dispositivo giratorio instalado en tejados o estaciones meteorológicas que señala la dirección desde donde sopla el viento.'
        },
        {
          matchType: 'starts',
          answer: 'voleibol',
          aliases: ['vóley', 'voleybol'],
          clue: 'Deporte de equipo en el que dos conjuntos separados por una red alta pasan el balón con las manos sin que toque el suelo.'
        },
        {
          matchType: 'starts',
          answer: 'vía láctea',
          aliases: [],
          clue: 'Nombre de la galaxia en forma de espiral en la que se encuentran el Sol y todo nuestro sistema solar.'
        },
        {
          matchType: 'starts',
          answer: 'vocal',
          aliases: ['vocales'],
          clue: 'Letra que se pronuncia sin obstáculo al paso del aire y que en español forma el núcleo de toda sílaba.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'wifi',
          aliases: ['wi fi'],
          clue: 'Tecnología inalámbrica que permite conectar móviles, tabletas y ordenadores a internet sin utilizar cables.'
        },
        {
          matchType: 'starts',
          answer: 'windsurf',
          aliases: [],
          clue: 'Deporte náutico que consiste en desplazarse sobre el mar encima de una tabla impulsada por una gran vela.'
        },
        {
          matchType: 'starts',
          answer: 'washington',
          aliases: ['george washington', 'washington dc'],
          clue: 'Capital de Estados Unidos que lleva el apellido del primer presidente del país.'
        },
        {
          matchType: 'starts',
          answer: 'watt',
          aliases: ['james watt'],
          clue: 'Apellido del ingeniero escocés que perfeccionó la máquina de vapor e impulsó la Revolución Industrial.'
        },
        {
          matchType: 'starts',
          answer: 'wombat',
          aliases: ['wombats'],
          clue: 'Marsupial australiano rechoncho de patas cortas que excava grandes madrigueras subterráneas.'
        },
        {
          matchType: 'starts',
          answer: 'western',
          aliases: [],
          clue: 'Género cinematográfico y literario ambientado en el lejano oeste estadounidense con vaqueros, diligencias y sheriffs.'
        },
        {
          matchType: 'starts',
          answer: 'wikipedia',
          aliases: [],
          clue: 'Famosa enciclopedia digital libre y colaborativa en internet consultada en cientos de idiomas en todo el mundo.'
        },
        {
          matchType: 'contains',
          answer: 'darwin',
          aliases: ['charles darwin'],
          clue: 'Apellido del naturalista británico que formuló la teoría de la evolución de las especies tras viajar en el barco Beagle.'
        },
        {
          matchType: 'contains',
          answer: 'newton',
          aliases: ['isaac newton'],
          clue: 'Apellido del físico inglés que descubrió las leyes del movimiento y formuló la ley de la gravitación universal.'
        },
        {
          matchType: 'contains',
          answer: 'taekwondo',
          aliases: [],
          clue: 'Arte marcial y deporte olímpico de origen coreano célebre por sus veloces patadas altas y acrobáticas.'
        },
        {
          matchType: 'contains',
          answer: 'sándwich',
          aliases: ['sandwich', 'sándwiches'],
          clue: 'Comida preparada con dos rebanadas de pan de molde entre las que se coloca jamón, queso, atún o vegetales.'
        },
        {
          matchType: 'contains',
          answer: 'taiwán',
          aliases: [],
          clue: 'Isla montañosa del este de Asia famosa por fabricar gran parte de los microchips más avanzados del planeta.'
        },
        {
          matchType: 'contains',
          answer: 'kuwait',
          aliases: [],
          clue: 'Pequeño país árabe situado en el golfo Pérsico muy rico en reservas de petróleo.'
        },
        {
          matchType: 'contains',
          answer: 'halloween',
          aliases: [],
          clue: 'Celebración nocturna del treinta y uno de octubre en la que se tallan calabazas y la gente se disfraza de monstruos.'
        },
        {
          matchType: 'contains',
          answer: 'hollywood',
          aliases: [],
          clue: 'Famoso barrio de la ciudad de Los Ángeles mundialmente conocido por ser la capital de la industria del cine.'
        },
        {
          matchType: 'contains',
          answer: 'snowboard',
          aliases: [],
          clue: 'Deporte de invierno en el que el deportista desciende por pistas nevadas de pie sobre una única tabla ancha.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xilófono',
          aliases: ['xilófonos'],
          clue: 'Instrumento musical de percusión formado por láminas de madera afinadas de distinto tamaño que se golpean con baquetas.'
        },
        {
          matchType: 'starts',
          answer: 'xilema',
          aliases: [],
          clue: 'Tejido vascular leñoso de las plantas que transporta el agua y los minerales desde las raíces hasta las hojas.'
        },
        {
          matchType: 'contains',
          answer: 'experimento',
          aliases: ['experimentos'],
          clue: 'Prueba práctica realizada en un laboratorio o clase de ciencias para comprobar si una hipótesis es verdadera.'
        },
        {
          matchType: 'contains',
          answer: 'expedición',
          aliases: ['expediciones'],
          clue: 'Viaje organizado por un grupo de científicos o aventureros para explorar territorios desconocidos o extremos.'
        },
        {
          matchType: 'contains',
          answer: 'saxofón',
          aliases: ['saxo', 'saxofones'],
          clue: 'Instrumento musical de viento metal con boquilla de caña muy utilizado en el jazz y en las bandas de música.'
        },
        {
          matchType: 'contains',
          answer: 'boxeo',
          aliases: [],
          clue: 'Deporte olímpico de combate en el que dos rivales luchan sobre un cuadrilátero usando guantes acolchados.'
        },
        {
          matchType: 'contains',
          answer: 'méxico',
          aliases: ['méjico'],
          clue: 'Gran país de América del Norte, cuna de aztecas y mayas, cuya capital es una de las más pobladas del mundo.'
        },
        {
          matchType: 'contains',
          answer: 'excavación',
          aliases: ['excavaciones'],
          clue: 'Trabajo minucioso que realizan los arqueólogos removiendo capas de tierra para desenterrar ruinas y fósiles.'
        },
        {
          matchType: 'contains',
          answer: 'exclamación',
          aliases: ['signos de exclamación'],
          clue: 'Signo de puntuación doble que se escribe al principio y al final de una frase para expresar sorpresa o alegría.'
        },
        {
          matchType: 'contains',
          answer: 'extintor',
          aliases: ['extintores'],
          clue: 'Aparato portátil cilíndrico de color rojo lleno de espuma o polvo a presión que sirve para apagar incendios.'
        },
        {
          matchType: 'contains',
          answer: 'tórax',
          aliases: [],
          clue: 'Parte del cuerpo entre el cuello y el abdomen protegida por las costillas donde se alojan el corazón y los pulmones.'
        },
        {
          matchType: 'contains',
          answer: 'fénix',
          aliases: ['ave fénix'],
          clue: 'Ave legendaria de la mitología antigua que, según los relatos, renacía gloriosa de sus propias cenizas.'
        },
        {
          matchType: 'contains',
          answer: 'óxido',
          aliases: ['óxidos'],
          clue: 'Sustancia rojiza que aparece sobre el hierro cuando reacciona con el agua y el aire al aire libre.'
        },
        {
          matchType: 'contains',
          answer: 'exponente',
          aliases: ['exponentes'],
          clue: 'En matemáticas, número pequeño escrito arriba a la derecha de una potencia que indica cuántas veces se multiplica la base.'
        },
        {
          matchType: 'contains',
          answer: 'sintaxis',
          aliases: [],
          clue: 'Parte de la gramática que estudia cómo se ordenan y relacionan las palabras para formar oraciones correctas.'
        },
        {
          matchType: 'contains',
          answer: 'exosfera',
          aliases: ['exósfera'],
          clue: 'Capa más externa y lejana de la atmósfera terrestre que limita directamente con el espacio exterior.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yunque',
          aliases: ['yunques'],
          clue: 'Uno de los tres huesecillos del oído medio, además del bloque de hierro sobre el que golpean los herreros.'
        },
        {
          matchType: 'starts',
          answer: 'yodo',
          aliases: [],
          clue: 'Elemento químico presente en la sal marina y las algas, usado también como desinfectante de heridas.'
        },
        {
          matchType: 'starts',
          answer: 'yak',
          aliases: ['yaks'],
          clue: 'Mamífero bovino de pelo larguísimo y cuernos grandes que habita en las frías montañas del Tíbet.'
        },
        {
          matchType: 'starts',
          answer: 'yoga',
          aliases: [],
          clue: 'Disciplina física y mental originaria de la India que combina posturas, estiramientos y respiración controlada.'
        },
        {
          matchType: 'starts',
          answer: 'yegua',
          aliases: ['yeguas'],
          clue: 'Hembra adulta del caballo, muy valorada en la ganadería y en los deportes ecuestres.'
        },
        {
          matchType: 'starts',
          answer: 'yema',
          aliases: ['yemas'],
          clue: 'Brote pequeño de los tallos de las plantas del que nacerán hojas o flores, y también la parte amarilla del huevo.'
        },
        {
          matchType: 'starts',
          answer: 'yucatán',
          aliases: ['península de yucatán'],
          clue: 'Famosa península de México cubierta de selva y cenotes donde florecieron grandes ciudades mayas como Chichén Itzá.'
        },
        {
          matchType: 'starts',
          answer: 'yeso',
          aliases: [],
          clue: 'Mineral blanco muy blando que mezclado con agua sirve para hacer moldes, escayolas médicas y recubrir paredes.'
        },
        {
          matchType: 'contains',
          answer: 'trayectoria',
          aliases: ['trayectorias'],
          clue: 'Camino o línea imaginaria que describe un cuerpo mientras se mueve por el espacio o el aire.'
        },
        {
          matchType: 'contains',
          answer: 'rayo',
          aliases: ['rayos'],
          clue: 'Potente descarga eléctrica natural que cae desde una nube de tormenta hasta la tierra acompañada de un trueno.'
        },
        {
          matchType: 'contains',
          answer: 'arroyo',
          aliases: ['arroyos'],
          clue: 'Corriente natural de agua dulce más pequeña y con menos caudal que un río, que a veces se seca en verano.'
        },
        {
          matchType: 'contains',
          answer: 'coyote',
          aliases: ['coyotes'],
          clue: 'Mamífero salvaje de Norteamérica parecido a un lobo pequeño, famoso por sus aullidos nocturnos y gran astucia.'
        },
        {
          matchType: 'contains',
          answer: 'playa',
          aliases: ['playas'],
          clue: 'Ribera plana de arena o piedrecitas junto al mar o a un gran lago formada por la acción de las olas.'
        },
        {
          matchType: 'contains',
          answer: 'ensayo',
          aliases: ['ensayos'],
          clue: 'Texto escrito en prosa donde un autor expone y defiende sus ideas sobre un tema, o práctica previa antes de un concierto.'
        },
        {
          matchType: 'contains',
          answer: 'paraguay',
          aliases: [],
          clue: 'País sin salida al mar situado en el corazón de América del Sur cuya capital es Asunción.'
        },
        {
          matchType: 'contains',
          answer: 'boya',
          aliases: ['boyas'],
          clue: 'Cuerpo flotante anclado en el mar o en un puerto que sirve para señalizar rutas seguras o medir el oleaje.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zoología',
          aliases: [],
          clue: 'Rama de la biología dedicada al estudio científico de todos los animales, su anatomía y su comportamiento.'
        },
        {
          matchType: 'starts',
          answer: 'zeus',
          aliases: [],
          clue: 'Padre de los dioses en la mitología griega, soberano del monte Olimpo y señor del cielo y del rayo.'
        },
        {
          matchType: 'starts',
          answer: 'zenit',
          aliases: ['cenit'],
          clue: 'Punto imaginario de la esfera celeste situado justo en la vertical sobre la cabeza de quien observa el cielo.'
        },
        {
          matchType: 'starts',
          answer: 'zar',
          aliases: ['zares'],
          clue: 'Título que recibían los antiguos emperadores que gobernaron Rusia durante varios siglos.'
        },
        {
          matchType: 'starts',
          answer: 'zángano',
          aliases: ['zánganos'],
          clue: 'Abeja macho de la colmena que no tiene aguijón ni fabrica miel y cuya función es fecundar a la reina.'
        },
        {
          matchType: 'starts',
          answer: 'zarigüeya',
          aliases: ['zarigüeyas'],
          clue: 'Mamífero marsupial americano de cola prensil famoso por hacerse la muerta cuando siente peligro.'
        },
        {
          matchType: 'starts',
          answer: 'zigurat',
          aliases: ['zigurats'],
          clue: 'Templo monumental con forma de torre piramidal escalonada construido con ladrillos de barro en la antigua Mesopotamia.'
        },
        {
          matchType: 'starts',
          answer: 'zaragoza',
          aliases: [],
          clue: 'Quinta ciudad más poblada de España, capital de Aragón y atravesada por el río Ebro.'
        },
        {
          matchType: 'starts',
          answer: 'zinc',
          aliases: ['cinc'],
          clue: 'Elemento químico metálico de color blanco azulado usado para proteger el acero contra la corrosión.'
        },
        {
          matchType: 'contains',
          answer: 'aztecas',
          aliases: ['azteca'],
          clue: 'Poderoso imperio antiguo de México que construyó su grandiosa capital Tenochtitlán sobre un lago.'
        },
        {
          matchType: 'contains',
          answer: 'cuarzo',
          aliases: [],
          clue: 'Mineral cristalino muy abundante en la corteza terrestre empleado para fabricar vidrio y relojes de gran precisión.'
        },
        {
          matchType: 'contains',
          answer: 'caliza',
          aliases: ['roca caliza'],
          clue: 'Tipo de roca sedimentaria muy común en montañas y cuevas, formada por restos marinos y disuelta fácilmente por el agua.'
        },
        {
          matchType: 'contains',
          answer: 'ajedrez',
          aliases: [],
          clue: 'Milenario juego de estrategia sobre un tablero de sesenta y cuatro casillas blancas y negras donde el objetivo es derrotar al rey.'
        },
        {
          matchType: 'contains',
          answer: 'avestruz',
          aliases: ['avestruces'],
          clue: 'El ave actual más grande y pesada del planeta, incapaz de volar pero capaz de correr a gran velocidad por África.'
        },
        {
          matchType: 'contains',
          answer: 'corazón',
          aliases: ['corazones'],
          clue: 'Órgano muscular hueco situado en el pecho que bombea sangre continuamente por todo el aparato circulatorio.'
        },
        {
          matchType: 'contains',
          answer: 'maíz',
          aliases: [],
          clue: 'Cereal originario de América de granos amarillos en mazorca que fue la base alimentaria de mayas y aztecas.'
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

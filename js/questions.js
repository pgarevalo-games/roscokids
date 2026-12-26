(function (global) {
  'use strict';

  const ALPHABET_FULL = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    'N', 'Ñ', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'
  ];

  const ALPHABET_NO_NYE = ALPHABET_FULL.filter((l) => l !== 'Ñ');
  const ALPHABET_EN = ALPHABET_NO_NYE.slice();

  const HARD_LETTERS_YOUNGER_BY_LANG = {
    es: ['K', 'W', 'X'],
    en: ['Q', 'X', 'Z']
  };
  const HARD_LETTERS_YOUNGER = HARD_LETTERS_YOUNGER_BY_LANG.es;
  const SIMPLIFY_MAX_AGE = 7;
  const ADULT_LEVELS = ['easy', 'medium', 'hard'];
  const SUPPORTED_LANGS = ['es', 'en'];

  function normalizeLang(lang) {
    return lang === 'en' ? 'en' : 'es';
  }

  function getHardLettersYounger(lang) {
    return HARD_LETTERS_YOUNGER_BY_LANG[normalizeLang(lang)].slice();
  }

  function getAlphabet(lang, includeNye) {
    const resolved = normalizeLang(lang);
    if (resolved === 'en') {
      return ALPHABET_EN.slice();
    }
    return includeNye !== false ? ALPHABET_FULL.slice() : ALPHABET_NO_NYE.slice();
  }

  function getAgeBracket(age) {
    const num = Number(age);
    if (num <= 6) return '4-6';
    if (num <= 9) return '7-9';
    if (num <= 12) return '10-12';
    return '13+';
  }

  /**
   * Resolves the exact question bank bracket for either a player config object
   * ({ type: 'kid'|'adult', age, adultLevel }) or a plain numeric age.
   */
  function getQuestionBracket(playerOrAge) {
    if (playerOrAge && typeof playerOrAge === 'object') {
      if (playerOrAge.type === 'adult') {
        const lvl = ADULT_LEVELS.includes(playerOrAge.adultLevel) ? playerOrAge.adultLevel : 'medium';
        return 'adult-' + lvl;
      }
      return getAgeBracket(playerOrAge.age);
    }
    return getAgeBracket(playerOrAge);
  }

  function getWheelLetters(playerOrAge, options) {
    const opts = options || {};
    const lang = normalizeLang(opts.lang);
    const includeNye = lang === 'en' ? false : opts.includeNye !== false;
    const simplifyYounger = Boolean(opts.simplifyYounger);
    const isAdult = Boolean(playerOrAge && typeof playerOrAge === 'object' && playerOrAge.type === 'adult');
    const ageNum =
      playerOrAge && typeof playerOrAge === 'object' ? Number(playerOrAge.age) : Number(playerOrAge);

    let letters = getAlphabet(lang, includeNye);
    const hardLetters = HARD_LETTERS_YOUNGER_BY_LANG[lang];
    if (!isAdult && simplifyYounger && ageNum <= SIMPLIFY_MAX_AGE) {
      letters = letters.filter((l) => !hardLetters.includes(l));
    }
    return letters;
  }

  /**
   * Question Bank organized strictly by bracket:
   * Kids/Teens: '4-6', '7-9', '10-12', '13+'
   * Adults:     'adult-easy', 'adult-medium', 'adult-hard'
   * Each letter has at least 2 distinct questions so two players at the same level get different clues.
   * Fields per item: { matchType: 'starts'|'contains', answer, aliases?, clue }
   */
  const QUESTION_BANK = {
    '4-6': {
      A: [
        {
          matchType: 'starts',
          answer: 'abeja',
          aliases: ['abejita'],
          clue: 'Insecto pequeño amarillo y negro que fabrica miel.'
        },
        {
          matchType: 'starts',
          answer: 'avión',
          aliases: ['avioneta'],
          clue: 'Vehículo grande con alas que vuela muy alto por el cielo.'
        },
        {
          matchType: 'starts',
          answer: 'agua',
          aliases: [],
          clue: 'Líquido transparente que bebemos cuando tenemos sed.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'ballena',
          aliases: [],
          clue: 'Animal gigante que vive en el mar y lanza un chorro por arriba.'
        },
        {
          matchType: 'starts',
          answer: 'bicicleta',
          aliases: ['bici'],
          clue: 'Vehículo de dos ruedas que se mueve dando pedales.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'casa',
          aliases: ['casita'],
          clue: 'Lugar con techo, puertas y ventanas donde vivimos con nuestra familia.'
        },
        {
          matchType: 'starts',
          answer: 'caballo',
          aliases: ['caballito'],
          clue: 'Animal de cuatro patas muy rápido al que se puede montar.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'diente',
          aliases: ['dientes'],
          clue: 'Pieza blanca que tenemos dentro de la boca y nos sirve para masticar.'
        },
        {
          matchType: 'starts',
          answer: 'dinosaurio',
          aliases: ['dino'],
          clue: 'Animal gigantesco que vivió hace millones de años, como el tiranosaurio.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'elefante',
          aliases: ['elefantito'],
          clue: 'Animal gris muy grande con orejas enormes y una trompa larga.'
        },
        {
          matchType: 'starts',
          answer: 'estrella',
          aliases: ['estrellita'],
          clue: 'Puntito brillante que vemos por la noche en el cielo.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'fresa',
          aliases: ['frutilla'],
          clue: 'Fruta pequeña de color rojo con puntitos y hojas verdes.'
        },
        {
          matchType: 'starts',
          answer: 'flor',
          aliases: ['florecita'],
          clue: 'Planta con pétalos de colores bonitos que huele muy bien.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gato',
          aliases: ['gatito', 'gata'],
          clue: 'Mascota peluda con bigotes que dice miau.'
        },
        {
          matchType: 'starts',
          answer: 'globo',
          aliases: ['globito'],
          clue: 'Bola de goma de colores que inflamos con aire en las fiestas.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'helado',
          aliases: ['heladito'],
          clue: 'Postre muy frío y dulce que comemos en verano en un cucurucho o palo.'
        },
        {
          matchType: 'starts',
          answer: 'hormiga',
          aliases: ['hormiguita'],
          clue: 'Bichito muy pequeño y trabajador que camina en fila cargando miguitas.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'isla',
          aliases: [],
          clue: 'Trozo de tierra rodeado de agua por todos lados.'
        },
        {
          matchType: 'starts',
          answer: 'iglú',
          aliases: [],
          clue: 'Casita redonda hecha con bloques de hielo y nieve.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jirafa',
          aliases: [],
          clue: 'Animal amarillo con manchas marrones que tiene el cuello larguísimo.'
        },
        {
          matchType: 'starts',
          answer: 'jabón',
          aliases: ['jaboncito'],
          clue: 'Cosa que hace espuma y usamos con agua para lavarnos las manos.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'koala',
          aliases: [],
          clue: 'Animal gris y gordito de Australia que abraza los árboles.'
        },
        {
          matchType: 'starts',
          answer: 'kiwi',
          aliases: [],
          clue: 'Fruta marrón y peluda por fuera y de color verde brillante por dentro.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'león',
          aliases: ['leoncito'],
          clue: 'Animal feroz con una gran melena que ruge muy fuerte.'
        },
        {
          matchType: 'starts',
          answer: 'luna',
          aliases: ['lunita'],
          clue: 'Bola blanca y luminosa que sale en el cielo por la noche.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'manzana',
          aliases: ['manzanita'],
          clue: 'Fruta redonda que puede ser roja, verde o amarilla y cruje al morderla.'
        },
        {
          matchType: 'starts',
          answer: 'mariposa',
          aliases: [],
          clue: 'Insecto que nace de una oruga y tiene alas grandes de muchos colores.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nube',
          aliases: ['nubecita'],
          clue: 'Masa blanca y esponjosa que flota en el cielo y trae la lluvia.'
        },
        {
          matchType: 'starts',
          answer: 'nariz',
          aliases: ['naricita'],
          clue: 'Parte que está en el medio de la cara y sirve para oler.'
        }
      ],
      'Ñ': [
        {
          matchType: 'contains',
          answer: 'araña',
          aliases: ['arañita'],
          clue: 'Bichito de ocho patas que teje telas finas para atrapar moscas.'
        },
        {
          matchType: 'contains',
          answer: 'piña',
          aliases: [],
          clue: 'Fruta amarilla tropical con cáscara rugosa y una corona de hojas arriba.'
        },
        {
          matchType: 'contains',
          answer: 'muñeca',
          aliases: ['muñeco'],
          clue: 'Juguete con forma de persona o bebé al que se puede vestir y abrazar.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'oso',
          aliases: ['osito'],
          clue: 'Animal grande y peludo al que le encanta la miel y dormir en invierno.'
        },
        {
          matchType: 'starts',
          answer: 'oveja',
          aliases: ['ovejita'],
          clue: 'Animal de granja cubierto de lana blanca que dice beee.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'perro',
          aliases: ['perrito', 'perra'],
          clue: 'Mascota muy juguetona y fiel que mueve la cola y ladra guau.'
        },
        {
          matchType: 'starts',
          answer: 'pelota',
          aliases: ['balón'],
          clue: 'Juguete redondo que bota y sirve para jugar al fútbol o lanzar.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'queso',
          aliases: ['quesito'],
          clue: 'Comida hecha con leche que le encanta a los ratones.'
        },
        {
          matchType: 'contains',
          answer: 'raqueta',
          aliases: [],
          clue: 'Objeto con mango y red que se usa para golpear la pelota en tenis.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'rana',
          aliases: ['ranita'],
          clue: 'Animal verde que da grandes saltos junto a los charcos y dice croac.'
        },
        {
          matchType: 'starts',
          answer: 'ratón',
          aliases: ['ratoncito'],
          clue: 'Animalito gris muy pequeño con cola larga al que le gusta el queso.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sol',
          aliases: ['solecito'],
          clue: 'Bola amarilla gigante en el cielo que nos da luz y calor de día.'
        },
        {
          matchType: 'starts',
          answer: 'silla',
          aliases: ['sillita'],
          clue: 'Mueble con cuatro patas y respaldo donde nos sentamos a comer.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tortuga',
          aliases: ['tortuguita'],
          clue: 'Animal que camina muy despacio y lleva su casita dura en la espalda.'
        },
        {
          matchType: 'starts',
          answer: 'tren',
          aliases: ['trenecito'],
          clue: 'Vehículo muy largo con vagones que corre sobre vías de hierro.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'uva',
          aliases: ['uvas'],
          clue: 'Fruta pequeñita y redonda, verde o morada, que crece en racimos.'
        },
        {
          matchType: 'starts',
          answer: 'unicornio',
          aliases: [],
          clue: 'Caballo mágico de los cuentos que tiene un cuerno en la frente.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vaca',
          aliases: ['vaquita'],
          clue: 'Animal grande de granja con manchas que nos da leche y dice muuu.'
        },
        {
          matchType: 'starts',
          answer: 'ventana',
          aliases: ['ventanita'],
          clue: 'Abertura con cristal en la pared de casa por donde entra la luz.'
        }
      ],
      W: [
        {
          matchType: 'contains',
          answer: 'sándwich',
          aliases: ['sandwich'],
          clue: 'Merienda hecha con dos rebanadas de pan de molde y jamón o queso en medio.'
        },
        {
          matchType: 'starts',
          answer: 'wifi',
          aliases: ['wi fi'],
          clue: 'Señal mágica sin cables que lleva internet a la tele y la tableta en casa.'
        }
      ],
      X: [
        {
          matchType: 'contains',
          answer: 'taxi',
          aliases: [],
          clue: 'Coche con conductor que lleva a las personas a donde quieran pagando un viaje.'
        },
        {
          matchType: 'starts',
          answer: 'xilófono',
          aliases: [],
          clue: 'Instrumento musical con barritas de colores que se golpea con dos palitos.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yogur',
          aliases: ['yogurt'],
          clue: 'Postre cremoso hecho con leche que se come con cucharita.'
        },
        {
          matchType: 'contains',
          answer: 'payaso',
          aliases: [],
          clue: 'Personaje divertido del circo con zapatos enormes y nariz roja.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zapato',
          aliases: ['zapatos', 'zapatilla'],
          clue: 'Prenda que nos ponemos en los pies para salir a caminar.'
        },
        {
          matchType: 'starts',
          answer: 'zanahoria',
          aliases: [],
          clue: 'Verdura alargada de color naranja que les encanta a los conejos.'
        }
      ]
    },

    '7-9': {
      A: [
        {
          matchType: 'starts',
          answer: 'arcoíris',
          aliases: ['arco iris'],
          clue: 'Arco de siete colores que aparece en el cielo cuando llueve y sale el sol.'
        },
        {
          matchType: 'starts',
          answer: 'astronauta',
          aliases: [],
          clue: 'Persona entrenada que viaja al espacio en un cohete.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'brújula',
          aliases: [],
          clue: 'Instrumento con una aguja imantada que siempre señala el norte.'
        },
        {
          matchType: 'starts',
          answer: 'biblioteca',
          aliases: [],
          clue: 'Lugar tranquilo lleno de estanterías donde puedes leer o pedir libros prestados.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'camaleón',
          aliases: [],
          clue: 'Reptil famoso por poder cambiar el color de su piel para esconderse.'
        },
        {
          matchType: 'starts',
          answer: 'castillo',
          aliases: [],
          clue: 'Edificio antiguo con murallas y torres donde vivían reyes y caballeros.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'delfín',
          aliases: [],
          clue: 'Mamífero marino gris muy inteligente que salta sobre las olas.'
        },
        {
          matchType: 'starts',
          answer: 'desierto',
          aliases: [],
          clue: 'Lugar enorme con mucha arena, muchísimo calor y casi nada de lluvia.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'esqueleto',
          aliases: [],
          clue: 'Conjunto de todos los huesos que sostienen nuestro cuerpo.'
        },
        {
          matchType: 'starts',
          answer: 'espejo',
          aliases: [],
          clue: 'Cristal especial en el que ves reflejada tu propia cara.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'faro',
          aliases: [],
          clue: 'Torre alta junto al mar con una luz muy potente que guía a los barcos de noche.'
        },
        {
          matchType: 'starts',
          answer: 'flauta',
          aliases: [],
          clue: 'Instrumento musical alargado que suena cuando soplas y tapas agujeritos.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'guitarra',
          aliases: [],
          clue: 'Instrumento musical de madera con seis cuerdas que se toca con los dedos.'
        },
        {
          matchType: 'starts',
          answer: 'girasol',
          aliases: [],
          clue: 'Planta alta con una flor amarilla grande que mira hacia la luz solar.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hipopótamo',
          aliases: [],
          clue: 'Animal africano enorme y pesado que pasa mucho tiempo sumergido en los ríos.'
        },
        {
          matchType: 'starts',
          answer: 'helicóptero',
          aliases: [],
          clue: 'Aeronave que despega hacia arriba gracias a unas grandes hélices en el techo.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'imán',
          aliases: [],
          clue: 'Objeto capaz de atraer piezas de hierro y otros metales.'
        },
        {
          matchType: 'starts',
          answer: 'invierno',
          aliases: [],
          clue: 'Estación más fría del año en la que suele nevar en las montañas.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jungla',
          aliases: [],
          clue: 'Bosque tropical muy espeso lleno de lianas y animales salvajes.'
        },
        {
          matchType: 'starts',
          answer: 'jueves',
          aliases: [],
          clue: 'Día de la semana que va justo después del miércoles.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kilo',
          aliases: ['kilogramo'],
          clue: 'Unidad de medida que usamos para pesar cosas como fruta o harina y equivale a mil gramos.'
        },
        {
          matchType: 'starts',
          answer: 'karate',
          aliases: [],
          clue: 'Deporte y arte marcial de Japón en el que se llevan cinturones de colores.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'linterna',
          aliases: [],
          clue: 'Aparato portátil con pilas que lanza un rayo de luz en la oscuridad.'
        },
        {
          matchType: 'starts',
          answer: 'laberinto',
          aliases: [],
          clue: 'Lugar con muchos caminos cruzados donde es difícil encontrar la salida.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'murciélago',
          aliases: [],
          clue: 'Único mamífero capaz de volar, sale de noche y duerme colgado boca abajo.'
        },
        {
          matchType: 'starts',
          answer: 'mochila',
          aliases: [],
          clue: 'Bolsa con dos correas que llevamos a la espalda para guardar los libros del cole.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nido',
          aliases: [],
          clue: 'Pequeña casita de ramitas que construyen los pájaros para poner sus huevos.'
        },
        {
          matchType: 'starts',
          answer: 'neptuno',
          aliases: [],
          clue: 'Planeta azul gigante y muy ventoso que es el más lejano del sistema solar.'
        }
      ],
      'Ñ': [
        {
          matchType: 'contains',
          answer: 'montaña',
          aliases: [],
          clue: 'Elevación muy alta de terreno cuya cima a veces está cubierta de nieve.'
        },
        {
          matchType: 'contains',
          answer: 'telaraña',
          aliases: [],
          clue: 'Red muy fina de hilos pegajosos que teje una araña.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'oruga',
          aliases: [],
          clue: 'Bicho alargado que come muchas hojas y luego se convierte en mariposa.'
        },
        {
          matchType: 'starts',
          answer: 'océano',
          aliases: [],
          clue: 'Inmensa extensión de agua salada que separa los continentes.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'pingüino',
          aliases: [],
          clue: 'Ave blanca y negra que no vuela, nada genial y vive en zonas heladas.'
        },
        {
          matchType: 'starts',
          answer: 'pirámide',
          aliases: [],
          clue: 'Monumento antiguo gigante con forma triangular construido en Egipto.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quince',
          aliases: ['15'],
          clue: 'Número que viene justo después del catorce.'
        },
        {
          matchType: 'contains',
          answer: 'parque',
          aliases: [],
          clue: 'Lugar público con árboles, bancos y columpios para jugar al aire libre.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'reloj',
          aliases: [],
          clue: 'Aparato con agujas o números que nos dice qué hora es.'
        },
        {
          matchType: 'starts',
          answer: 'relámpago',
          aliases: ['rayo'],
          clue: 'Resplandor muy brillante que ilumina el cielo durante una tormenta.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'submarino',
          aliases: [],
          clue: 'Barco especial que puede sumergirse y navegar por debajo del agua.'
        },
        {
          matchType: 'starts',
          answer: 'saturno',
          aliases: [],
          clue: 'Planeta famoso por estar rodeado de unos enormes anillos brillantes.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'telescopio',
          aliases: [],
          clue: 'Instrumento con lentes que sirve para ver de cerca las estrellas y los planetas.'
        },
        {
          matchType: 'starts',
          answer: 'tiburón',
          aliases: [],
          clue: 'Pez marino grande y rápido con una aleta dorsal y muchas filas de dientes.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'universo',
          aliases: [],
          clue: 'Todo el espacio inmenso donde están las galaxias, estrellas y planetas.'
        },
        {
          matchType: 'starts',
          answer: 'uniforme',
          aliases: [],
          clue: 'Ropa igual que visten todos los alumnos de algunos colegios o un equipo.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'volcán',
          aliases: [],
          clue: 'Montaña con una abertura arriba por la que a veces sale lava caliente.'
        },
        {
          matchType: 'starts',
          answer: 'violín',
          aliases: [],
          clue: 'Instrumento musical pequeño de cuatro cuerdas que se apoya en el hombro y se toca con un arco.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'wifi',
          aliases: ['wi fi'],
          clue: 'Tecnología que permite conectar tabletas y ordenadores a internet sin cables.'
        },
        {
          matchType: 'starts',
          answer: 'waterpolo',
          aliases: [],
          clue: 'Deporte de equipo que se juega en una piscina intentando meter goles con la mano.'
        }
      ],
      X: [
        {
          matchType: 'contains',
          answer: 'examen',
          aliases: [],
          clue: 'Prueba que hacen los profesores en el colegio para comprobar lo que has aprendido.'
        },
        {
          matchType: 'contains',
          answer: 'excursión',
          aliases: [],
          clue: 'Salida de un día al campo o a un museo que haces con tu clase o familia.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yema',
          aliases: [],
          clue: 'Parte redonda y amarilla que está en el centro de un huevo.'
        },
        {
          matchType: 'starts',
          answer: 'yate',
          aliases: [],
          clue: 'Barco elegante y cómodo que se usa para pasear por el mar.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zorro',
          aliases: [],
          clue: 'Animal salvaje pelirrojo con cola esponjosa, famoso en los cuentos por ser muy astuto.'
        },
        {
          matchType: 'starts',
          answer: 'zoológico',
          aliases: ['zoo'],
          clue: 'Recinto grande donde viven animales de todo el mundo para que la gente los conozca.'
        }
      ]
    },

    '10-12': {
      A: [
        {
          matchType: 'starts',
          answer: 'atmósfera',
          aliases: [],
          clue: 'Capa de gases que envuelve la Tierra y nos protege mientras nos permite respirar.'
        },
        {
          matchType: 'starts',
          answer: 'archipiélago',
          aliases: [],
          clue: 'Conjunto de islas agrupadas en una misma zona del mar, como Canarias o Baleares.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'biología',
          aliases: [],
          clue: 'Ciencia que estudia a los seres vivos, su estructura y cómo funcionan.'
        },
        {
          matchType: 'starts',
          answer: 'bacterias',
          aliases: ['bacteria'],
          clue: 'Seres vivos microscópicos de una sola célula; algunas causan infecciones y otras hacen yogur.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'clorofila',
          aliases: [],
          clue: 'Sustancia verde de las plantas que absorbe la luz solar para hacer la fotosíntesis.'
        },
        {
          matchType: 'starts',
          answer: 'constelación',
          aliases: [],
          clue: 'Grupo de estrellas que forman una figura imaginaria en el cielo, como la Osa Mayor.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'democracia',
          aliases: [],
          clue: 'Sistema de gobierno en el que los ciudadanos eligen a sus representantes votando.'
        },
        {
          matchType: 'starts',
          answer: 'diccionario',
          aliases: [],
          clue: 'Libro o herramienta ordenada alfabéticamente que explica el significado de las palabras.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'eclipse',
          aliases: [],
          clue: 'Fenómeno astronómico en el que un astro tapa total o parcialmente la luz de otro.'
        },
        {
          matchType: 'starts',
          answer: 'ecosistema',
          aliases: [],
          clue: 'Conjunto formado por los seres vivos de un lugar y el medio físico donde se relacionan.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'fotosíntesis',
          aliases: [],
          clue: 'Proceso mediante el cual las plantas fabrican su alimento usando luz solar, agua y dióxido de carbono.'
        },
        {
          matchType: 'starts',
          answer: 'fósil',
          aliases: ['fósiles'],
          clue: 'Resto o huella de un ser vivo antiguo que se ha conservado petrificado en la roca.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gravedad',
          aliases: [],
          clue: 'Fuerza invisible que atrae los objetos hacia el centro de la Tierra y mantiene los planetas en órbita.'
        },
        {
          matchType: 'starts',
          answer: 'galaxia',
          aliases: [],
          clue: 'Agrupación gigantesca de millones de estrellas, polvo y gas, como la Vía Láctea.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'herbívoro',
          aliases: ['herbívoros'],
          clue: 'Animal que se alimenta únicamente de plantas, hojas, raíces o frutas.'
        },
        {
          matchType: 'starts',
          answer: 'hemisferio',
          aliases: [],
          clue: 'Cada una de las dos mitades en que el ecuador divide el planeta Tierra.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'invertebrado',
          aliases: ['invertebrados'],
          clue: 'Animal que no tiene columna vertebral ni esqueleto interno de huesos, como el pulpo o la abeja.'
        },
        {
          matchType: 'starts',
          answer: 'imprenta',
          aliases: [],
          clue: 'Invento de Gutenberg que permitió copiar libros en serie con mucha rapidez.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'júpiter',
          aliases: [],
          clue: 'El planeta más grande del sistema solar, famoso por su Gran Mancha Roja.'
        },
        {
          matchType: 'starts',
          answer: 'jeroglífico',
          aliases: ['jeroglíficos'],
          clue: 'Sistema de escritura con dibujos y símbolos que usaban los antiguos egipcios.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kilómetro',
          aliases: ['kilómetros'],
          clue: 'Medida de distancia equivalente a mil metros.'
        },
        {
          matchType: 'starts',
          answer: 'kayak',
          aliases: [],
          clue: 'Embarcación estrecha y ligera que se impulsa con un remo de dos palas.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'latitud',
          aliases: [],
          clue: 'Distancia medida en grados desde cualquier punto de la Tierra hasta el ecuador.'
        },
        {
          matchType: 'starts',
          answer: 'leyenda',
          aliases: [],
          clue: 'Relato tradicional que mezcla hechos históricos con elementos fantásticos.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'metamorfosis',
          aliases: [],
          clue: 'Transformación profunda que sufren algunos animales al crecer, como el renacuajo en rana.'
        },
        {
          matchType: 'starts',
          answer: 'microscopio',
          aliases: [],
          clue: 'Aparato óptico de laboratorio que amplía muchísimo objetos diminutos como las células.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'neurona',
          aliases: ['neuronas'],
          clue: 'Célula del sistema nervioso especializada en transmitir impulsos eléctricos por el cerebro.'
        },
        {
          matchType: 'starts',
          answer: 'nómada',
          aliases: ['nómadas'],
          clue: 'Persona o pueblo antiguo que se trasladaba de un lugar a otro sin establecerse en una casa fija.'
        }
      ],
      'Ñ': [
        {
          matchType: 'contains',
          answer: 'españa',
          aliases: [],
          clue: 'País europeo situado en la península ibérica cuya capital es Madrid.'
        },
        {
          matchType: 'contains',
          answer: 'otoño',
          aliases: [],
          clue: 'Estación del año entre el verano y el invierno en la que caen las hojas de muchos árboles.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'oxígeno',
          aliases: [],
          clue: 'Gas presente en el aire que es imprescindible para que los humanos y animales respiren.'
        },
        {
          matchType: 'starts',
          answer: 'omnívoro',
          aliases: ['omnívoros'],
          clue: 'Animal que come tanto alimentos de origen vegetal como de origen animal.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'península',
          aliases: [],
          clue: 'Extensión de tierra rodeada de agua por todas partes menos por una zona que la une al continente.'
        },
        {
          matchType: 'starts',
          answer: 'polígono',
          aliases: [],
          clue: 'Figura geométrica plana y cerrada formada por varios segmentos rectos.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'química',
          aliases: [],
          clue: 'Ciencia que estudia la composición de la materia y cómo se transforman las sustancias.'
        },
        {
          matchType: 'starts',
          answer: 'quijote',
          aliases: ['don quijote'],
          clue: 'Famoso caballero soñador creado por Miguel de Cervantes que luchaba contra molinos.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'reciclaje',
          aliases: ['reciclar'],
          clue: 'Proceso por el que se transforman residuos como papel o plástico para crear productos nuevos.'
        },
        {
          matchType: 'starts',
          answer: 'reptil',
          aliases: ['reptiles'],
          clue: 'Animal vertebrado de piel con escamas y sangre fría, como la serpiente o el cocodrilo.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sinónimo',
          aliases: ['sinónimos'],
          clue: 'Palabra que tiene un significado igual o muy parecido al de otra.'
        },
        {
          matchType: 'starts',
          answer: 'satélite',
          aliases: [],
          clue: 'Cuerpo natural o artificial que gira en órbita alrededor de un planeta, como la Luna.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'termómetro',
          aliases: [],
          clue: 'Instrumento que sirve para medir la temperatura del cuerpo o del ambiente.'
        },
        {
          matchType: 'starts',
          answer: 'triángulo',
          aliases: [],
          clue: 'Polígono formado exactamente por tres lados y tres ángulos.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'urano',
          aliases: [],
          clue: 'Séptimo planeta del sistema solar, un gigante helado que gira muy inclinado de lado.'
        },
        {
          matchType: 'starts',
          answer: 'ultravioleta',
          aliases: [],
          clue: 'Tipo de radiación invisible del sol frente a la que nos protegemos con crema solar.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vertebrado',
          aliases: ['vertebrados'],
          clue: 'Animal que posee esqueleto interno con columna vertebral, como los peces, aves o mamíferos.'
        },
        {
          matchType: 'starts',
          answer: 'vacuna',
          aliases: ['vacunas'],
          clue: 'Preparado médico que entrena a las defensas del cuerpo para prevenir enfermedades.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'web',
          aliases: ['página web'],
          clue: 'Red mundial de páginas y documentos conectados entre sí a los que accedemos en internet.'
        },
        {
          matchType: 'contains',
          answer: 'hawai',
          aliases: ['hawái'],
          clue: 'Famoso archipiélago volcánico del océano Pacífico que forma un estado de Estados Unidos.'
        }
      ],
      X: [
        {
          matchType: 'contains',
          answer: 'extinción',
          aliases: ['extinguirse'],
          clue: 'Desaparición definitiva de todos los individuos de una especie, como ocurrió con los dinosaurios.'
        },
        {
          matchType: 'contains',
          answer: 'hexágono',
          aliases: [],
          clue: 'Polígono geométrico que tiene exactamente seis lados y seis vértices, como las celdas de una colmena.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yacimiento',
          aliases: [],
          clue: 'Lugar donde se encuentran acumulados restos arqueológicos, fósiles o minerales bajo tierra.'
        },
        {
          matchType: 'contains',
          answer: 'mayas',
          aliases: ['maya'],
          clue: 'Antigua civilización mesoamericana célebre por sus pirámides escalonadas y su calendario astronómico.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zafiro',
          aliases: [],
          clue: 'Piedra preciosa muy dura que suele ser de un intenso color azul.'
        },
        {
          matchType: 'starts',
          answer: 'zodiaco',
          aliases: ['zodíaco'],
          clue: 'Franja del cielo dividida en doce signos por donde parecen desplazarse el Sol y los planetas.'
        }
      ]
    },

    '13+': {
      A: [
        {
          matchType: 'starts',
          answer: 'algoritmo',
          aliases: [],
          clue: 'Conjunto ordenado y finito de instrucciones que permite resolver un problema o ejecutar un programa.'
        },
        {
          matchType: 'starts',
          answer: 'antónimo',
          aliases: ['antónimos'],
          clue: 'Palabra que expresa una idea opuesta o contraria a otra.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'biodiversidad',
          aliases: [],
          clue: 'Variedad de especies de animales, plantas y microorganismos que habitan un ecosistema o el planeta.'
        },
        {
          matchType: 'starts',
          answer: 'barómetro',
          aliases: [],
          clue: 'Instrumento meteorológico que mide la presión atmosférica.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'cromosoma',
          aliases: ['cromosomas'],
          clue: 'Estructura en el núcleo celular formada por ADN que contiene la información genética.'
        },
        {
          matchType: 'starts',
          answer: 'cartografía',
          aliases: [],
          clue: 'Ciencia y arte dedicados a trazar y estudiar mapas geográficos.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'densidad',
          aliases: [],
          clue: 'Magnitud física que relaciona la masa de un cuerpo con el volumen que ocupa.'
        },
        {
          matchType: 'starts',
          answer: 'dialecto',
          aliases: [],
          clue: 'Variedad regional de una lengua que presenta rasgos propios de pronunciación o vocabulario.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'equinoccio',
          aliases: [],
          clue: 'Momento del año en que el día y la noche tienen exactamente la misma duración en todo el planeta.'
        },
        {
          matchType: 'starts',
          answer: 'electrón',
          aliases: ['electrones'],
          clue: 'Partícula subatómica con carga eléctrica negativa que rodea el núcleo del átomo.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'filosofía',
          aliases: [],
          clue: 'Disciplina que reflexiona de manera racional sobre el conocimiento, la ética y la existencia.'
        },
        {
          matchType: 'starts',
          answer: 'fricción',
          aliases: ['rozamiento'],
          clue: 'Fuerza que se opone al deslizamiento entre dos superficies en contacto.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'genética',
          aliases: [],
          clue: 'Rama de la biología que estudia la herencia biológica y los genes.'
        },
        {
          matchType: 'starts',
          answer: 'glaciar',
          aliases: [],
          clue: 'Masa gruesa de hielo acumulado que desciende lentamente por las laderas de altas montañas o polos.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hipótesis',
          aliases: [],
          clue: 'Suposición inicial que formula un científico y que debe comprobarse mediante experimentos.'
        },
        {
          matchType: 'starts',
          answer: 'hipotenusa',
          aliases: [],
          clue: 'Lado más largo de un triángulo rectángulo, situado frente al ángulo recto.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'inercia',
          aliases: [],
          clue: 'Propiedad física por la que un cuerpo tiende a mantener su estado de reposo o movimiento constante.'
        },
        {
          matchType: 'starts',
          answer: 'isótopo',
          aliases: ['isótopos'],
          clue: 'Átomo de un mismo elemento químico que posee igual número de protones pero distinto número de neutrones.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jurisprudencia',
          aliases: [],
          clue: 'Conjunto de sentencias judiciales reiteradas que sirven como criterio de interpretación de la ley.'
        },
        {
          matchType: 'starts',
          answer: 'jurásico',
          aliases: [],
          clue: 'Periodo geológico de la era mesozoica célebre por el gran esplendor de los dinosaurios.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kelvin',
          aliases: [],
          clue: 'Escala de temperatura del Sistema Internacional cuyo cero corresponde al cero absoluto.'
        },
        {
          matchType: 'starts',
          answer: 'kilovatio',
          aliases: ['kilovatios'],
          clue: 'Unidad de potencia eléctrica equivalente a mil vatios.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'litosfera',
          aliases: ['litósfera'],
          clue: 'Capa sólida y rígida más externa de la Tierra formada por la corteza y la parte superior del manto.'
        },
        {
          matchType: 'starts',
          answer: 'logaritmo',
          aliases: [],
          clue: 'Exponente al que hay que elevar una base dada para obtener un número determinado.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'metáfora',
          aliases: [],
          clue: 'Figura literaria que identifica un término real con otro imaginario por semejanza, sin usar la palabra como.'
        },
        {
          matchType: 'starts',
          answer: 'mitocondria',
          aliases: ['mitocondrias'],
          clue: 'Orgánulo de la célula encargado de producir la mayor parte de su energía mediante la respiración celular.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nebulosa',
          aliases: [],
          clue: 'Inmensa nube interestelar de gas y polvo donde a menudo nacen nuevas estrellas.'
        },
        {
          matchType: 'starts',
          answer: 'nitrógeno',
          aliases: [],
          clue: 'Elemento químico gaseoso que constituye alrededor del setenta y ocho por ciento de nuestra atmósfera.'
        }
      ],
      'Ñ': [
        {
          matchType: 'contains',
          answer: 'año luz',
          aliases: [],
          clue: 'Unidad de distancia astronómica equivalente al recorrido de la luz en el vacío durante doce meses.'
        },
        {
          matchType: 'contains',
          answer: 'enseñanza',
          aliases: [],
          clue: 'Sistema y método de transmitir conocimientos, habilidades o valores a estudiantes.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'ósmosis',
          aliases: ['osmosis'],
          clue: 'Paso de un disolvente como el agua a través de una membrana semipermeable hacia la zona más concentrada.'
        },
        {
          matchType: 'starts',
          answer: 'onomatopeya',
          aliases: [],
          clue: 'Palabra que imita o recrea el sonido natural de aquello que nombra, como tictac o miau.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'paradoja',
          aliases: [],
          clue: 'Enunciado aparentemente contradictorio que, sin embargo, encierra una verdad o desafía la lógica.'
        },
        {
          matchType: 'starts',
          answer: 'perímetro',
          aliases: [],
          clue: 'Suma total de las longitudes de todos los lados que delimitan una figura plana.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quásar',
          aliases: ['cuásar'],
          clue: 'Núcleo galáctico extremadamente lejano y luminoso alimentado por un agujero negro supermasivo.'
        },
        {
          matchType: 'contains',
          answer: 'arqueología',
          aliases: [],
          clue: 'Ciencia que estudia las civilizaciones antiguas a partir de sus restos materiales y excavaciones.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'renacimiento',
          aliases: [],
          clue: 'Movimiento cultural y artístico europeo de los siglos quince y dieciséis inspirado en la antigüedad clásica.'
        },
        {
          matchType: 'starts',
          answer: 'refracción',
          aliases: [],
          clue: 'Cambio de dirección que experimenta un rayo de luz al pasar de un medio a otro, como del aire al agua.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'solsticio',
          aliases: [],
          clue: 'Momento astronómico que marca el inicio del verano o del invierno, con el día más largo o más corto.'
        },
        {
          matchType: 'starts',
          answer: 'simbiosis',
          aliases: [],
          clue: 'Asociación estrecha entre dos organismos de distintas especies que conviven beneficiándose mutuamente.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tectónica',
          aliases: ['tectónica de placas'],
          clue: 'Teoría geológica que explica el movimiento de las grandes placas rígidas que forman la corteza terrestre.'
        },
        {
          matchType: 'starts',
          answer: 'troposfera',
          aliases: ['tropósfera'],
          clue: 'Capa más baja de la atmósfera terrestre, donde ocurren la lluvia, las nubes y casi todo el clima.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'utopía',
          aliases: [],
          clue: 'Representación imaginaria de una sociedad ideal y perfecta muy difícil de alcanzar en la realidad.'
        },
        {
          matchType: 'starts',
          answer: 'uranio',
          aliases: [],
          clue: 'Elemento químico metálico y radiactivo utilizado como combustible en centrales nucleares.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'velocidad',
          aliases: [],
          clue: 'Magnitud física que mide la distancia recorrida por un cuerpo dividida entre el tiempo empleado.'
        },
        {
          matchType: 'starts',
          answer: 'vanguardia',
          aliases: ['vanguardismo'],
          clue: 'Conjunto de movimientos artísticos innovadores del siglo veinte que rompieron con las normas clásicas.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'watt',
          aliases: ['vatio'],
          clue: 'Nombre original de la unidad de potencia del Sistema Internacional dedicada al inventor de la máquina de vapor.'
        },
        {
          matchType: 'contains',
          answer: 'darwin',
          aliases: ['charles darwin'],
          clue: 'Apellido del naturalista británico autor de la teoría de la evolución por selección natural.'
        }
      ],
      X: [
        {
          matchType: 'contains',
          answer: 'axón',
          aliases: [],
          clue: 'Prolongación larga de una neurona encargada de conducir impulsos nerviosos hacia otras células.'
        },
        {
          matchType: 'contains',
          answer: 'sintaxis',
          aliases: [],
          clue: 'Parte de la gramática que estudia el modo en que se combinan y ordenan las palabras en una oración.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yunque',
          aliases: [],
          clue: 'Uno de los tres huesecillos del oído medio, además de la pieza metálica sobre la que trabajan los herreros.'
        },
        {
          matchType: 'contains',
          answer: 'trayectoria',
          aliases: [],
          clue: 'Línea descrita en el espacio por un cuerpo mientras se desplaza en movimiento.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zenit',
          aliases: ['cenit'],
          clue: 'Punto más alto de la esfera celeste situado exactamente en la vertical sobre la cabeza del observador.'
        },
        {
          matchType: 'starts',
          answer: 'zoología',
          aliases: [],
          clue: 'Rama de la biología dedicada al estudio científico del reino animal.'
        }
      ]
    },

    'adult-easy': {
      A: [
        {
          matchType: 'starts',
          answer: 'aduana',
          aliases: [],
          clue: 'Oficina pública en fronteras, puertos y aeropuertos donde se controla el paso de mercancías y viajeros.'
        },
        {
          matchType: 'starts',
          answer: 'aceituna',
          aliases: ['oliva'],
          clue: 'Fruto del olivo del que se obtiene uno de los aceites más apreciados de la dieta mediterránea.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'boquilla',
          aliases: [],
          clue: 'Pieza por la que se sopla en instrumentos musicales de viento como la trompeta o el clarinete.'
        },
        {
          matchType: 'starts',
          answer: 'bulevar',
          aliases: [],
          clue: 'Avenida ancha y generalmente arbolada que atraviesa una ciudad.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'catálogo',
          aliases: [],
          clue: 'Lista ordenada de productos, obras o servicios que ofrece una empresa o un museo.'
        },
        {
          matchType: 'starts',
          answer: 'cosecha',
          aliases: [],
          clue: 'Conjunto de frutos o cereales que se recogen de la tierra en la época en que están maduros.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'descuento',
          aliases: ['rebaja'],
          clue: 'Cantidad que se resta del precio original de un artículo en una oferta o promoción.'
        },
        {
          matchType: 'starts',
          answer: 'documental',
          aliases: [],
          clue: 'Película o programa audiovisual basado en hechos reales con fines informativos o educativos.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'equipaje',
          aliases: [],
          clue: 'Conjunto de maletas, bolsos y pertenencias que lleva una persona en un viaje.'
        },
        {
          matchType: 'starts',
          answer: 'estreno',
          aliases: [],
          clue: 'Primera proyección pública de una película o primera representación de una obra teatral.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'factura',
          aliases: [],
          clue: 'Documento detallado que justifica una compra o servicio e indica el importe a pagar.'
        },
        {
          matchType: 'starts',
          answer: 'fachada',
          aliases: [],
          clue: 'Parte exterior delantera de un edificio que da generalmente a la calle.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gastronomía',
          aliases: [],
          clue: 'Arte y conjunto de conocimientos relacionados con la preparación y disfrute de la buena cocina.'
        },
        {
          matchType: 'starts',
          answer: 'garantía',
          aliases: [],
          clue: 'Compromiso del fabricante o vendedor de reparar o sustituir un producto si falla durante un plazo.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hipoteca',
          aliases: [],
          clue: 'Préstamo a largo plazo destinado habitualmente a la compra de una vivienda que queda como respaldo.'
        },
        {
          matchType: 'starts',
          answer: 'huésped',
          aliases: ['huéspedes'],
          clue: 'Persona que se aloja temporalmente en un hotel o en la casa de alguien.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'itinerario',
          aliases: [],
          clue: 'Ruta planificada con las paradas y horarios previstos para realizar un viaje.'
        },
        {
          matchType: 'starts',
          answer: 'inflación',
          aliases: [],
          clue: 'Aumento generalizado y sostenido de los precios de bienes y servicios en una economía.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jubilación',
          aliases: [],
          clue: 'Retiro de la vida laboral activa al alcanzar determinada edad para percibir una pensión.'
        },
        {
          matchType: 'starts',
          answer: 'jornada',
          aliases: [],
          clue: 'Duración del trabajo diario de una persona o cada fecha de competición en una liga.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'karaoke',
          aliases: [],
          clue: 'Entretenimiento originario de Japón que consiste en cantar siguiendo la letra de una canción en pantalla.'
        },
        {
          matchType: 'starts',
          answer: 'kiosco',
          aliases: ['quiosco'],
          clue: 'Pequeño puesto situado en la vía pública donde suelen venderse periódicos, revistas y golosinas.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'licencia',
          aliases: [],
          clue: 'Permiso oficial que autoriza a ejercer una actividad, conducir un vehículo o usar un programa.'
        },
        {
          matchType: 'starts',
          answer: 'litoral',
          aliases: [],
          clue: 'Franja de terreno situada junto a la costa del mar o del océano.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'maratón',
          aliases: [],
          clue: 'Carrera atlética de larga distancia cuyo recorrido oficial es de cuarenta y dos kilómetros y ciento noventa y cinco metros.'
        },
        {
          matchType: 'starts',
          answer: 'mirador',
          aliases: [],
          clue: 'Lugar elevado y acondicionado desde el cual se contempla un paisaje amplio.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nómina',
          aliases: [],
          clue: 'Recibo mensual que detalla el salario y las deducciones de un trabajador.'
        },
        {
          matchType: 'starts',
          answer: 'naufragio',
          aliases: [],
          clue: 'Hundimiento o pérdida de una embarcación en el mar a causa de una tormenta o accidente.'
        }
      ],
      'Ñ': [
        {
          matchType: 'contains',
          answer: 'contraseña',
          aliases: [],
          clue: 'Clave secreta de letras, números o símbolos usada para acceder a una cuenta digital.'
        },
        {
          matchType: 'contains',
          answer: 'campaña',
          aliases: [],
          clue: 'Conjunto organizado de acciones publicitarias, electorales o solidarias con un objetivo común.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'orquesta',
          aliases: [],
          clue: 'Agrupación numerosa de músicos que interpretan piezas sinfónicas bajo la batuta de un director.'
        },
        {
          matchType: 'starts',
          answer: 'oferta',
          aliases: [],
          clue: 'Propuesta comercial temporal con un precio reducido o condiciones ventajosas.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'pasaporte',
          aliases: [],
          clue: 'Documento oficial indispensable para viajar a la mayoría de los países extranjeros.'
        },
        {
          matchType: 'starts',
          answer: 'presupuesto',
          aliases: [],
          clue: 'Cálculo anticipado de los ingresos y gastos previstos para un proyecto o periodo.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quincena',
          aliases: [],
          clue: 'Periodo de tiempo equivalente a quince días, muy habitual en vacaciones de verano.'
        },
        {
          matchType: 'contains',
          answer: 'alquiler',
          aliases: [],
          clue: 'Acuerdo por el que se paga una cuota periódica para usar una vivienda o vehículo temporalmente.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'receta',
          aliases: [],
          clue: 'Lista de ingredientes e instrucciones para cocinar un plato, o prescripción escrita por un médico.'
        },
        {
          matchType: 'starts',
          answer: 'rutina',
          aliases: [],
          clue: 'Costumbre o secuencia de hábitos que repetimos de forma regular casi todos los días.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'subasta',
          aliases: [],
          clue: 'Venta pública en la que un bien se adjudica a la persona que ofrece la puja más alta.'
        },
        {
          matchType: 'starts',
          answer: 'senderismo',
          aliases: [],
          clue: 'Actividad deportiva y recreativa que consiste en caminar por rutas señalizadas en la naturaleza.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'temporada',
          aliases: [],
          clue: 'Conjunto de episodios de una serie o periodo del año en que se practica cierta actividad.'
        },
        {
          matchType: 'starts',
          answer: 'tertulia',
          aliases: [],
          clue: 'Reunión informal de personas que conversan y debaten sobre actualidad, libros o cultura.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'urbanización',
          aliases: [],
          clue: 'Conjunto residencial planificado con viviendas, calles y zonas comunes.'
        },
        {
          matchType: 'starts',
          answer: 'urgencia',
          aliases: ['urgencias'],
          clue: 'Situación que requiere atención médica o solución inmediata sin esperar turno ordinario.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vendimia',
          aliases: [],
          clue: 'Recolección anual de la uva destinada a la elaboración del vino.'
        },
        {
          matchType: 'starts',
          answer: 'vitamina',
          aliases: ['vitaminas'],
          clue: 'Nutriente esencial presente en frutas y verduras necesario en pequeñas cantidades para la salud.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'western',
          aliases: [],
          clue: 'Género cinematográfico ambientado en el lejano oeste estadounidense con vaqueros y diligencias.'
        },
        {
          matchType: 'contains',
          answer: 'software',
          aliases: [],
          clue: 'Conjunto de programas e instrucciones lógicas que permiten funcionar a un ordenador o teléfono.'
        }
      ],
      X: [
        {
          matchType: 'contains',
          answer: 'exposición',
          aliases: [],
          clue: 'Muestra temporal de obras de arte, fotografías o piezas históricas abierta al público en una galería.'
        },
        {
          matchType: 'contains',
          answer: 'reflexión',
          aliases: [],
          clue: 'Pensamiento atento y pausado sobre un tema antes de tomar una decisión.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yoga',
          aliases: [],
          clue: 'Disciplina física y mental originaria de la India que combina posturas, respiración y meditación.'
        },
        {
          matchType: 'contains',
          answer: 'desayuno',
          aliases: [],
          clue: 'Primera comida del día que se toma por la mañana tras despertarse.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zapping',
          aliases: [],
          clue: 'Costumbre de cambiar continuamente de canal de televisión con el mando a distancia.'
        },
        {
          matchType: 'starts',
          answer: 'zarzuela',
          aliases: [],
          clue: 'Género musical escénico tradicional de España que alterna partes cantadas y diálogos hablados.'
        }
      ]
    },

    'adult-medium': {
      A: [
        {
          matchType: 'starts',
          answer: 'altruismo',
          aliases: [],
          clue: 'Diligencia en procurar el bien ajeno de manera desinteresada, incluso a costa del propio.'
        },
        {
          matchType: 'starts',
          answer: 'acueducto',
          aliases: [],
          clue: 'Obra de ingeniería, célebre en la arquitectura romana como la de Segovia, diseñada para transportar agua.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'barroco',
          aliases: [],
          clue: 'Movimiento artístico y cultural del siglo diecisiete caracterizado por la ornamentación abundante y el contraste.'
        },
        {
          matchType: 'starts',
          answer: 'burocracia',
          aliases: [],
          clue: 'Organización administrativa regulada por normas y trámites que a menudo resulta lenta o excesiva.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'caligrafía',
          aliases: [],
          clue: 'Arte de escribir con letra bella y estilizada siguiendo determinados cánones.'
        },
        {
          matchType: 'starts',
          answer: 'coyuntura',
          aliases: [],
          clue: 'Combinación de factores y circunstancias económicas o políticas que definen una situación momentánea.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'diáspora',
          aliases: [],
          clue: 'Dispersión de grupos humanos que abandonan su lugar de origen y se establecen en distintos países.'
        },
        {
          matchType: 'starts',
          answer: 'dilema',
          aliases: [],
          clue: 'Situación difícil en la que es preciso elegir entre dos alternativas igualmente complejas.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'efímero',
          aliases: ['efímera'],
          clue: 'Adjetivo que describe algo pasajero y de muy corta duración.'
        },
        {
          matchType: 'starts',
          answer: 'empatía',
          aliases: [],
          clue: 'Capacidad psicológica de ponerse en el lugar de otra persona y comprender sus sentimientos.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'filantropía',
          aliases: [],
          clue: 'Amor al género humano que se manifiesta mediante donaciones y obras benéficas desinteresadas.'
        },
        {
          matchType: 'starts',
          answer: 'feudalismo',
          aliases: [],
          clue: 'Sistema político, económico y social predominante en Europa durante la Edad Media basado en el vasallaje.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gremio',
          aliases: [],
          clue: 'Corporación medieval de artesanos de un mismo oficio o conjunto de personas con igual profesión.'
        },
        {
          matchType: 'starts',
          answer: 'geopolítica',
          aliases: [],
          clue: 'Disciplina que analiza cómo la geografía influye en la política y las relaciones internacionales.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hegemonía',
          aliases: [],
          clue: 'Supremacía política, cultural o económica que un Estado o grupo ejerce sobre otros.'
        },
        {
          matchType: 'starts',
          answer: 'hipérbole',
          aliases: [],
          clue: 'Figura retórica que consiste en exagerar desmesuradamente una cualidad o un hecho.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'iconografía',
          aliases: [],
          clue: 'Descripción y estudio del conjunto de imágenes, retratos y símbolos propios de una época o tema.'
        },
        {
          matchType: 'starts',
          answer: 'idiosincrasia',
          aliases: [],
          clue: 'Conjunto de rasgos, temperamento y carácter distintivos de un individuo o de una colectividad.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jerarquía',
          aliases: [],
          clue: 'Organización de personas o elementos en distintos niveles de autoridad o importancia.'
        },
        {
          matchType: 'starts',
          answer: 'jerga',
          aliases: [],
          clue: 'Lenguaje especial y familiar que utilizan entre sí los miembros de una profesión o grupo social.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kafkaesco',
          aliases: ['kafkaesca', 'kafkiano', 'kafkiana'],
          clue: 'Adjetivo derivado de un escritor checo que califica una situación absurda, laberíntica y angustiosa.'
        },
        {
          matchType: 'starts',
          answer: 'kermés',
          aliases: ['kermese'],
          clue: 'Fiesta popular al aire libre con puestos de juegos, música y rifas, a menudo con fin benéfico.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'latifundio',
          aliases: [],
          clue: 'Finca rústica o explotación agraria de muy gran extensión perteneciente a un solo propietario.'
        },
        {
          matchType: 'starts',
          answer: 'liturgia',
          aliases: [],
          clue: 'Orden y conjunto de ritos establecidos para celebrar ceremonias religiosas o actos solemnes.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'mecenas',
          aliases: [],
          clue: 'Persona acaudalada o institución que patrocina y protege a artistas, escritores o científicos.'
        },
        {
          matchType: 'starts',
          answer: 'monopolio',
          aliases: [],
          clue: 'Situación de mercado en la que una única empresa controla toda la oferta de un bien o servicio.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nepotismo',
          aliases: [],
          clue: 'Preferencia desmedida que algunos gobernantes o directivos conceden a familiares o amigos para cargos públicos.'
        },
        {
          matchType: 'starts',
          answer: 'nostalgia',
          aliases: [],
          clue: 'Sentimiento melancólico provocado por el recuerdo de un tiempo pasado o de la tierra lejana.'
        }
      ],
      'Ñ': [
        {
          matchType: 'contains',
          answer: 'añoranza',
          aliases: [],
          clue: 'Sentimiento de pena o tristeza al recordar a alguien o algo querido que está ausente.'
        },
        {
          matchType: 'contains',
          answer: 'hazaña',
          aliases: [],
          clue: 'Acción valerosa, extraordinaria y digna de ser recordada en la historia.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'oligarquía',
          aliases: [],
          clue: 'Forma de gobierno en la que el poder político se concentra en un grupo reducido de personas privilegiadas.'
        },
        {
          matchType: 'starts',
          answer: 'oratoria',
          aliases: [],
          clue: 'Arte de hablar en público con elocuencia para informar, emocionar o persuadir a un auditorio.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'paradigma',
          aliases: [],
          clue: 'Modelo o patrón teórico aceptado por una comunidad científica durante una época determinada.'
        },
        {
          matchType: 'starts',
          answer: 'pragmatismo',
          aliases: [],
          clue: 'Actitud práctica que valora las ideas principalmente por sus resultados concretos y utilidad.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quimera',
          aliases: [],
          clue: 'Ilusión o proyecto fantástico que la imaginación concibe como posible pero resulta inalcanzable.'
        },
        {
          matchType: 'contains',
          answer: 'alquimia',
          aliases: [],
          clue: 'Antigua práctica protocientífica que buscaba transmutar metales en oro y hallar el elixir de la vida.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'resiliencia',
          aliases: [],
          clue: 'Capacidad de las personas para adaptarse y sobreponerse con fortaleza ante situaciones adversas.'
        },
        {
          matchType: 'starts',
          answer: 'retórica',
          aliases: [],
          clue: 'Disciplina que estudia los recursos expresivos y argumentativos para embellecer y hacer eficaz el discurso.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sarcasmo',
          aliases: [],
          clue: 'Burla mordaz y cruel expresada con ironía hiriente.'
        },
        {
          matchType: 'starts',
          answer: 'soberanía',
          aliases: [],
          clue: 'Autoridad política suprema e independiente que reside en un Estado o en su pueblo.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tautología',
          aliases: [],
          clue: 'Repetición innecesaria de un mismo pensamiento expresado con palabras distintas.'
        },
        {
          matchType: 'starts',
          answer: 'tragedia',
          aliases: [],
          clue: 'Género teatral nacido en la antigua Grecia protagonizado por personajes sometidos a un destino funesto.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'unanimidad',
          aliases: [],
          clue: 'Acuerdo completo de todas las personas que participan en una votación o deliberación.'
        },
        {
          matchType: 'starts',
          answer: 'usura',
          aliases: [],
          clue: 'Cobro de intereses desproporcionados y abusivos por un préstamo de dinero.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'verosímil',
          aliases: [],
          clue: 'Adjetivo que indica que un relato o argumento tiene apariencia de verdadero y resulta creíble.'
        },
        {
          matchType: 'starts',
          answer: 'vicisitud',
          aliases: ['vicisitudes'],
          clue: 'Alternancia de sucesos prósperos y adversos a lo largo de la vida o de una empresa.'
        }
      ],
      W: [
        {
          matchType: 'contains',
          answer: 'newton',
          aliases: ['isaac newton'],
          clue: 'Apellido del físico inglés que formuló las leyes del movimiento y la gravitación universal.'
        },
        {
          matchType: 'contains',
          answer: 'taiwán',
          aliases: ['taiwan'],
          clue: 'Isla asiática situada frente a la costa sureste de China cuya capital es Taipéi.'
        }
      ],
      X: [
        {
          matchType: 'contains',
          answer: 'exilio',
          aliases: [],
          clue: 'Expulsión o salida forzosa de una persona de su propio país por motivos políticos.'
        },
        {
          matchType: 'contains',
          answer: 'ortodoxo',
          aliases: ['ortodoxa'],
          clue: 'Conforme con la doctrina tradicional o con las normas establecidas por una escuela o religión.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yermo',
          aliases: ['yerma'],
          clue: 'Terreno inhabitado, estéril e incultivado; también título de una célebre obra de Federico García Lorca.'
        },
        {
          matchType: 'contains',
          answer: 'mayéutica',
          aliases: [],
          clue: 'Método filosófico de Sócrates basado en formular preguntas para que el interlocutor descubra la verdad.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zaguán',
          aliases: [],
          clue: 'Espacio cubierto situado inmediatamente detrás de la puerta principal de entrada de una casa tradicional.'
        },
        {
          matchType: 'starts',
          answer: 'zócalo',
          aliases: [],
          clue: 'Franja inferior de una pared o basamento arquitectónico sobre el que descansa una columna o monumento.'
        }
      ]
    },

    'adult-hard': {
      A: [
        {
          matchType: 'starts',
          answer: 'anacronismo',
          aliases: [],
          clue: 'Error consistente en situar un hecho, objeto o costumbre en una época histórica a la que no corresponde.'
        },
        {
          matchType: 'starts',
          answer: 'ataraxia',
          aliases: [],
          clue: 'Estado de imperturbabilidad y serenidad absoluta del ánimo defendido por epicúreos y estoicos.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'bálsamo',
          aliases: [],
          clue: 'Sustancia aromática resinosa utilizada como ungüento curativo o, en sentido figurado, gran consuelo.'
        },
        {
          matchType: 'starts',
          answer: 'bizantino',
          aliases: ['bizantina'],
          clue: 'Adjetivo que, aplicado a una discusión, alude a un debate estéril, minucioso y sin utilidad práctica.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'claroscuro',
          aliases: [],
          clue: 'Técnica pictórica llevada a la cumbre por Caravaggio basada en el contraste dramático entre luces y sombras.'
        },
        {
          matchType: 'starts',
          answer: 'catarsis',
          aliases: [],
          clue: 'Efecto purificador y liberador de las pasiones que, según Aristóteles, produce la tragedia en el espectador.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'deontología',
          aliases: [],
          clue: 'Parte de la ética que trata de los deberes y principios morales que regulan una profesión.'
        },
        {
          matchType: 'starts',
          answer: 'diatriba',
          aliases: [],
          clue: 'Discurso o escrito violento e injurioso dirigido contra una persona o una idea.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'epistemología',
          aliases: [],
          clue: 'Rama de la filosofía que estudia los fundamentos, límites y validez del conocimiento científico.'
        },
        {
          matchType: 'starts',
          answer: 'estólido',
          aliases: ['estólida'],
          clue: 'Adjetivo culto que significa falto de razón y discurso.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'falacia',
          aliases: [],
          clue: 'Razonamiento aparentemente válido que encierra un engaño lógico o error de argumentación.'
        },
        {
          matchType: 'starts',
          answer: 'flemático',
          aliases: ['flemática'],
          clue: 'Persona de temperamento sereno, frío y pausado que difícilmente pierde la calma.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gnoseología',
          aliases: [],
          clue: 'Teoría filosófica general dedicada a analizar el origen y la naturaleza del conocimiento humano.'
        },
        {
          matchType: 'starts',
          answer: 'gregario',
          aliases: ['gregaria'],
          clue: 'Que vive en rebaño o tiende a seguir las ideas e iniciativas de la mayoría sin criterio propio.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hermenéutica',
          aliases: [],
          clue: 'Arte y disciplina filosófica centrada en la interpretación rigurosa de textos antiguos, jurídicos o sagrados.'
        },
        {
          matchType: 'starts',
          answer: 'heurística',
          aliases: ['heurístico'],
          clue: 'Técnica o método práctico de indagación orientado a descubrir soluciones mediante la exploración.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'inconmensurable',
          aliases: [],
          clue: 'Tan enorme o desmedido que no puede medirse ni compararse con una unidad común.'
        },
        {
          matchType: 'starts',
          answer: 'inefable',
          aliases: [],
          clue: 'Adjetivo que califica aquello tan intenso o sublime que no puede explicarse con palabras.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jactancia',
          aliases: [],
          clue: 'Alabanza propia, desordenada y presuntuosa de los méritos o hazañas personales.'
        },
        {
          matchType: 'starts',
          answer: 'jenízaro',
          aliases: ['jenízaros'],
          clue: 'Soldado de infantería de élite que integraba la guardia imperial del sultán en el Imperio otomano.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kitsch',
          aliases: [],
          clue: 'Estética artística considerada cursi, pretenciosa o de mal gusto por imitar estilos nobles con exceso.'
        },
        {
          matchType: 'starts',
          answer: 'kantiano',
          aliases: ['kantiana'],
          clue: 'Perteneciente o relativo a la filosofía crítica del pensador prusiano autor del imperativo categórico.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'lacónico',
          aliases: ['lacónica'],
          clue: 'Breve, conciso y compendioso al hablar o escribir, en referencia a los antiguos habitantes de Esparta.'
        },
        {
          matchType: 'starts',
          answer: 'lisonja',
          aliases: [],
          clue: 'Alabanza afectada y halagadora que se dirige a alguien para ganarse su favor.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'maniqueísmo',
          aliases: [],
          clue: 'Tendencia a reducir una realidad compleja a una oposición absoluta entre el bien y el mal.'
        },
        {
          matchType: 'starts',
          answer: 'moratoria',
          aliases: [],
          clue: 'Plazo adicional o suspensión temporal concedida para cumplir una obligación o deuda.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nihilismo',
          aliases: [],
          clue: 'Corriente filosófica que niega la existencia de valores morales absolutos o de un sentido trascendente.'
        },
        {
          matchType: 'starts',
          answer: 'numismática',
          aliases: [],
          clue: 'Ciencia auxiliar de la historia dedicada al estudio y coleccionismo de monedas y medallas antiguas.'
        }
      ],
      'Ñ': [
        {
          matchType: 'contains',
          answer: 'escaño',
          aliases: [],
          clue: 'Asiento que ocupa cada parlamentario en una cámara legislativa y, por extensión, su cargo electo.'
        },
        {
          matchType: 'contains',
          answer: 'acuñar',
          aliases: ['acuñación'],
          clue: 'Imprimir y sellar una pieza de metal para hacer moneda o introducir una nueva expresión en el idioma.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'oxímoron',
          aliases: ['oximoron'],
          clue: 'Figura literaria que combina en una misma expresión dos términos de significado opuesto, como silencio atronador.'
        },
        {
          matchType: 'starts',
          answer: 'ostracismo',
          aliases: [],
          clue: 'Aislamiento voluntario o forzoso de la vida pública, originado en el destierro político de la antigua Atenas.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'palimpsesto',
          aliases: [],
          clue: 'Manuscrito antiguo que conserva huellas de una escritura anterior borrada para volver a escribir encima.'
        },
        {
          matchType: 'starts',
          answer: 'panegírico',
          aliases: [],
          clue: 'Discurso o sermón solemne pronunciado en alabanza encendida de una persona.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quiasmo',
          aliases: [],
          clue: 'Figura retórica consistente en disponer dos pares de términos en orden inverso o cruzado.'
        },
        {
          matchType: 'contains',
          answer: 'soliloquio',
          aliases: [],
          clue: 'Discurso o reflexión que una persona mantiene consigo misma en voz alta, frecuente en el teatro clásico.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'reticencia',
          aliases: [],
          clue: 'Desconfianza o reserva al expresar algo dejando entrever más de lo que se dice explícitamente.'
        },
        {
          matchType: 'starts',
          answer: 'remembranza',
          aliases: [],
          clue: 'Recuerdo vivo y evocador de un acontecimiento o tiempo pasado.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sinécdoque',
          aliases: [],
          clue: 'Tropo que designa un todo con el nombre de una de sus partes, o viceversa, como decir cien cabezas de ganado.'
        },
        {
          matchType: 'starts',
          answer: 'solipsismo',
          aliases: [],
          clue: 'Postura filosófica radical según la cual el sujeto solo puede tener certeza de su propia existencia mental.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'taimado',
          aliases: ['taimada'],
          clue: 'Adjetivo que describe a alguien astuto, bellaco y disimulado.'
        },
        {
          matchType: 'starts',
          answer: 'truculento',
          aliases: ['truculenta'],
          clue: 'Que sobresalta o impresiona por su crueldad, violencia o carácter macabro.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'ucronía',
          aliases: [],
          clue: 'Reconstrucción histórica imaginaria que especula cómo habría sido el mundo si un hecho pasado hubiera cambiado.'
        },
        {
          matchType: 'starts',
          answer: 'ultimátum',
          aliases: [],
          clue: 'Resolución definitiva y perentoria comunicada por escrito con plazo límite antes de romper negociaciones.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'verborrea',
          aliases: [],
          clue: 'Verbosidad excesiva e incontenible con abundancia de palabras y escasez de ideas.'
        },
        {
          matchType: 'starts',
          answer: 'vituperio',
          aliases: [],
          clue: 'Baldón, censura severa o expresión de desprecio dirigida contra alguien.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'wagneriano',
          aliases: ['wagneriana'],
          clue: 'Relativo a la grandiosa estética operística del compositor alemán autor de El anillo del nibelungo.'
        },
        {
          matchType: 'contains',
          answer: 'orwelliano',
          aliases: ['orwelliana'],
          clue: 'Adjetivo que alude a una sociedad totalitaria de vigilancia extrema inspirada en la novela Mil novecientos ochenta y cuatro.'
        }
      ],
      X: [
        {
          matchType: 'contains',
          answer: 'exégesis',
          aliases: ['exegesis'],
          clue: 'Explicación o interpretación crítica y pormenorizada de un texto, especialmente bíblico o filosófico.'
        },
        {
          matchType: 'starts',
          answer: 'xenofilia',
          aliases: [],
          clue: 'Simpatía, admiración o aprecio especial hacia lo extranjero y otras culturas.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yuxtaposición',
          aliases: ['yuxtaponer'],
          clue: 'Colocación de dos elementos o proposiciones uno junto a otro sin nexo gramatical intermedio.'
        },
        {
          matchType: 'contains',
          answer: 'disyuntiva',
          aliases: [],
          clue: 'Alternativa entre dos opciones excluyentes entre las cuales resulta forzoso elegir una.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zozobra',
          aliases: [],
          clue: 'Inquietud, aflicción y desasosiego del ánimo que no deja sosegar, o peligro inminente de hundirse un barco.'
        },
        {
          matchType: 'starts',
          answer: 'zalamero',
          aliases: ['zalamera'],
          clue: 'Que hace demostraciones exageradas y empalagosas de cariño o adulación para conseguir algo.'
        }
      ]
    }
  };

  const QUESTION_BANKS = {
    es: QUESTION_BANK,
    en: {}
  };

  function getQuestionBank(lang) {
    return QUESTION_BANKS[normalizeLang(lang)];
  }

  function assignQuestionIds(lang) {
    const resolved = normalizeLang(lang);
    const bank = QUESTION_BANKS[resolved];
    const idPrefix = resolved === 'en' ? 'en:' : '';
    Object.keys(bank).forEach((bracket) => {
      const lettersObj = bank[bracket];
      Object.keys(lettersObj).forEach((letter) => {
        lettersObj[letter].forEach((item, idx) => {
          item.letter = letter;
          item.bracket = bracket;
          item.lang = resolved;
          item.id = idPrefix + bracket + ':' + letter + ':' + idx;
        });
      });
    });
  }

  assignQuestionIds('es');

  function addQuestions(extraBank, lang) {
    if (!extraBank || typeof extraBank !== 'object') return;
    const resolved = normalizeLang(lang);
    const targetBank = QUESTION_BANKS[resolved];
    Object.keys(extraBank).forEach((bracket) => {
      if (!targetBank[bracket]) targetBank[bracket] = {};
      const lettersObj = extraBank[bracket];
      Object.keys(lettersObj).forEach((letter) => {
        if (!Array.isArray(targetBank[bracket][letter])) {
          targetBank[bracket][letter] = [];
        }
        const items = Array.isArray(lettersObj[letter]) ? lettersObj[letter] : [];
        items.forEach((item) => {
          targetBank[bracket][letter].push(item);
        });
      });
    });
    assignQuestionIds(resolved);
  }

  function pickRandom(items, rng) {
    const randomFn = typeof rng === 'function' ? rng : Math.random;
    const index = Math.floor(randomFn() * items.length);
    return items[Math.min(index, items.length - 1)];
  }

  /**
   * Builds a player's independent wheel strictly using questions from that player's age or adult difficulty bracket.
   * Accepts either a player config ({ type, age, adultLevel }) or a numeric age.
   * Avoids question IDs in `excludeIds` (e.g. opponent's questions or recently played match) when alternatives exist.
   */
  function buildPlayerWheel(playerOrAge, options, excludeIds, rng) {
    const opts = options || {};
    const lang = normalizeLang(opts.lang);
    const bracket = getQuestionBracket(playerOrAge);
    const letters = getWheelLetters(playerOrAge, opts);
    const bank = QUESTION_BANKS[lang][bracket] || {};
    const used = excludeIds instanceof Set ? excludeIds : new Set(Array.isArray(excludeIds) ? excludeIds : []);

    return letters.map((letter) => {
      const pool = bank[letter] || [];
      const unusedPool = pool.filter((q) => !used.has(q.id));
      const chosen = pickRandom(unusedPool.length > 0 ? unusedPool : pool, rng);
      used.add(chosen.id);
      return {
        letter: letter,
        status: 'pending', // 'pending' | 'passed' | 'correct' | 'wrong'
        question: {
          id: chosen.id,
          lang: chosen.lang || lang,
          letter: chosen.letter,
          bracket: chosen.bracket,
          matchType: chosen.matchType,
          answer: chosen.answer,
          aliases: chosen.aliases ? chosen.aliases.slice() : [],
          clue: chosen.clue
        },
        userTranscript: ''
      };
    });
  }

  const api = {
    ALPHABET_FULL,
    ALPHABET_NO_NYE,
    ALPHABET_EN,
    HARD_LETTERS_YOUNGER,
    HARD_LETTERS_YOUNGER_BY_LANG,
    SIMPLIFY_MAX_AGE,
    ADULT_LEVELS,
    SUPPORTED_LANGS,
    QUESTION_BANK,
    QUESTION_BANKS,
    normalizeLang,
    getAlphabet,
    getHardLettersYounger,
    getQuestionBank,
    addQuestions,
    getAgeBracket,
    getQuestionBracket,
    getWheelLetters,
    buildPlayerWheel
  };

  global.RoscoKids = global.RoscoKids || {};
  global.RoscoKids.Questions = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
    const extraModules = [
      { path: './questions-extra.js', lang: 'es' },
      { path: './bank/kids-4-6.js', lang: 'es' },
      { path: './bank/kids-7-9.js', lang: 'es' },
      { path: './bank/kids-10-12.js', lang: 'es' },
      { path: './bank/kids-13-plus.js', lang: 'es' },
      { path: './bank/adult-easy.js', lang: 'es' },
      { path: './bank/adult-medium.js', lang: 'es' },
      { path: './bank/adult-hard.js', lang: 'es' },
      { path: './bank/en/kids-4-6.js', lang: 'en' },
      { path: './bank/en/kids-7-9.js', lang: 'en' },
      { path: './bank/en/kids-10-12.js', lang: 'en' },
      { path: './bank/en/kids-13-plus.js', lang: 'en' },
      { path: './bank/en/adult-easy.js', lang: 'en' },
      { path: './bank/en/adult-medium.js', lang: 'en' },
      { path: './bank/en/adult-hard.js', lang: 'en' }
    ];
    extraModules.forEach((entry) => {
      try {
        const extraBank = require(entry.path);
        if (extraBank && typeof extraBank === 'object') {
          addQuestions(extraBank, entry.lang);
        }
      } catch (_err) {
        // Optional expansion module not present
      }
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);

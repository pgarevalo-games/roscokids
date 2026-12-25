(function (global) {
  'use strict';

  const BANK_DATA = {
    '13+': {
      A: [
        {
          matchType: 'starts',
          answer: 'aceleración',
          aliases: [],
          clue: 'Magnitud física que mide la variación de la velocidad de un cuerpo por unidad de tiempo.'
        },
        {
          matchType: 'starts',
          answer: 'aminoácido',
          aliases: ['aminoácidos'],
          clue: 'Molécula orgánica que se une en largas cadenas para formar las proteínas de los seres vivos.'
        },
        {
          matchType: 'starts',
          answer: 'anarquía',
          aliases: [],
          clue: 'Ausencia de poder público o corriente política que propone una sociedad sin Estado ni autoridad impuesta.'
        },
        {
          matchType: 'starts',
          answer: 'antropología',
          aliases: [],
          clue: 'Ciencia que estudia al ser humano en sus aspectos biológicos, culturales y sociales a lo largo de la historia.'
        },
        {
          matchType: 'starts',
          answer: 'arquitectura',
          aliases: [],
          clue: 'Arte y técnica de proyectar, diseñar y construir edificios y espacios habitables.'
        },
        {
          matchType: 'starts',
          answer: 'aliteración',
          aliases: [],
          clue: 'Figura retórica que consiste en repetir deliberadamente uno o varios sonidos en palabras cercanas de un verso o frase.'
        },
        {
          matchType: 'starts',
          answer: 'anticuerpo',
          aliases: ['anticuerpos'],
          clue: 'Proteína producida por el sistema inmunitario para identificar y neutralizar sustancias extrañas como bacterias o virus.'
        },
        {
          matchType: 'starts',
          answer: 'archipiélago',
          aliases: [],
          clue: 'Conjunto relativamente numeroso de islas agrupadas en una misma zona del mar u océano.'
        },
        {
          matchType: 'starts',
          answer: 'atmósfera',
          aliases: [],
          clue: 'Capa gaseosa que envuelve un planeta y que en la Tierra protege la vida y regula la temperatura.'
        },
        {
          matchType: 'starts',
          answer: 'absolutismo',
          aliases: [],
          clue: 'Sistema político europeo de los siglos diecisiete y dieciocho en el que el monarca concentraba todos los poderes del Estado.'
        },
        {
          matchType: 'starts',
          answer: 'amplitud',
          aliases: [],
          clue: 'Distancia máxima que alcanza una onda desde su posición de equilibrio hasta su cresta o su valle.'
        },
        {
          matchType: 'starts',
          answer: 'alelo',
          aliases: ['alelos'],
          clue: 'Cada una de las distintas variantes o formas alternativas que puede presentar un mismo gen.'
        },
        {
          matchType: 'starts',
          answer: 'acrópolis',
          aliases: [],
          clue: 'Parte más alta y fortificada de las antiguas ciudades griegas, famosa por albergar el Partenón en Atenas.'
        },
        {
          matchType: 'starts',
          answer: 'álgebra',
          aliases: [],
          clue: 'Rama de las matemáticas que emplea letras y símbolos para representar cantidades y resolver ecuaciones.'
        },
        {
          matchType: 'starts',
          answer: 'ácido',
          aliases: ['ácidos'],
          clue: 'Sustancia química de sabor agrio que en disolución acuosa libera iones de hidrógeno y enrojece el papel tornasol.'
        },
        {
          matchType: 'starts',
          answer: 'alegoría',
          aliases: [],
          clue: 'Recurso literario o artístico que representa una idea abstracta mediante una sucesión de imágenes simbólicas, como la caverna de Platón.'
        }
      ],

      B: [
        {
          matchType: 'starts',
          answer: 'barroco',
          aliases: [],
          clue: 'Movimiento cultural y artístico del siglo diecisiete caracterizado por la ornamentación abundante, el contraste y el dramatismo.'
        },
        {
          matchType: 'starts',
          answer: 'biosfera',
          aliases: ['biósfera'],
          clue: 'Conjunto de todas las zonas del planeta Tierra donde existe y se desarrolla la vida.'
        },
        {
          matchType: 'starts',
          answer: 'botánica',
          aliases: [],
          clue: 'Rama de la biología dedicada al estudio científico de las plantas, las algas y sus ciclos vitales.'
        },
        {
          matchType: 'starts',
          answer: 'bisectriz',
          aliases: [],
          clue: 'Semirrecta que parte del vértice de un ángulo y lo divide en dos ángulos exactamente iguales.'
        },
        {
          matchType: 'starts',
          answer: 'burocracia',
          aliases: [],
          clue: 'Conjunto de funcionarios y trámites administrativos que gestionan el funcionamiento del Estado o de una gran organización.'
        },
        {
          matchType: 'starts',
          answer: 'bicameral',
          aliases: [],
          clue: 'Sistema parlamentario dividido en dos cámaras legislativas diferenciadas, como el Congreso y el Senado.'
        },
        {
          matchType: 'starts',
          answer: 'biodegradable',
          aliases: [],
          clue: 'Material o sustancia que puede descomponerse de forma natural por la acción de microorganismos sin dejar residuos tóxicos duraderos.'
        },
        {
          matchType: 'starts',
          answer: 'bronce',
          aliases: [],
          clue: 'Aleación metálica de cobre y estaño que dio nombre a una importante edad de la Prehistoria.'
        },
        {
          matchType: 'starts',
          answer: 'bucle',
          aliases: [],
          clue: 'Estructura de programación que repite automáticamente un bloque de instrucciones mientras se cumple una condición.'
        },
        {
          matchType: 'starts',
          answer: 'biografía',
          aliases: [],
          clue: 'Relato escrito que narra de forma ordenada los hechos más importantes de la vida de una persona real.'
        },
        {
          matchType: 'starts',
          answer: 'biotecnología',
          aliases: [],
          clue: 'Aplicación de principios biológicos y organismos vivos para desarrollar productos útiles en medicina, agricultura o industria.'
        },
        {
          matchType: 'starts',
          answer: 'bizantino',
          aliases: ['bizantina'],
          clue: 'Relativo al Imperio romano de Oriente cuya capital fue Constantinopla, célebre por sus iglesias con cúpulas y mosaicos dorados.'
        },
        {
          matchType: 'starts',
          answer: 'bolchevique',
          aliases: ['bolcheviques'],
          clue: 'Miembro de la facción revolucionaria liderada por Lenin que tomó el poder en Rusia en octubre de mil novecientos diecisiete.'
        },
        {
          matchType: 'starts',
          answer: 'bóveda',
          aliases: [],
          clue: 'Cubierta arquitectónica de forma curva o arqueada que cierra el espacio superior entre muros o pilares.'
        },
        {
          matchType: 'starts',
          answer: 'balística',
          aliases: [],
          clue: 'Rama de la mecánica que estudia la trayectoria, la velocidad y el impacto de los proyectiles lanzados al espacio.'
        },
        {
          matchType: 'starts',
          answer: 'boicot',
          aliases: [],
          clue: 'Acción colectiva que consiste en dejar de comprar un producto o suspender relaciones con alguien como medida de protesta.'
        }
      ],

      C: [
        {
          matchType: 'starts',
          answer: 'clorofila',
          aliases: [],
          clue: 'Pigmento verde presente en plantas y algas que absorbe la luz solar necesaria para fabricar nutrientes.'
        },
        {
          matchType: 'starts',
          answer: 'covalente',
          aliases: [],
          clue: 'Tipo de enlace químico en el que dos átomos comparten uno o más pares de electrones.'
        },
        {
          matchType: 'starts',
          answer: 'capitalismo',
          aliases: [],
          clue: 'Sistema económico basado en la propiedad privada de los medios de producción y en el libre mercado.'
        },
        {
          matchType: 'starts',
          answer: 'cateto',
          aliases: ['catetos'],
          clue: 'Cada uno de los dos lados que forman el ángulo recto en un triángulo rectángulo.'
        },
        {
          matchType: 'starts',
          answer: 'citoplasma',
          aliases: [],
          clue: 'Región interna de la célula comprendida entre la membrana exterior y el núcleo, donde se hallan los orgánulos.'
        },
        {
          matchType: 'starts',
          answer: 'circuito',
          aliases: [],
          clue: 'Recorrido cerrado de materiales conductores por el que fluye una corriente eléctrica.'
        },
        {
          matchType: 'starts',
          answer: 'combustión',
          aliases: [],
          clue: 'Reacción química rápida entre una sustancia inflamable y el oxígeno que desprende calor y, con frecuencia, llamas.'
        },
        {
          matchType: 'starts',
          answer: 'convección',
          aliases: [],
          clue: 'Forma de transmisión del calor en líquidos y gases mediante el desplazamiento de corrientes de materia a distinta temperatura.'
        },
        {
          matchType: 'starts',
          answer: 'colonialismo',
          aliases: [],
          clue: 'Sistema político y económico por el cual una potencia extranjera domina y explota otro territorio y a su población.'
        },
        {
          matchType: 'starts',
          answer: 'cubismo',
          aliases: [],
          clue: 'Movimiento pictórico de principios del siglo veinte, impulsado por Picasso y Braque, que descompone la realidad en figuras geométricas.'
        },
        {
          matchType: 'starts',
          answer: 'compilador',
          aliases: [],
          clue: 'Programa informático que traduce código fuente escrito en un lenguaje de programación a instrucciones ejecutables por la máquina.'
        },
        {
          matchType: 'starts',
          answer: 'cloroplasto',
          aliases: ['cloroplastos'],
          clue: 'Orgánulo exclusivo de las células vegetales y las algas donde se lleva a cabo la transformación de luz solar en energía química.'
        },
        {
          matchType: 'starts',
          answer: 'censura',
          aliases: [],
          clue: 'Control oficial que prohíbe o suprime libros, noticias, películas u opiniones por motivos políticos, morales o religiosos.'
        },
        {
          matchType: 'starts',
          answer: 'crónica',
          aliases: [],
          clue: 'Narración histórica o periodística que relata acontecimientos reales siguiendo estrictamente su orden temporal.'
        },
        {
          matchType: 'starts',
          answer: 'corteza',
          aliases: [],
          clue: 'Capa rocosa más externa y delgada de la Tierra, dividida en una parte continental y otra oceánica.'
        },
        {
          matchType: 'starts',
          answer: 'criptografía',
          aliases: [],
          clue: 'Técnica matemática destinada a cifrar mensajes e información para que solo puedan leerlos quienes posean la clave.'
        }
      ],

      D: [
        {
          matchType: 'starts',
          answer: 'democracia',
          aliases: [],
          clue: 'Sistema de gobierno en el que la soberanía reside en el pueblo, que elige libremente a sus representantes.'
        },
        {
          matchType: 'starts',
          answer: 'derivada',
          aliases: [],
          clue: 'Concepto del cálculo matemático que mide la rapidez instantánea con la que cambia una función en un punto determinado.'
        },
        {
          matchType: 'starts',
          answer: 'dictadura',
          aliases: [],
          clue: 'Régimen político en el que una sola persona o un grupo reducido gobierna sin separación de poderes ni elecciones libres.'
        },
        {
          matchType: 'starts',
          answer: 'diptongo',
          aliases: [],
          clue: 'Unión de dos vocales que se pronuncian juntas dentro de una misma sílaba, como en cielo o causa.'
        },
        {
          matchType: 'starts',
          answer: 'disolución',
          aliases: [],
          clue: 'Mezcla homogénea formada por una sustancia en menor proporción dispersa de manera uniforme en un líquido u otro medio.'
        },
        {
          matchType: 'starts',
          answer: 'distopía',
          aliases: [],
          clue: 'Relato o sociedad imaginaria futura caracterizada por la opresión, la vigilancia extrema o el deterioro de la humanidad.'
        },
        {
          matchType: 'starts',
          answer: 'dinámica',
          aliases: [],
          clue: 'Parte de la física que estudia las causas del movimiento y la relación entre las fuerzas y los cuerpos.'
        },
        {
          matchType: 'starts',
          answer: 'decibelio',
          aliases: ['decibelios', 'decibel'],
          clue: 'Unidad logarítmica empleada para medir la intensidad o el nivel de volumen del sonido.'
        },
        {
          matchType: 'starts',
          answer: 'dorsal',
          aliases: ['dorsal oceánica'],
          clue: 'Gran cordillera submarina situada en el fondo de los océanos por donde aflora magma y se forma nueva corteza.'
        },
        {
          matchType: 'starts',
          answer: 'deforestación',
          aliases: [],
          clue: 'Pérdida masiva y prolongada de bosques y selvas provocada sobre todo por la tala indiscriminada o los incendios.'
        },
        {
          matchType: 'starts',
          answer: 'dogma',
          aliases: [],
          clue: 'Creencia o principio fundamental de una doctrina que se presenta como verdad indiscutible sin admitir crítica.'
        },
        {
          matchType: 'starts',
          answer: 'despotismo',
          aliases: [],
          clue: 'Forma de gobierno en la que el gobernante ejerce un poder absoluto de manera arbitraria, sin someterse a leyes.'
        },
        {
          matchType: 'starts',
          answer: 'delta',
          aliases: [],
          clue: 'Terreno triangular formado en la desembocadura de un río por los sedimentos que arrastra y deposita su corriente.'
        },
        {
          matchType: 'starts',
          answer: 'dendrita',
          aliases: ['dendritas'],
          clue: 'Prolongación ramificada y corta de una neurona cuya función es recibir impulsos nerviosos procedentes de otras células.'
        },
        {
          matchType: 'starts',
          answer: 'destilación',
          aliases: [],
          clue: 'Método físico para separar líquidos mezclados aprovechando que hierven a distintas temperaturas.'
        },
        {
          matchType: 'starts',
          answer: 'dramaturgia',
          aliases: [],
          clue: 'Arte y técnica de componer y estructurar obras destinadas a ser representadas en un escenario teatral.'
        }
      ],

      E: [
        {
          matchType: 'starts',
          answer: 'ecosistema',
          aliases: [],
          clue: 'Conjunto formado por los seres vivos de un lugar, el medio físico que habitan y las relaciones entre ellos.'
        },
        {
          matchType: 'starts',
          answer: 'ecuación',
          aliases: [],
          clue: 'Igualdad matemática entre dos expresiones que contiene una o más incógnitas cuyo valor se busca hallar.'
        },
        {
          matchType: 'starts',
          answer: 'electroimán',
          aliases: [],
          clue: 'Dispositivo que genera un campo magnético artificial al fluir corriente por una bobina enrollada alrededor de un núcleo de hierro.'
        },
        {
          matchType: 'starts',
          answer: 'elegía',
          aliases: [],
          clue: 'Composición poética de tono melancólico que expresa dolor y lamento, por lo general ante la muerte de alguien.'
        },
        {
          matchType: 'starts',
          answer: 'embrión',
          aliases: [],
          clue: 'Organismo multicelular en sus primeras etapas de desarrollo inmediatamente después de la fecundación.'
        },
        {
          matchType: 'starts',
          answer: 'empirismo',
          aliases: [],
          clue: 'Corriente filosófica moderna que sostiene que todo conocimiento humano procede fundamentalmente de la experiencia y los sentidos.'
        },
        {
          matchType: 'starts',
          answer: 'endotérmica',
          aliases: ['endotérmico'],
          clue: 'Reacción química que necesita absorber energía en forma de calor del entorno para poder producirse.'
        },
        {
          matchType: 'starts',
          answer: 'entropía',
          aliases: [],
          clue: 'Magnitud termodinámica que mide el grado de desorden o la dispersión de energía en un sistema físico.'
        },
        {
          matchType: 'starts',
          answer: 'epicentro',
          aliases: [],
          clue: 'Punto de la superficie terrestre situado directamente en la vertical sobre el foco interno donde se origina un terremoto.'
        },
        {
          matchType: 'starts',
          answer: 'epopeya',
          aliases: [],
          clue: 'Poema narrativo extenso que relata las hazañas legendarias de héroes antiguos, como la Ilíada o la Odisea.'
        },
        {
          matchType: 'starts',
          answer: 'erosión',
          aliases: [],
          clue: 'Desgaste progresivo de las rocas y el suelo causado por el agua, el viento, el hielo o la gravedad.'
        },
        {
          matchType: 'starts',
          answer: 'espectro',
          aliases: [],
          clue: 'Conjunto ordenado de radiaciones electromagnéticas o colores que se obtienen al descomponer la luz a través de un prisma.'
        },
        {
          matchType: 'starts',
          answer: 'estequiometría',
          aliases: [],
          clue: 'Parte de la química que calcula las proporciones exactas de masa y moles entre reactivos y productos de una reacción.'
        },
        {
          matchType: 'starts',
          answer: 'eucariota',
          aliases: ['eucarionte'],
          clue: 'Tipo de célula compleja que posee un núcleo verdadero rodeado de membrana donde se guarda su material genético.'
        },
        {
          matchType: 'starts',
          answer: 'evolución',
          aliases: [],
          clue: 'Proceso gradual de cambio y adaptación de las especies biológicas a lo largo de millones de años.'
        },
        {
          matchType: 'starts',
          answer: 'escultura',
          aliases: [],
          clue: 'Arte de tallar, modelar o fundir materiales como mármol, madera o bronce para crear figuras tridimensionales.'
        }
      ],

      F: [
        {
          matchType: 'starts',
          answer: 'fotosíntesis',
          aliases: [],
          clue: 'Proceso bioquímico mediante el cual las plantas transforman agua, dióxido de carbono y luz solar en nutrientes y oxígeno.'
        },
        {
          matchType: 'starts',
          answer: 'feudalismo',
          aliases: [],
          clue: 'Sistema político, económico y social de la Edad Media basado en la relación de vasallaje entre señores nobles y campesinos.'
        },
        {
          matchType: 'starts',
          answer: 'fisión',
          aliases: ['fisión nuclear'],
          clue: 'Reacción nuclear en la que el núcleo de un átomo pesado se divide en fragmentos más ligeros liberando gran cantidad de energía.'
        },
        {
          matchType: 'starts',
          answer: 'fusión',
          aliases: ['fusión nuclear'],
          clue: 'Cambio de estado de sólido a líquido, o reacción en la que núcleos atómicos ligeros se unen como en el interior del Sol.'
        },
        {
          matchType: 'starts',
          answer: 'fonética',
          aliases: [],
          clue: 'Disciplina lingüística que estudia la producción física y las características acústicas de los sonidos del habla.'
        },
        {
          matchType: 'starts',
          answer: 'fósil',
          aliases: ['fósiles'],
          clue: 'Resto mineralizado o huella de un ser vivo antiguo conservado en rocas sedimentarias durante millones de años.'
        },
        {
          matchType: 'starts',
          answer: 'falla',
          aliases: ['falla geológica'],
          clue: 'Fractura de la corteza terrestre a lo largo de la cual se produce el desplazamiento de bloques rocosos, generando sismos.'
        },
        {
          matchType: 'starts',
          answer: 'fluido',
          aliases: ['fluidos'],
          clue: 'Sustancia, ya sea líquida o gaseosa, cuyas moléculas se deslizan con facilidad y que adopta la forma del recipiente que la contiene.'
        },
        {
          matchType: 'starts',
          answer: 'función',
          aliases: [],
          clue: 'Relación matemática que asigna a cada elemento de un conjunto de entrada un único valor de salida.'
        },
        {
          matchType: 'starts',
          answer: 'fármaco',
          aliases: ['fármacos'],
          clue: 'Sustancia química con propiedades biológicas utilizada para prevenir, diagnosticar, aliviar o curar enfermedades.'
        },
        {
          matchType: 'starts',
          answer: 'fisiología',
          aliases: [],
          clue: 'Rama de la biología que estudia el funcionamiento normal de los órganos y sistemas de los seres vivos.'
        },
        {
          matchType: 'starts',
          answer: 'fluvial',
          aliases: [],
          clue: 'Adjetivo relativo a los ríos, a sus corrientes de agua o a los paisajes modelados por ellos.'
        },
        {
          matchType: 'starts',
          answer: 'folclore',
          aliases: ['folklore'],
          clue: 'Conjunto de tradiciones, músicas, danzas, leyendas y costumbres populares transmitidas de generación en generación.'
        },
        {
          matchType: 'starts',
          answer: 'fresco',
          aliases: [],
          clue: 'Técnica pictórica mural que consiste en aplicar pigmentos diluidos en agua sobre una capa de cal aún húmeda.'
        },
        {
          matchType: 'starts',
          answer: 'factorización',
          aliases: [],
          clue: 'Procedimiento algebraico que consiste en expresar un número o un polinomio como producto de componentes más simples.'
        },
        {
          matchType: 'starts',
          answer: 'fascismo',
          aliases: [],
          clue: 'Ideología y régimen totalitario de extrema derecha surgido en Italia tras la Primera Guerra Mundial bajo Benito Mussolini.'
        }
      ],

      G: [
        {
          matchType: 'starts',
          answer: 'geografía',
          aliases: [],
          clue: 'Ciencia que estudia la superficie terrestre, sus paisajes, el clima y la distribución de las poblaciones humanas.'
        },
        {
          matchType: 'starts',
          answer: 'geología',
          aliases: [],
          clue: 'Ciencia natural que investiga la composición, la estructura interna y la historia evolutiva del planeta Tierra.'
        },
        {
          matchType: 'starts',
          answer: 'glucosa',
          aliases: [],
          clue: 'Azúcar sencillo fundamental que constituye la principal fuente inmediata de energía para las células del organismo.'
        },
        {
          matchType: 'starts',
          answer: 'gótico',
          aliases: ['gótica'],
          clue: 'Estilo artístico medieval nacido en Francia, célebre por sus catedrales elevadas, arcos apuntados y grandes vidrieras.'
        },
        {
          matchType: 'starts',
          answer: 'globalización',
          aliases: [],
          clue: 'Proceso contemporáneo de creciente integración económica, tecnológica y cultural entre los distintos países del mundo.'
        },
        {
          matchType: 'starts',
          answer: 'gramática',
          aliases: [],
          clue: 'Conjunto de normas y principios que rigen la estructura, la forma y la combinación correcta de las palabras en un idioma.'
        },
        {
          matchType: 'starts',
          answer: 'genotipo',
          aliases: [],
          clue: 'Conjunto completo de la información hereditaria contenida en los genes de un individuo, se manifieste externamente o no.'
        },
        {
          matchType: 'starts',
          answer: 'gremio',
          aliases: [],
          clue: 'Asociación medieval de artesanos o comerciantes de un mismo oficio que regulaba precios, calidad y aprendizaje.'
        },
        {
          matchType: 'starts',
          answer: 'guerrilla',
          aliases: [],
          clue: 'Forma de combate irregular basada en pequeños grupos móviles que hostigan a un ejército mayor mediante emboscadas.'
        },
        {
          matchType: 'starts',
          answer: 'géiser',
          aliases: [],
          clue: 'Fuente termal volcánica que expulsa periódicamente hacia el cielo una potente columna de agua hirviendo y vapor.'
        },
        {
          matchType: 'starts',
          answer: 'grafeno',
          aliases: [],
          clue: 'Material bidimensional formado por una lámina de átomos de carbono, extraordinariamente resistente y excelente conductor eléctrico.'
        },
        {
          matchType: 'starts',
          answer: 'glándula',
          aliases: ['glándulas'],
          clue: 'Órgano o conjunto de células especializado en fabricar y segregar sustancias como hormonas, enzimas o sudor.'
        },
        {
          matchType: 'starts',
          answer: 'generador',
          aliases: [],
          clue: 'Máquina eléctrica capaz de transformar energía mecánica en energía eléctrica mediante inducción electromagnética.'
        },
        {
          matchType: 'starts',
          answer: 'golfo',
          aliases: [],
          clue: 'Gran porción de mar que se adentra profundamente en la tierra firme entre dos cabos, como el de México.'
        },
        {
          matchType: 'starts',
          answer: 'gaseoso',
          aliases: ['gaseosa'],
          clue: 'Estado de agregación de la materia en el que las partículas se mueven libremente y ocupan todo el volumen disponible.'
        },
        {
          matchType: 'starts',
          answer: 'gregoriano',
          aliases: [],
          clue: 'Relativo al canto litúrgico medieval a una sola voz o al calendario solar internacional instaurado en mil quinientos ochenta y dos.'
        }
      ],

      H: [
        {
          matchType: 'starts',
          answer: 'hidrógeno',
          aliases: [],
          clue: 'Elemento químico más ligero y abundante del universo, cuyo átomo consta de un solo protón y un electrón.'
        },
        {
          matchType: 'starts',
          answer: 'hidrosfera',
          aliases: ['hidrósfera'],
          clue: 'Conjunto total de las aguas del planeta Tierra, incluyendo océanos, ríos, lagos, glaciares y aguas subterráneas.'
        },
        {
          matchType: 'starts',
          answer: 'hiato',
          aliases: [],
          clue: 'Encuentro de dos vocales seguidas en una palabra que se pronuncian en sílabas separadas, como en teatro o país.'
        },
        {
          matchType: 'starts',
          answer: 'hipérbole',
          aliases: [],
          clue: 'Figura retórica que consiste en exagerar deliberadamente un rasgo, hecho o cantidad para lograr mayor efecto expresivo.'
        },
        {
          matchType: 'starts',
          answer: 'hormona',
          aliases: ['hormonas'],
          clue: 'Mensajero químico segregado por glándulas endocrinas que viaja por la sangre para regular funciones de otros órganos.'
        },
        {
          matchType: 'starts',
          answer: 'herbívoro',
          aliases: ['herbívoros'],
          clue: 'Animal cuya dieta se compone principalmente de plantas, hojas, frutos o algas.'
        },
        {
          matchType: 'starts',
          answer: 'heterótrofo',
          aliases: ['heterótrofos'],
          clue: 'Organismo incapaz de elaborar su propio alimento inorgánico y que obtiene nutrientes consumiendo otros seres vivos.'
        },
        {
          matchType: 'starts',
          answer: 'helio',
          aliases: [],
          clue: 'Gas noble muy ligero y no inflamable, segundo elemento de la tabla periódica, abundante en las estrellas.'
        },
        {
          matchType: 'starts',
          answer: 'hemisferio',
          aliases: [],
          clue: 'Cada una de las dos mitades en las que se divide la esfera terrestre a partir del ecuador o de un meridiano.'
        },
        {
          matchType: 'starts',
          answer: 'holograma',
          aliases: [],
          clue: 'Imagen tridimensional creada mediante la interferencia de rayos láser que cambia de perspectiva al moverse.'
        },
        {
          matchType: 'starts',
          answer: 'hercio',
          aliases: ['hercios', 'hertzio', 'hertz'],
          clue: 'Unidad del Sistema Internacional que mide la frecuencia y equivale a un ciclo o vibración por segundo.'
        },
        {
          matchType: 'starts',
          answer: 'helenismo',
          aliases: [],
          clue: 'Etapa histórica y cultural que siguió a las conquistas de Alejandro Magno y difundió la cultura griega por Oriente.'
        },
        {
          matchType: 'starts',
          answer: 'hidrocarburo',
          aliases: ['hidrocarburos'],
          clue: 'Compuesto químico orgánico formado exclusivamente por átomos de carbono e hidrógeno, como el metano o el petróleo.'
        },
        {
          matchType: 'starts',
          answer: 'híbrido',
          aliases: ['híbrida'],
          clue: 'Organismo nacido del cruce de dos especies o variedades distintas, o vehículo que combina motor eléctrico y de combustión.'
        },
        {
          matchType: 'starts',
          answer: 'hegemonía',
          aliases: [],
          clue: 'Supremacía política, económica o militar que ejerce un Estado o grupo dominante sobre otros.'
        },
        {
          matchType: 'starts',
          answer: 'heliocentrismo',
          aliases: [],
          clue: 'Modelo astronómico defendido por Copérnico y Galileo que sitúa al Sol en el centro del sistema planetario.'
        }
      ],

      I: [
        {
          matchType: 'starts',
          answer: 'impresionismo',
          aliases: [],
          clue: 'Movimiento pictórico francés del siglo diecinueve centrado en captar la luz natural y el instante mediante pinceladas sueltas.'
        },
        {
          matchType: 'starts',
          answer: 'inflación',
          aliases: [],
          clue: 'Aumento generalizado y sostenido de los precios de bienes y servicios en una economía durante un periodo de tiempo.'
        },
        {
          matchType: 'starts',
          answer: 'infraestructura',
          aliases: ['infraestructuras'],
          clue: 'Conjunto de obras y servicios básicos necesarios para el funcionamiento de un país, como carreteras, puertos y redes eléctricas.'
        },
        {
          matchType: 'starts',
          answer: 'inmunidad',
          aliases: [],
          clue: 'Capacidad defensiva del organismo para resistir y combatir la invasión de agentes infecciosos o toxinas.'
        },
        {
          matchType: 'starts',
          answer: 'interferencia',
          aliases: [],
          clue: 'Fenómeno físico en el que dos o más ondas se superponen reforzándose o anulándose mutuamente.'
        },
        {
          matchType: 'starts',
          answer: 'ironía',
          aliases: [],
          clue: 'Figura expresiva que consiste en dar a entender lo contrario de lo que se dice literalmente, a menudo con tono burlón.'
        },
        {
          matchType: 'starts',
          answer: 'istmo',
          aliases: [],
          clue: 'Franja estrecha de tierra rodeada de mar que une dos continentes o una península con el continente, como el de Panamá.'
        },
        {
          matchType: 'starts',
          answer: 'industrialización',
          aliases: [],
          clue: 'Proceso histórico de transformación económica basado en la mecanización, las fábricas y la producción a gran escala.'
        },
        {
          matchType: 'starts',
          answer: 'integral',
          aliases: [],
          clue: 'Operación fundamental del cálculo matemático inversa a la derivación, empleada entre otras cosas para hallar áreas bajo una curva.'
        },
        {
          matchType: 'starts',
          answer: 'invertebrado',
          aliases: ['invertebrados'],
          clue: 'Animal que carece de espina dorsal y de esqueleto interno óseo, como los artrópodos o los moluscos.'
        },
        {
          matchType: 'starts',
          answer: 'iconografía',
          aliases: [],
          clue: 'Estudio y descripción de los símbolos, figuras y temas representados en pinturas, esculturas y otras obras artísticas.'
        },
        {
          matchType: 'starts',
          answer: 'ideología',
          aliases: [],
          clue: 'Conjunto estructurado de ideas, creencias y valores políticos o sociales que orientan la acción de un grupo o partido.'
        },
        {
          matchType: 'starts',
          answer: 'inducción',
          aliases: [],
          clue: 'Razonamiento que va de casos particulares a una regla general, o generación de corriente eléctrica mediante un campo magnético variable.'
        },
        {
          matchType: 'starts',
          answer: 'infrarrojo',
          aliases: ['infrarrojos', 'infrarroja'],
          clue: 'Tipo de radiación electromagnética invisible de menor frecuencia que la luz roja, asociada a la emisión de calor.'
        },
        {
          matchType: 'starts',
          answer: 'incógnita',
          aliases: [],
          clue: 'Cantidad desconocida en una ecuación o problema matemático que suele representarse con una letra como equis.'
        },
        {
          matchType: 'starts',
          answer: 'inquisición',
          aliases: [],
          clue: 'Antiguo tribunal eclesiástico creado en la Edad Media y la Edad Moderna para perseguir y juzgar delitos contra la fe.'
        }
      ],

      J: [
        {
          matchType: 'starts',
          answer: 'jeroglífico',
          aliases: ['jeroglíficos'],
          clue: 'Sistema de escritura antiguo basado en signos figurativos y símbolos, célebre en los templos y tumbas del antiguo Egipto.'
        },
        {
          matchType: 'starts',
          answer: 'jerarquía',
          aliases: [],
          clue: 'Organización de personas, cargos o categorías ordenados en distintos niveles de autoridad o importancia.'
        },
        {
          matchType: 'starts',
          answer: 'juglar',
          aliases: ['juglares'],
          clue: 'Artista ambulante de la Edad Media que recitaba y cantaba cantares de gesta y poemas en plazas y castillos.'
        },
        {
          matchType: 'starts',
          answer: 'judaísmo',
          aliases: [],
          clue: 'Antigua religión monoteísta del pueblo hebreo cuyos textos sagrados fundamentales se reúnen en la Torá.'
        },
        {
          matchType: 'starts',
          answer: 'júpiter',
          aliases: [],
          clue: 'Planeta más grande del sistema solar, un gigante gaseoso reconocible por sus bandas de nubes y su Gran Mancha Roja.'
        },
        {
          matchType: 'starts',
          answer: 'justicia',
          aliases: [],
          clue: 'Principio moral y valor jurídico que consiste en dar a cada persona lo que le corresponde conforme a la equidad y la ley.'
        },
        {
          matchType: 'starts',
          answer: 'jerga',
          aliases: [],
          clue: 'Lenguaje especial y técnico que utilizan entre sí los miembros de una profesión, oficio o grupo social determinado.'
        },
        {
          matchType: 'starts',
          answer: 'judicial',
          aliases: [],
          clue: 'Relativo a los jueces y tribunales, y uno de los tres poderes fundamentales de un Estado democrático.'
        },
        {
          matchType: 'starts',
          answer: 'jacobeo',
          aliases: ['xacobeo'],
          clue: 'Relativo al apóstol Santiago, especialmente al camino medieval de peregrinación que culmina en Compostela.'
        },
        {
          matchType: 'starts',
          answer: 'jazz',
          aliases: [],
          clue: 'Género musical nacido a finales del siglo diecinueve en Estados Unidos, caracterizado por el ritmo sincopado y la improvisación.'
        },
        {
          matchType: 'starts',
          answer: 'jade',
          aliases: [],
          clue: 'Roca ornamental muy dura, habitualmente de color verde, muy apreciada en el arte antiguo de China y Mesoamérica.'
        },
        {
          matchType: 'starts',
          answer: 'juliano',
          aliases: [],
          clue: 'Calendario solar instaurado en la antigua Roma por el general César en el año cuarenta y seis antes de nuestra era.'
        },
        {
          matchType: 'starts',
          answer: 'jubilación',
          aliases: [],
          clue: 'Retiro definitivo de la vida laboral al alcanzar una edad legal determinada, normalmente con derecho a percibir una pensión.'
        },
        {
          matchType: 'starts',
          answer: 'jurado',
          aliases: [],
          clue: 'Grupo de ciudadanos elegidos por sorteo que participan en un juicio para emitir un veredicto sobre los hechos.'
        },
        {
          matchType: 'starts',
          answer: 'jornalero',
          aliases: ['jornaleros'],
          clue: 'Trabajador agrícola sin tierras propias que cobra un salario diario por cada día trabajado en el campo.'
        },
        {
          matchType: 'starts',
          answer: 'jaque',
          aliases: [],
          clue: 'En el ajedrez, situación de amenaza directa sobre el rey que obliga al adversario a protegerlo de inmediato.'
        }
      ],

      K: [
        {
          matchType: 'starts',
          answer: 'kilogramo',
          aliases: ['kilo', 'kilogramos'],
          clue: 'Unidad básica de masa en el Sistema Internacional, equivalente a mil gramos.'
        },
        {
          matchType: 'starts',
          answer: 'kilómetro',
          aliases: ['kilómetros'],
          clue: 'Unidad de longitud equivalente a mil metros utilizada habitualmente para medir distancias geográficas.'
        },
        {
          matchType: 'starts',
          answer: 'kilocaloría',
          aliases: ['kilocalorías'],
          clue: 'Unidad de energía térmica equivalente a mil calorías, muy empleada para indicar el valor energético de los alimentos.'
        },
        {
          matchType: 'starts',
          answer: 'kepler',
          aliases: ['johannes kepler'],
          clue: 'Apellido del astrónomo alemán que formuló las tres leyes que describen las órbitas elípticas de los planetas alrededor del Sol.'
        },
        {
          matchType: 'starts',
          answer: 'kant',
          aliases: ['immanuel kant', 'emmanuel kant'],
          clue: 'Apellido del filósofo alemán del siglo dieciocho, autor de la Crítica de la razón pura y figura cumbre del pensamiento ilustrado.'
        },
        {
          matchType: 'starts',
          answer: 'katana',
          aliases: [],
          clue: 'Sable largo y ligeramente curvo tradicionalmente portado por los guerreros samuráis del Japón feudal.'
        },
        {
          matchType: 'starts',
          answer: 'kamikaze',
          aliases: ['kamikazes'],
          clue: 'Piloto aéreo japonés de la Segunda Guerra Mundial que realizaba ataques suicidas estrellando su avión contra buques enemigos.'
        },
        {
          matchType: 'starts',
          answer: 'kremlin',
          aliases: [],
          clue: 'Complejo fortificado situado en el centro de Moscú que sirve históricamente de sede al gobierno ruso.'
        },
        {
          matchType: 'starts',
          answer: 'kenia',
          aliases: [],
          clue: 'País del África oriental atravesado por el ecuador, famoso por sus sabanas y el valle del Rift, cuya capital es Nairobi.'
        },
        {
          matchType: 'starts',
          answer: 'kioto',
          aliases: ['kyoto'],
          clue: 'Antigua capital imperial de Japón cuyo nombre dio título al célebre protocolo internacional de mil novecientos noventa y siete sobre el clima.'
        },
        {
          matchType: 'contains',
          answer: 'euskera',
          aliases: ['euskara'],
          clue: 'Lengua milenaria prerromana hablada en el País Vasco y Navarra, sin parentesco demostrado con ningún otro idioma.'
        },
        {
          matchType: 'contains',
          answer: 'vikingo',
          aliases: ['vikingos'],
          clue: 'Navegante y guerrero escandinavo que exploró, comerció y realizó incursiones por Europa y el Atlántico Norte entre los siglos ocho y once.'
        },
        {
          matchType: 'contains',
          answer: 'haiku',
          aliases: [],
          clue: 'Breve poema tradicional japonés compuesto habitualmente por tres versos de cinco, siete y cinco sílabas que evoca la naturaleza.'
        },
        {
          matchType: 'contains',
          answer: 'búnker',
          aliases: ['bunker'],
          clue: 'Refugio fortificado construido bajo tierra con hormigón armado para protegerse de bombardeos.'
        },
        {
          matchType: 'contains',
          answer: 'quark',
          aliases: ['quarks'],
          clue: 'Partícula subatómica elemental que se combina con otras semejantes para formar protones y neutrones.'
        },
        {
          matchType: 'contains',
          answer: 'shakespeare',
          aliases: ['william shakespeare'],
          clue: 'Apellido del dramaturgo y poeta inglés autor de obras inmortales como Hamlet, Macbeth y Romeo y Julieta.'
        }
      ],

      L: [
        {
          matchType: 'starts',
          answer: 'latitud',
          aliases: [],
          clue: 'Distancia angular entre un punto cualquiera de la superficie terrestre y la línea del ecuador, medida hacia el norte o el sur.'
        },
        {
          matchType: 'starts',
          answer: 'longitud',
          aliases: [],
          clue: 'Distancia angular respecto al meridiano de Greenwich, o magnitud física que mide la extensión entre dos puntos.'
        },
        {
          matchType: 'starts',
          answer: 'láser',
          aliases: [],
          clue: 'Dispositivo óptico que emite un haz de luz muy concentrado, coherente y de una sola frecuencia.'
        },
        {
          matchType: 'starts',
          answer: 'leyenda',
          aliases: [],
          clue: 'Relato tradicional de origen popular que mezcla hechos históricos reales con elementos maravillosos o fantásticos.'
        },
        {
          matchType: 'starts',
          answer: 'legislativo',
          aliases: [],
          clue: 'Poder del Estado encargado de debatir, redactar y aprobar las leyes, ejercido normalmente por un parlamento.'
        },
        {
          matchType: 'starts',
          answer: 'lípido',
          aliases: ['lípidos'],
          clue: 'Biomolécula orgánica insoluble en agua, como las grasas y aceites, que almacena energía y forma las membranas celulares.'
        },
        {
          matchType: 'starts',
          answer: 'lisosoma',
          aliases: ['lisosomas'],
          clue: 'Orgánulo celular relleno de enzimas digestivas encargado de descomponer desechos y sustancias dentro de la célula.'
        },
        {
          matchType: 'starts',
          answer: 'liberalismo',
          aliases: [],
          clue: 'Doctrina política y económica que defiende las libertades individuales, la igualdad ante la ley y la limitación del poder estatal.'
        },
        {
          matchType: 'starts',
          answer: 'lógica',
          aliases: [],
          clue: 'Ciencia formal que estudia los principios y reglas del razonamiento válido y la demostración correcta.'
        },
        {
          matchType: 'starts',
          answer: 'literatura',
          aliases: [],
          clue: 'Arte de la expresión verbal, oral o escrita, que reúne géneros como la narrativa, la poesía y el teatro.'
        },
        {
          matchType: 'starts',
          answer: 'litio',
          aliases: [],
          clue: 'Metal alcalino muy ligero empleado hoy masivamente en la fabricación de baterías recargables para teléfonos y coches eléctricos.'
        },
        {
          matchType: 'starts',
          answer: 'latín',
          aliases: [],
          clue: 'Lengua clásica de la antigua Roma de la que evolucionaron el castellano, el francés, el italiano y el portugués.'
        },
        {
          matchType: 'starts',
          answer: 'lente',
          aliases: ['lentes'],
          clue: 'Objeto transparente de vidrio o plástico con superficies curvas capaz de refractar la luz para ampliar o enfocar imágenes.'
        },
        {
          matchType: 'starts',
          answer: 'leucocito',
          aliases: ['leucocitos'],
          clue: 'Célula sanguínea también llamada glóbulo blanco cuya misión principal es defender al organismo frente a infecciones.'
        },
        {
          matchType: 'starts',
          answer: 'lingüística',
          aliases: [],
          clue: 'Ciencia que estudia el origen, la evolución, la estructura y el funcionamiento del lenguaje humano.'
        },
        {
          matchType: 'starts',
          answer: 'latifundio',
          aliases: [],
          clue: 'Explotación agraria de enorme extensión territorial perteneciente a un solo propietario, muy común históricamente en el sur de Europa y América.'
        }
      ],

      M: [
        {
          matchType: 'starts',
          answer: 'meiosis',
          aliases: [],
          clue: 'Proceso de división celular que reduce a la mitad el número de cromosomas para producir óvulos o espermatozoides.'
        },
        {
          matchType: 'starts',
          answer: 'meridiano',
          aliases: [],
          clue: 'Semicírculo imaginario trazado sobre la Tierra que va desde el polo norte hasta el polo sur y sirve para fijar los husos horarios.'
        },
        {
          matchType: 'starts',
          answer: 'molécula',
          aliases: ['moléculas'],
          clue: 'Agrupación estable de dos o más átomos unidos mediante enlaces químicos que constituye la parte mínima de un compuesto.'
        },
        {
          matchType: 'starts',
          answer: 'mutación',
          aliases: [],
          clue: 'Alteración o cambio permanente en la secuencia del ADN de un ser vivo que puede heredarse y generar variabilidad.'
        },
        {
          matchType: 'starts',
          answer: 'mesopotamia',
          aliases: [],
          clue: 'Antigua región histórica situada entre los ríos Tigris y Éufrates donde surgieron las primeras ciudades y la escritura cuneiforme.'
        },
        {
          matchType: 'starts',
          answer: 'modernismo',
          aliases: [],
          clue: 'Movimiento literario y artístico de finales del siglo diecinueve encabezado en poesía por Rubén Darío y en arquitectura por Gaudí.'
        },
        {
          matchType: 'starts',
          answer: 'morfología',
          aliases: [],
          clue: 'Parte de la gramática que estudia la estructura y formación de las palabras, o rama biológica que analiza la forma de los seres vivos.'
        },
        {
          matchType: 'starts',
          answer: 'magma',
          aliases: [],
          clue: 'Masa de roca fundida a altísima temperatura mezclada con gases que se encuentra bajo la corteza terrestre.'
        },
        {
          matchType: 'starts',
          answer: 'monoteísmo',
          aliases: [],
          clue: 'Doctrina religiosa basada en la creencia de que existe un solo Dios único y supremo.'
        },
        {
          matchType: 'starts',
          answer: 'microprocesador',
          aliases: [],
          clue: 'Circuito integrado central de un ordenador encargado de ejecutar millones de operaciones lógicas y aritméticas por segundo.'
        },
        {
          matchType: 'starts',
          answer: 'métrica',
          aliases: [],
          clue: 'Arte y conjunto de reglas que estudian la medida de los versos, su ritmo y la estructura de las estrofas en poesía.'
        },
        {
          matchType: 'starts',
          answer: 'mercado',
          aliases: [],
          clue: 'Espacio físico o virtual donde compradores y vendedores intercambian bienes, servicios o capitales según la oferta y la demanda.'
        },
        {
          matchType: 'starts',
          answer: 'monopolio',
          aliases: [],
          clue: 'Situación económica en la que una única empresa controla en exclusiva la producción o venta de un bien sin competencia.'
        },
        {
          matchType: 'starts',
          answer: 'meteorología',
          aliases: [],
          clue: 'Ciencia atmosférica que estudia los fenómenos del tiempo, como las lluvias, los vientos y los frentes, para predecirlos.'
        },
        {
          matchType: 'starts',
          answer: 'metamorfosis',
          aliases: [],
          clue: 'Transformación biológica profunda que sufren animales como las mariposas o ranas, y título de una célebre novela de Kafka.'
        },
        {
          matchType: 'starts',
          answer: 'mediana',
          aliases: [],
          clue: 'Valor central que divide en dos mitades iguales un conjunto ordenado de datos en estadística, o segmento que une un vértice con el punto medio del lado opuesto.'
        }
      ],

      N: [
        {
          matchType: 'starts',
          answer: 'neurona',
          aliases: ['neuronas'],
          clue: 'Célula principal del sistema nervioso especializada en recibir, procesar y transmitir señales eléctricas y químicas.'
        },
        {
          matchType: 'starts',
          answer: 'narrador',
          aliases: ['narradora'],
          clue: 'Voz creada por el autor que relata los hechos, presenta a los personajes y guía la historia dentro de un texto literario.'
        },
        {
          matchType: 'starts',
          answer: 'nacionalismo',
          aliases: [],
          clue: 'Ideología política que defiende la identidad cultural y el derecho de un pueblo a gobernarse como Estado propio.'
        },
        {
          matchType: 'starts',
          answer: 'neolítico',
          aliases: [],
          clue: 'Último periodo de la Edad de Piedra, marcado por la invención de la agricultura, la ganadería y la vida sedentaria.'
        },
        {
          matchType: 'starts',
          answer: 'nómada',
          aliases: ['nómadas', 'nómade'],
          clue: 'Individuo o pueblo que carece de residencia fija y se desplaza periódicamente en busca de alimentos o pastos.'
        },
        {
          matchType: 'starts',
          answer: 'novela',
          aliases: [],
          clue: 'Obra literaria narrativa extensa escrita en prosa que desarrolla una acción ficticia compleja con varios personajes.'
        },
        {
          matchType: 'starts',
          answer: 'nutrición',
          aliases: [],
          clue: 'Función vital mediante la cual los seres vivos incorporan, transforman y aprovechan la materia y la energía necesarias para vivir.'
        },
        {
          matchType: 'starts',
          answer: 'neptuno',
          aliases: [],
          clue: 'Octavo y más lejano planeta del sistema solar, un gigante helado de intenso color azul descubierto mediante cálculos matemáticos.'
        },
        {
          matchType: 'starts',
          answer: 'neón',
          aliases: [],
          clue: 'Gas noble incoloro que emite un característico resplandor rojo anaranjado brillante al ser atravesado por una descarga eléctrica.'
        },
        {
          matchType: 'starts',
          answer: 'neutralización',
          aliases: [],
          clue: 'Reacción química entre un ácido y una base que origina una sal y agua, equilibrando el nivel de acidez.'
        },
        {
          matchType: 'starts',
          answer: 'navegador',
          aliases: [],
          clue: 'Aplicación informática que permite consultar, interpretar y recorrer páginas y recursos en la red mundial.'
        },
        {
          matchType: 'starts',
          answer: 'natalidad',
          aliases: [],
          clue: 'Indicador demográfico que mide el número proporcional de nacimientos producidos en una población durante un periodo determinado.'
        },
        {
          matchType: 'starts',
          answer: 'nobleza',
          aliases: [],
          clue: 'Estamento social privilegiado de la Edad Media y la Edad Moderna formado por duques, condes y otros señores con títulos heredados.'
        },
        {
          matchType: 'starts',
          answer: 'nucleótido',
          aliases: ['nucleótidos'],
          clue: 'Unidad molecular básica compuesta por un azúcar, un fosfato y una base nitrogenada que forma las cadenas de ADN y ARN.'
        },
        {
          matchType: 'starts',
          answer: 'nanotecnología',
          aliases: [],
          clue: 'Rama científica y técnica dedicada a diseñar y manipular materiales y dispositivos a escala de la milmillonésima parte de un metro.'
        },
        {
          matchType: 'starts',
          answer: 'normativa',
          aliases: [],
          clue: 'Conjunto oficial de leyes, decretos y reglamentos que regulan una actividad o el funcionamiento de una institución.'
        }
      ],

      'Ñ': [
        {
          matchType: 'starts',
          answer: 'ñandú',
          aliases: [],
          clue: 'Gran ave corredora no voladora de Sudamérica, parecida al avestruz pero más pequeña, que habita en las llanuras.'
        },
        {
          matchType: 'contains',
          answer: 'contraseña',
          aliases: [],
          clue: 'Secuencia secreta de caracteres utilizada para verificar la identidad de un usuario y proteger el acceso a una cuenta digital.'
        },
        {
          matchType: 'contains',
          answer: 'reseña',
          aliases: [],
          clue: 'Texto breve de carácter informativo y crítico que resume y valora un libro, una película o un espectáculo.'
        },
        {
          matchType: 'contains',
          answer: 'riñón',
          aliases: ['riñones'],
          clue: 'Órgano par del aparato urinario con forma de judía encargado de filtrar la sangre y producir la orina.'
        },
        {
          matchType: 'contains',
          answer: 'viñeta',
          aliases: ['viñetas'],
          clue: 'Cada uno de los recuadros ilustrados que componen la secuencia narrativa de un cómic o historieta.'
        },
        {
          matchType: 'contains',
          answer: 'cañón',
          aliases: [],
          clue: 'Desfiladero fluvial muy profundo de paredes casi verticales excavado por un río, o pieza antigua de artillería pesada.'
        },
        {
          matchType: 'contains',
          answer: 'hazaña',
          aliases: [],
          clue: 'Acción extraordinaria, valiente y memorable que realizan los héroes en la historia o en los cantares épicos.'
        },
        {
          matchType: 'contains',
          answer: 'otoño',
          aliases: [],
          clue: 'Estación astronómica del año comprendida entre el equinoccio de septiembre y el solsticio de diciembre en el hemisferio norte.'
        },
        {
          matchType: 'contains',
          answer: 'diseño',
          aliases: [],
          clue: 'Actividad creativa y técnica destinada a planificar la forma, la estética y la utilidad de objetos, edificios o programas.'
        },
        {
          matchType: 'contains',
          answer: 'campaña',
          aliases: [],
          clue: 'Conjunto organizado de operaciones militares durante una guerra, o serie de actos para promover un candidato antes de unas elecciones.'
        },
        {
          matchType: 'contains',
          answer: 'acuñar',
          aliases: [],
          clue: 'Imprimir y sellar oficialmente piezas de metal para convertirlas en monedas, o crear y difundir una expresión nueva.'
        },
        {
          matchType: 'contains',
          answer: 'viñedo',
          aliases: ['viñedos'],
          clue: 'Terreno agrícola extenso dedicado al cultivo ordenado de vides para la producción de uva y vino.'
        },
        {
          matchType: 'contains',
          answer: 'cáñamo',
          aliases: [],
          clue: 'Planta fibrosa cultivada desde la Antigüedad para fabricar cuerdas, velas de barcos, tejidos resistentes y papel.'
        },
        {
          matchType: 'contains',
          answer: 'antaño',
          aliases: [],
          clue: 'Adverbio de estilo culto que significa en tiempos pasados o en una época lejana anterior a la actual.'
        },
        {
          matchType: 'contains',
          answer: 'añoranza',
          aliases: [],
          clue: 'Sentimiento profundo de tristeza y nostalgia al recordar a personas, lugares o tiempos queridos que están ausentes.'
        },
        {
          matchType: 'contains',
          answer: 'huraño',
          aliases: ['huraña'],
          clue: 'Adjetivo que describe a la persona esquiva, reservada y poco sociable que huye del trato con los demás.'
        }
      ],

      O: [
        {
          matchType: 'starts',
          answer: 'órbita',
          aliases: [],
          clue: 'Trayectoria curva y cerrada que describe un astro o satélite alrededor de otro por efecto de la gravedad.'
        },
        {
          matchType: 'starts',
          answer: 'orografía',
          aliases: [],
          clue: 'Parte de la geografía física que estudia y describe las montañas, cordilleras y formas del relieve terrestre.'
        },
        {
          matchType: 'starts',
          answer: 'oligarquía',
          aliases: [],
          clue: 'Forma de gobierno en la que el poder político y económico queda concentrado en manos de un grupo reducido y privilegiado.'
        },
        {
          matchType: 'starts',
          answer: 'oda',
          aliases: [],
          clue: 'Composición poética lírica de tono elevado dedicada a alabar a una persona, una idea noble o un acontecimiento grandioso.'
        },
        {
          matchType: 'starts',
          answer: 'óptica',
          aliases: [],
          clue: 'Rama de la física que estudia la naturaleza de la luz, su propagación y su comportamiento al atravesar lentes o espejos.'
        },
        {
          matchType: 'starts',
          answer: 'omnívoro',
          aliases: ['omnívoros'],
          clue: 'Animal capaz de alimentarse tanto de materia vegetal como de origen animal, como el ser humano o el oso.'
        },
        {
          matchType: 'starts',
          answer: 'oxígeno',
          aliases: [],
          clue: 'Elemento químico gaseoso indispensable para la respiración de la mayoría de los seres vivos y para la combustión.'
        },
        {
          matchType: 'starts',
          answer: 'orquesta',
          aliases: [],
          clue: 'Agrupación musical numerosa formada por instrumentos de cuerda, viento y percusión dirigida normalmente por un director.'
        },
        {
          matchType: 'starts',
          answer: 'ópera',
          aliases: [],
          clue: 'Género escénico y musical en el que una obra teatral se representa íntegramente cantada con acompañamiento instrumental.'
        },
        {
          matchType: 'starts',
          answer: 'ozono',
          aliases: [],
          clue: 'Gas formado por tres átomos de oxígeno que en las capas altas de la atmósfera filtra la radiación solar dañina.'
        },
        {
          matchType: 'starts',
          answer: 'oferta',
          aliases: [],
          clue: 'Cantidad total de bienes o servicios que los productores están dispuestos a vender en el mercado a un precio determinado.'
        },
        {
          matchType: 'starts',
          answer: 'ortografía',
          aliases: [],
          clue: 'Conjunto de normas que regulan la escritura correcta de las letras, las tildes y los signos de puntuación de una lengua.'
        },
        {
          matchType: 'starts',
          answer: 'oratoria',
          aliases: [],
          clue: 'Arte de hablar en público con elocuencia, claridad y persuasión, muy cultivado en la antigua Grecia y Roma.'
        },
        {
          matchType: 'starts',
          answer: 'ohmio',
          aliases: ['ohmios'],
          clue: 'Unidad del Sistema Internacional que mide la resistencia eléctrica de un material al paso de la corriente.'
        },
        {
          matchType: 'starts',
          answer: 'ovíparo',
          aliases: ['ovíparos'],
          clue: 'Animal cuya reproducción tiene lugar mediante la puesta de huevos en los que se desarrolla el embrión fuera de la madre.'
        },
        {
          matchType: 'starts',
          answer: 'otomano',
          aliases: ['otomana'],
          clue: 'Relativo al gran imperio turco que conquistó Constantinopla en mil cuatrocientos cincuenta y tres y perduró hasta el siglo veinte.'
        }
      ],

      P: [
        {
          matchType: 'starts',
          answer: 'polígono',
          aliases: [],
          clue: 'Figura geométrica plana y cerrada delimitada por tres o más segmentos rectos llamados lados.'
        },
        {
          matchType: 'starts',
          answer: 'polinomio',
          aliases: [],
          clue: 'Expresión algebraica formada por la suma o resta de varios monomios con coeficientes y potencias de variables.'
        },
        {
          matchType: 'starts',
          answer: 'presión',
          aliases: [],
          clue: 'Magnitud física que expresa la fuerza ejercida perpendicularmente sobre una unidad de superficie.'
        },
        {
          matchType: 'starts',
          answer: 'paleolítico',
          aliases: [],
          clue: 'Etapa más antigua y extensa de la Prehistoria en la que los humanos vivían de la caza, la pesca y la recolección usando piedra tallada.'
        },
        {
          matchType: 'starts',
          answer: 'parlamento',
          aliases: [],
          clue: 'Asamblea representativa cuyos miembros debaten y aprueban leyes y controlan la acción del gobierno en una democracia.'
        },
        {
          matchType: 'starts',
          answer: 'proteína',
          aliases: ['proteínas'],
          clue: 'Macromolécula biológica compuesta por cadenas de aminoácidos que cumple funciones estructurales, defensivas y metabólicas.'
        },
        {
          matchType: 'starts',
          answer: 'procariota',
          aliases: ['procarionte'],
          clue: 'Célula sencilla que carece de núcleo delimitado por membrana, característica de las bacterias.'
        },
        {
          matchType: 'starts',
          answer: 'péndulo',
          aliases: [],
          clue: 'Cuerpo suspendido de un punto fijo que oscila regularmente de un lado a otro bajo la acción de la gravedad.'
        },
        {
          matchType: 'starts',
          answer: 'perspectiva',
          aliases: [],
          clue: 'Técnica gráfica desarrollada en el Renacimiento para representar la profundidad y las tres dimensiones sobre una superficie plana.'
        },
        {
          matchType: 'starts',
          answer: 'prosa',
          aliases: [],
          clue: 'Forma habitual de expresión escrita que no está sujeta a la medida fija ni a la rima propia del verso.'
        },
        {
          matchType: 'starts',
          answer: 'península',
          aliases: [],
          clue: 'Extensión considerable de tierra rodeada de agua por todas partes excepto por una franja que la une al continente.'
        },
        {
          matchType: 'starts',
          answer: 'potencia',
          aliases: [],
          clue: 'Rapidez con que se realiza un trabajo físico, o operación matemática que consiste en multiplicar una base por sí misma varias veces.'
        },
        {
          matchType: 'starts',
          answer: 'plutón',
          aliases: [],
          clue: 'Famoso planeta enano helado situado en el cinturón de Kuiper, considerado el noveno planeta hasta dos mil seis.'
        },
        {
          matchType: 'starts',
          answer: 'polímero',
          aliases: ['polímeros'],
          clue: 'Macromolécula formada por la repetición en cadena de numerosas unidades químicas pequeñas, presente tanto en plásticos como en el ADN.'
        },
        {
          matchType: 'starts',
          answer: 'paleontología',
          aliases: [],
          clue: 'Ciencia que estudia los organismos extintos y la historia de la vida en la Tierra a través de los restos fósiles.'
        },
        {
          matchType: 'starts',
          answer: 'propaganda',
          aliases: [],
          clue: 'Difusión organizada de mensajes e imágenes destinada a influir en las ideas, actitudes políticas o conductas de la población.'
        }
      ],

      Q: [
        {
          matchType: 'starts',
          answer: 'química',
          aliases: [],
          clue: 'Ciencia natural que estudia la composición, la estructura, las propiedades y las transformaciones de la materia.'
        },
        {
          matchType: 'starts',
          answer: 'quijote',
          aliases: ['don quijote'],
          clue: 'Apodo del célebre hidalgo manchego protagonista de la novela cumbre escrita por Miguel de Cervantes.'
        },
        {
          matchType: 'starts',
          answer: 'quechua',
          aliases: [],
          clue: 'Lengua indígena originaria de los Andes que fue idioma oficial del Imperio inca y aún hablan millones de personas.'
        },
        {
          matchType: 'starts',
          answer: 'quimera',
          aliases: [],
          clue: 'Monstruo mitológico formado por partes de distintos animales, o ilusión fantástica que la imaginación presenta como posible.'
        },
        {
          matchType: 'starts',
          answer: 'quirófano',
          aliases: [],
          clue: 'Sala hospitalaria especialmente equipada y esterilizada donde los médicos realizan operaciones de cirugía.'
        },
        {
          matchType: 'starts',
          answer: 'queratina',
          aliases: [],
          clue: 'Proteína fibrosa y resistente que forma la estructura principal del cabello, las uñas, las plumas y los cuernos.'
        },
        {
          matchType: 'starts',
          answer: 'quórum',
          aliases: ['quorum'],
          clue: 'Número mínimo de miembros asistentes que necesita una asamblea o parlamento para que sus decisiones y votaciones sean válidas.'
        },
        {
          matchType: 'contains',
          answer: 'equilátero',
          aliases: [],
          clue: 'Triángulo cuyos tres lados tienen exactamente la misma longitud y cuyos tres ángulos interiores miden sesenta grados.'
        },
        {
          matchType: 'contains',
          answer: 'esquema',
          aliases: [],
          clue: 'Representación gráfica y sintética que ordena de forma jerárquica las ideas principales de un texto o tema de estudio.'
        },
        {
          matchType: 'contains',
          answer: 'esqueleto',
          aliases: [],
          clue: 'Estructura rígida interna o externa que sostiene el cuerpo de un animal, protege sus órganos y permite el movimiento.'
        },
        {
          matchType: 'contains',
          answer: 'branquia',
          aliases: ['branquias'],
          clue: 'Órgano respiratorio de los peces y otros animales acuáticos encargado de extraer el oxígeno disuelto en el agua.'
        },
        {
          matchType: 'contains',
          answer: 'tráquea',
          aliases: [],
          clue: 'Conducto cartilaginoso del aparato respiratorio que lleva el aire desde la laringe hacia los bronquios y los pulmones.'
        },
        {
          matchType: 'contains',
          answer: 'mezquita',
          aliases: [],
          clue: 'Templo y lugar de oración comunitaria característico de la religión islámica, a menudo coronado por cúpulas y alminares.'
        },
        {
          matchType: 'contains',
          answer: 'conquista',
          aliases: [],
          clue: 'Proceso histórico de sometimiento militar y político de un territorio, como la expansión europea en América en el siglo dieciséis.'
        },
        {
          matchType: 'contains',
          answer: 'equidistante',
          aliases: [],
          clue: 'Adjetivo que describe aquello que se halla exactamente a la misma distancia de dos o más puntos o rectas.'
        },
        {
          matchType: 'contains',
          answer: 'aquiles',
          aliases: [],
          clue: 'Héroe griego de la guerra de Troya, protagonista de la Ilíada, famoso por ser invulnerable salvo en el talón.'
        }
      ],

      R: [
        {
          matchType: 'starts',
          answer: 'realismo',
          aliases: [],
          clue: 'Corriente artística y literaria de la segunda mitad del siglo diecinueve que buscaba retratar la sociedad y la vida cotidiana con objetividad.'
        },
        {
          matchType: 'starts',
          answer: 'república',
          aliases: [],
          clue: 'Forma de gobierno en la que la jefatura del Estado no es hereditaria, sino elegida por los ciudadanos o sus representantes.'
        },
        {
          matchType: 'starts',
          answer: 'reflexión',
          aliases: [],
          clue: 'Fenómeno óptico por el cual un rayo de luz rebota y cambia de dirección al chocar contra una superficie pulida como un espejo.'
        },
        {
          matchType: 'starts',
          answer: 'resistencia',
          aliases: [],
          clue: 'Oposición que presenta un material conductor al paso de la corriente eléctrica, medida en ohmios.'
        },
        {
          matchType: 'starts',
          answer: 'revolución',
          aliases: [],
          clue: 'Cambio profundo, rápido y a menudo radical en las estructuras políticas, sociales o económicas de una sociedad.'
        },
        {
          matchType: 'starts',
          answer: 'rima',
          aliases: [],
          clue: 'Repetición total o parcial de los sonidos finales a partir de la última vocal acentuada en dos o más versos.'
        },
        {
          matchType: 'starts',
          answer: 'retórica',
          aliases: [],
          clue: 'Arte clásico de elaborar discursos eficaces, claros y persuasivos mediante el dominio del lenguaje y sus figuras.'
        },
        {
          matchType: 'starts',
          answer: 'racionalismo',
          aliases: [],
          clue: 'Corriente filosófica moderna encabezada por Descartes que considera la razón como la fuente principal del conocimiento verdadero.'
        },
        {
          matchType: 'starts',
          answer: 'relatividad',
          aliases: [],
          clue: 'Teoría física formulada por Albert Einstein que relaciona el espacio, el tiempo, la gravedad y la velocidad constante de la luz.'
        },
        {
          matchType: 'starts',
          answer: 'reactivo',
          aliases: ['reactivos'],
          clue: 'Sustancia inicial que participa en una reacción química y se transforma en uno o varios productos diferentes.'
        },
        {
          matchType: 'starts',
          answer: 'radiación',
          aliases: [],
          clue: 'Emisión y propagación de energía en forma de ondas electromagnéticas o partículas a través del espacio o de un medio material.'
        },
        {
          matchType: 'starts',
          answer: 'reforma',
          aliases: [],
          clue: 'Movimiento religioso del siglo dieciséis iniciado por Martín Lutero que cuestionó la autoridad papal y originó el protestantismo.'
        },
        {
          matchType: 'starts',
          answer: 'relieve',
          aliases: [],
          clue: 'Conjunto de formas, elevaciones y depresiones que presenta la superficie terrestre, o técnica escultórica que sobresale de un plano.'
        },
        {
          matchType: 'starts',
          answer: 'robótica',
          aliases: [],
          clue: 'Rama de la ingeniería y la informática dedicada al diseño, construcción y programación de máquinas autónomas programables.'
        },
        {
          matchType: 'starts',
          answer: 'referéndum',
          aliases: ['referendum'],
          clue: 'Consulta popular directa en la que los ciudadanos votan sí o no para aprobar o rechazar una ley o decisión política importante.'
        },
        {
          matchType: 'starts',
          answer: 'románico',
          aliases: ['románica'],
          clue: 'Estilo artístico europeo de los siglos once y doce caracterizado por muros gruesos, arcos de medio punto y bóvedas de cañón.'
        }
      ],

      S: [
        {
          matchType: 'starts',
          answer: 'satélite',
          aliases: ['satélites'],
          clue: 'Cuerpo celeste natural o dispositivo artificial que gira en órbita alrededor de un planeta.'
        },
        {
          matchType: 'starts',
          answer: 'sismo',
          aliases: ['seísmo'],
          clue: 'Sacudida brusca de la corteza terrestre provocada por la liberación repentina de energía en las placas tectónicas.'
        },
        {
          matchType: 'starts',
          answer: 'soberanía',
          aliases: [],
          clue: 'Autoridad política suprema e independiente que reside en un Estado o en su pueblo para dictar sus propias leyes.'
        },
        {
          matchType: 'starts',
          answer: 'soneto',
          aliases: [],
          clue: 'Composición poética clásica de catorce versos endecasílabos distribuidos en dos cuartetos y dos tercetos.'
        },
        {
          matchType: 'starts',
          answer: 'sublimación',
          aliases: [],
          clue: 'Cambio de estado directo por el cual una sustancia pasa de sólido a gas sin atravesar antes la fase líquida.'
        },
        {
          matchType: 'starts',
          answer: 'surrealismo',
          aliases: [],
          clue: 'Movimiento vanguardista del siglo veinte inspirado en el inconsciente y los sueños, representado en pintura por Salvador Dalí.'
        },
        {
          matchType: 'starts',
          answer: 'silogismo',
          aliases: [],
          clue: 'Forma de razonamiento deductivo estudiada por Aristóteles que extrae una conclusión lógica a partir de dos premisas.'
        },
        {
          matchType: 'starts',
          answer: 'sinónimo',
          aliases: ['sinónimos'],
          clue: 'Palabra que posee un significado igual o muy parecido al de otra dentro de un mismo idioma.'
        },
        {
          matchType: 'starts',
          answer: 'sufragio',
          aliases: [],
          clue: 'Derecho político y constitucional de los ciudadanos a votar para elegir a sus gobernantes o participar en consultas públicas.'
        },
        {
          matchType: 'starts',
          answer: 'símil',
          aliases: [],
          clue: 'Figura literaria que compara expresamente dos elementos semejantes utilizando nexos como la palabra como o parecer.'
        },
        {
          matchType: 'starts',
          answer: 'sedimento',
          aliases: ['sedimentos'],
          clue: 'Material sólido en forma de arena, grava o lodo transportado por el agua o el viento que se deposita formando capas rocosas.'
        },
        {
          matchType: 'starts',
          answer: 'supernova',
          aliases: [],
          clue: 'Explosión colosal y extraordinariamente luminosa que marca el final de la vida de una estrella muy masiva.'
        },
        {
          matchType: 'starts',
          answer: 'semiconductor',
          aliases: ['semiconductores'],
          clue: 'Material como el silicio cuya capacidad para transportar electricidad puede controlarse, base esencial de los chips electrónicos.'
        },
        {
          matchType: 'starts',
          answer: 'sindicato',
          aliases: [],
          clue: 'Asociación organizada de trabajadores creada para defender sus derechos laborales, salarios y condiciones de trabajo.'
        },
        {
          matchType: 'starts',
          answer: 'soluto',
          aliases: [],
          clue: 'Sustancia que se encuentra en menor proporción en una disolución y que se dispersa dentro de un disolvente.'
        },
        {
          matchType: 'starts',
          answer: 'síntesis',
          aliases: [],
          clue: 'Reacción química en la que sustancias simples se combinan en una más compleja, o exposición breve que integra lo esencial de un tema.'
        }
      ],

      T: [
        {
          matchType: 'starts',
          answer: 'tangente',
          aliases: [],
          clue: 'Recta que toca una curva o circunferencia en un único punto, o razón trigonométrica que divide el seno entre el coseno.'
        },
        {
          matchType: 'starts',
          answer: 'trigonometría',
          aliases: [],
          clue: 'Rama de las matemáticas que estudia las relaciones entre los lados y los ángulos de los triángulos.'
        },
        {
          matchType: 'starts',
          answer: 'telescopio',
          aliases: [],
          clue: 'Instrumento óptico dotado de lentes o espejos que permite observar objetos celestes muy lejanos.'
        },
        {
          matchType: 'starts',
          answer: 'tragedia',
          aliases: [],
          clue: 'Género teatral clásico de tono solemne cuyos protagonistas se enfrentan a un destino adverso y suelen sufrir un desenlace funesto.'
        },
        {
          matchType: 'starts',
          answer: 'totalitarismo',
          aliases: [],
          clue: 'Régimen político en el que el Estado controla todos los ámbitos de la vida pública y privada y suprime las libertades individuales.'
        },
        {
          matchType: 'starts',
          answer: 'tejido',
          aliases: ['tejidos'],
          clue: 'Conjunto organizado de células semejantes que cumplen una misma función especializada dentro de un organismo multicelular.'
        },
        {
          matchType: 'starts',
          answer: 'trópico',
          aliases: ['trópicos'],
          clue: 'Cada uno de los dos paralelos terrestres situados a unos veintitrés grados del ecuador, llamados de Cáncer y de Capricornio.'
        },
        {
          matchType: 'starts',
          answer: 'trovador',
          aliases: ['trovadores'],
          clue: 'Poeta y compositor culto de la Edad Media, originario del sur de Francia, que creaba canciones de amor cortés.'
        },
        {
          matchType: 'starts',
          answer: 'tsunami',
          aliases: [],
          clue: 'Serie de olas oceánicas gigantescas y destructivas originadas normalmente por un maremoto o una erupción submarina.'
        },
        {
          matchType: 'starts',
          answer: 'transistor',
          aliases: ['transistores'],
          clue: 'Diminuto componente electrónico semiconductor que amplifica o conmuta señales eléctricas, pilar de los ordenadores modernos.'
        },
        {
          matchType: 'starts',
          answer: 'tundra',
          aliases: [],
          clue: 'Ecosistema frío propio de las regiones polares caracterizado por subsuelo permanentemente helado y vegetación baja de musgos y líquenes.'
        },
        {
          matchType: 'starts',
          answer: 'topografía',
          aliases: [],
          clue: 'Técnica y disciplina que estudia y representa con detalle las elevaciones, pendientes y accidentes de un terreno concreto.'
        },
        {
          matchType: 'starts',
          answer: 'taxonomía',
          aliases: [],
          clue: 'Ciencia biológica encargada de clasificar y ordenar a los seres vivos en categorías jerárquicas según su parentesco evolutivo.'
        },
        {
          matchType: 'starts',
          answer: 'traducción',
          aliases: [],
          clue: 'Proceso celular en el que los ribosomas leen el ARN mensajero para fabricar proteínas, o paso de un texto de un idioma a otro.'
        },
        {
          matchType: 'starts',
          answer: 'tributo',
          aliases: ['tributos'],
          clue: 'Pago obligatorio en dinero o en especie que los ciudadanos o pueblos sometidos entregan al Estado o a un gobernante.'
        },
        {
          matchType: 'starts',
          answer: 'tiroides',
          aliases: [],
          clue: 'Glándula endocrina situada en la parte anterior del cuello que produce hormonas clave para regular el metabolismo corporal.'
        }
      ],

      U: [
        {
          matchType: 'starts',
          answer: 'universo',
          aliases: [],
          clue: 'Conjunto total de toda la materia, la energía, el espacio y el tiempo que existen, incluyendo galaxias y estrellas.'
        },
        {
          matchType: 'starts',
          answer: 'unicelular',
          aliases: [],
          clue: 'Organismo vivo cuyo cuerpo está formado por una única célula capaz de realizar todas las funciones vitales, como las bacterias.'
        },
        {
          matchType: 'starts',
          answer: 'ultravioleta',
          aliases: [],
          clue: 'Radiación electromagnética invisible más energética que el extremo morado de la luz visible, emitida por el Sol y filtrada en parte por el ozono.'
        },
        {
          matchType: 'starts',
          answer: 'universidad',
          aliases: [],
          clue: 'Institución de enseñanza superior nacida en la Europa medieval dedicada a la investigación científica y a la formación de titulados.'
        },
        {
          matchType: 'starts',
          answer: 'umbral',
          aliases: [],
          clue: 'Valor mínimo que debe alcanzar un estímulo o una magnitud física para producir una respuesta o un efecto perceptible.'
        },
        {
          matchType: 'starts',
          answer: 'usura',
          aliases: [],
          clue: 'Cobro abusivo e ilegal de intereses excesivamente altos por el préstamo de dinero.'
        },
        {
          matchType: 'starts',
          answer: 'uretra',
          aliases: [],
          clue: 'Conducto del aparato urinario encargado de expulsar la orina desde la vejiga hacia el exterior del cuerpo.'
        },
        {
          matchType: 'starts',
          answer: 'útero',
          aliases: [],
          clue: 'Órgano muscular hueco del aparato reproductor femenino donde se aloja y desarrolla el feto durante el embarazo.'
        },
        {
          matchType: 'starts',
          answer: 'urano',
          aliases: [],
          clue: 'Séptimo planeta del sistema solar, un gigante helado de tono azul verdoso famoso por girar con su eje muy inclinado.'
        },
        {
          matchType: 'starts',
          answer: 'unánime',
          aliases: [],
          clue: 'Adjetivo que indica que todos los miembros de un grupo o asamblea coinciden exactamente en la misma opinión o voto.'
        },
        {
          matchType: 'starts',
          answer: 'ubicuidad',
          aliases: [],
          clue: 'Cualidad o capacidad de estar presente al mismo tiempo en todas partes o en múltiples lugares.'
        },
        {
          matchType: 'starts',
          answer: 'utilitarismo',
          aliases: [],
          clue: 'Corriente ética moderna que juzga la bondad de una acción según su capacidad de producir el mayor bienestar para el mayor número de personas.'
        },
        {
          matchType: 'starts',
          answer: 'unilateral',
          aliases: [],
          clue: 'Decisión o acuerdo adoptado por una sola de las partes implicadas sin contar con el consentimiento de las demás.'
        },
        {
          matchType: 'starts',
          answer: 'ultimátum',
          aliases: ['ultimatum'],
          clue: 'Exigencia final y definitiva que un Estado dirige a otro con un plazo límite bajo amenaza de ruptura o guerra.'
        },
        {
          matchType: 'contains',
          answer: 'acústica',
          aliases: [],
          clue: 'Rama de la física que estudia la producción, transmisión y percepción de las ondas sonoras.'
        },
        {
          matchType: 'contains',
          answer: 'cúmulo',
          aliases: [],
          clue: 'Agrupación densa de estrellas unidas por la gravedad, o nube blanca algodonosa de desarrollo vertical.'
        }
      ],

      V: [
        {
          matchType: 'starts',
          answer: 'valencia',
          aliases: [],
          clue: 'Número que indica la capacidad de combinación de un átomo según los electrones que comparte, cede o gana al formar enlaces.'
        },
        {
          matchType: 'starts',
          answer: 'vacuola',
          aliases: ['vacuolas'],
          clue: 'Orgánulo celular con forma de saco, especialmente grande en las plantas, que almacena agua, nutrientes o sustancias de reserva.'
        },
        {
          matchType: 'starts',
          answer: 'vasallaje',
          aliases: [],
          clue: 'Vínculo medieval de fidelidad y obediencia por el cual un noble juraba servicio militar a un señor a cambio de protección y tierras.'
        },
        {
          matchType: 'starts',
          answer: 'verso',
          aliases: [],
          clue: 'Cada una de las líneas con ritmo y medida determinados en las que se divide tradicionalmente un poema.'
        },
        {
          matchType: 'starts',
          answer: 'vértice',
          aliases: [],
          clue: 'Punto geométrico donde se encuentran dos lados de un ángulo o polígono, o tres o más aristas de un poliedro.'
        },
        {
          matchType: 'starts',
          answer: 'variable',
          aliases: [],
          clue: 'Símbolo matemático o espacio de memoria en programación cuyo valor puede cambiar durante un cálculo o ejecución.'
        },
        {
          matchType: 'starts',
          answer: 'volcán',
          aliases: [],
          clue: 'Abertura de la corteza terrestre por la cual ascienden y se expulsan magma, cenizas y gases procedentes del interior del planeta.'
        },
        {
          matchType: 'starts',
          answer: 'vertebrado',
          aliases: ['vertebrados'],
          clue: 'Animal caracterizado por poseer espina dorsal y un esqueleto interno óseo o cartilaginoso.'
        },
        {
          matchType: 'starts',
          answer: 'vivíparo',
          aliases: ['vivíparos'],
          clue: 'Animal cuyo embrión se desarrolla dentro del cuerpo de la madre y nace ya formado, como ocurre en casi todos los mamíferos.'
        },
        {
          matchType: 'starts',
          answer: 'vaporización',
          aliases: [],
          clue: 'Cambio de estado por el cual una sustancia pasa de líquido a gas, ya sea lentamente o al alcanzar la ebullición.'
        },
        {
          matchType: 'starts',
          answer: 'viscosidad',
          aliases: [],
          clue: 'Propiedad de los líquidos y gases que mide su resistencia interna a fluir, muy alta en la miel y baja en el agua.'
        },
        {
          matchType: 'starts',
          answer: 'veto',
          aliases: [],
          clue: 'Derecho constitucional o diplomático que permite a un jefe de Estado o a una potencia bloquear la aprobación de una ley o resolución.'
        },
        {
          matchType: 'starts',
          answer: 'verosimilitud',
          aliases: [],
          clue: 'Cualidad de una obra literaria o relato que hace creíbles y coherentes sus hechos dentro de la ficción.'
        },
        {
          matchType: 'starts',
          answer: 'volumen',
          aliases: [],
          clue: 'Magnitud física que mide la extensión en tres dimensiones o el espacio ocupado por un cuerpo.'
        },
        {
          matchType: 'starts',
          answer: 'venus',
          aliases: [],
          clue: 'Segundo planeta desde el Sol, cubierto por una densa atmósfera tóxica con intenso efecto invernadero y temperaturas extremas.'
        },
        {
          matchType: 'starts',
          answer: 'vitamina',
          aliases: ['vitaminas'],
          clue: 'Compuesto orgánico esencial que el organismo necesita en pequeñas cantidades a través de la dieta para regular su metabolismo.'
        }
      ],

      W: [
        {
          matchType: 'starts',
          answer: 'web',
          aliases: ['página web'],
          clue: 'Sistema mundial de documentos y páginas enlazadas accesibles a través de internet mediante un navegador.'
        },
        {
          matchType: 'starts',
          answer: 'wifi',
          aliases: ['wi-fi'],
          clue: 'Tecnología inalámbrica de ondas de radio que permite conectar ordenadores, teléfonos y dispositivos a internet sin cables.'
        },
        {
          matchType: 'starts',
          answer: 'washington',
          aliases: ['george washington'],
          clue: 'Capital federal de Estados Unidos y apellido de su primer presidente tras la independencia.'
        },
        {
          matchType: 'starts',
          answer: 'waterloo',
          aliases: [],
          clue: 'Batalla decisiva librada en Bélgica en mil ochocientos quince en la que Napoleón Bonaparte fue derrotado definitivamente.'
        },
        {
          matchType: 'starts',
          answer: 'wagner',
          aliases: ['richard wagner'],
          clue: 'Apellido del célebre compositor alemán del siglo diecinueve autor de monumentales óperas como La valquiria.'
        },
        {
          matchType: 'starts',
          answer: 'weber',
          aliases: [],
          clue: 'Unidad del Sistema Internacional para medir el flujo magnético, y apellido de un influyente sociólogo alemán.'
        },
        {
          matchType: 'starts',
          answer: 'watson',
          aliases: ['james watson'],
          clue: 'Apellido del biólogo codescubridor de la estructura de doble hélice del ADN, y del fiel amigo de Sherlock Holmes.'
        },
        {
          matchType: 'starts',
          answer: 'wilde',
          aliases: ['oscar wilde'],
          clue: 'Apellido del brillante escritor irlandés del siglo diecinueve autor de El retrato de Dorian Gray.'
        },
        {
          matchType: 'contains',
          answer: 'hardware',
          aliases: [],
          clue: 'Conjunto de componentes físicos y tangibles de un sistema informático, como el procesador, los discos o la pantalla.'
        },
        {
          matchType: 'contains',
          answer: 'software',
          aliases: [],
          clue: 'Conjunto de programas, aplicaciones y sistemas operativos que indican a un ordenador qué tareas debe ejecutar.'
        },
        {
          matchType: 'contains',
          answer: 'maxwell',
          aliases: ['james clerk maxwell'],
          clue: 'Apellido del físico escocés del siglo diecinueve que unificó la electricidad y el magnetismo en cuatro ecuaciones fundamentales.'
        },
        {
          matchType: 'contains',
          answer: 'orwell',
          aliases: ['george orwell'],
          clue: 'Apellido del escritor británico autor de las célebres novelas distópicas Rebelión en la granja y Mil novecientos ochenta y cuatro.'
        },
        {
          matchType: 'contains',
          answer: 'twain',
          aliases: ['mark twain'],
          clue: 'Apellido del escritor estadounidense creador de Las aventuras de Tom Sawyer y Huckleberry Finn.'
        },
        {
          matchType: 'contains',
          answer: 'taiwán',
          aliases: ['taiwan'],
          clue: 'Isla del este de Asia situada frente a la costa sureste de China, potencia mundial en microchips, cuya capital es Taipéi.'
        },
        {
          matchType: 'contains',
          answer: 'kuwait',
          aliases: [],
          clue: 'Pequeño país árabe situado en el extremo norte del golfo Pérsico, célebre por sus abundantes reservas de petróleo.'
        },
        {
          matchType: 'contains',
          answer: 'hollywood',
          aliases: [],
          clue: 'Famoso distrito de Los Ángeles convertido desde principios del siglo veinte en el gran centro mundial de la industria cinematográfica.'
        }
      ],

      X: [
        {
          matchType: 'starts',
          answer: 'xenón',
          aliases: [],
          clue: 'Gas noble pesado e incoloro empleado en lámparas de flash, faros potentes y propulsores iónicos espaciales.'
        },
        {
          matchType: 'starts',
          answer: 'xenofobia',
          aliases: [],
          clue: 'Rechazo, hostilidad o miedo irracional hacia las personas extranjeras o procedentes de otras culturas.'
        },
        {
          matchType: 'starts',
          answer: 'xilema',
          aliases: [],
          clue: 'Tejido vegetal vascular encargado de transportar el agua y las sales minerales desde las raíces hasta las hojas.'
        },
        {
          matchType: 'starts',
          answer: 'xilografía',
          aliases: [],
          clue: 'Antigua técnica artística de grabado e impresión mediante planchas de madera tallada en relieve.'
        },
        {
          matchType: 'contains',
          answer: 'exotérmica',
          aliases: ['exotérmico'],
          clue: 'Reacción química que libera energía en forma de calor hacia el entorno al producirse.'
        },
        {
          matchType: 'contains',
          answer: 'exoesqueleto',
          aliases: [],
          clue: 'Cubierta externa rígida que protege y sostiene el cuerpo de animales como los insectos, arácnidos y crustáceos.'
        },
        {
          matchType: 'contains',
          answer: 'extinción',
          aliases: [],
          clue: 'Desaparición definitiva de todos los individuos de una especie biológica sobre la Tierra.'
        },
        {
          matchType: 'contains',
          answer: 'hexágono',
          aliases: [],
          clue: 'Polígono plano formado exactamente por seis lados y seis vértices.'
        },
        {
          matchType: 'contains',
          answer: 'marxismo',
          aliases: [],
          clue: 'Corriente política, económica y filosófica del siglo diecinueve basada en la lucha de clases y en la crítica al capitalismo expuesta en El capital.'
        },
        {
          matchType: 'contains',
          answer: 'existencialismo',
          aliases: [],
          clue: 'Corriente filosófica del siglo veinte, representada por Sartre y Camus, centrada en la libertad individual y el sentido de la vida humana.'
        },
        {
          matchType: 'contains',
          answer: 'exilio',
          aliases: [],
          clue: 'Separación forzada o voluntaria de una persona de su país de origen, habitualmente por motivos políticos.'
        },
        {
          matchType: 'contains',
          answer: 'óxido',
          aliases: ['óxidos'],
          clue: 'Compuesto químico binario que se forma al combinarse el oxígeno con otro elemento metálico o no metálico.'
        },
        {
          matchType: 'contains',
          answer: 'píxel',
          aliases: ['pixel', 'píxeles'],
          clue: 'Unidad mínima de color e información luminosa que compone una imagen digital en una pantalla.'
        },
        {
          matchType: 'contains',
          answer: 'exactitud',
          aliases: [],
          clue: 'Grado de cercanía que existe entre el valor obtenido en una medición experimental y el valor real o verdadero.'
        },
        {
          matchType: 'contains',
          answer: 'córtex',
          aliases: ['cortex'],
          clue: 'Capa externa de sustancia gris que recubre los hemisferios del cerebro, esencial para el pensamiento y el lenguaje.'
        },
        {
          matchType: 'contains',
          answer: 'anexión',
          aliases: [],
          clue: 'Incorporación unilateral de un territorio extranjero a la soberanía de otro Estado, por la fuerza o por tratado.'
        }
      ],

      Y: [
        {
          matchType: 'starts',
          answer: 'yacimiento',
          aliases: [],
          clue: 'Lugar natural donde se acumulan de forma concentrada minerales, combustibles fósiles o restos arqueológicos.'
        },
        {
          matchType: 'starts',
          answer: 'yugular',
          aliases: [],
          clue: 'Cada una de las venas principales del cuello encargadas de devolver la sangre desde la cabeza hacia el corazón.'
        },
        {
          matchType: 'starts',
          answer: 'yucatán',
          aliases: [],
          clue: 'Extensa península del sureste de México que albergó grandes ciudades antiguas y el cráter del asteroide que extinguió a los dinosaurios.'
        },
        {
          matchType: 'starts',
          answer: 'yuxtaposición',
          aliases: [],
          clue: 'Procedimiento gramatical que une dos o más oraciones simples sin nexos, separándolas únicamente mediante signos de puntuación.'
        },
        {
          matchType: 'starts',
          answer: 'yarda',
          aliases: [],
          clue: 'Unidad de longitud del sistema anglosajón equivalente a tres pies o a poco más de noventa y un centímetros.'
        },
        {
          matchType: 'starts',
          answer: 'yen',
          aliases: [],
          clue: 'Moneda oficial de curso legal en Japón, una de las divisas más negociadas en los mercados financieros internacionales.'
        },
        {
          matchType: 'contains',
          answer: 'mayas',
          aliases: ['maya'],
          clue: 'Antigua civilización mesoamericana célebre por sus ciudades de piedra, su escritura glífica y sus precisos cálculos astronómicos.'
        },
        {
          matchType: 'contains',
          answer: 'ensayo',
          aliases: [],
          clue: 'Género literario en prosa en el que un autor expone, analiza y defiende con libertad su punto de vista sobre un tema.'
        },
        {
          matchType: 'contains',
          answer: 'virrey',
          aliases: [],
          clue: 'Máximo representante personal del monarca español encargado de gobernar un extenso territorio colonial en América.'
        },
        {
          matchType: 'contains',
          answer: 'plebeyo',
          aliases: ['plebeyos'],
          clue: 'Ciudadano libre de la antigua Roma que no pertenecía a las familias nobles patricias y luchó por obtener derechos políticos.'
        },
        {
          matchType: 'contains',
          answer: 'coyuntura',
          aliases: [],
          clue: 'Combinación concreta de factores políticos, económicos y sociales que caracteriza un momento histórico determinado.'
        },
        {
          matchType: 'contains',
          answer: 'goya',
          aliases: ['francisco de goya'],
          clue: 'Apellido del genial pintor español autor de Los fusilamientos del tres de mayo y las Pinturas negras.'
        },
        {
          matchType: 'contains',
          answer: 'byte',
          aliases: ['bytes'],
          clue: 'Unidad básica de almacenamiento informático compuesta por ocho bits, capaz de representar un carácter.'
        },
        {
          matchType: 'contains',
          answer: 'himalaya',
          aliases: [],
          clue: 'Cordillera más alta de la Tierra, situada en Asia, donde se alza el monte Everest.'
        },
        {
          matchType: 'contains',
          answer: 'troya',
          aliases: [],
          clue: 'Antigua ciudad de Asia Menor cuyo asedio de diez años inspiró los poemas homéricos y la célebre estratagema del caballo de madera.'
        },
        {
          matchType: 'contains',
          answer: 'disyuntiva',
          aliases: [],
          clue: 'Situación difícil en la que es obligatorio elegir entre dos opciones contrarias o excluyentes.'
        }
      ],

      Z: [
        {
          matchType: 'starts',
          answer: 'zafiro',
          aliases: [],
          clue: 'Piedra preciosa muy dura perteneciente a la familia del corindón, célebre por su característico color azul intenso.'
        },
        {
          matchType: 'starts',
          answer: 'zar',
          aliases: [],
          clue: 'Título imperial que llevaron los soberanos absolutos de Rusia desde el siglo dieciséis hasta la revolución de mil novecientos diecisiete.'
        },
        {
          matchType: 'starts',
          answer: 'zarzuela',
          aliases: [],
          clue: 'Género lírico escénico español que combina fragmentos hablados con números musicales cantados y bailados.'
        },
        {
          matchType: 'starts',
          answer: 'zócalo',
          aliases: [],
          clue: 'Base arquitectónica inferior de un edificio o columna, y nombre tradicional de la gran plaza central de Ciudad de México.'
        },
        {
          matchType: 'starts',
          answer: 'zodiaco',
          aliases: ['zodíaco'],
          clue: 'Franja imaginaria de la esfera celeste dividida en doce constelaciones por la que parece desplazarse el Sol a lo largo del año.'
        },
        {
          matchType: 'starts',
          answer: 'zoonosis',
          aliases: [],
          clue: 'Enfermedad infecciosa que se transmite de forma natural desde los animales vertebrados a los seres humanos.'
        },
        {
          matchType: 'starts',
          answer: 'zooplancton',
          aliases: [],
          clue: 'Conjunto de diminutos organismos animales microscópicos que flotan a la deriva en aguas marinas o dulces.'
        },
        {
          matchType: 'contains',
          answer: 'azteca',
          aliases: ['aztecas'],
          clue: 'Civilización mesoamericana que fundó la ciudad de Tenochtitlán en el valle de México antes de la llegada de los españoles.'
        },
        {
          matchType: 'contains',
          answer: 'horizonte',
          aliases: [],
          clue: 'Línea imaginaria donde parecen juntarse el cielo y la superficie de la Tierra o el mar desde el punto de vista del observador.'
        },
        {
          matchType: 'contains',
          answer: 'caliza',
          aliases: [],
          clue: 'Roca sedimentaria muy abundante compuesta principalmente por carbonato de calcio, en la que el agua suele excavar cuevas.'
        },
        {
          matchType: 'contains',
          answer: 'cruzada',
          aliases: ['cruzadas'],
          clue: 'Expedición militar organizada por reinos cristianos europeos durante la Edad Media con el objetivo de conquistar Tierra Santa.'
        },
        {
          matchType: 'contains',
          answer: 'mestizaje',
          aliases: [],
          clue: 'Proceso histórico de encuentro y mezcla biológica y cultural entre pueblos de distintos orígenes, clave en la identidad americana.'
        },
        {
          matchType: 'contains',
          answer: 'desplazamiento',
          aliases: [],
          clue: 'Magnitud física vectorial que mide el cambio neto de posición en línea recta desde el punto inicial hasta el final de un movimiento.'
        },
        {
          matchType: 'contains',
          answer: 'razonamiento',
          aliases: [],
          clue: 'Proceso mental mediante el cual se enlazan ideas y premisas para llegar de forma lógica a una conclusión.'
        },
        {
          matchType: 'contains',
          answer: 'azufre',
          aliases: [],
          clue: 'Elemento químico no metálico de color amarillo intenso y olor penetrante, frecuente en zonas volcánicas.'
        },
        {
          matchType: 'contains',
          answer: 'amazonas',
          aliases: [],
          clue: 'Río más caudaloso del planeta y gigantesca selva tropical sudamericana considerada el mayor pulmón verde de la Tierra.'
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

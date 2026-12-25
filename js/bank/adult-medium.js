(function (global) {
  'use strict';

  const BANK_DATA = {
    'adult-medium': {
      A: [
        {
          matchType: 'starts',
          answer: 'alegoría',
          aliases: [],
          clue: 'Representación simbólica de ideas abstractas mediante figuras humanas, animales o acciones cotidianas en el arte y la literatura.'
        },
        {
          matchType: 'starts',
          answer: 'armisticio',
          aliases: [],
          clue: 'Acuerdo formal entre bandos beligerantes para suspender las hostilidades armadas antes de firmar la paz definitiva.'
        },
        {
          matchType: 'starts',
          answer: 'arbotante',
          aliases: [],
          clue: 'Arco exterior característico de las catedrales góticas que transmite el empuje de las bóvedas hacia un contrafuerte.'
        },
        {
          matchType: 'starts',
          answer: 'antología',
          aliases: [],
          clue: 'Colección seleccionada de textos literarios, poemas o piezas musicales representativas de un autor o una época.'
        },
        {
          matchType: 'starts',
          answer: 'apogeo',
          aliases: [],
          clue: 'Punto de máximo esplendor, grandeza o intensidad que alcanza una civilización, carrera artística o fenómeno histórico.'
        },
        {
          matchType: 'starts',
          answer: 'autarquía',
          aliases: [],
          clue: 'Sistema económico y político en el que un Estado pretende abastecerse únicamente con sus propios recursos sin importar bienes.'
        },
        {
          matchType: 'starts',
          answer: 'aria',
          aliases: [],
          clue: 'Composición musical escrita para una sola voz con acompañamiento orquestal, habitual como momento cumbre en una ópera.'
        },
        {
          matchType: 'starts',
          answer: 'arquetipo',
          aliases: [],
          clue: 'Modelo original y ejemplar que sirve de pauta universal en el arte, la mitología o la psicología analítica.'
        },
        {
          matchType: 'starts',
          answer: 'anfiteatro',
          aliases: [],
          clue: 'Edificio clásico de planta circular u ovalada con gradas alrededor de una arena, como el Coliseo romano.'
        },
        {
          matchType: 'starts',
          answer: 'anticuerpo',
          aliases: ['anticuerpos'],
          clue: 'Proteína producida por el sistema inmunitario para identificar y neutralizar bacterias, virus u otras sustancias extrañas.'
        },
        {
          matchType: 'starts',
          answer: 'arbitraje',
          aliases: [],
          clue: 'Procedimiento extrajudicial en el que un tercero imparcial resuelve un conflicto comercial, laboral o deportivo.'
        },
        {
          matchType: 'starts',
          answer: 'acrópolis',
          aliases: [],
          clue: 'Parte más alta y fortificada de las antiguas ciudades griegas, famosa por albergar el Partenón en Atenas.'
        },
        {
          matchType: 'starts',
          answer: 'anatema',
          aliases: [],
          clue: 'Condena solemne de exclusión religiosa o reprobación moral rotunda contra una persona o doctrina.'
        },
        {
          matchType: 'starts',
          answer: 'aguafuerte',
          aliases: [],
          clue: 'Técnica de grabado artístico en la que se corroe una plancha metálica mediante ácido nítrico, célebre en la obra de Goya.'
        },
        {
          matchType: 'starts',
          answer: 'albedrío',
          aliases: [],
          clue: 'Potestad humana de obrar y elegir por reflexión propia, a menudo precedida en filosofía por el adjetivo libre.'
        },
        {
          matchType: 'starts',
          answer: 'amortización',
          aliases: [],
          clue: 'Proceso contable y financiero de extinguir gradualmente una deuda o reflejar la pérdida de valor de un activo con el tiempo.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'burguesía',
          aliases: [],
          clue: 'Clase social urbana surgida en la Edad Media y consolidada con el capitalismo, vinculada al comercio y la industria.'
        },
        {
          matchType: 'starts',
          answer: 'baluarte',
          aliases: [],
          clue: 'Bastión pentagonal de una fortaleza antigua o, en sentido figurado, defensa firme de una institución o causa.'
        },
        {
          matchType: 'starts',
          answer: 'barítono',
          aliases: [],
          clue: 'Voz masculina intermedia entre el tenor y el bajo, muy frecuente en personajes dramáticos de ópera.'
        },
        {
          matchType: 'starts',
          answer: 'bóveda',
          aliases: [],
          clue: 'Obra arquitectónica de forma arqueada que cubre el espacio comprendido entre muros o pilares.'
        },
        {
          matchType: 'starts',
          answer: 'bursátil',
          aliases: [],
          clue: 'Adjetivo relativo a la bolsa de valores, sus índices y las operaciones de compraventa de acciones.'
        },
        {
          matchType: 'starts',
          answer: 'biografía',
          aliases: [],
          clue: 'Relato escrito que narra la vida, trayectoria y hechos más relevantes de una persona real.'
        },
        {
          matchType: 'starts',
          answer: 'basílica',
          aliases: [],
          clue: 'Edificio monumental romano destinado a asambleas y tribunales cuyo modelo adoptaron después las grandes iglesias cristianas.'
        },
        {
          matchType: 'starts',
          answer: 'batuta',
          aliases: [],
          clue: 'Varilla ligera y delgada con la que el director de orquesta marca el compás y guía a los músicos.'
        },
        {
          matchType: 'starts',
          answer: 'balada',
          aliases: [],
          clue: 'Composición poética o musical de tono narrativo y carácter melancólico o romántico.'
        },
        {
          matchType: 'starts',
          answer: 'bicameral',
          aliases: [],
          clue: 'Sistema parlamentario compuesto por dos cámaras legislativas diferenciadas, como el Congreso y el Senado.'
        },
        {
          matchType: 'starts',
          answer: 'biodiversidad',
          aliases: [],
          clue: 'Variedad y riqueza de especies animales, vegetales y microorganismos que coexisten en un ecosistema o en el planeta.'
        },
        {
          matchType: 'starts',
          answer: 'beligerante',
          aliases: [],
          clue: 'Nación, grupo o individuo que participa activamente en una guerra o adopta una postura abiertamente combativa.'
        },
        {
          matchType: 'starts',
          answer: 'bohemia',
          aliases: ['bohemio'],
          clue: 'Estilo de vida libre, inconformista y apartado de las convenciones sociales asociado a artistas y escritores del siglo diecinueve.'
        },
        {
          matchType: 'starts',
          answer: 'banal',
          aliases: [],
          clue: 'Adjetivo que califica aquello que resulta trivial, insustancial o falto de originalidad y profundidad.'
        },
        {
          matchType: 'starts',
          answer: 'bodegón',
          aliases: [],
          clue: 'Género pictórico también conocido como naturaleza muerta que representa alimentos, flores y utensilios cotidianos.'
        },
        {
          matchType: 'starts',
          answer: 'barómetro',
          aliases: [],
          clue: 'Instrumento meteorológico inventado por Torricelli para medir la presión atmosférica.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'cúpula',
          aliases: [],
          clue: 'Bóveda semiesférica que corona un edificio monumental, célebre en el Panteón de Roma y San Pedro del Vaticano.'
        },
        {
          matchType: 'starts',
          answer: 'contrapunto',
          aliases: [],
          clue: 'Técnica de composición polifónica que combina dos o más melodías independientes en armonía, dominada por Bach.'
        },
        {
          matchType: 'starts',
          answer: 'carabela',
          aliases: [],
          clue: 'Embarcación ligera a vela de los siglos quince y dieciséis empleada en las grandes expediciones marítimas ibéricas.'
        },
        {
          matchType: 'starts',
          answer: 'cisma',
          aliases: [],
          clue: 'División o escisión profunda producida en el seno de una iglesia, partido político o comunidad.'
        },
        {
          matchType: 'starts',
          answer: 'cubismo',
          aliases: [],
          clue: 'Movimiento pictórico de vanguardia encabezado por Picasso y Braque que fragmenta los objetos en planos geométricos.'
        },
        {
          matchType: 'starts',
          answer: 'censura',
          aliases: [],
          clue: 'Control oficial ejercido por una autoridad para examinar, recortar o prohibir libros, películas o discursos públicos.'
        },
        {
          matchType: 'starts',
          answer: 'cártel',
          aliases: ['cartel'],
          clue: 'Acuerdo ilegal entre varias empresas competidoras para fijar precios, repartirse el mercado y limitar la competencia.'
        },
        {
          matchType: 'starts',
          answer: 'cineasta',
          aliases: [],
          clue: 'Persona dedicada profesionalmente a la creación, producción y dirección de películas.'
        },
        {
          matchType: 'starts',
          answer: 'claustro',
          aliases: [],
          clue: 'Galería porticada que rodea el patio interior de un monasterio o catedral, y también junta de profesores universitarios.'
        },
        {
          matchType: 'starts',
          answer: 'catalizador',
          aliases: [],
          clue: 'Sustancia química que acelera o facilita una reacción sin consumirse durante el proceso.'
        },
        {
          matchType: 'starts',
          answer: 'códice',
          aliases: [],
          clue: 'Libro manuscrito antiguo formado por cuadernos cosidos de pergamino o papel, anterior a la imprenta moderna.'
        },
        {
          matchType: 'starts',
          answer: 'cosmopolita',
          aliases: [],
          clue: 'Persona o ciudad abierta a influencias de todo el mundo y habituada a convivir con culturas diversas.'
        },
        {
          matchType: 'starts',
          answer: 'cónclave',
          aliases: [],
          clue: 'Asamblea secreta de cardenales reunidos bajo llave en la Capilla Sixtina para elegir a un nuevo papa.'
        },
        {
          matchType: 'starts',
          answer: 'catacumba',
          aliases: ['catacumbas'],
          clue: 'Galería subterránea excavada en la antigüedad para enterrar difuntos y usada como refugio por los primeros cristianos.'
        },
        {
          matchType: 'starts',
          answer: 'costumbrismo',
          aliases: [],
          clue: 'Tendencia literaria y pictórica del siglo diecinueve dedicada a retratar con detalle los usos y tipos populares de una sociedad.'
        },
        {
          matchType: 'starts',
          answer: 'cromosoma',
          aliases: ['cromosomas'],
          clue: 'Estructura filamentosa del núcleo celular compuesta de ADN que contiene la información genética hereditaria.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'deflación',
          aliases: [],
          clue: 'Caída generalizada y prolongada del nivel de precios de bienes y servicios en una economía.'
        },
        {
          matchType: 'starts',
          answer: 'dinastía',
          aliases: [],
          clue: 'Serie de soberanos o gobernantes pertenecientes a una misma familia que se suceden en el poder durante generaciones.'
        },
        {
          matchType: 'starts',
          answer: 'dramaturgo',
          aliases: ['dramaturga'],
          clue: 'Escritor especializado en componer obras concebidas para ser representadas en un escenario teatral.'
        },
        {
          matchType: 'starts',
          answer: 'diplomacia',
          aliases: [],
          clue: 'Ciencia y arte de gestionar las relaciones internacionales y negociar acuerdos pacíficos entre Estados.'
        },
        {
          matchType: 'starts',
          answer: 'dividendo',
          aliases: ['dividendos'],
          clue: 'Parte de los beneficios netos que una sociedad mercantil reparte periódicamente entre sus accionistas.'
        },
        {
          matchType: 'starts',
          answer: 'dórico',
          aliases: ['dórica'],
          clue: 'El más antiguo y sobrio de los tres órdenes arquitectónicos clásicos griegos, de columnas estriadas sin basa.'
        },
        {
          matchType: 'starts',
          answer: 'duopolio',
          aliases: [],
          clue: 'Estructura de mercado dominada exclusivamente por dos empresas oferentes que concentran la mayor parte de la demanda.'
        },
        {
          matchType: 'starts',
          answer: 'decreto',
          aliases: [],
          clue: 'Disposición normativa dictada por el poder ejecutivo o un jefe de Estado con fuerza de ley o reglamento.'
        },
        {
          matchType: 'starts',
          answer: 'diorama',
          aliases: [],
          clue: 'Maqueta tridimensional escenificada con fondos pintados e iluminación para recrear escenas históricas o naturales.'
        },
        {
          matchType: 'starts',
          answer: 'despotismo',
          aliases: [],
          clue: 'Forma de gobierno absoluta y arbitraria ejercida sin sujeción a leyes, célebre en su variante ilustrada del siglo dieciocho.'
        },
        {
          matchType: 'starts',
          answer: 'diletante',
          aliases: [],
          clue: 'Aficionado a las artes o las ciencias que las cultiva por placer sin rigor profesional.'
        },
        {
          matchType: 'starts',
          answer: 'doctrina',
          aliases: [],
          clue: 'Conjunto coherente de enseñanzas, principios teóricos o normas defendidas por una escuela, religión o corriente política.'
        },
        {
          matchType: 'starts',
          answer: 'detractor',
          aliases: ['detractora'],
          clue: 'Persona que critica abiertamente, desacredita o se opone con firmeza a una obra, idea o figura pública.'
        },
        {
          matchType: 'starts',
          answer: 'decibelio',
          aliases: ['decibel'],
          clue: 'Unidad logarítmica utilizada en acústica para medir la intensidad relativa del sonido.'
        },
        {
          matchType: 'starts',
          answer: 'documental',
          aliases: [],
          clue: 'Género cinematográfico o televisivo de no ficción que retrata aspectos reales de la historia, la ciencia o la sociedad.'
        },
        {
          matchType: 'starts',
          answer: 'dintel',
          aliases: [],
          clue: 'Elemento estructural horizontal que se apoya sobre dos columnas o jambas para cubrir el vano de una puerta o ventana.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'epílogo',
          aliases: [],
          clue: 'Parte final de una novela, película o discurso que recapitula los hechos o revela el destino ulterior de los personajes.'
        },
        {
          matchType: 'starts',
          answer: 'embargo',
          aliases: [],
          clue: 'Retención judicial de bienes por impago o prohibición comercial impuesta por un Estado contra otro país.'
        },
        {
          matchType: 'starts',
          answer: 'eclíptica',
          aliases: [],
          clue: 'Plano y línea aparente que describe el Sol en el firmamento a lo largo del año debido a la órbita terrestre.'
        },
        {
          matchType: 'starts',
          answer: 'editorial',
          aliases: [],
          clue: 'Artículo periodístico sin firma que expresa la postura oficial de un medio de comunicación, o empresa que publica libros.'
        },
        {
          matchType: 'starts',
          answer: 'elegía',
          aliases: [],
          clue: 'Composición poética de tono melancólico dedicada a lamentar una muerte o una pérdida dolorosa.'
        },
        {
          matchType: 'starts',
          answer: 'elocuencia',
          aliases: [],
          clue: 'Facultad de hablar o escribir con eficacia, claridad y fuerza persuasiva para conmover a los oyentes.'
        },
        {
          matchType: 'starts',
          answer: 'emancipación',
          aliases: [],
          clue: 'Liberación legal o histórica de una persona, clase social o territorio respecto de una tutela o dominio extranjero.'
        },
        {
          matchType: 'starts',
          answer: 'enciclopedia',
          aliases: [],
          clue: 'Obra monumental de consulta que reúne de manera ordenada el saber humano, emblema intelectual de la Ilustración francesa.'
        },
        {
          matchType: 'starts',
          answer: 'endémico',
          aliases: ['endémica'],
          clue: 'Adjetivo aplicado a una especie biológica o enfermedad propia y exclusiva de una región geográfica concreta.'
        },
        {
          matchType: 'starts',
          answer: 'enigma',
          aliases: [],
          clue: 'Dicho o asunto de sentido oculto difícil de descifrar, y nombre de la máquina de cifrado alemana de la Segunda Guerra Mundial.'
        },
        {
          matchType: 'starts',
          answer: 'entropía',
          aliases: [],
          clue: 'Magnitud termodinámica que mide el grado de desorden molecular de un sistema o la energía no utilizable para producir trabajo.'
        },
        {
          matchType: 'starts',
          answer: 'epicureísmo',
          aliases: [],
          clue: 'Escuela filosófica griega que identifica la felicidad con la búsqueda serena y moderada del placer y la ausencia de turbación.'
        },
        {
          matchType: 'starts',
          answer: 'equinoccio',
          aliases: [],
          clue: 'Momento astronómico que ocurre dos veces al año en el que el día y la noche tienen exactamente la misma duración.'
        },
        {
          matchType: 'starts',
          answer: 'escenografía',
          aliases: [],
          clue: 'Arte de diseñar, construir e iluminar los decorados y el ambiente visual de un espectáculo teatral o cinematográfico.'
        },
        {
          matchType: 'starts',
          answer: 'esfinge',
          aliases: [],
          clue: 'Estatua monumental del antiguo Egipto con cuerpo de león recostado y cabeza humana, como la de Guiza.'
        },
        {
          matchType: 'starts',
          answer: 'estética',
          aliases: [],
          clue: 'Rama de la filosofía dedicada al estudio de la belleza, la sensibilidad y los fundamentos de la creación artística.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'filarmónica',
          aliases: ['filarmónico'],
          clue: 'Sociedad o gran orquesta sinfónica consagrada al cultivo y difusión de la música clásica.'
        },
        {
          matchType: 'starts',
          answer: 'fachada',
          aliases: [],
          clue: 'Paramento exterior principal de un edificio, especialmente el que concentra su diseño monumental y ornamental.'
        },
        {
          matchType: 'starts',
          answer: 'fábula',
          aliases: [],
          clue: 'Relato breve de ficción, a menudo protagonizado por animales personificados, que concluye con una enseñanza moral.'
        },
        {
          matchType: 'starts',
          answer: 'falange',
          aliases: [],
          clue: 'Formación compacta de infantería pesada con lanzas largas empleada en la antigua Grecia y Macedonia, y también cada hueso de los dedos.'
        },
        {
          matchType: 'starts',
          answer: 'faraón',
          aliases: [],
          clue: 'Título que recibían los antiguos monarcas de Egipto, considerados soberanos absolutos de origen divino.'
        },
        {
          matchType: 'starts',
          answer: 'fauvismo',
          aliases: [],
          clue: 'Movimiento pictórico francés de comienzos del siglo veinte encabezado por Matisse y célebre por el uso intenso y libre del color.'
        },
        {
          matchType: 'starts',
          answer: 'federalismo',
          aliases: [],
          clue: 'Doctrina política que organiza un Estado mediante la unión de territorios autónomos que comparten un gobierno central.'
        },
        {
          matchType: 'starts',
          answer: 'fideicomiso',
          aliases: [],
          clue: 'Figura jurídica mediante la cual una persona confía bienes o capital a un administrador para que los gestione con un fin concreto.'
        },
        {
          matchType: 'starts',
          answer: 'filmografía',
          aliases: [],
          clue: 'Relación completa y cronológica de todas las películas dirigidas, escritas o protagonizadas por una figura del cine.'
        },
        {
          matchType: 'starts',
          answer: 'fisión',
          aliases: [],
          clue: 'Reacción nuclear en la que el núcleo de un átomo pesado se divide en fragmentos más ligeros liberando enorme energía.'
        },
        {
          matchType: 'starts',
          answer: 'flamenco',
          aliases: [],
          clue: 'Expresión artística andaluza declarada patrimonio de la humanidad que integra cante, baile y toque de guitarra.'
        },
        {
          matchType: 'starts',
          answer: 'folclore',
          aliases: ['folklore'],
          clue: 'Conjunto de tradiciones, leyendas, música, danzas y costumbres populares transmitidas de generación en generación.'
        },
        {
          matchType: 'starts',
          answer: 'fotosíntesis',
          aliases: [],
          clue: 'Proceso bioquímico mediante el cual las plantas y algas transforman la luz solar y el dióxido de carbono en materia orgánica y oxígeno.'
        },
        {
          matchType: 'starts',
          answer: 'friso',
          aliases: [],
          clue: 'Banda horizontal decorada con relieves escultóricos situada en la parte superior de los templos clásicos entre el arquitrabe y la cornisa.'
        },
        {
          matchType: 'starts',
          answer: 'fuga',
          aliases: [],
          clue: 'Forma de composición musical polifónica basada en la imitación sucesiva de un tema por varias voces, perfeccionada por Bach.'
        },
        {
          matchType: 'starts',
          answer: 'futurismo',
          aliases: [],
          clue: 'Vanguardia artística italiana nacida en mil novecientos nueve que exaltaba la velocidad, las máquinas y la modernidad industrial.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gárgola',
          aliases: [],
          clue: 'Escultura grotesca o fantástica de piedra que sobresale de los tejados góticos para desaguar la lluvia lejos del muro.'
        },
        {
          matchType: 'starts',
          answer: 'grabado',
          aliases: [],
          clue: 'Disciplina artística que consiste en tallar o incidir una matriz de madera o metal para estampar múltiples copias sobre papel.'
        },
        {
          matchType: 'starts',
          answer: 'genoma',
          aliases: [],
          clue: 'Conjunto completo de la información genética contenida en los cromosomas de un organismo vivo.'
        },
        {
          matchType: 'starts',
          answer: 'gerundio',
          aliases: [],
          clue: 'Forma verbal no personal terminada en ando o iendo que expresa acción en curso o modo de realizarla.'
        },
        {
          matchType: 'starts',
          answer: 'guionista',
          aliases: [],
          clue: 'Escritor encargado de redactar los diálogos, escenas y estructura narrativa de una película o serie.'
        },
        {
          matchType: 'starts',
          answer: 'gala',
          aliases: [],
          clue: 'Acto festivo o ceremonia solemne de gran etiqueta en la que se entregan premios culturales o se celebran estrenos.'
        },
        {
          matchType: 'starts',
          answer: 'galaxia',
          aliases: [],
          clue: 'Inmensa agrupación gravitatoria de miles de millones de estrellas, polvo interestelar y nebulosas, como la Vía Láctea.'
        },
        {
          matchType: 'starts',
          answer: 'galeón',
          aliases: [],
          clue: 'Gran navío armado a vela de alto bordo utilizado por España entre los siglos dieciséis y dieciocho para el comercio transoceánico.'
        },
        {
          matchType: 'starts',
          answer: 'garante',
          aliases: [],
          clue: 'Persona, Estado o institución que respalda y asegura el cumplimiento de un acuerdo, deuda o derecho constitucional.'
        },
        {
          matchType: 'starts',
          answer: 'gastronomía',
          aliases: [],
          clue: 'Arte de preparar buena comida y estudio cultural de los ingredientes, técnicas y tradiciones culinarias de un pueblo.'
        },
        {
          matchType: 'starts',
          answer: 'genealogía',
          aliases: [],
          clue: 'Disciplina que investiga y traza el árbol de ascendientes y descendientes de una familia o estirpe.'
        },
        {
          matchType: 'starts',
          answer: 'génesis',
          aliases: [],
          clue: 'Origen, principio y proceso de formación de un fenómeno histórico, artístico o científico, y primer libro bíblico.'
        },
        {
          matchType: 'starts',
          answer: 'geodesia',
          aliases: [],
          clue: 'Ciencia matemática y geofísica que determina la forma exacta, las dimensiones y el campo gravitatorio de la Tierra.'
        },
        {
          matchType: 'starts',
          answer: 'glaciar',
          aliases: [],
          clue: 'Masa gigantesca de hielo acumulado en zonas polares o de alta montaña que se desplaza lentamente por la gravedad.'
        },
        {
          matchType: 'starts',
          answer: 'glosario',
          aliases: [],
          clue: 'Catálogo ordenado alfabéticamente de términos técnicos o poco frecuentes de una obra acompañado de sus definiciones.'
        },
        {
          matchType: 'starts',
          answer: 'gravamen',
          aliases: [],
          clue: 'Carga fiscal, impuesto o obligación económica que recae sobre una propiedad, renta o transacción.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hemisferio',
          aliases: [],
          clue: 'Cada una de las dos mitades en que el ecuador o un meridiano divide la esfera terrestre, o cada lado del cerebro.'
        },
        {
          matchType: 'starts',
          answer: 'hipoteca',
          aliases: [],
          clue: 'Derecho real de garantía sobre un bien inmueble que respalda el pago de un préstamo bancario.'
        },
        {
          matchType: 'starts',
          answer: 'humanismo',
          aliases: [],
          clue: 'Corriente intelectual del Renacimiento que situó a la persona, la razón y el estudio de los clásicos grecolatinos en el centro del saber.'
        },
        {
          matchType: 'starts',
          answer: 'heráldica',
          aliases: [],
          clue: 'Disciplina histórica dedicada al estudio, diseño e interpretación de los escudos de armas y blasones.'
        },
        {
          matchType: 'starts',
          answer: 'herejía',
          aliases: [],
          clue: 'Doctrina religiosa declarada contraria a los principios oficiales de una Iglesia, perseguida duramente en la Edad Media.'
        },
        {
          matchType: 'starts',
          answer: 'hiperinflación',
          aliases: [],
          clue: 'Aumento descontrolado y vertiginoso de los precios que destruye rápidamente el valor de la moneda de un país.'
        },
        {
          matchType: 'starts',
          answer: 'hipótesis',
          aliases: [],
          clue: 'Suposición provisional formulada al inicio de una investigación científica para ser comprobada o refutada mediante experimentos.'
        },
        {
          matchType: 'starts',
          answer: 'holocausto',
          aliases: [],
          clue: 'Genocidio sistemático perpetrado por el régimen nazi contra el pueblo judío y otras minorías durante la Segunda Guerra Mundial.'
        },
        {
          matchType: 'starts',
          answer: 'homónimo',
          aliases: ['homónima'],
          clue: 'Palabra que se pronuncia o escribe igual que otra pero posee distinto significado, o persona que lleva el mismo nombre que otra.'
        },
        {
          matchType: 'starts',
          answer: 'horda',
          aliases: [],
          clue: 'Comunidad nómada guerrera de las estepas asiáticas, como la de los mongoles, o muchedumbre desordenada y violenta.'
        },
        {
          matchType: 'starts',
          answer: 'hidrógeno',
          aliases: [],
          clue: 'Elemento químico más ligero y abundante del universo, cuyo número atómico es uno y compone el agua junto con el oxígeno.'
        },
        {
          matchType: 'starts',
          answer: 'himno',
          aliases: [],
          clue: 'Composición musical y poética solemne creada para honrar a una patria, una institución o una divinidad.'
        },
        {
          matchType: 'starts',
          answer: 'hectárea',
          aliases: [],
          clue: 'Medida de superficie agraria equivalente a diez mil metros cuadrados, es decir, un cuadrado de cien metros de lado.'
        },
        {
          matchType: 'starts',
          answer: 'helenismo',
          aliases: [],
          clue: 'Periodo histórico y cultural posterior a Alejandro Magno marcado por la expansión de la lengua y el arte griegos por Oriente.'
        },
        {
          matchType: 'starts',
          answer: 'hibridación',
          aliases: [],
          clue: 'Cruce biológico entre dos especies o variedades distintas, o fusión creativa de lenguajes artísticos diversos.'
        },
        {
          matchType: 'starts',
          answer: 'honorarios',
          aliases: ['honorario'],
          clue: 'Remuneración económica que percibe un profesional liberal, como un abogado o arquitecto, por sus servicios.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'imprenta',
          aliases: [],
          clue: 'Invención mecánica perfeccionada por Gutenberg en el siglo quince que revolucionó la difusión masiva de libros.'
        },
        {
          matchType: 'starts',
          answer: 'indulto',
          aliases: [],
          clue: 'Medida de gracia concedida por el poder ejecutivo que perdona total o parcialmente la pena impuesta a un condenado.'
        },
        {
          matchType: 'starts',
          answer: 'inercia',
          aliases: [],
          clue: 'Propiedad física de los cuerpos de permanecer en reposo o en movimiento uniforme mientras ninguna fuerza externa actúe sobre ellos.'
        },
        {
          matchType: 'starts',
          answer: 'impresionismo',
          aliases: [],
          clue: 'Corriente pictórica francesa del siglo diecinueve liderada por Monet y Renoir que captura la luz fugaz al aire libre.'
        },
        {
          matchType: 'starts',
          answer: 'inflación',
          aliases: [],
          clue: 'Incremento sostenido y generalizado de los precios de bienes y servicios que reduce el poder adquisitivo del dinero.'
        },
        {
          matchType: 'starts',
          answer: 'incunable',
          aliases: [],
          clue: 'Libro impreso desde la invención de los tipos móviles de Gutenberg hasta el año mil quinientos inclusive.'
        },
        {
          matchType: 'starts',
          answer: 'ilustración',
          aliases: [],
          clue: 'Movimiento intelectual europeo del siglo dieciocho que defendió el uso de la razón, la ciencia y el progreso frente al absolutismo.'
        },
        {
          matchType: 'starts',
          answer: 'ideología',
          aliases: [],
          clue: 'Conjunto estructurado de ideas políticas, económicas y morales que orienta la visión del mundo de un movimiento o partido.'
        },
        {
          matchType: 'starts',
          answer: 'imperativo',
          aliases: ['imperativa'],
          clue: 'Modo verbal que expresa mandato o ruego, y concepto ético fundamental formulado por Kant con el apellido categórico.'
        },
        {
          matchType: 'starts',
          answer: 'inquisición',
          aliases: [],
          clue: 'Tribunal eclesiástico fundado en la Edad Media y reforzado en España en el siglo quince para juzgar delitos contra la fe.'
        },
        {
          matchType: 'starts',
          answer: 'interludio',
          aliases: [],
          clue: 'Pieza musical breve o pasaje escénico de transición que se ejecuta entre dos actos o secciones de una obra mayor.'
        },
        {
          matchType: 'starts',
          answer: 'isótopo',
          aliases: ['isótopos'],
          clue: 'Variante de un mismo elemento químico cuyos átomos tienen igual número de protones pero distinto número de neutrones.'
        },
        {
          matchType: 'starts',
          answer: 'itinerario',
          aliases: [],
          clue: 'Ruta planificada que indica las etapas, lugares y recorridos de un viaje o expedición.'
        },
        {
          matchType: 'starts',
          answer: 'insolvencia',
          aliases: [],
          clue: 'Situación financiera en la que una persona, empresa o Estado carece de recursos líquidos suficientes para pagar sus deudas exigibles.'
        },
        {
          matchType: 'starts',
          answer: 'introspectivo',
          aliases: ['introspectiva'],
          clue: 'Adjetivo que describe una obra o actitud volcada hacia la observación íntima de los propios pensamientos y emociones.'
        },
        {
          matchType: 'starts',
          answer: 'icónico',
          aliases: ['icónica'],
          clue: 'Que resulta tan representativo y reconocible de una época, género o cultura que se convierte en símbolo universal.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jurisprudencia',
          aliases: [],
          clue: 'Conjunto de sentencias reiteradas dictadas por los tribunales superiores que establecen criterio para interpretar las leyes.'
        },
        {
          matchType: 'starts',
          answer: 'jónico',
          aliases: ['jónica'],
          clue: 'Orden arquitectónico clásico griego más esbelto que el dórico y reconocible por las dos volutas en espiral de su capitel.'
        },
        {
          matchType: 'starts',
          answer: 'jubileo',
          aliases: [],
          clue: 'Celebración solemne periódica de origen bíblico o católico en la que se conmemora un aniversario especial o se conceden indulgencias.'
        },
        {
          matchType: 'starts',
          answer: 'jeroglífico',
          aliases: ['jeroglíficos'],
          clue: 'Sistema de escritura sagrada del antiguo Egipto basado en figuras estilizadas y símbolos fonéticos grabados en templos.'
        },
        {
          matchType: 'starts',
          answer: 'juglar',
          aliases: [],
          clue: 'Artista ambulante de la Edad Media que recitaba cantares de gesta, tocaba instrumentos y entretenía en plazas y castillos.'
        },
        {
          matchType: 'starts',
          answer: 'jacobino',
          aliases: ['jacobina'],
          clue: 'Miembro de la facción política más radical y centralista de la Revolución francesa, encabezada por Robespierre.'
        },
        {
          matchType: 'starts',
          answer: 'jazz',
          aliases: [],
          clue: 'Género musical nacido en Nueva Orleans a finales del siglo diecinueve caracterizado por la improvisación y el ritmo sincopado.'
        },
        {
          matchType: 'starts',
          answer: 'jornalero',
          aliases: ['jornalera'],
          clue: 'Trabajador agrícola que cobra un salario por cada día trabajado sin poseer tierras propias.'
        },
        {
          matchType: 'starts',
          answer: 'judaísmo',
          aliases: [],
          clue: 'Antigua religión monoteísta del pueblo hebreo fundada en la Torá y en la tradición rabínica.'
        },
        {
          matchType: 'starts',
          answer: 'jurado',
          aliases: [],
          clue: 'Tribunal de ciudadanos que emite un veredicto en un juicio, o comité de expertos que otorga los premios de un festival.'
        },
        {
          matchType: 'starts',
          answer: 'justa',
          aliases: [],
          clue: 'Combate medieval a caballo entre dos caballeros armados con lanzas celebrado en torneos cortesanos.'
        },
        {
          matchType: 'starts',
          answer: 'jabalina',
          aliases: [],
          clue: 'Lanza ligera diseñada para ser arrojada a gran distancia en la caza antigua y en pruebas olímpicas de atletismo.'
        },
        {
          matchType: 'starts',
          answer: 'jade',
          aliases: [],
          clue: 'Piedra ornamental muy dura de color verde intenso venerada desde hace milenios en las culturas de China y Mesoamérica.'
        },
        {
          matchType: 'starts',
          answer: 'jacobeo',
          aliases: ['jacobea'],
          clue: 'Relativo al apóstol Santiago o al año santo que se celebra en Compostela cuando su festividad cae en domingo.'
        },
        {
          matchType: 'starts',
          answer: 'jocoso',
          aliases: ['jocosa'],
          clue: 'Adjetivo que califica un relato, tono o comentario gracioso, festivo y cargado de humor ligero.'
        },
        {
          matchType: 'starts',
          answer: 'jarcha',
          aliases: ['jarchas'],
          clue: 'Breve composición lírica en lengua mozárabe que cerraba los poemas árabes y hebreos en la España medieval.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kelvin',
          aliases: [],
          clue: 'Escala termodinámica absoluta de temperatura cuyo cero corresponde al estado mínimo de energía térmica de la materia.'
        },
        {
          matchType: 'starts',
          answer: 'kioto',
          aliases: ['kyoto'],
          clue: 'Antigua capital imperial japonesa que dio nombre al protocolo internacional de mil novecientos noventa y siete contra el cambio climático.'
        },
        {
          matchType: 'starts',
          answer: 'kubrick',
          aliases: ['stanley kubrick'],
          clue: 'Apellido del célebre director estadounidense de obras maestras del cine como La naranja mecánica y El resplandor.'
        },
        {
          matchType: 'starts',
          answer: 'kant',
          aliases: ['immanuel kant', 'emmanuel kant'],
          clue: 'Apellido del filósofo alemán de la Ilustración autor de la Crítica de la razón pura.'
        },
        {
          matchType: 'starts',
          answer: 'kandinski',
          aliases: ['kandinsky', 'vasili kandinski', 'vasili kandinsky'],
          clue: 'Apellido del pintor ruso considerado uno de los grandes pioneros del arte abstracto moderno.'
        },
        {
          matchType: 'starts',
          answer: 'klimt',
          aliases: ['gustav klimt'],
          clue: 'Apellido del pintor simbolista austriaco célebre por sus obras doradas de la Secesión vienesa, como El beso.'
        },
        {
          matchType: 'starts',
          answer: 'kibutz',
          aliases: [],
          clue: 'Comuna agrícola e industrial colectiva originaria de Israel basada históricamente en la propiedad compartida.'
        },
        {
          matchType: 'starts',
          answer: 'kabuki',
          aliases: [],
          clue: 'Forma clásica de teatro japonés surgida en el siglo diecisiete, célebre por sus elaborados maquillajes y vestuarios estilizados.'
        },
        {
          matchType: 'starts',
          answer: 'kepler',
          aliases: ['johannes kepler'],
          clue: 'Apellido del astrónomo alemán que descubrió que los planetas giran alrededor del Sol en órbitas elípticas.'
        },
        {
          matchType: 'starts',
          answer: 'keynesiano',
          aliases: ['keynesiana', 'keynesianismo'],
          clue: 'Relativo a la teoría económica del pensador británico que propuso la intervención estatal para estimular la demanda en épocas de crisis.'
        },
        {
          matchType: 'starts',
          answer: 'kurosawa',
          aliases: ['akira kurosawa'],
          clue: 'Apellido del legendario cineasta japonés director de Rashomon y Los siete samuráis.'
        },
        {
          matchType: 'starts',
          answer: 'kilovatio',
          aliases: ['kilowatio', 'kilowatt'],
          clue: 'Unidad de potencia eléctrica equivalente a mil vatios utilizada para medir el consumo energético.'
        },
        {
          matchType: 'contains',
          answer: 'haiku',
          aliases: [],
          clue: 'Composición poética tradicional japonesa de tres versos sin rima que suman diecisiete sílabas y evocan la naturaleza.'
        },
        {
          matchType: 'contains',
          answer: 'euskera',
          aliases: ['euskara'],
          clue: 'Lengua milenaria del País Vasco y Navarra, considerada el idioma aislado más antiguo conservado en Europa occidental.'
        },
        {
          matchType: 'contains',
          answer: 'búnker',
          aliases: ['bunker'],
          clue: 'Refugio subterráneo fuertemente blindado con hormigón armado, construido para resistir bombardeos militares.'
        },
        {
          matchType: 'contains',
          answer: 'vikingo',
          aliases: ['vikinga', 'vikingos'],
          clue: 'Miembro de los pueblos navegantes escandinavos que entre los siglos ocho y once exploraron y saquearon costas europeas.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'litografía',
          aliases: [],
          clue: 'Técnica de estampación creada a finales del siglo dieciocho que emplea una piedra caliza pulida y tintas grasas.'
        },
        {
          matchType: 'starts',
          answer: 'libreto',
          aliases: [],
          clue: 'Texto literario que contiene los diálogos y versos cantados de una ópera, zarzuela u obra musical escénica.'
        },
        {
          matchType: 'starts',
          answer: 'latitud',
          aliases: [],
          clue: 'Distancia angular medida en grados entre cualquier punto de la superficie terrestre y la línea del ecuador.'
        },
        {
          matchType: 'starts',
          answer: 'lírica',
          aliases: ['lírico'],
          clue: 'Género literario consagrado a la expresión íntima de sentimientos en verso, o relativo al teatro musical cantado como la ópera.'
        },
        {
          matchType: 'starts',
          answer: 'legislatura',
          aliases: [],
          clue: 'Periodo de tiempo durante el cual ejerce sus funciones un parlamento o cámara elegida en las urnas.'
        },
        {
          matchType: 'starts',
          answer: 'liquidez',
          aliases: [],
          clue: 'Facilidad y rapidez con la que un activo financiero puede convertirse en dinero en efectivo sin perder valor significativo.'
        },
        {
          matchType: 'starts',
          answer: 'logaritmo',
          aliases: [],
          clue: 'Exponente al que es necesario elevar una base determinada para obtener un número dado.'
        },
        {
          matchType: 'starts',
          answer: 'luteranismo',
          aliases: [],
          clue: 'Rama del cristianismo protestante iniciada en Alemania en el siglo dieciséis tras la publicación de las noventa y cinco tesis en Wittenberg.'
        },
        {
          matchType: 'starts',
          answer: 'lucidez',
          aliases: [],
          clue: 'Claridad excepcional en el razonamiento, la percepción intelectual o la expresión de ideas.'
        },
        {
          matchType: 'starts',
          answer: 'largometraje',
          aliases: [],
          clue: 'Película cinematográfica de duración completa destinada habitualmente a su estreno comercial en salas de cine.'
        },
        {
          matchType: 'starts',
          answer: 'legión',
          aliases: [],
          clue: 'Gran unidad militar de infantería pesada que constituyó la columna vertebral del ejército de la antigua Roma.'
        },
        {
          matchType: 'starts',
          answer: 'liberalismo',
          aliases: [],
          clue: 'Doctrina política y económica que defiende los derechos individuales, el Estado de derecho, la iniciativa privada y la limitación del poder estatal.'
        },
        {
          matchType: 'starts',
          answer: 'lápida',
          aliases: [],
          clue: 'Piedra lisa con inscripciones grabadas que conmemora un hecho histórico o cubre una sepultura.'
        },
        {
          matchType: 'starts',
          answer: 'lúgubre',
          aliases: [],
          clue: 'Adjetivo que describe un ambiente, sonido o lugar sombrío, fúnebre y profundamente melancólico.'
        },
        {
          matchType: 'starts',
          answer: 'lira',
          aliases: [],
          clue: 'Antiguo instrumento griego de cuerdas pulsadas atributo del dios Apolo, y estrofa poética de cinco versos.'
        },
        {
          matchType: 'starts',
          answer: 'laurel',
          aliases: [],
          clue: 'Árbol mediterráneo cuyas hojas trenzadas en corona simbolizaban el triunfo de poetas y generales en la antigüedad clásica.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'metabolismo',
          aliases: [],
          clue: 'Conjunto de reacciones químicas que se producen en las células para obtener energía y mantener las funciones vitales.'
        },
        {
          matchType: 'starts',
          answer: 'muralismo',
          aliases: [],
          clue: 'Movimiento artístico mexicano del siglo veinte liderado por Diego Rivera que plasmó temas sociales en grandes paredes públicas.'
        },
        {
          matchType: 'starts',
          answer: 'metáfora',
          aliases: [],
          clue: 'Figura retórica que traslada el sentido recto de una palabra a otro figurado mediante una relación de semejanza implícita.'
        },
        {
          matchType: 'starts',
          answer: 'mausoleo',
          aliases: [],
          clue: 'Sepulcro monumental de gran suntuosidad erigido en memoria de un personaje ilustre, originado en una de las siete maravillas del mundo antiguo en Halicarnaso.'
        },
        {
          matchType: 'starts',
          answer: 'monografía',
          aliases: [],
          clue: 'Estudio escrito detallado y exhaustivo dedicado a analizar un único tema científico, histórico o artístico.'
        },
        {
          matchType: 'starts',
          answer: 'magistrado',
          aliases: ['magistrada'],
          clue: 'Juez superior que integra un alto tribunal de justicia o antiguo alto cargo público en la República romana.'
        },
        {
          matchType: 'starts',
          answer: 'modernismo',
          aliases: [],
          clue: 'Movimiento artístico y literario de finales del siglo diecinueve caracterizado por formas sinuosas y renovación estética, como en Gaudí y Rubén Darío.'
        },
        {
          matchType: 'starts',
          answer: 'mitología',
          aliases: [],
          clue: 'Conjunto de relatos tradicionales sobre dioses y héroes de una civilización antigua, y disciplina que los estudia.'
        },
        {
          matchType: 'starts',
          answer: 'monoteísmo',
          aliases: [],
          clue: 'Doctrina religiosa que afirma la existencia de un único Dios creador y supremo.'
        },
        {
          matchType: 'starts',
          answer: 'mosaico',
          aliases: [],
          clue: 'Obra decorativa elaborada combinando numerosas piececitas llamadas teselas de piedra, cerámica o vidrio coloreado.'
        },
        {
          matchType: 'starts',
          answer: 'moraleja',
          aliases: [],
          clue: 'Enseñanza práctica o lección ética que se deduce al final de un cuento o una fábula.'
        },
        {
          matchType: 'starts',
          answer: 'meridiano',
          aliases: [],
          clue: 'Cada una de las semicircunferencias imaginarias que unen ambos polos terrestres y sirven para medir la longitud geográfica.'
        },
        {
          matchType: 'starts',
          answer: 'mezzosoprano',
          aliases: [],
          clue: 'Voz femenina intermedia entre la soprano y la contralto, muy apreciada en papeles operísticos como Carmen.'
        },
        {
          matchType: 'starts',
          answer: 'minifundio',
          aliases: [],
          clue: 'Explotación agrícola de extensión muy reducida, por oposición a la gran propiedad rural.'
        },
        {
          matchType: 'starts',
          answer: 'manuscrito',
          aliases: [],
          clue: 'Texto escrito íntegramente a mano, especialmente un documento literario o histórico anterior a su edición impresa.'
        },
        {
          matchType: 'starts',
          answer: 'macroeconomía',
          aliases: [],
          clue: 'Rama de la ciencia económica que analiza el comportamiento global de un país mediante magnitudes como el empleo y el producto interior bruto.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'neoclasicismo',
          aliases: [],
          clue: 'Movimiento estético del siglo dieciocho que recuperó la sobriedad, simetría y armonía del arte grecorromano frente al exceso ornamental.'
        },
        {
          matchType: 'starts',
          answer: 'nómina',
          aliases: [],
          clue: 'Documento mensual que detalla el salario bruto, las retenciones y el importe neto percibido por un trabajador.'
        },
        {
          matchType: 'starts',
          answer: 'nebulosa',
          aliases: [],
          clue: 'Inmensa nube interestelar de gas y polvo cósmico donde suelen nacer nuevas estrellas.'
        },
        {
          matchType: 'starts',
          answer: 'naturalismo',
          aliases: [],
          clue: 'Corriente literaria del siglo diecinueve impulsada por Émile Zola que retrata la realidad con crudeza y rigor casi científico.'
        },
        {
          matchType: 'starts',
          answer: 'neurona',
          aliases: ['neuronas'],
          clue: 'Célula especializada del sistema nervioso encargada de recibir, procesar y transmitir impulsos eléctricos.'
        },
        {
          matchType: 'starts',
          answer: 'nocturno',
          aliases: ['nocturna'],
          clue: 'Composición musical de carácter lírico y reposado evocadora de la noche, llevada a la cumbre pianística por Chopin.'
        },
        {
          matchType: 'starts',
          answer: 'neolítico',
          aliases: [],
          clue: 'Último periodo de la Prehistoria caracterizado por el surgimiento de la agricultura, la ganadería y la vida sedentaria.'
        },
        {
          matchType: 'starts',
          answer: 'necrópolis',
          aliases: [],
          clue: 'Extenso cementerio monumental de la antigüedad situado habitualmente fuera de las murallas de una ciudad.'
        },
        {
          matchType: 'starts',
          answer: 'nomadismo',
          aliases: [],
          clue: 'Modo de vida de los pueblos que se desplazan periódicamente de un territorio a otro sin asentamiento permanente.'
        },
        {
          matchType: 'starts',
          answer: 'neutralidad',
          aliases: [],
          clue: 'Posición política y jurídica de un Estado que decide no intervenir ni tomar partido en un conflicto armado entre terceros.'
        },
        {
          matchType: 'starts',
          answer: 'nave',
          aliases: [],
          clue: 'Cada uno de los espacios longitudinales delimitados por muros o filas de columnas en el interior de una iglesia o catedral.'
        },
        {
          matchType: 'starts',
          answer: 'nomenclatura',
          aliases: [],
          clue: 'Conjunto ordenado de términos y reglas técnicas que sirven para designar los elementos de una disciplina científica, como la química.'
        },
        {
          matchType: 'starts',
          answer: 'narcisismo',
          aliases: [],
          clue: 'Admiración excesiva y enfermiza hacia la propia imagen o personalidad, llamada así por un joven de la mitología griega.'
        },
        {
          matchType: 'starts',
          answer: 'nitidez',
          aliases: [],
          clue: 'Claridad y precisión de los contornos en una imagen fotográfica o cinematográfica, o transparencia en una exposición verbal.'
        },
        {
          matchType: 'starts',
          answer: 'nobleza',
          aliases: [],
          clue: 'Estamento social privilegiado del Antiguo Régimen integrado por títulos hereditarios como duques, condes y marqueses.'
        },
        {
          matchType: 'starts',
          answer: 'notario',
          aliases: ['notaria'],
          clue: 'Funcionario público autorizado para dar fe jurídica de contratos, testamentos y escrituras oficiales.'
        }
      ],
      'Ñ': [
        {
          matchType: 'contains',
          answer: 'añil',
          aliases: [],
          clue: 'Colorante vegetal de tono azul intenso muy codiciado en el comercio colonial y empleado históricamente en tintorería y pintura.'
        },
        {
          matchType: 'contains',
          answer: 'añada',
          aliases: [],
          clue: 'Año concreto de la vendimia al que corresponde una cosecha de vino, determinante en su calidad.'
        },
        {
          matchType: 'contains',
          answer: 'artimaña',
          aliases: [],
          clue: 'Trampa, astucia o engaño sutil empleado para conseguir un propósito difícil.'
        },
        {
          matchType: 'contains',
          answer: 'atañer',
          aliases: [],
          clue: 'Verbo culto que significa corresponder, incumbir o tocar un asunto a alguien.'
        },
        {
          matchType: 'contains',
          answer: 'campaña',
          aliases: [],
          clue: 'Conjunto coordinado de operaciones militares, actos electorales o acciones publicitarias con un objetivo concreto.'
        },
        {
          matchType: 'contains',
          answer: 'cañón',
          aliases: [],
          clue: 'Pieza de artillería pesada, garganta fluvial profunda o composición musical donde una melodía se imita en entradas sucesivas.'
        },
        {
          matchType: 'contains',
          answer: 'cizaña',
          aliases: [],
          clue: 'Planta herbácea que crece entre el trigo y, en sentido figurado, discordia o enemistad sembrada entre personas.'
        },
        {
          matchType: 'contains',
          answer: 'desdeñar',
          aliases: [],
          clue: 'Tratar con indiferencia, altivez o menosprecio algo o a alguien considerándolo indigno de atención.'
        },
        {
          matchType: 'contains',
          answer: 'diseño',
          aliases: [],
          clue: 'Actividad creativa que proyecta la forma estética y funcional de objetos, edificios, libros o sistemas visuales.'
        },
        {
          matchType: 'contains',
          answer: 'empeño',
          aliases: [],
          clue: 'Perseverancia tenaz en alcanzar una meta difícil, o entrega de un bien en prenda como garantía de un préstamo.'
        },
        {
          matchType: 'contains',
          answer: 'ensueño',
          aliases: [],
          clue: 'Ilusión fantástica o estado de ensoñación poética en el que la imaginación se evade de la realidad.'
        },
        {
          matchType: 'contains',
          answer: 'estaño',
          aliases: [],
          clue: 'Metal plateado maleable que aleado con el cobre permitió forjar el bronce en la Antigüedad.'
        },
        {
          matchType: 'contains',
          answer: 'maraña',
          aliases: [],
          clue: 'Enredo confuso de hilos o, en sentido figurado, trama compleja de intrigas difícil de desenredar.'
        },
        {
          matchType: 'contains',
          answer: 'patraña',
          aliases: [],
          clue: 'Mentira o noticia fabulosa, de pura invención, difundida para engañar o entretener.'
        },
        {
          matchType: 'contains',
          answer: 'reseña',
          aliases: [],
          clue: 'Texto periodístico o académico breve que resume y valora críticamente un libro, una película o un concierto.'
        },
        {
          matchType: 'contains',
          answer: 'señorío',
          aliases: [],
          clue: 'Dominio territorial y jurisdiccional ejercido por un noble durante la Edad Media y el Antiguo Régimen.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'obertura',
          aliases: [],
          clue: 'Pieza orquestal introductoria que abre una ópera, un oratorio o un ballet anunciando sus temas musicales.'
        },
        {
          matchType: 'starts',
          answer: 'obelisco',
          aliases: [],
          clue: 'Monumento monolítico alto de cuatro caras convergentes rematado en una pequeña pirámide, originario del antiguo Egipto.'
        },
        {
          matchType: 'starts',
          answer: 'oda',
          aliases: [],
          clue: 'Composición poética de tono elevado y solemne destinada a alabar a una persona, una virtud o un acontecimiento noble.'
        },
        {
          matchType: 'starts',
          answer: 'oligopolio',
          aliases: [],
          clue: 'Mercado dominado por un número reducido de grandes empresas que concentran la oferta e influyen mutuamente en sus precios.'
        },
        {
          matchType: 'starts',
          answer: 'ósmosis',
          aliases: ['osmosis'],
          clue: 'Fenómeno físico-químico por el cual un disolvente atraviesa una membrana semipermeable hacia la solución más concentrada.'
        },
        {
          matchType: 'starts',
          answer: 'óleo',
          aliases: [],
          clue: 'Técnica pictórica perfeccionada en el siglo quince que utiliza pigmentos aglutinados con aceites vegetales como el de linaza.'
        },
        {
          matchType: 'starts',
          answer: 'onírico',
          aliases: ['onírica'],
          clue: 'Adjetivo relativo a los sueños o a las imágenes surrealistas que evocan el universo del sueño.'
        },
        {
          matchType: 'starts',
          answer: 'onomatopeya',
          aliases: [],
          clue: 'Palabra formada por imitación fonética de un sonido natural o ruido, como zumbido o tictac.'
        },
        {
          matchType: 'starts',
          answer: 'oposición',
          aliases: [],
          clue: 'Conjunto de partidos que fiscalizan al gobierno en un parlamento, o posición de dos astros situados en puntos opuestos del cielo.'
        },
        {
          matchType: 'starts',
          answer: 'oráculo',
          aliases: [],
          clue: 'Respuesta solemne y enigmática que daban las divinidades de la antigua Grecia por boca de sus sacerdotes, como en Delfos.'
        },
        {
          matchType: 'starts',
          answer: 'oratorio',
          aliases: [],
          clue: 'Obra musical sacra de carácter dramático para coro, solistas y orquesta sin representación escénica, célebre en El Mesías de Haendel.'
        },
        {
          matchType: 'starts',
          answer: 'orfebrería',
          aliases: [],
          clue: 'Arte y oficio de labrar objetos preciosos y piezas ornamentales en oro, plata u otros metales nobles.'
        },
        {
          matchType: 'starts',
          answer: 'órbita',
          aliases: [],
          clue: 'Trayectoria curva cerrada que describe un planeta, satélite o astro alrededor de otro cuerpo por efecto de la gravedad.'
        },
        {
          matchType: 'starts',
          answer: 'orgánico',
          aliases: ['orgánica'],
          clue: 'Relativo a los compuestos químicos basados en el carbono presentes en los seres vivos, o estilo arquitectónico integrado en la naturaleza.'
        },
        {
          matchType: 'starts',
          answer: 'ornamento',
          aliases: [],
          clue: 'Elemento decorativo añadido para embellecer una fachada, un objeto artístico o una línea melódica musical.'
        },
        {
          matchType: 'starts',
          answer: 'otomano',
          aliases: ['otomana'],
          clue: 'Relativo al poderoso imperio turco que conquistó Constantinopla en mil cuatrocientos cincuenta y tres y perduró hasta el siglo veinte.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'panteón',
          aliases: [],
          clue: 'Templo romano consagrado a todos los dioses o monumento funerario destinado a albergar restos de personalidades ilustres.'
        },
        {
          matchType: 'starts',
          answer: 'paradoja',
          aliases: [],
          clue: 'Enunciado o situación aparentemente contradictoria que encierra una verdad profunda o desafía el sentido común.'
        },
        {
          matchType: 'starts',
          answer: 'partitura',
          aliases: [],
          clue: 'Documento escrito que recoge de forma simultánea y notada todas las voces e instrumentos de una obra musical.'
        },
        {
          matchType: 'starts',
          answer: 'patrimonio',
          aliases: [],
          clue: 'Conjunto de bienes y derechos económicos de una persona, o herencia artística e histórica protegida de una nación.'
        },
        {
          matchType: 'starts',
          answer: 'pergamino',
          aliases: [],
          clue: 'Piel de res limpia y alisada que se utilizó durante siglos en la Antigüedad y la Edad Media como soporte para escribir códices.'
        },
        {
          matchType: 'starts',
          answer: 'perspectiva',
          aliases: [],
          clue: 'Técnica geométrica sistematizada en el Renacimiento para representar la profundidad tridimensional sobre una superficie plana.'
        },
        {
          matchType: 'starts',
          answer: 'picaresca',
          aliases: [],
          clue: 'Género narrativo nacido en la España del siglo dieciséis protagonizado por un antihéroe astuto de origen humilde, como el Lazarillo.'
        },
        {
          matchType: 'starts',
          answer: 'plagio',
          aliases: [],
          clue: 'Acción ilícita de copiar en lo sustancial obras ajenas y presentarlas como creación propia.'
        },
        {
          matchType: 'starts',
          answer: 'polifonía',
          aliases: [],
          clue: 'Técnica musical que entrelaza simultáneamente varias líneas melódicas independientes con valor expresivo propio.'
        },
        {
          matchType: 'starts',
          answer: 'pórtico',
          aliases: [],
          clue: 'Galería cubierta con columnas o arcos adosada a la fachada principal de un templo, palacio o plaza mayor.'
        },
        {
          matchType: 'starts',
          answer: 'preludio',
          aliases: [],
          clue: 'Pieza musical breve que sirve de introducción a una obra más extensa o forma pianística independiente cultivada por Chopin y Debussy.'
        },
        {
          matchType: 'starts',
          answer: 'presupuesto',
          aliases: [],
          clue: 'Previsión anual y detallada de los ingresos y gastos públicos de un Estado o de una empresa.'
        },
        {
          matchType: 'starts',
          answer: 'proletariado',
          aliases: [],
          clue: 'Clase social formada por los trabajadores asalariados que carecen de medios propios de producción y venden su fuerza laboral.'
        },
        {
          matchType: 'starts',
          answer: 'prólogo',
          aliases: [],
          clue: 'Texto introductorio antepuesto al cuerpo principal de un libro para presentar su propósito, contexto o agradecimientos.'
        },
        {
          matchType: 'starts',
          answer: 'proteccionismo',
          aliases: [],
          clue: 'Política comercial estatal que impone barreras y tributos a las importaciones para defender la industria nacional.'
        },
        {
          matchType: 'starts',
          answer: 'protocolo',
          aliases: [],
          clue: 'Conjunto de reglas ceremoniales que rigen los actos oficiales y diplomáticos, o acuerdo internacional anexo a un tratado.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quórum',
          aliases: ['quorum', 'cuórum'],
          clue: 'Número mínimo de miembros asistentes requerido para que una asamblea, parlamento o junta pueda deliberar y votar válidamente.'
        },
        {
          matchType: 'starts',
          answer: 'quijotesco',
          aliases: ['quijotesca'],
          clue: 'Adjetivo inspirado en el hidalgo manchego de Cervantes que califica un idealismo noble pero desproporcionado e impracticable.'
        },
        {
          matchType: 'starts',
          answer: 'quinquenio',
          aliases: [],
          clue: 'Periodo de cinco años empleado en planes económicos, estadísticas públicas y cómputos administrativos.'
        },
        {
          matchType: 'starts',
          answer: 'quinteto',
          aliases: [],
          clue: 'Agrupación de cámara integrada por cinco intérpretes musicales o composición escrita para cinco instrumentos o voces.'
        },
        {
          matchType: 'starts',
          answer: 'querella',
          aliases: [],
          clue: 'Escrito formal presentado ante un juez penal por la parte ofendida para iniciar un proceso contra el presunto autor de un delito.'
        },
        {
          matchType: 'starts',
          answer: 'quiebra',
          aliases: [],
          clue: 'Situación legal de bancarrota en la que una empresa cesa sus pagos al superar definitivamente sus deudas a sus activos.'
        },
        {
          matchType: 'starts',
          answer: 'quietud',
          aliases: [],
          clue: 'Estado de reposo absoluto, sosiego y ausencia total de movimiento o agitación.'
        },
        {
          matchType: 'starts',
          answer: 'química',
          aliases: [],
          clue: 'Ciencia experimental que estudia la composición, estructura, propiedades y transformaciones de la materia.'
        },
        {
          matchType: 'contains',
          answer: 'arqueología',
          aliases: [],
          clue: 'Disciplina científica que reconstruye las civilizaciones pasadas mediante la excavación y análisis de restos materiales.'
        },
        {
          matchType: 'contains',
          answer: 'arquitectura',
          aliases: [],
          clue: 'Arte y técnica de proyectar, diseñar y construir edificios y espacios habitables perdurables.'
        },
        {
          matchType: 'contains',
          answer: 'anarquía',
          aliases: [],
          clue: 'Ausencia de autoridad pública o doctrina política que propugna la supresión del Estado y de toda jerarquía impuesta.'
        },
        {
          matchType: 'contains',
          answer: 'monarquía',
          aliases: [],
          clue: 'Forma de gobierno en la que la jefatura del Estado corresponde a un rey o reina, generalmente por sucesión hereditaria.'
        },
        {
          matchType: 'contains',
          answer: 'orquesta',
          aliases: [],
          clue: 'Conjunto numeroso de músicos que interpretan obras sinfónicas o teatrales bajo la batuta de un director.'
        },
        {
          matchType: 'contains',
          answer: 'aquelarre',
          aliases: [],
          clue: 'Reunión nocturna de brujas según la tradición popular, inmortalizada en las pinturas negras de Francisco de Goya.'
        },
        {
          matchType: 'contains',
          answer: 'reliquia',
          aliases: [],
          clue: 'Objeto venerable o vestigio material antiguo conservado por su valor histórico, artístico o religioso.'
        },
        {
          matchType: 'contains',
          answer: 'maqueta',
          aliases: [],
          clue: 'Reproducción a escala reducida de un edificio, escenario o proyecto técnico construida antes de su realización definitiva.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'renacimiento',
          aliases: [],
          clue: 'Gran movimiento cultural y artístico europeo de los siglos quince y dieciséis que renovó el arte y la ciencia inspirándose en la Antigüedad clásica.'
        },
        {
          matchType: 'starts',
          answer: 'realismo',
          aliases: [],
          clue: 'Corriente artística y literaria del siglo diecinueve que busca retratar la vida cotidiana y la sociedad con objetividad y fidelidad.'
        },
        {
          matchType: 'starts',
          answer: 'recesión',
          aliases: [],
          clue: 'Fase del ciclo económico caracterizada por la caída sostenida de la actividad productiva, el consumo y el empleo durante al menos dos trimestres.'
        },
        {
          matchType: 'starts',
          answer: 'réquiem',
          aliases: ['requiem'],
          clue: 'Composición musical solemne escrita para la misa de difuntos, célebre en las obras maestras de Mozart y Verdi.'
        },
        {
          matchType: 'starts',
          answer: 'rapsodia',
          aliases: [],
          clue: 'Composición musical libre de carácter épico o popular formada por temas enlazados, como las célebres obras húngaras de Liszt.'
        },
        {
          matchType: 'starts',
          answer: 'república',
          aliases: [],
          clue: 'Forma de organización estatal en la que la jefatura del Estado no es hereditaria y emana de la voluntad ciudadana o parlamentaria.'
        },
        {
          matchType: 'starts',
          answer: 'rococó',
          aliases: [],
          clue: 'Estilo artístico francés del siglo dieciocho derivado del arte barroco tardío, distinguido por sus colores pastel y decoración delicada y asimétrica.'
        },
        {
          matchType: 'starts',
          answer: 'rosetón',
          aliases: [],
          clue: 'Ventana circular calada con tracería de piedra y vidrieras de colores que corona las fachadas de las catedrales góticas.'
        },
        {
          matchType: 'starts',
          answer: 'rodaje',
          aliases: [],
          clue: 'Etapa de producción cinematográfica dedicada a filmar con cámaras las escenas de una película en estudio o exteriores.'
        },
        {
          matchType: 'starts',
          answer: 'relatividad',
          aliases: [],
          clue: 'Teoría física formulada por Albert Einstein que revolucionó la comprensión del espacio, el tiempo y la gravedad.'
        },
        {
          matchType: 'starts',
          answer: 'radiactividad',
          aliases: ['radioactividad'],
          clue: 'Fenómeno físico descubierto por Becquerel y estudiado por Marie Curie por el cual núcleos atómicos inestables emiten partículas y energía espontáneamente.'
        },
        {
          matchType: 'starts',
          answer: 'reforma',
          aliases: [],
          clue: 'Cambio profundo introducido en una institución o sistema legal, y movimiento religioso del siglo dieciséis que originó el protestantismo.'
        },
        {
          matchType: 'starts',
          answer: 'rentabilidad',
          aliases: [],
          clue: 'Relación porcentual entre el beneficio obtenido por una inversión o empresa y el capital empleado para generarlo.'
        },
        {
          matchType: 'starts',
          answer: 'rúbrica',
          aliases: [],
          clue: 'Rasgo o conjunto de trazos personales añadidos al nombre en una firma, o título destacado que encabeza una sección de un texto.'
        },
        {
          matchType: 'starts',
          answer: 'romancero',
          aliases: [],
          clue: 'Colección de poemas narrativos tradicionales españoles en versos octosílabos que relatan episodios históricos y legendarios.'
        },
        {
          matchType: 'starts',
          answer: 'refutar',
          aliases: [],
          clue: 'Rebatir y demostrar la falsedad de un argumento, teoría o afirmación mediante pruebas y razonamientos sólidos.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sinfonía',
          aliases: [],
          clue: 'Obra musical extensa de varios movimientos compuesta para gran orquesta, llevada a su esplendor por Haydn, Mozart y Beethoven.'
        },
        {
          matchType: 'starts',
          answer: 'soneto',
          aliases: [],
          clue: 'Composición poética clásica de catorce versos endecasílabos distribuidos en dos cuartetos y dos tercetos.'
        },
        {
          matchType: 'starts',
          answer: 'surrealismo',
          aliases: [],
          clue: 'Movimiento de vanguardia liderado por André Breton que exploró el inconsciente y los sueños en obras de Dalí, Magritte o Buñuel.'
        },
        {
          matchType: 'starts',
          answer: 'soprano',
          aliases: [],
          clue: 'Registro más agudo de la voz humana femenina, protagonista habitual de las grandes heroínas operísticas.'
        },
        {
          matchType: 'starts',
          answer: 'solsticio',
          aliases: [],
          clue: 'Instante astronómico que marca el inicio del verano o del invierno, cuando el Sol alcanza su máxima declinación respecto al ecuador.'
        },
        {
          matchType: 'starts',
          answer: 'superávit',
          aliases: [],
          clue: 'Situación contable favorable en la que los ingresos de un Estado o empresa exceden a los gastos durante un ejercicio.'
        },
        {
          matchType: 'starts',
          answer: 'sindicato',
          aliases: [],
          clue: 'Asociación permanente de trabajadores constituida para defender sus derechos laborales y negociar condiciones colectivas.'
        },
        {
          matchType: 'starts',
          answer: 'silogismo',
          aliases: [],
          clue: 'Razonamiento deductivo clásico sistematizado por Aristóteles que consta de dos premisas de las que se infiere necesariamente una conclusión.'
        },
        {
          matchType: 'starts',
          answer: 'simbolismo',
          aliases: [],
          clue: 'Movimiento poético y pictórico de finales del siglo diecinueve que privilegió la sugerencia, el misterio y los emblemas frente al realismo.'
        },
        {
          matchType: 'starts',
          answer: 'sinagoga',
          aliases: [],
          clue: 'Templo y casa de reunión y estudio religioso de la comunidad judía.'
        },
        {
          matchType: 'starts',
          answer: 'sismógrafo',
          aliases: [],
          clue: 'Instrumento geofísico de precisión que registra gráficamente las ondas y la intensidad de los terremotos.'
        },
        {
          matchType: 'starts',
          answer: 'sonata',
          aliases: [],
          clue: 'Composición instrumental estructurada habitualmente en tres o cuatro movimientos para uno o dos instrumentos, como piano solo o violín y piano.'
        },
        {
          matchType: 'starts',
          answer: 'subvención',
          aliases: [],
          clue: 'Ayuda económica directa concedida por una administración pública para fomentar una actividad cultural, agrícola o social.'
        },
        {
          matchType: 'starts',
          answer: 'súbdito',
          aliases: ['súbdita'],
          clue: 'Persona sujeta a la autoridad de un monarca o soberano, término propio del Antiguo Régimen frente al concepto moderno de ciudadano.'
        },
        {
          matchType: 'starts',
          answer: 'secesión',
          aliases: [],
          clue: 'Separación formal de una parte del territorio o población de un Estado para constituirse en entidad política independiente.'
        },
        {
          matchType: 'starts',
          answer: 'sinopsis',
          aliases: [],
          clue: 'Exposición breve y general que resume el argumento principal de una película, novela u obra teatral.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tenebrismo',
          aliases: [],
          clue: 'Corriente pictórica barroca iniciada por Caravaggio caracterizada por fuertes contrastes entre zonas muy iluminadas y fondos casi negros.'
        },
        {
          matchType: 'starts',
          answer: 'tenor',
          aliases: [],
          clue: 'Voz masculina más aguda de la ópera clásica, célebre en intérpretes como Enrico Caruso o Luciano Pavarotti.'
        },
        {
          matchType: 'starts',
          answer: 'teocracia',
          aliases: [],
          clue: 'Forma de gobierno en la que la autoridad política se ejerce en nombre de una divinidad por sacerdotes o líderes religiosos.'
        },
        {
          matchType: 'starts',
          answer: 'termodinámica',
          aliases: [],
          clue: 'Rama de la física que estudia las relaciones entre el calor, la temperatura, la energía y el trabajo mecánico.'
        },
        {
          matchType: 'starts',
          answer: 'testamento',
          aliases: [],
          clue: 'Acto jurídico solemne mediante el cual una persona dispone el destino de sus bienes para después de su fallecimiento.'
        },
        {
          matchType: 'starts',
          answer: 'tesis',
          aliases: [],
          clue: 'Proposición teórica que se sostiene con argumentos razonados, o trabajo de investigación original presentado para obtener el doctorado.'
        },
        {
          matchType: 'starts',
          answer: 'tiranía',
          aliases: [],
          clue: 'Gobierno despótico ejercido por un gobernante que concentra el poder de forma abusiva e ilegítima al margen de las leyes.'
        },
        {
          matchType: 'starts',
          answer: 'totalitarismo',
          aliases: [],
          clue: 'Régimen político del siglo veinte en el que un Estado de partido único controla por completo la vida pública y privada de los ciudadanos.'
        },
        {
          matchType: 'starts',
          answer: 'tríptico',
          aliases: [],
          clue: 'Obra pictórica o escultórica dividida en tres paneles articulados, dos laterales que suelen cerrarse sobre el central, como El jardín de las delicias.'
        },
        {
          matchType: 'starts',
          answer: 'trovador',
          aliases: [],
          clue: 'Poeta y compositor culto de la Edad Media, originario de Provenza, que creaba canciones de amor cortés en lengua romance.'
        },
        {
          matchType: 'starts',
          answer: 'tutela',
          aliases: [],
          clue: 'Autoridad legal conferida para cuidar de la persona y administrar los bienes de un menor o de alguien jurídicamente incapaz.'
        },
        {
          matchType: 'starts',
          answer: 'tributo',
          aliases: [],
          clue: 'Cantidad de dinero o bienes que los ciudadanos o pueblos sometidos pagan obligatoriamente al Estado o al soberano.'
        },
        {
          matchType: 'starts',
          answer: 'tectónica',
          aliases: [],
          clue: 'Rama de la geología que estudia la estructura de la corteza terrestre y el movimiento de las grandes placas continentales.'
        },
        {
          matchType: 'starts',
          answer: 'terracota',
          aliases: [],
          clue: 'Arcilla modelada y cocida al horno empleada en arquitectura y escultura, famosa por el ejército imperial hallado en la antigua China.'
        },
        {
          matchType: 'starts',
          answer: 'transición',
          aliases: [],
          clue: 'Proceso histórico de cambio gradual desde un régimen político o etapa cultural hacia otro, como el paso español a la democracia.'
        },
        {
          matchType: 'starts',
          answer: 'tráiler',
          aliases: ['trailer'],
          clue: 'Breve montaje audiovisual promocional con fragmentos seleccionados de una película que se exhibe antes de su estreno.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'utopía',
          aliases: [],
          clue: 'Plan o sociedad imaginaria ideal y perfecta, término acuñado por Tomás Moro en mil quinientos dieciséis.'
        },
        {
          matchType: 'starts',
          answer: 'urbanismo',
          aliases: [],
          clue: 'Disciplina que estudia la planificación, ordenación y desarrollo físico, social y estético de las ciudades.'
        },
        {
          matchType: 'starts',
          answer: 'usurpar',
          aliases: ['usurpación'],
          clue: 'Apoderarse ilegítimamente de una propiedad, un cargo público o un trono que corresponde por derecho a otra persona.'
        },
        {
          matchType: 'starts',
          answer: 'utilitarismo',
          aliases: [],
          clue: 'Doctrina ética formulada por Bentham y Mill que mide la bondad de las acciones según el mayor bienestar logrado para el mayor número.'
        },
        {
          matchType: 'starts',
          answer: 'uranio',
          aliases: [],
          clue: 'Elemento químico metálico y radiactivo de gran peso atómico empleado como combustible en reactores nucleares.'
        },
        {
          matchType: 'starts',
          answer: 'unilateral',
          aliases: [],
          clue: 'Adjetivo aplicado a una decisión o medida adoptada por una sola de las partes sin el acuerdo de las demás.'
        },
        {
          matchType: 'starts',
          answer: 'ultramar',
          aliases: [],
          clue: 'Territorio situado al otro lado del océano, expresión histórica usada en España para referirse a sus antiguas provincias americanas y filipinas.'
        },
        {
          matchType: 'starts',
          answer: 'usufructo',
          aliases: [],
          clue: 'Derecho jurídico que permite disfrutar y obtener rendimientos de un bien ajeno con la obligación de conservar su forma y sustancia.'
        },
        {
          matchType: 'starts',
          answer: 'unísono',
          aliases: [],
          clue: 'Interpretación simultánea de una misma nota o melodía por varias voces o instrumentos a la misma altura tonal.'
        },
        {
          matchType: 'starts',
          answer: 'ukelele',
          aliases: ['ukulele'],
          clue: 'Pequeño instrumento musical de cuatro cuerdas pulsadas originario de Hawái, derivado de la guitarra portuguesa.'
        },
        {
          matchType: 'starts',
          answer: 'ultravioleta',
          aliases: [],
          clue: 'Franja de radiación electromagnética invisible situada más allá del espectro visible de menor longitud de onda, filtrada parcialmente por la capa de ozono.'
        },
        {
          matchType: 'starts',
          answer: 'ungüento',
          aliases: [],
          clue: 'Preparación medicinal o aromática de consistencia pastosa aplicada sobre la piel desde la Antigüedad.'
        },
        {
          matchType: 'contains',
          answer: 'augurio',
          aliases: [],
          clue: 'Presagio o indicio que anuncia un suceso futuro, originado en los sacerdotes romanos que interpretaban el vuelo de las aves.'
        },
        {
          matchType: 'contains',
          answer: 'caudillo',
          aliases: [],
          clue: 'Líder militar o político que ejerce un mando personalista y autoritario sobre una tropa o una nación.'
        },
        {
          matchType: 'contains',
          answer: 'laúd',
          aliases: [],
          clue: 'Antiguo instrumento musical de cuerda pulsada con caja abombada en forma de media pera, muy popular en el Renacimiento.'
        },
        {
          matchType: 'contains',
          answer: 'tribuna',
          aliases: [],
          clue: 'Plataforma elevada desde la que hablan los oradores en un parlamento o estadio, y columna de opinión destacada en un periódico.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vasallaje',
          aliases: [],
          clue: 'Vínculo de fidelidad, obediencia y protección mutua que unía a un noble subordinado con su señor en la Edad Media.'
        },
        {
          matchType: 'starts',
          answer: 'veredicto',
          aliases: [],
          clue: 'Fallo o decisión solemne pronunciada por un jurado sobre la culpabilidad o inocencia del acusado en un proceso judicial.'
        },
        {
          matchType: 'starts',
          answer: 'versátil',
          aliases: [],
          clue: 'Adjetivo que describe a una persona o instrumento capaz de adaptarse con rapidez y soltura a funciones muy diversas.'
        },
        {
          matchType: 'starts',
          answer: 'vidriera',
          aliases: [],
          clue: 'Composición translúcida de cristales coloreados ensamblados con plomo que filtra la luz en iglesias y catedrales.'
        },
        {
          matchType: 'starts',
          answer: 'vigencia',
          aliases: [],
          clue: 'Cualidad de una ley, norma o costumbre que está en vigor y mantiene plena validez en el momento presente.'
        },
        {
          matchType: 'starts',
          answer: 'virreinato',
          aliases: [],
          clue: 'Amplia demarcación territorial gobernada en nombre del rey por un representante supremo en la América colonial hispánica.'
        },
        {
          matchType: 'starts',
          answer: 'vals',
          aliases: [],
          clue: 'Baile de salón y composición musical de compás ternario originaria de Centroeuropa, inmortalizada por la familia Strauss en Viena.'
        },
        {
          matchType: 'starts',
          answer: 'vodevil',
          aliases: [],
          clue: 'Comedia teatral ligera de enredos amorosos y situaciones cómicas rápidas que incorporaba originalmente coplas cantadas.'
        },
        {
          matchType: 'starts',
          answer: 'volatilidad',
          aliases: [],
          clue: 'Tendencia de los precios de un activo financiero a experimentar oscilaciones bruscas en poco tiempo, o facilidad de un líquido para evaporarse.'
        },
        {
          matchType: 'starts',
          answer: 'vórtice',
          aliases: [],
          clue: 'Remolino rápido de un fluido o gas en rotación en torno a un eje central, presente en ciclones y corrientes marinas.'
        },
        {
          matchType: 'starts',
          answer: 'vacuna',
          aliases: [],
          clue: 'Preparado biológico desarrollado a partir de los hallazgos de Edward Jenner que estimula las defensas del organismo contra una infección.'
        },
        {
          matchType: 'starts',
          answer: 'vandalismo',
          aliases: [],
          clue: 'Destrucción deliberada y gratuita de bienes públicos o patrimonio artístico, término derivado del saqueo de Roma por un pueblo germánico.'
        },
        {
          matchType: 'starts',
          answer: 'viola',
          aliases: [],
          clue: 'Instrumento musical de cuerda frotada perteneciente a la familia del violín, ligeramente mayor y de timbre más grave y cálido.'
        },
        {
          matchType: 'starts',
          answer: 'vaticinio',
          aliases: [],
          clue: 'Predicción o pronóstico solemne sobre acontecimientos venideros, frecuente en la literatura clásica.'
        },
        {
          matchType: 'starts',
          answer: 'vespertino',
          aliases: ['vespertina'],
          clue: 'Perteneciente o relativo a la tarde, aplicado habitualmente a sesiones teatrales o a periódicos que salían al caer el día.'
        },
        {
          matchType: 'starts',
          answer: 'viaducto',
          aliases: [],
          clue: 'Obra de ingeniería semejante a un largo puente con arcos o pilares construida para salvar un valle o barranco.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'wagner',
          aliases: ['richard wagner'],
          clue: 'Apellido del compositor alemán del siglo diecinueve autor de monumentales óperas como Tristán e Isolda y La valquiria.'
        },
        {
          matchType: 'starts',
          answer: 'waterloo',
          aliases: [],
          clue: 'Localidad belga donde Napoleón Bonaparte sufrió su derrota definitiva en junio de mil ochocientos quince.'
        },
        {
          matchType: 'starts',
          answer: 'washington',
          aliases: ['george washington'],
          clue: 'Apellido del primer presidente de Estados Unidos y nombre de la capital federal del país.'
        },
        {
          matchType: 'starts',
          answer: 'warhol',
          aliases: ['andy warhol'],
          clue: 'Apellido del artista estadounidense máximo exponente del arte pop, célebre por sus serigrafías de latas de sopa y Marilyn Monroe.'
        },
        {
          matchType: 'starts',
          answer: 'wilde',
          aliases: ['oscar wilde'],
          clue: 'Apellido del brillante escritor irlandés autor de El retrato de Dorian Gray y La importancia de llamarse Ernesto.'
        },
        {
          matchType: 'starts',
          answer: 'welles',
          aliases: ['orson welles'],
          clue: 'Apellido del director y actor estadounidense responsable de la revolucionaria película Ciudadano Kane.'
        },
        {
          matchType: 'starts',
          answer: 'weimar',
          aliases: [],
          clue: 'Ciudad alemana que dio nombre a la república germana de entreguerras y acogió el nacimiento de la escuela Bauhaus.'
        },
        {
          matchType: 'starts',
          answer: 'whisky',
          aliases: ['whiskey', 'wisky', 'güisqui'],
          clue: 'Bebida alcohólica destilada a partir de cereales fermentados y envejecida en barricas de madera, emblema de Escocia e Irlanda.'
        },
        {
          matchType: 'starts',
          answer: 'westfalia',
          aliases: [],
          clue: 'Región alemana donde se firmaron en mil seiscientos cuarenta y ocho los tratados de paz que pusieron fin a la Guerra de los Treinta Años.'
        },
        {
          matchType: 'starts',
          answer: 'wimbledon',
          aliases: [],
          clue: 'Torneo de tenis sobre hierba más antiguo y prestigioso del mundo, disputado cada verano en Londres.'
        },
        {
          matchType: 'starts',
          answer: 'wéstern',
          aliases: ['western'],
          clue: 'Género cinematográfico y literario ambientado en la frontera oeste estadounidense del siglo diecinueve con pistoleros y colonos.'
        },
        {
          matchType: 'contains',
          answer: 'orwell',
          aliases: ['george orwell'],
          clue: 'Seudónimo literario del escritor británico Eric Arthur Blair, autor de Rebelión en la granja y Mil novecientos ochenta y cuatro.'
        },
        {
          matchType: 'contains',
          answer: 'hawking',
          aliases: ['stephen hawking'],
          clue: 'Apellido del célebre físico teórico británico autor de Breve historia del tiempo y estudioso de los agujeros negros.'
        },
        {
          matchType: 'contains',
          answer: 'broadway',
          aliases: [],
          clue: 'Famosa avenida de Manhattan en Nueva York convertida en referente mundial del teatro musical comercial.'
        },
        {
          matchType: 'contains',
          answer: 'kuwait',
          aliases: [],
          clue: 'Pequeño emirato árabe petrolero del golfo Pérsico cuya invasión en mil novecientos noventa desencadenó la Guerra del Golfo.'
        },
        {
          matchType: 'contains',
          answer: 'software',
          aliases: [],
          clue: 'Conjunto intangible de programas, instrucciones y aplicaciones informáticas que permiten operar un ordenador.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xenofobia',
          aliases: [],
          clue: 'Rechazo, hostilidad o temor irracional hacia las personas extranjeras y sus costumbres.'
        },
        {
          matchType: 'starts',
          answer: 'xilografía',
          aliases: [],
          clue: 'Técnica de grabado en relieve más antigua, consistente en tallar una plancha de madera para estampar textos o imágenes.'
        },
        {
          matchType: 'contains',
          answer: 'sintaxis',
          aliases: [],
          clue: 'Parte de la gramática que estudia el orden y las relaciones de combinación de las palabras para formar oraciones.'
        },
        {
          matchType: 'contains',
          answer: 'praxis',
          aliases: [],
          clue: 'Práctica concreta y aplicación real de una teoría o conjunto de conocimientos, por oposición a la mera especulación.'
        },
        {
          matchType: 'contains',
          answer: 'nexo',
          aliases: [],
          clue: 'Vínculo lógico que une dos ideas o palabra gramatical cuya función es enlazar proposiciones u oraciones.'
        },
        {
          matchType: 'contains',
          answer: 'éxodo',
          aliases: [],
          clue: 'Emigración masiva de un pueblo o población rural, y segundo libro bíblico que narra la salida hebrea de Egipto.'
        },
        {
          matchType: 'contains',
          answer: 'exotismo',
          aliases: [],
          clue: 'Atracción estética hacia culturas, paisajes o costumbres lejanas y distintas de las propias, muy presente en el arte del siglo diecinueve.'
        },
        {
          matchType: 'contains',
          answer: 'clímax',
          aliases: [],
          clue: 'Momento de máxima tensión dramática o culminación emotiva en el desarrollo de una novela, película o sinfonía.'
        },
        {
          matchType: 'contains',
          answer: 'fénix',
          aliases: [],
          clue: 'Ave mítica de la antigüedad clásica capaz de renacer inmortalmente de sus propias cenizas.'
        },
        {
          matchType: 'contains',
          answer: 'oxígeno',
          aliases: [],
          clue: 'Elemento químico gaseoso indispensable para la respiración aeróbica y la combustión, que compone cerca de una quinta parte del aire.'
        },
        {
          matchType: 'contains',
          answer: 'excavación',
          aliases: [],
          clue: 'Remoción metódica de capas de terreno realizada por arqueólogos para sacar a la luz restos de civilizaciones antiguas.'
        },
        {
          matchType: 'contains',
          answer: 'expresionismo',
          aliases: [],
          clue: 'Movimiento artístico y cinematográfico alemán de principios del siglo veinte que deforma la realidad para proyectar angustia e intensidad emocional.'
        },
        {
          matchType: 'contains',
          answer: 'existencialismo',
          aliases: [],
          clue: 'Corriente filosófica del siglo veinte representada por Sartre y Camus que centra la reflexión en la libertad individual, la angustia y el sentido de la vida humana.'
        },
        {
          matchType: 'contains',
          answer: 'expedición',
          aliases: [],
          clue: 'Viaje organizado con fines científicos, geográficos o militares hacia regiones remotas o inexploradas.'
        },
        {
          matchType: 'contains',
          answer: 'extradición',
          aliases: [],
          clue: 'Procedimiento jurídico internacional mediante el cual un Estado entrega a otro a una persona reclamada para ser juzgada o cumplir condena.'
        },
        {
          matchType: 'contains',
          answer: 'expropiación',
          aliases: [],
          clue: 'Acto administrativo por el cual el Estado priva a un particular de un bien por causa de utilidad pública mediante indemnización.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yacimiento',
          aliases: [],
          clue: 'Lugar arqueológico donde se hallan restos fósiles o de antiguas civilizaciones, o depósito natural de minerales y petróleo.'
        },
        {
          matchType: 'starts',
          answer: 'yunque',
          aliases: [],
          clue: 'Bloque pesado de hierro donde los herreros forjan el metal a golpes de martillo, y huesecillo del oído medio.'
        },
        {
          matchType: 'starts',
          answer: 'yen',
          aliases: [],
          clue: 'Unidad monetaria oficial de Japón, una de las principales divisas de reserva del sistema financiero internacional.'
        },
        {
          matchType: 'starts',
          answer: 'yoga',
          aliases: [],
          clue: 'Disciplina filosófica y psicofísica milenaria nacida en la India que busca la unión entre cuerpo y mente mediante posturas y respiración.'
        },
        {
          matchType: 'contains',
          answer: 'leyenda',
          aliases: [],
          clue: 'Relato tradicional de origen popular que mezcla hechos históricos reales con elementos fantásticos o prodigiosos.'
        },
        {
          matchType: 'contains',
          answer: 'trayectoria',
          aliases: [],
          clue: 'Línea curva que describe un proyectil o astro en el espacio, o recorrido profesional y artístico de una figura pública.'
        },
        {
          matchType: 'contains',
          answer: 'reyerta',
          aliases: [],
          clue: 'Contienda, riña o disputa violenta entre personas o facciones rivales.'
        },
        {
          matchType: 'contains',
          answer: 'plebeyo',
          aliases: ['plebeya'],
          clue: 'Ciudadano común de la antigua Roma que carecía de los privilegios hereditarios reservados a los patricios.'
        },
        {
          matchType: 'contains',
          answer: 'cónyuge',
          aliases: [],
          clue: 'Cualquiera de las dos personas unidas legalmente por vínculo matrimonial.'
        },
        {
          matchType: 'contains',
          answer: 'goya',
          aliases: ['francisco de goya'],
          clue: 'Apellido del genio pictórico aragonés autor de Los fusilamientos del tres de mayo y las Pinturas negras.'
        },
        {
          matchType: 'contains',
          answer: 'mayólica',
          aliases: [],
          clue: 'Cerámica esmaltada de vivos colores producida con gran maestría en la Italia del Renacimiento e inspirada en la loza hispanomusulmana.'
        },
        {
          matchType: 'contains',
          answer: 'himalaya',
          aliases: [],
          clue: 'Cordillera más alta de la Tierra, situada en Asia, donde se eleva el monte Everest.'
        },
        {
          matchType: 'contains',
          answer: 'troya',
          aliases: [],
          clue: 'Antigua ciudad de Asia Menor cuyo asedio de diez años inspiró la Ilíada de Homero.'
        },
        {
          matchType: 'contains',
          answer: 'maya',
          aliases: ['mayas'],
          clue: 'Civilización mesoamericana precolombina célebre por sus pirámides escalonadas, su escritura jeroglífica y su calendario astronómico.'
        },
        {
          matchType: 'contains',
          answer: 'bayoneta',
          aliases: [],
          clue: 'Arma blanca punzante ideada en el siglo diecisiete para acoplarse en el extremo del cañón de un fusil militar.'
        },
        {
          matchType: 'contains',
          answer: 'subyugar',
          aliases: [],
          clue: 'Someter o dominar por la fuerza a un pueblo, o cautivar intensamente el ánimo de alguien con gran fascinación.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zarzuela',
          aliases: [],
          clue: 'Género lírico escénico tradicional español que alterna diálogos hablados con pasajes cantados y bailados.'
        },
        {
          matchType: 'starts',
          answer: 'zar',
          aliases: [],
          clue: 'Título imperial adoptado por los soberanos de Rusia desde Iván el Terrible hasta mil novecientos diecisiete.'
        },
        {
          matchType: 'starts',
          answer: 'zen',
          aliases: [],
          clue: 'Corriente budista originada en China y florecida en Japón que privilegia la meditación silenciosa y la intuición directa.'
        },
        {
          matchType: 'starts',
          answer: 'zigurat',
          aliases: [],
          clue: 'Templo monumental mesopotámico en forma de torre escalonada de ladrillo coronada por un santuario.'
        },
        {
          matchType: 'starts',
          answer: 'zoología',
          aliases: [],
          clue: 'Rama de la biología dedicada al estudio científico de la anatomía, clasificación y comportamiento de los animales.'
        },
        {
          matchType: 'starts',
          answer: 'zodíaco',
          aliases: ['zodiaco'],
          clue: 'Franja celeste atravesada por el Sol en su recorrido aparente anual y dividida tradicionalmente en doce constelaciones.'
        },
        {
          matchType: 'starts',
          answer: 'zafiro',
          aliases: [],
          clue: 'Piedra preciosa variedad del corindón célebre por su color azul profundo, muy valorada en joyería y orfebrería.'
        },
        {
          matchType: 'starts',
          answer: 'zoco',
          aliases: [],
          clue: 'Mercado tradicional al aire libre o entramado de callejuelas comerciales característico de las ciudades árabes.'
        },
        {
          matchType: 'starts',
          answer: 'zepelín',
          aliases: ['zeppelin'],
          clue: 'Gran dirigible rígido alemán de comienzos del siglo veinte impulsado por motores y relleno de gas más ligero que el aire.'
        },
        {
          matchType: 'contains',
          answer: 'ajedrez',
          aliases: [],
          clue: 'Juego de estrategia sobre un tablero de sesenta y cuatro casillas de origen indio, perfeccionado en Persia y Europa.'
        },
        {
          matchType: 'contains',
          answer: 'alférez',
          aliases: [],
          clue: 'Antiguo abanderado de un ejército real y grado militar de oficial subalterno inmediatamente inferior al teniente.'
        },
        {
          matchType: 'contains',
          answer: 'alcázar',
          aliases: [],
          clue: 'Palacio fortificado de origen hispanomusulmán construido en ciudades como Sevilla, Toledo o Segovia.'
        },
        {
          matchType: 'contains',
          answer: 'bizancio',
          aliases: [],
          clue: 'Antigua ciudad griega rebautizada como Constantinopla que dio nombre al Imperio romano de Oriente y a su arte de mosaicos dorados.'
        },
        {
          matchType: 'contains',
          answer: 'fortaleza',
          aliases: [],
          clue: 'Recinto militar amurallado diseñado para la defensa de un territorio, o entereza moral ante la adversidad.'
        },
        {
          matchType: 'contains',
          answer: 'mozart',
          aliases: ['wolfgang amadeus mozart'],
          clue: 'Apellido del prodigioso compositor austriaco del Clasicismo autor de La flauta mágica y Las bodas de Fígaro.'
        },
        {
          matchType: 'contains',
          answer: 'velázquez',
          aliases: ['diego velázquez'],
          clue: 'Apellido del maestro sevillano del Siglo de Oro, pintor de cámara de Felipe Cuarto y autor de Las meninas.'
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

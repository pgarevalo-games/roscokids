(function (global) {
  'use strict';

  const BANK_DATA = {
    'adult-hard': {
      A: [
        {
          matchType: 'starts',
          answer: 'abjurar',
          aliases: [],
          clue: 'Verbo que significa retractarse solemnemente y bajo promesa formal de una doctrina, creencia o error anteriormente profesado.'
        },
        {
          matchType: 'starts',
          answer: 'abulia',
          aliases: [],
          clue: 'Falta patológica de voluntad o disminución notable de la energía para tomar decisiones y actuar.'
        },
        {
          matchType: 'starts',
          answer: 'acrimonia',
          aliases: [],
          clue: 'Aspereza y mordacidad hiriente en el lenguaje o en el trato hacia alguien.'
        },
        {
          matchType: 'starts',
          answer: 'acromegalia',
          aliases: [],
          clue: 'Enfermedad endocrina causada por un exceso de hormona del crecimiento en la edad adulta que agranda manos, pies y mandíbula.'
        },
        {
          matchType: 'starts',
          answer: 'afasia',
          aliases: [],
          clue: 'Pérdida o trastorno de la capacidad de producir o comprender el lenguaje a consecuencia de una lesión cerebral.'
        },
        {
          matchType: 'starts',
          answer: 'anacoluto',
          aliases: [],
          clue: 'Inconsecuencia en la construcción sintáctica de una oración en la que se abandona el esquema gramatical iniciado.'
        },
        {
          matchType: 'starts',
          answer: 'anacoreta',
          aliases: [],
          clue: 'Persona que vive retirada en un lugar solitario entregada por completo a la contemplación y la penitencia.'
        },
        {
          matchType: 'starts',
          answer: 'anagnórisis',
          aliases: [],
          clue: 'En la tragedia clásica, reconocimiento súbito de la verdadera identidad o parentesco de un personaje que cambia el rumbo dramático.'
        },
        {
          matchType: 'starts',
          answer: 'anatema',
          aliases: [],
          clue: 'Maldición solemne, excomunión eclesiástica o condena tajante contra una persona o doctrina.'
        },
        {
          matchType: 'starts',
          answer: 'anfictionía',
          aliases: [],
          clue: 'Confederación de ciudades de la antigua Grecia formada en torno a un santuario común, como el de Delfos.'
        },
        {
          matchType: 'starts',
          answer: 'antinomia',
          aliases: [],
          clue: 'Contradicción aparente o real entre dos leyes, principios racionales o preceptos igualmente válidos.'
        },
        {
          matchType: 'starts',
          answer: 'apócrifo',
          aliases: ['apócrifa'],
          clue: 'Adjetivo que califica un texto o documento fabuloso, supuesto o cuya autenticidad atribuida no está demostrada.'
        },
        {
          matchType: 'starts',
          answer: 'aporía',
          aliases: [],
          clue: 'Paradoja o dificultad lógica aparentemente insuperable en un razonamiento filosófico, célebre en los argumentos de Zenón.'
        },
        {
          matchType: 'starts',
          answer: 'arbotante',
          aliases: [],
          clue: 'Arco exterior característico de la arquitectura gótica que transmite el empuje lateral de una bóveda hacia un contrafuerte.'
        },
        {
          matchType: 'starts',
          answer: 'arúspice',
          aliases: [],
          clue: 'Sacerdote de la antigua Roma y Etruria que interpretaba el porvenir examinando las entrañas de los animales sacrificados.'
        },
        {
          matchType: 'starts',
          answer: 'asíndeton',
          aliases: [],
          clue: 'Figura retórica consistente en omitir deliberadamente las conjunciones entre términos o cláusulas para dar viveza al discurso.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'bacanal',
          aliases: [],
          clue: 'Fiesta tumultuosa celebrada en la Antigüedad clásica en honor del dios romano del vino y, por extensión, orgía desenfrenada.'
        },
        {
          matchType: 'starts',
          answer: 'baladí',
          aliases: [],
          clue: 'Adjetivo de origen árabe que califica aquello de poca importancia, trivial o carente de fundamento.'
        },
        {
          matchType: 'starts',
          answer: 'baldón',
          aliases: [],
          clue: 'Injuria grave o palabra afrentosa que mancha públicamente la honra y reputación de alguien.'
        },
        {
          matchType: 'starts',
          answer: 'baptisterio',
          aliases: [],
          clue: 'Edificio o capilla, a menudo de planta octogonal en el arte medieval, destinado a administrar el sacramento cristiano de iniciación.'
        },
        {
          matchType: 'starts',
          answer: 'barbacana',
          aliases: [],
          clue: 'Obra de fortificación avanzada frente a la puerta o muralla de una fortaleza medieval para defender su acceso.'
        },
        {
          matchType: 'starts',
          answer: 'batología',
          aliases: [],
          clue: 'Vicio del lenguaje consistente en la repetición enfadosa e inútil de palabras o ideas ya expresadas.'
        },
        {
          matchType: 'starts',
          answer: 'beligerante',
          aliases: [],
          clue: 'Adjetivo aplicado a una nación o facción que se encuentra en estado de guerra o mantiene una actitud combativa.'
        },
        {
          matchType: 'starts',
          answer: 'beneplácito',
          aliases: [],
          clue: 'Aprobación, permiso o consentimiento otorgado formalmente por una autoridad o superior.'
        },
        {
          matchType: 'starts',
          answer: 'bestiario',
          aliases: [],
          clue: 'Colección medieval de textos e ilustraciones sobre animales reales o fantásticos acompañada de interpretaciones morales y simbólicas.'
        },
        {
          matchType: 'starts',
          answer: 'bibliófilo',
          aliases: ['bibliófila'],
          clue: 'Persona erudita apasionada por el estudio, búsqueda y coleccionismo de libros raros, antiguos o de especial valor.'
        },
        {
          matchType: 'starts',
          answer: 'bisoño',
          aliases: ['bisoña'],
          clue: 'Adjetivo que designa al soldado recién alistado o, por extensión, a cualquier persona inexperta en un oficio o arte.'
        },
        {
          matchType: 'starts',
          answer: 'boato',
          aliases: [],
          clue: 'Ostentación desmedida y pompa aparatosa en el porte exterior o en la celebración de un acto solemne.'
        },
        {
          matchType: 'starts',
          answer: 'borborigmo',
          aliases: [],
          clue: 'Término médico que designa el ruido intestinal producido por el desplazamiento de gases y líquidos en el tubo digestivo.'
        },
        {
          matchType: 'starts',
          answer: 'bradicardia',
          aliases: [],
          clue: 'Disminución anormal de la frecuencia de los latidos del corazón por debajo del ritmo habitual en reposo.'
        },
        {
          matchType: 'starts',
          answer: 'braquicéfalo',
          aliases: ['braquicéfala'],
          clue: 'Adjetivo anatómico aplicado al individuo cuyo cráneo es casi redondo por tener escasa diferencia entre longitud y anchura.'
        },
        {
          matchType: 'starts',
          answer: 'breviario',
          aliases: [],
          clue: 'Libro que reúne el rezo eclesiástico diario o compendio sucinto de los aspectos esenciales de una materia extensa.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'cacofonía',
          aliases: [],
          clue: 'Disonancia desagradable que resulta de la inarmónica combinación o repetición de elementos acústicos de las palabras.'
        },
        {
          matchType: 'starts',
          answer: 'caduceo',
          aliases: [],
          clue: 'Vara alada rodeada por dos serpientes entrelazadas, atributo clásico del dios griego Hermes y símbolo tradicional del comercio.'
        },
        {
          matchType: 'starts',
          answer: 'caliginoso',
          aliases: ['caliginosa'],
          clue: 'Adjetivo literario que significa denso, oscuro, sombrío o cargado de niebla espesa.'
        },
        {
          matchType: 'starts',
          answer: 'camafeo',
          aliases: [],
          clue: 'Pieza de joyería tallada en relieve sobre una piedra preciosa de capas de distinto color, como el ónice o el ágata.'
        },
        {
          matchType: 'starts',
          answer: 'canónico',
          aliases: ['canónica'],
          clue: 'Adjetivo relativo al derecho eclesiástico o a aquello que se ajusta exactamente a las normas y modelos consagrados.'
        },
        {
          matchType: 'starts',
          answer: 'capcioso',
          aliases: ['capciosa'],
          clue: 'Adjetivo aplicado a una pregunta o argumento artificioso formulado para inducir a error o arrancar una respuesta comprometida.'
        },
        {
          matchType: 'starts',
          answer: 'cariátide',
          aliases: [],
          clue: 'Escultura femenina que hace función de columna sosteniendo el entablamento de un edificio, célebre en el Erecteón de Atenas.'
        },
        {
          matchType: 'starts',
          answer: 'catacresis',
          aliases: [],
          clue: 'Tropo que emplea una palabra en sentido figurado para designar algo sin nombre propio, como la hoja de un cuchillo o el brazo de un sillón.'
        },
        {
          matchType: 'starts',
          answer: 'catalepsia',
          aliases: [],
          clue: 'Estado nervioso patológico caracterizado por la pérdida momentánea de la movilidad voluntaria y una rigidez postural prolongada.'
        },
        {
          matchType: 'starts',
          answer: 'celeridad',
          aliases: [],
          clue: 'Prontitud, rapidez y diligencia con que se ejecuta una acción o un trámite.'
        },
        {
          matchType: 'starts',
          answer: 'cenobita',
          aliases: [],
          clue: 'Monje que profesa la vida religiosa en comunidad dentro de un monasterio, a diferencia del ermitaño solitario.'
        },
        {
          matchType: 'starts',
          answer: 'cerúleo',
          aliases: ['cerúlea'],
          clue: 'Adjetivo poético que designa el color azul intenso semejante al del cielo despejado o al de alta mar.'
        },
        {
          matchType: 'starts',
          answer: 'circunloquio',
          aliases: [],
          clue: 'Rodeo innecesario de palabras empleado para dar a entender algo que podría expresarse con mayor brevedad.'
        },
        {
          matchType: 'starts',
          answer: 'cleptocracia',
          aliases: [],
          clue: 'Sistema de gobierno corrupto en el que los dirigentes utilizan el poder público para apropiarse sistemáticamente de la riqueza nacional.'
        },
        {
          matchType: 'starts',
          answer: 'coadyuvar',
          aliases: [],
          clue: 'Verbo culto que significa contribuir, asistir o ayudar a la consecución de un fin o intervenir apoyando en un proceso judicial.'
        },
        {
          matchType: 'starts',
          answer: 'colofón',
          aliases: [],
          clue: 'Anotación final de un libro impreso que indica el nombre del impresor, el lugar y la fecha en que se concluyó la edición.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'dactiloscopia',
          aliases: ['dactiloscopía'],
          clue: 'Técnica de identificación de las personas mediante el examen de las crestas papilares de las yemas de los dedos.'
        },
        {
          matchType: 'starts',
          answer: 'dádiva',
          aliases: [],
          clue: 'Cosa que se entrega gratuitamente u obsequio ofrecido con frecuencia para inclinar la voluntad de alguien.'
        },
        {
          matchType: 'starts',
          answer: 'decálogo',
          aliases: [],
          clue: 'Conjunto de diez preceptos fundamentales o normas básicas de conducta para el ejercicio de una actividad.'
        },
        {
          matchType: 'starts',
          answer: 'declinación',
          aliases: [],
          clue: 'Serie ordenada de casos que adopta el nombre en lenguas flexivas como el latín, o distancia angular de un astro al ecuador celeste.'
        },
        {
          matchType: 'starts',
          answer: 'defenestrar',
          aliases: [],
          clue: 'Verbo que significa arrojar a alguien por una ventana, hecho célebre en Praga, o destituir bruscamente a una persona de su cargo.'
        },
        {
          matchType: 'starts',
          answer: 'demiurgo',
          aliases: [],
          clue: 'En la filosofía platónica y gnóstica, deidad artesana que ordena la materia preexistente para dar forma al universo.'
        },
        {
          matchType: 'starts',
          answer: 'denostar',
          aliases: [],
          clue: 'Verbo culto que significa injuriar gravemente o infamar de palabra a una persona.'
        },
        {
          matchType: 'starts',
          answer: 'deprecar',
          aliases: [],
          clue: 'Verbo culto que significa rogar, pedir o suplicar con encarecimiento y reverencia.'
        },
        {
          matchType: 'starts',
          answer: 'derrotero',
          aliases: [],
          clue: 'Camino o rumbo trazado para la navegación marítima y, en sentido figurado, orientación que sigue un asunto.'
        },
        {
          matchType: 'starts',
          answer: 'desiderátum',
          aliases: ['desideratum'],
          clue: 'Aspiración, deseo supremo o meta ideal aún no alcanzada que se persigue con anhelo.'
        },
        {
          matchType: 'starts',
          answer: 'diacronía',
          aliases: [],
          clue: 'Estudio de la evolución y transformación de los fenómenos lingüísticos o culturales a lo largo del tiempo.'
        },
        {
          matchType: 'starts',
          answer: 'diaforesis',
          aliases: [],
          clue: 'Término médico que designa la sudoración profusa y abundante provocada por fiebre, esfuerzo o alteración orgánica.'
        },
        {
          matchType: 'starts',
          answer: 'diáfano',
          aliases: ['diáfana'],
          clue: 'Adjetivo que califica un cuerpo que deja pasar casi por completo la luz, o un discurso sumamente claro y transparente.'
        },
        {
          matchType: 'starts',
          answer: 'diletante',
          aliases: [],
          clue: 'Persona que cultiva un arte o una ciencia por mero entretenimiento superficial y sin rigor profesional.'
        },
        {
          matchType: 'starts',
          answer: 'dispepsia',
          aliases: [],
          clue: 'Trastorno médico caracterizado por una digestión difícil, lenta y molesta después de las comidas.'
        },
        {
          matchType: 'starts',
          answer: 'ditirambo',
          aliases: [],
          clue: 'Composición lírica griega de tono exaltado en honor de Dioniso, o alabanza exagerada y desmedida.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'ebúrneo',
          aliases: ['ebúrnea'],
          clue: 'Adjetivo culto que significa hecho de marfil o semejante a este material por su blancura y tersura.'
        },
        {
          matchType: 'starts',
          answer: 'ecumenismo',
          aliases: [],
          clue: 'Movimiento religioso orientado a restablecer la unidad y cooperación entre las diversas confesiones cristianas.'
        },
        {
          matchType: 'starts',
          answer: 'edema',
          aliases: [],
          clue: 'Hinchazón blanda de una parte del cuerpo producida por la acumulación excesiva de líquido en el tejido intersticial.'
        },
        {
          matchType: 'starts',
          answer: 'efímero',
          aliases: ['efímera'],
          clue: 'Adjetivo que califica aquello pasajero, fugaz y de muy breve duración.'
        },
        {
          matchType: 'starts',
          answer: 'égida',
          aliases: [],
          clue: 'Escudo de piel de cabra portado por Zeus y Atenea y, por extensión, protección o amparo de una institución.'
        },
        {
          matchType: 'starts',
          answer: 'elegía',
          aliases: [],
          clue: 'Composición poética perteneciente al género lírico en la que se lamenta la muerte de una persona o una desgracia profunda.'
        },
        {
          matchType: 'starts',
          answer: 'elipsis',
          aliases: [],
          clue: 'Figura de construcción consistente en omitir en la oración palabras necesarias para el sentido recto pero sobrentendidas por el contexto.'
        },
        {
          matchType: 'starts',
          answer: 'emolumento',
          aliases: [],
          clue: 'Remuneración adicional o retribución económica que corresponde por el desempeño de un cargo o empleo.'
        },
        {
          matchType: 'starts',
          answer: 'empírico',
          aliases: ['empírica'],
          clue: 'Adjetivo perteneciente al conocimiento fundado exclusivamente en la experiencia y la observación práctica.'
        },
        {
          matchType: 'starts',
          answer: 'encomio',
          aliases: [],
          clue: 'Alabanza encarecida y elogio solemne dedicado a los méritos de alguien.'
        },
        {
          matchType: 'starts',
          answer: 'endogamia',
          aliases: [],
          clue: 'Práctica de contraer matrimonio dentro del mismo grupo social o tendencia de una institución a favorecer solo a sus propios miembros.'
        },
        {
          matchType: 'starts',
          answer: 'entelequia',
          aliases: [],
          clue: 'En Aristóteles, realización plena de una potencia; en el uso culto moderno, cosa irreal o puramente imaginaria.'
        },
        {
          matchType: 'starts',
          answer: 'entropía',
          aliases: [],
          clue: 'Magnitud termodinámica que mide la fracción no utilizable de la energía y el grado de desorden de un sistema físico.'
        },
        {
          matchType: 'starts',
          answer: 'epígono',
          aliases: [],
          clue: 'Seguidor o imitador de un maestro, escuela artística o doctrina filosófica perteneciente por lo general a una generación posterior.'
        },
        {
          matchType: 'starts',
          answer: 'epítome',
          aliases: [],
          clue: 'Resumen o compendio de una obra extensa que expone únicamente lo fundamental, o encarnación perfecta de una cualidad.'
        },
        {
          matchType: 'starts',
          answer: 'escatología',
          aliases: [],
          clue: 'Conjunto de creencias y doctrinas teológicas referentes a la vida de ultratumba y al destino final del universo.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'faccioso',
          aliases: ['facciosa'],
          clue: 'Adjetivo que designa al rebelde, sedicioso o miembro de un bando político intolerante y perturbador del orden público.'
        },
        {
          matchType: 'starts',
          answer: 'facsímil',
          aliases: ['facsímile'],
          clue: 'Reproducción exacta y fiel de un manuscrito, libro antiguo, firma o grabado original.'
        },
        {
          matchType: 'starts',
          answer: 'falange',
          aliases: [],
          clue: 'Cuerpo compacto de infantería pesada armada con largas picas en la antigua Grecia y Macedonia, o cada uno de los huesos de los dedos.'
        },
        {
          matchType: 'starts',
          answer: 'fanerógama',
          aliases: ['fanerógamo'],
          clue: 'Planta vascular con flores y órganos sexuales visibles que se reproduce mediante semillas.'
        },
        {
          matchType: 'starts',
          answer: 'farisaico',
          aliases: ['farisaica'],
          clue: 'Adjetivo que califica una actitud hipócrita, afectada y falsamente escrupulosa en lo moral o religioso.'
        },
        {
          matchType: 'starts',
          answer: 'fasto',
          aliases: [],
          clue: 'Lujo extraordinario y ostentoso, o día del calendario romano antiguo en que era lícito celebrar juicios y actos públicos.'
        },
        {
          matchType: 'starts',
          answer: 'fatuo',
          aliases: ['fatua'],
          clue: 'Adjetivo que califica a quien es falto de razón o está lleno de presunción vanidosa e infundada.'
        },
        {
          matchType: 'starts',
          answer: 'fehaciente',
          aliases: [],
          clue: 'Adjetivo jurídico que califica un documento o testimonio que da fe irrefutable en juicio de la veracidad de un hecho.'
        },
        {
          matchType: 'starts',
          answer: 'felonía',
          aliases: [],
          clue: 'Deslealtad grave, traición o acción infame cometida contra quien se debía fidelidad.'
        },
        {
          matchType: 'starts',
          answer: 'fenomenología',
          aliases: [],
          clue: 'Corriente filosófica fundada por Edmund Husserl que analiza las vivencias y los objetos tal como se muestran directamente a la conciencia pura.'
        },
        {
          matchType: 'starts',
          answer: 'fideicomiso',
          aliases: [],
          clue: 'Disposición jurídica por la cual una persona transmite bienes o derechos a otra para que los administre en beneficio de un tercero.'
        },
        {
          matchType: 'starts',
          answer: 'filogenia',
          aliases: [],
          clue: 'Historia evolutiva del origen, diversificación y parentesco de las especies y grandes grupos de seres vivos.'
        },
        {
          matchType: 'starts',
          answer: 'flagrante',
          aliases: [],
          clue: 'Adjetivo jurídico que califica un delito descubierto en el mismo instante en que se comete, o algo de evidencia incuestionable.'
        },
        {
          matchType: 'starts',
          answer: 'flebitis',
          aliases: [],
          clue: 'Inflamación patológica de la pared interna de una vena, asociada con frecuencia a la formación de coágulos.'
        },
        {
          matchType: 'starts',
          answer: 'frenología',
          aliases: [],
          clue: 'Antigua doctrina pseudocientífica del siglo diecinueve que pretendía deducir el carácter y las facultades mentales a partir de la forma del cráneo.'
        },
        {
          matchType: 'starts',
          answer: 'fútil',
          aliases: [],
          clue: 'Adjetivo culto que califica aquello de nulo o escaso aprecio e importancia, carente de solidez y fundamento.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gabela',
          aliases: [],
          clue: 'Tributo, impuesto o carga gravosa que se pagaba antiguamente al Estado, célebre en Francia como gravamen sobre la sal.'
        },
        {
          matchType: 'starts',
          answer: 'galeno',
          aliases: [],
          clue: 'Denominación culta dada al médico en homenaje al célebre tratadista griego de Pérgamo del siglo segundo.'
        },
        {
          matchType: 'starts',
          answer: 'galicismo',
          aliases: [],
          clue: 'Vocablo o giro gramatical procedente de la lengua francesa que se adopta en otro idioma.'
        },
        {
          matchType: 'starts',
          answer: 'galimatías',
          aliases: [],
          clue: 'Lenguaje oscuro y confuso por la impropiedad de la frase o por la confusión enmarañada de las ideas.'
        },
        {
          matchType: 'starts',
          answer: 'gastrulación',
          aliases: [],
          clue: 'Fase temprana del desarrollo embrionario en la que el embrión se reorganiza formando las capas germinales fundamentales.'
        },
        {
          matchType: 'starts',
          answer: 'geminación',
          aliases: [],
          clue: 'Duplicación de una consonante en la pronunciación o escritura, o repetición inmediata de una palabra con valor enfático.'
        },
        {
          matchType: 'starts',
          answer: 'geodesia',
          aliases: [],
          clue: 'Ciencia matemática que determina la figura, las dimensiones y el campo gravitatorio de la Tierra.'
        },
        {
          matchType: 'starts',
          answer: 'geórgica',
          aliases: [],
          clue: 'Composición poética didáctica dedicada a la agricultura y a las labores del campo, inmortalizada por el poeta latino Virgilio.'
        },
        {
          matchType: 'starts',
          answer: 'gibelino',
          aliases: ['gibelina'],
          clue: 'Partidario de los emperadores alemanes en la Italia medieval, enfrentado políticamente a los güelfos defensores del papado.'
        },
        {
          matchType: 'starts',
          answer: 'glaucoma',
          aliases: [],
          clue: 'Enfermedad ocular degenerativa causada generalmente por el aumento de la presión intraocular que daña el nervio óptico.'
        },
        {
          matchType: 'starts',
          answer: 'glosa',
          aliases: [],
          clue: 'Explicación o comentario marginal de un texto oscuro o difícil, y composición poética que desarrolla versos previos.'
        },
        {
          matchType: 'starts',
          answer: 'gnosticismo',
          aliases: [],
          clue: 'Corriente filosófica y religiosa sincrética de los primeros siglos cristianos que prometía la salvación mediante un conocimiento místico secreto.'
        },
        {
          matchType: 'starts',
          answer: 'goliardo',
          aliases: [],
          clue: 'Clérigo o estudiante errante de la Edad Media europea famoso por componer versos satíricos en latín que celebraban el vino y la vida libre.'
        },
        {
          matchType: 'starts',
          answer: 'grafología',
          aliases: [],
          clue: 'Disciplina que pretende interpretar rasgos psicológicos y del temperamento de una persona a través del estudio de su escritura manuscrita.'
        },
        {
          matchType: 'starts',
          answer: 'gravamen',
          aliases: [],
          clue: 'Carga fiscal, impuesto u obligación jurídica que pesa sobre un bien inmueble o sobre una persona.'
        },
        {
          matchType: 'starts',
          answer: 'grisalla',
          aliases: [],
          clue: 'Técnica pictórica monocroma ejecutada en tonos grises, blancos y negros que produce la ilusión de un bajorrelieve escultórico.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'halógeno',
          aliases: [],
          clue: 'Cada uno de los elementos químicos no metálicos del grupo diecisiete de la tabla periódica, como el flúor, el cloro o el yodo.'
        },
        {
          matchType: 'starts',
          answer: 'hápax',
          aliases: ['hapax'],
          clue: 'Término filológico que designa una palabra documentada una única vez en una lengua, en un autor o en un corpus textual.'
        },
        {
          matchType: 'starts',
          answer: 'hebdomadario',
          aliases: ['hebdomadaria'],
          clue: 'Adjetivo culto que significa semanal o perteneciente al periodo de siete días.'
        },
        {
          matchType: 'starts',
          answer: 'hecatombe',
          aliases: [],
          clue: 'Sacrificio religioso solemne de cien bueyes en la antigua Grecia y, por extensión, catástrofe con gran mortandad.'
        },
        {
          matchType: 'starts',
          answer: 'hegemonía',
          aliases: [],
          clue: 'Supremacía política, económica o cultural que un Estado o grupo ejerce sobre otros.'
        },
        {
          matchType: 'starts',
          answer: 'heliocentrismo',
          aliases: [],
          clue: 'Modelo astronómico defendido por Copérnico que sitúa al Sol como centro alrededor del cual giran los planetas.'
        },
        {
          matchType: 'starts',
          answer: 'hematopoyesis',
          aliases: [],
          clue: 'Proceso fisiológico de formación, desarrollo y maduración de las células sanguíneas en la médula ósea.'
        },
        {
          matchType: 'starts',
          answer: 'hemistiquio',
          aliases: [],
          clue: 'Cada una de las dos mitades de un verso de arte mayor separadas por una pausa interior llamada cesura.'
        },
        {
          matchType: 'starts',
          answer: 'hendíadis',
          aliases: [],
          clue: 'Figura retórica consistente en expresar un solo concepto complejo mediante dos sustantivos coordinados en vez de sustantivo y adjetivo.'
        },
        {
          matchType: 'starts',
          answer: 'heráldica',
          aliases: [],
          clue: 'Disciplina histórica auxiliar dedicada al estudio, descripción e interpretación de los escudos de armas y blasones.'
        },
        {
          matchType: 'starts',
          answer: 'heresiarca',
          aliases: [],
          clue: 'Autor, fundador o promotor principal de una doctrina religiosa condenada como desviación del dogma oficial.'
        },
        {
          matchType: 'starts',
          answer: 'hermético',
          aliases: ['hermética'],
          clue: 'Adjetivo que califica un cierre que no deja pasar el aire o un texto tan esotérico y oscuro que resulta impenetrable.'
        },
        {
          matchType: 'starts',
          answer: 'hierático',
          aliases: ['hierática'],
          clue: 'Adjetivo propio del arte egipcio y románico que denota solemnidad sagrada, rigidez majestuosa e inexpresividad deliberada.'
        },
        {
          matchType: 'starts',
          answer: 'hilozoísmo',
          aliases: [],
          clue: 'Doctrina filosófica presocrática según la cual toda la materia está dotada inherentemente de vida o sensibilidad.'
        },
        {
          matchType: 'starts',
          answer: 'hipocorístico',
          aliases: ['hipocorística'],
          clue: 'Nombre apelativo afectuoso o abreviado con que se designa familiarmente a alguien, como Pepe por José o Nacho por Ignacio.'
        },
        {
          matchType: 'starts',
          answer: 'homeostasis',
          aliases: [],
          clue: 'Conjunto de fenómenos de autorregulación que mantienen relativamente constante el equilibrio del medio interno de un organismo.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'iatrogenia',
          aliases: [],
          clue: 'Alteración o daño en la salud de un paciente producido involuntariamente como consecuencia de un tratamiento o acto médico.'
        },
        {
          matchType: 'starts',
          answer: 'iconografía',
          aliases: [],
          clue: 'Disciplina artística que estudia el origen, la descripción y el significado simbólico de las imágenes y representaciones visuales.'
        },
        {
          matchType: 'starts',
          answer: 'ideograma',
          aliases: [],
          clue: 'Signo gráfico convencional que representa directamente una idea o concepto sin reflejar sus sonidos fonéticos.'
        },
        {
          matchType: 'starts',
          answer: 'idiopático',
          aliases: ['idiopática'],
          clue: 'Adjetivo médico aplicado a una enfermedad o trastorno de aparición espontánea o cuya causa precisa se desconoce.'
        },
        {
          matchType: 'starts',
          answer: 'ignominia',
          aliases: [],
          clue: 'Afrenta pública y deshonra grave que padece una persona o una colectividad.'
        },
        {
          matchType: 'starts',
          answer: 'ilación',
          aliases: [],
          clue: 'Enlace razonable y ordenado entre las ideas o partes de un discurso que permite deducir una conclusión de sus premisas.'
        },
        {
          matchType: 'starts',
          answer: 'imbuir',
          aliases: [],
          clue: 'Verbo culto que significa infundir o persuadir a alguien de ciertas ideas, doctrinas o sentimientos.'
        },
        {
          matchType: 'starts',
          answer: 'impeler',
          aliases: [],
          clue: 'Verbo culto que significa dar empuje para producir movimiento o incitar con fuerza a ejecutar una acción.'
        },
        {
          matchType: 'starts',
          answer: 'imprecación',
          aliases: [],
          clue: 'Expresión vehemente con que se profiere una maldición o se desea un mal a alguien.'
        },
        {
          matchType: 'starts',
          answer: 'imprescriptible',
          aliases: [],
          clue: 'Adjetivo jurídico aplicado a un derecho o delito que no se extingue ni pierde vigencia con el transcurso del tiempo.'
        },
        {
          matchType: 'starts',
          answer: 'incunable',
          aliases: [],
          clue: 'Libro impreso con tipos móviles en Europa desde la invención de la imprenta hasta el final del año mil quinientos.'
        },
        {
          matchType: 'starts',
          answer: 'indulgencia',
          aliases: [],
          clue: 'Remisión ante Dios de la pena temporal por los pecados ya perdonados, cuya venta fue detonante de la Reforma protestante.'
        },
        {
          matchType: 'starts',
          answer: 'infundio',
          aliases: [],
          clue: 'Mentira, noticia falsa o invención malintencionada difundida para desacreditar a alguien.'
        },
        {
          matchType: 'starts',
          answer: 'inmanencia',
          aliases: [],
          clue: 'Carácter filosófico de aquello que es inherente y permanece dentro de un ser o realidad, en oposición a la trascendencia.'
        },
        {
          matchType: 'starts',
          answer: 'insidia',
          aliases: [],
          clue: 'Asechanza oculta, trampa disimulada o comentario malicioso destinado a causar daño.'
        },
        {
          matchType: 'starts',
          answer: 'interdicto',
          aliases: [],
          clue: 'Juicio posesorio sumario para proteger provisionalmente una posesión, o prohibición eclesiástica solemne de ciertos oficios divinos.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jábega',
          aliases: [],
          clue: 'Arte de pesca tradicional de arrastre y embarcación típica de remos de origen fenicio propia de las costas andaluzas.'
        },
        {
          matchType: 'starts',
          answer: 'jácara',
          aliases: [],
          clue: 'Romance festivo de ambiente picaresco o pieza breve cantada y bailada en los entreactos del teatro del Siglo de Oro español.'
        },
        {
          matchType: 'starts',
          answer: 'jacobino',
          aliases: ['jacobina'],
          clue: 'Miembro del club político más radical y centralista durante la Revolución francesa, liderado por Maximilien Robespierre.'
        },
        {
          matchType: 'starts',
          answer: 'jaez',
          aliases: [],
          clue: 'Adorno que se coloca a las caballerías o, en sentido figurado, índole, calidad o condición moral de una persona o cosa.'
        },
        {
          matchType: 'starts',
          answer: 'jamba',
          aliases: [],
          clue: 'Cada uno de los dos elementos arquitectónicos verticales que sostienen el dintel o el arco a ambos lados de una puerta o ventana.'
        },
        {
          matchType: 'starts',
          answer: 'jarcha',
          aliases: [],
          clue: 'Breve composición lírica en lengua mozárabe que cerraba las moaxajas andalusíes, considerada la muestra más antigua de poesía romance.'
        },
        {
          matchType: 'starts',
          answer: 'jeringonza',
          aliases: [],
          clue: 'Lenguaje oscuro y difícil de entender, o jerga lúdica formada intercalando sílabas convencionales entre las de cada palabra.'
        },
        {
          matchType: 'starts',
          answer: 'jingoísmo',
          aliases: [],
          clue: 'Patrioterismo exacerbado y nacionalismo agresivo partidario de una política exterior belicista.'
        },
        {
          matchType: 'starts',
          answer: 'jocoso',
          aliases: ['jocosa'],
          clue: 'Adjetivo que califica aquello gracioso, chistoso, festivo y propio para provocar la risa.'
        },
        {
          matchType: 'starts',
          answer: 'jónico',
          aliases: ['jónica'],
          clue: 'Orden arquitectónico griego clásico reconocible por el capitel rematado con dos volutas en espiral, y antiguo dialecto de Asia Menor.'
        },
        {
          matchType: 'starts',
          answer: 'jubileo',
          aliases: [],
          clue: 'Indulgencia plenaria solemne concedida por la Iglesia católica en años señalados, o celebración del quincuagésimo aniversario de un reinado.'
        },
        {
          matchType: 'starts',
          answer: 'judicatura',
          aliases: [],
          clue: 'Ejercicio de la potestad de juzgar y cuerpo integrado por los jueces y magistrados de un país.'
        },
        {
          matchType: 'starts',
          answer: 'juliano',
          aliases: ['juliana'],
          clue: 'Adjetivo del calendario solar instaurado en Roma en el año cuarenta y seis antes de Cristo por el célebre general y dictador, predecesor del gregoriano.'
        },
        {
          matchType: 'starts',
          answer: 'jumento',
          aliases: [],
          clue: 'Denominación culta o literaria aplicada al asno o bestia de carga.'
        },
        {
          matchType: 'starts',
          answer: 'jurisprudencia',
          aliases: [],
          clue: 'Ciencia del derecho y conjunto reiterado de sentencias de los tribunales supremos que sientan criterio interpretativo legal.'
        },
        {
          matchType: 'starts',
          answer: 'justiciable',
          aliases: [],
          clue: 'Adjetivo jurídico que califica a toda persona sometida a la jurisdicción de los tribunales o a un asunto susceptible de ser resuelto por un juez.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kelvin',
          aliases: [],
          clue: 'Unidad básica de temperatura termodinámica en el Sistema Internacional cuyo cero coincide con el cero absoluto.'
        },
        {
          matchType: 'starts',
          answer: 'kepleriano',
          aliases: ['kepleriana'],
          clue: 'Adjetivo relativo al astrónomo alemán del siglo diecisiete que formuló las leyes del movimiento elíptico de los planetas.'
        },
        {
          matchType: 'starts',
          answer: 'keynesianismo',
          aliases: [],
          clue: 'Doctrina macroeconómica del siglo veinte que defiende la intervención fiscal del Estado para estimular la demanda y combatir las recesiones.'
        },
        {
          matchType: 'starts',
          answer: 'kibutz',
          aliases: ['kibbutz'],
          clue: 'Comuna agrícola o industrial israelí fundada históricamente sobre la propiedad colectiva y el trabajo compartido.'
        },
        {
          matchType: 'starts',
          answer: 'kilohercio',
          aliases: ['kilohertzio'],
          clue: 'Unidad física de frecuencia equivalente a mil ciclos u oscilaciones por segundo.'
        },
        {
          matchType: 'starts',
          answer: 'kilopondio',
          aliases: [],
          clue: 'Antigua unidad técnica de fuerza equivalente al peso de una masa de un kilogramo bajo la gravedad terrestre estándar.'
        },
        {
          matchType: 'starts',
          answer: 'kinestesia',
          aliases: [],
          clue: 'Percepción sensorial interna del movimiento, la postura y el equilibrio de los propios músculos y articulaciones.'
        },
        {
          matchType: 'starts',
          answer: 'kirie',
          aliases: ['kyrie'],
          clue: 'Invocación litúrgica en griego que significa Señor, ten piedad y abre tradicionalmente el ordinario de la misa polifónica.'
        },
        {
          matchType: 'starts',
          answer: 'kremlin',
          aliases: [],
          clue: 'Ciudadela amurallada tradicional de las antiguas ciudades rusas, especialmente la sede histórica del poder político en Moscú.'
        },
        {
          matchType: 'starts',
          answer: 'kriptón',
          aliases: [],
          clue: 'Elemento químico de número atómico treinta y seis perteneciente al grupo de los gases nobles, empleado en lámparas de alta luminosidad.'
        },
        {
          matchType: 'starts',
          answer: 'kulak',
          aliases: [],
          clue: 'Campesino acomodado propietario de tierras en el Imperio ruso y los inicios de la Unión Soviética, perseguido durante la colectivización.'
        },
        {
          matchType: 'starts',
          answer: 'kurdo',
          aliases: ['kurda'],
          clue: 'Natural o lengua irania de un pueblo sin Estado propio asentado históricamente entre Turquía, Irak, Irán y Siria.'
        },
        {
          matchType: 'contains',
          answer: 'eureka',
          aliases: [],
          clue: 'Exclamación griega que significa lo hallé, atribuida a Arquímedes al descubrir el principio hidrostático del empuje.'
        },
        {
          matchType: 'contains',
          answer: 'haiku',
          aliases: [],
          clue: 'Poema breve tradicional de la lírica japonesa compuesto de tres versos de cinco, siete y cinco sílabas sin rima.'
        },
        {
          matchType: 'contains',
          answer: 'quark',
          aliases: [],
          clue: 'Partícula subatómica elemental sometida a la interacción nuclear fuerte que compone los protones y los neutrones.'
        },
        {
          matchType: 'contains',
          answer: 'trotskismo',
          aliases: [],
          clue: 'Corriente marxista defensora de la teoría de la revolución permanente y opuesta a la burocracia estalinista.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'labilidad',
          aliases: [],
          clue: 'Cualidad de aquello poco estable, frágil o propenso a cambiar rápida e intensamente de estado de ánimo o de estructura química.'
        },
        {
          matchType: 'starts',
          answer: 'lacustre',
          aliases: [],
          clue: 'Adjetivo perteneciente o relativo a los lagos y a los poblados prehistóricos levantados sobre pilotes en sus orillas.'
        },
        {
          matchType: 'starts',
          answer: 'laicismo',
          aliases: [],
          clue: 'Doctrina política que defiende la independencia del Estado y de la enseñanza pública respecto de toda organización religiosa.'
        },
        {
          matchType: 'starts',
          answer: 'lánguido',
          aliases: ['lánguida'],
          clue: 'Adjetivo que califica aquello flaco, débil, fatigado o carente de vigor y espíritu.'
        },
        {
          matchType: 'starts',
          answer: 'lapidario',
          aliases: ['lapidaria'],
          clue: 'Adjetivo relativo a las inscripciones grabadas en piedra o aplicado a una sentencia sumamente concisa, rotunda y memorable.'
        },
        {
          matchType: 'starts',
          answer: 'lasitud',
          aliases: [],
          clue: 'Desfallecimiento, cansancio extremo o falta total de fuerzas físicas o morales.'
        },
        {
          matchType: 'starts',
          answer: 'latente',
          aliases: [],
          clue: 'Adjetivo que califica aquello oculto, escondido o aparentemente inactivo que puede manifestarse en determinadas condiciones.'
        },
        {
          matchType: 'starts',
          answer: 'laudatorio',
          aliases: ['laudatoria'],
          clue: 'Adjetivo aplicado a un discurso o escrito destinado a elogiar o alabar los méritos de alguien.'
        },
        {
          matchType: 'starts',
          answer: 'leguleyo',
          aliases: ['leguleya'],
          clue: 'Persona que trata de leyes sin conocerlas a fondo o abogado picapleitos apegado a sutilezas formalistas.'
        },
        {
          matchType: 'starts',
          answer: 'lenitivo',
          aliases: ['lenitiva'],
          clue: 'Sustancia o remedio que tiene la virtud de suavizar y calmar un dolor físico o una aflicción moral.'
        },
        {
          matchType: 'starts',
          answer: 'lepidóptero',
          aliases: [],
          clue: 'Insecto perteneciente al orden de las mariposas y polillas, caracterizado por poseer cuatro alas cubiertas de escamas microscópicas.'
        },
        {
          matchType: 'starts',
          answer: 'letargo',
          aliases: [],
          clue: 'Estado de somnolencia profunda y prolongada, o torpeza e inacción persistente de las facultades anímicas.'
        },
        {
          matchType: 'starts',
          answer: 'lexicografía',
          aliases: [],
          clue: 'Técnica y disciplina lingüística dedicada a la composición y elaboración sistemática de diccionarios.'
        },
        {
          matchType: 'starts',
          answer: 'libelo',
          aliases: [],
          clue: 'Escrito breve en el que se denigra o infama gravemente a personas o instituciones.'
        },
        {
          matchType: 'starts',
          answer: 'liminar',
          aliases: [],
          clue: 'Adjetivo culto que califica aquello situado en el umbral o que sirve de introducción inicial a una obra o tratado.'
        },
        {
          matchType: 'starts',
          answer: 'litote',
          aliases: ['lítote', 'litotes', 'lítotes'],
          clue: 'Figura retórica de atenuación consistente en afirmar algo negando lo contrario, como decir no es poco en lugar de es mucho.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'macabro',
          aliases: ['macabra'],
          clue: 'Adjetivo que designa lo lúgubre y mortuorio, derivado históricamente de la danza alegórica medieval de la muerte.'
        },
        {
          matchType: 'starts',
          answer: 'madrigal',
          aliases: [],
          clue: 'Composición lírica breve de tema amoroso y forma métrica libre, o pieza vocal polifónica profana del Renacimiento.'
        },
        {
          matchType: 'starts',
          answer: 'magnánimo',
          aliases: ['magnánima'],
          clue: 'Adjetivo que califica a quien posee grandeza y elevación de ánimo, generosidad y nobleza en el perdón.'
        },
        {
          matchType: 'starts',
          answer: 'malthusianismo',
          aliases: ['maltusianismo'],
          clue: 'Teoría demográfica del siglo dieciocho que sostiene que la población crece más rápido que los recursos alimentarios disponibles.'
        },
        {
          matchType: 'starts',
          answer: 'manumisión',
          aliases: [],
          clue: 'Acto jurídico por el cual un amo concedía solemnemente la libertad a un esclavo en la antigua Roma.'
        },
        {
          matchType: 'starts',
          answer: 'marasmo',
          aliases: [],
          clue: 'Desnutrición extrema y consunción progresiva del organismo, o paralización absoluta en el orden moral o económico.'
        },
        {
          matchType: 'starts',
          answer: 'megalítico',
          aliases: ['megalítica'],
          clue: 'Adjetivo relativo a los monumentos prehistóricos construidos con grandes bloques de piedra sin labrar, como dólmenes y menhires.'
        },
        {
          matchType: 'starts',
          answer: 'melisma',
          aliases: [],
          clue: 'Grupo de varias notas sucesivas cantadas sobre una misma sílaba, rasgo característico del canto gregoriano y del flamenco.'
        },
        {
          matchType: 'starts',
          answer: 'mendaz',
          aliases: [],
          clue: 'Adjetivo culto aplicado a la persona mentirosa o a un testimonio deliberadamente falso.'
        },
        {
          matchType: 'starts',
          answer: 'mercantilismo',
          aliases: [],
          clue: 'Doctrina económica europea de los siglos dieciséis al dieciocho que medía la prosperidad de una nación por la acumulación de metales preciosos.'
        },
        {
          matchType: 'starts',
          answer: 'mesocracia',
          aliases: [],
          clue: 'Forma de gobierno o estructura social en la que la clase media ejerce un papel predominante.'
        },
        {
          matchType: 'starts',
          answer: 'metafísica',
          aliases: [],
          clue: 'Parte de la filosofía que trata del ser en cuanto tal, de sus primeros principios y de las causas últimas de la realidad.'
        },
        {
          matchType: 'starts',
          answer: 'metástasis',
          aliases: [],
          clue: 'Propagación de células cancerosas desde un foco tumoral primario hacia otros órganos distantes del organismo.'
        },
        {
          matchType: 'starts',
          answer: 'miasma',
          aliases: [],
          clue: 'Efluvio maligno que antiguamente se creía emanado de aguas estancadas o cuerpos corruptos como causante de epidemias.'
        },
        {
          matchType: 'starts',
          answer: 'milenarismo',
          aliases: [],
          clue: 'Creencia religiosa o corriente utópica que anuncia el advenimiento inminente de un reino terrenal de justicia durante mil años.'
        },
        {
          matchType: 'starts',
          answer: 'mitridatismo',
          aliases: [],
          clue: 'Inmunidad adquirida frente a un veneno mediante su ingestión reiterada en dosis pequeñas y crecientes, llamada así por un antiguo rey del Ponto.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nadir',
          aliases: [],
          clue: 'Punto imaginario de la esfera celeste diametralmente opuesto al cenit, situado verticalmente bajo los pies del observador.'
        },
        {
          matchType: 'starts',
          answer: 'narratología',
          aliases: [],
          clue: 'Disciplina de la teoría literaria dedicada al estudio estructural de los elementos, voces y técnicas del relato.'
        },
        {
          matchType: 'starts',
          answer: 'naumaquia',
          aliases: [],
          clue: 'Espectáculo público de combate naval simulado que se celebraba en la antigua Roma dentro de anfiteatros o estanques inundados.'
        },
        {
          matchType: 'starts',
          answer: 'necrosis',
          aliases: [],
          clue: 'Muerte patológica e irreversible de un conjunto de células o de un tejido en un organismo vivo.'
        },
        {
          matchType: 'starts',
          answer: 'nefasto',
          aliases: ['nefasta'],
          clue: 'Adjetivo que califica aquello funesto o abominable, originado en los días romanos en que estaba prohibido administrar justicia.'
        },
        {
          matchType: 'starts',
          answer: 'nefritis',
          aliases: [],
          clue: 'Inflamación aguda o crónica de los tejidos internos del riñón.'
        },
        {
          matchType: 'starts',
          answer: 'neófito',
          aliases: ['neófita'],
          clue: 'Persona recién convertida a una religión o recién adherida a una doctrina, disciplina o actividad.'
        },
        {
          matchType: 'starts',
          answer: 'neologismo',
          aliases: [],
          clue: 'Vocablo, acepción o giro de creación reciente que se incorpora al caudal de palabras de una lengua.'
        },
        {
          matchType: 'starts',
          answer: 'neoplatonismo',
          aliases: [],
          clue: 'Corriente filosófica de la Antigüedad tardía fundada por Plotino que reinterpretó el pensamiento de la Academia ateniense en clave mística y emanatista.'
        },
        {
          matchType: 'starts',
          answer: 'neuroplasticidad',
          aliases: [],
          clue: 'Capacidad del sistema nervioso central para reorganizar sus conexiones sinápticas en respuesta al aprendizaje o a una lesión.'
        },
        {
          matchType: 'starts',
          answer: 'nimio',
          aliases: ['nimia'],
          clue: 'Adjetivo que hoy designa habitualmente algo insignificante o menudo, aunque en su acepción clásica significa excesivo o prolijo.'
        },
        {
          matchType: 'starts',
          answer: 'nirvana',
          aliases: [],
          clue: 'En el budismo, estado supremo de liberación del sufrimiento y del ciclo de reencarnaciones mediante la extinción del deseo.'
        },
        {
          matchType: 'starts',
          answer: 'noema',
          aliases: [],
          clue: 'En la fenomenología de Edmund Husserl, el objeto o contenido intencional tal como es pensado y aprehendido por la conciencia.'
        },
        {
          matchType: 'starts',
          answer: 'nominalismo',
          aliases: [],
          clue: 'Doctrina filosófica medieval defendida por Guillermo de Ockham según la cual los conceptos universales son meros nombres sin existencia real independiente.'
        },
        {
          matchType: 'starts',
          answer: 'nosología',
          aliases: [],
          clue: 'Parte de la medicina dedicada a describir, diferenciar y clasificar sistemáticamente las enfermedades.'
        },
        {
          matchType: 'starts',
          answer: 'numen',
          aliases: [],
          clue: 'Deidad inspiradora de la Antigüedad clásica o inspiración creadora del poeta y del artista.'
        }
      ],
      'Ñ': [
        {
          matchType: 'starts',
          answer: 'ñáñigo',
          aliases: ['ñáñiga'],
          clue: 'Miembro de una histórica sociedad secreta afrocubana de carácter iniciático y ritual conocida como abakuá.'
        },
        {
          matchType: 'starts',
          answer: 'ñoñez',
          aliases: [],
          clue: 'Cualidad o expresión propia de algo soso, cursi, timorato o de escasa sustancia.'
        },
        {
          matchType: 'contains',
          answer: 'alimaña',
          aliases: [],
          clue: 'Animal perjudicial para la caza menor o el ganado, como la zorra o la comadreja, y en sentido figurado persona ruin.'
        },
        {
          matchType: 'contains',
          answer: 'añagaza',
          aliases: [],
          clue: 'Señuelo para cazar aves o artificio engañoso empleado para atraer a alguien con disimulo.'
        },
        {
          matchType: 'contains',
          answer: 'artimaña',
          aliases: [],
          clue: 'Artificio astuto o estratagema empleada con engaño para lograr un propósito.'
        },
        {
          matchType: 'contains',
          answer: 'calaña',
          aliases: [],
          clue: 'Muestra o modelo original y, en sentido figurado habitualmente peyorativo, índole o condición moral de una persona.'
        },
        {
          matchType: 'contains',
          answer: 'cañada',
          aliases: [],
          clue: 'Vía pecuaria tradicional de la península ibérica destinada al paso del ganado trashumante, regulada históricamente por la Mesta.'
        },
        {
          matchType: 'contains',
          answer: 'cizaña',
          aliases: [],
          clue: 'Planta gramínea perjudicial que crece entre el trigo y, en sentido figurado, discordia sembrada entre personas.'
        },
        {
          matchType: 'contains',
          answer: 'desaliño',
          aliases: [],
          clue: 'Falta notable de aseo, orden o cuidado en el vestir o en el estilo literario.'
        },
        {
          matchType: 'contains',
          answer: 'escudriñar',
          aliases: [],
          clue: 'Verbo culto que significa examinar, inquirir y averiguar cuidadosamente una materia y sus circunstancias ocultas.'
        },
        {
          matchType: 'contains',
          answer: 'estameña',
          aliases: [],
          clue: 'Tejido sencillo y áspero de lana usado históricamente para hábitos religiosos y vestimentas austeras.'
        },
        {
          matchType: 'contains',
          answer: 'huraño',
          aliases: ['huraña'],
          clue: 'Adjetivo que designa a la persona esquiva, áspera e insociable que rehúye el trato con los demás.'
        },
        {
          matchType: 'contains',
          answer: 'ponzoña',
          aliases: [],
          clue: 'Veneno mortal o sustancia nociva para la salud y, en sentido figurado, doctrina o comentario malicioso.'
        },
        {
          matchType: 'contains',
          answer: 'sabañón',
          aliases: [],
          clue: 'Inflamación dolorosa y enrojecida de la piel en dedos, orejas o talones causada por la exposición prolongada al frío húmedo.'
        },
        {
          matchType: 'contains',
          answer: 'tañer',
          aliases: [],
          clue: 'Verbo culto que significa tocar un instrumento musical de percusión o de cuerda, especialmente campanas o vihuelas.'
        },
        {
          matchType: 'contains',
          answer: 'zampoña',
          aliases: [],
          clue: 'Instrumento musical aerófono formado por una hilera de tubos de caña de distinta longitud, tradicional en la región andina y la Antigüedad clásica.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'óbice',
          aliases: [],
          clue: 'Obstáculo, impedimento o estorbo que dificulta la realización de un proyecto o acuerdo.'
        },
        {
          matchType: 'starts',
          answer: 'obituario',
          aliases: [],
          clue: 'Sección o nota dedicada a anunciar y reseñar el fallecimiento de personas destacadas, o libro eclesiástico de defunciones.'
        },
        {
          matchType: 'starts',
          answer: 'obnubilar',
          aliases: [],
          clue: 'Verbo culto que significa ofuscar, turbar u oscurecer la claridad de la mente y el entendimiento.'
        },
        {
          matchType: 'starts',
          answer: 'óbolo',
          aliases: [],
          clue: 'Antigua moneda griega de escaso valor colocada en la boca de los difuntos para pagar al barquero Caronte, y donativo modesto.'
        },
        {
          matchType: 'starts',
          answer: 'obsolescencia',
          aliases: [],
          clue: 'Caída en desuso de máquinas, productos o tecnologías por pérdida de vigencia frente a innovaciones posteriores.'
        },
        {
          matchType: 'starts',
          answer: 'obtemperar',
          aliases: [],
          clue: 'Verbo culto que significa obedecer, asentir o acatar una orden, norma o resolución.'
        },
        {
          matchType: 'starts',
          answer: 'oclusión',
          aliases: [],
          clue: 'Cierre completo de un conducto orgánico o vaso sanguíneo, y cierre total de los órganos articulatorios al pronunciar ciertas consonantes.'
        },
        {
          matchType: 'starts',
          answer: 'oda',
          aliases: [],
          clue: 'Composición poética del género lírico de tono elevado destinada a exaltar personas, hechos o sentimientos nobles, cultivada por Píndaro y Horacio.'
        },
        {
          matchType: 'starts',
          answer: 'oligopolio',
          aliases: [],
          clue: 'Estructura de mercado en la que un número muy reducido de grandes empresas concentra la oferta de un bien o servicio.'
        },
        {
          matchType: 'starts',
          answer: 'ominoso',
          aliases: ['ominosa'],
          clue: 'Adjetivo que califica aquello azaroso, de mal agüero, abominable o digno de ser condenado.'
        },
        {
          matchType: 'starts',
          answer: 'omnímodo',
          aliases: ['omnímoda'],
          clue: 'Adjetivo que califica un poder o autoridad absoluta que lo abarca y comprende todo sin restricción.'
        },
        {
          matchType: 'starts',
          answer: 'onírico',
          aliases: ['onírica'],
          clue: 'Adjetivo perteneciente o relativo al mundo de los sueños y a las imágenes propias del estado de dormir.'
        },
        {
          matchType: 'starts',
          answer: 'onomástica',
          aliases: [],
          clue: 'Rama de la lexicología dedicada al estudio del origen y significado de los nombres propios de personas y lugares.'
        },
        {
          matchType: 'starts',
          answer: 'opúsculo',
          aliases: [],
          clue: 'Obra científica o literaria impresa de corta extensión.'
        },
        {
          matchType: 'starts',
          answer: 'ordalía',
          aliases: [],
          clue: 'Antigua prueba judicial medieval conocida como juicio de Dios, que pretendía demostrar la inocencia mediante suplicios físicos como el fuego o el agua hirviendo.'
        },
        {
          matchType: 'starts',
          answer: 'orogénesis',
          aliases: [],
          clue: 'Conjunto de procesos geológicos y tectónicos que dan origen a la formación de las grandes cordilleras montañosas.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'paliativo',
          aliases: ['paliativa'],
          clue: 'Tratamiento médico o medida orientada a mitigar el dolor o los efectos de un mal sin llegar a curar su causa profunda.'
        },
        {
          matchType: 'starts',
          answer: 'palinodia',
          aliases: [],
          clue: 'Poema o discurso en el que el autor se retracta públicamente de opiniones o censuras expresadas con anterioridad.'
        },
        {
          matchType: 'starts',
          answer: 'panacea',
          aliases: [],
          clue: 'Remedio mítico al que se atribuía el poder de curar todas las enfermedades y, en sentido figurado, solución universal ilusoria.'
        },
        {
          matchType: 'starts',
          answer: 'pandemonio',
          aliases: ['pandemónium'],
          clue: 'Capital imaginaria del infierno en El paraíso perdido de John Milton y, por extensión, lugar donde reinan gran ruido y confusión.'
        },
        {
          matchType: 'starts',
          answer: 'panteísmo',
          aliases: [],
          clue: 'Doctrina filosófica defendida por Baruch Spinoza que identifica a Dios con la totalidad del universo y la naturaleza.'
        },
        {
          matchType: 'starts',
          answer: 'paráfrasis',
          aliases: [],
          clue: 'Explicación o interpretación amplificativa de un texto con palabras distintas para hacerlo más claro o inteligible.'
        },
        {
          matchType: 'starts',
          answer: 'parangón',
          aliases: [],
          clue: 'Comparación o semejanza establecida entre dos personas, obras o hechos para resaltar su igual valía.'
        },
        {
          matchType: 'starts',
          answer: 'paremiología',
          aliases: [],
          clue: 'Disciplina lingüística y cultural dedicada al estudio, recopilación e interpretación de los refranes y proverbios.'
        },
        {
          matchType: 'starts',
          answer: 'partenogénesis',
          aliases: [],
          clue: 'Forma de reproducción asexual propia de algunos insectos, reptiles y plantas en la que un óvulo se desarrolla sin ser fecundado.'
        },
        {
          matchType: 'starts',
          answer: 'peculado',
          aliases: [],
          clue: 'Delito consistente en la sustracción o malversación de caudales públicos cometida por quien tiene encomendada su custodia.'
        },
        {
          matchType: 'starts',
          answer: 'pecuniario',
          aliases: ['pecuniaria'],
          clue: 'Adjetivo perteneciente o relativo al dinero efectivo o a sanciones de carácter económico.'
        },
        {
          matchType: 'starts',
          answer: 'perentorio',
          aliases: ['perentoria'],
          clue: 'Adjetivo jurídico que designa un plazo último e improrrogable o una necesidad urgente y concluyente.'
        },
        {
          matchType: 'starts',
          answer: 'peripecia',
          aliases: [],
          clue: 'En la Poética de Aristóteles, cambio súbito de fortuna que invierte el rumbo de la acción dramática en una tragedia.'
        },
        {
          matchType: 'starts',
          answer: 'perjuro',
          aliases: ['perjura'],
          clue: 'Persona que falta deliberadamente a la verdad bajo juramento solemne prestado ante la ley.'
        },
        {
          matchType: 'starts',
          answer: 'plutocracia',
          aliases: [],
          clue: 'Forma de gobierno en la que el poder político se concentra en manos de los ciudadanos más acaudalados.'
        },
        {
          matchType: 'starts',
          answer: 'políptico',
          aliases: [],
          clue: 'Retablo o pintura compuesta por más de tres paneles o tablas articuladas entre sí.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quebranto',
          aliases: [],
          clue: 'Desaliento profundo, pérdida económica considerable o vulneración grave de una obligación legal.'
        },
        {
          matchType: 'starts',
          answer: 'querella',
          aliases: [],
          clue: 'Acto procesal mediante el cual una persona ejercita la acción penal ante un juez acusando formalmente a alguien de un delito.'
        },
        {
          matchType: 'starts',
          answer: 'querubín',
          aliases: [],
          clue: 'Espíritu celeste perteneciente al segundo coro angélico, representado con frecuencia en el arte barroco como niño alado.'
        },
        {
          matchType: 'starts',
          answer: 'quicio',
          aliases: [],
          clue: 'Parte del marco donde gira la hoja de una puerta y, en sentido figurado, estado habitual de calma o razón que se pierde al exaltarse.'
        },
        {
          matchType: 'starts',
          answer: 'quid',
          aliases: [],
          clue: 'Voz latina incorporada al español que designa la esencia, el punto más importante o el motivo oculto de un asunto.'
        },
        {
          matchType: 'starts',
          answer: 'quiescente',
          aliases: [],
          clue: 'Adjetivo culto y científico que califica aquello que permanece en reposo o temporalmente inactivo, como una célula o un volcán.'
        },
        {
          matchType: 'starts',
          answer: 'quimiotaxis',
          aliases: [],
          clue: 'Desplazamiento dirigido de bacterias o células móviles en respuesta a un gradiente de sustancias presentes en el entorno.'
        },
        {
          matchType: 'starts',
          answer: 'quinquenio',
          aliases: [],
          clue: 'Periodo cronológico equivalente a cinco años consecutivos.'
        },
        {
          matchType: 'starts',
          answer: 'quórum',
          aliases: ['quorum'],
          clue: 'Número mínimo de miembros asistentes requerido legalmente para que una asamblea o parlamento pueda deliberar y adoptar acuerdos válidos.'
        },
        {
          matchType: 'contains',
          answer: 'arquitrabe',
          aliases: [],
          clue: 'Parte inferior del entablamento clásico grecorromano que descansa directamente sobre el capitel de las columnas.'
        },
        {
          matchType: 'contains',
          answer: 'autarquía',
          aliases: [],
          clue: 'Política económica que aspira al autoabastecimiento absoluto de un Estado, o autosuficiencia moral predicada por filósofos cínicos y estoicos.'
        },
        {
          matchType: 'contains',
          answer: 'diarquía',
          aliases: [],
          clue: 'Forma de gobierno compartida simultáneamente por dos soberanos o magistrados supremos, característica de la antigua Esparta.'
        },
        {
          matchType: 'contains',
          answer: 'esquisto',
          aliases: [],
          clue: 'Roca metamórfica de estructura laminar que se exfolia con facilidad en láminas finas y brillantes.'
        },
        {
          matchType: 'contains',
          answer: 'exequias',
          aliases: [],
          clue: 'Honras fúnebres y ceremonias solemnes celebradas por una persona fallecida.'
        },
        {
          matchType: 'contains',
          answer: 'séquito',
          aliases: [],
          clue: 'Conjunto de personas que acompañan ceremoniosamente a un monarca, dignatario o personaje ilustre.'
        },
        {
          matchType: 'contains',
          answer: 'taquicardia',
          aliases: [],
          clue: 'Aceleración anormal del ritmo de los latidos del corazón por encima de la frecuencia habitual en reposo.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'rabel',
          aliases: [],
          clue: 'Instrumento musical pastoril medieval de cuerda frotada con arco, antecesor rústico del violín.'
        },
        {
          matchType: 'starts',
          answer: 'raciocinio',
          aliases: [],
          clue: 'Facultad intelectiva de discurrir y enlazar juicios lógicos para alcanzar conclusiones válidas.'
        },
        {
          matchType: 'starts',
          answer: 'rapsoda',
          aliases: [],
          clue: 'Recitador ambulante de la antigua Grecia que declamaba fragmentos de poemas épicos, especialmente los atribuidos a Homero.'
        },
        {
          matchType: 'starts',
          answer: 'reacio',
          aliases: ['reacia'],
          clue: 'Adjetivo que designa a quien se muestra contrario, resistente u opuesto a aceptar algo.'
        },
        {
          matchType: 'starts',
          answer: 'recensión',
          aliases: [],
          clue: 'Reseña crítica y erudita de una obra científica o literaria, o examen comparativo de manuscritos para fijar un texto antiguo.'
        },
        {
          matchType: 'starts',
          answer: 'recidiva',
          aliases: [],
          clue: 'Reaparición de una enfermedad algún tiempo después de padecida o reincidencia en una conducta delictiva.'
        },
        {
          matchType: 'starts',
          answer: 'reconvención',
          aliases: [],
          clue: 'Demanda judicial que el demandado formula contra el demandante dentro del mismo proceso, o cargo severo que se hace a alguien.'
        },
        {
          matchType: 'starts',
          answer: 'reducto',
          aliases: [],
          clue: 'Obra de fortificación cerrada dentro de una fortaleza, o último refugio donde resiste una costumbre o grupo minoritario.'
        },
        {
          matchType: 'starts',
          answer: 'refractario',
          aliases: ['refractaria'],
          clue: 'Material capaz de resistir temperaturas muy elevadas sin fundirse, o persona tenazmente opuesta a aceptar una norma o idea.'
        },
        {
          matchType: 'starts',
          answer: 'regicidio',
          aliases: [],
          clue: 'Delito consistente en dar muerte violenta a un monarca reinante o a un miembro de la familia real.'
        },
        {
          matchType: 'starts',
          answer: 'réprobo',
          aliases: ['réproba'],
          clue: 'Adjetivo teológico y literario que designa al condenado a las penas eternas o a la persona malvada y repudiada moralmente.'
        },
        {
          matchType: 'starts',
          answer: 'requisa',
          aliases: [],
          clue: 'Incautación forzosa de bienes, víveres o vehículos ordenada temporalmente por una autoridad militar o pública.'
        },
        {
          matchType: 'starts',
          answer: 'resarcir',
          aliases: [],
          clue: 'Verbo jurídico que significa indemnizar, reparar o compensar económicamente un daño o perjuicio causado a alguien.'
        },
        {
          matchType: 'starts',
          answer: 'rescisión',
          aliases: ['rescindir'],
          clue: 'Procedimiento jurídico que deja sin efecto un contrato u obligación legal por causa prevista en la ley o lesión grave.'
        },
        {
          matchType: 'starts',
          answer: 'rescripto',
          aliases: [],
          clue: 'Respuesta oficial por escrito con fuerza de ley emitida por los emperadores romanos o los papas ante una consulta jurídica.'
        },
        {
          matchType: 'starts',
          answer: 'ripio',
          aliases: [],
          clue: 'Conjunto de palabras inútiles introducidas en un verso únicamente para completar la medida o forzar la rima.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sátrapa',
          aliases: [],
          clue: 'Gobernador de una provincia del antiguo Imperio persa y, en sentido figurado, gobernante despótico que vive con lujo desmedido.'
        },
        {
          matchType: 'starts',
          answer: 'secesión',
          aliases: [],
          clue: 'Acto por el cual un territorio o parte de una población se separa formalmente de un Estado para constituir otro independiente.'
        },
        {
          matchType: 'starts',
          answer: 'sedición',
          aliases: [],
          clue: 'Alzamiento colectivo y violento contra la autoridad, el orden público o la disciplina militar que no llega a constituir rebelión plena.'
        },
        {
          matchType: 'starts',
          answer: 'semántica',
          aliases: [],
          clue: 'Disciplina lingüística dedicada al estudio del significado de las palabras, las expresiones y sus cambios históricos.'
        },
        {
          matchType: 'starts',
          answer: 'semiótica',
          aliases: [],
          clue: 'Ciencia general que estudia los diferentes sistemas de signos que permiten la comunicación en la vida social.'
        },
        {
          matchType: 'starts',
          answer: 'senectud',
          aliases: [],
          clue: 'Periodo avanzado de la vida humana correspondiente a la vejez y al envejecimiento progresivo del organismo.'
        },
        {
          matchType: 'starts',
          answer: 'septentrional',
          aliases: [],
          clue: 'Adjetivo culto que designa lo perteneciente o relativo al norte geográfico.'
        },
        {
          matchType: 'starts',
          answer: 'sibilino',
          aliases: ['sibilina'],
          clue: 'Adjetivo que califica un enunciado misterioso, ambiguo y de difícil interpretación, en alusión a las profetisas de la Antigüedad clásica.'
        },
        {
          matchType: 'starts',
          answer: 'sicofante',
          aliases: [],
          clue: 'Originalmente delator profesional en la antigua Atenas y hoy, por extensión culta, impostor o adulador interesado.'
        },
        {
          matchType: 'starts',
          answer: 'simonía',
          aliases: [],
          clue: 'Compra o venta deliberada de cargos eclesiásticos, sacramentos o cosas espirituales a cambio de bienes materiales.'
        },
        {
          matchType: 'starts',
          answer: 'sinalefa',
          aliases: [],
          clue: 'Enlace métrico por el cual la vocal final de una palabra y la inicial de la siguiente se pronuncian en una sola sílaba poética.'
        },
        {
          matchType: 'starts',
          answer: 'sincronía',
          aliases: [],
          clue: 'Estudio del estado de una lengua o fenómeno cultural en un momento histórico determinado, prescindiendo de su evolución temporal.'
        },
        {
          matchType: 'starts',
          answer: 'sindéresis',
          aliases: [],
          clue: 'Capacidad natural para juzgar rectamente y con sensatez en asuntos prácticos y morales.'
        },
        {
          matchType: 'starts',
          answer: 'sinestesia',
          aliases: [],
          clue: 'Percepción conjunta de sensaciones de sentidos distintos o figura retórica que atribuye cualidades de un sentido a otro, como color chillón.'
        },
        {
          matchType: 'starts',
          answer: 'sístole',
          aliases: [],
          clue: 'Movimiento rítmico de contracción del corazón y de las arterias que impulsa la sangre hacia el sistema circulatorio.'
        },
        {
          matchType: 'starts',
          answer: 'soteriología',
          aliases: [],
          clue: 'Rama de la teología que estudia las doctrinas relativas a la salvación del alma y la redención espiritual.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tabernáculo',
          aliases: [],
          clue: 'Santuario portátil donde los israelitas custodiaban el Arca de la Alianza, o sagrario eucarístico de un altar.'
        },
        {
          matchType: 'starts',
          answer: 'tácito',
          aliases: ['tácita'],
          clue: 'Adjetivo que califica aquello que no se expresa formalmente pero se sobreentiende y se supone implícito.'
        },
        {
          matchType: 'starts',
          answer: 'talasocracia',
          aliases: [],
          clue: 'Dominio político y comercial ejercido por un Estado basado en la supremacía naval sobre los mares, como el de Creta o Atenas.'
        },
        {
          matchType: 'starts',
          answer: 'taumaturgo',
          aliases: ['taumaturga'],
          clue: 'Persona a la que la tradición atribuye la facultad prodigiosa de obrar milagros o hechos portentosos.'
        },
        {
          matchType: 'starts',
          answer: 'taxonomía',
          aliases: [],
          clue: 'Ciencia que establece los principios, métodos y fines de la clasificación jerárquica de los seres vivos.'
        },
        {
          matchType: 'starts',
          answer: 'telúrico',
          aliases: ['telúrica'],
          clue: 'Adjetivo perteneciente o relativo a la Tierra como planeta, a las fuerzas subterráneas o a los vínculos profundos con el territorio.'
        },
        {
          matchType: 'starts',
          answer: 'tenebrismo',
          aliases: [],
          clue: 'Estilo pictórico barroco caracterizado por el contraste violento entre zonas sumidas en profunda oscuridad y focos intensos de luz dirigida.'
        },
        {
          matchType: 'starts',
          answer: 'teocracia',
          aliases: [],
          clue: 'Forma de gobierno en la que la autoridad política emana directamente de la divinidad y es ejercida por ministros religiosos.'
        },
        {
          matchType: 'starts',
          answer: 'teodicea',
          aliases: [],
          clue: 'Parte de la filosofía dedicada a demostrar racionalmente la existencia de Dios y a justificar su bondad frente a la existencia del mal.'
        },
        {
          matchType: 'starts',
          answer: 'teogonía',
          aliases: [],
          clue: 'Relato mítico sobre el origen y genealogía de los dioses, título de un célebre poema épico del griego Hesíodo.'
        },
        {
          matchType: 'starts',
          answer: 'teratología',
          aliases: [],
          clue: 'Rama de la biología y la medicina que estudia las malformaciones congénitas graves y las anomalías del desarrollo embrionario.'
        },
        {
          matchType: 'starts',
          answer: 'tesitura',
          aliases: [],
          clue: 'Registro de alturas sonoras que abarca cómodamente una voz o instrumento, y situación comprometida o actitud anímica.'
        },
        {
          matchType: 'starts',
          answer: 'tetrarquía',
          aliases: [],
          clue: 'Sistema de gobierno imperial instaurado por Diocleciano que dividía la administración de Roma entre cuatro gobernantes simultáneos.'
        },
        {
          matchType: 'starts',
          answer: 'tímpano',
          aliases: [],
          clue: 'Espacio triangular o semicircular situado sobre la portada de un templo clásico o catedral románica, y membrana vibratoria del oído medio.'
        },
        {
          matchType: 'starts',
          answer: 'toponimia',
          aliases: [],
          clue: 'Rama de la lingüística dedicada al estudio del origen y significación histórica de los nombres propios de lugar.'
        },
        {
          matchType: 'starts',
          answer: 'trombosis',
          aliases: [],
          clue: 'Proceso patológico consistente en la formación de un coágulo sanguíneo en el interior de un vaso que obstruye la circulación.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'ubérrimo',
          aliases: ['ubérrima'],
          clue: 'Adjetivo superlativo culto que significa sumamente abundante, fértil y fructífero.'
        },
        {
          matchType: 'starts',
          answer: 'ucase',
          aliases: [],
          clue: 'Decreto imperial promulgado por los zares de Rusia y, en sentido figurado, mandato gubernativo autoritario e indiscutible.'
        },
        {
          matchType: 'starts',
          answer: 'ufano',
          aliases: ['ufana'],
          clue: 'Adjetivo que califica a quien se muestra arrogante, presuntuoso o muy satisfecho y orgulloso de sí mismo.'
        },
        {
          matchType: 'starts',
          answer: 'ulema',
          aliases: [],
          clue: 'Doctor o sabio especialista en derecho y teología islámica reconocido como autoridad interpretativa.'
        },
        {
          matchType: 'starts',
          answer: 'ulterior',
          aliases: [],
          clue: 'Adjetivo que designa aquello situado de la parte de allá de un límite, o lo que sucede o se dice después de otro hecho.'
        },
        {
          matchType: 'starts',
          answer: 'ultramontano',
          aliases: ['ultramontana'],
          clue: 'Partidario histórico de la supremacía absoluta de la autoridad del papa frente a los poderes civiles o las iglesias nacionales.'
        },
        {
          matchType: 'starts',
          answer: 'uncial',
          aliases: [],
          clue: 'Estilo caligráfico antiguo de letras mayúsculas redondeadas empleado en manuscritos griegos y latinos entre los siglos cuarto y octavo.'
        },
        {
          matchType: 'starts',
          answer: 'unción',
          aliases: [],
          clue: 'Acción ceremonial de aplicar óleo sagrado y, en sentido figurado, devoción profunda o afectación solemne al hablar.'
        },
        {
          matchType: 'starts',
          answer: 'ungulado',
          aliases: ['ungulada'],
          clue: 'Mamífero herbívoro cuyas extremidades terminan en pezuñas, como los équidos, bóvidos y cérvidos.'
        },
        {
          matchType: 'starts',
          answer: 'unigénito',
          aliases: ['unigénita'],
          clue: 'Adjetivo que designa al hijo único de una persona o, en la teología cristiana, al Hijo de Dios.'
        },
        {
          matchType: 'starts',
          answer: 'urdimbre',
          aliases: [],
          clue: 'Conjunto de hilos longitudinales tensados en el telar que se cruzan con la trama, y trama oculta de una intriga.'
        },
        {
          matchType: 'starts',
          answer: 'uremia',
          aliases: [],
          clue: 'Síndrome clínico grave producido por la acumulación tóxica en la sangre de desechos nitrogenados normalmente eliminados por la orina debido a insuficiencia renal.'
        },
        {
          matchType: 'starts',
          answer: 'usufructo',
          aliases: [],
          clue: 'Derecho real que faculta a una persona para disfrutar bienes ajenos y percibir sus rendimientos con la obligación de conservar su forma y sustancia.'
        },
        {
          matchType: 'starts',
          answer: 'utilitarismo',
          aliases: [],
          clue: 'Doctrina ética moderna impulsada por Jeremy Bentham y John Stuart Mill que identifica lo moralmente bueno con el mayor bienestar práctico para el mayor número de personas.'
        },
        {
          matchType: 'contains',
          answer: 'eugenesia',
          aliases: [],
          clue: 'Aplicación de las leyes biológicas de la herencia orientada al perfeccionamiento selectivo de la especie humana, desacreditada por los abusos del siglo veinte.'
        },
        {
          matchType: 'contains',
          answer: 'luctuoso',
          aliases: ['luctuosa'],
          clue: 'Adjetivo culto que califica un acontecimiento triste, funesto y digno de llanto y duelo.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vacuo',
          aliases: ['vacua'],
          clue: 'Adjetivo culto que califica aquello vacío, falto de contenido intelectual o carente de sustancia.'
        },
        {
          matchType: 'starts',
          answer: 'vademécum',
          aliases: ['vademecum'],
          clue: 'Libro de poco volumen y fácil manejo que reúne las nociones fundamentales de una ciencia o el catálogo de medicamentos autorizados.'
        },
        {
          matchType: 'starts',
          answer: 'valetudinario',
          aliases: ['valetudinaria'],
          clue: 'Adjetivo que designa a la persona enfermiza, delicada y de salud habitualmente quebrantada.'
        },
        {
          matchType: 'starts',
          answer: 'vasallaje',
          aliases: [],
          clue: 'Vínculo feudal de dependencia y fidelidad que obligaba a un noble inferior a prestar auxilio militar y consejo a su señor.'
        },
        {
          matchType: 'starts',
          answer: 'vate',
          aliases: [],
          clue: 'Denominación poética y culta que en la Antigüedad romana designaba a la vez al adivino y al poeta inspirado.'
        },
        {
          matchType: 'starts',
          answer: 'vehemencia',
          aliases: [],
          clue: 'Ímpetu apasionado, fuerza ardiente y gran intensidad con que alguien actúa o expresa sus convicciones.'
        },
        {
          matchType: 'starts',
          answer: 'veleidad',
          aliases: [],
          clue: 'Voluntad antojadiza, deseo pasajero o inconstancia ligera en las decisiones y afectos.'
        },
        {
          matchType: 'starts',
          answer: 'venia',
          aliases: [],
          clue: 'Licencia o permiso solicitado respetuosamente a una autoridad o a un tribunal para intervenir o ejecutar un acto.'
        },
        {
          matchType: 'starts',
          answer: 'verbigracia',
          aliases: [],
          clue: 'Adverbio culto de origen latino que equivale exactamente a la locución por ejemplo.'
        },
        {
          matchType: 'starts',
          answer: 'vericueto',
          aliases: [],
          clue: 'Lugar o camino áspero, quebrado y tortuoso por donde apenas se puede transitar.'
        },
        {
          matchType: 'starts',
          answer: 'vernáculo',
          aliases: ['vernácula'],
          clue: 'Adjetivo que designa lo doméstico, nativo o propio de una región, aplicado especialmente a su lengua materna frente al latín culto.'
        },
        {
          matchType: 'starts',
          answer: 'viático',
          aliases: [],
          clue: 'Prevención de dinero o provisiones concedida para un viaje oficial, y sacramento de la comunión administrado a los moribundos.'
        },
        {
          matchType: 'starts',
          answer: 'vicario',
          aliases: ['vicaria'],
          clue: 'Persona que ejerce las veces y autoridad de otra en un cargo, o aprendizaje adquirido indirectamente observando a otros.'
        },
        {
          matchType: 'starts',
          answer: 'vilipendio',
          aliases: [],
          clue: 'Desprecio absoluto, falta grave de estima y acción humillante que rebaja la dignidad de alguien.'
        },
        {
          matchType: 'starts',
          answer: 'vindicta',
          aliases: [],
          clue: 'Venganza o satisfacción moral que reclama la justicia pública ante una ofensa grave.'
        },
        {
          matchType: 'starts',
          answer: 'volición',
          aliases: [],
          clue: 'Acto deliberado de la voluntad por el cual una persona decide y orienta conscientemente su acción.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'warhol',
          aliases: [],
          clue: 'Apellido del artista plástico estadounidense del siglo veinte máximo representante del arte pop, célebre por sus serigrafías de latas de sopa.'
        },
        {
          matchType: 'starts',
          answer: 'waterloo',
          aliases: [],
          clue: 'Localidad belga donde en junio de mil ochocientos quince Napoleón Bonaparte sufrió su derrota militar definitiva frente a la coalición aliada.'
        },
        {
          matchType: 'starts',
          answer: 'weimar',
          aliases: [],
          clue: 'Ciudad alemana asociada al clasicismo de Goethe y Schiller que dio nombre a la república alemana instaurada tras la Primera Guerra Mundial.'
        },
        {
          matchType: 'starts',
          answer: 'wellington',
          aliases: [],
          clue: 'Título ducal del militar británico Arthur Wellesley, vencedor de los ejércitos napoleónicos en la península ibérica y en Bélgica.'
        },
        {
          matchType: 'starts',
          answer: 'westfalia',
          aliases: [],
          clue: 'Región alemana que da nombre a los tratados de paz de mil seiscientos cuarenta y ocho que pusieron fin a la Guerra de los Treinta Años.'
        },
        {
          matchType: 'starts',
          answer: 'westminster',
          aliases: [],
          clue: 'Abadía londinense donde se coronan los monarcas británicos y palacio homónimo que alberga las dos cámaras del Parlamento del Reino Unido.'
        },
        {
          matchType: 'starts',
          answer: 'whitman',
          aliases: [],
          clue: 'Apellido del poeta estadounidense del siglo diecinueve autor de Hojas de hierba, considerado padre del verso libre moderno.'
        },
        {
          matchType: 'starts',
          answer: 'wilde',
          aliases: [],
          clue: 'Apellido del escritor y dramaturgo irlandés autor de El retrato de Dorian Gray y La importancia de llamarse Ernesto.'
        },
        {
          matchType: 'starts',
          answer: 'wolframio',
          aliases: [],
          clue: 'Elemento químico metálico de punto de fusión altísimo, también llamado tungsteno, descubierto en el siglo dieciocho por los hermanos españoles Elhuyar.'
        },
        {
          matchType: 'contains',
          answer: 'cromwell',
          aliases: [],
          clue: 'Apellido del estadista y líder militar puritano que dirigió al bando parlamentario en la Guerra Civil inglesa y gobernó como lord protector.'
        },
        {
          matchType: 'contains',
          answer: 'darwiniano',
          aliases: ['darwiniana'],
          clue: 'Adjetivo relativo a la teoría evolutiva basada en la selección natural formulada por el naturalista británico autor de El origen de las especies.'
        },
        {
          matchType: 'contains',
          answer: 'greenwich',
          aliases: [],
          clue: 'Distrito londinense sede del histórico real observatorio por el que pasa el meridiano cero de longitud terrestre.'
        },
        {
          matchType: 'contains',
          answer: 'hawking',
          aliases: [],
          clue: 'Apellido del físico teórico británico autor de Breve historia del tiempo que postuló la radiación térmica emitida por los agujeros negros.'
        },
        {
          matchType: 'contains',
          answer: 'marlowe',
          aliases: [],
          clue: 'Apellido del dramaturgo isabelino inglés predecesor de Shakespeare autor de La trágica historia del doctor Fausto.'
        },
        {
          matchType: 'contains',
          answer: 'maxwell',
          aliases: [],
          clue: 'Apellido del físico escocés del siglo diecinueve que unificó la electricidad y el magnetismo en cuatro ecuaciones fundamentales.'
        },
        {
          matchType: 'contains',
          answer: 'soweto',
          aliases: [],
          clue: 'Extenso suburbio urbano de Johannesburgo símbolo de la resistencia sudafricana contra el apartheid tras el levantamiento estudiantil de mil novecientos setenta y seis.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xantofila',
          aliases: [],
          clue: 'Pigmento vegetal amarillo perteneciente al grupo de los carotenoides presente en las hojas y visible especialmente en otoño.'
        },
        {
          matchType: 'starts',
          answer: 'xenón',
          aliases: [],
          clue: 'Elemento químico de número atómico cincuenta y cuatro perteneciente al grupo de los gases nobles, utilizado en lámparas de descarga y propulsores iónicos.'
        },
        {
          matchType: 'starts',
          answer: 'xerófilo',
          aliases: ['xerófila'],
          clue: 'Adjetivo botánico aplicado a la planta adaptada para sobrevivir en ambientes sumamente áridos y secos, como los cactus.'
        },
        {
          matchType: 'starts',
          answer: 'xilografía',
          aliases: [],
          clue: 'Técnica de grabado en relieve realizada sobre una plancha de madera tallada que se entinta para estampar sobre papel.'
        },
        {
          matchType: 'contains',
          answer: 'ataxia',
          aliases: [],
          clue: 'Trastorno neurológico caracterizado por la pérdida de coordinación de los movimientos musculares voluntarios sin existir parálisis.'
        },
        {
          matchType: 'contains',
          answer: 'bauxita',
          aliases: [],
          clue: 'Roca sedimentaria rica en óxidos de aluminio que constituye la principal mena industrial de este metal.'
        },
        {
          matchType: 'contains',
          answer: 'doxografía',
          aliases: [],
          clue: 'Género de la historiografía filosófica antigua dedicado a recopilar y exponer las opiniones y doctrinas de diversos pensadores.'
        },
        {
          matchType: 'contains',
          answer: 'epistaxis',
          aliases: [],
          clue: 'Término médico que designa la hemorragia procedente de las fosas nasales.'
        },
        {
          matchType: 'contains',
          answer: 'exabrupto',
          aliases: [],
          clue: 'Salida de tono inesperada, dicho áspero o gesto brusco e inconveniente.'
        },
        {
          matchType: 'contains',
          answer: 'exangüe',
          aliases: [],
          clue: 'Adjetivo culto que califica a quien ha perdido gran cantidad de sangre o se encuentra completamente exhausto y sin fuerzas.'
        },
        {
          matchType: 'contains',
          answer: 'exiguo',
          aliases: ['exigua'],
          clue: 'Adjetivo culto que significa insuficiente, escaso y sumamente reducido en cantidad o tamaño.'
        },
        {
          matchType: 'contains',
          answer: 'exordio',
          aliases: [],
          clue: 'Introducción o preámbulo de un discurso retórico clásico destinado a captar la atención y benevolencia del auditorio.'
        },
        {
          matchType: 'contains',
          answer: 'expolio',
          aliases: ['expoliar'],
          clue: 'Despojo violento o injusto de bienes ajenos, especialmente del patrimonio histórico o artístico de un pueblo.'
        },
        {
          matchType: 'contains',
          answer: 'hipoxia',
          aliases: [],
          clue: 'Estado fisiológico de deficiencia de oxígeno en la sangre, las células y los tejidos del organismo que compromete su funcionamiento.'
        },
        {
          matchType: 'contains',
          answer: 'inexorable',
          aliases: [],
          clue: 'Adjetivo que califica aquello que no se deja vencer con ruegos y resulta inevitable e implacable.'
        },
        {
          matchType: 'contains',
          answer: 'profilaxis',
          aliases: [],
          clue: 'Conjunto de medidas higiénicas, sanitarias o médicas adoptadas para preservar de enfermedades al individuo o a la sociedad.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yambo',
          aliases: [],
          clue: 'Pie de la métrica grecolatina compuesto por una sílaba breve seguida de otra larga, característico de la poesía satírica y dramática.'
        },
        {
          matchType: 'starts',
          answer: 'yantar',
          aliases: [],
          clue: 'Voz arcaica y literaria que designa la comida o manjar, o el verbo comer en textos medievales españoles.'
        },
        {
          matchType: 'starts',
          answer: 'yatagán',
          aliases: [],
          clue: 'Sable curvo de origen otomano con hoja de doble curvatura y filo en la parte cóncava, desprovisto de guarda en la empuñadura.'
        },
        {
          matchType: 'starts',
          answer: 'yerro',
          aliases: [],
          clue: 'Falta, error o equivocación cometida por ignorancia, descuido o malicia.'
        },
        {
          matchType: 'starts',
          answer: 'yerto',
          aliases: ['yerta'],
          clue: 'Adjetivo que califica aquello tieso, rígido o áspero, especialmente a causa del frío intenso o de la muerte.'
        },
        {
          matchType: 'contains',
          answer: 'abyecto',
          aliases: ['abyecta'],
          clue: 'Adjetivo que califica aquello despreciable, vil y rebajado en extremo moralmente.'
        },
        {
          matchType: 'contains',
          answer: 'adyacente',
          aliases: [],
          clue: 'Adjetivo que califica aquello situado en la inmediación o contigüidad directa de otra cosa, como dos ángulos con vértice y lado común.'
        },
        {
          matchType: 'contains',
          answer: 'bayadera',
          aliases: [],
          clue: 'Bailarina sagrada tradicional de la India vinculada históricamente a los templos hindúes y célebre en el ballet romántico europeo.'
        },
        {
          matchType: 'contains',
          answer: 'coyuntura',
          aliases: [],
          clue: 'Combinación articulada de factores y circunstancias que concurren en un momento determinado para la decisión de un asunto.'
        },
        {
          matchType: 'contains',
          answer: 'etopeya',
          aliases: [],
          clue: 'Figura literaria descriptiva que retrata los rasgos morales, el carácter y las costumbres de una persona, en contraste con la prosopografía.'
        },
        {
          matchType: 'contains',
          answer: 'goyesco',
          aliases: ['goyesca'],
          clue: 'Adjetivo relativo al estilo, ambiente castizo o estética del célebre pintor aragonés autor de Los caprichos y Las pinturas negras.'
        },
        {
          matchType: 'contains',
          answer: 'mayólica',
          aliases: [],
          clue: 'Loza fina cubierta con esmalte metálico blanco y decorada con vivos colores, originaria del mundo islámico y esplendorosa en el Renacimiento italiano.'
        },
        {
          matchType: 'contains',
          answer: 'plebeyo',
          aliases: ['plebeya'],
          clue: 'Miembro de la clase social común de la antigua Roma que carecía originalmente de los privilegios políticos del patriciado.'
        },
        {
          matchType: 'contains',
          answer: 'prosopopeya',
          aliases: [],
          clue: 'Figura retórica consistente en atribuir cualidades, acciones o voz propias de seres humanos a objetos inanimados o conceptos abstractos.'
        },
        {
          matchType: 'contains',
          answer: 'reyerta',
          aliases: [],
          clue: 'Contienda, altercado o riña violenta surgida entre dos o más personas.'
        },
        {
          matchType: 'contains',
          answer: 'subyugar',
          aliases: [],
          clue: 'Verbo culto que significa avasallar o dominar violentamente a alguien, o cautivar con gran fuerza su ánimo.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zafio',
          aliases: ['zafia'],
          clue: 'Adjetivo que califica a la persona grosera, tosca e inculta en sus modales o lenguaje.'
        },
        {
          matchType: 'starts',
          answer: 'zaherir',
          aliases: [],
          clue: 'Verbo culto que significa decir o hacer a alguien algo con que se sienta humillado, mortificado o herido en su amor propio.'
        },
        {
          matchType: 'starts',
          answer: 'zahorí',
          aliases: [],
          clue: 'Persona a la que la tradición popular atribuye la facultad de descubrir aguas subterráneas o cosas ocultas bajo tierra mediante una varilla o péndulo.'
        },
        {
          matchType: 'starts',
          answer: 'zaino',
          aliases: ['zaina'],
          clue: 'Adjetivo aplicado al caballo castaño oscuro sin manchas blancas o, en sentido figurado, a la persona traidora y poco segura en el trato.'
        },
        {
          matchType: 'starts',
          answer: 'zambra',
          aliases: [],
          clue: 'Fiesta morisca con música y algazara, y danza flamenca tradicional de las cuevas granadinas del Sacromonte.'
        },
        {
          matchType: 'starts',
          answer: 'zarabanda',
          aliases: [],
          clue: 'Danza española señorial y pausada de compás ternario que se integró como movimiento clásico en la suite barroca europea.'
        },
        {
          matchType: 'starts',
          answer: 'zarco',
          aliases: ['zarca'],
          clue: 'Adjetivo poético que significa de color azul claro, aplicado tradicionalmente a los ojos o a las aguas.'
        },
        {
          matchType: 'starts',
          answer: 'zelote',
          aliases: [],
          clue: 'Miembro de una facción judía intransigente del siglo primero que se opuso por las armas a la dominación romana en Judea.'
        },
        {
          matchType: 'starts',
          answer: 'zigurat',
          aliases: [],
          clue: 'Templo monumental escalonado en forma de torre piramidal construido con adobe en la antigua Mesopotamia.'
        },
        {
          matchType: 'starts',
          answer: 'zootropo',
          aliases: ['zoótropo'],
          clue: 'Aparato óptico del siglo diecinueve formado por un tambor giratorio con ranuras que creaba la ilusión de movimiento continuo mediante dibujos secuenciales.'
        },
        {
          matchType: 'starts',
          answer: 'zoroastrismo',
          aliases: [],
          clue: 'Antigua religión dualista persa fundada por el profeta Zaratustra basada en la lucha cósmica entre el bien y el mal.'
        },
        {
          matchType: 'contains',
          answer: 'alféizar',
          aliases: [],
          clue: 'Rebaje o plano horizontal situado en la parte inferior del hueco de una ventana donde descansa el marco.'
        },
        {
          matchType: 'contains',
          answer: 'azogue',
          aliases: [],
          clue: 'Denominación tradicional y alquímica del mercurio, empleada históricamente para extraer plata por amalgamación en las minas coloniales.'
        },
        {
          matchType: 'contains',
          answer: 'gozne',
          aliases: [],
          clue: 'Herraje articulado compuesto por dos piezas enlazadas que permite el giro de una puerta o ventana sobre su marco.'
        },
        {
          matchType: 'contains',
          answer: 'lozanía',
          aliases: [],
          clue: 'Vigor frondoso y verdor de las plantas o frescura, gallardía y esplendor propios de la juventud.'
        },
        {
          matchType: 'contains',
          answer: 'mozárabe',
          aliases: [],
          clue: 'Cristiano que vivió bajo el dominio musulmán en al-Ándalus conservando su fe y rito litúrgico, y estilo arquitectónico derivado de su cultura.'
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

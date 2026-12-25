(function (global) {
  'use strict';

  const BANK_DATA = {
    'adult-easy': {
      A: [
        {
          matchType: 'starts',
          answer: 'aeropuerto',
          aliases: [],
          clue: 'Instalación con pistas y terminales desde donde despegan y aterrizan aviones comerciales.'
        },
        {
          matchType: 'starts',
          answer: 'ahorro',
          aliases: [],
          clue: 'Parte de los ingresos que una persona guarda y no gasta para disponer de ella en el futuro.'
        },
        {
          matchType: 'starts',
          answer: 'agenda',
          aliases: [],
          clue: 'Cuaderno o aplicación donde se anotan citas, tareas y compromisos ordenados por fecha.'
        },
        {
          matchType: 'starts',
          answer: 'alojamiento',
          aliases: [],
          clue: 'Lugar como un hotel, hostal o apartamento donde se hospeda un viajero durante su estancia.'
        },
        {
          matchType: 'starts',
          answer: 'ambulancia',
          aliases: [],
          clue: 'Vehículo sanitario equipado para trasladar de urgencia a personas enfermas o heridas.'
        },
        {
          matchType: 'starts',
          answer: 'aniversario',
          aliases: [],
          clue: 'Día en que se cumple un número exacto de años desde una boda, fundación o acontecimiento importante.'
        },
        {
          matchType: 'starts',
          answer: 'aperitivo',
          aliases: [],
          clue: 'Comida ligera o bebida que se toma antes del almuerzo o la cena para abrir el apetito.'
        },
        {
          matchType: 'starts',
          answer: 'aplauso',
          aliases: [],
          clue: 'Sonido que produce el público al golpear las palmas de las manos en señal de aprobación tras un espectáculo.'
        },
        {
          matchType: 'starts',
          answer: 'archipiélago',
          aliases: [],
          clue: 'Conjunto de islas cercanas entre sí agrupadas en una misma zona del mar.'
        },
        {
          matchType: 'starts',
          answer: 'arquitecto',
          aliases: ['arquitecta'],
          clue: 'Profesional que proyecta edificios y dirige su construcción cuidando estética y estructura.'
        },
        {
          matchType: 'starts',
          answer: 'artesanía',
          aliases: [],
          clue: 'Elaboración manual de objetos decorativos o útiles siguiendo técnicas tradicionales.'
        },
        {
          matchType: 'starts',
          answer: 'ascenso',
          aliases: [],
          clue: 'Mejora en el puesto laboral que suele implicar mayor responsabilidad y mejor sueldo.'
        },
        {
          matchType: 'starts',
          answer: 'autónomo',
          aliases: ['autónoma'],
          clue: 'Trabajador que ejerce una actividad profesional por cuenta propia sin depender de un empleador.'
        },
        {
          matchType: 'starts',
          answer: 'autopista',
          aliases: [],
          clue: 'Carretera amplia de varios carriles por sentido diseñada para circular con rapidez y sin cruces al mismo nivel.'
        },
        {
          matchType: 'starts',
          answer: 'aval',
          aliases: [],
          clue: 'Compromiso por el cual una persona o banco responde del pago de una deuda si el titular no puede afrontarla.'
        },
        {
          matchType: 'starts',
          answer: 'acuarela',
          aliases: [],
          clue: 'Técnica pictórica que utiliza pigmentos diluidos en agua sobre papel para lograr tonos suaves y transparentes.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'balneario',
          aliases: [],
          clue: 'Establecimiento dedicado al descanso y al cuidado de la salud mediante baños en aguas termales o minerales.'
        },
        {
          matchType: 'starts',
          answer: 'banco',
          aliases: [],
          clue: 'Entidad financiera donde se deposita dinero, se gestionan cuentas y se conceden créditos.'
        },
        {
          matchType: 'starts',
          answer: 'barista',
          aliases: [],
          clue: 'Especialista en preparar café espresso y bebidas derivadas cuidando el molido y la espuma de leche.'
        },
        {
          matchType: 'starts',
          answer: 'barrio',
          aliases: [],
          clue: 'Cada una de las zonas en las que se divide una ciudad, con identidad y comercios propios.'
        },
        {
          matchType: 'starts',
          answer: 'batería',
          aliases: [],
          clue: 'Componente recargable que suministra energía eléctrica a un teléfono móvil, portátil o coche.'
        },
        {
          matchType: 'starts',
          answer: 'biblioteca',
          aliases: [],
          clue: 'Edificio o sala pública donde se conservan y prestan libros para leer o estudiar.'
        },
        {
          matchType: 'starts',
          answer: 'billete',
          aliases: [],
          clue: 'Documento que da derecho a viajar en tren o avión, o papel moneda de curso legal.'
        },
        {
          matchType: 'starts',
          answer: 'biografía',
          aliases: [],
          clue: 'Narración escrita de la vida y trayectoria de una persona real.'
        },
        {
          matchType: 'starts',
          answer: 'bistec',
          aliases: ['bisté'],
          clue: 'Filete de carne de vacuno que suele cocinarse a la plancha o a la parrilla.'
        },
        {
          matchType: 'starts',
          answer: 'bocadillo',
          aliases: [],
          clue: 'Pieza de pan abierta por la mitad y rellena de embutido, queso, tortilla u otros ingredientes.'
        },
        {
          matchType: 'starts',
          answer: 'boletín',
          aliases: [],
          clue: 'Publicación periódica breve que difunde noticias, calificaciones o comunicados oficiales.'
        },
        {
          matchType: 'starts',
          answer: 'brindis',
          aliases: [],
          clue: 'Gesto de alzar y chocar las copas antes de beber para celebrar un buen momento o desear salud.'
        },
        {
          matchType: 'starts',
          answer: 'brújula',
          aliases: [],
          clue: 'Instrumento de orientación con una aguja imantada que señala siempre hacia el norte.'
        },
        {
          matchType: 'starts',
          answer: 'bufé',
          aliases: ['buffet'],
          clue: 'Servicio de restaurante u hotel en el que los platos se exponen en mesas para que cada comensal se sirva.'
        },
        {
          matchType: 'starts',
          answer: 'butaca',
          aliases: [],
          clue: 'Asiento cómodo con respaldo y brazos propio de teatros, cines y salas de conciertos.'
        },
        {
          matchType: 'starts',
          answer: 'buzón',
          aliases: [],
          clue: 'Caja con ranura instalada en portales o calles para depositar y recibir cartas y envíos postales.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'cajero',
          aliases: ['cajera'],
          clue: 'Máquina bancaria para sacar dinero en efectivo, o persona encargada de cobrar en una tienda.'
        },
        {
          matchType: 'starts',
          answer: 'calendario',
          aliases: [],
          clue: 'Sistema impreso o digital que divide el año en meses, semanas y días festivos y laborables.'
        },
        {
          matchType: 'starts',
          answer: 'caloría',
          aliases: [],
          clue: 'Unidad utilizada en nutrición para medir la energía que aporta un alimento al organismo.'
        },
        {
          matchType: 'starts',
          answer: 'camarero',
          aliases: ['camarera'],
          clue: 'Persona que atiende las mesas y sirve comidas y bebidas en un bar o restaurante.'
        },
        {
          matchType: 'starts',
          answer: 'cartelera',
          aliases: [],
          clue: 'Lista pública donde se anuncian las películas y obras teatrales en exhibición con sus horarios.'
        },
        {
          matchType: 'starts',
          answer: 'catedral',
          aliases: [],
          clue: 'Templo cristiano principal de una diócesis, normalmente de gran tamaño y valor arquitectónico.'
        },
        {
          matchType: 'starts',
          answer: 'certificado',
          aliases: [],
          clue: 'Documento oficial que acredita un estudio realizado, un estado civil o un dato verificado.'
        },
        {
          matchType: 'starts',
          answer: 'concierto',
          aliases: [],
          clue: 'Actuación musical en directo ofrecida ante el público por una banda, un solista o una agrupación sinfónica.'
        },
        {
          matchType: 'starts',
          answer: 'congreso',
          aliases: [],
          clue: 'Reunión periódica de especialistas, médicos o profesionales para debatir novedades de su sector.'
        },
        {
          matchType: 'starts',
          answer: 'consulta',
          aliases: [],
          clue: 'Visita médica para revisar un problema de salud, o sala donde atiende un doctor.'
        },
        {
          matchType: 'starts',
          answer: 'convenio',
          aliases: [],
          clue: 'Acuerdo formal firmado entre empresas y trabajadores que regula sueldos, descansos y condiciones laborales.'
        },
        {
          matchType: 'starts',
          answer: 'cordillera',
          aliases: [],
          clue: 'Cadena extensa de montañas enlazadas entre sí, como los Andes o el Himalaya.'
        },
        {
          matchType: 'starts',
          answer: 'correo',
          aliases: [],
          clue: 'Servicio que transporta cartas y paquetes, o sistema digital para enviar mensajes por internet.'
        },
        {
          matchType: 'starts',
          answer: 'cotización',
          aliases: [],
          clue: 'Precio actual de una acción en bolsa, o aportación mensual que se paga a la Seguridad Social.'
        },
        {
          matchType: 'starts',
          answer: 'crucero',
          aliases: [],
          clue: 'Viaje turístico de placer realizado en un gran barco con escalas en varios puertos.'
        },
        {
          matchType: 'starts',
          answer: 'cuota',
          aliases: [],
          clue: 'Cantidad periódica y fija de dinero que se paga por un gimnasio, una comunidad de vecinos o un préstamo.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'decoración',
          aliases: [],
          clue: 'Arte y oficio de embellecer y amueblar el interior de una vivienda, local o evento.'
        },
        {
          matchType: 'starts',
          answer: 'deducción',
          aliases: [],
          clue: 'Cantidad que se resta de un impuesto a pagar gracias a gastos o beneficios fiscales admitidos.'
        },
        {
          matchType: 'starts',
          answer: 'degustación',
          aliases: [],
          clue: 'Prueba en pequeñas porciones de varios platos, vinos o quesos para apreciar sus matices.'
        },
        {
          matchType: 'starts',
          answer: 'democracia',
          aliases: [],
          clue: 'Sistema político en el que la ciudadanía elige libremente a sus representantes mediante el voto.'
        },
        {
          matchType: 'starts',
          answer: 'denuncia',
          aliases: [],
          clue: 'Declaración formal ante la policía o un juzgado para comunicar la posible comisión de un delito.'
        },
        {
          matchType: 'starts',
          answer: 'depósito',
          aliases: [],
          clue: 'Cantidad de dinero ingresada en una cuenta bancaria, o recipiente grande que almacena agua o combustible.'
        },
        {
          matchType: 'starts',
          answer: 'despacho',
          aliases: [],
          clue: 'Habitación destinada al trabajo profesional en una oficina o vivienda, especialmente de abogados o directivos.'
        },
        {
          matchType: 'starts',
          answer: 'despensa',
          aliases: [],
          clue: 'Armario o cuarto fresco de la casa donde se guardan provisiones y alimentos no perecederos.'
        },
        {
          matchType: 'starts',
          answer: 'destino',
          aliases: [],
          clue: 'Lugar al que se dirige un viaje, o fuerza que según algunas creencias guía el rumbo de la vida.'
        },
        {
          matchType: 'starts',
          answer: 'devolución',
          aliases: [],
          clue: 'Acción de entregar un producto comprado en una tienda para recuperar su importe o cambiarlo.'
        },
        {
          matchType: 'starts',
          answer: 'diagnóstico',
          aliases: [],
          clue: 'Determinación que hace un médico sobre qué enfermedad padece un paciente tras examinarlo.'
        },
        {
          matchType: 'starts',
          answer: 'diccionario',
          aliases: [],
          clue: 'Obra de consulta que reúne y explica por orden alfabético el significado de las palabras de un idioma.'
        },
        {
          matchType: 'starts',
          answer: 'diploma',
          aliases: [],
          clue: 'Título acreditativo que se entrega al completar un curso, una carrera o una competición.'
        },
        {
          matchType: 'starts',
          answer: 'directorio',
          aliases: [],
          clue: 'Lista organizada de teléfonos, contactos o archivos informáticos para localizarlos con rapidez.'
        },
        {
          matchType: 'starts',
          answer: 'divisa',
          aliases: [],
          clue: 'Moneda extranjera utilizada en viajes internacionales y en el comercio entre países.'
        },
        {
          matchType: 'starts',
          answer: 'domicilio',
          aliases: [],
          clue: 'Dirección postal o vivienda fija en la que reside habitualmente una persona.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'economía',
          aliases: [],
          clue: 'Ciencia y actividad relacionada con la producción, el comercio y la administración del dinero y los recursos.'
        },
        {
          matchType: 'starts',
          answer: 'editorial',
          aliases: [],
          clue: 'Empresa dedicada a publicar libros, o artículo en que un periódico expresa su postura oficial.'
        },
        {
          matchType: 'starts',
          answer: 'efectivo',
          aliases: [],
          clue: 'Dinero en billetes y monedas que se paga en mano, a diferencia de la tarjeta o la transferencia.'
        },
        {
          matchType: 'starts',
          answer: 'elecciones',
          aliases: ['elección'],
          clue: 'Proceso mediante el cual los ciudadanos votan en las urnas para escoger a sus gobernantes.'
        },
        {
          matchType: 'starts',
          answer: 'embarque',
          aliases: [],
          clue: 'Momento en el que los pasajeros suben a un avión o barco tras mostrar su tarjeta en la puerta asignada.'
        },
        {
          matchType: 'starts',
          answer: 'embutido',
          aliases: [],
          clue: 'Producto cárnico curado y sazonado, como el chorizo, el salchichón o el fuet.'
        },
        {
          matchType: 'starts',
          answer: 'emergencia',
          aliases: [],
          clue: 'Situación grave e imprevista que exige atención médica, policial o técnica inmediata.'
        },
        {
          matchType: 'starts',
          answer: 'empleo',
          aliases: [],
          clue: 'Puesto de trabajo remunerado que desempeña una persona en una empresa o institución.'
        },
        {
          matchType: 'starts',
          answer: 'enciclopedia',
          aliases: [],
          clue: 'Obra de referencia extensa que recopila conocimientos sobre múltiples ramas del saber humano.'
        },
        {
          matchType: 'starts',
          answer: 'enfermería',
          aliases: [],
          clue: 'Profesión sanitaria dedicada al cuidado directo de pacientes, o sala de primeros auxilios en un centro.'
        },
        {
          matchType: 'starts',
          answer: 'envío',
          aliases: [],
          clue: 'Traslado de un paquete o mercancía desde una tienda o remitente hasta la dirección del comprador.'
        },
        {
          matchType: 'starts',
          answer: 'escenario',
          aliases: [],
          clue: 'Plataforma elevada de un teatro o sala donde actúan actores, cantantes y músicos ante el público.'
        },
        {
          matchType: 'starts',
          answer: 'especia',
          aliases: [],
          clue: 'Sustancia vegetal aromática como la canela, el comino o la pimienta que se añade para dar sabor a la comida.'
        },
        {
          matchType: 'starts',
          answer: 'estación',
          aliases: [],
          clue: 'Parada principal de trenes o metro, o cada uno de los cuatro periodos climáticos del año.'
        },
        {
          matchType: 'starts',
          answer: 'estadística',
          aliases: [],
          clue: 'Disciplina matemática que recopila y analiza datos numéricos para estudiar tendencias o encuestas.'
        },
        {
          matchType: 'starts',
          answer: 'estancia',
          aliases: [],
          clue: 'Permanencia temporal en un hotel o ciudad durante un viaje, o habitación amplia de una casa.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'farmacia',
          aliases: [],
          clue: 'Establecimiento sanitario donde se venden medicamentos con o sin prescripción médica.'
        },
        {
          matchType: 'starts',
          answer: 'feria',
          aliases: [],
          clue: 'Evento comercial, cultural o festivo con puestos y actividades, como la del libro o la de muestras.'
        },
        {
          matchType: 'starts',
          answer: 'ferry',
          aliases: ['ferri'],
          clue: 'Barco de gran capacidad que transporta pasajeros y vehículos en trayectos regulares entre puertos.'
        },
        {
          matchType: 'starts',
          answer: 'festivo',
          aliases: ['festiva'],
          clue: 'Día marcado en el calendario como no laborable por motivo religioso, nacional o local.'
        },
        {
          matchType: 'starts',
          answer: 'fichaje',
          aliases: [],
          clue: 'Contratación de un deportista o profesional destacado por parte de un club o empresa.'
        },
        {
          matchType: 'starts',
          answer: 'finanzas',
          aliases: [],
          clue: 'Gestión del dinero, los presupuestos y las inversiones en una familia, una empresa o un Estado.'
        },
        {
          matchType: 'starts',
          answer: 'fiordo',
          aliases: [],
          clue: 'Entrada estrecha y profunda del mar entre acantilados excavados por glaciares, muy típica de Noruega.'
        },
        {
          matchType: 'starts',
          answer: 'firma',
          aliases: [],
          clue: 'Trazo manuscrito o código electrónico con el que una persona valida un documento o contrato.'
        },
        {
          matchType: 'starts',
          answer: 'fisioterapia',
          aliases: [],
          clue: 'Especialidad sanitaria que trata lesiones musculares y articulares mediante ejercicios, masajes y calor.'
        },
        {
          matchType: 'starts',
          answer: 'flamenco',
          aliases: [],
          clue: 'Género musical y de baile originario de Andalucía que combina cante, guitarra y palmas.'
        },
        {
          matchType: 'starts',
          answer: 'folleto',
          aliases: [],
          clue: 'Impreso de pocas páginas que informa sobre un destino turístico, un museo o una promoción comercial.'
        },
        {
          matchType: 'starts',
          answer: 'formulario',
          aliases: [],
          clue: 'Documento impreso o digital con casillas en blanco para rellenar datos personales o una solicitud.'
        },
        {
          matchType: 'starts',
          answer: 'fotografía',
          aliases: [],
          clue: 'Arte y técnica de capturar imágenes fijas mediante una cámara con luz natural o artificial.'
        },
        {
          matchType: 'starts',
          answer: 'franquicia',
          aliases: [],
          clue: 'Modelo de negocio que permite abrir un local usando la marca y los métodos de una cadena conocida.'
        },
        {
          matchType: 'starts',
          answer: 'frecuencia',
          aliases: [],
          clue: 'Número de veces que se repite un tren, un vuelo o un fenómeno en un periodo determinado.'
        },
        {
          matchType: 'starts',
          answer: 'fundación',
          aliases: [],
          clue: 'Entidad sin ánimo de lucro creada para impulsar fines culturales, científicos o sociales.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gala',
          aliases: [],
          clue: 'Ceremonia elegante y solemne en la que se entregan premios de cine, música o televisión.'
        },
        {
          matchType: 'starts',
          answer: 'ganadería',
          aliases: [],
          clue: 'Actividad dedicada a la cría de animales domésticos como vacas, ovejas o cerdos para obtener alimentos.'
        },
        {
          matchType: 'starts',
          answer: 'garaje',
          aliases: [],
          clue: 'Espacio cubierto en un edificio o vivienda destinado a aparcar y guardar vehículos.'
        },
        {
          matchType: 'starts',
          answer: 'gasolinera',
          aliases: [],
          clue: 'Estación de servicio donde los conductores repostan combustible o recargan vehículos eléctricos.'
        },
        {
          matchType: 'starts',
          answer: 'gazpacho',
          aliases: [],
          clue: 'Sopa fría andaluza elaborada con tomate, pepino, pimiento, ajo, aceite de oliva y pan.'
        },
        {
          matchType: 'starts',
          answer: 'género',
          aliases: [],
          clue: 'Categoría en la que se clasifican películas, libros o música según su estilo, como drama o terror.'
        },
        {
          matchType: 'starts',
          answer: 'geografía',
          aliases: [],
          clue: 'Ciencia que estudia el relieve, los climas, los ríos y la distribución de la población en la Tierra.'
        },
        {
          matchType: 'starts',
          answer: 'gerente',
          aliases: [],
          clue: 'Directivo encargado de administrar y coordinar el funcionamiento diario de una empresa o sucursal.'
        },
        {
          matchType: 'starts',
          answer: 'gestoría',
          aliases: [],
          clue: 'Oficina profesional que tramita impuestos, matriculaciones y papeles administrativos por encargo de clientes.'
        },
        {
          matchType: 'starts',
          answer: 'glaciar',
          aliases: [],
          clue: 'Enorme masa de hielo acumulado durante siglos que se desliza lentamente por montañas o zonas polares.'
        },
        {
          matchType: 'starts',
          answer: 'gobierno',
          aliases: [],
          clue: 'Conjunto de ministros y dirigentes que ejercen el poder ejecutivo y administran un país.'
        },
        {
          matchType: 'starts',
          answer: 'góndola',
          aliases: [],
          clue: 'Embarcación tradicional alargada y estrecha que recorre los canales de Venecia impulsada con un remo.'
        },
        {
          matchType: 'starts',
          answer: 'graduación',
          aliases: [],
          clue: 'Ceremonia académica que celebra el final de una carrera o etapa educativa, o medida de la vista en unas gafas.'
        },
        {
          matchType: 'starts',
          answer: 'gremio',
          aliases: [],
          clue: 'Conjunto de profesionales que ejercen el mismo oficio, como panaderos, libreros o taxistas.'
        },
        {
          matchType: 'starts',
          answer: 'guarnición',
          aliases: [],
          clue: 'Acompañamiento de verduras, arroz o patatas que se sirve junto al plato principal de carne o pescado.'
        },
        {
          matchType: 'starts',
          answer: 'guía',
          aliases: [],
          clue: 'Persona que acompaña y explica a turistas los monumentos de una ciudad, o libro informativo de viajes.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hábito',
          aliases: [],
          clue: 'Costumbre o práctica que una persona realiza de forma regular y casi automática en su día a día.'
        },
        {
          matchType: 'starts',
          answer: 'hacienda',
          aliases: [],
          clue: 'Organismo público que recauda impuestos y administra el dinero del Estado, o finca agrícola extensa.'
        },
        {
          matchType: 'starts',
          answer: 'harina',
          aliases: [],
          clue: 'Polvo fino obtenido al moler trigo u otros cereales, ingrediente básico del pan y la repostería.'
        },
        {
          matchType: 'starts',
          answer: 'hemisferio',
          aliases: [],
          clue: 'Cada una de las dos mitades en que se divide la Tierra respecto al ecuador o a un meridiano.'
        },
        {
          matchType: 'starts',
          answer: 'herramienta',
          aliases: [],
          clue: 'Instrumento manual o eléctrico como un martillo o destornillador usado para reparar o construir.'
        },
        {
          matchType: 'starts',
          answer: 'hidratación',
          aliases: [],
          clue: 'Proceso de aportar al cuerpo el agua necesaria para mantener el bienestar y el rendimiento físico.'
        },
        {
          matchType: 'starts',
          answer: 'higiene',
          aliases: [],
          clue: 'Conjunto de cuidados y prácticas de limpieza destinados a prevenir enfermedades y conservar la salud.'
        },
        {
          matchType: 'starts',
          answer: 'himno',
          aliases: [],
          clue: 'Composición musical solemne que representa oficialmente a un país, una región o un club deportivo.'
        },
        {
          matchType: 'starts',
          answer: 'historia',
          aliases: [],
          clue: 'Disciplina que estudia los acontecimientos del pasado de la humanidad y su evolución.'
        },
        {
          matchType: 'starts',
          answer: 'hogar',
          aliases: [],
          clue: 'Casa o ambiente familiar donde se vive y se comparte la vida cotidiana.'
        },
        {
          matchType: 'starts',
          answer: 'homenaje',
          aliases: [],
          clue: 'Acto público de reconocimiento y gratitud dedicado a la trayectoria de una persona destacada.'
        },
        {
          matchType: 'starts',
          answer: 'horizonte',
          aliases: [],
          clue: 'Línea imaginaria donde parecen juntarse el cielo y la tierra o el mar al mirar a lo lejos.'
        },
        {
          matchType: 'starts',
          answer: 'hospedaje',
          aliases: [],
          clue: 'Servicio de alojamiento temporal que ofrecen hoteles, casas rurales y pensiones a los viajeros.'
        },
        {
          matchType: 'starts',
          answer: 'hospital',
          aliases: [],
          clue: 'Centro médico grande con quirófanos, urgencias y habitaciones para ingresar y tratar pacientes.'
        },
        {
          matchType: 'starts',
          answer: 'hostelería',
          aliases: [],
          clue: 'Sector económico que agrupa bares, restaurantes, cafeterías y hoteles dedicados a atender al público.'
        },
        {
          matchType: 'starts',
          answer: 'huerto',
          aliases: [],
          clue: 'Terreno pequeño donde se cultivan hortalizas, verduras y árboles frutales para consumo doméstico o local.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'idioma',
          aliases: [],
          clue: 'Lengua hablada y escrita por una comunidad o país, como el español, el inglés o el japonés.'
        },
        {
          matchType: 'starts',
          answer: 'ilustración',
          aliases: [],
          clue: 'Dibujo o imagen que acompaña a un texto en un libro o revista para explicarlo o embellecerlo.'
        },
        {
          matchType: 'starts',
          answer: 'imprenta',
          aliases: [],
          clue: 'Taller o máquina dedicada a reproducir libros, carteles y periódicos sobre papel a gran escala.'
        },
        {
          matchType: 'starts',
          answer: 'inauguración',
          aliases: [],
          clue: 'Acto oficial de apertura con el que comienza a funcionar un edificio, un museo o un evento.'
        },
        {
          matchType: 'starts',
          answer: 'incentivo',
          aliases: [],
          clue: 'Estímulo económico o premio que motiva a trabajadores o clientes a alcanzar una meta.'
        },
        {
          matchType: 'starts',
          answer: 'incidencia',
          aliases: [],
          clue: 'Contratiempo o fallo inesperado que interrumpe un servicio de transporte, informática o atención al cliente.'
        },
        {
          matchType: 'starts',
          answer: 'indemnización',
          aliases: [],
          clue: 'Compensación económica que se entrega a alguien por un daño sufrido o por un despido laboral.'
        },
        {
          matchType: 'starts',
          answer: 'índice',
          aliases: [],
          clue: 'Lista ordenada de capítulos al principio o final de un libro, o indicador numérico de la bolsa.'
        },
        {
          matchType: 'starts',
          answer: 'industria',
          aliases: [],
          clue: 'Conjunto de fábricas y procesos técnicos que transforman materias primas en productos elaborados.'
        },
        {
          matchType: 'starts',
          answer: 'infusión',
          aliases: [],
          clue: 'Bebida caliente que se prepara dejando hojas, flores o hierbas aromáticas en agua hirviendo.'
        },
        {
          matchType: 'starts',
          answer: 'ingeniero',
          aliases: ['ingeniera'],
          clue: 'Profesional formado para diseñar puentes, máquinas, sistemas energéticos o programas técnicos.'
        },
        {
          matchType: 'starts',
          answer: 'ingreso',
          aliases: [],
          clue: 'Cantidad de dinero que entra en una cuenta o negocio, o entrada de un paciente en un hospital.'
        },
        {
          matchType: 'starts',
          answer: 'inmobiliaria',
          aliases: [],
          clue: 'Agencia especializada en intermediar en la compra, venta y arrendamiento de viviendas y locales.'
        },
        {
          matchType: 'starts',
          answer: 'insomnio',
          aliases: [],
          clue: 'Trastorno frecuente que dificulta conciliar el sueño o mantenerlo durante la noche.'
        },
        {
          matchType: 'starts',
          answer: 'interés',
          aliases: [],
          clue: 'Porcentaje adicional que cobra un banco por prestar dinero o que paga por mantener ahorros.'
        },
        {
          matchType: 'starts',
          answer: 'invitación',
          aliases: [],
          clue: 'Tarjeta o mensaje con el que se convoca a alguien a asistir a una boda, fiesta o presentación.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jabón',
          aliases: [],
          clue: 'Producto de higiene en pastilla o líquido que produce espuma con el agua para limpiar manos y cuerpo.'
        },
        {
          matchType: 'starts',
          answer: 'jalea',
          aliases: [],
          clue: 'Conserva dulce y transparente elaborada con zumo de fruta cocido con azúcar y pectina.'
        },
        {
          matchType: 'starts',
          answer: 'jamón',
          aliases: [],
          clue: 'Pata trasera del cerdo curada con sal o cocida, muy apreciada en la cocina española.'
        },
        {
          matchType: 'starts',
          answer: 'jarabe',
          aliases: [],
          clue: 'Medicamento líquido y espeso de sabor dulce que suele tomarse con cuchara para aliviar la tos.'
        },
        {
          matchType: 'starts',
          answer: 'jardín',
          aliases: [],
          clue: 'Terreno cuidado con césped, flores y árboles junto a una vivienda o en un parque público.'
        },
        {
          matchType: 'starts',
          answer: 'jarra',
          aliases: [],
          clue: 'Recipiente con asa y pico vertedor que se usa en la mesa para servir agua, zumo o cerveza.'
        },
        {
          matchType: 'starts',
          answer: 'jaula',
          aliases: [],
          clue: 'Recinto cerrado con barrotes donde se mantienen aves o animales pequeños en cautividad.'
        },
        {
          matchType: 'starts',
          answer: 'jazz',
          aliases: [],
          clue: 'Género musical nacido en Estados Unidos a comienzos del siglo veinte, famoso por la improvisación con saxofón y trompeta.'
        },
        {
          matchType: 'starts',
          answer: 'jefatura',
          aliases: [],
          clue: 'Cargo de máxima responsabilidad en un departamento, o sede principal de la policía de una ciudad.'
        },
        {
          matchType: 'starts',
          answer: 'jengibre',
          aliases: [],
          clue: 'Raíz aromática de sabor picante y fresco muy usada en infusiones, galletas y cocina asiática.'
        },
        {
          matchType: 'starts',
          answer: 'jerarquía',
          aliases: [],
          clue: 'Organización de cargos o niveles por orden de autoridad y responsabilidad dentro de una empresa o institución.'
        },
        {
          matchType: 'starts',
          answer: 'jeringa',
          aliases: ['jeringuilla'],
          clue: 'Tubo graduado con émbolo y aguja que se utiliza en medicina para administrar vacunas o inyecciones.'
        },
        {
          matchType: 'starts',
          answer: 'jinete',
          aliases: [],
          clue: 'Persona que monta y maneja un caballo en paseos, deportes ecuestres o carreras.'
        },
        {
          matchType: 'starts',
          answer: 'joyería',
          aliases: [],
          clue: 'Tienda donde se fabrican o venden anillos, collares, relojes y piezas de oro o plata.'
        },
        {
          matchType: 'starts',
          answer: 'juez',
          aliases: ['jueza'],
          clue: 'Magistrado con autoridad legal para dirigir procesos judiciales y dictar sentencias.'
        },
        {
          matchType: 'starts',
          answer: 'junta',
          aliases: [],
          clue: 'Reunión formal de propietarios de un edificio o de socios de una empresa para tomar decisiones comunes.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kétchup',
          aliases: [],
          clue: 'Salsa roja agridulce elaborada con tomate, vinagre y especias que acompaña a menudo hamburguesas y patatas fritas.'
        },
        {
          matchType: 'starts',
          answer: 'kilogramo',
          aliases: ['kilo'],
          clue: 'Unidad principal de masa del sistema métrico equivalente a mil gramos.'
        },
        {
          matchType: 'starts',
          answer: 'kilómetro',
          aliases: [],
          clue: 'Unidad de longitud equivalente a mil metros utilizada para medir distancias en carreteras y mapas.'
        },
        {
          matchType: 'starts',
          answer: 'kilovatio',
          aliases: [],
          clue: 'Unidad de potencia eléctrica equivalente a mil vatios que aparece en la factura de la luz.'
        },
        {
          matchType: 'starts',
          answer: 'kimono',
          aliases: [],
          clue: 'Prenda tradicional japonesa de mangas anchas y corte recto sujeta a la cintura con una faja.'
        },
        {
          matchType: 'starts',
          answer: 'kit',
          aliases: [],
          clue: 'Conjunto de piezas, herramientas o productos reunidos en un estuche para un fin concreto, como primeros auxilios o viaje.'
        },
        {
          matchType: 'starts',
          answer: 'kiwi',
          aliases: [],
          clue: 'Fruta ovalada de piel marrón vellosa y pulpa verde brillante con pequeñas semillas negras.'
        },
        {
          matchType: 'starts',
          answer: 'koala',
          aliases: [],
          clue: 'Mamífero marsupial australiano de color gris que pasa casi todo el día en árboles de eucalipto.'
        },
        {
          matchType: 'contains',
          answer: 'bikini',
          aliases: [],
          clue: 'Traje de baño femenino compuesto por dos piezas que se lleva en la playa o la piscina.'
        },
        {
          matchType: 'contains',
          answer: 'búnker',
          aliases: [],
          clue: 'Refugio subterráneo de hormigón reforzado construido para protegerse de bombardeos o catástrofes.'
        },
        {
          matchType: 'contains',
          answer: 'marketing',
          aliases: [],
          clue: 'Conjunto de estrategias comerciales y publicitarias destinadas a promocionar productos y atraer clientes.'
        },
        {
          matchType: 'contains',
          answer: 'parking',
          aliases: [],
          clue: 'Término de uso cotidiano para referirse a un aparcamiento público o subterráneo de vehículos.'
        },
        {
          matchType: 'contains',
          answer: 'póker',
          aliases: ['póquer'],
          clue: 'Popular juego de cartas de apuestas en el que se forman combinaciones como escalera, color o trío.'
        },
        {
          matchType: 'contains',
          answer: 'ranking',
          aliases: [],
          clue: 'Clasificación ordenada de mayor a menor que muestra la posición de equipos, empresas o películas.'
        },
        {
          matchType: 'contains',
          answer: 'rock',
          aliases: [],
          clue: 'Género musical nacido en la década de mil novecientos cincuenta caracterizado por guitarras eléctricas y ritmo enérgico.'
        },
        {
          matchType: 'contains',
          answer: 'sudoku',
          aliases: [],
          clue: 'Pasatiempo numérico japonés en el que hay que rellenar una cuadrícula de nueve por nueve sin repetir cifras.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'laboratorio',
          aliases: [],
          clue: 'Lugar equipado con instrumentos científicos donde se analizan muestras médicas o se realizan experimentos.'
        },
        {
          matchType: 'starts',
          answer: 'lámpara',
          aliases: [],
          clue: 'Aparato doméstico o de escritorio que proporciona luz eléctrica en una habitación.'
        },
        {
          matchType: 'starts',
          answer: 'lavandería',
          aliases: [],
          clue: 'Establecimiento o local equipado con máquinas para limpiar, secar y planchar ropa y mantelería.'
        },
        {
          matchType: 'starts',
          answer: 'legumbre',
          aliases: [],
          clue: 'Alimento vegetal seco como la lenteja, el garbanzo o la alubia, base de muchos potajes tradicionales.'
        },
        {
          matchType: 'starts',
          answer: 'lente',
          aliases: [],
          clue: 'Pieza curva de vidrio o plástico que enfoca la luz en gafas, cámaras fotográficas o telescopios.'
        },
        {
          matchType: 'starts',
          answer: 'levadura',
          aliases: [],
          clue: 'Ingrediente biológico o químico que hace fermentar y crecer la masa del pan y los bizcochos.'
        },
        {
          matchType: 'starts',
          answer: 'libreta',
          aliases: [],
          clue: 'Cuaderno pequeño para tomar notas, o cartilla bancaria donde se registran los movimientos de una cuenta.'
        },
        {
          matchType: 'starts',
          answer: 'liderazgo',
          aliases: [],
          clue: 'Capacidad de guiar, motivar y coordinar a un equipo de personas hacia un objetivo común.'
        },
        {
          matchType: 'starts',
          answer: 'limonada',
          aliases: [],
          clue: 'Bebida refrescante elaborada con agua, azúcar y zumo de un cítrico amarillo.'
        },
        {
          matchType: 'starts',
          answer: 'limpieza',
          aliases: [],
          clue: 'Acción de eliminar polvo y suciedad de viviendas, calles u oficinas para mantenerlas higiénicas.'
        },
        {
          matchType: 'starts',
          answer: 'linterna',
          aliases: [],
          clue: 'Dispositivo portátil a pilas o batería que proyecta un haz de luz en lugares oscuros.'
        },
        {
          matchType: 'starts',
          answer: 'liquidación',
          aliases: [],
          clue: 'Venta de productos a precios muy rebajados por fin de temporada o cierre de un comercio.'
        },
        {
          matchType: 'starts',
          answer: 'literatura',
          aliases: [],
          clue: 'Arte de la expresión escrita que abarca géneros como la narrativa, el teatro y la poesía.'
        },
        {
          matchType: 'starts',
          answer: 'llavero',
          aliases: [],
          clue: 'Aro o accesorio con anilla que sirve para llevar juntas las piezas metálicas con que abrimos puertas.'
        },
        {
          matchType: 'starts',
          answer: 'logística',
          aliases: [],
          clue: 'Organización del almacenamiento, transporte y distribución de mercancías desde la fábrica hasta el cliente.'
        },
        {
          matchType: 'starts',
          answer: 'logotipo',
          aliases: ['logo'],
          clue: 'Símbolo gráfico o diseño tipográfico que identifica visualmente a una marca o empresa.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'maleta',
          aliases: [],
          clue: 'Valija rectangular con asa y a menudo con ruedas que se utiliza para transportar ropa en un viaje.'
        },
        {
          matchType: 'starts',
          answer: 'manantial',
          aliases: [],
          clue: 'Nacimiento natural de agua que brota de la tierra o entre las rocas.'
        },
        {
          matchType: 'starts',
          answer: 'manual',
          aliases: [],
          clue: 'Libro práctico que explica paso a paso cómo usar un aparato o desempeñar una tarea.'
        },
        {
          matchType: 'starts',
          answer: 'maquillaje',
          aliases: [],
          clue: 'Conjunto de cosméticos que se aplican en el rostro para realzar los rasgos o caracterizar a un actor.'
        },
        {
          matchType: 'starts',
          answer: 'marisco',
          aliases: [],
          clue: 'Alimento procedente del mar sin espina, como gambas, mejillones, almejas o langosta.'
        },
        {
          matchType: 'starts',
          answer: 'masaje',
          aliases: [],
          clue: 'Técnica terapéutica o relajante que consiste en presionar y frotar músculos con las manos.'
        },
        {
          matchType: 'starts',
          answer: 'mayonesa',
          aliases: ['mahonesa'],
          clue: 'Salsa cremosa y fría elaborada batiendo aceite, huevo y unas gotas de vinagre o limón.'
        },
        {
          matchType: 'starts',
          answer: 'medalla',
          aliases: [],
          clue: 'Pieza metálica redonda que se cuelga al cuello como premio en competiciones deportivas o actos oficiales.'
        },
        {
          matchType: 'starts',
          answer: 'medicamento',
          aliases: [],
          clue: 'Sustancia elaborada por la industria farmacéutica para prevenir, aliviar o curar enfermedades.'
        },
        {
          matchType: 'starts',
          answer: 'merienda',
          aliases: [],
          clue: 'Comida ligera que se toma a media tarde entre el almuerzo y la cena.'
        },
        {
          matchType: 'starts',
          answer: 'metro',
          aliases: [],
          clue: 'Ferrocarril urbano subterráneo de transporte rápido, o unidad básica de longitud.'
        },
        {
          matchType: 'starts',
          answer: 'micrófono',
          aliases: [],
          clue: 'Dispositivo que capta la voz o el sonido para amplificarlo en un escenario o grabarlo.'
        },
        {
          matchType: 'starts',
          answer: 'moneda',
          aliases: [],
          clue: 'Pieza metálica de curso legal, o divisa oficial de un país como el euro, el dólar o la libra.'
        },
        {
          matchType: 'starts',
          answer: 'monumento',
          aliases: [],
          clue: 'Construcción histórica, estatua o edificio emblemático que recuerda un hecho o personaje relevante.'
        },
        {
          matchType: 'starts',
          answer: 'museo',
          aliases: [],
          clue: 'Institución cultural donde se conservan, estudian y exhiben al público colecciones de arte, ciencia o historia.'
        },
        {
          matchType: 'starts',
          answer: 'música',
          aliases: [],
          clue: 'Arte de combinar sonidos y silencios con ritmo, melodía y armonía.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nacionalidad',
          aliases: [],
          clue: 'Vínculo jurídico que identifica a una persona como ciudadana de un país determinado.'
        },
        {
          matchType: 'starts',
          answer: 'narrador',
          aliases: ['narradora'],
          clue: 'Voz o figura que relata los acontecimientos dentro de un libro, cuento o película.'
        },
        {
          matchType: 'starts',
          answer: 'natación',
          aliases: [],
          clue: 'Deporte y ejercicio físico que consiste en desplazarse por el agua mediante distintos estilos de brazada.'
        },
        {
          matchType: 'starts',
          answer: 'naturaleza',
          aliases: [],
          clue: 'Conjunto de paisajes, flora, fauna y fenómenos físicos del planeta no creados por el ser humano.'
        },
        {
          matchType: 'starts',
          answer: 'navegador',
          aliases: [],
          clue: 'Programa informático como Chrome, Firefox o Safari que permite abrir y recorrer páginas web.'
        },
        {
          matchType: 'starts',
          answer: 'navidad',
          aliases: [],
          clue: 'Festividad anual de diciembre marcada por reuniones familiares, luces, villancicos y regalos.'
        },
        {
          matchType: 'starts',
          answer: 'neblina',
          aliases: [],
          clue: 'Niebla ligera y poco espesa que reduce ligeramente la visibilidad en carreteras y valles al amanecer.'
        },
        {
          matchType: 'starts',
          answer: 'negocio',
          aliases: [],
          clue: 'Actividad comercial o empresa montada con el propósito de ofrecer bienes o servicios y obtener beneficios.'
        },
        {
          matchType: 'starts',
          answer: 'neumático',
          aliases: [],
          clue: 'Pieza de caucho llena de aire que recubre la llanta de una rueda de coche o bicicleta.'
        },
        {
          matchType: 'starts',
          answer: 'nevera',
          aliases: [],
          clue: 'Electrodoméstico de la cocina que mantiene fríos los alimentos y bebidas para conservarlos en buen estado.'
        },
        {
          matchType: 'starts',
          answer: 'nómada',
          aliases: [],
          clue: 'Persona que cambia frecuentemente de residencia, hoy también asociada a quien teletrabaja mientras viaja por el mundo.'
        },
        {
          matchType: 'starts',
          answer: 'normativa',
          aliases: [],
          clue: 'Conjunto de leyes, reglamentos y reglas oficiales que regulan un sector o actividad.'
        },
        {
          matchType: 'starts',
          answer: 'novedad',
          aliases: [],
          clue: 'Producto, libro o noticia recién salido al mercado o dado a conocer por primera vez.'
        },
        {
          matchType: 'starts',
          answer: 'nube',
          aliases: [],
          clue: 'Masa visible de gotitas de agua en el cielo, o servicio de internet donde se almacenan archivos a distancia.'
        },
        {
          matchType: 'starts',
          answer: 'nuez',
          aliases: [],
          clue: 'Fruto seco de cáscara dura y rugosa cuya semilla interior tiene forma parecida a un pequeño cerebro.'
        },
        {
          matchType: 'starts',
          answer: 'nutrición',
          aliases: [],
          clue: 'Ciencia y proceso biológico que estudia cómo los alimentos aportan energía y salud al organismo.'
        }
      ],
      'Ñ': [
        {
          matchType: 'starts',
          answer: 'ñandú',
          aliases: [],
          clue: 'Ave corredora de gran tamaño y largas patas, pariente del avestruz, propia de las llanuras de Sudamérica.'
        },
        {
          matchType: 'starts',
          answer: 'ñoquis',
          aliases: ['ñoqui'],
          clue: 'Pasta italiana tradicional elaborada principalmente con patata y harina en forma de pequeños bocados ovalados.'
        },
        {
          matchType: 'contains',
          answer: 'albañil',
          aliases: [],
          clue: 'Trabajador de la construcción especializado en levantar paredes de ladrillo, colocar azulejos y aplicar cemento.'
        },
        {
          matchType: 'contains',
          answer: 'baño',
          aliases: [],
          clue: 'Habitación de la vivienda equipada con lavabo, ducha y retrete para el aseo personal.'
        },
        {
          matchType: 'contains',
          answer: 'cabaña',
          aliases: [],
          clue: 'Casa sencilla construida por lo general de madera en el campo, la montaña o el bosque.'
        },
        {
          matchType: 'contains',
          answer: 'caña',
          aliases: [],
          clue: 'Tallo hueco de ciertas plantas, o vaso pequeño de cerveza de barril muy habitual en bares españoles.'
        },
        {
          matchType: 'contains',
          answer: 'cariño',
          aliases: [],
          clue: 'Sentimiento tierno de afecto y cercanía hacia familiares, amigos o pareja.'
        },
        {
          matchType: 'contains',
          answer: 'castaña',
          aliases: [],
          clue: 'Fruto otoñal de cáscara marrón brillante que suele comerse asado en puestos callejeros cuando llega el frío.'
        },
        {
          matchType: 'contains',
          answer: 'cigüeña',
          aliases: [],
          clue: 'Ave zancuda migratoria de gran tamaño famosa por construir enormes nidos en campanarios y torres.'
        },
        {
          matchType: 'contains',
          answer: 'cumpleaños',
          aliases: [],
          clue: 'Celebración anual que conmemora el día en que nació una persona, habitualmente con tarta y velas.'
        },
        {
          matchType: 'contains',
          answer: 'dueño',
          aliases: ['dueña'],
          clue: 'Persona que tiene la propiedad legal de una casa, un local comercial o una mascota.'
        },
        {
          matchType: 'contains',
          answer: 'engaño',
          aliases: [],
          clue: 'Mentira o ardid utilizado para hacer creer a alguien algo falso y sacar provecho.'
        },
        {
          matchType: 'contains',
          answer: 'enseñanza',
          aliases: [],
          clue: 'Actividad profesional dedicada a transmitir conocimientos y educar en escuelas, institutos o universidades.'
        },
        {
          matchType: 'contains',
          answer: 'español',
          aliases: ['española'],
          clue: 'Lengua romance originaria de Castilla que hoy hablan cientos de millones de personas en Europa y América.'
        },
        {
          matchType: 'contains',
          answer: 'montaña',
          aliases: [],
          clue: 'Elevación natural de terreno de gran altura y pendiente que forma sierras y cordilleras.'
        },
        {
          matchType: 'contains',
          answer: 'otoño',
          aliases: [],
          clue: 'Estación del año situada entre el verano y el invierno en la que caen las hojas de muchos árboles.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'objetivo',
          aliases: [],
          clue: 'Meta concreta que se propone alcanzar una persona o una empresa, o lente principal de una cámara.'
        },
        {
          matchType: 'starts',
          answer: 'obra',
          aliases: [],
          clue: 'Creación artística o literaria, o trabajo de construcción y reforma en un edificio o calle.'
        },
        {
          matchType: 'starts',
          answer: 'observatorio',
          aliases: [],
          clue: 'Edificio provisto de telescopios u otros instrumentos para estudiar los astros o el tiempo atmosférico.'
        },
        {
          matchType: 'starts',
          answer: 'ocio',
          aliases: [],
          clue: 'Tiempo libre dedicado al descanso, las aficiones y el entretenimiento fuera del trabajo.'
        },
        {
          matchType: 'starts',
          answer: 'oculista',
          aliases: [],
          clue: 'Médico especialista en revisar la vista y tratar enfermedades de los ojos.'
        },
        {
          matchType: 'starts',
          answer: 'oficio',
          aliases: [],
          clue: 'Profesión práctica y habitual que requiere destreza técnica, como la carpintería o la fontanería.'
        },
        {
          matchType: 'starts',
          answer: 'olimpiada',
          aliases: [],
          clue: 'Gran competición deportiva internacional que reúne cada cuatro años a atletas de todo el mundo en decenas de disciplinas.'
        },
        {
          matchType: 'starts',
          answer: 'olla',
          aliases: [],
          clue: 'Recipiente hondo de cocina con asas y tapa usado para hervir guisos, caldos y legumbres.'
        },
        {
          matchType: 'starts',
          answer: 'olvido',
          aliases: [],
          clue: 'Pérdida momentánea o definitiva de un recuerdo o de un objeto que se deja atrás por descuido.'
        },
        {
          matchType: 'starts',
          answer: 'ordenador',
          aliases: [],
          clue: 'Máquina electrónica programable usada para trabajar, navegar por internet y procesar datos.'
        },
        {
          matchType: 'starts',
          answer: 'orégano',
          aliases: [],
          clue: 'Hierba aromática mediterránea de hojas secas imprescindible en pizzas, salsas de tomate y ensaladas.'
        },
        {
          matchType: 'starts',
          answer: 'organización',
          aliases: [],
          clue: 'Estructura coordinada de personas y recursos para gestionar un evento, una asociación o una empresa.'
        },
        {
          matchType: 'starts',
          answer: 'origen',
          aliases: [],
          clue: 'Punto de partida de un viaje, o procedencia geográfica e histórica de un producto o costumbre.'
        },
        {
          matchType: 'starts',
          answer: 'orilla',
          aliases: [],
          clue: 'Borde de tierra que linda directamente con el agua del mar, de un río o de un lago.'
        },
        {
          matchType: 'starts',
          answer: 'ortografía',
          aliases: [],
          clue: 'Conjunto de normas que regulan el uso correcto de letras, tildes y signos de puntuación al escribir.'
        },
        {
          matchType: 'starts',
          answer: 'oxígeno',
          aliases: [],
          clue: 'Gas presente en el aire indispensable para la respiración de los seres vivos.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'paella',
          aliases: [],
          clue: 'Plato tradicional valenciano cocinado en sartén ancha con arroz, azafrán, verduras, carne o marisco.'
        },
        {
          matchType: 'starts',
          answer: 'pagoda',
          aliases: [],
          clue: 'Templo o torre religiosa tradicional de varios pisos con tejados curvos típica de Asia oriental.'
        },
        {
          matchType: 'starts',
          answer: 'paisaje',
          aliases: [],
          clue: 'Extensión de terreno natural o urbano que se contempla desde un punto y suele inspirar a pintores y fotógrafos.'
        },
        {
          matchType: 'starts',
          answer: 'panadería',
          aliases: [],
          clue: 'Establecimiento donde se hornean y venden barras, hogazas, bollos y productos de masa.'
        },
        {
          matchType: 'starts',
          answer: 'pantalla',
          aliases: [],
          clue: 'Superficie luminosa de un televisor, cine, móvil u ordenador donde se muestran imágenes y texto.'
        },
        {
          matchType: 'starts',
          answer: 'paquete',
          aliases: [],
          clue: 'Bulto cerrado y embalado que se envía por mensajería o correo a un destinatario.'
        },
        {
          matchType: 'starts',
          answer: 'paraguas',
          aliases: [],
          clue: 'Utensilio portátil con varillas y tela impermeable que se abre para protegerse de la lluvia.'
        },
        {
          matchType: 'starts',
          answer: 'parcela',
          aliases: [],
          clue: 'Porción delimitada de terreno destinada a construir una vivienda, cultivar o acampar.'
        },
        {
          matchType: 'starts',
          answer: 'parlamento',
          aliases: [],
          clue: 'Asamblea legislativa formada por representantes electos donde se debaten y aprueban las leyes de un país.'
        },
        {
          matchType: 'starts',
          answer: 'patrimonio',
          aliases: [],
          clue: 'Conjunto de bienes económicos de una persona, o herencia histórica y cultural protegida de una ciudad.'
        },
        {
          matchType: 'starts',
          answer: 'peatón',
          aliases: ['peatona'],
          clue: 'Persona que se desplaza a pie por aceras, plazas y pasos señalizados de la vía pública.'
        },
        {
          matchType: 'starts',
          answer: 'peluquería',
          aliases: [],
          clue: 'Local comercial donde profesionales cortan, peinan y tiñen el cabello a sus clientes.'
        },
        {
          matchType: 'starts',
          answer: 'península',
          aliases: [],
          clue: 'Extensión de tierra rodeada de mar por todas partes menos por una franja que la une al continente.'
        },
        {
          matchType: 'starts',
          answer: 'pensión',
          aliases: [],
          clue: 'Prestación económica periódica que se cobra tras retirarse del trabajo, o alojamiento modesto para viajeros.'
        },
        {
          matchType: 'starts',
          answer: 'periódico',
          aliases: [],
          clue: 'Publicación diaria en papel o formato digital que informa sobre actualidad política, económica y deportiva.'
        },
        {
          matchType: 'starts',
          answer: 'pirámide',
          aliases: [],
          clue: 'Monumento funerario de base cuadrada y caras triangulares emblemático del antiguo Egipto.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'queja',
          aliases: [],
          clue: 'Reclamación formal o expresión de descontento ante un mal servicio en una tienda, hotel o institución.'
        },
        {
          matchType: 'starts',
          answer: 'quemadura',
          aliases: [],
          clue: 'Lesión en la piel causada por exposición prolongada al sol, al fuego o a líquidos muy calientes.'
        },
        {
          matchType: 'starts',
          answer: 'queso',
          aliases: [],
          clue: 'Alimento lácteo elaborado mediante la fermentación y curación de leche de vaca, oveja o cabra.'
        },
        {
          matchType: 'starts',
          answer: 'quiebra',
          aliases: [],
          clue: 'Situación legal en la que una empresa no puede pagar sus deudas y cesa su actividad comercial.'
        },
        {
          matchType: 'starts',
          answer: 'química',
          aliases: [],
          clue: 'Ciencia que estudia la composición de la materia y las reacciones que transforman unas sustancias en otras.'
        },
        {
          matchType: 'starts',
          answer: 'quirófano',
          aliases: [],
          clue: 'Sala hospitalaria estéril equipada con instrumental y luz especial donde los cirujanos operan a los pacientes.'
        },
        {
          matchType: 'starts',
          answer: 'quitanieves',
          aliases: [],
          clue: 'Vehículo pesado con pala frontal encargado de despejar carreteras y puertos de montaña tras un fuerte temporal invernal.'
        },
        {
          matchType: 'contains',
          answer: 'boquerón',
          aliases: [],
          clue: 'Pez azul pequeño muy común en el Mediterráneo que suele servirse frito o marinado en vinagre.'
        },
        {
          matchType: 'contains',
          answer: 'chaqueta',
          aliases: [],
          clue: 'Prenda de vestir exterior con mangas que se abrocha por delante y cubre el tronco.'
        },
        {
          matchType: 'contains',
          answer: 'croqueta',
          aliases: [],
          clue: 'Bocado frito y crujiente típico de las tapas españolas, relleno de bechamel con jamón, pollo o bacalao.'
        },
        {
          matchType: 'contains',
          answer: 'equipo',
          aliases: [],
          clue: 'Grupo organizado de personas que colaboran en una empresa o compiten juntas en un deporte.'
        },
        {
          matchType: 'contains',
          answer: 'esquina',
          aliases: [],
          clue: 'Ángulo exterior donde se cruzan dos calles o se juntan dos paredes de un edificio.'
        },
        {
          matchType: 'contains',
          answer: 'maqueta',
          aliases: [],
          clue: 'Reproducción a escala reducida de un edificio, un tren o un proyecto arquitectónico.'
        },
        {
          matchType: 'contains',
          answer: 'orquídea',
          aliases: [],
          clue: 'Flor ornamental exótica muy apreciada en jardinería por la elegancia y variedad de sus pétalos.'
        },
        {
          matchType: 'contains',
          answer: 'taquilla',
          aliases: [],
          clue: 'Ventanilla de un cine, teatro o estación donde se venden entradas, o armario personal con llave en un gimnasio.'
        },
        {
          matchType: 'contains',
          answer: 'tequila',
          aliases: [],
          clue: 'Bebida destilada tradicional de México obtenida a partir de la planta del agave azul.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'radiografía',
          aliases: [],
          clue: 'Imagen médica del interior del cuerpo obtenida mediante rayos equis para detectar fracturas o dolencias.'
        },
        {
          matchType: 'starts',
          answer: 'rebajas',
          aliases: ['rebaja'],
          clue: 'Periodo comercial de invierno o verano en que las tiendas reducen notablemente el precio de sus artículos.'
        },
        {
          matchType: 'starts',
          answer: 'recepción',
          aliases: [],
          clue: 'Mostrador de entrada de un hotel u oficina donde se atiende y registra a visitantes y clientes.'
        },
        {
          matchType: 'starts',
          answer: 'recibo',
          aliases: [],
          clue: 'Comprobante escrito o bancario que acredita el pago de un servicio como la luz, el agua o un seguro.'
        },
        {
          matchType: 'starts',
          answer: 'reciclaje',
          aliases: [],
          clue: 'Proceso de recoger y transformar residuos de papel, vidrio o plástico para fabricar nuevos productos.'
        },
        {
          matchType: 'starts',
          answer: 'reclamación',
          aliases: [],
          clue: 'Queja formal por escrito que presenta un consumidor ante una empresa u organismo oficial.'
        },
        {
          matchType: 'starts',
          answer: 'recuerdo',
          aliases: [],
          clue: 'Imagen que la mente guarda de un momento vivido, o pequeño objeto comprado durante un viaje para evocar un lugar.'
        },
        {
          matchType: 'starts',
          answer: 'reglamento',
          aliases: [],
          clue: 'Conjunto ordenado de normas que rigen un deporte, una comunidad de vecinos o una actividad oficial.'
        },
        {
          matchType: 'starts',
          answer: 'reloj',
          aliases: [],
          clue: 'Instrumento de pulsera, pared o mesa que mide el paso del tiempo e indica la hora.'
        },
        {
          matchType: 'starts',
          answer: 'remitente',
          aliases: [],
          clue: 'Persona o empresa que figura como quien envía una carta, un correo electrónico o un paquete.'
        },
        {
          matchType: 'starts',
          answer: 'renta',
          aliases: [],
          clue: 'Ingreso periódico obtenido por trabajo, alquileres o inversiones sobre el que se realiza la declaración fiscal anual.'
        },
        {
          matchType: 'starts',
          answer: 'reportaje',
          aliases: [],
          clue: 'Trabajo periodístico amplio en prensa, radio o televisión que investiga y relata un tema de interés.'
        },
        {
          matchType: 'starts',
          answer: 'repostería',
          aliases: [],
          clue: 'Arte culinario dedicado a elaborar tartas, pasteles, galletas y dulces artesanales.'
        },
        {
          matchType: 'starts',
          answer: 'restaurante',
          aliases: [],
          clue: 'Establecimiento público con cocina y comedor donde se sirven comidas y cenas a los clientes.'
        },
        {
          matchType: 'starts',
          answer: 'reunión',
          aliases: [],
          clue: 'Encuentro presencial o por videollamada entre varias personas para tratar asuntos laborales o vecinales.'
        },
        {
          matchType: 'starts',
          answer: 'revista',
          aliases: [],
          clue: 'Publicación periódica ilustrada semanal o mensual dedicada a actualidad, viajes, moda o divulgación.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'safari',
          aliases: [],
          clue: 'Expedición turística para observar y fotografiar animales salvajes en reservas naturales de África.'
        },
        {
          matchType: 'starts',
          answer: 'saldo',
          aliases: [],
          clue: 'Cantidad de dinero disponible en una cuenta bancaria o tarjeta tras sumar ingresos y restar gastos.'
        },
        {
          matchType: 'starts',
          answer: 'salsa',
          aliases: [],
          clue: 'Preparación culinaria líquida o cremosa que acompaña carnes, pescados o pastas para potenciar su sabor.'
        },
        {
          matchType: 'starts',
          answer: 'sanidad',
          aliases: [],
          clue: 'Conjunto de servicios médicos, hospitales y centros públicos destinados a proteger la salud de la población.'
        },
        {
          matchType: 'starts',
          answer: 'satélite',
          aliases: [],
          clue: 'Cuerpo que gira alrededor de un planeta, o aparato enviado al espacio para telecomunicaciones y meteorología.'
        },
        {
          matchType: 'starts',
          answer: 'sauna',
          aliases: [],
          clue: 'Sala cerrada revestida de madera con calor seco muy elevado utilizada para relajarse y sudar.'
        },
        {
          matchType: 'starts',
          answer: 'semáforo',
          aliases: [],
          clue: 'Dispositivo luminoso con luces verde, ámbar y roja que regula el tráfico de vehículos y peatones en las calles.'
        },
        {
          matchType: 'starts',
          answer: 'sindicato',
          aliases: [],
          clue: 'Organización de trabajadores fundada para defender derechos laborales y negociar mejoras con las empresas.'
        },
        {
          matchType: 'starts',
          answer: 'síntoma',
          aliases: [],
          clue: 'Señal física como la fiebre o el mareo que indica al médico la presencia de una alteración de salud.'
        },
        {
          matchType: 'starts',
          answer: 'sobremesa',
          aliases: [],
          clue: 'Rato tranquilo de conversación y café que se prolonga alrededor de la mesa después de comer.'
        },
        {
          matchType: 'starts',
          answer: 'sociedad',
          aliases: [],
          clue: 'Conjunto de personas que conviven bajo normas comunes, o empresa mercantil constituida por varios propietarios.'
        },
        {
          matchType: 'starts',
          answer: 'solicitud',
          aliases: [],
          clue: 'Petición formal por escrito para optar a una ayuda, un puesto de trabajo o una plaza oficial.'
        },
        {
          matchType: 'starts',
          answer: 'subtítulo',
          aliases: [],
          clue: 'Texto traducido o transcrito que aparece en la parte inferior de la pantalla durante una película.'
        },
        {
          matchType: 'starts',
          answer: 'subvención',
          aliases: [],
          clue: 'Ayuda económica que concede una administración pública a ciudadanos, asociaciones o empresas para un fin concreto.'
        },
        {
          matchType: 'starts',
          answer: 'sucursal',
          aliases: [],
          clue: 'Oficina secundaria de un banco o comercio abierta en otro barrio o ciudad distinta de la sede central.'
        },
        {
          matchType: 'starts',
          answer: 'supermercado',
          aliases: [],
          clue: 'Establecimiento amplio de autoservicio donde se compran alimentos, bebidas y productos básicos del hogar.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'taberna',
          aliases: [],
          clue: 'Local tradicional de ambiente cercano donde se sirven vinos, cañas y tapas caseras.'
        },
        {
          matchType: 'starts',
          answer: 'taller',
          aliases: [],
          clue: 'Local donde se reparan automóviles o aparatos, o curso práctico breve sobre una actividad manual o creativa.'
        },
        {
          matchType: 'starts',
          answer: 'tapa',
          aliases: [],
          clue: 'Pequeña porción de comida que se sirve en los bares españoles como acompañamiento de la bebida.'
        },
        {
          matchType: 'starts',
          answer: 'tarjeta',
          aliases: [],
          clue: 'Pieza rectangular de plástico o formato digital usada para pagar compras, identificarse o viajar en transporte público.'
        },
        {
          matchType: 'starts',
          answer: 'teatro',
          aliases: [],
          clue: 'Edificio con escenario y patio de butacas donde se representan obras dramáticas en directo ante el público.'
        },
        {
          matchType: 'starts',
          answer: 'teletrabajo',
          aliases: [],
          clue: 'Modalidad laboral que permite desempeñar las funciones profesionales desde casa mediante ordenador e internet.'
        },
        {
          matchType: 'starts',
          answer: 'termómetro',
          aliases: [],
          clue: 'Instrumento clínico o ambiental que sirve para medir la temperatura corporal o del aire.'
        },
        {
          matchType: 'starts',
          answer: 'terraza',
          aliases: [],
          clue: 'Espacio al aire libre con mesas junto a un bar, o balcón amplio y descubierto de una vivienda.'
        },
        {
          matchType: 'starts',
          answer: 'testamento',
          aliases: [],
          clue: 'Documento legal en el que una persona dispone cómo desea repartir sus bienes tras su fallecimiento.'
        },
        {
          matchType: 'starts',
          answer: 'tienda',
          aliases: [],
          clue: 'Comercio abierto al público donde se venden prendas, alimentos u otros artículos al por menor.'
        },
        {
          matchType: 'starts',
          answer: 'titular',
          aliases: [],
          clue: 'Frase destacada en letras grandes que encabeza una noticia, o persona a cuyo nombre figura una cuenta.'
        },
        {
          matchType: 'starts',
          answer: 'tortilla',
          aliases: [],
          clue: 'Plato básico de la cocina española elaborado con huevo batido cuajado en sartén, con o sin patata.'
        },
        {
          matchType: 'starts',
          answer: 'traducción',
          aliases: [],
          clue: 'Acción de trasladar un texto, libro o conversación de un idioma a otro conservando su sentido.'
        },
        {
          matchType: 'starts',
          answer: 'tráfico',
          aliases: [],
          clue: 'Circulación de automóviles y transportes por las calles y carreteras de una ciudad o país.'
        },
        {
          matchType: 'starts',
          answer: 'transferencia',
          aliases: [],
          clue: 'Operación bancaria que envía dinero directamente desde una cuenta a otra sin usar efectivo.'
        },
        {
          matchType: 'starts',
          answer: 'trayecto',
          aliases: [],
          clue: 'Recorrido y distancia que realiza un viajero o vehículo desde el punto de salida hasta la llegada.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'ubicación',
          aliases: [],
          clue: 'Lugar exacto en un mapa o ciudad donde se encuentra un edificio, un comercio o una persona.'
        },
        {
          matchType: 'starts',
          answer: 'úlcera',
          aliases: [],
          clue: 'Lesión abierta en la mucosa del estómago o en la piel que requiere seguimiento médico.'
        },
        {
          matchType: 'starts',
          answer: 'umbral',
          aliases: [],
          clue: 'Parte inferior de la entrada de una puerta, o nivel mínimo a partir del cual se produce un efecto.'
        },
        {
          matchType: 'starts',
          answer: 'unánime',
          aliases: [],
          clue: 'Adjetivo que describe una decisión o votación en la que todos los participantes coinciden por completo.'
        },
        {
          matchType: 'starts',
          answer: 'unidad',
          aliases: [],
          clue: 'Cantidad tomada como medida de referencia, o departamento especializado dentro de un hospital o empresa.'
        },
        {
          matchType: 'starts',
          answer: 'uniforme',
          aliases: [],
          clue: 'Vestimenta reglamentaria idéntica que llevan profesionales como policías, pilotos, médicos o escolares.'
        },
        {
          matchType: 'starts',
          answer: 'unión',
          aliases: [],
          clue: 'Alianza o enlace entre personas, asociaciones o países, como la europea.'
        },
        {
          matchType: 'starts',
          answer: 'universidad',
          aliases: [],
          clue: 'Institución de enseñanza superior donde se cursan grados, másteres e investigación científica.'
        },
        {
          matchType: 'starts',
          answer: 'universo',
          aliases: [],
          clue: 'Conjunto total del espacio, las galaxias, las estrellas y toda la materia existente.'
        },
        {
          matchType: 'starts',
          answer: 'urbano',
          aliases: ['urbana'],
          clue: 'Adjetivo relativo a la ciudad y a su estilo de vida, arquitectura o transporte público.'
        },
        {
          matchType: 'starts',
          answer: 'urna',
          aliases: [],
          clue: 'Caja cerrada con una ranura superior donde los ciudadanos depositan su papeleta el día de las elecciones.'
        },
        {
          matchType: 'starts',
          answer: 'utilidad',
          aliases: [],
          clue: 'Provecho o servicio práctico que aporta un objeto, o ganancia que obtiene un negocio.'
        },
        {
          matchType: 'contains',
          answer: 'acústica',
          aliases: [],
          clue: 'Rama de la física y cualidad de un teatro o sala relacionada con cómo se propaga y escucha el sonido.'
        },
        {
          matchType: 'contains',
          answer: 'autobús',
          aliases: [],
          clue: 'Vehículo grande de transporte colectivo que circula por carreteras y líneas urbanas con paradas fijas.'
        },
        {
          matchType: 'contains',
          answer: 'cultura',
          aliases: [],
          clue: 'Conjunto de conocimientos, artes, tradiciones y modos de vida que caracterizan a una sociedad.'
        },
        {
          matchType: 'contains',
          answer: 'película',
          aliases: [],
          clue: 'Obra cinematográfica de ficción o no ficción proyectada en salas de cine o plataformas audiovisuales.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vacuna',
          aliases: [],
          clue: 'Preparado médico que estimula las defensas del organismo para prevenir enfermedades infecciosas.'
        },
        {
          matchType: 'starts',
          answer: 'vajilla',
          aliases: [],
          clue: 'Conjunto coordinado de platos, fuentes, cuencos y tazas utilizados para servir la mesa.'
        },
        {
          matchType: 'starts',
          answer: 'valle',
          aliases: [],
          clue: 'Terreno llano y alargado situado entre montañas por cuyo fondo suele correr un río.'
        },
        {
          matchType: 'starts',
          answer: 'valoración',
          aliases: [],
          clue: 'Estimación del precio de un inmueble o puntuación que los clientes dan a un servicio o restaurante.'
        },
        {
          matchType: 'starts',
          answer: 'vapor',
          aliases: [],
          clue: 'Agua en estado gaseoso producida al hervir, usada también como método saludable de cocción.'
        },
        {
          matchType: 'starts',
          answer: 'vecindario',
          aliases: [],
          clue: 'Conjunto de personas que habitan en las viviendas y edificios de una misma calle o zona.'
        },
        {
          matchType: 'starts',
          answer: 'vehículo',
          aliases: [],
          clue: 'Medio de transporte con ruedas o motor como un coche, una moto o una furgoneta.'
        },
        {
          matchType: 'starts',
          answer: 'velero',
          aliases: [],
          clue: 'Embarcación deportiva o de recreo que navega impulsada principalmente por la fuerza del viento.'
        },
        {
          matchType: 'starts',
          answer: 'ventana',
          aliases: [],
          clue: 'Abertura con cristal practicada en la pared de una casa o tren para dejar pasar luz y aire.'
        },
        {
          matchType: 'starts',
          answer: 'verbena',
          aliases: [],
          clue: 'Fiesta popular nocturna al aire libre con música, baile y puestos, muy tradicional en verano.'
        },
        {
          matchType: 'starts',
          answer: 'vestíbulo',
          aliases: [],
          clue: 'Sala amplia situada junto a la entrada principal de un hotel, teatro o estación.'
        },
        {
          matchType: 'starts',
          answer: 'veterinario',
          aliases: ['veterinaria'],
          clue: 'Médico especializado en cuidar la salud y tratar las enfermedades de los animales.'
        },
        {
          matchType: 'starts',
          answer: 'viajero',
          aliases: ['viajera'],
          clue: 'Persona que se desplaza de una ciudad o país a otro por turismo, trabajo o aventura.'
        },
        {
          matchType: 'starts',
          answer: 'vinagre',
          aliases: [],
          clue: 'Líquido agrio obtenido de la fermentación del vino o la manzana, imprescindible para aliñar ensaladas.'
        },
        {
          matchType: 'starts',
          answer: 'vivienda',
          aliases: [],
          clue: 'Inmueble como un piso o un chalé destinado a ser habitado por una persona o una familia.'
        },
        {
          matchType: 'starts',
          answer: 'volcán',
          aliases: [],
          clue: 'Abertura de la corteza terrestre, generalmente en una montaña, por donde salen lava, cenizas y gases.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'waterpolo',
          aliases: [],
          clue: 'Deporte de equipo que se juega en una piscina y consiste en marcar goles con un balón en la portería rival.'
        },
        {
          matchType: 'starts',
          answer: 'web',
          aliases: [],
          clue: 'Red mundial de páginas y servicios digitales accesibles a través de internet desde un navegador.'
        },
        {
          matchType: 'starts',
          answer: 'webcam',
          aliases: [],
          clue: 'Pequeña cámara conectada o integrada en un ordenador que permite hacer videollamadas y retransmisiones en directo.'
        },
        {
          matchType: 'starts',
          answer: 'wifi',
          aliases: ['wi fi'],
          clue: 'Tecnología inalámbrica que permite conectar teléfonos, portátiles y televisores a internet sin cables.'
        },
        {
          matchType: 'starts',
          answer: 'windsurf',
          aliases: [],
          clue: 'Deporte náutico en el que el deportista navega sobre una tabla equipada con una vela manejada con las manos.'
        },
        {
          matchType: 'starts',
          answer: 'wok',
          aliases: [],
          clue: 'Sartén honda y redonda de origen chino muy usada para saltear verduras, arroz y fideos a fuego vivo.'
        },
        {
          matchType: 'contains',
          answer: 'bowling',
          aliases: [],
          clue: 'Nombre internacional del deporte y pasatiempo de sala consistente en derribar diez bolos lanzando una bola pesada.'
        },
        {
          matchType: 'contains',
          answer: 'brownie',
          aliases: [],
          clue: 'Bizcocho denso y tierno de chocolate con nueces originario de la repostería estadounidense.'
        },
        {
          matchType: 'contains',
          answer: 'cowboy',
          aliases: [],
          clue: 'Término inglés internacional usado para designar al vaquero ganadero del oeste norteamericano.'
        },
        {
          matchType: 'contains',
          answer: 'coworking',
          aliases: [],
          clue: 'Espacio compartido de oficinas donde profesionales independientes y pequeñas empresas alquilan puestos de trabajo.'
        },
        {
          matchType: 'contains',
          answer: 'hawaiano',
          aliases: ['hawaiana'],
          clue: 'Gentilicio relativo al famoso archipiélago estadounidense del Pacífico conocido por sus volcanes, playas y camisas florales.'
        },
        {
          matchType: 'contains',
          answer: 'newton',
          aliases: [],
          clue: 'Unidad internacional de fuerza bautizada en honor al célebre físico inglés que formuló la ley de la gravedad.'
        },
        {
          matchType: 'contains',
          answer: 'sándwich',
          aliases: [],
          clue: 'Emparedado elaborado con dos rebanadas de pan de molde rellenas de jamón, queso, atún o vegetales.'
        },
        {
          matchType: 'contains',
          answer: 'show',
          aliases: [],
          clue: 'Espectáculo de entretenimiento con música, humor o variedades presentado en un escenario o en televisión.'
        },
        {
          matchType: 'contains',
          answer: 'snowboard',
          aliases: [],
          clue: 'Deporte invernal que consiste en deslizarse por pistas nevadas de pie sobre una única tabla sujeta a las botas.'
        },
        {
          matchType: 'contains',
          answer: 'taekwondo',
          aliases: [],
          clue: 'Arte marcial olímpico de origen coreano célebre por la potencia y agilidad de sus patadas.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xilófono',
          aliases: [],
          clue: 'Instrumento musical de percusión formado por láminas de madera afinadas que se golpean con baquetas.'
        },
        {
          matchType: 'contains',
          answer: 'anexo',
          aliases: [],
          clue: 'Documento o apartado complementario que se añade al final de un contrato, libro o informe.'
        },
        {
          matchType: 'contains',
          answer: 'auxilio',
          aliases: [],
          clue: 'Ayuda rápida y socorro que se presta a una persona en peligro o en una urgencia médica.'
        },
        {
          matchType: 'contains',
          answer: 'boxeo',
          aliases: [],
          clue: 'Deporte de combate en el que dos púgiles luchan sobre un cuadrilátero usando guantes acolchados.'
        },
        {
          matchType: 'contains',
          answer: 'conexión',
          aliases: [],
          clue: 'Enlace técnico a internet o al teléfono, o escala que enlaza dos vuelos en un aeropuerto.'
        },
        {
          matchType: 'contains',
          answer: 'examen',
          aliases: [],
          clue: 'Prueba escrita, oral o médica con la que se evalúan conocimientos o el estado de salud.'
        },
        {
          matchType: 'contains',
          answer: 'excelente',
          aliases: [],
          clue: 'Calificación sobresaliente que describe un servicio, un vino o una obra de altísima calidad.'
        },
        {
          matchType: 'contains',
          answer: 'excursión',
          aliases: [],
          clue: 'Salida organizada de un día al campo, a la montaña o a una ciudad cercana por ocio o estudio.'
        },
        {
          matchType: 'contains',
          answer: 'exótico',
          aliases: ['exótica'],
          clue: 'Adjetivo referido a una fruta, un paisaje o una cocina procedente de un país lejano y poco habitual.'
        },
        {
          matchType: 'contains',
          answer: 'experiencia',
          aliases: [],
          clue: 'Conocimiento práctico acumulado a lo largo de los años de trabajo o de los viajes vividos.'
        },
        {
          matchType: 'contains',
          answer: 'experto',
          aliases: ['experta'],
          clue: 'Persona con amplios conocimientos y práctica contrastada en una materia profesional o artística.'
        },
        {
          matchType: 'contains',
          answer: 'explicación',
          aliases: [],
          clue: 'Exposición clara de motivos o pasos que sirve para hacer comprensible un tema o un funcionamiento.'
        },
        {
          matchType: 'contains',
          answer: 'exportación',
          aliases: [],
          clue: 'Venta y envío de productos fabricados o cultivados en un país hacia mercados extranjeros.'
        },
        {
          matchType: 'contains',
          answer: 'extranjero',
          aliases: ['extranjera'],
          clue: 'Persona natural de otro país, o conjunto de territorios situados fuera de las fronteras nacionales.'
        },
        {
          matchType: 'contains',
          answer: 'máximo',
          aliases: ['máxima'],
          clue: 'Límite superior permitido en velocidad, aforo o presupuesto, o el grado más alto de una cualidad.'
        },
        {
          matchType: 'contains',
          answer: 'taxi',
          aliases: [],
          clue: 'Automóvil de servicio público con conductor y contador que traslada pasajeros puerta a puerta previo pago.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yate',
          aliases: [],
          clue: 'Embarcación de recreo de gran tamaño y comodidades utilizada para navegar por placer.'
        },
        {
          matchType: 'starts',
          answer: 'yegua',
          aliases: [],
          clue: 'Hembra adulta del caballo criada para la monta, la cría o las carreras.'
        },
        {
          matchType: 'starts',
          answer: 'yema',
          aliases: [],
          clue: 'Parte amarilla y nutritiva del interior de un huevo, o extremo sensible de los dedos de la mano.'
        },
        {
          matchType: 'starts',
          answer: 'yen',
          aliases: [],
          clue: 'Moneda oficial de Japón utilizada en las finanzas internacionales y el comercio asiático.'
        },
        {
          matchType: 'starts',
          answer: 'yeso',
          aliases: [],
          clue: 'Polvo mineral blanco que al mezclarse con agua se endurece para alisar paredes o inmovilizar fracturas.'
        },
        {
          matchType: 'starts',
          answer: 'yogur',
          aliases: [],
          clue: 'Producto lácteo cremoso obtenido por la fermentación de la leche, muy común en postres y meriendas.'
        },
        {
          matchType: 'contains',
          answer: 'arroyo',
          aliases: [],
          clue: 'Corriente natural de agua de escaso caudal que corre por el campo y puede secarse en verano.'
        },
        {
          matchType: 'contains',
          answer: 'ayuntamiento',
          aliases: [],
          clue: 'Institución municipal encargada de gobernar una ciudad o pueblo, y edificio donde tiene su sede.'
        },
        {
          matchType: 'contains',
          answer: 'buey',
          aliases: [],
          clue: 'Toro castrado de gran fuerza usado tradicionalmente en labores agrícolas y apreciado en gastronomía.'
        },
        {
          matchType: 'contains',
          answer: 'cónyuge',
          aliases: [],
          clue: 'Cada una de las dos personas unidas legalmente en matrimonio, término habitual en trámites y documentos oficiales.'
        },
        {
          matchType: 'contains',
          answer: 'inyección',
          aliases: [],
          clue: 'Aplicación de un medicamento o vacuna en el cuerpo mediante una aguja y una jeringa.'
        },
        {
          matchType: 'contains',
          answer: 'ley',
          aliases: [],
          clue: 'Norma jurídica obligatoria aprobada por el parlamento que regula la convivencia en un país.'
        },
        {
          matchType: 'contains',
          answer: 'mayoría',
          aliases: [],
          clue: 'Parte superior a la mitad de los votos o miembros necesarios para aprobar una decisión en una votación.'
        },
        {
          matchType: 'contains',
          answer: 'playa',
          aliases: [],
          clue: 'Franja costera de arena o piedras bañada por el mar donde la gente toma el sol y se baña.'
        },
        {
          matchType: 'contains',
          answer: 'rey',
          aliases: [],
          clue: 'Soberano que ocupa la jefatura del Estado en una monarquía, o pieza principal que debe protegerse en el ajedrez.'
        },
        {
          matchType: 'contains',
          answer: 'trayectoria',
          aliases: [],
          clue: 'Recorrido profesional o artístico acumulado por una persona a lo largo de su carrera, o camino que describe un objeto en el aire.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zafiro',
          aliases: [],
          clue: 'Piedra preciosa de color azul intenso muy valorada en alta joyería.'
        },
        {
          matchType: 'starts',
          answer: 'zanahoria',
          aliases: [],
          clue: 'Hortaliza alargada de color naranja rica en betacaroteno que se come cruda en ensaladas o en guisos.'
        },
        {
          matchType: 'starts',
          answer: 'zanja',
          aliases: [],
          clue: 'Excavación larga y estrecha abierta en el suelo para instalar tuberías, cables o cimientos.'
        },
        {
          matchType: 'starts',
          answer: 'zapatería',
          aliases: [],
          clue: 'Tienda comercial dedicada a vender o reparar calzado de todo tipo.'
        },
        {
          matchType: 'starts',
          answer: 'zarzamora',
          aliases: [],
          clue: 'Fruto silvestre pequeño y oscuro formado por granitos jugosos, muy usado en mermeladas y postres.'
        },
        {
          matchType: 'starts',
          answer: 'zoológico',
          aliases: ['zoo'],
          clue: 'Parque acondicionado donde se cuidan y muestran al público animales procedentes de distintos continentes.'
        },
        {
          matchType: 'starts',
          answer: 'zueco',
          aliases: [],
          clue: 'Calzado cómodo con suela gruesa, a menudo de madera o goma, tradicional en Países Bajos y común entre sanitarios.'
        },
        {
          matchType: 'starts',
          answer: 'zumo',
          aliases: [],
          clue: 'Líquido natural que se extrae exprimiendo frutas frescas como naranjas, limones o pomelos.'
        },
        {
          matchType: 'contains',
          answer: 'almuerzo',
          aliases: [],
          clue: 'Comida principal del mediodía, o tentempié de media mañana según la región hispanohablante.'
        },
        {
          matchType: 'contains',
          answer: 'aprendizaje',
          aliases: [],
          clue: 'Proceso de adquirir nuevos conocimientos, habilidades o idiomas mediante el estudio y la práctica.'
        },
        {
          matchType: 'contains',
          answer: 'arroz',
          aliases: [],
          clue: 'Cereal básico de grano blanco o integral imprescindible en la cocina mediterránea y asiática.'
        },
        {
          matchType: 'contains',
          answer: 'azafrán',
          aliases: [],
          clue: 'Especia muy apreciada de hebras rojizas obtenida de una flor que aporta aroma y color dorado a los guisos.'
        },
        {
          matchType: 'contains',
          answer: 'azotea',
          aliases: [],
          clue: 'Terraza plana que corona la parte más alta de un edificio, a menudo con vistas panorámicas de la ciudad.'
        },
        {
          matchType: 'contains',
          answer: 'bautizo',
          aliases: [],
          clue: 'Ceremonia religiosa y celebración familiar en la que un bebé recibe su nombre y el primer sacramento cristiano.'
        },
        {
          matchType: 'contains',
          answer: 'calzado',
          aliases: [],
          clue: 'Conjunto de prendas como zapatos, botas o sandalias que cubren y protegen los pies al caminar.'
        },
        {
          matchType: 'contains',
          answer: 'cerveza',
          aliases: [],
          clue: 'Bebida fermentada y espumosa elaborada con agua, cebada malteada y lúpulo, muy habitual en bares y terrazas.'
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

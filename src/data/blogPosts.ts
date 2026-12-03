import { BlogPost, FieldNote } from '../types/blog';

export const AUTHOR_PROFILE = {
  name: 'Mateo Valdés',
  role: 'Diseñador de producto y escritor independiente',
  city: 'Madrid · Ciudad de México',
  portrait: '/src/assets/images/author_mateo_portrait_1796333622029.jpg',
  bioShort:
    'Escribo sobre software pausado, arquitectura doméstica, fotografía en película y la geografía que se descubre cuando viajamos sin prisa.',
  bioExtended:
    'Durante los últimos diez años he diseñado herramientas digitales para estudios editoriales y museos. Este cuaderno nació en 2021 como un refugio fuera de los algoritmos: un espacio propio donde pensar en voz alta, guardar bocetos y publicar ensayos largos sin fechas de caducidad.',
  currently: [
    { label: 'Leyendo', value: 'El elogio de la sombra — Junichirō Tanizaki' },
    { label: 'En el estudio', value: 'Rediseño tipográfico para archivo arquitectónico' },
    { label: 'Película actual', value: 'Kodak Portra 400 · 35mm' },
    { label: 'Contacto', value: 'hola@mateovaldes.es' },
  ],
};

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: 'post-01',
    slug: 'arquitectura-de-la-atencion',
    indexNumber: '01',
    title: 'La arquitectura de la atención en la era del ruido',
    subtitle:
      'Por qué diseñar software que respeta el silencio se parece más a proyectar una biblioteca que a construir un centro comercial.',
    category: 'Diseño y Tecnología',
    date: '03 dic 2026',
    isoDate: '2026-12-03',
    readTimeMinutes: 7,
    featured: true,
    coverImage: '/src/assets/images/hero_editorial_desk_1796333619879.jpg',
    coverCaption: 'Fig. 01 — Escritorio de estudio y luz de tarde junto a la ventana norte.',
    pullQuote:
      'Una buena interfaz no compite por cada segundo de nuestra mirada; sabe apartarse para dejar espacio al pensamiento.',
    paragraphs: [
      'Cada mañana, antes de abrir el ordenador, paso veinte minutos frente a un cuaderno de papel liso. No hay notificaciones, ni barras laterales con contadores, ni ventanas emergentes recordándome lo que dejé pendiente ayer. Esa fricción amable —el roce del grafito sobre el papel— actúa como una aduana mental que separa lo urgente de lo verdadero.',
      'En el diseño de productos digitales solemos medir el éxito por la permanencia: cuántos minutos logramos retener a una persona frente a la pantalla. Sin embargo, cuando miramos las herramientas físicas que han sobrevivido siglos —una silla bien proporcionada, una lámpara de mesa, una edición cuidada de bolsillo—, su virtud radica exactamente en lo contrario: cumplen su propósito con elegancia y nos devuelven al mundo.',
      'Proyectar software pausado exige renunciar a la ornamentación innecesaria. Significa elegir una tipografía legible por encima de una animación llamativa, estructurar jerarquías claras mediante aire y proporciones, y recordar que el espacio en blanco no es terreno vacío que debamos llenar, sino la respiración que hace posible la lectura.',
      'Quizá el mayor lujo contemporáneo no sea la velocidad instantánea, sino la continuidad: poder empezar una idea por la mañana, dejarla reposar bajo la luz de la tarde y retomarla sin que el entorno nos haya distraído diez veces en el trayecto.',
    ],
    footnote:
      'Nota 1: Algunas ideas de este ensayo surgieron tras releer las conferencias de Dieter Rams sobre diseño silencioso y honestidad material.',
    likes: 34,
  },
  {
    id: 'post-02',
    slug: 'luz-diagonal-en-hormigon',
    indexNumber: '02',
    title: 'Luz diagonal sobre hormigón desnudo',
    subtitle:
      'Apuntes de campo sobre patios silenciosos, geometría elemental y cómo la sombra mide el paso de las horas mejor que cualquier reloj.',
    category: 'Arquitectura',
    date: '24 nov 2026',
    isoDate: '2026-11-24',
    readTimeMinutes: 6,
    coverImage: '/src/assets/images/essay_concrete_light_1796333620095.jpg',
    coverCaption: 'Fig. 02 — Pabellón de hormigón visto y piedra travertino a las cuatro de la tarde.',
    pullQuote:
      'La materia pesada solo cobra ligereza cuando la luz del sol recorre su superficie y revela cada imperfección del encofrado.',
    paragraphs: [
      'Entrar en un patio cerrado en pleno mediodía tiene algo de ritual acústico. Antes incluso de notar la temperatura del aire, percibimos cómo cambia la reverberación de nuestros propios pasos sobre la piedra.',
      'En los pabellones que visité este otoño, el hormigón dejaba de ser un material frío para transformarse en un lienzo extremadamente sensible al clima. A las nueve de la mañana, las aristas parecían dibujadas con tiralíneas; hacia las cuatro, la sombra proyectada por un simple muro ciego dividía el suelo en dos territorios distintos.',
      'Aprender a mirar la arquitectura implica detenerse al menos quince minutos en el mismo banco. Solo así comprobamos que un edificio nunca está quieto: respira con el movimiento solar y convierte un plano estático en una coreografía lenta.',
    ],
    footnote:
      'Nota 2: Fotografiado con película de formato medio en una jornada despejada de noviembre.',
    likes: 28,
  },
  {
    id: 'post-03',
    slug: 'elogio-del-carrete-treinta-y-seis',
    indexNumber: '03',
    title: 'Elogio del carrete de treinta y seis exposiciones',
    subtitle:
      'Lo que perdemos cuando fotografiamos sin límite, y por qué volver a un visor óptico manual cambia nuestra forma de recordar.',
    category: 'Fotografía',
    date: '11 nov 2026',
    isoDate: '2026-11-11',
    readTimeMinutes: 5,
    coverImage: '/src/assets/images/essay_analog_craft_1796333621006.jpg',
    coverCaption: 'Fig. 03 — Telemétrica mecánica, cuaderno de notas de exposición y pluma de latón.',
    pullQuote:
      'Cuando cada disparo tiene un peso físico y un coste concreto, la cámara deja de ser un archivo infinito para volverse un diario selectivo.',
    paragraphs: [
      'Durante años cargué con cámaras digitales capaces de disparar veinte fotogramas por segundo. Volvía de un viaje de cuatro días con tres mil archivos que jamás terminaba de ordenar. La abundancia absoluta había vuelto indistinguible lo memorable de lo trivial.',
      'Volver a un carrete de treinta y seis exposiciones devuelve la duda fértil antes de apretar el obturador. Te preguntas si la luz aguantará un minuto más, si vale la pena gastar el penúltimo fotograma en esa esquina o esperar al cruce de la estación.',
      'Además, esperar una semana para revelar la película introduce una distancia saludable. Al ver los negativos secos sobre la mesa de luz, ya no juzgamos la foto según la euforia del momento, sino por lo que realmente quedó impreso en la emulsión.',
    ],
    likes: 41,
  },
  {
    id: 'post-04',
    slug: 'trenes-costeros-entre-niebla',
    indexNumber: '04',
    title: 'Trenes costeros entre la niebla atlántica',
    subtitle:
      'Crónica de seis horas en un vagón regional bordeando acantilados húmedos, leyendo capítulos sueltos y mirando el cambio de marea.',
    category: 'Viajes',
    date: '29 oct 2026',
    isoDate: '2026-10-29',
    readTimeMinutes: 8,
    coverImage: '/src/assets/images/essay_coastal_rail_1796333621417.jpg',
    coverCaption: 'Fig. 04 — Ventanilla de vagón regional al amanecer frente a los acantilados del norte.',
    pullQuote:
      'El ferrocarril regional es la última máquina del tiempo accesible: obliga a aceptar el paisaje completo, incluidos sus tramos grises.',
    paragraphs: [
      'El tren salió puntual a las siete menos cuarto con apenas doce pasajeros repartidos en tres vagones. Afuera, la lluvia fina dibujaba líneas diagonales sobre el cristal empañado y olía a madera húmeda y café recién hecho en el termo.',
      'A diferencia del avión, que borra la geografía intermedia y nos deposita de golpe en otra lengua, el tren regional respeta las transiciones. Primero desaparecen los polígonos industriales, luego surgen huertos mínimos detrás de muros de piedra y, finalmente, el mar aparece sin previo aviso tras un túnel breve.',
      'Llevaba conmigo dos libros finos y un mapa doblado, aunque pasé casi todo el trayecto mirando cómo la niebla subía por las laderas verdes. Pocas experiencias devuelven tanto sosiego como saber que durante las próximas cuatro horas nadie espera una respuesta tuya.',
    ],
    likes: 52,
  },
  {
    id: 'post-05',
    slug: 'tipografia-para-leer-sin-fatiga',
    indexNumber: '05',
    title: 'Notas sobre tipografía para leer sin fatiga',
    subtitle:
      'Ancho de columna, interlineado generoso y por qué la lectura larga en pantalla merece el mismo cuidado que un libro de tapa blanda.',
    category: 'Diseño y Tecnología',
    date: '14 oct 2026',
    isoDate: '2026-10-14',
    readTimeMinutes: 4,
    paragraphs: [
      'Muchos sitios web fracasan antes de la tercera frase no por lo que dicen, sino por el esfuerzo físico que exigen al ojo. Líneas que atraviesan la pantalla de extremo a extremo obligan a perder el renglón al volver la vista hacia la izquierda.',
      'La regla clásica de sesenta y cinco caracteres por línea sigue vigente en cualquier monitor moderno. Combinada con un interlineado cercano a 1.7 y un contraste suave —evitando el blanco puro deslumbrante sobre negro absoluto—, transforma un artículo técnico en un paseo cómodo.',
    ],
    likes: 19,
  },
  {
    id: 'post-06',
    slug: 'patios-interiores-en-otoño',
    indexNumber: '06',
    title: 'Breve inventario de patios interiores en octubre',
    subtitle:
      'Pequeños oasis domésticos donde un solo árbol basta para regular el microclima y organizar toda la vida de la casa.',
    category: 'Arquitectura',
    date: '02 oct 2026',
    isoDate: '2026-10-02',
    readTimeMinutes: 5,
    paragraphs: [
      'Desde la calle apenas se intuyen tras portones de madera oscura, pero al cruzar el zaguán el ruido del tráfico cae diez decibelios de golpe. Un patio bien proporcionado demuestra que la intimidad no requiere metros cuadrados ilimitados, sino orientación precisa.',
      'En casi todos los que visité se repetía una constante: piedra porosa en el suelo, un estanque o fuente discreta y un árbol de hoja caduca que deja pasar el sol invernal cuando más falta hace.',
    ],
    likes: 23,
  },
  {
    id: 'post-07',
    slug: 'cartas-sobre-mesa-de-madera',
    indexNumber: '07',
    title: 'Por qué sigo enviando cartas cada quince días',
    subtitle:
      'El ritmo quincenal frente al flujo continuo de las redes sociales y el valor de escribir para un grupo pequeño de lectores atentos.',
    category: 'Diseño y Tecnología',
    date: '18 sep 2026',
    isoDate: '2026-09-18',
    readTimeMinutes: 4,
    paragraphs: [
      'Publicar todos los días obliga a opinar sobre asuntos que todavía no hemos entendido. Esperar dos semanas permite que las lecturas se sedimenten y que solo llegue al correo aquello que realmente resistió el filtro del tiempo.',
    ],
    likes: 31,
  },
];

export const INITIAL_FIELD_NOTES: FieldNote[] = [
  {
    id: 'note-1',
    date: '01 dic 2026',
    topic: 'Lectura actual',
    text: 'Terminando las memorias de Álvaro Siza sobre el trazado urbano de Oporto. Subrayado casi cada párrafo del capítulo sobre la escala humana.',
  },
  {
    id: 'note-2',
    date: '19 nov 2026',
    topic: 'Laboratorio',
    text: 'Probé revelar Ilford HP5 forzado a 1600 en días nublados; el grano extra le sienta sorprendentemente bien a la arquitectura brutalista.',
  },
  {
    id: 'note-3',
    date: '05 nov 2026',
    topic: 'Herramientas',
    text: 'Configuré mi editor de texto sin barra de estado ni recuento de palabras visible durante el primer borrador. Escribo un treinta por ciento más fluido.',
  },
  {
    id: 'note-4',
    date: '22 oct 2026',
    topic: 'Exposición',
    text: 'Visita de última hora a la retrospectiva de fotografía documental en el pabellón oeste. Imprescindible ver las copias originales en gelatina de plata.',
  },
];

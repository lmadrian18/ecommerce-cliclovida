import { Post } from "@/types";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const posts: Post[] = [
  {
    id: "n1",
    slug: "como-mantener-tu-cadena-en-perfecto-estado",
    title: "Cómo mantener tu cadena en perfecto estado",
    date: "2026-05-22",
    author: "Carlos Mendoza",
    category: "Mantenimiento",
    excerpt:
      "Una cadena bien cuidada alarga la vida de tu transmisión y mejora tu rendimiento. Te enseñamos el paso a paso para limpiarla y lubricarla correctamente.",
    image: img("photo-1559348349-86f1f65817fe"),
    readTime: 5,
    content: [
      "La cadena es uno de los componentes que más sufre en cualquier bicicleta. Está expuesta constantemente al polvo, agua y barro, y de su estado depende gran parte de la eficiencia de tu pedaleo.",
      "El primer paso es la limpieza. Utiliza un desengrasante específico para bicicletas y un cepillo de cerdas firmes. Pasa la cadena por el cepillo mientras haces girar los pedales hacia atrás, asegurándote de remover toda la suciedad acumulada entre los eslabones.",
      "Una vez limpia y seca, aplica lubricante gota a gota en cada eslabón mientras giras los pedales. Existen lubricantes secos para condiciones de polvo y húmedos para lluvia y barro. Elige según tu terreno habitual.",
      "Deja reposar el lubricante unos minutos y retira el exceso con un trapo limpio. El exceso de lubricante atrae más suciedad, así que menos es más.",
      "Como regla general, revisa y lubrica tu cadena cada 200-300 km o después de rodar bajo lluvia. Una cadena bien mantenida puede durar el triple de tiempo.",
    ],
  },
  {
    id: "n2",
    slug: "las-5-mejores-rutas-de-montana-en-mexico",
    title: "Las 5 mejores rutas de montaña en México",
    date: "2026-05-18",
    author: "Ana Torres",
    category: "Rutas",
    excerpt:
      "Desde los bosques del Ajusco hasta las sierras de Oaxaca, descubre los senderos imperdibles para los amantes del mountain bike en nuestro país.",
    image: img("photo-1511994298241-608e28f14fde"),
    readTime: 7,
    content: [
      "México es un paraíso para el ciclismo de montaña, con una diversidad de paisajes que van desde bosques de pino hasta desiertos y selvas. Aquí te compartimos cinco rutas que todo ciclista debería conocer.",
      "1. El Ajusco (CDMX): Senderos técnicos entre bosques a más de 3,000 metros de altura. Ideal para quienes buscan retos de altura y descensos emocionantes a poca distancia de la capital.",
      "2. Sierra de Arteaga (Coahuila): Conocida como la 'Suiza mexicana', ofrece rutas largas entre montañas con vistas espectaculares y un clima fresco todo el año.",
      "3. Valle de Bravo (Estado de México): Combina lago, bosque y senderos flow perfectos para todos los niveles. Un clásico del MTB nacional.",
      "4. Sierra Norte de Oaxaca: Pueblos mancomunados con senderos comunitarios cuidados por las propias comunidades. Naturaleza pura y cultura viva.",
      "5. Mazamitla (Jalisco): Bosques de niebla y caminos rurales que harán de tu rodada una experiencia mágica. Recomendamos llevar capas, el clima cambia rápido.",
      "Recuerda siempre rodar con responsabilidad, respetar los senderos y llevar el equipo de seguridad adecuado. ¡La aventura te espera!",
    ],
  },
  {
    id: "n3",
    slug: "llegaron-las-nuevas-bicicletas-electricas-2026",
    title: "Llegaron las nuevas bicicletas eléctricas 2026",
    date: "2026-05-12",
    author: "Equipo Ciclo Vida",
    category: "Novedades",
    excerpt:
      "Más autonomía, motores más silenciosos y diseños renovados. Conoce la nueva línea de e-bikes que ya está disponible en nuestra tienda.",
    image: img("photo-1571068316344-75bc76f77890"),
    readTime: 4,
    content: [
      "La movilidad eléctrica llegó para quedarse, y la temporada 2026 trae las mejores bicicletas eléctricas que hemos tenido en Ciclo Vida.",
      "Los nuevos modelos incorporan baterías de mayor densidad energética que alcanzan hasta 120 km de autonomía con una sola carga, perfectas tanto para la ciudad como para la montaña.",
      "Los motores de nueva generación son más silenciosos y entregan el doble de par motor, facilitando las subidas más exigentes sin perder la sensación natural del pedaleo.",
      "Además, todos los modelos cuentan con conectividad a través de una app que te permite monitorear tu autonomía, registrar tus rutas y bloquear la bicicleta de forma remota.",
      "Visita nuestra tienda o explora el catálogo en línea para descubrir la e-bike que se adapta a tu estilo de vida. Te esperan pruebas de manejo gratuitas todos los fines de semana.",
    ],
  },
  {
    id: "n4",
    slug: "10-consejos-para-rodar-seguro-en-la-ciudad",
    title: "10 consejos para rodar seguro en la ciudad",
    date: "2026-05-06",
    author: "Luis Ramírez",
    category: "Consejos",
    excerpt:
      "Moverte en bici por la ciudad es saludable y eficiente, pero la seguridad es lo primero. Sigue estos consejos para llegar siempre a tu destino.",
    image: img("photo-1532298229144-0ec0c57515c7"),
    readTime: 6,
    content: [
      "El ciclismo urbano crece cada día más en las ciudades mexicanas. Para disfrutarlo al máximo, la seguridad debe ser tu prioridad. Aquí tienes diez consejos esenciales.",
      "1. Usa siempre casco. Es la medida de protección más importante y puede salvarte la vida.",
      "2. Hazte visible. Utiliza luces delanteras y traseras, además de ropa con elementos reflejantes, especialmente de noche.",
      "3. Respeta las señales de tránsito. Eres un vehículo más en la vía y debes cumplir las mismas reglas.",
      "4. Señaliza tus maniobras con la mano antes de girar o detenerte.",
      "5. Mantén una distancia prudente de los autos estacionados para evitar el riesgo de que se abra una puerta.",
      "6. Evita los puntos ciegos de camiones y autobuses.",
      "7. Revisa tus frenos y llantas antes de cada salida.",
      "8. No uses audífonos: necesitas escuchar tu entorno.",
      "9. Anticípate al tráfico y mantén siempre una actitud defensiva.",
      "10. Conoce y utiliza las ciclovías disponibles en tu ciudad. ¡Rueda seguro y disfruta el camino!",
    ],
  },
  {
    id: "n5",
    slug: "guia-para-elegir-la-talla-correcta-de-bicicleta",
    title: "Guía para elegir la talla correcta de bicicleta",
    date: "2026-04-29",
    author: "Ana Torres",
    category: "Consejos",
    excerpt:
      "Una bici de la talla correcta marca la diferencia entre el placer y el dolor. Aprende a medir tu cuerpo y elegir el cuadro ideal para ti.",
    image: img("photo-1571333250630-f0230c320b6d"),
    readTime: 5,
    content: [
      "Elegir la talla correcta es quizá la decisión más importante al comprar una bicicleta. Una talla equivocada genera molestias, lesiones y resta eficiencia a tu pedaleo.",
      "El primer dato que necesitas es tu altura y la longitud de tu entrepierna. Con estos dos valores y la tabla de tallas del fabricante podrás identificar el rango de cuadro adecuado.",
      "En bicicletas de ruta, las tallas suelen darse en centímetros (48, 52, 56...). En montaña es más común la nomenclatura S, M, L y XL.",
      "Además del cuadro, ajusta la altura del sillín: con el pedal en su punto más bajo, tu rodilla debe quedar ligeramente flexionada, nunca completamente estirada.",
      "Si tienes dudas, lo mejor es acudir a una tienda especializada para realizar un estudio biomecánico. En Ciclo Vida ofrecemos este servicio para que encuentres tu ajuste perfecto.",
    ],
  },
  {
    id: "n6",
    slug: "como-revisar-tus-frenos-antes-de-cada-rodada",
    title: "Cómo revisar tus frenos antes de cada rodada",
    date: "2026-04-21",
    author: "Carlos Mendoza",
    category: "Mantenimiento",
    excerpt:
      "Los frenos son tu sistema de seguridad número uno. Te explicamos cómo revisarlos en 5 minutos para rodar siempre con tranquilidad.",
    image: img("photo-1571333250630-f0230c320b6d"),
    readTime: 4,
    content: [
      "Unos frenos en buen estado son la diferencia entre detenerte a tiempo o no. Por eso conviene revisarlos antes de cada salida, sobre todo si vas a rodar en terreno técnico.",
      "Si tienes frenos de disco, revisa el grosor de las pastillas. Cuando el material de fricción es menor a 1.5 mm, es momento de reemplazarlas.",
      "Aprieta las manetas y comprueba que el tacto sea firme. Si la maneta llega hasta el manillar, puede haber aire en el sistema hidráulico o las pastillas estén gastadas.",
      "En frenos de zapata (V-brake), verifica que las gomas hagan contacto uniforme con la llanta y no con el neumático. Ajusta la tensión del cable si es necesario.",
      "Por último, haz una prueba estática: con la bici detenida, aprieta cada freno e intenta empujarla. La rueda debe quedar completamente bloqueada. Si todo está bien, ¡estás listo para rodar!",
    ],
  },
  {
    id: "n7",
    slug: "nutricion-para-rodadas-largas",
    title: "Nutrición e hidratación para rodadas largas",
    date: "2026-04-14",
    author: "Luis Ramírez",
    category: "Consejos",
    excerpt:
      "Qué comer antes, durante y después de una ruta de varias horas para mantener tu energía y evitar el temido 'pájara'.",
    image: img("photo-1541625602330-2277a4c46182"),
    readTime: 6,
    content: [
      "En rodadas largas, la nutrición es tan importante como el entrenamiento. Una mala estrategia puede llevarte al agotamiento extremo, conocido entre ciclistas como 'la pájara'.",
      "Antes de salir, consume carbohidratos de absorción lenta como avena, pan integral o fruta, al menos dos horas antes para tener las reservas de glucógeno llenas.",
      "Durante la ruta, ingiere entre 30 y 60 gramos de carbohidratos por hora. Geles, barras energéticas, plátanos o frutos secos son excelentes opciones.",
      "La hidratación es clave: bebe pequeños sorbos cada 15 minutos. En rutas de más de una hora o con calor, añade electrolitos para reponer las sales que pierdes con el sudor.",
      "Al terminar, combina proteínas y carbohidratos dentro de los primeros 30 minutos para optimizar la recuperación muscular. Un licuado de fruta con proteína es ideal.",
    ],
  },
];

export const postCategories = [
  "Mantenimiento",
  "Rutas",
  "Novedades",
  "Consejos",
] as const;

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

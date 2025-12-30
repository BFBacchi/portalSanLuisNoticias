// Datos mockeados para desarrollo frontend
// Estos datos simulan lo que vendría de una API REST

export const mockNews = [
  {
    id: 1,
    title: 'Gobierno anuncia nuevo plan económico para 2024',
    slug: 'gobierno-anuncia-nuevo-plan-economico-2024',
    excerpt: 'El Ejecutivo presentó un paquete de medidas destinadas a reactivar la economía y reducir la inflación en los próximos meses.',
    content: `
      <p>El Gobierno Nacional anunció hoy un ambicioso plan económico para el año 2024, que incluye medidas de reactivación productiva y control inflacionario.</p>
      
      <p>El ministro de Economía, en conferencia de prensa, detalló que el plan contempla inversiones por más de $500 millones en infraestructura, apoyo a pymes y programas de empleo.</p>
      
      <h2>Principales medidas</h2>
      
      <p>Entre las medidas más destacadas se encuentran:</p>
      
      <ul>
        <li>Reducción de impuestos para pequeñas y medianas empresas</li>
        <li>Programa de obras públicas en todo el territorio nacional</li>
        <li>Subsidios para sectores estratégicos</li>
        <li>Control de precios en productos de primera necesidad</li>
      </ul>
      
      <p>Los analistas económicos han recibido el anuncio con cautela, esperando ver los detalles específicos en los próximos días.</p>
      
      <p>La oposición política ha cuestionado la viabilidad del plan, señalando que requiere de financiamiento que aún no está claro de dónde provendrá.</p>
    `,
    category: 'politica-nacional',
    categoryName: 'Política Nacional',
    author: 'María González',
    authorId: 1,
    publishedAt: '2024-01-15T10:30:00Z',
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
    featured: true,
    status: 'published',
    source: 'Redacción propia',
    tags: ['economía', 'gobierno', 'plan económico'],
    views: 1523,
  },
  {
    id: 2,
    title: 'Cumbre internacional sobre cambio climático: compromisos y desafíos',
    slug: 'cumbre-internacional-cambio-climatico-compromisos',
    excerpt: 'Líderes mundiales se reúnen para discutir nuevas estrategias contra el calentamiento global y establecer metas más ambiciosas.',
    content: `
      <p>La Cumbre Internacional sobre Cambio Climático reunió a más de 150 países en una nueva ronda de negociaciones para establecer compromisos más ambiciosos en la lucha contra el calentamiento global.</p>
      
      <p>El evento, que se desarrolla en la ciudad de París, busca actualizar los acuerdos previos y establecer nuevas metas para la reducción de emisiones de carbono.</p>
      
      <h2>Principales acuerdos</h2>
      
      <p>Durante la primera jornada, varios países anunciaron nuevos compromisos:</p>
      
      <ul>
        <li>Reducción del 50% de emisiones para 2030</li>
        <li>Fondos para países en desarrollo</li>
        <li>Transición hacia energías renovables</li>
      </ul>
      
      <p>Sin embargo, algunos países aún se muestran reticentes a firmar acuerdos vinculantes, lo que genera preocupación entre los organizadores.</p>
    `,
    category: 'politica-internacional',
    categoryName: 'Política Internacional',
    author: 'Carlos Rodríguez',
    authorId: 2,
    publishedAt: '2024-01-14T15:20:00Z',
    createdAt: '2024-01-14T12:00:00Z',
    updatedAt: '2024-01-14T15:20:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800',
    featured: true,
    status: 'published',
    source: 'Agencias internacionales',
    tags: ['medio ambiente', 'internacional', 'cambio climático'],
    views: 2341,
  },
  {
    id: 3,
    title: 'Análisis: El futuro de la democracia en América Latina',
    slug: 'analisis-futuro-democracia-america-latina',
    excerpt: 'Un análisis profundo sobre los desafíos democráticos que enfrenta la región y las tendencias políticas actuales.',
    content: `
      <p>América Latina atraviesa un momento crucial en su historia democrática. Los últimos años han estado marcados por tensiones políticas, movimientos sociales y cambios de gobierno que reflejan la complejidad de la región.</p>
      
      <h2>Contexto regional</h2>
      
      <p>Desde México hasta Argentina, los países latinoamericanos enfrentan desafíos similares: desigualdad social, corrupción institucional y desconfianza ciudadana hacia las élites políticas.</p>
      
      <h2>Tendencias actuales</h2>
      
      <p>Se observan varias tendencias:</p>
      
      <ul>
        <li>Movimientos populistas de izquierda y derecha</li>
        <li>Protestas sociales masivas</li>
        <li>Fragmentación política</li>
        <li>Búsqueda de alternativas al sistema tradicional</li>
      </ul>
      
      <h2>Perspectivas</h2>
      
      <p>El futuro de la democracia en la región dependerá de la capacidad de las instituciones para responder a las demandas ciudadanas y generar confianza. La participación ciudadana y la transparencia serán claves.</p>
    `,
    category: 'opinion',
    categoryName: 'Opinión',
    author: 'Ana Martínez',
    authorId: 3,
    publishedAt: '2024-01-13T09:15:00Z',
    createdAt: '2024-01-12T16:00:00Z',
    updatedAt: '2024-01-13T09:15:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800',
    featured: false,
    status: 'published',
    source: 'Redacción propia',
    tags: ['análisis', 'democracia', 'América Latina'],
    views: 987,
  },
  {
    id: 4,
    title: 'Editorial: La importancia del periodismo independiente',
    slug: 'editorial-importancia-periodismo-independiente',
    excerpt: 'En tiempos de desinformación, el periodismo independiente y veraz se convierte en un pilar fundamental de la democracia.',
    content: `
      <p>En una era marcada por la desinformación y las noticias falsas, el periodismo independiente adquiere una relevancia sin precedentes. Los medios de comunicación tienen la responsabilidad de informar con veracidad, rigor y sin sesgos políticos o económicos.</p>
      
      <h2>El desafío actual</h2>
      
      <p>Los periodistas enfrentan hoy múltiples desafíos: presiones políticas, intereses económicos, amenazas a su seguridad y la competencia de las redes sociales donde la velocidad prima sobre la veracidad.</p>
      
      <h2>Nuestro compromiso</h2>
      
      <p>Desde este portal, reafirmamos nuestro compromiso con:</p>
      
      <ul>
        <li>La verificación rigurosa de fuentes</li>
        <li>La independencia editorial</li>
        <li>El respeto por la verdad</li>
        <li>El servicio a la ciudadanía</li>
      </ul>
      
      <p>El periodismo independiente no es un lujo, es una necesidad para mantener viva la democracia.</p>
    `,
    category: 'editorial',
    categoryName: 'Editorial',
    author: 'Redacción',
    authorId: 0,
    publishedAt: '2024-01-12T08:00:00Z',
    createdAt: '2024-01-12T08:00:00Z',
    updatedAt: '2024-01-12T08:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800',
    featured: false,
    status: 'published',
    source: 'Redacción propia',
    tags: ['periodismo', 'editorial', 'democracia'],
    views: 654,
  },
  {
    id: 5,
    title: 'Nuevas medidas de seguridad en edificios públicos',
    slug: 'nuevas-medidas-seguridad-edificios-publicos',
    excerpt: 'El gobierno implementa protocolos de seguridad actualizados en todos los edificios gubernamentales del país.',
    content: `
      <p>El Ministerio de Seguridad anunció la implementación de nuevas medidas de seguridad en todos los edificios públicos del país, en respuesta a las recomendaciones de organismos internacionales.</p>
      
      <p>Las medidas incluyen controles de acceso más estrictos, sistemas de videovigilancia mejorados y protocolos de evacuación actualizados.</p>
      
      <p>La inversión total supera los $10 millones y se espera que esté completamente implementada en los próximos seis meses.</p>
    `,
    category: 'politica-nacional',
    categoryName: 'Política Nacional',
    author: 'María González',
    authorId: 1,
    publishedAt: '2024-01-11T14:00:00Z',
    createdAt: '2024-01-11T10:00:00Z',
    updatedAt: '2024-01-11T14:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800',
    featured: false,
    status: 'published',
    source: 'Redacción propia',
    tags: ['seguridad', 'gobierno'],
    views: 432,
  },
  {
    id: 6,
    title: 'Reunión bilateral entre presidentes de la región',
    slug: 'reunion-bilateral-presidentes-region',
    excerpt: 'Los mandatarios de dos países vecinos se reúnen para fortalecer lazos comerciales y de cooperación.',
    content: `
      <p>Los presidentes de dos países vecinos mantuvieron una reunión bilateral histórica para fortalecer los lazos comerciales y de cooperación entre ambas naciones.</p>
      
      <p>Durante el encuentro, se firmaron varios acuerdos comerciales y se establecieron nuevas rutas de cooperación en materia de seguridad y desarrollo social.</p>
      
      <p>Los analistas consideran que este acercamiento puede marcar un nuevo capítulo en las relaciones regionales.</p>
    `,
    category: 'politica-internacional',
    categoryName: 'Política Internacional',
    author: 'Carlos Rodríguez',
    authorId: 2,
    publishedAt: '2024-01-10T11:30:00Z',
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-10T11:30:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800',
    featured: false,
    status: 'published',
    source: 'Agencias internacionales',
    tags: ['relaciones internacionales', 'comercio'],
    views: 789,
  },
]

export const mockCategories = [
  { id: 'politica-nacional', name: 'Política Nacional', slug: 'politica-nacional' },
  { id: 'politica-internacional', name: 'Política Internacional', slug: 'politica-internacional' },
  { id: 'opinion', name: 'Opinión', slug: 'opinion' },
  { id: 'editorial', name: 'Editorial', slug: 'editorial' },
]

export const mockAuthors = [
  { id: 1, name: 'María González', email: 'maria@portal.com', bio: 'Periodista especializada en política nacional' },
  { id: 2, name: 'Carlos Rodríguez', email: 'carlos@portal.com', bio: 'Corresponsal internacional' },
  { id: 3, name: 'Ana Martínez', email: 'ana@portal.com', bio: 'Analista política y columnista' },
]

export const mockExternalNews = [
  {
    id: 'ext-1',
    title: 'Tensión crece en frontera norte por disputa territorial',
    source: 'Agencia Internacional de Noticias',
    publishedAt: '2024-01-15T08:00:00Z',
    url: 'https://example.com/news/1',
    content: 'Contenido original de la noticia externa...',
    category: 'politica-internacional',
  },
  {
    id: 'ext-2',
    title: 'Reforma tributaria genera debate en el congreso',
    source: 'Diario Nacional',
    publishedAt: '2024-01-14T10:00:00Z',
    url: 'https://example.com/news/2',
    content: 'Contenido original de la noticia externa...',
    category: 'politica-nacional',
  },
  {
    id: 'ext-3',
    title: 'Crisis migratoria: nuevos acuerdos regionales',
    source: 'Portal Regional',
    publishedAt: '2024-01-13T15:00:00Z',
    url: 'https://example.com/news/3',
    content: 'Contenido original de la noticia externa...',
    category: 'politica-internacional',
  },
]

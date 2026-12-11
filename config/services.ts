// Sugerencias iniciales: precios y alcances son hipótesis a validar con datos reales.
export type ServiceIconName =
  | "clipboard"
  | "rocket"
  | "trending"
  | "store"
  | "message"
  | "camera"
  | "template"
  | "bot"
  | "phone"
  | "search"
  | "bag"

export type ServicePackage = {
  id: string
  icon: ServiceIconName
  name: string
  tagline: string
  audience: string
  price: string
  priceNote: string
  features: readonly string[]
  highlighted?: boolean
}

export type ServiceAddon = {
  icon: ServiceIconName
  name: string
  description: string
  price: string
}

export const hero = {
  greeting: "Hola, soy Sebastián.",
  eyebrow: "Marketing digital para negocios",
  title: "Organizo tu negocio para que puedas vender en internet",
  description:
    "Ordeno lo básico —perfil, catálogo, WhatsApp, página y contenido— para que tus clientes te encuentren, entiendan qué vendés y te compren sin vueltas.",
  cta: "Quiero mi diagnóstico",
  ctaSecondary: "Ver paquetes",
} as const

export const contact = {
  email: "sebasw3b@gmail.com",
  subject: "Quiero ordenar mi negocio para vender online",
} as const

export const problems = [
  {
    icon: "phone",
    text: "Tenés Instagram, pero no sabés qué publicar ni cómo convertirlo en ventas.",
  },
  {
    icon: "message",
    text: "Los clientes preguntan lo mismo por WhatsApp una y otra vez.",
  },
  {
    icon: "bag",
    text: "No tenés un lugar donde mostrar productos, precios y cómo comprar.",
  },
  {
    icon: "search",
    text: "Si alguien busca tu negocio en Google, no te encuentra o ve datos viejos.",
  },
] as const

export const checklist = {
  title: "Tu negocio, ordenado",
  badge: "Listo para vender",
  items: [
    "Instagram con bio y destacadas claras",
    "WhatsApp Business con catálogo",
    "Google Business al día",
    "Landing publicada con botón de compra",
  ],
} as const

export const packages: readonly ServicePackage[] = [
  {
    id: "arranque",
    icon: "clipboard",
    name: "Arranque",
    tagline: "Dejá tu negocio ordenado y presentable",
    audience: "Para quien ya vende, pero todo está desprolijo.",
    price: "USD 120",
    priceNote: "pago único · entrega en 5 días",
    features: [
      "Diagnóstico de tu presencia online",
      "Perfil de Instagram optimizado (bio, destacadas, foto)",
      "WhatsApp Business: catálogo y respuestas rápidas",
      "Ficha de Google Business Profile",
      "Plan de acción con próximos pasos",
    ],
  },
  {
    id: "despegue",
    icon: "rocket",
    name: "Despegue",
    tagline: "Listo para vender en internet",
    audience: "Para quien quiere un canal de venta propio y claro.",
    price: "USD 380",
    priceNote: "pago único · entrega en 10–14 días",
    highlighted: true,
    features: [
      "Todo lo del paquete Arranque",
      "Landing page propia con botón a WhatsApp",
      "Catálogo de productos o servicios con precios",
      "Medios de pago y proceso de compra definidos",
      "Analítica básica para medir visitas y consultas",
      "Pack de 6 piezas de contenido de lanzamiento",
    ],
  },
  {
    id: "crecimiento",
    icon: "trending",
    name: "Crecimiento",
    tagline: "Contenido constante que trae consultas",
    audience: "Para quien ya está ordenado y necesita visibilidad.",
    price: "USD 220",
    priceNote: "por mes · mínimo 3 meses",
    features: [
      "12 piezas por mes (posts, carruseles y reels)",
      "Calendario y guiones de contenido",
      "Edición y diseño con tu identidad",
      "Reporte mensual simple: qué funcionó",
      "Soporte por WhatsApp en horario hábil",
    ],
  },
] as const

export const addons: readonly ServiceAddon[] = [
  {
    icon: "store",
    name: "Tienda online",
    description: "Configuración de tienda con carrito y medios de pago.",
    price: "desde USD 250",
  },
  {
    icon: "bot",
    name: "Automatización de WhatsApp",
    description: "Saludos, preguntas frecuentes y derivación de consultas.",
    price: "USD 80",
  },
  {
    icon: "camera",
    name: "Fotos y reels de producto",
    description: "Sesión de contenido para tus productos o tu local.",
    price: "USD 90",
  },
  {
    icon: "template",
    name: "Plantillas de contenido",
    description: "Kit editable en Canva con tu identidad visual.",
    price: "USD 60",
  },
] as const

export const steps = [
  {
    title: "Charlamos",
    description: "Me contás qué vendés y a quién. Gratis y sin compromiso.",
  },
  {
    title: "Ordenamos",
    description: "Armo todo lo necesario y te muestro avances en el camino.",
  },
  {
    title: "Lanzamos",
    description: "Te entrego el negocio listo y te explico cómo usarlo.",
  },
] as const

export const faqs = [
  {
    question: "¿Para qué tipo de negocios es?",
    answer:
      "Emprendedores y pymes que ya venden (o están por hacerlo) de forma local: comercios, gastronomía, servicios y marcas pequeñas.",
  },
  {
    question: "¿Cómo se paga?",
    answer:
      "Los paquetes únicos se abonan 50% al empezar y 50% al entregar. El mensual se paga por adelantado.",
  },
  {
    question: "¿Qué necesito para empezar?",
    answer:
      "Tu logo si lo tenés, fotos de tus productos y acceso a tus redes. Yo te guío con el resto.",
  },
  {
    question: "¿Puedo empezar por uno y pasar a otro después?",
    answer:
      "Sí. Es la idea: arrancás por Arranque y, si te sirve, el costo se descuenta si seguís con Despegue.",
  },
] as const

export const nav = {
  name: "Sebastián Díaz",
  links: [
    { href: "#paquetes", label: "Paquetes" },
    { href: "#proceso", label: "Proceso" },
    { href: "#preguntas", label: "Preguntas" },
  ],
  cta: "Escribime",
} as const

export const tools = {
  label: "Herramientas con las que trabajo",
  items: [
    "Instagram",
    "WhatsApp Business",
    "Google Business Profile",
    "Canva",
    "Tiendanube",
    "Mercado Pago",
    "Meta Ads",
    "CapCut",
    "Google Analytics",
    "Notion",
  ],
} as const

export const showcase = {
  profile: {
    handle: "@tumarca",
    name: "Tu marca",
    bio: [
      "Qué vendés, en una línea",
      "Envíos a todo el país",
      "Comprá por WhatsApp",
    ],
    highlights: ["Precios", "Envíos", "Opiniones"],
  },
  catalog: {
    title: "Catálogo",
    items: [
      { name: "Producto estrella", price: "$ 18.500" },
      { name: "Combo x2", price: "$ 32.000" },
      { name: "Gift card", price: "$ 10.000" },
    ],
    action: "Agregar",
  },
} as const

import {
  Wrench,
  Droplets,
  Zap,
  Paintbrush,
  HardHat,
  Home,
  BadgeCheck,
  Tag,
  Clock,
  Headphones,
} from 'lucide-react'

export const categories = [
  {
    icon: Wrench,
    title: 'Herramientas',
    description: 'Manuales y eléctricas para obra, taller y mantenimiento del hogar.',
    items: ['Taladros y Rotomartillos', 'Llaves y Dados', 'Sierras y Cortadoras', 'Cajas de herramientas'],
  },
  {
    icon: Droplets,
    title: 'Plomería',
    description: 'Tubería, conexiones, llaves y todo para instalaciones de agua.',
    items: ['Tubos PVC y CPVC', 'Grifería y Llaves', 'Válvulas y Conexiones', 'Pegantes y Selladores'],
  },
  {
    icon: Zap,
    title: 'Electricidad',
    description: 'Cableado, iluminación, protección eléctrica y accesorios.',
    items: ['Cables y Alambres', 'Bombillos y Lámparas', 'Tomacorrientes e Interruptores', 'Cajas de paso y Tacos'],
  },
  {
    icon: Paintbrush,
    title: 'Pintura',
    description: 'Acabados, brochas, rodillos y preparación profesional de superficies.',
    items: ['Pinturas Vinílicas', 'Esmaltes y Anticorrosivos', 'Brochas y Rodillos', 'Masillas y Selladores'],
  },
  {
    icon: HardHat,
    title: 'Construcción',
    description: 'Materiales e insumos para proyectos resistentes y duraderos.',
    items: ['Cemento y Arena', 'Ladrillos y Bloques', 'Hierro y Mallas', 'Tejas y Cubiertas'],
  },
  {
    icon: Home,
    title: 'Hogar',
    description: 'Todo lo que necesitas para mejorar, reparar y mantener tu casa.',
    items: ['Cerraduras y Candados', 'Artículos de Limpieza', 'Jardinería', 'Tornillería y Clavos'],
  },
]

export const benefits = [
  {
    icon: BadgeCheck,
    title: 'Productos de calidad',
    description: 'Marcas confiables seleccionadas para trabajo exigente, profesional y residencial.',
  },
  {
    icon: Tag,
    title: 'Precios justos',
    description: 'Valor real para profesionales, contratistas y proyectos del hogar.',
  },
  {
    icon: Clock,
    title: 'Atención rápida',
    description: 'Te ayudamos a encontrar lo que necesitas sin perder tiempo ni dar vueltas.',
  },
  {
    icon: Headphones,
    title: 'Asesoría especializada',
    description: 'Recomendaciones claras y honestas según tu proyecto y presupuesto.',
  },
]

export const blogPosts = [
  {
    id: 1,
    type: 'Tip',
    title: '5 errores al elegir un taladro',
    description:
      'Potencia, mandril y tipo de uso: lo que debes revisar antes de comprar para no arrepentirte.',
    image: '/images/blog/img-2.png',
    accent: 'from-brand-red/80 to-brand-navy/90',
  },
  {
    id: 2,
    type: 'Reel',
    title: 'Cómo organizar tu caja de herramientas',
    description: 'Orden profesional en menos de 2 minutos. Ideal para taller y obra.',
    image: '/images/blog/img-3.png',
    accent: 'from-brand-navy/80 to-brand-slate/90',
    isVideo: true,
  },
  {
    id: 3,
    type: 'Consejo',
    title: 'Pintura interior: preparación perfecta',
    description: 'Lijado, sellado y primer: el trío que marca la diferencia en el resultado final.',
    image: '/images/blog/img-4.png',
    accent: 'from-amber-600/70 to-brand-navy/90',
  },
  {
    id: 4,
    type: 'Herramienta',
    title: 'Nivel láser: ¿cuándo vale la pena?',
    description: 'Para albañilería y acabados, ahorra tiempo real y mejora la precisión.',
    image: '/images/blog/img-5.png',
    accent: 'from-brand-red/70 to-brand-navy/85',
  },
]

export const galleryImages = [
  { src: '/images/gallery/Gemini_Generated_Image_iqywc4iqywc4iqyw.png', alt: 'Interior de la tienda', tall: true  },
  { src: '/images/gallery/imagen%201.jpeg', alt: 'Fachada y herramientas', tall: false },
  { src: '/images/gallery/img%202.jpeg',    alt: 'Pasillos y productos',   tall: false },
  { src: '/images/gallery/img3.jpeg',       alt: 'Materiales y equipos',   tall: true  },
  { src: '/images/gallery/img4.jpeg',       alt: 'Sección de pintura',     tall: false },
  { src: '/images/gallery/img5.jpeg',       alt: 'Herramientas eléctricas',tall: false },
]

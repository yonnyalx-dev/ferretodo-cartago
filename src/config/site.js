/** Actualiza teléfono y enlaces antes de publicar */
export const site = {
  name: 'Ferretodo Cartago',
  tagline: 'Todo para tu proyecto en un solo lugar',
  whatsapp: '573004613080',
  phone: '+57 300 461 3080',
  email: 'info@ferretodocartago.com',
  address: 'cra 7 #13-56 Cartago, Valle del Cauca (Colombia)',
  hours: 'Lun – Sáb: 7:00 a.m. – 6:00 p.m. | Dom: 8:00 a.m. – 12:00 m.d.',
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com',
  },
}

export const whatsappUrl = (message = 'Hola, me gustaría consultar sobre productos en Ferretodo Cartago.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

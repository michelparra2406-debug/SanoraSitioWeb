// Configuración general del sitio. Lo marcado con PENDIENTE debe completarse antes de publicar:
// `npm run build:publicar` falla mientras quede alguno en las páginas.

export const sitio = {
  nombre: 'Sanora',
  dominio: 'https://sanorasoftware.com',
  // Correo que recibe las solicitudes de demo y las consultas de datos personales.
  correo: 'contacto@sanorasoftware.com',
  // Nombre o razón social del responsable del tratamiento de datos (aviso de privacidad).
  responsable: 'Michel Jair Parra Gómez',
  // Documento de identificación del responsable (NIT o equivalente).
  documento: 'NIT 10949789731',
  // Calidad en la que firma el responsable.
  calidad: { es: 'Responsable y encargado del tratamiento', en: 'Data controller and processor' },
  ciudad: 'Medellín, Colombia',
  telefono: '3116631807',
  // Fecha de la versión vigente de las políticas (privacidad, cookies y términos).
  versionPoliticas: '2026-12-21',
};

// Rutas por página e idioma. La clave es la misma en los dos idiomas (sirve para hreflang y el selector de idioma).
export const rutas = {
  inicio: { es: '/', en: '/en/' },
  modulos: { es: '/modulos/', en: '/en/modules/' },
  planes: { es: '/planes/', en: '/en/plans/' },
  migracion: { es: '/migracion/', en: '/en/migration/' },
  seguridad: { es: '/seguridad/', en: '/en/security/' },
  nosotros: { es: '/nosotros/', en: '/en/about/' },
  contacto: { es: '/contacto/', en: '/en/contact/' },
  gracias: { es: '/gracias/', en: '/en/thanks/' },
  privacidad: { es: '/privacidad/', en: '/en/privacy/' },
  cookies: { es: '/cookies/', en: '/en/cookies/' },
  terminos: { es: '/terminos/', en: '/en/terms/' },
};

export const idiomas = ['es', 'en'];

// Páginas que no entran al sitemap ni se indexan.
export const sinIndexar = new Set(['gracias']);

// Escapa texto para HTML. Todo texto que no sea marcado propio pasa por aquí.
export const e = (texto) =>
  String(texto ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export const url = (clave, idioma) => rutas[clave][idioma];

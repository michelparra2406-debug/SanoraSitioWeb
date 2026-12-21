// Textos legales del sitio. Son un borrador para revisar con el asesor legal antes de publicar.
// Cada sección: { titulo, parrafos: [], lista: [] }. Los datos del responsable salen de src/sitio.mjs.
import { sitio } from '../sitio.mjs';

const r = sitio;

export const legal = {
  es: {
    borrador: 'Borrador pendiente de revisión legal.',
    vigencia: `Versión vigente desde el ${r.versionPoliticas}.`,
    privacidad: {
      titulo: 'Aviso de privacidad y política de tratamiento de datos',
      intro:
        'Este aviso explica cómo tratamos los datos personales que usted nos entrega en este sitio web. Aplica a los formularios del sitio, no a la aplicación Sanora: en la aplicación, cada institución de salud es la responsable de los datos de sus pacientes y Sanora actúa como encargado.',
      secciones: [
        {
          titulo: 'Responsable del tratamiento',
          lista: [`Nombre: ${r.responsable}`, `Calidad: ${r.calidad.es}`, `Identificación: ${r.documento}`, `Domicilio: ${r.ciudad}`, `Correo: ${r.correo}`],
        },
        {
          titulo: 'Qué datos recogemos',
          parrafos: [
            'Solo los que usted escribe en el formulario de solicitud de demostración: nombre, correo, teléfono, institución, país, cargo, número de profesionales y el mensaje que quiera dejar. También guardamos, como prueba de su autorización, la fecha y la hora, la dirección IP desde la que se envió y el navegador que usó. Esa prueba se conserva por el mismo tiempo que sus datos.',
            'No pedimos ni tratamos datos de salud ni otros datos sensibles en este sitio. Por favor, no los incluya en el mensaje.',
          ],
        },
        {
          titulo: 'Para qué los usamos',
          lista: [
            'Responder su solicitud y agendar la demostración.',
            'Enviarle la cotización y la información que pidió.',
            'Enviarle novedades de Sanora, solo si marcó esa opción. Puede retirarla cuando quiera.',
          ],
        },
        {
          titulo: 'Dónde se guardan y con quién se comparten',
          parrafos: [
            'Los datos se guardan en servidores de Amazon Web Services en Estados Unidos (región del este, Virginia), y el aviso interno de cada solicitud se envía por el servicio de correo de Amazon (SES). Al enviar el formulario, usted autoriza esta transferencia internacional, que se hace a un país que la Superintendencia de Industria y Comercio de Colombia considera con un nivel adecuado de protección.',
            'No vendemos ni cedemos sus datos. Solo los conoce el equipo comercial de Sanora y los proveedores que nos prestan la infraestructura, bajo deberes de confidencialidad.',
          ],
        },
        {
          titulo: 'Cuánto tiempo los conservamos',
          parrafos: [
            'Mientras dure la relación comercial y hasta 24 meses después del último contacto, salvo que antes pida suprimirlos o que una norma exija conservarlos más tiempo.',
          ],
        },
        {
          titulo: 'Sus derechos',
          parrafos: [
            'Según la Ley 1581 de 2012, usted puede conocer, actualizar, rectificar y suprimir sus datos, pedir prueba de la autorización, saber cómo se han usado, revocar la autorización y presentar quejas ante la Superintendencia de Industria y Comercio.',
            `Para ejercerlos, escríbanos a ${r.correo}. Atendemos las consultas en un máximo de 10 días hábiles y los reclamos en un máximo de 15 días hábiles, prorrogables en los casos que la ley permite.`,
            'Si nos escribe desde otro país, atendemos su solicitud con estas mismas garantías.',
          ],
        },
        {
          titulo: 'Seguridad',
          parrafos: [
            'El sitio funciona solo con conexión cifrada (HTTPS). Las solicitudes se guardan en un almacenamiento privado, sin acceso público.',
          ],
        },
        {
          titulo: 'Cambios a este aviso',
          parrafos: ['Si cambiamos este aviso, publicaremos la nueva versión en esta página con su fecha de vigencia.'],
        },
      ],
    },
    cookies: {
      titulo: 'Política de cookies',
      intro: 'Este sitio no usa cookies: ni propias, ni de terceros, ni de analítica o publicidad.',
      secciones: [
        {
          titulo: 'Por qué no ve un aviso de cookies',
          parrafos: [
            'No guardamos nada en su navegador, así que no hay nada que aceptar ni rechazar. El sitio tampoco usa almacenamiento local ni píxeles de seguimiento.',
          ],
        },
        {
          titulo: 'Datos técnicos que sí se registran',
          parrafos: [
            'Como cualquier servidor web, nuestra red de distribución de contenido puede registrar de forma temporal datos técnicos de cada visita, como la dirección IP, la página pedida y el navegador, para operar el servicio y protegerlo de abusos. No los usamos para perfilarlo.',
          ],
        },
        {
          titulo: 'Si esto cambia',
          parrafos: ['Si en el futuro usamos alguna cookie que no sea esencial, le pediremos permiso antes y actualizaremos esta política.'],
        },
      ],
    },
    terminos: {
      titulo: 'Términos de uso del sitio',
      intro: 'Al usar este sitio, usted acepta estas condiciones. Si no está de acuerdo, por favor no lo use.',
      secciones: [
        {
          titulo: 'Para qué sirve este sitio',
          parrafos: [
            'Este sitio presenta el software Sanora y permite solicitar una demostración. La información es general y no constituye una oferta comercial vinculante: las condiciones de cada servicio se acuerdan por escrito en el contrato.',
          ],
        },
        {
          titulo: 'No es consejo médico',
          parrafos: ['Nada de lo que aparece en este sitio es consejo médico ni reemplaza el criterio de un profesional de la salud.'],
        },
        {
          titulo: 'Propiedad intelectual',
          parrafos: [
            'La marca Sanora, los textos, el diseño y las imágenes de este sitio son de su titular o se usan con licencia. Las pantallas que se muestran usan datos ficticios.',
          ],
        },
        {
          titulo: 'Disponibilidad',
          parrafos: [
            'Procuramos que el sitio esté siempre disponible y actualizado, pero puede haber interrupciones o cambios sin previo aviso. Las funciones descritas como «en construcción» todavía no están disponibles.',
          ],
        },
        {
          titulo: 'Ley aplicable',
          parrafos: ['Estos términos se rigen por las leyes de la República de Colombia.'],
        },
        {
          titulo: 'Contacto',
          parrafos: [`Para cualquier pregunta sobre estos términos, escríbanos a ${r.correo}.`],
        },
      ],
    },
  },

  en: {
    borrador: 'Draft pending legal review.',
    vigencia: `Effective as of ${r.versionPoliticas}.`,
    privacidad: {
      titulo: 'Privacy notice and data processing policy',
      intro:
        'This notice explains how we handle the personal data you give us on this website. It covers the website forms, not the Sanora application: within the application, each healthcare organization is the controller of its patients’ data and Sanora acts as a processor.',
      secciones: [
        {
          titulo: 'Data controller',
          lista: [`Name: ${r.responsable}`, `Capacity: ${r.calidad.en}`, `ID: ${r.documento}`, `Location: ${r.ciudad}`, `Email: ${r.correo}`],
        },
        {
          titulo: 'What data we collect',
          parrafos: [
            'Only what you enter in the demo request form: name, email, phone, organization, country, role, number of clinicians and any message you leave. As proof of your authorization, we also store the date and time, the IP address it was sent from and the browser you used. That proof is kept for as long as your data.',
            'We do not request or process health data or other sensitive data on this website. Please do not include it in your message.',
          ],
        },
        {
          titulo: 'How we use it',
          lista: [
            'To answer your request and schedule the demo.',
            'To send you the quote and the information you asked for.',
            'To send you Sanora news, only if you checked that option. You can opt out at any time.',
          ],
        },
        {
          titulo: 'Where it is stored and who it is shared with',
          parrafos: [
            'Data is stored on Amazon Web Services servers in the United States (US East region, Virginia), and the internal notice for each request is sent through the Amazon email service (SES). By submitting the form you authorize this international transfer, made to a country that Colombia’s data protection authority (Superintendencia de Industria y Comercio) considers to provide an adequate level of protection.',
            'We do not sell or share your data. Only the Sanora sales team and the providers that run our infrastructure can access it, under confidentiality duties.',
          ],
        },
        {
          titulo: 'How long we keep it',
          parrafos: [
            'For as long as the business relationship lasts and up to 24 months after the last contact, unless you ask us to delete it sooner or a law requires us to keep it longer.',
          ],
        },
        {
          titulo: 'Your rights',
          parrafos: [
            'Under Colombian Law 1581 of 2012, you can access, update, correct and delete your data, request proof of your authorization, learn how it has been used, withdraw your authorization and file complaints with the Superintendencia de Industria y Comercio.',
            `To exercise these rights, write to ${r.correo}. We answer inquiries within 10 business days and complaints within 15 business days, extendable where the law allows.`,
            'If you write to us from another country, we handle your request with the same guarantees.',
          ],
        },
        {
          titulo: 'Security',
          parrafos: ['The website only works over an encrypted connection (HTTPS). Requests are stored in private storage with no public access.'],
        },
        {
          titulo: 'Changes to this notice',
          parrafos: ['If we change this notice, we will publish the new version on this page with its effective date.'],
        },
      ],
    },
    cookies: {
      titulo: 'Cookie policy',
      intro: 'This website does not use cookies: no first-party, third-party, analytics or advertising cookies.',
      secciones: [
        {
          titulo: 'Why you do not see a cookie banner',
          parrafos: [
            'We do not store anything in your browser, so there is nothing to accept or reject. The website does not use local storage or tracking pixels either.',
          ],
        },
        {
          titulo: 'Technical data that is logged',
          parrafos: [
            'Like any web server, our content delivery network may temporarily log technical data about each visit, such as IP address, requested page and browser, to run the service and protect it from abuse. We do not use it to profile you.',
          ],
        },
        {
          titulo: 'If this changes',
          parrafos: ['If we ever use a non-essential cookie, we will ask for your permission first and update this policy.'],
        },
      ],
    },
    terminos: {
      titulo: 'Website terms of use',
      intro: 'By using this website you accept these terms. If you do not agree, please do not use it.',
      secciones: [
        {
          titulo: 'What this website is for',
          parrafos: [
            'This website presents the Sanora software and lets you request a demo. The information is general and is not a binding commercial offer: the terms of each service are agreed in writing in the contract.',
          ],
        },
        {
          titulo: 'Not medical advice',
          parrafos: ['Nothing on this website is medical advice or a substitute for the judgment of a healthcare professional.'],
        },
        {
          titulo: 'Intellectual property',
          parrafos: ['The Sanora brand, texts, design and images on this website belong to their owner or are used under license. The screens shown use fictitious data.'],
        },
        {
          titulo: 'Availability',
          parrafos: [
            'We aim to keep the website available and up to date, but there may be interruptions or changes without notice. Features described as "in development" are not yet available.',
          ],
        },
        {
          titulo: 'Governing law',
          parrafos: ['These terms are governed by the laws of the Republic of Colombia.'],
        },
        {
          titulo: 'Contact',
          parrafos: [`For any questions about these terms, write to ${r.correo}.`],
        },
      ],
    },
  },
};

// Textos del sitio en español. Cada afirmación sale de lo que Sanora tiene construido (docs/negocio/planes-y-modulos.md,
// docs/SEGURIDAD.md, docs/PENDIENTES.md). Reglas: nada de «certificada» ni «cumple»: «desarrollada conforme a».
// Lo que está en construcción se dice así.

export default {
  idioma: 'es',
  locale: 'es_CO',
  nombreIdioma: 'Español',
  otroIdioma: 'English',
  saltar: 'Saltar al contenido',
  menu: 'Menú',
  cerrar: 'Cerrar',
  nav: {
    modulos: 'Módulos',
    planes: 'Planes',
    migracion: 'Migración',
    seguridad: 'Seguridad',
    nosotros: 'Nosotros',
  },
  ctaDemo: 'Solicitar demo',
  ctaModulos: 'Ver módulos',
  pie: {
    lema: 'Software clínico en la nube: historia clínica y gestión de la institución en una sola plataforma.',
    producto: 'Producto',
    empresa: 'Empresa',
    legal: 'Legal',
    derechos: 'Todos los derechos reservados.',
    hecho: 'Desarrollada en Colombia para Latinoamérica, el Caribe y Estados Unidos.',
  },
  titulos: {
    inicio: 'Sanora · Software clínico en la nube: historia clínica y gestión en una sola plataforma',
    modulos: 'Módulos y funciones · Sanora',
    planes: 'Planes · Sanora',
    migracion: 'Migración desde su sistema actual · Sanora',
    seguridad: 'Seguridad y normativa · Sanora',
    nosotros: 'Nosotros · Sanora',
    contacto: 'Solicitar demo · Sanora',
    gracias: 'Solicitud recibida · Sanora',
    privacidad: 'Aviso de privacidad y tratamiento de datos · Sanora',
    cookies: 'Política de cookies · Sanora',
    terminos: 'Términos de uso del sitio · Sanora',
  },
  descripciones: {
    inicio:
      'Sanora es un software clínico en la nube que une historia clínica, agenda, facturación, cartera y farmacia en una sola aplicación modular para consultorios, IPS y clínicas.',
    modulos:
      'Historia clínica, agenda, admisiones, contratación, facturación, cartera, contabilidad, cirugía, farmacia e inventario: los módulos de Sanora y lo que hace cada uno.',
    planes:
      'Planes de Sanora para consultorios, centros médicos, IPS ambulatorias y clínicas. Activa solo los módulos que tu institución necesita.',
    migracion:
      'Cambia a Sanora sin perder la historia clínica: exportación cifrada, verificación registro por registro y convivencia con tu sistema actual hasta el corte.',
    seguridad:
      'Cómo protege Sanora la información clínica: base de datos por institución, historia inalterable, registro de accesos y desarrollo conforme a la normativa de salud.',
    nosotros: 'Quiénes somos y qué principios guían el desarrollo de Sanora.',
    contacto: 'Solicita una demostración de Sanora para tu consultorio, IPS o clínica.',
    gracias: 'Recibimos tu solicitud de demostración de Sanora y te escribiremos pronto para agendarla.',
    privacidad: 'Aviso de privacidad y política de tratamiento de datos personales del sitio de Sanora.',
    cookies: 'El sitio de Sanora no usa cookies. Aquí explicamos por qué y qué datos técnicos se registran.',
    terminos: 'Condiciones de uso del sitio web de Sanora: alcance de la información, propiedad intelectual y ley aplicable.',
  },

  inicio: {
    antetitulo: 'Software clínico en la nube',
    titulo: 'La historia clínica y la gestión de tu institución, en una sola plataforma.',
    subtitulo:
      'Sanora une la atención, la agenda, la facturación, la cartera y la farmacia en una aplicación modular. Activas solo lo que necesitas y creces sin cambiar de sistema.',
    sellos: ['Nube en AWS', 'Módulos por plan', 'Base de datos propia por institución'],
    mercados: 'Para consultorios, IPS y clínicas de Latinoamérica, el Caribe y Estados Unidos.',
    pilaresTitulo: 'Una sola aplicación, no un rompecabezas',
    pilaresTexto:
      'Lo que el profesional registra en la consulta llega a la admisión, a los cargos y a la factura con las tarifas del contrato, sin volver a digitarlo.',
    pilares: [
      {
        icono: 'estetoscopio',
        titulo: 'Clínico',
        texto: 'Historia clínica con formularios propios, órdenes y fórmula, incapacidades, consentimientos, escalas, odontograma y kárdex.',
      },
      {
        icono: 'factura',
        titulo: 'Administrativo y financiero',
        texto: 'Agenda, admisiones, contratos y tarifas, facturación, cartera con glosas, caja y contabilidad con exportación al programa contable.',
      },
      {
        icono: 'quirofano',
        titulo: 'Quirúrgico y de suministros',
        texto: 'Programación de quirófanos, lista de cirugía segura, hoja de anestesia, farmacia con lotes y vencimientos, e inventario.',
      },
    ],
    difTitulo: 'Por qué Sanora',
    diferenciadores: [
      {
        icono: 'capas',
        titulo: 'Módulos que se encienden por plan',
        texto: 'Empiezas con lo esencial y agregas módulos cuando los necesitas. Apagar uno no borra nada: lo registrado se sigue consultando.',
      },
      {
        icono: 'candado',
        titulo: 'Historia inalterable',
        texto: 'Lo firmado no se modifica: se corrige con aclaraciones. Cada consulta a la historia queda en un registro de accesos.',
      },
      {
        icono: 'personas',
        titulo: 'Muchos profesionales a la vez',
        texto: 'Varios médicos, enfermeras y facturadores trabajan al mismo tiempo sin pisarse los cambios.',
      },
      {
        icono: 'flechas',
        titulo: 'Migración sin perder la historia',
        texto: 'Traemos la información de tu sistema actual y ambos pueden convivir mientras tu equipo se adapta.',
      },
      {
        icono: 'base',
        titulo: 'Tus datos, aparte',
        texto: 'Cada institución tiene su propia base de datos y sus propias credenciales, nunca mezcladas con las de otra.',
      },
      {
        icono: 'ayuda',
        titulo: 'Ayuda dentro de la aplicación',
        texto: 'Guías «¿Cómo hago…?» paso a paso que se buscan con la pregunta del usuario y se adaptan a sus permisos.',
      },
    ],
    interopTitulo: 'Interoperabilidad por país',
    interopTexto:
      'El núcleo clínico y administrativo funciona igual en cualquier país. Los conectores con las entidades de cada país se agregan como módulos.',
    paises: [
      {
        pais: 'Colombia',
        estado: 'Disponible',
        items: [
          'Resumen Digital de Atención (RDA) en FHIR, desarrollado conforme a la IHCE',
          'RIPS armados y validados con cada factura',
          'Factura electrónica en salud: integración con un proveedor tecnológico en curso',
        ],
      },
      {
        pais: 'Otros países',
        estado: 'Por proyecto',
        items: [
          'Historia clínica, agenda, facturación y cartera sin cambios',
          'Factura electrónica y reportes oficiales según la norma local',
          'Revisamos contigo los requisitos de tu país antes de empezar',
        ],
      },
    ],
    vistaTitulo: 'Diseñada para el ritmo de la consulta',
    vistaTexto:
      'Pantallas compactas que muestran lo importante sin desplazarse, búsqueda con el teclado y funcionamiento en el celular, la tableta y el computador.',
    vistas: [
      { titulo: 'Agenda del día', texto: 'Citas por profesional, llegada del paciente y estado de cada atención.' },
      { titulo: 'Historia clínica', texto: 'Formularios por especialidad, diagnósticos, antecedentes y firma.' },
      { titulo: 'Facturación', texto: 'Cargos de la atención con la tarifa del contrato y su factura.' },
    ],
    planesTitulo: 'Un plan para cada tamaño',
    planesTexto: 'Desde el profesional independiente hasta la clínica con quirófanos y farmacia.',
    verPlanes: 'Comparar planes',
    seguridadTitulo: 'La información clínica, protegida desde el diseño',
    seguridadTexto:
      'Permisos por rol, historia inalterable, registro de accesos y una base de datos por institución. Desarrollada conforme a la normativa colombiana de historia clínica y protección de datos.',
    verSeguridad: 'Ver seguridad y normativa',
    ctaTitulo: '¿Quieres ver Sanora con los procesos de tu institución?',
    ctaTexto: 'Te mostramos la aplicación en una sesión en línea y revisamos qué plan se ajusta a tu operación.',
  },

  modulos: {
    titulo: 'Módulos y funciones',
    subtitulo:
      'Cada módulo se activa por institución según su plan. Los que dependen de otros lo indican, y Sanora no deja activar uno sin lo que necesita.',
    areas: [
      {
        id: 'clinico',
        titulo: 'Clínico',
        modulos: [
          {
            nombre: 'Historia clínica',
            texto: 'Formularios configurables por especialidad, rutas de atención, diagnósticos, antecedentes, firma, aclaraciones, epicrisis, impresión y envío por correo.',
            componentes: ['Órdenes y fórmula', 'Incapacidades', 'Consentimientos', 'Adjuntos', 'Matrices y escalas', 'Kárdex hospitalario', 'Aval de firma para docencia', 'Informes'],
          },
          {
            nombre: 'Odontología',
            texto: 'Odontograma con hallazgos, plan de tratamiento y lo realizado.',
          },
          {
            nombre: 'Urgencias y triage',
            texto: 'Llegada sin cita, también del paciente sin identificar, triage con historial, lista en vivo y egreso con condición y destino.',
            estado: 'En construcción',
          },
          {
            nombre: 'Hospitalización',
            texto: 'Mapa de camas y censo, solicitud y asignación de cama, traslados, alta médica e indicadores.',
            estado: 'En construcción',
          },
        ],
      },
      {
        id: 'administrativo',
        titulo: 'Administrativo y financiero',
        modulos: [
          {
            nombre: 'Agenda',
            texto: 'Turnos, citas, agenda del día, «Mi agenda» del profesional, bloqueos y avisos de cita por correo.',
          },
          {
            nombre: 'Admisiones',
            texto: 'Ingresos, cargos de la atención, cuota moderadora y copago.',
          },
          {
            nombre: 'Contratación',
            texto: 'Pagadores, planes, contratos, manuales tarifarios y un simulador para saber cuánto vale un servicio antes de prestarlo.',
          },
          {
            nombre: 'Facturación',
            texto: 'Facturas y notas que salen del catálogo y del manual tarifario, numeraciones, contingencia y facturación por punto de atención.',
            componentes: ['Caja y tesorería', 'Varios puntos de facturación'],
          },
          {
            nombre: 'Cartera',
            texto: 'Radicación, recibos, glosas y devoluciones, cierre mensual y reportes.',
          },
          {
            nombre: 'Contabilidad',
            texto: 'Plan de cuentas, reglas contables, comprobantes y exportación al programa contable.',
            componentes: ['Honorarios'],
          },
        ],
      },
      {
        id: 'quirurgico',
        titulo: 'Quirúrgico y de suministros',
        modulos: [
          {
            nombre: 'Cirugía y anestesia',
            texto: 'Programación por sala con control de cruces, tiempos quirúrgicos, lista de cirugía segura de la OMS, hoja de anestesia, liquidación configurable e indicadores de quirófano.',
          },
          {
            nombre: 'Farmacia y dispensación',
            texto: 'Artículos con código de barras, entradas con lote y vencimiento, semáforo de vencimientos, dispensación ambulatoria, del kárdex y de cirugía con cargo a la cuenta, devoluciones y libro de control especial.',
          },
          {
            nombre: 'Inventario y compras',
            texto: 'Costo promedio ponderado, órdenes de compra con aprobación, traslados entre bodegas, inventario físico con conteo ciego y reposición sugerida por mínimos y máximos.',
          },
        ],
      },
      {
        id: 'plataforma',
        titulo: 'Base de la plataforma',
        modulos: [
          {
            nombre: 'Núcleo',
            texto: 'Usuarios, roles y permisos, institución y sedes, pacientes, catálogos y una lista guiada para dejar la institución lista para operar. Incluido siempre.',
          },
          {
            nombre: 'Ayuda interactiva',
            texto: 'Manual «¿Cómo hago…?» dentro de la aplicación, con guías paso a paso adaptadas a los permisos y al plan de cada usuario.',
          },
          {
            nombre: 'Migración y convivencia',
            texto: 'Traslado de la información desde el sistema anterior y convivencia de ambos mientras dura el cambio. Se presta como servicio.',
          },
        ],
      },
    ],
    requiere: 'Componentes que se activan aparte',
    enConstruccion: 'En construcción',
  },

  planes: {
    titulo: 'Planes',
    subtitulo:
      'Cuatro planes según el tamaño y la operación de tu institución. Todos parten de la misma aplicación, así que cambiar de plan no implica migrar.',
    destacado: 'Recomendado',
    lista: [
      {
        nombre: 'Consultorio',
        para: 'Profesional independiente o consultorio pequeño.',
        items: ['1 profesional y 1 sede', 'Agenda e historia clínica', 'Fórmula, incapacidades, consentimientos y adjuntos', 'Informes básicos', 'Facturación al particular y a terceros pagadores'],
      },
      {
        nombre: 'Centro médico',
        para: 'Grupo de profesionales que atiende particulares y prepagadas.',
        items: ['Hasta 5 profesionales incluidos', 'Todo lo del Consultorio', 'Matrices, escalas e informes', 'Agenda de varios profesionales y recepción', 'Contabilidad como adicional'],
      },
      {
        nombre: 'IPS ambulatoria',
        para: 'Institución de consulta externa que factura a aseguradoras.',
        items: ['Hasta 10 profesionales incluidos', 'Todo lo del Centro médico', 'Admisiones, contratos y tarifas por pagador', 'Cartera con radicación y glosas', 'Contabilidad con exportación'],
        destacado: true,
      },
      {
        nombre: 'Clínica',
        para: 'Institución con cirugía, farmacia, inventario y varias sedes.',
        items: ['Profesionales y sedes según el proyecto', 'Todo lo de la IPS ambulatoria', 'Cirugía y anestesia', 'Farmacia, inventario y compras', 'Kárdex, aval de firma y varios puntos de facturación'],
      },
    ],
    cotizar: 'Cotizar este plan',
    adicionalesTitulo: 'Adicionales para cualquier plan',
    adicionales: ['Odontología', 'Sedes adicionales', 'Ayuda interactiva', 'Migración desde el sistema anterior (pago único)', 'Capacitación y acompañamiento'],
    notasTitulo: 'Bueno saberlo',
    notas: [
      'El precio depende del plan, de los profesionales que atienden y de los adicionales. Te enviamos una cotización después de la demostración.',
      'En Colombia, la facturación electrónica y los RIPS van incluidos en todos los planes, sin límite de documentos. La integración con el proveedor tecnológico de facturación está en curso.',
      'Para otros países, la factura electrónica y los reportes oficiales se cotizan según la norma local.',
      'La historia clínica nunca se bloquea para consulta: su custodia es una obligación de la institución.',
    ],
  },

  migracion: {
    titulo: 'Cambia de sistema sin perder la historia',
    subtitulo:
      'La historia clínica es de la institución y debe conservarse por años. Por eso el cambio se diseña para que no se pierda nada y para que puedas repetirlo hasta estar seguro.',
    pasos: [
      { titulo: 'Diagnóstico', texto: 'Revisamos qué información tiene tu sistema actual y cómo se corresponde con Sanora.' },
      { titulo: 'Exportación cifrada', texto: 'La información sale en un archivo cifrado, con un consentimiento firmado por la institución.' },
      { titulo: 'Carga y verificación', texto: 'Cargamos los datos y comprobamos que cada registro llegó igual que en el origen.' },
      { titulo: 'Convivencia', texto: 'Ambos sistemas funcionan a la vez mientras tu equipo se adapta, cada área con un dueño claro.' },
      { titulo: 'Corte', texto: 'Cuando todo está verificado, Sanora queda como sistema principal.' },
    ],
    garantiasTitulo: 'Lo que cuidamos',
    garantias: [
      { titulo: 'Repetible', texto: 'La migración se puede ejecutar las veces que haga falta antes del corte, sin duplicar información.' },
      { titulo: 'Historia con su norma original', texto: 'Lo registrado antes se conserva con la clasificación con la que se creó. Las reglas nuevas solo aplican a lo nuevo.' },
      { titulo: 'Equivalencias trazables', texto: 'Cada paciente, atención y documento guarda la referencia a su identificador en el sistema anterior.' },
    ],
  },

  seguridad: {
    titulo: 'Seguridad y normativa',
    subtitulo:
      'La historia clínica es información sensible. Estas son las medidas que Sanora tiene hoy en la aplicación.',
    medidasTitulo: 'Medidas de seguridad',
    medidas: [
      { titulo: 'Base de datos por institución', texto: 'Cada institución tiene su propia base de datos y su propio usuario de acceso.' },
      { titulo: 'Historia inalterable', texto: 'Lo firmado no se puede modificar: se corrige con aclaraciones que quedan a la vista.' },
      { titulo: 'Registro de accesos', texto: 'Cada consulta a una historia queda en un registro que no se puede alterar desde la aplicación.' },
      { titulo: 'Permisos por rol', texto: 'Todo exige sesión y cada pantalla verifica en el servidor el permiso del usuario y el plan de la institución.' },
      { titulo: 'Protección de la aplicación web', texto: 'Política de seguridad de contenido estricta, protección contra falsificación de solicitudes y claves guardadas con derivación robusta.' },
      { titulo: 'Archivos verificados', texto: 'Los adjuntos se validan por su contenido real, no por su nombre. Los PDF enviados por correo van protegidos con clave.' },
      { titulo: 'Cifrado en tránsito', texto: 'Toda la comunicación viaja cifrada con TLS.' },
      { titulo: 'Infraestructura en AWS', texto: 'La aplicación corre en Amazon Web Services, en la región del este de Estados Unidos.' },
    ],
    normaTitulo: 'Desarrollada conforme a la normativa colombiana',
    normaTexto:
      'Sanora se desarrolla siguiendo la normativa de historia clínica, interoperabilidad, facturación en salud y protección de datos de Colombia:',
    normas: [
      'Ley 1581 de 2012 y Decreto 1377 de 2013: protección de datos personales',
      'Resolución 1995 de 1999: historia clínica',
      'Resolución 839 de 2017: conservación de la historia clínica',
      'Resolución 866 de 2021: datos clínicos para la interoperabilidad',
      'Ley 2015 de 2020: interoperabilidad de la historia clínica electrónica (IHCE)',
      'Resolución 2284 de 2023: RIPS',
      'Resolución 948 de 2026: facturación en salud',
    ],
    otrosTitulo: 'Otros países',
    otrosTexto:
      'Para instituciones fuera de Colombia revisamos, como parte del proyecto, la norma local de historia clínica y protección de datos, por ejemplo HIPAA en Estados Unidos, antes de acordar el alcance.',
    mejoraTitulo: 'Mejora continua',
    mejoraTexto:
      'Revisamos la aplicación con base en las guías de OWASP y mantenemos un plan de mejoras de seguridad que compartimos con nuestros clientes.',
  },

  nosotros: {
    titulo: 'Nosotros',
    subtitulo:
      'Sanora es un software clínico desarrollado en Colombia para instituciones de salud de Latinoamérica, el Caribe y Estados Unidos.',
    historiaTitulo: 'Por qué existe Sanora',
    historia: [
      'Las instituciones de salud suelen trabajar con un programa para la historia clínica, otro para facturar y hojas de cálculo para lo que falta. Cada paso de un sistema a otro es una oportunidad de error y una hora perdida.',
      'Sanora reúne la atención y la gestión en una sola aplicación moderna, en la nube, que la institución arma con los módulos que necesita.',
    ],
    principiosTitulo: 'Nuestros principios',
    principios: [
      { titulo: 'La historia es sagrada', texto: 'Nada de lo registrado se pierde ni se altera. Se conserva con su norma original.' },
      { titulo: 'Rápida siempre', texto: 'Cada pantalla se diseña para responder al instante, también con miles de pacientes y profesionales.' },
      { titulo: 'Sencilla de usar', texto: 'Menos pasos, menos clics y ayuda dentro de la aplicación.' },
      { titulo: 'Sin promesas de más', texto: 'Decimos lo que Sanora hace hoy y lo que está en construcción.' },
    ],
  },

  contacto: {
    titulo: 'Solicitar demo',
    subtitulo:
      'Cuéntanos sobre tu institución y te contactamos para agendar una demostración en línea de unos 45 minutos.',
    ventajas: ['Sesión en línea con la aplicación real y datos de ejemplo', 'Revisamos tus procesos y el plan que te sirve', 'Sin compromiso'],
    campos: {
      nombre: 'Nombre completo',
      correo: 'Correo electrónico',
      telefono: 'Teléfono o WhatsApp',
      institucion: 'Institución',
      pais: 'País',
      cargo: 'Cargo',
      tamano: 'Profesionales que atienden',
      mensaje: 'Qué te gustaría ver (opcional)',
      elegir: 'Elige una opción',
    },
    ejemplos: { correo: 'Ej.: nombre@institucion.com', telefono: 'Ej.: +57 300 000 0000' },
    tamanos: ['1', '2 a 5', '6 a 10', '11 a 50', 'Más de 50'],
    autorizacion:
      'Autorizo el tratamiento de mis datos personales para atender esta solicitud, según el aviso de privacidad.',
    verAviso: 'Leer el aviso de privacidad',
    comercial: 'Quiero recibir novedades de Sanora por correo (opcional).',
    obligatorio: 'Obligatorio',
    enviar: 'Enviar solicitud',
    enviando: 'Enviando…',
    errores: {
      requerido: 'Completa este campo.',
      correo: 'Escribe un correo válido, por ejemplo nombre@institucion.com.',
      autorizacion: 'Para enviar la solicitud necesitamos tu autorización.',
      general: 'No pudimos enviar la solicitud. Inténtalo de nuevo o escríbenos a',
    },
    paises: 'Latinoamérica, el Caribe y Estados Unidos',
  },

  gracias: {
    titulo: 'Recibimos tu solicitud',
    texto: 'Gracias por tu interés en Sanora. Te escribiremos en los próximos días hábiles para agendar la demostración.',
    volver: 'Volver al inicio',
  },

  noEncontrada: {
    titulo: 'No encontramos esta página',
    texto: 'Puede que la dirección haya cambiado. Vuelve al inicio para encontrar lo que buscas sobre Sanora.',
    volver: 'Ir al inicio',
  },
};

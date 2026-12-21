// Textos del sitio en español. Cada afirmación sale de lo que Sanora tiene construido (docs/negocio/planes-y-modulos.md,
// docs/SEGURIDAD.md, docs/PENDIENTES.md). Reglas: nada de «certificada» ni «cumple»: «desarrollada conforme a».
// Lo que está en construcción se dice así. Tono institucional y sobrio, trato de «usted», sin frases ingeniosas.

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
  ctaDemo: 'Solicitar demostración',
  ctaModulos: 'Conocer los módulos',
  pie: {
    lema: 'Software clínico en la nube para la atención y la gestión de instituciones de salud.',
    producto: 'Producto',
    empresa: 'Empresa',
    legal: 'Legal',
    derechos: 'Todos los derechos reservados.',
    hecho: 'Desarrollada en Colombia para Latinoamérica, el Caribe y Estados Unidos.',
  },
  titulos: {
    inicio: 'Sanora · Historia clínica y gestión institucional en una plataforma integrada',
    modulos: 'Módulos y funciones · Sanora',
    planes: 'Planes · Sanora',
    migracion: 'Migración desde su sistema actual · Sanora',
    seguridad: 'Seguridad y normativa · Sanora',
    nosotros: 'Nosotros · Sanora',
    contacto: 'Solicitar demostración · Sanora',
    gracias: 'Solicitud recibida · Sanora',
    privacidad: 'Aviso de privacidad y tratamiento de datos · Sanora',
    cookies: 'Política de cookies · Sanora',
    terminos: 'Términos de uso del sitio · Sanora',
  },
  descripciones: {
    inicio:
      'Sanora es un software clínico en la nube que integra historia clínica, agenda, facturación, cartera y farmacia para consultorios, IPS y clínicas.',
    modulos:
      'Módulos de Sanora: historia clínica, agenda, admisiones, contratación, facturación, cartera, contabilidad, cirugía, farmacia e inventario.',
    planes:
      'Planes de Sanora para consultorios, centros médicos, IPS ambulatorias y clínicas, con los módulos que cada institución requiere.',
    migracion:
      'Migración a Sanora con conservación íntegra de la historia clínica: exportación cifrada, verificación por registro y convivencia con el sistema actual hasta el corte.',
    seguridad:
      'Medidas de protección de la información clínica en Sanora: base de datos por institución, historia inalterable, registro de accesos y desarrollo conforme a la normativa de salud.',
    nosotros: 'Quiénes somos y qué principios orientan el desarrollo de Sanora.',
    contacto: 'Solicite una demostración de Sanora para su consultorio, IPS o clínica.',
    gracias: 'Hemos recibido su solicitud de demostración de Sanora. Nos comunicaremos con usted para programarla.',
    privacidad: 'Aviso de privacidad y política de tratamiento de datos personales del sitio de Sanora.',
    cookies: 'El sitio de Sanora no utiliza cookies. Se explica el motivo y qué datos técnicos se registran.',
    terminos: 'Condiciones de uso del sitio web de Sanora: alcance de la información, propiedad intelectual y ley aplicable.',
  },

  inicio: {
    antetitulo: 'Software clínico en la nube',
    titulo: 'Historia clínica y gestión institucional en una plataforma integrada.',
    subtitulo:
      'Sanora conecta la atención con la admisión, la facturación y la cartera. Su institución trabaja con información única, trazable y protegida, y amplía sus módulos a medida que crece.',
    sellos: ['Infraestructura en AWS', 'Módulos según el plan', 'Base de datos independiente por institución'],
    mercados: 'Para consultorios, IPS y clínicas de Latinoamérica, el Caribe y Estados Unidos.',
    pilaresTitulo: 'Una sola fuente de información',
    pilaresTexto:
      'Cada dato se registra una vez y acompaña al paciente de la consulta a la factura. Las tarifas pactadas en el contrato se aplican de forma automática.',
    pilares: [
      {
        icono: 'estetoscopio',
        titulo: 'Gestión clínica',
        texto: 'Historia clínica con formularios por especialidad, órdenes médicas, fórmulas, incapacidades y consentimientos, además de escalas de valoración, odontograma y kárdex.',
      },
      {
        icono: 'factura',
        titulo: 'Gestión administrativa y financiera',
        texto: 'Agenda, admisiones, contratos y tarifas por pagador, facturación, cartera con gestión de glosas, caja y contabilidad.',
      },
      {
        icono: 'quirofano',
        titulo: 'Gestión quirúrgica y de suministros',
        texto: 'Programación de salas de cirugía, lista de verificación de cirugía segura, registro de anestesia, farmacia con control de lotes y vencimientos, e inventario.',
      },
    ],
    difTitulo: 'Fundamentos de la plataforma',
    diferenciadores: [
      {
        icono: 'capas',
        titulo: 'Crecimiento modular',
        texto: 'La institución inicia con los módulos esenciales e incorpora otros cuando los requiere. Desactivar un módulo no elimina información: lo registrado permanece disponible para consulta.',
      },
      {
        icono: 'candado',
        titulo: 'Integridad de la historia clínica',
        texto: 'Los registros firmados no se modifican; se corrigen mediante aclaraciones visibles. Cada acceso a una historia queda registrado.',
      },
      {
        icono: 'personas',
        titulo: 'Trabajo simultáneo',
        texto: 'Médicos, personal de enfermería y facturadores trabajan al mismo tiempo sobre la misma información, sin que los cambios de uno sobrescriban los de otro.',
      },
      {
        icono: 'flechas',
        titulo: 'Migración controlada',
        texto: 'La información del sistema actual se traslada a Sanora y ambos sistemas pueden operar en paralelo durante la transición.',
      },
      {
        icono: 'base',
        titulo: 'Aislamiento de datos',
        texto: 'Cada institución dispone de una base de datos y credenciales propias. Su información no se comparte con otras instituciones.',
      },
      {
        icono: 'ayuda',
        titulo: 'Ayuda integrada',
        texto: 'Guías paso a paso dentro de la aplicación, que se consultan con una pregunta y se ajustan a los permisos de cada usuario.',
      },
    ],
    interopTitulo: 'Interoperabilidad por país',
    interopTexto:
      'Las funciones clínicas y administrativas son comunes a todos los países. La conexión con las entidades oficiales de cada país se incorpora como un módulo.',
    paises: [
      {
        pais: 'Colombia',
        estado: 'En validación con el Ministerio',
        items: [
          'Resumen Digital de Atención (RDA) de consulta en FHIR, listo para las pruebas de conformidad',
          'RIPS de consultas y procedimientos generados con cada factura; validación en el MUV en pruebas',
          'Factura electrónica en salud: integración con un proveedor tecnológico en curso',
        ],
      },
      {
        pais: 'Otros países',
        estado: 'Por proyecto',
        items: [
          'Historia clínica, agenda, facturación y cartera con las mismas funciones',
          'Factura electrónica y reportes oficiales según la norma local',
          'Revisión de los requisitos normativos del país antes de iniciar',
        ],
      },
    ],
    vistaTitulo: 'Diseñada para la operación diaria',
    vistaTexto:
      'Pantallas que presentan la información esencial sin desplazamientos, búsqueda desde el teclado y funcionamiento en computador, tableta y celular.',
    vistas: [
      { titulo: 'Agenda del día', texto: 'Citas por profesional, llegada del paciente y estado de cada atención.' },
      { titulo: 'Historia clínica', texto: 'Formularios por especialidad, diagnósticos, antecedentes y firma.' },
      { titulo: 'Facturación', texto: 'Cargos de la atención liquidados con la tarifa del contrato y su factura.' },
    ],
    planesTitulo: 'Planes según el tamaño de la institución',
    planesTexto: 'Desde el profesional independiente hasta la clínica con salas de cirugía y farmacia.',
    verPlanes: 'Comparar planes',
    seguridadTitulo: 'Protección de la información clínica desde el diseño',
    seguridadTexto:
      'Permisos por cargo, historia inalterable, registro de accesos y una base de datos por institución. Sanora se desarrolla conforme a la normativa colombiana de historia clínica y protección de datos personales.',
    verSeguridad: 'Ver seguridad y normativa',
    ctaTitulo: 'Conozca Sanora aplicada a los procesos de su institución',
    ctaTexto: 'Presentamos la aplicación en una sesión en línea y analizamos con usted el plan que corresponde a su operación.',
  },

  modulos: {
    titulo: 'Módulos y funciones',
    subtitulo:
      'Cada institución activa los módulos incluidos en su plan. Cuando un módulo depende de otro, así se indica, y Sanora no permite activarlo sin el módulo requerido.',
    areas: [
      {
        id: 'clinico',
        titulo: 'Gestión clínica',
        modulos: [
          {
            nombre: 'Historia clínica',
            texto: 'Formularios configurables por especialidad, rutas de atención, diagnósticos, antecedentes, firma, aclaraciones, epicrisis, impresión y envío por correo electrónico.',
            componentes: ['Órdenes y fórmula médica', 'Incapacidades', 'Consentimientos informados', 'Adjuntos', 'Escalas de valoración', 'Kárdex hospitalario', 'Aval de firma en docencia', 'Informes'],
          },
          {
            nombre: 'Odontología',
            texto: 'Odontograma con hallazgos, plan de tratamiento y registro de procedimientos realizados.',
          },
          {
            nombre: 'Urgencias y triage',
            texto: 'Ingreso sin cita, incluso de pacientes no identificados, clasificación de triage con antecedentes, lista de pacientes en tiempo real y egreso con condición y destino.',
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
        titulo: 'Gestión administrativa y financiera',
        modulos: [
          {
            nombre: 'Agenda',
            texto: 'Turnos, citas, agenda del día, agenda individual del profesional, bloqueos y recordatorios de cita por correo electrónico.',
          },
          {
            nombre: 'Admisiones',
            texto: 'Ingreso del paciente, cargos de la atención, cuota moderadora y copago.',
          },
          {
            nombre: 'Contratación',
            texto: 'Pagadores, planes, contratos y manuales tarifarios, con un simulador que calcula el valor de un servicio antes de prestarlo.',
          },
          {
            nombre: 'Facturación',
            texto: 'Facturas y notas liquidadas a partir del catálogo y del manual tarifario, numeraciones, contingencia y facturación por punto de atención.',
            componentes: ['Caja y tesorería', 'Múltiples puntos de facturación'],
          },
          {
            nombre: 'Cartera',
            texto: 'Radicación, recibos de caja, glosas y devoluciones, cierre mensual y reportes.',
          },
          {
            nombre: 'Contabilidad',
            texto: 'Plan de cuentas, reglas de contabilización, comprobantes y exportación al sistema contable.',
            componentes: ['Honorarios médicos'],
          },
        ],
      },
      {
        id: 'quirurgico',
        titulo: 'Gestión quirúrgica y de suministros',
        modulos: [
          {
            nombre: 'Cirugía y anestesia',
            texto: 'Programación por sala con validación de cruces de horario, registro de tiempos quirúrgicos, lista de verificación de cirugía segura de la OMS, registro de anestesia, liquidación configurable e indicadores de salas.',
          },
          {
            nombre: 'Farmacia y dispensación',
            texto: 'Artículos con código de barras, entradas con lote y fecha de vencimiento, alertas de vencimiento, dispensación ambulatoria, hospitalaria y quirúrgica con cargo a la cuenta del paciente, devoluciones y libro de medicamentos de control especial.',
          },
          {
            nombre: 'Inventario y compras',
            texto: 'Costo promedio ponderado, órdenes de compra con aprobación, traslados entre bodegas, toma física con conteo a ciegas y reposición sugerida por niveles mínimos y máximos.',
          },
        ],
      },
      {
        id: 'plataforma',
        titulo: 'Base de la plataforma',
        modulos: [
          {
            nombre: 'Núcleo',
            texto: 'Usuarios, cargos y permisos, institución y sedes, pacientes, catálogos y una lista guiada para la puesta en marcha. Incluido en todos los planes.',
          },
          {
            nombre: 'Ayuda interactiva',
            texto: 'Manual de uso dentro de la aplicación, con guías paso a paso ajustadas a los permisos y al plan de cada usuario.',
          },
          {
            nombre: 'Migración y convivencia',
            texto: 'Traslado de la información desde el sistema anterior y operación en paralelo de ambos sistemas durante la transición. Se presta como servicio.',
          },
        ],
      },
    ],
    requiere: 'Componentes que se activan por separado',
    enConstruccion: 'En construcción',
  },

  planes: {
    titulo: 'Planes',
    subtitulo:
      'Cuatro planes definidos según el tamaño y la operación de la institución. Todos funcionan sobre la misma aplicación, por lo que un cambio de plan no requiere migración.',
    destacado: 'Recomendado',
    lista: [
      {
        nombre: 'Consultorio',
        para: 'Profesional independiente o consultorio de baja complejidad.',
        items: ['1 profesional y 1 sede', 'Agenda e historia clínica', 'Fórmula, incapacidades, consentimientos y adjuntos', 'Informes básicos', 'Facturación a particulares y a terceros pagadores'],
      },
      {
        nombre: 'Centro médico',
        para: 'Grupo de profesionales que atiende pacientes particulares y de medicina prepagada.',
        items: ['Hasta 5 profesionales incluidos', 'Funciones del plan Consultorio', 'Escalas de valoración e informes', 'Agenda de varios profesionales y recepción', 'Contabilidad como adicional'],
      },
      {
        nombre: 'IPS ambulatoria',
        para: 'Institución de consulta externa que factura a entidades aseguradoras.',
        items: ['Hasta 10 profesionales incluidos', 'Funciones del plan Centro médico', 'Admisiones, contratos y tarifas por pagador', 'Cartera con radicación y glosas', 'Contabilidad con exportación'],
        destacado: true,
      },
      {
        nombre: 'Clínica',
        para: 'Institución con servicios quirúrgicos, farmacia, inventario y varias sedes.',
        items: ['Profesionales y sedes según el proyecto', 'Funciones del plan IPS ambulatoria', 'Cirugía y anestesia', 'Farmacia, inventario y compras', 'Kárdex, aval de firma y múltiples puntos de facturación'],
      },
    ],
    cotizar: 'Solicitar cotización',
    adicionalesTitulo: 'Servicios adicionales para cualquier plan',
    adicionales: ['Odontología', 'Sedes adicionales', 'Ayuda interactiva', 'Migración desde el sistema anterior (pago único)', 'Capacitación y acompañamiento'],
    notasTitulo: 'Condiciones generales',
    notas: [
      'El valor depende del plan, del número de profesionales que atienden y de los servicios adicionales. La cotización se envía después de la demostración.',
      'En Colombia, la factura electrónica y los RIPS están incluidos en todos los planes, sin límite de documentos. La integración con el proveedor tecnológico de facturación se encuentra en curso.',
      'En otros países, la factura electrónica y los reportes oficiales se cotizan según la norma local.',
      'La historia clínica permanece disponible para consulta en todo momento, ya que su custodia es una obligación de la institución.',
    ],
  },

  migracion: {
    titulo: 'Migración con conservación íntegra de la historia clínica',
    subtitulo:
      'La historia clínica pertenece a la institución y debe conservarse durante años. Por ello, el proceso de migración verifica, registro por registro, que la información coincida con el origen, y puede repetirse las veces que sea necesario antes del corte.',
    pasos: [
      { titulo: 'Diagnóstico', texto: 'Se analiza la información del sistema actual y su correspondencia con Sanora.' },
      { titulo: 'Exportación cifrada', texto: 'La información se extrae en un archivo cifrado, con un consentimiento firmado por la institución.' },
      { titulo: 'Carga y verificación', texto: 'Los datos se cargan y se verifica, registro por registro, que coincidan con el origen.' },
      { titulo: 'Convivencia', texto: 'Ambos sistemas operan en paralelo durante la transición, con un responsable definido para cada área.' },
      { titulo: 'Corte', texto: 'Una vez verificada la información, Sanora se convierte en el sistema principal.' },
    ],
    garantiasTitulo: 'Garantías del proceso',
    garantias: [
      { titulo: 'Proceso repetible', texto: 'La migración puede ejecutarse varias veces antes del corte sin duplicar información.' },
      { titulo: 'Conservación de la norma original', texto: 'Los registros anteriores conservan la clasificación con la que fueron creados. Las reglas vigentes se aplican solo a los registros nuevos.' },
      { titulo: 'Trazabilidad', texto: 'Cada paciente, atención y documento conserva la referencia a su identificador en el sistema anterior.' },
    ],
  },

  seguridad: {
    titulo: 'Seguridad y normativa',
    subtitulo:
      'La historia clínica es información sensible. Estas son las medidas de protección vigentes en Sanora.',
    medidasTitulo: 'Medidas de seguridad',
    medidas: [
      { titulo: 'Base de datos por institución', texto: 'Cada institución dispone de una base de datos y un usuario de acceso propios.' },
      { titulo: 'Historia inalterable', texto: 'Los registros firmados no pueden modificarse; se corrigen mediante aclaraciones visibles.' },
      { titulo: 'Registro de accesos', texto: 'Cada consulta a una historia clínica queda registrada, y ese registro no puede alterarse desde la aplicación.' },
      { titulo: 'Permisos por cargo', texto: 'Todo acceso requiere inicio de sesión, y el servidor valida en cada pantalla los permisos del usuario y el plan de la institución.' },
      { titulo: 'Protección de la aplicación web', texto: 'Política estricta de seguridad de contenido, protección contra falsificación de solicitudes y almacenamiento de contraseñas mediante algoritmos de derivación seguros.' },
      { titulo: 'Validación de archivos', texto: 'Los adjuntos se validan por su contenido real y no por su nombre. Los PDF enviados por correo electrónico se protegen con contraseña.' },
      { titulo: 'Cifrado en tránsito', texto: 'Las comunicaciones con el navegador se cifran con TLS.' },
      { titulo: 'Infraestructura en AWS', texto: 'La aplicación opera en Amazon Web Services, en la región del este de Estados Unidos.' },
    ],
    normaTitulo: 'Desarrollada conforme a la normativa colombiana',
    normaTexto:
      'Sanora se desarrolla conforme a la normativa colombiana de historia clínica, interoperabilidad, facturación en salud y protección de datos personales:',
    normas: [
      'Ley 1581 de 2012 y Decreto 1377 de 2013: protección de datos personales',
      'Resolución 1995 de 1999: historia clínica',
      'Resolución 839 de 2017: conservación de la historia clínica',
      'Resolución 866 de 2021: datos clínicos para la interoperabilidad',
      'Ley 2015 de 2020: interoperabilidad de la historia clínica electrónica (IHCE)',
      'Resolución 2284 de 2023: soportes de cobro, glosas y devoluciones',
      'Resolución 948 de 2026: RIPS y facturación en salud',
    ],
    otrosTitulo: 'Otros países',
    otrosTexto:
      'Para instituciones fuera de Colombia, la revisión de la norma local de historia clínica y protección de datos, como HIPAA en Estados Unidos, forma parte del proyecto y se realiza antes de acordar el alcance.',
    mejoraTitulo: 'Mejora continua',
    mejoraTexto:
      'La aplicación se revisa con base en las guías de OWASP, y mantenemos un plan de mejoras de seguridad que compartimos con nuestros clientes.',
  },

  nosotros: {
    titulo: 'Nosotros',
    subtitulo:
      'Sanora es un software clínico desarrollado en Colombia para instituciones de salud de Latinoamérica, el Caribe y Estados Unidos.',
    historiaTitulo: 'Propósito',
    historia: [
      'Muchas instituciones de salud operan con un sistema para la historia clínica, otro para la facturación y hojas de cálculo para los procesos restantes. Cada traslado de información entre sistemas representa tiempo y riesgo de error.',
      'Sanora integra la atención y la gestión en una sola aplicación en la nube, que cada institución configura con los módulos que requiere.',
    ],
    principiosTitulo: 'Principios',
    principios: [
      { titulo: 'Integridad de la historia', texto: 'Cada registro se conserva y no se modifica desde la aplicación, con la norma con la que fue creado.' },
      { titulo: 'Rendimiento', texto: 'Cada pantalla se diseña para responder de inmediato, incluso con miles de pacientes y profesionales.' },
      { titulo: 'Facilidad de uso', texto: 'Procesos con menos pasos y ayuda disponible dentro de la aplicación.' },
      { titulo: 'Transparencia', texto: 'Informamos con precisión qué funciones están disponibles y cuáles se encuentran en construcción.' },
    ],
  },

  contacto: {
    titulo: 'Solicitar demostración',
    subtitulo:
      'Comparta con nosotros la información de su institución y nos comunicaremos con usted para programar una demostración en línea de aproximadamente 45 minutos.',
    ventajas: ['Sesión en línea con la aplicación y datos de ejemplo', 'Análisis de sus procesos y del plan adecuado', 'Sin compromiso'],
    campos: {
      nombre: 'Nombre completo',
      correo: 'Correo electrónico',
      telefono: 'Teléfono o WhatsApp',
      institucion: 'Institución',
      pais: 'País',
      cargo: 'Cargo',
      tamano: 'Profesionales que atienden',
      mensaje: 'Temas de interés (opcional)',
      elegir: 'Seleccione una opción',
    },
    ejemplos: { correo: 'Ej.: nombre@institucion.com', telefono: 'Ej.: +57 300 000 0000' },
    tamanos: ['1', '2 a 5', '6 a 10', '11 a 50', 'Más de 50'],
    autorizacion:
      'Autorizo el tratamiento de mis datos personales para atender esta solicitud, según el aviso de privacidad.',
    verAviso: 'Leer el aviso de privacidad',
    comercial: 'Deseo recibir información de Sanora por correo electrónico (opcional).',
    obligatorio: 'Obligatorio',
    enviar: 'Enviar solicitud',
    enviando: 'Enviando…',
    errores: {
      requerido: 'Complete este campo.',
      correo: 'Ingrese un correo válido, por ejemplo nombre@institucion.com.',
      autorizacion: 'Para enviar la solicitud se requiere su autorización.',
      general: 'No fue posible enviar la solicitud. Intente de nuevo o escríbanos a',
    },
    paises: 'Latinoamérica, el Caribe y Estados Unidos',
  },

  gracias: {
    titulo: 'Solicitud recibida',
    texto: 'Gracias por su interés en Sanora. Nos comunicaremos con usted en los próximos días hábiles para programar la demostración.',
    volver: 'Volver al inicio',
  },

  noEncontrada: {
    titulo: 'Página no encontrada',
    texto: 'Es posible que la dirección haya cambiado. Puede volver al inicio para continuar.',
    volver: 'Ir al inicio',
  },
};

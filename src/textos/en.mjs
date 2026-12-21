// English copy. Same rules as the Spanish copy: no "certified" or "compliant" claims, and what is still being built
// is labeled as such. Institutional, measured tone for US and Caribbean readers; adapted, not translated word for word.

export default {
  idioma: 'en',
  locale: 'en_US',
  nombreIdioma: 'English',
  otroIdioma: 'Español',
  saltar: 'Skip to content',
  menu: 'Menu',
  cerrar: 'Close',
  nav: {
    modulos: 'Modules',
    planes: 'Plans',
    migracion: 'Migration',
    seguridad: 'Security',
    nosotros: 'About',
  },
  ctaDemo: 'Request a demo',
  ctaModulos: 'See modules',
  pie: {
    lema: 'Cloud clinical software for patient care and the management of healthcare organizations.',
    producto: 'Product',
    empresa: 'Company',
    legal: 'Legal',
    derechos: 'All rights reserved.',
    hecho: 'Built in Colombia for Latin America, the Caribbean and the United States.',
  },
  titulos: {
    inicio: 'Sanora · Health records and operations management on one integrated platform',
    modulos: 'Modules and features · Sanora',
    planes: 'Plans · Sanora',
    migracion: 'Migrating from your current system · Sanora',
    seguridad: 'Security and regulations · Sanora',
    nosotros: 'About · Sanora',
    contacto: 'Request a demo · Sanora',
    gracias: 'Request received · Sanora',
    privacidad: 'Privacy notice and data processing policy · Sanora',
    cookies: 'Cookie policy · Sanora',
    terminos: 'Website terms of use · Sanora',
  },
  descripciones: {
    inicio:
      'Sanora is cloud clinical software that integrates health records, scheduling, billing, receivables and pharmacy for practices, outpatient centers and hospitals.',
    modulos:
      'Sanora modules: health records, scheduling, admissions, payer contracts, billing, receivables, accounting, surgery, pharmacy and inventory.',
    planes:
      'Sanora plans for solo practices, medical groups, outpatient centers and hospitals. Turn on only the modules your organization needs.',
    migracion:
      'Move to Sanora without losing patient history: encrypted export, record-by-record verification and side-by-side operation with your current system until cutover.',
    seguridad:
      'How Sanora protects clinical information: a separate database per organization, tamper-proof records, access logs and development aligned with health regulations.',
    nosotros: 'Who we are and the principles behind Sanora, cloud clinical software built in Colombia.',
    contacto: 'Request a Sanora demo for your practice, outpatient center or hospital.',
    gracias: 'We received your Sanora demo request and will contact you to schedule it.',
    privacidad: 'Privacy notice and personal data processing policy for the Sanora website.',
    cookies: 'The Sanora website does not use cookies. Here is why, and what technical data is logged.',
    terminos: 'Terms of use for the Sanora website: scope of the information, intellectual property and governing law.',
  },

  inicio: {
    antetitulo: 'Cloud clinical software',
    titulo: 'Health records and operations management on one integrated platform.',
    subtitulo:
      'Sanora connects patient care with admissions, billing and receivables. Your organization works from a single, traceable and protected source of information, and adds modules as it grows.',
    sellos: ['AWS infrastructure', 'Modules by plan', 'Dedicated database per organization'],
    mercados: 'For practices, outpatient centers and hospitals across Latin America, the Caribbean and the United States.',
    pilaresTitulo: 'A single source of information',
    pilaresTexto:
      'Each data point is entered once and follows the patient from the visit to the invoice. Contracted rates are applied automatically.',
    pilares: [
      {
        icono: 'estetoscopio',
        titulo: 'Clinical management',
        texto: 'Health records with specialty forms, medical orders, prescriptions, work notes and consents, along with clinical scales, dental charting and a medication administration record.',
      },
      {
        icono: 'factura',
        titulo: 'Administrative and financial management',
        texto: 'Scheduling, admissions, payer contracts and fee schedules, billing, receivables with denial management, cash desk and accounting.',
      },
      {
        icono: 'quirofano',
        titulo: 'Surgical and supply management',
        texto: 'Operating room scheduling, surgical safety checklist, anesthesia record, pharmacy with lot and expiration control, and inventory.',
      },
    ],
    difTitulo: 'Platform principles',
    diferenciadores: [
      {
        icono: 'capas',
        titulo: 'Modular growth',
        texto: 'Organizations start with the essential modules and add others as needed. Deactivating a module deletes no information: existing records remain available.',
      },
      {
        icono: 'candado',
        titulo: 'Health record integrity',
        texto: 'Signed entries cannot be modified; they are corrected through visible clarification notes. Every chart access is logged.',
      },
      {
        icono: 'personas',
        titulo: 'Concurrent work',
        texto: 'Physicians, nursing staff and billing personnel work on the same information at the same time without overwriting one another’s changes.',
      },
      {
        icono: 'flechas',
        titulo: 'Controlled migration',
        texto: 'Data from the current system is transferred to Sanora, and both systems can operate in parallel during the transition.',
      },
      {
        icono: 'base',
        titulo: 'Data isolation',
        texto: 'Each organization has its own database and credentials. Its information is not shared with other organizations.',
      },
      {
        icono: 'ayuda',
        titulo: 'Built-in help',
        texto: 'Step-by-step guides within the application, searchable by question and tailored to each user’s permissions.',
      },
    ],
    interopTitulo: 'Interoperability by country',
    interopTexto:
      'Clinical and administrative functions are common to every country. Connections to each country’s government agencies are added as modules.',
    paises: [
      {
        pais: 'Colombia',
        estado: 'Under validation with the Ministry',
        items: [
          'Digital Care Summary (RDA) for outpatient visits in FHIR, ready for conformance testing',
          'RIPS service records for visits and procedures generated with every invoice; validation with the Ministry validator (MUV) in testing',
          'Health e-invoicing: integration with a technology provider in progress',
        ],
      },
      {
        pais: 'Other countries',
        estado: 'Per project',
        items: [
          'Health records, scheduling, billing and receivables with the same functions',
          'E-invoicing and official reporting according to local rules',
          'Review of the country’s regulatory requirements before the project begins',
        ],
      },
    ],
    vistaTitulo: 'Designed for daily operations',
    vistaTexto:
      'Screens that present essential information without scrolling, keyboard search, and support for desktop, tablet and phone.',
    vistas: [
      { titulo: 'Today’s schedule', texto: 'Appointments by clinician, patient arrival and the status of each visit.' },
      { titulo: 'Health record', texto: 'Specialty forms, diagnoses, history and signature.' },
      { titulo: 'Billing', texto: 'Visit charges priced at the contract rate and their invoice.' },
    ],
    planesTitulo: 'Plans by organization size',
    planesTexto: 'From the solo practitioner to the hospital with operating rooms and a pharmacy.',
    verPlanes: 'Compare plans',
    seguridadTitulo: 'Clinical information, protected by design',
    seguridadTexto:
      'Role-based permissions, tamper-proof records, access logs and a dedicated database per organization. Sanora is developed in line with Colombian health record and personal data protection regulations.',
    verSeguridad: 'See security and regulations',
    ctaTitulo: 'See Sanora applied to your organization’s processes',
    ctaTexto: 'We present the application in an online session and review with you the plan that corresponds to your operation.',
  },

  modulos: {
    titulo: 'Modules and features',
    subtitulo:
      'Each organization activates the modules included in its plan. When a module depends on another, this is indicated, and Sanora does not allow it to be activated without the required module.',
    areas: [
      {
        id: 'clinico',
        titulo: 'Clinical management',
        modulos: [
          {
            nombre: 'Health records',
            texto: 'Configurable forms by specialty, care pathways, diagnoses, history, signature, clarification notes, discharge summary, printing and email delivery.',
            componentes: ['Orders and prescriptions', 'Work and school notes', 'Consents', 'Attachments', 'Clinical scales and assessments', 'Inpatient medication record', 'Co-signature in teaching settings', 'Reports'],
          },
          {
            nombre: 'Dentistry',
            texto: 'Dental chart with findings, treatment plan and record of completed procedures.',
          },
          {
            nombre: 'Emergency and triage',
            texto: 'Walk-in arrivals, including unidentified patients, triage with prior history, a real-time patient list and discharge with condition and disposition.',
            estado: 'In development',
          },
          {
            nombre: 'Inpatient care',
            texto: 'Bed map and census, bed requests and assignment, transfers, medical discharge and indicators.',
            estado: 'In development',
          },
        ],
      },
      {
        id: 'administrativo',
        titulo: 'Administrative and financial management',
        modulos: [
          {
            nombre: 'Scheduling',
            texto: 'Shifts, appointments, today’s schedule, individual clinician schedules, blocked time and email appointment reminders.',
          },
          {
            nombre: 'Admissions',
            texto: 'Patient intake, visit charges, copays and cost sharing.',
          },
          {
            nombre: 'Payer contracts',
            texto: 'Payers, plans, contracts and fee schedules, with a simulator that calculates the price of a service before it is delivered.',
          },
          {
            nombre: 'Billing',
            texto: 'Invoices and credit notes priced from the catalog and the fee schedule, numbering ranges, contingency mode and billing by point of service.',
            componentes: ['Cash desk and treasury', 'Multiple billing points'],
          },
          {
            nombre: 'Accounts receivable',
            texto: 'Claim submission, payment receipts, denials and returns, month-end close and reports.',
          },
          {
            nombre: 'Accounting',
            texto: 'Chart of accounts, posting rules, journal entries and export to the accounting system.',
            componentes: ['Professional fees'],
          },
        ],
      },
      {
        id: 'quirurgico',
        titulo: 'Surgical and supply management',
        modulos: [
          {
            nombre: 'Surgery and anesthesia',
            texto: 'Room-by-room scheduling with conflict validation, surgical time tracking, the WHO surgical safety checklist, anesthesia record, configurable case pricing and OR indicators.',
          },
          {
            nombre: 'Pharmacy and dispensing',
            texto: 'Barcoded items, receiving with lot and expiration date, expiration alerts, outpatient, inpatient and surgical dispensing charged to the patient account, returns and controlled substance log.',
          },
          {
            nombre: 'Inventory and purchasing',
            texto: 'Weighted average cost, purchase orders with approval, warehouse transfers, blind physical counts and suggested replenishment based on minimum and maximum levels.',
          },
        ],
      },
      {
        id: 'plataforma',
        titulo: 'Platform foundation',
        modulos: [
          {
            nombre: 'Core',
            texto: 'Users, roles and permissions, organization and sites, patients and catalogs, with a guided go-live checklist. Included in every plan.',
          },
          {
            nombre: 'Interactive help',
            texto: 'An in-app user manual with step-by-step guides tailored to each user’s permissions and plan.',
          },
          {
            nombre: 'Migration and coexistence',
            texto: 'Data transfer from the previous system and parallel operation of both systems during the transition. Delivered as a service.',
          },
        ],
      },
    ],
    requiere: 'Components activated separately',
    enConstruccion: 'In development',
  },

  planes: {
    titulo: 'Plans',
    subtitulo:
      'Four plans based on the size and operation of your organization. They all run on the same application, so changing plans never means migrating.',
    destacado: 'Recommended',
    lista: [
      {
        nombre: 'Practice',
        para: 'Solo practitioner or small practice.',
        items: ['1 clinician and 1 site', 'Scheduling and health records', 'Prescriptions, work notes, consents and attachments', 'Basic reports', 'Billing to patients and third-party payers'],
      },
      {
        nombre: 'Medical group',
        para: 'Group of clinicians serving self-pay and privately insured patients.',
        items: ['Up to 5 clinicians included', 'Everything in Practice', 'Clinical scales, assessments and reports', 'Multi-clinician scheduling and front desk', 'Accounting as an add-on'],
      },
      {
        nombre: 'Outpatient center',
        para: 'Outpatient organization that bills insurers.',
        items: ['Up to 10 clinicians included', 'Everything in Medical group', 'Admissions, contracts and fee schedules by payer', 'Receivables with claim submission and denials', 'Accounting with export'],
        destacado: true,
      },
      {
        nombre: 'Hospital',
        para: 'Organization with surgical services, pharmacy, inventory and multiple sites.',
        items: ['Clinicians and sites per project', 'Everything in Outpatient center', 'Surgery and anesthesia', 'Pharmacy, inventory and purchasing', 'Medication record, co-signature and multiple billing points'],
      },
    ],
    cotizar: 'Request a quote',
    adicionalesTitulo: 'Additional services for any plan',
    adicionales: ['Dentistry', 'Additional sites', 'Interactive help', 'Migration from your previous system (one-time fee)', 'Training and onboarding support'],
    notasTitulo: 'General terms',
    notas: [
      'Pricing depends on the plan, the number of clinicians seeing patients and the additional services. A quote is provided after the demonstration.',
      'In Colombia, e-invoicing and RIPS are included in every plan, with no document limit. Integration with the e-invoicing provider is in progress.',
      'In other countries, e-invoicing and official reporting are quoted according to local rules.',
      'Health records remain available for viewing at all times, as their retention is the organization’s legal obligation.',
    ],
  },

  migracion: {
    titulo: 'Migration with full preservation of patient history',
    subtitulo:
      'Health records belong to the organization and must be retained for years. The migration process therefore verifies, record by record, that the information matches the source, and it can be repeated as many times as needed before cutover.',
    pasos: [
      { titulo: 'Assessment', texto: 'The data in the current system and its mapping to Sanora are analyzed.' },
      { titulo: 'Encrypted export', texto: 'Data is extracted in an encrypted file, with a consent signed by the organization.' },
      { titulo: 'Load and verify', texto: 'Data is loaded and verified, record by record, against the source.' },
      { titulo: 'Side by side', texto: 'Both systems operate in parallel during the transition, with a defined owner for each area.' },
      { titulo: 'Cutover', texto: 'Once the data is verified, Sanora becomes the primary system.' },
    ],
    garantiasTitulo: 'Process guarantees',
    garantias: [
      { titulo: 'Repeatable process', texto: 'The migration can be run several times before cutover without duplicating data.' },
      { titulo: 'Original rules preserved', texto: 'Past records keep the classification they were created with. New rules apply only to new records.' },
      { titulo: 'Traceability', texto: 'Every patient, visit and document keeps a reference to its identifier in the previous system.' },
    ],
  },

  seguridad: {
    titulo: 'Security and regulations',
    subtitulo:
      'Health records are sensitive information. These are the safeguards currently in place in Sanora.',
    medidasTitulo: 'Security safeguards',
    medidas: [
      { titulo: 'A database per organization', texto: 'Each organization has its own database and its own access account.' },
      { titulo: 'Tamper-proof records', texto: 'Signed entries cannot be modified; they are corrected through visible clarification notes.' },
      { titulo: 'Access log', texto: 'Every chart access is logged, and the log cannot be altered from the application.' },
      { titulo: 'Role-based permissions', texto: 'All access requires sign-in, and the server validates the user’s permissions and the organization’s plan on every screen.' },
      { titulo: 'Web application protection', texto: 'Strict content security policy, cross-site request forgery protection and password storage using secure key derivation algorithms.' },
      { titulo: 'Verified files', texto: 'Attachments are validated by their actual content, not their name. PDFs sent by email are password-protected.' },
      { titulo: 'Encryption in transit', texto: 'Communications with the browser are encrypted with TLS.' },
      { titulo: 'AWS infrastructure', texto: 'The application runs on Amazon Web Services, in the US East region.' },
    ],
    normaTitulo: 'Developed in line with Colombian regulations',
    normaTexto:
      'Sanora is developed following Colombia’s regulations on health records, interoperability, health billing and data protection:',
    normas: [
      'Law 1581 of 2012 and Decree 1377 of 2013: personal data protection',
      'Resolution 1995 of 1999: health records',
      'Resolution 839 of 2017: health record retention',
      'Resolution 866 of 2021: clinical data for interoperability',
      'Law 2015 of 2020: electronic health record interoperability (IHCE)',
      'Resolution 2284 of 2023: billing support documents, claim denials and returns',
      'Resolution 948 of 2026: RIPS service records and health billing',
    ],
    otrosTitulo: 'Other countries',
    otrosTexto:
      'For organizations outside Colombia, a review of local health record and data protection rules, such as HIPAA in the United States, is part of the project and takes place before scope is agreed.',
    mejoraTitulo: 'Continuous improvement',
    mejoraTexto:
      'We review the application against OWASP guidance and keep a security improvement plan that we share with our customers.',
  },

  nosotros: {
    titulo: 'About',
    subtitulo:
      'Sanora is clinical software built in Colombia for healthcare organizations in Latin America, the Caribbean and the United States.',
    historiaTitulo: 'Purpose',
    historia: [
      'Many healthcare organizations operate with one system for health records, another for billing and spreadsheets for the remaining processes. Every transfer of information between systems costs time and introduces risk of error.',
      'Sanora brings care and operations together in one modern cloud application that each organization configures with the modules it requires.',
    ],
    principiosTitulo: 'Principles',
    principios: [
      { titulo: 'Record integrity', texto: 'Each record is retained and cannot be modified from the application, under the rules in effect when it was created.' },
      { titulo: 'Performance', texto: 'Every screen is designed to respond immediately, even with thousands of patients and clinicians.' },
      { titulo: 'Ease of use', texto: 'Processes with fewer steps and help available within the application.' },
      { titulo: 'Transparency', texto: 'We state precisely which features are available and which are in development.' },
    ],
  },

  contacto: {
    titulo: 'Request a demo',
    subtitulo:
      'Share your organization’s details and we will contact you to schedule an online demonstration of approximately 45 minutes.',
    ventajas: ['Online session with the application and sample data', 'Review of your processes and the appropriate plan', 'No commitment'],
    campos: {
      nombre: 'Full name',
      correo: 'Email',
      telefono: 'Phone or WhatsApp',
      institucion: 'Organization',
      pais: 'Country',
      cargo: 'Role',
      tamano: 'Clinicians seeing patients',
      mensaje: 'Topics of interest (optional)',
      elegir: 'Choose an option',
    },
    ejemplos: { correo: 'E.g.: name@organization.com', telefono: 'E.g.: +1 000 000 0000' },
    tamanos: ['1', '2 to 5', '6 to 10', '11 to 50', 'More than 50'],
    autorizacion:
      'I authorize the processing of my personal data to handle this request, as described in the privacy notice.',
    verAviso: 'Read the privacy notice',
    comercial: 'I would like to receive Sanora news by email (optional).',
    obligatorio: 'Required',
    enviar: 'Send request',
    enviando: 'Sending…',
    errores: {
      requerido: 'Please fill in this field.',
      correo: 'Enter a valid email, for example name@organization.com.',
      autorizacion: 'We need your authorization to send the request.',
      general: 'Your request could not be sent. Please try again or write to us at',
    },
    paises: 'Latin America, the Caribbean and the United States',
  },

  gracias: {
    titulo: 'Request received',
    texto: 'Thank you for your interest in Sanora. We will contact you within the next few business days to schedule the demonstration.',
    volver: 'Back to home',
  },

  noEncontrada: {
    titulo: 'Page not found',
    texto: 'The address may have changed. You can return to the home page to continue.',
    volver: 'Go to home',
  },
};

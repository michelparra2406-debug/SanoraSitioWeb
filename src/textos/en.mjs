// English copy. Same rules as the Spanish copy: no "certified" or "compliant" claims, and what is still being built
// is labeled as such.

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
    lema: 'Cloud clinical software: electronic health records and practice management in one platform.',
    producto: 'Product',
    empresa: 'Company',
    legal: 'Legal',
    derechos: 'All rights reserved.',
    hecho: 'Built in Colombia for Latin America, the Caribbean and the United States.',
  },
  titulos: {
    inicio: 'Sanora · Cloud clinical software: health records and practice management in one platform',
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
      'Sanora is cloud clinical software that brings health records, scheduling, billing, accounts receivable and pharmacy together in one modular application for practices, outpatient centers and hospitals.',
    modulos:
      'Health records, scheduling, admissions, payer contracts, billing, accounts receivable, accounting, surgery, pharmacy and inventory: Sanora modules and what each one does.',
    planes:
      'Sanora plans for solo practices, medical groups, outpatient centers and hospitals. Turn on only the modules your organization needs.',
    migracion:
      'Move to Sanora without losing patient history: encrypted export, record-by-record verification and side-by-side operation with your current system until cutover.',
    seguridad:
      'How Sanora protects clinical information: a separate database per organization, tamper-proof records, access logs and development aligned with health regulations.',
    nosotros: 'Who we are and the principles behind Sanora, cloud clinical software built in Colombia.',
    contacto: 'Request a Sanora demo for your practice, outpatient center or hospital.',
    gracias: 'We received your Sanora demo request and will write to you soon to schedule it.',
    privacidad: 'Privacy notice and personal data processing policy for the Sanora website.',
    cookies: 'The Sanora website does not use cookies. Here is why, and what technical data is logged.',
    terminos: 'Terms of use for the Sanora website: scope of the information, intellectual property and governing law.',
  },

  inicio: {
    antetitulo: 'Cloud clinical software',
    titulo: 'Your health records and your operations, in one platform.',
    subtitulo:
      'Sanora brings care, scheduling, billing, accounts receivable and pharmacy together in one modular application. Turn on only what you need and grow without switching systems.',
    sellos: ['Runs on AWS', 'Modules by plan', 'A separate database per organization'],
    mercados: 'For practices, outpatient centers and hospitals across Latin America, the Caribbean and the United States.',
    pilaresTitulo: 'One application, not a patchwork',
    pilaresTexto:
      'What the clinician documents during the visit flows into admission, charges and the invoice with the contract rates, with no re-typing.',
    pilares: [
      {
        icono: 'estetoscopio',
        titulo: 'Clinical',
        texto: 'Health records with your own forms, orders and prescriptions, sick leave, consents, clinical scales, dental chart and medication administration record.',
      },
      {
        icono: 'factura',
        titulo: 'Administrative and financial',
        texto: 'Scheduling, admissions, payer contracts and fee schedules, billing, accounts receivable with denials, cash desk and accounting export.',
      },
      {
        icono: 'quirofano',
        titulo: 'Surgery and supplies',
        texto: 'Operating room scheduling, surgical safety checklist, anesthesia record, pharmacy with lots and expiry dates, and inventory.',
      },
    ],
    difTitulo: 'Why Sanora',
    diferenciadores: [
      {
        icono: 'capas',
        titulo: 'Modules you turn on by plan',
        texto: 'Start with the essentials and add modules when you need them. Turning one off deletes nothing: records stay available.',
      },
      {
        icono: 'candado',
        titulo: 'Tamper-proof records',
        texto: 'Signed notes cannot be changed; they are corrected with clarification notes. Every chart access is logged.',
      },
      {
        icono: 'personas',
        titulo: 'Many clinicians at once',
        texto: 'Physicians, nurses and billing staff work at the same time without overwriting each other.',
      },
      {
        icono: 'flechas',
        titulo: 'Migrate without losing history',
        texto: 'We bring over the data from your current system, and both can run side by side while your team adapts.',
      },
      {
        icono: 'base',
        titulo: 'Your data, kept apart',
        texto: 'Each organization has its own database and its own credentials, never mixed with anyone else’s.',
      },
      {
        icono: 'ayuda',
        titulo: 'Help inside the app',
        texto: 'Step-by-step "How do I…?" guides, searchable by question and tailored to each user’s permissions.',
      },
    ],
    interopTitulo: 'Interoperability by country',
    interopTexto:
      'The clinical and administrative core works the same in every country. Connectors to each country’s agencies are added as modules.',
    paises: [
      {
        pais: 'Colombia',
        estado: 'Available',
        items: [
          'Digital Care Summary (RDA) in FHIR, developed in line with the national EHR interoperability framework (IHCE)',
          'RIPS service records built and validated with every invoice',
          'Health e-invoicing: integration with an authorized provider in progress',
        ],
      },
      {
        pais: 'Other countries',
        estado: 'Per project',
        items: [
          'Health records, scheduling, billing and receivables work as is',
          'E-invoicing and official reporting according to local rules',
          'We review your country’s requirements with you before starting',
        ],
      },
    ],
    vistaTitulo: 'Designed for the pace of the clinic',
    vistaTexto:
      'Compact screens that show what matters without scrolling, keyboard search, and a layout that works on phones, tablets and desktops.',
    vistas: [
      { titulo: 'Today’s schedule', texto: 'Appointments by clinician, patient arrival and the status of each visit.' },
      { titulo: 'Health record', texto: 'Specialty forms, diagnoses, history and signature.' },
      { titulo: 'Billing', texto: 'Visit charges at the contract rate and their invoice.' },
    ],
    planesTitulo: 'A plan for every size',
    planesTexto: 'From the solo practitioner to the hospital with operating rooms and a pharmacy.',
    verPlanes: 'Compare plans',
    seguridadTitulo: 'Clinical information, protected by design',
    seguridadTexto:
      'Role-based permissions, tamper-proof records, access logs and a database per organization. Developed in line with Colombian health record and data protection regulations.',
    verSeguridad: 'See security and regulations',
    ctaTitulo: 'Want to see Sanora with your organization’s workflows?',
    ctaTexto: 'We walk you through the application in an online session and review which plan fits your operation.',
  },

  modulos: {
    titulo: 'Modules and features',
    subtitulo:
      'Each module is turned on per organization according to its plan. Modules that depend on others say so, and Sanora will not activate one without what it needs.',
    areas: [
      {
        id: 'clinico',
        titulo: 'Clinical',
        modulos: [
          {
            nombre: 'Health records',
            texto: 'Configurable forms by specialty, care pathways, diagnoses, history, signature, clarification notes, discharge summary, printing and email delivery.',
            componentes: ['Orders and prescriptions', 'Sick leave certificates', 'Consents', 'Attachments', 'Clinical scales', 'Inpatient medication record', 'Supervising signature for teaching', 'Reports'],
          },
          {
            nombre: 'Dentistry',
            texto: 'Dental chart with findings, treatment plan and completed work.',
          },
          {
            nombre: 'Emergency and triage',
            texto: 'Walk-in arrival, including unidentified patients, triage with history, live board and discharge with condition and destination.',
            estado: 'In development',
          },
          {
            nombre: 'Inpatient care',
            texto: 'Bed map and census, bed request and assignment, transfers, medical discharge and indicators.',
            estado: 'In development',
          },
        ],
      },
      {
        id: 'administrativo',
        titulo: 'Administrative and financial',
        modulos: [
          {
            nombre: 'Scheduling',
            texto: 'Shifts, appointments, today’s schedule, each clinician’s "My schedule", blocks and email reminders.',
          },
          {
            nombre: 'Admissions',
            texto: 'Patient intake, visit charges, co-payments and patient cost sharing.',
          },
          {
            nombre: 'Payer contracts',
            texto: 'Payers, plans, contracts, fee schedules and a simulator to know what a service costs before it is delivered.',
          },
          {
            nombre: 'Billing',
            texto: 'Invoices and credit notes built from the catalog and the fee schedule, numbering ranges, contingency mode and billing by point of service.',
            componentes: ['Cash desk and treasury', 'Multiple billing points'],
          },
          {
            nombre: 'Accounts receivable',
            texto: 'Claim filing, receipts, denials and returns, month-end close and reports.',
          },
          {
            nombre: 'Accounting',
            texto: 'Chart of accounts, posting rules, journal entries and export to your accounting software.',
            componentes: ['Professional fees'],
          },
        ],
      },
      {
        id: 'quirurgico',
        titulo: 'Surgery and supplies',
        modulos: [
          {
            nombre: 'Surgery and anesthesia',
            texto: 'Room-by-room scheduling with conflict checks, surgical times, WHO surgical safety checklist, anesthesia record, configurable pricing and OR indicators.',
          },
          {
            nombre: 'Pharmacy and dispensing',
            texto: 'Barcoded items, receipts with lot and expiry, expiry alerts, outpatient, inpatient and surgical dispensing charged to the account, returns and controlled substance log.',
          },
          {
            nombre: 'Inventory and purchasing',
            texto: 'Weighted average cost, purchase orders with approval, warehouse transfers, blind physical counts and suggested replenishment by min and max levels.',
          },
        ],
      },
      {
        id: 'plataforma',
        titulo: 'Platform foundation',
        modulos: [
          {
            nombre: 'Core',
            texto: 'Users, roles and permissions, organization and sites, patients, catalogs and a guided checklist to get ready to operate. Always included.',
          },
          {
            nombre: 'Interactive help',
            texto: 'An in-app "How do I…?" manual with step-by-step guides tailored to each user’s permissions and plan.',
          },
          {
            nombre: 'Migration and coexistence',
            texto: 'Data transfer from your previous system and side-by-side operation during the transition. Delivered as a service.',
          },
        ],
      },
    ],
    requiere: 'Components turned on separately',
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
        items: ['1 clinician and 1 site', 'Scheduling and health records', 'Prescriptions, sick leave, consents and attachments', 'Basic reports', 'Billing to patients and third-party payers'],
      },
      {
        nombre: 'Medical group',
        para: 'Group of clinicians serving self-pay and private insurance patients.',
        items: ['Up to 5 clinicians included', 'Everything in Practice', 'Clinical scales and reports', 'Multi-clinician scheduling and front desk', 'Accounting as an add-on'],
      },
      {
        nombre: 'Outpatient center',
        para: 'Outpatient organization that bills insurers.',
        items: ['Up to 10 clinicians included', 'Everything in Medical group', 'Admissions, contracts and fee schedules by payer', 'Receivables with claim filing and denials', 'Accounting with export'],
        destacado: true,
      },
      {
        nombre: 'Hospital',
        para: 'Organization with surgery, pharmacy, inventory and several sites.',
        items: ['Clinicians and sites per project', 'Everything in Outpatient center', 'Surgery and anesthesia', 'Pharmacy, inventory and purchasing', 'Medication record, supervising signature and multiple billing points'],
      },
    ],
    cotizar: 'Get a quote',
    adicionalesTitulo: 'Add-ons for any plan',
    adicionales: ['Dentistry', 'Additional sites', 'Interactive help', 'Migration from your previous system (one-time fee)', 'Training and onboarding support'],
    notasTitulo: 'Good to know',
    notas: [
      'Pricing depends on the plan, the number of clinicians and the add-ons. We send you a quote after the demo.',
      'In Colombia, e-invoicing and RIPS are included in every plan with no document limit. Integration with the e-invoicing provider is in progress.',
      'For other countries, e-invoicing and official reporting are quoted according to local rules.',
      'Health records are never locked for viewing: keeping them is the organization’s legal duty.',
    ],
  },

  migracion: {
    titulo: 'Switch systems without losing patient history',
    subtitulo:
      'Health records belong to the organization and must be kept for years. That is why the move is designed so nothing is lost, and so you can repeat it until you are confident.',
    pasos: [
      { titulo: 'Assessment', texto: 'We review the data in your current system and how it maps to Sanora.' },
      { titulo: 'Encrypted export', texto: 'Data leaves your system in an encrypted file, with a consent signed by your organization.' },
      { titulo: 'Load and verify', texto: 'We load the data and check that every record arrived exactly as it was at the source.' },
      { titulo: 'Side by side', texto: 'Both systems run at the same time while your team adapts, with a clear owner for each area.' },
      { titulo: 'Cutover', texto: 'Once everything is verified, Sanora becomes your main system.' },
    ],
    garantiasTitulo: 'What we take care of',
    garantias: [
      { titulo: 'Repeatable', texto: 'The migration can run as many times as needed before cutover, without duplicating data.' },
      { titulo: 'History kept under its original rules', texto: 'Past records keep the classification they were created with. New rules apply only to new records.' },
      { titulo: 'Traceable mappings', texto: 'Every patient, visit and document keeps a reference to its identifier in the previous system.' },
    ],
  },

  seguridad: {
    titulo: 'Security and regulations',
    subtitulo:
      'Health records are sensitive information. These are the safeguards Sanora has in the application today.',
    medidasTitulo: 'Security safeguards',
    medidas: [
      { titulo: 'A database per organization', texto: 'Each organization has its own database and its own access account.' },
      { titulo: 'Tamper-proof records', texto: 'Signed notes cannot be changed; they are corrected with visible clarification notes.' },
      { titulo: 'Access log', texto: 'Every time a chart is opened it is logged, and the log cannot be altered from the application.' },
      { titulo: 'Role-based permissions', texto: 'Everything requires sign-in, and every screen checks the user’s permission and the organization’s plan on the server.' },
      { titulo: 'Web application protection', texto: 'Strict content security policy, cross-site request forgery protection and passwords stored with strong key derivation.' },
      { titulo: 'Verified files', texto: 'Attachments are validated by their actual content, not their name. PDFs sent by email are password-protected.' },
      { titulo: 'Encryption in transit', texto: 'All communication is encrypted with TLS.' },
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
      'Resolution 2284 of 2023: RIPS service records',
      'Resolution 948 of 2026: health billing',
    ],
    otrosTitulo: 'Other countries',
    otrosTexto:
      'For organizations outside Colombia, we review local health record and data protection rules as part of the project, for example HIPAA in the United States, before agreeing on scope.',
    mejoraTitulo: 'Continuous improvement',
    mejoraTexto:
      'We review the application against OWASP guidance and keep a security improvement plan that we share with our customers.',
  },

  nosotros: {
    titulo: 'About',
    subtitulo:
      'Sanora is clinical software built in Colombia for healthcare organizations in Latin America, the Caribbean and the United States.',
    historiaTitulo: 'Why Sanora exists',
    historia: [
      'Healthcare organizations often run one program for health records, another for billing and spreadsheets for everything else. Every hand-off between systems is a chance for error and an hour lost.',
      'Sanora brings care and operations together in one modern cloud application that each organization assembles from the modules it needs.',
    ],
    principiosTitulo: 'Our principles',
    principios: [
      { titulo: 'The record is sacred', texto: 'Nothing recorded is lost or altered. It is kept under its original rules.' },
      { titulo: 'Always fast', texto: 'Every screen is designed to respond instantly, even with thousands of patients and clinicians.' },
      { titulo: 'Simple to use', texto: 'Fewer steps, fewer clicks and help inside the application.' },
      { titulo: 'No overpromising', texto: 'We say what Sanora does today and what is still being built.' },
    ],
  },

  contacto: {
    titulo: 'Request a demo',
    subtitulo:
      'Tell us about your organization and we will reach out to schedule an online demo of about 45 minutes.',
    ventajas: ['Live session with the real application and sample data', 'We review your workflows and the right plan', 'No commitment'],
    campos: {
      nombre: 'Full name',
      correo: 'Email',
      telefono: 'Phone or WhatsApp',
      institucion: 'Organization',
      pais: 'Country',
      cargo: 'Role',
      tamano: 'Clinicians seeing patients',
      mensaje: 'What would you like to see? (optional)',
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
      general: 'We could not send your request. Please try again or write to us at',
    },
    paises: 'Latin America, the Caribbean and the United States',
  },

  gracias: {
    titulo: 'We received your request',
    texto: 'Thank you for your interest in Sanora. We will write to you within the next few business days to schedule the demo.',
    volver: 'Back to home',
  },

  noEncontrada: {
    titulo: 'We could not find this page',
    texto: 'The address may have changed.',
    volver: 'Go to home',
  },
};

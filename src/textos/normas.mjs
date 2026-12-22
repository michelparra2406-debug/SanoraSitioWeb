// Normas por país, campo por campo (página de seguridad). Cada artículo o numeral se leyó en la fuente enlazada en la fecha
// de `consulta`. Reglas: solo se cita lo leído, `sanora` solo dice lo que la aplicación hace hoy, y nada de «cumple» ni
// «certificada». Para agregar un país: leer la norma, añadirlo a `paises` y actualizar la fecha.
// Campo: { campo: [es, en], muestra: [es, en], norma: [es, en], ref: [es, en], fuente, exige: [es, en], sanora: [es, en] }.
export const consulta = '2026-12-22';

const F = {
  r1995: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=16737',
  r839: 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/resolucion-839-de-2017.pdf',
  l1581: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981',
  l2015: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=90414',
  d2200: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=16944',
  r2284: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=152522',
  r948: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=193275',
  r1888: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=190733',
  nom004: 'https://dof.gob.mx/nota_detalle_popup.php?codigo=5272787',
  nom024: 'https://dof.gob.mx/nota_detalle_popup.php?codigo=5280847',
  dian165: 'https://normograma.dian.gov.co/dian/compilacion/docs/resolucion_dian_0165_2023.htm',
  cff: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/CFF.pdf',
  cfr1102: 'https://www.ecfr.gov/current/title-45/section-162.1102',
  cfr312: 'https://www.ecfr.gov/current/title-45/section-164.312',
};

const res1995 = ['Resolución 1995 de 1999', 'Resolution 1995 of 1999'];
const ley2015 = ['Ley 2015 de 2020', 'Law 2015 of 2020'];
const dec2200 = ['Decreto 2200 de 2005', 'Decree 2200 of 2005'];
const res2284 = ['Resolución 2284 de 2023', 'Resolution 2284 of 2023'];
const nom004 = ['NOM-004-SSA3-2012', 'NOM-004-SSA3-2012'];
const nom024 = ['NOM-024-SSA3-2012', 'NOM-024-SSA3-2012'];
const hipaa = ['HIPAA, 45 CFR § 164.312', 'HIPAA, 45 CFR § 164.312'];

export const normasPorPais = [
  {
    clave: 'co',
    pais: ['Colombia', 'Colombia'],
    alcance: ['Norma base del producto', 'The product’s base regulations'],
    nota: [
      'Sanora se desarrolla conforme a estas normas. La institución conserva sus propias obligaciones como prestador y como responsable de los datos.',
      'Sanora is developed following these regulations. The organization keeps its own obligations as a healthcare provider and as data controller.',
    ],
    grupos: [
      {
        titulo: ['Identificación', 'Identification'],
        campos: [
          {
            campo: ['Datos del paciente', 'Patient details'],
            muestra: ['Documento, nacimiento, responsable, aseguradora', 'ID, date of birth, responsible person, insurer'],
            norma: res1995, ref: ['art. 9', 'art. 9'], fuente: F.r1995,
            exige: ['Define los datos mínimos de identificación del usuario, su acompañante, la persona responsable y la aseguradora.', 'Sets the minimum identification data for the patient, companion, responsible person and insurer.'],
            sanora: ['La ficha del paciente reúne estos datos y el encabezado de la historia los imprime.', 'The patient file holds this data and it is printed in the header of the health record.'],
          },
          {
            campo: ['Autorización de datos personales', 'Personal data authorization'],
            muestra: ['Respuesta del titular y canales permitidos', 'Patient’s answer and permitted channels'],
            norma: ['Ley 1581 de 2012', 'Law 1581 of 2012'], ref: ['art. 9', 'art. 9'], fuente: F.l1581,
            exige: ['Requiere la autorización previa e informada del titular, obtenida por un medio que permita consultarla después.', 'Requires the data subject’s prior, informed authorization, obtained by a means that can be consulted later.'],
            sanora: ['La autorización se registra en la ficha del paciente, junto con los canales de contacto permitidos.', 'The authorization is recorded in the patient file, together with the permitted contact channels.'],
          },
        ],
      },
      {
        titulo: ['Atención', 'Care'],
        campos: [
          {
            campo: ['Fecha, hora y autor', 'Date, time and author'],
            muestra: ['22/12/2026 · 10:42 · Firma y registro profesional', '12/22/2026 · 10:42 · Signature and license number'],
            norma: res1995, ref: ['art. 5', 'art. 5'], fuente: F.r1995,
            exige: ['Cada anotación lleva la fecha y la hora en que se realiza, con el nombre completo y la firma de su autor.', 'Every entry carries the date and time it was made, with the author’s full name and signature.'],
            sanora: ['Cada anotación guarda la fecha, la hora y el profesional que la firma, con su registro. Lo no firmado se identifica como borrador.', 'Every entry stores the date, the time and the signing professional, with their license number. Unsigned content is marked as a draft.'],
          },
          {
            campo: ['Anotación firmada', 'Signed entry'],
            muestra: ['Firmada · Solo lectura', 'Signed · Read only'],
            norma: res1995, ref: ['art. 18', 'art. 18'], fuente: F.r1995,
            exige: ['Los programas deben tener mecanismos de seguridad que impidan modificar la historia una vez guardados los datos.', 'Software must have security mechanisms that prevent changes to the record once data is saved.'],
            sanora: ['Las anotaciones firmadas no pueden modificarse desde la aplicación.', 'Signed entries cannot be modified from the application.'],
          },
          {
            campo: ['Aclaración', 'Clarification note'],
            muestra: ['Dato corregido, con su autor y fecha', 'Corrected data, with author and date'],
            norma: ley2015, ref: ['art. 8, par. 1', 'art. 8, par. 1'], fuente: F.l2015,
            exige: ['La corrección se agrega con fecha, hora, nombre e identificación de quien la hace, sin suprimir lo corregido.', 'Corrections are added with the date, time, name and ID of the person making them, without removing what was corrected.'],
            sanora: ['La corrección se registra como una aclaración visible junto a la anotación original, que se conserva.', 'The correction is recorded as a visible clarification note next to the original entry, which is kept.'],
          },
          {
            campo: ['Consentimiento informado', 'Informed consent'],
            muestra: ['Documento anexo a la historia', 'Document attached to the record'],
            norma: res1995, ref: ['art. 11', 'art. 11'], fuente: F.r1995,
            exige: ['Incluye el consentimiento informado entre los anexos que sustentan las acciones realizadas al usuario.', 'Lists informed consent among the attachments that support the care provided.'],
            sanora: ['El consentimiento se diligencia y se firma en la atención, y queda en la historia del paciente.', 'Consent is completed and signed during the encounter and stays in the patient’s record.'],
          },
        ],
      },
      {
        titulo: ['Fórmula médica', 'Prescription'],
        campos: [
          {
            campo: ['Medicamento', 'Medication'],
            muestra: ['Losartán 50 mg · Tableta', 'Losartan 50 mg · Tablet'],
            norma: dec2200, ref: ['art. 16', 'art. 16'], fuente: F.d2200,
            exige: ['La prescripción utiliza la Denominación Común Internacional, es decir, el nombre genérico.', 'Prescriptions use the International Nonproprietary Name, that is, the generic name.'],
            sanora: ['El medicamento se elige de un catálogo organizado por su denominación común internacional.', 'Medications are selected from a catalog organized by international nonproprietary name.'],
          },
          {
            campo: ['Dosis, vía, duración y cantidad', 'Dose, route, duration and quantity'],
            muestra: ['1 cada 24 horas · Oral · 30 días · 30 (treinta)', '1 every 24 hours · Oral · 30 days · 30 (thirty)'],
            norma: dec2200, ref: ['art. 17, num. 7 a 11', 'art. 17, items 7 to 11'], fuente: F.d2200,
            exige: ['La fórmula indica concentración, forma farmacéutica, vía, dosis, frecuencia, duración y cantidad total en números y letras.', 'The prescription states strength, dosage form, route, dose, frequency, duration and total quantity in figures and words.'],
            sanora: ['La fórmula solicita estos datos en campos separados y los imprime en el documento.', 'The prescription requests this data in separate fields and prints it on the document.'],
          },
        ],
      },
      {
        titulo: ['Acceso, entrega y conservación', 'Access, release and retention'],
        campos: [
          {
            campo: ['Consulta de la historia', 'Record access'],
            muestra: ['Usuario, fecha y paciente consultado', 'User, date and patient viewed'],
            norma: res1995, ref: ['art. 14', 'art. 14'], fuente: F.r1995,
            exige: ['Limita el acceso al usuario, el equipo de salud, las autoridades y las personas que determine la ley, con reserva legal.', 'Limits access to the patient, the care team, the authorities and persons set by law, under legal confidentiality.'],
            sanora: ['El acceso depende de los permisos del usuario, y cada consulta de la historia queda registrada.', 'Access depends on the user’s permissions, and every time a record is viewed it is logged.'],
          },
          {
            campo: ['Copia para el paciente', 'Copy for the patient'],
            muestra: ['PDF protegido · Constancia de entrega', 'Protected PDF · Release log'],
            norma: ley2015, ref: ['art. 9', 'art. 9'], fuente: F.l2015,
            exige: ['El paciente tiene derecho a recibir su historia por medio electrónico, de forma gratuita, completa y rápida.', 'Patients are entitled to receive their record electronically, free of charge, complete and promptly.'],
            sanora: ['La copia se genera en PDF y se envía por correo con contraseña. Queda constancia de qué se entregó, a quién y cuándo.', 'The copy is generated as a PDF and emailed with a password. What was released, to whom and when is logged.'],
          },
          {
            campo: ['Conservación', 'Retention'],
            muestra: ['Desde la última atención', 'From the last encounter'],
            norma: ['Resolución 839 de 2017', 'Resolution 839 of 2017'], ref: ['art. 3', 'art. 3'], fuente: F.r839,
            exige: ['La historia se conserva por un mínimo de quince años, contados desde la última atención.', 'Records are kept for at least fifteen years from the last encounter.'],
            sanora: ['La aplicación no ofrece la eliminación de historias firmadas. La institución define su política de conservación.', 'The application does not offer deletion of signed records. The organization defines its retention policy.'],
          },
        ],
      },
      {
        titulo: ['Factura electrónica', 'E-invoicing'],
        campos: [
          {
            campo: ['Factura electrónica de venta', 'Electronic sales invoice'],
            muestra: ['Integración con el proveedor tecnológico en curso', 'Integration with the technology provider in progress'],
            norma: ['Resolución DIAN 165 de 2023', 'DIAN Resolution 165 of 2023'], ref: ['art. 11', 'art. 11'], fuente: F.dian165,
            exige: ['Define los requisitos de la factura electrónica de venta. Está compilado en la Resolución 227 de 2025, artículo 1.5.1.2.2.1.', 'Sets the requirements for electronic sales invoices. Compiled in Resolution 227 of 2025, article 1.5.1.2.2.1.'],
            sanora: ['La factura se emite en Sanora y se prepara en XML. Su transmisión a la DIAN mediante un proveedor tecnológico se encuentra en curso.', 'Invoices are issued in Sanora and prepared in XML. Their transmission to DIAN through a technology provider is in progress.'],
          },
          {
            campo: ['Datos del sector salud', 'Health sector data'],
            muestra: ['Prestador, modalidad de pago y cobertura', 'Provider, payment method and coverage'],
            norma: ['Resolución 948 de 2026', 'Resolution 948 of 2026'], ref: ['art. 11', 'art. 11'], fuente: F.r948,
            exige: ['Agrega a la factura electrónica campos propios del sector, como el código del prestador, la modalidad de pago y la cobertura.', 'Adds sector-specific fields to the e-invoice, such as the provider code, payment method and coverage.'],
            sanora: ['Estos datos se toman de la institución y del contrato aplicado a la factura, y se incluyen en el XML.', 'This data comes from the organization and the contract applied to the invoice, and is included in the XML.'],
          },
        ],
      },
      {
        titulo: ['Cobro e interoperabilidad', 'Billing and interoperability'],
        campos: [
          {
            campo: ['RIPS', 'RIPS service records'],
            muestra: ['Generado con la factura', 'Generated with the invoice'],
            norma: ['Resolución 948 de 2026', 'Resolution 948 of 2026'], ref: ['art. 7', 'art. 7'], fuente: F.r948,
            exige: ['El RIPS se genera junto con la factura electrónica de venta en salud, a la que sirve de soporte.', 'RIPS service records are generated together with the health e-invoice they support.'],
            sanora: ['El RIPS de consultas y procedimientos se genera a partir de lo registrado en la atención y en la factura.', 'RIPS records for visits and procedures are generated from what was recorded in the encounter and the invoice.'],
          },
          {
            campo: ['Soportes de cobro', 'Billing support documents'],
            muestra: ['Resumen de atención · Epicrisis', 'Care summary · Discharge summary'],
            norma: res2284, ref: ['art. 3', 'art. 3'], fuente: F.r2284,
            exige: ['La factura se acompaña de los soportes que respaldan la prestación de los servicios.', 'Invoices are accompanied by the documents that support the services provided.'],
            sanora: ['El resumen de atención y la epicrisis se generan desde la historia clínica.', 'The care summary and the discharge summary are generated from the health record.'],
          },
          {
            campo: ['Glosas y devoluciones', 'Claim denials and returns'],
            muestra: ['Causa, respuesta y fecha límite', 'Reason, response and deadline'],
            norma: res2284, ref: ['art. 4', 'art. 4'], fuente: F.r2284,
            exige: ['Adopta el Manual Único de Devoluciones, Glosas y Respuestas, de obligatorio cumplimiento entre las partes.', 'Adopts the single manual of returns, denials and responses, binding on the parties.'],
            sanora: ['Cartera registra las glosas y sus respuestas, y señala las próximas a vencer y las vencidas.', 'Receivables records denials and responses, and flags those about to expire and those overdue.'],
          },
          {
            campo: ['Resumen Digital de Atención (RDA)', 'Digital Care Summary (RDA)'],
            muestra: ['Consulta · FHIR', 'Outpatient visit · FHIR'],
            norma: ['Resolución 1888 de 2025', 'Resolution 1888 of 2025'], ref: ['arts. 1 y 3', 'arts. 1 and 3'], fuente: F.r1888,
            exige: ['Adopta el RDA, conformado por los datos clínicos relevantes de la Resolución 866 de 2021.', 'Adopts the RDA, made up of the relevant clinical data in Resolution 866 of 2021.'],
            sanora: ['El RDA de consulta se construye en FHIR con los datos de la atención.', 'The outpatient RDA is built in FHIR from the encounter data.'],
          },
        ],
      },
    ],
  },
  {
    clave: 'mx',
    pais: ['México', 'Mexico'],
    alcance: ['Se confirma en cada proyecto', 'Confirmed in each project'],
    nota: [
      'Correspondencia entre la norma y las funciones actuales de Sanora. La firma electrónica avanzada, la CURP, los catálogos oficiales y la evaluación de la conformidad de la NOM-024 se definen en el proyecto.',
      'How current Sanora functions relate to the standard. Advanced electronic signature, CURP, official catalogs and the NOM-024 conformity assessment are defined in the project.',
    ],
    grupos: [
      {
        titulo: ['Expediente clínico', 'Clinical record'],
        campos: [
          {
            campo: ['Datos del paciente', 'Patient details'],
            muestra: ['Nombre, sexo, edad y domicilio', 'Name, sex, age and address'],
            norma: nom004, ref: ['num. 5.2.3', 'section 5.2.3'], fuente: F.nom004,
            exige: ['El expediente incluye el nombre, el sexo, la edad y el domicilio del paciente.', 'The record includes the patient’s name, sex, age and address.'],
            sanora: ['La ficha del paciente reúne estos datos.', 'The patient file holds this data.'],
          },
          {
            campo: ['Fecha, hora y autor', 'Date, time and author'],
            muestra: ['22/12/2026 · 10:42 · Nombre y firma', '12/22/2026 · 10:42 · Name and signature'],
            norma: nom004, ref: ['num. 5.10', 'section 5.10'], fuente: F.nom004,
            exige: ['Toda nota contiene fecha, hora, nombre completo de quien la elabora y su firma autógrafa, electrónica o digital.', 'Every note contains the date, time, author’s full name and a handwritten, electronic or digital signature.'],
            sanora: ['Cada anotación guarda la fecha, la hora y el profesional que la firma.', 'Every entry stores the date, the time and the signing professional.'],
          },
          {
            campo: ['Tratamiento e indicaciones', 'Treatment and instructions'],
            muestra: ['Dosis · Vía · Periodicidad', 'Dose · Route · Frequency'],
            norma: nom004, ref: ['num. 6.2.6', 'section 6.2.6'], fuente: F.nom004,
            exige: ['En los medicamentos se señala, como mínimo, la dosis, la vía de administración y la periodicidad.', 'For medications, at least the dose, route of administration and frequency are stated.'],
            sanora: ['La prescripción solicita estos datos en campos separados.', 'The prescription requests this data in separate fields.'],
          },
          {
            campo: ['Consentimiento informado', 'Informed consent'],
            muestra: ['Acto autorizado, riesgos y firmas', 'Authorized procedure, risks and signatures'],
            norma: nom004, ref: ['num. 10.1.1', 'section 10.1.1'], fuente: F.nom004,
            exige: ['Establece el contenido mínimo de las cartas de consentimiento informado.', 'Sets the minimum content of informed consent forms.'],
            sanora: ['El consentimiento se firma en la atención y queda en la historia. El formato se adapta a la norma en el proyecto.', 'Consent is signed during the encounter and stays in the record. The form is adapted to the standard in the project.'],
          },
          {
            campo: ['Conservación', 'Retention'],
            muestra: ['Desde el último acto médico', 'From the last medical act'],
            norma: nom004, ref: ['num. 5.4', 'section 5.4'], fuente: F.nom004,
            exige: ['El expediente se conserva por un mínimo de cinco años, contados desde el último acto médico.', 'Records are kept for at least five years from the last medical act.'],
            sanora: ['La aplicación no ofrece la eliminación de historias firmadas. La institución define su política de conservación.', 'The application does not offer deletion of signed records. The organization defines its retention policy.'],
          },
        ],
      },
      {
        titulo: ['Factura electrónica', 'E-invoicing'],
        campos: [
          {
            campo: ['Comprobante fiscal digital (CFDI)', 'Digital tax receipt (CFDI)'],
            muestra: ['Integración por proyecto', 'Integration per project'],
            norma: ['Código Fiscal de la Federación', 'Federal Tax Code'], ref: ['arts. 29 y 29-A', 'arts. 29 and 29-A'], fuente: F.cff,
            exige: ['Establece la emisión de los comprobantes fiscales como documentos digitales a través del SAT, y los requisitos que deben contener.', 'Requires tax receipts to be issued as digital documents through the tax authority (SAT), and sets their contents.'],
            sanora: ['Sanora registra los cargos y la factura de la atención. La emisión del CFDI se incorpora en el proyecto.', 'Sanora records the charges and the invoice for the encounter. CFDI issuance is added in the project.'],
          },
        ],
      },
      {
        titulo: ['Sistema de información', 'Information system'],
        campos: [
          {
            campo: ['Anotación firmada', 'Signed entry'],
            muestra: ['Firmada · Solo lectura', 'Signed · Read only'],
            norma: nom024, ref: ['num. 6.6.2', 'section 6.6.2'], fuente: F.nom024,
            exige: ['La información se resguarda en documentos electrónicos estructurados e inalterables.', 'Information is stored as structured, unalterable electronic documents.'],
            sanora: ['Las anotaciones firmadas no pueden modificarse desde la aplicación.', 'Signed entries cannot be modified from the application.'],
          },
          {
            campo: ['Inicio de sesión', 'Sign-in'],
            muestra: ['Usuario y contraseña', 'Username and password'],
            norma: nom024, ref: ['num. 6.6.3', 'section 6.6.3'], fuente: F.nom024,
            exige: ['Los usuarios se autentican, como mínimo, con un nombre de usuario y una contraseña.', 'Users are authenticated with at least a username and password.'],
            sanora: ['Todo acceso requiere inicio de sesión con un usuario individual.', 'All access requires signing in with an individual account.'],
          },
          {
            campo: ['Permisos por cargo', 'Role-based permissions'],
            muestra: ['Perfiles definidos por la institución', 'Profiles defined by the organization'],
            norma: nom024, ref: ['num. 6.6.4', 'section 6.6.4'], fuente: F.nom024,
            exige: ['El sistema implementa autorización basada en roles, con perfiles definidos por cada prestador.', 'The system implements role-based authorization, with profiles defined by each provider.'],
            sanora: ['La institución asigna los permisos por cargo y el servidor los valida en cada pantalla.', 'The organization assigns permissions by role, and the server validates them on every screen.'],
          },
        ],
      },
    ],
  },
  {
    clave: 'us',
    pais: ['Estados Unidos', 'United States'],
    alcance: ['Se confirma en cada proyecto', 'Confirmed in each project'],
    nota: [
      'Correspondencia entre las normas técnicas de HIPAA y las funciones actuales de Sanora. El análisis de riesgos, el acuerdo de asociado comercial (BAA) y la ley estatal se revisan en el proyecto.',
      'How current Sanora functions relate to the HIPAA technical standards. The risk analysis, the business associate agreement (BAA) and state law are reviewed in the project.',
    ],
    grupos: [
      {
        titulo: ['Control de acceso', 'Access control'],
        campos: [
          {
            campo: ['Permisos por cargo', 'Role-based permissions'],
            muestra: ['Perfiles definidos por la institución', 'Profiles defined by the organization'],
            norma: hipaa, ref: ['(a)(1)', '(a)(1)'], fuente: F.cfr312,
            exige: ['Permite el acceso a la información de salud solo a las personas o programas autorizados.', 'Allows access to health information only to authorized persons or software programs.'],
            sanora: ['El servidor valida en cada pantalla los permisos del usuario.', 'The server validates the user’s permissions on every screen.'],
          },
          {
            campo: ['Usuario individual', 'Individual user'],
            muestra: ['Una cuenta por persona', 'One account per person'],
            norma: hipaa, ref: ['(a)(2)(i)', '(a)(2)(i)'], fuente: F.cfr312,
            exige: ['Asigna a cada usuario un nombre o número único para identificar y seguir su actividad.', 'Assigns each user a unique name or number to identify and track their activity.'],
            sanora: ['Cada persona ingresa con su propio usuario, asociado a lo que registra y consulta.', 'Each person signs in with their own account, linked to what they record and view.'],
          },
          {
            campo: ['Acceso de emergencia', 'Emergency access'],
            muestra: ['Motivo, justificación y revisión', 'Reason, justification and review'],
            norma: hipaa, ref: ['(a)(2)(ii)', '(a)(2)(ii)'], fuente: F.cfr312,
            exige: ['Establece un procedimiento para obtener la información necesaria durante una emergencia.', 'Establishes a procedure for obtaining necessary information during an emergency.'],
            sanora: ['Un profesional autorizado puede consultar información reservada por tiempo limitado, con justificación y revisión posterior.', 'An authorized professional can view restricted information for a limited time, with justification and later review.'],
          },
          {
            campo: ['Cierre por inactividad', 'Automatic logoff'],
            muestra: ['Sesión terminada', 'Session ended'],
            norma: hipaa, ref: ['(a)(2)(iii)', '(a)(2)(iii)'], fuente: F.cfr312,
            exige: ['Prevé terminar la sesión electrónica después de un tiempo determinado de inactividad.', 'Provides for ending an electronic session after a set period of inactivity.'],
            sanora: ['La sesión vence después de un tiempo sin actividad.', 'The session expires after a period without activity.'],
          },
        ],
      },
      {
        titulo: ['Facturación electrónica', 'Electronic billing'],
        campos: [
          {
            campo: ['Cobro electrónico al asegurador (837)', 'Electronic health care claim (837)'],
            muestra: ['Integración por proyecto', 'Integration per project'],
            norma: ['HIPAA, 45 CFR § 162.1102', 'HIPAA, 45 CFR § 162.1102'], ref: ['(b)(2) y (c)', '(b)(2) and (c)'], fuente: F.cfr1102,
            exige: ['Adopta el estándar ASC X12N 837 para los cobros electrónicos de servicios profesionales, institucionales y odontológicos.', 'Adopts the ASC X12N 837 standard for electronic professional, institutional and dental claims.'],
            sanora: ['Sanora registra los cargos y la factura de la atención. El envío en formato 837 se incorpora en el proyecto.', 'Sanora records the charges and the invoice for the encounter. Submission in 837 format is added in the project.'],
          },
        ],
      },
      {
        titulo: ['Registro, integridad y transmisión', 'Audit, integrity and transmission'],
        campos: [
          {
            campo: ['Consulta de la historia', 'Record access'],
            muestra: ['Usuario, fecha y paciente consultado', 'User, date and patient viewed'],
            norma: hipaa, ref: ['(b)', '(b)'], fuente: F.cfr312,
            exige: ['Requiere mecanismos que registren y permitan examinar la actividad en los sistemas de información.', 'Requires mechanisms that record and examine activity in information systems.'],
            sanora: ['Cada consulta de una historia clínica queda registrada.', 'Every time a health record is viewed, it is logged.'],
          },
          {
            campo: ['Anotación firmada', 'Signed entry'],
            muestra: ['Firmada · Solo lectura', 'Signed · Read only'],
            norma: hipaa, ref: ['(c)(1)', '(c)(1)'], fuente: F.cfr312,
            exige: ['Protege la información contra la alteración o la destrucción indebidas.', 'Protects information from improper alteration or destruction.'],
            sanora: ['Las anotaciones firmadas no pueden modificarse desde la aplicación; se corrigen con aclaraciones visibles.', 'Signed entries cannot be modified from the application; they are corrected with visible clarification notes.'],
          },
          {
            campo: ['Transmisión', 'Transmission'],
            muestra: ['Conexión cifrada', 'Encrypted connection'],
            norma: hipaa, ref: ['(e)(1)', '(e)(1)'], fuente: F.cfr312,
            exige: ['Protege la información contra el acceso no autorizado mientras se transmite por una red.', 'Guards information against unauthorized access while it is transmitted over a network.'],
            sanora: ['La comunicación entre el navegador y la aplicación se cifra con TLS.', 'Communication between the browser and the application is encrypted with TLS.'],
          },
        ],
      },
    ],
  },
];

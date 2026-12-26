// Lambda del formulario «Solicitar demo» (Node.js 24, detrás de CloudFront en /api/demo).
// - Valida los datos y la autorización de tratamiento (Ley 1581).
// - Guarda la solicitud, con la prueba de la autorización, en un bucket S3 privado y versionado.
// - Avisa por correo con SES al buzón comercial (no escribe al visitante: así SES funciona en modo sandbox),
//   con un tope de correos por hora para que nadie pueda inundar el buzón ni dañar la reputación del dominio.
// Variables de entorno: DESTINO, REMITENTE, BUCKET, SECRETO_ORIGEN, DOMINIO, CORREOS_POR_HORA.
import { randomUUID, timingSafeEqual } from 'node:crypto';

const VERSION_AUTORIZACION = '2026-12-21';
const CODIGOS_PAIS = new Set('AR AG BS BB BZ BO BR CL CO CR CU CW DM EC SV US GD GT GY HT HN JM MX NI PA PY PE PR DO KN VC LC SR TT UY VE XX'.split(' '));
const LIMITES = { nombre: 120, correo: 160, telefono: 40, institucion: 160, pais: 2, cargo: 120, tamano: 20, mensaje: 2000, plan: 60, idioma: 2 };
const CORREO = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
// Caracteres de control. En los campos de una línea también se quitan los saltos de línea; en el mensaje se conservan.
const CONTROL_LINEA = /[\u0000-\u001F\u007F]/g;
const CONTROL_MENSAJE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function validar(d) {
  const limpio = {};
  for (const [k, max] of Object.entries(LIMITES)) {
    const patron = k === 'mensaje' ? CONTROL_MENSAJE : CONTROL_LINEA;
    const v = typeof d[k] === 'string' ? d[k].replace(patron, k === 'mensaje' ? '' : ' ').trim() : '';
    if (v.length > max) return { error: `largo:${k}` };
    limpio[k] = v;
  }
  for (const k of ['nombre', 'correo', 'institucion', 'pais', 'tamano']) if (!limpio[k]) return { error: `requerido:${k}` };
  if (!CORREO.test(limpio.correo)) return { error: 'correo' };
  if (!CODIGOS_PAIS.has(limpio.pais)) return { error: 'pais' };
  if (d.autorizacion !== 'si' && d.autorizacion !== true) return { error: 'autorizacion' };
  limpio.idioma = limpio.idioma === 'en' ? 'en' : 'es';
  limpio.comercial = d.comercial === 'si' || d.comercial === true;
  return { datos: limpio };
}

// El formulario siempre manda la hora de carga (`inicio`), pero la escribe JavaScript: si llega vacía, quien lo envió no
// tiene JavaScript. Puede ser una persona, así que no se descarta: se guarda y el aviso sale marcado.
export const sinJavaScript = (d) => typeof d.inicio === 'string' && d.inicio.trim() === '';

// Los robots que rellenan formularios copian la ayuda de un campo («Ej.: +57 300 000 0000», «E.g.: …») como si fuera la
// respuesta. Se mira solo en los campos de una línea: en el mensaje una persona sí puede escribir «ej.:».
const TEXTO_DE_EJEMPLO = /(^|[^\p{L}])(ej\.|e\.g\.)\s*:/iu;
export const copiaEjemplos = (d) =>
  ['nombre', 'correo', 'telefono', 'institucion', 'cargo'].some((k) => typeof d[k] === 'string' && TEXTO_DE_EJEMPLO.test(d[k]));

// Señales de robot: campo trampa lleno, los textos de ejemplo del formulario copiados como respuesta, o la hora de carga de la página no viene en el envío, no es válida, está en el
// futuro o es de hace menos de 3 segundos.
export function esRobot(d, ahora = Date.now()) {
  if (typeof d.sitio_web === 'string' && d.sitio_web.trim() !== '') return true;
  if (copiaEjemplos(d)) return true;
  if (sinJavaScript(d)) return false;
  const inicio = Number(d.inicio);
  if (!Number.isFinite(inicio) || inicio <= 0) return true;
  if (inicio > ahora + 60_000) return true;
  return ahora - inicio < 3000;
}

// IP del visitante como prueba de la autorización. CloudFront-Viewer-Address la escribe CloudFront («ip:puerto») y
// el visitante no la controla. Si no llega, se toma la última de x-forwarded-for, que es la que agregó CloudFront.
export function ipVisitante(h, ipConexion = '') {
  const visor = h['cloudfront-viewer-address'];
  if (visor) {
    const sinPuerto = visor.slice(0, visor.lastIndexOf(':'));
    return sinPuerto.replace(/^\[|\]$/g, '') || visor;
  }
  const lista = (h['x-forwarded-for'] ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  return lista.at(-1) || ipConexion;
}

function secretoValido(recibido, esperado) {
  const a = Buffer.from(String(recibido ?? ''));
  const b = Buffer.from(String(esperado));
  return a.length === b.length && timingSafeEqual(a, b);
}

function leerCuerpo(evento) {
  const crudo = evento.isBase64Encoded ? Buffer.from(evento.body ?? '', 'base64').toString('utf8') : evento.body ?? '';
  if (crudo.length > 20000) return null;
  const tipo = (evento.headers?.['content-type'] ?? '').toLowerCase();
  try {
    if (tipo.includes('application/json')) return JSON.parse(crudo);
    return Object.fromEntries(new URLSearchParams(crudo));
  } catch {
    return null;
  }
}

const respuesta = (codigo, cuerpo, extra = {}) => ({
  statusCode: codigo,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  body: JSON.stringify(cuerpo),
});

// `servicios` permite probar sin AWS:
// { guardar(clave, json), contarHora(prefijo) → número de solicitudes guardadas en esa hora, avisar(asunto, texto, responderA) }.
export function crearManejador(servicios, entorno = process.env) {
  const correosPorHora = Number(entorno.CORREOS_POR_HORA) || 20;
  return async (evento) => {
    const h = evento.headers ?? {};
    if (entorno.SECRETO_ORIGEN && !secretoValido(h['x-origen-sanora'], entorno.SECRETO_ORIGEN)) return respuesta(403, { ok: false });
    if ((evento.requestContext?.http?.method ?? 'POST') !== 'POST') return respuesta(405, { ok: false });

    const d = leerCuerpo(evento);
    if (!d) return respuesta(400, { ok: false, error: 'cuerpo' });
    const quiereHtml = !(h.accept ?? '').includes('application/json');
    const gracias = d.idioma === 'en' ? '/en/thanks/' : '/gracias/';

    // A un robot se le responde como si todo hubiera salido bien, sin guardar nada.
    if (esRobot(d)) return quiereHtml ? { statusCode: 303, headers: { Location: gracias } } : respuesta(200, { ok: true });

    const { datos, error } = validar(d);
    if (error) return respuesta(422, { ok: false, error });

    const marcada = sinJavaScript(d);
    const id = randomUUID();
    const fecha = new Date().toISOString();
    const ip = ipVisitante(h, evento.requestContext?.http?.sourceIp);
    const registro = {
      id,
      fecha,
      ...datos,
      sinJavaScript: marcada,
      autorizacion: {
        otorgada: true,
        version: VERSION_AUTORIZACION,
        texto: datos.idioma === 'en' ? 'Privacy notice authorization (website demo form)' : 'Autorización del aviso de privacidad (formulario de demo del sitio)',
        ip,
        cloudfrontViewerAddress: (h['cloudfront-viewer-address'] ?? '').slice(0, 100),
        xForwardedFor: (h['x-forwarded-for'] ?? '').slice(0, 300),
        navegador: (h['user-agent'] ?? '').slice(0, 300),
        fecha,
      },
    };
    const prefijoHora = `solicitudes/${fecha.slice(0, 7)}/${fecha.slice(0, 13)}`;
    await servicios.guardar(`solicitudes/${fecha.slice(0, 7)}/${fecha}-${id}.json`, JSON.stringify(registro, null, 2));

    // Tope de correos: la solicitud siempre queda guardada; pasado el tope de la hora, no se manda el aviso.
    const enLaHora = await servicios.contarHora(prefijoHora);
    if (enLaHora > correosPorHora) {
      console.warn(`Tope de correos por hora superado (${enLaHora} > ${correosPorHora}); solicitud ${id} guardada sin aviso`);
    } else {
      const texto = [
        'Texto escrito por un visitante del sitio: no abras enlaces sin revisarlos.',
        ...(marcada ? ['Enviada sin JavaScript: puede ser un robot o una persona con JavaScript desactivado. Revísala antes de responder.'] : []),
        '',
        `Nueva solicitud de demo desde ${entorno.DOMINIO ?? 'el sitio'} (${datos.idioma})`,
        '',
        `Nombre: ${datos.nombre}`,
        `Correo: ${datos.correo}`,
        `Teléfono: ${datos.telefono || '—'}`,
        `Institución: ${datos.institucion}`,
        `País: ${datos.pais}`,
        `Cargo: ${datos.cargo || '—'}`,
        `Profesionales: ${datos.tamano}`,
        `Plan de interés: ${datos.plan || '—'}`,
        `Acepta novedades: ${datos.comercial ? 'sí' : 'no'}`,
        '',
        'Mensaje:',
        datos.mensaje || '—',
        '',
        `Autorización de datos: versión ${VERSION_AUTORIZACION}, ${fecha}, IP ${ip}`,
        `Id: ${id}`,
      ].join('\n');
      await servicios.avisar(`[Formulario web, ${marcada ? 'posible robot' : 'sin verificar'}] Demo: ${datos.institucion} (${datos.pais})`.slice(0, 180), texto, datos.correo);
    }

    return quiereHtml ? { statusCode: 303, headers: { Location: gracias } } : respuesta(200, { ok: true });
  };
}

// Servicios reales de AWS. Los SDK vienen incluidos en el entorno de Lambda.
let manejadorAws;
export const handler = async (evento) => {
  if (!manejadorAws) {
    const { S3Client, PutObjectCommand, ListObjectsV2Command } = await import('@aws-sdk/client-s3');
    const { SESv2Client, SendEmailCommand } = await import('@aws-sdk/client-sesv2');
    const s3 = new S3Client({});
    const ses = new SESv2Client({});
    manejadorAws = crearManejador({
      guardar: (clave, json) =>
        s3.send(new PutObjectCommand({ Bucket: process.env.BUCKET, Key: clave, Body: json, ContentType: 'application/json', ServerSideEncryption: 'AES256' })),
      contarHora: async (prefijo) => {
        const r = await s3.send(new ListObjectsV2Command({ Bucket: process.env.BUCKET, Prefix: prefijo, MaxKeys: 1000 }));
        return r.KeyCount ?? 0;
      },
      avisar: (asunto, texto, responderA) =>
        ses.send(
          new SendEmailCommand({
            FromEmailAddress: process.env.REMITENTE,
            Destination: { ToAddresses: [process.env.DESTINO] },
            ReplyToAddresses: [responderA],
            Content: { Simple: { Subject: { Data: asunto, Charset: 'UTF-8' }, Body: { Text: { Data: texto, Charset: 'UTF-8' } } } },
          }),
        ),
    });
  }
  try {
    return await manejadorAws(evento);
  } catch (err) {
    console.error('Error al procesar la solicitud', err);
    return respuesta(500, { ok: false });
  }
};

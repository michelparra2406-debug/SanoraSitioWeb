// Lambda del formulario «Solicitar demo» (Node.js 24, detrás de CloudFront en /api/demo).
// - Valida los datos y la autorización de tratamiento (Ley 1581).
// - Guarda la solicitud, con la prueba de la autorización, en un bucket S3 privado.
// - Avisa por correo con SES al buzón comercial (no escribe al visitante: así SES funciona en modo sandbox).
// Variables de entorno: DESTINO, REMITENTE, BUCKET, SECRETO_ORIGEN, DOMINIO.
import { randomUUID } from 'node:crypto';

const VERSION_AUTORIZACION = '2026-12-20';
const CODIGOS_PAIS = new Set('AR AG BS BB BZ BO BR CL CO CR CU CW DM EC SV US GD GT GY HT HN JM MX NI PA PY PE PR DO KN VC LC SR TT UY VE XX'.split(' '));
const LIMITES = { nombre: 120, correo: 160, telefono: 40, institucion: 160, pais: 2, cargo: 120, tamano: 20, mensaje: 2000, plan: 60, idioma: 2 };
const CORREO = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

export function validar(d) {
  const limpio = {};
  for (const [k, max] of Object.entries(LIMITES)) {
    const v = typeof d[k] === 'string' ? d[k].replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim() : '';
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

// Señales de robot: campo trampa lleno o envío en menos de 3 segundos desde que se cargó la página.
export function esRobot(d, ahora = Date.now()) {
  if (typeof d.sitio_web === 'string' && d.sitio_web.trim() !== '') return true;
  const inicio = Number(d.inicio);
  return Number.isFinite(inicio) && inicio > 0 && ahora - inicio < 3000;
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

// `servicios` permite probar sin AWS: { guardar(clave, json), avisar(asunto, texto, responderA) }.
export function crearManejador(servicios, entorno = process.env) {
  return async (evento) => {
    const h = evento.headers ?? {};
    if (entorno.SECRETO_ORIGEN && h['x-origen-sanora'] !== entorno.SECRETO_ORIGEN) return respuesta(403, { ok: false });
    if ((evento.requestContext?.http?.method ?? 'POST') !== 'POST') return respuesta(405, { ok: false });

    const d = leerCuerpo(evento);
    if (!d) return respuesta(400, { ok: false, error: 'cuerpo' });
    const quiereHtml = !(h.accept ?? '').includes('application/json');
    const gracias = d.idioma === 'en' ? '/en/thanks/' : '/gracias/';

    // A un robot se le responde como si todo hubiera salido bien, sin guardar nada.
    if (esRobot(d)) return quiereHtml ? { statusCode: 303, headers: { Location: gracias } } : respuesta(200, { ok: true });

    const { datos, error } = validar(d);
    if (error) return respuesta(422, { ok: false, error });

    const id = randomUUID();
    const fecha = new Date().toISOString();
    const registro = {
      id,
      fecha,
      ...datos,
      autorizacion: {
        otorgada: true,
        version: VERSION_AUTORIZACION,
        texto: datos.idioma === 'en' ? 'Privacy notice authorization (website demo form)' : 'Autorización del aviso de privacidad (formulario de demo del sitio)',
        // Detrás de CloudFront, la IP del visitante es la primera de x-forwarded-for.
        ip: (h['x-forwarded-for'] ?? '').split(',')[0].trim() || evento.requestContext?.http?.sourceIp || '',
        navegador: (h['user-agent'] ?? '').slice(0, 300),
        fecha,
      },
    };
    await servicios.guardar(`solicitudes/${fecha.slice(0, 7)}/${fecha}-${id}.json`, JSON.stringify(registro, null, 2));

    const texto = [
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
      `Autorización de datos: versión ${VERSION_AUTORIZACION}, ${fecha}, IP ${registro.autorizacion.ip}`,
      `Id: ${id}`,
    ].join('\n');
    await servicios.avisar(`Demo: ${datos.institucion} (${datos.pais})`.slice(0, 150), texto, datos.correo);

    return quiereHtml ? { statusCode: 303, headers: { Location: gracias } } : respuesta(200, { ok: true });
  };
}

// Servicios reales de AWS. Los SDK vienen incluidos en el entorno de Lambda.
let manejadorAws;
export const handler = async (evento) => {
  if (!manejadorAws) {
    const { S3Client, PutObjectCommand } = await import('@aws-sdk/client-s3');
    const { SESv2Client, SendEmailCommand } = await import('@aws-sdk/client-sesv2');
    const s3 = new S3Client({});
    const ses = new SESv2Client({});
    manejadorAws = crearManejador({
      guardar: (clave, json) =>
        s3.send(new PutObjectCommand({ Bucket: process.env.BUCKET, Key: clave, Body: json, ContentType: 'application/json', ServerSideEncryption: 'AES256' })),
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

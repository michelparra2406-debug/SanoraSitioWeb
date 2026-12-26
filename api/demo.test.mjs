// Pruebas del manejador del formulario, sin AWS: node --test api/demo.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crearManejador, validar, esRobot, sinJavaScript, copiaEjemplos, ipVisitante } from './demo.mjs';

const base = () => ({
  nombre: 'Persona de Prueba',
  correo: 'prueba@ejemplo.com',
  institucion: 'IPS de Prueba',
  pais: 'CO',
  tamano: '2 a 5',
  autorizacion: 'si',
  idioma: 'es',
  inicio: String(Date.now() - 10000),
});

const evento = (datos, { json = true, secreto = 's3cr3t', cabeceras = {} } = {}) => ({
  headers: {
    'content-type': json ? 'application/json' : 'application/x-www-form-urlencoded',
    accept: json ? 'application/json' : 'text/html',
    'x-origen-sanora': secreto,
    'cloudfront-viewer-address': '203.0.113.5:51234',
    ...cabeceras,
  },
  body: json ? JSON.stringify(datos) : new URLSearchParams(datos).toString(),
  requestContext: { http: { method: 'POST', sourceIp: '130.176.0.1' } },
});

const preparar = ({ enLaHora = 1, correosPorHora } = {}) => {
  const guardados = [];
  const avisos = [];
  const manejador = crearManejador(
    {
      guardar: async (k, j) => guardados.push([k, JSON.parse(j)]),
      contarHora: async () => enLaHora,
      avisar: async (...a) => avisos.push(a),
    },
    { SECRETO_ORIGEN: 's3cr3t', DOMINIO: 'prueba', CORREOS_POR_HORA: correosPorHora },
  );
  return { manejador, guardados, avisos };
};

test('una solicitud válida se guarda con la prueba de la autorización y avisa por correo', async () => {
  const { manejador, guardados, avisos } = preparar();
  const r = await manejador(evento(base()));
  assert.equal(r.statusCode, 200);
  assert.equal(guardados.length, 1);
  assert.match(guardados[0][0], /^solicitudes\/\d{4}-\d{2}\//);
  assert.equal(guardados[0][1].sinJavaScript, false);
  assert.equal(guardados[0][1].autorizacion.otorgada, true);
  assert.equal(guardados[0][1].autorizacion.ip, '203.0.113.5');
  assert.equal(avisos.length, 1);
  assert.match(avisos[0][0], /^\[Formulario web, sin verificar\]/);
  assert.equal(avisos[0][2], 'prueba@ejemplo.com');
});

test('pasado el tope de la hora, la solicitud se guarda pero no se manda el correo', async () => {
  const { manejador, guardados, avisos } = preparar({ enLaHora: 21, correosPorHora: '20' });
  const r = await manejador(evento(base()));
  assert.equal(r.statusCode, 200);
  assert.equal(guardados.length, 1);
  assert.equal(avisos.length, 0);
});

test('sin autorización no se guarda nada', async () => {
  const { manejador, guardados } = preparar();
  const r = await manejador(evento({ ...base(), autorizacion: '' }));
  assert.equal(r.statusCode, 422);
  assert.equal(guardados.length, 0);
});

test('sin el secreto de CloudFront, o con uno de otro largo, responde 403', async () => {
  const { manejador } = preparar();
  assert.equal((await manejador(evento(base(), { secreto: 'otro' }))).statusCode, 403);
  assert.equal((await manejador(evento(base(), { secreto: '' }))).statusCode, 403);
});

test('el envío sin JavaScript redirige a la página de gracias del idioma', async () => {
  const { manejador } = preparar();
  const r = await manejador(evento({ ...base(), idioma: 'en' }, { json: false }));
  assert.equal(r.statusCode, 303);
  assert.equal(r.headers.Location, '/en/thanks/');
});

test('sin JavaScript la hora llega vacía: se guarda marcada y el asunto lo avisa', async () => {
  const { manejador, guardados, avisos } = preparar();
  const r = await manejador(evento({ ...base(), inicio: '', sitio_web: '' }, { json: false }));
  assert.equal(r.statusCode, 303);
  assert.equal(r.headers.Location, '/gracias/');
  assert.equal(guardados.length, 1);
  assert.equal(guardados[0][1].sinJavaScript, true);
  assert.match(avisos[0][0], /^\[Formulario web, posible robot\]/);
  assert.match(avisos[0][1], /Enviada sin JavaScript/);
});

test('sin JavaScript también valen el campo trampa, la autorización y el tope de correos', async () => {
  const datos = { ...base(), inicio: '' };
  const trampa = preparar();
  await trampa.manejador(evento({ ...datos, sitio_web: 'http://spam' }, { json: false }));
  assert.equal(trampa.guardados.length + trampa.avisos.length, 0);
  const sinAutorizar = preparar();
  assert.equal((await sinAutorizar.manejador(evento({ ...datos, autorizacion: '' }, { json: false }))).statusCode, 422);
  assert.equal(sinAutorizar.guardados.length, 0);
  const tope = preparar({ enLaHora: 21, correosPorHora: '20' });
  await tope.manejador(evento(datos, { json: false }));
  assert.equal(tope.guardados.length, 1);
  assert.equal(tope.avisos.length, 0);
});

test('se descarta a quien copia los textos de ejemplo del formulario, con o sin JavaScript', async () => {
  for (const inicio of ['', String(Date.now() - 10000)]) {
    for (const extra of [{ institucion: 'Ej.: 57 300 000 0000 Institución' }, { institucion: 'E.g.: 1 000 000 0000 Organization' }, { cargo: 'Cargo Ej.: nombre@institucion.com' }]) {
      const { manejador, guardados, avisos } = preparar();
      const r = await manejador(evento({ ...base(), inicio, ...extra }, { json: false }));
      assert.equal(r.statusCode, 303);
      assert.equal(guardados.length + avisos.length, 0);
    }
  }
});

test('los textos de ejemplo del sitio siguen teniendo la forma que reconoce el filtro', async () => {
  for (const idioma of ['es', 'en']) {
    const { default: t } = await import(`../src/textos/${idioma}.mjs`);
    for (const ejemplo of Object.values(t.contacto.ejemplos)) assert.equal(copiaEjemplos({ institucion: ejemplo }), true, ejemplo);
  }
});

test('una persona no se confunde con un robot por textos parecidos', () => {
  for (const d of [
    { institucion: 'Clínica Ejemplar' }, { institucion: 'Centro Médico EJ' }, { institucion: 'IPS Reloj.: Sede Norte' },
    { telefono: '+57 300 000 0001' }, { nombre: 'E. G. Ruiz' }, { mensaje: 'Necesitamos módulos, ej.: facturación' },
  ]) assert.equal(copiaEjemplos(d), false, JSON.stringify(d));
});

test('un robot recibe éxito pero no se guarda nada', async () => {
  for (const datos of [{ ...base(), sitio_web: 'http://spam' }, { ...base(), inicio: undefined }]) {
    const { manejador, guardados, avisos } = preparar();
    const r = await manejador(evento(datos));
    assert.equal(r.statusCode, 200);
    assert.equal(guardados.length + avisos.length, 0);
  }
});

test('validaciones', () => {
  assert.equal(validar({ ...base(), correo: 'no-es-correo' }).error, 'correo');
  assert.equal(validar({ ...base(), pais: 'ES' }).error, 'pais');
  assert.equal(validar({ ...base(), nombre: 'x'.repeat(121) }).error, 'largo:nombre');
  assert.equal(validar({ ...base(), institucion: '  ' }).error, 'requerido:institucion');
  const { datos } = validar({ ...base(), institucion: 'IPS\r\nBcc: otro@x.com', mensaje: 'línea 1\nlínea 2' });
  assert.equal(datos.institucion.includes('\n') || datos.institucion.includes('\r'), false);
  assert.equal(datos.mensaje, 'línea 1\nlínea 2');
});

test('detección de robots por la hora de carga', () => {
  const ahora = Date.now();
  assert.equal(esRobot({ inicio: String(ahora - 1000) }, ahora), true);
  assert.equal(esRobot({ inicio: String(ahora - 5000) }, ahora), false);
  assert.equal(esRobot({}, ahora), true);
  assert.equal(esRobot({ inicio: '' }, ahora), false);
  assert.equal(sinJavaScript({ inicio: '' }), true);
  assert.equal(sinJavaScript({}), false);
  assert.equal(esRobot({ inicio: 'abc' }, ahora), true);
  assert.equal(esRobot({ inicio: String(ahora + 3_600_000) }, ahora), true);
});

test('IP del visitante: CloudFront-Viewer-Address, o la última de x-forwarded-for', () => {
  assert.equal(ipVisitante({ 'cloudfront-viewer-address': '198.51.100.10:46532' }), '198.51.100.10');
  assert.equal(ipVisitante({ 'cloudfront-viewer-address': '2001:db8::1:46532' }), '2001:db8::1');
  assert.equal(ipVisitante({ 'x-forwarded-for': '1.2.3.4, 198.51.100.10' }), '198.51.100.10');
  assert.equal(ipVisitante({}, '10.0.0.1'), '10.0.0.1');
});

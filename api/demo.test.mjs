// Pruebas del manejador del formulario, sin AWS: node --test api/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crearManejador, validar, esRobot } from './demo.mjs';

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

const evento = (datos, { json = true, secreto = 's3cr3t' } = {}) => ({
  headers: {
    'content-type': json ? 'application/json' : 'application/x-www-form-urlencoded',
    accept: json ? 'application/json' : 'text/html',
    'x-origen-sanora': secreto,
  },
  body: json ? JSON.stringify(datos) : new URLSearchParams(datos).toString(),
  requestContext: { http: { method: 'POST', sourceIp: '203.0.113.5' } },
});

const preparar = () => {
  const guardados = [];
  const avisos = [];
  const manejador = crearManejador(
    { guardar: async (k, j) => guardados.push([k, JSON.parse(j)]), avisar: async (...a) => avisos.push(a) },
    { SECRETO_ORIGEN: 's3cr3t', DOMINIO: 'prueba' },
  );
  return { manejador, guardados, avisos };
};

test('una solicitud válida se guarda con la prueba de la autorización y avisa por correo', async () => {
  const { manejador, guardados, avisos } = preparar();
  const r = await manejador(evento(base()));
  assert.equal(r.statusCode, 200);
  assert.equal(guardados.length, 1);
  assert.match(guardados[0][0], /^solicitudes\/\d{4}-\d{2}\//);
  assert.equal(guardados[0][1].autorizacion.otorgada, true);
  assert.equal(guardados[0][1].autorizacion.ip, '203.0.113.5');
  assert.equal(avisos.length, 1);
  assert.equal(avisos[0][2], 'prueba@ejemplo.com');
});

test('sin autorización no se guarda nada', async () => {
  const { manejador, guardados } = preparar();
  const r = await manejador(evento({ ...base(), autorizacion: '' }));
  assert.equal(r.statusCode, 422);
  assert.equal(guardados.length, 0);
});

test('sin el secreto de CloudFront responde 403', async () => {
  const { manejador } = preparar();
  const r = await manejador(evento(base(), { secreto: 'otro' }));
  assert.equal(r.statusCode, 403);
});

test('el envío sin JavaScript redirige a la página de gracias del idioma', async () => {
  const { manejador } = preparar();
  const r = await manejador(evento({ ...base(), idioma: 'en' }, { json: false }));
  assert.equal(r.statusCode, 303);
  assert.equal(r.headers.Location, '/en/thanks/');
});

test('un robot recibe éxito pero no se guarda nada', async () => {
  const { manejador, guardados, avisos } = preparar();
  const r = await manejador(evento({ ...base(), sitio_web: 'http://spam' }));
  assert.equal(r.statusCode, 200);
  assert.equal(guardados.length + avisos.length, 0);
});

test('validaciones', () => {
  assert.equal(validar({ ...base(), correo: 'no-es-correo' }).error, 'correo');
  assert.equal(validar({ ...base(), pais: 'ES' }).error, 'pais');
  assert.equal(validar({ ...base(), nombre: 'x'.repeat(121) }).error, 'largo:nombre');
  assert.equal(validar({ ...base(), institucion: '  ' }).error, 'requerido:institucion');
  assert.equal(esRobot({ inicio: String(Date.now() - 1000) }), true);
  assert.equal(esRobot({ inicio: String(Date.now() - 5000) }), false);
});

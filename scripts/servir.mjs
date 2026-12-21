// Servidor local: construye el sitio, lo sirve en http://localhost:4321 y reconstruye al cambiar src/ o public/.
// POST /api/demo usa el mismo manejador de la Lambda, sin AWS: guarda la solicitud en .solicitudes-local/.
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { watch, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { construir } from './construir.mjs';
import { crearManejador } from '../api/demo.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(raiz, 'dist');
const puerto = Number(process.env.PORT) || 4321;
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };

const carpetaLocal = path.join(raiz, '.solicitudes-local');
const manejador = crearManejador(
  {
    guardar: async (clave, json) => {
      const destino = path.join(carpetaLocal, clave.replaceAll(':', '-'));
      await mkdir(path.dirname(destino), { recursive: true });
      await writeFile(destino, json);
    },
    contarHora: async () => 1,
    avisar: async (asunto) => console.log(`[demo] correo simulado: ${asunto}`),
  },
  { DOMINIO: `localhost:${puerto}` },
);

await construir();

let pendiente;
for (const dir of ['src', 'public']) {
  watch(path.join(raiz, dir), { recursive: true }, (_, archivo) => {
    if (archivo && archivo.startsWith('img')) return;
    clearTimeout(pendiente);
    pendiente = setTimeout(() => construir().catch((err) => console.error(err)), 150);
  });
}

createServer(async (req, res) => {
  const u = new URL(req.url, `http://localhost:${puerto}`);
  if (u.pathname === '/api/demo') {
    let cuerpo = '';
    for await (const trozo of req) cuerpo += trozo;
    const r = await manejador({ headers: Object.fromEntries(Object.entries(req.headers).map(([k, v]) => [k, String(v)])), body: cuerpo, requestContext: { http: { method: req.method, sourceIp: req.socket.remoteAddress } } });
    res.writeHead(r.statusCode, r.headers ?? {});
    return res.end(r.body ?? '');
  }
  let archivo = path.join(dist, decodeURIComponent(u.pathname));
  if (!archivo.startsWith(dist)) return res.writeHead(400).end();
  if (existsSync(archivo) && statSync(archivo).isDirectory()) archivo = path.join(archivo, 'index.html');
  try {
    const datos = await readFile(archivo);
    res.writeHead(200, { 'Content-Type': tipos[path.extname(archivo)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(datos);
  } catch {
    res.writeHead(404, { 'Content-Type': tipos['.html'] });
    res.end(await readFile(path.join(dist, '404.html')));
  }
}).listen(puerto, () => console.log(`Sitio en http://localhost:${puerto}`));

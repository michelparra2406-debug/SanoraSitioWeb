// Revisa dist/ antes de publicar. Falla (código 1) si encuentra algo que no debe salir.
// - Palabras prohibidas por las reglas del producto y promesas de más.
// - Enlaces internos rotos.
// - Título, descripción, canónica y alternas de idioma en cada página.
// Con --publicar también falla si queda algún dato PENDIENTE (correo, responsable…).
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(raiz, 'dist');
const publicar = process.argv.includes('--publicar');

const prohibidas = [
  [/tablero/i, 'la palabra «tablero»'],
  [/dashboard/i, '«dashboard»'],
  [/adenda|addend/i, '«adenda» (se dice «aclaración»)'],
  [/hcmedical|hismedical|escafandra|smiles/i, 'nombre de un sistema anterior o del cliente piloto'],
  [/\b(HC|HIS)\b/, 'sigla de un sistema anterior'],
  [/certificad[ao]|certified/i, '«certificada» (se dice «desarrollada conforme a»)'],
  [/\bcumple(n)?\b|compliant|compliance/i, '«cumple» o «compliant»'],
  [/HIPAA[- ](compliant|ready)/i, 'promesa de HIPAA'],
];

const errores = [];
const archivos = (await readdir(dist, { recursive: true })).filter((f) => f.endsWith('.html')).map((f) => path.join(dist, f));

for (const archivo of archivos) {
  const rel = path.relative(dist, archivo).replaceAll('\\', '/');
  const html = await readFile(archivo, 'utf8');
  const texto = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ');

  for (const [re, nombre] of prohibidas) {
    const m = texto.match(re);
    if (m) errores.push(`${rel}: contiene ${nombre} («${m[0]}»)`);
  }
  if (publicar && /PENDIENTE/.test(html)) errores.push(`${rel}: quedan datos PENDIENTE (ver src/sitio.mjs)`);

  if (!/<title>[^<]{10,}<\/title>/.test(html)) errores.push(`${rel}: sin título`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  if (!desc || desc[1].length < 50) errores.push(`${rel}: descripción ausente o corta`);
  else if (desc[1].length > 200) errores.push(`${rel}: descripción de más de 200 caracteres`);
  if (rel !== '404.html') {
    if (!html.includes('rel="canonical"')) errores.push(`${rel}: sin canónica`);
    if (!html.includes('hreflang="en"') || !html.includes('hreflang="es"')) errores.push(`${rel}: sin alternas de idioma`);
  }
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) errores.push(`${rel}: debe tener un solo h1`);
  if (/ style="/.test(html)) errores.push(`${rel}: atributo style en línea (lo bloquea la CSP)`);
  if (/<script(?![^>]*(src=|application\/ld\+json))/.test(html)) errores.push(`${rel}: script en línea (lo bloquea la CSP)`);

  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const destino = path.join(dist, decodeURIComponent(href));
    const existe = href.endsWith('/') ? existsSync(path.join(destino, 'index.html')) : existsSync(destino);
    if (!existe && !href.startsWith('/api/')) errores.push(`${rel}: enlace roto ${href}`);
  }
}

if (errores.length) {
  console.error(`Revisión: ${errores.length} problema(s)\n- ${[...new Set(errores)].join('\n- ')}`);
  process.exit(1);
}
console.log(`Revisión: ${archivos.length} páginas sin problemas${publicar ? ' (modo publicar)' : ''}.`);

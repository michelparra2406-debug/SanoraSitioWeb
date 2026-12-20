// Genera el sitio estático en dist/. Sin dependencias en tiempo de ejecución; sharp solo convierte las imágenes
// de Open Graph y el ícono de Apple (de SVG a PNG).
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(raiz, 'dist');
const publico = path.join(raiz, 'public');

// Importa los módulos sin caché, para que el servidor local vea los cambios al reconstruir.
const cargar = async (rel) => import(`${pathToFileURL(path.join(raiz, rel)).href}?v=${Date.now()}`);

export async function construir() {
  const inicio = Date.now();
  const { sitio, rutas, idiomas, sinIndexar } = await cargar('src/sitio.mjs');
  const { pagina } = await cargar('src/plantillas/base.mjs');
  const { paginas, noEncontrada } = await cargar('src/paginas.mjs');
  const textos = {
    es: (await cargar('src/textos/es.mjs')).default,
    en: (await cargar('src/textos/en.mjs')).default,
  };

  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });

  // Archivos públicos, menos css y js, que van con huella para guardarse en caché por un año.
  await cp(publico, dist, { recursive: true, filter: (f) => !/[\\/](css|js)[\\/].+/.test(path.relative(raiz, f)) });
  const activos = {};
  for (const [tipo, archivo] of [['css', 'css/sitio.css'], ['js', 'js/sitio.js']]) {
    const contenido = await readFile(path.join(publico, archivo));
    const huella = createHash('sha256').update(contenido).digest('hex').slice(0, 10);
    const nombre = archivo.replace(/\.(css|js)$/, `.${huella}.$1`);
    await mkdir(path.join(dist, path.dirname(nombre)), { recursive: true });
    await writeFile(path.join(dist, nombre), contenido);
    activos[tipo] = `/${nombre}`;
  }

  // Páginas
  const organizacion = {
    '@type': 'Organization',
    '@id': `${sitio.dominio}/#organizacion`,
    name: 'Sanora',
    url: sitio.dominio,
    logo: `${sitio.dominio}/img/sanora-512.png`,
  };
  for (const idioma of idiomas) {
    const t = textos[idioma];
    for (const clave of Object.keys(rutas)) {
      const jsonld = [];
      if (clave === 'inicio' || clave === 'planes') {
        jsonld.push({
          '@context': 'https://schema.org',
          '@graph': [
            organizacion,
            {
              '@type': 'SoftwareApplication',
              name: 'Sanora',
              applicationCategory: 'HealthApplication',
              applicationSubCategory: idioma === 'es' ? 'Historia clínica electrónica y gestión de instituciones de salud' : 'Electronic health records and healthcare practice management',
              operatingSystem: 'Web',
              description: t.descripciones.inicio,
              url: sitio.dominio + rutas.inicio[idioma],
              inLanguage: idioma,
              publisher: { '@id': `${sitio.dominio}/#organizacion` },
              areaServed: ['Latin America', 'Caribbean', 'United States'],
            },
            ...(clave === 'inicio'
              ? [{ '@type': 'WebSite', name: 'Sanora', url: sitio.dominio + rutas.inicio[idioma], inLanguage: idioma, publisher: { '@id': `${sitio.dominio}/#organizacion` } }]
              : []),
          ],
        });
      }
      const html = pagina({ t, clave, cuerpo: paginas[clave](t), activos, jsonld });
      const destino = path.join(dist, rutas[clave][idioma], 'index.html');
      await mkdir(path.dirname(destino), { recursive: true });
      await writeFile(destino, html);
    }
  }
  // 404 en español (la mayoría de visitas), con enlace al inglés en la cabecera.
  await writeFile(
    path.join(dist, '404.html'),
    pagina({ t: textos.es, clave: null, cuerpo: noEncontrada(textos.es), activos, titulo: `${textos.es.noEncontrada.titulo} · Sanora`, descripcion: textos.es.noEncontrada.texto }),
  );

  // Sitemap con alternas por idioma
  const hoy = new Date().toISOString().slice(0, 10);
  const entradas = Object.keys(rutas)
    .filter((k) => !sinIndexar.has(k))
    .flatMap((k) =>
      idiomas.map(
        (i) => `  <url>
    <loc>${sitio.dominio}${rutas[k][i]}</loc>
    <lastmod>${hoy}</lastmod>
    <xhtml:link rel="alternate" hreflang="es" href="${sitio.dominio}${rutas[k].es}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${sitio.dominio}${rutas[k].en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${sitio.dominio}${rutas[k].es}"/>
  </url>`,
      ),
    );
  await writeFile(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entradas.join('\n')}\n</urlset>\n`,
  );
  await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${sitio.dominio}/sitemap.xml\n`);

  await imagenes(textos);
  const total = (await readdir(dist, { recursive: true })).filter((f) => f.endsWith('.html')).length;
  console.log(`Sitio generado en dist/: ${total} páginas en ${Date.now() - inicio} ms`);
}

// Imágenes PNG generadas desde SVG (Open Graph por idioma, ícono de Apple y logo para datos estructurados).
// Se guardan en public/img para no regenerarlas en cada construcción.
async function imagenes(textos) {
  const dirImg = path.join(publico, 'img');
  await mkdir(dirImg, { recursive: true });
  const faltan = ['og-es.png', 'og-en.png', 'apple-touch-icon.png', 'sanora-512.png'].filter((f) => !existsSync(path.join(dirImg, f)));
  if (!faltan.length) return;
  const sharp = (await import('sharp')).default;
  const simbolo = (await readFile(path.join(publico, 'favicon.svg'), 'utf8')).replace(/<\?xml.*?\?>/, '');
  const interno = simbolo.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const og = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="a" cx="80%" cy="20%" r="60%"><stop offset="0" stop-color="#22c3b3" stop-opacity=".30"/><stop offset="1" stop-color="#22c3b3" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="10%" cy="100%" r="55%"><stop offset="0" stop-color="#2e8be6" stop-opacity=".18"/><stop offset="1" stop-color="#2e8be6" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#f4fbfa"/><rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/>
  <g transform="translate(80 80) scale(1.6)">${interno}</g>
  <text x="200" y="152" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="700" fill="#071a2b">Sanora</text>
  <text x="80" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="58" font-weight="700" fill="#071a2b">${t.idioma === 'es' ? 'Historia clínica y gestión' : 'Health records and operations'}</text>
  <text x="80" y="404" font-family="Segoe UI, Arial, sans-serif" font-size="58" font-weight="700" fill="#0b6b6b">${t.idioma === 'es' ? 'en una sola plataforma.' : 'in one platform.'}</text>
  <text x="80" y="520" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#4b5d6b">${t.idioma === 'es' ? 'Software clínico en la nube · sanorasoftware.com' : 'Cloud clinical software · sanorasoftware.com'}</text>
</svg>`;
  await sharp(Buffer.from(og(textos.es))).png().toFile(path.join(dirImg, 'og-es.png'));
  await sharp(Buffer.from(og(textos.en))).png().toFile(path.join(dirImg, 'og-en.png'));
  await sharp(Buffer.from(simbolo)).resize(180, 180).flatten({ background: '#0b6b6b' }).png().toFile(path.join(dirImg, 'apple-touch-icon.png'));
  await sharp(Buffer.from(simbolo)).resize(512, 512).png().toFile(path.join(dirImg, 'sanora-512.png'));
  for (const f of faltan) await cp(path.join(dirImg, f), path.join(dist, 'img', f));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  construir().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

import { sitio, rutas, url, e, sinIndexar } from '../sitio.mjs';
import { icono, marca } from './iconos.mjs';

// Página completa: cabecera, contenido y pie. `activos` trae las rutas con huella (css y js) que arma la construcción.
export function pagina({ t, clave, cuerpo, activos, jsonld = [], titulo, descripcion }) {
  const idioma = t.idioma;
  const otro = idioma === 'es' ? 'en' : 'es';
  const ruta = clave ? url(clave, idioma) : null;
  const canonica = ruta ? sitio.dominio + ruta : null;
  const tituloFinal = titulo ?? t.titulos[clave];
  const descFinal = descripcion ?? t.descripciones[clave];
  const indexar = clave && !sinIndexar.has(clave);
  const imagenOg = `${sitio.dominio}/img/og-${idioma}.png`;

  const alternas = clave
    ? `<link rel="alternate" hreflang="es" href="${sitio.dominio}${rutas[clave].es}">
  <link rel="alternate" hreflang="en" href="${sitio.dominio}${rutas[clave].en}">
  <link rel="alternate" hreflang="x-default" href="${sitio.dominio}${rutas[clave].es}">`
    : '';

  const datos = jsonld.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replaceAll('<', '\\u003c')}</script>`).join('\n  ');

  return `<!DOCTYPE html>
<html lang="${idioma}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(tituloFinal)}</title>
  <meta name="description" content="${e(descFinal)}">
  ${indexar ? '' : '<meta name="robots" content="noindex">'}
  ${canonica ? `<link rel="canonical" href="${canonica}">` : ''}
  ${alternas}
  <meta name="theme-color" content="#ffffff">
  <meta name="color-scheme" content="light">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
  <link rel="preload" href="/fuentes/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${activos.css}">
  <script src="${activos.js}" defer></script>
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sanora">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:title" content="${e(tituloFinal)}">
  <meta property="og:description" content="${e(descFinal)}">
  ${canonica ? `<meta property="og:url" content="${canonica}">` : ''}
  <meta property="og:image" content="${imagenOg}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Sanora">
  <meta name="twitter:card" content="summary_large_image">
  ${datos}
</head>
<body>
  <a class="saltar" href="#contenido">${e(t.saltar)}</a>
  ${cabecera(t, clave, otro)}
  <main id="contenido" tabindex="-1">
${cuerpo}
  </main>
  ${pie(t)}
</body>
</html>
`;
}

function cabecera(t, clave, otro) {
  const idioma = t.idioma;
  const enlaces = ['modulos', 'planes', 'migracion', 'seguridad', 'nosotros']
    .map((k) => `<li><a href="${url(k, idioma)}"${k === clave ? ' aria-current="page"' : ''}>${e(t.nav[k])}</a></li>`)
    .join('');
  const destinoOtro = clave ? url(clave, otro) : url('inicio', otro);
  return `<header class="cabecera">
    <div class="contenedor cabecera-fila">
      <a class="marca" href="${url('inicio', idioma)}" aria-label="Sanora, ${idioma === 'es' ? 'inicio' : 'home'}">${marca()}${palabra(idioma)}</a>
      <button class="boton-menu" type="button" aria-expanded="false" aria-controls="navegacion">${icono('menu')}<span class="solo-lector">${e(t.menu)}</span></button>
      <nav id="navegacion" class="navegacion" aria-label="${idioma === 'es' ? 'Principal' : 'Main'}">
        <ul>${enlaces}</ul>
        <div class="nav-acciones">
          <a class="idioma" href="${destinoOtro}" hreflang="${otro}" lang="${otro}">${icono('globo')}${e(t.otroIdioma)}</a>
          <a class="boton boton-primario" href="${url('contacto', idioma)}">${e(t.ctaDemo)}</a>
        </div>
      </nav>
    </div>
  </header>`;
}

// Nombre con el eslogan debajo (tipografía Lexend).
const palabra = (idioma) =>
  `<span class="marca-texto"><span class="marca-nombre">Sanora</span><span class="marca-lema">${idioma === 'es' ? 'software clínico' : 'clinical software'}</span></span>`;

function pie(t) {
  const i = t.idioma;
  const col = (titulo, claves) =>
    `<div><h2>${e(titulo)}</h2><ul>${claves.map(([k, txt]) => `<li><a href="${url(k, i)}">${e(txt)}</a></li>`).join('')}</ul></div>`;
  const legalNombres = i === 'es'
    ? [['privacidad', 'Aviso de privacidad'], ['cookies', 'Cookies'], ['terminos', 'Términos de uso']]
    : [['privacidad', 'Privacy notice'], ['cookies', 'Cookies'], ['terminos', 'Terms of use']];
  return `<footer class="pie">
    <div class="contenedor pie-rejilla">
      <div class="pie-marca">
        <a class="marca" href="${url('inicio', i)}">${marca()}${palabra(i)}</a>
        <p>${e(t.pie.lema)}</p>
      </div>
      ${col(t.pie.producto, [['modulos', t.nav.modulos], ['planes', t.nav.planes], ['migracion', t.nav.migracion], ['seguridad', t.nav.seguridad]])}
      ${col(t.pie.empresa, [['nosotros', t.nav.nosotros], ['contacto', t.ctaDemo]])}
      ${col(t.pie.legal, legalNombres)}
    </div>
    <div class="contenedor pie-final">
      <p>© ${new Date().getFullYear()} Sanora. ${e(t.pie.derechos)}</p>
      <p>${e(t.pie.hecho)}</p>
    </div>
  </footer>`;
}

// Encabezado de las páginas internas.
export const encabezado = (titulo, subtitulo, extra = '') => `
    <section class="encabezado">
      <div class="contenedor">
        <h1>${e(titulo)}</h1>
        ${subtitulo ? `<p class="entrada">${e(subtitulo)}</p>` : ''}
        ${extra}
      </div>
    </section>`;

// Franja final con llamada a la demo.
export const franjaDemo = (t) => `
    <section class="franja-demo">
      <div class="contenedor franja-demo-caja">
        <div>
          <h2>${e(t.inicio.ctaTitulo)}</h2>
          <p>${e(t.inicio.ctaTexto)}</p>
        </div>
        <a class="boton boton-primario boton-grande" href="${url('contacto', t.idioma)}">${e(t.ctaDemo)}${icono('flecha')}</a>
      </div>
    </section>`;

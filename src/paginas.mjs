// Contenido de cada página. Cada función recibe los textos del idioma y devuelve el cuerpo en HTML.
import { sitio, url, e } from './sitio.mjs';
import { icono } from './plantillas/iconos.mjs';
import { encabezado, franjaDemo } from './plantillas/base.mjs';
import { maquetaHeroe, maquetaAgenda, maquetaHistoria, maquetaFactura } from './plantillas/maquetas.mjs';
import { paises } from './textos/paises.mjs';
import { legal } from './textos/legal.mjs';
import { normasPorPais, consulta } from './textos/normas.mjs';

const lista = (items, clase = 'lista-check') =>
  `<ul class="${clase}">${items.map((i) => `<li>${icono('check')}<span>${e(i)}</span></li>`).join('')}</ul>`;

const tarjeta = ({ icono: ic, titulo, texto }, nivel = 3) =>
  `<article class="tarjeta">${ic ? `<span class="tarjeta-icono">${icono(ic)}</span>` : ''}<h${nivel}>${e(titulo)}</h${nivel}><p>${e(texto)}</p></article>`;

const tarjetasPlanes = (t) => {
  const p = t.planes;
  return `<div class="planes">${p.lista
    .map(
      (pl) => `<article class="plan${pl.destacado ? ' plan-destacado' : ''}">
          ${pl.destacado ? `<p class="plan-sello">${e(p.destacado)}</p>` : ''}
          <h3>${e(pl.nombre)}</h3>
          <p class="plan-para">${e(pl.para)}</p>
          ${lista(pl.items)}
          <a class="boton ${pl.destacado ? 'boton-primario' : 'boton-secundario'}" href="${url('contacto', t.idioma)}?plan=${encodeURIComponent(pl.nombre)}">${e(p.cotizar)}</a>
        </article>`,
    )
    .join('')}</div>`;
};

// Decorativa: el nombre del país siempre va al lado. Windows no dibuja las banderas en emoji, por eso son SVG propios.
const bandera = (clave) => `<img class="bandera" src="/img/banderas/${clave}.svg" alt="" width="27" height="18">`;

// Normas por país: un documento clínico cuyos campos llevan al margen el artículo que los regula. Sin JavaScript se ven
// todos los países, uno debajo del otro; sitio.js los convierte en pestañas.
const normasPais = (t) => {
  const x = t.seguridad;
  const i = t.idioma === 'es' ? 0 : 1;
  const campo = (c, abierto) => `<details class="norma-campo"${abierto ? ' open' : ''}>
                  <summary>
                    <span class="norma-dato"><b>${e(c.campo[i])}</b><span>${e(c.muestra[i])}</span></span>
                    <span class="norma-cita"><b>${e(c.ref[i])}</b><span>${e(c.norma[i])}</span></span>
                  </summary>
                  <div class="norma-detalle">
                    <div><h5>${e(x.normaExige)}</h5><p>${e(c.exige[i])}</p><a href="${e(c.fuente)}" target="_blank" rel="noopener noreferrer">${e(x.normaFuente)}<span class="solo-lector">: ${e(c.norma[i])}, ${e(c.ref[i])}</span></a></div>
                    <div class="norma-sanora"><h5>${e(x.normaSanora)}</h5><p>${e(c.sanora[i])}</p></div>
                  </div>
                </details>`;
  return `<div class="normas" data-normas>
          <div class="normas-paises" data-etiqueta="${e(x.normaPais)}" hidden>${normasPorPais
            .map((p) => `<button type="button" id="pestana-${p.clave}" data-panel="normas-${p.clave}">${bandera(p.clave)}${e(p.pais[i])}</button>`)
            .join('')}</div>
          ${normasPorPais
            .map((p) => `<article class="norma-hoja" id="normas-${p.clave}">
            <header class="norma-hoja-cabeza">
              <div><h3>${bandera(p.clave)}${e(p.pais[i])}</h3><p>${p.grupos.reduce((n, g) => n + g.campos.length, 0)} ${e(x.normaCampos)}</p></div>
              <span class="etiqueta">${e(p.alcance[i])}</span>
            </header>
            ${p.grupos
              .map((g, gi) => `<section class="norma-grupo"><h4>${e(g.titulo[i])}</h4><div>${g.campos.map((c, ci) => campo(c, gi === 0 && ci === 0)).join('')}</div></section>`)
              .join('')}
            <p class="norma-nota">${e(p.nota[i])}</p>
          </article>`)
            .join('')}
          <p class="nota-legal">${e(x.normaAviso.replace('{fecha}', consulta))}</p>
        </div>`;
};

export const paginas = {
  inicio(t) {
    const x = t.inicio;
    return `
    <section class="heroe">
      <div class="heroe-fondo" aria-hidden="true"></div>
      <div class="contenedor heroe-rejilla">
        <div class="heroe-texto">
          <p class="antetitulo">${e(x.antetitulo)}</p>
          <h1>${e(x.titulo)}</h1>
          <p class="entrada">${e(x.subtitulo)}</p>
          <div class="acciones">
            <a class="boton boton-primario boton-grande" href="${url('contacto', t.idioma)}">${e(t.ctaDemo)}${icono('flecha')}</a>
            <a class="boton boton-fantasma boton-grande" href="${url('modulos', t.idioma)}">${e(t.ctaModulos)}</a>
          </div>
          <ul class="sellos">${x.sellos.map((s) => `<li>${icono('check')}${e(s)}</li>`).join('')}</ul>
        </div>
        ${maquetaHeroe(t.idioma)}
      </div>
      <p class="contenedor mercados">${icono('globo')}${e(x.mercados)}</p>
    </section>

    <section class="seccion">
      <div class="contenedor">
        <div class="cabeza-seccion">
          <h2>${e(x.pilaresTitulo)}</h2>
          <p>${e(x.pilaresTexto)}</p>
        </div>
        <div class="rejilla-3 pilares">${x.pilares.map((p) => tarjeta(p)).join('')}</div>
      </div>
    </section>

    <section class="seccion seccion-suave">
      <div class="contenedor">
        <div class="cabeza-seccion"><h2>${e(x.difTitulo)}</h2></div>
        <div class="rejilla-3">${x.diferenciadores.map((d) => tarjeta(d)).join('')}</div>
      </div>
    </section>

    <section class="seccion">
      <div class="contenedor">
        <div class="cabeza-seccion">
          <h2>${e(x.vistaTitulo)}</h2>
          <p>${e(x.vistaTexto)}</p>
        </div>
        <div class="rejilla-3 vistas">
          ${[maquetaAgenda, maquetaHistoria, maquetaFactura]
            .map((m, i) => `<figure class="vista">${m(t.idioma)}<figcaption><b>${e(x.vistas[i].titulo)}</b>${e(x.vistas[i].texto)}</figcaption></figure>`)
            .join('')}
        </div>
      </div>
    </section>

    <section class="seccion seccion-oscura">
      <div class="contenedor">
        <div class="cabeza-seccion">
          <h2>${e(x.interopTitulo)}</h2>
          <p>${e(x.interopTexto)}</p>
        </div>
        <div class="rejilla-2">
          ${x.paises
            .map(
              (p) => `<article class="pais">
                <div class="pais-cabeza"><h3>${p.bandera ? bandera(p.bandera) : icono('globo')}${e(p.pais)}</h3><span class="etiqueta">${e(p.estado)}</span></div>
                ${lista(p.items)}
              </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="seccion">
      <div class="contenedor">
        <div class="cabeza-seccion">
          <h2>${e(x.planesTitulo)}</h2>
          <p>${e(x.planesTexto)}</p>
        </div>
        ${tarjetasPlanes(t)}
        <p class="centro"><a class="enlace-flecha" href="${url('planes', t.idioma)}">${e(x.verPlanes)}${icono('flecha')}</a></p>
      </div>
    </section>

    <section class="seccion seccion-suave">
      <div class="contenedor seguridad-resumen">
        <span class="seguridad-icono">${icono('escudo')}</span>
        <div>
          <h2>${e(x.seguridadTitulo)}</h2>
          <p>${e(x.seguridadTexto)}</p>
          <a class="enlace-flecha" href="${url('seguridad', t.idioma)}">${e(x.verSeguridad)}${icono('flecha')}</a>
        </div>
      </div>
    </section>
${franjaDemo(t)}`;
  },

  modulos(t) {
    const x = t.modulos;
    const indice = `<nav class="indice" aria-label="${t.idioma === 'es' ? 'Áreas' : 'Areas'}">${x.areas
      .map((a) => `<a href="#${a.id}">${e(a.titulo)}</a>`)
      .join('')}</nav>`;
    return `${encabezado(x.titulo, x.subtitulo, indice)}
    ${x.areas
      .map(
        (a, i) => `<section class="seccion${i % 2 ? ' seccion-suave' : ''}" id="${a.id}" aria-labelledby="t-${a.id}">
      <div class="contenedor">
        <h2 id="t-${a.id}">${e(a.titulo)}</h2>
        <div class="rejilla-2 modulos">
          ${a.modulos
            .map(
              (m) => `<article class="modulo">
              <div class="modulo-cabeza"><h3>${e(m.nombre)}</h3>${m.estado ? `<span class="etiqueta etiqueta-ambar">${e(m.estado)}</span>` : ''}</div>
              <p>${e(m.texto)}</p>
              ${m.componentes ? `<p class="modulo-sub">${e(x.requiere)}</p><ul class="fichas">${m.componentes.map((c) => `<li>${e(c)}</li>`).join('')}</ul>` : ''}
            </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>`,
      )
      .join('')}
${franjaDemo(t)}`;
  },

  planes(t) {
    const x = t.planes;
    return `${encabezado(x.titulo, x.subtitulo)}
    <section class="seccion">
      <div class="contenedor">
        ${tarjetasPlanes(t)}
      </div>
    </section>
    <section class="seccion seccion-suave">
      <div class="contenedor rejilla-2">
        <div>
          <h2>${e(x.adicionalesTitulo)}</h2>
          ${lista(x.adicionales)}
        </div>
        <div>
          <h2>${e(x.notasTitulo)}</h2>
          <ul class="notas">${x.notas.map((n) => `<li>${e(n)}</li>`).join('')}</ul>
        </div>
      </div>
    </section>
${franjaDemo(t)}`;
  },

  migracion(t) {
    const x = t.migracion;
    return `${encabezado(x.titulo, x.subtitulo)}
    <section class="seccion">
      <div class="contenedor">
        <ol class="pasos">${x.pasos
          .map((p, i) => `<li class="paso"><span class="paso-numero">${i + 1}</span><h2>${e(p.titulo)}</h2><p>${e(p.texto)}</p></li>`)
          .join('')}</ol>
      </div>
    </section>
    <section class="seccion seccion-suave">
      <div class="contenedor">
        <div class="cabeza-seccion"><h2>${e(x.garantiasTitulo)}</h2></div>
        <div class="rejilla-3">${x.garantias.map((g) => tarjeta(g)).join('')}</div>
      </div>
    </section>
${franjaDemo(t)}`;
  },

  seguridad(t) {
    const x = t.seguridad;
    return `${encabezado(x.titulo, x.subtitulo)}
    <section class="seccion">
      <div class="contenedor">
        <h2>${e(x.medidasTitulo)}</h2>
        <div class="rejilla-4">${x.medidas.map((m) => tarjeta({ ...m, icono: 'escudo' })).join('')}</div>
      </div>
    </section>
    <section class="seccion seccion-suave">
      <div class="contenedor" id="normas">
        <div class="cabeza-seccion"><h2>${e(x.normaTitulo)}</h2><p>${e(x.normaTexto)}</p></div>
        ${normasPais(t)}
      </div>
    </section>
    <section class="seccion">
      <div class="contenedor rejilla-2">
        <div><h2>${e(x.otrosTitulo)}</h2><p>${e(x.otrosTexto)}</p></div>
        <div><h2>${e(x.mejoraTitulo)}</h2><p>${e(x.mejoraTexto)}</p></div>
      </div>
    </section>
${franjaDemo(t)}`;
  },

  nosotros(t) {
    const x = t.nosotros;
    return `${encabezado(x.titulo, x.subtitulo)}
    <section class="seccion">
      <div class="contenedor texto-largo">
        <h2>${e(x.historiaTitulo)}</h2>
        ${x.historia.map((p) => `<p>${e(p)}</p>`).join('')}
      </div>
    </section>
    <section class="seccion seccion-suave">
      <div class="contenedor">
        <div class="cabeza-seccion"><h2>${e(x.principiosTitulo)}</h2></div>
        <div class="rejilla-4">${x.principios.map((p) => tarjeta(p)).join('')}</div>
      </div>
    </section>
${franjaDemo(t)}`;
  },

  contacto(t) {
    const x = t.contacto;
    const c = x.campos;
    const i = t.idioma;
    const obl = `<span class="obligatorio" aria-hidden="true">*</span>`;
    const campo = (id, etiqueta, control, ayuda = '') => `
          <div class="campo">
            <label for="${id}">${e(etiqueta)}${control.includes('required') ? obl : ''}</label>
            ${control}
            ${ayuda ? `<p class="ayuda" id="${id}-ayuda">${e(ayuda)}</p>` : ''}
            <p class="error" id="${id}-error" hidden></p>
          </div>`;
    const opcionesPais = paises
      .map(([cod, es, en]) => [cod, i === 'es' ? es : en])
      .sort((a, b) => (a[0] === 'XX' ? 1 : b[0] === 'XX' ? -1 : a[1].localeCompare(b[1], i)))
      .map(([cod, nombre]) => `<option value="${cod}">${e(nombre)}</option>`)
      .join('');
    return `${encabezado(x.titulo, x.subtitulo)}
    <section class="seccion">
      <div class="contenedor contacto-rejilla">
        <aside class="contacto-lado">
          ${lista(x.ventajas)}
        </aside>
        <form class="formulario" id="formulario-demo" action="/api/demo" method="post" novalidate
          data-error-general="${e(x.errores.general)}" data-correo="${e(sitio.correo)}"
          data-error-requerido="${e(x.errores.requerido)}" data-error-correo="${e(x.errores.correo)}"
          data-error-autorizacion="${e(x.errores.autorizacion)}" data-enviando="${e(x.enviando)}"
          data-gracias="${url('gracias', i)}">
          <input type="hidden" name="idioma" value="${i}">
          <input type="hidden" name="plan" value="">
          <input type="hidden" name="inicio" value="">
          <div class="trampa" aria-hidden="true"><label for="sitio_web">No llenar</label><input type="text" id="sitio_web" name="sitio_web" tabindex="-1" autocomplete="off"></div>
          <div class="campos">
            ${campo('nombre', c.nombre, `<input id="nombre" name="nombre" type="text" autocomplete="name" maxlength="120" required>`)}
            ${campo('correo', c.correo, `<input id="correo" name="correo" type="email" autocomplete="email" maxlength="160" required aria-describedby="correo-ayuda">`, x.ejemplos.correo)}
            ${campo('telefono', c.telefono, `<input id="telefono" name="telefono" type="tel" autocomplete="tel" maxlength="40" aria-describedby="telefono-ayuda">`, x.ejemplos.telefono)}
            ${campo('institucion', c.institucion, `<input id="institucion" name="institucion" type="text" autocomplete="organization" maxlength="160" required>`)}
            ${campo('pais', c.pais, `<select id="pais" name="pais" autocomplete="country" required><option value="">${e(c.elegir)}</option>${opcionesPais}</select>`)}
            ${campo('cargo', c.cargo, `<input id="cargo" name="cargo" type="text" autocomplete="organization-title" maxlength="120">`)}
            ${campo('tamano', c.tamano, `<select id="tamano" name="tamano" required><option value="">${e(c.elegir)}</option>${x.tamanos.map((s) => `<option>${e(s)}</option>`).join('')}</select>`)}
            <div class="campo campo-ancho">
              <label for="mensaje">${e(c.mensaje)}</label>
              <textarea id="mensaje" name="mensaje" rows="4" maxlength="2000"></textarea>
            </div>
          </div>
          <div class="campo casilla">
            <input id="autorizacion" name="autorizacion" type="checkbox" value="si" required aria-describedby="autorizacion-error">
            <label for="autorizacion">${e(x.autorizacion)}${obl} <a href="${url('privacidad', i)}">${e(x.verAviso)}</a></label>
            <p class="error" id="autorizacion-error" hidden></p>
          </div>
          <div class="campo casilla">
            <input id="comercial" name="comercial" type="checkbox" value="si">
            <label for="comercial">${e(x.comercial)}</label>
          </div>
          <p class="mensaje-formulario" role="alert" hidden></p>
          <button class="boton boton-primario boton-grande" type="submit">${e(x.enviar)}</button>
        </form>
      </div>
    </section>`;
  },

  gracias(t) {
    const x = t.gracias;
    return `${encabezado(x.titulo, x.texto, `<p><a class="boton boton-primario" href="${url('inicio', t.idioma)}">${e(x.volver)}</a></p>`)}`;
  },

  privacidad: (t) => paginaLegal(t, 'privacidad'),
  cookies: (t) => paginaLegal(t, 'cookies'),
  terminos: (t) => paginaLegal(t, 'terminos'),
};

function paginaLegal(t, clave) {
  const l = legal[t.idioma];
  const doc = l[clave];
  return `${encabezado(doc.titulo, doc.intro, `<p class="nota-legal">${e(l.vigencia)}</p>`)}
    <section class="seccion">
      <div class="contenedor texto-largo">
        ${doc.secciones
          .map(
            (s) => `<h2>${e(s.titulo)}</h2>
        ${(s.parrafos ?? []).map((p) => `<p>${e(p)}</p>`).join('')}
        ${s.lista ? `<ul>${s.lista.map((li) => `<li>${e(li)}</li>`).join('')}</ul>` : ''}`,
          )
          .join('')}
      </div>
    </section>`;
}

export function noEncontrada(t) {
  const x = t.noEncontrada;
  return encabezado(x.titulo, x.texto, `<p><a class="boton boton-primario" href="${url('inicio', t.idioma)}">${e(x.volver)}</a></p>`);
}

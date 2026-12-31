# Sitio comercial de Sanora

Sitio de marketing de Sanora en [sanorasoftware.com](https://sanorasoftware.com): español (principal) e inglés en
`/en/`. Es un sitio estático generado con Node.js, sin frameworks ni dependencias en tiempo de ejecución, hospedado en
AWS (S3 + CloudFront) con un formulario de demo en Lambda + SES.

- Diseño claro, responsive hasta 375 px, accesible (WCAG AA) y sin cookies.
- SEO: título, descripción, canónica, `hreflang`, Open Graph, `sitemap.xml`, `robots.txt` y datos estructurados
  `SoftwareApplication`.
- Seguridad: CSP estricta sin scripts ni estilos en línea, HSTS y demás cabeceras desde CloudFront.

La documentación técnica completa (arquitectura, formulario, publicación, operación) está en
[docs/tecnico.md](docs/tecnico.md).

## Trabajar en local

Requiere Node.js 20 o superior.

```powershell
npm ci
npm run dev        # http://localhost:4321, se regenera al guardar
npm run build      # genera dist/ y revisa textos, enlaces y metadatos
npm test           # pruebas del formulario
```

En local, el formulario guarda las solicitudes en `.solicitudes-local/` y simula el correo.

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Textos en español | `src/textos/es.mjs` |
| Textos en inglés | `src/textos/en.mjs` |
| Privacidad, cookies y términos | `src/textos/legal.mjs` |
| Correo, responsable, NIT y dominio | `src/sitio.mjs` |
| Países del formulario | `src/textos/paises.mjs` |
| Estructura de cada página | `src/paginas.mjs` |
| Cabecera, pie y metadatos | `src/plantillas/base.mjs` |
| Pantallas de muestra (datos ficticios) | `src/plantillas/maquetas.mjs` |
| Colores y estilos | `public/css/sitio.css` |

Reglas de los textos (las vigila `npm run build`):

- Nada de «certificada» ni «cumple»: se dice «desarrollada conforme a».
- Nunca «tablero» ni «adenda» (se dice «aclaración»).
- No se nombran los sistemas anteriores ni clientes sin permiso.
- Lo que está en construcción se dice así. Cada cambio va en los dos idiomas.

## Publicar

Cada cambio que llega a `main` se construye, se revisa y se publica solo con GitHub Actions
(`.github/workflows/sitio.yml`). Los pull requests solo construyen y prueban. La publicación falla a propósito si
queda algún dato `PENDIENTE` en `src/sitio.mjs`.

La primera vez hay que crear la infraestructura: ver [infra/README.md](infra/README.md).

Sin GitHub, también se puede publicar desde AWS CloudShell: `npm run empaquetar`, subir
`paquete/sanora-sitio.tar.gz` a CloudShell, descomprimirlo y correr `bash infra/publicar.sh`. La Lambda del formulario
siempre se actualiza así, con `bash infra/publicar-lambda.sh`: GitHub no tiene permiso para tocarla.

## Licencias de terceros

Fuentes Inter y Lexend (SIL Open Font License 1.1), en `public/fuentes/` con su licencia.

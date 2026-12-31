# Sitio comercial · documentación técnica

Para quien mantiene, publica u opera el sitio [sanorasoftware.com](https://sanorasoftware.com). Explica cómo está hecho y
cómo se trabaja con él. La creación de la infraestructura, paso a paso, está en [infra/README.md](../infra/README.md).

**Este repositorio es público.** Aquí no va ninguna clave, dato de un visitante ni identificador de cuenta: se nombra la
variable o el secreto, nunca su valor.

## 1. Cómo funciona

```mermaid
flowchart LR
  V[Visitante] -->|HTTPS| CF[CloudFront]
  CF -->|páginas| S3[(S3 del sitio)]
  CF -->|/api/demo| L[Lambda sanora-sitio-demo]
  L -->|guarda| SOL[(S3 de solicitudes)]
  L -->|avisa por SES| Z[contacto@ en Zoho]
  G[GitHub Actions] -->|publica dist/| S3
  CS[CloudShell] -->|actualiza el código| L
```

- **Páginas:** HTML estático. Lo genera Node.js antes de publicar; no hay servidor web ni base de datos.
- **Formulario:** es lo único que ejecuta código en AWS.
- **DNS:** Cloudflare, en modo «solo DNS» (nube gris).
- **Aplicación Sanora:** es otro proyecto, con otro repositorio y otro servidor. Comparte el dominio (los clientes usan
  subdominios), la cuenta de AWS y la identidad de correo de SES. Su configuración está documentada en ese repositorio,
  en `docs/tecnico/aws.md`.

| Pieza | Tecnología |
|---|---|
| Generador (al construir) | Node.js 20 o superior, módulos `.mjs`, sin framework |
| Función del formulario (en AWS) | Node.js 24 en Lambda |
| Estilos y JavaScript | Un archivo CSS y uno JS, escritos a mano |
| Dependencias | Solo para construir: `sharp` (imágenes) y los paquetes de las fuentes Inter y Lexend |
| Infraestructura | Pila de CloudFormation `sanora-sitio`, región `us-east-1` |
| Integración continua | GitHub Actions, con acceso a AWS por OIDC (sin claves guardadas) |

## 2. Carpetas

| Ruta | Contenido |
|---|---|
| `src/sitio.mjs` | Dominio, correo, responsable, rutas por idioma, páginas sin indexar y la función `e()` que escapa texto |
| `src/paginas.mjs` | Contenido HTML de cada página, incluido el formulario |
| `src/plantillas/` | `base.mjs` (cabecera, pie, metadatos), `iconos.mjs` y `maquetas.mjs` (pantallas con datos ficticios) |
| `src/textos/` | Textos: `es.mjs`, `en.mjs`, `legal.mjs`, `normas.mjs` y `paises.mjs` |
| `public/` | Lo que se copia al sitio: estilos, JavaScript, fuentes, imágenes y `.well-known/security.txt` |
| `scripts/` | Construir, revisar, servir en local y empaquetar |
| `api/` | Función del formulario y sus pruebas |
| `infra/` | Plantilla de CloudFormation y scripts de publicación |

`dist/`, `paquete/` y `.solicitudes-local/` se generan y no van al repositorio.

## 3. Trabajar en local

```powershell
npm ci
npm run dev
```

El sitio queda en `http://localhost:4321` y se regenera al guardar en `src/` o `public/`. Después de un cambio hay que
recargar el navegador. El formulario usa el mismo código de la Lambda, pero guarda en `.solicitudes-local/` y el correo
solo se escribe en la consola. Si cambia `api/demo.mjs`, hay que reiniciar `npm run dev`.

| Comando | Para qué |
|---|---|
| `npm run build` | Genera `dist/` y lo revisa |
| `npm run build:publicar` | Lo mismo, y falla si queda un dato `PENDIENTE`. Es el que usa GitHub |
| `npm test` | Pruebas del formulario, sin AWS |
| `npm run empaquetar` | Arma `paquete/sanora-sitio.tar.gz` para publicar desde CloudShell |

## 4. Construcción y revisión

`scripts/construir.mjs` borra `dist/` y genera:

1. Una página por cada ruta de `src/sitio.mjs` y por idioma, más `404.html`.
2. El CSS y el JS con una huella en el nombre (`sitio.<huella>.css`). Si el contenido cambia, cambia el nombre, y por eso
   se pueden guardar un año en caché.
3. `sitemap.xml` y `robots.txt`.
4. Las imágenes de Open Graph y los íconos PNG, **solo si faltan** en `public/img/`. Para regenerarlas hay que borrarlas.

`scripts/revisar-salida.mjs` detiene la publicación si encuentra:

- Palabras prohibidas por las reglas de redacción. La lista está en el propio archivo.
- Enlaces internos rotos.
- Páginas sin título, sin descripción (de 50 a 200 caracteres), sin canónica, sin alternas de idioma o con más de un `h1`.
- Estilos o scripts en línea: la política de seguridad (CSP) los bloquearía en el navegador.

## 5. Cambios frecuentes

**Un texto.** Se edita en `es.mjs` y en `en.mjs`; siempre los dos. Tono institucional y sobrio, con «usted».

**Una página nueva:**
1. Agregar su ruta en los dos idiomas en `rutas` (`src/sitio.mjs`).
2. Agregar su función en `paginas` (`src/paginas.mjs`), con la misma clave.
3. Agregar sus textos, y su entrada en `titulos` y `descripciones`, en los dos idiomas.

**Una norma por país** (`normas.mjs`). Solo se cita lo que se leyó en la fuente oficial enlazada, y se actualiza la fecha
`consulta`. El campo `sanora` dice únicamente lo que la aplicación hace hoy. La bandera va en `public/img/banderas/`.

**El aviso de privacidad** (`legal.mjs`). Si cambia lo que se autoriza, hay que actualizar dos fechas que deben coincidir:
`versionPoliticas` en `src/sitio.mjs` y `VERSION_AUTORIZACION` en `api/demo.mjs`. La segunda queda guardada con cada
solicitud como prueba, y exige actualizar también la Lambda.

**Un campo del formulario.** Se cambia en `paginas.mjs`, en los textos y en `LIMITES` y `validar` de `api/demo.mjs`.

**El JavaScript** (`public/js/sitio.js`). El sitio debe seguir funcionando sin él: menú, normas y formulario.

## 6. Formulario

Dirección: `POST /api/demo`. Acepta JSON (con JavaScript) o un formulario normal (sin JavaScript).

### Recorrido de una solicitud

1. CloudFront agrega un encabezado secreto. Sin él, la función responde 403; así nadie la usa por fuera del sitio.
2. Se rechaza lo que no sea `POST` o no se pueda leer.
3. Se buscan señales de robot (tabla siguiente).
4. Se validan los datos y la autorización de tratamiento.
5. Se guarda la solicitud en S3, con la prueba de la autorización: versión, fecha, IP y navegador.
6. Se envía el aviso por correo, salvo que se haya superado el tope de la hora.

| Respuesta | Cuándo |
|---|---|
| 200, o 303 hacia la página de gracias | Aceptada. **También la recibe un robot**, para no darle pistas |
| 400 | No se pudo leer el contenido |
| 403 | Falta el encabezado secreto o no es correcto |
| 405 | No es `POST` |
| 422 | Un dato no es válido o falta la autorización |
| 500 | Error interno; el detalle queda en los registros |
| 503 | La función aún tiene el código provisional de la pila |

### Protección contra robots

| Señal | Qué se hace |
|---|---|
| Campo trampa `sitio_web` con contenido | Se descarta |
| Algún campo de una línea trae «Ej.:» o «E.g.:» (el robot copió la ayuda del formulario) | Se descarta |
| La hora de carga (`inicio`) no viene, no es válida, está en el futuro o es de hace menos de 3 segundos | Se descarta |
| `inicio` llega vacío: el navegador no tiene JavaScript | Se guarda con `sinJavaScript: true` y el asunto dice «posible robot» |

Lo descartado no se guarda ni queda en los registros. Si cambia la forma de los textos de ejemplo, una prueba avisa.

### Límites

- Avisos por correo: 20 por hora. Pasado el tope, las solicitudes **se guardan igual**, pero no llega correo.
- Ejecuciones simultáneas de la función: 2.
- Más de 200 solicitudes en 5 minutos disparan una alarma, que llega por correo.

### Dónde quedan las solicitudes

En el bucket privado de solicitudes (salida `BucketSolicitudes` de la pila), un archivo por solicitud:
`solicitudes/AAAA-MM/<fecha>-<id>.json`. El correo de aviso trae el mismo `id`.

- Se borran solas a los 24 meses.
- El bucket guarda versiones. Al borrar una solicitud, desaparece de la lista, pero queda una copia recuperable hasta otros
  24 meses. Si un titular pide **suprimir sus datos**, hay que borrar también todas las versiones de su archivo, y los
  correos de aviso en Zoho.

### Variables de la función

`DESTINO`, `REMITENTE`, `BUCKET`, `SECRETO_ORIGEN`, `DOMINIO` y `CORREOS_POR_HORA`. Las fija la pila: se cambian
actualizando sus parámetros, no a mano en la Lambda.

## 7. Publicar

Hay dos publicaciones distintas, y **una no incluye la otra**:

| Qué cambió | Cómo se publica |
|---|---|
| Páginas, textos, estilos, imágenes | Sola, al llegar el cambio a `main` |
| `api/demo.mjs` | A mano, desde CloudShell |
| `infra/sitio.yaml` | A mano, actualizando la pila en CloudFormation |

### Sitio

`.github/workflows/sitio.yml` tiene dos trabajos:

1. **Construir y revisar:** instala, construye en modo publicar y corre las pruebas. También corre en los pull requests.
2. **Publicar en AWS:** solo en `main`. Descarga lo ya construido, lo sube a S3 e invalida la caché. No instala
   dependencias.

Tarda uno o dos minutos. Para confirmar, se revisa la ejecución en la pestaña *Actions* y luego la página en vivo.

| Contenido | Caché del navegador |
|---|---|
| CSS y JS | Un año (el nombre cambia con el contenido) |
| Imágenes, fuentes, `sitemap.xml`, `robots.txt` | Una semana |
| Páginas | Cinco minutos |

Una imagen que se reemplaza con el mismo nombre puede seguir viéndose vieja hasta una semana en quien ya la visitó.

### Función del formulario

GitHub no tiene permiso para cambiarla, a propósito: quien obtuviera el rol de despliegue no podría alterar el código que
recibe datos personales. Con el cambio ya en `main`, en CloudShell (`us-east-1`):

```bash
D=$(mktemp -d) && git clone -q --depth 1 https://github.com/michelparra2406-debug/SanoraSitioWeb "$D/s" && cd "$D/s"
git log --oneline -1          # comprobar que es el cambio esperado
bash infra/publicar-lambda.sh
```

Después se prueba en vivo. Un envío sin autorización debe responder 422, y no guarda nada.

### Volver atrás

- **Sitio:** `git revert` del cambio y subirlo a `main`.
- **Función:** lo mismo, y repetir la publicación desde CloudShell.

### Quién sube cambios

Los commits de este repositorio se hacen desde **una sola sesión, la del sitio**. Las demás le envían sus propuestas y no
suben nada directamente. Todo lo que llega a `main` se publica, así que se sube solo con autorización del dueño del
producto. El mensaje del commit va en español y dice qué cambia y por qué.

## 8. Seguridad

- **Cabeceras** en todas las respuestas: CSP estricta (solo recursos propios), HSTS, `X-Frame-Options: DENY`,
  `nosniff`, `Referrer-Policy` y `Permissions-Policy`. Están en `CabecerasSeguridad` de `infra/sitio.yaml`.
- **Sin cookies ni herramientas de terceros.** Agregar una exige cambiar la CSP y el aviso de privacidad.
- **Buckets privados**, cifrados y solo por HTTPS. El del sitio solo lo lee CloudFront.
- **Permisos mínimos:** el rol de GitHub solo publica el sitio, y solo desde `main` con el ambiente `produccion`.
- **Acciones de GitHub fijadas por SHA**; Dependabot propone sus actualizaciones cada mes. Las dependencias de npm se
  revisan a mano.
- **Reportar una falla:** `/.well-known/security.txt`. Vence el 2027-12-21; la sesión del sitio lo renueva antes,
  con autorización del dueño del producto.

## 9. Operación

| Qué revisar | Dónde |
|---|---|
| Publicaciones | GitHub → Actions → «Sitio» |
| Errores del formulario | CloudWatch Logs, grupo `/aws/lambda/sanora-sitio-demo` (30 días) |
| Volumen anormal | Alarma `sanora-sitio-demo-invocaciones`; avisa por el tema SNS `sanora-sitio-avisos` |
| Correo del dominio | Informes DMARC que llegan a contacto@ |

| Síntoma | Qué mirar |
|---|---|
| El cambio no se ve en vivo | Que la ejecución de *Actions* haya terminado bien; luego, recargar con Ctrl + F5 |
| Falla «Construir y revisar» | El registro dice la página y el motivo. Se repite en local con `npm run build:publicar` |
| Falla «Publicar en AWS» al pedir credenciales | Que la rama sea `main` y que `RepoGitHub` de la pila coincida con el repositorio |
| La solicitud se guardó y no llegó el correo | El tope por hora (queda en los registros) y la carpeta de spam de Zoho |
| El visitante vio «gracias» y no se guardó nada | Se tomó por robot: revisar las señales de la sección 6 |
| El formulario responde 403 | El secreto de CloudFront y el de la Lambda no coinciden: volver a aplicar la pila |
| El formulario responde 503 | La Lambda tiene el código provisional: correr `publicar-lambda.sh` |

**DNS.** `www` y la raíz van a CloudFront. El comodín `*.sanorasoftware.com` va a la aplicación; por eso `www` no puede ser
la etiqueta de un cliente. Un cambio de DMARC o SPF afecta también los correos de la aplicación: se coordina antes.

## 10. Historia

| Fecha (2026) | Cambio |
|---|---|
| 12-21 | Primera publicación. Pila de AWS, despliegue por OIDC y revisión de seguridad |
| 12-22 | Normas por país, `security.txt` y solicitudes sin JavaScript |
| 12-24 | «Solicitar información» reemplaza a «Solicitar demostración» |
| 12-26 | Filtro para robots que copian los textos de ejemplo. Esta documentación |

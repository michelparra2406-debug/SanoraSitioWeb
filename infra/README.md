# Infraestructura del sitio (una sola vez)

Todo va en la cuenta `sanora`, región **us-east-1**, con un usuario de IAM Identity Center. Los recursos los crea la
plantilla `infra/sitio.yaml` (pila `sanora-sitio`). Las claves y los valores secretos los escribes tú; nunca van en
el chat ni en el repositorio.

## Qué crea y cuánto cuesta

| Pieza | Recurso | Costo esperado |
|---|---|---|
| Contenido | Bucket S3 privado | Centavos al mes |
| Distribución | CloudFront con HTTP/3, cabeceras de seguridad (sin `Server` de origen ni `x-amz-server-side-encryption`) y redirección de www | Capa gratuita (1 TB y 10 millones de peticiones al mes) |
| Certificado | ACM para `sanorasoftware.com` y `www` | Gratis |
| Formulario | Lambda (Node.js 24, arm64) detrás de CloudFront en `/api/demo`, con tope de 20 correos por hora y techo de 2 ejecuciones simultáneas | Capa gratuita (el techo no cuesta) |
| Registros del formulario | CloudWatch Logs de la Lambda, guardados 30 días | Dentro de los 5 GB gratis |
| Alarma | CloudWatch `sanora-sitio-demo-invocaciones`: más de 200 solicitudes en 5 minutos | Gratis hasta 10 alarmas por cuenta; después USD 0,10 al mes cada una (puede pasar de las 10 si la cuenta tiene otras, como las del servidor de Sanora) |
| Avisos | Tema SNS `sanora-sitio-avisos`, por correo a contacto@ | Gratis hasta 1.000 correos al mes |
| Correo | SES con DKIM; avisa al buzón comercial | USD 0,10 por cada 1.000 correos |
| Solicitudes | Bucket S3 privado, cifrado y versionado, solo por HTTPS; se borra a los 24 meses | Centavos (la política HTTPS no cuesta) |
| Despliegue | Rol `sanora-sitio-despliegue` para GitHub Actions (OIDC), que solo publica el sitio | Gratis |

El presupuesto `sanora-gasto-cero` de la cuenta avisa ante cualquier gasto.

## Pasos

### 1. Datos del sitio

Ya están completos en `src/sitio.mjs`: correo `contacto@sanorasoftware.com` y responsable del aviso de privacidad. Si
alguno vuelve a quedar como `PENDIENTE`, la publicación falla a propósito.

### 2. Crear la pila

1. En AWS CloudShell, genera el secreto entre CloudFront y la Lambda y cópialo (no lo pegues en ningún chat):
   `openssl rand -hex 24`
2. CloudFormation → Crear pila → «Cargar un archivo de plantilla» → `infra/sitio.yaml`.
3. Nombre de la pila: `sanora-sitio`. Parámetros:
   - `Dominio`: `sanorasoftware.com`
   - `CorreoDestino`: `contacto@sanorasoftware.com`
   - `CorreoRemitente`: `no-responder@sanorasoftware.com` (el que trae)
   - `VerificarDestino`: `no` (el buzón es del mismo dominio, que SES verifica con la DKIM)
   - `SecretoOrigen`: el valor del paso 1.
   - `ConcurrenciaReservada`: `0`. La cuenta tiene hoy un límite de 10 ejecuciones simultáneas de Lambda y AWS
     rechaza cualquier reserva (se comprobó el 2026-12-21). Mientras tanto, el tope de correos por hora protege el
     buzón. Para poner `2`, pide antes en Service Quotas subir «Concurrent executions» de Lambda (es gratis).
   - `CorreosPorHora`: `20`.
   - `RepoGitHub`: `michelparra2406-debug@270394250/SanoraSitioWeb@1504623324`. GitHub pone en el token el dueño y el repositorio con sus números fijos; sin ellos AWS rechaza el despliegue. Si cambia, CloudTrail los muestra en el `AssumeRoleWithWebIdentity` rechazado.
4. Marca que la pila crea recursos de IAM con nombre y créala.

### 3. Validar el certificado en Cloudflare (mientras la pila espera)

La pila se queda en «CREATE_IN_PROGRESS» hasta validar el certificado:

1. Certificate Manager → el certificado de `sanorasoftware.com` → copia los dos registros CNAME.
2. En Cloudflare → DNS de `sanorasoftware.com`, agrégalos tal cual, con la nube **gris (solo DNS)**.
3. En unos minutos el certificado queda emitido y la pila sigue sola (tarda unos 10 a 20 minutos por CloudFront).

### 4. Apuntar el dominio (cuando la pila termine)

En «Salidas» de la pila está `DominioCloudFront` (algo como `d123abc.cloudfront.net`). En Cloudflare:

| Tipo | Nombre | Destino | Proxy |
|---|---|---|---|
| CNAME | `@` | `d123abc.cloudfront.net` | Gris (solo DNS) |
| CNAME | `www` | `d123abc.cloudfront.net` | Gris (solo DNS) |
| CNAME | los 3 de `Dkim1`, `Dkim2`, `Dkim3` | su valor | Gris (solo DNS) |
| TXT | `_dmarc` | `v=DMARC1; p=none;` | — |

La nube debe quedar **gris**: con la naranja habría dos redes de distribución en cadena y el certificado no
coincidiría. Los registros de `@` y `www` tienen prioridad sobre el comodín `*.sanorasoftware.com` de la aplicación.
Por eso **`www` no puede usarse como etiqueta de un cliente** en la consola.

### 5. Subir el código del formulario (desde CloudShell)

La Lambda nace con un código provisional que responde 503. El real se sube a mano, porque GitHub no tiene permiso para
cambiarlo (así nadie que llegara a obtener el rol de despliegue podría alterar el código que recibe datos personales):

1. En tu equipo: `npm run empaquetar` → `paquete/sanora-sitio.tar.gz`.
2. En CloudShell: Acciones → Cargar archivo → ese paquete. Luego:
   `mkdir -p sitio && tar -xzf sanora-sitio.tar.gz -C sitio && cd sitio && bash infra/publicar-lambda.sh`
3. Repite estos pasos cada vez que cambie `api/demo.mjs`.

### 6. Conectar GitHub

**Primero el ambiente, después la variable.** El rol de AWS confía en cualquier trabajo que use el ambiente
`produccion`; si el ambiente no está limitado a `main`, cualquier rama con un flujo modificado podría usarlo.

1. Repositorio: [michelparra2406-debug/SanoraSitioWeb](https://github.com/michelparra2406-debug/SanoraSitioWeb) (público).
2. Settings → Environments → **New environment** `produccion`:
   - **Deployment branches and tags: Selected branches → `main`** (obligatorio).
   - Required reviewers: tú. Cada publicación espera tu aprobación.
3. Settings → Branches → regla para `main`: exigir pull request antes de fusionar, sin *force push* ni borrado.
4. Settings → Actions → General → «Require approval for all outside collaborators».
5. Settings → Secrets and variables → Actions → **Variables** → `AWS_ROLE_ARN` con la salida `RolDespliegue` de la
   pila. Es un identificador, no un secreto.

Desde ahí, cada cambio en `main` publica el sitio en uno o dos minutos. En un repositorio público, GitHub Actions no
consume minutos.

### 7. Probar

- `https://sanorasoftware.com` y `https://www.sanorasoftware.com` (debe redirigir sin www).
- `https://sanorasoftware.com//ejemplo.com/x` debe quedarse en `sanorasoftware.com`.
- Enviar una solicitud de demo: llega el correo con el asunto «[Formulario web, sin verificar]» y queda el JSON en el
  bucket de solicitudes, con la IP real del visitante.
- Revisar cabeceras en [securityheaders.com](https://securityheaders.com) y rendimiento en PageSpeed Insights.

## Quién puede publicar

- Solo `main` publica, y solo con la aprobación del ambiente `produccion`, limitado a la rama `main`.
- El rol de AWS confía únicamente en `repo:michelparra2406-debug@270394250/SanoraSitioWeb@1504623324:environment:produccion` (con los números fijos, ni siquiera un repositorio nuevo con el mismo nombre entra): un fork o un
  pull request no puede obtener credenciales.
- El rol solo puede subir archivos al bucket del sitio e invalidar la caché. No puede tocar la Lambda ni leer su
  configuración (donde va el secreto de origen).
- El trabajo que recibe el token de AWS no instala dependencias: descarga el sitio ya construido.
- Las acciones de GitHub van fijadas por SHA y Dependabot las actualiza cada mes.

## Pendiente de la revisión de seguridad (2026-12-21)

- **Cuota de Lambda:** se pidió subir «Concurrent executions» de 10 a 1000 (Service Quotas). Cuando AWS la apruebe,
  actualizar la pila con `ConcurrenciaReservada = 2` y «Usar el valor existente» en `SecretoOrigen`. Esa misma
  actualización crea la alarma de invocaciones y el tema `sanora-sitio-avisos`: confirmar el correo de suscripción
  que AWS envía a `contacto@`. La misma actualización aplica A-09 (el bucket de solicitudes solo acepta HTTPS) y
  A-10 (CloudFront quita los encabezados `Server` y `x-amz-server-side-encryption`).
- **DMARC:** hoy `p=none` con reportes a `contacto@`. Tras 2 a 4 semanas sin fallas de Zoho ni de SES, pasar a
  `p=quarantine` y luego a `p=reject`. Con todo estable, el SPF puede pasar de `~all` a `-all`.
- **CAA:** solo Amazon, Let's Encrypt y Sectigo (respaldo de Caddy); Cloudflare agrega los de su certificado universal.

## Pendiente legal

La transferencia de los datos del formulario a AWS en Estados Unidos va con la misma consulta legal D-09 de
`docs/SEGURIDAD.md` de Sanora. El aviso de privacidad ya la informa.

## Deshacer

1. Vaciar los dos buckets (el de solicitudes tiene versionado: hay que borrar también las versiones) y borrar la pila
   `sanora-sitio`.
2. Quitar los registros de Cloudflare.
3. Comodín de la aplicación: si algún día se libera la IP estática de Lightsail, **primero se quita del DNS el
   registro `*.sanorasoftware.com` y después se libera la IP**. Al revés, cualquier subdominio apuntaría a la máquina
   de otro cliente de AWS.

# Infraestructura del sitio (una sola vez)

Todo va en la cuenta `sanora`, región **us-east-1**, con un usuario de IAM Identity Center. Los recursos los crea la
plantilla `infra/sitio.yaml` (pila `sanora-sitio`). Las claves y los valores secretos los escribes tú; nunca van en
el chat ni en el repositorio.

## Qué crea y cuánto cuesta

| Pieza | Recurso | Costo esperado |
|---|---|---|
| Contenido | Bucket S3 privado | Centavos al mes |
| Distribución | CloudFront con HTTP/3, cabeceras de seguridad y redirección de www | Capa gratuita (1 TB y 10 millones de peticiones al mes) |
| Certificado | ACM para `sanorasoftware.com` y `www` | Gratis |
| Formulario | Lambda (Node.js 24, arm64) detrás de CloudFront en `/api/demo` | Capa gratuita |
| Correo | SES con DKIM; avisa al buzón comercial | USD 0,10 por cada 1.000 correos |
| Solicitudes | Bucket S3 privado, cifrado, se borra a los 24 meses | Centavos |
| Despliegue | Rol `sanora-sitio-despliegue` para GitHub Actions (OIDC) | Gratis |

El presupuesto `sanora-gasto-cero` de la cuenta avisa ante cualquier gasto.

## Pasos

### 1. Datos pendientes

Completa en `src/sitio.mjs` el correo que recibe las solicitudes, el nombre del responsable y su NIT. Sin eso la
publicación falla a propósito.

### 2. Crear la pila

1. En AWS CloudShell, genera el secreto entre CloudFront y la Lambda y cópialo (no lo pegues en ningún chat):
   `openssl rand -hex 24`
2. CloudFormation → Crear pila → «Cargar un archivo de plantilla» → `infra/sitio.yaml`.
3. Nombre de la pila: `sanora-sitio`. Parámetros:
   - `Dominio`: `sanorasoftware.com`
   - `CorreoDestino`: el buzón comercial.
   - `VerificarDestino`: `si` si ese buzón no es de `sanorasoftware.com`.
   - `SecretoOrigen`: el valor del paso 1.
   - `RepoGitHub`: `michelparra2406-debug/SanoraSitioWeb`.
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

Si ya hay registros en `@` o `www` (por ejemplo una página de estacionamiento), se reemplazan. La nube debe quedar
**gris**: con la naranja habría dos redes de distribución en cadena y el certificado no coincidiría.

Si pusiste `VerificarDestino = si`, abre el correo de verificación de AWS en el buzón comercial y confírmalo.

### 5. Conectar GitHub

1. Repositorio: [michelparra2406-debug/SanoraSitioWeb](https://github.com/michelparra2406-debug/SanoraSitioWeb) (público).
2. Settings → Environments → **New environment** `produccion`:
   - Required reviewers: tú. Cada publicación espera tu aprobación.
   - Deployment branches: solo `main`.
3. Settings → Secrets and variables → Actions → **Variables** → `AWS_ROLE_ARN` con la salida `RolDespliegue` de la pila.
   Es un identificador, no un secreto.
4. Settings → Branches → regla para `main`: exigir pull request antes de fusionar.
5. Settings → Actions → General → «Require approval for all outside collaborators».

Desde ahí, cada cambio en `main` publica el sitio en uno o dos minutos. En un repositorio público, GitHub Actions no
consume minutos.

### 6. Probar

- `https://sanorasoftware.com` y `https://www.sanorasoftware.com` (debe redirigir sin www).
- Enviar una solicitud de demo: llega el correo y queda el JSON en el bucket de solicitudes.
- Revisar cabeceras en [securityheaders.com](https://securityheaders.com) y rendimiento en PageSpeed Insights.

## Quién puede publicar

- Solo `main` publica, y solo con la aprobación del ambiente `produccion`.
- El rol de AWS confía únicamente en `repo:michelparra2406-debug/SanoraSitioWeb:environment:produccion`: un fork o un
  pull request no puede obtener credenciales.
- El rol solo puede subir archivos al bucket del sitio, invalidar la caché y actualizar el código de la Lambda del
  formulario.

## Deshacer

Vaciar los dos buckets y borrar la pila `sanora-sitio`. Después, quitar los registros de Cloudflare.

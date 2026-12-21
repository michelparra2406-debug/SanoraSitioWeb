#!/usr/bin/env bash
# Publica el sitio (dist/) en S3 e invalida la caché de CloudFront. Lo usa GitHub Actions y también se puede correr
# desde AWS CloudShell (us-east-1) dentro de la carpeta del paquete. La Lambda del formulario NO se toca aquí:
# se actualiza aparte con infra/publicar-lambda.sh, desde CloudShell.
#   bash infra/publicar.sh
set -euo pipefail

PILA="${PILA:-sanora-sitio}"
export AWS_REGION="${AWS_REGION:-us-east-1}"

salida() {
  aws cloudformation describe-stacks --stack-name "$PILA" \
    --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text
}

BUCKET="$(salida BucketSitio)"
DISTRIBUCION="$(salida IdDistribucion)"
[ -n "$BUCKET" ] && [ -n "$DISTRIBUCION" ] || { echo "No encontré las salidas de la pila $PILA"; exit 1; }
[ -f dist/index.html ] || { echo "Falta dist/: construye el sitio antes de publicar"; exit 1; }

echo "1/2 Subiendo el sitio a s3://$BUCKET"
# css y js llevan huella en el nombre: se guardan un año.
aws s3 sync dist/ "s3://$BUCKET/" --delete --exclude '*' --include 'css/*' --include 'js/*' \
  --cache-control 'public,max-age=31536000,immutable'
# Fuentes, imágenes, sitemap y robots: una semana.
aws s3 sync dist/ "s3://$BUCKET/" --delete --exclude 'css/*' --exclude 'js/*' --exclude '*.html' \
  --cache-control 'public,max-age=604800'
# Páginas: cinco minutos (además se invalidan abajo).
aws s3 sync dist/ "s3://$BUCKET/" --delete --exclude '*' --include '*.html' \
  --cache-control 'public,max-age=300' --content-type 'text/html; charset=utf-8'

echo "2/2 Invalidando la caché de CloudFront"
aws cloudfront create-invalidation --distribution-id "$DISTRIBUCION" --paths '/*' \
  --query 'Invalidation.Id' --output text

echo "Listo. El sitio queda al día en uno o dos minutos."

#!/usr/bin/env bash
# Publica el sitio desde AWS CloudShell (us-east-1). Se corre dentro de la carpeta del paquete
# (sanora-sitio.tar.gz descomprimido), después de crear la pila con infra/sitio.yaml.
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
FUNCION="$(salida FuncionDemo)"
[ -n "$BUCKET" ] && [ -n "$DISTRIBUCION" ] && [ -n "$FUNCION" ] || { echo "No encontré las salidas de la pila $PILA"; exit 1; }
[ -f dist/index.html ] || { echo "Falta dist/: corre esto dentro de la carpeta del paquete"; exit 1; }

echo "1/3 Subiendo el sitio a s3://$BUCKET"
# css y js llevan huella en el nombre: se guardan un año.
aws s3 sync dist/ "s3://$BUCKET/" --delete --exclude '*' --include 'css/*' --include 'js/*' \
  --cache-control 'public,max-age=31536000,immutable'
# Fuentes, imágenes, sitemap y robots: una semana.
aws s3 sync dist/ "s3://$BUCKET/" --delete --exclude 'css/*' --exclude 'js/*' --exclude '*.html' \
  --cache-control 'public,max-age=604800'
# Páginas: cinco minutos (además se invalidan abajo).
aws s3 sync dist/ "s3://$BUCKET/" --delete --exclude '*' --include '*.html' \
  --cache-control 'public,max-age=300' --content-type 'text/html; charset=utf-8'

echo "2/3 Actualizando la Lambda $FUNCION"
TMP="$(mktemp -d)"
cp api/demo.mjs "$TMP/index.mjs"
(cd "$TMP" && zip -q lambda.zip index.mjs)
aws lambda update-function-code --function-name "$FUNCION" --zip-file "fileb://$TMP/lambda.zip" \
  --query 'LastModified' --output text
aws lambda wait function-updated --function-name "$FUNCION"
rm -rf "$TMP"

echo "3/3 Invalidando la caché de CloudFront"
aws cloudfront create-invalidation --distribution-id "$DISTRIBUCION" --paths '/*' \
  --query 'Invalidation.Id' --output text

echo "Listo. El sitio queda al día en uno o dos minutos."

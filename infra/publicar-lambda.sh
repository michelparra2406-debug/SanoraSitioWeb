#!/usr/bin/env bash
# Actualiza el código de la Lambda del formulario (api/demo.mjs). Se corre a mano desde AWS CloudShell (us-east-1),
# con un usuario de IAM Identity Center, dentro de la carpeta del paquete. GitHub Actions no tiene permiso para esto:
# así, quien llegara a obtener el rol de despliegue no podría cambiar el código que recibe los datos personales.
#   bash infra/publicar-lambda.sh
set -euo pipefail

PILA="${PILA:-sanora-sitio}"
export AWS_REGION="${AWS_REGION:-us-east-1}"

FUNCION="$(aws cloudformation describe-stacks --stack-name "$PILA" \
  --query "Stacks[0].Outputs[?OutputKey=='FuncionDemo'].OutputValue" --output text)"
[ -n "$FUNCION" ] || { echo "No encontré la Lambda en la pila $PILA"; exit 1; }
[ -f api/demo.mjs ] || { echo "Falta api/demo.mjs: corre esto dentro de la carpeta del paquete"; exit 1; }

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp api/demo.mjs "$TMP/index.mjs"
(cd "$TMP" && zip -q lambda.zip index.mjs)
echo "Actualizando la Lambda $FUNCION"
aws lambda update-function-code --function-name "$FUNCION" --zip-file "fileb://$TMP/lambda.zip" \
  --query 'LastModified' --output text
aws lambda wait function-updated --function-name "$FUNCION"
echo "Listo."

// Arma paquete/sanora-sitio.tar.gz para subirlo a AWS CloudShell: el sitio ya construido (dist/), la Lambda del
// formulario y el script de publicación. Antes construye en modo publicar, que falla si queda algún PENDIENTE.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const correr = (cmd, args) => execFileSync(cmd, args, { cwd: raiz, stdio: 'inherit', shell: process.platform === 'win32' });

correr('node', ['scripts/construir.mjs']);
correr('node', ['scripts/revisar-salida.mjs', '--publicar']);
correr('node', ['--test', 'api/demo.test.mjs']);
mkdirSync(path.join(raiz, 'paquete'), { recursive: true });
correr('tar', ['-czf', 'paquete/sanora-sitio.tar.gz', 'dist', 'api/demo.mjs', 'infra/publicar.sh', 'infra/publicar-lambda.sh', 'infra/sitio.yaml']);
console.log('Paquete listo: paquete/sanora-sitio.tar.gz');

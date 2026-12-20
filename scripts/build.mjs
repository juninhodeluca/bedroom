import { mkdir, copyFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
const files = ['index.html', 'planta-quarto.svg'];
await mkdir('dist', { recursive: true });
for (const name of files) {
  const content = await readFile(name, 'utf8');
  if (!content.trim()) throw new Error('Arquivo vazio: ' + name);
  await copyFile(name, join('dist', name));
}
console.log('Build estático pronto em dist/');

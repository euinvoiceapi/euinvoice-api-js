import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = resolve(root, 'openapi/openapi.json');
const outputPath = resolve(root, '.tmp/openapi-for-generator.json');
const spec = JSON.parse(await readFile(sourcePath, 'utf8'));

for (const path of [
  '/v1/markets/de/invoices/validate',
  '/v1/markets/de/invoices/parse',
]) {
  const requestBody = spec.paths[path]?.post?.requestBody;
  for (const mediaType of Object.values(requestBody?.content ?? {})) {
    mediaType.schema ??= { type: 'string', format: 'binary' };
  }
}

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(spec, null, 2)}\n`);

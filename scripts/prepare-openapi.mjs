import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = resolve(root, '.tmp');
const spec = JSON.parse(await readFile(resolve(root, 'openapi/openapi.json'), 'utf8'));
const config = JSON.parse(await readFile(resolve(root, 'openapi-generator-config.json'), 'utf8'));
const { version } = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));

if (typeof version !== 'string' || !version) {
  throw new Error('package.json must define the SDK version');
}

for (const path of [
  '/v1/markets/de/invoices/validate',
  '/v1/markets/de/invoices/parse',
]) {
  const requestBody = spec.paths[path]?.post?.requestBody;
  for (const mediaType of Object.values(requestBody?.content ?? {})) {
    mediaType.schema ??= { type: 'string', format: 'binary' };
  }
}

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, 'openapi-for-generator.json'), `${JSON.stringify(spec, null, 2)}\n`);
await writeFile(
  resolve(outputDirectory, 'openapi-generator-config.json'),
  `${JSON.stringify({ ...config, npmVersion: version }, null, 2)}\n`,
);

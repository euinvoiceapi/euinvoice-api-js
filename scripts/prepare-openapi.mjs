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

// The published country tag changed, but InvoicesApi is part of the SDK's public API.
const legacyGermanTag = (tag) => tag === 'Germany (DE)' ? 'Invoices' : tag;
if (spec.tags) {
  spec.tags = spec.tags.map((tag) => ({ ...tag, name: legacyGermanTag(tag.name) }));
}
for (const [path, { post }] of Object.entries(spec.paths)) {
  if (path.startsWith('/v1/markets/de/invoices/') && post?.tags) {
    post.tags = post.tags.map(legacyGermanTag);
  }
}

for (const path of ['de', 'fr', 'be'].flatMap((market) => [
  `/v1/markets/${market}/invoices/validate`,
  `/v1/markets/${market}/invoices/parse`,
])) {
  const requestBody = spec.paths[path]?.post?.requestBody;
  const content = requestBody?.content;
  if (!content || Object.keys(content).length === 0) {
    throw new Error(`Missing document request body content for ${path}`);
  }
  for (const [type, mediaType] of Object.entries(content)) {
    if (!['application/xml', 'text/xml', 'application/pdf'].includes(type)) {
      throw new Error(`Unsupported document media type ${type} for ${path}`);
    }
    const schema = mediaType.schema;
    if (schema !== undefined &&
        (schema?.type !== 'string' || (schema.format !== undefined && schema.format !== 'binary'))) {
      throw new Error(`Unsupported document schema for ${type} at ${path}`);
    }
    mediaType.schema = { ...schema, type: 'string', format: 'binary' };
  }
}

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, 'openapi-for-generator.json'), `${JSON.stringify(spec, null, 2)}\n`);
await writeFile(
  resolve(outputDirectory, 'openapi-generator-config.json'),
  `${JSON.stringify({ ...config, npmVersion: version }, null, 2)}\n`,
);

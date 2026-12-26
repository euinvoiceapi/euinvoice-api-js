import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rm, writeFile, copyFile } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const marketTags = { de: 'Germany (DE)', fr: 'France (FR)', be: 'Belgium (BE)' };
const paths = Object.keys(marketTags).flatMap((market) => [
  `/v1/markets/${market}/invoices/validate`,
  `/v1/markets/${market}/invoices/parse`,
]);

test('preparation normalizes XML strings and binary PDF bodies for the generator', async (t) => {
  const root = fileURLToPath(new URL(`../.tmp/euinvoice-prepare-${randomUUID()}`, import.meta.url));
  await mkdir(root, { recursive: true });
  t.after(() => rm(root, { recursive: true, force: true }));
  await Promise.all(['scripts', 'openapi'].map((dir) => mkdir(join(root, dir))));
  await copyFile(new URL('../scripts/prepare-openapi.mjs', import.meta.url), join(root, 'scripts/prepare-openapi.mjs'));

  const spec = {
    tags: Object.values(marketTags).map((name) => ({ name })),
    paths: Object.fromEntries(paths.map((path) => [path, {
      post: {
        tags: [marketTags[path.split('/')[3]]],
        requestBody: {
          content: {
            'application/xml': { schema: { type: 'string' } },
            'text/xml': {},
            ...(!path.includes('/be/') && {
              'application/pdf': { schema: { type: 'string', format: 'binary' } },
            }),
          },
        },
      },
    }])),
  };
  await Promise.all([
    writeFile(join(root, 'openapi/openapi.json'), JSON.stringify(spec)),
    writeFile(join(root, 'openapi-generator-config.json'), '{}'),
    writeFile(join(root, 'package.json'), '{"version":"1.0.0"}'),
  ]);
  execFileSync(process.execPath, [join(root, 'scripts/prepare-openapi.mjs')]);
  const prepared = JSON.parse(await readFile(join(root, '.tmp/openapi-for-generator.json'), 'utf8'));
  assert.deepEqual(prepared.tags, [{ name: 'Invoices' }, { name: 'France (FR)' }, { name: 'Belgium (BE)' }]);
  for (const path of paths) {
    assert.deepEqual(prepared.paths[path].post.tags, [path.includes('/de/') ? 'Invoices' : marketTags[path.split('/')[3]]]);
    const content = prepared.paths[path].post.requestBody.content;
    assert.deepEqual(Object.keys(content), Object.keys(spec.paths[path].post.requestBody.content));
    for (const mediaType of Object.values(content)) {
      assert.deepEqual(mediaType.schema, { type: 'string', format: 'binary' });
    }
  }

  spec.paths[paths[0]].post.requestBody.content['application/xml'].schema = { type: 'object' };
  await writeFile(join(root, 'openapi/openapi.json'), JSON.stringify(spec));
  assert.throws(
    () => execFileSync(process.execPath, [join(root, 'scripts/prepare-openapi.mjs')], { stdio: 'pipe' }),
    (error) => String(error.stderr).includes('Unsupported document schema'),
  );
});

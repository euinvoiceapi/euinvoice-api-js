import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile, copyFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const paths = ['/v1/markets/de/invoices/validate', '/v1/markets/de/invoices/parse'];

test('preparation normalizes XML strings and binary PDF bodies for the generator', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'euinvoice-prepare-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await Promise.all(['scripts', 'openapi'].map((dir) => mkdir(join(root, dir))));
  await copyFile(new URL('../scripts/prepare-openapi.mjs', import.meta.url), join(root, 'scripts/prepare-openapi.mjs'));

  const spec = {
    paths: Object.fromEntries(paths.map((path) => [path, {
      post: {
        requestBody: {
          content: {
            'application/xml': { schema: { type: 'string' } },
            'text/xml': {},
            'application/pdf': { schema: { type: 'string', format: 'binary' } },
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
  for (const path of paths) {
    for (const mediaType of Object.values(prepared.paths[path].post.requestBody.content)) {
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

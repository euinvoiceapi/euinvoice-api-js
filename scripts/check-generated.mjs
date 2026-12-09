import { execFileSync } from 'node:child_process';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const generatedDirectory = resolve(root, 'src/generated');

async function snapshot(directory) {
  const files = new Map();

  async function visit(currentDirectory) {
    for (const entry of await readdir(currentDirectory, { withFileTypes: true })) {
      const path = join(currentDirectory, entry.name);
      if (entry.isDirectory()) {
        await visit(path);
      } else if (entry.isFile()) {
        const content = await readFile(path);
        const hash = createHash('sha256').update(content).digest('hex');
        files.set(relative(directory, path), hash);
      }
    }
  }

  await visit(directory);
  return files;
}

const before = await snapshot(generatedDirectory);
execFileSync('npm', ['run', 'generate'], { cwd: root, stdio: 'inherit' });
const after = await snapshot(generatedDirectory);
const paths = new Set([...before.keys(), ...after.keys()]);
const changed = [...paths].filter((path) => before.get(path) !== after.get(path));

if (changed.length > 0) {
  console.error('Generated client is out of date. Regenerated files differ:');
  for (const path of changed) {
    console.error(`  src/generated/${path}`);
  }
  process.exitCode = 1;
} else {
  console.log('Generated client matches the OpenAPI specification.');
}

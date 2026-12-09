import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packagePath = resolve(root, 'src/generated/package.json');
const generatedPackage = JSON.parse(await readFile(packagePath, 'utf8'));

generatedPackage.type = 'module';

await writeFile(packagePath, `${JSON.stringify(generatedPackage, null, 2)}\n`);

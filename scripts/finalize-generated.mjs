import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { finalizeGeneratedDocs } from './finalize-generated-docs.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const generatedDirectory = resolve(root, 'src/generated');
const packagePath = resolve(generatedDirectory, 'package.json');
const generatedPackage = JSON.parse(await readFile(packagePath, 'utf8'));

generatedPackage.type = 'module';
generatedPackage.private = true;
generatedPackage.description = 'Internal generated sources for @euinvoiceapi/client';
delete generatedPackage.author;
generatedPackage.repository = {
  type: 'git',
  url: 'https://github.com/euinvoiceapi/euinvoice-api-js.git',
};

await writeFile(packagePath, `${JSON.stringify(generatedPackage, null, 2)}\n`);
const spec = JSON.parse(await readFile(resolve(root, 'openapi/openapi.json'), 'utf8'));
await finalizeGeneratedDocs(generatedDirectory, spec);

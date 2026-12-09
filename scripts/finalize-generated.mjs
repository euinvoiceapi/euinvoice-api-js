import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packagePath = resolve(root, 'src/generated/package.json');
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

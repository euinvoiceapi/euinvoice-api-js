import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const temporaryDirectory = await mkdtemp(resolve(tmpdir(), 'euinvoice-client-consumer-'));
const consumerDirectory = resolve(temporaryDirectory, 'consumer');

try {
  await mkdir(consumerDirectory);

  const packOutput = execFileSync(
    'npm',
    ['pack', '--pack-destination', temporaryDirectory, '--json'],
    { cwd: root, encoding: 'utf8' },
  );
  const [{ filename }] = JSON.parse(packOutput);
  const packagePath = resolve(temporaryDirectory, filename);

  execFileSync(
    'npm',
    ['install', '--ignore-scripts', '--no-audit', '--no-fund', packagePath],
    { cwd: consumerDirectory, stdio: 'inherit' },
  );

  await writeFile(
    resolve(consumerDirectory, 'consumer.mjs'),
    `import assert from 'node:assert/strict';
import {
  AccountApi,
  Configuration,
  EuInvoiceClient,
  InvoicesApi,
} from '@euinvoiceapi/client';

assert.equal(typeof EuInvoiceClient, 'function');
assert.equal(typeof Configuration, 'function');

const client = new EuInvoiceClient({ apiKey: 'synthetic-key' });
assert.ok(client.account instanceof AccountApi);
assert.ok(client.invoices instanceof InvoicesApi);
`,
  );

  await writeFile(
    resolve(consumerDirectory, 'consumer.ts'),
    `import {
  EuInvoiceClient,
      InvoiceLineItemDtoVatCategoryEnum,
  type FacturXInputDto,
  type FacturXParsedDto,
  type FacturXReportDto,
  type HttpFile,
  type InputInvoiceDto,
  type InvoiceValidationReportDto,
} from '@euinvoiceapi/client';

const invoice: InputInvoiceDto = {
  invoiceNumber: 'SDK-CONSUMER-001',
  issueDate: '2026-12-09',
  seller: {
    name: 'Example Seller GmbH',
    electronicAddress: { value: 'seller@example.test', schemeId: 'EM' },
    address: {
      streetName: 'Hauptstrasse 1',
      city: 'Berlin',
      postalCode: '10115',
      countryCode: 'DE',
    },
  },
  buyer: {
    name: 'Example Buyer GmbH',
    electronicAddress: { value: 'buyer@example.test', schemeId: 'EM' },
    address: {
      streetName: 'Nebenstrasse 2',
      city: 'Munich',
      postalCode: '80331',
      countryCode: 'DE',
    },
  },
  buyerReference: '04011000-12345-03',
  sellerContact: {
    name: 'Accounts Receivable',
    telephone: '+49 30 12345678',
    electronicMail: 'billing@example.test',
  },
  payment: { meansCode: '58', payeeAccountIdentifier: 'DE89370400440532013000' },
  currency: 'EUR',
  items: [{
    description: 'Monthly software subscription',
    quantity: '1',
    unitCode: 'HUR',
    unitPrice: '49.00',
    vatCategory: InvoiceLineItemDtoVatCategoryEnum.S,
    vatRate: '19',
  }],
};

const client = new EuInvoiceClient({ apiKey: 'synthetic-key' });
const validation: Promise<InvoiceValidationReportDto> = client.validateInvoice(
  new Blob(['<Invoice/>']),
  'application/xml',
);
void invoice;
void validation;

function checkFacturXTypes(frInvoice: FacturXInputDto, document: Blob) {
  const fr = client.markets.fr.invoices;
  const xml: Promise<string> = fr.generateXml({ facturXInputDto: frInvoice, profile: 'MINIMUM' });
  const pdf: Promise<HttpFile> = fr.generatePdf({ facturXInputDto: frInvoice });
  const report: Promise<FacturXReportDto> = fr.validate(document, 'application/pdf');
  const parsed: Promise<FacturXParsedDto> = fr.parse(document, 'text/xml');
  // @ts-expect-error The released XML profile is EN16931, not COMFORT.
  void fr.generateXml({ facturXInputDto: frInvoice, profile: 'COMFORT' });
  // @ts-expect-error PDF generation is EN16931-only and has no profile argument.
  void fr.generatePdf({ facturXInputDto: frInvoice, profile: 'BASIC' });
  // @ts-expect-error Document endpoints take a Blob, not an invoice JSON object.
  void fr.parse(frInvoice);
  return { xml, pdf, report, parsed };
}
void checkFacturXTypes;
`,
  );

  await writeFile(
    resolve(consumerDirectory, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions: {
        target: 'ES2022',
        module: 'NodeNext',
        moduleResolution: 'NodeNext',
        lib: ['ES2022', 'DOM', 'DOM.Iterable'],
        strict: true,
        noEmit: true,
        skipLibCheck: false,
      },
      include: ['consumer.ts'],
    }),
  );

  execFileSync(process.execPath, [resolve(root, 'node_modules/typescript/bin/tsc'), '-p', 'tsconfig.json'], {
    cwd: consumerDirectory,
    stdio: 'inherit',
  });
  execFileSync(process.execPath, ['consumer.mjs'], {
    cwd: consumerDirectory,
    stdio: 'inherit',
  });

  console.log('Packed SDK installs, imports, and typechecks in a clean consumer project.');
} finally {
  await rm(temporaryDirectory, { recursive: true, force: true });
}

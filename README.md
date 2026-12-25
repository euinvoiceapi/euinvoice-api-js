# EU Invoice API TypeScript client

TypeScript/JavaScript client for the EU Invoice API, published on npm as
[`@euinvoiceapi/client`](https://www.npmjs.com/package/@euinvoiceapi/client).

Generate, validate, and parse [German XRechnung and ZUGFeRD](#germany-xrechnung-and-zugferd)
and [French Factur-X](#france-factur-x) invoices.

## Requirements

- Node.js 20 or later to use the client
- Node.js 22 or later and Java 17 or later to regenerate the client

## Build the client

```bash
npm ci
npm run generate
npm run build
npm test
npm run test:consumer
```

The client is generated from `openapi/openapi.json`, a snapshot of the public API OpenAPI
document at <https://euinvoiceapi.com/openapi.json>. The `Update generated client` workflow
checks the published document daily and can also be run manually. When it changes, the workflow
regenerates the client, runs the checks, and opens or updates a pull request for review. It never
merges the pull request or publishes the package.

To update the snapshot locally, fetch the public document and run the generator:

```bash
curl --fail --silent --show-error --location https://euinvoiceapi.com/openapi.json --output openapi/openapi.json
npm run generate
npm run generate:check
```

## Release to npm

Once, configure [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers) in the
settings for `@euinvoiceapi/client`. Add a GitHub Actions trusted publisher for organization
`euinvoiceapi`, repository `euinvoice-api-js`, and workflow file `publish.yml`. Allow `npm publish`
if prompted, and leave the environment name empty. No npm token is needed.

1. Create a release branch from the latest `main`. Run `npm version patch --no-git-tag-version`
   (or choose a different version bump), then `npm run generate`. The generator takes the SDK
   version from the root `package.json`, independently of the OpenAPI document version.
2. Update `CHANGELOG.md` and merge the release pull request after CI passes.
3. Publish a stable GitHub Release with a tag matching the package version (for example,
   `v0.1.2`), targeting the release commit on `main`. The `Publish to npm` workflow checks the
   tag and the package before publishing. Merging alone does not publish anything.

## Usage

### Germany: XRechnung and ZUGFeRD

```ts
import {
  EuInvoiceClient,
  InvoiceLineItemDtoVatCategoryEnum,
  type InputInvoiceDto,
} from '@euinvoiceapi/client';

const apiKey = process.env.EUINVOICE_API_KEY;
if (!apiKey) throw new Error('Set EUINVOICE_API_KEY before using the client.');

const client = new EuInvoiceClient({ apiKey });

const invoice: InputInvoiceDto = {
  invoiceNumber: 'INV-2025-001',
  issueDate: '2025-03-08',
  sellerTaxRegistrationId: '012/345/67890',
  seller: {
    name: 'Example Seller GmbH',
    vatId: 'DE123456789',
    electronicAddress: { value: 'seller@example.com', schemeId: 'EM' },
    address: {
      streetName: 'Hauptstrasse 1',
      city: 'Berlin',
      postalCode: '10115',
      countryCode: 'DE',
    },
  },
  buyer: {
    name: 'Example Buyer GmbH',
    electronicAddress: { value: 'ap@example.com', schemeId: 'EM' },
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
    electronicMail: 'billing@example.com',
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

const xml = await client.generateXRechnung({
  syntax: 'ubl',
  inputInvoiceDto: invoice,
});
```

`generateZugferd` returns a `Blob`/`File` (with the response filename when provided). For
invoice parsing and validation, pass a `Blob` and specify the document media type:

```ts
const report = await client.validateInvoice(pdfBlob, 'application/pdf');
if (!report.valid) {
  console.log(report.issues);
}
```

In Node.js, create a `Blob` from file bytes, for example `new Blob([await readFile('invoice.pdf')])`.

The optional `sellerTaxRegistrationId` is the seller's tax registration identifier (BT-32),
such as a German Steuernummer. Keep it as a string, separate from `seller.vatId` (BT-31).
Both parsers expose BT-32 when present. For generation, BT-32 cannot replace BT-31:
the API does not accept BT-29 or BT-30 as alternative inputs for `BR-CO-26`. See the
[seller identifier guide](https://euinvoiceapi.com/docs#seller-tax-identifiers).

### France: Factur-X

Pass a [`FacturXInputDto` from the public example](https://euinvoiceapi.com/docs#tag/france-fr/POST/v1/markets/fr/invoices/generate/factur-x/xml)
as `facturXInvoice`. Keep French identifiers as strings (9 digits for SIREN, 14 for
SIRET, and a `FR` prefix for French VAT IDs).

For a domestic B2C invoice (`transactionCode: 'B2C'`), set the buyer's
`electronicAddressSchemeId` to `'EM'` and `electronicAddress` to the buyer's email
address without a scheme prefix. For domestic B2B, use `'0225'` for the buyer's
routing address, distinct from the legal SIREN identifier scheme (`'0002'`).

```ts
const facturX = client.markets.fr.invoices;
const xml = await facturX.generateXml({ facturXInputDto: facturXInvoice, profile: 'EN16931' });
const pdf = await facturX.generatePdf({ facturXInputDto: facturXInvoice });
const report = await facturX.validate(pdf, 'application/pdf');
const parsed = await facturX.parse(new Blob([xml]), 'application/xml');
```

PDF generation produces PDF/A-3 with the EN 16931 CII invoice embedded as `factur-x.xml`.
XML generation (default `EN16931`), validation, and parsing support `MINIMUM`, `BASIC`,
and `EN16931`. Only EN 16931 is checked against FNFE-MPE BR-FR-CTC 1.4.0.04;
MINIMUM and BASIC are not French B2B reform profiles. The report describes technical
checks, not legal or tax advice, legal compliance, or platform acceptance. PDF/A-3 and
embedded XML results are separate; parsing does not validate the document.

## Important behavior

- The API key is sent in the `X-API-Key` header.
- The default base URL is the live production API. Generation, parsing, and authenticated
  validation may consume credits; use a local mock `basePath` when testing.
- Validation can return HTTP 200 with `valid: false`; inspect the report.
- Do not automatically retry billed POST requests.
- Never log or commit API keys, invoice payloads, generated documents, or customer data.

Non-2xx responses are thrown as `ResponseError`; inspect its `response.status` and response
body as appropriate. Do not log sensitive request or response content.

## Development

```bash
npm ci
npm run generate
npm test
npm run typecheck
npm run test:consumer
npm audit
```

`npm run generate:check` regenerates the API code and fails if the checked-in generated files
are out of date. Before generation, XML and PDF request bodies for invoice parsing and validation
are normalized to binary so the generated client accepts raw `Blob` data for every supported
document format.

## Install

Install the published SDK from npm:

```bash
npm install @euinvoiceapi/client
```

## Maintainer

Maintained by [Mateusz Zastawny (`@mzartdev`)](https://github.com/mzartdev).

## License

This project is licensed under the [MIT License](LICENSE).

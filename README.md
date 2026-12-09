# EU Invoice API TypeScript client

Generated TypeScript client for the EU Invoice API. This repository is a local proof of
concept and is not published to npm.

## Requirements

- Node.js 20 or later
- Java 17 or later (OpenAPI Generator)

## Build the client

```bash
npm ci
npm run generate
npm run build
```

The client is generated from `openapi/openapi.json`, a snapshot of the public API OpenAPI
document. Update that file from the API repository's `openapi.json` when the contract changes,
then regenerate and review the generated diff.

## Local usage

```ts
import { EuInvoiceClient } from '@euinvoiceapi/client';

const client = new EuInvoiceClient({
  apiKey: requireApiKey(),
});

const xml = await client.generateXRechnung({
  syntax: 'ubl',
  inputInvoiceDto: invoice,
});
```

Use `client.validateInvoice(blob, 'application/pdf')` for PDF input. The XML/PDF content type
is explicit because the OpenAPI contract advertises several media types for the same raw-body
operation.

```ts
function requireApiKey(): string {
  const apiKey = process.env.EUINVOICE_API_KEY;
  if (!apiKey) {
    throw new Error('Set EUINVOICE_API_KEY before using the client.');
  }
  return apiKey;
}
```

## Important behavior

- The API key is sent in the `X-API-Key` header.
- XML/PDF generation and authenticated validation call production endpoints by default and
  may consume credits. Configure a local mock `basePath` when testing.
- Validation can return HTTP 200 with `valid: false`; inspect the report.
- Do not automatically retry billed POST requests.
- Never log or commit API keys, invoice payloads, generated documents, or customer data.

## npm publishing

The package is intentionally marked `private` until npm scope ownership, publishing access,
the API contract, generated binary behavior, and release support are confirmed.

## License

This project is licensed under the [MIT License](LICENSE).

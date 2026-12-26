import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { EuInvoiceClient, PeppolInputDtoInvoiceTypeCodeEnum, ResponseError } from '../dist/index.js';

const apiKey = 'synthetic-test-api-key';
const invoice = {
  invoiceNumber: 'SDK-POC-001',
  issueDate: '2026-12-09',
  sellerTaxRegistrationId: '012/345/67890',
  seller: {
    name: 'Example Seller GmbH',
    vatId: 'DE123456789',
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
  items: [
    {
      description: 'Monthly software subscription',
      quantity: '1',
      unitCode: 'HUR',
      unitPrice: '49.00',
      vatCategory: 'S',
      vatRate: '19',
    },
  ],
};

test('generation sends the API key and invoice JSON and returns XML text', async () => {
  const calls = [];
  const client = new EuInvoiceClient({
    apiKey,
    basePath: 'http://127.0.0.1:8080',
    fetchApi: async (url, init) => {
      calls.push({ url: String(url), init });
      return new Response('<Invoice/>', {
        headers: { 'content-type': 'application/xml' },
      });
    },
  });

  const xml = await client.generateXRechnung({ syntax: 'ubl', inputInvoiceDto: invoice });

  assert.equal(xml, '<Invoice/>');
  assert.equal(calls.length, 1);
  assert.equal(
    calls[0].url,
    'http://127.0.0.1:8080/v1/markets/de/invoices/generate/xrechnung?syntax=ubl',
  );
  assert.equal(calls[0].init.headers['X-API-Key'], apiKey);
  assert.equal(calls[0].init.headers['Content-Type'], 'application/json');
  const sentInvoice = JSON.parse(calls[0].init.body);
  assert.equal(sentInvoice.invoiceNumber, invoice.invoiceNumber);
  assert.equal(sentInvoice.sellerTaxRegistrationId, invoice.sellerTaxRegistrationId);
  assert.equal(sentInvoice.seller.vatId, invoice.seller.vatId);
});

test('ZUGFeRD generation returns the PDF bytes and response filename', async () => {
  const pdfBytes = Uint8Array.from([0x25, 0x50, 0x44, 0x46]);
  const calls = [];
  const client = new EuInvoiceClient({
    apiKey,
    basePath: 'http://127.0.0.1:8080',
    fetchApi: async (url, init) => {
      calls.push({ url: String(url), init });
      return new Response(pdfBytes, {
        headers: {
          'content-disposition': 'attachment; filename="invoice.pdf"',
          'content-type': 'application/pdf',
        },
      });
    },
  });

  const pdf = await client.generateZugferd({ inputInvoiceDto: invoice });

  assert.equal(calls[0].init.headers['X-API-Key'], apiKey);
  assert.equal(calls[0].init.headers['Content-Type'], 'application/json');
  assert.equal(pdf.name, 'invoice.pdf');
  assert.deepEqual(new Uint8Array(await pdf.arrayBuffer()), pdfBytes);
});

test('validation accepts the selected PDF media type and preserves valid=false', async () => {
  const pdfBytes = Uint8Array.from([0x25, 0x50, 0x44, 0x46]);
  const calls = [];
  const client = new EuInvoiceClient({
    apiKey,
    basePath: 'http://127.0.0.1:8080',
    fetchApi: async (url, init) => {
      calls.push({ url: String(url), init });
      return Response.json({
        valid: false,
        inputFormat: 'pdf',
        validatorVersion: 'KoSIT test',
        issues: [],
      });
    },
  });

  const result = await client.validateInvoice(new Blob([pdfBytes]), 'application/pdf');

  assert.equal(calls[0].url, 'http://127.0.0.1:8080/v1/markets/de/invoices/validate');
  assert.equal(calls[0].init.headers['X-API-Key'], apiKey);
  assert.equal(calls[0].init.headers['Content-Type'], 'application/pdf');
  assert.deepEqual(
    new Uint8Array(await calls[0].init.body.arrayBuffer()),
    pdfBytes,
  );
  assert.equal(result.valid, false);
});

test('parsing sends the selected XML media type and returns typed invoice data', async () => {
  const calls = [];
  const client = new EuInvoiceClient({
    apiKey,
    basePath: 'http://127.0.0.1:8080',
    fetchApi: async (url, init) => {
      calls.push({ url: String(url), init });
      return Response.json(invoice);
    },
  });

  const parsed = await client.parseInvoice(new Blob(['<Invoice/>']), 'text/xml');

  assert.equal(calls[0].init.headers['X-API-Key'], apiKey);
  assert.equal(calls[0].init.headers['Content-Type'], 'text/xml');
  assert.equal(await calls[0].init.body.text(), '<Invoice/>');
  assert.equal(parsed.invoiceNumber, invoice.invoiceNumber);
  assert.equal(parsed.sellerTaxRegistrationId, invoice.sellerTaxRegistrationId);
  assert.equal(parsed.seller.vatId, invoice.seller.vatId);
});

test('ZUGFeRD EN 16931 parsing preserves BT-32 without inventing a VAT ID', async () => {
  const client = new EuInvoiceClient({
    apiKey,
    fetchApi: async () =>
      Response.json({
        invoiceTypeCode: '380',
        invoiceNumber: invoice.invoiceNumber,
        issueDate: invoice.issueDate,
        currency: invoice.currency,
        seller: { name: invoice.seller.name },
        buyer: { name: invoice.buyer.name },
        sellerTaxRegistrationId: invoice.sellerTaxRegistrationId,
        items: [],
      }),
  });

  const parsed = await client.invoices.invoicesControllerParseZugferdInvoice({
    body: new Blob(['<CrossIndustryInvoice/>'], { type: 'application/xml' }),
  });

  assert.equal(parsed.sellerTaxRegistrationId, invoice.sellerTaxRegistrationId);
  assert.equal(parsed.seller.vatId, undefined);
});

test('failed billed requests are surfaced and never automatically retried', async () => {
  let requestCount = 0;
  const client = new EuInvoiceClient({
    apiKey,
    basePath: 'http://127.0.0.1:8080',
    fetchApi: async () => {
      requestCount += 1;
      return Response.json({ code: 'TEMPORARY_FAILURE' }, { status: 503 });
    },
  });

  await assert.rejects(
    client.generateXRechnung({ syntax: 'ubl', inputInvoiceDto: invoice }),
    (error) => error instanceof ResponseError && error.response.status === 503,
  );
  assert.equal(requestCount, 1);
});

test('French generation uses the released Factur-X routes, profile and response formats', async () => {
  const spec = JSON.parse(await readFile(new URL('../openapi/openapi.json', import.meta.url), 'utf8'));
  const path = '/v1/markets/fr/invoices/generate/factur-x';
  const invoice = spec.paths[`${path}/xml`].post.requestBody.content['application/json']
    .examples.domesticB2B.value;
  const calls = [];
  const client = new EuInvoiceClient({
    apiKey,
    fetchApi: async (url, init) => {
      calls.push({ url: new URL(url), init });
      return String(url).endsWith('/pdf')
        ? new Response('%PDF-test', {
          headers: { 'content-type': 'application/pdf', 'content-disposition': 'attachment; filename="factur-x.pdf"' },
        })
        : new Response('<CrossIndustryInvoice/>', { headers: { 'content-type': 'application/xml' } });
    },
  });
  const fr = client.markets.fr.invoices;
  assert.equal(client.markets.de.invoices, client.invoices);
  assert.equal(await fr.generateXml({ facturXInputDto: invoice, profile: 'BASIC' }), '<CrossIndustryInvoice/>');
  await fr.generateXml({ facturXInputDto: invoice });
  const pdf = await fr.generatePdf({ facturXInputDto: invoice });
  assert.equal(pdf.name, 'factur-x.pdf');
  assert.equal(await pdf.text(), '%PDF-test');
  await assert.rejects(fr.generateXml({ facturXInputDto: invoice, profile: 'COMFORT' }), TypeError);
  assert.deepEqual(calls.map(({ url }) => url.pathname + url.search), [
    `${path}/xml?profile=BASIC`, `${path}/xml`, `${path}/pdf`,
  ]);
  for (const { init } of calls) {
    assert.equal(init.method, 'POST');
    assert.equal(init.headers['X-API-Key'], apiKey);
    assert.equal(init.headers['Content-Type'], 'application/json');
    assert.equal(JSON.parse(init.body).seller.siret, invoice.seller.siret);
  }
});

test('French B2C generation sends the buyer email using the published EM scheme', async () => {
  const spec = JSON.parse(await readFile(new URL('../openapi/openapi.json', import.meta.url), 'utf8'));
  const path = '/v1/markets/fr/invoices/generate/factur-x/xml';
  const example = spec.paths[path].post.requestBody.content['application/json'].examples.domesticB2B.value;
  const buyer = {
    ...example.buyer,
    siren: undefined,
    electronicAddressSchemeId: 'EM',
    electronicAddress: 'consumer@example.test',
  };
  const { pattern } = spec.components.schemas.FacturXPartyDto.properties.electronicAddressSchemeId;
  assert.match(buyer.electronicAddressSchemeId, new RegExp(pattern));
  assert.match(example.buyer.electronicAddressSchemeId, new RegExp(pattern));

  const client = new EuInvoiceClient({
    apiKey,
    fetchApi: async (_url, init) => {
      const request = JSON.parse(init.body);
      assert.equal(request.transactionCode, 'B2C');
      assert.equal(request.buyer.electronicAddressSchemeId, 'EM');
      assert.equal(request.buyer.electronicAddress, 'consumer@example.test');
      assert.equal(request.buyer.siren, undefined);
      return new Response('<CrossIndustryInvoice/>', { headers: { 'content-type': 'application/xml' } });
    },
  });
  const xml = await client.markets.fr.invoices.generateXml({
    facturXInputDto: { ...example, transactionCode: 'B2C', buyer },
  });
  assert.equal(xml, '<CrossIndustryInvoice/>');
});

test('French validation and parsing preserve raw PDF and XML and return distinct results', async () => {
  const calls = [];
  const client = new EuInvoiceClient({
    apiKey,
    fetchApi: async (url, init) => {
      calls.push({ path: new URL(url).pathname, init });
      return String(url).endsWith('/validate')
        ? Response.json({ valid: false, xmlValid: true, pdfA3Conformant: false, inputFormat: 'pdf', issues: [] })
        : Response.json({ profile: 'MINIMUM', invoiceNumber: 'FR-DEMO-001', items: [] });
    },
  });
  const fr = client.markets.fr.invoices;
  const pdf = new Blob([Uint8Array.of(0x25, 0x50, 0x44, 0x46)]);
  const xml = new Blob(['<CrossIndustryInvoice/>']);
  const report = await fr.validate(pdf, 'application/pdf');
  const parsed = await fr.parse(xml, 'text/xml');
  assert.equal(report.valid, false);
  assert.equal(report.xmlValid, true);
  assert.equal(report.pdfA3Conformant, false);
  assert.equal(parsed.profile, 'MINIMUM');
  assert.deepEqual(parsed.items, []);
  assert.deepEqual(calls.map(({ path, init }) => [path, init.headers['Content-Type'], init.body]), [
    ['/v1/markets/fr/invoices/validate', 'application/pdf', pdf],
    ['/v1/markets/fr/invoices/parse', 'text/xml', xml],
  ]);
});

test('Belgian generation sends invoice and credit note codes and returns UBL XML text', async () => {
  const spec = JSON.parse(await readFile(new URL('../openapi/openapi.json', import.meta.url), 'utf8'));
  const path = '/v1/markets/be/invoices/generate/peppol-bis/xml';
  const example = spec.paths[path].post.requestBody.content['application/json'].examples.belgianInvoice.value;
  const { dueDate, ...creditNote } = {
    ...example,
    invoiceNumber: 'EXAMPLE-381',
    invoiceTypeCode: PeppolInputDtoInvoiceTypeCodeEnum._381,
    precedingInvoiceReference: example.invoiceNumber,
  };
  const payloads = [];
  const client = new EuInvoiceClient({
    apiKey,
    fetchApi: async (url, init) => {
      assert.equal(new URL(url).pathname, path);
      assert.equal(init.method, 'POST');
      assert.equal(init.headers['X-API-Key'], apiKey);
      assert.equal(init.headers['Content-Type'], 'application/json');
      const payload = JSON.parse(init.body);
      payloads.push(payload);
      return new Response(payload.invoiceTypeCode === '380' ? '<Invoice/>' : '<CreditNote/>', {
        headers: { 'content-type': 'application/xml' },
      });
    },
  });
  const be = client.markets.be.invoices;
  assert.equal(await be.generateXml({
    peppolInputDto: { ...example, invoiceTypeCode: PeppolInputDtoInvoiceTypeCodeEnum._380 },
  }), '<Invoice/>');
  assert.equal(await be.generateXml({ peppolInputDto: creditNote }), '<CreditNote/>');
  assert.deepEqual(payloads, [example, creditNote]);
});

test('Belgian document helpers post raw XML and keep validation and parsing results distinct', async () => {
  const report = { valid: false, rulesetVersion: 'test-rules', issues: [{ code: 'BR-01', severity: 'error' }] };
  const parsed = {
    invoiceNumber: 'EXAMPLE-381',
    invoiceTypeCode: '381',
    issueDate: '2026-12-25',
    currency: 'EUR',
    seller: { name: 'Example Seller', endpoint: { schemeId: '0208', id: '0123456749' } },
    buyer: { name: 'Example Buyer' },
    items: [],
    netAmount: '100.00',
    taxAmount: '21.00',
    grandTotalAmount: '121.00',
    payableAmount: '121.00',
  };
  const calls = [];
  const client = new EuInvoiceClient({
    apiKey,
    fetchApi: async (url, init) => {
      const path = new URL(url).pathname;
      assert.equal(init.method, 'POST');
      assert.equal(init.headers['X-API-Key'], apiKey);
      calls.push([path, init.headers['Content-Type'], init.body]);
      return Response.json(path.endsWith('/validate') ? report : parsed);
    },
  });
  const be = client.markets.be.invoices;
  const invoice = new Blob(['<Invoice/>']);
  const creditNote = new Blob(['<CreditNote/>']);
  assert.deepEqual(await be.validate(invoice), report);
  const result = await be.parse(creditNote, 'text/xml');
  assert.equal(result.invoiceTypeCode, '381');
  assert.equal(result.seller.endpoint.id, '0123456749');
  assert.equal(result.payableAmount, '121.00');
  assert.deepEqual(calls, [
    ['/v1/markets/be/invoices/validate', 'application/xml', invoice],
    ['/v1/markets/be/invoices/parse', 'text/xml', creditNote],
  ]);
});

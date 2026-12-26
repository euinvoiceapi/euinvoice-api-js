# InvoicesApi

All URIs are relative to *https://euinvoiceapi.com*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**invoicesControllerGenerateXRechnung**](InvoicesApi.md#invoicescontrollergeneratexrechnung) | **POST** /v1/markets/de/invoices/generate/xrechnung | Generate and validate an XRechnung invoice |
| [**invoicesControllerGenerateZugferd**](InvoicesApi.md#invoicescontrollergeneratezugferd) | **POST** /v1/markets/de/invoices/generate/zugferd | Generate a ZUGFeRD PDF/A-3b invoice |
| [**invoicesControllerGenerateZugferdAdvanceEn16931**](InvoicesApi.md#invoicescontrollergeneratezugferdadvanceen16931) | **POST** /v1/markets/de/invoices/generate/zugferd/en16931/advance | Generate a German B2B ZUGFeRD EN 16931 advance invoice |
| [**invoicesControllerGenerateZugferdEn16931**](InvoicesApi.md#invoicescontrollergeneratezugferden16931) | **POST** /v1/markets/de/invoices/generate/zugferd/en16931 | Generate a ZUGFeRD EN 16931 PDF/A-3b invoice |
| [**invoicesControllerParseInvoice**](InvoicesApi.md#invoicescontrollerparseinvoice) | **POST** /v1/markets/de/invoices/parse | Parse an XRechnung XML or ZUGFeRD PDF invoice |
| [**invoicesControllerParseZugferdInvoice**](InvoicesApi.md#invoicescontrollerparsezugferdinvoice) | **POST** /v1/markets/de/invoices/parse/zugferd | Parse incoming ZUGFeRD EN 16931 invoice XML or PDF |
| [**invoicesControllerValidateInvoice**](InvoicesApi.md#invoicescontrollervalidateinvoice) | **POST** /v1/markets/de/invoices/validate | Validate XRechnung XML or a PDF containing embedded invoice XML |



## invoicesControllerGenerateXRechnung

> string invoicesControllerGenerateXRechnung(syntax, inputInvoiceDto)

Generate and validate an XRechnung invoice

Generates UBL or CII XML from invoice data, validates it with KoSIT, and returns XML only when valid. If KoSIT rejects the generated invoice, the API returns HTTP 400 with code INVOICE_VALIDATION_FAILED and rule violations in details.

### Example

```ts
import { InputInvoiceDtoInvoiceTypeCodeEnum, InvoiceLineItemDtoVatCategoryEnum, InvoicesControllerGenerateXRechnungSyntaxEnum } from '@euinvoiceapi/client';
import {
  Configuration,
  InvoicesApi,
} from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateXRechnungRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new InvoicesApi(config);

  const body = {
    // 'ubl' | 'cii' | XML syntax to generate.
    syntax: InvoicesControllerGenerateXRechnungSyntaxEnum.Ubl,
    // InputInvoiceDto | Canonical invoice data used to generate XRechnung XML.
    inputInvoiceDto: {
      "invoiceTypeCode": InputInvoiceDtoInvoiceTypeCodeEnum._380,
      "invoiceNumber": "INV-2025-SIMPLE-001",
      "issueDate": "2025-03-08",
      "seller": {
        "name": "Example Seller GmbH",
        "vatId": "DE123456789",
        "electronicAddress": {
          "value": "seller@example.com",
          "schemeId": "EM",
        },
        "address": {
          "streetName": "Hauptstrasse 1",
          "city": "Berlin",
          "postalCode": "10115",
          "countryCode": "DE",
        },
      },
      "buyer": {
        "name": "Example Buyer GmbH",
        "electronicAddress": {
          "value": "ap@example.com",
          "schemeId": "EM",
        },
        "address": {
          "streetName": "Nebenstrasse 2",
          "city": "Munich",
          "postalCode": "80331",
          "countryCode": "DE",
        },
      },
      "buyerReference": "04011000-12345-03",
      "sellerContact": {
        "name": "Accounts Receivable",
        "telephone": "+49 30 12345678",
        "electronicMail": "billing@example.com",
      },
      "payment": {
        "meansCode": "58",
        "payeeAccountIdentifier": "DE89370400440532013000",
      },
      "currency": "EUR",
      "items": [{
        "description": "Monthly software subscription",
        "quantity": "1",
        "unitCode": "HUR",
        "unitPrice": "49.00",
        "vatCategory": InvoiceLineItemDtoVatCategoryEnum.S,
        "vatRate": "19",
      }],
    },
  } satisfies InvoicesControllerGenerateXRechnungRequest;

  try {
    const data = await api.invoicesControllerGenerateXRechnung(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **syntax** | `ubl`, `cii` | XML syntax to generate. | [Defaults to `undefined`] [Enum: ubl, cii] |
| **inputInvoiceDto** | [InputInvoiceDto](InputInvoiceDto.md) | Canonical invoice data used to generate XRechnung XML. | |

### Return type

**string**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/xml`, `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Validated XRechnung XML. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **409** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## invoicesControllerGenerateZugferd

> Blob invoicesControllerGenerateZugferd(inputInvoiceDto)

Generate a ZUGFeRD PDF/A-3b invoice

Generates CII XRechnung XML, validates it with KoSIT, renders a PDF/A-1b business template, and uses Mustangproject to embed the validated XML in a PDF/A-3b document using the ZUGFeRD XRECHNUNG profile. If KoSIT rejects the generated invoice, the API returns HTTP 400 with code INVOICE_VALIDATION_FAILED and rule violations in details.

### Example

```ts
import { InputInvoiceDtoInvoiceTypeCodeEnum, InvoiceLineItemDtoVatCategoryEnum } from '@euinvoiceapi/client';
import {
  Configuration,
  InvoicesApi,
} from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateZugferdRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new InvoicesApi(config);

  const body = {
    // InputInvoiceDto | Canonical invoice data used to generate the embedded CII XRechnung.
    inputInvoiceDto: {
      "invoiceTypeCode": InputInvoiceDtoInvoiceTypeCodeEnum._380,
      "invoiceNumber": "INV-2025-SIMPLE-001",
      "issueDate": "2025-03-08",
      "seller": {
        "name": "Example Seller GmbH",
        "vatId": "DE123456789",
        "electronicAddress": {
          "value": "seller@example.com",
          "schemeId": "EM",
        },
        "address": {
          "streetName": "Hauptstrasse 1",
          "city": "Berlin",
          "postalCode": "10115",
          "countryCode": "DE",
        },
      },
      "buyer": {
        "name": "Example Buyer GmbH",
        "electronicAddress": {
          "value": "ap@example.com",
          "schemeId": "EM",
        },
        "address": {
          "streetName": "Nebenstrasse 2",
          "city": "Munich",
          "postalCode": "80331",
          "countryCode": "DE",
        },
      },
      "buyerReference": "04011000-12345-03",
      "sellerContact": {
        "name": "Accounts Receivable",
        "telephone": "+49 30 12345678",
        "electronicMail": "billing@example.com",
      },
      "payment": {
        "meansCode": "58",
        "payeeAccountIdentifier": "DE89370400440532013000",
      },
      "currency": "EUR",
      "items": [{
        "description": "Monthly software subscription",
        "quantity": "1",
        "unitCode": "HUR",
        "unitPrice": "49.00",
        "vatCategory": InvoiceLineItemDtoVatCategoryEnum.S,
        "vatRate": "19",
      }],
    },
  } satisfies InvoicesControllerGenerateZugferdRequest;

  try {
    const data = await api.invoicesControllerGenerateZugferd(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **inputInvoiceDto** | [InputInvoiceDto](InputInvoiceDto.md) | Canonical invoice data used to generate the embedded CII XRechnung. | |

### Return type

**Blob**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/pdf`, `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | PDF/A-3b with the validated XRechnung XML embedded as xrechnung.xml. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **409** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## invoicesControllerGenerateZugferdAdvanceEn16931

> Blob invoicesControllerGenerateZugferdAdvanceEn16931(inputZugferdAdvanceInvoiceDto, ruleset)

Generate a German B2B ZUGFeRD EN 16931 advance invoice

Requests one advance before supply in a domestic German B2B transaction. Generates type 386 in EUR and calculates VAT from the supplied net amount and VAT rate. No receipt of payment is recorded. The selected ZUGFeRD rules validate the CII before rendering the PDF.

### Example

```ts
import {
  Configuration,
  InvoicesApi,
} from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateZugferdAdvanceEn16931Request } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new InvoicesApi(config);

  const body = {
    // InputZugferdAdvanceInvoiceDto | Data for one advance under a positive VAT rate, with a payment due date before expected supply.
    inputZugferdAdvanceInvoiceDto: {
      "invoiceNumber": "ADVANCE-DEMO-001",
      "issueDate": "2026-12-01",
      "seller": {
        "name": "Example Seller GmbH",
        "vatId": "DE123456789",
        "electronicAddress": {
          "value": "seller@example.com",
          "schemeId": "EM",
        },
        "address": {
          "streetName": "Hauptstrasse 1",
          "city": "Berlin",
          "postalCode": "10115",
          "countryCode": "DE",
        },
      },
      "buyer": {
        "name": "Example Buyer GmbH",
        "electronicAddress": {
          "value": "ap@example.com",
          "schemeId": "EM",
        },
        "address": {
          "streetName": "Nebenstrasse 2",
          "city": "Munich",
          "postalCode": "80331",
          "countryCode": "DE",
        },
      },
      "sellerContact": {
        "name": "Accounts Receivable",
        "telephone": "+49 30 12345678",
        "electronicMail": "billing@example.com",
      },
      "payment": {
        "meansCode": "58",
        "payeeAccountIdentifier": "DE89370400440532013000",
      },
      "description": "Anzahlung IT-Beratung",
      "netAmount": "200.00",
      "vatRate": "19",
      "dueDate": "2026-12-10",
      "expectedServiceDate": "2026-12-14",
    },
  } satisfies InvoicesControllerGenerateZugferdAdvanceEn16931Request;

  try {
    const data = await api.invoicesControllerGenerateZugferdAdvanceEn16931(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **inputZugferdAdvanceInvoiceDto** | [InputZugferdAdvanceInvoiceDto](InputZugferdAdvanceInvoiceDto.md) | Data for one advance under a positive VAT rate, with a payment due date before expected supply. | |
| **ruleset** | `zugferd-2.5.2`, `zugferd-2.6` | Rules used to validate the generated XML. Defaults to zugferd-2.5.2. The ruleset does not change the EN 16931 profile identifier. | [Optional] [Defaults to `undefined`] [Enum: zugferd-2.5.2, zugferd-2.6] |

### Return type

**Blob**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/pdf`, `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | PDF/A-3b with the validated EN 16931 CII embedded as factur-x.xml. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **409** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## invoicesControllerGenerateZugferdEn16931

> Blob invoicesControllerGenerateZugferdEn16931(inputZugferdInvoiceDto, ruleset)

Generate a ZUGFeRD EN 16931 PDF/A-3b invoice

Generates EN 16931 CII, validates it against the selected ZUGFeRD rules, and embeds it in a PDF/A-3b document. The buyer reference (BT-10) may be omitted. To replace one domestic German B2B invoice, select invoice type 384 and supply the distinct original invoice number as precedingInvoiceReference (BT-25). Submit the full corrected amounts, not a difference, and omit received advances. The API does not look up the original. Rule errors return HTTP 400 with code INVOICE_VALIDATION_FAILED.

### Example

```ts
import { InputZugferdInvoiceDtoInvoiceTypeCodeEnum, InvoiceLineItemDtoVatCategoryEnum } from '@euinvoiceapi/client';
import {
  Configuration,
  InvoicesApi,
} from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateZugferdEn16931Request } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new InvoicesApi(config);

  const body = {
    // InputZugferdInvoiceDto | Invoice data used to generate EN 16931 CII. BT-10 is optional.
    inputZugferdInvoiceDto: {
      "invoiceTypeCode": InputZugferdInvoiceDtoInvoiceTypeCodeEnum._380,
      "invoiceNumber": "INV-2025-SIMPLE-001",
      "issueDate": "2025-03-08",
      "seller": {
        "name": "Example Seller GmbH",
        "vatId": "DE123456789",
        "electronicAddress": {
          "value": "seller@example.com",
          "schemeId": "EM",
        },
        "address": {
          "streetName": "Hauptstrasse 1",
          "city": "Berlin",
          "postalCode": "10115",
          "countryCode": "DE",
        },
      },
      "buyer": {
        "name": "Example Buyer GmbH",
        "electronicAddress": {
          "value": "ap@example.com",
          "schemeId": "EM",
        },
        "address": {
          "streetName": "Nebenstrasse 2",
          "city": "Munich",
          "postalCode": "80331",
          "countryCode": "DE",
        },
      },
      "sellerContact": {
        "name": "Accounts Receivable",
        "telephone": "+49 30 12345678",
        "electronicMail": "billing@example.com",
      },
      "payment": {
        "meansCode": "58",
        "payeeAccountIdentifier": "DE89370400440532013000",
      },
      "currency": "EUR",
      "items": [{
        "description": "Monthly software subscription",
        "quantity": "1",
        "unitCode": "HUR",
        "unitPrice": "49.00",
        "vatCategory": InvoiceLineItemDtoVatCategoryEnum.S,
        "vatRate": "19",
      }],
    },
  } satisfies InvoicesControllerGenerateZugferdEn16931Request;

  try {
    const data = await api.invoicesControllerGenerateZugferdEn16931(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **inputZugferdInvoiceDto** | [InputZugferdInvoiceDto](InputZugferdInvoiceDto.md) | Invoice data used to generate EN 16931 CII. BT-10 is optional. | |
| **ruleset** | `zugferd-2.5.2`, `zugferd-2.6` | Rules used to validate the generated XML. Defaults to zugferd-2.5.2. The ruleset does not change the EN 16931 profile identifier. | [Optional] [Defaults to `undefined`] [Enum: zugferd-2.5.2, zugferd-2.6] |

### Return type

**Blob**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/pdf`, `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | PDF/A-3b with the validated EN 16931 CII embedded as factur-x.xml. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **409** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## invoicesControllerParseInvoice

> InputInvoiceDto invoicesControllerParseInvoice(body)

Parse an XRechnung XML or ZUGFeRD PDF invoice

Extracts the invoice XML from PDF when needed and maps supported UBL or CII fields to the canonical invoice data shape.

### Example

```ts
import { readFile } from 'node:fs/promises';
import {
  Configuration,
  InvoicesApi,
} from '@euinvoiceapi/client';
import type { InvoicesControllerParseInvoiceRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new InvoicesApi(config);

  const body = {
    // Blob | Raw XRechnung XML or a PDF containing exactly one embedded XML invoice.
    body: new Blob([await readFile('invoice.xml')]),
  } satisfies InvoicesControllerParseInvoiceRequest;

  try {
    const data = await api.invoicesControllerParseInvoice(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **body** | `Blob` | Raw XRechnung XML or a PDF containing exactly one embedded XML invoice. | |

### Return type

[**InputInvoiceDto**](InputInvoiceDto.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/xml`, `text/xml`, `application/pdf`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Parsed invoice mapped to the canonical invoice data shape. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **409** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## invoicesControllerParseZugferdInvoice

> ParsedZugferdInvoiceDto invoicesControllerParseZugferdInvoice(body)

Parse incoming ZUGFeRD EN 16931 invoice XML or PDF

Maps supported fields from EN 16931 CII invoice, credit note, corrected invoice or advance invoice XML (types 380, 381, 384 and 386), including XML embedded in PDF. The original invoice reference (BT-25) is returned when present. Optional fields are omitted when absent. For an advance invoice it reads declared gross, payable amount and payment due date. When a paid amount is present it reads the settlement amounts from XML. Notes are returned as text, not interpreted as payment records. Parsing does not validate the XML rules, PDF/A, or visible PDF content.

### Example

```ts
import { readFile } from 'node:fs/promises';
import {
  Configuration,
  InvoicesApi,
} from '@euinvoiceapi/client';
import type { InvoicesControllerParseZugferdInvoiceRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new InvoicesApi(config);

  const body = {
    // string | Raw EN 16931 CII XML or a PDF containing exactly one embedded invoice XML.
    body: await readFile('invoice.xml', 'utf8'),
  } satisfies InvoicesControllerParseZugferdInvoiceRequest;

  try {
    const data = await api.invoicesControllerParseZugferdInvoice(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **body** | `string` | Raw EN 16931 CII XML or a PDF containing exactly one embedded invoice XML. | |

### Return type

[**ParsedZugferdInvoiceDto**](ParsedZugferdInvoiceDto.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/xml`, `text/xml`, `application/pdf`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Mapped invoice data. Absent optional values are omitted from the JSON. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **409** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## invoicesControllerValidateInvoice

> InvoiceValidationReportDto invoicesControllerValidateInvoice(body, ruleset)

Validate XRechnung XML or a PDF containing embedded invoice XML

Accepts raw XML or PDF bytes. Omit ruleset for the existing KoSIT validation, or select ZUGFeRD 2.5.2 or 2.6 to check EN 16931 CII against its XSD and Schematron. PDFs are checked only for their embedded invoice XML, not PDF/A-3 conformance or consistency with the visible PDF. Completed checks return HTTP 200, including invalid documents and a profile mismatch (ZUGFERD_PROFILE_UNSUPPORTED). Engine unavailability returns HTTP 503.

### Example

```ts
import { readFile } from 'node:fs/promises';
import {
  Configuration,
  InvoicesApi,
} from '@euinvoiceapi/client';
import type { InvoicesControllerValidateInvoiceRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new InvoicesApi(config);

  const body = {
    // Blob | Raw XML or PDF bytes. PDF validation checks only its embedded XML.
    body: new Blob([await readFile('invoice.xml')]),
  } satisfies InvoicesControllerValidateInvoiceRequest;

  try {
    const data = await api.invoicesControllerValidateInvoice(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **body** | `Blob` | Raw XML or PDF bytes. PDF validation checks only its embedded XML. | |
| **ruleset** | `zugferd-2.5.2`, `zugferd-2.6` | Selects the ZUGFeRD EN 16931 XML rules to apply. Omit for the existing KoSIT validation. This selects a rule set, not the detected version of the input document. | [Optional] [Defaults to `undefined`] [Enum: zugferd-2.5.2, zugferd-2.6] |

### Return type

[**InvoiceValidationReportDto**](InvoiceValidationReportDto.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/xml`, `text/xml`, `application/pdf`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Validation report for the submitted invoice document. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **409** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

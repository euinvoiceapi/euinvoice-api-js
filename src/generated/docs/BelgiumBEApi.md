# BelgiumBEApi

All URIs are relative to *https://euinvoiceapi.com*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**peppolInvoicesControllerGenerateXml**](BelgiumBEApi.md#peppolinvoicescontrollergeneratexml) | **POST** /v1/markets/be/invoices/generate/peppol-bis/xml | Generate Peppol BIS Billing UBL XML (1 credit) |
| [**peppolInvoicesControllerParse**](BelgiumBEApi.md#peppolinvoicescontrollerparse) | **POST** /v1/markets/be/invoices/parse | Parse Peppol BIS Billing UBL XML (1 credit) |
| [**peppolInvoicesControllerValidate**](BelgiumBEApi.md#peppolinvoicescontrollervalidate) | **POST** /v1/markets/be/invoices/validate | Validate Peppol BIS Billing UBL XML (1 credit) |



## peppolInvoicesControllerGenerateXml

> string peppolInvoicesControllerGenerateXml(peppolInputDto)

Generate Peppol BIS Billing UBL XML (1 credit)

Generate and validate a UBL Invoice (380) or CreditNote (381), using Peppol billing profile 01. Document generation does not send the document over Peppol.

### Example

```ts
import { PeppolInputDtoInvoiceTypeCodeEnum } from '@euinvoiceapi/client';
import {
  Configuration,
  BelgiumBEApi,
} from '@euinvoiceapi/client';
import type { PeppolInvoicesControllerGenerateXmlRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new BelgiumBEApi(config);

  const body = {
    // PeppolInputDto
    peppolInputDto: {
      "invoiceNumber": "EXAMPLE-380",
      "invoiceTypeCode": PeppolInputDtoInvoiceTypeCodeEnum._380,
      "issueDate": "2026-12-25",
      "dueDate": "2027-01-24",
      "currency": "EUR",
      "buyerReference": "EXAMPLE-BUYER",
      "seller": {
        "name": "Example Seller",
        "endpoint": {
          "schemeId": "0208",
          "id": "0123456749",
        },
        "enterpriseNumber": "0123456749",
        "vatId": "BE0123456749",
        "address": {
          "countryCode": "BE",
        },
      },
      "buyer": {
        "name": "Example Buyer",
        "endpoint": {
          "schemeId": "9925",
          "id": "BE1123456770",
        },
        "enterpriseNumber": "1123456770",
        "vatId": "BE1123456770",
        "address": {
          "countryCode": "BE",
        },
      },
      "items": [{
        "name": "Example service",
        "quantity": "2",
        "unitCode": "C62",
        "unitPrice": "50.00",
        "vatCategory": "S",
        "vatRate": "21",
      }],
    },
  } satisfies PeppolInvoicesControllerGenerateXmlRequest;

  try {
    const data = await api.peppolInvoicesControllerGenerateXml(body);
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
| **peppolInputDto** | [PeppolInputDto](PeppolInputDto.md) |  | |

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
| **200** | Validated UBL 2.1 XML. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## peppolInvoicesControllerParse

> PeppolParsedDto peppolInvoicesControllerParse(body)

Parse Peppol BIS Billing UBL XML (1 credit)

Validate the document and return structured invoice fields and declared totals. The response is a projection, not a lossless conversion of all UBL fields.

### Example

```ts
import { readFile } from 'node:fs/promises';
import {
  Configuration,
  BelgiumBEApi,
} from '@euinvoiceapi/client';
import type { PeppolInvoicesControllerParseRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new BelgiumBEApi(config);

  const body = {
    // Blob | Original UTF-8 UBL 2.1 XML bytes (Invoice or CreditNote).
    body: new Blob([await readFile('invoice.xml')]),
  } satisfies PeppolInvoicesControllerParseRequest;

  try {
    const data = await api.peppolInvoicesControllerParse(body);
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
| **body** | `Blob` | Original UTF-8 UBL 2.1 XML bytes (Invoice or CreditNote). | |

### Return type

[**PeppolParsedDto**](PeppolParsedDto.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/xml`, `text/xml`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Parsed invoice or credit note. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## peppolInvoicesControllerValidate

> PeppolReportDto peppolInvoicesControllerValidate(body)

Validate Peppol BIS Billing UBL XML (1 credit)

Validate Invoice (380) or CreditNote (381) against UBL 2.1, EN 16931, Peppol billing profile 01, and Belgian identifier rules. A completed check returns HTTP 200 even for invalid XML. It does not verify Peppol registration or network delivery.

### Example

```ts
import { readFile } from 'node:fs/promises';
import {
  Configuration,
  BelgiumBEApi,
} from '@euinvoiceapi/client';
import type { PeppolInvoicesControllerValidateRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new BelgiumBEApi(config);

  const body = {
    // Blob | Original UTF-8 UBL 2.1 XML bytes (Invoice or CreditNote).
    body: new Blob([await readFile('invoice.xml')]),
  } satisfies PeppolInvoicesControllerValidateRequest;

  try {
    const data = await api.peppolInvoicesControllerValidate(body);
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
| **body** | `Blob` | Original UTF-8 UBL 2.1 XML bytes (Invoice or CreditNote). | |

### Return type

[**PeppolReportDto**](PeppolReportDto.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/xml`, `text/xml`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Document validation report. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

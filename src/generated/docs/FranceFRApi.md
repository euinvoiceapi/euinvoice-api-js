# FranceFRApi

All URIs are relative to *https://euinvoiceapi.com*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**facturXInvoicesControllerGeneratePdf**](FranceFRApi.md#facturxinvoicescontrollergeneratepdf) | **POST** /v1/markets/fr/invoices/generate/factur-x/pdf | Generate Factur-X EN 16931 PDF (2 credits) |
| [**facturXInvoicesControllerGenerateXml**](FranceFRApi.md#facturxinvoicescontrollergeneratexml) | **POST** /v1/markets/fr/invoices/generate/factur-x/xml | Generate Factur-X CII XML (1 credit) |
| [**facturXInvoicesControllerParseInvoice**](FranceFRApi.md#facturxinvoicescontrollerparseinvoice) | **POST** /v1/markets/fr/invoices/parse | Parse Factur-X CII or PDF (1 credit) |
| [**facturXInvoicesControllerValidateInvoice**](FranceFRApi.md#facturxinvoicescontrollervalidateinvoice) | **POST** /v1/markets/fr/invoices/validate | Validate Factur-X CII or PDF (1 credit) |



## facturXInvoicesControllerGeneratePdf

> Blob facturXInvoicesControllerGeneratePdf(facturXInputDto)

Generate Factur-X EN 16931 PDF (2 credits)

Generate a PDF/A-3 with the EN16931 CII invoice embedded as factur-x.xml. Only EN16931 is checked against FNFE-MPE BR-FR-CTC 1.4.0.04 (XP Z12-012 1.4). MINIMUM and BASIC are not French B2B reform profiles. Document checks do not certify legal compliance or platform acceptance.

### Example

```ts
import { FacturXInputDtoOperationCategoryEnum, FacturXInputDtoTransactionCodeEnum, FacturXLineDtoVatCategoryEnum } from '@euinvoiceapi/client';
import {
  Configuration,
  FranceFRApi,
} from '@euinvoiceapi/client';
import type { FacturXInvoicesControllerGeneratePdfRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new FranceFRApi(config);

  const body = {
    // FacturXInputDto
    facturXInputDto: {
      "invoiceNumber": "FR-DEMO-001",
      "issueDate": "2026-12-01",
      "currency": "EUR",
      "buyerReference": "FR-DEMO-ORDER",
      "transactionCode": FacturXInputDtoTransactionCodeEnum.B2B,
      "operationCategory": FacturXInputDtoOperationCategoryEnum.S1,
      "recoveryFeeNote": "Indemnite forfaitaire pour frais de recouvrement : 40 EUR.",
      "latePaymentPenaltyNote": "Penalites de retard au taux contractuel applicable.",
      "earlyPaymentDiscountNote": "Pas d’escompte pour paiement anticipe.",
      "seller": {
        "name": "Fournisseur Exemple",
        "address": {
          "countryCode": "FR",
          "streetName": "1 rue Exemple",
          "postalCode": "75001",
          "city": "Paris",
        },
        "siren": "123456782",
        "siret": "12345678200010",
        "vatId": "FR18123456782",
        "electronicAddress": "123456782",
        "electronicAddressSchemeId": "0002",
      },
      "buyer": {
        "name": "Client Exemple",
        "address": {
          "countryCode": "FR",
          "streetName": "2 rue Exemple",
          "postalCode": "69001",
          "city": "Lyon",
        },
        "siren": "123456790",
        "electronicAddress": "123456790",
        "electronicAddressSchemeId": "0225",
      },
      "payment": {
        "meansCode": "58",
        "payeeAccountIdentifier": "FR7630006000011234567890189",
        "dueDate": "2026-12-31",
      },
      "items": [{
        "description": "Service exemple",
        "quantity": "2",
        "unitCode": "C62",
        "unitPrice": "50.00",
        "vatCategory": FacturXLineDtoVatCategoryEnum.S,
        "vatRate": "20",
      }],
    },
  } satisfies FacturXInvoicesControllerGeneratePdfRequest;

  try {
    const data = await api.facturXInvoicesControllerGeneratePdf(body);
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
| **facturXInputDto** | [FacturXInputDto](FacturXInputDto.md) |  | |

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
| **200** | Generated Factur-X PDF/A-3. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## facturXInvoicesControllerGenerateXml

> string facturXInvoicesControllerGenerateXml(facturXInputDto, profile)

Generate Factur-X CII XML (1 credit)

Generate MINIMUM, BASIC or EN16931 XML. Only EN16931 is checked against FNFE-MPE BR-FR-CTC 1.4.0.04 (XP Z12-012 1.4). MINIMUM and BASIC are not French B2B reform profiles. Document checks do not certify legal compliance or platform acceptance.

### Example

```ts
import { FacturXInputDtoOperationCategoryEnum, FacturXInputDtoTransactionCodeEnum, FacturXInvoicesControllerGenerateXmlProfileEnum, FacturXLineDtoVatCategoryEnum } from '@euinvoiceapi/client';
import {
  Configuration,
  FranceFRApi,
} from '@euinvoiceapi/client';
import type { FacturXInvoicesControllerGenerateXmlRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new FranceFRApi(config);

  const body = {
    // FacturXInputDto
    facturXInputDto: {
      "invoiceNumber": "FR-DEMO-001",
      "issueDate": "2026-12-01",
      "currency": "EUR",
      "buyerReference": "FR-DEMO-ORDER",
      "transactionCode": FacturXInputDtoTransactionCodeEnum.B2B,
      "operationCategory": FacturXInputDtoOperationCategoryEnum.S1,
      "recoveryFeeNote": "Indemnite forfaitaire pour frais de recouvrement : 40 EUR.",
      "latePaymentPenaltyNote": "Penalites de retard au taux contractuel applicable.",
      "earlyPaymentDiscountNote": "Pas d’escompte pour paiement anticipe.",
      "seller": {
        "name": "Fournisseur Exemple",
        "address": {
          "countryCode": "FR",
          "streetName": "1 rue Exemple",
          "postalCode": "75001",
          "city": "Paris",
        },
        "siren": "123456782",
        "siret": "12345678200010",
        "vatId": "FR18123456782",
        "electronicAddress": "123456782",
        "electronicAddressSchemeId": "0002",
      },
      "buyer": {
        "name": "Client Exemple",
        "address": {
          "countryCode": "FR",
          "streetName": "2 rue Exemple",
          "postalCode": "69001",
          "city": "Lyon",
        },
        "siren": "123456790",
        "electronicAddress": "123456790",
        "electronicAddressSchemeId": "0225",
      },
      "payment": {
        "meansCode": "58",
        "payeeAccountIdentifier": "FR7630006000011234567890189",
        "dueDate": "2026-12-31",
      },
      "items": [{
        "description": "Service exemple",
        "quantity": "2",
        "unitCode": "C62",
        "unitPrice": "50.00",
        "vatCategory": FacturXLineDtoVatCategoryEnum.S,
        "vatRate": "20",
      }],
    },
    // 'MINIMUM' | 'BASIC' | 'EN16931' | Factur-X XML profile. Defaults to EN16931. MINIMUM and BASIC are not French B2B reform profiles. (optional)
    profile: FacturXInvoicesControllerGenerateXmlProfileEnum.En16931,
  } satisfies FacturXInvoicesControllerGenerateXmlRequest;

  try {
    const data = await api.facturXInvoicesControllerGenerateXml(body);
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
| **facturXInputDto** | [FacturXInputDto](FacturXInputDto.md) |  | |
| **profile** | `MINIMUM`, `BASIC`, `EN16931` | Factur-X XML profile. Defaults to EN16931. MINIMUM and BASIC are not French B2B reform profiles. | [Optional] [Defaults to `&#39;EN16931&#39;`] [Enum: MINIMUM, BASIC, EN16931] |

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
| **200** | Generated CII XML. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## facturXInvoicesControllerParseInvoice

> FacturXParsedDto facturXInvoicesControllerParseInvoice(body)

Parse Factur-X CII or PDF (1 credit)

Read declared fields, without recalculating amounts. MINIMUM carries no lines; fields not present are omitted. Parsing is not a substitute for the validation report. Only EN16931 is checked against FNFE-MPE BR-FR-CTC 1.4.0.04 (XP Z12-012 1.4). MINIMUM and BASIC are not French B2B reform profiles. Document checks do not certify legal compliance or platform acceptance.

### Example

```ts
import { readFile } from 'node:fs/promises';
import {
  Configuration,
  FranceFRApi,
} from '@euinvoiceapi/client';
import type { FacturXInvoicesControllerParseInvoiceRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new FranceFRApi(config);

  const body = {
    // Blob | Raw CII XML or a hybrid PDF with a factur-x.xml attachment.
    body: new Blob([await readFile('invoice.xml')]),
  } satisfies FacturXInvoicesControllerParseInvoiceRequest;

  try {
    const data = await api.facturXInvoicesControllerParseInvoice(body);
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
| **body** | `Blob` | Raw CII XML or a hybrid PDF with a factur-x.xml attachment. | |

### Return type

[**FacturXParsedDto**](FacturXParsedDto.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/xml`, `text/xml`, `application/pdf`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Invoice fields read from CII. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## facturXInvoicesControllerValidateInvoice

> FacturXReportDto facturXInvoicesControllerValidateInvoice(body)

Validate Factur-X CII or PDF (1 credit)

Recognizes MINIMUM, BASIC and EN16931. Completed checks return HTTP 200, even for an invalid document. PDF/A-3 and CII results are reported separately. The check does not compare the visible PDF invoice with its XML. Only EN16931 is checked against FNFE-MPE BR-FR-CTC 1.4.0.04 (XP Z12-012 1.4). MINIMUM and BASIC are not French B2B reform profiles. Document checks do not certify legal compliance or platform acceptance.

### Example

```ts
import { readFile } from 'node:fs/promises';
import {
  Configuration,
  FranceFRApi,
} from '@euinvoiceapi/client';
import type { FacturXInvoicesControllerValidateInvoiceRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new FranceFRApi(config);

  const body = {
    // Blob | Raw CII XML or a hybrid PDF with a factur-x.xml attachment.
    body: new Blob([await readFile('invoice.xml')]),
  } satisfies FacturXInvoicesControllerValidateInvoiceRequest;

  try {
    const data = await api.facturXInvoicesControllerValidateInvoice(body);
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
| **body** | `Blob` | Raw CII XML or a hybrid PDF with a factur-x.xml attachment. | |

### Return type

[**FacturXReportDto**](FacturXReportDto.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/xml`, `text/xml`, `application/pdf`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Profile, rules applied and validation results. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **400** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **402** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **503** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

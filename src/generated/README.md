# @euinvoiceapi/client@0.10.1

A TypeScript SDK client for the euinvoiceapi.com API.

## Usage

First, install the SDK from npm.

```bash
npm install @euinvoiceapi/client --save
```

Next, try it out.


```ts
import {
  Configuration,
  AccountApi,
} from '@euinvoiceapi/client';
import type { AccountControllerGetCreditsRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  try {
    const data = await api.accountControllerGetCredits();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```


## Documentation

### API Endpoints

All URIs are relative to *https://euinvoiceapi.com*

| Class | Method | HTTP request | Description
| ----- | ------ | ------------ | -------------
*AccountApi* | [**accountControllerGetCredits**](docs/AccountApi.md#accountcontrollergetcredits) | **GET** /v1/account/credits | Get the current credit balance
*AccountApi* | [**accountControllerGetUsage**](docs/AccountApi.md#accountcontrollergetusage) | **GET** /v1/account/usage | Get recent account usage
*BelgiumBEApi* | [**peppolInvoicesControllerGenerateXml**](docs/BelgiumBEApi.md#peppolinvoicescontrollergeneratexml) | **POST** /v1/markets/be/invoices/generate/peppol-bis/xml | Generate Peppol BIS Billing UBL XML (1 credit)
*BelgiumBEApi* | [**peppolInvoicesControllerParse**](docs/BelgiumBEApi.md#peppolinvoicescontrollerparse) | **POST** /v1/markets/be/invoices/parse | Parse Peppol BIS Billing UBL XML (1 credit)
*BelgiumBEApi* | [**peppolInvoicesControllerValidate**](docs/BelgiumBEApi.md#peppolinvoicescontrollervalidate) | **POST** /v1/markets/be/invoices/validate | Validate Peppol BIS Billing UBL XML (1 credit)
*FranceFRApi* | [**facturXInvoicesControllerGeneratePdf**](docs/FranceFRApi.md#facturxinvoicescontrollergeneratepdf) | **POST** /v1/markets/fr/invoices/generate/factur-x/pdf | Generate Factur-X EN 16931 PDF (2 credits)
*FranceFRApi* | [**facturXInvoicesControllerGenerateXml**](docs/FranceFRApi.md#facturxinvoicescontrollergeneratexml) | **POST** /v1/markets/fr/invoices/generate/factur-x/xml | Generate Factur-X CII XML (1 credit)
*FranceFRApi* | [**facturXInvoicesControllerParseInvoice**](docs/FranceFRApi.md#facturxinvoicescontrollerparseinvoice) | **POST** /v1/markets/fr/invoices/parse | Parse Factur-X CII or PDF (1 credit)
*FranceFRApi* | [**facturXInvoicesControllerValidateInvoice**](docs/FranceFRApi.md#facturxinvoicescontrollervalidateinvoice) | **POST** /v1/markets/fr/invoices/validate | Validate Factur-X CII or PDF (1 credit)
*InvoicesApi* | [**invoicesControllerGenerateXRechnung**](docs/InvoicesApi.md#invoicescontrollergeneratexrechnung) | **POST** /v1/markets/de/invoices/generate/xrechnung | Generate and validate an XRechnung invoice
*InvoicesApi* | [**invoicesControllerGenerateZugferd**](docs/InvoicesApi.md#invoicescontrollergeneratezugferd) | **POST** /v1/markets/de/invoices/generate/zugferd | Generate a ZUGFeRD PDF/A-3b invoice
*InvoicesApi* | [**invoicesControllerGenerateZugferdAdvanceEn16931**](docs/InvoicesApi.md#invoicescontrollergeneratezugferdadvanceen16931) | **POST** /v1/markets/de/invoices/generate/zugferd/en16931/advance | Generate a German B2B ZUGFeRD EN 16931 advance invoice
*InvoicesApi* | [**invoicesControllerGenerateZugferdEn16931**](docs/InvoicesApi.md#invoicescontrollergeneratezugferden16931) | **POST** /v1/markets/de/invoices/generate/zugferd/en16931 | Generate a ZUGFeRD EN 16931 PDF/A-3b invoice
*InvoicesApi* | [**invoicesControllerParseInvoice**](docs/InvoicesApi.md#invoicescontrollerparseinvoice) | **POST** /v1/markets/de/invoices/parse | Parse an XRechnung XML or ZUGFeRD PDF invoice
*InvoicesApi* | [**invoicesControllerParseZugferdInvoice**](docs/InvoicesApi.md#invoicescontrollerparsezugferdinvoice) | **POST** /v1/markets/de/invoices/parse/zugferd | Parse incoming ZUGFeRD EN 16931 invoice XML or PDF
*InvoicesApi* | [**invoicesControllerValidateInvoice**](docs/InvoicesApi.md#invoicescontrollervalidateinvoice) | **POST** /v1/markets/de/invoices/validate | Validate XRechnung XML or a PDF containing embedded invoice XML


### Models

- [CreditsDto](docs/CreditsDto.md)
- [FacturXAddressDto](docs/FacturXAddressDto.md)
- [FacturXInputDto](docs/FacturXInputDto.md)
- [FacturXInvoicesControllerGenerateXml400Response](docs/FacturXInvoicesControllerGenerateXml400Response.md)
- [FacturXInvoicesControllerGenerateXml503Response](docs/FacturXInvoicesControllerGenerateXml503Response.md)
- [FacturXInvoicesControllerValidateInvoice400Response](docs/FacturXInvoicesControllerValidateInvoice400Response.md)
- [FacturXIssueDto](docs/FacturXIssueDto.md)
- [FacturXLineDto](docs/FacturXLineDto.md)
- [FacturXParsedDto](docs/FacturXParsedDto.md)
- [FacturXParsedLineDto](docs/FacturXParsedLineDto.md)
- [FacturXParsedPartyDto](docs/FacturXParsedPartyDto.md)
- [FacturXPartyDto](docs/FacturXPartyDto.md)
- [FacturXPaymentDto](docs/FacturXPaymentDto.md)
- [FacturXReportDto](docs/FacturXReportDto.md)
- [InputInvoiceDto](docs/InputInvoiceDto.md)
- [InputZugferdAdvanceInvoiceDto](docs/InputZugferdAdvanceInvoiceDto.md)
- [InputZugferdInvoiceDto](docs/InputZugferdInvoiceDto.md)
- [InvoiceAllowanceChargeDto](docs/InvoiceAllowanceChargeDto.md)
- [InvoiceContactDto](docs/InvoiceContactDto.md)
- [InvoiceElectronicAddressDto](docs/InvoiceElectronicAddressDto.md)
- [InvoiceLineItemDto](docs/InvoiceLineItemDto.md)
- [InvoicePartyDto](docs/InvoicePartyDto.md)
- [InvoicePaymentDto](docs/InvoicePaymentDto.md)
- [InvoicePeriodDto](docs/InvoicePeriodDto.md)
- [InvoiceValidationIssueDto](docs/InvoiceValidationIssueDto.md)
- [InvoiceValidationReportDto](docs/InvoiceValidationReportDto.md)
- [InvoicesControllerGenerateXRechnung400Response](docs/InvoicesControllerGenerateXRechnung400Response.md)
- [InvoicesControllerGenerateXRechnung400ResponseDetailsInner](docs/InvoicesControllerGenerateXRechnung400ResponseDetailsInner.md)
- [InvoicesControllerGenerateXRechnung401Response](docs/InvoicesControllerGenerateXRechnung401Response.md)
- [InvoicesControllerGenerateXRechnung402Response](docs/InvoicesControllerGenerateXRechnung402Response.md)
- [InvoicesControllerGenerateXRechnung409Response](docs/InvoicesControllerGenerateXRechnung409Response.md)
- [InvoicesControllerGenerateXRechnung500Response](docs/InvoicesControllerGenerateXRechnung500Response.md)
- [InvoicesControllerGenerateXRechnung503Response](docs/InvoicesControllerGenerateXRechnung503Response.md)
- [InvoicesControllerGenerateZugferd503Response](docs/InvoicesControllerGenerateZugferd503Response.md)
- [InvoicesControllerParseInvoice503Response](docs/InvoicesControllerParseInvoice503Response.md)
- [InvoicesControllerValidateInvoice400Response](docs/InvoicesControllerValidateInvoice400Response.md)
- [ParsedZugferdAddressDto](docs/ParsedZugferdAddressDto.md)
- [ParsedZugferdContactDto](docs/ParsedZugferdContactDto.md)
- [ParsedZugferdInvoiceDto](docs/ParsedZugferdInvoiceDto.md)
- [ParsedZugferdLineItemDto](docs/ParsedZugferdLineItemDto.md)
- [ParsedZugferdPartyDto](docs/ParsedZugferdPartyDto.md)
- [ParsedZugferdPaymentDto](docs/ParsedZugferdPaymentDto.md)
- [ParsedZugferdPeriodDto](docs/ParsedZugferdPeriodDto.md)
- [PeppolAddressDto](docs/PeppolAddressDto.md)
- [PeppolEndpointDto](docs/PeppolEndpointDto.md)
- [PeppolInputDto](docs/PeppolInputDto.md)
- [PeppolInvoicesControllerGenerateXml503Response](docs/PeppolInvoicesControllerGenerateXml503Response.md)
- [PeppolInvoicesControllerParse400Response](docs/PeppolInvoicesControllerParse400Response.md)
- [PeppolInvoicesControllerValidate400Response](docs/PeppolInvoicesControllerValidate400Response.md)
- [PeppolIssueDto](docs/PeppolIssueDto.md)
- [PeppolLineDto](docs/PeppolLineDto.md)
- [PeppolParsedDto](docs/PeppolParsedDto.md)
- [PeppolParsedLineDto](docs/PeppolParsedLineDto.md)
- [PeppolParsedPartyDto](docs/PeppolParsedPartyDto.md)
- [PeppolPartyDto](docs/PeppolPartyDto.md)
- [PeppolPaymentDto](docs/PeppolPaymentDto.md)
- [PeppolReportDto](docs/PeppolReportDto.md)
- [PostalAddressDto](docs/PostalAddressDto.md)
- [ReceivedAdvanceDto](docs/ReceivedAdvanceDto.md)
- [UsageDto](docs/UsageDto.md)
- [UsageItemDto](docs/UsageItemDto.md)

### Authorization


Authentication schemes defined for the API:
<a id="ApiKeyAuth"></a>
#### ApiKeyAuth


- **Type**: API key
- **API key parameter name**: `X-API-Key`
- **Location**: HTTP header

## About

This TypeScript SDK client supports the [Fetch API](https://fetch.spec.whatwg.org/)
and is automatically generated by the
[OpenAPI Generator](https://openapi-generator.tech) project:

- API version: `1.12.0`
- Package version: `0.10.1`
- Generator version: `7.28.0`
- Build package: `org.openapitools.codegen.languages.TypeScriptFetchClientCodegen`

The generated npm module supports the following:

- Environments
  * Node.js
  * Webpack
  * Browserify
- Language levels
  * ES5 - you must have a Promises/A+ library installed
  * ES6
- Module systems
  * CommonJS
  * ES6 module system


## Development

### Building

To build the TypeScript source code, you need to have Node.js and npm installed.
After cloning the repository, navigate to the project directory and run:

```bash
npm install
npm run build
```

### Publishing

Once you've built the package, you can publish it to npm:

```bash
npm publish
```

## License

[]()

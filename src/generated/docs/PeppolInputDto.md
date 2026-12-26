
# PeppolInputDto


## Properties

Name | Type
------------ | -------------
`invoiceNumber` | string
`invoiceTypeCode` | string
`issueDate` | string
`dueDate` | string
`currency` | string
`buyerReference` | string
`purchaseOrderReference` | string
`precedingInvoiceReference` | string
`seller` | [PeppolPartyDto](PeppolPartyDto.md)
`buyer` | [PeppolPartyDto](PeppolPartyDto.md)
`payment` | [PeppolPaymentDto](PeppolPaymentDto.md)
`items` | [Array&lt;PeppolLineDto&gt;](PeppolLineDto.md)

## Example

```typescript
import { PeppolInputDtoInvoiceTypeCodeEnum } from '@euinvoiceapi/client';
import type { PeppolInputDto } from '@euinvoiceapi/client';

const example = {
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
} satisfies PeppolInputDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

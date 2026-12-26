
# InputZugferdAdvanceInvoiceDto


## Properties

Name | Type
------------ | -------------
`invoiceNumber` | string
`issueDate` | string
`seller` | [InvoicePartyDto](InvoicePartyDto.md)
`sellerTaxRegistrationId` | string
`buyer` | [InvoicePartyDto](InvoicePartyDto.md)
`sellerContact` | [InvoiceContactDto](InvoiceContactDto.md)
`payment` | [InvoicePaymentDto](InvoicePaymentDto.md)
`buyerReference` | string
`description` | string
`netAmount` | string
`vatRate` | string
`expectedServiceDate` | string
`dueDate` | string

## Example

```typescript
import type { InputZugferdAdvanceInvoiceDto } from '@euinvoiceapi/client';

const example = {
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
} satisfies InputZugferdAdvanceInvoiceDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

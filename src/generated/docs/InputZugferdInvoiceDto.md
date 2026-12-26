
# InputZugferdInvoiceDto


## Properties

Name | Type
------------ | -------------
`invoiceNumber` | string
`issueDate` | string
`seller` | [InvoicePartyDto](InvoicePartyDto.md)
`sellerTaxRegistrationId` | string
`buyer` | [InvoicePartyDto](InvoicePartyDto.md)
`purchaseOrderReference` | string
`contractReference` | string
`projectReference` | string
`actualDeliveryDate` | string
`invoicingPeriod` | [InvoicePeriodDto](InvoicePeriodDto.md)
`sellerContact` | [InvoiceContactDto](InvoiceContactDto.md)
`payment` | [InvoicePaymentDto](InvoicePaymentDto.md)
`currency` | string
`allowances` | [Array&lt;InvoiceAllowanceChargeDto&gt;](InvoiceAllowanceChargeDto.md)
`charges` | [Array&lt;InvoiceAllowanceChargeDto&gt;](InvoiceAllowanceChargeDto.md)
`items` | [Array&lt;InvoiceLineItemDto&gt;](InvoiceLineItemDto.md)
`invoiceTypeCode` | string
`precedingInvoiceReference` | string
`buyerReference` | string
`receivedAdvance` | [ReceivedAdvanceDto](ReceivedAdvanceDto.md)
`receivedAdvances` | [Array&lt;ReceivedAdvanceDto&gt;](ReceivedAdvanceDto.md)

## Example

```typescript
import { InputZugferdInvoiceDtoInvoiceTypeCodeEnum, InvoiceLineItemDtoVatCategoryEnum } from '@euinvoiceapi/client';
import type { InputZugferdInvoiceDto } from '@euinvoiceapi/client';

const example = {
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
} satisfies InputZugferdInvoiceDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

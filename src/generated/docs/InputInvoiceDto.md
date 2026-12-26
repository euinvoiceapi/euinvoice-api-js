
# InputInvoiceDto


## Properties

Name | Type
------------ | -------------
`invoiceTypeCode` | string
`invoiceNumber` | string
`precedingInvoiceReference` | string
`issueDate` | string
`seller` | [InvoicePartyDto](InvoicePartyDto.md)
`sellerTaxRegistrationId` | string
`buyer` | [InvoicePartyDto](InvoicePartyDto.md)
`buyerReference` | string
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

## Example

```typescript
import { InputInvoiceDtoInvoiceTypeCodeEnum, InvoiceLineItemDtoVatCategoryEnum } from '@euinvoiceapi/client';
import type { InputInvoiceDto } from '@euinvoiceapi/client';

const example = {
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
} satisfies InputInvoiceDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

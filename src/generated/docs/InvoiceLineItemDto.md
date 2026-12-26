
# InvoiceLineItemDto


## Properties

Name | Type
------------ | -------------
`description` | string
`quantity` | string
`unitCode` | string
`unitPrice` | string
`vatCategory` | string
`vatRate` | string
`taxExemptionReason` | string
`taxExemptionReasonCode` | string
`allowances` | [Array&lt;InvoiceAllowanceChargeDto&gt;](InvoiceAllowanceChargeDto.md)
`charges` | [Array&lt;InvoiceAllowanceChargeDto&gt;](InvoiceAllowanceChargeDto.md)

## Example

```typescript
import { InvoiceLineItemDtoVatCategoryEnum } from '@euinvoiceapi/client';
import type { InvoiceLineItemDto } from '@euinvoiceapi/client';

const example = {
  "description": "Monthly software subscription",
  "quantity": "1",
  "unitCode": "HUR",
  "unitPrice": "49.00",
  "vatCategory": InvoiceLineItemDtoVatCategoryEnum.S,
  "vatRate": "19",
} satisfies InvoiceLineItemDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

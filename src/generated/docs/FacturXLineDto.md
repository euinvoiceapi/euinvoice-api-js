
# FacturXLineDto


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

## Example

```typescript
import { FacturXLineDtoVatCategoryEnum } from '@euinvoiceapi/client';
import type { FacturXLineDto } from '@euinvoiceapi/client';

const example = {
  "description": "Service exemple",
  "quantity": "2",
  "unitCode": "C62",
  "unitPrice": "50.00",
  "vatCategory": FacturXLineDtoVatCategoryEnum.S,
  "vatRate": "20",
} satisfies FacturXLineDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

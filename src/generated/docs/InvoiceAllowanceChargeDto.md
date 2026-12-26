
# InvoiceAllowanceChargeDto


## Properties

Name | Type
------------ | -------------
`amount` | string
`baseAmount` | string
`percentage` | string
`reason` | string
`reasonCode` | string
`vatCategory` | string
`vatRate` | string

## Example

```typescript
import { InvoiceAllowanceChargeDtoVatCategoryEnum } from '@euinvoiceapi/client';
import type { InvoiceAllowanceChargeDto } from '@euinvoiceapi/client';

const example = {
  "amount": "5.00",
  "reason": "Early payment discount",
  "vatCategory": InvoiceAllowanceChargeDtoVatCategoryEnum.S,
  "vatRate": "19",
} satisfies InvoiceAllowanceChargeDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


# PeppolLineDto


## Properties

Name | Type
------------ | -------------
`name` | string
`quantity` | string
`unitCode` | string
`unitPrice` | string
`vatCategory` | string
`vatRate` | string
`vatExemptionReason` | string

## Example

```typescript
import type { PeppolLineDto } from '@euinvoiceapi/client';

const example = {
  "name": "Example service",
  "quantity": "2",
  "unitCode": "C62",
  "unitPrice": "50.00",
  "vatCategory": "S",
  "vatRate": "21",
} satisfies PeppolLineDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

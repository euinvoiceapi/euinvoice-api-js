
# ReceivedAdvanceDto


## Properties

Name | Type
------------ | -------------
`invoiceReference` | string
`invoiceDate` | string
`receivedDate` | string
`netAmount` | string
`vatAmount` | string
`vatRate` | string

## Example

```typescript
import type { ReceivedAdvanceDto } from '@euinvoiceapi/client';

const example = {
  "invoiceReference": "ADVANCE-DEMO-001",
  "invoiceDate": "2026-12-01",
  "receivedDate": "2026-12-03",
  "netAmount": "200.00",
  "vatAmount": "38.00",
  "vatRate": "19",
} satisfies ReceivedAdvanceDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

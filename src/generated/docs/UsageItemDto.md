
# UsageItemDto


## Properties

Name | Type
------------ | -------------
`market` | string
`endpoint` | string
`creditsCost` | number
`statusCode` | number
`createdAt` | string

## Example

```typescript
import type { UsageItemDto } from '@euinvoiceapi/client';

const example = {
  "market": "de",
  "endpoint": "/v1/markets/de/invoices/generate/xrechnung",
  "creditsCost": 1,
  "statusCode": 200,
  "createdAt": "2025-03-08T12:00:00.000Z",
} satisfies UsageItemDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

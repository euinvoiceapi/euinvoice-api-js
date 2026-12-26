
# UsageDto


## Properties

Name | Type
------------ | -------------
`items` | [Array&lt;UsageItemDto&gt;](UsageItemDto.md)

## Example

```typescript
import type { UsageDto } from '@euinvoiceapi/client';

const example = {
  "items": [{
    "market": "de",
    "endpoint": "/v1/markets/de/invoices/generate/xrechnung",
    "creditsCost": 1,
    "statusCode": 200,
    "createdAt": "2025-03-08T12:00:00.000Z",
  }],
} satisfies UsageDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

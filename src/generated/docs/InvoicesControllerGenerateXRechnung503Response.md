
# InvoicesControllerGenerateXRechnung503Response


## Properties

Name | Type
------------ | -------------
`statusCode` | number
`code` | string
`message` | string
`resolution` | string
`details` | [Array&lt;InvoicesControllerGenerateXRechnung400ResponseDetailsInner&gt;](InvoicesControllerGenerateXRechnung400ResponseDetailsInner.md)

## Example

```typescript
import { InvoicesControllerGenerateXRechnung503ResponseCodeEnum } from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateXRechnung503Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 503,
  "code": InvoicesControllerGenerateXRechnung503ResponseCodeEnum.InvoiceRequestProtectionUnavailable,
  "message": "Invoice request protection is temporarily unavailable.",
  "resolution": "Retry after a short delay. Contact support if the problem persists.",
} satisfies InvoicesControllerGenerateXRechnung503Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

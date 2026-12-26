
# InvoicesControllerGenerateZugferd503Response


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
import { InvoicesControllerGenerateZugferd503ResponseCodeEnum } from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateZugferd503Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 503,
  "code": InvoicesControllerGenerateZugferd503ResponseCodeEnum.InvoiceRequestProtectionUnavailable,
  "message": "Invoice request protection is temporarily unavailable.",
  "resolution": "Retry after a short delay. Contact support if the problem persists.",
} satisfies InvoicesControllerGenerateZugferd503Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


# InvoicesControllerGenerateXRechnung500Response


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
import { InvoicesControllerGenerateXRechnung500ResponseCodeEnum } from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateXRechnung500Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 500,
  "code": InvoicesControllerGenerateXRechnung500ResponseCodeEnum.InternalError,
  "message": "Internal server error.",
  "resolution": "Retry later. Contact support if the problem persists.",
} satisfies InvoicesControllerGenerateXRechnung500Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


# InvoicesControllerGenerateXRechnung409Response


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
import { InvoicesControllerGenerateXRechnung409ResponseCodeEnum } from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateXRechnung409Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 409,
  "code": InvoicesControllerGenerateXRechnung409ResponseCodeEnum.DuplicateInvoiceRequest,
  "message": "A matching invoice request is already in progress.",
  "resolution": "Wait for the matching request to finish, then retry.",
} satisfies InvoicesControllerGenerateXRechnung409Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

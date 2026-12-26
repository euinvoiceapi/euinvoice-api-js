
# InvoicesControllerGenerateXRechnung401Response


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
import { InvoicesControllerGenerateXRechnung401ResponseCodeEnum } from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateXRechnung401Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 401,
  "code": InvoicesControllerGenerateXRechnung401ResponseCodeEnum.Unauthorized,
  "message": "Unauthorized.",
  "resolution": "Provide valid authentication credentials.",
} satisfies InvoicesControllerGenerateXRechnung401Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

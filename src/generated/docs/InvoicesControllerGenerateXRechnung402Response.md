
# InvoicesControllerGenerateXRechnung402Response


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
import { InvoicesControllerGenerateXRechnung402ResponseCodeEnum } from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateXRechnung402Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 402,
  "code": InvoicesControllerGenerateXRechnung402ResponseCodeEnum.InsufficientCredits,
  "message": "Insufficient credits.",
  "resolution": "Add credits to the account before retrying this operation.",
} satisfies InvoicesControllerGenerateXRechnung402Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

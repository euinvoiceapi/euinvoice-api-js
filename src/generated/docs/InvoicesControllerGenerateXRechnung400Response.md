
# InvoicesControllerGenerateXRechnung400Response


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
import { InvoicesControllerGenerateXRechnung400ResponseCodeEnum } from '@euinvoiceapi/client';
import type { InvoicesControllerGenerateXRechnung400Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 400,
  "code": InvoicesControllerGenerateXRechnung400ResponseCodeEnum.ValidationFailed,
  "message": "Request validation failed.",
  "resolution": "Correct the fields listed in details and retry.",
  "details": [{
    "property": "field",
    "constraints": ["constraint"],
  }],
} satisfies InvoicesControllerGenerateXRechnung400Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

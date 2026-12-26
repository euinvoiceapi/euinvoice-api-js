
# FacturXInvoicesControllerGenerateXml400Response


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
import { FacturXInvoicesControllerGenerateXml400ResponseCodeEnum } from '@euinvoiceapi/client';
import type { FacturXInvoicesControllerGenerateXml400Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 400,
  "code": FacturXInvoicesControllerGenerateXml400ResponseCodeEnum.BadRequest,
  "message": "Bad request.",
  "resolution": "Check the request syntax and required fields.",
} satisfies FacturXInvoicesControllerGenerateXml400Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

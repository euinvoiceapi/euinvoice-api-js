
# PeppolInvoicesControllerGenerateXml503Response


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
import { PeppolInvoicesControllerGenerateXml503ResponseCodeEnum } from '@euinvoiceapi/client';
import type { PeppolInvoicesControllerGenerateXml503Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 503,
  "code": PeppolInvoicesControllerGenerateXml503ResponseCodeEnum.InvoiceValidationUnavailable,
  "message": "Peppol validation is temporarily unavailable.",
  "resolution": "Retry after a short delay.",
} satisfies PeppolInvoicesControllerGenerateXml503Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

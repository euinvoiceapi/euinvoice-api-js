
# FacturXInvoicesControllerGenerateXml503Response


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
import { FacturXInvoicesControllerGenerateXml503ResponseCodeEnum } from '@euinvoiceapi/client';
import type { FacturXInvoicesControllerGenerateXml503Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 503,
  "code": FacturXInvoicesControllerGenerateXml503ResponseCodeEnum.InvoiceValidationUnavailable,
  "message": "Factur-X processing is temporarily unavailable.",
  "resolution": "Retry after a short delay.",
} satisfies FacturXInvoicesControllerGenerateXml503Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


# PeppolInvoicesControllerValidate400Response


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
import { PeppolInvoicesControllerValidate400ResponseCodeEnum } from '@euinvoiceapi/client';
import type { PeppolInvoicesControllerValidate400Response } from '@euinvoiceapi/client';

const example = {
  "statusCode": 400,
  "code": PeppolInvoicesControllerValidate400ResponseCodeEnum.InvalidInvoiceDocument,
  "message": "The document could not be read as a supported UBL invoice or credit note.",
  "resolution": "Send the original XML bytes as application/xml or text/xml, encoded in UTF-8.",
} satisfies PeppolInvoicesControllerValidate400Response;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

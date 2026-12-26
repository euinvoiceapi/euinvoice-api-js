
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
import type { PeppolInvoicesControllerValidate400Response } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "statusCode": 400,
  "code": INVALID_INVOICE_DOCUMENT,
  "message": The document could not be read as a supported UBL invoice or credit note.,
  "resolution": Send the original XML bytes as application/xml or text/xml, encoded in UTF-8.,
  "details": null,
} satisfies PeppolInvoicesControllerValidate400Response

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PeppolInvoicesControllerValidate400Response
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



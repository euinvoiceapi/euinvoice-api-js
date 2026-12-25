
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
import type { FacturXInvoicesControllerGenerateXml503Response } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "statusCode": 503,
  "code": INVOICE_VALIDATION_UNAVAILABLE,
  "message": Factur-X processing is temporarily unavailable.,
  "resolution": Retry after a short delay.,
  "details": null,
} satisfies FacturXInvoicesControllerGenerateXml503Response

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FacturXInvoicesControllerGenerateXml503Response
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



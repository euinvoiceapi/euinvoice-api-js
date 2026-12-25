
# FacturXInvoicesControllerValidateInvoice400Response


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
import type { FacturXInvoicesControllerValidateInvoice400Response } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "statusCode": 400,
  "code": BAD_REQUEST,
  "message": Bad request.,
  "resolution": Check the request syntax and required fields.,
  "details": null,
} satisfies FacturXInvoicesControllerValidateInvoice400Response

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FacturXInvoicesControllerValidateInvoice400Response
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



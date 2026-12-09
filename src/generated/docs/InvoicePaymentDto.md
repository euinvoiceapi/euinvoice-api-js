
# InvoicePaymentDto


## Properties

Name | Type
------------ | -------------
`meansCode` | string
`payeeAccountIdentifier` | string
`paymentTerms` | string

## Example

```typescript
import type { InvoicePaymentDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "meansCode": null,
  "payeeAccountIdentifier": null,
  "paymentTerms": null,
} satisfies InvoicePaymentDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InvoicePaymentDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



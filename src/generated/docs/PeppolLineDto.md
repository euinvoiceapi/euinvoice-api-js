
# PeppolLineDto


## Properties

Name | Type
------------ | -------------
`name` | string
`quantity` | string
`unitCode` | string
`unitPrice` | string
`vatCategory` | string
`vatRate` | string
`vatExemptionReason` | string

## Example

```typescript
import type { PeppolLineDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "quantity": null,
  "unitCode": null,
  "unitPrice": null,
  "vatCategory": null,
  "vatRate": null,
  "vatExemptionReason": null,
} satisfies PeppolLineDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PeppolLineDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



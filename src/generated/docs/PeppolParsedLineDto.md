
# PeppolParsedLineDto


## Properties

Name | Type
------------ | -------------
`name` | string
`unitCode` | string
`vatCategory` | string
`vatExemptionReason` | string
`id` | string
`netAmount` | string
`quantity` | string
`unitPrice` | string
`vatRate` | string

## Example

```typescript
import type { PeppolParsedLineDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "unitCode": null,
  "vatCategory": null,
  "vatExemptionReason": null,
  "id": null,
  "netAmount": null,
  "quantity": null,
  "unitPrice": null,
  "vatRate": null,
} satisfies PeppolParsedLineDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PeppolParsedLineDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



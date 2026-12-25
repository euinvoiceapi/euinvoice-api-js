
# FacturXLineDto


## Properties

Name | Type
------------ | -------------
`description` | string
`quantity` | string
`unitCode` | string
`unitPrice` | string
`vatCategory` | string
`vatRate` | string
`taxExemptionReason` | string

## Example

```typescript
import type { FacturXLineDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "description": null,
  "quantity": null,
  "unitCode": null,
  "unitPrice": null,
  "vatCategory": null,
  "vatRate": null,
  "taxExemptionReason": null,
} satisfies FacturXLineDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FacturXLineDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



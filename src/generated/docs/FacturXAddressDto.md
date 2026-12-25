
# FacturXAddressDto


## Properties

Name | Type
------------ | -------------
`streetName` | string
`postalCode` | string
`city` | string
`countryCode` | string

## Example

```typescript
import type { FacturXAddressDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "streetName": null,
  "postalCode": null,
  "city": null,
  "countryCode": null,
} satisfies FacturXAddressDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FacturXAddressDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



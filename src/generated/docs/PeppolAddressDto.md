
# PeppolAddressDto


## Properties

Name | Type
------------ | -------------
`street` | string
`city` | string
`postalCode` | string
`countryCode` | string

## Example

```typescript
import type { PeppolAddressDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "street": null,
  "city": null,
  "postalCode": null,
  "countryCode": null,
} satisfies PeppolAddressDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PeppolAddressDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



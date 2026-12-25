
# FacturXParsedPartyDto


## Properties

Name | Type
------------ | -------------
`name` | string
`siren` | string
`siret` | string
`vatId` | string
`countryCode` | string
`streetName` | string
`postalCode` | string
`city` | string
`electronicAddress` | string
`electronicAddressSchemeId` | string

## Example

```typescript
import type { FacturXParsedPartyDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "siren": null,
  "siret": null,
  "vatId": null,
  "countryCode": null,
  "streetName": null,
  "postalCode": null,
  "city": null,
  "electronicAddress": null,
  "electronicAddressSchemeId": null,
} satisfies FacturXParsedPartyDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FacturXParsedPartyDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



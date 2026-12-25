
# FacturXPartyDto


## Properties

Name | Type
------------ | -------------
`name` | string
`address` | [FacturXAddressDto](FacturXAddressDto.md)
`siren` | string
`siret` | string
`vatId` | string
`electronicAddress` | string
`electronicAddressSchemeId` | string

## Example

```typescript
import type { FacturXPartyDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "address": null,
  "siren": null,
  "siret": null,
  "vatId": null,
  "electronicAddress": null,
  "electronicAddressSchemeId": null,
} satisfies FacturXPartyDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FacturXPartyDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



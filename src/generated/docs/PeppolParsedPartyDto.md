
# PeppolParsedPartyDto


## Properties

Name | Type
------------ | -------------
`name` | string
`endpoint` | [PeppolEndpointDto](PeppolEndpointDto.md)
`address` | [PeppolAddressDto](PeppolAddressDto.md)
`enterpriseNumber` | string
`vatId` | string
`legalRegistrationId` | string
`legalRegistrationSchemeId` | string

## Example

```typescript
import type { PeppolParsedPartyDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "endpoint": null,
  "address": null,
  "enterpriseNumber": null,
  "vatId": null,
  "legalRegistrationId": null,
  "legalRegistrationSchemeId": null,
} satisfies PeppolParsedPartyDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PeppolParsedPartyDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



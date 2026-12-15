
# ParsedZugferdPartyDto


## Properties

Name | Type
------------ | -------------
`name` | string
`vatId` | string
`electronicAddress` | [InvoiceElectronicAddressDto](InvoiceElectronicAddressDto.md)
`address` | [ParsedZugferdAddressDto](ParsedZugferdAddressDto.md)

## Example

```typescript
import type { ParsedZugferdPartyDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "vatId": null,
  "electronicAddress": null,
  "address": null,
} satisfies ParsedZugferdPartyDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ParsedZugferdPartyDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



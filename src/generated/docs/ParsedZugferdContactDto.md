
# ParsedZugferdContactDto


## Properties

Name | Type
------------ | -------------
`name` | string
`telephone` | string
`electronicMail` | string

## Example

```typescript
import type { ParsedZugferdContactDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "telephone": null,
  "electronicMail": null,
} satisfies ParsedZugferdContactDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ParsedZugferdContactDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# UsageItemDto


## Properties

Name | Type
------------ | -------------
`market` | string
`endpoint` | string
`creditsCost` | number
`statusCode` | number
`createdAt` | string

## Example

```typescript
import type { UsageItemDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "market": null,
  "endpoint": null,
  "creditsCost": null,
  "statusCode": null,
  "createdAt": null,
} satisfies UsageItemDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UsageItemDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



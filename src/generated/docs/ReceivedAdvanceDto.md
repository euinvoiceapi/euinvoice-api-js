
# ReceivedAdvanceDto


## Properties

Name | Type
------------ | -------------
`invoiceReference` | string
`invoiceDate` | string
`receivedDate` | string
`netAmount` | string
`vatAmount` | string
`vatRate` | string

## Example

```typescript
import type { ReceivedAdvanceDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "invoiceReference": null,
  "invoiceDate": null,
  "receivedDate": null,
  "netAmount": null,
  "vatAmount": null,
  "vatRate": null,
} satisfies ReceivedAdvanceDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReceivedAdvanceDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# InvoiceAllowanceChargeDto


## Properties

Name | Type
------------ | -------------
`amount` | string
`baseAmount` | string
`percentage` | string
`reason` | string
`reasonCode` | string
`vatCategory` | string
`vatRate` | string

## Example

```typescript
import type { InvoiceAllowanceChargeDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "amount": null,
  "baseAmount": null,
  "percentage": null,
  "reason": null,
  "reasonCode": null,
  "vatCategory": null,
  "vatRate": null,
} satisfies InvoiceAllowanceChargeDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InvoiceAllowanceChargeDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



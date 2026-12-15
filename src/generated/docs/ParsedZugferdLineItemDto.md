
# ParsedZugferdLineItemDto


## Properties

Name | Type
------------ | -------------
`description` | string
`quantity` | string
`unitCode` | string
`unitPrice` | string
`priceBaseQuantity` | string
`netAmount` | string
`vatCategory` | string
`vatRate` | string
`taxExemptionReason` | string
`taxExemptionReasonCode` | string
`allowances` | [Array&lt;InvoiceAllowanceChargeDto&gt;](InvoiceAllowanceChargeDto.md)
`charges` | [Array&lt;InvoiceAllowanceChargeDto&gt;](InvoiceAllowanceChargeDto.md)

## Example

```typescript
import type { ParsedZugferdLineItemDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "description": null,
  "quantity": null,
  "unitCode": null,
  "unitPrice": null,
  "priceBaseQuantity": null,
  "netAmount": null,
  "vatCategory": null,
  "vatRate": null,
  "taxExemptionReason": null,
  "taxExemptionReasonCode": null,
  "allowances": null,
  "charges": null,
} satisfies ParsedZugferdLineItemDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ParsedZugferdLineItemDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



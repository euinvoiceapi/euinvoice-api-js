
# PeppolInputDto


## Properties

Name | Type
------------ | -------------
`invoiceNumber` | string
`invoiceTypeCode` | string
`issueDate` | string
`dueDate` | string
`currency` | string
`buyerReference` | string
`purchaseOrderReference` | string
`precedingInvoiceReference` | string
`seller` | [PeppolPartyDto](PeppolPartyDto.md)
`buyer` | [PeppolPartyDto](PeppolPartyDto.md)
`payment` | [PeppolPaymentDto](PeppolPaymentDto.md)
`items` | [Array&lt;PeppolLineDto&gt;](PeppolLineDto.md)

## Example

```typescript
import type { PeppolInputDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "invoiceNumber": null,
  "invoiceTypeCode": null,
  "issueDate": null,
  "dueDate": null,
  "currency": null,
  "buyerReference": null,
  "purchaseOrderReference": null,
  "precedingInvoiceReference": null,
  "seller": null,
  "buyer": null,
  "payment": null,
  "items": null,
} satisfies PeppolInputDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PeppolInputDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



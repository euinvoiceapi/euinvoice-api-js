
# PeppolParsedDto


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
`payment` | [PeppolPaymentDto](PeppolPaymentDto.md)
`seller` | [PeppolParsedPartyDto](PeppolParsedPartyDto.md)
`buyer` | [PeppolParsedPartyDto](PeppolParsedPartyDto.md)
`items` | [Array&lt;PeppolParsedLineDto&gt;](PeppolParsedLineDto.md)
`netAmount` | string
`taxAmount` | string
`grandTotalAmount` | string
`payableAmount` | string

## Example

```typescript
import type { PeppolParsedDto } from '@euinvoiceapi/client'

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
  "payment": null,
  "seller": null,
  "buyer": null,
  "items": null,
  "netAmount": null,
  "taxAmount": null,
  "grandTotalAmount": null,
  "payableAmount": null,
} satisfies PeppolParsedDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PeppolParsedDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



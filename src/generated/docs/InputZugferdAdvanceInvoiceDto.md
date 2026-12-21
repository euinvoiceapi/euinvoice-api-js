
# InputZugferdAdvanceInvoiceDto


## Properties

Name | Type
------------ | -------------
`invoiceNumber` | string
`issueDate` | string
`seller` | [InvoicePartyDto](InvoicePartyDto.md)
`sellerTaxRegistrationId` | string
`buyer` | [InvoicePartyDto](InvoicePartyDto.md)
`sellerContact` | [InvoiceContactDto](InvoiceContactDto.md)
`payment` | [InvoicePaymentDto](InvoicePaymentDto.md)
`buyerReference` | string
`description` | string
`netAmount` | string
`vatRate` | string
`expectedServiceDate` | string
`dueDate` | string

## Example

```typescript
import type { InputZugferdAdvanceInvoiceDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "invoiceNumber": null,
  "issueDate": null,
  "seller": null,
  "sellerTaxRegistrationId": null,
  "buyer": null,
  "sellerContact": null,
  "payment": null,
  "buyerReference": null,
  "description": null,
  "netAmount": null,
  "vatRate": null,
  "expectedServiceDate": null,
  "dueDate": null,
} satisfies InputZugferdAdvanceInvoiceDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InputZugferdAdvanceInvoiceDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



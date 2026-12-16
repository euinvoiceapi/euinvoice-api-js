
# InputZugferdInvoiceDto


## Properties

Name | Type
------------ | -------------
`invoiceTypeCode` | string
`invoiceNumber` | string
`precedingInvoiceReference` | string
`issueDate` | string
`seller` | [InvoicePartyDto](InvoicePartyDto.md)
`buyer` | [InvoicePartyDto](InvoicePartyDto.md)
`purchaseOrderReference` | string
`contractReference` | string
`projectReference` | string
`actualDeliveryDate` | string
`invoicingPeriod` | [InvoicePeriodDto](InvoicePeriodDto.md)
`sellerContact` | [InvoiceContactDto](InvoiceContactDto.md)
`payment` | [InvoicePaymentDto](InvoicePaymentDto.md)
`currency` | string
`allowances` | [Array&lt;InvoiceAllowanceChargeDto&gt;](InvoiceAllowanceChargeDto.md)
`charges` | [Array&lt;InvoiceAllowanceChargeDto&gt;](InvoiceAllowanceChargeDto.md)
`items` | [Array&lt;InvoiceLineItemDto&gt;](InvoiceLineItemDto.md)
`buyerReference` | string
`receivedAdvance` | [ReceivedAdvanceDto](ReceivedAdvanceDto.md)
`receivedAdvances` | [Array&lt;ReceivedAdvanceDto&gt;](ReceivedAdvanceDto.md)

## Example

```typescript
import type { InputZugferdInvoiceDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "invoiceTypeCode": null,
  "invoiceNumber": null,
  "precedingInvoiceReference": null,
  "issueDate": null,
  "seller": null,
  "buyer": null,
  "purchaseOrderReference": null,
  "contractReference": null,
  "projectReference": null,
  "actualDeliveryDate": null,
  "invoicingPeriod": null,
  "sellerContact": null,
  "payment": null,
  "currency": EUR,
  "allowances": null,
  "charges": null,
  "items": null,
  "buyerReference": null,
  "receivedAdvance": null,
  "receivedAdvances": null,
} satisfies InputZugferdInvoiceDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InputZugferdInvoiceDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



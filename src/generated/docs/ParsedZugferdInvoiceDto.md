
# ParsedZugferdInvoiceDto


## Properties

Name | Type
------------ | -------------
`invoiceTypeCode` | string
`dueDate` | string
`invoiceNumber` | string
`issueDate` | string
`precedingInvoiceReference` | string
`precedingInvoiceReferences` | Array&lt;string&gt;
`prepaidAmount` | string
`grossAmount` | string
`payableAmount` | string
`invoiceNotes` | Array&lt;string&gt;
`seller` | [ParsedZugferdPartyDto](ParsedZugferdPartyDto.md)
`sellerTaxRegistrationId` | string
`buyer` | [ParsedZugferdPartyDto](ParsedZugferdPartyDto.md)
`buyerReference` | string
`purchaseOrderReference` | string
`contractReference` | string
`projectReference` | string
`actualDeliveryDate` | string
`invoicingPeriod` | [ParsedZugferdPeriodDto](ParsedZugferdPeriodDto.md)
`sellerContact` | [ParsedZugferdContactDto](ParsedZugferdContactDto.md)
`payment` | [ParsedZugferdPaymentDto](ParsedZugferdPaymentDto.md)
`currency` | string
`allowances` | [Array&lt;InvoiceAllowanceChargeDto&gt;](InvoiceAllowanceChargeDto.md)
`charges` | [Array&lt;InvoiceAllowanceChargeDto&gt;](InvoiceAllowanceChargeDto.md)
`items` | [Array&lt;ParsedZugferdLineItemDto&gt;](ParsedZugferdLineItemDto.md)

## Example

```typescript
import type { ParsedZugferdInvoiceDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "invoiceTypeCode": null,
  "dueDate": null,
  "invoiceNumber": null,
  "issueDate": null,
  "precedingInvoiceReference": null,
  "precedingInvoiceReferences": null,
  "prepaidAmount": null,
  "grossAmount": null,
  "payableAmount": null,
  "invoiceNotes": null,
  "seller": null,
  "sellerTaxRegistrationId": null,
  "buyer": null,
  "buyerReference": null,
  "purchaseOrderReference": null,
  "contractReference": null,
  "projectReference": null,
  "actualDeliveryDate": null,
  "invoicingPeriod": null,
  "sellerContact": null,
  "payment": null,
  "currency": null,
  "allowances": null,
  "charges": null,
  "items": null,
} satisfies ParsedZugferdInvoiceDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ParsedZugferdInvoiceDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



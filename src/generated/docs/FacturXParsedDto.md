
# FacturXParsedDto


## Properties

Name | Type
------------ | -------------
`profile` | string
`invoiceNumber` | string
`invoiceTypeCode` | string
`issueDate` | string
`currency` | string
`buyerReference` | string
`precedingInvoiceReference` | string
`transactionCode` | string
`operationCategory` | string
`recoveryFeeNote` | string
`latePaymentPenaltyNote` | string
`earlyPaymentDiscountNote` | string
`seller` | [FacturXParsedPartyDto](FacturXParsedPartyDto.md)
`buyer` | [FacturXParsedPartyDto](FacturXParsedPartyDto.md)
`payment` | [FacturXPaymentDto](FacturXPaymentDto.md)
`items` | [Array&lt;FacturXParsedLineDto&gt;](FacturXParsedLineDto.md)
`taxBasisTotalAmount` | string
`taxTotalAmount` | string
`grandTotalAmount` | string
`duePayableAmount` | string

## Example

```typescript
import type { FacturXParsedDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "profile": null,
  "invoiceNumber": null,
  "invoiceTypeCode": null,
  "issueDate": null,
  "currency": null,
  "buyerReference": null,
  "precedingInvoiceReference": null,
  "transactionCode": null,
  "operationCategory": null,
  "recoveryFeeNote": null,
  "latePaymentPenaltyNote": null,
  "earlyPaymentDiscountNote": null,
  "seller": null,
  "buyer": null,
  "payment": null,
  "items": null,
  "taxBasisTotalAmount": null,
  "taxTotalAmount": null,
  "grandTotalAmount": null,
  "duePayableAmount": null,
} satisfies FacturXParsedDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FacturXParsedDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



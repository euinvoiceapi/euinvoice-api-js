
# FacturXInputDto


## Properties

Name | Type
------------ | -------------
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
`seller` | [FacturXPartyDto](FacturXPartyDto.md)
`buyer` | [FacturXPartyDto](FacturXPartyDto.md)
`payment` | [FacturXPaymentDto](FacturXPaymentDto.md)
`items` | [Array&lt;FacturXLineDto&gt;](FacturXLineDto.md)

## Example

```typescript
import type { FacturXInputDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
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
} satisfies FacturXInputDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FacturXInputDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



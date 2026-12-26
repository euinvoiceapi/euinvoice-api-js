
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

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

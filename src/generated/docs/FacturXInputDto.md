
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
import { FacturXInputDtoOperationCategoryEnum, FacturXInputDtoTransactionCodeEnum, FacturXLineDtoVatCategoryEnum } from '@euinvoiceapi/client';
import type { FacturXInputDto } from '@euinvoiceapi/client';

const example = {
  "invoiceNumber": "FR-DEMO-001",
  "issueDate": "2026-12-01",
  "currency": "EUR",
  "buyerReference": "FR-DEMO-ORDER",
  "transactionCode": FacturXInputDtoTransactionCodeEnum.B2B,
  "operationCategory": FacturXInputDtoOperationCategoryEnum.S1,
  "recoveryFeeNote": "Indemnite forfaitaire pour frais de recouvrement : 40 EUR.",
  "latePaymentPenaltyNote": "Penalites de retard au taux contractuel applicable.",
  "earlyPaymentDiscountNote": "Pas d’escompte pour paiement anticipe.",
  "seller": {
    "name": "Fournisseur Exemple",
    "address": {
      "countryCode": "FR",
      "streetName": "1 rue Exemple",
      "postalCode": "75001",
      "city": "Paris",
    },
    "siren": "123456782",
    "siret": "12345678200010",
    "vatId": "FR18123456782",
    "electronicAddress": "123456782",
    "electronicAddressSchemeId": "0002",
  },
  "buyer": {
    "name": "Client Exemple",
    "address": {
      "countryCode": "FR",
      "streetName": "2 rue Exemple",
      "postalCode": "69001",
      "city": "Lyon",
    },
    "siren": "123456790",
    "electronicAddress": "123456790",
    "electronicAddressSchemeId": "0225",
  },
  "payment": {
    "meansCode": "58",
    "payeeAccountIdentifier": "FR7630006000011234567890189",
    "dueDate": "2026-12-31",
  },
  "items": [{
    "description": "Service exemple",
    "quantity": "2",
    "unitCode": "C62",
    "unitPrice": "50.00",
    "vatCategory": FacturXLineDtoVatCategoryEnum.S,
    "vatRate": "20",
  }],
} satisfies FacturXInputDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

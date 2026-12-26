
# FacturXPartyDto


## Properties

Name | Type
------------ | -------------
`name` | string
`address` | [FacturXAddressDto](FacturXAddressDto.md)
`siren` | string
`siret` | string
`vatId` | string
`electronicAddress` | string
`electronicAddressSchemeId` | string

## Example

```typescript
import type { FacturXPartyDto } from '@euinvoiceapi/client';

const example = {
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
} satisfies FacturXPartyDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


# InvoicePartyDto


## Properties

Name | Type
------------ | -------------
`name` | string
`vatId` | string
`electronicAddress` | [InvoiceElectronicAddressDto](InvoiceElectronicAddressDto.md)
`address` | [PostalAddressDto](PostalAddressDto.md)

## Example

```typescript
import type { InvoicePartyDto } from '@euinvoiceapi/client';

const example = {
  "name": "Example Seller GmbH",
  "vatId": "DE123456789",
  "electronicAddress": {
    "value": "seller@example.com",
    "schemeId": "EM",
  },
  "address": {
    "streetName": "Hauptstrasse 1",
    "city": "Berlin",
    "postalCode": "10115",
    "countryCode": "DE",
  },
} satisfies InvoicePartyDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

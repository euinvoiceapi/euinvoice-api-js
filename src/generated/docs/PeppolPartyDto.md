
# PeppolPartyDto


## Properties

Name | Type
------------ | -------------
`name` | string
`endpoint` | [PeppolEndpointDto](PeppolEndpointDto.md)
`address` | [PeppolAddressDto](PeppolAddressDto.md)
`enterpriseNumber` | string
`vatId` | string

## Example

```typescript
import type { PeppolPartyDto } from '@euinvoiceapi/client';

const example = {
  "name": "Example Seller",
  "endpoint": {
    "schemeId": "0208",
    "id": "0123456749",
  },
  "enterpriseNumber": "0123456749",
  "vatId": "BE0123456749",
  "address": {
    "countryCode": "BE",
  },
} satisfies PeppolPartyDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


# PostalAddressDto


## Properties

Name | Type
------------ | -------------
`streetName` | string
`additionalAddressLine` | string
`city` | string
`postalCode` | string
`countryCode` | string

## Example

```typescript
import type { PostalAddressDto } from '@euinvoiceapi/client';

const example = {
  "streetName": "Hauptstrasse 1",
  "city": "Berlin",
  "postalCode": "10115",
  "countryCode": "DE",
} satisfies PostalAddressDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

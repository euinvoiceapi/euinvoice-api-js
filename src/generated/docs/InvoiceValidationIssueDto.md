
# InvoiceValidationIssueDto


## Properties

Name | Type
------------ | -------------
`code` | string
`severity` | string
`location` | string

## Example

```typescript
import { InvoiceValidationIssueDtoSeverityEnum } from '@euinvoiceapi/client';
import type { InvoiceValidationIssueDto } from '@euinvoiceapi/client';

const example = {
  "code": "BR-01",
  "severity": InvoiceValidationIssueDtoSeverityEnum.Error,
  "location": "/rsm:CrossIndustryInvoice[1]/rsm:ExchangedDocument[1]",
} satisfies InvoiceValidationIssueDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

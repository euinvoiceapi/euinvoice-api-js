
# InvoiceValidationReportDto


## Properties

Name | Type
------------ | -------------
`valid` | boolean
`inputFormat` | string
`validatorVersion` | string
`issues` | [Array&lt;InvoiceValidationIssueDto&gt;](InvoiceValidationIssueDto.md)

## Example

```typescript
import { InvoiceValidationReportDtoInputFormatEnum } from '@euinvoiceapi/client';
import type { InvoiceValidationReportDto } from '@euinvoiceapi/client';

const example = {
  "valid": true,
  "inputFormat": InvoiceValidationReportDtoInputFormatEnum.Pdf,
  "validatorVersion": "ZUGFeRD 2.6 EN 16931",
  "issues": [],
} satisfies InvoiceValidationReportDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

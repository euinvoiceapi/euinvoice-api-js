
# FacturXReportDto


## Properties

Name | Type
------------ | -------------
`valid` | boolean
`xmlValid` | boolean
`pdfA3Conformant` | boolean
`inputFormat` | string
`profile` | string
`rulesetVersion` | string
`issues` | [Array&lt;FacturXIssueDto&gt;](FacturXIssueDto.md)

## Example

```typescript
import { FacturXReportDtoInputFormatEnum, FacturXReportDtoProfileEnum } from '@euinvoiceapi/client';
import type { FacturXReportDto } from '@euinvoiceapi/client';

const example = {
  "profile": FacturXReportDtoProfileEnum.En16931,
  "inputFormat": FacturXReportDtoInputFormatEnum.Xml,
  "valid": true,
  "xmlValid": true,
  "issues": [],
  "rulesetVersion": "Factur-X 1.0.09; BR-FR-CTC 1.4.0.04 (XP Z12-012 1.4)",
} satisfies FacturXReportDto;
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

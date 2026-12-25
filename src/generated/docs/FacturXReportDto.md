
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
import type { FacturXReportDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "valid": null,
  "xmlValid": null,
  "pdfA3Conformant": null,
  "inputFormat": null,
  "profile": null,
  "rulesetVersion": null,
  "issues": null,
} satisfies FacturXReportDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FacturXReportDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



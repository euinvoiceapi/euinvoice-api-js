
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
import type { InvoiceValidationReportDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "valid": null,
  "inputFormat": null,
  "validatorVersion": null,
  "issues": null,
} satisfies InvoiceValidationReportDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InvoiceValidationReportDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



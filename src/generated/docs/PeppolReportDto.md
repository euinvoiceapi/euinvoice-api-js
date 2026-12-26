
# PeppolReportDto


## Properties

Name | Type
------------ | -------------
`valid` | boolean
`rulesetVersion` | string
`issues` | [Array&lt;PeppolIssueDto&gt;](PeppolIssueDto.md)

## Example

```typescript
import type { PeppolReportDto } from '@euinvoiceapi/client'

// TODO: Update the object below with actual values
const example = {
  "valid": null,
  "rulesetVersion": null,
  "issues": null,
} satisfies PeppolReportDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PeppolReportDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



# Changelog

## Unreleased

## 0.11.1

- Correct the packaged changelog so Belgian support and TypeScript documentation fixes are listed under the SDK version that shipped them, 0.11.0.

## 0.11.0 — 2026-12-26

- Regenerate from public OpenAPI 1.12.0 and add typed Belgian Peppol BIS Billing XML generation (invoices and credit notes), validation, and parsing under `client.markets.be.invoices`. Existing German and French methods are unchanged.
- Fix generated TypeScript request and error examples for Germany, France, and Belgium, and check documentation snippets in the test suite.

## 0.10.1 — 2026-12-25

- Sync with public OpenAPI 1.11.0, which accepts `EM` for Factur-X electronic email addresses, including domestic French B2C buyers.

## 0.10.0

- Add Factur-X generation, validation, and parsing under `client.markets.fr.invoices` using the public OpenAPI 1.10.0 contract.
- Preserve the existing German client API and expose it under `client.markets.de.invoices` as well.

## 0.9.0

- Add optional `sellerTaxRegistrationId` (BT-32) to invoice generation and parsing models for XRechnung and ZUGFeRD, separate from `seller.vatId` (BT-31).
- Update the public API snapshot to OpenAPI 1.9.0.

## 0.8.0

- Add support for generating and parsing ZUGFeRD EN 16931 replacement corrections (type `384`).
- Update the public API snapshot to OpenAPI 1.8.0.

## 0.7.0

- Add support for multiple received advances on eligible ZUGFeRD final invoices.
- Add preceding invoice references to parsed ZUGFeRD invoice models.
- Update the public API snapshot to OpenAPI 1.7.0.

## 0.6.0

- Add a generated operation and input model for German B2B ZUGFeRD EN 16931 advance invoices.
- Add advance invoice type and payment due date to parsed ZUGFeRD invoice models.
- Update the public API snapshot to OpenAPI 1.6.0.

## 0.5.0

- Add received advance input for supported German B2B ZUGFeRD final invoices.
- Add paid, gross, and payable amounts and invoice notes to parsed ZUGFeRD invoices.
- Update the public API snapshot to OpenAPI 1.5.0.

## 0.4.0

- Add a generated operation and input model for generating ZUGFeRD EN 16931 PDF invoices with a selectable validation ruleset.
- Update the public API snapshot to OpenAPI 1.4.0.

## 0.3.0

- Add a generated operation and response models for parsing ZUGFeRD EN 16931 invoices.
- Update the public API snapshot to OpenAPI 1.3.0.

## 0.2.0

- Add optional ZUGFeRD 2.5.2 and 2.6 rulesets for invoice validation.
- Preserve binary XML and PDF request types when regenerating the client.
- Update the public API snapshot to OpenAPI 1.2.0.

## 0.1.2

- Refresh the generated SDK documentation from EU Invoice API OpenAPI 1.1.1.
- Publish stable GitHub Releases to npm through Trusted Publishing.

## 0.1.1 - 2026-12-10

- Correct the published README and add npm installation instructions.

## 0.1.0 - 2026-12-10

- Initial generated TypeScript/JavaScript SDK for the EU Invoice API.
- Support invoice generation, parsing, and validation operations.

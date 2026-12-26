---
name: prepare-sdk-release
description: Prepare a release of the EU Invoice API JavaScript SDK, including version selection, changelog, generated files, validation, and commands for a release PR and npm publication.
---

# Prepare an SDK release

Use this skill when asked to prepare, release, or publish a new version of this SDK.
Respond in the user's language.

## Check the starting point

1. Inspect the working tree, current branch, `package.json`, `CHANGELOG.md`,
   `README.md`, and `.github/workflows/publish.yml`. Preserve unrelated changes.
2. Compare the current code with the latest release tag and identify changes that
   belong in the release. Check whether the OpenAPI update PR has already been
   merged into `main`. Do not assume the current branch is up to date or that a
   release is already merged.
3. If an OpenAPI sync is needed, explain that
   `gh workflow run update-client.yml --repo euinvoiceapi/euinvoice-api-js`
   starts the fetch, regeneration, and checks; it creates or updates a PR only
   when there are changes. A separate release PR should follow its merge.
4. If the intended SDK version is unclear, recommend a patch, minor, or major
   version based on the actual changes and ask the user to confirm. The SDK
   version is independent of the OpenAPI document version.

## Prepare the changes

1. Start from the intended release base and avoid mixing release changes with
   unrelated work. If the branch or base is ambiguous, ask before proceeding.
2. Update the SDK version with `npm version <version> --no-git-tag-version`,
   then run `npm run generate`. Move the changes being shipped out of `Unreleased`
   into a non-empty `## <version>` section immediately below it. Leave `Unreleased`
   empty on the release commit. If correcting a prior release's notes, list the
   original changes under the version that actually shipped them. Include all resulting
   version and generated-file changes, including `package-lock.json`.
3. Run the checks required by the publish workflow: `npm run generate:check`,
   `npm test`, and `npm run test:consumer -- --release`. The last command verifies
   that the changelog installed from the npm tarball matches its package version
   and has no `Unreleased` entries. Report failures and do not claim a release is
   ready until they pass. Install dependencies only if needed.

## Hand off PR and publication

- Do not commit or push; give the user commands to create a release branch,
  stage the actual changed files, commit, push, and create a PR targeting `main`.
  Adapt the commands to the current branch and working tree; do not stage
  unrelated files. Do not merge a PR or publish a release without an explicit
  request.
- After the PR passes CI and is merged, give commands to create a stable GitHub
  Release with tag `v<version>` pointing to the release commit on `main`, and
  to inspect the `publish.yml` workflow run. If the exact release commit is
  unknown, instruct the user how to obtain and verify it before creating the
  release; do not assume the latest `main` still has the intended version.
  Check that the tag and npm version are unused. Write a short `What's changed`
  list based on the versioned changelog, followed by a compare link to the previous tag.
- Explain that the release event triggers npm publication, the tag must match
  `package.json`, and npm Trusted Publishing must be configured as described in
  `README.md`. Merging the PR alone does not publish the package.

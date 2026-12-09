# Ecosystem Registry

[`public/ecosystem-registry.json`](../public/ecosystem-registry.json) is the source for the Ecosystem Directory at `#apps`. Vite generates the cards, search metadata, category filters and counts from this file. The production build serves the same JSON at `/ecosystem-registry.json`.

## Version 1

| Field | Type | Meaning |
| --- | --- | --- |
| `schemaVersion` | Integer | Registry format version, currently `1`. Increment for incompatible format changes. |
| `categories` | Nonempty array of objects | Each category has a unique `id` and a `label`. Array order determines filter order. The UI derives the All filter and reserves the ID `all`. |
| `entries` | Nonempty array of objects | Array order determines card order. |

Each entry has the following fields. All fields except `linkLabel` are required in version 1.

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | String | Stable, unique record identifier. Category and entry IDs use lowercase ASCII letters, digits and single hyphens between segments. |
| `name` | String | Display name. |
| `category` | String | ID of an existing category. |
| `badge` | String | Short label on the card. |
| `description` | String | Directory summary in plain text. |
| `endpoint` | String | Short destination label shown on the card. |
| `url` | String | Primary HTTPS destination without embedded credentials, unique after URL normalization. |
| `linkLabel` | String | Optional accessible label. Defaults to `Open {name} in a new tab`. |
| `icon` | Nonempty array of objects | Decorative vector shapes in a `0 0 24 24` view box. Each object gives a `tag` and string-valued geometry attributes. |

The supported icon shapes are `circle` (`cx`, `cy`, `r`), `line` (`x1`, `y1`, `x2`, `y2`), `path` (`d`), `polygon` and `polyline` (`points`), and `rect` (`x`, `y`, `width`, `height`, with optional `rx` and `ry`). The renderer supplies the shared stroke style. Blank required fields, duplicate identifiers or normalized URLs, unknown categories, deprecated explorer destinations, and unsupported SVG shapes or attributes cause rendering to fail.

## Optional metadata

Use stable IDs and cite public evidence in `sources`. Keep internal research references and curation notes outside the public registry. Omit fields when their values lack public evidence. Consumers should tolerate additional optional fields within a supported schema version.

| Field | Type | Intended use |
| --- | --- | --- |
| `maintainer` | Object with `name` and optional `url` | Public maintainer or organization and its public profile. |
| `communityIdentity` | String | Public display identity for the maintainer. The registry and search retain the maintainer name separately. |
| `developer`, `sourceAuthor` | Strings | Public developer and original source author. Preserve author credit separately from the maintainer identity. |
| `aliases` | Array of strings | Established alternative names and plain-text spellings of stylized public names, included in directory search. |
| `classifications` | Array of distinct strings | `built-on` for a resource that uses Genesis L1 for its core data or execution, `built-for` for a resource designed for Genesis L1, and `supports` for documented Genesis L1 compatibility. Multiple values are allowed when supported by public sources. |
| `state` | String | `active` by default, or `archived` to suppress the card and links to it from related-record lists. |
| `validatorMoniker` | String | Exact public Genesis L1 validator moniker where attribution to the resource is established. |
| `entityType` | String | Distinguishes a project, service, tool, endpoint or other resource. |
| `repository` | HTTPS URL string | Public source repository. |
| `license` | String | Published software license, preferably an SPDX expression where applicable. |
| `relatedRecords` | Array of objects with `id` and `relationship` | References another stable record ID and describes the relationship. |
| `resources` | Array of objects with `label` and HTTPS `url` | Links to related public resources that do not need their own directory cards. |
| `releaseStage` | String | Evidence-backed stage such as `experimental`, `beta` or `stable`. |
| `evidenceLevel` | String | Curation assessment against a published evidence policy. |
| `sources` | Array of objects with `url` and optional `label` | Public references supporting the listing and its claims. |
| `verifiedOn` | `YYYY-MM-DD` string | Date the cited evidence was last reviewed. |
| `media` | Array of objects with `kind`, `url`, `alt`, `usageRights` and optional `credit` | Approved logo or screenshot, its alternative text, documented usage rights, and required attribution. URLs may be local asset paths or HTTPS URLs. |

Classify the listed resource. A multichain explorer can support Genesis L1 and use its ledger data in the linked network view. A documentation page about Genesis L1 is built for the chain. Ecosystem affiliation alone does not establish a classification. Preserve a verified validator moniker verbatim and use aliases for accessible search spellings.

## Community contributions

Use the links at `#apps` to submit a resource, suggest an update, report a problem, or request removal through [GitHub Issues](https://github.com/HelyxLab/genesis-ocean/issues). Submissions are public. Provide public sources and keep credentials, personal details, and private evidence out of the issue. Logos and screenshots are optional. **View Submissions** searches open and closed issues by the shared `Ecosystem Directory:` title prefix.

Maintainers review each request before any registry change:

1. Check the registry, including archived records, and search prior issues for the project name, aliases, and canonical URL. Link duplicates to the existing record or issue. Consider a related-resource link when the proposal describes a feature of a listed project.
2. Verify the public destination, Genesis L1 connection, description, and any requested attribution or classification against public evidence. Ask for missing information or leave unsupported details out.
3. Prepare a focused change with public sources and stable IDs. Review the diff, run `npm test` and `npm run build`, and require maintainer approval before applying or publishing the change. Record the outcome in the issue. Opening or closing an issue never changes the registry.

## Archival, restoration, and removal

For reversible removal from the directory, set the record's `state` to `archived` in a reviewed Git change. Keep the ID and record intact. The card disappears from search and category counts, while the static JSON still contains the archived record. To restore it, recheck the destination and public evidence, then set the state to `active` in an approved change.

If a reviewed removal requires the record to disappear from the current public JSON, remove the object and any `relatedRecords` references to it in the same change. Recover the previous record from Git history if approved, and reuse its original ID for that resource. A removal commit leaves earlier Git revisions and previously distributed copies available.

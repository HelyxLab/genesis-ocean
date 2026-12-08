# Ecosystem Registry

[`public/ecosystem-registry.json`](../public/ecosystem-registry.json) is the source for the Genesis Ocean Apps directory. Vite generates the cards, category filters and counts from this file in development and in the production build. Vite also copies the JSON to `dist/ecosystem-registry.json`, available at `/ecosystem-registry.json` when the app is served at the site root. Consumers can parse it with any JSON parser.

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

The Apps renderer ignores optional metadata. Use stable IDs and cite public evidence in `sources`. Keep internal research references and curation notes outside the public registry. Omit fields when their values lack public evidence. Consumers should tolerate additional optional fields within a supported schema version.

| Field | Type | Intended use |
| --- | --- | --- |
| `maintainer` | Object with `name` and optional `url` | Public maintainer or organization and its public profile. |
| `validatorMoniker` | String | Exact public Genesis L1 validator moniker where attribution to the resource is established. |
| `entityType` | String | Distinguishes a project, service, tool, endpoint or other resource. |
| `repository` | HTTPS URL string | Public source repository. |
| `license` | String | Published software license, preferably an SPDX expression where applicable. |
| `relatedRecords` | Array of objects with `id` and `relationship` | References another stable record ID and describes the relationship. |
| `releaseStage` | String | Evidence-backed stage such as `experimental`, `beta` or `stable`. |
| `evidenceLevel` | String | Curation assessment against a published evidence policy. |
| `sources` | Array of objects with `url` and optional `label` | Public references supporting the listing and its claims. |
| `verifiedOn` | `YYYY-MM-DD` string | Date the cited evidence was last reviewed. |
| `media` | Array of objects with `kind`, `url`, `alt`, `usageRights` and optional `credit` | Approved logo or screenshot, its alternative text, documented usage rights, and required attribution. URLs may be local asset paths or HTTPS URLs. |

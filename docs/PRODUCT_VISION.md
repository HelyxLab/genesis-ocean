# Product vision

<a id="1-a-living-network"></a>

## A living network

A blockchain is more than a sequence of blocks and transactions. It is a network of participants, relationships and activity that evolves over time.

Genesis Ocean explores this network through a different perspective: an interactive universe where validators, delegators and transactions become visible parts of a connected ecosystem.

The purpose is not to replace traditional blockchain explorers, but to make the Genesis L1 network easier to discover, understand and experience.

Created by Helyx, Genesis Ocean is an independent, open-source project built around simplicity, transparency and reliable data.

<a id="2-design-principles"></a>

## Design principles

- **Truth before spectacle.** Every representation of blockchain activity must be supported by evidence.
- **Exploration without barriers.** Visitors should be able to explore the network without connecting a wallet or creating an account.
- **Simplicity by design.** Prefer lightweight solutions, minimal dependencies and clear interactions.
- **Visual identity.** Preserve the Ocean's celestial atmosphere, restrained motion and distinctive visual language.
- **Independence.** Complement other ecosystem applications without reproducing their interfaces.
- **Accessibility.** Improve readability, navigation and interaction across devices and different accessibility needs.

<a id="3-the-ocean-experience"></a>

## The Ocean experience

Genesis Ocean is organized around five complementary sections.

### Universe

The Universe is the visual heart of the application.

Its central core represents the network heartbeat, responding subtly to new blocks. Active validators surround the core, with delegators and transactions revealed through exploration.

The visual hierarchy follows real blockchain relationships:

- Validators must be bonded and not jailed.
- Validator sizes reflect bonded stake using square-root scaling.
- Delegators with zero active delegation are excluded.
- Transaction spheres represent indexed Cosmos sender transactions, limited to 50 records per delegator.
- Transaction discovery does not represent complete account history.

Visitors retain control of the camera, selection and navigation.

Only one validator cluster may be expanded at a time. Delegator transaction clusters can be opened, closed and reopened without losing cached records. Selecting the active transaction again or returning to its delegator closes the transaction cluster.

Parent validators remain selectable while their child clusters are open. Parent selection takes priority only when its sphere is intersected, preserving child selection elsewhere and normal picking for unrelated objects.

Camera zoom limits account for orientation, field of view and viewport dimensions. Instanced-mesh bounds must remain consistent with displaced objects.

Selecting the core resets the exploration. Contextual cards follow selected objects and present available network information.

New-block notifications may trigger the core pulse and data refreshes, but they must never create fictional transaction activity.

### Uptime

The Uptime section presents recent validator signing activity.

For the latest observed height `H`, the displayed window contains exactly 100 heights, from `H-100` through `H-1`. This one-block display delay is an interface policy, not an additional consensus finality guarantee.

The uptime percentage is calculated separately from slashing signing information. The number of observed blocks is the smaller of `signedBlocksWindow` and the validator's signing `indexOffset`. The percentage is `(observed - missedBlocksCounter) / observed * 100`. Invalid, unavailable or tombstoned signing records display `N/A`. The percentage is not derived from the 100-height matrix.

| Evidence | Display |
|---|---|
| COMMIT (`block_id_flag: 2`) | Signed |
| ABSENT (`block_id_flag: 1`) | Missed after two complete, consistent observations for the same height and validator |
| NIL (`block_id_flag: 3`) | Unknown |
| Failed, incomplete or inconsistent responses | Unknown |

Height mismatches and uncertain validator mappings must never be interpreted as missed signatures.

The window advances incrementally, preserving the other 99 cells during a single-height advance. Height updates are serialized, cached and deduplicated. Failed heights can be retried independently.

Full rebuilds are reserved for initialization, validator-context changes, rollbacks, reorganizations or explicit global refreshes.

### Community Pool

The Community Pool section makes public network funds and governance spending easier to understand.

- GL1X provides balance snapshots.
- Genesis RPC provides height-pinned historical comparisons.
- Genesis LCD provides governance proposal records.
- The current network height is displayed separately from the snapshot height.

Historical comparisons depend on available blockchain state.

Spending execution requires a passed proposal containing an identifiable native or canonical legacy-wrapped community pool spending message.

Signaling-only proposals are excluded. Ambiguous records remain unverified, and failed or rejected proposals must not be presented as executed spending.

### Ecosystem Directory

The Ecosystem Directory is a curated listing of applications, infrastructure, scientific projects and developer resources within the Genesis L1 ecosystem.

Its purpose is discovery, not replication of external products.

Preserve verified destinations, accessible cards and category filtering. External application availability remains outside Ocean's control.

The [Ecosystem Registry](ECOSYSTEM_REGISTRY.md) is a versioned static JSON catalog. The build generates accessible cards and search metadata, and the browser combines text search and category filtering locally. The `#apps` route remains the directory entry point.

### Helyx

This section introduces the independent Helyx validator, its infrastructure and ecosystem initiatives.

Public validator information is loaded from GL1X on demand when the section becomes visible. It includes moniker, status, stake, commission and delegator count. Stale or unconfirmed snapshot freshness is disclosed; failed requests display unavailable information. Validator stake and voting power must remain distinct, and unavailable metrics must never be fabricated.

<a id="4-operating-modes"></a>

## Operating modes

The Universe is designed around three complementary exploration modes.

| Mode | Purpose | Status |
|---|---|---|
| MANUAL | Visitor-controlled exploration | Operational |
| AUTO | Autonomous visual tour | Planned |
| LIVE | Evidence-backed network activity | Planned |

### MANUAL

The default experience.

Visitors control camera movement, selection, zoom and cluster exploration. Automatic presentation behavior must not interrupt active exploration.

### AUTO

A guided visual journey through the network, suitable for ambient or unattended displays.

Camera transitions and visual highlights may occur independently of blockchain transactions, but presentation effects must never be described or recorded as real network activity.

Manual interaction must immediately regain control.

### LIVE

An experience driven exclusively by received and validated blockchain events.

Block notifications are refresh triggers, not proof of transaction activity. Events must be retrieved, normalized and validated before being represented visually or added to an activity log.

Event ingestion must remain independent of the selected presentation mode.

Coordination between the three modes remains planned.

<a id="5-architecture"></a>

## Architecture

Genesis Ocean is a client-side application built with JavaScript ES modules, Three.js, CSS and Vite.

It requires no dedicated application backend, local blockchain indexer, database, wallet connection or private API credentials.

Production builds are deployed as static files through Cloudflare Workers.

### Data sources

| Source | Responsibility |
|---|---|
| Genesis LCD | Validators, delegations, Cosmos transaction discovery and governance |
| Genesis RPC | Network state and historical balance queries |
| Genesis WebSocket | New-block notifications |
| GL1X API | Complementary transaction details, community pool snapshots and Helyx validator information |

Genesis LCD remains the primary Cosmos discovery source. GL1X complements the existing architecture rather than replacing it.

### Module responsibilities

| Module | Responsibility |
|---|---|
| `genesis-api.js` | Direct Genesis L1 queries and subscriptions |
| `gl1x-api.js` | Read-only GL1X queries, validation and caching |
| `cosmos-normalizer.js` | Evidence-based Cosmos operation normalization |
| `cosmos-data.js` | GL1X-to-normalizer adapter |
| `transaction-details.js` | Selected transaction detail state and requests |
| `transaction-view.js` | Unit-tested transaction presentation contract |
| `delegator-transactions.js` | Per-delegator transaction caching and request coordination |
| `universe.js` | Three-dimensional rendering and interaction |
| `app.js` | Application coordination |
| `navigation.js` | Section navigation |

The current Universe lists and spheres use direct Genesis data. Selected transaction details use the Cosmos adapter through the transaction details controller.

The transaction-view contract is implemented and unit-tested but is not yet integrated into the application.

Reuse existing modules and introduce new components only when required by approved functionality.

### Data freshness

| Resource | Current policy |
|---|---|
| Validator delegations | 60-second refresh threshold |
| Delegator transaction lists | In-memory session cache without expiration |
| Transaction details | In-memory session cache without expiration |

Expired delegation data may be displayed while a refresh is requested.

Reopening a cached transaction cluster does not automatically request fresh transactions. Concurrent requests are deduplicated, failed transaction-list requests remain retryable, and obsolete responses must not update another selection.

Cached information must not be represented as newly observed blockchain activity.

<a id="6-data-integrity"></a>

## Data integrity

The visual experience depends on reliable interpretation of blockchain evidence.

- Preserve atomic token amounts as integer strings or BigInt. Genesis L1 uses `el1` with 18 decimal places.
- Retain original denominations and avoid floating-point conversions of atomic quantities.
- Preserve raw provider evidence and available source metadata.
- Keep missing or malformed fields explicitly unknown or incomplete.
- Distinguish provider failures from valid empty results.
- Preserve message-scoped evidence when interpreting Cosmos operations.
- Never infer successful execution or completed operations from insufficient evidence.
- Keep stale information distinguishable from current information.
- Never conceal errors through silent provider substitution.

### Cosmos adapter

The existing Cosmos data adapter returns three fields:

- `raw`: the original provider response data.
- `normalized`: the output of the Cosmos transaction normalizer.
- `meta`: the original provider metadata.

The adapter preserves the exact references to provider data and metadata, including freshness information and reported errors. Its interface remains frozen, and failures propagate without silent fallback.

### Normalized operations

Each operation retains its transaction identity, message index, original message type, participants, amounts, status and supporting evidence.

Supported operation categories include transfers, delegation, undelegation, redelegation, IBC transfers and other or unknown messages.

Operation identifiers follow the `${hash}:msg:${msgIndex}` format.

Canonical participant roles remain specific to the operation:

| Operation | Roles |
|---|---|
| Transfer | Sender, recipient |
| Delegation and undelegation | Delegator, validator |
| Redelegation | Delegator, source validator, destination validator |
| IBC transfer | Sender, recipient |

Amounts preserve their integer representation and denomination. Missing or malformed amounts retain explicit completeness and issue information.

Events that cannot be attributed to a message through a valid message index remain unscoped.

Scheduled completion timestamps do not establish completed unbonding or redelegation. IBC initiation does not establish remote receipt.

### Transaction presentation

LCD and GL1X transaction evidence is reconciled by hash. Conflicting details are identified and withheld.

Transaction availability is distinct from operation confirmation.

The unit-tested presentation contract distinguishes `not-loaded`, `loading`, `available`, `stale`, `unavailable` and `error` states. Its remaining integration and coverage limitations are recorded in the development roadmap.

<a id="7-visual-identity"></a>

## Visual identity

The Ocean's visual language combines a dark environment, celestial geometry and restrained illumination.

| Element | Color |
|---|---|
| Background | `#071014` |
| Panel | `#0b171b` |
| Interface accent | `#74d9bd` |
| Network core | `#ffbf55` |
| Validators | `#38d6cf` |
| Delegators | `#a78bfa` |
| Transactions | `#438cff` |

Celestial bodies use instanced rendering and proportional geometry. Golden-angle distribution helps maintain readable spatial arrangements.

Use subtle glow, smooth camera movement and clear visual hierarchy. Avoid oversized particles, distracting effects and unnecessary rendering complexity.

The experience should remain recognizable across desktop and mobile devices.

Preserve reduced-motion support, visibility-aware rendering, touch controls and WebGL fallback behavior.

Keyboard navigation, screen-reader support, focus management and real-device accessibility remain areas of ongoing improvement.

The established footer signature is:

© 2026 Helyx · MIT Licensed · GitHub · Legal & Transparency

<a id="8-cosmos-and-evm-interoperability"></a>

## Cosmos and EVM interoperability

Genesis Ocean is currently Cosmos-first.

Its direction is to progressively explore both Genesis L1 layers while preserving network-specific semantics, evidence and visual identity.

Future EVM integration must use a separate transaction model and reuse the existing GL1X client where appropriate. EVM transactions, receipts and logs must never be interpreted through the Cosmos normalizer.

Related Cosmos wrappers and EVM transactions must not be duplicated or combined without verified identity.

Detailed information that does not benefit from visual reproduction may be accessed through contextual GL1X links.

Transaction and Helyx validator links already exist in the application. Further contextual destinations require verification before integration.

All integrations should remain lazy, bounded and independent of a dedicated local indexer.

<a id="9-product-direction"></a>

## Product direction

Future development follows the priorities established in the [roadmap](ROADMAP.md), preserving the Ocean's character while expanding what visitors can discover and understand.

Further functionality must serve the product's purpose without introducing unnecessary architectural complexity.

---

The Ocean grows with the network it explores.

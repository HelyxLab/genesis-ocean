# Genesis Ocean — Roadmap

Genesis Ocean evolves incrementally, expanding the exploration experience while preserving its visual identity, independence and commitment to reliable blockchain data.

The [product vision](PRODUCT_VISION.md) describes the experience and architectural principles behind this roadmap.

## Current release

**v1.0.0 — November 25, 2026**

- [Live website](https://genesisocean.helyxlab.workers.dev/)
- [GitHub release](https://github.com/HelyxLab/genesis-ocean/releases/tag/v1.0.0)
- Release commit: `f985a54325f6a83701d0224b5747161367d41dac`

The first public release establishes the foundation for future development. The application is operational across its five main sections.

| Area | Status |
|---|---|
| Universe | Operational MANUAL exploration |
| Uptime | Implemented |
| Community Pool | Implemented |
| Apps | Implemented |
| Helyx | Implemented |
| Genesis L1 data client | Implemented and tested |
| GL1X data client | Implemented and tested |
| Cosmos normalization | Supported operations implemented |
| Selected transaction details | Integrated |
| Transaction presentation contract | Unit-tested; integration pending |
| GL1X contextual links | Partially implemented |
| AUTO and LIVE | Planned |
| Wallet exploration and Activity Log | Planned |
| EVM and IBC exploration | Planned |

The release established a baseline of 320 passing automated tests and a successful production build. The test suite was run again on November 28, 2026, with all 320 tests passing.

## Development sequence

The approved development order remains:

1. Complete and preserve MANUAL exploration (5.1).
2. Maintain the behavioral specifications for AUTO and LIVE.
3. Complete the required data ingestion, normalization and classification work (4.3–4.6 and 4.8).
4. Implement LIVE (5.3).
5. Implement AUTO (5.6).
6. Integrate the three exploration modes (5.7).
7. Develop wallet exploration (5.2), including the applicable discovery work (4.7).
8. Develop the Activity Log (5.4).

Existing phase identifiers remain unchanged. Hybrid integration milestones complement this sequence without independently reordering or expanding it. Any change to dependencies or approved scope requires maintainer review.

## Phase 4 — Data intelligence

### 4.1 — GL1X HTTP client

**Complete.**

The existing client supports validated responses, pagination, caching, stale last-valid data and Cosmos/EVM queries.

Preserve its implementation and regression tests.

### 4.2 — Cosmos transaction normalizer

**Partially implemented.**

Supported operations preserve original denominations, exact amounts, participants and message-scoped evidence.

Redelegation normalization uses evidence associated with the corresponding message. Scheduled completion remains distinct from confirmed completion.

Extend operation coverage using verified provider payloads and negative test cases. Earlier adapter fixtures include a synthetic `delegator` event attribute and do not establish coverage of the production shape by themselves.

### 4.3 — Cosmos data integration

**Partially complete. Related milestones: H1, H4 and 5.1.**

The Cosmos adapter is implemented and tested. Selected transaction details already use it, while transaction lists and spheres continue to use the direct Genesis data path.

Remaining work:

- Expand cross-provider verification where supported by Genesis LCD, RPC and GL1X evidence.
- Complete transaction presentation integration.
- Preserve provider provenance, freshness and explicit error states.

Any fallback strategy requires separate approval. Silent provider substitution remains outside the approved scope.

### 4.4 — Cosmos activity pipeline

Develop reliable activity retrieval with bounded pagination, cursor validation, deduplication and refresh policies.

Verify incoming and outgoing activity coverage before describing results as account history.

Preserve source information and distinguish current, cached and incomplete records.

### 4.5 — EVM activity integration

**Planned. Related milestone: H5.**

Reuse the existing GL1X client with a separate EVM transaction model.

Preserve receipt status, chain identity, revert information, log indices, token standards and denominations.

Load details on demand and verify indexing coverage. Resolve related Cosmos and EVM transaction identities before combining or displaying records.

### 4.6 — Unified activity model

**Planned.**

Provide consistent activity presentation across Cosmos and EVM without losing network-specific information.

Preserve original transaction identities, participants, operation states, source evidence and coverage limitations.

The GL1X unified API remains an investigated source, not a current application dependency.

### 4.7 — Wallet discovery

Define supported public address lookup and provider-indexed account history.

Document discovery limits and historical coverage. Do not claim exhaustive wallet discovery or assume unverified cross-network address relationships.

No dedicated indexer or database is planned.

### 4.8 — Operation classification

Extend evidence-based classification of transfers, staking, IBC, bridge and wrapping operations.

Keep transaction execution, operation initiation, scheduled completion and remote receipt distinct.

Cross-chain completion requires destination-chain evidence.

## Phase 5 — Visual exploration

### 5.1 — Universe

**Operational; further integration pending.**

The existing Universe supports validator, delegator and transaction exploration, reversible cluster navigation, contextual cards and camera controls.

Selected transaction details are integrated with the Cosmos adapter.

Complete the remaining transaction presentation work under H1 and H4 without disrupting existing rendering, selection or navigation behavior.

### 5.2 — Wallets

**Planned.**

Explore public Cosmos and EVM addresses, balances, delegations and available account activity.

Keep coverage and freshness explicit. Wallet exploration must remain read-only and independent of wallet connections.

### 5.3 — LIVE

**Planned.**

Represent received and validated blockchain activity using the data pipeline established in Phase 4.

Block notifications trigger data retrieval but do not independently establish transaction activity.

### 5.4 — Activity Log

**Planned.**

Provide chronological, filterable records of verified network activity, with source information, operation status and contextual transaction links.

### 5.5 — Bridge & Wrapping

**Planned.**

Represent verified cross-chain and wrapped-asset operations, preserving separate source and destination states.

### 5.6 — AUTO

**Planned.**

Introduce autonomous visual exploration through camera movement and highlights.

Preserve the distinction between presentation animations and real network activity.

### 5.7 — Mode integration

**Planned.**

Integrate MANUAL, AUTO and LIVE according to the behavioral requirements in the product vision.

Keep MANUAL as the default and preserve independent LIVE event ingestion.

## Hybrid Cosmos and EVM milestones

These milestones describe the existing integration direction within the approved architecture. Pending milestones require individual implementation approval.

| Milestone | Scope | Status |
|---|---|---|
| H1 | Cosmos transaction presentation contract | Unit-tested; not integrated |
| H2 | Contextual GL1X links | Partially implemented |
| H3 | Community Pool | Implemented |
| H4 | Cosmos visual integration | Planned |
| H5 | EVM integration | Planned |
| H6 | Further ecosystem data integration | Planned |

### H1 — Transaction presentation contract

Preserve `transaction-view.js` and its existing tests.

Before application integration:

- Reconcile nested `block` and `discovery` fields with the current card and hover fields.
- Map the controller's `available` state with stale provider metadata into the presentation contract's `stale` state.
- Preserve distinctions between `not-loaded`, `loading`, `available`, `stale`, `unavailable` and `error`.
- Retain last-valid details where appropriate after errors.
- Represent total and returned record counts, or explicitly describe limited coverage.
- Resolve non-JSON metadata handling.
- Address omitted IBC `source_port` and `source_channel` fields.

Detail availability must never be interpreted as operation confirmation.

H1 does not authorize application integration independently of H4.

### H2 — Contextual GL1X links

Transaction and Helyx validator links already exist using `https://gl1x.com`.

Evaluate further contextual destinations for addresses, validators, blocks and Community Pool before integrating them.

Verify routes and identifiers. Preserve secure external-link attributes and existing visual behavior.

### H3 — Community Pool

**Implemented.**

GL1X balance snapshots, Genesis RPC historical comparisons and Genesis LCD governance records have distinct responsibilities.

Governance execution classification relies on identifiable spending messages and passed proposal outcomes.

Technical references:

- [Governance handler](https://github.com/crypto-org-chain/cosmos-sdk/blob/8d0a31ef043d/x/gov/abci.go)
- [Legacy governance migration](https://github.com/crypto-org-chain/cosmos-sdk/blob/8d0a31ef043d/x/gov/migrations/v3/convert.go)

Records without identifiable spending messages cannot always be attributed to the Community Pool.

### H4 — Cosmos visual integration

Complete Phase 4.3 and 5.1 integration after resolving H1 limitations.

Preserve Genesis LCD transaction discovery, existing normalization and lazy detail loading.

### H5 — EVM integration

Follow Phase 4.5 using the existing GL1X client and a separate EVM model.

Adding EVM spheres requires an approved discovery model and product decision.

### H6 — Further integration

After the preceding milestones are reviewed and approved, evaluate the existing scope for IBC transfers, enriched validator information, governance, combined account views and additional network metrics.

## Phase 6 — Product quality

| Phase | Focus |
|---|---|
| 6.1 | Architecture and code review |
| 6.2 | Integration and data-consistency tests |
| 6.3 | Performance, memory and rendering |
| 6.4 | Responsiveness and accessibility |
| 6.5 | Network failures, stale data and recovery |
| 6.6 | Security and release readiness |

Quality work remains ongoing after v1.0.0.

Priorities include browser verification, real-device testing, keyboard navigation, screen-reader support, request efficiency and resource cleanup.

Performance objectives include smooth mobile rendering, a sustained 60 FPS target where hardware permits, and Lighthouse performance and accessibility scores above 90. These are aspirational evaluation targets, not verified benchmarks or release requirements.

## Phase 7 — Release and maintenance

The first public release is complete. Release maintenance continues through the existing delivery process.

| Phase | Responsibility | Status |
|---|---|---|
| 7.1 | Production build | Verified at release |
| 7.2 | Public GitHub repository | Published |
| 7.3 | Cloudflare Workers deployment | Published |
| 7.4 | HTTPS and browser security policies | Ongoing verification |
| 7.5 | External desktop and mobile testing | Further verification pending |
| 7.6 | Monitoring, recovery and backups | Ongoing maintenance |

The previous public website address redirects permanently to the current production website.

## Known limitations

The current release has several documented boundaries:

- Transaction discovery returns up to 50 indexed Cosmos sender transactions per delegator, rather than complete account history.
- Delegations use a 60-second refresh threshold. Transaction lists and selected details use session caches without expiration.
- Cached clusters do not provide comprehensive freshness indicators.
- The 100-height signature matrix and the slashing-based uptime percentage represent different observation windows, not lifetime validator performance.
- Historical Community Pool comparisons depend on available historical state.
- Non-L1 amounts may retain original denominations.
- Further transaction-view integration remains pending.
- WebSocket initialization depends on both Genesis REST and RPC availability through `getNetworkIdentity()`.
- Explicit heartbeat and silent-feed-stall detection are not implemented.
- Comprehensive EVM, IBC and unified activity exploration remain pending.
- Provider availability, rate limits and indexing coverage remain external dependencies.
- The production JavaScript bundle exceeds Vite's default size-warning threshold.
- Broader accessibility, browser and real-device verification remains ongoing.

The product vision documents the architectural and data integrity principles governing these limitations.

## Post-v1.0.0 proposals

The following previously recorded proposals remain subject to individual review and implementation approval.

### Universe search

Search validators, public addresses and transaction hashes. Focus existing Universe objects and retrieve verified relationships on demand.

### Wallet exploration

Extend Phase 5.2 to support public addresses outside existing validator clusters, using only evidence-backed relationships and temporary representations that can be cleared when exploration is reset.

### Helyx Names

Investigate optional `.gl1` resolution through the existing Helyx Names interface.

Keep raw address exploration available, validate ownership, resolution, network identity and freshness, and do not assume automatic correspondence between Cosmos and EVM addresses.

### Activity Log interaction

Allow visitors to navigate from verified activity records to related Universe objects.

### Performance

Evaluate deferred loading, caching, rendering cost and code splitting against measured benefits.

These proposals do not change the approved development sequence.

## Maintaining this roadmap

Update implementation status after code, tests and maintainer review establish the result.

Record meaningful verification evidence and unresolved limitations. Keep development priorities aligned with the [product vision](PRODUCT_VISION.md) and follow the [development guidelines](../AGENTS.md).

<h1 align="center">
  <img src="docs/media/genesis-ocean-wordmark.svg" alt="Genesis Ocean" width="340">
</h1>

<p align="center">A living map of the Genesis L1 network.</p>

<p align="center">
  <a href="https://genesisocean.helyxlab.workers.dev/">Website</a> ·
  <a href="https://github.com/HelyxLab/genesis-ocean/releases/tag/v1.0.0">Published release v1.0.0</a> ·
  <a href="CHANGELOG.md#110">v1.1.0 release notes</a>
</p>

Genesis Ocean turns public blockchain data into an interactive 3D universe, where validators, delegators and transactions become celestial bodies.

An independent, open-source project by [Helyx](https://helyx.helyxlab.workers.dev/).

<p align="center">
  <img src="docs/media/universe-validator.png" alt="Genesis Ocean Universe showing the network core, validators and a selected validator's delegators" width="900">
</p>

## Explore the Ocean

- **Universe** — Explore active validators, delegator clusters and associated transactions in 3D. The network core responds to new blocks.
- **Uptime** — Inspect recent validator signatures and a separate slashing-based uptime percentage.
- **Community Pool** — View balances, historical comparisons and governance spending proposals.
- **Ecosystem** — Search 53 Genesis L1 resources across eight categories. Open the Ecosystem Directory from the navigation or through an existing `#apps` bookmark.
- **Helyx** — Learn about the independent validator, its infrastructure and projects.

<details>
<summary>Uptime</summary>

<img src="docs/media/uptime.png" alt="Validator signing history" width="900">

</details>

<details>
<summary>Community Pool</summary>

<img src="docs/media/community-pool.png" alt="Community pool balance and governance spending overview" width="900">

</details>

<details>
<summary>Ecosystem Directory in v1.0.0</summary>

<img src="docs/media/apps.png" alt="Genesis L1 ecosystem application directory" width="900">

</details>

<details>
<summary>Helyx</summary>

<img src="docs/media/helyx.png" alt="Helyx validator and infrastructure overview" width="900">

</details>

Screenshots captured on November 30, 2026. Network values reflect the time of capture.

## Availability

Genesis Ocean is live on Genesis L1. This branch prepares `v1.1.0` for publication. The website and published release links above point to the public build and its release record.

The v1.1.0 directory links to GitHub Issue Forms for project submissions, updates, issue reports, and removal requests. Maintainers review requests before changing the registry.

The application is read-only and requires no wallet connection or account. It runs in the browser without a dedicated application backend or private API credentials.

## Architecture

The application uses JavaScript ES modules, Three.js, CSS and Vite. Production builds are deployed as static files through Cloudflare Workers.

Genesis L1 LCD, RPC and WebSocket endpoints provide network information and transaction discovery. GL1X provides complementary transaction details, community pool snapshots and Helyx validator information.

The application preserves source evidence, distinguishes unavailable information from confirmed results and identifies conflicting transaction data. It never fabricates blockchain activity.

## Data and limitations

- Transaction discovery covers indexed Cosmos sender transactions, limited to 50 records per delegator. It is not a complete account history.
- Historical community pool comparisons depend on available blockchain state.
- The 100-height signature matrix and slashing-based uptime percentage cover different observation windows, not lifetime validator performance.
- External data may be delayed, incomplete or unavailable.
- Comprehensive EVM and IBC activity exploration remains planned.
- The 3D experience depends on browser and hardware capabilities.

Reduced-motion support and a WebGL fallback are available. Further accessibility, mobile and performance verification remains ongoing.

## Local development

Requirements: Node.js 22, npm and a modern browser. WebGL is required for the 3D Universe experience.

```bash
npm ci
npm run dev
```

Run the automated tests and production build:

```bash
npm test
npm run build
npm run preview
```

Production files are generated in `dist/`. The data clients and normalization modules are in `src/js/data/`, the 3D visualization is in `src/js/universe/`, and interface styles are in `src/css/`.

## Validation

The v1.1.0 candidate passed 328 regression tests and a production build. GitHub-hosted forms and live endpoint behavior are covered by the production verification checklist.

See the [roadmap](docs/ROADMAP.md) for implementation status, remaining work and known limitations.

## Documentation

- [Product vision](docs/PRODUCT_VISION.md)
- [Roadmap](docs/ROADMAP.md)
- [Ecosystem registry and contributions](docs/ECOSYSTEM_REGISTRY.md)
- [Release checklist](docs/RELEASE_CHECKLIST.md)
- [Legal and transparency](legal.html)

Contributions should preserve the existing architecture, visual identity and data integrity principles. Include relevant regression tests and pass the complete test suite and production build.

## Independence and licensing

Genesis Ocean is an independent community project, not an official Genesis L1 or GL1X product.

The original source code is released under the [MIT License](LICENSE). Reserved brand assets and third-party components retain their respective rights and licenses. See [NOTICE](NOTICE) for additional information.

Built with [Three.js](https://threejs.org/) and [Vite](https://vite.dev/), using public Genesis L1 infrastructure and complementary data from [GL1X](https://gl1x.com/).

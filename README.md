# Genesis Ocean

**A living map of the Genesis L1 network.**

[Live website](https://genesisocean.helyxlab.workers.dev/) · [Stable release v1.0.0](https://github.com/HelyxLab/genesis-ocean/releases/tag/v1.0.0)

Genesis Ocean is an independent visual explorer that turns public blockchain data into an interactive 3D universe.

Validators, delegators and transactions become celestial bodies, offering a different way to explore Genesis L1 and understand the relationships that shape its network.

Created and maintained by [Helyx](https://helyx.helyxlab.workers.dev/).

## Explore the Ocean

### Universe

Navigate an interactive 3D representation of the network. Explore active validators, expand delegator clusters and inspect their associated transactions.

The network core responds to new blocks, while camera controls let you explore the Ocean at your own pace.

### Uptime

Observe validator signatures across the latest 100 displayed block heights, with a clear distinction between signed, missed and unknown blocks. A separate uptime percentage reflects the network's slashing data.

### Community Pool

Explore the community pool balance, its share of the network supply, historical balance comparisons and governance spending proposals.

### Apps

Discover a curated collection of Genesis L1 applications, wallets, scientific projects and developer resources.

### Helyx

Learn about the independent Helyx validator, its infrastructure and ecosystem initiatives.

## Principles

- Real blockchain data, never fabricated activity.
- Independent, read-only exploration without wallet connections.
- Lightweight, responsive and accessible design.
- Transparent data sources and limitations.
- No dedicated application backend or private API credentials.

## Technology

| Component | Technology |
|---|---|
| Language | JavaScript ES modules |
| Visualization | Three.js |
| Styling | CSS |
| Build | Vite |
| Network data | Genesis L1 LCD, RPC and WebSocket |
| Complementary data | GL1X API |
| Testing | Node.js test runner |

Genesis Ocean runs entirely in the browser and is deployed as a static application through Cloudflare Workers.

## Getting started

Requirements: Node.js 22, npm and a modern browser. WebGL is required for the 3D Universe experience.

```bash
npm ci
npm run dev
```

### Tests

```bash
npm test
```

### Production build

```bash
npm run build
npm run preview
```

Production files are generated in `dist/`.

## Project structure

```text
genesis-ocean/
├── docs/          # Product vision and roadmap
├── public/        # Visual assets and license notices
├── src/
│   ├── css/       # Interface styles
│   └── js/
│       ├── data/  # Blockchain clients and normalization
│       └── universe/ # 3D visualization
├── index.html
├── legal.html
└── vite.config.mjs
```

## Data and limitations

Genesis Ocean uses Genesis L1 LCD, RPC and WebSocket endpoints for network information and transaction discovery. GL1X provides complementary transaction details and community pool snapshots.

The application preserves source evidence, distinguishes unavailable information from confirmed results and identifies conflicting transaction data.

Current limitations include:

- Transaction discovery covers indexed Cosmos sender transactions, limited to 50 records per delegator. It is not a complete account history.
- Historical community pool comparisons depend on available blockchain state.
- The signature matrix and the slashing-based uptime percentage cover different observation windows, not lifetime validator performance.
- External data may be delayed, incomplete or unavailable.
- Comprehensive EVM and IBC activity exploration remains planned.
- The 3D experience depends on browser and hardware capabilities.

Reduced-motion support and a WebGL fallback are available. Further accessibility, mobile and performance verification remains ongoing.

## Looking ahead

Genesis Ocean is evolving toward a broader visual exploration of the Cosmos and EVM layers of Genesis L1.

Future work includes autonomous exploration, live activity, wallet discovery, Universe search and optional Helyx Names `.gl1` resolution.

Read more:

- [Product vision](docs/PRODUCT_VISION.md)
- [Development roadmap](docs/ROADMAP.md)

## Contributing

Contributions should respect the existing architecture, visual identity and data integrity principles.

See [AGENTS.md](AGENTS.md) for development guidelines. Changes should include relevant tests and pass the complete test suite and production build.

## Independence and licensing

Genesis Ocean is an independent, open-source community project. It is not an official Genesis L1 or GL1X product.

The original source code is released under the [MIT License](LICENSE). Reserved brand assets and third-party components retain their respective rights and licenses.

See [NOTICE](NOTICE) and [Legal & Transparency](legal.html) for additional information.

## Acknowledgments

Built with [Three.js](https://threejs.org/) and [Vite](https://vite.dev/), using public Genesis L1 infrastructure and complementary data from [GL1X](https://gl1x.com/).

---

**Genesis Ocean** — An independent Genesis L1 explorer.

© 2026 Helyx

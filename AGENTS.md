# Repository instructions

Genesis Ocean is an independent visual explorer for Genesis L1, created and maintained by Helyx.

Keep implementation, validation and release readiness aligned with the [roadmap](docs/ROADMAP.md).

## Engineering principles

Prioritize correctness, security, simplicity and maintainability. Prefer small, focused changes supported by reproducible evidence. Avoid speculative features, premature abstractions and unnecessary dependencies.

Maintain a coherent identity across the software, documentation, repository structure, visual presentation and public communication. Use clear, concise technical English. Preserve historical evidence without carrying temporary planning identifiers into public-facing documentation.

Respect the authorized task scope. Do not publish, deploy, push changes, submit new releases or modify other repositories without explicit authorization. Do not introduce paid services or use paid resources without approval.

## Project boundaries

- Keep the application in English, responsive and accessible.
- Preserve the established visual identity and working features.
- Keep the application read-only and independent of wallet connections.
- Maintain the client-side architecture without a dedicated backend or indexer.

## Data integrity

- Never fabricate blockchain activity, balances, participants or relationships.
- Preserve provider evidence, source metadata and exact integer amounts.
- Use strings or BigInt for atomic token quantities.
- Keep missing, conflicting and unavailable information explicit.
- Never conceal provider failures through silent fallback.
- Distinguish transaction execution, operation status and scheduled completion.
- Keep Cosmos and EVM normalization separate.
- Preserve indexed sender-query limitations and avoid claims of complete account history.

## Application behavior

- Preserve the five sections: Universe, Uptime, Community Pool, Apps and Helyx.
- Keep MANUAL as the default Universe experience.
- Preserve reversible cluster navigation, parent selection and camera behavior.
- Keep transaction requests isolated by delegator and reject obsolete selection callbacks.
- Never represent presentation animations or block notifications as confirmed transactions.
- Preserve Uptime's 100-height window, conservative signature classification and incremental updates.
- Preserve evidence-based Community Pool spending classifications.
- Distinguish validator stake from voting power.
- Keep reduced-motion support, touch navigation and responsive layouts.

Detailed product requirements are documented in [PRODUCT_VISION.md](docs/PRODUCT_VISION.md).

## Development

- Inspect repository files and Git status before making changes.
- Preserve existing work and coordinate overlapping changes.
- Keep changes small, focused and within the approved scope.
- Explain architectural risks and new dependencies before implementation.
- Reuse existing clients, normalizers, adapters and controllers.
- Preserve the Cosmos normalizer, transaction-view contract and their regression tests.
- Do not introduce new abstractions without a demonstrated need.
- Do not remove features or files without maintainer approval.
- Never expose credentials, private infrastructure or recovery copies.
- Respect access controls, provider limits and execution boundaries.

## Verification

Run the complete test suite and production build after code changes:

```bash
npm test
npm run build
```

Add regression coverage for confirmed defects and new behavior.

Review the final diff with `git diff --check` and `git status --short`. Report changed files, verification results, limitations and unresolved risks.

Implementation claims must be supported by code and appropriate verification.

## Documentation

- Give every document and file a defined purpose.
- Keep README focused on the product and its use.
- Record architectural decisions in the product vision.
- Maintain implementation status and development priorities in the roadmap.
- Update affected documentation without duplicating information unnecessarily.
- Keep temporary plans, prompts, agent artifacts and discarded experiments out of the public repository.
- Use comments to explain decisions, constraints and non-obvious behavior.
- Preserve relevant technical evidence, licensing and legitimate attribution.

## Version control and releases

- Keep `main` stable and reviewed.
- Use dedicated feature branches for development.
- Obtain explicit maintainer approval before creating branches, staging, committing, merging, tagging, pushing or deploying.
- Never overwrite pending changes, rewrite history or modify recovery copies without authorization.
- Never sign messages or execute blockchain transactions.
- Preserve LICENSE, NOTICE, distributed license files and reserved brand assets.

The official repository is `HelyxLab/genesis-ocean`.

Production releases use the Vite static build deployed through Cloudflare Workers.

Documentation-only changes must not modify production assets or release packages.

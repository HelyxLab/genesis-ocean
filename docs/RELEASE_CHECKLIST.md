# Genesis Ocean v1.1.0 release checklist

## Before publication

- [ ] Obtain maintainer approval for the exact candidate revision and the publication steps. Confirm `package.json` and `package-lock.json` both declare `1.1.0`, dependencies are unchanged, and the [release notes](../CHANGELOG.md#110) describe the reviewed diff.
- [ ] Confirm the candidate test and build evidence. Build from the approved revision using the lockfile, then verify the static artifact inventory and SHA-256 manifest. Check that the registry, legal page, licenses, images, and hashed assets are included. Keep local research, logs, and credentials outside the artifact.
- [ ] Record the current Cloudflare Workers production deployment ID and confirm access to the previous artifact. The repository rollback reference is `v1.0.0` at `f985a54325f6a83701d0224b5747161367d41dac`.
- [ ] With approval, put the four Issue Forms on the default branch of `HelyxLab/genesis-ocean`. Open each form from its intended URL, check the visible labels and required fields, and confirm **View Submissions** loads the repository's filtered issue list. Leave the forms unsubmitted during verification.
- [ ] With deployment approval, deploy the checksum-verified static build through the existing Cloudflare Workers setup. Verify the production deployment ID and HTTPS response.

## Verify production

- [ ] Open the homepage and a fresh `/#apps` bookmark on desktop and at a 320 px mobile viewport. Verify the **Ecosystem** tab and **Ecosystem Directory** heading, all 53 resources, eight categories, fit of the search placeholder, keyboard focus, local search and filters, and related links.
- [ ] Fetch `/ecosystem-registry.json` over HTTPS and compare it with the candidate artifact. Check that the legal page and licensed static assets load and the page references the expected hashed build files.
- [ ] Verify the four form links and the submissions link from the deployed directory. Check that browsing, searching, and filtering work without a GitHub or listing-provider request before a link is opened.
- [ ] Confirm that Genesis L1 LCD and RPC return matching `genesis_29-2` identities, that the WebSocket delivers new block notifications, and that GL1X data loads where used. Smoke-test Universe, Uptime, Community Pool, and Helyx, including visible loading or unavailable states if a provider fails. Use read-only requests.
- [ ] Record the revision, deployment ID, UTC verification time, tested URLs, and results. With separate approval, publish the `v1.1.0` tag and GitHub release from the verified revision using the changelog notes.

## Rollback

If a production check fails, retain the failure evidence and request approval to restore the recorded previous Cloudflare deployment. Recheck the homepage, the `#apps` route, and network status after restoration. Use the preserved `v1.0.0` artifact or the named revision above if the previous deployment is unavailable.

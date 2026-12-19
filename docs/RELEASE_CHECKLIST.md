# Genesis Ocean v1.1.6 release checklist

## Before publication

- [ ] Obtain maintainer approval for the exact candidate revision and publication steps. Confirm `package.json` and `package-lock.json` both declare `1.1.6`, dependencies are unchanged, and the [release notes](../CHANGELOG.md#116) describe the reviewed diff.
- [ ] Confirm the candidate test and build evidence. Build from the approved revision using the lockfile, then verify the static artifact inventory and SHA-256 manifest. Check that the registry, legal page, licenses, images, and hashed assets are included. Keep local research, logs, and credentials outside the artifact.
- [ ] Record the current Cloudflare Workers production deployment ID and confirm access to the previous artifact. The repository rollback reference is `v1.1.5` at `adf1bc57226dde6d72aac9642df0c26269b9e627`.
- [ ] With deployment approval, publish and verify the `v1.1.6` GitHub tag and release from the validated revision, then deploy the checksum-verified static build through the existing Cloudflare Workers setup. Verify the production deployment ID and HTTPS response.

## Verify production

- [ ] Open the homepage and a fresh `/#apps` bookmark on desktop and at a 320 px mobile viewport. Verify the four tabs, all 56 directory resources across eight categories, and that legacy `/#helyx` opens Universe. Check the institutional Helyx footer link.
- [ ] Fetch `/ecosystem-registry.json` over HTTPS and compare it with the candidate artifact. Check that the legal page and licensed static assets load and the page references the expected hashed build files.
- [ ] Confirm the published directory still links to the four existing issue forms and the submissions search.
- [ ] Record the revision, deployment ID, UTC verification time, tested URLs, and results.

## Rollback

If a production check fails, retain the failure evidence and request approval to restore the recorded previous Cloudflare deployment. Recheck the homepage, the `#apps` route, and network status after restoration. Use the preserved `v1.1.5` artifact or the named revision above if the previous deployment is unavailable.

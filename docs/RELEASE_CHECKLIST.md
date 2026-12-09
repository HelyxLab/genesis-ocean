# Genesis Ocean v1.1.1 release checklist

## Before publication

- [ ] Obtain maintainer approval for the exact candidate revision and publication steps. Confirm `package.json` and `package-lock.json` both declare `1.1.1`, dependencies are unchanged, and the [release notes](../CHANGELOG.md#111) describe the reviewed diff.
- [ ] Confirm the candidate test and build evidence. Build from the approved revision using the lockfile, then verify the static artifact inventory and SHA-256 manifest. Check that the registry, legal page, licenses, images, and hashed assets are included. Keep local research, logs, and credentials outside the artifact.
- [ ] Record the current Cloudflare Workers production deployment ID and confirm access to the previous artifact. The repository rollback reference is `v1.1.0` at `621de999c3b9c602c49cf71174a451ee158bb90f`.
- [ ] With deployment approval, deploy the checksum-verified static build through the existing Cloudflare Workers setup. Verify the production deployment ID and HTTPS response.

## Verify production

- [ ] Open the homepage and a fresh `/#apps` bookmark on desktop and at a 320 px mobile viewport. Verify the four tabs, all 53 directory resources across eight categories, and that legacy `/#helyx` opens Universe. Check the institutional Helyx footer link.
- [ ] Fetch `/ecosystem-registry.json` over HTTPS and compare it with the candidate artifact. Check that the legal page and licensed static assets load and the page references the expected hashed build files.
- [ ] Confirm the published directory still links to the four existing issue forms and the submissions search.
- [ ] Record the revision, deployment ID, UTC verification time, tested URLs, and results. With approval, publish the `v1.1.1` tag and GitHub release from the verified revision using the changelog notes.

## Rollback

If a production check fails, retain the failure evidence and request approval to restore the recorded previous Cloudflare deployment. Recheck the homepage, the `#apps` route, and network status after restoration. Use the preserved `v1.1.0` artifact or the named revision above if the previous deployment is unavailable.

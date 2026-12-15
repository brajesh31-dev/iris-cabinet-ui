# Verification

Run `npm test`, then `GITHUB_SHA="$(git rev-parse HEAD)" npm run build`. Install the declared browser tooling with `npm ci` and `npx playwright install chromium`, then run `npm run test:browser`. `CHROMIUM_BIN` can point to an existing compatible executable, and `PROJECT_EVIDENCE` saves browser screenshots. Browser checks serve the exact generated build.

## Host fixture reproduction

Start with default studio settings and check 1.53× diagonal crop, about 53.7 mm equivalent, and 128 ms filtered shutter. Change active width and confirm nominal shutter is independent of the crop result. Empty the width field: the record should show an invalid framing note and the print button must disable; restore a valid field to enable it. The browser test serves these files from the production allowlist and checks at phone width.

Native CodeQL, malware, Secret scanning and Dependabot findings are separate from a workflow passing. Check the exact source build, source marker, open issues/PRs, and v1.0.0 assets. A non-versioned Pages deploy is not a new package release.

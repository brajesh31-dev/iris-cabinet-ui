# Verification

Run `npm test`, then `GITHUB_SHA="$(git rev-parse HEAD)" npm run build`. Install the declared browser tooling with `npm ci` and `npx playwright install chromium`, then run `npm run test:browser`. `CHROMIUM_BIN` can point to an existing compatible executable, and `PROJECT_EVIDENCE` saves browser screenshots. Browser checks serve the exact generated build.

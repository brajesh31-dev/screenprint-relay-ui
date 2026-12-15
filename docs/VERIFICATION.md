# Local verification

Run `npm test` and then `GITHUB_SHA="$(git rev-parse HEAD)" npm run build`. Use `npm ci` and `npx playwright install chromium` for browser dev tooling, then `npm run test:browser`. `CHROMIUM_BIN` selects a compatible existing binary. `PROJECT_EVIDENCE` saves screenshots. Checks serve the exact generated build.

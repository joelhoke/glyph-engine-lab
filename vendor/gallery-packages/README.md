# Gallery package snapshot

Unpublished MIT-licensed gallery packages used by the portfolio transition.
The source tracks upstream commit `4279c8d9e8f21041cfef80a9206bbc2a6aa7f9ee` and includes the reviewed
transition geometry, controller pause/resume, nearest-instance selection,
and React readiness changes. This directory is self-contained for CI.

To rebuild: run `npm ci` and `npm run pack:local` in `source/`, then copy the
two tarballs from `source/artifacts/` here and reinstall the portfolio dependencies.
Run `npm test` and `npm run test:packed` there for package checks. For browser
checks, run `npm run demo:build`, start `npm run dev`, then run `npm run test:browser`.
No npm publication is required.

SHA-256:

- `joelhoke-mesh-backgrounds-0.1.0.tgz`: `ca40a6a110c35f50086995fa47e1d7841880ce5ac1aa499946429b4bd5dcb1a6`
- `joelhoke-spherical-gallery-0.1.2.tgz`: `5360494cb0d6fc26a38a587fba60e296ab28a6285efdcb3e9cb5eca8c148e6a9`

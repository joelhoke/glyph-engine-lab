# Gallery package snapshot

Unpublished MIT-licensed gallery packages used by the portfolio transition.
The source tracks upstream commit `4279c8d9e8f21041cfef80a9206bbc2a6aa7f9ee` and includes the reviewed
transition geometry, controller pause/resume, nearest-instance selection,
React readiness changes, and the responsive, project-first sphere layout.
This directory is self-contained for CI.

To rebuild: run `npm ci` and `npm run pack:local` in `source/`, then copy the
two tarballs from `source/artifacts/` here and reinstall the portfolio dependencies.
Run `npm test` and `npm run test:packed` there for package checks. For browser
checks, run `npm run demo:build`, start `npm run dev`, then run `npm run test:browser`.
No npm publication is required.

SHA-256:

- `joelhoke-mesh-backgrounds-0.1.0.tgz`: `ca40a6a110c35f50086995fa47e1d7841880ce5ac1aa499946429b4bd5dcb1a6`
- `joelhoke-spherical-gallery-0.1.3.tgz`: `2c807d58d7ad39e1729721bc84a99527962616b57abfb9d838f1022ee369b0b6`

# Security policy

## Supported versions

The latest published release of JobPlacement Open Edition is the intended supported version. This initial edition should be tested before operational use.

## Report a vulnerability

Please do not file public issues containing exploit details, candidate information, tokens, or live integration URLs. Use GitHub's private vulnerability reporting feature (when enabled) or contact the maintainer privately through their GitHub profile. Include a reproducible description using synthetic data.

The maintainer should acknowledge reports when practical, reproduce the issue, agree on disclosure timing with the reporter and publish a fix when ready. No guaranteed response time is promised.

## Privacy-first design

The application runs without external network requests, analytics, authentication credentials, or persistent browser storage. Imports are restricted to a documented pseudonymous schema. This is not a guarantee that every CSV value is anonymous or harmless; users should prepare and review their own data before importing.

Do not commit actual candidate data, credentials, production API keys, or externally published candidate sheet URLs to the project. Browser-side masking is not an access-control boundary.

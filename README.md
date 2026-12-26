# JobPlacement Open Edition

An open-source, local-first recruitment matching dashboard for small placement teams, community employment initiatives, and developers building recruitment tools.

![Dashboard with fictional demonstration records](docs/dashboard.png)

[View the mobile layout](docs/mobile.png).

## What it does

- View job openings and search by role or city.
- Rank pseudonymous candidate profiles using transparent, deterministic matching criteria.
- Import and validate jobs and candidate CSVs entirely in the browser.
- Filter by minimum match score or availability, select profiles, and export a shortlist CSV.
- Start with fictional demonstration records without an account, database, API key, or external service.

This project is a clean, generic edition inspired by practical recruitment workflows. It is distinct from any private or live business system. It does not include production data, Google Sheets links, credentials, candidate contact details, or private business integrations.

## Quick start

**Option 1:** Download the repository and open `index.html` in a modern browser.

**Option 2:** Serve it locally from the repository root (Python 3 is optional):

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8000` in your browser. No package installation is needed.

1. Select a job from the left panel.
2. Review match scores and adjust the filter if needed.
3. Select candidate IDs and export the shortlist.
4. To try importing data, use the fictional examples in [`demo/jobs.csv`](demo/jobs.csv) and [`demo/candidates.csv`](demo/candidates.csv).

## Documentation

- [Usage, schemas, and scoring](docs/USAGE.md)
- [Privacy and architecture](docs/PRIVACY.md)
- [Publishing and deployment](docs/DEPLOYMENT.md)
- [Contributing](CONTRIBUTING.md)
- [Security reporting](SECURITY.md)
- [Changelog](CHANGELOG.md)

## Run the tests

Install Node.js 20 or newer, then from the repository root run:

```sh
node --test tests/matcher.test.js
```

The tests use Node's built-in test runner and require no third-party packages. GitHub Actions runs them on push and pull request.

## Matching philosophy

Scores are based on role, city, experience, and expected salary. They are a starting point for human review, not a hiring decision, and do not use demographic, contact, or sensitive personal information. The code does not make AI or automatic employment decisions.

## Project status

Initial open edition. The repository welcomes genuine feedback, reproducible bug reports, and community contributions. No external adoption, download statistics, or contributor claims are made without evidence.

## Maintainer

Rahul Verma ([@raahulverma76](https://github.com/raahulverma76)). See the contribution and security guides for how to get involved.

## License

[MIT](LICENSE).

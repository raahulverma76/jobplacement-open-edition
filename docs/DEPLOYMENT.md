# Publishing and deployment

## Publish a new GitHub repository

This edition is intended for a fresh public repository such as `jobplacement-open-edition` under your own account. Do not push it on top of the old live `jobplacement` history. Review the included files and license first. Open-source rights for copies distributed under MIT cannot simply be withdrawn by later making the repository private.

1. On GitHub, create an empty public repository named `jobplacement-open-edition`. Do not initialize it with another README, license, or `.gitignore`.
2. Extract this package and open a terminal in the directory containing `index.html`.
3. Run:

```sh
git init -b main
git add .
git commit -m "Initial privacy-first JobPlacement Open Edition"
git remote add origin https://github.com/raahulverma76/jobplacement-open-edition.git
git push -u origin main
```

4. In the repository, set the description to: `Local-first recruitment matching dashboard with pseudonymous CSV profiles and transparent scoring.`
5. Enable Issues and private vulnerability reporting if appropriate.
6. For a live demo, configure GitHub Pages using the `main` branch and repository root under Settings > Pages. Open the published URL and confirm demo records, CSV import and export work.
7. Run the automated tests and confirm the Actions workflow passes.

## Initial release checklist

- [ ] Review the complete Git history, included data, and license.
- [ ] Verify the dashboard demo and sample CSV files in a current browser.
- [ ] Run all tests and confirm they pass.
- [ ] Check mobile layout and keyboard navigation.
- [ ] Publish release `v0.1.0` with truthful release notes from `CHANGELOG.md`.
- [ ] Share with real recruiters and developers for optional feedback. Do not buy stars, fabricate usage, or create misleading contributions.

The project supports static hosting; an authenticated production dashboard should remain separate. Never put a production candidate database or spreadsheet access URL in static client-side code.

## For maintainers applying to a support program

Use the actual public repository URL if the project is genuinely open source. State your real role and current project maturity. The presence of a README, MIT license, or release does not establish adoption or guarantee eligibility. If asked for evidence, provide only real usage, feedback and maintenance records that you can verify. Continue maintaining the project in accordance with applicable program rules.

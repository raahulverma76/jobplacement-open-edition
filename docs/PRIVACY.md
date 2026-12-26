# Architecture and privacy

## Data flow

```
Fictional demo or local CSV file
           |
           v
  Browser CSV validation
           |
           v
 In-memory profile records
           |
           v
 Transparent match scoring
           |
           v
 Human-reviewed shortlist -> local CSV export
```

| Component | Purpose |
| --- | --- |
| `index.html` | Accessible dashboard structure |
| `styles.css` | Responsive visual layout |
| `matcher.js` | Data validation, CSV parsing, scoring and safe export |
| `app.js` | UI state, local imports and shortlist actions |
| `demo/` | Entirely fictional sample files |
| `tests/` | Test suite for core matching and validation |

## Important boundaries

- No backend, account system, remote data source, Google Sheets integration, analytics, or credential is included.
- Records live in memory during the open browser tab and are reset on reload or Reset demo. The app does not write to localStorage, sessionStorage, cookies, IndexedDB, or server storage.
- Pseudonymization is not the same as anonymization. Avoid importing actual names, contact details, government identifiers, addresses, or unique private business information.
- Exported files are saved by the user's browser. The user controls their handling and deletion.
- A future authenticated production integration would be a separate design, requiring server-side access controls and privacy review.

## Source history

Publish this clean edition in its own newly initialized repository, without importing a history from a production repository. Removing a secret from the latest commit does not remove it from earlier commits. If an old live spreadsheet link was public, restrict or unpublish the source, assess exposure, and handle the old repository separately.

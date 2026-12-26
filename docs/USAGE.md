# Using JobPlacement Open Edition

## Workflow

1. Open the dashboard and choose a job.
2. View ranked pseudonymous profiles.
3. Use the minimum match and availability filters.
4. Tick the candidates you wish to review and export the shortlist CSV.
5. Choose another job; the shortlist resets for that job. Use Reset demo to clear imported records and return to fictional examples.

## CSV import formats

Import only data you have authority to process. The exact header set is required (any order). Extra columns, such as names, phone numbers and email addresses, are rejected. Use a deliberately assigned pseudonymous ID, not a personal identifier encoded as an ID. Never place personal data in the role or city fields.

### Jobs

| Column | Example | Description |
| --- | --- | --- |
| job_id | J-001 | Unique ID; J- followed by 3–20 uppercase letters or digits |
| role | Accounts Executive | Job role |
| city | Ludhiana | Location |
| min_experience | 2 | Years required, numeric |
| salary_min | 18000 | Minimum monthly salary in INR |
| salary_max | 26000 | Maximum monthly salary in INR |

### Candidate profiles

| Column | Example | Description |
| --- | --- | --- |
| candidate_id | C-001 | Unique pseudonymous ID; C- followed by 3–20 uppercase letters or digits |
| role | Accounts Executive | Occupational role |
| city | Ludhiana | Broad location, not a street address |
| experience | 3 | Years of experience, numeric |
| expected_salary | 24000 | Expected monthly salary in INR |
| available | true | `true` or `false` (yes/no and 1/0 are accepted too) |

CSV imports can contain at most 20,000 data rows and 5 MB per file. Rows may use conventional quoted CSV fields. The app rejects duplicate IDs, missing or unexpected columns, malformed rows, invalid numeric values, some potentially identifying text patterns, and invalid experience/salary ranges. It does not detect every possible private value; manually de-identify input before importing.

## Scoring

| Criterion | Points |
| --- | ---: |
| Matching role tokens | Up to 40 |
| Same city | 25 |
| Meets minimum experience | 20 |
| Expected salary at or below maximum salary | 15 |
| Maximum | 100 |

Token overlap is calculated using case-insensitive normalized words. The maximum possible score is 100. Exact role matches receive all 40 role points; partial word overlap gets proportionate points. Availability is a separate optional filter. The minimum displayed score defaults to 50% in the initial demo. Scores are not probabilities or endorsements: they should be reviewed by a human.

## Shortlist export

Exports the selected candidate IDs, job ID, role, city, experience, expected salary, and match score as CSV. There is no phone number, name, or contact address. Selection persists when you adjust filters, but resets when changing jobs, importing data, or resetting the demo. Follow organizational policies before distributing even pseudonymous exports.

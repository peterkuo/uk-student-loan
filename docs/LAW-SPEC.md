# LAW-SPEC: UK 2026–27 Student Loan Repayments (Plans 1, 2, 4, 5 & Postgraduate) (`uk-student-loan`)

## 1. Metadata & Effective Window
- **App Slug**: `uk-student-loan`
- **Jurisdiction**: United Kingdom (UK — Student Loans Company / HMRC)
- **Statute / Scheme**: Education (Student Loans) (Repayment) Regulations — 2026–27 Thresholds Effective 6 April 2026 (Plan 1 £26,900 / Plan 2 £29,385 / Plan 4 £33,795 / Plan 5 £25,000 @ 9%; Postgraduate £21,000 @ 6%)
- **Active Law Window**: `2026-04-06` to `2027-04-05`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: GBP (£); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | HM Government / SLC (GOV.UK) | Repaying Your Student Loan — 2026–27 Thresholds & Rates (Plan 1/2/4/5 @ 9%, Postgraduate @ 6%) | https://www.gov.uk/repaying-your-student-loan/what-you-pay |
| S2 | HM Revenue & Customs (GOV.UK) | Rates and Thresholds for Employers 2026 to 2027 — Student Loan & Postgraduate Loan Deductions | https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027 |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossAnnualIncomeGbp` | number | `>= 0` | `39385` | Annual gross PAYE / Self Assessment income in GBP. |
| `undergradPlan` | enum | `none` \| `plan1` \| `plan2` \| `plan4` \| `plan5` | `plan2` | Undergraduate loan plan (`9%` above plan threshold). |
| `hasPostgradLoan` | boolean | `true` \| `false` | `false` | Concurrent Postgraduate Loan (`6%` above `£21,000`, collected simultaneously with UG plan). |

### 3.2 Core Statutory Constants (2026–27, Effective 6 April 2026, S1, S2)
| Plan | Rate | 2026–27 Annual Threshold |
|---|---|---|
| Plan 1 | `9%` | `£26,900` |
| Plan 2 | `9%` | `£29,385` |
| Plan 4 (Scotland) | `9%` | `£33,795` |
| Plan 5 | `9%` | `£25,000` |
| Postgraduate Loan | `6%` | `£21,000` |

### 3.3 Exact Calculation Algorithm
```text
ugRepay = (undergradPlan == 'none') ? 0 : round2(max(0, grossAnnualIncomeGbp - UG_THRESHOLD_2026[undergradPlan]) * 0.09)
pgRepay = hasPostgradLoan ? round2(max(0, grossAnnualIncomeGbp - 21000) * 0.06) : 0
totalAnnualRepayGbp = round2(ugRepay + pgRepay)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Plan 1, £36,900 -> (£36,900 - £26,900) × 9% = £900.00/yr)**: `grossAnnualIncomeGbp=36900, undergradPlan=plan1, hasPostgradLoan=false, totalAnnualRepayGbp=900` (S1).
2. **Case 2 (Plan 2, £39,385 -> (£39,385 - £29,385) × 9% = £900.00/yr)**: `grossAnnualIncomeGbp=39385, undergradPlan=plan2, hasPostgradLoan=false, totalAnnualRepayGbp=900` (S1).
3. **Case 3 (Plan 4, £43,795 -> (£43,795 - £33,795) × 9% = £900.00/yr)**: `grossAnnualIncomeGbp=43795, undergradPlan=plan4, hasPostgradLoan=false, totalAnnualRepayGbp=900` (S1).
4. **Case 4 (Plan 5, £35,000 -> (£35,000 - £25,000) × 9% = £900.00/yr)**: `grossAnnualIncomeGbp=35000, undergradPlan=plan5, hasPostgradLoan=false, totalAnnualRepayGbp=900` (S1).
5. **Case 5 (Plan 2 + Postgrad at £39,385 -> £900.00 + £18,385 × 6% £1,103.10 = £2,003.10/yr)**: `grossAnnualIncomeGbp=39385, undergradPlan=plan2, hasPostgradLoan=true, ugRepay=900, pgRepay=1103.1, totalAnnualRepayGbp=2003.1` (S1, S2).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `MED`): `app.js` (lines 4-50) matches 2026-27 thresholds (`£26,900`, `£29,385`, `£33,795`, `£25,000` at 9%; `£21,000` at 6%) and Cases 1-4 (`£900/yr`), but `app.js` (line 68) and `index.html` enforce single-plan selection so concurrent Plan 2 + Postgraduate Loan (Case 5: `£2,003.10/yr`) cannot be computed.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified UK 2026-27 Student Loan thresholds (Plan 1 £26,900, Plan 2 £29,385, Plan 4 £33,795, Plan 5 £25,000 @ 9%; PG £21,000 @ 6%) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (MED): app.js matches 2026-27 thresholds for Cases 1-4 (£900/yr) but enforces single-plan selection, preventing concurrent UG + Postgraduate calculation (Case 5 £2,003.10/yr). | S1, S2 |

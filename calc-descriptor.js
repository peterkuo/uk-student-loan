'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "uk-student-loan",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "GB",
    "jurisdiction": "United Kingdom (UK — Student Loans Company / HMRC)",
    "taxYear": 2026,
    "effectiveFrom": "2026-04-06",
    "effectiveTo": "2027-04-05",
    "reviewDue": "2027-04-01",
    "authority": "HM Government / Student Loans Company (SLC) & HM Revenue & Customs (HMRC)",
    "officialUrl": "https://www.gov.uk/repaying-your-student-loan/what-you-pay",
    "checkedAt": "2027-01-01",
    "timeZone": "Europe/London",
    "sources": [
      "HM Government / SLC (GOV.UK) — Repaying Your Student Loan: 2026–27 annual thresholds effective 6 April 2026 (Plan 1 £26,900, Plan 2 £29,385, Plan 4 £33,795, Plan 5 £25,000 at 9%; Postgraduate Loan £21,000 at 6%).",
      "HM Revenue & Customs (GOV.UK) — Rates and Thresholds for Employers 2026 to 2027: concurrent Undergraduate (9%) and Postgraduate (6%) PAYE deductions (15% combined marginal rate above both thresholds)."
    ],
    "exclusions": [
      "Does not compute UK Income Tax, National Insurance contributions, or multi-decade balance interest compounding projections.",
      "Does not model PAYE single-pay-period bonus spikes where an isolated monthly/weekly spike triggers temporary over-deduction reclaimable from SLC."
    ],
    "assumptions": [
      "All GBP amounts are calculated in exact integer pence (1 GBP = 100 pence) with HALF_UP rounding to 2 decimal places.",
      "Undergraduate plans (Plan 1, 2, 4, 5) deduct 9% above the plan threshold; a Postgraduate Loan deducts 6% above £21,000 concurrently (15% combined marginal deduction above both thresholds)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "uk-student-loan-2026-27",
      "from": "2026-04-06",
      "toExclusive": "2027-04-06",
      "paramsRef": "uk2026"
    }
  ],
  "format": {
    "currency": "GBP",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "grossAnnualIncomeGbp",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "39385.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "undergradPlan",
      "type": "enum",
      "options": [
        "none",
        "plan1",
        "plan2",
        "plan4",
        "plan5"
      ],
      "default": "plan2",
      "privacy": "private",
      "required": true
    },
    {
      "id": "hasPostgradLoan",
      "type": "enum",
      "options": [
        "false",
        "true"
      ],
      "default": "false",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "uk2026": {
      "zero": "0",
      "one": "1",
      "six": "6",
      "nine": "9",
      "twelve": "12",
      "thirty": "30",
      "fiftyTwo": "52",
      "hundred": "100",
      "tenThousand": "10000",
      "pgThresholdPence": "2100000",
      "validUndergradPlanTable": {
        "none": "1",
        "plan1": "1",
        "plan2": "1",
        "plan4": "1",
        "plan5": "1"
      },
      "hasUndergradTable": {
        "none": "0",
        "plan1": "1",
        "plan2": "1",
        "plan4": "1",
        "plan5": "1"
      },
      "ugThresholdPenceTable": {
        "none": "0",
        "plan1": "2690000",
        "plan2": "2938500",
        "plan4": "3379500",
        "plan5": "2500000"
      },
      "ugRatePctTable": {
        "none": "0",
        "plan1": "9",
        "plan2": "9",
        "plan4": "9",
        "plan5": "9"
      },
      "ugWriteOffYearsTable": {
        "none": "0",
        "plan1": "25",
        "plan2": "30",
        "plan4": "30",
        "plan5": "40"
      },
      "validPostgradTable": {
        "false": "1",
        "true": "1"
      },
      "hasPostgradTable": {
        "false": "0",
        "true": "1"
      }
    }
  },
  "nodes": [
    {
      "id": "guardIncome",
      "op": "round.clamp",
      "args": [
        "$in.grossAnnualIncomeGbp"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "grossAnnualIncomeGbp"
    },
    {
      "id": "ugPlanValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validUndergradPlanTable",
        "$in.undergradPlan"
      ]
    },
    {
      "id": "guardUndergradPlan",
      "op": "round.clamp",
      "args": [
        "$n.ugPlanValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "undergradPlan"
    },
    {
      "id": "pgValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validPostgradTable",
        "$in.hasPostgradLoan"
      ]
    },
    {
      "id": "guardPostgradLoan",
      "op": "round.clamp",
      "args": [
        "$n.pgValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "hasPostgradLoan"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "hasUgNum",
      "op": "lookup.exact",
      "args": [
        "$p.hasUndergradTable",
        "$in.undergradPlan"
      ],
      "requires": [
        "$n.guardUndergradPlan"
      ]
    },
    {
      "id": "hasUndergrad",
      "op": "logic.eq",
      "args": [
        "$n.hasUgNum",
        "$p.one"
      ]
    },
    {
      "id": "hasPgNum",
      "op": "lookup.exact",
      "args": [
        "$p.hasPostgradTable",
        "$in.hasPostgradLoan"
      ],
      "requires": [
        "$n.guardPostgradLoan"
      ]
    },
    {
      "id": "hasPostgrad",
      "op": "logic.eq",
      "args": [
        "$n.hasPgNum",
        "$p.one"
      ]
    },
    {
      "id": "isConcurrentUgPg",
      "op": "logic.and",
      "args": [
        "$n.hasUndergrad",
        "$n.hasPostgrad"
      ]
    },
    {
      "id": "ugThresholdRaw",
      "op": "lookup.exact",
      "args": [
        "$p.ugThresholdPenceTable",
        "$in.undergradPlan"
      ],
      "requires": [
        "$n.guardUndergradPlan"
      ]
    },
    {
      "id": "ugThresholdGbp",
      "op": "math.add",
      "args": [
        "$n.ugThresholdRaw",
        "$p.zero"
      ]
    },
    {
      "id": "ugRateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.ugRatePctTable",
        "$in.undergradPlan"
      ],
      "requires": [
        "$n.guardUndergradPlan"
      ]
    },
    {
      "id": "ugRatePct",
      "op": "math.add",
      "args": [
        "$n.ugRateRaw",
        "$p.zero"
      ]
    },
    {
      "id": "ugWriteOffRaw",
      "op": "lookup.exact",
      "args": [
        "$p.ugWriteOffYearsTable",
        "$in.undergradPlan"
      ],
      "requires": [
        "$n.guardUndergradPlan"
      ]
    },
    {
      "id": "ugWriteOffYears",
      "op": "math.add",
      "args": [
        "$n.ugWriteOffRaw",
        "$p.zero"
      ]
    },
    {
      "id": "ugDiffRaw",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualIncomeGbp",
        "$n.ugThresholdGbp"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "ugDiffPos",
      "op": "math.max",
      "args": [
        "$n.ugDiffRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "ugExcessGbp",
      "op": "logic.if",
      "args": [
        "$n.hasUndergrad",
        "$n.ugDiffPos",
        "$n.zeroVal"
      ]
    },
    {
      "id": "ugAnnualRepayGbp",
      "op": "math.mulDivRound",
      "args": [
        "$n.ugExcessGbp",
        "$n.ugRatePct",
        "$p.hundred"
      ]
    },
    {
      "id": "ugMonthlyRepayGbp",
      "op": "math.mulDivRound",
      "args": [
        "$n.ugAnnualRepayGbp",
        "$p.one",
        "$p.twelve"
      ]
    },
    {
      "id": "pgThresholdRaw",
      "op": "logic.if",
      "args": [
        "$n.hasPostgrad",
        "$p.pgThresholdPence",
        "$n.zeroVal"
      ]
    },
    {
      "id": "pgThresholdGbp",
      "op": "math.add",
      "args": [
        "$n.pgThresholdRaw",
        "$p.zero"
      ]
    },
    {
      "id": "pgRateRaw",
      "op": "logic.if",
      "args": [
        "$n.hasPostgrad",
        "$p.six",
        "$n.zeroVal"
      ]
    },
    {
      "id": "pgRatePct",
      "op": "math.add",
      "args": [
        "$n.pgRateRaw",
        "$p.zero"
      ]
    },
    {
      "id": "pgWriteOffRaw",
      "op": "logic.if",
      "args": [
        "$n.hasPostgrad",
        "$p.thirty",
        "$n.zeroVal"
      ]
    },
    {
      "id": "pgWriteOffYears",
      "op": "math.add",
      "args": [
        "$n.pgWriteOffRaw",
        "$p.zero"
      ]
    },
    {
      "id": "pgDiffRaw",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualIncomeGbp",
        "$p.pgThresholdPence"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "pgDiffPos",
      "op": "math.max",
      "args": [
        "$n.pgDiffRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "pgExcessGbp",
      "op": "logic.if",
      "args": [
        "$n.hasPostgrad",
        "$n.pgDiffPos",
        "$n.zeroVal"
      ]
    },
    {
      "id": "pgAnnualRepayGbp",
      "op": "math.mulDivRound",
      "args": [
        "$n.pgExcessGbp",
        "$n.pgRatePct",
        "$p.hundred"
      ]
    },
    {
      "id": "pgMonthlyRepayGbp",
      "op": "math.mulDivRound",
      "args": [
        "$n.pgAnnualRepayGbp",
        "$p.one",
        "$p.twelve"
      ]
    },
    {
      "id": "totalAnnualRepayGbp",
      "op": "math.add",
      "args": [
        "$n.ugAnnualRepayGbp",
        "$n.pgAnnualRepayGbp"
      ]
    },
    {
      "id": "totalMonthlyRepayGbp",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalAnnualRepayGbp",
        "$p.one",
        "$p.twelve"
      ]
    },
    {
      "id": "totalWeeklyRepayGbp",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalAnnualRepayGbp",
        "$p.one",
        "$p.fiftyTwo"
      ]
    },
    {
      "id": "ugActive",
      "op": "logic.gt",
      "args": [
        "$n.ugExcessGbp",
        "$p.zero"
      ]
    },
    {
      "id": "pgActive",
      "op": "logic.gt",
      "args": [
        "$n.pgExcessGbp",
        "$p.zero"
      ]
    },
    {
      "id": "ugMarginalPct",
      "op": "logic.if",
      "args": [
        "$n.ugActive",
        "$n.ugRatePct",
        "$n.zeroVal"
      ]
    },
    {
      "id": "pgMarginalPct",
      "op": "logic.if",
      "args": [
        "$n.pgActive",
        "$n.pgRatePct",
        "$n.zeroVal"
      ]
    },
    {
      "id": "combinedMarginalRatePct",
      "op": "math.add",
      "args": [
        "$n.ugMarginalPct",
        "$n.pgMarginalPct"
      ]
    },
    {
      "id": "hasPositiveIncome",
      "op": "logic.gt",
      "args": [
        "$in.grossAnnualIncomeGbp",
        "$p.zero"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "safeIncomeDenom",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveIncome",
        "$in.grossAnnualIncomeGbp",
        "$p.one"
      ]
    },
    {
      "id": "effectiveRateRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalAnnualRepayGbp",
        "$p.tenThousand",
        "$n.safeIncomeDenom"
      ]
    },
    {
      "id": "effectiveRateBps",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveIncome",
        "$n.effectiveRateRaw",
        "$n.zeroVal"
      ]
    }
  ],
  "outputs": [
    {
      "id": "totalAnnualRepayGbp",
      "ref": "$n.totalAnnualRepayGbp",
      "type": "money",
      "primary": true
    },
    {
      "id": "totalMonthlyRepayGbp",
      "ref": "$n.totalMonthlyRepayGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalWeeklyRepayGbp",
      "ref": "$n.totalWeeklyRepayGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "ugAnnualRepayGbp",
      "ref": "$n.ugAnnualRepayGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "ugMonthlyRepayGbp",
      "ref": "$n.ugMonthlyRepayGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "ugThresholdGbp",
      "ref": "$n.ugThresholdGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "ugExcessGbp",
      "ref": "$n.ugExcessGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "ugRatePct",
      "ref": "$n.ugRatePct",
      "type": "integer",
      "primary": false
    },
    {
      "id": "ugWriteOffYears",
      "ref": "$n.ugWriteOffYears",
      "type": "integer",
      "primary": false
    },
    {
      "id": "pgAnnualRepayGbp",
      "ref": "$n.pgAnnualRepayGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "pgMonthlyRepayGbp",
      "ref": "$n.pgMonthlyRepayGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "pgThresholdGbp",
      "ref": "$n.pgThresholdGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "pgExcessGbp",
      "ref": "$n.pgExcessGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "pgRatePct",
      "ref": "$n.pgRatePct",
      "type": "integer",
      "primary": false
    },
    {
      "id": "pgWriteOffYears",
      "ref": "$n.pgWriteOffYears",
      "type": "integer",
      "primary": false
    },
    {
      "id": "combinedMarginalRatePct",
      "ref": "$n.combinedMarginalRatePct",
      "type": "integer",
      "primary": false
    },
    {
      "id": "effectiveRateBps",
      "ref": "$n.effectiveRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "isConcurrentUgPg",
      "ref": "$n.isConcurrentUgPg",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));

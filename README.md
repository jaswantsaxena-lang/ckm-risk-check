# CKM Risk Check

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25026959.svg)](https://doi.org/10.5281/zenodo.25026959) [![Verify equations](https://github.com/jaswantsaxena-lang/ckm-risk-check/actions/workflows/verify.yml/badge.svg)](https://github.com/jaswantsaxena-lang/ckm-risk-check/actions/workflows/verify.yml)

**Live calculator:** https://jaswantsaxena-lang.github.io/ckm-risk-check/

A free, open-source calculator that puts cardiovascular and kidney risk side by side, using published equations only:

- **Heart, stroke and heart-failure risk.** The American Heart Association PREVENT equations give 10- and 30-year risk with the base, UACR, HbA1c and full models, including the October 2026 HbA1c correction. 10-year ASCVD risk is banded into the 2026 ACC/AHA dyslipidemia guideline tiers.
- **Urine albumin (UACR).** If UACR is missing, the calculator does not guess it. It says when guidelines call for the test and shows how results of 10, 30, 100 and 300 mg/g would change the heart-risk estimate.
- **Kidney.** The page shows the person's place on the KDIGO 2024 heat map. When eGFR is 15–59 and UACR is known, it gives the 4-variable Kidney Failure Risk Equation (North American calibration) with the KDIGO 2024 referral cues: 5-year risk of 3–5% or more, 2-year risk above 10%, eGFR below 30, and UACR above 300.

Everything runs in the browser. Nothing a user types is stored or sent. The page counts anonymous visits without cookies (GoatCounter).

> Educational tool for adults 30–79 without known cardiovascular disease. Not medical advice.

## Verification

`verification/test_engine.js` extracts the calculation code from `index.html` and checks it against:

1. The eight published test cases of the preventr R package v0.12.2 (base, UACR and HbA1c models, both sexes, 10 and 30 years).
2. 600 random reference profiles across all models (`verification/reference_cases.json`). The maximum absolute difference is below 1e-15.
3. The KFRE and CKD-EPI 2021 equations.

Run it with `node verification/test_engine.js`. The same check runs automatically on every change (GitHub Actions: *Verify equations*).

## Application to US adults (NHANES)

`analysis/CKM_Calculator_NHANES_Application.ipynb` applies the same equations to NHANES 2017–March 2020 and August 2021–August 2023, with survey weights and Taylor-linearized 95% CIs. Outputs are in `analysis/results/`. Headline results:

- **Population:** 6,918 adults aged 30–79 without cardiovascular disease, representing 117.9 million US adults.
- **Effect of adding the measured UACR to PREVENT:**
  - It moved **7.6%** of these adults to a different 10-year ASCVD risk tier.
  - Among adults with albuminuria (UACR ≥30 mg/g), **21.1%** moved up a tier and **7.0%** crossed the 5% threshold at which a statin is recommended.
- **Kidney referral:** among the 12.6 million adults with eGFR 15–59 and a UACR result, **1.8 million** had a 5-year KFRE of 3% or more. About **0.7 million** of them met neither of the usual referral rules (eGFR below 30 or UACR above 300).

## Repository layout

| Path | What it is |
|---|---|
| `index.html` | The calculator (single self-contained page) |
| `data/` | PREVENT coefficient tables used by the calculator |
| `verification/` | Reference cases and the test script |
| `analysis/` | NHANES notebook and its outputs |
| `CITATION.cff` | How to cite this software |

## References

1. Khan SS, et al. Development and validation of the American Heart Association's PREVENT equations. *Circulation*. 2024;149:430–449.
2. Tangri N, et al. Multinational assessment of accuracy of equations for predicting risk of kidney failure. *JAMA*. 2016;315:164–174.
3. Inker LA, et al. New creatinine- and cystatin C–based equations to estimate GFR without race. *N Engl J Med*. 2021;385:1737–1749.
4. KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD. *Kidney Int*. 2024;105(4S):S117–S314.
5. Mayer M. preventr: an implementation of the PREVENT and Pooled Cohort Equations. R package v0.12.2.

## Citation

Saxena JN. *CKM Risk Check: an open, browser-based calculator for cardiovascular-kidney-metabolic risk using the PREVENT equations and the Kidney Failure Risk Equation* (version 1.0.0) [software]. Zenodo; 2026. https://doi.org/10.5281/zenodo.25026960

- Version 1.0.0 DOI: [10.5281/zenodo.25026960](https://doi.org/10.5281/zenodo.25026960)
- All versions, which always resolves to the latest: [10.5281/zenodo.25026959](https://doi.org/10.5281/zenodo.25026959)

Machine-readable metadata is in `CITATION.cff`.

## License

MIT. See `LICENSE` and `THIRD_PARTY_NOTICES.md`.

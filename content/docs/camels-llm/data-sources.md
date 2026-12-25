---
title: "Data Sources"
weight: 3
description: "All six data pipelines, bank coverage, and the bank industry data quality problem."
summary: "All six data pipelines, bank coverage, and the bank industry data quality problem."
---

## Coverage Summary

*Updated 20 November 2026, when the last of the 60 banks cleared verification.*

The pipeline now has two layers of data:

1. **The verified metrics database** (current). It covers 60 banks, 804 filings
   (annual reports, 10-Ks and Pillar 3 reports) and fiscal years 2014–2025.
   Every bank has been through a full agent-driven re-verification pass. Each
   value was re-read on its own-year source page and checked against a
   ~50-metric dictionary. Each surviving gap is classified as either a
   structural gap (the metric does not exist under that bank's rulebook) or a
   confirmed missing value (it could exist, but the bank did not disclose it).
2. **Inference-time grounding** (benchmark index and peer roster). These are
   built from the layer above and injected into prompts. `test_analysis.py`
   reads verified values first and falls back to live regex extraction only
   where the database has nothing.

The original training-data track (JSONL pairs for QLoRA) is legacy. See the
[Fine-Tuning Retrospective](../fine-tuning-retrospective/).

| | |
|---|---|
| Banks | 60 |
| Filings | 804 (335 10-K, 271 annual report, 198 Pillar 3) |
| Fiscal years | 2014–2025 (most banks 2016–2025) |
| Metric keys | 50 (CAMELS core and supplementary) |
| Values found | 22,306 current values, 21,163 of them at the highest verification level |
| Documented gaps | 11,887 (9,319 structural, 2,568 confirmed missing) |
| Superseded history | 38,409 older rows kept. Nothing is overwritten: each correction inserts a new row and points the old one at it |

| Region | Currency | Banks |
|--------|----------|-------|
| US | USD | 34: JPMorgan Chase, Bank of America, Citigroup, Wells Fargo, Goldman Sachs, Morgan Stanley, U.S. Bancorp, PNC, Capital One, Charles Schwab, BNY Mellon, State Street, Northern Trust, American Express, Discover, Synchrony, Ally, Citizens, Fifth Third, KeyCorp, Regions, M&T, Huntington, Comerica, Zions, Popular, First Citizens, Webster, Wintrust, Pinnacle, Cullen/Frost, Hancock Whitney, Atlantic Union, Independent Bank Group |
| EU | EUR | 10: BNP Paribas, Société Générale, Deutsche Bank, Commerzbank, ING, ABN AMRO, de Volksbank, Santander, UniCredit, Intesa Sanpaolo |
| UK | GBP / USD | 4: Lloyds, Barclays, NatWest, HSBC (reports in USD) |
| CA | CAD | 5: RBC, TD, Scotiabank, BMO, CIBC |
| AU | AUD | 4: CBA, Westpac, NAB, ANZ |
| JP | JPY | 2: MUFG, SMFG |
| CH | USD | 1: UBS |

The same metric is defined under different rulebooks: US GAAP (CECL and
incurred loss), IFRS 9 / AASB 9, Basel III as implemented by the Fed, PRA,
ECB, APRA, OSFI and JFSA. The database records which regime applies to each
bank-year, so a gap caused by the rulebook is never confused with a missing
disclosure. The posts [One Metric, Three Rulebooks](/blog/comp-science/one-metric-three-rulebooks/)
and [No Two Banks Say It the Same Way](/blog/comp-science/no-two-banks-say-it-the-same-way/)
explain why this matters.

---

## Annual Reports

SEC EDGAR has every 10-K filing for every listed US bank going back decades,
in machine-readable HTML. The downloader pulls these automatically by CIK
number. UK, EU, Australian and Canadian banks are messier — IR pages with
inconsistent formats, date-stamped filenames that change every year, some
banks blocking automated downloads entirely (HTTP 403), others requiring
JavaScript to render the page before the PDF link appears.

Every major bank required its own bespoke URL pattern. HSBC uses date-stamped
filenames reflecting the results announcement day, not the reporting period
(`250227-annual-report-and-accounts-2024.pdf`). Deutsche Bank stores each
year's report in the following year's folder. NatWest changes the Pillar 3
filename every single year with no discernible pattern. ABN AMRO migrated
their document hosting to a third-party CDN mid-series. These are not edge
cases. This is the norm.

---

## Pillar 3 Reports

The richest source of regulatory capital data. Published alongside annual
reports but in a mix of formats — some banks PDF only, some Excel only, some
both. The Excel files vary enormously in structure, sheet naming, column
layout and unit conventions from bank to bank and year to year within the same
bank. A CET1 ratio that appears as `13.50` in one bank's workbook appears as
`0.1350` in another's and `1350` (basis points) in a third. There is no
standard schema.

Extracting data from PDFs is inherently unreliable. PDF is a presentation
format, not a data format. Tables are reconstructed by layout engines that
make assumptions about column boundaries and row associations that frequently
produce incorrect results — particularly in the dense regulatory capital
tables Pillar 3 reports contain. **Any pipeline that relies on PDF table
extraction for quantitative data must be treated as producing approximate
outputs requiring human validation. This system is no exception.**

---

## EBA Transparency Exercise

The European Banking Authority publishes standardised capital, asset quality,
profitability and liquidity data for 156+ EU/EEA banks every year as a
downloadable CSV. Free, no registration, consistent schema, machine-readable.
This is what good bank data looks like.

The contrast with manually parsed annual report PDFs is stark. The EBA data
takes minutes to download and process. The annual reports take days of URL
hunting, format normalisation, rename scripting, and extraction debugging.
The data content is broadly similar. The accessibility difference is entirely
a function of how the data is published.

---

## FDIC Call Reports

Every US bank files quarterly with the FDIC. They have a public REST API at
`banks.data.fdic.gov`. Top 100 banks by assets, annual periods. The API
documentation has some inconsistencies — several field names in the docs
don't match the actual API response. Once working, it is reliable structured
data.

---

## Rating Agency Methodology

All freely available with registration where required:

| Source | Documents | Content |
|--------|-----------|---------|
| Basel Committee (BIS) | 9 | Capital, LCR, NSFR, leverage, IRRBB, output floor |
| OCC Comptroller's Handbook | 7 | Capital, earnings, liquidity, sensitivity, asset quality |
| EBA Guidelines | 3 | SREP, NPL management, liquidity stress |
| Federal Reserve | 2 | DFAST 2023 + 2024 stress test results |
| IMF | 5 | FSAP technical notes — UK, US, Germany, France, Euro Area |
| PRA | 2 | UK supervisory approach, ICAAP guidance |
| OSFI | 2 | B-20 mortgage underwriting, B-15 model risk (Canada) |
| APRA | 1 | APS 110 Capital Adequacy (Australia) |
| Fitch | 1 | Banks Rating Criteria (free registration) |
| S&P | 1 | Financial Institutions Rating Criteria (free registration) |
| DBRS Morningstar | 1 | Global Banks methodology |

---

## Real Analyst Credit Papers

The gold standard. Real S&P RatingsDirect, Moody's Credit Opinion and Fitch
Rating Report PDFs dropped into `credit_reports/` are extracted automatically.
Banks currently covered: Lloyds Banking Group, Barclays, Deutsche Bank,
Standard Chartered, Santander UK, Citigroup.

Most institutional credit research is paywalled ($500–2,000 per report from
the agencies). What is available freely tends to be older reports, publicly
disclosed rating actions, or reports published by banks on their own IR
pages. If you have access to current research through a Bloomberg or
Refinitiv terminal, adding more papers to `credit_reports/` is the single
highest-leverage improvement you can make.

---

## Benchmark Index — How It's Built

`scripts/build_benchmark_index.py` walks all processed financial data
(annual reports, EBA CSV, FDIC API records) and computes population statistics
for each metric:

- Mean, median
- p10, p25, p75, p90
- Decile breakpoints (10 thresholds covering 0–100th percentile)
- Sample size

Two distributions per metric:
- **all** — every year in the dataset
- **recent** — last 3 years only

Plus regional breakdowns for UK, EU, US, AU, CA where the sample shares a
currency.

The output is `processed/benchmark_index.json`. At inference, `test_analysis.py`
loads it and computes the decile for each extracted subject-bank metric before
calling the LLM.

---

## Peer Roster — How It's Built

`scripts/build_peer_roster.py` walks `processed/financials/*.json` (the
extracted JSONs from each annual report), identifies each bank by filename
prefix, extracts the latest year's metrics, applies sanity filters, and
saves:

```json
{
  "Lloyds Banking Group": {
    "region": "UK", "currency": "GBP", "year": 2025,
    "metrics": {"cet1_ratio": 14.0, "leverage_ratio": 5.4, "rote": 22.1, ...}
  }
}
```

Sanity filters reject obviously-wrong extractions:
- ROA > 5% (rejects "ROA 2025.0" from year-leakage)
- Tier 1 ratio < 5% (rejects regex misfires)
- LCR < 80% or > 250% (out-of-range)
- ... etc

These are extractor bugs that should be fixed at source eventually, but
filtering them out of the roster prevents bad values reaching the prompt.

At inference, `test_analysis.py` loads the roster, identifies the subject bank,
finds same-region peers (UK peers for UK bank — same region always ranks above
cross-region regardless of metric coverage), and injects 3–5 peer banks'
relevant metrics into each section prompt.

---

## The Industry Data Quality Problem

Building this pipeline reveals a genuine gap between what the regulatory
framework requires banks to disclose and the practical accessibility of that
data.

The gap is not in the content — banks do disclose what they are required to
disclose. The gap is entirely in machine-readability. A CET1 ratio is
disclosed in every Pillar 3 report. Getting it into a machine-readable form
requires: finding the IR page, navigating past JavaScript, downloading a PDF,
running a layout engine to reconstruct the table, heuristically identifying
the correct row and column, normalising the units, and validating that the
number makes sense. This process fails often enough that human review is
required for any quantitative use.

**What good would look like:** The EBA transparency exercise demonstrates
the model. 156 banks, consistent schema, annual cadence, free CSV download,
no registration. Extending this to Pillar 3 disclosures at the individual
bank level — a standardised Apache Parquet or JSON schema for the key
quantitative tables, with stable URLs and open download permissions — would
eliminate the extraction problem entirely.

The LEI (Legal Entity Identifier) is already a global standard for bank
identification. Using it as the primary key in filenames and URLs
(`<LEI>_pillar3_<YYYY>.pdf`) would make discovery trivial. The regulatory
framework already mandates the disclosure. The only missing piece is the
format and delivery convention. The EBA, FDIC and Federal Reserve have
shown the way. The industry should follow.

---

[Back to CAMELS LLM docs](/docs/camels-llm/) | [How It Works](../how-it-works/) | [Main blog post](/blog/comp-science/llm-credit-paper-generator/)

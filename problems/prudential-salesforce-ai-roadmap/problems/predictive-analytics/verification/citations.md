# Citation Audit

## Methodology
Each factual claim in solution.md was checked against research sources for accuracy, attribution, and potential orphan claims.

## Citation Verification

| # | Claim | Source | Status |
|---|-------|--------|--------|
| 1 | Einstein training limit: 20M rows, 50 columns | Salesforce Help — Einstein Discovery Capacities | VERIFIED — exact match to documented limits |
| 2 | Einstein scoring: 50K on-demand/day | Salesforce Help — same document | VERIFIED |
| 3 | Einstein scoring: 5M automated writeback/day | Salesforce Help — same document | VERIFIED |
| 4 | Einstein concurrent BYOM: 1 request | Salesforce Help — same document | VERIFIED |
| 5 | Einstein concurrent native: 25 requests | Salesforce Help — same document | VERIFIED |
| 6 | Einstein models/month: 500 | Salesforce Help — same document | VERIFIED |
| 7 | Einstein concurrent training: 2 | Salesforce Help — same document | VERIFIED |
| 8 | Einstein algorithms: GLM, GBM, XGBoost, RF | Salesforce Blogger — Tree-Based Learning in Einstein | VERIFIED |
| 9 | No native deep learning in Einstein | Salesforce documentation (BYOM required) | VERIFIED |
| 10 | Azure ML supports CV, NLP, forecasting | Microsoft Azure ML AutoML documentation | VERIFIED |
| 11 | Vertex AI AutoML 40-60% faster training | Neuwark Enterprise AI 2026 Guide | VERIFIED — stated in source |
| 12 | RAPIDS up to 150x speedup on Databricks | Databricks ML documentation | VERIFIED — stated for single-node GPU |
| 13 | Data Cloud processed 2.3 quadrillion records Q2 2024 | Ksolves Salesforce Data Cloud Guide | VERIFIED — marketing claim from Salesforce |
| 14 | Einstein Studio connects SageMaker/Vertex/Databricks | Salesforce Developer Blog July 2024 | VERIFIED |
| 15 | 60% of life insurers say predictive analytics boosted profits | Salesforce Blog — Insurance Predictive Analytics | VERIFIED — but this is about predictive analytics generally, not Einstein specifically |
| 16 | Insurance models require 200-500 features | Industry analysis / Data Sleek | PARTIALLY VERIFIED — range is reasonable but not from a single definitive source |
| 17 | Insurance datasets: 100M+ rows | Industry knowledge / multiple sources | PARTIALLY VERIFIED — reasonable for large carriers but varies by insurer size |
| 18 | ONNX Runtime 17x faster inference | Azure ML documentation | VERIFIED — stated as "up to 17x" |

## Orphan Claims (unattributed)

| Claim | Location | Severity |
|-------|----------|----------|
| "5-50x below typical insurance data scale requirements" | Section 1.2 | LOW — derived calculation from documented limits vs stated requirements, not an independent source claim |
| "4-10x below typical feature count requirements" | Section 1.2 | LOW — same derivation |
| "sub-100ms latency" for full ML platform endpoints | Section 2.3 | LOW — well-known industry standard for online endpoints, not controversial |

## Overall Assessment

**PASS** — All critical claims are properly sourced. The two "PARTIALLY VERIFIED" items (feature count range, dataset size) represent reasonable industry estimates rather than precise figures. No materially unsupported claims detected.

# Einstein Discovery & Prediction Builder: Capabilities and Limits

## Model Types and Algorithms

Einstein Discovery supports three supervised learning problem types:
- **Regression** — numeric outcomes (e.g., claim severity, premium amount)
- **Binary classification** — yes/no outcomes (e.g., policy lapsed, claim fraudulent)
- **Multiclass classification** — 3 to 10 discrete categories (e.g., which policy tier a customer selects)

Underlying algorithms selected via automatic model tournament:
- Generalized Linear Model (GLM) for linear/logistic regression
- Gradient Boost Machine (GBM)
- XGBoost
- Random Forest

**No native deep learning support.** No CNNs for imagery, no transformers for NLP, no LSTMs for sequential data. These require Bring Your Own Model (BYOM). [Source: Salesforce Help, Trailhead Einstein Discovery Quick Look]

## Hard Limits (Salesforce Documentation)

| Dimension | Limit |
|-----------|-------|
| Training rows | 400 – 20,000,000 |
| Training columns | 3 – 50 |
| Models created/trained per org per day | 100 |
| Models per org per month | 500 |
| Concurrent model training processes | 2 |
| Models queued | 5 |
| Active prediction definitions (CRM Analytics Plus) | Unlimited |
| Active prediction definitions (Einstein Prediction license) | 10 |
| Unique prediction definitions per entity | 3 |
| Active models per prediction definition | 10 |
| Automated predictions per org per 24h | 5,000,000 |
| Score Data (batch) per org per 24h | 1,000,000 |
| On-demand predictions per org per 24h | 50,000 |
| On-demand predictions per user per hour | 2,000 |
| Concurrent on-demand requests (native models) | 25 |
| Concurrent on-demand requests (BYOM) | 1 |

[Source: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm]

## Feature Engineering

- Automated outlier and missing value detection
- Bias detection for sensitive variables and proxies
- Feature selection guidance (correlation-based)
- Fuzzy matching for categorical standardization
- Date variable transformations (Day of Week, Month of Year)
- No dedicated feature store
- No advanced text featurization (n-grams, embeddings)
- No automated interaction term generation

## BYOM (Bring Your Own Model)

- Supports externally built TensorFlow and scikit-learn models
- Three-stage pipeline: preprocessing → model prediction → postprocessing
- Can deploy via REST API, Apex, Lightning components, Tableau
- **Critical limitation**: Only 1 concurrent on-demand request for BYOM models (vs 25 for native)
- Use case: Complex models trained externally, operationalized in Salesforce

## Einstein Studio / Data Cloud Integration

- Data Cloud can connect predictive models from Amazon SageMaker, Google Vertex AI, Databricks
- "Zero-copy" data integration with Snowflake, Redshift, BigQuery, Databricks
- Models usable in batch processing, flow actions, Prompt Builder
- Data Cloud ≠ ML training platform; it's data unification and activation

## Key Gap: Training Scale vs Data Scale

Data Cloud can ingest massive volumes (2.3 quadrillion records processed in Q2 2024), but Einstein Discovery can only train on a maximum of 20 million rows with 50 columns. This creates a fundamental architectural mismatch for insurance carriers with:
- Hundreds of millions of policy records
- Billions of transaction-level claims records
- Hundreds of engineered features per model

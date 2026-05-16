---
tool: concatenate_files
date: 2026-05-16
parts:
  - research/einstein-capabilities-and-limits.md
  - research/ml-platform-comparison.md
  - research/insurance-predictive-requirements.md
  - research/verdict-and-architecture.md
---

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


# Azure ML, Databricks, and Vertex AI: Comparative Capabilities

## Platform Positioning

| Platform | Best For | Key Strength |
|----------|----------|--------------|
| Azure Machine Learning | Microsoft-ecosystem enterprises | Full ML lifecycle, AutoML + frameworks, ONNX optimization |
| Databricks | Data engineering + ML teams | Unified lakehouse, Spark-native, MLflow, multi-cloud |
| Google Vertex AI | ML/MLOps-intensive workloads | AutoML (40-60% faster training), BigQuery integration, TPUs |

[Source: Neuwark 2026 Guide, TechTarget 2026, Datatori comparison]

## Model Types Supported

All three platforms support:
- Classification (binary, multiclass)
- Regression
- Time-series forecasting
- Computer vision (image classification, object detection)
- NLP (text classification, NER, transformers)
- Deep learning (PyTorch, TensorFlow, JAX)
- Custom architectures (any Python-expressible model)
- Ensemble methods (stacking, boosting, bagging)

### Platform-Specific Strengths
- **Azure ML**: ONNX Runtime (17x faster inference), AutoML ensembles, integration with Power BI/Fabric
- **Databricks**: Integrated Spark for distributed processing, GPU-accelerated feature engineering (RAPIDS: up to 150x speedup), MLflow model tracking, Mosaic AI for foundation models
- **Vertex AI**: TabNet (interpretable attention-based), TiDE/TFT for time-series, Earth Engine integration for geospatial/climate, Gemini foundation models

## Scalability Comparison

| Dimension | Einstein Discovery | Azure ML | Databricks | Vertex AI |
|-----------|-------------------|----------|------------|-----------|
| Max training rows | 20M | Petabyte-scale | Petabyte-scale (Spark) | Multi-terabyte |
| Max features/columns | 50 | Hundreds-thousands | Unlimited (Spark) | 1,000+ |
| Concurrent training | 2 | Hundreds of compute nodes | Cluster-based (thousands of nodes) | Custom clusters (CPU/GPU/TPU) |
| Model registry | 500/month | Unlimited | Unlimited (MLflow) | Unlimited |
| Real-time scoring | 50,000/day on-demand | Autoscaling endpoints, sub-100ms | Serverless model serving | Online prediction endpoints |
| Batch scoring | 5M/day automated | Batch endpoints, unlimited | Spark-based batch inference | Batch prediction jobs |

## Feature Engineering

| Capability | Einstein | Azure ML | Databricks | Vertex AI |
|------------|----------|----------|------------|-----------|
| Feature store | No | Via integrations | Yes (Unity Catalog) | Yes (Feature Store) |
| Automated featurization | Basic (outliers, missing) | Aggressive (DateTime, text n-grams, encoding) | Via AutoML notebooks | AutoML pipeline step |
| Streaming features | No | Via Event Hubs | Via Spark Streaming | Yes (ms-latency) |
| GPU-accelerated | No | Yes | Yes (RAPIDS) | Yes (TPUs) |
| Text/NLP features | No | Yes (n-grams, embeddings) | Yes (LLM-based) | Yes (embeddings) |

## Academic Benchmarks (Luleå University Thesis, 2024)

Customer churn prediction comparison:
- AWS SageMaker: highest accuracy
- GCP Vertex AI: best AUC (discriminatory power)
- Azure ML: balanced performance (accuracy + AUC)
- Databricks: good metrics + notebook generation for expert customization

## Cost and Operations

- **Azure ML**: Fits long-term enterprise use; costly features at small scale
- **Databricks**: Multi-cloud flexibility; strongest for teams already invested in data engineering
- **Vertex AI**: Targets AI/ML workloads; sustained-use discounts; AutoML reduces time-to-model

[Sources: IEEE Computer Society 2026, Flexera 2026, Whizlabs 2026]


# Insurance Predictive Analytics: Requirements and Use Cases

## Core Use Cases and Technical Requirements

### 1. Underwriting Risk Assessment
- **Data**: Structured policy data + geospatial + climate + property imagery + IoT/telematics
- **Models**: GLMs (regulatory acceptance), gradient boosting (performance), deep learning (imagery)
- **Scale**: Millions of policy records, hundreds of features, 5-10 year training windows
- **Latency**: Near-real-time for instant quote; batch for portfolio pricing
- **Interpretability**: Critical — must explain to regulators and policyholders
- **Platform fit**: Requires open ML platforms for full model sophistication; Einstein insufficient for imagery/climate models

### 2. Claims Prediction and Fraud Detection
- **Data**: Real-time FNOL events, unstructured documents (adjuster reports), behavioral signals, historical claims
- **Models**: XGBoost/LightGBM for structured claims, NLP for document analysis, anomaly detection
- **Scale**: Billions of transaction-level records, high-frequency event streams
- **Latency**: Real-time triage (sub-second); batch for reserving
- **Key challenge**: Balancing false positives with detection rates under regulatory scrutiny
- **Platform fit**: Einstein can handle simple binary fraud flags; complex multi-signal detection needs full ML platforms

### 3. Customer Lifetime Value (CLV)
- **Data**: Long time horizons of transactional, interactional, and satisfaction data
- **Models**: Survival models, regression, sequence models for temporal patterns
- **Scale**: Full customer base with multi-year histories
- **Latency**: Batch (recalculated periodically)
- **Platform fit**: Einstein can model simple CLV on CRM data; sophisticated CLV with external enrichment needs more

### 4. Churn/Lapse Propensity
- **Data**: Interaction frequency, service contacts, policy activity, payment behavior, life events
- **Models**: Binary classification (gradient boosting dominant), survival analysis
- **Scale**: Full book of business
- **Latency**: Daily/weekly batch; some real-time triggers
- **Platform fit**: Einstein's strongest insurance use case — primarily CRM-native data, binary outcome

### 5. Next-Best-Action / Hyper-Personalization
- **Data**: Customer 360, product catalog, interaction history, channel preferences
- **Models**: Multi-armed bandits, reinforcement learning, recommendation engines
- **Scale**: Real-time per-interaction decisioning at scale
- **Latency**: Sub-second
- **Platform fit**: Salesforce Einstein Decisions + Marketing Cloud personalization; Data Cloud feeds signals

## Insurance-Specific Constraints

### Regulatory Requirements
- Model interpretability/explainability mandatory for pricing and underwriting
- Bias detection and fairness testing required
- Audit trails for model decisions
- GLMs often preferred by regulators despite lower predictive power

### Data Complexity
- Insurance portfolios: millions to hundreds of millions of policies
- Claims databases: billions of transaction-level records
- Feature sets: hundreds to thousands of engineered features
- External data integration: weather, economic, demographic, geospatial, IoT
- Unstructured: adjuster notes, medical records, policy documents, images

### Model Governance
- Model validation frameworks (SR 11-7 equivalent for insurers)
- Champion/challenger testing
- Ongoing monitoring for drift and degradation
- Documentation requirements (model cards, risk assessments)

[Sources: Data Sleek insurance analytics, Perplexity research, Salesforce AI in Insurance]

## Evidence: Einstein in Insurance

### What Einstein IS Used For (documented)
- Lead scoring and sales pipeline prioritization
- Cross-sell/upsell recommendation on CRM data
- Renewal propensity prediction
- Agent productivity (next-best-action in service workflows)
- Simple claims triage and fraud flagging
- Campaign optimization in Marketing Cloud

### What Einstein is NOT Used For (no evidence found)
- Core actuarial pricing models
- Sophisticated underwriting risk models combining external data
- Reserve estimation and capital modeling
- Property-level catastrophe modeling
- Telematics-based dynamic pricing
- Deep learning on unstructured claims documents at scale

### Case Studies Found
- **InterWest (brokerage)**: CRM Analytics for upsell/cross-sell identification
- **U.S. insurer (unnamed via Agentforce)**: 40% reduction in claims processing time
- **Salesforce stat**: 60% of life insurers say predictive analytics boosted profits
- **Salesforce stat**: "increase underwriting accuracy by 50%" (Agentforce marketing claim)

**No independent benchmarks comparing Einstein Discovery model performance to Azure ML/Databricks/Vertex AI on insurance datasets were found.**


# Verdict: Platform Assessment and Architectural Implications

## Summary Assessment

| Dimension | Einstein Discovery | Full ML Platforms (Azure/Databricks/Vertex) |
|-----------|-------------------|---------------------------------------------|
| Model sophistication | Moderate (tree ensembles, GLM) | High (any algorithm, deep learning, custom) |
| Feature engineering | Basic (50 column limit, no feature store) | Advanced (unlimited features, streaming, GPU) |
| Training scale | 20M rows max | Petabyte-scale |
| Scoring throughput | 5M/day batch; 50K/day on-demand | Effectively unlimited with autoscaling |
| Insurance-grade models | CRM-adjacent only (churn, upsell, NBA) | Full spectrum (underwriting, claims, pricing, CAT) |
| Ease of use | No-code, business-user accessible | Requires data science expertise |
| CRM integration | Native (predictions on records, flows, pages) | Requires API/BYOM integration |
| Interpretability | Built-in (insights, improvements, model cards) | Requires SHAP/LIME tooling |
| Governance | Basic (bias detection, model cards) | Full MLOps (registry, monitoring, drift detection) |

## Verdict by Use Case (Prudential Priority Mapping)

### Use Case 1: Hyper-Personalized Product Offering
- **Requirement**: Multi-signal recommendation engine, real-time decisioning
- **Einstein fit**: Partial — Einstein Decisions/NBA can handle simpler recommendations on CRM data
- **Gap**: Complex multi-armed bandits, reinforcement learning, rich feature sets beyond 50 columns
- **Verdict**: Einstein adequate for basic NBA; sophisticated personalization needs external models fed via BYOM

### Use Case 7: Value-Based Segmentation
- **Requirement**: CLV modeling, behavioral clustering, dynamic segment creation
- **Einstein fit**: Partial — Data Cloud segmentation + Einstein Discovery for simple CLV
- **Gap**: Sophisticated survival models, feature engineering across hundreds of variables
- **Verdict**: Einstein + Data Cloud adequate for marketing-grade segmentation; actuarial-grade CLV needs external

### Use Case 12: Pre-Sales Intelligence / Next-Best-Action
- **Requirement**: Real-time scoring, context-aware recommendations, agent workflow integration
- **Einstein fit**: Strong — this is Einstein's sweet spot (Prediction Builder + NBA + Agentforce)
- **Gap**: Scoring throughput limits (50K on-demand/day) could constrain high-volume operations
- **Verdict**: Einstein competitive for CRM-integrated NBA; monitor throughput constraints

## Architectural Recommendation Pattern

The dominant architectural pattern for advanced insurance organizations:

```
┌─────────────────────────────────────────────────┐
│  MODEL DEVELOPMENT (Azure ML / Databricks)       │
│  - Complex underwriting, claims, pricing models  │
│  - Deep learning, 100s of features              │
│  - Training on full data lake (petabyte-scale)  │
└──────────────────────┬──────────────────────────┘
                       │ Model export / API
                       ▼
┌─────────────────────────────────────────────────┐
│  SALESFORCE (Einstein + Data Cloud)              │
│  - Score consumption via BYOM or Einstein Studio │
│  - Simple CRM-native models (churn, NBA)        │
│  - Engagement layer (predictions on records)    │
│  - Data unification and activation              │
└─────────────────────────────────────────────────┘
```

## Key Evidence Points

1. **Einstein's 20M row / 50 column training limit** is materially below insurance requirements (hundreds of millions of records, hundreds of features) [Salesforce Help]
2. **No native deep learning** means Einstein cannot handle imagery, NLP, or sequential models required for modern underwriting [Salesforce documentation]
3. **BYOM concurrency of 1** creates a bottleneck for real-time scoring of external models [Salesforce Help]
4. **No independent benchmarks** demonstrate Einstein competing with Azure ML/Databricks/Vertex AI on insurance-grade model performance
5. **Salesforce's own architecture** (Data Cloud + Einstein Studio BYOM from SageMaker/Vertex/Databricks) implicitly acknowledges that complex ML should live on external platforms
6. **Einstein IS competitive** for CRM-adjacent predictions: churn, renewal, upsell, next-best-action — where data lives in Salesforce and models need native workflow integration

## Implications for Prudential

Einstein Discovery is **not best-in-class** for predictive analytics in the insurance context. It is:
- **Inferior** for core actuarial and underwriting models (data scale, algorithm flexibility, feature engineering)
- **Competitive** for CRM-native engagement models (churn, NBA, upsell on Salesforce data)
- **Complementary** when used as an engagement/activation layer consuming scores from external ML platforms

The hypothesis H1 ("Salesforce is NOT best-in-class for predictive analytics") is **supported** by evidence. However, this does not necessarily mean Salesforce should be replaced — rather, it should be positioned correctly in a layered architecture where it handles CRM-adjacent predictions and score consumption, while Azure ML or Databricks handles sophisticated insurance-grade modeling.

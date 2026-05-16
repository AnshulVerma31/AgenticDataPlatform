---
tool: concatenate_files
date: 2026-05-16
parts:
  - proposals/plan.md
  - proposals/proposal-A.md
  - proposals/proposal-B.md
  - proposals/proposal-C.md
---

# Proposal Plan

## Evidence Synthesis

The research establishes clear findings across all dimensions:

1. **Einstein's hard limits** are materially constraining for insurance-grade models: 20M rows, 50 columns, 2 concurrent training processes, and 50K on-demand predictions/day
2. **Algorithm breadth** is adequate for tabular problems (GLM, GBM, XGBoost, Random Forest) but lacks deep learning, custom architectures, and advanced time-series methods
3. **Full ML platforms** (Azure ML, Databricks, Vertex AI) offer petabyte-scale training, unlimited features, full framework support, and production-grade MLOps
4. **Insurance requirements** include hundreds of features, billions of records, deep learning for unstructured data, and strict model governance — exceeding Einstein's ceiling
5. **Einstein IS competitive** for CRM-adjacent use cases: churn, NBA, upsell — where data lives in Salesforce and binary/simple models suffice
6. **Salesforce's own architecture** (BYOM, Einstein Studio connecting to SageMaker/Vertex/Databricks) implicitly acknowledges external ML is needed for complex models

## Surprising Findings

- Einstein Discovery uses the same gradient boosting algorithms (XGBoost, GBM) as full ML platforms — the algorithm gap is less about quality and more about scale and flexibility
- Data Cloud processes 2.3 quadrillion records but Einstein Discovery can only train on 20M — a 100-million-fold gap between ingestion and training capacity
- BYOM supports only 1 concurrent on-demand request vs 25 for native models — making real-time external model scoring nearly impractical at scale
- No independent benchmarks exist comparing Einstein model accuracy to Azure ML/Databricks/Vertex on equivalent insurance datasets
- Salesforce explicitly markets Data Cloud + Einstein Studio as connecting to external ML platforms — they don't claim Einstein replaces full ML

## Creative Exploration

- Could Prudential use Einstein Discovery as a "model distillation" layer — training simple CRM models that approximate complex external model outputs?
- The BYOM limitation (1 concurrent request) could be mitigated by pre-scoring in batch and writing scores to Salesforce fields rather than real-time inference
- Data Cloud's zero-copy integration with Databricks/Snowflake means features computed externally can feed both external training and Salesforce activation without duplication

## Directions

### Direction A: Layered Architecture (Einstein as Engagement Layer)
- **Category**: Architectural recommendation
- **Core thesis**: Einstein is materially inferior for core predictive analytics but serves as an effective engagement/activation layer consuming scores from external platforms
- **Key argument**: Position Salesforce correctly — not as the ML platform but as the decisioning and workflow layer that operationalizes predictions from Azure ML/Databricks

### Direction B: Capability-Matched Allocation (Right Tool, Right Job)
- **Category**: Capability-based assessment
- **Core thesis**: Map each Prudential use case to the platform whose capabilities best match requirements, resulting in Einstein handling CRM-native predictions and external platforms handling insurance-grade models
- **Key argument**: Not all use cases require full ML platform sophistication — Einstein can adequately serve 30-40% of Prudential's predictive needs (churn, NBA, simple segmentation) while external platforms handle the rest

### Direction C: Einstein as Competitive Constraint (Best-in-Class Failure)
- **Category**: Strategic verdict
- **Core thesis**: Einstein categorically fails the "best-in-class" test for predictive analytics, and Prudential must invest in complementary ML infrastructure regardless of Salesforce retention
- **Key argument**: The 20M row/50 column limit alone disqualifies Einstein for insurance-grade modeling; no workaround changes this fundamental constraint


# Proposal A: Layered Architecture (Einstein as Engagement Layer)

## Core Thesis

Einstein Discovery is materially inferior to Azure ML, Databricks, and Vertex AI for core insurance predictive analytics, but it serves as an effective engagement and activation layer that operationalizes predictions from external platforms within CRM workflows. The correct architectural answer is not "replace Salesforce" but "position Salesforce correctly" — as the decisioning and workflow layer, not the ML training platform.

## Argument Structure

### 1. Einstein's Predictive Ceiling is Real but Narrow

Einstein Discovery's limitations are structural, not fixable through configuration:
- **20M row training limit** vs. insurance datasets with hundreds of millions of records [Salesforce Help: Einstein Discovery Capacities]
- **50 column maximum** vs. insurance models requiring hundreds of engineered features [Salesforce Help]
- **No deep learning** for imagery (property damage), NLP (claim notes), or sequential data (telematics) [Salesforce documentation]
- **2 concurrent training processes** vs. enterprise need for continuous retraining across dozens of models [Salesforce Help]

These limits are not bugs — they reflect Einstein's design as a business-user-accessible AutoML tool, not an enterprise ML platform.

### 2. Einstein's Engagement Value is Substantial

Where Einstein excels is precisely where full ML platforms are weakest — operationalizing predictions within business workflows:
- Native predictions on Lightning record pages, flows, and Experience Cloud
- Automated prediction writeback (5M predictions/day) refreshing scores without integration overhead
- Natural-language explanations of predictions for non-technical users (agents, underwriters)
- Built-in bias detection and model cards for governance-lite use cases
- Seamless integration with Next-Best-Action, Agentforce, and Marketing Cloud personalization

### 3. The Layered Architecture Pattern

```
LAYER 1: ML Training & Feature Engineering
├── Azure ML or Databricks (Prudential's existing cloud)
├── Full algorithm flexibility (DL, ensembles, custom)
├── Petabyte-scale training data
├── Hundreds of features per model
└── MLOps: registry, monitoring, drift detection

LAYER 2: Score Integration
├── Einstein Studio BYOM (connect SageMaker/Vertex/Databricks models)
├── Data Cloud zero-copy (features from external lakes)
├── Batch scoring with writeback to Salesforce fields
└── API-based real-time scoring for critical paths

LAYER 3: Engagement & Activation (Salesforce)
├── Einstein Discovery for simple CRM-native models (churn, NBA)
├── Prediction Builder for admin-defined record-level scores
├── Next-Best-Action engine consuming external scores
├── Agentforce for agent-facing prediction surfacing
└── Marketing Cloud activation on segments + scores
```

### 4. Evidence Supporting This Pattern

- Salesforce's own Einstein Studio documentation explicitly shows connecting models from SageMaker, Vertex AI, and Databricks — acknowledging external ML is the expected pattern for complex models [developer.salesforce.com]
- Data Cloud's "zero-copy" integration with Snowflake, Redshift, BigQuery, and Databricks enables feature sharing without data duplication [Salesforce Agentforce documentation]
- The BYOM pathway, despite its 1-concurrent-request limitation, supports batch scoring jobs and Async Apex without the same constraint [Salesforce Help]
- Industry analysts (Neuwark 2026, TechTarget 2026) position Salesforce as a CRM/engagement platform, not an ML platform, while Azure ML and Databricks are classified as predictive analytics platforms

## Implications for Prudential

1. **Verdict**: H1 is supported — Einstein is NOT best-in-class for predictive analytics
2. **But**: This doesn't require abandoning Salesforce; it requires correct positioning
3. **Investment needed**: Azure ML or Databricks for core insurance models + integration layer to Salesforce
4. **Einstein's role**: CRM-native predictions (churn, renewal, upsell, NBA) + score consumption layer
5. **Priority use cases**: Hyper-personalized offering and NBA can be served through this layered approach; complex segmentation models train externally and activate via Data Cloud

## Risks and Mitigations

| Risk | Mitigation |
|------|-----------|
| BYOM 1-concurrent-request limit blocks real-time scoring | Use batch pre-scoring with automated writeback (5M/day capacity) |
| Dual-platform complexity increases operational cost | Standardize on one external ML platform; use Data Cloud as integration hub |
| Einstein model quality untested vs. external models | Run champion/challenger: Einstein churn model vs. Databricks churn model on same data |
| Salesforce licensing cost for both Einstein + external ML | Quantify Einstein's engagement value separately from its ML value |


# Proposal B: Capability-Matched Allocation (Right Tool, Right Job)

## Core Thesis

Not all of Prudential's predictive analytics needs require full ML platform sophistication. By mapping each use case to specific technical requirements and matching those to platform capabilities, Einstein can adequately serve 30-40% of Prudential's predictive needs while external platforms handle the remainder. The key is a rigorous capability-matching framework that prevents both over-engineering (using Databricks for simple churn) and under-engineering (forcing complex underwriting into Einstein).

## Argument Structure

### 1. Use Case Capability Requirements Matrix

| Use Case | Data Scale | Features Needed | Algorithm Needs | Latency | Interpretability | Einstein Fit |
|----------|-----------|-----------------|-----------------|---------|------------------|-------------|
| Churn/lapse prediction | <20M rows | 20-40 CRM fields | Binary classification (GBM/XGBoost) | Daily batch | Moderate | **Strong** |
| Next-best-action | <5M rows | 15-30 CRM + product fields | Multiclass or ranking | Real-time | High (agent-facing) | **Strong** |
| Cross-sell/upsell propensity | <10M rows | 20-40 CRM fields | Binary classification | Weekly batch | Moderate | **Strong** |
| Renewal probability | <20M rows | 30-50 fields | Binary/regression | Daily batch | High | **Adequate** |
| Simple segmentation | <20M rows | 20-40 fields | Clustering proxy via multiclass | Batch | Moderate | **Adequate** |
| Underwriting risk (full) | 100M+ rows | 200-500 features | Ensemble + DL + GLM | Near-real-time | Critical (regulatory) | **Inadequate** |
| Claims severity prediction | 50M+ rows | 100-300 features | Regression + survival | Batch | High | **Inadequate** |
| Fraud detection (complex) | 100M+ rows | 100+ features + text + network | GBM + NLP + graph | Real-time | Moderate | **Inadequate** |
| CLV (actuarial-grade) | 50M+ rows | 150+ features | Survival + regression | Batch | Moderate | **Inadequate** |
| Catastrophe modeling | Geospatial + imagery | 500+ features | DL + spatial models | Batch | Moderate | **Inadequate** |

### 2. The 30-40% That Einstein Handles Well

Einstein Discovery is genuinely competitive for predictions that meet ALL of these criteria:
- Data primarily lives in Salesforce (CRM records, service interactions, marketing engagement)
- Training dataset fits within 20M rows and 50 columns
- Standard classification/regression with tree-based ensembles suffices
- Predictions need to surface natively on Salesforce records, flows, or pages
- Business users (agents, marketers) are the primary consumers of predictions

For Prudential, this covers:
- **Policy renewal/lapse propensity** — based on policy data, interaction history, payment patterns in Salesforce
- **Agent-facing NBA** — "recommend this product/action" based on customer profile and recent interactions
- **Cross-sell/upsell scoring** — which existing customers are most likely to respond to a specific offer
- **Service escalation prediction** — which cases are likely to escalate based on CRM service data

### 3. The 60-70% Requiring External Platforms

External ML platforms are required when ANY of these conditions apply:
- Training data exceeds 20M rows or 50 features (most insurance models)
- Deep learning architectures needed (imagery, NLP, sequential data)
- Custom loss functions or algorithms required (survival analysis, actuarial methods)
- Real-time scoring at high concurrency needed (>25 concurrent requests)
- Feature engineering requires Spark-scale computation
- Model governance requires full MLOps (registry, A/B testing, drift monitoring)

For Prudential, this covers:
- **Underwriting risk models** — combining policyholder data with external risk factors, geospatial data, medical underwriting signals
- **Claims prediction and reserving** — large historical claims databases, complex feature engineering
- **Sophisticated fraud detection** — network analysis, NLP on claim documents, real-time anomaly scoring
- **Actuarial CLV** — long-horizon survival models with complex censoring
- **Dynamic pricing** — high-frequency recalculation with many external inputs

### 4. Integration Pattern: Federated Scoring

Rather than a strict "Einstein vs. External" split, the federated scoring pattern allows:

1. **External model outputs flow INTO Salesforce** as fields on records (e.g., underwriting_risk_score, fraud_probability)
2. **Einstein models WITHIN Salesforce** use these external scores as input features alongside CRM data
3. **Combined decisioning** in Next-Best-Action considers both Einstein-native predictions and external scores
4. **Data Cloud** serves as the unification layer connecting external feature stores with Salesforce activation

Example: An agent sees a customer record with:
- `renewal_probability: 72%` (Einstein-native, trained on CRM interaction data)
- `underwriting_risk_tier: Medium-High` (external model via BYOM batch writeback)
- `recommended_action: "Offer premium discount + wellness program"` (NBA combining both signals)

### 5. Quantified Evidence

| Metric | Einstein | External ML Platform | Source |
|--------|----------|---------------------|--------|
| Max training rows | 20,000,000 | Billions (Spark-distributed) | Salesforce Help / Databricks docs |
| Max features | 50 | Unlimited | Salesforce Help / platform docs |
| Model types | 3 (regression, binary, multiclass) | Unlimited (any Python model) | Salesforce docs / framework support |
| Concurrent training | 2 | Hundreds of nodes | Salesforce Help / cloud docs |
| Batch scoring/day | 5,000,000 | Effectively unlimited | Salesforce Help / autoscaling |
| On-demand scoring/day | 50,000 | Millions+ with autoscaling | Salesforce Help / endpoint docs |
| Feature store | No | Yes (all three platforms) | Platform documentation |
| Deep learning | No (BYOM only) | Native | Platform documentation |

## Implications for Prudential

1. **Verdict**: Einstein is inferior for ~60-70% of insurance predictive analytics use cases by data scale and algorithm requirements
2. **But competitive** for CRM-adjacent predictions representing meaningful business value (agent productivity, customer engagement)
3. **Recommended approach**: Explicit capability-matching framework that allocates each model to the right platform
4. **Cost optimization**: Avoid paying for full ML platform complexity on problems Einstein handles adequately
5. **Governance**: Unified model inventory across both platforms with clear ownership and monitoring responsibilities

## Decision Framework for New Models

```
Does the model require >20M training rows? → External
Does the model require >50 features? → External
Does the model need deep learning (images, text, sequences)? → External
Does the model need real-time scoring >25 concurrent? → External
Does the model need custom algorithms (survival, spatial)? → External
Is the primary data source Salesforce CRM? → Consider Einstein
Is the prediction consumer a Salesforce workflow? → Consider Einstein
All above = "Consider Einstein"? → Use Einstein Discovery
Any above = "External"? → Use Azure ML / Databricks
```


# Proposal C: Einstein as Competitive Constraint (Best-in-Class Failure)

## Core Thesis

Einstein Discovery categorically fails the "best-in-class" test for predictive analytics when measured against the requirements of insurance-grade modeling. The 20M row / 50 column training ceiling, absence of deep learning, and throughput constraints are not edge cases — they are fundamental architectural limits that disqualify Einstein from serving as Prudential's primary predictive analytics platform. Prudential must invest in complementary ML infrastructure (Azure ML or Databricks) regardless of whether Salesforce is retained for CRM.

## Argument Structure

### 1. The Best-in-Class Standard (From Parent Problem)

The guiding principle from Prudential's evaluation demands that Salesforce prove best-in-class status; incumbency alone is insufficient. For predictive analytics, "best-in-class" means:
- Can handle the data volumes and complexity of insurance modeling
- Supports the algorithm diversity required for underwriting, claims, and pricing
- Provides production-grade ML operations at enterprise scale
- Delivers competitive model performance on equivalent datasets

### 2. Categorical Failure on Each Criterion

#### A. Data Scale: 100-1000x Gap

| Requirement | Insurance Reality | Einstein Limit | Gap Factor |
|-------------|------------------|----------------|------------|
| Training rows | 100M-1B+ policy/claims records | 20M max | **5-50x shortfall** |
| Features | 200-500 engineered features | 50 max | **4-10x shortfall** |
| Training frequency | Continuous/daily retraining | 100 models/day, 2 concurrent | **Severely constrained** |

These are hard limits documented in Salesforce's own help documentation, not approximations. An insurer cannot simply "work around" a 50-column limit when underwriting models routinely require 200+ features combining medical, financial, behavioral, and environmental signals.

#### B. Algorithm Diversity: No Deep Learning = No Modern Insurance ML

Insurance predictive analytics in 2025-2026 increasingly requires:
- **Computer vision** for property damage assessment, document processing
- **NLP** for adjuster notes, medical records, policy document analysis
- **Sequence models** for telematics, behavioral time-series
- **Graph neural networks** for fraud ring detection
- **Transformer architectures** for multi-modal reasoning

Einstein supports NONE of these natively. The BYOM pathway exists but with crippling constraints (1 concurrent request for external models).

#### C. Scoring Throughput: Enterprise-Inadequate

- **50,000 on-demand predictions per org per day** — for an insurer serving millions of customers with real-time digital interactions, this is exhausted within hours
- **1 concurrent BYOM request** — makes real-time scoring of external models effectively impossible
- Compare to Azure ML / Vertex AI online endpoints: thousands of concurrent requests with sub-100ms latency and autoscaling

#### D. MLOps Maturity: No Feature Store, Limited Governance

- No feature store for reusing engineered features across models
- No A/B testing framework for champion/challenger deployment
- No model drift monitoring beyond basic performance metrics
- No integration with enterprise ML governance frameworks (SR 11-7 equivalent)
- Model registry limited to 500 models/month

### 3. The Verdict is Unambiguous

Unlike some Salesforce capabilities where "competitive with workarounds" might apply, predictive analytics has hard, quantified limits that cannot be engineered around:

- You cannot train on more than 20M rows. Period.
- You cannot use more than 50 features. Period.
- You cannot run deep learning natively. Period.
- You cannot score more than 50K records on-demand per day. Period.

These are not soft limits that can be raised with a support ticket. They are architectural constraints of the platform.

### 4. What This Means Strategically

**Einstein Discovery is not a predictive analytics platform in the enterprise ML sense.** It is a CRM-embedded AutoML tool designed for business analysts to create simple predictions on CRM data. Comparing it to Azure ML or Databricks is like comparing a spreadsheet to a database — they serve different purposes at different scales.

This framing matters because it changes the question from "should we replace Salesforce?" to "what ML infrastructure do we need IN ADDITION to Salesforce?" The answer:
- Prudential needs a dedicated ML platform for insurance-grade models (Azure ML or Databricks)
- This is true regardless of CRM choice — even if Prudential stayed with Salesforce for CRM
- The cost of this ML platform should NOT be attributed as a "Salesforce gap cost" but as an inherent requirement of insurance ML

### 5. Counter-Arguments Addressed

**"But Einstein uses the same algorithms (XGBoost, GBM)"**
- Yes, the same algorithms but on a maximum of 20M rows with 50 features. A Ferrari engine in a go-kart frame cannot compete with a Ferrari.

**"But Salesforce has BYOM to connect external models"**
- BYOM with 1 concurrent request is not enterprise-grade integration. It's a demonstration capability, not a production architecture for real-time scoring.

**"But Data Cloud processes quadrillions of records"**
- Data Cloud is an ingestion/unification platform, not an ML training platform. The 20M row limit applies to Einstein Discovery regardless of Data Cloud volume.

**"But 60% of life insurers say predictive analytics boosted profits"**
- This Salesforce marketing statistic refers to predictive analytics generally, not to Einstein specifically outperforming alternatives.

## Implications for Prudential

1. **Clear verdict**: Salesforce Einstein is NOT best-in-class for predictive analytics. It is categorically inferior to Azure ML, Databricks, and Vertex AI for insurance-grade modeling.
2. **Required investment**: Dedicated ML platform (recommend Azure ML given likely Microsoft ecosystem alignment, or Databricks for multi-cloud flexibility)
3. **Einstein's residual value**: Limited to CRM-embedded simple predictions — valuable but not sufficient for the "predictive analytics" capability domain
4. **Roadmap implication**: Factor ML platform investment into total cost of the Salesforce ecosystem; do not assume Einstein covers predictive analytics needs
5. **Risk if ignored**: Attempting to force insurance models into Einstein's constraints will produce inferior models, slower iteration, and competitive disadvantage vs. peers using full ML platforms

## Recommended Next Steps

1. Formally classify Einstein Discovery as "CRM prediction tool" not "enterprise ML platform" in Prudential's capability taxonomy
2. Select and invest in Azure ML or Databricks as the primary ML platform for insurance-grade models
3. Design integration architecture (BYOM batch writeback, Data Cloud zero-copy) to bridge ML platform outputs into Salesforce workflows
4. Establish model governance framework spanning both platforms with unified model inventory
5. Quantify the total cost of the predictive analytics capability (ML platform + Einstein + integration) for accurate Salesforce TCO assessment

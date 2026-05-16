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

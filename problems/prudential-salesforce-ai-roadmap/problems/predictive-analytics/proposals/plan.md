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

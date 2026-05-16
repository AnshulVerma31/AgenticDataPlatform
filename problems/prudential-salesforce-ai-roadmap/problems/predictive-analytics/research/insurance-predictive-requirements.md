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

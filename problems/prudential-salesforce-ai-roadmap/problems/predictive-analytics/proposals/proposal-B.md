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

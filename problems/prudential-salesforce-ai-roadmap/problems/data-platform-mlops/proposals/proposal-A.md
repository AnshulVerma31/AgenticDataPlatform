# Proposal A: Complementary Architecture (Lakehouse-Primary)

## Direction
Position Data Cloud as the customer data activation layer complementing a Databricks/Fabric primary lakehouse. The lakehouse serves as the single source of truth for all enterprise data, analytics, ML, and governance. Data Cloud handles what it does best: identity resolution, real-time customer profiles, and CRM activation.

## Architecture

### Layer 1: Enterprise Lakehouse (Primary Data Platform)
**Technology**: Databricks (Unity Catalog, Delta Lake, MLflow, Mosaic AI) or Azure Fabric
**Role**: All enterprise data storage, analytics, data engineering, ML training, and governance
**Capabilities**:
- Open table formats (Delta Lake / Iceberg) for all enterprise data
- Full SQL warehouse for ad-hoc analytics across all domains
- Data engineering (ETL/ELT) with Spark, dbt, notebooks
- MLOps: MLflow for experiment tracking, model registry, model monitoring
- Governance: Unity Catalog for unified lineage, access controls, model governance
- Compliance: SR 11-7 model risk management support

### Layer 2: Data Cloud (Customer Intelligence Layer)
**Technology**: Salesforce Data Cloud (Data 360)
**Role**: Customer data unification, real-time personalization, CRM activation
**Capabilities**:
- Identity resolution at scale (2B+ records demonstrated)
- Real-time customer profile unification (sub-second updates)
- Zero-copy federation FROM lakehouse (70 credits/M records vs 2,000 for ingest)
- Consent management and CRM-level governance
- Vector database for unstructured customer data
- BYOM integration for ML prediction consumption

### Layer 3: Salesforce CRM Applications
**Technology**: Sales Cloud, Service Cloud, Marketing Cloud, Agentforce
**Role**: Business process execution using unified customer intelligence
**Capabilities**:
- Flow automation triggered by Data Cloud segments
- Agentforce agents grounded in unified customer profiles
- Marketing personalization using real-time segments
- Service recommendations using ML predictions via BYOM

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│ ALL ENTERPRISE DATA SOURCES                                      │
│ (Policy systems, claims, financials, external, behavioral)       │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│ ENTERPRISE LAKEHOUSE (Databricks / Azure Fabric)                 │
│                                                                   │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌───────────┐ │
│ │ Data        │ │ Analytics   │ │ ML/AI       │ │Governance │ │
│ │ Engineering │ │ Warehouse   │ │ Platform    │ │(Unity Cat)│ │
│ │ (ETL/ELT)  │ │ (SQL)       │ │ (MLflow)    │ │           │ │
│ └─────────────┘ └─────────────┘ └─────────────┘ └───────────┘ │
│                                                                   │
│  Storage: Delta Lake / Iceberg | Compute: Elastic clusters       │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                    Zero-copy bidirectional
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│ SALESFORCE DATA CLOUD (Customer Intelligence Layer)              │
│                                                                   │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌───────────┐ │
│ │ Identity    │ │ Real-time   │ │ Zero-copy   │ │ BYOM      │ │
│ │ Resolution  │ │ Profiles    │ │ Federation  │ │ (ML pred) │ │
│ └─────────────┘ └─────────────┘ └─────────────┘ └───────────┘ │
│                                                                   │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐               │
│ │ Consent     │ │ Segments    │ │ Vector DB   │               │
│ │ Management  │ │ & Audiences │ │ (Milvus)    │               │
│ └─────────────┘ └─────────────┘ └─────────────┘               │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│ SALESFORCE CRM APPLICATIONS                                      │
│ Sales Cloud | Service Cloud | Marketing Cloud | Agentforce       │
└─────────────────────────────────────────────────────────────────┘
```

## MLOps Architecture (Within Lakehouse)

| MLOps Capability | Platform | Approach |
|-----------------|----------|----------|
| Experiment tracking | Databricks MLflow | All experiments logged centrally |
| Model registry | Unity Catalog | Versioned models with lineage |
| Feature store | Databricks Feature Store | Reusable features across models |
| Training compute | Databricks GPU clusters | Elastic, cost-optimized |
| Model serving | Databricks Model Serving | REST endpoints with autoscaling |
| Monitoring/drift | Lakehouse Monitoring | Automated drift alerts + retraining triggers |
| CI/CD | Databricks Workflows | Automated test → stage → production promotion |
| Governance | Unity Catalog | SR 11-7 compliant model documentation |
| Prediction delivery | BYOM → Data Cloud | Predictions flow to CRM via Model Builder |

## Governance Architecture

| Layer | Platform | Scope |
|-------|----------|-------|
| Enterprise governance | Microsoft Purview | Cross-platform catalog, sensitivity labels, compliance reporting |
| Lakehouse governance | Databricks Unity Catalog | Data + model lineage, row/column security, audit trails |
| CRM governance | Salesforce Shield + Data Cloud Governance | Consent management, field-level security, CRM audit |

## Key Advantages

1. **Clear separation of concerns**: Each platform does what it's best at
2. **No vendor lock-in on data**: Lakehouse uses open formats (Delta/Iceberg), data stays in your cloud
3. **Full MLOps maturity**: MLflow provides industry-standard ML lifecycle management
4. **Regulatory compliance**: Unity Catalog + Purview meets SR 11-7 and insurance audit requirements
5. **Cost optimization**: Zero-copy avoids data duplication (28.5x savings demonstrated)
6. **Preserves Salesforce investment**: Data Cloud adds genuine value in its domain without overreaching

## Key Risks

1. **Integration complexity**: Maintaining bidirectional zero-copy requires ongoing configuration
2. **Dual governance overhead**: Three governance layers must be coordinated
3. **Latency for ML predictions**: BYOM predictions may have higher latency than native serving
4. **Salesforce licensing costs**: Data Cloud credits add to total platform cost

## Success Metrics

- ML model deployment time: <2 weeks from experiment to production (via MLflow CI/CD)
- Data freshness in CRM: <5 minutes for critical customer attributes (via zero-copy)
- Governance coverage: 100% of ML models tracked in Unity Catalog with lineage
- Cost efficiency: >50% reduction in data movement costs vs full physical replication
- Regulatory readiness: Pass SR 11-7 audit for all production ML models

## Verdict on Core Question

Data Cloud is **complementary** — it is the best-in-class customer data activation layer but NOT a data platform. Prudential should invest in a dedicated lakehouse (Databricks or Fabric) as the primary data platform for all analytics and ML, while leveraging Data Cloud specifically for identity resolution, real-time profiles, and CRM activation via zero-copy integration.

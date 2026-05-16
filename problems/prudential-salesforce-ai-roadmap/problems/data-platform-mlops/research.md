---
tool: concatenate_files
date: 2026-05-16
parts:
  - research/data-cloud-lakehouse-capabilities.md
  - research/mlops-capabilities-assessment.md
  - research/cdp-strengths-complementary-role.md
  - research/governance-regulated-fs.md
---

# Data Cloud Lakehouse Capabilities vs. Databricks/Fabric/Snowflake

## Summary

Salesforce Data Cloud (rebranded Data 360) has evolved from a pure CDP into a hybrid "application-first lakehouse" that uses Apache Iceberg over Parquet internally, with Spark, Trino, and Tableau Hyper as query engines. However, it is architecturally designed to complement — not replace — dedicated data platforms like Databricks, Snowflake, or Azure Fabric.

## Architecture

### Storage
- **Native format**: Apache Iceberg tables over Parquet files on cloud object storage [architect.salesforce.com]
- **No Delta Lake**: Salesforce exclusively uses Iceberg; Delta Lake only appears in context of external Databricks connections
- **Scale**: 4 million Iceberg tables spanning 50 petabytes in production [engineering.salesforce.com]
- **Tiered storage**: Lakehouse (Iceberg/Parquet) + Low Latency Store (key-value, millisecond access) + Milvus vector database

### Query Engines
- **Tableau Hyper**: Columnar SQL engine for interactive analytics, supports vectorized execution and unified queries across structured + vector data
- **Apache Spark**: Batch/streaming processing, identity resolution (scaled to 2B records), embedding pipelines
- **Trino**: Federation layer for cross-system SQL pushdown to external warehouses

### Compute Model
- Kubernetes-based Hyperforce infrastructure with horizontal/vertical autoscaling
- Workload-specific compute allocation (not general-purpose elastic warehouse)
- Targeting 100x scale increases for Data Cloud workloads [engineering.salesforce.com]

## Comparison with Dedicated Platforms

| Dimension | Data Cloud | Databricks | Snowflake | Azure Fabric |
|-----------|-----------|-----------|-----------|-------------|
| Table format | Apache Iceberg | Delta Lake (UniForm for Iceberg) | Native + Iceberg tables | Delta Lake + Iceberg shortcuts |
| Query engine | Hyper + Spark + Trino | Photon + Spark | Proprietary MPP | Multiple engines (Spark, SQL) |
| Primary workload | Customer data, CRM analytics | General analytics + ML | General analytics + sharing | General analytics + Microsoft |
| Compute model | Managed, workload-specific | Elastic clusters (DBUs) | Virtual warehouses (credits) | Capacities (CUs) |
| Open SQL access | Limited (JDBC, Data Cloud SQL) | Full (notebooks, SQL, APIs) | Full (SQL, connectors) | Full (SQL, notebooks) |
| Ad-hoc analytics | Limited to customer/engagement data | Unlimited | Unlimited | Unlimited |
| Data engineering | Batch transforms only | Full ETL/ELT | Full ETL/ELT | Full ETL/ELT |
| ML training | None (BYOM only) | Native (MLflow, GPU clusters) | Snowpark ML | Azure ML integration |

## Key Findings

### What Data Cloud CAN Do (Lakehouse)
1. Store and query petabyte-scale structured data in open formats (Iceberg/Parquet)
2. Federate queries across Snowflake, Databricks, BigQuery, Redshift via zero-copy
3. Process 32 trillion records per quarter at ingestion layer
4. Run batch transforms and identity resolution at billion-record scale
5. Expose SQL interface (Data Cloud SQL) via JDBC to external BI tools

### What Data Cloud CANNOT Do (vs. Dedicated Platforms)
1. **No general-purpose SQL warehouse**: Cannot run arbitrary analytical workloads across all enterprise data
2. **No data engineering pipeline support**: No dbt, no Spark notebooks for arbitrary transformations
3. **No ML training compute**: Cannot train models natively — requires external platform
4. **Limited compute elasticity**: Workload-specific allocation, not user-controlled clusters
5. **No multi-tenant data sharing**: Cannot serve as a data marketplace like Snowflake/Databricks
6. **No streaming beyond CRM events**: Not a general-purpose stream processing platform

## Verdict on H4.1

**CONFIRMED**: Data Cloud lacks lakehouse-grade capabilities compared to Databricks/Fabric/Snowflake for general-purpose data platform use. It is a legitimate lakehouse for customer/engagement data specifically, but cannot serve as an organization's primary data platform for all analytical, ML, and data engineering workloads.

## Sources
- architect.salesforce.com - Data 360 Architecture Guide
- engineering.salesforce.com - Data Cloud scaling engineering blog
- xillentech.com - Zero-Copy Architecture Definitive Guide
- developer.salesforce.com - Iceberg File Federation documentation
- salesforce.com/data/connectivity/zero-copy - Zero Copy product page


# MLOps Capabilities: Salesforce vs. Dedicated Platforms

## Summary

Salesforce has no meaningful MLOps story. Its Einstein/Data Cloud offerings provide low-code, CRM-specific prediction capabilities (lead scoring, case classification) and a BYOM integration layer — but zero experiment tracking, no model CI/CD, no drift detection, and no retraining automation. For production ML lifecycle management, organizations must use Databricks MLflow, SageMaker, Azure ML, or Vertex AI, with Salesforce serving only as a data source and prediction consumer.

## Salesforce's ML Capabilities (What Actually Exists)

### Einstein Discovery / Prediction Builder
- Low-code model creation for CRM predictions (lead scoring, opportunity insights)
- AutoML-style: data selected, model auto-built, predictions embedded in records
- No experiment tracking, no hyperparameter logging, no A/B testing framework
- Retraining: manual refresh on schedule, no automated drift triggers

### Model Builder (BYOM)
- Integration layer connecting external ML platforms to Salesforce
- Supported platforms: Databricks, SageMaker, Vertex AI (announced 2023-2024)
- Workflow: Data Cloud zero-copy → external training → model registered → predictions scored in Salesforce
- Provides: endpoint registration, prediction scoring, CRM workflow integration
- Does NOT provide: experiment management, model versioning, monitoring, CI/CD

### What Salesforce Explicitly Lacks
| MLOps Capability | Salesforce Status | Industry Standard |
|-----------------|-------------------|-------------------|
| Experiment tracking | None | MLflow, W&B, SageMaker Experiments |
| Model registry (versioned) | Basic (BYOM endpoint list) | MLflow Registry + Unity Catalog |
| Feature store | None | Databricks Feature Store, Feast |
| Model monitoring/drift | None | SageMaker Model Monitor, Arize, Evidently |
| CI/CD for models | None | Databricks Workflows, SageMaker Pipelines |
| Retraining automation | None | Orchestrated via pipelines + drift triggers |
| A/B testing / canary | None | SageMaker endpoints, Vertex AI |
| Model explainability | Basic (Einstein Discovery) | SHAP, SageMaker Clarify, Responsible AI |
| GPU training compute | None | All major platforms |

## Dedicated MLOps Platform Comparison (2026)

### Databricks (MLflow + Mosaic AI)
- **Experiment tracking**: MLflow native — best-in-class, 30-40% reduction in management overhead [aiadvisorypractice.com]
- **Model registry**: Unity Catalog integration — unified governance across data AND models
- **Feature store**: Built on Delta Lake, integrated with Unity Catalog
- **Monitoring**: Lakehouse Monitoring for drift detection
- **CI/CD**: Databricks Workflows for automated pipelines
- **GenAI**: MosaicML, Vector Search, AI Gateway, Agent Framework
- **Differentiator**: Unified data + ML platform — no data movement between systems

### AWS SageMaker
- **Model Monitor**: Strongest production monitoring (data quality, bias drift, feature attribution) [aiadvisorypractice.com]
- **Pipelines**: Production-grade ML workflow orchestration
- **Limitation**: Collection of services requiring significant configuration; needs experienced AWS ML engineers
- **Best for**: SR 11-7 compliance, EU AI Act documentation for regulated industries

### Azure ML
- **MLflow integration**: Native support for experiment tracking
- **Responsible AI dashboard**: Model documentation and governance
- **Microsoft integration**: Azure DevOps, Power BI, Fabric
- **Best for**: Microsoft-centric regulated enterprises

### Google Vertex AI
- **Feature Store**: Strong online+offline feature serving
- **Gemini/Model Garden**: Access to Google's foundation models
- **Best for**: GCP-native teams with BigQuery data

## Verdict on H4.2

**CONFIRMED**: MLOps capabilities are absent in Salesforce. The platform provides:
- No experiment tracking
- No model CI/CD
- No drift detection or monitoring
- No retraining automation
- No feature store
- No GPU training compute

Salesforce's BYOM/Model Builder is an integration interface, not an MLOps platform. For any organization running production ML (especially regulated financial services requiring SR 11-7 compliance), a dedicated MLOps platform is mandatory.

## Recommended Architecture for Prudential

```
┌─────────────────────────────────────────────────────────────┐
│ PRIMARY MLOps PLATFORM (Databricks/Azure ML)                │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────────┐  │
│ │Experiment│ │  Model   │ │ Feature  │ │   Model       │  │
│ │Tracking  │ │ Registry │ │  Store   │ │ Monitoring    │  │
│ └──────────┘ └──────────┘ └──────────┘ └───────────────┘  │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────────┐  │
│ │  CI/CD   │ │  GPU     │ │Retraining│ │  Governance   │  │
│ │Pipelines │ │ Training │ │Automation│ │ (Unity Cat.)  │  │
│ └──────────┘ └──────────┘ └──────────┘ └───────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │ Zero-copy data flow + BYOM predictions
                         ▼
┌─────────────────────────────────────────────────────────────┐
│ SALESFORCE DATA CLOUD                                        │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────────┐  │
│ │  Zero-   │ │  Model   │ │Prediction│ │   CRM         │  │
│ │  Copy    │ │ Builder  │ │ Scoring  │ │ Activation    │  │
│ │  (data)  │ │ (BYOM)   │ │ (infer)  │ │ (workflows)   │  │
│ └──────────┘ └──────────┘ └──────────┘ └───────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Sources
- aiadvisorypractice.com - MLOps Platform Comparison 2026
- mlai.qa - MLOps Platform Comparison 2026
- developer.salesforce.com - Model Builder Databricks Integration (March 2024)
- khired.com - Best MLOps Tools 2026
- tinyctl.dev - Best Machine Learning Platforms 2026
- addepto.com - Best MLOps Platforms 2026


# Data Cloud CDP Strengths and Complementary Role

## Summary

Data Cloud has legitimate, differentiated value as a real-time customer data platform and CRM activation layer. Its strengths — identity resolution at scale, real-time profile unification, native CRM integration, and zero-copy federation — make it a strong complement to a primary lakehouse, not a replacement for one.

## Genuine CDP Strengths

### 1. Identity Resolution at Scale
- Scaled from 50 million to 2 billion source records in production [engineering.salesforce.com]
- Distributed Lucene-based indexing on Spark workers (migrated from ElasticSearch)
- Both deterministic and fuzzy matching with LSH-based candidate generation
- Real-time: new interactions matched against existing profiles in tens of milliseconds
- Batch: full identity resolution rebuilds on Iceberg-backed lakehouse layer

### 2. Real-Time Customer Profiles
- Sub-second profile updates for personalization use cases
- Tiered architecture: real-time in-memory processing + Low Latency Store + Iceberg lakehouse
- Data Graph: unified customer view combining CRM + behavioral + transactional data
- Real-Time Index Store keeps identity indexes current for API access

### 3. Native CRM Integration (Unique Differentiator)
- Only CDP embedded directly in CRM platform (Sales, Service, Marketing, Commerce)
- Unified profiles activate directly in CRM workflows without export/import
- Einstein AI, Agentforce, Prompt Builder consume unified profiles natively
- Flow automation triggers from Data Cloud segments and insights
- No other CDP can match this depth of CRM activation

### 4. Zero-Copy Federation
- Bidirectional: Data Cloud reads external data AND external platforms read Data Cloud data
- Q3 FY2026: 15 trillion records via zero-copy of 32 trillion total (47%)
- 28.5x cost reduction vs physical ingestion (70 vs 2,000 credits per million records)
- Supported: Snowflake, Databricks, BigQuery, Redshift, Apache Iceberg catalogs
- Eliminates data duplication and pipeline maintenance

### 5. Unstructured Data and Vector Search
- Integrated Milvus-based vector database for unstructured data
- Zero-copy for blob storage (S3, Azure Blob, GCS) — no file movement needed
- Unified queries combine structured tables + keyword indexes + vector indexes
- Enables RAG and grounded AI responses using enterprise data

### 6. Scale
- 32 trillion records ingested in a single quarter (Q3 FY2026)
- 4 million Iceberg tables, 50 petabytes managed
- Kubernetes-based Hyperforce with autoscaling across thousands of nodes

## Comparison with Pure-Play CDPs

| Dimension | Salesforce Data Cloud | Segment (Twilio) | mParticle |
|-----------|---------------------|-----------------|-----------|
| Scale | 32T records/quarter | Large but smaller | Mid-market focus |
| CRM integration | Native (Sales, Service, Marketing) | Connector-based | Connector-based |
| Identity resolution | Enterprise-grade (2B records) | Good | Good |
| Real-time activation | Native CRM workflows | Via destinations | Via destinations |
| Data model flexibility | Constrained (Standard 360 model) | Flexible | Limited (users + events) |
| Warehouse connectivity | Zero-copy bidirectional | Warehouse-native (Twilio) | Must ingest first |
| Cost | High (Data Cloud credits) | Medium | Medium |
| Implementation | Complex (Salesforce ecosystem) | Faster | Faster |
| AI/ML | Einstein, Agentforce | Limited | Limited |

## Complementary Architecture Pattern

### Recommended: Lakehouse + Data Cloud

```
Enterprise Data (all sources)
         │
         ▼
┌─────────────────────────┐
│  PRIMARY LAKEHOUSE      │ ← All enterprise data lives here
│  (Databricks / Fabric)  │ ← Analytics, ML, data engineering
│  Unity Catalog governs  │ ← Single source of truth
└────────┬────────────────┘
         │ Zero-copy (bidirectional)
         ▼
┌─────────────────────────┐
│  DATA CLOUD             │ ← Customer data layer
│  Identity Resolution    │ ← Profile unification
│  Real-time Profiles     │ ← Personalization
│  CRM Activation         │ ← Salesforce workflows
│  BYOM Predictions       │ ← ML consumption
└─────────────────────────┘
         │
         ▼
┌─────────────────────────┐
│  SALESFORCE CRM         │
│  Sales / Service /      │
│  Marketing / Commerce   │
│  Agentforce / Flows     │
└─────────────────────────┘
```

### Why This Pattern Works
1. **No data duplication**: Zero-copy means lakehouse remains single source of truth
2. **Right tool for each job**: Lakehouse for analytics/ML, Data Cloud for CRM activation
3. **Cost efficient**: 28.5x savings on data that doesn't need physical ingestion
4. **Governance preserved**: Lakehouse enforces access controls, Data Cloud adds consent layer
5. **ML predictions flow back**: BYOM brings model outputs into CRM without building custom integrations

## Verdict on H4.3

**CONFIRMED**: Data Cloud has legitimate, differentiated value as a real-time customer profile layer complementing a primary lakehouse. Its strengths are:
- Identity resolution at unprecedented scale (2B+ records)
- Real-time profile unification and activation
- Native CRM integration (no other platform matches this)
- Zero-copy federation (efficient, bidirectional)
- Integrated vector search for AI grounding

It should NOT be positioned as a data platform replacement, but as the customer data activation layer that sits between the enterprise lakehouse and Salesforce CRM applications.

## Sources
- engineering.salesforce.com - Data Cloud scaling and identity resolution
- salesforce.com/data/connectivity/zero-copy - Zero Copy documentation
- architect.salesforce.com - Data 360 Architecture Guide
- salesforce.com/blog/real-time-identity-resolution - Real-time identity resolution
- xillentech.com - Zero-Copy Architecture Definitive Guide
- hightouch.com - mParticle vs Salesforce CDP comparison


# Data Governance for Regulated Financial Services

## Summary

Data Cloud governance is necessary but NOT sufficient for regulated financial services requirements. It provides adequate CRM data governance (consent, classification, field-level security) but lacks enterprise-wide lineage, ML model governance, and the depth required for SR 11-7 compliance or insurance regulatory audits. A layered approach combining Microsoft Purview (enterprise governance), Databricks Unity Catalog (lakehouse + ML governance), and Salesforce Shield/Data Cloud Governance (CRM layer) is required.

## Platform Comparison

### Salesforce Data Cloud Governance
**Strengths:**
- Consent management: built-in consent tracking for GDPR/CCPA
- Data classification: sensitivity labeling within Data Cloud objects
- Field-level security: standard Salesforce permission model
- Shield Platform Encryption: data at rest encryption with customer-managed keys
- Event Monitoring: security audit trails for user/admin actions
- Compliance certifications: SOC 1/2/3, ISO 27001/27017/27018, FedRAMP High, HIPAA, PCI DSS

**Limitations:**
- Lineage: tracks data from ingestion to DMO within Data Cloud only — no enterprise-wide lineage
- No cross-platform lineage (doesn't track data in federated zero-copy queries end-to-end)
- No ML model governance (no model inventory, no model validation framework)
- No independent model review support (critical for SR 11-7)
- Access controls: object/field-level only (no row-level security on DLOs)
- Audit trails: Salesforce-scoped, not enterprise-wide

### Databricks Unity Catalog
**Strengths:**
- Unified governance: data tables + ML models + AI agents in single lineage graph
- Automatic real-time column-level lineage across all code (SQL, Python, Spark)
- Row/column-level security with real-time enforcement
- Model lineage: MLflow 3.0 tracks models from experiment to production
- AI agent governance: new in 2025, governs Agentforce-style workloads
- Cost: included with Premium/Enterprise tier
- Compliance: SOC 2 Type II, ISO 27001, FedRAMP Moderate, HIPAA

**Limitations:**
- Scope limited to Databricks lakehouse + federated sources
- Not enterprise-wide (doesn't govern Salesforce, M365, on-prem)
- Requires Databricks as primary platform

### Microsoft Purview
**Strengths:**
- Enterprise-wide scope: Azure, M365, multi-cloud, on-prem, 200+ source connectors
- AI-powered Copilot for data discovery
- Sensitivity labels + DLP integration (compliance-first design)
- Column-level lineage (scan-based) across heterogeneous systems
- DSPM for AI: governs AI model usage, Copilot interactions
- Financial services specific: FINRA compliance support
- Compliance: SOC 1/2/3, ISO 27001, FedRAMP High, HIPAA, PCI DSS
- Unified Catalog (Sep 2024): data products, business glossaries, data quality in one interface

**Limitations:**
- Scan-based (not real-time enforcement like Unity Catalog)
- Microsoft ecosystem bias
- Pay-per-governed-asset pricing (can be expensive at scale)

## Regulatory Requirements Assessment

### SR 11-7 (Model Risk Management) — Federal Reserve/OCC
| Requirement | Data Cloud | Unity Catalog | Purview + Azure ML |
|------------|-----------|---------------|-------------------|
| Model inventory | Not supported | Supported (MLflow Registry) | Supported (Azure ML) |
| Independent validation | Not supported | Supported (separate teams, access controls) | Supported (Responsible AI) |
| Model documentation | Not supported | Supported (MLflow model cards) | Supported (model documentation) |
| Performance monitoring | Not supported | Supported (Lakehouse Monitoring) | Supported (Azure ML Monitor) |
| Data lineage to model | Not supported | Strong (Unity Catalog end-to-end) | Good (Purview + Azure ML) |
| Audit trail | CRM actions only | Full ML lifecycle | Enterprise-wide |

**Verdict**: Data Cloud cannot support SR 11-7 requirements. A dedicated ML governance platform is mandatory.

### GDPR Data Subject Requests
| Requirement | Data Cloud | Unity Catalog | Purview |
|------------|-----------|---------------|---------|
| Data discovery | CRM data only | Lakehouse data | Enterprise-wide |
| Right to deletion | Individual object delete, consent mgmt | Delta Lake DELETE + VACUUM | Discovery + classification |
| Right to access | CRM record export | Data export from lakehouse | Enterprise-wide discovery |
| Consent tracking | Strong (built-in) | Not native | Sensitivity labels |

**Verdict**: Data Cloud handles GDPR well for CRM data. Purview needed for enterprise-wide discovery.

### Insurance Regulatory Audits (State regulators, NAIC)
| Requirement | Data Cloud | Unity Catalog | Purview |
|------------|-----------|---------------|---------|
| Data retention policies | Basic | Configurable | Enterprise policy management |
| Audit trail completeness | CRM scope | Lakehouse scope | Enterprise scope |
| Data quality monitoring | Limited | Delta Live Tables expectations | Data quality rules |
| Regulatory reporting | Not supported | Custom reporting | Built-in compliance reports |

**Verdict**: No single platform covers all requirements. Layered approach required.

## Recommended Governance Architecture for Prudential

```
┌────────────────────────────────────────────────────────────┐
│ MICROSOFT PURVIEW — Enterprise Governance Layer            │
│ • Enterprise-wide data catalog (200+ sources)              │
│ • Sensitivity classification + DLP                         │
│ • Cross-platform lineage (scan-based)                      │
│ • Regulatory compliance reporting                          │
│ • Scans: Databricks + Salesforce + on-prem + cloud        │
└─────────────────────────┬──────────────────────────────────┘
                          │
          ┌───────────────┴───────────────┐
          ▼                               ▼
┌────────────────────────┐  ┌──────────────────────────────┐
│ UNITY CATALOG          │  │ SALESFORCE SHIELD +          │
│ Lakehouse + ML Gov     │  │ DATA CLOUD GOVERNANCE        │
│ • Column-level lineage │  │ • Consent management         │
│ • Row/column security  │  │ • Field-level security       │
│ • Model governance     │  │ • Event monitoring           │
│ • AI agent governance  │  │ • Platform encryption        │
│ • SR 11-7 support      │  │ • CRM audit trails           │
└────────────────────────┘  └──────────────────────────────┘
```

## Verdict on H4.4

**PARTIALLY CONFIRMED**: Data Cloud governance is adequate for CRM-scoped data governance (consent, classification, field-level security) but insufficient for:
- Enterprise-wide data lineage
- ML model governance (SR 11-7)
- Cross-platform governance of federated data
- Insurance regulatory audit requirements beyond CRM

Financial services organizations need a layered governance architecture with Purview (enterprise), Unity Catalog (lakehouse + ML), and Data Cloud Governance (CRM layer) working together.

## Sources
- atlan.com - Purview vs Unity Catalog comparison
- salesforce.com/blog/salesforce-data-cloud-governance-ga - Data Cloud Governance GA
- architect.salesforce.com - Data 360 Architecture
- docs.databricks.com - Unity Catalog documentation
- learn.microsoft.com - Microsoft Purview documentation
- addepto.com - MLOps Platforms 2026 (governance sections)

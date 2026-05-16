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

## Problem
Can Salesforce Data Cloud serve as Prudential's primary data platform for AI workloads and provide adequate MLOps capabilities — or is it fundamentally a CDP that complements (but cannot replace) Databricks/Azure Fabric/Snowflake, with no meaningful MLOps story?

## Evidence Synthesis

Research confirms a clear picture across four dimensions:

1. **Lakehouse**: Data Cloud uses Iceberg/Parquet internally and can handle customer data at petabyte scale, but lacks general-purpose SQL warehouse, data engineering, and arbitrary analytical workload capabilities. It is an "application-first lakehouse" — not a general-purpose data platform.

2. **MLOps**: Salesforce has effectively zero MLOps capabilities. No experiment tracking, no model CI/CD, no drift detection, no retraining automation. BYOM/Model Builder is a consumption interface that requires an external MLOps platform (Databricks, SageMaker, Azure ML, Vertex AI).

3. **CDP Strengths**: Data Cloud has genuine, differentiated value — identity resolution at 2B+ record scale, real-time profiles, native CRM activation, zero-copy federation (28.5x cost savings vs physical ingest), integrated vector database.

4. **Governance**: Adequate for CRM data governance (consent, classification) but insufficient for enterprise-wide requirements. SR 11-7, insurance regulatory audits, and cross-platform lineage all require layered governance (Purview + Unity Catalog + Data Cloud).

## Surprising Findings

- Data Cloud processes 32 trillion records per quarter — substantial scale, but all within customer/engagement domain
- Zero-copy federation carries 15 trillion of those records (47%) — showing Data Cloud already functions as a federation layer, not a primary store
- Salesforce explicitly chose Apache Iceberg (not Delta Lake) as its internal format — aligning with open ecosystem rather than Databricks-proprietary
- Data Cloud's identity resolution migrated from ElasticSearch to distributed Lucene on Spark — showing serious engineering investment in CDP capabilities specifically

## Creative Exploration

The binary framing ("Data Cloud as data platform" vs "Data Cloud is irrelevant") misses the most interesting architectural pattern: Data Cloud as the **customer intelligence layer** that sits between the enterprise lakehouse and CRM applications, adding unique value (identity resolution, real-time profiles, zero-copy) without competing on general analytics or ML.

## Directions

### Direction A: Complementary Architecture (Lakehouse-Primary)
**Category**: Architecture
**Summary**: Position Data Cloud as the customer data activation layer complementing a Databricks/Fabric primary lakehouse. Data Cloud handles identity resolution, real-time profiles, and CRM activation; the lakehouse handles all analytics, ML, data engineering, and governance.

### Direction B: Minimal Salesforce Data Footprint
**Category**: Architecture  
**Summary**: Minimize Data Cloud's role to a thin integration layer — use zero-copy exclusively, keep all data in the lakehouse, and use Data Cloud only for real-time CRM activation. Reduce Salesforce data platform dependency to near-zero.

### Direction C: Federated Intelligence Hub
**Category**: Architecture
**Summary**: Position Data Cloud as a federated query hub for customer intelligence, leveraging its zero-copy bidirectional capabilities to provide a unified customer view across multiple data platforms without being the primary store for any of them. Combine with dedicated MLOps platform for all ML lifecycle management.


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


# Proposal B: Minimal Salesforce Data Footprint

## Direction
Minimize Data Cloud's role to the absolute minimum needed for CRM operations. Keep ALL data in the enterprise lakehouse, use zero-copy exclusively (no physical ingestion into Data Cloud), and treat Salesforce as a pure application layer that consumes data but does not store or process it beyond real-time CRM needs.

## Architecture

### Design Principle: Zero Data Gravity in Salesforce
The core principle is that Salesforce should have minimal data gravity — no proprietary data stores that create lock-in, no processing that cannot be replicated elsewhere, and no governance obligations beyond CRM operational data.

### Layer 1: Enterprise Lakehouse (Single Source of Truth)
**Technology**: Databricks or Azure Fabric
**Stores**: ALL data including customer profiles, unified identities, ML features, predictions
**Processes**: ALL analytics, ML training, identity resolution, segmentation
**Governs**: ALL data governance, lineage, access controls via Unity Catalog

### Layer 2: Data Cloud (Thin Integration Layer)
**Technology**: Salesforce Data Cloud — zero-copy only
**Stores**: NOTHING permanently (all data federated from lakehouse)
**Processes**: Real-time CRM activation only (segment membership, prediction lookups)
**Role**: 
- Zero-copy reads FROM lakehouse for real-time CRM access
- Consent management (minimum needed for GDPR)
- Segment activation to Marketing Cloud
- BYOM prediction scoring for CRM workflows

### What Gets Moved OUT of Data Cloud
| Function | Current (Data Cloud) | Proposed (Lakehouse) |
|----------|---------------------|---------------------|
| Identity resolution | Data Cloud Spark engine | Databricks (Zingg/custom) |
| Customer profiles | Data Cloud DMOs | Lakehouse gold tables |
| Segmentation | Data Cloud segments | Lakehouse SQL + pushdown |
| ML predictions | BYOM in Data Cloud | Model Serving in Databricks |
| Historical analytics | Data Cloud SQL | Lakehouse SQL warehouse |
| Data governance | Data Cloud Governance | Unity Catalog + Purview |

### What Stays in Data Cloud
- Zero-copy federation endpoints (read-only from lakehouse)
- Real-time CRM activation (Flow triggers, segment membership)
- Consent management (legal requirement for CRM data)
- BYOM endpoint registration (thin prediction pass-through)

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│ ENTERPRISE LAKEHOUSE (Databricks / Fabric) — EVERYTHING HERE     │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Customer 360 (identity resolution, profiles, segments)     │   │
│ │ — replaces Data Cloud identity resolution                  │   │
│ │ — own implementation (Zingg, Splink, or custom on Spark)   │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ ML Platform (MLflow, training, serving, monitoring)         │   │
│ │ — all MLOps here, no dependency on Salesforce              │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Analytics (SQL warehouse, BI, reporting)                    │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Governance (Unity Catalog + Purview — single source)        │   │
│ └───────────────────────────────────────────────────────────┘   │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                    Zero-copy (read-only)
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│ SALESFORCE DATA CLOUD (Thin Layer)                               │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│ │ Zero-copy    │ │ Consent      │ │ BYOM         │             │
│ │ endpoints    │ │ (GDPR only)  │ │ pass-through │             │
│ └──────────────┘ └──────────────┘ └──────────────┘             │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│ SALESFORCE CRM (Pure Application Layer)                          │
│ Sales Cloud | Service Cloud | Marketing Cloud | Agentforce       │
└─────────────────────────────────────────────────────────────────┘
```

## MLOps Architecture

Identical to Proposal A — all MLOps lives in the lakehouse. The difference is that NO ML predictions flow through Data Cloud's BYOM for scoring. Instead:
- Predictions are pre-computed in lakehouse and written to gold tables
- Data Cloud zero-copy reads prediction tables
- CRM workflows consume predictions as federated fields
- No runtime model inference in Salesforce ecosystem

## Key Advantages

1. **Minimal vendor lock-in**: No proprietary Data Cloud processing creates switching costs
2. **Single governance domain**: One platform (Unity Catalog) governs everything
3. **Lower Salesforce licensing costs**: Minimal Data Cloud credit consumption (zero-copy only)
4. **Full control over identity resolution**: Custom implementation, not dependent on Salesforce upgrades
5. **Simpler architecture**: Fewer moving parts, one primary platform for all data work
6. **Maximum portability**: If Salesforce is ever replaced, data and processing are unaffected

## Key Risks

1. **Identity resolution rebuild**: Must implement own identity resolution (significant engineering effort)
2. **Real-time latency**: Zero-copy federation adds latency vs native Data Cloud real-time store
3. **Loss of Data Cloud features**: No real-time profiles, no native segments, no vector database for CRM
4. **Salesforce product roadmap misalignment**: Future Salesforce AI features may assume Data Cloud usage
5. **Agentforce limitations**: May require Data Cloud for optimal grounding and personalization
6. **Higher lakehouse costs**: Running identity resolution and real-time serving on Databricks is expensive

## When This Approach Makes Sense

- Organization has experienced data engineering team capable of building identity resolution
- Primary concern is vendor lock-in and Salesforce dependency
- Data Cloud licensing costs are a major concern
- Limited use of Salesforce Marketing Cloud and real-time personalization
- Organization is considering Salesforce alternatives in 3-5 year horizon

## When This Approach Does NOT Make Sense

- Heavy investment in Salesforce Marketing Cloud personalization
- Need for sub-second real-time customer profiles in CRM
- Limited data engineering capacity to build identity resolution from scratch
- Agentforce is a strategic priority requiring deep Data Cloud integration

## Verdict on Core Question

Data Cloud is **minimally relevant** — it serves only as a thin federation layer between the lakehouse and CRM applications. All data processing, storage, governance, and ML happen outside Salesforce. This maximizes control and minimizes lock-in but sacrifices Data Cloud's legitimate CDP strengths.


# Proposal C: Federated Intelligence Hub

## Direction
Position Data Cloud as a federated customer intelligence hub that leverages its zero-copy bidirectional capabilities to provide a unified customer view across multiple data platforms. Data Cloud orchestrates customer intelligence across the enterprise without being the primary store for any data. Combine with a dedicated MLOps platform for all ML lifecycle management, using Data Cloud's BYOM as the prediction delivery mechanism.

## Architecture

### Design Principle: Federation as First-Class Pattern
Rather than choosing between "Data Cloud as platform" or "Data Cloud as thin layer," this approach embraces Data Cloud's strongest architectural capability: bidirectional federation. Data Cloud becomes the customer intelligence orchestration layer that federates across multiple backends.

### Layer 1: Multiple Data Backends (Federated)
**Technologies**: Databricks (analytics/ML), Snowflake (data sharing), operational databases, third-party data
**Pattern**: Each backend owns its domain data; Data Cloud federates across all of them
**Zero-copy connections**: Bidirectional to each backend

### Layer 2: Data Cloud (Federated Intelligence Hub)
**Technology**: Salesforce Data Cloud
**Role**: Customer intelligence orchestration — NOT primary storage
**Capabilities used**:
- Zero-copy federation across ALL backends (bidirectional)
- Identity resolution across federated sources (Data Cloud's strongest capability)
- Real-time profile assembly from multiple backends
- Consent and privacy orchestration across sources
- Vector database for unstructured customer intelligence
- Segment computation on federated data
- BYOM for ML prediction delivery to CRM

### Layer 3: Dedicated MLOps Platform (Separate)
**Technology**: Databricks MLflow or Azure ML
**Role**: ALL ML lifecycle management, completely independent of Salesforce
**Capabilities**:
- Experiment tracking, model registry, CI/CD
- Training on lakehouse data (Databricks) or cloud compute (Azure ML)
- Model serving via dedicated endpoints
- Predictions delivered to Data Cloud via BYOM or to lakehouse gold tables

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│ DATA BACKENDS (Each owns its domain)                             │
│                                                                   │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│ │ Databricks   │ │ Snowflake    │ │ Operational  │             │
│ │ (Analytics   │ │ (Data        │ │ Systems      │             │
│ │  + ML)       │ │  Sharing)    │ │ (Policy,     │             │
│ │              │ │              │ │  Claims)     │             │
│ └──────┬───────┘ └──────┬───────┘ └──────┬───────┘             │
│        │                 │                 │                      │
└────────┼─────────────────┼─────────────────┼────────────────────┘
         │                 │                 │
         │    Zero-copy (bidirectional)      │
         │                 │                 │
         ▼                 ▼                 ▼
┌─────────────────────────────────────────────────────────────────┐
│ DATA CLOUD (Federated Intelligence Hub)                          │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Federation Layer                                           │   │
│ │ Zero-copy to: Databricks | Snowflake | BigQuery | Redshift │   │
│ │ Iceberg REST Catalog for open table access                 │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│ │ Identity     │ │ Real-time    │ │ Consent &    │             │
│ │ Resolution   │ │ Customer     │ │ Privacy      │             │
│ │ (cross-      │ │ Intelligence │ │ Orchestration│             │
│ │  source)     │ │ (profiles)   │ │              │             │
│ └──────────────┘ └──────────────┘ └──────────────┘             │
│                                                                   │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│ │ Segments &   │ │ Vector DB    │ │ BYOM         │             │
│ │ Audiences    │ │ (unstructured│ │ (ML predict  │             │
│ │ (federated)  │ │  intelligence│ │  delivery)   │             │
│ └──────────────┘ └──────────────┘ └──────────────┘             │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│ SALESFORCE CRM + AGENTFORCE                                      │
│ Unified customer intelligence across all sources                 │
└─────────────────────────────────────────────────────────────────┘
```

## MLOps Architecture (Completely Separate from Data Cloud)

```
┌─────────────────────────────────────────────────────────────────┐
│ MLOps PLATFORM (Databricks MLflow / Azure ML)                    │
│                                                                   │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│ │ Experiment   │ │ Model        │ │ Feature      │             │
│ │ Tracking     │ │ Registry     │ │ Store        │             │
│ └──────────────┘ └──────────────┘ └──────────────┘             │
│                                                                   │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│ │ Training     │ │ Model        │ │ Monitoring   │             │
│ │ Compute      │ │ Serving      │ │ & Drift      │             │
│ └──────────────┘ └──────────────┘ └──────────────┘             │
│                                                                   │
│ ┌──────────────┐ ┌──────────────┐                               │
│ │ CI/CD        │ │ Governance   │                               │
│ │ Pipelines    │ │ (Unity Cat)  │                               │
│ └──────────────┘ └──────────────┘                               │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                    Predictions via BYOM or gold tables
                                │
                                ▼
                    Data Cloud (consumes predictions)
```

## Governance Architecture

| Governance Domain | Platform | Rationale |
|------------------|----------|-----------|
| Enterprise-wide catalog | Microsoft Purview | Scans all backends + Salesforce |
| Lakehouse data + ML models | Databricks Unity Catalog | Deep lineage, model governance |
| Customer consent & privacy | Data Cloud Governance | Closest to customer touchpoints |
| CRM operational data | Salesforce Shield | Standard CRM security |
| Cross-platform lineage | Purview (overlay) | Connects governance islands |

## Differentiation from Proposals A and B

| Dimension | A (Complementary) | B (Minimal) | C (Federated Hub) |
|-----------|-------------------|-------------|-------------------|
| Data Cloud's role | Customer activation layer | Thin pass-through | Intelligence orchestrator |
| Identity resolution | In Data Cloud | In lakehouse (custom) | In Data Cloud (cross-source) |
| Data storage | Lakehouse primary | Lakehouse only | Distributed across backends |
| Federation scope | Lakehouse → Data Cloud | Lakehouse → Data Cloud | Multiple backends ↔ Data Cloud |
| Salesforce dependency | Medium | Minimal | Medium-high for customer intel |
| Complexity | Medium | Low (but high engineering) | High (multi-backend federation) |

## Key Advantages

1. **Maximizes zero-copy value**: Uses Data Cloud's strongest capability (federation) as the primary pattern
2. **Multi-backend flexibility**: Not locked into a single lakehouse; can federate across Databricks + Snowflake + others
3. **Best identity resolution**: Data Cloud's enterprise-grade identity resolution works across ALL federated sources
4. **Privacy orchestration**: Consent management operates at the federation layer, ensuring privacy across all backends
5. **Future-proof**: As Data Cloud's federation capabilities expand, architecture benefits without redesign
6. **Preserves existing investments**: Each backend continues to serve its current purpose

## Key Risks

1. **Federation latency**: Cross-backend queries through Data Cloud add latency vs direct lakehouse queries
2. **Debugging complexity**: Issues span multiple systems; troubleshooting federated queries is harder
3. **Cost unpredictability**: Zero-copy credit consumption across multiple backends may be hard to forecast
4. **Feature limitations**: Not all Data Cloud features work with federated (zero-copy) data
5. **Vendor roadmap dependency**: Relies on Salesforce continuing to invest in federation capabilities
6. **Governance coordination**: Three+ governance domains must be aligned

## When This Approach Makes Sense

- Organization has multiple data platforms (not just one lakehouse)
- Data Cloud's identity resolution across sources provides unique value
- Real-time customer intelligence is a competitive differentiator
- Organization is heavily invested in Salesforce ecosystem (Marketing, Service, Commerce)
- Need to federate across Databricks + Snowflake + operational systems

## When This Approach Does NOT Make Sense

- Organization has standardized on a single lakehouse (simpler to use Proposal A)
- Limited real-time personalization requirements
- Cost sensitivity to Data Cloud credit consumption
- Preference for architectural simplicity over capability maximization

## Verdict on Core Question

Data Cloud is **complementary with a specific, valuable role** — it serves as the federated customer intelligence hub that orchestrates identity resolution, real-time profiles, and privacy across multiple data backends. It is NOT a data platform and NOT an MLOps platform, but it IS the best available technology for cross-system customer intelligence federation when deeply embedded in the Salesforce ecosystem.

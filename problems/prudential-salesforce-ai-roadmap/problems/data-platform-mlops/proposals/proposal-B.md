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

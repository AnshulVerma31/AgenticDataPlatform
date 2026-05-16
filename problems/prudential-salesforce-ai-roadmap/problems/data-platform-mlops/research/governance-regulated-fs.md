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

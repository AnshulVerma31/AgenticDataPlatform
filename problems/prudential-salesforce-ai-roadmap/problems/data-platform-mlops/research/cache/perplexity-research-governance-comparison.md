# Data Governance for Regulated Financial Services - Deep Research

Source: Perplexity Research (2026-05-16)

## Key Findings

### Platform Comparison for Financial Services Governance

| Capability | Salesforce Data Cloud | Databricks Unity Catalog | Microsoft Purview |
|-----------|---------------------|------------------------|-------------------|
| Primary scope | CRM/customer data | Lakehouse data + ML models | Enterprise-wide (Azure, M365, multi-cloud) |
| Target users | Business users, CRM admins | Data engineers, data scientists | Compliance officers, data stewards |
| Data cataloging | Customer-centric metadata | Deep lakehouse-native discovery | Broad scanning 200+ sources, AI-powered Copilot |
| Lineage depth | Limited to Data Cloud objects | Automatic real-time column-level across all code | Entity + column-level, scan-based |
| Access controls | Object/field-level in Salesforce | Row/column-level, real-time enforcement | Sensitivity labels, DLP integration |
| Audit trails | Salesforce Shield audit trail | Built-in audit logging | Enterprise compliance reporting |
| Cost model | Per Data Cloud license | Included with Premium/Enterprise | Pay-per-governed-asset (Jan 2025) |
| AI/ML governance | None (no native MLOps) | Model lineage, MLflow 3.0, AI agent governance | DSPM for AI, Copilot governance, Azure AI Foundry |
| Best for | CRM data governance | Lakehouse operational governance, ML/AI | Enterprise compliance, Microsoft ecosystem |

### Compliance Certifications
- **Salesforce**: SOC 1/2/3, ISO 27001/27017/27018, FedRAMP High, HIPAA, PCI DSS, C5 (Germany)
- **Databricks**: SOC 2 Type II, ISO 27001, FedRAMP Moderate, HIPAA, PCI DSS
- **Microsoft Purview**: SOC 1/2/3, ISO 27001, FedRAMP High, HIPAA, PCI DSS, FINRA (financial services specific)

### Data Cloud Governance Specifics
- Data Cloud Governance (GA 2024): consent management, data classification, access controls within Data Cloud
- Shield Platform Encryption for data at rest
- Event Monitoring for security audit trails
- Limited lineage: tracks data from ingestion to DMO, but not full enterprise lineage
- No cross-platform lineage (doesn't track data once it leaves Salesforce or in federated queries)

### Zero-Copy Data Governance
- Zero-copy respects source system's access controls (Snowflake/Databricks enforce their own)
- Data Cloud applies its own consent and classification rules on top
- Gap: no unified lineage view across Data Cloud + external lakehouse
- Challenge: who governs federated data? Source system or Data Cloud?
- Recommendation: use Purview as enterprise-wide governance overlay

### SR 11-7 Model Risk Management
- Salesforce: NOT adequate. No model validation framework, no independent review support, no model inventory
- Databricks: Strong. Unity Catalog tracks model lineage, MLflow provides experiment history, supports independent validation
- Azure ML + Purview: Strong. Responsible AI dashboard, model documentation, Purview tracks model assets

### GDPR Data Subject Requests
- Salesforce: Good for CRM data (Individual object delete, consent management). Limited for Data Cloud DLOs
- Databricks: Supports Delta Lake deletion (GDPR compliance via VACUUM + DELETE)
- Purview: Discovery and classification across enterprise for data subject access requests

### Insurance Regulatory Audits
- Salesforce: Adequate for CRM/customer data audit trails via Shield
- Databricks: Strong for analytical data and model audit trails
- Purview: Best for enterprise-wide regulatory reporting and compliance posture

### Recommended Architecture for Prudential
- **Enterprise governance layer**: Microsoft Purview (cross-platform visibility)
- **Lakehouse governance**: Databricks Unity Catalog (data + ML model governance)
- **CRM governance**: Salesforce Shield + Data Cloud Governance (customer data)
- **Integration**: Purview scans both Databricks and Salesforce for unified catalog
- Data Cloud governance is necessary but NOT sufficient for regulated FS requirements

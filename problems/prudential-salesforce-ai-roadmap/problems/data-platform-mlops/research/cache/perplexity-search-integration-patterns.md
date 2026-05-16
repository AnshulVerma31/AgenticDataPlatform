# Data Cloud Integration Patterns with External Lakehouses - Search Results

Source: Perplexity Search (2026-05-16)

## Key Findings

### Zero-Copy Architecture
- In Q3 FY2026: 15 trillion records flowed through Zero-Copy connectors (of 32 trillion total)
- Nearly half of all enterprise data entering Data Cloud never physically enters Data Cloud
- Cost: 70 Data Cloud credits per million records (zero-copy) vs 2,000 credits (physical ingest) = 28.5x savings
- Bidirectional: Data Cloud queries external data AND external platforms query Data Cloud data

### Technical Architecture
- Built on Apache Iceberg as open table format
- 4 million Iceberg tables spanning 50 petabytes managed by Data Cloud
- Powered by Spark, Hyper, and Trino processing engines
- Query pushdown: federated queries push filters/aggregates to source systems
- Three access patterns: physical ingest, zero-copy live query, zero-copy cached acceleration

### Supported Connectors
- **Snowflake**: Bidirectional zero-copy, query pushdown
- **Databricks**: Zero-copy via Delta Sharing + Iceberg interop
- **Google BigQuery**: Zero-copy federation
- **Amazon Redshift**: Zero-copy federation
- **Apache Iceberg REST Catalog**: Generic connector for any Iceberg-compatible system

### Integration Pattern: Data Cloud as Complement to Lakehouse

**Pattern 1: Lakehouse-Primary, Data Cloud for CRM Activation**
- All enterprise data lives in Databricks/Snowflake/Fabric
- Data Cloud zero-copy reads from lakehouse for profile unification
- Unified profiles activate in Salesforce CRM workflows
- ML models trained on lakehouse, predictions pushed to Salesforce via BYOM

**Pattern 2: Data Cloud for Customer Data, Lakehouse for Analytics**
- Customer interaction data flows into Data Cloud for identity resolution
- Resolved profiles federated back to lakehouse for analytics
- Lakehouse handles heavy analytical workloads, ML training
- Data Cloud handles real-time personalization, CRM activation

**Pattern 3: Model Builder BYOM Integration**
- Data curated in Data Cloud using batch transforms
- Python SDK connector brings Data Cloud DMOs into Databricks
- Models trained in Databricks, registered in Salesforce
- Predictions scored in near real-time, embedded in CRM workflows
- Supports TensorFlow, PyTorch, XGBoost frameworks

### Salesforce Model Builder + Databricks Workflow
1. Data from diverse sources consolidated in Data Cloud
2. Training dataset prepared using Data Cloud batch transforms
3. Python SDK connector brings data to Databricks
4. Model trained in Databricks notebooks
5. Endpoint created for model deployment and scoring in Data Cloud
6. Records scored, predictions embedded in Salesforce automation flows

### Key Architectural Decisions for Prudential
- Data Cloud is NOT a replacement for lakehouse — it is a complement
- Use lakehouse (Databricks/Fabric) as primary data platform for all analytical workloads
- Use Data Cloud specifically for: customer profile unification, real-time personalization, CRM activation
- Use zero-copy to avoid data duplication and reduce costs
- Use BYOM to operationalize ML predictions within CRM workflows

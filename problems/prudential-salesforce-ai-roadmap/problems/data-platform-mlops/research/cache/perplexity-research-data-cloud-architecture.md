# Salesforce Data Cloud Architecture - Deep Research

Source: Perplexity Research (2026-05-16)

## Key Findings

### Storage Architecture
- Data Cloud (rebranded Data 360) uses **Apache Iceberg over Parquet** as its native lakehouse format
- No Delta Lake used internally - Iceberg is the sole open table format
- Tiered storage: Lakehouse layer (Iceberg/Parquet) + Real-time Low Latency Store (key-value) + Milvus vector database
- Manages 4 million Iceberg tables spanning 50 petabytes of data
- Logical data model: Data Source Objects (DSOs) → Data Lake Objects (DLOs) → Data Model Objects (DMOs)

### Query Engines
- **Tableau Hyper**: Primary columnar SQL engine for interactive analytics, supports vectorized execution
- **Apache Spark**: Batch/streaming processing, identity resolution, embedding pipelines
- **Trino**: Query federation layer for cross-system SQL pushdown
- Unified query combines structured tables + keyword indexes + vector indexes

### Lakehouse Capabilities
- Zero-copy federation: bidirectional access to Snowflake, Databricks, BigQuery, Redshift without data movement
- In Q3 FY2026: 32 trillion records ingested, 15 trillion via zero-copy (341% YoY growth)
- Zero-copy costs 70 credits per million records vs 2,000 for physical ingest (28.5x reduction)
- Iceberg REST catalog connector supports external Iceberg tables as first-class sources
- JDBC driver exposes Data Cloud SQL to external BI tools

### Compute Scalability
- Kubernetes-based Hyperforce infrastructure with horizontal/vertical autoscaling
- Targeting 100x scale increases for Data Cloud workloads
- Identity resolution: scaled from 50 million to 2 billion source records
- More tightly managed and workload-specific than general-purpose Databricks/Snowflake
- Not a general-purpose analytical fabric - optimized for customer/engagement data

### vs. Databricks/Snowflake/Fabric
- Data Cloud is a "hybrid application-first lakehouse" designed to sit alongside, not replace, Databricks/Snowflake
- Lacks general-purpose SQL warehouse capabilities (ad-hoc analytics at scale)
- No support for arbitrary analytical workloads outside customer/engagement domain
- Cannot serve as a primary data platform for all enterprise data workloads
- Designed for interoperability, not replacement

### Limitations
- Incremental change tracking (Data Actions) not supported for Iceberg File Federation tables
- More opinionated/constrained than open lakehouse platforms
- No raw SQL warehouse for arbitrary data engineering workloads
- Compute is workload-specific, not general-purpose

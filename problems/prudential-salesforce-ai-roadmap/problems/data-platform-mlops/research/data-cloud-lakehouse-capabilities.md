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

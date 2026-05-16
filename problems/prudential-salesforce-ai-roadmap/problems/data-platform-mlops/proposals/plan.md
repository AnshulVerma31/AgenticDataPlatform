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

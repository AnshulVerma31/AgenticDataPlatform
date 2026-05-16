# Perplexity Search: Salesforce Data Cloud Scale and Limits

Source: Perplexity Search, 2026-05-16

## Key Sources and Findings

### 1. Data Cloud Limits (Salesforce Help)
URL: https://help.salesforce.com/s/articleView?language=en_US&id=sf.c360_a_limits_and_guidelines.htm

**Ingestion Limits:**
- Max fields per data stream: 1,050
- Max fields of single type: 800
- Total data streams: 5,000
- Total data lake objects (DLOs): 5,000
- Total data models: 7,500
- S3 connector: up to 100M rows or 50 GB per object
- Optimal CSV file size: 500 MB
- Max files per scheduled run: 1,000
- Max uncompressed CSV: 200 GB
- Max compressed parquet: 100 GB
- Max data for upsert: 50 GB per run
- Max data for full refresh: 1,000 GB (1 TB)

**Calculated Insights:**
- Max execution time: 2 hours
- Max nested insights: 4
- Max dimensions per insight: 10
- Max measures per insight: 50
- Total insights per tenant: 300

**Segmentation:**
- Processed records for rapid segments: 600 million
- Max Einstein segments per month: 160

### 2. Data Cloud Engineering (Salesforce Engineering Blog)
URL: https://engineering.salesforce.com/unlocking-data-clouds-secret-for-scaling-massive-data-volumes-and-slashing-processing-bottlenecks/
- Largest non-banking financial customer (India): ~500 million customers
- Required end-to-end processing in 30-40 minutes (usual SLA: 1-2 hours)
- Used autoscaling, AWS Graviton, spot/reserved instances
- Platform designed to scale to "100 times current capacity"
- Supports orchestration of thousands of nodes

### 3. Data Cloud Architecture
URL: https://engineering.salesforce.com/inside-data-clouds-new-high-throughput-low-latency-service-powering-agentforce/
- Scaled unstructured data capabilities 3x post-Dreamforce 2024
- Zero Copy solution for external data stores (S3, Azure Blob, GCS)
- Near real-time ingestion via file notifications
- Sub-minute streaming ingestion available
- On-demand Spark streaming reduced cluster spend by 50%

### 4. Data Cloud Processed Volume
URL: https://www.ksolves.com/guides/salesforce-data-cloud
- Q2 2024: processed 2.3 quadrillion records (147% YoY increase)
- Real-time streaming from Kafka, Google Pub/Sub, Amazon Kinesis
- Sub-second freshness for operational use cases

### 5. Accelerated Data Ingestion (Beta)
URL: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-accelerated-ingestion.html
- DLO direct ingestion: data available in real-time layer within ~1 minute
- Enabled for both batch and streaming modes
- Supports identity resolution, calculated insights, segmentation, actions

### Key Distinction
Data Cloud is a data platform (ingestion, unification, activation) — NOT an ML training platform. Einstein Discovery's training limits (20M rows, 50 columns) are separate from Data Cloud's ingestion scale. The gap: Data Cloud can ingest massive volumes, but Einstein Discovery can only train on a tiny fraction of that data.

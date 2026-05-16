# H4: Salesforce Data Cloud is NOT Best-in-Class as Data Platform, and MLOps Capabilities are Inferior

**Parent**: `prudential-salesforce-ai-roadmap/problem.md`

## Context

Salesforce Data Cloud (formerly Genie, formerly CDP) positions itself as a unified data platform with real-time customer profiles, zero-copy data sharing, and embedded analytics. However, it originated as a Customer Data Platform — not a general-purpose lakehouse. Meanwhile, Databricks (Unity Catalog, Delta Lake), Azure Fabric, and Snowflake offer purpose-built data platforms with mature MLOps capabilities.

For Prudential, the data platform decision underpins all AI workloads. The question is whether Data Cloud can serve as a primary data platform — or whether it plays a narrower complementary role alongside a dedicated lakehouse, with Salesforce having minimal MLOps relevance.

## Core Question

Can Salesforce Data Cloud serve as Prudential's primary data platform for AI workloads and provide adequate MLOps capabilities — or is it fundamentally a CDP that complements (but cannot replace) Databricks/Azure Fabric/Snowflake, with no meaningful MLOps story?

## Scope

**In Scope**:
- Data Cloud architecture: storage formats, query engine, compute model, data sharing
- Comparison with Databricks (Unity Catalog, MLflow), Azure Fabric, Snowflake for lakehouse capabilities
- MLOps: model registry, experiment tracking, CI/CD for models, monitoring, retraining automation
- Data governance: cataloging, lineage, access controls, audit trails for regulated FS
- Data Cloud's legitimate CDP strengths: identity resolution, real-time profiles, CRM activation
- Integration patterns: Data Cloud as complement to external lakehouse

**Out of Scope**:
- Application-layer AI capabilities (covered by H1, H2, H3)
- Customer engagement orchestration (covered by H5)
- CRM data model and operational CRM data flows

## Success Criteria

- [ ] Clear comparison of Data Cloud vs. Databricks/Fabric/Snowflake on lakehouse capabilities
- [ ] Assessment of Salesforce MLOps capabilities vs. MLflow/Vertex AI/SageMaker
- [ ] Identification of Data Cloud's legitimate strengths (CDP, real-time profiles, CRM unification)
- [ ] Governance capability comparison for regulated financial services requirements
- [ ] Verdict: Salesforce best-in-class (unlikely), complementary (likely), or irrelevant for data platform

## Sub-Hypotheses to Test

### H4.1: Data Cloud lacks lakehouse-grade capabilities compared to Databricks/Fabric
- **Test**: Compare storage formats (open table formats), query engines, compute scalability, analytical workloads
- **Data needed**: Data Cloud architecture docs vs. Databricks Unity Catalog / Azure Fabric capabilities

### H4.2: MLOps capabilities are absent or primitive in Salesforce
- **Test**: Compare Einstein model lifecycle management vs. MLflow/Databricks/Vertex AI/SageMaker
- **Data needed**: Einstein model deployment, monitoring, retraining automation vs. full MLOps platforms

### H4.3: Data Cloud has legitimate value as a real-time customer profile layer complementing a primary lakehouse
- **Test**: Assess identity resolution, real-time unification, CRM activation strengths
- **Data needed**: CDP comparison (Data Cloud vs. Segment, mParticle); integration patterns with lakehouses

### H4.4: Data governance capabilities are insufficient for regulated financial services
- **Test**: Compare cataloging, lineage, access controls, audit trails against Unity Catalog / Purview
- **Data needed**: Compliance certifications, governance features, regulatory audit support

## Research Priorities

| Priority | Question | Why It Matters |
|----------|----------|----------------|
| Must | Does Data Cloud support open table formats (Delta/Iceberg) and SQL analytics at lakehouse scale? | Determines whether it's a real data platform or just a CDP |
| Must | What MLOps tooling exists in Salesforce vs. Databricks/Azure ML? | ML lifecycle management is non-negotiable for production AI |
| Should | What is Data Cloud's genuine CDP value (identity resolution, real-time profiles)? | Identifies where Salesforce adds value without overreaching |
| Should | How does Data Cloud governance compare to Unity Catalog/Purview for regulated industries? | Insurance compliance is non-negotiable |

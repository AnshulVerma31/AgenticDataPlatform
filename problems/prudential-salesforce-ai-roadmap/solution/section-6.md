# Risk, Governance, and Vendor Strategy

The multi-platform architecture — Salesforce for customer engagement, Databricks for lakehouse/MLOps, Azure OpenAI for generative AI, LangGraph for agentic orchestration — delivers best-in-class capability per domain but introduces compounding cross-cutting risks that require deliberate mitigation. Six risk categories demand integrated governance.

## Integrated Risk Register

### 1. Vendor Lock-in and Platform Dependency

The recommended architecture distributes critical capabilities across four primary vendors. Each creates distinct lock-in vectors:

| Platform | Lock-in Mechanism | Switching Cost | Severity |
|----------|------------------|----------------|----------|
| Salesforce CRM + Data Cloud | Customer data gravity, workflow embedding, identity resolution at 2B+ records, 12+ year institutional adoption | Prohibitive (3-5 years, $10M+) | High |
| Databricks | Unity Catalog metadata, MLflow experiment history, Delta Lake optimizations | High (12-18 months migration) | Medium |
| Azure OpenAI | Fine-tuned models (RFT/LoRA), prompt libraries, Private Link configurations | Medium (6-12 months, models portable) | Medium |
| MuleSoft | Integration logic, API management, Agentforce connectivity | High (tied to Salesforce) | Medium |

**Mitigation strategy**: Adopt open standards aggressively — Apache Iceberg for storage (already native to Data Cloud and Databricks), MCP/A2A for agent interoperability (submitted for open governance and expected to mature under industry stewardship), and MLflow for experiment portability. Contractually require data export in open formats. Maintain architectural separation between orchestration logic and platform-specific implementations.[^1][^2]

### 2. Multi-Platform Governance Complexity

Three governance planes must operate coherently without creating compliance gaps:

| Governance Layer | Platform | Scope | Gap |
|-----------------|----------|-------|-----|
| Enterprise | Microsoft Purview | 200+ sources, cross-platform lineage | Does not govern Salesforce-internal operations |
| Lakehouse | Databricks Unity Catalog | Data + ML models + agents | No visibility into Data Cloud transformations |
| CRM | Salesforce Shield + Data Cloud Governance | Customer/CRM data, consent | No enterprise-wide lineage; limited to CRM scope |

The fundamental risk: **no single platform provides end-to-end governance**. A model trained in Databricks, served via BYOM through Data Cloud, and consumed by Agentforce creates a lineage chain that spans all three governance planes. Audit trail continuity for insurance regulators requires manual stitching today.

**Mitigation**: Establish an AI Governance Committee with cross-platform authority. Implement a unified metadata layer (Purview as overlay) that ingests audit events from all three platforms. Define governance SLAs: lineage must be traceable within 4 hours for any AI-influenced customer decision.[^3]

### 3. Regulatory Compliance Gaps

Two critical regulatory exposures require immediate attention:

**Trust Layer masking disabled for agents**: Salesforce's own documentation confirms that "data masking for LLMs is disabled for agents." This means Agentforce Sales Coach, claims intake agents, and customer service agents operate without PII masking — a direct exposure under state insurance privacy regulations, NAIC AI Model Bulletin requirements, and potentially HIPAA for health insurance data. This gap affects every Agentforce deployment recommended in the customer engagement and generative AI domains.[^1]

**SR 11-7 model risk management**: Federal Reserve SR 11-7 requires comprehensive model risk management including inventory, validation, monitoring, and documentation for all models influencing financial decisions. Salesforce provides zero MLOps capabilities — no experiment tracking, no model registry with validation workflows, no drift detection. Models consuming predictions via BYOM lack the lifecycle documentation required for regulatory examination. Only Databricks Unity Catalog + MLflow provides SR 11-7-grade model governance in the recommended stack.[^3]

| Regulatory Requirement | Current Gap | Required Action | Timeline |
|----------------------|-------------|-----------------|----------|
| PII masking for agents | Disabled in Agentforce | Field-level restrictions + custom pre-processing pipeline | Before production deployment |
| SR 11-7 model inventory | No Salesforce support | Unity Catalog model registry with validation framework | Months 1-3 |
| NAIC AI Model Bulletin | No centralized AI decision logging | Unified audit pipeline (OpenTelemetry) across all platforms | Months 3-6 |
| Insurance audit trails | CRM-only (Salesforce Shield) | Cross-platform lineage via Purview overlay | Months 6-9 |

### 4. Talent and Skills Requirements

The multi-platform architecture demands capabilities that rarely coexist in a single team:

| Capability | Platform | Current Market Availability | Risk Level |
|-----------|----------|---------------------------|------------|
| LangGraph/Python orchestration engineering | Agentic layer | Scarce (framework < 2 years old) | High |
| ML engineering (fine-tuning, RFT) | Azure OpenAI | Moderate (growing talent pool) | Medium |
| Databricks MLOps (Unity Catalog, MLflow) | Lakehouse | Moderate | Medium |
| Salesforce Agentforce configuration | CRM layer | Growing (low-code, faster ramp) | Low |
| Cross-platform integration architecture | All layers | Very scarce | High |

Total headcount requirement across domains: 2-3 ML engineers for fine-tuning, LangGraph orchestration engineers, Salesforce Agentforce administrators, and critically, integration architects who understand all four platforms. The cross-platform architect role is the binding constraint — these individuals must understand Salesforce data flows, lakehouse architecture, LLM deployment patterns, and agent orchestration simultaneously.[^1][^2]

**Mitigation**: Hire cross-platform architects first (binding constraint). Use managed services aggressively (LangGraph Platform, Azure AI Foundry, Databricks Serverless) to reduce operational burden. Partner with systems integrators for initial builds while internal teams ramp. Budget $400K-$750K Year 1 engineering investment per domain.[^2]

### 5. Cost Trajectory Divergence

Platform pricing models are moving in opposite directions, creating widening cost differentials over a 3-year horizon:

| Trend | Direction | Evidence | Impact |
|-------|-----------|----------|--------|
| Salesforce per-user licensing | Rising | 6% increase August 2025; Agentforce premium at $550/user/month | Compounds annually against fixed agent headcount |
| Foundation model API pricing | Falling rapidly | 99% reduction (GPT-4 → GPT-4o-mini equivalent); continued deflation | Direct access becomes cheaper each quarter |
| Databricks consumption | Stable/declining | Serverless reduces idle cost; DBU pricing competitive | Predictable scaling |
| MuleSoft integration licensing | Rising | Additional cost for every non-Salesforce connection | Scales with architecture complexity |

At 500 insurance agents, the Salesforce-only generative AI path costs $750K-$3.3M/year versus $400K-$800K/year for direct model access at Year 2+. The divergence accelerates: Salesforce captures value through per-seat pricing while hyperscalers compete on per-token cost that deflates with hardware advances.[^1]

**Mitigation**: Negotiate multi-year Salesforce contracts with price caps (maximum 5% annual increase). Include contractual exit clauses if Salesforce does not address Trust Layer masking gap within 12 months. Reserve the right to migrate GenAI use cases (UC6, UC8) to direct access if Salesforce exceeds $150/user/month threshold. Structure Azure/Databricks as consumption-based to benefit from continued price deflation.

### 6. Integration Fragility

The layered architecture creates integration dependencies that represent single points of failure:

| Integration Point | Failure Mode | Blast Radius | Mitigation |
|-------------------|-------------|--------------|------------|
| Zero-copy federation (Data Cloud ↔ Databricks) | Schema drift, credential expiry | ML predictions stop flowing to CRM | Automated schema validation; dual-path fallback |
| BYOM model endpoints | Latency spike, endpoint failure | Real-time predictions unavailable in agent workflows | Circuit breakers; cached fallback predictions |
| MuleSoft → core insurance systems | API versioning conflicts | Agentforce agents cannot access policy/claims data | API versioning strategy; contract testing |
| MCP/A2A agent delegation | Protocol immaturity (< 2 years) | Cross-platform agent handoff fails | Graceful degradation to human routing |

The agentic AI market is at Gartner's "Peak of Inflated Expectations" — Gartner projects that more than 40% of agentic AI projects will be canceled by end of 2027. Standards (MCP, A2A) are less than 2 years old. The risk of integration fragility is elevated during the 2026-2028 maturity trough.[^2]

**Mitigation**: Implement circuit breakers at every cross-platform boundary. Design for graceful degradation (agent workflows must function, albeit with reduced AI capability, when any single integration fails). Conduct quarterly architecture reviews to identify emerging fragility. Budget 15-20% of integration engineering capacity for resilience testing.

## Vendor Negotiation Strategy

| Vendor | Leverage Point | Negotiation Priority |
|--------|---------------|---------------------|
| Salesforce | Multi-year commitment across CRM + Data Cloud + Agentforce | Price caps; Trust Layer masking fix commitment with timeline; contractual data portability in Iceberg format |
| Microsoft/Azure | Competing with Google Vertex AI for GenAI workloads | Volume commitments for reserved capacity pricing; Private Link included; fine-tuning compute discounts |
| Databricks | Competing with Azure Fabric and Snowflake | Multi-year consumption commitment for discount tier; Unity Catalog + MLflow bundled; professional services for SR 11-7 setup |
| MuleSoft | Bundled with Salesforce but separable | Cap integration volume pricing; require MCP connector GA timeline; negotiate based on alternative (direct API integration) |

The overarching negotiation posture: Prudential commits to Salesforce for customer engagement (where it is genuinely best-in-class) but explicitly reserves the right to use alternatives for GenAI, agentic orchestration, and data platform. This prevents Salesforce from bundling AI capabilities at premium pricing by leveraging CRM lock-in.

[^1]: [../generative-ai/solution.md](../generative-ai/solution.md)
[^2]: [../agentic-ai/solution.md](../agentic-ai/solution.md)
[^3]: [../data-platform-mlops/solution.md](../data-platform-mlops/solution.md)
[^4]: [../customer-engagement/solution.md](../customer-engagement/solution.md)

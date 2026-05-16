# Integrated Target Architecture

The domain-by-domain assessments each converge on a layered architecture pattern — predictive analytics, generative AI, agentic AI, and data platform analyses independently prescribe the same structural separation: external platforms for intelligence production, Salesforce for customer engagement delivery, and standards-based integration between them. This section consolidates those patterns into a single coherent enterprise AI stack.

## Three-Layer Architecture

Prudential's target state comprises three distinct architectural layers, each assigned to the platform where it is genuinely best-in-class.

**Layer 1 — Data and Intelligence Production (Databricks + Azure ML + Azure OpenAI)**

This layer handles all computationally intensive work: data engineering, model training, GenAI inference, and cross-system orchestration. It operates on the full enterprise data estate — policies, claims, financials, actuarial tables, behavioral signals, and external enrichments — without the scale constraints that characterize CRM-embedded alternatives.

| Function | Technology | Role |
|----------|-----------|------|
| Enterprise lakehouse | Databricks (Delta Lake / Iceberg) | Unified storage for all analytical data; petabyte-scale; open formats |
| Data engineering | Databricks Workflows + dbt | ETL/ELT pipelines, feature engineering, data quality |
| MLOps | MLflow 3.0 + Unity Catalog | Experiment tracking, model registry, CI/CD, drift monitoring, SR 11-7 compliance |
| ML training | Databricks GPU clusters + Azure ML | Insurance-grade models requiring 100M+ rows, 200+ features, deep learning |
| Generative AI | Azure OpenAI (GPT-4.1/5.x) + Vertex AI | Fine-tuned models (LoRA, RFT), multi-modal generation, streaming inference |
| Agentic orchestration | LangGraph on Azure/EKS | Graph-based state machines for multi-system workflows (claims adjudication, underwriting) |
| Governance | Unity Catalog + Microsoft Purview | Column-level security, model lineage, enterprise-wide cataloging, regulatory reporting |

**Layer 2 — Customer Intelligence and Data Unification (Salesforce Data Cloud)**

Data Cloud operates as the customer data platform — not a general-purpose lakehouse, but a best-in-class CDP that unifies customer identity, maintains real-time profiles, and activates intelligence within CRM workflows.

| Function | Technology | Role |
|----------|-----------|------|
| Identity resolution | Data Cloud (Spark + Lucene) | 2B+ record-scale deterministic and fuzzy matching in tens of milliseconds[^1] |
| Real-time profiles | Data Cloud tiered architecture | Sub-second profile updates feeding personalization and agent grounding |
| Zero-copy federation | Iceberg REST catalog connectors | Bidirectional data access with lakehouse at 28.5x cost savings vs. physical ingestion[^1] |
| ML prediction consumption | BYOM / Model Builder | External model scores registered as calculated fields in CRM workflows |
| Segment activation | Data Cloud audiences | Combined signals (ML scores + behavioral + transactional) drive Marketing Cloud journeys |
| Vector search | Milvus-based vector store | RAG grounding for Agentforce using enterprise customer documents |

**Layer 3 — Customer Engagement and Delivery (Salesforce CRM + Agentforce)**

The engagement layer is where Salesforce is genuinely best-in-class: surfacing intelligence to agents and customers within native CRM workflows with zero context-switching.

| Function | Technology | Role |
|----------|-----------|------|
| Agent-facing intelligence | Einstein Discovery + Next-Best-Action | CRM-native predictions (churn, upsell, renewal) and recommendations |
| Customer-facing agents | Agentforce | Claims FNOL, policy servicing, proactive outreach — 4-6 week deployment[^2] |
| GenAI for CRM tasks | Agentforce Sales Coach + Prompt Builder | Pre-pitch support, live coaching on CRM-proximate data[^3] |
| Campaign orchestration | Marketing Cloud + Data Cloud segments | Omnichannel activation on unified profiles and ML-derived segments |
| Service automation | Service Cloud + Agentforce | Intelligent case routing, escalation prediction, automated resolution |

## Integration Patterns

The architecture's coherence depends on well-defined integration mechanisms connecting layers without creating brittle dependencies.

**Zero-Copy Federation (Layer 1 ↔ Layer 2)**

The primary data integration pattern. Data Cloud reads lakehouse tables directly via Iceberg REST catalog — no physical data movement, no ETL lag, no storage duplication. Bidirectional: the lakehouse also reads Data Cloud's CRM interaction data for analytical workloads. In production, 47% of Data Cloud's 32 trillion quarterly records flow through zero-copy connectors[^1].

**BYOM Model Delivery (Layer 1 → Layer 2 → Layer 3)**

Models trained on Databricks/Azure ML register their scoring endpoints via Einstein Studio's Model Builder. Predictions materialize as calculated fields on Data Cloud profiles, then activate natively in CRM workflows — appearing on Lightning pages, feeding Next-Best-Action engines, and grounding Agentforce conversations. Batch scoring handles millions of records daily; real-time scoring routes through external endpoints with sub-100ms latency[^4].

**MCP and A2A Protocol Bridge (Layer 1 ↔ Layer 3)**

For agentic workflows spanning both layers, Model Context Protocol (MCP) servers expose backend systems (policy administration, claims engines, underwriting platforms) to both the LangGraph orchestration layer and Agentforce. The Agent-to-Agent (A2A) protocol — submitted for open governance and expected to mature under industry stewardship — enables cross-platform delegation: an Agentforce customer-facing agent can delegate complex multi-system tasks to a LangGraph orchestrator without architectural coupling[^2]. MuleSoft provides the Agentforce-side MCP connector; the orchestration layer accesses MCP servers directly.

**API-Based Real-Time Scoring (Layer 1 → Layer 3)**

For latency-sensitive interactions that exceed Einstein's 50,000 on-demand predictions per day or 25 concurrent request limits, CRM workflows call external Azure ML/Databricks serving endpoints directly. This bypasses Data Cloud intermediation for use cases requiring thousands of concurrent real-time predictions[^4].

## Cross-Domain Integration Map

Each AI capability domain slots into this architecture at specific integration points:

| Domain | Layer 1 (Intelligence) | Layer 2 (Data Cloud) | Layer 3 (Engagement) | Integration Pattern |
|--------|----------------------|---------------------|---------------------|-------------------|
| Predictive analytics | Model training (100M+ rows, 200+ features) | Score ingestion as calculated fields | NBA, Prediction Builder, Agentforce grounding | Zero-copy + BYOM batch |
| Generative AI | Fine-tuned LLMs (Azure OpenAI), multi-modal (Vertex AI) | Vector store for RAG grounding | Agentforce Sales Coach, Prompt Builder (simple tasks) | API streaming + MCP |
| Agentic AI | LangGraph orchestration (claims, underwriting) | Profile context for agent grounding | Agentforce (customer-facing FNOL, servicing) | MCP/A2A delegation |
| Data platform | Databricks lakehouse (all enterprise data) | CDP (customer identity, real-time profiles) | CRM data consumption | Zero-copy bidirectional |
| MLOps | MLflow lifecycle (registry, monitoring, CI/CD) | BYOM registration interface | Prediction consumption in workflows | Model Builder connector |

## Architectural Principles

Five principles govern platform allocation decisions within this architecture:

1. **Compute-intensive work stays in Layer 1** — any workload requiring >20M rows, >50 features, GPU compute, custom algorithms, or sub-100ms latency at scale runs on Databricks/Azure ML, never on Salesforce infrastructure.

2. **Customer identity and activation stay in Layer 2** — Data Cloud's identity resolution and real-time profile capabilities are genuinely differentiated; no other platform replicates its depth of CRM-embedded activation.

3. **Zero-copy over physical movement** — data moves logically, not physically. The 28.5x cost advantage and elimination of synchronization drift make zero-copy the default integration pattern.

4. **Standards-based interoperability over proprietary coupling** — MCP/A2A protocols enable component replacement without re-architecture. Quarterly reviews assess whether platform assignments remain optimal as the market matures.

5. **Governance follows the data** — Unity Catalog governs the lakehouse, Data Cloud Governance manages CRM consent and field security, and Microsoft Purview provides the enterprise-wide overlay for cross-platform lineage and regulatory reporting.

[^1]: [../data-platform-mlops/solution.md](../data-platform-mlops/solution.md)
[^2]: [../agentic-ai/solution.md](../agentic-ai/solution.md)
[^3]: [../generative-ai/solution.md](../generative-ai/solution.md)
[^4]: [../predictive-analytics/solution.md](../predictive-analytics/solution.md)

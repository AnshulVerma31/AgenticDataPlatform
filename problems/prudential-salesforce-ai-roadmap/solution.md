---
tool: concatenate_files
date: 2026-05-16
parts:
  - solution/section-1.md
  - solution/section-2.md
  - solution/section-3.md
  - solution/section-4.md
  - solution/section-5.md
  - solution/section-6.md
  - solution/section-7.md
---

# Executive Summary

Prudential should adopt Salesforce AI capabilities in one of five assessed domains and prefer dedicated alternatives in the remaining four. Applying the guiding principle — Salesforce only where genuinely best-in-class — yields a clear, defensible platform strategy: Salesforce owns customer engagement orchestration; Azure/Databricks owns analytics, MLOps, and generative AI; open frameworks own cross-system agentic workflows.

## The Core Finding

Salesforce's AI portfolio (Einstein, Data Cloud, Agentforce) is structurally optimized for CRM-embedded experiences. Where the user is an insurance agent working within Salesforce and the primary data is CRM-native, Salesforce delivers measurable superiority — 2.3 hours saved per agent per day, 37% more policies handled, and 31% faster call handling[^5]. Prudential Financial's own Agentforce deployment validates this directly[^5].

Outside this domain, Salesforce's architectural constraints — 20M row training limits, zero fine-tuning capability, absent MLOps, and intermediated cross-system access — make it materially inferior to purpose-built platforms that operate at enterprise scale without artificial ceilings[^1][^2][^3][^4].

## Platform Verdict Scorecard

| AI Domain | Salesforce Rating | Recommended Platform | Rationale |
|-----------|:-----------------:|---------------------|-----------|
| **Customer Engagement** | Best-in-class | Salesforce (Einstein NBA + Agentforce + FSC) | Only platform embedding AI within the agent's primary system of work; Gartner #1 CRM CEC 2025; Prudential's own validated deployment |
| **Predictive Analytics** | Inferior | Azure ML / Databricks | 20M row cap vs. petabyte-scale; 50 columns vs. hundreds; no deep learning; 50K on-demand predictions/day vs. millions |
| **Generative AI** | Inferior | Azure OpenAI / Vertex AI | Zero fine-tuning; abstracted model selection; data masking disabled for agents; per-user pricing 2-4x more expensive at scale |
| **Agentic AI** | Competitive | LangGraph + Agentforce (layered) | Agentforce strong for CRM-adjacent agents; inferior for cross-system orchestration requiring 5+ backend integrations without intermediation |
| **Data Platform / MLOps** | Complementary | Databricks (lakehouse) + Data Cloud (CDP layer) | Data Cloud is a best-in-class CDP but has zero MLOps capability; cannot serve as primary data platform |

## Strategic Recommendations

**1. Adopt Salesforce for customer engagement immediately.** Deploy Agentforce and Einstein Next-Best-Action within Financial Services Cloud for agent-facing use cases (hyper-personalized offerings, pre-sales intelligence, service AI). This leverages existing infrastructure with 4-6 week time-to-value.

**2. Establish a lakehouse-primary data architecture.** Databricks (or Azure Fabric) serves as the enterprise data platform with full MLOps (experiment tracking, model registry, drift monitoring, SR 11-7 compliance). Data Cloud operates as the customer intelligence layer via zero-copy federation — not as the data platform itself[^4].

**3. Build generative AI on direct model access.** Azure OpenAI and Vertex AI provide fine-tuning, private network isolation, customer-managed encryption, and pay-per-token economics that Salesforce cannot match. Reserve Salesforce for simple CRM-embedded GenAI (pre-pitch summaries, basic coaching) where deployment speed outweighs customization depth[^2].

**4. Layer agentic architecture by workflow type.** Agentforce handles customer-facing agents (FNOL, servicing, outreach); LangGraph or cloud-native orchestration handles complex cross-system workflows (claims adjudication, underwriting) with direct API access. MCP/A2A standards bridge the layers[^3].

**5. Resist incumbency bias in future decisions.** Apply the decision framework consistently: if a use case requires data scale beyond 20M rows, model customization beyond prompts, or orchestration beyond CRM boundaries, it belongs on a dedicated platform regardless of Salesforce's roadmap promises.

## Investment Posture

The recommended architecture is not anti-Salesforce — it positions Salesforce where it genuinely excels while preventing the organization from forcing enterprise AI workloads through a platform architecturally constrained for CRM optimization. Total first-year investment across all domains is estimated at $2.5-4.5M, with Salesforce licensing representing roughly 30-40% of the total — concentrated in the domain where it delivers clear best-in-class value.

[^1]: [predictive-analytics/solution.md](predictive-analytics/solution.md)
[^2]: [generative-ai/solution.md](generative-ai/solution.md)
[^3]: [agentic-ai/solution.md](agentic-ai/solution.md)
[^4]: [data-platform-mlops/solution.md](data-platform-mlops/solution.md)
[^5]: [customer-engagement/solution.md](customer-engagement/solution.md)

# Platform Verdict Scorecard

The following scorecard summarizes the domain-by-domain assessment of Salesforce AI capabilities against leading alternatives, applying the guiding principle that Salesforce should only be recommended where genuinely best-in-class.

## Verdict Summary

| Domain | Salesforce Offering | Verdict | Recommended Platform | Role for Salesforce |
|--------|-------------------|---------|---------------------|-------------------|
| Predictive Analytics | Einstein Discovery | **Inferior** | Azure ML / Databricks | Engagement layer only |
| Generative AI | Einstein GPT / Agentforce | **Inferior** | Azure OpenAI / Vertex AI | Basic CRM-embedded tasks |
| Agentic AI | Agentforce (Atlas Engine) | **Competitive** | Agentforce + LangGraph (layered) | Customer-facing agents |
| Data Platform | Data Cloud | **Complementary** | Databricks (lakehouse-primary) | CDP / customer intelligence |
| MLOps | Einstein Studio / BYOM | **Absent** | Databricks MLflow | Prediction consumer only |
| Customer Engagement | Einstein NBA + FSC + Agentforce | **Best-in-Class** | Salesforce | Primary platform |

**Scoring rubric**: *Best-in-class* = superior or equivalent to all alternatives for Prudential's insurance use cases. *Competitive* = adequate for a defined subset of use cases but not the strongest option across the full scope. *Inferior* = materially weaker than alternatives on capability, scale, or governance. *Absent* = no meaningful capability exists. *Complementary* = genuinely differentiated for a specific function that does not substitute for a full platform.

---

## Domain Assessments

### Predictive Analytics — INFERIOR

Einstein Discovery's hard architectural ceilings — 20 million row training limit, 50-column maximum, no native deep learning, and 50,000 on-demand predictions per day — disqualify it for insurance-grade modeling where underwriting datasets routinely exceed 100 million rows with 200-500 engineered features. The platform uses competitive algorithms (XGBoost, GBM) but applies them within constraints that are 5-50x below typical insurance data scale requirements. Einstein retains value for CRM-native predictions (churn, cross-sell, renewal propensity) where data lives in Salesforce and models serve agent workflows directly.[^1]

**Recommendation**: Azure ML or Databricks as primary ML platform; Einstein as the activation layer consuming external model scores via Data Cloud batch ingestion or BYOM registration.

---

### Generative AI — INFERIOR

Salesforce provides zero model-level customization (no fine-tuning, no LoRA, no RLHF) and abstracts model selection away from the customer. Data masking is explicitly disabled for Agentforce agents — a critical compliance gap for insurance data. Per-user licensing ($125-$550/user/month) creates unfavorable cost trajectories versus API-based pricing that has declined 99% over two years. The CRM-embedded UX delivers genuine deployment speed and adoption advantages for simple tasks (pre-pitch support, basic coaching), but these benefits do not compensate for model flexibility and governance limitations on advanced use cases requiring fine-tuned methodology, multi-modal content, or real-time streaming inference.[^2]

**Recommendation**: Salesforce Agentforce for basic CRM-embedded GenAI (pre-pitch, simple coaching); Azure OpenAI with fine-tuning for advanced use cases (leadership coaching, personalized training, live coaching assistant).

---

### Agentic AI — COMPETITIVE

Agentforce's Atlas Reasoning Engine (ReAct-based with Agent Script hybrid reasoning) is robust for customer-facing conversational workflows — 33% accuracy improvement over DIY in pilots, with 4-6 week deployment timelines. However, every non-Salesforce system requires MuleSoft intermediation, and LangGraph offers superior architectural control for complex cross-system orchestration: explicit graph-based state machines, 10,000+ concurrent interactions, direct API access without intermediation, and proven enterprise production deployments. The agentic AI market is less than two years old (all platforms GA since late 2024), and MCP/A2A protocol standardization enables layered architectures that reduce lock-in risk.[^3]

**Recommendation**: Agentforce for customer-facing agents (claims FNOL, policy servicing, proactive outreach); LangGraph or cloud-native orchestration for complex multi-system insurance workflows (claims adjudication, underwriting orchestration). Standards-based integration (MCP/A2A) bridges the layers.

---

### Data Platform — COMPLEMENTARY (not a substitute)

Data Cloud processes 32 trillion records per quarter and provides genuinely differentiated CDP capabilities: identity resolution at 2 billion+ record scale, real-time customer profiles with sub-second updates, zero-copy federation with 28.5x cost savings versus physical ingestion, and native CRM activation that no other platform replicates. However, it cannot run general-purpose analytics, data engineering, or ML training workloads. It is architecturally limited to customer and engagement data — not a substitute for an enterprise lakehouse.[^4]

**Recommendation**: Databricks (or Azure Fabric) as the enterprise lakehouse for all data engineering, analytics, and ML training; Data Cloud as the customer intelligence layer providing identity resolution, real-time profiles, and CRM activation via zero-copy bidirectional federation.

---

### MLOps — ABSENT

Salesforce has zero MLOps capabilities: no experiment tracking, no model CI/CD, no drift detection, no retraining automation, no feature store, no GPU training compute. Einstein Studio and BYOM are prediction consumption interfaces, not lifecycle management tools. For a regulated insurer requiring SR 11-7 model risk compliance, this gap is disqualifying. The platform cannot support model versioning, independent validation documentation, or automated quality monitoring.[^4]

**Recommendation**: Databricks MLflow for full MLOps lifecycle (experiment tracking, model registry via Unity Catalog, feature store, drift monitoring, CI/CD pipelines). Salesforce consumes predictions via BYOM — nothing more.

---

### Customer Engagement — BEST-IN-CLASS

Salesforce is the only platform where AI recommendations appear within the agent's primary system of work without context switching. Quantitative evidence is consistent: 2.3 hours saved per agent per day, 37% more policies handled per week, 31% reduction in call handling time, 27% improvement in first-contact resolution. Prudential Financial's own Agentforce deployment validates this directly — wholesalers gain approximately half a day per week. Gartner ranks Salesforce #1 in CRM Customer Engagement Center (2025); Forrester confirms 12 consecutive years of dominance in CRM for Financial Services. The advantage is structural and self-reinforcing: agents work in Salesforce, so embedded AI achieves adoption that external tools cannot match.[^5]

**Qualification**: Pega Customer Decision Hub offers deeper multi-variable decisioning sophistication; Adobe AEP leads for digital self-service personalization. Neither displaces Salesforce for agent-facing orchestration, which is the dominant pattern across Prudential's priority use cases.

**Recommendation**: Salesforce Einstein NBA + Agentforce + Financial Services Cloud as the primary customer engagement platform. Evaluate Pega CDH only if NBA decisioning complexity proves insufficient for goal-planning use cases.

---

## Platform Allocation Summary

| Platform | Primary Role |
|----------|-------------|
| **Salesforce** | Customer engagement orchestration, CRM activation, CRM-native predictions, basic GenAI, customer-facing agents |
| **Databricks** | Enterprise lakehouse, ML training, full MLOps lifecycle, feature store, model governance |
| **Azure OpenAI / Vertex AI** | Advanced generative AI (fine-tuned models, multi-modal, streaming inference) |
| **LangGraph** | Complex cross-system agentic orchestration (claims adjudication, underwriting workflows) |
| **Data Cloud** | Customer intelligence layer — identity resolution, real-time profiles, zero-copy federation |
| **Microsoft Purview** | Enterprise-wide governance overlay across all platforms |

[^1]: [predictive-analytics/solution.md](predictive-analytics/solution.md)
[^2]: [generative-ai/solution.md](generative-ai/solution.md)
[^3]: [agentic-ai/solution.md](agentic-ai/solution.md)
[^4]: [data-platform-mlops/solution.md](data-platform-mlops/solution.md)
[^5]: [customer-engagement/solution.md](customer-engagement/solution.md)

# Decision Framework

The domain assessments reveal a consistent evaluation logic that can be extracted into a repeatable framework. Every time a platform choice arose — whether for predictive analytics or customer engagement — the same six criteria determined the verdict. This section codifies that logic so CXOs can apply it to any future AI platform decision without commissioning a fresh assessment.

## Guiding Principle Operationalized

The strategic principle — "Salesforce only where genuinely best-in-class or indistinguishable from top alternatives" — requires an objective definition of "best-in-class." Across the domain evaluations, this standard was met when a platform demonstrated superiority or equivalence on **all six** of the following criteria simultaneously. Inferiority on any single criterion triggered deeper scrutiny; inferiority on two or more triggered a "prefer alternative" verdict.

## Six Evaluation Criteria

| # | Criterion | Definition | What "Best-in-Class" Looks Like |
|---|-----------|------------|--------------------------------|
| 1 | **Capability Depth** | Algorithm breadth, model types, architectural flexibility for the specific problem class | Supports all required techniques natively; no workarounds needed for core use cases |
| 2 | **Scalability** | Data volume, feature dimensionality, throughput, and concurrency ceilings | Handles 10x current requirements without architectural redesign |
| 3 | **Cost Efficiency** | Total cost of ownership including licensing, infrastructure, integration, and talent | Within 20% of lowest-cost alternative at equivalent capability |
| 4 | **Ecosystem Maturity** | Analyst rankings, production deployments in insurance/FS, community support, partner ecosystem | Top-2 Gartner/Forrester position; 100+ insurance/FS production deployments |
| 5 | **Lock-in Risk** | Data portability, API openness, contract flexibility, exit cost | Data exportable in standard formats; APIs based on open standards; exit achievable in <6 months |
| 6 | **Regulatory Fit** | Compliance with SR 11-7, state insurance regulations, audit trail requirements, model governance | Native audit trails, explainability features, model documentation meeting regulatory expectations |

### Scoring Methodology

Each criterion is scored on a three-point scale relative to the best available alternative:

- **3 — Leading**: Demonstrably superior to alternatives on this dimension
- **2 — Competitive**: Equivalent or within acceptable margin of the leader
- **1 — Inferior**: Materially below the leading alternative with documented gaps

**Threshold rule**: A platform is recommended when it scores 2 or 3 on all six criteria (minimum composite: 12/18). Any score of 1 on Capability Depth or Scalability is an automatic disqualifier for primary platform status, as these represent hard architectural ceilings that cannot be overcome through integration.

### Application to Completed Assessments

| Criterion | Predictive Analytics (Einstein) | Customer Engagement (Salesforce) |
|-----------|---------------------------------|----------------------------------|
| Capability Depth | 1 — No deep learning, limited to 3 problem types, 50-column max | 3 — Richest agent-facing AI suite with Agentforce, NBA, Journey Builder |
| Scalability | 1 — 20M row / 50K scoring hard limits | 3 — Enterprise-scale CRM serving 50M+ customer base |
| Cost Efficiency | 2 — Included in existing licensing but insufficient for needs | 2 — Competitive; embedded approach avoids separate infrastructure |
| Ecosystem Maturity | 2 — Widely deployed for simple CRM predictions | 3 — Gartner #1, Forrester dominant 12 years, 1,200+ FS customers |
| Lock-in Risk | 2 — Data Cloud offers zero-copy; BYOM available | 2 — High switching cost but justified by structural advantage |
| Regulatory Fit | 1 — No experiment tracking, limited model governance | 2 — Audit trails within existing governance frameworks |
| **Composite** | **9/18 — REJECT** | **15/18 — ACCEPT** |

The framework correctly reproduces both verdicts: Einstein rejected for predictive analytics (two automatic disqualifiers on Capability Depth and Scalability), Salesforce accepted for customer engagement (leading on three criteria, competitive on the remainder)[^1][^2].

## Decision Tree for Future Platform Choices

CXOs should apply the following logic sequentially for any new AI capability decision:

**Step 1 — Define the Capability Class**
Identify whether the need is primarily orchestration (getting intelligence to users in workflow), computation (building models and processing data), or activation (triggering actions across channels). This determines which platforms enter the evaluation set.

**Step 2 — Apply Hard Ceiling Test**
Does the incumbent platform have documented architectural limits that fall below current or 3-year projected requirements? The predictive analytics assessment revealed that hard ceilings (20M rows, 50 columns, 25 concurrent requests) are non-negotiable disqualifiers regardless of other strengths[^1]. If ceilings exist below requirements, the platform cannot serve as primary — proceed directly to alternative selection.

**Step 3 — Assess Structural Position**
Is the candidate platform also the system of record where users work daily? The customer engagement assessment demonstrated that embedded AI achieves 2.3 hours/day productivity gain specifically because it eliminates application switching[^2]. A platform that IS the workflow system carries a durable structural advantage that competitors cannot replicate without replacing the entire system. Weight this heavily.

**Step 4 — Score All Six Criteria**
Apply the scoring methodology above. Require composite score of 12+ with no automatic disqualifiers.

**Step 5 — Determine Integration Pattern**
If the incumbent scores well on orchestration/activation criteria but poorly on computation criteria, the answer is layered architecture: compute externally, activate through the incumbent. This was the verdict for predictive analytics (model on Databricks/Azure ML, activate through Einstein) and represents a reusable pattern[^1].

## Framework Application Rules

Three rules prevent misapplication:

**Rule 1 — No incumbency credit.** An installed platform receives zero preference points for being already deployed. Switching costs are a legitimate consideration under Lock-in Risk scoring, but "we already have it" is not a criterion.

**Rule 2 — Evaluate current GA capabilities only.** Vendor roadmap promises do not count. A platform is scored on what it demonstrably does today in production, not what a product manager presented at a conference. Einstein's limitations are based on documented mid-2026 GA capabilities[^1].

**Rule 3 — Re-evaluate annually.** Platform capabilities evolve rapidly. A verdict rendered today may reverse within 18 months. Schedule annual reassessment using this framework, triggered earlier if a vendor announces GA availability of a capability that previously scored 1.

## When to Invoke This Framework

The framework applies when Prudential faces any of these decision types:

- Selecting a primary platform for a new AI capability domain
- Evaluating whether to expand an existing platform's role into adjacent domains
- Assessing vendor proposals that claim platform consolidation benefits
- Deciding between build-on-incumbent versus best-of-breed for specific use cases

The framework does NOT apply to tactical feature selection within an already-chosen platform (e.g., which Einstein feature to enable) — those are implementation decisions, not platform decisions.

[^1]: [predictive-analytics/solution.md](predictive-analytics/solution.md)
[^2]: [customer-engagement/solution.md](customer-engagement/solution.md)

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

For agentic workflows spanning both layers, Model Context Protocol (MCP) servers expose backend systems (policy administration, claims engines, underwriting platforms) to both the LangGraph orchestration layer and Agentforce. The Agent-to-Agent (A2A) protocol — now at Linux Foundation — enables cross-platform delegation: an Agentforce customer-facing agent can delegate complex multi-system tasks to a LangGraph orchestrator without architectural coupling[^2]. MuleSoft provides the Agentforce-side MCP connector; the orchestration layer accesses MCP servers directly.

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

[^1]: [data-platform-mlops/solution.md](data-platform-mlops/solution.md)
[^2]: [agentic-ai/solution.md](agentic-ai/solution.md)
[^3]: [generative-ai/solution.md](generative-ai/solution.md)
[^4]: [predictive-analytics/solution.md](predictive-analytics/solution.md)

# Use-Case-to-Platform Mapping

The platform verdicts and architecture patterns established above translate into specific recommendations for each of Prudential's 21 AI use cases. This mapping consolidates findings from predictive analytics, generative AI, agentic AI, and customer engagement assessments into a single actionable reference showing where each use case lands — Salesforce, Azure/Databricks, or a hybrid configuration.

## Priority Group 1.1: Intelligence Target and Sales Pitch

These five use cases represent the immediate implementation priority. Four of five are orchestration-heavy, agent-facing workflows where Salesforce holds structural advantage as the system of work.

| # | Use Case | Primary Platform | AI Domain | Rationale |
|---|----------|-----------------|-----------|-----------|
| 1 | Hyper-personalized product offering | **Hybrid**: Databricks (model) + Salesforce (delivery) | Predictive + Engagement | Sophisticated recommendation requires 200+ features and multi-armed bandits exceeding Einstein's 50-column limit; scores fed to Einstein NBA for in-console delivery[^1][^4] |
| 3 | Pre-sales intelligence engine | **Salesforce** (Agentforce + FSC) | Generative + Engagement | CRM data is primary input; Agentforce aggregates client 360 data and generates meeting briefs within Financial Services Cloud — no credible alternative for embedded meeting prep[^2][^4] |
| 6 | AI pre-pitch support | **Salesforce** (Agentforce + Prompt Builder) | Generative + Engagement | Pre-built record summary templates; pitch deck generation uses CRM context directly; deployment achievable in weeks via low-code configuration[^2][^4] |
| 7 | Value-based segmentation and prioritization | **Hybrid**: Databricks (CLV model) + Salesforce Data Cloud (activation) | Predictive | Actuarial-grade CLV requires survival analysis and 200+ features on full customer history; Data Cloud segments activate scores for agent prioritization workflows[^1] |
| 12 | Next best action and goal-planning AI | **Salesforce** (Einstein NBA) with optional Pega CDH overlay | Predictive + Engagement | Einstein NBA is competitive for standard agent-facing recommendations on CRM data; if multi-variable arbitration with regulatory constraints is required, Pega CDH provides superior decisioning depth feeding into Salesforce UX[^1][^4] |

## Group 1.2: Leads and Activity

| # | Use Case | Primary Platform | AI Domain | Rationale |
|---|----------|-----------------|-----------|-----------|
| 2 | Hyper-personalized campaigning and lead generation | **Hybrid**: Azure OpenAI (content generation) + Salesforce Marketing Cloud (orchestration) | Generative + Engagement | Campaign messaging generation benefits from fine-tuned models for brand voice; lead prioritization and delivery execute natively in Marketing Cloud journey orchestration[^2][^4] |
| 4 | Automated funnel management | **Salesforce** (Agentforce) | Agentic | CRM-bounded workflow automation — routine follow-ups, scheduling, escalation — where Agentforce excels at customer-facing orchestration within existing Sales Cloud processes[^3][^4] |
| 5 | Investment earning simulator | **Hybrid**: Azure/Databricks (actuarial engine) + Salesforce (UX layer) | Predictive | Real-time personalized projections require actuarial computation beyond Einstein's model constraints; results surfaced through Salesforce Lightning components[^1] |

## Group 2: AI Agency Servicing

| # | Use Case | Primary Platform | AI Domain | Rationale |
|---|----------|-----------------|-----------|-----------|
| 9 | Proactive servicing and admin automation | **Salesforce** (Agentforce + Service Cloud) | Agentic + Engagement | AI-initiated outreach based on CRM events is Agentforce's strongest use case; pre-built Service Cloud triggers; 4-6 week deployment timeline[^3][^4] |
| 10 | Automated servicing | **Hybrid**: LangGraph (cross-system orchestration) + Salesforce (customer interface) | Agentic | Complex service requests spanning policy admin, claims, and billing systems require cross-system orchestration; LangGraph provides direct API access without MuleSoft intermediation for backend workflows; Salesforce handles customer-facing interaction[^3] |
| 11 | AI nudges for agents | **Salesforce** (Einstein NBA + Flow) | Predictive + Engagement | Timely reminders and follow-up triggers are CRM-native — data lives in Salesforce, delivery is in-console, and Einstein Prediction Builder handles the scoring[^1][^4] |

## Group 3.1: Coaching

| # | Use Case | Primary Platform | AI Domain | Rationale |
|---|----------|-----------------|-----------|-----------|
| 8 | In-the-moment live sales coach | **Salesforce** (Agentforce Sales Coach) | Generative | Stage-appropriate coaching during conversations; Salesforce deployed internally after 2-week pilot; CRM context provides primary grounding; adequate for standard coaching scenarios[^2] |
| 16 | AI coaching for leaders | **Azure OpenAI** (custom RAG) | Generative | Cross-system analytics (CRM + HR + call analytics); requires fine-tuned leadership coaching model; custom dashboards aggregating data Salesforce cannot access natively[^2] |
| 17 | Personalized AI-delivered training modules | **Azure OpenAI + Vertex AI** (multimodal) | Generative | Multi-modal content generation (video, interactive simulations); adaptive learning paths linked to performance gaps; fine-tuned pedagogical model exceeds prompt-level customization[^2] |
| 18 | AI live coaching assistant | **Azure OpenAI** (streaming) | Generative | Low-latency real-time inference (1,800ms P99); multi-channel deployment (mobile, desktop, telephony integration); upskilling simulations require model fine-tuning unavailable in Salesforce[^2] |

## Group 3.2: Performance Management

| # | Use Case | Primary Platform | AI Domain | Rationale |
|---|----------|-----------------|-----------|-----------|
| 19 | Compensation builder | **Hybrid**: Databricks (scenario modeling) + Salesforce (agent UX) | Predictive | Earnings scenario calculations require actuarial-grade modeling on compensation structures; results surfaced in agent-facing Lightning pages[^1] |
| 20 | Personalized dynamic suggestion engine | **Salesforce** (Einstein NBA + Agentforce) | Predictive + Engagement | Real-time performance-driven guidance is CRM-native — agent activity data lives in Salesforce; NBA engine delivers contextual suggestions without app switching[^1][^4] |
| 21 | Action-oriented real-time performance monitoring | **Hybrid**: Databricks (analytics) + Salesforce (leader dashboards) | Predictive | Cross-agent performance analysis at scale benefits from lakehouse compute; risk/opportunity alerts surface through Salesforce CRM Analytics for leader consumption[^1] |

## Group 4: AI Recruitment

| # | Use Case | Primary Platform | AI Domain | Rationale |
|---|----------|-----------------|-----------|-----------|
| 13 | AI-enabled agent profiling | **Azure OpenAI** (NLP + structured analysis) | Generative + Predictive | Resume parsing, behavioral assessment, and profile scoring require NLP capabilities and custom models beyond Einstein's scope; results can feed Salesforce recruiting workflows[^1][^2] |
| 14 | Likelihood to succeed model | **Databricks/Azure ML** | Predictive | Survival analysis on onboarding, skill acquisition, and retention patterns requires full ML platform capabilities — deep learning on sequential data, 200+ features, custom algorithms[^1] |
| 15 | AI-driven pre-interviews and evaluation | **Azure OpenAI** (conversational + evaluation) | Generative + Agentic | Automated assessment conversations require fine-tuned evaluation models with multi-modal analysis (video, voice tone); compliance-grade governance via private endpoints[^2][^3] |

## Platform Distribution Summary

| Platform | Use Cases | Count |
|----------|-----------|-------|
| Salesforce primary | 3, 4, 6, 8, 9, 11, 12, 20 | 8 |
| Hybrid (external model + Salesforce delivery) | 1, 2, 5, 7, 10, 19, 21 | 7 |
| Azure OpenAI / Vertex AI primary | 13, 15, 16, 17, 18 | 5 |
| Databricks / Azure ML primary | 14 | 1 |

Eight use cases execute entirely within Salesforce — predominantly agent-facing orchestration workflows where CRM data is the primary input and in-console delivery is essential. Seven use cases adopt a hybrid pattern where sophisticated modeling occurs on external platforms but activation and delivery leverage Salesforce as the engagement layer. Six use cases require primary development outside Salesforce due to model complexity, fine-tuning requirements, multi-modal generation, or cross-system orchestration needs that exceed Salesforce's architectural constraints.

The pattern is consistent: Salesforce dominates where the workflow is conversational, CRM-native, and orchestration-focused. External platforms lead where the requirement involves deep modeling, fine-tuning, multi-modal content, or cross-system backend orchestration.

[^1]: [predictive-analytics/solution.md](predictive-analytics/solution.md)
[^2]: [generative-ai/solution.md](generative-ai/solution.md)
[^3]: [agentic-ai/solution.md](agentic-ai/solution.md)
[^4]: [customer-engagement/solution.md](customer-engagement/solution.md)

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

**Mitigation strategy**: Adopt open standards aggressively — Apache Iceberg for storage (already native to Data Cloud and Databricks), MCP/A2A for agent interoperability (now at Linux Foundation), and MLflow for experiment portability. Contractually require data export in open formats. Maintain architectural separation between orchestration logic and platform-specific implementations.[^1][^2]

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

The agentic AI market is at Gartner's "Peak of Inflated Expectations" with 88% of AI agent projects failing pre-production. Standards (MCP, A2A) are less than 2 years old. The risk of integration fragility is elevated during the 2026-2028 maturity trough.[^2]

**Mitigation**: Implement circuit breakers at every cross-platform boundary. Design for graceful degradation (agent workflows must function, albeit with reduced AI capability, when any single integration fails). Conduct quarterly architecture reviews to identify emerging fragility. Budget 15-20% of integration engineering capacity for resilience testing.

## Vendor Negotiation Strategy

| Vendor | Leverage Point | Negotiation Priority |
|--------|---------------|---------------------|
| Salesforce | Multi-year commitment across CRM + Data Cloud + Agentforce | Price caps; Trust Layer masking fix commitment with timeline; contractual data portability in Iceberg format |
| Microsoft/Azure | Competing with Google Vertex AI for GenAI workloads | Volume commitments for reserved capacity pricing; Private Link included; fine-tuning compute discounts |
| Databricks | Competing with Azure Fabric and Snowflake | Multi-year consumption commitment for discount tier; Unity Catalog + MLflow bundled; professional services for SR 11-7 setup |
| MuleSoft | Bundled with Salesforce but separable | Cap integration volume pricing; require MCP connector GA timeline; negotiate based on alternative (direct API integration) |

The overarching negotiation posture: Prudential commits to Salesforce for customer engagement (where it is genuinely best-in-class) but explicitly reserves the right to use alternatives for GenAI, agentic orchestration, and data platform. This prevents Salesforce from bundling AI capabilities at premium pricing by leveraging CRM lock-in.

[^1]: [generative-ai/solution.md](generative-ai/solution.md)
[^2]: [agentic-ai/solution.md](agentic-ai/solution.md)
[^3]: [data-platform-mlops/solution.md](data-platform-mlops/solution.md)
[^4]: [customer-engagement/solution.md](customer-engagement/solution.md)

# Implementation Roadmap and Next Steps

The platform verdicts and architecture decisions translate into a unified 12-18 month implementation plan structured around three phases: quick wins that demonstrate value within weeks, foundation investments that establish the multi-platform architecture, and advanced capabilities that deliver the full AI roadmap vision.

## Phase 1: Quick Wins (Weeks 1-6)

These initiatives leverage existing Salesforce licensing and pre-built capabilities, requiring minimal engineering investment while delivering immediate productivity gains.

| Initiative | Domain | Deliverable | Investment | Expected Impact |
|-----------|--------|-------------|------------|-----------------|
| Agentforce FNOL + Customer Service Agent | Agentic AI | Autonomous claims intake and policy servicing agent | Existing Salesforce licensing | 31% call handling reduction; 27% first-contact resolution improvement |
| Agentforce Sales Coach (UC6, UC8) | Generative AI | Pre-pitch support and live coaching via Prompt Builder | Existing licensing + configuration | 2-week pilot to full deployment; 35% admin time reduction |
| Einstein NBA for Agent Recommendations | Customer Engagement | Next-best-action recommendations embedded in FSC console | Existing licensing | 2.3 hrs/day saved per agent; 37% more policies handled |
| Einstein Discovery CRM Predictions | Predictive Analytics | Churn propensity, cross-sell scoring on Salesforce data | Existing licensing | Basic predictive signals active in agent workflows within weeks |

Phase 1 investment: Primarily configuration and change management effort ($50K-$150K in services), leveraging existing Salesforce platform licensing. These initiatives mirror Prudential Financial's documented Agentforce deployment pattern — each wholesaler gaining approximately half a day per week in reclaimed productivity[^1][^5].

## Phase 2: Foundation (Months 1-6)

Foundation investments establish the multi-platform architecture required for advanced capabilities. These run in parallel with Phase 1 quick wins.

**Data Platform and MLOps (Months 1-6)**

| Milestone | Timeline | Deliverable |
|-----------|----------|-------------|
| Databricks workspace + Unity Catalog | Months 1-3 | Enterprise lakehouse operational with governance framework |
| Zero-copy connection to Data Cloud | Months 1-3 | Bidirectional federation (28.5x cost savings vs. physical ingestion) |
| MLflow experiment tracking | Months 2-4 | All ML initiatives tracked with parameters, metrics, artifacts |
| Model registry + CI/CD pipelines | Months 3-6 | SR 11-7 compliant model lifecycle management |
| Lakehouse Monitoring for drift detection | Months 4-6 | Automated quality alerts for production models |

Investment: $300K-$500K (Databricks licensing, infrastructure, engineering)[^4]

**Azure OpenAI Foundation (Months 2-6)**

| Milestone | Timeline | Deliverable |
|-----------|----------|-------------|
| Azure OpenAI deployment with Private Link | Months 2-3 | Governed GenAI endpoint with CMK and network isolation |
| RAG pipeline + governance framework | Months 3-5 | Enterprise knowledge retrieval for insurance content |
| Initial fine-tuning (coaching methodology) | Months 4-6 | Prudential-specific model behavior for advanced coaching |

Investment: $400K-$600K (engineering team, infrastructure, fine-tuning compute)[^2]

**Agentic AI Foundations (Months 2-5)**

| Milestone | Timeline | Deliverable |
|-----------|----------|-------------|
| MCP servers for core insurance systems | Months 2-4 | Standards-based connectivity for PAS, claims, underwriting |
| Governance framework for autonomous agents | Months 3-5 | Audit layer on OpenTelemetry; compliance controls |
| Data readiness assessment and remediation | Months 2-5 | API accessibility confirmed for all target backend systems |

Investment: $200K-$300K (integration engineering, governance design)[^3]

## Phase 3: Advanced Capabilities (Months 6-14)

With foundations in place, advanced capabilities unlock the full value of the multi-platform architecture.

**Cross-System Orchestration (Months 4-9)**

| Milestone | Timeline | Deliverable |
|-----------|----------|-------------|
| LangGraph claims adjudication prototype | Months 4-7 | Multi-system orchestration spanning 5+ backend systems |
| MCP/A2A bridge between Agentforce and LangGraph | Months 5-9 | Unified observability; end-to-end workflow testing |
| Production scale-out across priority use cases | Months 8-14 | Full autonomous processing for claims and underwriting |

Investment: $450K-$650K (LangGraph engineering, integration, testing)[^3]

**Advanced Generative AI (Months 6-12)**

| Milestone | Timeline | Deliverable |
|-----------|----------|-------------|
| Live coaching assistant (UC18) on Azure | Months 4-9 | Real-time inference with 1,800ms P99 latency |
| Leader coaching (UC16) with cross-system analytics | Months 6-12 | Fine-tuned model consuming CRM + HR + call analytics |
| Personalized training modules (UC17) | Months 8-12 | Multi-modal content generation via Vertex AI |

Investment: $300K-$500K (ML engineering, fine-tuning, multi-modal infrastructure)[^2]

**Insurance-Grade Predictive Models (Months 3-9)**

| Milestone | Timeline | Deliverable |
|-----------|----------|-------------|
| Underwriting risk models on Databricks | Months 3-6 | 200+ features, 100M+ rows; GPU-accelerated training |
| Claims severity/frequency prediction | Months 4-7 | Full MLOps lifecycle with automated retraining |
| BYOM integration to Salesforce | Months 5-9 | External model scores active in CRM workflows via Data Cloud |

Investment: $200K-$400K (data science, compute, BYOM integration)[^1][^4]

## Consolidated Investment Summary

| Category | Year 1 Investment | Ongoing (Year 2+) |
|----------|------------------|-------------------|
| Phase 1: Quick wins (configuration + change management) | $50K-$150K | Existing licensing |
| Data platform + MLOps (Databricks, Unity Catalog) | $300K-$500K | $200K-$350K/yr |
| GenAI foundation (Azure OpenAI, fine-tuning) | $400K-$600K | $150K-$300K/yr |
| Agentic AI (LangGraph, MCP/A2A, orchestration) | $650K-$950K | $200K-$300K/yr |
| Predictive analytics (external ML models) | $200K-$400K | $100K-$200K/yr |
| Existing Salesforce licensing (engagement layer) | $750K-$1.5M | $750K-$1.5M/yr |
| **Total** | **$2.4M-$4.1M** | **$1.4M-$2.7M/yr** |

These ranges reflect a multi-platform architecture that delivers superior capability at competitive total cost. The Salesforce component remains the largest single line item but is confined to its best-in-class domain (customer engagement orchestration) rather than stretched across domains where alternatives are superior.

## Actionable Next Steps by Domain

**Customer Engagement** (Owner: Salesforce Practice Lead): Deploy Agentforce for Use Cases 1, 3, 6, 7 within weeks 1-6. Evaluate Einstein NBA sophistication for Use Case 12 and determine whether Pega CDH integration is warranted for complex decisioning[^5].

**Predictive Analytics** (Owner: Head of AI/ML): Establish Databricks MLOps pipeline in months 1-3. Migrate first underwriting model by month 4. Configure BYOM integration to deliver external scores into CRM workflows by month 6[^1].

**Generative AI** (Owner: CTO + ML Engineering): Deploy Agentforce Sales Coach immediately for UC6/UC8. In parallel, build Azure OpenAI foundation with Private Link governance. Begin fine-tuning for coaching methodology by month 4. Monitor Salesforce agent masking fix — if resolved, evaluate consolidation[^2].

**Agentic AI** (Owner: Enterprise Architecture): Launch Agentforce for customer-facing agents (FNOL, servicing) in weeks 1-6. Build MCP server infrastructure in months 2-5. Prototype LangGraph cross-system orchestration for claims by month 7. Connect layers via A2A standards[^3].

**Data Platform and MLOps** (Owner: Chief Data Officer): Provision Databricks workspace with Unity Catalog immediately. Establish zero-copy federation with Data Cloud by month 3. Implement Microsoft Purview enterprise governance overlay by month 6. Achieve SR 11-7 compliant model documentation by month 5[^4].

## Critical Path Dependencies

Three dependencies gate the transition from foundation to advanced phases:

1. **Zero-copy federation** must be operational before BYOM predictions can flow from Databricks to CRM workflows — this gates predictive analytics integration (month 3 deadline)
2. **MCP server infrastructure** must be complete before LangGraph orchestration can access backend insurance systems — this gates cross-system agentic workflows (month 5 deadline)
3. **Azure OpenAI governance framework** must pass security review before fine-tuned models enter production — this gates advanced GenAI deployment (month 5 deadline)

Quarterly architecture reviews should assess whether market evolution (particularly in agentic AI, where Gartner expects a Trough of Disillusionment by 2027-2028) warrants adjustments to platform selections or phasing priorities.

[^1]: [predictive-analytics/solution.md](predictive-analytics/solution.md)
[^2]: [generative-ai/solution.md](generative-ai/solution.md)
[^3]: [agentic-ai/solution.md](agentic-ai/solution.md)
[^4]: [data-platform-mlops/solution.md](data-platform-mlops/solution.md)
[^5]: [customer-engagement/solution.md](customer-engagement/solution.md)

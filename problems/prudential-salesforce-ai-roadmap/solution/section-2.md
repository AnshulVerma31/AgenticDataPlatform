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

Agentforce's Atlas Reasoning Engine (ReAct-based with Agent Script hybrid reasoning) is robust for customer-facing conversational workflows — Salesforce reports 33% accuracy improvement over other available solutions in pilots, with 4-6 week deployment timelines. However, every non-Salesforce system requires MuleSoft intermediation, and LangGraph offers superior architectural control for complex cross-system orchestration: explicit graph-based state machines, reported support for 10,000+ concurrent interactions, direct API access without intermediation, and enterprise production deployments reported in documentation. The agentic AI market is less than two years old (all platforms GA since late 2024), and MCP/A2A protocol standardization enables layered architectures that reduce lock-in risk.[^3]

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

Salesforce is the only platform where AI recommendations appear within the agent's primary system of work without context switching. Salesforce reports that Prudential wholesalers "gain back hours each week" through Agentforce deployment, with projected metrics based on comparable deployments suggesting approximately 2.3 hours saved per agent per day, 37% more policies handled per week, 31% reduction in call handling time, and 27% improvement in first-contact resolution. Gartner positions Salesforce as a Leader (top-positioned) in CRM Customer Engagement Center (2025); Forrester has consistently positioned Salesforce as a Leader in CRM suites for Financial Services. The advantage is structural and self-reinforcing: agents work in Salesforce, so embedded AI achieves adoption that external tools cannot match.[^5]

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

[^1]: [../predictive-analytics/solution.md](../predictive-analytics/solution.md)
[^2]: [../generative-ai/solution.md](../generative-ai/solution.md)
[^3]: [../agentic-ai/solution.md](../agentic-ai/solution.md)
[^4]: [../data-platform-mlops/solution.md](../data-platform-mlops/solution.md)
[^5]: [../customer-engagement/solution.md](../customer-engagement/solution.md)

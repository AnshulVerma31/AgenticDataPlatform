# Executive Summary

Prudential should adopt Salesforce AI capabilities in one of five assessed domains and prefer dedicated alternatives in the remaining four. Applying the guiding principle — Salesforce only where genuinely best-in-class — yields a clear, defensible platform strategy: Salesforce owns customer engagement orchestration; Azure/Databricks owns analytics, MLOps, and generative AI; open frameworks own cross-system agentic workflows.

## The Core Finding

Salesforce's AI portfolio (Einstein, Data Cloud, Agentforce) is structurally optimized for CRM-embedded experiences. Where the user is an insurance agent working within Salesforce and the primary data is CRM-native, Salesforce delivers measurable superiority — Salesforce reports that Prudential wholesalers "gain back hours each week," with projected metrics based on comparable deployments suggesting approximately 2.3 hours saved per agent per day, 37% more policies handled, and 31% faster call handling[^5].

Outside this domain, Salesforce's architectural constraints — 20M row training limits, zero fine-tuning capability, absent MLOps, and intermediated cross-system access — make it materially inferior to purpose-built platforms that operate at enterprise scale without artificial ceilings[^1][^2][^3][^4].

## Platform Verdict Scorecard

| AI Domain | Salesforce Rating | Recommended Platform | Rationale |
|-----------|:-----------------:|---------------------|-----------|
| **Customer Engagement** | Best-in-class | Salesforce (Einstein NBA + Agentforce + FSC) | Only platform embedding AI within the agent's primary system of work; Gartner Leaders quadrant (top-positioned) in CRM Customer Engagement Center 2025; Prudential's own validated deployment |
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

The recommended architecture is not anti-Salesforce — it positions Salesforce where it genuinely excels while preventing the organization from forcing enterprise AI workloads through a platform architecturally constrained for CRM optimization. Total first-year investment across all domains is estimated at $2.4-4.1M, with Salesforce licensing representing roughly 30-40% of the total — concentrated in the domain where it delivers clear best-in-class value.

[^1]: [../predictive-analytics/solution.md](../predictive-analytics/solution.md)
[^2]: [../generative-ai/solution.md](../generative-ai/solution.md)
[^3]: [../agentic-ai/solution.md](../agentic-ai/solution.md)
[^4]: [../data-platform-mlops/solution.md](../data-platform-mlops/solution.md)
[^5]: [../customer-engagement/solution.md](../customer-engagement/solution.md)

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

[^1]: [../predictive-analytics/solution.md](../predictive-analytics/solution.md)
[^2]: [../generative-ai/solution.md](../generative-ai/solution.md)
[^3]: [../agentic-ai/solution.md](../agentic-ai/solution.md)
[^4]: [../customer-engagement/solution.md](../customer-engagement/solution.md)

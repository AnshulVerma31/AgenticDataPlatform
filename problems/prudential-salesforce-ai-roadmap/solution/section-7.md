# Implementation Roadmap and Next Steps

The platform verdicts and architecture decisions translate into a unified 12-18 month implementation plan structured around three phases: quick wins that demonstrate value within weeks, foundation investments that establish the multi-platform architecture, and advanced capabilities that deliver the full AI roadmap vision.

## Phase 1: Quick Wins (Weeks 1-6)

These initiatives leverage existing Salesforce licensing and pre-built capabilities, requiring minimal engineering investment while delivering immediate productivity gains.

| Initiative | Domain | Deliverable | Investment | Expected Impact |
|-----------|--------|-------------|------------|-----------------|
| Agentforce FNOL + Customer Service Agent | Agentic AI | Autonomous claims intake and policy servicing agent | Existing Salesforce licensing | Projected 31% call handling reduction; 27% first-contact resolution improvement (based on comparable deployments) |
| Agentforce Sales Coach (UC6, UC8) | Generative AI | Pre-pitch support and live coaching via Prompt Builder | Existing licensing + configuration | 2-week pilot to full deployment; projected 35% admin time reduction |
| Einstein NBA for Agent Recommendations | Customer Engagement | Next-best-action recommendations embedded in FSC console | Existing licensing | Projected ~2.3 hrs/day saved per agent; ~37% more policies handled (based on comparable deployments) |
| Einstein Discovery CRM Predictions | Predictive Analytics | Churn propensity, cross-sell scoring on Salesforce data | Existing licensing | Basic predictive signals active in agent workflows within weeks |

Phase 1 investment: Primarily configuration and change management effort ($50K-$150K in services), leveraging existing Salesforce platform licensing. These initiatives mirror Prudential Financial's documented Agentforce deployment pattern — Salesforce reports that each wholesaler gains approximately half a day per week in reclaimed productivity[^1][^5].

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

Quarterly architecture reviews should assess whether market evolution (particularly in agentic AI, where Gartner projects more than 40% of agentic AI projects will be canceled by end of 2027) warrants adjustments to platform selections or phasing priorities.

[^1]: [../predictive-analytics/solution.md](../predictive-analytics/solution.md)
[^2]: [../generative-ai/solution.md](../generative-ai/solution.md)
[^3]: [../agentic-ai/solution.md](../agentic-ai/solution.md)
[^4]: [../data-platform-mlops/solution.md](../data-platform-mlops/solution.md)
[^5]: [../customer-engagement/solution.md](../customer-engagement/solution.md)

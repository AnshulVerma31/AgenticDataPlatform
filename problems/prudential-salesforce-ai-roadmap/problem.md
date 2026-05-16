# Problem Definition: Salesforce AI Platform Assessment for Prudential

## Core Question

Should Prudential adopt Salesforce AI capabilities (Einstein, Data Cloud, Agentforce) as primary platforms for its AI roadmap, or should it prefer Azure/Databricks/GCP/OSS alternatives — and in which specific use-case domains is each platform genuinely best-in-class?

## Context

### Business Situation

Prudential, as a large insurer and financial services firm, is building its enterprise AI roadmap. Salesforce is already embedded within the organization (CRM, service, marketing), creating a natural gravitational pull toward its AI offerings. However, the AI platform landscape has matured rapidly, with Azure OpenAI, Databricks, GCP Vertex AI, and open-source tooling offering competitive or superior capabilities in many domains.

### Triggering Event

The convergence of three forces: (1) Salesforce's aggressive expansion into AI with Einstein GPT, Data Cloud, and Agentforce; (2) Prudential's need to make near-term platform commitments for its AI roadmap; and (3) the risk of vendor lock-in or suboptimal capability selection if platform decisions are made on convenience rather than merit.

### Guiding Principle

Salesforce and its components should only be recommended where they are genuinely best-in-class or indistinguishable from top alternatives. Where they fall short, Azure/Databricks/GCP and other external or open-source solutions should be preferred. This principle rejects default incumbency as a selection criterion.

### Stakeholders

- **CXO / Board**: Decision-makers who need a clear, defensible platform strategy
- **CTO / Chief Data Officer**: Accountable for technical architecture and data platform choices
- **Head of AI/ML**: Responsible for model development, MLOps, and AI delivery
- **Salesforce Practice Lead**: Manages existing Salesforce estate and integration
- **Enterprise Architecture**: Ensures coherence across technology portfolio
- **Procurement / Vendor Management**: Manages commercial relationships and licensing

### Constraints

- Assessment must be board-ready — executive-grade synthesis, not a technical deep-dive
- Must evaluate current-state capabilities (mid-2026), not roadmap promises
- Must cover domains relevant to insurance/financial services specifically
- Must apply the guiding principle consistently — no incumbency bias toward Salesforce
- Limited grounding: no proprietary Prudential input documents are available; analysis must rely on publicly available platform capabilities and industry context

## Scope

### In Scope

| Domain | Description |
|--------|-------------|
| Predictive Analytics | Underwriting risk models, claims prediction, customer lifetime value, churn propensity |
| Generative AI | Content generation, summarization, conversational AI for agents and customers |
| Agentic AI | Autonomous multi-step workflows, tool-using agents for claims processing, policy servicing |
| Data Platform / Lakehouse | Unified data architecture, real-time customer profiles, data sharing, governance |
| MLOps | Model training, deployment, monitoring, retraining pipelines, experiment tracking |
| Customer Engagement | Omnichannel orchestration, next-best-action, personalization, service automation |

For each domain, the assessment will evaluate:
- Salesforce offering (Einstein, Data Cloud, Agentforce, Marketing Cloud, etc.)
- Leading alternatives (Azure/Databricks/GCP/AWS/OSS as appropriate)
- Verdict: Salesforce best-in-class, competitive, or inferior

### Out of Scope

| Exclusion | Rationale |
|-----------|-----------|
| Salesforce core CRM replacement | Not contested — Salesforce CRM is assumed to remain; the question is AI layers above it |
| Detailed pricing and commercial terms | Requires proprietary negotiation data unavailable here |
| Implementation timeline and migration plans | Downstream of platform decisions; separate workstream |
| Prudential-specific internal system architecture | No proprietary input available; assessment is capability-comparative |
| Non-AI Salesforce capabilities (CPQ, billing, etc.) | Outside the AI roadmap focus |

## Success Criteria

1. **Platform verdict per domain**: Each of the six AI use-case domains has a clear, defended recommendation (Salesforce vs. alternative) with supporting evidence.

2. **Decision framework articulated**: The guiding principle is operationalized into a repeatable evaluation framework that CXOs can apply to future platform decisions.

3. **Board-readiness**: Output is structured for executive consumption — clear recommendations, minimal jargon, visual-ready summaries (2x2 matrices, scorecards).

4. **Intellectual honesty**: Salesforce strengths are acknowledged where genuine; weaknesses are stated plainly without diplomatic hedging. No vendor favoritism in either direction.

5. **Actionable next steps identifiable**: Each domain verdict implies a concrete platform decision (adopt, avoid, or conditionally adopt with guardrails).

## Assumptions (Requiring Validation)

- Prudential has an existing Salesforce CRM deployment (Sales Cloud, Service Cloud, or both)
- Prudential has or is building an Azure or multi-cloud data platform capability
- The organization has data science / ML engineering teams capable of leveraging non-Salesforce platforms
- Einstein, Data Cloud, and Agentforce are evaluated at their generally available (GA) capability as of mid-2026
- "Best-in-class" is defined as superior or equivalent on capability, scalability, cost-efficiency, and ecosystem maturity for insurance/FS use cases

## Problem Type

Strategic choice — platform selection across multiple AI capability domains, governed by a best-in-class guiding principle.

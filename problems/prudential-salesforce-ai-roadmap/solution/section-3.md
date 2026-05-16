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
| Ecosystem Maturity | 2 — Widely deployed for simple CRM predictions | 3 — Gartner Leader (top-positioned), Forrester consistently dominant, 1,200+ FS customers |
| Lock-in Risk | 2 — Data Cloud offers zero-copy; BYOM available | 2 — High switching cost but justified by structural advantage |
| Regulatory Fit | 1 — No experiment tracking, limited model governance | 2 — Audit trails within existing governance frameworks |
| **Composite** | **9/18 — REJECT** | **15/18 — ACCEPT** |

The framework correctly reproduces both verdicts: Einstein rejected for predictive analytics (two automatic disqualifiers on Capability Depth and Scalability), Salesforce accepted for customer engagement (leading on three criteria, competitive on the remainder)[^1][^5].

## Decision Tree for Future Platform Choices

CXOs should apply the following logic sequentially for any new AI capability decision:

**Step 1 — Define the Capability Class**
Identify whether the need is primarily orchestration (getting intelligence to users in workflow), computation (building models and processing data), or activation (triggering actions across channels). This determines which platforms enter the evaluation set.

**Step 2 — Apply Hard Ceiling Test**
Does the incumbent platform have documented architectural limits that fall below current or 3-year projected requirements? The predictive analytics assessment revealed that hard ceilings (20M rows, 50 columns, 25 concurrent requests) are non-negotiable disqualifiers regardless of other strengths[^1]. If ceilings exist below requirements, the platform cannot serve as primary — proceed directly to alternative selection.

**Step 3 — Assess Structural Position**
Is the candidate platform also the system of record where users work daily? The customer engagement assessment demonstrated that embedded AI achieves significant productivity gains (Salesforce reports Prudential wholesalers "gain back hours each week," with projected metrics based on comparable deployments suggesting approximately 2.3 hours/day) specifically because it eliminates application switching[^5]. A platform that IS the workflow system carries a durable structural advantage that competitors cannot replicate without replacing the entire system. Weight this heavily.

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

[^1]: [../predictive-analytics/solution.md](../predictive-analytics/solution.md)
[^5]: [../customer-engagement/solution.md](../customer-engagement/solution.md)

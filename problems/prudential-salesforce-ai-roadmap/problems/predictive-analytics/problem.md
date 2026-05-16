# H1: Salesforce is NOT Best-in-Class for Predictive Analytics

**Parent**: `prudential-salesforce-ai-roadmap/problem.md`

## Context

Prudential is evaluating whether Salesforce Einstein (Prediction Builder, Discovery) can serve as its primary predictive analytics platform for insurance-grade models — or whether Azure ML, Databricks, GCP Vertex AI are materially superior. The guiding principle demands Salesforce prove best-in-class status; incumbency alone is insufficient.

Prudential's priority use cases (group 1.1: Intelligence target and sales pitch) include hyper-personalized product offering, value-based segmentation, next-best-action, and pre-sales intelligence — all requiring sophisticated predictive models operating at scale on rich customer data.

## Core Question

Are Salesforce Einstein's predictive analytics capabilities (Einstein Discovery, Prediction Builder, Data Cloud ML) genuinely competitive with Azure ML / Databricks / GCP Vertex AI for insurance-specific predictive models — or are they materially inferior in model sophistication, scalability, and data handling?

## Scope

**In Scope**:
- Einstein Discovery and Prediction Builder capabilities (model types, feature engineering, scalability)
- Comparison with Azure ML, Databricks ML, GCP Vertex AI for equivalent tasks
- Insurance-specific requirements: underwriting risk, claims prediction, CLV, churn propensity
- Data volume and complexity requirements for insurance predictive models
- Mapping Prudential's priority use cases (1, 7, 12) to platform capabilities

**Out of Scope**:
- Generative AI capabilities (covered by H2)
- Real-time engagement/NBA execution (covered by H5)
- Data platform architecture (covered by H4)
- Pricing and commercial terms

## Success Criteria

- [ ] Clear capability comparison across model types, feature engineering, scalability, and customization
- [ ] Evidence of Einstein's specific limitations for insurance-grade models (or evidence it is competitive)
- [ ] Assessment of whether priority use cases (hyper-personalized offering, segmentation, NBA scoring) can be adequately served by Einstein vs. alternatives
- [ ] Verdict: Salesforce best-in-class, competitive, or inferior — with supporting evidence

## Sub-Hypotheses to Test

### H1.1: Einstein's modeling capabilities are constrained relative to full ML platforms
- **Test**: Compare model types, feature engineering, custom algorithm support, and scalability across platforms
- **Data needed**: Einstein Discovery feature limits vs. Databricks/Azure ML/Vertex AI capabilities; benchmark studies

### H1.2: Insurance-specific predictive models require data volumes and complexity beyond Salesforce's architecture
- **Test**: Assess data volume limits, real-time scoring throughput, and ability to incorporate external data
- **Data needed**: Data Cloud ingestion limits; comparative throughput benchmarks; insurance ML case studies

### H1.3: Prudential's priority use cases require capabilities that favor open platforms
- **Test**: Map use cases 1, 7, 12 to platform capability requirements
- **Data needed**: Feature requirements for next-best-action scoring, customer segmentation at scale

## Research Priorities

| Priority | Question | Why It Matters |
|----------|----------|----------------|
| Must | What model types and custom algorithms does Einstein support vs. full ML platforms? | Determines ceiling of what's achievable |
| Must | What are Einstein's data scale limits for training and scoring? | Insurance models need large, complex datasets |
| Should | How do Prudential's specific use cases (personalized offering, segmentation) map to platform capabilities? | Connects platform verdict to business need |
| Could | Are there insurance companies successfully using Einstein for predictive analytics at scale? | Social proof / counter-evidence |

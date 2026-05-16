# Proposal Plan: H2 — Salesforce is NOT Best-in-Class for Generative AI

## Evidence Synthesis

The research establishes a clear pattern across five dimensions:

1. **Model availability**: Salesforce abstracts model choice (customer cannot select); hyperscalers provide 100-200+ models with explicit control. BYOM partially bridges the gap but adds complexity.

2. **Fine-tuning**: Salesforce offers zero in-platform fine-tuning of LLMs (prompt-level only); Azure offers RFT; Vertex AI offers the most comprehensive suite (supervised, RLHF, full-parameter). For insurance-domain adaptation, this is a significant limitation.

3. **Data governance**: Salesforce Trust Layer provides zero-config compliance (masking, ZDR, audit) but lacks network isolation and CMK. Critically, data masking is disabled for agents. Hyperscalers offer private endpoints, CMK, and regional lockdown but require explicit configuration.

4. **CRM-embedded UX**: Genuine advantage for CRM-proximate use cases (pre-pitch, basic coaching) — zero context-switching, automatic data grounding. Diminishing returns for complex use cases (personalized training, multi-modal coaching).

5. **Cost**: Salesforce CapEx model ($125-$550/user/month) vs. hyperscaler OpEx (pay-per-token). At scale, direct access is 40-70% cheaper for compute but requires engineering investment.

## Surprising Findings

- Salesforce's data masking is **disabled for agents** (per official Trust Layer docs, May 2026) — a critical gap for Agentforce deployments handling sensitive insurance data
- Salesforce's own sales team deployed Agentforce Sales Coach to entire org after just a 2-week pilot — suggesting genuine product-market fit for basic coaching
- Model API prices have dropped ~99% (GPT-4 to GPT-4o-mini equivalent) while Salesforce increased prices 6% in Aug 2025 — diverging cost trajectories
- BYOM pattern in Einstein Studio already supports connecting to Bedrock/Vertex/SageMaker models — hybrid is architecturally feasible today

## Creative Exploration

- Could Prudential use Salesforce as the UX/orchestration layer while routing all LLM inference to their own Azure/Bedrock endpoints via BYOM? This would capture CRM embedding benefits while maintaining model control.
- The "data masking disabled for agents" finding creates a potential compliance risk that could be the deciding factor regardless of other dimensions.

## Directions

### Direction A: "Salesforce Competitive with Caveats"
- **Category**: Balanced assessment
- **Thesis**: Salesforce is competitive (not best-in-class, not inferior) for Prudential's GenAI needs. Its CRM-embedded approach creates genuine value for frontline coaching use cases, but model constraints and governance gaps make it insufficient as the sole GenAI platform. Recommend: retain Salesforce for embedded CRM features, supplement with direct model access for advanced use cases.
- **Strength**: Acknowledges real trade-offs; practical hybrid recommendation
- **Risk**: May be perceived as fence-sitting; less actionable than a clear directional call

### Direction B: "Salesforce Inferior — Direct Access Superior"
- **Category**: Strong directional verdict
- **Thesis**: Salesforce is demonstrably inferior for generative AI across model flexibility, customization depth, governance granularity, and cost-at-scale. The CRM-embedding convenience is insufficient to overcome these structural limitations. Recommend: build GenAI capabilities on Azure OpenAI/Bedrock with integration back to Salesforce CRM, rather than relying on Einstein/Agentforce as the GenAI platform.
- **Strength**: Clear, decisive recommendation; strongest evidence support across H2.1 and H2.3
- **Risk**: Undervalues Agentforce Sales Coach UX advantage; higher implementation complexity

### Direction C: "Use-Case Segmented Verdict"
- **Category**: Differentiated by use case
- **Thesis**: The platform verdict depends entirely on use case characteristics. For CRM-proximate, low-customization use cases (pre-pitch UC6, basic coaching UC8), Salesforce is adequate and faster to deploy. For high-customization, multi-source use cases (AI coaching UC16, personalized training UC17, coaching assistant UC18), direct model access is clearly superior. Provide a use-case-by-use-case recommendation matrix rather than a single verdict.
- **Strength**: Most nuanced and actionable; maps directly to Prudential's roadmap
- **Risk**: Complexity of maintaining two GenAI platforms; potential confusion in governance

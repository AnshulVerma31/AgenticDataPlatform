---
tool: concatenate_files
date: 2026-05-16
parts:
  - proposals/plan.md
  - proposals/proposal-A.md
  - proposals/proposal-B.md
  - proposals/proposal-C.md
---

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


# Proposal A: Salesforce Competitive with Caveats

## Direction
Balanced assessment — Salesforce is competitive (not best-in-class, not inferior) for Prudential's GenAI needs, but insufficient as sole platform.

## Thesis Statement
Salesforce's embedded generative AI is competitive for CRM-proximate use cases where its data grounding, Trust Layer, and low-code tooling create genuine deployment speed and adoption advantages. However, structural limitations in model selection, fine-tuning depth, and governance granularity prevent it from being best-in-class. Prudential should retain Salesforce Einstein/Agentforce for frontline agent coaching embedded in CRM workflows while building supplementary GenAI capabilities on direct model access platforms for advanced use cases.

## Evidence Base

### Supporting H2.1 (Limited model choice) — PARTIALLY SUPPORTED
- Einstein/Agentforce abstracts model selection; customers cannot choose between Claude vs GPT-4o for embedded features ([getgenerative.ai](https://www.getgenerative.ai/einstein-gpt-vs-custom-ai-models/))
- No in-platform fine-tuning of LLMs — prompt-level customization only
- BYOM via Einstein Studio partially bridges the gap: external model endpoints from SageMaker, Vertex AI can be registered and used within Salesforce workflows ([admin.salesforce.com](https://admin.salesforce.com/blog/2025/turn-your-data-into-custom-ai-models))
- Salesforce's Oct 2025 partnership embeds GPT-5 and Claude, narrowing the model freshness gap ([cirra.ai](https://cirra.ai/articles/salesforce-ai-landscape-2025))
- **Mitigation**: For standard coaching use cases, model selection may be less critical than data grounding quality

### Supporting H2.2 (Use cases served equally by direct) — MIXED
- Agentforce Sales Coach provides genuine UX value: zero context-switching, automatic CRM data grounding, stage-appropriate coaching (Salesforce deployed to entire sales team after 2-week pilot) ([YouTube](https://www.youtube.com/watch?v=O2HZH20CFYg))
- Firms with 200+ employees report 35% reduction in admin time with Agentforce (G2 reviews 2025-2026)
- However, advanced use cases (personalized training curricula, multi-modal coaching) require richer data integration and deeper model customization that Salesforce cannot provide natively
- Direct access platforms offer model characteristics matched to task (e.g., Claude 1M context for full call histories, RFT for coaching behavior optimization)

### Supporting H2.3 (Governance favors direct) — PARTIALLY SUPPORTED
- Salesforce Trust Layer provides zero-config compliance: ZDR, PII masking, toxicity detection, audit trail ([help.salesforce.com](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm))
- **Critical finding**: Data masking disabled for agents per Trust Layer documentation (May 2026) — significant gap for Agentforce handling sensitive policyholder data
- Azure/Bedrock offer private endpoints, CMK, VNet isolation — stronger defense-in-depth
- However, Salesforce Trust Layer requires zero engineering to activate, while hyperscaler governance needs explicit (and expensive) configuration

## Recommendation Structure

### Verdict: COMPETITIVE (with significant caveats)

Salesforce is the right choice for:
- Use Case 6 (AI pre-pitch): CRM data immediately available; prebuilt record summaries
- Use Case 8 (Live coaching): Agentforce Sales Coach with stage-appropriate role-play

Direct model access is superior for:
- Use Case 16 (AI coaching for leaders): Cross-system analytics, custom models
- Use Case 17 (Personalized training): Multi-modal content, fine-tuned pedagogy models
- Use Case 18 (Coaching assistant): Flexible deployment, advanced RAG across non-CRM sources

### Architecture: Hybrid
- Salesforce Agentforce for CRM-embedded coaching (UC 6, 8)
- Azure OpenAI or Bedrock for advanced GenAI (UC 16, 17, 18) with integration back to Salesforce via Einstein Studio BYOM
- Unified governance layer spanning both platforms

## Risks and Mitigations

| Risk | Mitigation |
|------|-----------|
| Two-platform complexity | Clear use case segmentation; unified governance team |
| Agent data masking gap | Investigate Salesforce roadmap for agent masking; interim manual controls |
| Cost of dual licensing | May be offset by avoiding Agentforce premium tier ($550/user) for all users |
| BYOM integration fragility | Invest in robust endpoint monitoring; fallback patterns |

## Estimated Confidence: 70%
This direction best reflects the nuanced evidence but may lack the decisiveness required for a clear strategic recommendation.


# Proposal B: Salesforce Inferior — Direct Access Superior

## Direction
Strong directional verdict — Salesforce is demonstrably inferior for generative AI, and Prudential should build GenAI capabilities primarily on direct model access platforms.

## Thesis Statement
Across the four critical dimensions of generative AI capability — model flexibility, customization depth, data governance granularity, and cost efficiency at scale — Salesforce's embedded approach is structurally inferior to direct foundation model access via Azure OpenAI, AWS Bedrock, or Google Vertex AI. The CRM-embedding convenience, while real, is a UX nicety insufficient to compensate for fundamental architectural limitations. Prudential should architect its GenAI capabilities on a hyperscaler platform with integration back to Salesforce CRM for data grounding, rather than relying on Einstein/Agentforce as the generative AI engine.

## Evidence Base

### H2.1 CONFIRMED: Model Choice is Severely Constrained
- Salesforce provides access to a curated, abstracted set of models — customers **cannot** select which model powers embedded features ([getgenerative.ai](https://www.getgenerative.ai/einstein-gpt-vs-custom-ai-models/))
- Azure OpenAI: exclusive GPT-4.1/5.x access; AWS Bedrock: 100+ FMs; Vertex AI: 200+ FMs with Gemini + Claude + open source
- **Zero fine-tuning** within Salesforce platform — "prompt-level customization but not model-level retraining" is the definitive limitation
- Hyperscalers offer LoRA, QLoRA, full-parameter tuning, RLHF, RFT, and distillation
- For insurance domain adaptation (compliance language, product-specific objection handling, regulatory reasoning), fine-tuning is not optional — it is essential for production-quality outputs

### H2.2 CONFIRMED: Direct Access Serves Use Cases Better
- Use Case 6 (Pre-pitch): Direct access can generate richer, multi-source pitches drawing from non-CRM data (market intelligence, competitor analysis, regulatory updates) not available in Salesforce Data Cloud
- Use Case 8 (Live coaching): Azure RFT (o4-mini) enables coaching behavior optimization through reinforcement signals — impossible in Salesforce where model behavior is not editable
- Use Cases 16-18 (Advanced coaching/training): Require multi-modal content generation (video, audio), cross-system data integration, and personalized learning paths — all beyond Agentforce's current capabilities
- Cost at scale: 500 agents × $125/month = $62,500/month for Agentforce vs. estimated $5K-$20K/month for equivalent API usage (60-92% savings on compute)

### H2.3 CONFIRMED: Governance Gaps Favor Direct Deployment
- **Data masking disabled for agents** (Trust Layer docs, May 2026) — Agentforce cannot mask PII in agent interactions, creating compliance risk for insurance use cases handling policyholder health/financial data
- Salesforce operates in multi-tenant SaaS — **no private network isolation possible**; hyperscalers offer Private Link, VNet, VPC Service Controls
- No customer-managed encryption keys for LLM-bound data in Salesforce; Azure/AWS/GCP all support CMK
- Regional deployment options on hyperscalers (Azure Data Zones, Bedrock region-specific) provide stronger data residency guarantees than Salesforce's geo-aware routing with US fallback
- NAIC AI Model Bulletin requires documentation and governance of AI models — direct access provides more transparent model provenance than Salesforce's abstracted gateway

## Recommendation Structure

### Verdict: INFERIOR

Salesforce is not best-in-class for generative AI. The hypothesis (H2) is **confirmed**.

### Recommended Architecture
1. **Primary GenAI Platform**: Azure OpenAI Service (aligns with Microsoft ecosystem; exclusive GPT-4.1/5.x; strong compliance; RFT for coaching optimization)
2. **Salesforce Role**: CRM data source + UX shell only — Salesforce provides the agent-facing interface and CRM context, but GenAI inference is handled by Azure endpoints connected via BYOM/MuleSoft
3. **Governance**: Azure Private Link + CMK + Entra ID for zero-trust; custom PII masking pipeline; full audit via Azure Monitor
4. **Implementation**: Build custom coaching agents on Azure AI Foundry, fine-tuned on Prudential sales data, with Salesforce as the presentation layer

### Use Case Platform Mapping

| Use Case | Platform | Rationale |
|----------|----------|-----------|
| UC6: Pre-pitch | Azure OpenAI + SF UI | Fine-tuned pitch generator with multi-source RAG |
| UC8: Live coaching | Azure OpenAI (RFT) + SF UI | Reinforcement-optimized coaching; model behavior editable |
| UC16: AI coaching for leaders | Azure OpenAI + custom dashboard | Cross-system analytics not possible in SF alone |
| UC17: Personalized training | Azure OpenAI + Vertex AI | Multi-modal content generation; adaptive learning |
| UC18: Coaching assistant | Azure OpenAI + multi-channel | Mobile, standalone, and CRM-integrated deployment |

## Risks and Mitigations

| Risk | Mitigation |
|------|-----------|
| Higher engineering investment ($200-500K upfront) | Amortized over 2+ years; offset by 60-92% lower compute costs |
| Loss of Agentforce out-of-box templates | Build equivalent with Azure AI Foundry; custom development |
| Integration complexity (Azure ↔ SF) | MuleSoft API management; Einstein Studio BYOM pattern |
| Longer time-to-first-value | Phase rollout: start with UC6 (simplest), expand to UC8, then UC16-18 |

## Estimated Confidence: 75%
Evidence strongly supports this direction across H2.1 and H2.3. The main uncertainty is whether CRM-embedding convenience for UC6/UC8 is being undervalued — real adoption friction of standalone tools could reduce effective ROI.


# Proposal C: Use-Case Segmented Verdict

## Direction
Differentiated by use case — the platform verdict depends on use case characteristics, with a clear mapping matrix for Prudential's five GenAI use cases.

## Thesis Statement
There is no single verdict for "Salesforce vs. direct access for generative AI" because the answer varies fundamentally by use case category. For CRM-proximate, low-customization use cases (pre-pitch, basic coaching), Salesforce Agentforce is adequate and faster to deploy with genuine adoption advantages. For high-customization, multi-source, or compliance-sensitive use cases (advanced coaching, personalized training), direct model access is clearly superior. Prudential should segment its GenAI roadmap into two tiers with explicit platform assignments, governance models, and cost accountability per tier.

## Evidence Base

### Tier 1 Use Cases: CRM-Embedded (Salesforce Adequate)

**Use Case 6 — AI Pre-Pitch Support**
- Requirements: Account/opportunity context, product matching, basic content generation
- Salesforce advantage: Data already in CRM; prebuilt record summary templates; Prompt Builder for custom pitch templates; zero additional data pipeline
- Evidence: Agentforce Sales Coach "launched directly from opportunity record" with automatic deal context ([YouTube](https://www.youtube.com/watch?v=O2HZH20CFYg))
- Limitation: Cannot draw on non-CRM intelligence (market data, competitor moves) without Data Cloud integration
- **Verdict**: Salesforce ADEQUATE — faster time-to-value, acceptable quality

**Use Case 8 — Live Sales Coaching**
- Requirements: Real-time conversation simulation, stage-appropriate feedback, methodology alignment
- Salesforce advantage: Agentforce Sales Coach provides role-play for Proposal/Negotiation stages; feedback on skills, product knowledge, next steps; pre-built templates customizable to sales culture
- Evidence: Salesforce deployed to entire sales team after 2-week pilot; 35% admin time reduction (G2 data)
- Limitation: Cannot fine-tune coaching behavior (prompt-level only); no reinforcement learning from coaching outcomes
- **Verdict**: Salesforce ADEQUATE for basic coaching — but ceiling reached quickly for advanced methodology enforcement

### Tier 2 Use Cases: Direct Model Access (Salesforce Insufficient)

**Use Case 16 — AI Coaching for Leaders**
- Requirements: Cross-team analytics, performance pattern recognition, strategic recommendation, multi-data-source synthesis
- Why direct access wins: Requires integration of CRM data + call analytics + HR performance data + market benchmarks; needs custom fine-tuned models for leadership coaching methodology; multi-modal analysis (call recordings, meeting transcripts, email patterns)
- Salesforce limitation: Data Cloud can ingest external data but Agentforce cannot reason across complex multi-source scenarios; no fine-tuning for leadership coaching patterns
- **Verdict**: Direct access SUPERIOR — Azure OpenAI with custom RAG pipeline

**Use Case 17 — Personalized Training Modules**
- Requirements: Adaptive learning paths, multi-modal content (video, interactive), knowledge assessment, personalization at individual agent level
- Why direct access wins: Requires multi-modal generation (Vertex AI Veo for video, Imagen for visuals); fine-tuned models for pedagogical methodology; complex personalization logic based on learning analytics
- Salesforce limitation: Agentforce cannot generate multi-modal training content; no adaptive learning framework; no video/audio generation capabilities
- **Verdict**: Direct access SUPERIOR — Vertex AI or Azure with multi-modal models

**Use Case 18 — Live Coaching Assistant**
- Requirements: Real-time inference during live calls, low-latency response, multi-channel deployment (mobile, desktop, standalone), integration with telephony
- Why direct access wins: Latency requirements favor direct API calls (Gemini 1.5 Pro at 1,200ms P99 vs. Salesforce intermediated calls); multi-channel deployment not constrained to Salesforce UI; custom fine-tuned models for real-time coaching prompts
- Salesforce limitation: Agentforce requires Salesforce UI context; intermediated LLM calls add latency; telephony integration complex
- **Verdict**: Direct access SUPERIOR — Bedrock or Azure with streaming inference

### Cross-Tier Governance Analysis

| Governance Dimension | Tier 1 (Salesforce) | Tier 2 (Direct Access) |
|---------------------|--------------------|-----------------------|
| PII masking | Trust Layer (but disabled for agents!) | Custom masking pipeline required |
| Data residency | Geo-aware routing; US fallback | Full regional lockdown available |
| Encryption | Salesforce-managed | Customer-managed keys |
| Audit trail | Data Cloud logs | Cloud-native monitoring |
| Compliance effort | Low (built-in) | High (must build) |
| Network isolation | Not available (SaaS) | Private Link/VNet |

**Critical finding**: The "data masking disabled for agents" issue affects Tier 1 use cases too — Agentforce Sales Coach operating without PII masking on sensitive policyholder data creates compliance risk that may require mitigation regardless of other considerations.

## Recommendation Structure

### Verdict: USE-CASE DEPENDENT (Salesforce not best-in-class overall)

### Two-Tier Architecture

```
┌─────────────────────────────────────────────────┐
│ TIER 1: CRM-Embedded GenAI (Salesforce)         │
│ • UC6: Pre-pitch (Agentforce + Prompt Builder)  │
│ • UC8: Basic coaching (Agentforce Sales Coach)  │
│ • Platform: Salesforce Einstein/Agentforce      │
│ • Governance: Trust Layer (with agent masking    │
│   workaround)                                    │
│ • Cost: $125/user/month (included users)        │
└─────────────────────────────────────────────────┘
         │ CRM data feed (MuleSoft/Data Cloud)
         ▼
┌─────────────────────────────────────────────────┐
│ TIER 2: Advanced GenAI (Direct Model Access)    │
│ • UC16: Leader coaching (Azure OpenAI + RAG)    │
│ • UC17: Training modules (Vertex AI multimodal) │
│ • UC18: Live assistant (Azure/Bedrock streaming)│
│ • Platform: Azure OpenAI primary + Vertex AI    │
│ • Governance: Private Link + CMK + custom audit │
│ • Cost: Pay-per-token + engineering investment  │
└─────────────────────────────────────────────────┘
```

### Implementation Phasing

| Phase | Timeline | Deliverable |
|-------|----------|-------------|
| Phase 1 | Months 1-3 | Deploy Agentforce Sales Coach for UC6 + UC8 (low-risk, fast value) |
| Phase 2 | Months 2-6 | Build Azure OpenAI foundation: RAG pipeline, fine-tuning, governance |
| Phase 3 | Months 4-9 | Deploy UC18 (coaching assistant) on Azure with SF integration |
| Phase 4 | Months 6-12 | Deploy UC16 (leader coaching) + UC17 (training modules) |
| Ongoing | Month 3+ | Evaluate migrating UC6/UC8 to direct access as models improve and Salesforce pricing increases |

### Cost Projection (Annual, 500 agents)

| Component | Cost |
|-----------|------|
| Tier 1: Agentforce (500 users × $125) | $750,000 |
| Tier 2: Azure OpenAI API consumption | $60,000-$240,000 |
| Tier 2: Engineering (2-3 ML engineers) | $400,000-$600,000 |
| Tier 2: Infrastructure (compute, vector DB) | $24,000-$120,000 |
| **Total Year 1** | **$1.2M-$1.7M** |
| **Total Year 2+** (reduced engineering) | **$900K-$1.2M** |

**Comparison**: All-Salesforce approach (Agentforce 1 at $550/user) = $3.3M annually for 500 users, with less capability for Tier 2 use cases.

## Risks and Mitigations

| Risk | Mitigation |
|------|-----------|
| Two-platform governance complexity | Unified AI governance committee; shared audit standards |
| Agent masking gap (Tier 1) | Pressure Salesforce for roadmap fix; implement field-level restrictions as interim |
| Tier 2 time-to-value longer | Start with UC6/UC8 on Salesforce for immediate wins |
| Skills gap (ML engineering) | Partner with SI for initial build; hire/train internal team |
| Platform proliferation | Clear ownership per tier; single integration layer (MuleSoft) |

## Estimated Confidence: 85%
This direction best matches the evidence granularity, provides actionable per-use-case guidance, and acknowledges both Salesforce's genuine strengths and clear limitations. The main risk is organizational complexity of maintaining two GenAI platforms.

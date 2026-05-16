# H2: Salesforce is NOT Best-in-Class for Generative AI

## Verdict: CONFIRMED — Salesforce is Not Best-in-Class

Salesforce's embedded generative AI (Einstein GPT/Agentforce) is **not best-in-class** for Prudential's insurance agent-facing GenAI use cases. While it provides genuine deployment speed and adoption advantages for simple, CRM-proximate tasks, it is structurally inferior to direct foundation model access across model flexibility, customization depth, data governance granularity, and cost efficiency at scale.

The appropriate characterization is: **adequate for basic CRM-embedded use cases, inferior for advanced GenAI applications**.

---

## Executive Summary

| Dimension | Salesforce Einstein/Agentforce | Direct Model Access (Azure/Bedrock/Vertex) | Winner |
|-----------|-------------------------------|-------------------------------------------|--------|
| Model availability | Abstracted; customer cannot select | 100-200+ FMs with explicit control | Direct Access |
| Fine-tuning | None (prompt-level only) | LoRA, RLHF, RFT, full-parameter, distillation | Direct Access |
| Data governance | Zero-config Trust Layer (but masking disabled for agents) | Private endpoints, CMK, regional lockdown | Direct Access |
| CRM-embedded UX | Genuine advantage: zero context-switching, auto-grounding | Must build integration layer | Salesforce |
| Cost at scale (500 agents) | $750K-$3.3M/year (per-user license) | $400K-$800K/year (API + engineering, Year 2+) | Direct Access (Year 2+) |
| Time-to-first-value | Weeks (low-code, pre-built templates) | Months (custom engineering) | Salesforce |

**Overall**: Direct model access is superior in 4 of 6 dimensions. Salesforce wins on CRM embedding convenience and deployment speed — real but insufficient advantages to earn "best-in-class" for generative AI.

---

## 1. Model Availability and Selection

### Finding: Salesforce Significantly Constrains Model Choice

Salesforce Einstein/Agentforce provides access to OpenAI (GPT-4, GPT-5 via Oct 2025 partnership) and Anthropic Claude models through an LLM gateway, but **customers cannot directly select which model powers embedded features**. The model is curated by Salesforce based on its multi-tenant optimization requirements.

In contrast:
- **Azure OpenAI**: Exclusive access to GPT-4.1, GPT-4o, GPT-5.x, o-series reasoning models; 3 deployment types (Global, Data Zone, Regional)
- **AWS Bedrock**: 100+ foundation models from 10+ providers (Claude, Llama, Mistral, Cohere, AI21, Titan/Nova); model swapping via unified API
- **Google Vertex AI**: Gemini 2.5 Pro/Flash (1M token context), Claude partnership, 200+ models in Model Garden

**Comparative table**:

| Capability | Salesforce | Azure OpenAI | AWS Bedrock | Vertex AI |
|-----------|-----------|--------------|-------------|-----------|
| Customer model selection | No (abstracted) | Full control | Full control | Full control |
| GPT-4.1/5.x | Via gateway | Yes (exclusive) | Partial | No |
| Claude 3.5/3.7 | Via gateway | No | Yes | Yes |
| Gemini 2.5 | No | No | No | Yes (native) |
| Open-source (Llama, Mistral) | BYOM only | Limited | Yes | Yes |
| Total models available | ~5 curated | 15-20 OpenAI models | 100+ | 200+ |

**Source**: Salesforce Model Library configuration interface allows parameter tuning (temperature, penalties) but not model architecture selection for standard features ([admin.salesforce.com, Nov 2025](https://admin.salesforce.com/blog/2025/turn-your-data-into-custom-ai-models)). Azure OpenAI model catalog documented at [learn.microsoft.com](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure). Bedrock model choice at [aws.amazon.com/bedrock](https://aws.amazon.com/bedrock/model-choice/).

### BYOM Partial Mitigation

Salesforce's Bring Your Own Model (BYOM) pattern via Einstein Studio allows registering external model endpoints. This means Prudential *could* fine-tune a model on Azure/Vertex and connect it to Salesforce workflows. However, this adds architectural complexity, endpoint management overhead, and does not solve the fundamental issue that Salesforce's native generative features remain model-locked.

---

## 2. Fine-Tuning and Customization Depth

### Finding: Salesforce Provides Zero Model-Level Customization

Salesforce explicitly does not support fine-tuning of hosted LLMs within its platform:

> "Einstein GPT provides prompt-level customization but not model-level retraining. You can select between Salesforce's hosted models or partner models (OpenAI, Anthropic), but internal model behavior is not editable."
> — [getgenerative.ai, May 2025](https://www.getgenerative.ai/einstein-gpt-vs-custom-ai-models/)

**Available customization in Salesforce**:
- Prompt Builder: reusable templates with merge fields and instructions
- Einstein Studio: configure temperature, presence penalty, max output
- Agentforce Builder: define topics, instructions, action libraries
- Predictive Model Builder: train classification/scoring models on Data 360 (not generative)

**Available customization on hyperscaler platforms**:

| Feature | Azure OpenAI | AWS Bedrock | Google Vertex AI |
|---------|--------------|-------------|-----------------|
| LoRA/QLoRA | Yes (GPT-4o-mini, Phi-4, Llama) | Yes (Llama, Mistral, Nova) | Yes (Gemini, Llama, Gemma) |
| Full-parameter tuning | No | No | Yes (open models) |
| RLHF | No | No | Yes (Gemini) |
| Reinforcement Fine-Tuning | Yes (o4-mini RFT) | No | No |
| Distillation | Yes (Phi-4) | No | Yes (Gemini) |
| Min training examples | 50-100 | 100-500 | 20-100 |

**Source**: Azure AI Foundry fine-tuning announcements ([techcommunity.microsoft.com, 2025](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/what%E2%80%99s-new-in-azure-ai-foundry-fine-tuning/4413873)). Bedrock fine-tuning comparison at [bitslovers.com, Apr 2026](https://www.bitslovers.com/bedrock-vs-azure-ai-foundry-vs-vertex-ai/). Vertex AI supervised tuning at [docs.cloud.google.com](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini-supervised-tuning).

### Why This Matters for Insurance Coaching

For Prudential's GenAI use cases, fine-tuning is critical for:
- **Coaching methodology**: Training models to follow Prudential's specific sales methodology (not generic coaching)
- **Compliance language**: Ensuring generated content uses approved regulatory phrasing
- **Objection handling**: Learning from top-performing agent transcripts to replicate successful patterns
- **Brand voice**: Maintaining consistent tone across AI-generated content

Azure's Reinforcement Fine-Tuning (RFT) with o4-mini is particularly relevant: it allows training models using reward signals (e.g., "did the coaching feedback correctly identify the missed discovery question?") rather than just input-output pairs — ideal for coaching optimization where correctness is contextual.

---

## 3. Data Governance and Trust Controls

### Finding: Salesforce Trust Layer Provides Convenience but Lacks Depth; Critical Gap for Agents

#### Salesforce Trust Layer Strengths
- **Zero Data Retention**: Contractual agreements with LLM partners (OpenAI, Azure OpenAI) ensure prompts/responses are not stored or used for training ([help.salesforce.com, May 2026](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm))
- **Automatic PII Masking**: Pattern-based (regex) + field-based (Shield encryption metadata) detection and masking before LLM calls
- **Secure Data Retrieval**: Dynamic grounding respects Salesforce RBAC and field-level security at runtime
- **Toxicity Detection**: Real-time output scanning for harmful content
- **Audit Trail**: AI interaction logs stored in Data Cloud
- **Zero configuration required**: All controls active by default for standard Einstein features

#### Critical Gap: Data Masking Disabled for Agents

Per Salesforce's own Trust Layer documentation (updated May 2026):

> "Important: Data masking for LLMs is disabled for agents."
> — [help.salesforce.com, Einstein Trust Layer architecture](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm)

This means **Agentforce Sales Coach and other agent-based features operate without PII masking**. For insurance use cases handling policyholder health data, financial information, and personally identifiable information, this creates a compliance risk under:
- State insurance data privacy regulations
- NAIC AI Model Bulletin requirements for data governance
- HIPAA (if health insurance data involved)
- Prudential's own data protection policies

#### Hyperscaler Governance Advantages

| Capability | Salesforce Trust Layer | Azure OpenAI | AWS Bedrock |
|-----------|----------------------|--------------|-------------|
| Network isolation | Not available (multi-tenant SaaS) | Private Link + VNet | PrivateLink |
| Customer-managed encryption | No (Salesforce-managed) | Yes (CMK via Key Vault) | Yes (KMS) |
| Data residency guarantee | Geo-aware routing with US fallback | Regional/Data Zone lockdown | Region-specific |
| PII masking for agents | **Disabled** | Custom content filtering | Guardrails (configurable) |
| Identity management | Salesforce permissions | Entra ID (zero-trust) | IAM policies |
| Compliance certs | SOC 2, ISO, HIPAA, FedRAMP | SOC 2, ISO, HIPAA, FedRAMP | SOC 2, ISO, HIPAA, FedRAMP |

**Source**: Azure data privacy documentation at [learn.microsoft.com](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy). Azure Data Zones announcement at [azure.microsoft.com, Sep 2024](https://azure.microsoft.com/en-us/blog/enterprise-trust-in-azure-openai-service-strengthened-with-data-zones/). Salesforce geo-aware routing at [help.salesforce.com, May 2026](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_openai.htm).

### Governance Verdict

Salesforce Trust Layer is **easier to deploy** (zero configuration) but **less robust** than hyperscaler alternatives. For a regulated insurer like Prudential, the combination of (a) no network isolation, (b) no customer-managed encryption keys, and (c) disabled masking for agents creates a governance gap that may be unacceptable for sensitive use cases.

---

## 4. CRM-Embedded UX: Genuine but Bounded Advantage

### Finding: Real Adoption Benefit for Simple Use Cases; Diminishing Returns for Complex Ones

#### Evidence of Genuine UX Value

Salesforce's CRM-embedded approach creates measurable advantages:

1. **Zero context-switching**: Agentforce Sales Coach launches directly from Opportunity records — no separate app, login, or data export required ([YouTube, Salesforce internal deployment video, Dec 2024](https://www.youtube.com/watch?v=O2HZH20CFYg))
2. **Automatic data grounding**: Stage-appropriate coaching pulls account, opportunity, and contact data without manual configuration
3. **Rapid deployment**: Salesforce deployed Sales Coach to their entire sales team after only a 2-week pilot
4. **Measurable adoption**: Firms with 200+ employees report 35% reduction in admin time (G2 reviews, 2025-2026)
5. **Low learning curve**: Pre-built templates customizable via low-code tools; no ML engineering required

#### Limitations of CRM Embedding

The UX advantage has clear boundaries:

1. **Data quality dependency**: ~20% adoption hurdle rate tied to Salesforce data quality issues (G2 data)
2. **Single-system constraint**: Cannot incorporate non-CRM data (external call recordings, market intelligence, training videos) without Data Cloud integration
3. **Model behavior not editable**: Coaching quality capped by prompt-level customization
4. **No multi-modal support**: Cannot generate video content, analyze images, or process audio natively
5. **Context window limitations**: Salesforce controls what data is sent to LLM; may miss full call transcripts or lengthy policy documents

#### Verdict on UX Advantage

**Assessment**: CRM embedding creates a **genuine but bounded** UX advantage.
- Genuine for: UC6 (pre-pitch) and UC8 (basic coaching) where CRM context is the primary input
- Bounded for: UC16, UC17, UC18 where richer data sources, deeper customization, and multi-channel deployment are required
- The advantage is **not sufficient** to compensate for model flexibility and governance limitations on advanced use cases

---

## 5. Cost Structure Analysis

### Finding: Salesforce is More Expensive at Scale with Fewer Optimization Levers

#### Salesforce Pricing (Per-User, CapEx)
- Agentforce for Sales/Service: $125/user/month
- Agentforce 1 Editions (premium): $550/user/month (post-Aug 2025 increase)
- Sales Cloud Einstein add-on: $50/user/month (on top of $165/user base)

**Source**: [salesforce.com/service/ai/pricing](https://www.salesforce.com/service/ai/pricing/); [softwareseni.com, Apr 2026](https://www.softwareseni.com/enterprise-ai-agent-platforms-compared/)

#### Hyperscaler Pricing (Per-Token, OpEx)
- GPT-4o: ~$5.00/$15.00 per 1M tokens (input/output)
- GPT-4o-mini: ~$0.15/$0.60 per 1M tokens
- Claude 3.5 Sonnet: ~$3.00/$15.00 per 1M tokens
- Gemini 1.5 Pro: ~$3.50/$10.50 per 1M tokens

**Source**: [azure.microsoft.com/pricing/details/azure-openai](https://azure.microsoft.com/en-us/pricing/details/azure-openai/); [wezom.com, Dec 2025](https://wezom.com/blog/openai-vs-google-vs-aws-best-ai-apis-for-enterprise)

#### Total Cost of Ownership: 500 Insurance Agents

| Component | Salesforce Only | Hybrid (Tier 1 + Tier 2) | Direct Access Only |
|-----------|----------------|--------------------------|-------------------|
| Salesforce licensing | $750K-$3.3M/yr | $750K/yr (Tier 1 only) | $0 (CRM data via API) |
| API compute costs | Included in license | $60K-$240K/yr | $60K-$240K/yr |
| Engineering team | Minimal ($50K-$150K) | $400K-$600K/yr (Year 1) | $500K-$750K/yr (Year 1) |
| Infrastructure | Included | $24K-$120K/yr | $36K-$150K/yr |
| **Year 1 Total** | **$800K-$3.5M** | **$1.2M-$1.7M** | **$600K-$1.1M** |
| **Year 2+ Total** | **$750K-$3.3M** | **$900K-$1.2M** | **$400K-$800K** |

**Key insight**: Salesforce's per-user pricing does not scale favorably. Model API prices have dropped ~99% (GPT-4 to GPT-4o-mini equivalent) while Salesforce increased prices 6% in August 2025. Long-term cost trajectories diverge significantly.

**Source**: Cost modeling based on pricing data from [cirra.ai](https://cirra.ai/articles/salesforce-einstein-vs-third-party-ai) (Oct 2025), Azure pricing page, and Salesforce published pricing.

---

## 6. Use-Case Platform Recommendations

### Tier 1: CRM-Embedded (Salesforce Adequate)

| Use Case | Platform | Rationale |
|----------|----------|-----------|
| UC6: AI Pre-Pitch Support | Salesforce Agentforce | CRM data immediately available; pre-built record summary templates; Prompt Builder for custom pitch templates; time-to-value in weeks |
| UC8: Live Sales Coaching | Salesforce Agentforce Sales Coach | Stage-appropriate role-play (Qualification → pitch practice; Negotiation → customer simulation); pre-built feedback templates; Salesforce deployed to entire org after 2-week pilot |

**Tier 1 caveats**:
- Data masking disabled for agents — requires mitigation (field-level restrictions, custom pre-processing)
- Coaching quality capped by prompt-level customization — cannot fine-tune methodology
- If data quality is poor, expect 20% adoption resistance

### Tier 2: Direct Model Access (Salesforce Insufficient)

| Use Case | Platform | Rationale |
|----------|----------|-----------|
| UC16: AI Coaching for Leaders | Azure OpenAI + custom RAG | Cross-system analytics (CRM + HR + call analytics); fine-tuned leadership coaching model; custom dashboards |
| UC17: Personalized Training Modules | Azure OpenAI + Vertex AI (multimodal) | Multi-modal content generation (video via Veo, visuals via Imagen); adaptive learning paths; fine-tuned pedagogical model |
| UC18: Live Coaching Assistant | Azure OpenAI (streaming) | Low-latency real-time inference (1,800ms P99 GPT-4o vs. intermediated Salesforce calls); multi-channel deployment (mobile, desktop, standalone); telephony integration |

### Architecture Diagram

```
┌──────────────────────────────────────────────────────┐
│ TIER 1: Salesforce Agentforce (UC6, UC8)             │
│ • Agentforce Sales Coach + Prompt Builder            │
│ • Trust Layer governance (with agent masking gap)    │
│ • $125/user/month for included agents               │
└───────────────────────┬──────────────────────────────┘
                        │ CRM data (MuleSoft / Data Cloud APIs)
                        ▼
┌──────────────────────────────────────────────────────┐
│ TIER 2: Azure OpenAI + Vertex AI (UC16, UC17, UC18)  │
│ • Fine-tuned models (RFT for coaching, SFT for      │
│   training content)                                   │
│ • Private Link + CMK + Entra ID governance           │
│ • Multi-modal generation (Vertex AI for video/images)│
│ • Pay-per-token + provisioned throughput             │
└──────────────────────────────────────────────────────┘
```

---

## 7. Implementation Roadmap

| Phase | Timeline | Deliverable | Risk |
|-------|----------|-------------|------|
| Phase 1 | Months 1-3 | Deploy Agentforce Sales Coach for UC6 + UC8 | Low — pre-built, low-code |
| Phase 2 | Months 2-6 | Build Azure OpenAI foundation: RAG pipeline, governance, initial fine-tuning | Medium — engineering investment |
| Phase 3 | Months 4-9 | Deploy UC18 (live coaching assistant) on Azure with Salesforce CRM integration | Medium — real-time requirements |
| Phase 4 | Months 6-12 | Deploy UC16 (leader coaching) + UC17 (personalized training) | Higher — multi-modal, cross-system |
| Ongoing | Month 3+ | Monitor: if Salesforce fixes agent masking + adds fine-tuning, evaluate consolidation | Low — optionality preserved |

---

## 8. Risks and Mitigations

| Risk | Severity | Mitigation |
|------|----------|-----------|
| Agent data masking disabled (Tier 1 compliance) | High | Field-level restrictions; pre-processing pipeline; pressure Salesforce for roadmap fix |
| Two-platform governance complexity | Medium | Unified AI governance committee; shared audit standards; single integration layer (MuleSoft) |
| Engineering investment for Tier 2 ($400-600K Year 1) | Medium | Partner with SI for initial build; amortize over 3+ year horizon; offset by lower compute costs |
| Salesforce pricing increases erode Tier 1 economics | Medium | Contractual price caps; evaluate migration of UC6/UC8 to direct access if Salesforce exceeds $150/user |
| Skills gap (ML engineering for fine-tuning) | Medium | Hire 2-3 ML engineers; leverage Azure AI Foundry managed services; partner with Anthropic/OpenAI professional services |

---

## 9. Conclusion

### Answer to Core Question

> Does Salesforce's embedded generative AI offer meaningful advantages over direct foundation model access for Prudential's insurance agent-facing GenAI use cases?

**Answer**: Salesforce offers meaningful advantages for **simple, CRM-proximate** use cases (UC6, UC8) — specifically in deployment speed, adoption friction, and automatic data grounding. However, it imposes **material constraints** on model choice, customization depth, and data governance that make direct access **superior** for **advanced** use cases (UC16, UC17, UC18).

### Sub-Hypothesis Results

| Sub-Hypothesis | Result | Evidence |
|---------------|--------|----------|
| H2.1: Limited model choice and fine-tuning | **CONFIRMED** | Zero fine-tuning; abstracted model selection; prompt-level only |
| H2.2: Use cases served equally/better by direct access | **CONFIRMED for UC16-18; MIXED for UC6, UC8** | CRM embedding creates genuine value for simple cases; direct access superior for complex cases |
| H2.3: Governance favors direct deployments | **CONFIRMED** | No network isolation; no CMK; data masking disabled for agents |

### Overall Verdict

**Salesforce is NOT best-in-class for generative AI**. The hypothesis is confirmed. Salesforce occupies a "competitive-for-basics, inferior-for-advanced" position. Prudential should adopt a two-tier architecture that leverages Salesforce's CRM-embedding strengths for quick wins (UC6, UC8) while building superior GenAI capabilities on direct model access platforms for the roadmap's more ambitious use cases (UC16, UC17, UC18).

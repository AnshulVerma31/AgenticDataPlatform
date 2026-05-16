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

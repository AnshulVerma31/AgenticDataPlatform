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

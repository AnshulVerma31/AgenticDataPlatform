# H2: Salesforce is NOT Best-in-Class for Generative AI

**Parent**: `prudential-salesforce-ai-roadmap/problem.md`

## Context

Salesforce has embedded generative AI across its platform via Einstein GPT (now Einstein Copilot / AI), leveraging partnerships with OpenAI and its own models. The question is whether this intermediated access provides genuine value over direct model access via Azure OpenAI, GCP Vertex AI, or AWS Bedrock — particularly given insurance-specific needs for customization, data governance, and model flexibility.

Prudential's agent experience roadmap includes several GenAI-intensive use cases: AI pre-pitch support (use case 6), live sales coaching (8), AI coaching for leaders (16), personalized training modules (17), and live coaching assistant (18).

## Core Question

Does Salesforce's embedded generative AI (Einstein GPT/Copilot) offer meaningful advantages over direct foundation model access (Azure OpenAI, Vertex AI, Bedrock) for Prudential's insurance agent-facing GenAI use cases — or does it impose constraints on model choice, customization, and data governance that make direct access superior?

## Scope

**In Scope**:
- Einstein GPT / Einstein Copilot capabilities: model selection, fine-tuning, prompt engineering, grounding
- Salesforce Trust Layer: data masking, toxicity detection, audit logging
- Comparison with Azure OpenAI Service, GCP Vertex AI, AWS Bedrock for equivalent tasks
- Insurance-specific requirements: regulatory compliance, data residency, IP protection
- Mapping Prudential's GenAI use cases (6, 8, 16, 17, 18) to platform capabilities
- Cost comparison for equivalent GenAI workloads

**Out of Scope**:
- Predictive/ML models (covered by H1)
- Agentic multi-step orchestration (covered by H3)
- General data platform concerns (covered by H4)

## Success Criteria

- [ ] Clear comparison of model availability, fine-tuning depth, and customization flexibility
- [ ] Assessment of Salesforce Trust Layer vs. direct deployment security/governance controls
- [ ] Evidence of whether CRM-embedded GenAI creates genuine UX advantage or is merely convenient
- [ ] Verdict: Salesforce best-in-class, competitive, or inferior — with supporting evidence

## Sub-Hypotheses to Test

### H2.1: Einstein GPT provides limited model choice and fine-tuning compared to direct model access
- **Test**: Compare available models, fine-tuning options, prompt engineering tooling, model switching flexibility
- **Data needed**: Einstein GPT model catalog vs. Azure OpenAI / Bedrock / Vertex AI model availability

### H2.2: Prudential's GenAI use cases can be served equally or better by direct model access
- **Test**: Map use cases 6, 8, 16-18 to platform requirements; assess CRM-embedded GenAI value-add
- **Data needed**: Comparative cost, latency, customization depth for agent-facing GenAI features

### H2.3: Data governance requirements favor direct model deployments over Salesforce-intermediated access
- **Test**: Compare data residency, model isolation, prompt/completion logging, IP retention policies
- **Data needed**: Salesforce Trust Layer specifications vs. Azure/GCP private endpoint capabilities

## Research Priorities

| Priority | Question | Why It Matters |
|----------|----------|----------------|
| Must | What models are available in Einstein GPT vs. Azure OpenAI / Vertex AI, and what fine-tuning is possible? | Model flexibility is table stakes for insurance-specific tasks |
| Must | How does the Salesforce Trust Layer compare to Azure/GCP private deployment for data governance? | Regulated industry requires robust data controls |
| Should | For use cases 6, 8, 16-18, does CRM embedding create measurable UX/adoption advantage? | Tests whether Salesforce's integration story has substance |
| Could | What is the cost differential for equivalent GenAI workloads (Salesforce vs. direct)? | Commercial consideration for total cost of ownership |

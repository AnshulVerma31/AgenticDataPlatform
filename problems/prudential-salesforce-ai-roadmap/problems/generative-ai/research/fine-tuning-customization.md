# Fine-Tuning and Customization Depth

## Summary

Salesforce provides prompt-level customization only — no direct fine-tuning of hosted LLMs within the platform. Customization is achieved through Prompt Builder templates, parameter configuration, and BYOM integration with externally fine-tuned models. Azure OpenAI offers managed fine-tuning including novel Reinforcement Fine-Tuning (RFT). Google Vertex AI provides the most comprehensive fine-tuning suite (supervised, RLHF, full-parameter, distillation). AWS Bedrock emphasizes RAG over in-service fine-tuning, with SageMaker for custom model training.

## Key Findings

### Salesforce Customization Approach
- **No direct fine-tuning** of underlying LLMs within Salesforce platform
- Prompt Builder: reusable templates with merge fields, instructions, constraints
- Einstein Studio: configure temperature, presence penalty, max output for selected models
- Agentforce Builder: define topics, natural-language instructions, action libraries
- BYOM pattern: fine-tune externally (OpenAI, SageMaker, Vertex), register endpoint in Einstein Studio
- Roadmap: native fine-tuning via Data Cloud data on Bedrock/Vertex/OpenAI (not yet GA)
- Predictive models trainable natively on Data 360 objects (classification, scoring — not generative)
- Emphasis on RAG via Data Cloud grounding rather than weight-level adaptation

**Source**: "Einstein GPT provides prompt-level customization but not model-level retraining. You can select between Salesforce's hosted models or partner models (OpenAI, Anthropic), but internal model behavior is not editable." ([getgenerative.ai](https://www.getgenerative.ai/einstein-gpt-vs-custom-ai-models/))

### Azure OpenAI Fine-Tuning
- Fine-tuning available for GPT-4o, GPT-4o-mini, GPT-3.5 (extended support)
- **Reinforcement Fine-Tuning (RFT)** with o4-mini: reward-signal-based training for complex behaviors
- Global Training: reduced per-token rates across regions
- Evaluation and red-teaming tools built into AI Studio
- Stored completions for iterative refinement
- Model distillation for Phi-4 variants
- Min training examples: 50-100

**Source**: Microsoft Build 2025 announcements ([techcommunity.microsoft.com](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/what%E2%80%99s-new-in-azure-ai-foundry-fine-tuning/4413873))

### AWS Bedrock Fine-Tuning
- RAG-first approach via Knowledge Bases (multimodal: text, images, audio, video)
- **Claude NOT fine-tunable** within Bedrock directly
- LoRA/QLoRA for Llama, Mistral, Nova, Amazon Titan models
- Custom model import from SageMaker
- Bedrock Guardrails for content filtering and safety
- Min training examples: 100-500
- Fine-tuned models require provisioned throughput (~$28K/month per Model Unit)

### Google Vertex AI Fine-Tuning
- **Most comprehensive**: Supervised tuning, RLHF, LoRA, QLoRA, full-parameter tuning
- Supports as few as 20-100 training examples for Gemini
- Integrated Gen AI evaluation service during tuning
- Model Registry for versioned fine-tuned models
- Distillation from large to small models
- Custom training pipelines via Vertex Pipelines (Kubeflow)
- Supports tuning across US and EU multi-regions

## Comparative Table

| Feature | Salesforce | Azure OpenAI | AWS Bedrock | Google Vertex AI |
|---------|-----------|--------------|-------------|-----------------|
| In-platform fine-tuning | No | Yes (GPT-4o, o4-mini) | Limited (Titan, Llama) | Yes (Gemini, open models) |
| LoRA/QLoRA | N/A | Yes | Yes | Yes |
| Full-parameter tuning | N/A | No | No | Yes (open models) |
| RLHF/RFT | N/A | Yes (RFT for o4-mini) | No | Yes (Gemini) |
| Distillation | N/A | Yes (Phi-4) | No | Yes (Gemini) |
| Prompt engineering tools | Prompt Builder (low-code) | Azure AI Foundry | Bedrock console | Vertex AI Studio |
| RAG integration | Data Cloud grounding | Azure AI Search | Knowledge Bases (multimodal) | Vertex AI Search |
| BYOM support | Yes (Einstein Studio) | Yes (custom containers) | Yes (SageMaker import) | Yes (Model Garden) |

## RAG vs Fine-Tuning for Insurance

For Prudential's use cases, the choice between RAG and fine-tuning is not binary:

| Approach | Best For | Insurance Example |
|----------|----------|-------------------|
| RAG | Up-to-date, authoritative content; explainable sourcing | Policy terms, regulatory clauses, product specs, compliance scripts |
| Fine-tuning | Consistent behavioral patterns; domain language | Sales coaching style, objection handling patterns, pitch structure |
| Hybrid | Complex tasks requiring both | AI coaching that uses correct product details (RAG) while maintaining consistent coaching methodology (fine-tuned) |

## Implications for Prudential

- Salesforce's RAG-via-Data-Cloud approach is adequate for grounding responses in CRM data (policies, accounts, agent profiles)
- For deep behavioral customization of coaching agents (matching Prudential's sales methodology), fine-tuning on Azure or Vertex would provide superior results
- The BYOM pattern allows Prudential to fine-tune externally and integrate into Salesforce, but adds architectural complexity
- RFT on Azure (o4-mini) is particularly relevant for coaching use cases where "correctness" is contextual rather than binary

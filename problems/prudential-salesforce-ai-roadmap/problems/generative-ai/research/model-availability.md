# Model Availability and Selection

## Summary

Salesforce Einstein/Agentforce abstracts model choice behind its LLM gateway, offering curated access to OpenAI (GPT-4, GPT-5 via Oct 2025 partnership) and Anthropic Claude models. Customers cannot directly select which model powers embedded features. In contrast, hyperscaler platforms provide explicit model selection: Azure OpenAI offers exclusive GPT-4.1/4o/5.x access; AWS Bedrock provides the broadest catalog (100+ FMs from 10+ providers); Google Vertex AI combines proprietary Gemini models with Claude and open-source options.

## Key Findings

### Salesforce Einstein/Agentforce Model Access
- Models curated by Salesforce; customer cannot choose between Claude vs GPT-4o for embedded features
- LLM gateway connects to OpenAI, Anthropic, and other partners with zero data retention
- BYOM (Bring Your Own Model) via Einstein Studio: register external model endpoints from SageMaker, Vertex AI, etc.
- Model Library in Einstein Studio lists available foundational models; admins can configure parameters (temperature, penalties) but not select underlying architecture for standard features
- Oct 2025 partnership embeds GPT-5 and Claude into Salesforce apps ([cirra.ai](https://cirra.ai/articles/salesforce-ai-landscape-2025))

### Azure OpenAI
- Exclusive direct access to OpenAI's full portfolio: GPT-4.1, GPT-4o, GPT-4o-mini, GPT-5.x, o-series reasoning models
- Long context windows up to 1M+ tokens on newer models
- Embeddings, image generation, and video generation models available
- Three deployment types: Global (lowest cost), Data Zone (EU/US), Regional (strictest residency)
- Best for organizations standardized on Microsoft ecosystem ([learn.microsoft.com](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure))

### Amazon Bedrock
- Broadest third-party model catalog: Anthropic Claude, AI21, Cohere, Meta Llama, Mistral, Stability AI, Amazon Titan/Nova
- 100+ foundation models via unified API; Bedrock Marketplace for specialized models
- Standardized API enables model swapping without code changes
- Claude models with 1M token context windows for complex document reasoning
- Best for multi-model strategies and A/B testing ([aws.amazon.com/bedrock](https://aws.amazon.com/bedrock/model-choice/))

### Google Vertex AI
- Gemini 2.5 Pro/Flash with 1M token context windows and adaptive thinking budgets
- Model Garden: 200+ FMs including Google-native, Claude (Anthropic partnership mid-2025), open-source (Gemma, Llama)
- Specialized models: Imagen (images), Chirp (audio), Veo (video)
- Best for long-context processing and organizations on Google Cloud ([docs.cloud.google.com](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models))

## Model Availability Comparison (2026)

| Capability | Salesforce | Azure OpenAI | AWS Bedrock | Google Vertex AI |
|-----------|-----------|--------------|-------------|-----------------|
| GPT-4o/4.1 | Via gateway (abstracted) | Yes (exclusive) | Yes | No |
| Claude 3.5/3.7 | Via gateway (abstracted) | No | Yes | Yes |
| Gemini 2.5 Pro | No | No | No | Yes (native) |
| Llama 3.1/4 | No (BYOM only) | No | Yes | Yes |
| Mistral Large | No (BYOM only) | No | Yes | Yes |
| Open-source models | BYOM only | Limited | Yes | Yes (Model Garden) |
| Customer model choice | Abstracted | Full control | Full control | Full control |

## Implications for Prudential

For Prudential's GenAI use cases (pre-pitch, coaching, training):
- **Salesforce path**: Fast deployment via Agentforce Sales Coach with CRM-grounded responses, but limited model selection for optimizing specific tasks
- **Direct access path**: Can match model characteristics to task requirements (e.g., Claude's long context for full call histories, GPT-5's reasoning for complex scenarios, smaller models for high-volume low-stakes tasks)
- **Hybrid approach**: Use Agentforce for standard CRM-embedded coaching; BYOM for specialized models fine-tuned on Prudential's insurance domain data

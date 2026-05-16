# Perplexity Search: Azure OpenAI vs AWS Bedrock vs Google Vertex AI Comparison

**Query**: Azure OpenAI vs AWS Bedrock vs Google Vertex AI model availability fine-tuning comparison 2025
**Date**: 2026-05-16

## Model Availability (2026)

| Capability | AWS Bedrock | Azure OpenAI | Google Vertex AI |
|-----------|-------------|--------------|-----------------|
| Claude 3.5 Sonnet | Yes | No | Yes (partnership) |
| GPT-4o / GPT-4.1 | Yes | Yes (exclusive for GPT-4.1) | No |
| Gemini 1.5/2.5 Pro | No | No | Yes (native) |
| Llama 3.1/4 405B | Yes | No | Yes |
| Mistral Large | Yes | No | Yes |
| Reasoning (o1, Claude 3.7) | Yes | Yes | Yes |
| Total model count | 100+ FMs | OpenAI-only + 1700 via Foundry | 200+ FMs |

### Key Insight
- AWS Bedrock: broadest third-party model catalog
- Azure OpenAI: restricts to OpenAI roadmap (but exclusive GPT access)
- Vertex AI: best Gemini long-context + Anthropic partnership

## Fine-Tuning Comparison

| Feature | AWS Bedrock | Azure AI Foundry | Google Vertex AI |
|---------|-------------|-----------------|-----------------|
| LoRA Support | Claude, Llama, Mistral, Nova | GPT-4o-mini, Phi-4, Llama | Gemini, Llama, Gemma |
| QLoRA | Yes | Yes (Llama) | Yes |
| Full-Parameter Tuning | Not available | Not available | Yes (open models) |
| RLHF | Not available | DPO only | Yes (Gemini) |
| Custom Model Import | Yes (SageMaker) | Yes (custom containers) | Yes (custom containers) |
| Distillation | Not available | Yes (Phi-4) | Yes (Gemini) |
| Min Training Examples | 100-500 | 50-100 | 20-100 |
| Reinforcement Fine-Tuning | No | Yes (o4-mini RFT) | No |

### Verdict
- **Vertex AI**: Most comprehensive fine-tuning (full parameter, RLHF, distillation)
- **Azure**: Best managed fine-tuning experience with safety eval + RFT
- **Bedrock**: Best for multi-model flexibility; fine-tuning via SageMaker

## Cost Comparison

| Provider | Price/1M input tokens | Price/1M output tokens |
|----------|----------------------|----------------------|
| OpenAI GPT-4o (Azure) | ~$5.00 | ~$15.00 |
| Google Gemini 1.5 Pro | ~$3.50 | ~$10.50 |
| AWS Bedrock (Claude 3.5) | ~$3.00 | ~$15.00 |

### Provisioned Capacity
- AWS Bedrock: ~$39.60/hr (~$28K/month per Model Unit)
- Azure OpenAI PTUs: Hourly or 1/3yr reservations (up to 70% savings)
- Vertex AI: Weekly commitments available (shortest in market)

## Performance (P99 latency, 1K token responses)
- Gemini 1.5 Pro (Vertex): 1,200ms
- GPT-4o (Azure): 1,800ms
- Claude 3.5 Sonnet (Bedrock): 2,400ms
- Llama 3.1 70B (Bedrock): 3,100ms

## Sources
- https://www.cloudoptimo.com/blog/amazon-bedrock-vs-azure-openai-vs-google-vertex-ai/ (2025-05-05)
- https://dev.to/ciroveldran/aws-bedrock-vs-azure-openai-vs-vertex-ai-2026 (2026-04-18)
- https://www.bitslovers.com/bedrock-vs-azure-ai-foundry-vs-vertex-ai/ (2026-04-22)
- https://xenoss.io/blog/aws-bedrock-vs-azure-ai-vs-google-vertex-ai (2025-10-16)
- https://www.finout.io/blog/comparing-provisioned-ai-capacity-options (2025-11-11)
- https://wezom.com/blog/openai-vs-google-vs-aws-best-ai-apis-for-enterprise (2025-12-29)

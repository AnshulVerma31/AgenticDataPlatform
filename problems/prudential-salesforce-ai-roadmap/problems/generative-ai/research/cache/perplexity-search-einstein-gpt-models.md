# Perplexity Search: Salesforce Einstein GPT Models and Customization

**Query**: Salesforce Einstein GPT Copilot 2024 2025 available models fine-tuning customization capabilities
**Date**: 2026-05-16

## Key Findings

### Model Availability in Einstein/Agentforce
- Salesforce provides access to models from OpenAI, Anthropic, Google, and Hugging Face via Model Builder
- Admins can select models in Prompt Builder to compare results across different models
- Out-of-the-box generative features use Salesforce-curated models (primarily OpenAI GPT-4 class, with GPT-5 added via Oct 2025 partnership)
- Model Library in Einstein Studio lists foundational models associated with Agentforce

### Customization Capabilities
- **Prompt-level only** for underlying LLMs — cannot fine-tune or retrain hosted models within Salesforce
- Einstein Studio allows configuring: temperature, presence penalty, max output length
- Prompt Builder: reusable structured prompt templates (no-code)
- Skills Builder: permission-based AI task access control
- Model Builder: BYOM (Bring Your Own Model) — connect external models from SageMaker, Vertex AI, etc.

### Fine-Tuning Approach
- Fine-tuning must be done externally (e.g., on OpenAI, then connected via BYOM)
- Fine-tuning GPT-3.5 is supported externally and cheaper than GPT-4
- Salesforce roadmap includes native fine-tuning via Data Cloud data on Bedrock/Vertex/OpenAI
- Training data must be in JSONL format for OpenAI fine-tuning
- Connected via Einstein Studio's "generative" tab with endpoint configuration

### Key Limitation
"Einstein GPT provides prompt-level customization but not model-level retraining. You can select between Salesforce's hosted models or partner models (OpenAI, Anthropic), but internal model behavior is not editable."

## Sources
- https://www.getgenerative.ai/einstein-gpt-vs-custom-ai-models/ (2025-05-11)
- https://admin.salesforce.com/blog/2025/turn-your-data-into-custom-ai-models (2025-11-24)
- https://www.salesforce.com/au/news/stories/about-einstein-copilot/ (2024-03-06)
- https://cirra.ai/articles/salesforce-ai-landscape-2025 (2025-10-10)
- https://dev.to/itechcloud_solution_01/einstein-ai-in-salesforce-2025-updates-441c (2025-03-16)
- https://www.salesforceben.com/the-definitive-guide-to-einstein-gpt-salesforce-ai/ (2024-09-02)
- https://www.salesforce.com/agentforce/einstein-copilot/ (2024-03-06)

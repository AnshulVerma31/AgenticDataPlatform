---
tool: concatenate_files
date: 2026-05-16
parts:
  - research/model-availability.md
  - research/fine-tuning-customization.md
  - research/data-governance-trust.md
  - research/crm-embedded-ux.md
  - research/cost-comparison.md
---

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


# Data Governance and Trust Controls

## Summary

Salesforce's Einstein Trust Layer provides centralized, CRM-contextual governance (zero data retention, PII masking, toxicity detection, audit trail) that operates automatically within a multi-tenant SaaS boundary. Hyperscaler platforms offer infrastructure-level isolation (private networks, customer-managed encryption keys, regional lockdown) with more granular control but require explicit configuration. For regulated insurance use cases, Salesforce provides faster compliance-ready deployment, while direct access offers deeper network isolation and data residency guarantees.

## Key Findings

### Salesforce Einstein Trust Layer

**Architecture**:
- Sits between user interface/agent and LLMs as a secure intermediary
- LLM Gateway: unified, secure interface with TLS encryption for all model providers
- Three trust boundaries: Salesforce-hosted models, external models (shared boundary), customer BYOM (customer infrastructure)

**Core Controls**:
1. **Zero Data Retention**: Contractual agreements with OpenAI/Azure OpenAI — prompts and responses never stored or used for training by LLM providers ([help.salesforce.com](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm))
2. **Data Masking**: Pattern-based (regex for SSNs, etc.) + field-based (Shield Platform Encryption metadata); sensitive data replaced with placeholders before LLM call
3. **Secure Data Retrieval**: Dynamic grounding respects Salesforce RBAC, field-level security, user permissions at runtime
4. **Toxicity Detection**: Classification models scan outputs in real-time for hate speech, bias, harassment
5. **Prompt Defense**: System policies prevent jailbreaking and prompt injection
6. **Audit Trail**: All AI interactions logged in Data Cloud for reporting and automated alerts via Flow

**Data Residency**:
- Geo-aware routing: US requests → OpenAI/Azure OpenAI US; non-US → nearest Azure OpenAI regional endpoint
- Configurable: can disable final US fallback (requires Data Cloud license)
- Primary + secondary regional endpoints with failover

**Notable Limitation**: Data masking is **disabled for agents** (per Trust Layer documentation, May 2026). This is significant for Agentforce deployments handling sensitive insurance data.

### Azure OpenAI Data Governance

**Network Isolation**:
- Azure Private Link + VNet: traffic stays on Microsoft backbone network
- ExpressRoute for on-premises connectivity
- No public internet exposure possible with private endpoints

**Encryption**:
- Customer-Managed Keys (CMK) for data at rest in Cosmos DB, AI Search, Storage
- TLS encryption in transit
- Double encryption option (Azure keys + CMK)

**Data Residency**:
- Global deployments: data stored at rest in chosen region
- Data Zone deployments: processing guaranteed within EU or US
- Regional deployments: processing AND storage within single region (strictest)

**Identity & Access**:
- Microsoft Entra ID (zero-trust access)
- Azure RBAC with least-privilege principles
- Managed Identity (no hard-coded credentials)

**Content Safety**: Azure AI Content Safety integrated by default (no extra cost)

**Compliance**: HIPAA, SOC 2, FedRAMP, ISO 27001, GDPR

### AWS Bedrock Data Governance

- AWS IAM for identity-based access policies
- AWS KMS for encryption key management
- PrivateLink for private connectivity (no public internet)
- Data isolation per customer; no cross-customer sharing
- Guardrails: configurable content filtering and safety policies
- Region-specific deployment available
- HIPAA, SOC 2, ISO 27001, FedRAMP eligible

### Google Vertex AI Data Governance

- VPC Service Controls for perimeter security
- Data locality across 22 regions
- Cloud Armor for API protection
- Model Armor for safety evaluation
- Zero-trust security model
- SOC 2, ISO 27001, HIPAA, GDPR
- Tuning data stored in selected region; optional regional lockdown

## Comparative Analysis

| Dimension | Salesforce Trust Layer | Hyperscaler (Azure/AWS/GCP) |
|-----------|----------------------|----------------------------|
| **Deployment model** | Multi-tenant SaaS | Dedicated/isolated resources |
| **Network isolation** | Not available (SaaS boundary) | Private Link, VNet, VPC |
| **Data masking** | Built-in, automatic PII masking | Customer-configurable |
| **Zero retention** | Contractual with LLM partners | Data not used for training; customer controls retention |
| **Encryption keys** | Salesforce-managed | Customer-managed keys (CMK) available |
| **Data residency** | Geo-aware routing with regional endpoints | Full regional/zone control |
| **Access control** | Salesforce permissions (RBAC, FLS) | IAM/Entra ID/IAM with custom policies |
| **Audit** | Data Cloud audit trail | Cloud-native monitoring (Azure Monitor, CloudTrail, Cloud Audit) |
| **Compliance certs** | SOC 2, ISO, HIPAA, FedRAMP (via Hyperforce) | SOC 2, ISO, HIPAA, FedRAMP, GDPR |
| **Configuration effort** | Minimal (built-in) | Significant (must configure explicitly) |

## Insurance-Specific Governance Considerations

### NAIC AI Model Bulletin Requirements
- Documentation of AI models used in underwriting, pricing, marketing
- Governance and oversight of third-party models
- Fairness, accuracy, and non-discrimination testing
- Explainability of AI-driven decisions

### Implications for Prudential

**Salesforce Trust Layer Strengths**:
- Zero-configuration trust controls for CRM-embedded AI
- Automatic PII masking before LLM calls
- Audit trail meets regulatory documentation requirements
- Data never leaves Salesforce boundary for standard features

**Salesforce Trust Layer Weaknesses**:
- Multi-tenant SaaS — cannot achieve network-level isolation
- Data masking disabled for agents (significant gap for Agentforce)
- Limited data residency granularity vs. hyperscaler options
- No customer-managed encryption keys for LLM-bound data

**Direct Access Strengths**:
- Private endpoints ensure zero public internet exposure
- Customer-managed encryption keys for all data
- Full regional lockdown for data residency
- More granular access control policies
- Better alignment with defense-in-depth security architecture

**Direct Access Weaknesses**:
- Requires explicit configuration of all governance controls
- No built-in PII masking — must implement custom solution
- Audit and monitoring require integration with cloud-native tools
- Higher governance engineering cost


# CRM-Embedded GenAI UX Advantage

## Summary

Salesforce's CRM-embedded generative AI (Agentforce Sales Coach, Einstein Copilot) provides genuine UX advantages for adoption: zero context-switching, automatic CRM data grounding, and pre-built coaching templates. However, these advantages come with constraints: dependency on Salesforce data quality, limited model flexibility, and higher total cost of ownership. For insurance agent coaching, the embedded approach accelerates initial deployment but may limit long-term customization depth.

## Key Findings

### Agentforce Sales Coach — Embedded UX

**How It Works**:
- Available directly on Opportunity pages via Lightning page component
- Launched from opportunity record — no separate app or login
- Automatically pulls deal context (account, opportunity, contact data)
- Provides stage-appropriate coaching:
  - Qualification/Needs Analysis → pitch practice
  - Proposal/Pricing/Negotiation → role-play with AI as customer
- After session: personalized feedback on skills, product knowledge, deal summary, next steps
- Feedback tailored to company goals and sales methodology

**Salesforce's Own Deployment** ([YouTube, Dec 2024](https://www.youtube.com/watch?v=O2HZH20CFYg)):
- Piloted with 500 sellers initially
- After 2-week pilot, rolled out to entire sales team
- Key value: managers unblock reps while sellers refine skills on-demand
- Pre-built templates customizable to sales culture

**Adoption Evidence**:
- Firms with 200+ employees: 35% reduction in admin time (G2 reviews 2025-2026)
- ~20% adoption hurdle rate due to Salesforce data quality issues
- Customization costs above $50,000 for enterprise implementations
- ROI variance: 300% for mature Salesforce users vs under 100% for poor data hygiene

### Embedded vs Standalone Comparison

| Dimension | CRM-Embedded (Salesforce) | Standalone/Direct Access |
|-----------|--------------------------|--------------------------|
| **Context switching** | None — in CRM workflow | Requires app switch or API integration |
| **Data grounding** | Automatic from CRM records | Must build data pipeline |
| **Setup time** | Days to weeks (low-code) | Weeks to months (engineering required) |
| **Adoption friction** | Low for existing SF users | Higher (new tool + integration) |
| **Model choice** | Abstracted (no control) | Full flexibility |
| **Customization depth** | Prompt templates + topics | Fine-tuning + custom architectures |
| **Per-unit economics** | $125-$550/user/month | Pay-per-token (variable) |
| **Multi-system integration** | Salesforce-centric only | Any system |
| **Innovation speed** | Tied to SF release schedule | Independent |
| **Data quality dependency** | High (garbage in = garbage out) | Can clean/transform independently |

### Industry Perspective on CRM-Embedded AI

**In favor of embedded**:
- "Salesforce AI is deeply embedded in the CRM... natively tied to Salesforce records" — Cirrus Insight
- "Unlike other AI assistants that lack adequate company data, Einstein Copilot utilizes organization's own unique data" — Salesforce
- 59% of IT leaders think generic AI outputs are unreliable vs CRM-grounded outputs (Salesforce survey)

**Against embedded**:
- "AI-native platforms deploy in weeks with plug-and-play setup, avoiding Agentforce's complex Salesforce integrations and higher total cost of ownership" — Coffee.ai
- "Legacy relational DB with bolt-on AI" vs "Agent warehouse for structured and unstructured data" — architecture comparison
- G2 reviews show ROI under 100% for teams with poor data hygiene

### Insurance-Specific UX Considerations

**Advantages of CRM-Embedded for Insurance Agents**:
1. Coaching contextualized to specific prospect/policy data
2. Compliance guardrails applied automatically (Trust Layer)
3. Training history tracked alongside CRM activity
4. Manager visibility into coaching engagement via CRM reports
5. Financial Services Cloud templates for insurance-specific workflows

**Limitations for Insurance Agent Coaching**:
1. Cannot incorporate non-CRM data sources (call recordings stored externally, training videos, product manuals) without Data Cloud integration
2. Agentforce Sales Coach topics are generic — insurance-specific customization requires configuration investment
3. Data masking disabled for agents may expose sensitive policyholder information
4. Context window limited by what Salesforce sends to LLM (may miss full call transcripts)
5. Cannot leverage multimodal capabilities (video coaching, image analysis)

## Verdict: Genuine Advantage or Merely Convenient?

**Assessment**: CRM embedding creates a **genuine but bounded** UX advantage.

- **Genuine**: Zero context-switching, automatic data grounding, and pre-built templates measurably reduce time-to-first-value and adoption friction for standard sales coaching
- **Bounded**: The advantage diminishes as use case complexity increases (personalized training curricula, multi-modal coaching, cross-system analytics), where direct model access provides superior flexibility
- **For Prudential**: The embedded UX is most valuable for use cases 6 (pre-pitch) and 8 (live coaching) where CRM context is central. Less advantageous for use cases 16 (AI coaching for leaders), 17 (personalized training), and 18 (coaching assistant) which may require richer data integration and deeper customization.


# Cost Structure Comparison

## Summary

Salesforce uses per-user licensing (CapEx model) with AI features costing $50-$550/user/month. Hyperscaler platforms use pay-per-token pricing (OpEx model) with costs of $0.15-$15 per million tokens depending on model. For a 500-agent deployment, Salesforce's embedded AI minimum is ~$62,500/month while equivalent direct-access workloads may cost $5K-$20K/month in API fees — but require $200K-$500K+ in upfront engineering investment plus ongoing maintenance.

## Key Findings

### Salesforce Einstein/Agentforce Pricing

| Component | Price | Notes |
|-----------|-------|-------|
| Sales Cloud Einstein (add-on) | $50/user/month | Requires Enterprise Edition ($165/user/month base) |
| Agentforce for Service | $125/user/month | Per-user licensing |
| Agentforce for Sales | ~$125/user/month | Per-user licensing |
| Agentforce 1 Editions (premium) | $550/user/month | Post-August 2025 price increase |
| CRM Analytics | $140/user/month | Includes Data Platform + Analytics Studio |
| Revenue Intelligence | $220/user/month | Bundles CRM Analytics Plus |

**Cost model characteristics**:
- Fixed per-user/org licensing (predictable but high floor)
- Multiple pricing iterations since GA launch; 6% increase Aug 2025
- Credit-based consumption for some features (Flex Credits)
- Hidden costs: specialized Salesforce AI talent, implementation services
- Usage reporting makes cost-benefit analysis difficult

**Source**: "Salesforce Agentforce add-ons at $125/user/month, Agentforce 1 Editions at $550/user/month following August 2025 price increase" ([softwareseni.com](https://www.softwareseni.com/enterprise-ai-agent-platforms-compared/))

### Hyperscaler Token Pricing

| Model | Input (per 1M tokens) | Output (per 1M tokens) |
|-------|----------------------|------------------------|
| GPT-4o (Azure) | ~$5.00 | ~$15.00 |
| GPT-4o-mini (Azure) | ~$0.15 | ~$0.60 |
| Gemini 1.5 Pro (Vertex) | ~$3.50 | ~$10.50 |
| Claude 3.5 Sonnet (Bedrock) | ~$3.00 | ~$15.00 |
| GPT-4.1 (Azure) | Similar to GPT-4o tier | Similar to GPT-4o tier |

**Cost optimization options**:
- Batch API: 50% discount (24-hour turnaround)
- Provisioned Throughput: predictable pricing for steady workloads
- Model routing: use smaller models for simple tasks (30-75% savings)
- Caching: reduce repeated prompt costs
- Distillation: train smaller models from larger ones (up to 500% faster, 75% cheaper)

### Provisioned Capacity Costs

| Provider | Commitment | Cost |
|----------|-----------|------|
| AWS Bedrock | Hourly, 1/6/12 month | ~$39.60/hr (~$28K/month per MU) |
| Azure OpenAI PTUs | Hourly or 1/3yr | Up to 70% savings on reservations |
| Google Vertex AI | Weekly to 1yr | Shortest commitment (1 week) |

### Total Cost of Ownership Scenario: 500 Insurance Agents

**Scenario A: Salesforce-Embedded (Agentforce)**
- Agentforce for Sales: $125 × 500 = $62,500/month
- Data Cloud (required): Additional licensing
- Implementation/customization: $50K-$150K one-time
- **Annual recurring**: ~$750K-$900K+

**Scenario B: Direct Model Access (Azure OpenAI)**
- Estimated usage: 500 agents × 20 coaching sessions/month × ~2K tokens/session = 20M tokens/month
- GPT-4o cost: ~$100 input + $300 output = ~$400/month for coaching
- More realistic with RAG, multi-turn, and content generation: $5K-$20K/month
- Engineering: $200K-$500K upfront build
- Ongoing maintenance: $10K-$25K/month (ML engineering team)
- Infrastructure: $2K-$10K/month (compute, vector DB, etc.)
- **Annual recurring**: ~$200K-$660K (but with higher upfront investment)

**Scenario C: Hybrid (Salesforce + External models for advanced use cases)**
- Base Salesforce licensing (without Agentforce premium): lower tier
- Einstein Studio BYOM for specialized models
- Direct API for advanced training/coaching features
- Estimated: $400K-$700K annually (balances fixed + variable)

### Cost Model Characteristics

| Dimension | Salesforce (CapEx) | Direct Access (OpEx) |
|-----------|-------------------|---------------------|
| Predictability | High (fixed license) | Low without provisioned capacity |
| Scalability cost | Linear with user count | Scales with actual usage |
| Minimum commitment | High ($62.5K/month for 500 users) | Low (pay what you use) |
| Cost at low utilization | Same as high (per-user) | Proportionally lower |
| Engineering investment | Low (low-code) | High (custom development) |
| Hidden costs | Implementation staff, data quality | Infrastructure, ML team, monitoring |
| Optimization levers | Limited (negotiate license) | Many (model choice, caching, batching) |

## Key Insights

1. **Break-even analysis**: Direct access becomes more cost-effective when (a) utilization is uneven across users, (b) workload can be served by cheaper models (GPT-4o-mini at $0.15/1M), or (c) organization has existing ML engineering capacity

2. **Salesforce premium justified when**: Organization lacks ML engineering team, needs rapid deployment, values single-vendor governance, and has high per-user utilization

3. **Insurance-specific consideration**: Regulatory compliance costs are baked into Salesforce Trust Layer pricing but must be built separately for direct access — this narrows the cost gap

4. **Pricing trajectory**: Salesforce has increased prices (6% Aug 2025); model API prices consistently decreasing (GPT-4o-mini 99% cheaper than GPT-4 at launch). Long-term economics favor direct access for compute-intensive workloads.

## Sources
- [cirra.ai](https://cirra.ai/articles/salesforce-einstein-vs-third-party-ai) — Salesforce Einstein vs Third-Party AI cost analysis (Oct 2025)
- [softwareseni.com](https://www.softwareseni.com/enterprise-ai-agent-platforms-compared/) — Enterprise AI Agent pricing comparison (Apr 2026)
- [azure.microsoft.com](https://azure.microsoft.com/en-us/pricing/details/azure-openai/) — Azure OpenAI pricing (Apr 2025)
- [querio.ai](https://querio.ai/articles/ai-analytics-platforms-comparison) — AI Analytics platforms pricing (Apr 2026)

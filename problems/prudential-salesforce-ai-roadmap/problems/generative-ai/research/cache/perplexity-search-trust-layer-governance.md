# Perplexity Search: Salesforce Trust Layer vs Azure OpenAI Data Governance

**Query**: Salesforce Trust Layer data governance security features vs Azure OpenAI private endpoints 2024
**Date**: 2026-05-16

## Salesforce Trust Layer

### Core Components
1. **Zero Data Retention**: Prompts and responses never stored/used to train third-party LLMs
2. **Data Masking**: PII detected via pattern-based (regex) and field-based (Shield Platform Encryption) methods; masked with placeholders before sending to LLM
3. **Secure Data Retrieval**: Dynamic grounding respects existing Salesforce role-based controls, field-level security, and user permissions
4. **Toxicity Detection**: Classification models scan outputs for hate speech, bias, harassment
5. **Prompt Defense**: System policies instruct LLM behavior to prevent jailbreaking/prompt injection
6. **Audit Trail**: AI interaction logs stored in Data Cloud for reporting and automated alerts
7. **Geo-Aware Routing**: GPT-4 Omni uses regional Azure OpenAI endpoints; can disable US fallback

### Architecture
- LLM Gateway: unified, secure interface for multiple LLMs with TLS encryption
- Salesforce-built models: hosted in Salesforce trust boundary
- External models (OpenAI): shared trust boundary with zero retention
- Customer BYOM models: hosted on customer infrastructure
- Data masking disabled for agents (noted in Trust Layer docs)

### Data Residency
- US requests serviced by OpenAI (or Azure OpenAI)
- Non-US requests routed to nearest Azure OpenAI endpoint
- Can disable final US fallback (requires Data Cloud license)
- Primary/secondary regional endpoints with configurable fallback

## Azure OpenAI Data Governance

### Deployment Options
1. **Global**: Available in 25+ regions, data stored at rest in chosen region
2. **Data Zone**: Geographic-based (EU or US) processing
3. **Regional**: Strictest control — processing and storage in resource's geography only

### Security Features
- **Private networking**: Azure Virtual Networks + Azure Private Link (traffic stays on Microsoft backbone)
- **Customer-Managed Keys**: Encrypt data in Cosmos DB, AI Search, Storage with own keys
- **Microsoft Entra ID**: Zero-trust access controls, managed identity, RBAC
- **Content Safety**: Azure AI Content Safety integrated by default (no extra cost)
- **Data at rest**: Encrypted with Microsoft-managed or customer-managed keys
- **Compliance**: HIPAA, SOC 2, FedRAMP, ISO 27001

### Key Differentiators vs Salesforce Trust Layer
| Feature | Salesforce Trust Layer | Azure OpenAI |
|---------|----------------------|--------------|
| Data masking | Built-in PII masking before LLM | Customer-configurable content filtering |
| Zero retention | Policy with LLM partners | Data not used for training; configurable retention |
| Encryption | TLS in-flight, AES-256 at rest | TLS + customer-managed keys option |
| Network isolation | Multi-tenant SaaS (no private endpoints) | Private Link, VNet isolation |
| Data residency | Geo-aware routing with regional endpoints | Global/Data Zone/Regional deployment choice |
| Access control | Salesforce permissions model | Azure RBAC + Entra ID |
| Audit | Data Cloud audit trail | Azure Monitor + stored completions |

## Sources
- https://www.salesforce.com/artificial-intelligence/trusted-ai/ (2023-09-07)
- https://arxiv.org/pdf/2510.11558 (2025-10-13)
- https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm (2026-05-04)
- https://azure.microsoft.com/en-us/blog/enterprise-trust-in-azure-openai-service-strengthened-with-data-zones/ (2024-09-24)
- https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_openai.htm (2026-05-08)

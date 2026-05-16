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

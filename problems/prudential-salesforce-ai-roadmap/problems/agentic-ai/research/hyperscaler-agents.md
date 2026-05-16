# Hyperscaler Agent Platforms: Azure AI Agent Service and Vertex AI Agent Builder

## Summary

Both Microsoft Azure and Google Cloud have launched enterprise-grade agent platforms that compete with Salesforce Agentforce. Azure AI Foundry Agent Service (GA May 2025) emphasizes model breadth and Microsoft ecosystem integration, while Vertex AI Agent Builder (ADK open source, Agent Engine in preview) emphasizes multimodal capabilities, open standards, and GCP-native data integration. Both offer more model flexibility and broader cross-system reach than Agentforce, but lack CRM-native integration.

## Azure AI Foundry Agent Service

### Overview
- **GA date**: May 19, 2025
- **Agent Framework 1.0 GA**: April 29, 2026
- **Positioning**: Enterprise-grade platform combining Semantic Kernel + AutoGen into single SDK

### Key Capabilities
- **Model catalog**: 11,000+ models (GPT-5, Claude, Phi, Grok, Llama, Mistral, Cohere)
- **Reasoning control**: GPT-5 reasoning_effort parameter (LOW/MEDIUM/HIGH) for configurable depth
- **Memory**: Fully managed long-term memory — extracts, consolidates, retrieves contextual memories across sessions (GA Ignite 2025)
- **Tools**: Azure Logic Apps, Azure Functions, Code Interpreter, OpenAPI 3.0 tools
- **Data integration**: Bing, SharePoint, Fabric, Azure AI Search, Azure Blob, Cosmos DB, Databricks
- **Protocol support**: MCP and A2A (Agent-to-Agent)
- **Observability**: Built-in AgentOps with OpenTelemetry metrics (performance, quality, cost, safety)

### Enterprise Features
- **Identity**: Microsoft Entra Agent ID for agent identity management (preview)
- **Governance**: Purview data security and compliance controls; automated evaluations
- **Security**: BYO storage, BYO virtual private network, on-behalf-of authentication
- **Scale**: Limitless performance on provisioned deployments with predictable latency
- **Multi-agent**: Integrates with AutoGen and Semantic Kernel for orchestration patterns

### Orchestration Patterns (from Azure AI Architecture Guidance)
| Pattern | Use Case | Key Characteristic |
|---------|----------|-------------------|
| Sequential | Linear multi-step processes | Clear dependencies between steps |
| Concurrent | Parallel independent tasks | Multiple agents working simultaneously |
| Handoff | Specialist delegation | Route to domain expert agents |
| Magentic | Complex planning | Manager builds/adapts task ledger |
| Group Discussion | Collaborative analysis | Multiple perspectives converge |
| Multi-agent | Full orchestration | Combines all patterns |

### Limitations
- HIGH reasoning_effort can hit orchestration timeouts (latency vs depth trade-off)
- Strongest for Azure-native estates; less natural for multi-cloud
- Complex pricing at scale for high-token-volume applications
- Agent Framework 1.0 only GA April 2026 — limited production track record

### Adoption
- 230,000+ organizations using Copilot Studio for agents
- 90% of Fortune 500 have used Copilot Studio
- Enterprise customers: Bristol Myers Squibb, Core42, Stanford Health Care
- Microsoft promotes insurance scenarios: claims processing, underwriter productivity, fraud detection

## Google Vertex AI Agent Builder / Agent Engine

### Overview
- **ADK launch**: April 2025 (open source)
- **Agent Engine preview**: November 2025
- **Positioning**: Open, multimodal platform for building, scaling, governing enterprise agents

### Key Capabilities
- **Agent Development Kit (ADK)**: Open source; Python, Java, Go, TypeScript; 7M+ downloads
- **Models**: Gemini 3 Flash (complex agentic problems), GLM 4.7 (coding/tool use), GLM 5 (long-horizon tasks), 200+ models in Model Garden
- **Agent Engine**: Managed runtime with auto-scaling, short-term and long-term memory
- **Memory Bank**: Persistent topic-based memory using Gemini for extraction/consolidation (research accepted ACL 2025)
- **Context layers**: Configurable (Static, Turn, User, Cache) for token control
- **Self-healing**: Plugin for tool use failures with automatic retry
- **Deployment**: Single command (`adk deploy`) to Agent Engine, Cloud Run, or Kubernetes
- **Multimodal**: Text, images, audio, video processing; bidirectional streaming

### Enterprise Features
- **Security**: Model Armor (prompt injection protection), VPC Service Controls (free data exfiltration protection)
- **Identity**: Agent Identity as Cloud IAM principals with least privilege
- **Compliance**: ISO 27001, SOC 1/2/3, GDPR, HIPAA
- **Integration**: 100+ pre-built connectors, BigQuery, AlloyDB, Apigee, Application Integration
- **Monitoring**: Vertex AI Evaluation, Cloud Monitoring (GCP-native)
- **Open standards**: MCP support, A2A Protocol (transferred to Linux Foundation)

### Differentiators
- **Framework agnostic**: Agent Engine hosts agents from any framework (LangGraph, CrewAI, etc.)
- **Open source ADK**: No vendor lock-in on orchestration logic
- **Multimodal strength**: Most comprehensive (Gemini) — visual inspection, document analysis, media
- **Claims Acceleration Suite**: Purpose-built for health insurance prior authorization (FHIR-based)
- **Deterministic guardrails**: Developers encode constraints on tool usage and decision paths

### Limitations
- Agent Engine still partially in preview (some features GA, others not)
- Complex pricing at high token volumes and multi-region deployments
- Engineering-heavy cost management required
- Less documented HITL patterns compared to Azure/Salesforce
- GCP commitment required for full value

### Adoption
- PayPal: uses ADK CLI and visual tools for agent inspection and state management
- Geotab: ADK as framework for AI Agent Center of Excellence

## Head-to-Head: Azure vs Vertex vs Agentforce

| Dimension | Azure AI Foundry | Vertex AI | Agentforce |
|-----------|-----------------|-----------|------------|
| Model count | 11,000+ | 200+ | Multiple (hosted in trust boundary) |
| Agent framework | Semantic Kernel + AutoGen | ADK (open source) | Agent Script + Flow + Apex |
| Cross-system | Strong (Azure ecosystem) | Strong (GCP + 100+ connectors) | Via MuleSoft/MCP |
| Governance | Purview + Entra | IAM + VPC-SC + Model Armor | Einstein Trust Layer |
| Multimodal | GPT-5 vision | Gemini (most comprehensive) | Limited |
| Open standards | MCP + A2A | MCP + A2A (Linux Foundation) | MCP + A2A |
| CRM integration | Dynamics 365, M365 | Via connectors | Native (core strength) |
| Pricing | Usage-based; ~$30/user Copilot | $12/1K queries + usage | Per-user licensing |
| Production maturity | Agent Service GA May 2025 | Engine partly preview | GA October 2024 |

## Implications for Insurance

### Azure Best Fit
- Microsoft-centric insurers with M365/Dynamics 365 investments
- Organizations needing broadest model selection
- Workflows requiring SharePoint document integration
- Complex compliance environments (Purview integration)

### Vertex Best Fit
- Cloud-first GCP insurers with BigQuery data estates
- Multimodal use cases (damage photos, document analysis, video inspection)
- Organizations wanting framework flexibility (host LangGraph agents)
- Health insurance prior authorization (Claims Acceleration Suite)

### Neither Platform Provides
- CRM-native customer 360 view (Salesforce advantage)
- Out-of-box insurance-specific agent templates (limited across all platforms)
- Proven production track record in insurance agentic workflows (all platforms are early)

## Key Sources
- [Azure AI Foundry Agent Service Introduction](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-azure-ai-agent-service/4298357) (November 2024)
- [Microsoft Build 2025](https://blogs.microsoft.com/blog/2025/05/19/microsoft-build-2025/) (May 2025)
- [Azure AI Agent Design Patterns](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns)
- [Vertex AI Agent Builder Blog](https://cloud.google.com/blog/products/ai-machine-learning/more-ways-to-build-and-scale-ai-agents-with-vertex-ai-agent-builder) (November 2025)
- [Vertex AI Memory Bank](https://cloud.google.com/blog/products/ai-machine-learning/vertex-ai-memory-bank-in-public-preview)
- [Enterprise AI Platform Comparison](https://hidekazu-konishi.com/entry/enterprise_ai_agent_design_notes_part1.html) (April 2026)
- [Sana Labs Enterprise AI Agents Assessment](https://sanalabs.com/agents-blog/leading-ai-enterprise-fortune-500) (April 2026)

# Perplexity Search: Azure AI Agent Service and Vertex AI Agent Builder

## Key Findings

### Azure AI Foundry Agent Service (GA May 2025)
- **Architecture**: Unified platform combining Semantic Kernel + AutoGen into single SDK
- **Key capabilities**:
  - 11,000+ models from Azure AI Foundry catalog (OpenAI, Meta Llama, Mistral, Cohere)
  - Agent-to-Agent (A2A) and MCP protocol support
  - Built-in observability via OpenTelemetry metrics (performance, quality, cost, safety)
  - Azure Functions and Durable Actions for serverless sync/async/long-running tasks
  - Human-in-the-loop via durable actions (e.g., invoice approval)
  - Built-in conversation state management and thread management
  - BYO storage, BYO virtual private network, on-behalf-of authentication
  - Integration with Bing, SharePoint, Fabric, Azure AI Search, Azure Blob
  - OpenAPI 3.0 specified tools, Azure Logic Apps, Code Interpreter
  - Llama Stack agent protocol compatibility
- **Enterprise features**:
  - Microsoft Entra Agent ID for agent identity management
  - Purview data security and compliance controls
  - Enhanced governance tools with risk parameters and automated evaluations
  - Limitless scale on provisioned deployments
- **Multi-agent**: Works with AutoGen and Semantic Kernel for orchestration
- **Pricing**: ~$30/user/month for Copilot Studio; usage-based for Agent Service

### Vertex AI Agent Builder / Gemini Enterprise Agent Platform
- **Architecture**: Open platform for building, scaling, governing enterprise agents
- **Key capabilities**:
  - Agent Development Kit (ADK) - open source, supports Python, Java, Go, TypeScript
  - 7+ million ADK downloads
  - Agent Engine for production-grade managed runtime with auto-scaling
  - Configurable context layers (Static, Turn, User, Cache) for token control
  - No-code agent builder + code-first approach (LangChain on Vertex AI)
  - Multi-agent stitching for enterprise workflows
  - Self-healing plugin for tool use failures (automatic retry)
  - Single command deployment via `adk deploy`
  - Model Garden: 200+ models (Gemini, Claude, Llama, third-party)
- **Enterprise features**:
  - Model Armor for prompt injection protection
  - Agent Identity as Cloud IAM principals (least privilege)
  - Security Command Center integration for agentic threat detection
  - VPC Service Controls (free data exfiltration protection)
  - Compliance: ISO 27001, SOC 1/2/3, GDPR, HIPAA
  - Vertex AI Search with connectors for JIRA, ServiceNow, Hadoop
  - A2A Protocol (transferred to Linux Foundation - open standard)
- **Adoption**: PayPal, Geotab as reference customers
- **Pricing**: $12 per 1,000 queries + $2 per 1,000 for Google Search grounding

### Microsoft Build 2025 Announcements
- Azure AI Foundry: 1,900+ partner-hosted and Microsoft-hosted models
- Model Leaderboard and Model Router for optimal model selection
- Copilot Tuning for domain-specific agent training
- Multi-agent orchestration in Copilot Studio
- Broad MCP support across GitHub, Copilot Studio, Dynamics 365, Windows 11
- 230,000+ organizations using Copilot Studio for agents

### Enterprise Platform Comparison (Sana Labs Assessment)
| Platform | Key Strength | Trade-off |
|----------|-------------|-----------|
| Azure/Microsoft | Native M365 integration, predictable pricing | Complex at scale |
| Vertex AI/Google | Multimodal, cloud-native, broad compliance | Engineering-heavy cost management |
| Salesforce Agentforce | CRM-native, Einstein Trust Layer, audit trails | CRM-bounded initially |

## Sources
- https://cloud.google.com/blog/products/ai-machine-learning/more-ways-to-build-and-scale-ai-agents-with-vertex-ai-agent-builder
- https://blogs.microsoft.com/blog/2025/05/19/microsoft-build-2025/
- https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-azure-ai-agent-service/4298357
- https://sanalabs.com/agents-blog/leading-ai-enterprise-fortune-500
- https://hidekazu-konishi.com/entry/enterprise_ai_agent_design_notes_part1.html

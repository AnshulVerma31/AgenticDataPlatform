# Perplexity Search: Agentforce Cross-System Orchestration via MuleSoft

## Key Findings

### MuleSoft Agent Fabric Architecture
- **Purpose**: Unified layer for agent discovery, cross-platform orchestration, identity propagation, governance, observability
- **Key capabilities**:
  - Register and orchestrate agents regardless of vendor
  - MCP Connector: transforms any API/application into MCP-compliant server for agent discovery
  - A2A Connector: peer-to-peer multi-agent workflows across platforms with governance
  - Flex Gateway: unified gateway with MCP and A2A support
  - Topic Center: enables integrations with LLMs and enterprise systems in few clicks
  - Agent Broker: dynamically sequences and invokes required agents from natural language goal

### Cross-System Orchestration Patterns
- **Process API with Agent Broker**: For complex multi-system processes (e.g., order processing, inventory checks)
- **MCP Connector for legacy**: Wraps legacy systems as MCP-compliant servers
- **A2A for multi-vendor agents**: Enables collaboration regardless of where agents are built/hosted
- **Agentforce API**: Trigger agents from back-end processes, ERPs, external systems
- **Agentforce Invocable Actions**: Embed agents within Salesforce business logic (Flow, Apex)

### Beyond CRM Engineering
- Salesforce engineering explicitly designed Agentforce for "beyond CRM" workloads
- AgentScript and AgentGraph are generic primitives not tied to CRM objects
- Data 360 serves as "system of context" harmonizing data from inside and outside CRM
- Supports multiple reasoning/prompt-build models including user-provided models
- Open standards: MCP for tool invocation, A2A for agent orchestration

### Integration Breadth
- Hundreds of pre-built MuleSoft connectors for enterprise applications
- Connectors for every major ERP (out of the box)
- Supports: legacy systems, on-premises databases, cloud SaaS, hybrid environments
- API Catalog for unified API discovery across Salesforce, MuleSoft, Heroku
- Process orchestration with state management and bottleneck identification

### Decision Framework (from Salesforce Architect Guide)
| Use Case | Recommended Pattern |
|----------|-------------------|
| Cross-system process orchestration | MuleSoft Process API + Agent Broker |
| Backend system abstraction | MuleSoft MCP Connector |
| Multi-agent across vendors | MuleSoft A2A Connector + Agent Fabric |
| Multi-party orchestration | Agentforce Operations |

### Insurance-Specific Examples
- "Improve insurance claims management with Agentforce" (MuleSoft for Agentforce page)
- "Streamline prior authorization process with AI" (MuleSoft for Agentforce page)
- Claims determination with fraud detection, compliance, and customer satisfaction cited as complex multi-dimensional use case

### Key Quote
"MuleSoft's agent orchestration marks the next evolution in enterprise integration. It's how organizations will power truly intelligent, actionable interactions by unifying APIs, agent actions, governance, and multi-agent coordination." – Andrew Comstock, SVP and GM of MuleSoft

## Sources
- https://architect.salesforce.com/docs/architect/decision-guides/guide/determining-agentic-vs-traditional-workflow-automation
- https://engineering.salesforce.com/beyond-crm-how-salesforce-engineered-an-enterprise-agent-platform-for-any-workload/
- https://www.salesforce.com/mulesoft/agentforce/
- https://www.salesforce.com/news/stories/mulesoft-agent-orchestration-capabilities/
- https://www.mulesoft.com/ai/what-is-multi-agent-orchestration
- https://hyphenxsolutions.com/Blog/how-agentforce-3-powers-multi-agent-orchestration-a-practical-guide-for-2026/

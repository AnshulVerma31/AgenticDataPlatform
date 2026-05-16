# Salesforce Agentforce: Architecture and Capabilities

## Summary

Salesforce Agentforce is a fully integrated agentic AI platform built on the Salesforce ecosystem, with the Atlas Reasoning Engine as its core intelligence layer. Since GA in October 2024, it has evolved rapidly through Agentforce 2.0 (December 2024), 2dx (March 2025), and Agentforce 3 (June 2025), culminating in a hybrid reasoning architecture (GA February 2026) that separates deterministic execution from LLM reasoning.

## Architecture

### Atlas Reasoning Engine
- **ReAct-based reasoning loop**: Iterative cycles of reasoning → action → observation until goal fulfilled
- **Topic-based scoping**: Constrains LLM solution space by mapping requests to domains with specific instructions, guardrails, and actions
- **Multi-intent support**: Recognizes multiple goals in single utterance and plans composite strategies
- **System 2 inference**: Enhanced reasoning with advanced data retrievers for complex, multi-layered questions
- **Explicit intermediate thoughts**: Forces LLM justification at each step, reducing hallucinations and improving auditability
- **Performance**: 33% improvement over DIY AI in answer accuracy; 2x response relevance in pilots; 50% latency reduction since January 2025 ([Salesforce press release, December 2024](https://www.salesforce.com/news/press-releases/2024/12/17/agentforce-2-0-announcement/))

### Hybrid Reasoning (GA February 2026)
- **Agent Script**: Separates deterministic execution from LLM reasoning via explicit boundary markers
- **Three-stage pipeline**: Compilation → Agent Graph generation → Atlas runtime execution
- **Path A (Deterministic)**: No LLM exposure; compiled code executes unconditionally (Flow, Apex, API calls)
- **Path B (LLM Reasoning)**: Triggered only by presence of prompt instructions in graph nodes
- **before_reasoning / after_reasoning blocks**: Deterministic pre/post-processing without LLM involvement
- Reduces LLM cycles significantly for workflows mixing deterministic logic with judgment ([Salesforce Architect, 2026](https://architect.salesforce.com/docs/architect/fundamentals/guide/hybrid-reasoning-agentforce-builder-agent-script))

### Agent Types and Patterns
- **Conversational**: Customer/employee-facing with RAG and real-time responses
- **Proactive**: Event-driven, triggered by data changes without user prompting
- **Ambient**: Background observation providing real-time guidance
- **Autonomous**: Headless agents working without human oversight
- **Collaborative**: Multi-agent, human-in-the-loop systems combining all patterns ([Salesforce Architect, 2026](https://architect.salesforce.com/docs/architect/fundamentals/guide/agentic-patterns))

## Enterprise Capabilities

### Multi-Model Support
- Natively hosted: Anthropic Claude Sonnet, forthcoming Google Gemini
- Within Salesforce trust boundary for high-compliance industries
- Automatic latency-based model failover across providers

### Observability and Governance
- **Agentforce Command Center**: Centralized monitoring of agent activity and performance
- **OpenTelemetry-based tracing**: Integrates with Datadog, Splunk, external monitoring
- **Einstein Trust Layer**: Data masking and filtering before AI action execution
- **Guardrails**: User-defined safeguards + Salesforce-managed protections
- Every agent action logged with full audit trail

### Development Tools
- **Agent Builder**: No-code/low-code with natural language configuration
- **Agent Script**: Pro-code for hybrid deterministic/LLM workflows
- **Testing Center**: Batch testing at scale with AI-generated test cases
- **CLI and VS Code**: Full pro-code development and testing
- **AgentExchange**: Marketplace for MCP-capable partner services

### Deployment Speed
- Valoir analysis: 16x faster delivery than DIY approaches with 75% accuracy increase
- Go-live in 4-6 weeks vs up to 1 year for custom agent projects ([Salesforce 2dx announcement, March 2025](https://investor.salesforce.com/news/news-details/2025/Salesforce-Launches-Agentforce-2dx/))

## Limitations

1. **CRM-anchored orchestration**: While designed for "beyond CRM," the orchestration brain remains within Agentforce platform
2. **MuleSoft dependency**: Cross-system integration requires MuleSoft investment for non-Salesforce systems
3. **Topic abstraction constraints**: Complex actuarial or deep underwriting reasoning may not fit naturally into topic-action-guardrail model
4. **Vendor lock-in**: Deep integration with Salesforce ecosystem creates switching costs
5. **Maturity**: Hybrid reasoning (Agent Script) only GA since February 2026; production track record still building

## Key Sources
- [Agentforce 2.0 Announcement](https://www.salesforce.com/news/press-releases/2024/12/17/agentforce-2-0-announcement/) (December 2024)
- [Agentforce 2dx Launch](https://investor.salesforce.com/news/news-details/2025/Salesforce-Launches-Agentforce-2dx/) (March 2025)
- [Agentforce 3 Announcement](https://www.salesforce.com/news/press-releases/2025/06/23/agentforce-3-announcement/) (June 2025)
- [Hybrid Reasoning Architecture](https://architect.salesforce.com/docs/architect/fundamentals/guide/hybrid-reasoning-agentforce-builder-agent-script) (2026)
- [Agentic Patterns Guide](https://architect.salesforce.com/docs/architect/fundamentals/guide/agentic-patterns)
- [Beyond CRM Engineering](https://engineering.salesforce.com/beyond-crm-how-salesforce-engineered-an-enterprise-agent-platform-for-any-workload/) (March 2026)
- [Atlas Reasoning Engine](https://www.salesforce.com/agentforce/what-is-a-reasoning-engine/atlas/)

# Perplexity Search: Salesforce Agentforce GA Capabilities

## Key Findings

### Agentforce 2.0 (GA December 2024, Enhanced Reasoning GA February 2025)
- Enhanced Atlas Reasoning Engine with System 2 inference-time reasoning
- Multi-step, multi-layered question handling with agentic loop
- Enhanced RAG with metadata-enriched indexing from Data Cloud
- Pre-built skills library spanning CRM, Slack, Tableau, partner AppExchange
- MuleSoft extension to any system or workflow
- Natural language Agent Builder for auto-generating agents
- 33% improvement over DIY AI solutions in answer accuracy; 2x response relevance in early pilots

### Agentforce 2dx (GA March 2025)
- Proactive AI agents working in background without human oversight
- Agentforce API for back-end processes and other systems
- Agentforce Invocable Actions embedded in Flow and Apex
- Testing Center for batch testing at scale
- CLI and VS Code support for pro-code development
- Valoir found: 16x faster delivery than other approaches, 75% accuracy increase
- Go-live in 4-6 weeks vs up to a year for DIY projects

### Hybrid Reasoning Architecture (GA February 2026)
- Agent Script: separates deterministic execution from LLM reasoning
- Three-stage execution pipeline: compilation → graph generation → runtime
- Path A (deterministic): no LLM exposure, compiled code at runtime
- Path B (LLM reasoning): triggered only when prompt instructions present
- before_reasoning and after_reasoning blocks for deterministic pre/post-processing
- Reduces LLM cycles significantly for workflows with mixed logic

### Agentforce 3 (2026)
- Native MCP (Model Context Protocol) support
- Agent2Agent (A2A) support for cross-platform collaboration
- Agentforce Command Center for centralized monitoring
- Pre-built industry actions
- OpenTelemetry-based tracing (integrates with Datadog, Splunk)
- MuleSoft Agent Fabric for multi-vendor agent orchestration

### Architecture Patterns
- Conversational, Proactive, Ambient, Autonomous, Collaborative agent types
- Flow, Apex, Data 360, A2A, MCP interoperability
- Guardrails: user-defined safeguards + Salesforce managed protections
- Human-in-the-loop with warm handoff preserving context

## Sources
- https://www.salesforce.com/news/press-releases/2024/12/17/agentforce-2-0-announcement/
- https://architect.salesforce.com/docs/architect/fundamentals/guide/hybrid-reasoning-agentforce-builder-agent-script
- https://investor.salesforce.com/news/news-details/2025/Salesforce-Launches-Agentforce-2dx/
- https://architect.salesforce.com/docs/architect/fundamentals/guide/agentic-patterns
- https://engineering.salesforce.com/beyond-crm-how-salesforce-engineered-an-enterprise-agent-platform-for-any-workload/

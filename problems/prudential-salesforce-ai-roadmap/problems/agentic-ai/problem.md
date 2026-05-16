# H3: Salesforce Agentforce is NOT Best-in-Class for Agentic AI

**Parent**: `prudential-salesforce-ai-roadmap/problem.md`

## Context

Salesforce launched Agentforce as its agentic AI platform — enabling autonomous, multi-step AI agents that operate within the Salesforce ecosystem. The agentic AI space is the most rapidly evolving domain in enterprise AI, with competing frameworks (LangChain/LangGraph, CrewAI, AutoGen, Azure AI Agent Service) and hyperscaler offerings maturing quickly.

For Prudential, agentic AI could transform claims processing, policy servicing, automated funnel management (use case 4), and proactive servicing (use case 9). The question is whether Agentforce's CRM-native approach is genuinely superior for insurance workflows that span multiple systems.

## Core Question

Is Salesforce Agentforce genuinely best-in-class for building autonomous AI agents for insurance workflows — or are open frameworks (LangGraph, CrewAI) and hyperscaler agent services (Azure AI Agent Service, Vertex AI Agent Builder) more capable, flexible, and appropriate for multi-system insurance processes?

## Scope

**In Scope**:
- Agentforce GA capabilities: agent types, tool use, reasoning, orchestration patterns
- Comparison with LangGraph, CrewAI, Azure AI Agent Service, Vertex AI Agent Builder
- Cross-system orchestration capability (beyond Salesforce ecosystem)
- Insurance workflow requirements: claims, policy servicing, underwriting, compliance checks
- Human-in-the-loop patterns and guardrails
- Mapping relevant Prudential use cases (4, 9, 10) to agentic capabilities

**Out of Scope**:
- Simple chatbots or single-turn GenAI (covered by H2)
- Predictive model scoring (covered by H1)
- Customer journey orchestration without autonomy (covered by H5)

## Success Criteria

- [ ] Clear comparison of agent architecture flexibility, tool integration breadth, and orchestration depth
- [ ] Assessment of Agentforce's ability to orchestrate across non-Salesforce systems (policy admin, claims engines, underwriting)
- [ ] Evidence on maturity, reliability, and enterprise readiness of each platform
- [ ] Verdict: Salesforce best-in-class, competitive, or inferior — with supporting evidence

## Sub-Hypotheses to Test

### H3.1: Agentforce's tool-use and multi-step reasoning are more constrained than open frameworks
- **Test**: Compare agent architecture flexibility, reasoning depth, tool integration count, error handling
- **Data needed**: Agentforce GA capabilities vs. LangGraph/Azure Agent architectures; enterprise case studies

### H3.2: Agentforce is CRM-bounded and inadequate for cross-system insurance processes
- **Test**: Assess whether Agentforce agents can orchestrate across policy admin, claims, underwriting engines
- **Data needed**: Integration architecture, connector availability, MuleSoft dependency, API patterns

### H3.3: The agentic AI space is evolving too rapidly for platform lock-in
- **Test**: Assess pace of change, risk of premature commitment to Agentforce architecture
- **Data needed**: Release cadence, community adoption metrics, analyst assessments of market maturity

## Research Priorities

| Priority | Question | Why It Matters |
|----------|----------|----------------|
| Must | What are Agentforce's GA capabilities for multi-step, multi-system orchestration? | Determines whether it can serve insurance workflows at all |
| Must | How do open agent frameworks (LangGraph, CrewAI) compare on flexibility and cross-system reach? | The most credible alternatives |
| Should | Can Agentforce agents operate beyond Salesforce boundaries (via MuleSoft or otherwise)? | Insurance workflows are inherently multi-system |
| Could | What is the maturity/reliability track record of Agentforce in production? | Enterprise readiness signal |

# Solution B: Layered Architecture — Agentforce for CRM + Open Framework for Core Insurance

**Category**: Moderate / Unconventional
**Strategic Direction**: Agentforce is best-in-class for customer interaction orchestration but NOT best-in-class for complex cross-system insurance workflows. Prudential should adopt a layered architecture: Agentforce as the customer-facing layer connected via MCP/A2A to a LangGraph or cloud-native agent layer that handles deep insurance workflow orchestration where the actual domain complexity lives.

## Rationale

Insurance workflow complexity is architecturally distinct from customer conversation orchestration. A claims adjudication workflow that spans 12 systems — policy admin, billing, fraud detection, reinsurance, compliance, document management, vendor APIs — requires graph-based state management with conditional routing, error recovery, parallel execution, and long-running state persistence. A customer service conversation that answers policy questions and files FNOL requires topic classification, RAG retrieval, and guardrailed actions. These are fundamentally different engineering problems that optimize differently (research/open-frameworks.md, research/cross-system-orchestration.md).

The evidence supports this split. One Fortune 500 insurer found underwriters spent 40% of their time switching between 12 applications — a cross-system orchestration problem, not a CRM problem. AWS published a production-grade sample of agentic insurance claims processing using LangGraph state machines on EKS, demonstrating that graph-based orchestration with conditional routing creates dynamic workflow paths based on real-time context. Meanwhile, Agentforce's topic-action-guardrail model excels at customer conversations but requires MuleSoft intermediation for every non-Salesforce system access (research/insurance-use-cases.md).

The hybrid architecture pattern is not novel — it's the emerging enterprise norm. LangGraph as supervisor with specialized workers is documented as a common enterprise pattern. Vertex AI Agent Engine explicitly supports hosting agents from ANY framework (LangGraph, CrewAI, etc.), and all platforms now support MCP/A2A interoperability. This means Prudential can use Agentforce where it's strongest (customer-facing, CRM-context-rich workflows) while deploying LangGraph or cloud-native agents where deep orchestration across core insurance systems is required — connected via standard protocols (research/hyperscaler-agents.md).

## Core Recommendations

1. **Agentforce for customer-facing layer**: Deploy for claims FNOL, customer self-service, proactive outreach (use cases 4, 9), and agent-assist workflows where CRM context provides primary value. Leverage Agent Script hybrid reasoning for conversations that blend customer interaction with simple system actions.

2. **LangGraph (or cloud-native equivalent) for core insurance orchestration**: Build cross-system claims adjudication, underwriting orchestration, and complex policy lifecycle workflows on LangGraph deployed to cloud infrastructure (EKS/GKE/AKS). This layer handles the 12-system orchestration, parallel risk model execution, and long-running workflow state that doesn't fit naturally in Agentforce's topic model.

3. **MCP/A2A integration layer as the bridge**: Connect both layers via standard protocols. Agentforce supervisor agents delegate complex tasks to LangGraph-based specialist agents via A2A. LangGraph agents access CRM data via MCP. Neither platform needs to do everything — each handles what it's architecturally optimized for.

## Work Packages

- **WP1: Customer-facing Agentforce deployment (Weeks 1-6)** — FNOL intake, policy servicing chatbot, proactive outreach. Use existing Salesforce data and pre-built skills. Fast time-to-value.
- **WP2: Core insurance orchestration prototype (Months 2-4)** — Build LangGraph-based claims adjudication workflow connecting PAS, fraud detection, and compliance systems. Deploy to Kubernetes with LangSmith observability.
- **WP3: Integration layer (Months 3-5)** — Implement MCP servers for core systems and A2A bridge between Agentforce supervisor and LangGraph specialist agents. Establish governance protocol for cross-platform audit trails.
- **WP4: Production scale-out (Months 5-10)** — Expand to underwriting orchestration, complex claims, and multi-party workflows. Add human-in-the-loop checkpoints at LangGraph layer for high-value decisions.

## Resource Requirements

- **Investment**: High — Dual-platform engineering + integration ($800K-$1.2M first year including Salesforce/MuleSoft licensing, cloud infrastructure, and engineering talent)
- **Capabilities needed**: Salesforce architects; Python/LangGraph engineers; cloud infrastructure team (K8s); insurance domain experts for workflow design; integration architects for MCP/A2A layer
- **Timeline**: 10-14 months to full layered architecture; 4-6 weeks for Agentforce customer-facing layer; 4-6 months for core orchestration layer

## Pros

- Each platform operates in its zone of excellence: Agentforce for customer interaction, LangGraph for cross-system orchestration
- Maximum architectural flexibility: LangGraph nodes can call ANY system directly without MuleSoft intermediation
- LangGraph handles >10,000 concurrent agent interactions with sub-millisecond latencies — proven scale for high-volume insurance workflows
- Reduced MuleSoft dependency: only needed for Agentforce↔external connections, not for core orchestration layer
- No single platform lock-in: MCP/A2A enable component replacement without full re-architecture
- Follows the dominant enterprise pattern: LangGraph as supervisor with specialized workers

## Cons

- Operational complexity: two agent platforms require two sets of expertise, monitoring, and governance
- Higher initial investment: dual-platform engineering and integration costs exceed single-platform approach
- Governance gap at LangGraph layer: must build observability, audit trails, and compliance controls from scratch (LangSmith helps but isn't insurance-grade governance)
- Organizational challenge: teams must understand which workflows belong where — boundary decisions can be contentious
- LangGraph's 1.3-1.8x token overhead and framework complexity add engineering cost vs direct API calls

## Risk Profile

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Integration complexity between layers exceeds estimates | Medium | High | Start with simple A2A delegation pattern; expand gradually; dedicated integration team |
| Governance gap at LangGraph layer creates compliance exposure | Medium | High | Integrate LangSmith + add insurance-specific audit layer (e.g., Prefactor); design audit schema before building agents |
| Talent acquisition for LangGraph engineering | Medium | Medium | Partner with LangChain consulting ecosystem; upskill existing Python team; consider LangGraph Platform managed hosting |
| Boundary disputes (which workflow goes where) | Low-Medium | Medium | Clear architectural decision framework: if >3 non-Salesforce systems, use LangGraph layer; if customer-facing with CRM context, use Agentforce |

## Evidence Basis

- LangGraph production deployments at LinkedIn, Uber, Replit demonstrate enterprise scalability (research/open-frameworks.md)
- AWS insurance claims sample uses LangGraph state machines on EKS for cross-system orchestration (research/open-frameworks.md)
- Hybrid LangGraph+CrewAI pattern documented as common enterprise architecture (research/open-frameworks.md)
- Vertex AI Agent Engine hosts agents from any framework; MCP/A2A enable cross-platform (research/hyperscaler-agents.md)
- Insurance underwriting requires orchestration across 12+ applications (research/insurance-use-cases.md)
- Agentforce cross-system requires MuleSoft for every connection; LangGraph accesses APIs directly (research/cross-system-orchestration.md)

## Dependencies

- Prudential must have or build Python/LangGraph engineering capability (or outsource)
- Cloud infrastructure (Kubernetes) must be available for LangGraph deployment
- Core insurance systems must expose APIs (REST/GraphQL) accessible from cloud infrastructure
- MCP/A2A standards must remain stable and interoperable (current trajectory supports this)
- Organizational governance framework must span both platforms with unified audit trail

---
tool: concatenate_files
date: 2026-05-16
parts:
  - proposals/plan.md
  - proposals/proposal-A.md
  - proposals/proposal-B.md
  - proposals/proposal-C.md
---

# Proposal Plan: Is Salesforce Agentforce Best-in-Class for Agentic AI?

**Problem**: H3 — Salesforce Agentforce is NOT Best-in-Class for Agentic AI
**Date**: 2026-05-16
**Complexity**: COMPLEX

## Evidence Synthesis

| Finding | Confidence | Key Evidence | Implications |
|---------|-----------|--------------|--------------|
| Agentforce has evolved beyond CRM-only into credible enterprise agent platform | High | Agent Script (GA Feb 2026), MCP/A2A support, MuleSoft Agent Fabric, "beyond CRM" engineering | Initial hypothesis that Agentforce is CRM-bounded is partially refuted |
| LangGraph offers superior architectural flexibility for complex cross-system workflows | High | Graph-based state machines, 10K+ concurrent agents, production at LinkedIn/Uber, AWS insurance sample | For bespoke insurance orchestration, open frameworks provide more control |
| All platforms are early; no proven production track record specifically in insurance agentic workflows | High | 88% of agent projects fail pre-production; Gartner "Peak of Inflated Expectations"; market at $15B growing to $753B | Platform choice matters less than execution capability and organizational readiness |
| Agentforce excels at speed-to-value for CRM-adjacent use cases | High | 16x faster delivery (Valoir); 4-6 week go-live; pre-built skills; low-code Agent Builder | For customer service and sales workflows, Agentforce has clear advantage |
| Cross-system orchestration requires MuleSoft investment on Agentforce | High | Every non-Salesforce system needs MuleSoft/MCP intermediation; no native PAS/claims connectors | Total cost includes MuleSoft; comparison with direct API access in LangGraph/Azure matters |
| MCP and A2A protocols are enabling multi-vendor architectures | Medium | All major platforms support MCP; A2A transferred to Linux Foundation; hybrid deployments emerging | Lock-in risk is decreasing as interoperability standards mature |

## Surprising Findings

- **Agentforce is less CRM-bounded than expected**: Salesforce Engineering explicitly designed AgentScript/AgentGraph as generic primitives not tied to CRM objects. The "beyond CRM" narrative has architectural substance, not just marketing.
- **Open frameworks may be LESS production-ready than assumed**: 88% of agent projects fail pre-production; LangGraph requires assembly of governance/observability from scratch. The "flexibility" advantage comes with high operational overhead.
- **The market is converging faster than expected on interoperability**: MCP and A2A standards mean platform lock-in risk is lower than 12 months ago. Choosing Agentforce doesn't preclude adding LangGraph agents later via A2A.
- **Insurance-specific agentic implementations are still rare**: Despite case studies (Aviva, Allianz), most proven deployments are in claims triage and customer service — underwriting and complex cross-system orchestration remain aspirational.

## Creative Exploration

### Inversion Applied
- Obvious approach: "Agentforce is CRM-bounded, choose open frameworks for insurance"
- Inverted thinking: What if the CRM IS the right orchestration hub for insurance? Customer interactions trigger claims, policies, and servicing — CRM is the natural entry point.
- Insight: The question isn't whether Agentforce CAN orchestrate cross-system (it can via MuleSoft), but whether CRM-centric orchestration is the RIGHT architectural pattern for Prudential's specific workflows.

### Analogies Considered
- **Salesforce + MuleSoft ≈ Apple (integrated ecosystem)**: Optimized for users who stay within boundaries; requires adapters for external systems
- **LangGraph ≈ Linux/Kubernetes (open infrastructure)**: Maximum flexibility; requires engineering investment to operationalize
- **Hybrid approach ≈ Best-of-breed enterprise architecture**: Use each platform where it excels, connected via standards (MCP/A2A)
- Applicable insight: Most successful enterprises don't choose ONE platform for all use cases — they architect layers with clear responsibilities

### First Principles Applied
- Underlying need: Prudential needs autonomous agents that orchestrate insurance workflows (claims, underwriting, servicing) across multiple systems
- If starting from scratch: You'd build orchestration where the complexity lives — not necessarily where the customer conversation starts
- Key assumption to challenge: "The agent platform must be the same as the CRM platform" — this is only true if orchestration complexity lives in the CRM layer

## Proposal Directions

### A. Agentforce as Competitive Platform (Qualified Endorsement)

- **File**: proposals/proposal-A.md
- **Category**: Conservative
- **Strategic Direction**: Agentforce is competitive (not inferior) for Prudential's agentic AI needs, particularly for customer-facing and CRM-adjacent workflows. Recommend Agentforce as primary platform with MuleSoft investment for cross-system reach, acknowledging it requires integration work but delivers faster time-to-value than DIY alternatives.
- **What Makes It Distinct**: Accepts Agentforce as the primary platform choice, arguing that speed-to-value and ecosystem integration outweigh architectural purism
- **Key Thesis**: For an insurer already on Salesforce, the total cost of building equivalent governance, security, and deployment infrastructure on open frameworks exceeds MuleSoft integration costs. Agentforce is not best-in-class on every dimension, but it's the best RISK-ADJUSTED choice.
- **Source Files**: research/agentforce-capabilities.md, research/cross-system-orchestration.md
- **Shared Sources**: research/insurance-use-cases.md, research/market-maturity.md, validation.md
- **Key Evidence**: Valoir 16x faster delivery; Agent Script hybrid reasoning GA; MuleSoft Agent Fabric with MCP/A2A; 4-6 week go-live vs 1 year DIY; 88% of agent projects fail (platform support matters)

### B. Layered Architecture: Agentforce for CRM + Open Framework for Core Insurance

- **File**: proposals/proposal-B.md
- **Category**: Moderate / Unconventional
- **Strategic Direction**: Agentforce is NOT best-in-class for complex cross-system insurance workflows (underwriting, multi-system claims orchestration), but IS best-in-class for customer interaction. Recommend a layered architecture: Agentforce as the customer-facing orchestration layer connected via MCP/A2A to a LangGraph or cloud-native agent layer that handles deep insurance workflow orchestration where the real complexity lives.
- **What Makes It Distinct**: Rejects the binary choice and proposes a multi-platform architecture with clear responsibility boundaries based on where complexity sits
- **Key Thesis**: Insurance workflow complexity (underwriting across 12 systems, cross-system claims adjudication) is fundamentally different from customer conversation orchestration. Using a single platform for both creates either CRM over-reach or unnecessary complexity. Split by architectural fitness.
- **Source Files**: research/open-frameworks.md, research/cross-system-orchestration.md, research/hyperscaler-agents.md
- **Shared Sources**: research/insurance-use-cases.md, research/market-maturity.md, validation.md
- **Key Evidence**: AWS sample insurance claims on LangGraph/EKS; underwriters spending 40% time switching 12 apps; MCP/A2A enabling multi-vendor; hybrid pattern (LangGraph supervisor + domain agents) is enterprise norm; Agent Engine hosts agents from ANY framework

### C. Platform-Agnostic Agent Architecture (Standards-First)

- **File**: proposals/proposal-C.md
- **Category**: Bold / Unconventional
- **Strategic Direction**: In a market at "Peak of Inflated Expectations" with a Trough expected in 2027-2028, premature platform commitment is the primary risk. Recommend building on open standards (MCP, A2A) with a platform-agnostic orchestration layer that allows Prudential to use Agentforce, Azure, or open frameworks interchangeably based on use case — maximizing optionality while the market matures.
- **What Makes It Distinct**: Reframes the question from "which platform is best?" to "how do we avoid being locked into any platform while the market is immature?"
- **Key Thesis**: With 88% failure rate, Gartner predicting a Trough in 2027-2028, and interoperability standards maturing rapidly, the biggest risk isn't choosing the wrong platform — it's making an irrevocable choice too early. Build for portability now; commit to a primary platform when the market stabilizes.
- **Source Files**: research/market-maturity.md, research/hyperscaler-agents.md, research/open-frameworks.md
- **Shared Sources**: research/insurance-use-cases.md, research/cross-system-orchestration.md, validation.md
- **Key Evidence**: Gartner Trough 2027-2028; MCP transferred to Linux Foundation; A2A as open standard; all platforms converging on same protocols; IDC "window measured in quarters"; 43% of orgs data not ready (readiness > platform choice)

## Diversity Check

| Direction | Category | Core Capability | Key Risk |
|-----------|----------|-----------------|----------|
| A | Conservative | Salesforce ecosystem leverage + MuleSoft integration | Over-investment if Agentforce doesn't deliver on "beyond CRM" promise |
| B | Moderate/Unconventional | Multi-platform engineering + standards integration | Operational complexity of running two agent platforms |
| C | Bold | Standards-based architecture + organizational readiness | Delayed time-to-value while building abstraction layer |

**Diversity verdict**: Directions are genuinely different — A commits to Agentforce, B splits responsibility by workflow type, C defers platform commitment in favor of portability. Each requires different capabilities (A: MuleSoft expertise; B: multi-platform engineering; C: standards architecture + patience). Each makes a different bet about where value and risk lie.


# Solution A: Agentforce as Competitive Platform (Qualified Endorsement)

**Category**: Conservative
**Strategic Direction**: Agentforce is competitive — not inferior — for Prudential's agentic AI needs. For an insurer already invested in the Salesforce ecosystem, the total cost of replicating Agentforce's governance, security, observability, and deployment infrastructure on open frameworks exceeds the MuleSoft investment required for cross-system reach.

## Rationale

The hypothesis that Agentforce is CRM-bounded and inadequate for insurance workflows is partially refuted by architectural evidence. Salesforce Engineering explicitly designed AgentScript and AgentGraph as generic orchestration primitives not tied to CRM objects, with Data 360 serving as a system of context that harmonizes data from inside and outside CRM. The February 2026 GA of hybrid reasoning — separating deterministic execution from LLM reasoning — addresses the most significant architectural concern: that Agentforce relied entirely on probabilistic LLM decision-making for every step (research/agentforce-capabilities.md).

The speed-to-value advantage is substantial and evidence-based. Valoir's independent analysis found Agentforce enables delivery 16x faster than DIY approaches with 75% accuracy improvement. Customers go live in 4-6 weeks versus up to one year for custom agent implementations. Given that 88% of AI agent projects never reach production — primarily due to organizational and governance failures rather than technology limitations — a platform that provides built-in governance (Einstein Trust Layer), observability (Command Center with OpenTelemetry), and testing (Testing Center with AI-generated test cases) materially reduces deployment risk (research/market-maturity.md).

Cross-system reach is real but requires MuleSoft investment. The MuleSoft Agent Fabric provides a unified layer for agent discovery, orchestration, identity propagation, and governance across vendors. The MCP Connector transforms any API into an agent-ready asset in "a few clicks," and pre-built connectors exist for every major ERP. For Prudential's insurance workflows — claims, policy servicing, underwriting — MuleSoft Process APIs can encapsulate the orchestration logic so agents don't need to understand backend complexity (research/cross-system-orchestration.md).

## Core Recommendations

1. **Adopt Agentforce as primary agentic AI platform**: Leverage existing Salesforce investment, Einstein Trust Layer, and Data Cloud integration. Start with customer-facing use cases (claims FNOL, policy servicing, proactive outreach) where CRM-native context provides maximum advantage.

2. **Invest in MuleSoft Agent Fabric for cross-system reach**: Build MCP-compliant wrappers around core insurance systems (PAS, claims engine, underwriting). Use Process APIs to abstract backend complexity. Budget for 3-4 months of integration engineering per major system.

3. **Deploy Agent Script for insurance-specific reasoning**: Use hybrid reasoning architecture (deterministic + LLM) for regulated workflows where specific steps must follow policy-defined paths. Claims adjudication and compliance checks benefit from Path A (deterministic) with targeted LLM reasoning only where judgment is needed.

## Work Packages

- **WP1: CRM-adjacent pilot (Weeks 1-6)** — Deploy Agentforce for claims FNOL intake and customer service, leveraging pre-built skills and existing CRM data. Target 4-6 week go-live per Salesforce benchmarks.
- **WP2: MuleSoft integration layer (Months 2-5)** — Build MCP-compliant wrappers for PAS, claims engine, and billing system. Establish API governance via MuleSoft Flex Gateway.
- **WP3: Complex workflow deployment (Months 4-8)** — Implement Agent Script-based claims adjudication with hybrid reasoning. Deploy proactive servicing agents (use case 9) with cross-system data access.

## Resource Requirements

- **Investment**: Medium-High — MuleSoft licensing + integration engineering ($500K-$800K first year including licenses and implementation)
- **Capabilities needed**: Salesforce architects with Agent Script experience; MuleSoft integration developers; insurance domain experts for guardrail design
- **Timeline**: 8-12 months to full cross-system capability; 4-6 weeks for first production use case

## Pros

- Fastest time-to-value: 4-6 weeks to first production agent (vs 6-12 months for open frameworks)
- Built-in enterprise governance: Einstein Trust Layer, Command Center, Testing Center reduce compliance risk
- Leverages existing Salesforce investment and organizational knowledge
- Vendor support and defined escalation paths reduce operational risk
- 50% latency reduction and automatic model failover demonstrate active platform improvement

## Cons

- MuleSoft dependency creates additional licensing cost and integration complexity for every non-Salesforce system
- Vendor lock-in: orchestration brain lives in Salesforce; switching costs are high once committed
- Agent Script (hybrid reasoning) only GA since February 2026 — limited production track record for complex insurance workflows
- Topic-action-guardrail abstraction may not naturally fit deep actuarial or multi-system underwriting reasoning
- Agentforce 3 announced June 2025 but some features (Command Center GA) still rolling out

## Risk Profile

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| MuleSoft integration exceeds budget/timeline | Medium | High | Phased rollout; start with highest-value connections; use pre-built connectors where available |
| Agentforce reasoning insufficient for complex underwriting | Medium | Medium | Supplement with external reasoning agents via A2A protocol; keep option for specialized models |
| Platform lock-in limits future flexibility | Low-Medium | High | Build on MCP/A2A standards; maintain abstraction layer at MuleSoft level; architectural decision reversible at integration layer |
| Salesforce pricing increases reduce ROI | Low | Medium | Multi-year licensing agreements; document value metrics to justify investment |

## Evidence Basis

- Agentforce hybrid reasoning architecture removes purely probabilistic dependency (research/agentforce-capabilities.md)
- Valoir: 16x faster delivery, 75% accuracy increase vs DIY (research/agentforce-capabilities.md)
- MuleSoft Agent Fabric with MCP/A2A provides credible cross-system story (research/cross-system-orchestration.md)
- 88% failure rate in agent projects argues for platform support over DIY (research/market-maturity.md)
- Aviva claims automation saved £60M; multi-agent insurance architectures are proven patterns (research/insurance-use-cases.md)

## Dependencies

- Prudential's existing Salesforce investment must be substantial enough to justify platform commitment
- MuleSoft licensing and implementation capacity must be budgeted alongside Agentforce
- Core insurance systems (PAS, claims) must be API-accessible or adaptable to MCP wrapping
- Organizational readiness for agentic workflows (data quality, governance frameworks, change management)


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


# Solution C: Platform-Agnostic Agent Architecture (Standards-First)

**Category**: Bold / Unconventional
**Strategic Direction**: In a market at "Peak of Inflated Expectations" with a Trough expected in 2027-2028, premature platform commitment is the primary strategic risk. Prudential should build a standards-based agentic architecture (MCP/A2A) that maximizes optionality — using Agentforce, Azure, or open frameworks interchangeably per use case — while investing primarily in data readiness, governance, and organizational capability.

## Rationale

The evidence overwhelmingly shows that agentic AI platform choice matters less than execution capability and organizational readiness. ServiceNow's 2025 Enterprise AI Maturity Index found global maturity scores actually dropped year-over-year (from 44 to 35), with fewer than 1% of organizations scoring above 50/100. Only 43% of organizations report their data is ready for AI. Meanwhile, 88% of agent projects fail to reach production — not because of technology limitations but because organizations attempt capabilities their infrastructure, governance, and culture cannot support (research/market-maturity.md).

Gartner positions agentic AI at the Peak of Inflated Expectations with a Trough of Disillusionment expected in 2027-2028 and Plateau of Productivity not until 2030+. The market will undergo significant shakeout: today's platform leaders may not be 2028's leaders. All platforms (Agentforce GA October 2024, Azure Agent Service GA May 2025, Vertex ADK April 2025, LangGraph 1.0 October 2025) are less than 2 years old in production. Making irrevocable architectural commitments to any of them is a category error — like choosing between early cloud platforms in 2008 (research/market-maturity.md).

The saving grace is that interoperability standards have matured faster than expected. MCP (Model Context Protocol) originated from Anthropic but is now supported by all major platforms including Salesforce, Azure, and Google. A2A (Agent-to-Agent) has been transferred to the Linux Foundation as an open standard. This means the integration tax for multi-vendor architectures is declining rapidly. An organization that builds on MCP/A2A abstractions today can swap underlying platforms without re-engineering (research/hyperscaler-agents.md, research/cross-system-orchestration.md).

The counterintuitive insight: instead of asking "which platform is best for agentic AI?", Prudential should ask "what organizational capabilities must we build regardless of platform?" The answer — data readiness, governance frameworks, API-accessible core systems, agent-literate workforce — is platform-independent and compounds in value regardless of which vendor ultimately dominates.

## Core Recommendations

1. **Invest in platform-independent foundations first**: Data readiness (Data Cloud / data mesh), API-first core systems (MCP-compliant wrappers for PAS, claims, billing), governance framework (audit trails, human oversight rules, compliance controls), and organizational capability (agent design skills, prompt engineering, workflow architecture).

2. **Build an MCP/A2A abstraction layer**: Create a thin orchestration layer that exposes all insurance systems as MCP servers and enables any agent platform to access them. This layer is the strategic asset — not any individual agent platform. Implement using MuleSoft (if keeping Salesforce) or API gateway + custom MCP servers (if platform-agnostic).

3. **Run bounded experiments on multiple platforms simultaneously**: Deploy simple agents on Agentforce (customer service), Azure (document processing), and LangGraph (claims orchestration prototype) — all connecting to the same MCP/A2A layer. Compare performance, cost, governance quality, and team velocity. Make platform consolidation decisions in 12-18 months based on real data.

## Work Packages

- **WP1: Data and API readiness (Months 1-4)** — Wrap core insurance systems as MCP servers. Establish data quality baselines. Build API catalog. This is prerequisite regardless of platform choice.
- **WP2: Governance framework (Months 2-5)** — Define human oversight rules, audit trail requirements, and compliance controls that apply across any agent platform. Implement unified observability (OpenTelemetry) that spans platforms.
- **WP3: Multi-platform experimentation (Months 3-8)** — Run parallel bounded pilots: Agentforce for FNOL, Azure for document intelligence, LangGraph for claims orchestration. Same MCP/A2A layer, different agent platforms. Measure cost, velocity, quality.
- **WP4: Platform consolidation decision (Month 12-18)** — Based on pilot data, organizational learning, and market evolution, decide primary platform. Consolidate where warranted; maintain multi-vendor where justified.

## Resource Requirements

- **Investment**: Medium initially, scaling based on decisions — ($400K-$600K for foundation + experimentation; platform investment deferred until consolidation decision)
- **Capabilities needed**: API/integration architects (MCP layer); data engineering; governance/compliance specialists; small teams on each agent platform for experimentation
- **Timeline**: 4-5 months to foundations; 8-12 months of experimentation; platform decision at 12-18 months

## Pros

- Maximum strategic optionality: no irrevocable platform commitment during peak hype
- Foundation investments (data readiness, API layer, governance) compound value regardless of platform choice
- Avoids the 88% failure trap: builds organizational capability before scaling agent deployment
- Multi-vendor experimentation generates real comparative data instead of relying on vendor claims
- Aligned with Gartner recommendation: "Experimental Phase — pilot in low-risk scenarios; Governance First"
- MCP/A2A abstraction layer becomes reusable strategic asset

## Cons

- Delayed time-to-value: foundations-first approach means production agents arrive later (3-4 months vs 4-6 weeks for Agentforce-first)
- Organizational patience required: leadership must accept experimentation period without clear platform direction
- Multi-platform experimentation costs more short-term than single-platform commitment (though less than failed single-platform project)
- Risk of "analysis paralysis": deferring decisions indefinitely while competitors move
- MCP/A2A standards still evolving: abstraction layer may need rework as standards mature

## Risk Profile

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Delayed time-to-value frustrates leadership | Medium-High | Medium | Deliver customer-facing quick win (Agentforce FNOL) within 6 weeks while building foundations in parallel |
| Experimentation period extends indefinitely without decision | Medium | High | Hard deadline at Month 18 for platform consolidation; define upfront decision criteria and evaluation metrics |
| Competitors commit to platforms and gain first-mover advantage | Low-Medium | Medium | First-mover advantage is weak in immature markets; organizational readiness beats platform selection |
| MCP/A2A standards change significantly | Low | Medium | Build thin abstraction layer; keep MCP server implementations simple and replaceable |

## Why This Might Work

**Inspiration/Origin**: Enterprise cloud strategy in 2010-2015. Organizations that committed 100% to early cloud vendors (e.g., Rackspace) often had to re-platform. Those that built cloud-agnostic layers (containers, APIs) transitioned smoothly as the market consolidated. Agentic AI in 2026 is at a similar maturity stage.

**The Unconventional Bet**: The conventional wisdom says "pick a platform and commit." This challenges that by arguing: in a market where 88% of projects fail and the technology is <2 years old, the biggest risk isn't picking the wrong platform — it's making ANY irrevocable choice. The organizations that win will be those with the strongest foundations (data, governance, APIs), not those with the earliest platform commitment.

**Unique Upside**: Only this approach provides genuine comparative data across platforms. Only this approach builds platform-independent foundations that retain full value regardless of market evolution. Only this approach aligns with Gartner's maturity roadmap (experiment → integrate → orchestrate → autonomize) without skipping stages.

## Evidence Basis

- Gartner: Peak of Inflated Expectations with Trough 2027-2028; recommends experimental phase with governance first (research/market-maturity.md)
- 88% of agent projects fail pre-production due to organizational readiness, not technology (research/market-maturity.md)
- Only 43% of organizations report data readiness for AI (research/market-maturity.md)
- MCP transferred to ecosystem-wide standard; A2A to Linux Foundation — interoperability is maturing (research/hyperscaler-agents.md)
- All platforms <2 years in GA; no proven insurance-specific production track record for complex workflows (research/market-maturity.md)
- IDC: "window for building maturity measured in quarters, not years" — but maturity ≠ platform commitment (research/market-maturity.md)

## Dependencies

- Leadership willingness to accept experimentation period without immediate full-scale platform decision
- Budget flexibility to run small teams on multiple platforms simultaneously
- Core insurance systems must be (or become) API-accessible for MCP wrapping
- Organization must avoid defaulting to single platform out of convenience during experimentation
- Market must continue trend toward interoperability standards (high confidence given Linux Foundation A2A)

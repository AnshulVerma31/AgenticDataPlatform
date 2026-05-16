---
format: proposals
problem: agentic-ai
complexity: COMPLEX
total_proposals: 3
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

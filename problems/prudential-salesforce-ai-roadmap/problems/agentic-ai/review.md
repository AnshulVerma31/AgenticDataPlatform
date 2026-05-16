# Proposal Review

**Date**: 2026-05-16
**Reviewer**: Proposal Reviewer

## Selected Approach: Solution B (Layered Architecture) with Elements from C

**Recommendation**: Adopt a layered architecture where Agentforce handles customer-facing interactions and a cloud-native/open framework layer handles complex cross-system insurance orchestration, connected via MCP/A2A. Incorporate Solution C's emphasis on foundations-first (data readiness, governance) and experimentation before full commitment.

**Why it survives scrutiny**: Solution B correctly identifies that customer conversation orchestration and cross-system insurance workflow orchestration are architecturally distinct problems optimizing differently. The evidence supports this split — LangGraph's production deployments at enterprise scale (LinkedIn, Uber), the AWS insurance claims sample on EKS, and the documented pattern of hybrid architectures (LangGraph supervisor + specialized workers) all validate the approach. The MCP/A2A bridge is technically credible given all platforms now support these standards. Solution C's foundations-first emphasis provides the discipline to avoid the 88% failure rate.

## Stress Test Results

### Solution A: Agentforce as Competitive Platform

**Verdict**: WEAK — viable for limited scope but insufficient for the full problem

**Survives**: Speed-to-value argument is strong (4-6 weeks for first agent). The 88% failure rate argument for platform support is legitimate. Einstein Trust Layer and built-in governance are genuine advantages for compliance-heavy insurance.

**Weaknesses Found**:
- **MuleSoft cost hand-waving**: States "$500K-$800K first year" but provides no basis for this estimate. For an insurer with 5-10 core systems needing MCP wrapping, MuleSoft licensing alone could exceed this before implementation costs. The "few clicks" MCP Connector claim applies to simple API passthrough, not complex insurance system integration.
- **"Competitive" verdict is too generous**: The evidence shows Agentforce excels at CRM-adjacent workflows but the problem.md core question asks about "insurance workflows that span multiple systems." For the hardest use cases (multi-system underwriting, cross-system claims adjudication), Agentforce requires significant additional investment (MuleSoft) to match what open frameworks do natively.
- **Agent Script maturity risk understated**: GA February 2026 means <4 months in production. Calling this "limited production track record" buries the real risk — there are essentially NO documented insurance deployments using Agent Script hybrid reasoning.
- **Lock-in risk dismissed too quickly**: "Architectural decision reversible at integration layer" is optimistic. Once 50+ workflows are built on Agentforce topics/actions/guardrails, switching costs are substantial.

**Unaddressed Risks**:
- What happens when MuleSoft integration for a legacy mainframe-based PAS takes 6-9 months instead of "3-4 months per major system"?
- If Salesforce increases MuleSoft pricing (they have a history of aggressive price increases), what's the ROI impact?

### Solution B: Layered Architecture

**Verdict**: SELECTED (with modifications)

**Survives**: Architectural logic is sound — the distinction between customer-facing orchestration and core insurance orchestration is well-supported by evidence. LangGraph's demonstrated scalability (10K+ concurrent interactions) and the AWS insurance claims reference architecture validate the approach. MCP/A2A as bridge protocol is technically credible.

**Weaknesses Found**:
- **Cost estimate needs tightening**: "$800K-$1.2M first year" is a 50% range — too wide for a recommendation. Need to decompose into components (Salesforce licensing, cloud infrastructure, engineering headcount, LangGraph Platform vs self-hosted).
- **Governance gap is the real risk**: LangGraph has LangSmith for observability but nothing approaching insurance-grade audit trails. The proposal mentions Prefactor but doesn't assess whether it's production-ready or what it costs.
- **Talent risk underexplored**: LangGraph engineers are scarce. "Partner with LangChain consulting ecosystem" is vague. What's the actual market for enterprise LangGraph talent?
- **Boundary decision framework too simplistic**: "If >3 non-Salesforce systems, use LangGraph layer" — many claims workflows touch 3+ systems but are still relatively simple (FNOL → create record → notify → schedule). Complexity isn't just about system count.

**Unaddressed Risks**:
- Integration testing across two agent platforms is substantially harder than single-platform testing. How do you test end-to-end flows that span Agentforce and LangGraph?
- What happens when a customer conversation requires deep cross-system reasoning? Does the Agentforce agent hand off mid-conversation to LangGraph, or does it wait for a response? Latency implications?

### Solution C: Platform-Agnostic Architecture

**Verdict**: WEAK as standalone — strong elements to incorporate

**Survives**: The Gartner timing argument is well-evidenced. The foundations-first approach (data readiness, governance, API layer) is genuinely valuable regardless of platform choice. The cloud analogy (2010 platform choices vs 2026 agent platform choices) is instructive.

**Weaknesses Found**:
- **Delayed value is a real cost**: In a competitive insurance market, waiting 12-18 months to make platform decisions while competitors deploy agents is a strategic risk. The proposal dismisses first-mover advantage ("weak in immature markets") without evidence specific to insurance.
- **"Run experiments on multiple platforms simultaneously" sounds elegant, creates organizational confusion**: Three teams building on three platforms creates skill fragmentation, governance inconsistency, and management overhead. In practice, this often results in three half-baked implementations rather than one good one.
- **Lower investment estimate is misleading**: "$400K-$600K for foundation + experimentation" excludes the platform investment that eventually follows. Total cost over 24 months likely exceeds Solution B.
- **Leadership patience assumption is heroic**: In most enterprises, CIOs have 12-18 month windows to show AI results. "We're building foundations" doesn't satisfy board-level AI expectations in 2026.

**Unaddressed Risks**:
- If market consolidation doesn't happen by 2028 (possible — it didn't happen quickly in cloud either), when do you actually commit? Perpetual optionality is itself a cost.

## Key Risks (Selected Approach — Modified Solution B)

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| LangGraph governance gap creates compliance exposure | Medium | High | Establish insurance-specific audit layer from Day 1; evaluate Prefactor or build custom on OpenTelemetry; require audit trail parity with Agentforce before production |
| Integration latency between layers degrades user experience | Medium | Medium | Design async delegation patterns; pre-compute where possible; establish SLA targets per cross-platform interaction |
| LangGraph talent scarcity delays core orchestration layer | Medium | Medium | Consider LangGraph Platform (managed) to reduce ops burden; identify 2-3 consulting partners with enterprise LangGraph experience before committing |
| Boundary disputes between platforms create organizational friction | Low-Medium | Medium | Refine decision framework beyond system count: use complexity of reasoning + number of decision points + regulatory sensitivity as criteria |

## Acknowledged Weaknesses

- **Dual-platform operations are genuinely more complex** — this is acceptable because the alternative (forcing all insurance orchestration through MuleSoft) creates a different and potentially more expensive complexity
- **Cost estimate needs refinement** — but the architectural logic is sound regardless of exact numbers; implementer should decompose costs in detail
- **LangGraph production track record in insurance specifically is thin** — but the AWS reference architecture and enterprise deployments in adjacent domains (financial services) provide reasonable confidence

## Implementation Guidance

1. **Start with Agentforce quick win (Week 1-6)**: Deploy FNOL or customer service agent to demonstrate value immediately while building the deeper architecture. This addresses the "delayed value" concern.
2. **Build governance framework BEFORE LangGraph production deployment**: Insurance audit trail requirements are non-negotiable; don't launch core orchestration without equivalent governance to Agentforce.
3. **Define the boundary clearly**: Customer interaction ownership = Agentforce. Multi-system workflow orchestration with 3+ decision points requiring domain reasoning = LangGraph layer. Simple system integrations (read/write single external system) = Agentforce via MuleSoft.
4. **Invest in MCP/A2A layer as the strategic asset**: This is what enables future flexibility. The integration layer is more valuable long-term than either individual platform.
5. **Plan for cost decomposition**: Implementer must provide specific cost breakdown — Salesforce licensing, MuleSoft licensing, cloud infrastructure, headcount — not ranges.

## Open Items

- What is Prudential's current Salesforce/MuleSoft licensing situation? Existing investment affects ROI calculation significantly.
- Which specific core insurance systems need MCP wrapping? Mainframe-based or modern API-accessible?
- What is Prudential's cloud platform? The LangGraph layer deploys best on existing K8s infrastructure.
- Are there regulatory requirements that mandate specific data residency or vendor security certifications?
- What is the current engineering team's Python/LangGraph readiness?

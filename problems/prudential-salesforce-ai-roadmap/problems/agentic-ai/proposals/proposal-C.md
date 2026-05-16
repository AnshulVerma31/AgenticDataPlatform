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

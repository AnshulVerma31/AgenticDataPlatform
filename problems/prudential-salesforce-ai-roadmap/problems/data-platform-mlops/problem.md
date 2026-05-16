# H2: Architecture Visualization — Making Data Platform Topology Tangible

**Parent**: `prudential-salesforce-ai-roadmap/problem.md`

## Context

Board-level audiences grasp platform decisions when they can SEE the architecture as a living system — with data flowing, agents operating, and platform boundaries clearly delineated. Traditional architecture diagrams (static boxes and arrows) fail to convey the dynamic, agent-driven nature of modern data platform operations.

This sub-problem addresses how to create visual representations of the data platform architecture that make the "new way of data platform operations" immediately comprehensible — showing agents as first-class operational entities within a lakehouse/data mesh topology, with clear platform boundaries between Salesforce and open-stack components.

Previous research on Data Cloud vs. Databricks/Fabric provides the technical capability baseline. This sub-problem extends that by asking: how do you make the ARCHITECTURE itself visually alive and the platform boundaries self-evident?

## Core Question

How should the data platform architecture (lakehouse, agents, governance, MLOps) be visualized to make the operational model tangible — showing autonomous agents as the operating layer, data flowing through platform components, and the boundary between Salesforce and open-stack clearly delineated?

## Scope

**In Scope**:
- Animated/interactive architecture diagrams showing data flow through lakehouse layers
- "Control plane" visualization showing agents operating across the data platform
- Platform boundary visualization — what lives in Salesforce vs. Databricks vs. Azure
- Agent-as-operator visualization — showing agents monitoring, maintaining, and evolving the platform
- Tools and technologies for architecture animation (D2, Mermaid live, React, Observable)
- DataOps control plane examples (Monte Carlo, Atlan, Databricks workflows)

**Out of Scope**:
- Individual agent behavior visualization (covered by H1/agentic-ai)
- Audience-specific narrative framing (covered by H3/customer-engagement)
- Head-to-head platform execution comparison (covered by H4/generative-ai)
- Failure handling and reliability proofs (covered by H5/predictive-analytics)

## Success Criteria

- [ ] Designed an animated architecture visualization showing the "new way" of agent-driven data operations
- [ ] Created a control-plane concept showing agents as first-class operational entities
- [ ] Defined clear visual language for platform boundaries (Salesforce domain vs. open-stack domain)
- [ ] Identified tools and technologies for creating interactive/animated architecture visualizations
- [ ] Validated that the visualization makes the platform recommendation self-evident (not just decorative)

## Sub-Hypotheses to Test

### H2.1: Animated architecture diagrams (data flowing through layers) are more persuasive than static slides
- **Test**: Compare board comprehension and decision confidence after animated vs. static architecture presentations
- **Data needed**: Architecture animation tools; best practices from technology strategy presentations; insurance data architecture patterns

### H2.2: A "control plane" visualization showing agents operating across the platform conveys the new operational model
- **Test**: Design a control-plane UI concept; test whether it communicates "agents run the platform" clearly
- **Data needed**: DataOps control plane examples; agent monitoring UIs; operational dashboard design patterns

### H2.3: Platform boundary visualization eliminates ambiguity that prose recommendations cannot
- **Test**: Create a visual platform map with boundaries, data flows, and agent jurisdictions; compare to prose for decision clarity
- **Data needed**: Current architecture patterns; integration points; visual design for boundary clarity

## Research Priorities

| Priority | Question | Why It Matters |
|----------|----------|----------------|
| Must | What tools create animated/interactive data architecture diagrams suitable for executive presentations? | The medium determines demo quality |
| Must | What does an "agent control plane" look like for data platform operations? | This IS the "new way" — must be visualizable |
| Should | How should platform boundaries (Salesforce vs. Databricks vs. Azure) be visually represented? | Boundary clarity drives platform decisions |
| Should | What existing DataOps observability tools (Monte Carlo, Atlan) can be repurposed for agent visibility? | Leverage existing tools rather than building custom |
| Could | What visual metaphors work best for executive audiences understanding data architecture? | Communication effectiveness |

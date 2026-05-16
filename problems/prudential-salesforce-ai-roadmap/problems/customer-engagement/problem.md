# H3: Audience-Specific Visual Narrative — Board vs. CTO vs. Engineering

**Parent**: `prudential-salesforce-ai-roadmap/problem.md`

## Context

A single demonstration of agentic data engineering will not serve all audiences. The board needs to see business impact and cost avoidance; the CTO needs governance, compliance, and architectural coherence; engineering needs developer experience, extensibility, and debugging capability. Each audience requires a different visual narrative — same underlying technology, different framing, emphasis, and detail level.

This sub-problem addresses how to design audience-specific demonstration tracks that make the agentic data platform story compelling for each stakeholder group, using the appropriate visual language, metrics, and narrative structure.

Previous research on customer engagement (audience interaction, orchestration) provides context on how to reach different personas. This sub-problem extends that by focusing specifically on demonstration design for board, CTO, and engineering audiences.

## Core Question

How should visual demonstrations of agentic data engineering be tailored for different audiences (board, CTO, engineering) — what narrative structure, visual elements, metrics, and detail level make the platform decision compelling for each group?

## Scope

**In Scope**:
- Board-level demonstration design: 5-minute impact-focused narratives with business metrics
- CTO-level demonstration design: governance, compliance, and architectural coherence through agent-enforced policies
- Engineering-level demonstration design: developer experience, extensibility, debugging, live-coding
- Visual storytelling frameworks for technology decisions
- Metrics and KPIs appropriate for each audience level
- Demo scripting and pacing for executive attention spans

**Out of Scope**:
- Specific agent behavior design (covered by H1/agentic-ai)
- Architecture diagram design (covered by H2/data-platform-mlops)
- Head-to-head platform comparison design (covered by H4/generative-ai)
- Production reliability proofs (covered by H5/predictive-analytics)

## Success Criteria

- [ ] Defined distinct demonstration scripts for board (5 min), CTO (15 min), and engineering (30 min) audiences
- [ ] Identified the visual elements, metrics, and narrative hooks appropriate for each audience
- [ ] Established how business impact (speed, accuracy, cost) is conveyed visually without technical jargon
- [ ] Designed how governance/compliance is demonstrated for CTO audiences through agent-enforced policies
- [ ] Specified how developer experience is showcased for engineering audiences

## Sub-Hypotheses to Test

### H3.1: Board demonstrations must show business outcomes through agent activity, not technical detail
- **Test**: Design a 5-minute demo showing agents processing insurance data with business metrics overlaid; test executive comprehension
- **Data needed**: Board presentation best practices; insurance KPIs affected by data platform choice; visual storytelling frameworks

### H3.2: CTO demonstrations must show governance and compliance through agent-enforced policies
- **Test**: Demonstrate agents enforcing data governance (PII masking, lineage, access control) autonomously; show audit trail generation
- **Data needed**: Insurance regulatory requirements; governance agent patterns; compliance visualization approaches

### H3.3: Engineering demonstrations must show extensibility and developer experience
- **Test**: Live-code an agent modification; show iteration loop; compare DX across platforms (Agentforce vs. LangGraph)
- **Data needed**: Developer experience comparison; IDE integrations; debugging and testing tools for agent development

## Research Priorities

| Priority | Question | Why It Matters |
|----------|----------|----------------|
| Must | What is the optimal structure for a 5-minute board-level technology demonstration? | Board is the decision audience; format matters enormously |
| Must | How do you visually convey governance/compliance to CTO audiences without losing engagement? | CTOs need control assurance; boredom kills buy-in |
| Should | What developer experience differences between Agentforce and open frameworks are most visually striking? | Engineering recommendation requires DX proof |
| Should | What insurance KPIs are most affected by data platform modernization? | Board needs business-outcome framing |
| Could | What demonstration pacing and narrative arcs work for executive attention spans? | Presentation science applied to tech demos |

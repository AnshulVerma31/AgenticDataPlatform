# Hypothesis Tree

## Initial Hypothesis

**A live visual demonstration of autonomous AI agents performing data engineering, DataOps, governance, and model lifecycle tasks — comparing Salesforce (Agentforce + Data Cloud) against Azure/Databricks/OSS in real-time — is the most compelling way to make Prudential's AI platform decision tangible and defensible for board-level audiences. The demonstration should show, not tell, that agentic data engineering on open platforms (Databricks + LangGraph/CrewAI) is materially more capable, observable, and extensible than Salesforce's equivalent — making the platform verdict viscerally obvious.**

This reframes the original assessment problem: instead of a written comparison, the deliverable is a visual proof that autonomous agents can orchestrate data pipelines, quality checks, governance enforcement, model training, and production hardening — and that the platform choice becomes self-evident when you watch them work.

## Prompt Guidance Applied

**Prompt**: "How do I ensure a very visual demonstration of new age agentic data engineering and new way of data platform operations and architecture"

**Influence on structure**: The entire hypothesis tree is reframed around demonstration design rather than platform assessment. Each hypothesis addresses a distinct dimension of making agentic data platform operations visually compelling — from the observable behaviors of autonomous agents, to the architecture visualization, to the audience-specific narrative, to the platform contrast methodology, to the production-readiness proof. The focus is on what makes the difference VISIBLE rather than merely arguable.

## Hypothesis Structure

### H1: Observable Agent Behaviors — Autonomous Data Engineering Tasks

*The most visually compelling demonstrations show AI agents autonomously executing multi-step data engineering tasks (ingestion, transformation, quality, lineage) with real-time observability of reasoning, tool-use, and decision-making.*

#### H1.1: Agent reasoning traces make autonomous data engineering legible to non-technical audiences
- **Test**: Prototype agent workflows with visible chain-of-thought, tool invocations, and decision points; measure comprehension with non-technical observers
- **Data needed**: Agent observability frameworks (LangSmith, Phoenix, Arize); trace visualization patterns; UX research on executive comprehension
- **Priority**: Must — without legible reasoning, agents appear as black boxes regardless of capability

#### H1.2: Live data quality agents that detect, diagnose, and remediate issues autonomously are the highest-impact visual proof
- **Test**: Build a data quality agent demo (anomaly detection → root cause → auto-fix) and compare audience impact vs. static dashboards
- **Data needed**: Data quality agent architectures (Great Expectations + LangGraph vs. Salesforce Data Cloud quality); visual design patterns for agent-driven remediation
- **Priority**: Must — data quality is universally understood and the autonomous remediation is visually dramatic

#### H1.3: Multi-agent orchestration (ingestion agent → transform agent → quality agent → governance agent) demonstrates the "new way" more powerfully than single-agent demos
- **Test**: Compare audience reaction to single-agent vs. multi-agent pipeline demos; assess whether orchestration visualization conveys architectural sophistication
- **Data needed**: Multi-agent frameworks (CrewAI, AutoGen, LangGraph); orchestration visualization tools; insurance data pipeline scenarios
- **Priority**: Should — multi-agent is more impressive but harder to execute cleanly

#### H1.4: Side-by-side execution (traditional pipeline vs. agentic pipeline) on the same data makes the paradigm shift viscerally obvious
- **Test**: Run identical data engineering tasks (schema change handling, data drift response) traditionally vs. with agents; time and narrate both
- **Data needed**: Common data engineering pain points that agents solve dramatically better; timing benchmarks; visual split-screen design
- **Priority**: Should — the contrast is the argument made visual

### H2: Architecture Visualization — Making the Platform Topology Tangible

*Board-level audiences grasp platform decisions when they can see the architecture as a living system — with data flowing, agents operating, and platform boundaries clearly delineated.*

#### H2.1: Animated architecture diagrams (data flowing through lakehouse layers) are more persuasive than static slides
- **Test**: Compare board comprehension and decision confidence after animated vs. static architecture presentations
- **Data needed**: Architecture animation tools (D2, Mermaid live, custom React); best practices from technology strategy presentations; insurance data architecture patterns
- **Priority**: Must — the architecture IS the decision; it must be visually clear

#### H2.2: A "control plane" visualization showing agents operating across the data platform conveys the operational model better than org charts or process flows
- **Test**: Design a control-plane UI mockup showing active agents, their status, assigned tasks, and platform interactions; test comprehension
- **Data needed**: DataOps control plane examples (Monte Carlo, Atlan, Databricks workflows); agent monitoring UIs; insurance operational context
- **Priority**: Must — this is the "new way of data platform operations" made visible

#### H2.3: Platform boundary visualization (what lives in Salesforce vs. Databricks vs. Azure) eliminates the ambiguity that written recommendations cannot
- **Test**: Create a visual platform map with clear boundaries, data flows, and agent jurisdictions; compare to prose-only recommendation for decision clarity
- **Data needed**: Current Prudential-relevant architecture patterns; platform integration points; visual design for boundary clarity
- **Priority**: Should — resolves "where does what live?" for executives

### H3: Audience-Specific Visual Narrative — Board vs. CTO vs. Engineering

*Different audiences need different visual demonstrations — the board needs impact and contrast, the CTO needs architecture and governance, engineering needs observability and extensibility.*

#### H3.1: Board-level demonstrations must show business outcomes (speed, accuracy, cost) through agent activity, not technical detail
- **Test**: Design a 5-minute board demo that shows agents processing insurance claims data end-to-end with business metrics overlaid; test executive comprehension
- **Data needed**: Board presentation best practices for technology decisions; insurance KPIs affected by data platform choice; visual storytelling frameworks
- **Priority**: Must — the board is the decision-making audience; if they don't grasp it, the demo fails

#### H3.2: CTO-level demonstrations must show governance, compliance, and architectural coherence through agent-enforced policies
- **Test**: Demonstrate agents enforcing data governance (PII masking, lineage tracking, access control) autonomously; show audit trail generation
- **Data needed**: Insurance regulatory requirements (SOX, GDPR, state insurance regulations); governance agent patterns; compliance visualization
- **Priority**: Must — CTOs care about control, not just capability

#### H3.3: Engineering-level demonstrations must show extensibility, debugging, and the developer experience of building and modifying agents
- **Test**: Live-code an agent modification (add new tool, change reasoning strategy) and show the iteration loop; compare DX across platforms
- **Data needed**: Developer experience comparison (Agentforce low-code vs. LangGraph/CrewAI code-first); IDE integrations; debugging tools
- **Priority**: Should — engineering buy-in determines implementation success

### H4: Platform Contrast Methodology — Salesforce vs. Open Stack in Visual Terms

*The platform recommendation becomes self-evident when identical tasks are executed on both platforms and the differences in capability, observability, and extensibility are visually apparent.*

#### H4.1: Agentforce's CRM-bounded agent behavior is visually obvious when you attempt cross-system orchestration that open frameworks handle natively
- **Test**: Demonstrate the same cross-system task (policy data → underwriting model → claims system) on Agentforce vs. LangGraph; show where Agentforce hits boundaries
- **Data needed**: Agentforce integration limits; MuleSoft dependency visualization; cross-system agent architectures on open frameworks
- **Priority**: Must — this is the core visual proof that open platforms are superior for data engineering

#### H4.2: Data Cloud's CDP limitations become visible when you show lakehouse operations (schema evolution, time-travel, ML feature stores) that it cannot perform
- **Test**: Demonstrate Delta Lake / Iceberg operations (schema evolution, time-travel queries, feature store management) side-by-side with Data Cloud equivalent (or lack thereof)
- **Data needed**: Data Cloud operation catalog vs. Databricks/Fabric capabilities; visual demonstration of lakehouse-native operations
- **Priority**: Must — makes the "Data Cloud is not a lakehouse" argument visually self-evident

#### H4.3: Cost and performance differences become tangible through real-time execution metrics displayed during comparative demos
- **Test**: Show wall-clock time, compute cost, and data throughput for identical operations on both platforms; display as live dashboards
- **Data needed**: Benchmark scenarios; cost calculators for both platforms; real-time metrics visualization tools
- **Priority**: Should — adds quantitative proof to the qualitative visual argument

### H5: Production Hardening Proof — Demonstrating Enterprise-Grade Agentic Operations

*The demonstration must prove that agentic data engineering is not a prototype toy but a production-ready operational model — with monitoring, failure handling, rollback, and audit trails that satisfy enterprise and regulatory requirements.*

#### H5.1: Agent failure handling and self-healing demonstrations prove production readiness more convincingly than uptime SLAs
- **Test**: Deliberately inject failures (data source unavailable, schema change, quality threshold breach) and show agents detecting, escalating, and recovering autonomously
- **Data needed**: Agent reliability patterns; failure injection frameworks; self-healing data pipeline architectures; insurance operational resilience requirements
- **Priority**: Must — production readiness is the #1 board concern for new technology paradigms

#### H5.2: Audit trail generation by agents (who did what, why, when) satisfies regulatory requirements and is visually inspectable
- **Test**: Show the complete audit trail generated by an agent-executed data pipeline; compare to traditional pipeline audit logs; demonstrate regulatory query response
- **Data needed**: Insurance regulatory audit requirements; agent trace-to-audit-trail patterns; compliance officer UX research
- **Priority**: Must — regulated industry cannot adopt without auditable operations

#### H5.3: Gradual autonomy demonstration (human-in-the-loop → supervised autonomous → fully autonomous) shows a credible adoption path
- **Test**: Demonstrate the same agent operating at three autonomy levels, with clear visual indicators of where human approval is required vs. delegated
- **Data needed**: Human-in-the-loop agent patterns; autonomy level visualization; change management frameworks for AI adoption
- **Priority**: Should — addresses the "how do we get there from here?" question that boards always ask

## MECE Check

| Branch | Mutually Exclusive? | Collectively Exhaustive? |
|--------|---------------------|--------------------------|
| H1 (Agent Behaviors) vs H2 (Architecture Viz) | Yes — H1 is what agents DO; H2 is the SYSTEM they operate within | |
| H3 (Audience Narrative) vs H1-H2 | Yes — H3 is WHO sees it and HOW it's framed; H1-H2 are WHAT is shown | |
| H4 (Platform Contrast) vs H1-H2 | Yes — H4 is the COMPARISON method; H1-H2 are individual demonstrations | |
| H5 (Production Hardening) vs H1-H4 | Yes — H5 addresses ENTERPRISE READINESS; H1-H4 address capability and communication | |
| H1-H5 collectively | | Covers: what to show (H1), how to visualize the system (H2), who to show it to (H3), how to compare platforms (H4), how to prove it's real/ready (H5) |

**Exhaustiveness test**: Any aspect of "visually demonstrating agentic data engineering" falls into one of: the agent behaviors themselves (H1), the architecture they operate in (H2), the audience-tailored narrative (H3), the platform comparison method (H4), or the production-readiness proof (H5). No gaps identified.

## Key Uncertainties

- **H1 (Observable Agent Behaviors)**: Highest uncertainty — whether non-technical audiences can actually comprehend agent reasoning traces, or whether they remain opaque regardless of visualization
- **H4 (Platform Contrast)**: Highest impact if wrong — if the visual side-by-side does NOT clearly favor open platforms, the entire demonstration strategy backfires
- **H5.1 (Failure Handling)**: Critical credibility test — if the demo fails to recover gracefully, it undermines the entire "production-ready" narrative

## Sub-Problems Created

| Hypothesis | Sub-Problem | Path |
|------------|-------------|------|
| H1: Observable Agent Behaviors | How to make autonomous data engineering agents visually legible and compelling | `prudential-salesforce-ai-roadmap/agentic-ai` |
| H2: Architecture Visualization | How to make data platform architecture tangible through living visualizations | `prudential-salesforce-ai-roadmap/data-platform-mlops` |
| H3: Audience-Specific Narrative | How to tailor visual demonstrations for board, CTO, and engineering audiences | `prudential-salesforce-ai-roadmap/customer-engagement` |
| H4: Platform Contrast Methodology | How to visually prove open platform superiority through comparative demonstration | `prudential-salesforce-ai-roadmap/generative-ai` |
| H5: Production Hardening Proof | How to demonstrate enterprise-grade reliability of agentic data operations | `prudential-salesforce-ai-roadmap/predictive-analytics` |

# H4: Platform Contrast Methodology — Visually Proving Open Platform Superiority

**Parent**: `prudential-salesforce-ai-roadmap/problem.md`

## Context

The platform recommendation (Salesforce vs. Azure/Databricks/OSS) becomes self-evident when identical tasks are executed on BOTH platforms and the differences in capability, observability, and extensibility are visually apparent. Written comparisons are debatable; live side-by-side execution is not.

This sub-problem addresses the methodology for constructing compelling visual platform comparisons — identifying the tasks that best expose platform differences, the metrics that make capability gaps quantifiable, and the presentation format that makes the contrast undeniable.

Previous research on generative AI (Einstein GPT vs. Azure OpenAI/Vertex AI) provides one dimension of platform comparison. This sub-problem extends that by defining the visual methodology for making ALL platform contrasts tangible through execution.

## Core Question

What comparative demonstration methodology — which tasks, which metrics, which visual format — most effectively exposes the capability, observability, and extensibility differences between Salesforce (Agentforce + Data Cloud) and open platforms (Databricks + LangGraph/CrewAI) in a way that makes the platform verdict visually self-evident?

## Scope

**In Scope**:
- Identifying tasks that expose platform boundaries (cross-system orchestration, lakehouse operations)
- Agentforce CRM-bounded behavior vs. open framework cross-system reach — visual proof points
- Data Cloud CDP limitations vs. lakehouse-native operations (schema evolution, time-travel, feature stores)
- Real-time execution metrics (wall-clock time, compute cost, throughput) as live visual proof
- Split-screen / dual-execution demonstration formats
- Fairness and credibility in comparative demonstrations

**Out of Scope**:
- Individual agent observability design (covered by H1/agentic-ai)
- Architecture diagram design (covered by H2/data-platform-mlops)
- Audience tailoring (covered by H3/customer-engagement)
- Production reliability and failure handling (covered by H5/predictive-analytics)

## Success Criteria

- [ ] Identified 3-5 tasks that most clearly expose platform capability differences when executed side-by-side
- [ ] Defined visual metrics display format for real-time platform comparison
- [ ] Designed the split-screen / dual-execution demonstration methodology
- [ ] Established credibility safeguards (fairness, reproducibility) to prevent dismissal as rigged
- [ ] Validated that the contrast methodology makes the platform verdict self-evident to skeptical audiences

## Sub-Hypotheses to Test

### H4.1: Cross-system orchestration tasks visually expose Agentforce's CRM-bounded limitations vs. open framework flexibility
- **Test**: Demonstrate the same cross-system task on Agentforce vs. LangGraph; show where Agentforce hits boundaries
- **Data needed**: Agentforce integration limits; MuleSoft dependency; cross-system agent architectures on open frameworks

### H4.2: Lakehouse-native operations expose Data Cloud's CDP limitations when shown side-by-side
- **Test**: Demonstrate Delta Lake/Iceberg operations that Data Cloud cannot perform; show the gap visually
- **Data needed**: Data Cloud operation catalog vs. Databricks/Fabric capabilities; lakehouse operation demonstrations

### H4.3: Real-time execution metrics displayed during comparative demos add quantitative proof to qualitative visual arguments
- **Test**: Show wall-clock time, cost, and throughput for identical operations; display as live dashboards
- **Data needed**: Benchmark scenarios; cost calculators; real-time metrics visualization tools

## Research Priorities

| Priority | Question | Why It Matters |
|----------|----------|----------------|
| Must | What specific tasks most dramatically expose Agentforce's cross-system limitations vs. open frameworks? | Task selection determines demo impact |
| Must | What lakehouse operations (schema evolution, time-travel, feature stores) are impossible in Data Cloud? | These are the visual proof points of platform inferiority |
| Should | How should split-screen demonstrations be designed for fairness and credibility? | Skeptical audiences will dismiss rigged demos |
| Should | What real-time metrics are most persuasive during platform comparisons? | Quantitative proof complements qualitative observation |
| Could | What are the cost/performance benchmarks for identical workloads on both platforms? | TCO argument made visual |
